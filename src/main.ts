import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app';
import { PresetRegistryService } from './app/services/preset-registry.service';
import { ALL_PRESETS } from './app/presets';

bootstrapApplication(AppComponent, appConfig).then(appRef => {
  const registry = appRef.injector.get(PresetRegistryService);
  registry.register(ALL_PRESETS);
}).catch(err => console.error(err));
