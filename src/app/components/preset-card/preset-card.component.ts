import { Component, Input, ElementRef, OnChanges, SimpleChanges, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BgPreset } from '../../models/preset.model';
import { CssBuilderService } from '../../services/css-builder.service';

@Component({
  selector: 'preset-card',
  imports: [RouterLink],
  template: `
    <a [routerLink]="['/constructor', preset.id]" class="card">
      <div class="card-preview">
        <div class="preview-stage" #stage></div>
      </div>
      <div class="card-body">
        <h3 class="card-title">{{ preset.name }}</h3>
        <div class="card-tags">
          @for (tag of preset.tags.slice(0, 3); track tag) {
            <span class="tag">{{ tag }}</span>
          }
        </div>
      </div>
    </a>
  `,
  styleUrl: './preset-card.component.scss',
})
export class PresetCardComponent implements OnChanges {
  @Input() preset!: BgPreset;

  private el = inject(ElementRef);
  private cssBuilder = inject(CssBuilderService);
  private shadowRoot: ShadowRoot | null = null;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['preset'] && this.preset) {
      setTimeout(() => this.renderMiniPreview());
    }
  }

  private renderMiniPreview(): void {
    const stage = this.el.nativeElement.querySelector('.preview-stage') as HTMLElement;
    if (!stage) return;

    if (!this.shadowRoot) {
      this.shadowRoot = stage.attachShadow({ mode: 'open' });
    }

    const css = this.cssBuilder.build(this.preset.cssTemplate, this.preset.defaults);
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; position: absolute; inset: 0; overflow: hidden; }
        ${css}
      </style>
      <div class="bg-layer"></div>
    `;
  }
}
