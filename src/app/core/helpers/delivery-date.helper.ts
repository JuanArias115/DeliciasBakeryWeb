import { AbstractControl, ValidationErrors } from '@angular/forms';

export function earliestDeliveryDate(now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now);
  const value = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  return new Date(Date.UTC(value('year'), value('month') - 1, value('day') + 2)).toISOString().slice(0, 10);
}

export function deliveryDateValidator(control: AbstractControl): ValidationErrors | null {
  const date = control.value as string;
  if (!date) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < earliestDeliveryDate()) return { deliveryDate: true };
  return null;
}
