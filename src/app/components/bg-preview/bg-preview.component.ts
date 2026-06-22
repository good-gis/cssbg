import {
  Component,
  Input,
  OnChanges,
  SimpleChanges,
  ElementRef,
  inject,
  booleanAttribute,
} from '@angular/core';
import { CssBuilderService } from '../../services/css-builder.service';

@Component({
  selector: 'bg-preview',
  template: `
    <div class="preview-container" [class.with-landing]="showLanding">
      <div class="background-stage" #stage></div>
      @if (showLanding) {
        <div class="landing-overlay">
          <div class="hero-content">
            <h1 class="hero-title">Build Something Beautiful</h1>
            <p class="hero-subtitle">
              Stunning CSS backgrounds for your next project.
            </p>
            <div class="hero-actions">
              <button class="btn-primary">Get Started</button>
              <button class="btn-secondary">Learn More</button>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styleUrl: './bg-preview.component.scss',
})
export class BgPreviewComponent implements OnChanges {
  @Input() cssTemplate: string = '';
  @Input() values: Record<string, string | number> = {};
  @Input({ transform: booleanAttribute }) showLanding: boolean = false;

  private el = inject(ElementRef);
  private cssBuilder = inject(CssBuilderService);
  private shadowRoot: ShadowRoot | null = null;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['cssTemplate'] || changes['values'] || changes['showLanding']) {
      this.renderBackground();
    }
  }

  private renderBackground(): void {
    const stage = this.el.nativeElement.querySelector('.background-stage') as HTMLElement;
    if (!stage) return;

    if (!this.shadowRoot) {
      this.shadowRoot = stage.attachShadow({ mode: 'open' });
    }

    const css = this.cssBuilder.build(this.cssTemplate, this.values);

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          position: absolute;
          inset: 0;
          overflow: hidden;
        }
        ${css}
      </style>
      <div class="bg-layer"></div>
    `;
  }
}
