import { FormControl } from '@angular/forms';
import { deliveryDateValidator, earliestDeliveryDate } from './delivery-date.helper';

describe('delivery dates', () => {
  it('calculates two calendar days in Colombia across month and year boundaries', () => {
    expect(earliestDeliveryDate(new Date('2026-12-31T23:00:00Z'))).toBe('2027-01-02');
    expect(earliestDeliveryDate(new Date('2026-12-13T03:00:00Z'))).toBe('2026-12-14');
  });
  it('rejects earlier dates and allows the first available date', () => {
    expect(deliveryDateValidator(new FormControl('2000-01-01'))).toEqual({ deliveryDate: true });
    expect(deliveryDateValidator(new FormControl(earliestDeliveryDate()))).toBeNull();
  });
});
