import { describe, it, expect } from 'vitest';
import { config } from '../config';

describe('config', () => {
  it('has a successPageUrl string', () => {
    expect(typeof config.successPageUrl).toBe('string');
    expect(config.successPageUrl.length).toBeGreaterThan(0);
  });

  it('alternativePayments has cashApp, venmo, paypal, zelle keys', () => {
    const { alternativePayments } = config;
    expect(alternativePayments).toHaveProperty('cashApp');
    expect(alternativePayments).toHaveProperty('venmo');
    expect(alternativePayments).toHaveProperty('paypal');
    expect(alternativePayments).toHaveProperty('zelle');
    expect(alternativePayments).toHaveProperty('momo');
  });

  it('each alternative payment has an enabled boolean', () => {
    Object.values(config.alternativePayments).forEach((p) => {
      expect(typeof p.enabled).toBe('boolean');
    });
  });

  it('has no Stripe-only fields', () => {
    expect(config).not.toHaveProperty('paymentLinkUrl');
    expect(config).not.toHaveProperty('defaultAmounts');
    expect(config).not.toHaveProperty('minDonationAmount');
  });

  it('enables CashApp and Venmo with links', () => {
    expect(config.alternativePayments.cashApp.enabled).toBe(true);
    expect(config.alternativePayments.cashApp.link).toMatch(/^https:\/\/cash\.app\//);
    expect(config.alternativePayments.venmo.enabled).toBe(true);
    expect(config.alternativePayments.venmo.link).toMatch(/^https:\/\/venmo\.com\//);
  });

  it('enables MoMo with its request link', () => {
    expect(config.alternativePayments.momo.enabled).toBe(true);
    expect(config.alternativePayments.momo.link).toBe(
      'https://appbiz.momo.africa/momo/request-momo/233240090976'
    );
  });
});
