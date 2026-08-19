import { describe, test, expect } from 'vitest';
import { validateContactForm } from '../src/utils/dom.js';

describe('ASPire DOM Utils Tests', () => {

  test('Validates contact form input correctly', () => {
    const res = validateContactForm({
      name: 'Петро',
      phone: '+380501112233',
      message: 'Тестове повідомлення для агро фонду.'
    });
    expect(res.valid).toBe(true);
  });

  test('Fails on invalid short inputs', () => {
    const res = validateContactForm({ name: 'A', phone: '12', message: 'Hi' });
    expect(res.valid).toBe(false);
  });

});
