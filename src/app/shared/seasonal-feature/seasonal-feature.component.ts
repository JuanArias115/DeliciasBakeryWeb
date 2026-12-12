import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AnalyticsService } from '../../core/services/analytics.service';
import { WhatsAppService } from '../../core/services/whatsapp.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-seasonal-feature',
  imports: [RouterLink],
  templateUrl: './seasonal-feature.component.html',
  styleUrl: './seasonal-feature.component.css'
})
export class SeasonalFeatureComponent {
  @Input({ required: true }) product!: Product;
  private readonly whatsapp = inject(WhatsAppService);
  private readonly analytics = inject(AnalyticsService);

  get orderLink(): string {
    return this.whatsapp.createLink('Hola Delicias Bakery, quiero información del catálogo de Navidad 2026.');
  }

  trackOrder(): void {
    this.analytics.trackEvent('click_whatsapp', {
      source: 'home_seasonal_feature',
      slug: this.product.slug
    });
  }
}
