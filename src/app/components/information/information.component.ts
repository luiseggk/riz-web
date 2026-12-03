import { Component } from '@angular/core';

@Component({
  selector: 'app-information',
  templateUrl: './information.component.html',
  styleUrls: ['./information.component.css'],
})
export class InformationComponent {
  readonly cards = [
    {
      icon: 'ph-buildings',
      title: 'Empresa',
      text: 'Refacciones Industriales de Zapopan es una empresa especializada en la comercialización y asesoría para el suministro de partes y refacciones para la industria. Contamos con las mejores marcas de nivel nacional e internacional y una amplia variedad de productos.',
    },
    {
      icon: 'ph-eye',
      title: 'Nuestra Visión',
      text: 'Ser el aliado de confianza en soluciones integrales de refacciones industriales, con la mejor asesoría técnica y productos de la más alta calidad, con amplio surtido, dando como resultado el mejor valor para su empresa.',
    },
    {
      icon: 'ph-target',
      title: 'Nuestra Misión',
      text: 'Brindar siempre un excelente servicio a nuestros socios comerciales, ofreciendo soluciones innovadoras y siendo relevantes en sus proyectos diarios, para generar relaciones de largo plazo.',
    },
  ];
}
