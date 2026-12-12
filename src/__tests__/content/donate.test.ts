import { describe, it, expect } from 'vitest';
import { donateContent } from '../../content/donate';

describe('donateContent', () => {
  describe('header', () => {
    it('has non-empty heading and subheading', () => {
      expect(donateContent.header.heading).toBeTruthy();
      expect(donateContent.header.subheading).toBeTruthy();
    });
  });

  describe('card', () => {
    it('has all required string fields', () => {
      const { card } = donateContent;
      expect(card.heading).toBeTruthy();
      expect(card.methodsLabel).toBeTruthy();
      expect(card.secureNote).toBeTruthy();
    });
  });

  describe('disclaimer', () => {
    it('is a non-empty string', () => {
      expect(typeof donateContent.disclaimer).toBe('string');
      expect(donateContent.disclaimer.length).toBeGreaterThan(0);
    });

    it('does not mention Stripe', () => {
      expect(donateContent.disclaimer).not.toMatch(/stripe/i);
    });
  });

  describe('statBadges', () => {
    it('has exactly 2 badges', () => {
      expect(donateContent.statBadges).toHaveLength(2);
    });

    it('makes no tax-deductible claim until 501(c)(3) status is official', () => {
      const text = JSON.stringify(donateContent);
      expect(text).not.toMatch(/tax-deduct|501\(c\)/i);
    });

    it('each badge has a non-empty value and label', () => {
      donateContent.statBadges.forEach((s) => {
        expect(s.value).toBeTruthy();
        expect(s.label).toBeTruthy();
      });
    });

    it('badge labels are unique', () => {
      const labels = donateContent.statBadges.map((s) => s.label);
      expect(new Set(labels).size).toBe(labels.length);
    });
  });

  describe('about', () => {
    it('has non-empty heading, body1, body2', () => {
      const { about } = donateContent;
      expect(about.heading).toBeTruthy();
      expect(about.body1).toBeTruthy();
      expect(about.body2).toBeTruthy();
    });
  });
});
