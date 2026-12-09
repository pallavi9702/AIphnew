// All the text/data for the page lives here so the components stay small.

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Categories', href: '#categories' },
  { label: 'Work', href: '#work' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Enquiry', href: '#enquiry' },
]

// suit symbol + color are used to draw the card placeholders with CSS
export const categories = [
  { id: 'premium', name: 'Premium', suit: '♠', color: '#1b1b1b', text: 'Luxury decks with a fine finish, made for gifting and collectors.' },
  { id: 'promotional', name: 'Promotional', suit: '♥', color: '#c0392b', text: 'Decks that carry your brand message into everyday hands.' },
  { id: 'corporate', name: 'Corporate / Branded', suit: '♣', color: '#176b63', text: 'Branded decks for company events, clients and teams.' },
  { id: 'educational', name: 'Educational / Flash', suit: '♦', color: '#d68910', text: 'Flash-style cards for learning, quizzes and training.' },
  { id: 'souvenir', name: 'Souvenir', suit: '★', color: '#6c3483', text: 'Keepsake decks for places, events and celebrations.' },
  { id: 'games', name: 'Card Games & Poker', suit: '♠', color: '#1f618d', text: 'Custom card games and poker decks with your own design.' },
]

// Brand names are the examples given in the brief. Images are labelled placeholders.
export const projects = [
  { id: 1, title: 'YouTube', label: 'Sample deck concept', category: 'Promotional', color: '#c0392b', suit: '♥' },
  { id: 2, title: 'Adobe', label: 'Sample deck concept', category: 'Corporate / Branded', color: '#176b63', suit: '♣' },
  { id: 3, title: 'Royal Enfield', label: 'Sample deck concept', category: 'Souvenir', color: '#6c3483', suit: '★' },
  { id: 4, title: 'Netflix', label: 'Sample deck concept', category: 'Promotional', color: '#1b1b1b', suit: '♠' },
  { id: 5, title: 'CRED', label: 'Sample deck concept', category: 'Premium', color: '#1f618d', suit: '♦' },
  { id: 6, title: 'MakeMyTrip', label: 'Sample deck concept', category: 'Corporate / Branded', color: '#d68910', suit: '♣' },
]

export const strengths = [
  { title: 'Print quality', text: 'Sharp colours and clean edges so every card looks good in hand.' },
  { title: 'Customized designs', text: 'Your artwork, your theme, your card backs and faces.' },
  { title: 'Variety of decks', text: 'From playing cards to flash cards and card games.' },
  { title: 'Easy enquiry', text: 'Tell us what you need and we will get back to you.' },
]
