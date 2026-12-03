import { Component } from '@angular/core';

@Component({
  selector: 'app-data',
  templateUrl: './data.component.html',
  styleUrls: ['./data.component.css'],
})
export class DataComponent {
  readonly features = [
    {
      icon: 'ph-lightning',
      title: 'Reacción inmediata',
      text: 'Ante cualquier situación respondemos de manera rápida y eficaz, ya sea para atender tus necesidades, resolver problemas inesperados o adaptarnos a cambios en el mercado.',
    },
    {
      icon: 'ph-package',
      title: 'Productos disponibles',
      text: 'Explora nuestra amplia gama de productos disponibles y encuentra la solución perfecta para tus necesidades en cualquier momento.',
    },
    {
      icon: 'ph-user-gear',
      title: 'Servicios profesionales',
      text: 'Confía en nuestros servicios profesionales para obtener asesoramiento experto y soluciones a la medida de tus requerimientos.',
    },
  ];
}
