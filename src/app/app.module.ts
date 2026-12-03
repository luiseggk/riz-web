import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MainComponent } from './components/main/main.component';
import { InformationComponent } from './components/information/information.component';
import { ServicesComponent } from './components/services/services.component';
import { DataComponent } from './components/data/data.component';
import { GalleryComponent } from './components/gallery/gallery.component';
import { FooterComponent } from './components/footer/footer.component';
import { RevealDirective } from './shared/reveal.directive';
import { CountUpDirective } from './shared/count-up.directive';

@NgModule({
  declarations: [
    AppComponent,
    MainComponent,
    InformationComponent,
    ServicesComponent,
    DataComponent,
    GalleryComponent,
    FooterComponent,
    RevealDirective,
    CountUpDirective,
  ],
  imports: [BrowserModule, AppRoutingModule],
  bootstrap: [AppComponent],
})
export class AppModule {}
