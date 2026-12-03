import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css'],
})
export class ServicesComponent {
  readonly benefits = [
    {
      icon: 'ph-seal-check',
      title: 'Beneficios',
      text: 'Comercialización y asesoría especializada para el suministro de partes y refacciones para la industria.',
    },
    {
      icon: 'ph-headset',
      title: 'Soporte',
      text: 'Soluciones integrales con la mejor asesoría técnica y productos de la más alta calidad.',
    },
    {
      icon: 'ph-wrench',
      title: 'Mantenimiento',
      text: 'Excelente servicio a nuestros socios comerciales para generar relaciones de largo plazo.',
    },
  ];

  readonly products = [
    { icon: 'ph-circle-notch', name: 'Rodamientos' },
    { icon: 'ph-gear-six', name: 'Transmisión de potencia' },
    { icon: 'ph-drop', name: 'Lubricantes' },
    { icon: 'ph-arrows-left-right', name: 'Transportadores de banda y componentes' },
    { icon: 'ph-pipe', name: 'Hidráulica' },
    { icon: 'ph-wind', name: 'Neumática' },
    { icon: 'ph-circle-dashed', name: 'Sellos' },
    { icon: 'ph-hard-hat', name: 'Productos de seguridad' },
    { icon: 'ph-broadcast', name: 'Sensores' },
  ];
}
