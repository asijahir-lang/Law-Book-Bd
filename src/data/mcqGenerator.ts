import type { Difficulty, LawDefinition, LawId, LawMeta, LawSectionEntry, McqItem } from './types';

const TARGET_PER_LAW = 200;
const TARGET_EASY = 67;
const TARGET_MEDIUM = 67;
const TARGET_HARD = 66;

const SKIP_RE = /(?:^\[?বাতিল\]?|^বিলুপ্ত|\(Omitted\)|\(Repeal\)|রহিতকৃত|বর্তমানে বিলুপ্ত|বর্তমানে কার্যকর নয়|অকার্যকর ও বিলুপ্ত|সংশ্লিষ্ট বিলুপ্ত বিধান|অন্য আইনে প্রযোজ্য)/i;

function isActiveSection(s: LawSectionEntry): boolean {
  const combined = `${s.title} ${s.originalProvision}`;
  if (SKIP_RE.test(s.title)) return false;
  if (s.title.includes('বিলুপ্ত') || s.title.includes('বাতিল')) return false;
  if (s.originalProvision.startsWith('বিলুপ্ত (Omitted)')) return false;
  if (combined.length < 30) return false;
  return true;
}

function hashStr(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function clipText(text: string, maxLen = 115): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen);
  const lastBreak = Math.max(sliced.lastIndexOf('।'), sliced.lastIndexOf(','), sliced.lastIndexOf(';'), sliced.lastIndexOf(' '));
  return (lastBreak > maxLen * 0.55 ? sliced.slice(0, lastBreak) : sliced).replace(/[,;\s]+$/, '') + '…';
}

function maskRefInText(text: string, sectionNumber: string): string {
  let out = text.trim();
  if (sectionNumber) {
    out = out.split(sectionNumber).join('উক্ত বিধান');
  }
  // Remove standalone Bengali section number references to avoid leaking the answer
  out = out.replace(/ধারা\s+[০-৯]+[ক-হ]?/g, 'সংশ্লিষ্ট ধারা');
  out = out.replace(/অনুচ্ছেদ\s+[০-৯]+[ক-হ]?/g, 'সংশ্লিষ্ট অনুচ্ছেদ');
  out = out.replace(/আদেশ\s+[০-৯]+[ক-হ]?\s+বিধি\s+[০-৯]+[ক-হ]?/g, 'সংশ্লিষ্ট বিধি');
  return out;
}

function pickDistractors<T>(
  pool: T[],
  correctItem: T,
  getText: (x: T) => string,
  rng: () => number
): string[] | null {
  const correctText = getText(correctItem);
  if (!correctText) return null;
  const seen = new Set<string>([correctText]);
  const distractors: string[] = [];
  const attemptsMax = Math.min(pool.length * 4, 80);

  for (let a = 0; a < attemptsMax && distractors.length < 3; a++) {
    const candidate = pool[Math.floor(rng() * pool.length)];
    const txt = getText(candidate);
    if (!txt || seen.has(txt)) continue;
    seen.add(txt);
    distractors.push(txt);
  }
  if (distractors.length < 3) return null;
  return distractors;
}

function assembleOptions(
  correct: string,
  distractors: string[],
  targetSlot: 0 | 1 | 2 | 3
): { options: [string, string, string, string]; correctIndex: 0 | 1 | 2 | 3 } {
  const opts = [distractors[0], distractors[1], distractors[2]];
  opts.splice(targetSlot, 0, correct);
  return {
    options: [opts[0], opts[1], opts[2], opts[3]],
    correctIndex: targetSlot,
  };
}

function shuffleWithRng<T>(items: T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildGeneratedForLaw(
  law: LawMeta,
  sections: LawSectionEntry[],
  defs: LawDefinition[],
  baseMcqs: McqItem[]
): McqItem[] {
  const rng = createRng(hashStr(`lsb_mcq_v2_${law.id}`));
  const active = sections.filter(isActiveSection);
  const sectionPool = shuffleWithRng(active.length >= 4 ? active : sections, rng);
  const importantFirst = [
    ...sectionPool.filter((s) => s.isImportant),
    ...sectionPool.filter((s) => !s.isImportant),
  ];
  const usedQuestions = new Set<string>(baseMcqs.map((m) => m.question.trim()));
  const baseCounts = { easy: 0, medium: 0, hard: 0 };
  for (const m of baseMcqs) baseCounts[m.difficulty]++;

  const needed: Record<Difficulty, number> = {
    easy: Math.max(0, TARGET_EASY - baseCounts.easy),
    medium: Math.max(0, TARGET_MEDIUM - baseCounts.medium),
    hard: Math.max(0, TARGET_HARD - baseCounts.hard),
  };

  // Ensure sum matches TARGET_PER_LAW exactly even if baseMcqs had unusual split
  let totalTargetAdd = Math.max(0, TARGET_PER_LAW - baseMcqs.length);
  while (needed.easy + needed.medium + needed.hard > totalTargetAdd) {
    if (needed.medium > 0) needed.medium--;
    else if (needed.easy > 0) needed.easy--;
    else if (needed.hard > 0) needed.hard--;
  }
  while (needed.easy + needed.medium + needed.hard < totalTargetAdd) {
    needed.medium++;
  }

  const generated: McqItem[] = [];
  let seq = 0;

  const tryPush = (
    diff: Difficulty,
    sectionRef: string,
    pdfPage: number,
    question: string,
    correct: string,
    distractors: string[] | null,
    explanation: string
  ): boolean => {
    if (needed[diff] <= 0 || !distractors) return false;
    const qClean = question.trim();
    if (!qClean || usedQuestions.has(qClean)) return false;
    if (new Set([correct, ...distractors]).size < 4) return false;

    const slot = (seq % 4) as 0 | 1 | 2 | 3;
    const { options, correctIndex } = assembleOptions(correct, distractors, slot);
    usedQuestions.add(qClean);
    seq++;
    needed[diff]--;
    generated.push({
      id: `mcq_${law.id}_g${seq}`,
      lawId: law.id,
      sectionRef,
      difficulty: diff,
      question: qClean,
      options,
      correctIndex,
      explanation,
      pdfPage,
    });
    return true;
  };

  const titleOf = (s: LawSectionEntry) => clipText(s.title, 78);
  const expOf = (s: LawSectionEntry) => clipText(maskRefInText(s.simpleExplanation, s.number), 105);
  const provOf = (s: LawSectionEntry) => clipText(maskRefInText(s.originalProvision, s.number), 115);

  // Deduplicate section numbers for number-based questions
  const uniqueNumPool = sectionPool.filter(
    (s, i, arr) => arr.findIndex((x) => x.number === s.number) === i
  );
  const uniqueTitlePool = sectionPool.filter(
    (s, i, arr) => arr.findIndex((x) => titleOf(x) === titleOf(s)) === i
  );
  const penaltyPool = sectionPool.filter((s) => Boolean(s.penaltyOrLimit && s.penaltyOrLimit.trim().length > 0));
  const uniquePenaltyPool = penaltyPool.filter(
    (s, i, arr) => arr.findIndex((x) => x.penaltyOrLimit === s.penaltyOrLimit) === i
  );

  // Pass 1: Definitions (Hard & Easy)
  if (defs.length >= 4) {
    for (const d of defs) {
      if (needed.easy > 0) {
        tryPush(
          'easy',
          d.sectionRef,
          d.pdfPage,
          `${law.shortName}-এ “${d.term}”-এর সংজ্ঞা কোন ধারায়/অনুচ্ছেদে রয়েছে?`,
          d.sectionRef,
          pickDistractors(uniqueNumPool, { number: d.sectionRef } as LawSectionEntry, (x) => x.number, rng),
          `${law.shortName}-এর ${d.sectionRef} অনুযায়ী “${d.term}” অর্থ: ${clipText(d.simpleMeaning, 120)}`
        );
      }
      if (needed.hard > 0) {
        tryPush(
          'hard',
          d.sectionRef,
          d.pdfPage,
          `${law.shortName}-এর ${d.sectionRef} অনুযায়ী নিচের কোন সংজ্ঞাটি “${d.term}” কে নির্দেশ করে?`,
          clipText(d.simpleMeaning, 105),
          pickDistractors(defs, d, (x) => clipText(x.simpleMeaning, 105), rng),
          `${d.sectionRef} (${d.term}): ${clipText(d.definition, 160)}`
        );
      }
    }
  }

  // Pass 2: Penalty / Time-limit questions (Medium & Hard)
  for (const s of importantFirst) {
    if (!s.penaltyOrLimit || uniquePenaltyPool.length < 4) continue;
    const lim = clipText(s.penaltyOrLimit, 68);
    if (needed.medium > 0) {
      tryPush(
        'medium',
        s.number,
        s.pdfPage,
        `${law.shortName}-এর ${s.number} (${titleOf(s)}) অনুযায়ী নির্ধারিত সময়সীমা, খরচ বা দণ্ড কোনটি?`,
        lim,
        pickDistractors(uniquePenaltyPool, s, (x) => clipText(x.penaltyOrLimit ?? '', 68), rng),
        `${s.number}: ${clipText(s.simpleExplanation, 140)} (${s.penaltyOrLimit})`
      );
    }
    if (needed.hard > 0) {
      tryPush(
        'hard',
        s.number,
        s.pdfPage,
        `${law.shortName}-এ “${lim}” সময়সীমা বা দণ্ড নিচের কোন বিধানের সাথে সম্পর্কিত?`,
        s.number,
        pickDistractors(uniqueNumPool, s, (x) => x.number, rng),
        `${s.number} (${s.title}): ${clipText(s.simpleExplanation, 140)}`
      );
    }
  }

  // Pass 3: Core Easy questions (title → section number, section number → title)
  for (const s of importantFirst) {
    if (needed.easy <= 0) break;
    tryPush(
      'easy',
      s.number,
      s.pdfPage,
      `${law.shortName}-এর কোন বিধানটি “${titleOf(s)}” সংক্রান্ত?`,
      s.number,
      pickDistractors(uniqueNumPool, s, (x) => x.number, rng),
      `${s.number} (${s.title}): ${clipText(s.simpleExplanation, 140)}`
    );
  }
  for (const s of importantFirst) {
    if (needed.easy <= 0) break;
    tryPush(
      'easy',
      s.number,
      s.pdfPage,
      `${law.shortName}-এর ${s.number}-এর বিষয়বস্তু কোনটি?`,
      titleOf(s),
      pickDistractors(uniqueTitlePool, s, titleOf, rng),
      `${s.number}: ${clipText(s.simpleExplanation, 140)}`
    );
  }

  // Pass 4: Core Medium questions (section → simpleExplanation, explanation → section)
  for (const s of importantFirst) {
    if (needed.medium <= 0) break;
    tryPush(
      'medium',
      s.number,
      s.pdfPage,
      `${law.shortName}-এর ${s.number} অনুযায়ী নিচের কোন বক্তব্যটি সঠিক?`,
      expOf(s),
      pickDistractors(sectionPool, s, expOf, rng),
      `${s.number} (${s.title}): ${clipText(s.simpleExplanation, 150)}`
    );
  }
  for (const s of importantFirst) {
    if (needed.medium <= 0) break;
    const masked = clipText(maskRefInText(s.simpleExplanation, s.number), 130);
    if (masked.length < 18) continue;
    tryPush(
      'medium',
      s.number,
      s.pdfPage,
      `${law.shortName}-এর কোন বিধানে বলা হয়েছে— “${masked}”?`,
      s.number,
      pickDistractors(uniqueNumPool, s, (x) => x.number, rng),
      `সঠিক উত্তর: ${s.number} (${s.title})।`
    );
  }

  // Pass 5: Core Hard questions (originalProvision → section, section → originalProvision)
  for (const s of importantFirst) {
    if (needed.hard <= 0) break;
    const maskedProv = clipText(maskRefInText(s.originalProvision, s.number), 135);
    if (maskedProv.length < 22) continue;
    tryPush(
      'hard',
      s.number,
      s.pdfPage,
      `${law.shortName}-এ “${maskedProv}”—এই মূল আইনি বিধানটি কোথায় বর্ণিত?`,
      s.number,
      pickDistractors(uniqueNumPool, s, (x) => x.number, rng),
      `${s.number} (${s.title}): ${clipText(s.originalProvision, 160)}`
    );
  }
  for (const s of importantFirst) {
    if (needed.hard <= 0) break;
    tryPush(
      'hard',
      s.number,
      s.pdfPage,
      `${law.shortName}-এর ${s.number}-এর মূল আইনি বিধান নিচের কোনটি?`,
      provOf(s),
      pickDistractors(sectionPool, s, provOf, rng),
      `${s.number} (${s.title}): ${clipText(s.simpleExplanation, 150)}`
    );
  }

  // Safety fallback pass if any compact book still needs a few more unique items
  const diffsLeft: Difficulty[] = ['easy', 'medium', 'hard'];
  for (const diff of diffsLeft) {
    for (let pass = 0; pass < 3 && needed[diff] > 0; pass++) {
      for (const s of sectionPool) {
        if (needed[diff] <= 0) break;
        if (pass === 0) {
          tryPush(
            diff,
            s.number,
            s.pdfPage,
            `${law.shortName}-এ “${titleOf(s)}” বিষয়ে প্রযোজ্য বিধান কোনটি?`,
            s.number,
            pickDistractors(uniqueNumPool, s, (x) => x.number, rng),
            `${s.number}: ${clipText(s.simpleExplanation, 140)}`
          );
        } else if (pass === 1) {
          tryPush(
            diff,
            s.number,
            s.pdfPage,
            `${law.shortName}-এর ${s.number} সম্পর্কে সঠিক বিবরণ কোনটি?`,
            titleOf(s),
            pickDistractors(uniqueTitlePool, s, titleOf, rng),
            `${s.number}: ${clipText(s.simpleExplanation, 140)}`
          );
        } else {
          tryPush(
            diff,
            s.number,
            s.pdfPage,
            `${law.shortName}-এর “${clipText(maskRefInText(s.simpleExplanation, s.number), 100)}” কোন বিধানে উল্লেখ আছে?`,
            `${s.number} — ${clipText(s.title, 42)}`,
            pickDistractors(
              uniqueNumPool,
              s,
              (x) => `${x.number} — ${clipText(x.title, 42)}`,
              rng
            ),
            `${s.number} (${s.title}): ${clipText(s.originalProvision, 140)}`
          );
        }
      }
    }
  }

  return [...baseMcqs, ...generated];
}

export function buildExpandedMcqBank(
  laws: LawMeta[],
  allSections: LawSectionEntry[],
  allDefs: LawDefinition[],
  baseMcqs: McqItem[]
): McqItem[] {
  const byLawSections = new Map<LawId, LawSectionEntry[]>();
  const byLawDefs = new Map<LawId, LawDefinition[]>();
  const byLawBase = new Map<LawId, McqItem[]>();

  for (const law of laws) {
    byLawSections.set(law.id, []);
    byLawDefs.set(law.id, []);
    byLawBase.set(law.id, []);
  }
  for (const s of allSections) byLawSections.get(s.lawId)?.push(s);
  for (const d of allDefs) byLawDefs.get(d.lawId)?.push(d);
  for (const m of baseMcqs) byLawBase.get(m.lawId)?.push(m);

  const result: McqItem[] = [];
  for (const law of laws) {
    result.push(
      ...buildGeneratedForLaw(
        law,
        byLawSections.get(law.id) ?? [],
        byLawDefs.get(law.id) ?? [],
        byLawBase.get(law.id) ?? []
      )
    );
  }
  return result;
}
