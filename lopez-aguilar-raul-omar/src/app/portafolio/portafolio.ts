import { Component, computed, signal } from '@angular/core';

interface TarjetaProyecto {
  titulo: string;
  descripcion: string;
  imagen: string;
  alt: string;
  enlace: string;
  textoEnlace: string;
}

interface PestanaPortafolio {
  id: string;
  titulo: string;
  subtitulo: string;
  parrafos: string[];
  enlacePrincipal?: {
    url: string;
    texto: string;
  };
  tarjetas: TarjetaProyecto[];
}

@Component({
  selector: 'app-portafolio',
  standalone: true,
  templateUrl: './portafolio.html',
  styleUrl: './portafolio.css',
})
export class Portafolio {
  readonly pestanas: PestanaPortafolio[] = [
    {
      id: 'e-commerce',
      titulo: 'E-Commerce',
      subtitulo: 'Descripción, proyecto E-Commerce.',
      parrafos: [
        'Este proyecto es un e-commerce desarrollado con Angular, que permite a los usuarios explorar y comprar productos en línea. La aplicación cuenta con una interfaz de usuario intuitiva y atractiva, así como funcionalidades como la búsqueda de productos, la gestión del carrito de compras y el proceso de pago seguro, descarga de un PDF para el consumidor confirmando el pedido y el envío de una notificación por medio de WhatsApp confirmando el pedido hacia el vendedor. Además, se ha implementado un sistema de autenticación para garantizar la seguridad de los datos del usuario, preparado para consumir un microservicio para la conexión a la base de datos e implementar el logueo seguro con JWT en el back-end.',
        'Este proyecto lo puedes usar en línea con un usuario genérico de prueba: user: test@gmail.com | password: 1234. Con estos datos podrás ingresar a la aplicación y probar todas las funcionalidades del e-commerce, incluyendo la búsqueda de productos, la gestión del carrito de compras y el proceso de pago seguro.',
      ],
      enlacePrincipal: {
        url: 'https://angular-front-login.vercel.app',
        texto: 'e-commerce',
      },


      tarjetas: [
        {
          titulo: 'Vista principal',
          descripcion: "Catálogo de productos por categorías, búsqueda y ordenamiento en K'onol Kalli.",
          imagen: 'imagen-e-commer/principal.png',
          alt: 'Pantalla principal del e-commerce',
          enlace: 'https://angular-front-login.vercel.app',
          textoEnlace: 'Abrir demo',
        },
        {
          titulo: 'Inicio de sesión',
          descripcion: 'Acceso de usuarios con autenticación preparada para JWT en el back-end.',
          imagen: 'imagen-e-commer/login.png',
          alt: 'Pantalla de inicio de sesión del e-commerce',
          enlace: 'https://angular-front-login.vercel.app',
          textoEnlace: 'Probar login',
        },
        {
          titulo: 'Registro de usuario',
          descripcion: 'Formulario para dar de alta nuevas cuentas dentro de la aplicación.',
          imagen: 'imagen-e-commer/registro.png',
          alt: 'Pantalla de registro de usuario',
          enlace: 'https://angular-front-login.vercel.app',
          textoEnlace: 'Abrir demo',
        },
        {
          titulo: 'Validaciones de formulario',
          descripcion: 'Control de campos requeridos y mensajes de error antes de enviar datos.',
          imagen: 'imagen-e-commer/validaciones.png',
          alt: 'Validaciones en los formularios del e-commerce',
          enlace: 'https://angular-front-login.vercel.app',
          textoEnlace: 'Abrir demo',
        },
        {
          titulo: 'Carrito de compras',
          descripcion: 'Gestión de productos agregados, cantidades y cálculo del total.',
          imagen: 'imagen-e-commer/cart.png',
          alt: 'Vista del carrito de compras',
          enlace: 'https://angular-front-login.vercel.app',
          textoEnlace: 'Abrir demo',
        },
        {
          titulo: 'Confirmación de compra',
          descripcion: 'Resumen del pedido con descarga de PDF y notificación por WhatsApp al vendedor.',
          imagen: 'imagen-e-commer/compra.png',
          alt: 'Pantalla de confirmación de compra',
          enlace: 'https://angular-front-login.vercel.app',
          textoEnlace: 'Abrir demo',
        },
      ],

    },
    {
      id: 'gato',
      titulo: 'juego  del  gato',
      subtitulo: 'Contenido correspondiente al  juego  del  gato  o  tres  en  raya.',
      parrafos: [],
      tarjetas: [
        {
          titulo: 'Proyecto del juego del gato',
          descripcion: 'Descripción breve de tu participación o solución.',
          imagen: 'imagenes/gato.png',
          alt: 'Imagen de ejemplo del juego del gato',
          enlace: 'https://vercel.app',
          textoEnlace: 'Abrir enlace',
        },
      ],
    },
    {
      id: 'club-escom',
      titulo: 'Club de Algoritmia de la ESCOM IPN',
      subtitulo: 'Actividades, concursos o proyectos del club.',
      parrafos: [],
      tarjetas: [
        {
          titulo: 'Concursos y talleres',
          descripcion: 'Material y ejercicios trabajados en el club.',
          imagen: 'imagenes/club-escom.png',
          alt: 'Club de Algoritmia ESCOM',
          enlace: 'https://vercel.app',
          textoEnlace: 'Ver detalles',
        },
      ],
    },
    {
      id: 'red-ipn',
      titulo: 'Red Académica de Programación Competitiva del IPN',
      subtitulo: 'Información y proyectos dentro de la red académica.',
      parrafos: [],
      tarjetas: [
        {
          titulo: 'Encuentros académicos',
          descripcion: 'Resumen de actividades y proyectos en la red.',
          imagen: 'imagenes/red-ipn.png',
          alt: 'Red Académica IPN',
          enlace: 'https://vercel.app',
          textoEnlace: 'Explorar',
        },
      ],
    },
  ];

  readonly tabActiva = signal<string>(this.pestanas[0].id);

  readonly pestanaActual = computed(
    () => this.pestanas.find((p) => p.id === this.tabActiva()) ?? this.pestanas[0]
  );

  seleccionarTab(id: string): void {
    this.tabActiva.set(id);
    this.indiceModal.set(null);
  }
  readonly indiceModal = signal<number | null>(null);

  readonly imagenActiva = computed(() => {
    const indice = this.indiceModal();
    if (indice === null) return null;
    return this.pestanaActual().tarjetas[indice] ?? null;
  });

  abrirModal(indice: number): void {
    this.indiceModal.set(indice);
  }

  cerrarModal(): void {
    this.indiceModal.set(null);
  }

  anteriorImagen(): void {
    const total = this.pestanaActual().tarjetas.length;
    const actual = this.indiceModal();
    if (actual === null || total <= 1) return;
    this.indiceModal.set((actual - 1 + total) % total);
  }

  siguienteImagen(): void {
    const total = this.pestanaActual().tarjetas.length;
    const actual = this.indiceModal();
    if (actual === null || total <= 1) return;
    this.indiceModal.set((actual + 1) % total);
  }

}
