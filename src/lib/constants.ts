// UAE Emirates
export const EMIRATES = [
  { value: 'dubai', label: 'Dubai', deliveryNote: 'Same-day to next-day delivery available' },
  { value: 'abu-dhabi', label: 'Abu Dhabi', deliveryNote: '1-2 business days delivery' },
  { value: 'sharjah', label: 'Sharjah', deliveryNote: 'Same-day to next-day delivery available' },
  { value: 'ajman', label: 'Ajman', deliveryNote: '1-2 business days delivery' },
  { value: 'ras-al-khaimah', label: 'Ras Al Khaimah', deliveryNote: '2-3 business days delivery' },
  { value: 'fujairah', label: 'Fujairah', deliveryNote: '2-3 business days delivery' },
  { value: 'umm-al-quwain', label: 'Umm Al Quwain', deliveryNote: '2-3 business days delivery' },
] as const;

// Pet types
export const PET_TYPES = [
  { value: 'cat', label: 'Cat', emoji: '🐱' },
  { value: 'dog', label: 'Dog', emoji: '🐕' },
] as const;

// Age groups
export const AGE_GROUPS = [
  { value: 'kitten', label: 'Kitten', petType: 'cat' },
  { value: 'puppy', label: 'Puppy', petType: 'dog' },
  { value: 'adult', label: 'Adult', petType: 'both' },
  { value: 'senior', label: 'Senior', petType: 'both' },
] as const;

// Common allergies (suggestions)
export const COMMON_ALLERGIES = [
  'Chicken',
  'Beef',
  'Fish',
  'Dairy',
  'Wheat',
  'Corn',
  'Soy',
  'Eggs',
  'Lamb',
  'Pork',
] as const;

// Common things to avoid (suggestions)
export const COMMON_AVOID_ITEMS = [
  'Rawhide',
  'Squeaky toys',
  'Feather toys',
  'Rope toys',
  'Plastic toys',
  'Dental chews',
  'Grain-based treats',
  'Strong scents',
] as const;

// Subscription tiers
export const SUBSCRIPTION_TIERS = [
  { months: 1, label: '1 Month', savings: 0 },
  { months: 3, label: '3 Months', savings: 10 },
  { months: 6, label: '6 Months', savings: 20 },
  { months: 12, label: '12 Months', savings: 30 },
] as const;

// Box categories (for teaser - no spoilers!)
export const BOX_CATEGORIES = [
  { icon: '🦴', label: 'Premium Treats', description: 'Delicious, healthy snacks' },
  { icon: '🧸', label: 'Fun Toys', description: 'Hours of entertainment' },
  { icon: '🎀', label: 'Accessories', description: 'Stylish gear for your pet' },
  { icon: '🧴', label: 'Care Items', description: 'Grooming & wellness essentials' },
] as const;

// Max pets per user
export const MAX_PETS_PER_USER = 5;

// Demo user credentials
export const DEMO_USER = {
  email: 'demo@totosbureau.ae',
  password: 'password123',
};

// FAQ items
export const FAQ_ITEMS = [
  {
    question: "What's in the box?",
    answer: "Each monthly box includes a curated mix of premium treats, fun toys, stylish accessories, and care items. We keep the exact contents a surprise to delight your pet! Contents vary by pet type (cat/dog) and are tailored to your pet's age group.",
  },
  {
    question: 'How does personalization work?',
    answer: "Safety first! You can specify allergies and items to avoid, and we'll do our best to exclude those from your boxes. You can also set one swap preference (like 'no toys' → extra treats).",
  },
  {
    question: 'When will I receive my box?',
    answer: "Boxes ship on the 1st of each month. Dubai orders typically arrive same-day to next-day. Other emirates receive delivery within 1-3 business days depending on location.",
  },
  {
    question: 'Can I have multiple pets?',
    answer: "Absolutely! You can add up to 5 pets to your account, each with their own subscription. All boxes for your pets ship together for convenience.",
  },
  {
    question: 'How do I cancel my subscription?',
    answer: "You can cancel anytime from your dashboard. Your subscription will remain active until the end of your paid period, so you'll receive all the boxes you've paid for.",
  },
  {
    question: 'What if my pet has special dietary needs?',
    answer: "We take allergies seriously! Add any allergies or sensitivities to your pet's profile, and we'll add fulfillment notes to ensure those items are excluded from your box.",
  },
  {
    question: 'Do you ship outside the UAE?',
    answer: "Currently, we only ship within the UAE. We're working on expanding to other GCC countries soon!",
  },
  {
    question: 'Can I change my subscription tier?',
    answer: "Yes! You can upgrade or downgrade your tier at any time. Changes apply to your next billing cycle.",
  },
] as const;
