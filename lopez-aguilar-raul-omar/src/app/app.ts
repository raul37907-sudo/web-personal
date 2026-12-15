import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { VistaMatrix } from './vista-matrix/vista-matrix';
import { MenuSuperior } from './menu-superior/menu-superior';
import { Portafolio } from './portafolio/portafolio';
import { SobreMi } from './sobre-mi/sobre-mi';

@Component({
  imports: [RouterOutlet, VistaMatrix, MenuSuperior, Portafolio, SobreMi],
  standalone: true,
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('López  Aguilar Raúl Omar');
}
