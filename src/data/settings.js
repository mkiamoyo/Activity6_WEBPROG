// Toggle lists for the Communications and Ads settings pages.
export const communicationSettings = [
  { id: 'email', icon: 'fa-regular fa-envelope', title: 'Email Notifications', text: 'Receive important updates and account information through your email.', on: true },
  { id: 'push', icon: 'fa-regular fa-bell', title: 'Push Notifications', text: 'Get notified about important activities and updates from CraveFinds.', on: true },
  { id: 'promo', icon: 'fa-solid fa-tag', title: 'Promotional Updates', text: 'Stay updated with exclusive offers, discounts, and special promotions.', on: false },
  { id: 'food', icon: 'fa-solid fa-utensils', title: 'Food Recommendations', text: 'Discover food suggestions and restaurant recommendations you might love.', on: true },
]

export const adSettings = [
  { id: 'personalized', icon: 'fa-solid fa-sliders', title: 'Personalized Ads', text: 'Allow advertisements to be tailored according to your interests and preferences.', on: true },
  { id: 'promotions', icon: 'fa-solid fa-tags', title: 'Relevant Promotions', text: 'See special offers, exclusive discounts, and promotional deals.', on: true },
  { id: 'food', icon: 'fa-solid fa-utensils', title: 'Food & Restaurant Ads', text: 'Discover advertisements about food, restaurants, and dining experiences.', on: true },
  { id: 'third', icon: 'fa-solid fa-handshake', title: 'Third-Party Ads', text: 'Manage your preferences for advertisements from third-party partners.', on: false },
]
