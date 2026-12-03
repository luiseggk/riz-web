import { Component } from '@angular/core';
import { SITE } from '../../site-config';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css'],
})
export class FooterComponent {
  readonly site = SITE;
  readonly year = new Date().getFullYear();
  readonly socials = SITE.social.filter((s) => !!s.url);
}
