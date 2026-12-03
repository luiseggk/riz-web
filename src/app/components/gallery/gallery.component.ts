import { Component, HostListener } from '@angular/core';

type Category = 'transmision' | 'fluidos' | 'rodamientos' | 'servicio';

export interface GalleryImage {
  src: string;
  alt: string;
  category: Category;
}

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css'],
})
export class GalleryComponent {
  private readonly route = 'assets/img/gallery/';

  readonly filters: { id: Category | 'todos'; label: string }[] = [
    { id: 'todos', label: 'Todos' },
    { id: 'transmision', label: 'Transmisión' },
    { id: 'rodamientos', label: 'Rodamientos' },
    { id: 'fluidos', label: 'Hidráulica y neumática' },
    { id: 'servicio', label: 'Servicio' },
  ];

  /** Para agregar fotos: ponlas en src/assets/img/gallery/ y añádelas aquí. */
  readonly images: GalleryImage[] = [
    { src: '1.webp', alt: 'Instalación hidráulica industrial con válvulas y tuberías', category: 'fluidos' },
    { src: '2.webp', alt: 'Engranes y rodamientos de rodillos cónicos', category: 'transmision' },
    { src: '5.webp', alt: 'Componentes de transmisión en línea de producción', category: 'transmision' },
    { src: 'baleros.webp', alt: 'Rodamientos y baleros industriales', category: 'rodamientos' },
    { src: '7.webp', alt: 'Técnico realizando mantenimiento a maquinaria', category: 'servicio' },
    { src: 'aplicacionesneumaticas.webp', alt: 'Aplicaciones neumáticas en maquinaria automatizada', category: 'fluidos' },
    { src: 'bandadetransmision.webp', alt: 'Banda de transmisión dentada', category: 'transmision' },
  ].map((img) => ({ ...img, src: this.route + img.src }) as GalleryImage);

  filter: Category | 'todos' = 'todos';
  /** Índice dentro de `visible` de la foto abierta en el visor, o null si está cerrado. */
  openIndex: number | null = null;

  get visible(): GalleryImage[] {
    return this.filter === 'todos' ? this.images : this.images.filter((i) => i.category === this.filter);
  }

  setFilter(id: Category | 'todos'): void {
    this.filter = id;
  }

  open(index: number): void {
    this.openIndex = index;
    document.body.style.overflow = 'hidden';
  }

  close(): void {
    this.openIndex = null;
    document.body.style.overflow = '';
  }

  next(step: number): void {
    if (this.openIndex === null) return;
    const total = this.visible.length;
    this.openIndex = (this.openIndex + step + total) % total;
  }

  @HostListener('document:keydown', ['$event'])
  onKey(event: KeyboardEvent): void {
    if (this.openIndex === null) return;
    if (event.key === 'Escape') this.close();
    if (event.key === 'ArrowRight') this.next(1);
    if (event.key === 'ArrowLeft') this.next(-1);
  }

  trackBySrc(_: number, img: GalleryImage): string {
    return img.src;
  }
}
