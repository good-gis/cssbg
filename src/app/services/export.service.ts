import { Injectable, inject } from '@angular/core';
import { CssBuilderService } from './css-builder.service';

@Injectable({ providedIn: 'root' })
export class ExportService {
  private cssBuilder = inject(CssBuilderService);

  async copyCss(cssTemplate: string, values: Record<string, string | number>): Promise<void> {
    const css = this.cssBuilder.build(cssTemplate, values);
    await navigator.clipboard.writeText(css);
  }

  async copyHtmlAndCss(cssTemplate: string, values: Record<string, string | number>): Promise<void> {
    const css = this.cssBuilder.build(cssTemplate, values);
    const html = `<div class="bg-container"></div>\n\n<style>\n.bg-container {\n  width: 100%;\n  height: 100%;\n  position: relative;\n  overflow: hidden;\n}\n${css}\n</style>`;
    await navigator.clipboard.writeText(html);
  }

  downloadCss(cssTemplate: string, values: Record<string, string | number>, filename: string = 'background'): void {
    const css = this.cssBuilder.build(cssTemplate, values);
    const wrapped = `/* CSS Background — Generated with cssbg.app */\n\n.bg-container {\n  width: 100%;\n  height: 100%;\n  position: relative;\n  overflow: hidden;\n}\n\n${css}\n`;
    const blob = new Blob([wrapped], { type: 'text/css' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.css`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
}
