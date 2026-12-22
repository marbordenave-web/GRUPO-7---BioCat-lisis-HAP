export type ModuleId = 'adquisicion' | 'indagacion' | 'practica' | 'produccion' | 'evaluacion';

export interface ModuleMeta {
  id: ModuleId;
  order: number;
  shortLabel: string;
  title: string;
  laurillardPillar: string;
}

export type MoleculeKey =
  | 'naphthalene'
  | 'cis-dihydrodiol'
  | 'dihydroxynaphthalene'
  | 'salicylate'
  | 'catechol'
  | 'muconate'
  | 'hmsa'
  | 'krebs';

export interface PathwayBranchInfo {
  name: string;
  enzyme: string;
  ecNumber: string;
  cleavageType: string;
  product: string;
  productFormula: string;
  cofactors: string[];
  centralMetabolismEntry: string;
  diagnosticNote: string;
  moleculeKey: MoleculeKey;
}

export interface PathwayStep {
  id: string;
  order: number;
  name: string;
  formula: string;
  moleculeKey: MoleculeKey;
  enzyme: string;
  ecNumber: string;
  reactionType: string;
  bondModified: string;
  cofactors: string[];
  summary: string;
  chemicalDetail: string;
  foodSafetyContext: string;
  branches?: {
    ortho: PathwayBranchInfo;
    meta: PathwayBranchInfo;
  };
}

export interface InquiryQuestion {
  id: string;
  question: string;
  chemicalFocus: string;
  guidedHint: string;
  evidenceAnswer: string;
}

export type ComparisonAxis = 'oxygenases' | 'cleavage' | 'oxygen_regime';

export interface ComparisonRow {
  criterion: string;
  leftTitle: string;
  leftDetail: string;
  rightTitle: string;
  rightDetail: string;
}

export interface ComparisonAxisData {
  id: ComparisonAxis;
  tabLabel: string;
  title: string;
  subtitle: string;
  leftHeader: string;
  rightHeader: string;
  rows: ComparisonRow[];
  takeaway: string;
}

export type GlossaryCategory = 'Todos' | 'HAP' | 'Pesticidas' | 'Plásticos' | 'Enzimología';

export interface GlossaryItem {
  term: string;
  category: Exclude<GlossaryCategory, 'Todos'>;
  definition: string;
  agroFoodRelevance: string;
}

export type SubstrateId = 'naphthalene' | 'catechol';
export type EnzymeId =
  | 'naphthalene_dioxygenase'
  | 'salicylate_hydroxylase'
  | 'catechol_1_2_dioxygenase'
  | 'catechol_2_3_dioxygenase'
  | 'benzoyl_coa_reductase';

export interface SimulationConfig {
  substrate: SubstrateId;
  enzyme: EnzymeId;
  oxygenPresent: boolean;
  cofactorsPresent: boolean;
  ph: number;
  temperature: number;
}

export interface SimulationOutcome {
  status: 'nominal' | 'warning' | 'error';
  statusLabel: string;
  efficiencyPct: number;
  oxygenUptakeRate: number;
  productName: string;
  productFormula: string;
  pathwayLabel: string;
  chemicalExplanation: string;
  toxicIntermediate: string | null;
}

export interface SequenceCard {
  id: string;
  correctOrder: number;
  label: string;
  formula: string;
  enzymeHint: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  topic: string;
  relatedModule: ModuleId;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AcademicReference {
  id: string;
  citation: string;
  doiOrUrl?: string;
  contribution: string;
}
