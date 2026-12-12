import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CHRISTMAS_PRODUCTS, PRODUCTS } from '../../data/products.mock';
import { SeasonalFeatureComponent } from './seasonal-feature.component';

describe('Christmas seasonal feature', () => {
  it('keeps pumpkin in the catalog and shows the Christmas banner', async () => {
    expect(PRODUCTS.find((item) => item.slug === 'pumpkin-spice-cake')).toBeDefined();
    await TestBed.configureTestingModule({ imports: [SeasonalFeatureComponent], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(SeasonalFeatureComponent);
    fixture.componentRef.setInput('product', CHRISTMAS_PRODUCTS[0]);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('img')?.getAttribute('src')).toBe('/assets/navidad/brownie-navideno.jpg');
    expect(element.querySelector('.seasonal-order')?.getAttribute('href')).toBe('/navidad');
    expect(new URL(element.querySelector('.seasonal-detail')!.getAttribute('href')!).searchParams.get('text')).toContain('catálogo de Navidad 2026');
  });
});
