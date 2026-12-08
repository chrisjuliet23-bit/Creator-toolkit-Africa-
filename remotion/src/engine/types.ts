export type Sfx = [number, string];
export type Opt = {
  lz?: string; pz?: string; bgx?: string; fx?: string; bg: string; cls?: string;
  zoom: [number, number, number, number][]; flash: number[]; gl: number[];
  capoff: [number, number][]; lay: [string, number, number][]; sc?: [number, number] | null;
  vz?: string | null; vb?: string | null; sfx?: Sfx[];
};
export type Caption = {t: number; w: [string, number][]};
export type Beat = {id: string; role: string; o: number; opts: Opt[]; caps: Caption[]; phrases?: {w: string; k: number; t: number}[][]};
