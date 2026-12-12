import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { siteConfig } from '../../core/config/site.config';
import { getMinPrice } from '../../core/helpers/product-pricing.helper';
import { AnalyticsService } from '../../core/services/analytics.service';
import { WhatsAppService } from '../../core/services/whatsapp.service';
import { FAQS } from '../../data/faqs.mock';
import { CHRISTMAS_PRODUCTS, PRODUCT_CATEGORY_LABELS, PRODUCTS } from '../../data/products.mock';
import { REVIEWS } from '../../data/reviews.mock';
import { CLOUDINARY_WIDTHS, cldSized } from '../../lib/cloudinary';
import { AccordionComponent } from '../../shared/ui/accordion/accordion.component';
import { BadgeComponent } from '../../shared/ui/badge/badge.component';
import { ButtonComponent } from '../../shared/ui/button/button.component';
import { CardComponent } from '../../shared/ui/card/card.component';
import { IconComponent } from '../../shared/ui/icon/icon.component';
import { ProductImageComponent } from '../../shared/ui/product-image/product-image.component';
import { SectionTitleComponent } from '../../shared/ui/section-title/section-title.component';
import { SeasonalFeatureComponent } from '../../shared/seasonal-feature/seasonal-feature.component';

@Component({
  selector: 'app-home-page',
  imports: [
    RouterLink,
    CurrencyPipe,
    DatePipe,
    ButtonComponent,
    CardComponent,
    BadgeComponent,
    IconComponent,
    ProductImageComponent,
    SectionTitleComponent,
    AccordionComponent,
    SeasonalFeatureComponent
  ],
  templateUrl: './home.page.html',
  styleUrl: './home.page.css'
})
export default class HomePage {
  readonly seasonalProduct = CHRISTMAS_PRODUCTS[0];
  readonly featuredProducts = [...CHRISTMAS_PRODUCTS.filter((product) => ['brownie-navideno', 'casita-de-jengibre', 'ancheta-con-vino'].includes(product.slug)), ...PRODUCTS.filter((product) => product.featured)].slice(0, 6);
  readonly steps = siteConfig.orderSteps;
  readonly reviews = REVIEWS;
  readonly faqs = FAQS;
  readonly config = siteConfig;

  readonly activeReview = signal(0);
  readonly getMinPrice = getMinPrice;
  readonly productImageThumb = (image: string): string => cldSized(image, CLOUDINARY_WIDTHS.thumb);

  constructor(
    private readonly whatsapp: WhatsAppService,
    private readonly analytics: AnalyticsService
  ) {}

  get review(): (typeof this.reviews)[number] {
    return this.reviews[this.activeReview()];
  }

  nextReview(): void {
    this.activeReview.update((current) => (current + 1) % this.reviews.length);
  }

  prevReview(): void {
    this.activeReview.update((current) => (current - 1 + this.reviews.length) % this.reviews.length);
  }

  heroWhatsAppLink(): string {
    return this.whatsapp.createLink('Hola Delicias Bakery, quiero cotizar un pedido por encargo.');
  }

  trackWhatsApp(source: string): void {
    this.analytics.trackEvent('click_whatsapp', { source });
  }

  categoryLabel(category: (typeof this.featuredProducts)[number]['category']): string {
    return PRODUCT_CATEGORY_LABELS[category];
  }
}
