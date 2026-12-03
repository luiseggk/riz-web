import { Component } from '@angular/core';

export interface GalleryImage {
  itemImageSrc: string;
  thumbnailImageSrc: string;
  alt: string;
  title: string;
}

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css'],
})
export class GalleryComponent {
  imgRoute = './assets/img/gallery/';

  images: GalleryImage[] = [
    '1.jpg',
    '2.jpg',
    '5.jpg',
    '7.jpg',
    'aplicacionesneumaticas.jpg',
    'bandadetransmision.jpg',
  ].map((file) => ({
    itemImageSrc: `${this.imgRoute}${file}`,
    thumbnailImageSrc: `${this.imgRoute}${file}`,
    alt: 'Description for Image 1',
    title: 'Title 1',
  }));

  displayCustom = false;
  activeIndex = 0;
  displayBasic = true;

  responsiveOptions = [
    { breakpoint: '1500px', numVisible: 3 },
    { breakpoint: '1024px', numVisible: 3 },
    { breakpoint: '820px', numVisible: 2 },
    { breakpoint: '560px', numVisible: 1 },
  ];

  imageClick(index: number): void {
    this.activeIndex = index;
    this.displayCustom = true;
  }
}
