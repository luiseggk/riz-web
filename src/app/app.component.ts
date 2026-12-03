import { Component, ElementRef, ViewChild } from '@angular/core';
import { transition, trigger, useAnimation } from '@angular/animations';
import { bounce } from 'ng-animate';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  animations: [trigger('bounce', [transition('* => *', useAnimation(bounce))])],
})
export class AppComponent {
  @ViewChild('checkmenu') checkmenu?: ElementRef<HTMLInputElement>;

  /** Opción del menú activa: 1 Inicio, 2 Empresa, 3 Galería, 4 Contacto */
  active = 1;

  setActive(option: number): void {
    this.active = option;
    // Cierra el menú en móvil
    if (this.checkmenu) {
      this.checkmenu.nativeElement.checked = false;
    }
  }
}
