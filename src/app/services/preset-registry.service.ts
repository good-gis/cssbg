import { Injectable } from '@angular/core';
import { BgPreset, PresetCategory } from '../models/preset.model';

@Injectable({ providedIn: 'root' })
export class PresetRegistryService {
  private presets: BgPreset[] = [];

  register(presets: BgPreset[]): void {
    this.presets = presets;
  }

  get(id: string): BgPreset | undefined {
    return this.presets.find(p => p.id === id);
  }

  getAll(): BgPreset[] {
    return [...this.presets];
  }

  getByCategory(category: PresetCategory): BgPreset[] {
    return this.presets.filter(p => p.category === category);
  }

  getCategories(): PresetCategory[] {
    const cats = new Set(this.presets.map(p => p.category));
    return [...cats];
  }

  search(query: string): BgPreset[] {
    const q = query.toLowerCase().trim();
    if (!q) return this.getAll();
    return this.presets.filter(
      p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
    );
  }
}
