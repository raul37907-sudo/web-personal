import { Component, PLATFORM_ID, inject } from '@angular/core';
import { VistaMatrix } from '../vista-matrix/vista-matrix';
import { isPlatformBrowser } from '@angular/common';

@Component({
  imports: [VistaMatrix],
  selector: 'app-menu-superior',
  styleUrl: './menu-superior.css',
  templateUrl: './menu-superior.html',
})
export class MenuSuperior {
   private readonly platformId = inject(PLATFORM_ID);
  private animacionId: number | null = null;

  irASeccion(event: Event, idSeccion: string, duracionMs = 900): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const destino = document.getElementById(idSeccion);
    if (!destino) {
      return;
    }

    event.preventDefault();

    if (this.animacionId !== null) {
      cancelAnimationFrame(this.animacionId);
    }

    const alturaMenu = 84;
    const inicioY = window.scrollY;
    const destinoY = Math.max(
      0,
      destino.getBoundingClientRect().top + window.scrollY - alturaMenu
    );
    const distancia = destinoY - inicioY;
    const inicioTiempo = performance.now();

    const easeInOutCubic = (t: number): number =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const paso = (ahora: number): void => {
      const progreso = Math.min((ahora - inicioTiempo) / duracionMs, 1);
      const posicionActual = inicioY + distancia * easeInOutCubic(progreso);

      window.scrollTo({ top: posicionActual, behavior: 'instant' });

      if (progreso < 1) {
        this.animacionId = requestAnimationFrame(paso);
      } else {
        this.animacionId = null;
        history.replaceState(null, '', `#${idSeccion}`);
      }
    };

    this.animacionId = requestAnimationFrame(paso);
  }
}
