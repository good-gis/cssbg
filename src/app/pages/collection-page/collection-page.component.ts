import { Component, OnInit, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { CollectionService } from '../../services/collection.service';
import { PresetRegistryService } from '../../services/preset-registry.service';
import { SavedItem } from '../../models/preset.model';

@Component({
  selector: 'app-collection-page',
  imports: [RouterLink, DatePipe],
  template: `
    <div class="collection-page">
      <h1 class="page-title">My Collection</h1>

      @if (items().length === 0) {
        <div class="empty-state">
          <p class="empty-text">Your saved backgrounds will appear here.</p>
          <a routerLink="/" class="browse-link">Browse Gallery</a>
        </div>
      } @else {
        <div class="collection-grid">
          @for (item of items(); track item.id) {
            <div class="collection-card">
              <div class="card-info">
                <h3>{{ item.name }}</h3>
                <p class="card-meta">
                  {{ presetName(item.presetId) }} — {{ item.createdAt | date:'mediumDate' }}
                </p>
              </div>
              <div class="card-actions">
                <a [routerLink]="['/constructor', item.presetId]" [queryParams]="item.values" class="action-link">
                  Edit
                </a>
                <button class="action-link danger" (click)="onDelete(item.id)">
                  Delete
                </button>
              </div>
            </div>
          }
        </div>
      }
    </div>
  `,
  styleUrl: './collection-page.component.scss',
})
export class CollectionPageComponent implements OnInit {
  private collectionService = inject(CollectionService);
  private registry = inject(PresetRegistryService);

  items = signal<SavedItem[]>([]);

  ngOnInit(): void {
    this.items.set(this.collectionService.getAll());
  }

  presetName(presetId: string): string {
    return this.registry.get(presetId)?.name ?? presetId;
  }

  onDelete(id: string): void {
    if (confirm('Delete this saved background?')) {
      this.collectionService.delete(id);
      this.items.set(this.collectionService.getAll());
    }
  }
}
