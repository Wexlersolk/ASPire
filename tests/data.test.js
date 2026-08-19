import { describe, test, expect } from 'vitest';
import { contentData } from '../src/data/content.js';

describe('ASPire Content Data Tests', () => {

  test('Content data contains ua and en dictionaries', () => {
    expect(contentData).toHaveProperty('ua');
    expect(contentData).toHaveProperty('en');
  });

  test('Strict 4 navbar items in both languages', () => {
    expect(contentData.ua.nav.length).toBe(4);
    expect(contentData.en.nav.length).toBe(4);

    const uaLabels = contentData.ua.nav.map(n => n.label);
    expect(uaLabels).toEqual(['Про нас', 'Напрями діяльності', 'Проєкти', 'Контакти']);
  });

  test('Stats and projects integrity', () => {
    expect(contentData.ua.stats.length).toBe(4);
    expect(contentData.ua.projects.items.length).toBeGreaterThanOrEqual(3);
  });

});
