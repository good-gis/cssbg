import { Component, Input, OnInit, OnDestroy, computed, signal, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { BgPreviewComponent } from '../../components/bg-preview/bg-preview.component';
import { ColorPickerComponent } from '../../components/color-picker/color-picker.component';
import { ControlSliderComponent } from '../../components/control-slider/control-slider.component';
import { ControlSelectComponent } from '../../components/control-select/control-select.component';
import { PresetRegistryService } from '../../services/preset-registry.service';
import { CssBuilderService } from '../../services/css-builder.service';
import { UrlSerializerService } from '../../services/url-serializer.service';
import { ExportService } from '../../services/export.service';
import { CollectionService } from '../../services/collection.service';
import { BgPreset, ControlDef } from '../../models/preset.model';

@Component({
  selector: 'app-constructor-page',
  imports: [
    RouterLink,
    BgPreviewComponent,
    ColorPickerComponent,
    ControlSliderComponent,
    ControlSelectComponent,
  ],
  templateUrl: './constructor-page.component.html',
  styleUrl: './constructor-page.component.scss',
})
export class ConstructorPageComponent implements OnInit, OnDestroy {
  @Input() presetId!: string;

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private registry = inject(PresetRegistryService);
  private cssBuilder = inject(CssBuilderService);
  private urlSerializer = inject(UrlSerializerService);
  private exportService = inject(ExportService);
  private collectionService = inject(CollectionService);

  preset = signal<BgPreset | null>(null);
  values = signal<Record<string, string | number>>({});
  showLanding = signal(false);
  showCode = signal(false);
  error = signal<string | null>(null);
  saveSuccess = signal(false);

  generatedCss = computed(() => {
    const p = this.preset();
    if (!p) return '';
    return this.cssBuilder.build(p.cssTemplate, this.values());
  });

  private querySub?: Subscription;

  ngOnInit(): void {
    if (!this.presetId) {
      this.presetId = this.route.snapshot.paramMap.get('presetId') ?? '';
    }

    const p = this.registry.get(this.presetId);
    if (!p) {
      this.error.set(`Preset "${this.presetId}" not found`);
      return;
    }
    this.preset.set(p);

    const urlValues = this.urlSerializer.parse(this.route.snapshot.queryParams);
    const merged = { ...p.defaults, ...urlValues };
    this.values.set(merged);

    this.querySub = this.route.queryParams.subscribe(params => {
      const fromUrl = this.urlSerializer.parse(params);
      if (Object.keys(fromUrl).length > 0) {
        this.values.update(v => ({ ...v, ...fromUrl }));
      }
    });
  }

  ngOnDestroy(): void {
    this.querySub?.unsubscribe();
  }

  onValueChange(key: string, value: string | number): void {
    this.values.update(v => ({ ...v, [key]: value }));
    this.updateUrl();
  }

  private updateUrl(): void {
    const params = this.urlSerializer.serialize(this.values());
    this.router.navigate([], {
      queryParams: params,
      replaceUrl: true,
    });
  }

  toggleLanding(): void { this.showLanding.update(v => !v); }
  toggleCode(): void { this.showCode.update(v => !v); }

  async onCopyCss(): Promise<void> {
    const p = this.preset();
    if (!p) return;
    await this.exportService.copyCss(p.cssTemplate, this.values());
  }

  async onCopyHtml(): Promise<void> {
    const p = this.preset();
    if (!p) return;
    await this.exportService.copyHtmlAndCss(p.cssTemplate, this.values());
  }

  onSaveToCollection(): void {
    const p = this.preset();
    if (!p) return;
    const name = prompt('Name this background:', p.name);
    if (!name) return;
    this.collectionService.save(name, p.id, this.values());
    this.saveSuccess.set(true);
    setTimeout(() => this.saveSuccess.set(false), 2000);
  }

  onDownloadCss(): void {
    const p = this.preset();
    if (!p) return;
    this.exportService.downloadCss(p.cssTemplate, this.values(), `cssbg-${p.id}`);
  }

  isColorControl(c: ControlDef): c is { type: 'color'; key: string; label: string } {
    return c.type === 'color';
  }
  isRangeControl(c: ControlDef): c is { type: 'range'; key: string; label: string; min: number; max: number; step: number } {
    return c.type === 'range';
  }
  isSelectControl(c: ControlDef): c is { type: 'select'; key: string; label: string; options: { value: string; label: string }[] } {
    return c.type === 'select';
  }
}
