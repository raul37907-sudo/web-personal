import { Component, signal, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { VistaMatrix } from './vista-matrix/vista-matrix';
import { MenuSuperior } from './menu-superior/menu-superior';
import { Portafolio } from './portafolio/portafolio';
import { SobreMi } from './sobre-mi/sobre-mi';
import { CursosOnline } from './cursos-online/cursos-online';

@Component({
  imports: [RouterOutlet, VistaMatrix, MenuSuperior, Portafolio, SobreMi, CursosOnline],
  standalone: true,
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('López Aguilar Raúl Omar');

  private readonly platformId = inject(PLATFORM_ID);
  private readonly telefono = '525581101506';
  private readonly mensaje = encodeURIComponent('Hola, vi tu portafolio');

  whatsAppUrl = `https://wa.me{this.telefono}?text=${this.mensaje}`;

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const esMovil = /Android|iPhone|iPad|iPod|Opera Mini|IEMobile/i.test(navigator.userAgent);

      this.whatsAppUrl = esMovil
        ? `https://wa.me/${this.telefono}?text=${this.mensaje}`
        : `https://web.whatsapp.com/send?phone=${this.telefono}&text=${this.mensaje}`;
    }
  }
}


