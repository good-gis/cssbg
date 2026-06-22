import { Injectable } from '@angular/core';
import { Params } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class UrlSerializerService {
  parse(params: Params): Record<string, string | number> {
    const result: Record<string, string | number> = {};
    for (const [key, value] of Object.entries(params)) {
      if (typeof value === 'string') {
        const num = parseFloat(value);
        result[key] = isNaN(num) ? value : num;
      }
    }
    return result;
  }

  serialize(values: Record<string, string | number>): Params {
    const params: Params = {};
    for (const [key, value] of Object.entries(values)) {
      if (value !== '' && value !== undefined && value !== null) {
        params[key] = String(value);
      }
    }
    return params;
  }
}
