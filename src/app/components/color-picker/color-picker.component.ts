import {
  Component,
  Input,
  Output,
  EventEmitter,
  ElementRef,
  ViewChild,
  AfterViewInit,
  HostListener,
} from '@angular/core';

const HISTORY_KEY = 'cssbg-color-history';
const MAX_HISTORY = 8;

@Component({
  selector: 'color-picker',
  template: `
    <div class="color-picker">
      <label class="picker-label">{{ label }}</label>
      <div class="picker-trigger" (click)="toggleOpen()" tabindex="0" role="button"
           (keydown.enter)="toggleOpen()" (keydown.space)="toggleOpen(); $event.preventDefault()"
           [attr.aria-label]="label + ' color picker'" [attr.aria-expanded]="isOpen">
        <div class="color-swatch" [style.background]="color"></div>
        <span class="color-hex">{{ color }}</span>
      </div>

      @if (isOpen) {
        <div class="picker-popup" #popup>
          <div class="canvas-area">
            <canvas
              #slCanvas
              class="sl-canvas"
              width="200"
              height="200"
              (mousedown)="startSLDrag($event)"
              (mousemove)="onSLDrag($event)"
              (mouseup)="stopDrag()"
              (mouseleave)="stopDrag()"
            ></canvas>
            <div
              class="sl-cursor"
              [style.left.px]="cursorX"
              [style.top.px]="cursorY"
            ></div>
          </div>
          <div class="hue-area">
            <canvas
              #hueCanvas
              class="hue-canvas"
              width="20"
              height="200"
              (mousedown)="startHueDrag($event)"
              (mousemove)="onHueDrag($event)"
              (mouseup)="stopDrag()"
            ></canvas>
            <div
              class="hue-cursor"
              [style.top.px]="hueY"
            ></div>
          </div>
          <div class="input-row">
            <input
              type="text"
              class="hex-input"
              [value]="color"
              (input)="onHexInput($event)"
              maxlength="7"
              placeholder="#000000"
            />
          </div>
          @if (history.length > 0) {
            <div class="color-history">
              @for (h of history; track h) {
                <div
                  class="history-swatch"
                  [style.background]="h"
                  (click)="selectHistory(h)"
                ></div>
              }
            </div>
          }
        </div>
      }
    </div>
  `,
  styleUrl: './color-picker.component.scss',
})
export class ColorPickerComponent implements AfterViewInit {
  @Input() color: string = '#6c5ce7';
  @Input() label: string = 'Color';
  @Output() colorChange = new EventEmitter<string>();

  @ViewChild('slCanvas') slCanvasRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('hueCanvas') hueCanvasRef!: ElementRef<HTMLCanvasElement>;

  isOpen = false;
  cursorX = 160;
  cursorY = 40;
  hueY = 40;
  history: string[] = [];

  private dragging: 'sl' | 'hue' | null = null;
  private hsl = { h: 270, s: 80, l: 60 };

  ngAfterViewInit(): void {
    this.loadHistory();
    this.setFromHex(this.color);
  }

  toggleOpen(): void {
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      setTimeout(() => {
        this.drawSLCanvas();
        this.drawHueCanvas();
        this.updateCursorsFromHSL();
      });
    }
  }

  private drawSLCanvas(): void {
    const canvas = this.slCanvasRef?.nativeElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const w = canvas.width;
    const h = canvas.height;

    ctx.fillStyle = this.hslToCss(this.hsl.h, 100, 50);
    ctx.fillRect(0, 0, w, h);

    const gradWhite = ctx.createLinearGradient(0, 0, w, 0);
    gradWhite.addColorStop(0, 'rgba(255,255,255,1)');
    gradWhite.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gradWhite;
    ctx.fillRect(0, 0, w, h);

    const gradBlack = ctx.createLinearGradient(0, 0, 0, h);
    gradBlack.addColorStop(0, 'rgba(0,0,0,0)');
    gradBlack.addColorStop(1, 'rgba(0,0,0,1)');
    ctx.fillStyle = gradBlack;
    ctx.fillRect(0, 0, w, h);
  }

  private drawHueCanvas(): void {
    const canvas = this.hueCanvasRef?.nativeElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const h = canvas.height;

    const gradient = ctx.createLinearGradient(0, 0, 0, h);
    const stops = [
      '#ff0000', '#ffff00', '#00ff00', '#00ffff',
      '#0000ff', '#ff00ff', '#ff0000',
    ];
    stops.forEach((color, i) => {
      gradient.addColorStop(i / (stops.length - 1), color);
    });
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, h);
  }

  startSLDrag(e: MouseEvent): void { this.dragging = 'sl'; this.updateSLFromEvent(e); }
  startHueDrag(e: MouseEvent): void { this.dragging = 'hue'; this.updateHueFromEvent(e); }
  onSLDrag(e: MouseEvent): void { if (this.dragging === 'sl') this.updateSLFromEvent(e); }
  onHueDrag(e: MouseEvent): void { if (this.dragging === 'hue') this.updateHueFromEvent(e); }
  stopDrag(): void { this.dragging = null; }

  private updateSLFromEvent(e: MouseEvent): void {
    const canvas = this.slCanvasRef?.nativeElement;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const y = Math.max(0, Math.min(e.clientY - rect.top, rect.height));
    this.cursorX = x;
    this.cursorY = y;
    this.hsl.s = Math.round((x / rect.width) * 100);
    this.hsl.l = Math.round((1 - y / rect.height) * 100);
    this.updateColor();
  }

  private updateHueFromEvent(e: MouseEvent): void {
    const canvas = this.hueCanvasRef?.nativeElement;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const y = Math.max(0, Math.min(e.clientY - rect.top, rect.height));
    this.hueY = y;
    this.hsl.h = Math.round((y / rect.height) * 360);
    this.updateColor();
  }

  private updateColor(): void {
    this.color = this.hslToHex(this.hsl.h, this.hsl.s, this.hsl.l);
    this.drawSLCanvas();
    this.colorChange.emit(this.color);
  }

  private setFromHex(hex: string): void {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const l = (max + min) / 2;
    let s = 0;
    let h = 0;
    if (max !== min) {
      s = l > 0.5 ? (max - min) / (2 - max - min) : (max - min) / (max + min);
      if (max === r) h = ((g - b) / (max - min)) * 60;
      else if (max === g) h = (2 + (b - r) / (max - min)) * 60;
      else h = (4 + (r - g) / (max - min)) * 60;
    }
    this.hsl = { h: Math.round(h + 360) % 360, s: Math.round(s * 100), l: Math.round(l * 100) };
  }

  private updateCursorsFromHSL(): void {
    const slCanvas = this.slCanvasRef?.nativeElement;
    if (slCanvas) {
      this.cursorX = (this.hsl.s / 100) * slCanvas.width;
      this.cursorY = (1 - this.hsl.l / 100) * slCanvas.height;
    }
    const hueCanvas = this.hueCanvasRef?.nativeElement;
    if (hueCanvas) {
      this.hueY = (this.hsl.h / 360) * hueCanvas.height;
    }
  }

  private hslToHex(h: number, s: number, l: number): string {
    s /= 100;
    l /= 100;
    const a = s * Math.min(l, 1 - l);
    const f = (n: number) => {
      const k = (n + h / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color)
        .toString(16)
        .padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
  }

  private hslToCss(h: number, s: number, l: number): string {
    return `hsl(${h}, ${s}%, ${l}%)`;
  }

  onHexInput(e: Event): void {
    const input = (e.target as HTMLInputElement).value;
    if (/^#[0-9a-fA-F]{6}$/.test(input)) {
      this.setFromHex(input);
      this.color = input;
      this.updateCursorsFromHSL();
      this.drawSLCanvas();
      this.colorChange.emit(this.color);
    } else if (input.length <= 7) {
      this.color = input;
    }
  }

  selectHistory(hex: string): void {
    this.setFromHex(hex);
    this.color = hex;
    this.updateCursorsFromHSL();
    this.drawSLCanvas();
    this.colorChange.emit(this.color);
    this.addToHistory(hex);
  }

  notifyApplied(): void {
    this.addToHistory(this.color);
  }

  private addToHistory(hex: string): void {
    this.history = [hex, ...this.history.filter(h => h !== hex)].slice(0, MAX_HISTORY);
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(this.history));
    } catch { /* localStorage may be unavailable */ }
  }

  private loadHistory(): void {
    try {
      const stored = localStorage.getItem(HISTORY_KEY);
      if (stored) this.history = JSON.parse(stored);
    } catch {
      this.history = [];
    }
  }

  @HostListener('document:click', ['$event'])
  onOutsideClick(e: MouseEvent): void {
    if (this.isOpen) {
      const target = e.target as HTMLElement;
      if (!target.closest('.color-picker')) {
        this.isOpen = false;
      }
    }
  }
}
