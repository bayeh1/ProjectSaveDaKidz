export const donateContent = {
  header: {
    heading: 'Make a Donation',
    subheading: 'Your generosity directly feeds children in Afaben. Every dollar makes a difference.',
  },

  card: {
    heading: 'Choose How to Give',
    methodsLabel: 'Donate with',
    secureNote: 'You will be taken to the app to complete your gift.',
  },

  disclaimer:
    'Donations are sent directly through CashApp or Venmo. Please include "Ohene-Okae Legacy Foundation" in the payment note so we can match your gift.',

  statBadges: [
    { value: '100%', label: 'To Afaben' },
    { value: 'Secure', label: 'Safe Payment' },
    { value: 'Receipt', label: 'Tax-Deductible' },
  ] as { value: string; label: string }[],

  about: {
    heading: 'About Our Mission',
    body1:
      'The Ohene-Okae Legacy Foundation is dedicated to fighting child hunger in Afaben. We work directly with local partners to ensure that every dollar donated goes directly to providing nutritious meals for community children.',
    body2:
      'Your support makes it possible for us to reach more children every day. Together, we can make a lasting impact on the lives of those who need it most.',
  },
};
