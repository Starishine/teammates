import { Component } from '@angular/core';

/**
 * Features page.
 */
@Component({
  selector: 'tm-features-page',
  templateUrl: './features-page.component.html',
  styleUrls: ['./features-page.component.scss'],
})
export class FeaturesPageComponent {
    scrollToTop(): void {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
}
