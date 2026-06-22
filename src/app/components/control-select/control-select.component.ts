import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'control-select',
  template: `
    <div class="select-control">
      <label class="select-label">{{ label }}</label>
      <select
        class="select-input"
        [value]="value"
        (change)="onChange($event)"
      >
        @for (opt of options; track opt.value) {
          <option [value]="opt.value">{{ opt.label }}</option>
        }
      </select>
    </div>
  `,
  styleUrl: './control-select.component.scss',
})
export class ControlSelectComponent {
  @Input() label: string = '';
  @Input() value: string = '';
  @Input() options: { value: string; label: string }[] = [];
  @Output() valueChange = new EventEmitter<string>();

  onChange(e: Event): void {
    const val = (e.target as HTMLSelectElement).value;
    this.valueChange.emit(val);
  }
}
