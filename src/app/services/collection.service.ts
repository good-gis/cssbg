import { Injectable } from '@angular/core';
import { SavedItem } from '../models/preset.model';

const STORAGE_KEY = 'cssbg-collection';

@Injectable({ providedIn: 'root' })
export class CollectionService {
  getAll(): SavedItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }

  get(id: string): SavedItem | undefined {
    return this.getAll().find(item => item.id === id);
  }

  save(name: string, presetId: string, values: Record<string, string | number>): SavedItem {
    const items = this.getAll();
    const item: SavedItem = {
      id: crypto.randomUUID(),
      name,
      presetId,
      values,
      createdAt: new Date().toISOString(),
    };
    items.unshift(item);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return item;
  }

  update(id: string, updates: Partial<Pick<SavedItem, 'name' | 'values'>>): SavedItem | undefined {
    const items = this.getAll();
    const idx = items.findIndex(item => item.id === id);
    if (idx === -1) return undefined;
    items[idx] = { ...items[idx], ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return items[idx];
  }

  delete(id: string): void {
    const items = this.getAll().filter(item => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }
}
