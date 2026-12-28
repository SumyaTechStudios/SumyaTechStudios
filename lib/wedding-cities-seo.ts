export interface WeddingCityData {
  slug: string;
  city: string;
  state: string;
  traditions: string;
  languages: string;
  popularVenues: string[];
  intro: string;
  localHighlight: string;
}

export const WEDDING_CITIES_SEO: WeddingCityData[] = [
  {
    slug: 'chennai',
    city: 'Chennai',
    state: 'Tamil Nadu',
    traditions: 'South Indian Tamil Muhurtham, Brahmin Iyer/Iyengar, Christian, Muslim Nikah & luxury ECR beach weddings',
    languages: 'English & Tamil bilingual invitations',
    popularVenues: ['ECR Beach Resorts', 'ITC Grand Chola', 'The Leela Palace', 'Taj Coromandel', 'Mylapore & Adyar Mandapams'],
    intro:
      'Sumya Tech Studios designs bespoke interactive wedding invite websites for couples in Chennai — blending timeless Tamil Muhurtham elegance, lotus & gold filigree motifs, Google Maps pins for ECR & city venues, live countdowns, and one-tap WhatsApp RSVP.',
    localHighlight: 'Bilingual Tamil + English typography with Muhurtham & Reception schedules delivered in 1–5 days.',
  },
  {
    slug: 'coimbatore',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    traditions: 'Kongu Vellalar, South Indian traditional, temple heritage & modern luxury resort weddings',
    languages: 'English & Tamil bilingual invitations',
    popularVenues: ['Le Meridien Coimbatore', 'Welcomhotel', 'CODISSIA & Avinashi Road Mandapams', 'RS Puram & Peelamedu Venues'],
    intro:
      'Recognized among the best wedding invite website designers serving Coimbatore, Sumya Tech Studios crafts custom animated digital wedding invitations with Google Maps venue navigation, photo galleries, ambient music, and WhatsApp RSVP starting at ₹999.',
    localHighlight: 'Fast 1–3 day delivery for Coimbatore & Pollachi families with direct WhatsApp design previews.',
  },
  {
    slug: 'tiruppur',
    city: 'Tiruppur',
    state: 'Tamil Nadu',
    traditions: 'Kongu & South Indian grand weddings, engagements, ear-piercing & reception celebrations',
    languages: 'English & Tamil bilingual invitations',
    popularVenues: ['Avinashi Road Marriage Halls', 'Velan Hotel', 'Kangeyam Road & Palladam Venues'],
    intro:
      'Based right in Tiruppur, Sumya Tech Studios is your local studio for luxury interactive wedding invite websites, animated save-the-date e-invites, QR guest passes, and one-tap WhatsApp RSVP portals.',
    localHighlight: 'Direct local studio support in Tiruppur with 1–5 day turnaround from ₹999.',
  },
  {
    slug: 'bengaluru',
    city: 'Bengaluru',
    state: 'Karnataka',
    traditions: 'Kannada, South Indian, North Indian, cross-cultural & modern luxury palace weddings',
    languages: 'English, Kannada, Tamil, Telugu & Hindi',
    popularVenues: ['Bangalore Palace', 'Taj West End', 'The Leela Bhartiya City', 'JW Marriott', 'Devanahalli Resort Venues'],
    intro:
      'For tech-savvy couples and luxury weddings in Bengaluru, Sumya Tech Studios engineers sub-second Next.js wedding invite websites with interactive animations, multi-event itineraries, QR guest check-in, and zero ads.',
    localHighlight: 'Perfect for multi-event destination & cross-cultural Bengaluru weddings with instant RSVP tracking.',
  },
  {
    slug: 'mumbai',
    city: 'Mumbai',
    state: 'Maharashtra',
    traditions: 'Marathi, Gujarati, Punjabi, Parsi, Bollywood-glam & luxury coastal weddings',
    languages: 'English, Hindi, Marathi & Gujarati',
    popularVenues: ['Taj Lands End', 'JW Marriott Juhu', 'The St. Regis', 'Alibaug & Lonavala Destination Villas'],
    intro:
      'Sumya Tech Studios creates editorial, Vogue-inspired digital wedding invitation websites for Mumbai couples — featuring custom monograms, multi-day Haldi/Mehendi/Sangeet/Pheras timelines, dress-code lookbooks, and WhatsApp RSVP.',
    localHighlight: 'Editorial luxury aesthetics with zero template clutter and instant WhatsApp link previews.',
  },
  {
    slug: 'delhi',
    city: 'Delhi NCR',
    state: 'Delhi',
    traditions: 'Big Fat Punjabi, North Indian royal palace, Sikh Anand Karaj & luxury farmhouse weddings',
    languages: 'English, Hindi & Punjabi',
    popularVenues: ['Chhatarpur Farmhouses', 'The Oberoi & Taj Palace', 'Gurugram & Noida Luxury Resorts'],
    intro:
      'Stand out during Delhi NCR wedding season with bespoke interactive wedding invite websites by Sumya Tech Studios — complete with royal palace animations, multi-venue Google Maps pins, countdowns, and QR guest passes.',
    localHighlight: 'Engineered for grand multi-day Delhi, Gurugram & Noida celebrations with guest RSVP sync.',
  },
  {
    slug: 'hyderabad',
    city: 'Hyderabad',
    state: 'Telangana',
    traditions: 'Telugu royal Muhurtham, Hyderabadi Nizami Nikah & grand convention weddings',
    languages: 'English, Telugu, Hindi & Urdu',
    popularVenues: ['Taj Falaknuma Palace', 'Golkonda Resorts', 'HICC & Jubilee Hills Venues'],
    intro:
      'Sumya Tech Studios crafts regal interactive wedding invitation websites for Hyderabad weddings — blending Telugu & Nizami heritage motifs with modern animations, live countdown timers, and one-tap WhatsApp RSVP.',
    localHighlight: 'Bilingual Telugu/Hindi/English wedding websites delivered in 1–5 days starting at ₹999.',
  },
  {
    slug: 'kochi',
    city: 'Kochi',
    state: 'Kerala',
    traditions: 'Malayali Hindu, Kerala Christian church weddings, Nikah & backwater resort celebrations',
    languages: 'English & Malayalam bilingual invitations',
    popularVenues: ['Bolgatty Palace', 'Grand Hyatt Kochi', 'Kumarakom & Fort Kochi Resorts'],
    intro:
      'Celebrate Kerala weddings with serene botanical & gold-kasavu inspired digital wedding invite websites by Sumya Tech Studios — featuring church/temple Google Maps pins, reception timings, and global NRI live-stream links.',
    localHighlight: 'Ideal for Kerala & NRI families sharing invites across India, UAE, UK & USA.',
  },
  {
    slug: 'madurai',
    city: 'Madurai',
    state: 'Tamil Nadu',
    traditions: 'Traditional Tamil temple-city weddings, Chettinad heritage & grand family celebrations',
    languages: 'English & Tamil bilingual invitations',
    popularVenues: ['Courtyard by Marriott Madurai', 'Heritage Madurai', 'KK Nagar & Ring Road Mandapams'],
    intro:
      'Sumya Tech Studios designs traditional yet ultra-modern digital wedding invitation websites for Madurai & Chettinad families — featuring temple-inspired motifs, Tamil typography, Google Maps directions, and WhatsApp RSVP.',
    localHighlight: 'Authentic Tamil & Chettinad royal design motifs with 1–3 day fast delivery.',
  },
  {
    slug: 'jaipur',
    city: 'Jaipur',
    state: 'Rajasthan',
    traditions: 'Royal Rajasthani heritage palace & luxury multi-day destination weddings',
    languages: 'English & Hindi',
    popularVenues: ['Rambagh Palace', 'Fairmont Jaipur', 'City Palace', 'Samode Palace & Luxury Havelis'],
    intro:
      'Hosting a royal destination wedding in Jaipur? Sumya Tech Studios designs bespoke palace-themed wedding invite websites with jharokha illustrations, flight/hotel concierge guides, dress codes, and QR guest check-in.',
    localHighlight: 'Tailored destination-wedding concierge portals with multi-event schedules & travel guides.',
  },
  {
    slug: 'goa',
    city: 'Goa',
    state: 'Goa',
    traditions: 'Luxury beach destination weddings, sundowner sangeets & intimate coastal ceremonies',
    languages: 'English & Hindi',
    popularVenues: ['Taj Exotica', 'W Goa', 'Alila Diwa', 'South Goa Beachfront Resorts'],
    intro:
      'Make your Goa destination wedding effortless for guests with an interactive wedding invite website by Sumya Tech Studios — featuring coastal watercolor aesthetics, resort maps, dress-code moodboards, and instant WhatsApp RSVP.',
    localHighlight: 'Built for destination weekends with airport transfer schedules, weather tips & RSVP tracking.',
  },
  {
    slug: 'pune',
    city: 'Pune',
    state: 'Maharashtra',
    traditions: 'Maharashtrian traditional, modern boutique & Sahyadri hill-resort destination weddings',
    languages: 'English, Marathi & Hindi',
    popularVenues: ['Conrad Pune', 'JW Marriott Senapati Bapat Road', 'Mulshi & Lonavala Resorts'],
    intro:
      'Sumya Tech Studios crafts clean, modern, and culturally rich wedding invite websites for Pune couples — with animated save-the-dates, Google Maps venue pins, music toggles, and instant WhatsApp RSVP from ₹999.',
    localHighlight: 'Fast 1–5 day turnaround with bilingual Marathi/English support and zero ads.',
  },
];
