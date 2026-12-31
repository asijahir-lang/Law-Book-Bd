import { BAR_COUNCIL_DEFINITIONS, BAR_COUNCIL_META, BAR_COUNCIL_SECTIONS } from './barCouncil';
import { CONSTITUTION_DEFINITIONS, CONSTITUTION_META, CONSTITUTION_SECTIONS } from './constitution';
import { CPC_DEFINITIONS, CPC_META, CPC_SECTIONS } from './cpc';
import { CRPC_DEFINITIONS, CRPC_META, CRPC_SECTIONS } from './crpc';
import { EVIDENCE_DEFINITIONS, EVIDENCE_META, EVIDENCE_SECTIONS } from './evidence';
import { LIMITATION_DEFINITIONS, LIMITATION_META, LIMITATION_SECTIONS } from './limitation';
import { buildExpandedMcqBank } from './mcqGenerator';
import { ALL_MCQS as BASE_MCQS } from './mcqs';
import { PENAL_CODE_DEFINITIONS, PENAL_CODE_META, PENAL_CODE_SECTIONS } from './penalCode';
import { SRA_DEFINITIONS, SRA_META, SRA_SECTIONS } from './sra';
import type { LawDefinition, LawId, LawMeta, LawSectionEntry, McqItem } from './types';
import { ALL_VIVA, ALL_WRITTEN } from './writtenAndViva';

export * from './types';
export { ALL_VIVA, ALL_WRITTEN };

export const ALL_LAWS: LawMeta[] = [
  CPC_META,
  CRPC_META,
  PENAL_CODE_META,
  EVIDENCE_META,
  LIMITATION_META,
  SRA_META,
  CONSTITUTION_META,
  BAR_COUNCIL_META,
];

export const ALL_SECTIONS: LawSectionEntry[] = [
  ...CPC_SECTIONS,
  ...CRPC_SECTIONS,
  ...PENAL_CODE_SECTIONS,
  ...EVIDENCE_SECTIONS,
  ...LIMITATION_SECTIONS,
  ...SRA_SECTIONS,
  ...CONSTITUTION_SECTIONS,
  ...BAR_COUNCIL_SECTIONS,
];

export const ALL_DEFINITIONS: LawDefinition[] = [
  ...CPC_DEFINITIONS,
  ...CRPC_DEFINITIONS,
  ...PENAL_CODE_DEFINITIONS,
  ...EVIDENCE_DEFINITIONS,
  ...LIMITATION_DEFINITIONS,
  ...SRA_DEFINITIONS,
  ...CONSTITUTION_DEFINITIONS,
  ...BAR_COUNCIL_DEFINITIONS,
];

export const ALL_MCQS: McqItem[] = buildExpandedMcqBank(
  ALL_LAWS,
  ALL_SECTIONS,
  ALL_DEFINITIONS,
  BASE_MCQS
);

export const LAW_BY_ID: Record<LawId, LawMeta> = ALL_LAWS.reduce(
  (acc, law) => {
    acc[law.id] = law;
    return acc;
  },
  {} as Record<LawId, LawMeta>
);

export const IMPORTANT_SECTIONS = ALL_SECTIONS.filter((s) => s.isImportant);

export const SECTIONS_BY_LAW: Record<LawId, LawSectionEntry[]> = ALL_LAWS.reduce(
  (acc, law) => {
    acc[law.id] = ALL_SECTIONS.filter((s) => s.lawId === law.id);
    return acc;
  },
  {} as Record<LawId, LawSectionEntry[]>
);

const LAW_SECTION_COUNTS: Record<
  LawId,
  { sections: number; definitions: number; mcqs: number; written: number; viva: number }
> = ALL_LAWS.reduce(
  (acc, law) => {
    acc[law.id] = {
      sections: SECTIONS_BY_LAW[law.id].length,
      definitions: ALL_DEFINITIONS.filter((d) => d.lawId === law.id).length,
      mcqs: ALL_MCQS.filter((m) => m.lawId === law.id).length,
      written: ALL_WRITTEN.filter((w) => w.lawId === law.id).length,
      viva: ALL_VIVA.filter((v) => v.lawId === law.id).length,
    };
    return acc;
  },
  {} as Record<
    LawId,
    { sections: number; definitions: number; mcqs: number; written: number; viva: number }
  >
);

export function getLawSectionCounts(lawId: LawId) {
  return LAW_SECTION_COUNTS[lawId];
}
