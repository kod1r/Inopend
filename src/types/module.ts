export type StepNumber = 1 | 2 | 3 | 4;

export type PreviewMode = "doc" | "slide";

export type PresetKey = "paud" | "sd" | "smp" | "sma";

export type JenjangKey = "PAUD" | "SD/MI" | "SMP/MTs" | "SMA/MA";

export interface ElemenCP {
  nama: string;
  cp: string;
}

export interface MapelEntry {
  elemen: ElemenCP[];
  materi: string[];
}

export interface FaseEntry {
  label: string;
  mapel: Record<string, MapelEntry>;
}

export interface JenjangEntry {
  label: string;
  lampiran: string;
  fases: Record<string, FaseEntry>;
}

export type CurriculumDatabase = Record<JenjangKey, JenjangEntry>;

export interface ProfilLulusanItem {
  id: string;
  icon: string;
  desc: string;
}

export interface DeepLearningItem {
  id: string;
  desc: string;
}

export interface ModuleState {
  jenjang: JenjangKey;
  fase: string;
  mapel: string;
  penyusun: string;
  sekolah: string;
  tahun: string;
  alokasi: string;
  elemenFokus: string;
  topikMateri: string;
  tp: string;
  bermakna: string;
  pemantik: string;
  profilLulusan: string[];
  deepLearning: string[];
  difKonten: string;
  difProses: string;
  difProduk: string;
  modelBelajar: string;
  pendahuluan: string;
  inti: string;
  penutup: string;
  asesmenAwal: string;
  asesmenFormatif: string;
  asesmenSumatif: string;
  refleksi: string;
  sarpras: string;
}

export interface SlideExportItem {
  tag: string;
  title: string;
  subtitle: string;
  accent: string;
  body: string;
}
