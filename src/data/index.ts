import { BAR_COUNCIL_DEFINITIONS, BAR_COUNCIL_META, BAR_COUNCIL_SECTIONS } from './barCouncil';
import { CONSTITUTION_DEFINITIONS, CONSTITUTION_META, CONSTITUTION_SECTIONS } from './constitution';
import { CPC_DEFINITIONS, CPC_META, CPC_SECTIONS } from './cpc';
import { CRPC_DEFINITIONS, CRPC_META, CRPC_SECTIONS } from './crpc';
import { EVIDENCE_DEFINITIONS, EVIDENCE_META, EVIDENCE_SECTIONS } from './evidence';
import { LIMITATION_DEFINITIONS, LIMITATION_META, LIMITATION_SECTIONS } from './limitation';
import { ALL_MCQS } from './mcqs';
import { PENAL_CODE_DEFINITIONS, PENAL_CODE_META, PENAL_CODE_SECTIONS } from './penalCode';
import { SRA_DEFINITIONS, SRA_META, SRA_SECTIONS } from './sra';
import type { LawDefinition, LawId, LawMeta, LawSectionEntry } from './types';
import { ALL_VIVA, ALL_WRITTEN } from './writtenAndViva';

export * from './types';
export { ALL_MCQS, ALL_VIVA, ALL_WRITTEN };

export const ALL_LAWS: LawMeta[] = [
  LIMITATION_META,
  BAR_COUNCIL_META,
  EVIDENCE_META,
  CPC_META,
  SRA_META,
  CRPC_META,
  PENAL_CODE_META,
  CONSTITUTION_META,
];

export const ALL_SECTIONS: LawSectionEntry[] = [
  ...LIMITATION_SECTIONS,
  ...BAR_COUNCIL_SECTIONS,
  ...EVIDENCE_SECTIONS,
  ...CPC_SECTIONS,
  ...SRA_SECTIONS,
  ...CRPC_SECTIONS,
  ...PENAL_CODE_SECTIONS,
  ...CONSTITUTION_SECTIONS,
];

export const ALL_DEFINITIONS: LawDefinition[] = [
  ...LIMITATION_DEFINITIONS,
  ...BAR_COUNCIL_DEFINITIONS,
  ...EVIDENCE_DEFINITIONS,
  ...CPC_DEFINITIONS,
  ...SRA_DEFINITIONS,
  ...CRPC_DEFINITIONS,
  ...PENAL_CODE_DEFINITIONS,
  ...CONSTITUTION_DEFINITIONS,
];

export const LAW_BY_ID: Record<LawId, LawMeta> = ALL_LAWS.reduce(
  (acc, law) => {
    acc[law.id] = law;
    return acc;
  },
  {} as Record<LawId, LawMeta>
);

export const IMPORTANT_SECTIONS = ALL_SECTIONS.filter((s) => s.isImportant);

export function getLawSectionCounts(lawId: LawId) {
  return {
    sections: ALL_SECTIONS.filter((s) => s.lawId === lawId).length,
    definitions: ALL_DEFINITIONS.filter((d) => d.lawId === lawId).length,
    mcqs: ALL_MCQS.filter((m) => m.lawId === lawId).length,
    written: ALL_WRITTEN.filter((w) => w.lawId === lawId).length,
    viva: ALL_VIVA.filter((v) => v.lawId === lawId).length,
  };
}
