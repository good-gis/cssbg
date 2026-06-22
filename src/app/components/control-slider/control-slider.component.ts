import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'control-slider',
  template: `
    <div class="slider-control">
      <div class="slider-header">
        <label class="slider-label">{{ label }}</label>
        <span class="slider-value">{{ displayValue() }}</span>
      </div>
      <input
        type="range"
        class="slider-input"
        [min]="min"
        [max]="max"
        [step]="step"
        [value]="value"
        (input)="onInput($event)"
      />
    </div>
  `,
  styleUrl: './control-slider.component.scss',
})
export class ControlSliderComponent {
  @Input() label: string = '';
  @Input() value: number = 0;
  @Input() min: number = 0;
  @Input() max: number = 100;
  @Input() step: number = 1;
  @Output() valueChange = new EventEmitter<number>();

  displayValue(): string {
    if (this.step < 1) return this.value.toFixed(1);
    return String(Math.round(this.value));
  }

  onInput(e: Event): void {
    const val = parseFloat((e.target as HTMLInputElement).value);
    this.value = val;
    this.valueChange.emit(val);
  }
}
