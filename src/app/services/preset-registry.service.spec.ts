import { TestBed } from '@angular/core/testing';
import { PresetRegistryService } from './preset-registry.service';
import { BgPreset } from '../models/preset.model';

const mockPresets: BgPreset[] = [
  {
    id: 'test-grad',
    name: 'Test Gradient',
    category: 'gradients',
    tags: ['colorful', 'smooth'],
    description: 'A test gradient',
    cssTemplate: 'body { background: {{color}}; }',
    controls: [],
    defaults: { color: '#fff' },
  },
  {
    id: 'test-wave',
    name: 'Test Wave',
    category: 'waves',
    tags: ['blue', 'calm'],
    description: 'A test wave',
    cssTemplate: '',
    controls: [],
    defaults: {},
  },
];

describe('PresetRegistryService', () => {
  let service: PresetRegistryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PresetRegistryService);
    service.register(mockPresets);
  });

  it('should find preset by id', () => {
    const preset = service.get('test-grad');
    expect(preset).toBeDefined();
    expect(preset!.name).toBe('Test Gradient');
  });

  it('should return undefined for unknown id', () => {
    expect(service.get('nonexistent')).toBeUndefined();
  });

  it('should return all presets', () => {
    expect(service.getAll().length).toBe(2);
  });

  it('should filter by category', () => {
    const waves = service.getByCategory('waves');
    expect(waves.length).toBe(1);
    expect(waves[0].id).toBe('test-wave');
  });

  it('should search by name', () => {
    const results = service.search('gradient');
    expect(results.length).toBe(1);
    expect(results[0].id).toBe('test-grad');
  });

  it('should search by tag', () => {
    const results = service.search('calm');
    expect(results.length).toBe(1);
    expect(results[0].id).toBe('test-wave');
  });

  it('should return all when query is empty', () => {
    const results = service.search('');
    expect(results.length).toBe(2);
  });

  it('should return all unique categories', () => {
    const cats = service.getCategories();
    expect(cats).toContain('gradients');
    expect(cats).toContain('waves');
  });
});
