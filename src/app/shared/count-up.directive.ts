import { Directive, ElementRef, Input, OnDestroy, OnInit } from '@angular/core';

/**
 * Anima un número desde 0 hasta `appCountUp` cuando el elemento entra en pantalla.
 * Uso: <span [appCountUp]="150" prefix="+"></span>
 */
@Directive({
  selector: '[appCountUp]',
})
export class CountUpDirective implements OnInit, OnDestroy {
  @Input('appCountUp') target = 0;
  @Input() prefix = '';
  @Input() duration = 1600;

  private observer?: IntersectionObserver;
  private frame?: number;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngOnInit(): void {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      this.render(this.target);
      return;
    }

    this.render(0);
    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          this.observer?.disconnect();
          this.animate();
        }
      },
      { threshold: 0.5 },
    );
    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.frame) cancelAnimationFrame(this.frame);
  }

  private animate(): void {
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / this.duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      this.render(Math.round(this.target * eased));
      if (progress < 1) this.frame = requestAnimationFrame(step);
    };
    this.frame = requestAnimationFrame(step);
  }

  private render(value: number): void {
    this.el.nativeElement.textContent = `${this.prefix}${value}`;
  }
}
