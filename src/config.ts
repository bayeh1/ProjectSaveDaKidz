/**
 * Configuration file for The Ohene-Okae Legacy Foundation donation website
 * Update these values with your payment credentials
 */

export interface AlternativePayment {
  enabled: boolean;
  link?: string;
  cashtag?: string;
  username?: string;
  email?: string;
  instructions?: string;
}

export interface AlternativePayments {
  cashApp: AlternativePayment;
  venmo: AlternativePayment;
  paypal: AlternativePayment;
  zelle: AlternativePayment;
  momo: AlternativePayment;
}

export interface Config {
  alternativePayments: AlternativePayments;
  successPageUrl: string;
}

export const config: Config = {
  alternativePayments: {
    cashApp: {
      enabled: true,
      cashtag: '$KofiOheneOkae',
      link: 'https://cash.app/$KofiOheneOkae',
    },
    venmo: {
      enabled: true,
      link: 'https://venmo.com/code?user_id=1337771364974592113&created=1796875265',
    },
    paypal: {
      enabled: false,
      link: 'https://paypal.me/YourPayPalUsername',
    },
    // MTN Mobile Money (Ghana)
    momo: {
      enabled: true,
      link: 'https://appbiz.momo.africa/momo/request-momo/233240090976',
    },
    zelle: {
      enabled: false,
      email: 'donations@yourdomain.com',
      instructions: 'Send to donations@yourdomain.com via Zelle',
    },
  },

  successPageUrl: '/success',
};
