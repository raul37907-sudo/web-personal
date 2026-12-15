import { Component, ElementRef, ViewChild, afterNextRender, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-vista-matrix',
  standalone: true,
  templateUrl: './vista-matrix.html',
  styleUrl: './vista-matrix.css'
})
export class VistaMatrix implements OnDestroy {
  @ViewChild('matrixCanvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
  private intervalId: any;

  constructor() {
    // Se ejecuta solo en el navegador para evitar errores con SSR
    afterNextRender(() => {
      this.iniciarEfectoMatrix();
    });
  }

  private iniciarEfectoMatrix(): void {
    const canvas = this.canvasRef.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Ajusta la resolución interna del canvas al tamaño real de los 5cm x 100vh
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Caracteres estilo Matrix (katakana, números y letras)
    const caracteres = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトホモヨョロヲゴゾドボポヴッン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const tamanoFuente = 16;
    const columnas = Math.floor(canvas.width / tamanoFuente);

    // Arreglo que guarda la posición vertical (Y) de cada columna de lluvia
    const gotas: number[] = Array(columnas).fill(1);

    const dibujar = () => {
      // Pinta un velo negro semitransparente para crear la estela que se desvanece
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Color verde neón clásico y tipografía
      ctx.fillStyle = '#0F0';
      ctx.font = `${tamanoFuente}px monospace`;

      for (let i = 0; i < gotas.length; i++) {
        // Elige un caracter al azar
        const texto = caracteres.charAt(Math.floor(Math.random() * caracteres.length));

        // Dibuja el caracter en su columna (X) y altura actual (Y)
        ctx.fillText(texto, i * tamanoFuente, gotas[i] * tamanoFuente);

        // Reinicia la gota arriba de forma aleatoria cuando llega al fondo
        if (gotas[i] * tamanoFuente > canvas.height && Math.random() > 0.975) {
          gotas[i] = 0;
        }
        gotas[i]++;
      }
    };

    // Ejecuta la animación a ~25 cuadros por segundo
    this.intervalId = setInterval(dibujar, 80);
  }

  ngOnDestroy(): void {
    // Limpia el temporizador si el componente se destruye
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}
