export type Lang = "nb" | "en";

export type Level = "ungdomsskole" | "vgs" | "universitet";

export type PillarId = "images" | "ai" | "math";

export type TaoId =
  | "numbers"
  | "algebra"
  | "geometry"
  | "probability"
  | "analysis"
  | "dynamics";

export type ViewId =
  | "hub"
  | "natural"
  | "kiwi"
  | "brain"
  | "kidney"
  | "multimodal"
  | "glossary"
  | "docs";

export type SourceId = "K1" | "K2" | "K3" | "K4" | "K5" | "K6" | "K7" | "K8";

export type AiBackendMode = "rag" | "local" | "gemini";

export interface Bilingual<T = string> {
  nb: T;
  en: T;
}

export interface LevelContent {
  summary: Bilingual;
  mathDetail: Bilingual;
  formulaLatex?: string;
  curriculumTag: Bilingual;
  classroomTask: Bilingual;
  keyTakeaway: Bilingual;
}

export interface QuizItem {
  id: string;
  topicId: TaoId | ViewId;
  level: Level;
  question: Bilingual;
  options: Bilingual<string[]>;
  correctIndex: number;
  explanation: Bilingual;
  sourceRef: SourceId;
}

export interface TaoPillar {
  id: TaoId;
  number: number;
  color: string;
  name: Bilingual;
  taoSubtitle: Bilingual;
  imageBridge: Bilingual;
  aiBridge: Bilingual;
  relatedViews: ViewId[];
  relatedSources: SourceId[];
  levels: Record<Level, LevelContent>;
}

export interface CuratedSource {
  id: SourceId;
  shortTitle: Bilingual;
  fullTitle: Bilingual;
  category: PillarId;
  origin: string;
  summary: Bilingual;
  keyFacts: Bilingual<string[]>;
  linkedView: ViewId;
  linkedTao: TaoId[];
}

export interface GlossaryTerm {
  id: string;
  term: Bilingual;
  category: PillarId;
  taoIds: TaoId[];
  linkedView: ViewId;
  sourceRef: SourceId;
  formulaLatex?: string;
  definitions: Record<Level, Bilingual>;
}

export interface LabGuide {
  viewId: Exclude<ViewId, "hub" | "docs" | "glossary">;
  title: Bilingual;
  subtitle: Bilingual;
  taoIds: TaoId[];
  sourceIds: SourceId[];
  levels: Record<Level, LevelContent>;
  suggestedPrompts: Bilingual<string[]>;
}

export interface ActiveImageContext {
  labId: ViewId;
  captionNb: string;
  captionEn: string;
  statsSummary: string;
  getSnapshotDataUrl?: () => string | null;
}

// Web dataset JSON schemas produced by scripts/prepare_web_data.py
export interface NaturalWebData {
  width: number;
  height: number;
  gridWidth: number;
  gridHeight: number;
  imagePath: string;
  source: string;
  gridR: number[];
  gridG: number[];
  gridB: number[];
  channelMeans: { r: number; g: number; b: number };
}

export interface KiwiWebData {
  shape: [number, number, number]; // [Z, H, W]
  voxelMm: [number, number, number]; // [dz, dy, dx]
  binPath: string;
  photoPath: string;
  midSliceZ: number;
  midSliceHighRes: {
    width: number;
    height: number;
    values: number[];
    gtMask: number[];
    gtSeedCountInSlice: number;
    gtTotalSeedsInRoi: number;
    roiBox: { x0: number; x1: number; y0: number; y1: number };
  };
  wholeFruitMaskCount: number;
  source: string;
  acquisition: string;
}

export interface BrainWebData {
  shape: [number, number, number]; // [Z, Y, X]
  voxelMm: [number, number, number];
  binPath: string;
  defaultSlice: [number, number, number]; // [z, y, x]
  source: string;
  acquisition: string;
}

export interface KidneyRoiPreset {
  id: "aorta" | "cortex" | "medulla" | "background";
  nameNb: string;
  nameEn: string;
  color: string;
  x: number;
  y: number;
  radius: number;
}

export interface KidneyWebData {
  shape: [number, number, number]; // [T, H, W]
  dtSeconds: number;
  timePointsSec: number[];
  sliceIndex: number;
  voxelMm: [number, number];
  binPath: string;
  clusterMap: number[]; // H*W labels in 0..4 from K-means in R^T
  clusterMeans: number[][]; // K x T prototype curves
  rois: KidneyRoiPreset[];
  source: string;
  acquisition: string;
}
