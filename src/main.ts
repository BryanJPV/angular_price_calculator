import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
// Importa el preset del tema que quieras, por ejemplo Lara
import Lara from '@primeuix/themes/lara';

import { AppComponent } from '../src/app/app.component';

bootstrapApplication(AppComponent, {
  providers: [
    provideAnimationsAsync(),
    providePrimeNG({
      theme: {
        preset: Lara,
        // Puedes pasar opciones adicionales si lo necesitas:
        options: {
          // configuraciones de tema, prefijos, darkModeSelector, etc.
        }
      },
      // también puedes activar ripple si quieres
      ripple: true
    })
  ],
}).catch(err => console.error(err));