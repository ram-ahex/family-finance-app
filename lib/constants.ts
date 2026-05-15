export const CATEGORIES = {
  household: [
    'Vegetables',
    'Groceries',
    'Water',
    'Electricity',
    'Rent',
    'Gas',
    'Internet',
    'Maintenance',
  ],
  personal: [
    'Shopping',
    'Travel',
    'Food',
    'Entertainment',
    'Fitness',
  ],
  wife: [
    'Shopping',
    'Beauty',
    'Personal Care',
    'Travel',
    'Gifts',
  ],
  general: [
    'Medical',
    'Insurance',
    'Education',
    'Investments',
    'Emergency',
    'EMI',
    'Subscriptions',
  ],
};

export const ALL_CATEGORIES = [
  ...CATEGORIES.household,
  ...CATEGORIES.personal,
  ...CATEGORIES.wife,
  ...CATEGORIES.general,
].filter((v, i, a) => a.indexOf(v) === i);

export const PAYMENT_METHODS = [
  { value: 'cash', label: 'Cash' },
  { value: 'card', label: 'Card' },
  { value: 'upi', label: 'UPI' },
  { value: 'bank-transfer', label: 'Bank Transfer' },
  { value: 'other', label: 'Other' },
];

export const SECTIONS = [
  { value: 'family', label: 'Family', color: 'bg-blue-500' },
  { value: 'personal', label: 'Personal', color: 'bg-green-500' },
  { value: 'wife', label: 'Wife', color: 'bg-purple-500' },
];
