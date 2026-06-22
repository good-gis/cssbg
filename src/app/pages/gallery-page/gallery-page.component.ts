import { Component, OnInit, computed, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PresetRegistryService } from '../../services/preset-registry.service';
import { PresetCardComponent } from '../../components/preset-card/preset-card.component';
import { PresetCategory } from '../../models/preset.model';

const CATEGORY_LABELS: Record<PresetCategory, string> = {
  gradients: 'Gradients',
  geometry: 'Geometry',
  particles: 'Particles',
  waves: 'Waves',
  patterns: 'Patterns',
  noise: 'Noise',
};

@Component({
  selector: 'app-gallery-page',
  imports: [FormsModule, PresetCardComponent],
  template: `
    <div class="gallery-page">
      <section class="gallery-hero">
        <h1 class="hero-title">CSS Backgrounds</h1>
        <p class="hero-subtitle">
          Beautiful, customizable CSS backgrounds for your next project.
          Pick one, tweak the colors, copy the code.
        </p>
      </section>

      <div class="gallery-toolbar">
        <input
          type="text"
          class="search-input"
          placeholder="Search backgrounds..."
          [ngModel]="searchQuery()"
          (ngModelChange)="onSearch($event)"
        />

        <div class="category-filters">
          <button
            class="filter-chip"
            [class.active]="activeCategory() === null"
            (click)="setCategory(null)"
          >
            All
          </button>
          @for (cat of categories(); track cat) {
            <button
              class="filter-chip"
              [class.active]="activeCategory() === cat"
              (click)="setCategory(cat)"
            >
              {{ categoryLabel(cat) }}
            </button>
          }
        </div>
      </div>

      <div class="preset-grid">
        @for (preset of filteredPresets(); track preset.id) {
          <preset-card [preset]="preset"></preset-card>
        }
      </div>

      @if (filteredPresets().length === 0) {
        <div class="empty-state">
          <p>No backgrounds found. Try a different search term.</p>
        </div>
      }
    </div>
  `,
  styleUrl: './gallery-page.component.scss',
})
export class GalleryPageComponent implements OnInit {
  private registry = inject(PresetRegistryService);

  searchQuery = signal('');
  activeCategory = signal<PresetCategory | null>(null);
  categories = signal<PresetCategory[]>([]);

  filteredPresets = computed(() => {
    let presets: ReturnType<typeof this.registry.getAll> = this.registry.getAll();
    const cat = this.activeCategory();
    if (cat) {
      presets = this.registry.getByCategory(cat);
    }
    const query = this.searchQuery().toLowerCase().trim();
    if (query) {
      presets = presets.filter(
        p =>
          p.name.toLowerCase().includes(query) ||
          p.tags.some(t => t.toLowerCase().includes(query)) ||
          p.description.toLowerCase().includes(query)
      );
    }
    return presets;
  });

  ngOnInit(): void {
    this.categories.set(this.registry.getCategories());
  }

  onSearch(query: string): void {
    this.searchQuery.set(query);
  }

  setCategory(cat: PresetCategory | null): void {
    this.activeCategory.set(cat);
  }

  categoryLabel(cat: PresetCategory): string {
    return CATEGORY_LABELS[cat];
  }
}
