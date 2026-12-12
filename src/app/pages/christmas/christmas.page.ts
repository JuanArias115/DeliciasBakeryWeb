import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { getMinPrice } from '../../core/helpers/product-pricing.helper';
import { WhatsAppService } from '../../core/services/whatsapp.service';
import { CHRISTMAS_PRODUCTS } from '../../data/products.mock';
import { Product } from '../../models/product.model';
import { CardComponent } from '../../shared/ui/card/card.component';
import { ProductImageComponent } from '../../shared/ui/product-image/product-image.component';

@Component({
  selector: 'app-christmas-page',
  imports: [CurrencyPipe, RouterLink, CardComponent, ProductImageComponent],
  templateUrl: './christmas.page.html',
  styleUrl: './christmas.page.css'
})
export default class ChristmasPage {
  readonly products = CHRISTMAS_PRODUCTS;
  readonly getMinPrice = getMinPrice;
  private readonly whatsappService = inject(WhatsAppService);
  readonly whatsapp = this.whatsappService.createLink('Hola Delicias Bakery, quiero información del catálogo de Navidad 2026.');

  orderLink(product: Product): string {
    if (product.quoteOnly) return this.whatsappService.createLink('Hola Delicias Bakery, quiero cotizar la Ancheta azul (mini torta decorada, vino y polvorones). ¿Qué opciones de vino tienen?\nDecoración de la mini torta: __ (Azul / Roja y verde)\nFecha de entrega: __\nDirección: __\nGracias');
    const options: Record<string, string[]> = {
      trufas: ['Chocolate: __ (Blanco / Oscuro / Mixto)', 'Topping: chispas de Navidad'],
      chocobombas: ['Sabor: __ (Milo / Chocolate / Café)'],
      'kit-de-galletas': ['Presentación: __ (6 grandes / 10 pequeñas)'],
      'ancheta-con-vino': ['Sabor de la torta: __ (Zanahoria / Amapola / Mantecada)']
    };
    return this.whatsappService.createOrderLink({ product: product.name, customizations: options[product.slug], quantity: '1', date: '__', address: '__' });
  }
}
