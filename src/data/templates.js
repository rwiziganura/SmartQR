const t = (id, category, type, title, heading, text, color) => ({ id, category, type, title, heading, text, color })
export const TEMPLATES = [
  t('wifi', 'Hospitality', 'wifi', 'Guest WiFi card', 'Free WiFi', 'Scan to connect', '#1e3a8a'),
  t('menu', 'Restaurants', 'url', 'Menu table sign', 'Our menu', 'Scan to see what we serve', '#7c2d12'),
  t('review', 'Business', 'url', 'Review request', 'How did we do?', 'Scan to leave a review', '#14532d'),
  t('event', 'Events', 'url', 'Event registration', 'Join us', 'Scan to register', '#581c87'),
  t('contact', 'Personal', 'vcard', 'Contact card', 'Save my contact', 'Scan to add me to your phone', '#0f172a'),
  t('class', 'Education', 'file', 'Class resource', 'Lesson materials', 'Scan to open the document', '#134e4a'),
  t('social', 'Social media', 'social', 'Social follow sign', 'Follow along', 'Scan to visit my profile', '#831843'),
  t('promo', 'Marketing', 'url', 'Offer poster', 'Special offer', 'Scan for details', '#9a3412'),
  t('general', 'General use', 'url', 'Simple poster', 'Scan me', 'Point your phone camera here', '#0f172a'),
]
