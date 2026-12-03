import { Component } from '@angular/core';
import { transition, trigger, useAnimation } from '@angular/animations';
import { bounce } from 'ng-animate';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css'],
  animations: [trigger('bounce', [transition('* => *', useAnimation(bounce))])],
})
export class ServicesComponent {}
