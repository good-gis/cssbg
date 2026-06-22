export type PresetCategory =
  | 'gradients'
  | 'geometry'
  | 'particles'
  | 'waves'
  | 'patterns'
  | 'noise';

export interface ControlColorDef {
  type: 'color';
  key: string;
  label: string;
}

export interface ControlRangeDef {
  type: 'range';
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
}

export interface ControlSelectDef {
  type: 'select';
  key: string;
  label: string;
  options: { value: string; label: string }[];
}

export type ControlDef = ControlColorDef | ControlRangeDef | ControlSelectDef;

export interface BgPreset {
  id: string;
  name: string;
  category: PresetCategory;
  tags: string[];
  description: string;
  cssTemplate: string;
  controls: ControlDef[];
  defaults: Record<string, string | number>;
}

export interface SavedItem {
  id: string;
  name: string;
  presetId: string;
  values: Record<string, string | number>;
  createdAt: string;
}
