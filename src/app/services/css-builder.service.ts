import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CssBuilderService {
  /**
   * Replaces all {{placeholder}} tokens in the CSS template
   * with corresponding values from the values map.
   * Tokens not found in values are left unchanged.
   */
  build(cssTemplate: string, values: Record<string, string | number>): string {
    return cssTemplate.replace(/\{\{(\w+)\}\}/g, (match, key: string) => {
      if (key in values) {
        const val = values[key];
        return typeof val === 'number' ? String(val) : val;
      }
      return match;
    });
  }
}
