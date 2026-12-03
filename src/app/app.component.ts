import { AfterViewInit, Component, HostListener, NgZone, OnDestroy } from '@angular/core';
import { SITE } from './site-config';

interface NavItem {
  id: string;
  label: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements AfterViewInit, OnDestroy {
  readonly site = SITE;

  readonly nav: NavItem[] = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'empresa', label: 'Empresa' },
    { id: 'productos', label: 'Productos' },
    { id: 'galeria', label: 'Galería' },
    { id: 'contacto', label: 'Contacto' },
  ];

  /** Sección visible en pantalla: solo ese enlace se subraya. */
  active = 'inicio';
  /** El header se vuelve sólido al bajar del banner. */
  scrolled = false;
  menuOpen = false;

  private observer?: IntersectionObserver;

  constructor(private zone: NgZone) {}

  ngAfterViewInit(): void {
    this.onScroll();
    if (!('IntersectionObserver' in window)) return;

    // Marca como activa la sección que ocupa la franja central de la pantalla
    this.observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) {
          this.zone.run(() => (this.active = visible.target.id));
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    for (const item of this.nav) {
      const section = document.getElementById(item.id);
      if (section) this.observer.observe(section);
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const scrolled = window.scrollY > 40;
    if (scrolled !== this.scrolled) this.scrolled = scrolled;
  }

  @HostListener('document:keydown.escape')
  closeMenu(): void {
    this.menuOpen = false;
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  select(id: string): void {
    this.active = id;
    this.menuOpen = false;
  }
}
