import { TestBed } from '@angular/core/testing';
import { CssBuilderService } from './css-builder.service';

describe('CssBuilderService', () => {
  let service: CssBuilderService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CssBuilderService);
  });

  it('should replace a single placeholder', () => {
    const result = service.build('background: {{color}};', { color: '#ff0000' });
    expect(result).toBe('background: #ff0000;');
  });

  it('should replace multiple placeholders', () => {
    const template = `background: linear-gradient({{angle}}deg, {{from}}, {{to}});`;
    const values = { angle: 45, from: '#ff0000', to: '#0000ff' };
    const result = service.build(template, values);
    expect(result).toBe('background: linear-gradient(45deg, #ff0000, #0000ff);');
  });

  it('should leave unmatched placeholders unchanged', () => {
    const result = service.build('color: {{unknown}};', {});
    expect(result).toBe('color: {{unknown}};');
  });

  it('should handle empty template', () => {
    const result = service.build('', { color: '#fff' });
    expect(result).toBe('');
  });

  it('should handle empty values', () => {
    const result = service.build('body { }', {});
    expect(result).toBe('body { }');
  });

  it('should handle number values converted to string', () => {
    const result = service.build('--size: {{size}}px;', { size: 42 });
    expect(result).toBe('--size: 42px;');
  });
});
