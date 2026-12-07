/**
 * Central Clinic Configuration
 * ----------------------------
 * Update the placeholder fields below with your actual clinic details,
 * contact numbers, address, and team information before deployment.
 */

export const clinicConfig = {
  clinicName: 'Crescent Dental Care',
  tagline: 'Modern Family Dentistry',
  description:
    'Providing attentive, modern, and hygiene-focused dental care for patients and families across Pakistan in a calm, welcoming clinical environment.',

  // Opening Hours & Walk-in Policy (Editable Placeholders)
  openingHoursShort: 'Mon – Sat: 10:00 AM – 8:00 PM',
  openingHoursDetailed: [
    { days: 'Monday – Saturday', hours: '10:00 AM – 8:00 PM (Placeholder)' },
    { days: 'Sunday', hours: 'Closed / By Prior Arrangement' },
  ],
  walkInNotice: 'Walk-ins Welcome • Appointments Preferred',

  // Contact Details (Placeholders — replace with verified clinic numbers)
  phoneDisplay: '+92 3XX XXXXXXX (Placeholder)',
  phoneDisplayShort: '+92 3XX XXXXXXX',
  phoneRaw: '', // e.g., '+923001234567' when configured
  whatsappDisplay: '+92 3XX XXXXXXX (Placeholder)',
  whatsappNumber: '', // Digits only with country code, e.g., '923001234567'
  email: 'appointments@yourclinic.pk',

  // Location Placeholders (Pakistan context — do not hardcode an unverified address)
  addressLine: 'Suite / Plot Placeholder, Main Road / Commercial Area',
  city: 'City Placeholder, Pakistan',
  googleMapsUrl: '', // Paste Google Maps share URL here when available
  googleMapsEmbedUrl: '', // Optional Google Maps iframe embed URL

  // Social Links (Optional placeholders)
  socialLinks: {
    facebook: '',
    instagram: '',
    whatsapp: '',
  },

  // Trust statement in Hero
  heroTrustStatement: 'Personalized Care | Modern Dentistry | Patient Comfort',

  // Time slots for Appointment Booking
  preferredTimeSlots: [
    'Morning (10:00 AM – 1:00 PM)',
    'Afternoon (1:00 PM – 4:30 PM)',
    'Evening (4:30 PM – 8:00 PM)',
  ],
};

export const dentalServices = [
  {
    id: 'general-dentistry',
    title: 'General Dentistry',
    description:
      'Routine dental checkups, thorough oral examinations, and preventive care tailored to support lasting oral health.',
    iconName: 'Stethoscope',
    imageKey: 'general',
  },
  {
    id: 'teeth-cleaning-scaling',
    title: 'Teeth Cleaning & Scaling',
    description:
      'Professional ultrasonic scaling and gentle polishing to remove plaque buildup and help maintain healthy gums.',
    iconName: 'Sparkles',
    imageKey: 'cleaning',
  },
  {
    id: 'teeth-whitening',
    title: 'Teeth Whitening',
    description:
      'Safe cosmetic brightening treatments designed to gently lift surface stains and refresh the natural shade of your smile.',
    iconName: 'Sun',
    imageKey: 'whitening',
  },
  {
    id: 'dental-fillings',
    title: 'Dental Fillings',
    description:
      'Tooth-colored composite restorations to treat cavities, repair minor chips, and protect natural tooth structure.',
    iconName: 'ShieldCheck',
    imageKey: 'fillings',
  },
  {
    id: 'root-canal-treatment',
    title: 'Root Canal Treatment',
    description:
      'Careful endodontic therapy focused on relieving discomfort and preserving teeth affected by deep decay or infection.',
    iconName: 'HeartPulse',
    imageKey: 'rootcanal',
  },
  {
    id: 'dental-implants',
    title: 'Dental Implants',
    description:
      'Modern tooth replacement solutions engineered to restore natural chewing function and balance to your smile.',
    iconName: 'Layers',
    imageKey: 'implants',
  },
  {
    id: 'braces-orthodontics',
    title: 'Braces & Orthodontics',
    description:
      'Structured orthodontic alignment options designed to gradually improve tooth positioning, spacing, and bite comfort.',
    iconName: 'Smile',
    imageKey: 'orthodontics',
  },
  {
    id: 'tooth-extraction',
    title: 'Tooth Extraction',
    description:
      'Gentle, carefully planned removal of severely damaged, impacted, or problematic teeth with clear aftercare guidance.',
    iconName: 'CheckCircle2',
    imageKey: 'extraction',
  },
  {
    id: 'crowns-bridges',
    title: 'Crowns & Bridges',
    description:
      'Custom-fitted restorative crowns and dental bridges crafted to strengthen weakened teeth and fill gaps naturally.',
    iconName: 'Crown',
    imageKey: 'crowns',
  },
  {
    id: 'pediatric-dentistry',
    title: 'Pediatric Dentistry',
    description:
      'Patient, child-friendly dental checkups and preventive habits in a calm setting built to help young visitors feel at ease.',
    iconName: 'Baby',
    imageKey: 'pediatric',
  },
];

export const trustHighlights = [
  {
    title: 'Patient-Centered Dental Care',
    description: 'Attentive listening and unhurried consultations focused on your comfort.',
    iconName: 'HeartHandshake',
  },
  {
    title: 'Modern Dental Treatments',
    description: 'Contemporary clinical techniques across preventive and restorative care.',
    iconName: 'Microscope',
  },
  {
    title: 'Comfortable Clinic Environment',
    description: 'Calm, welcoming rooms designed to help ease dental visit anxiety.',
    iconName: 'Armchair',
  },
  {
    title: 'Personalized Treatment Plans',
    description: 'Clear options explained transparently before any procedure begins.',
    iconName: 'ClipboardCheck',
  },
];

export const whyChooseUsItems = [
  {
    title: 'Patient-Focused Approach',
    description:
      'We take time to explain every observation clearly, answer your questions openly, and move at a pace that feels comfortable for you.',
    iconName: 'UserCheck',
  },
  {
    title: 'Modern Dental Equipment',
    description:
      'Our treatment rooms are equipped with contemporary dental tools and diagnostic technology to support accurate, efficient care.',
    iconName: 'Cpu',
  },
  {
    title: 'Hygiene and Safety',
    description:
      'Strict instrument sterilization protocols and spotless clinical surfaces are maintained before and after every patient visit.',
    iconName: 'ShieldPlus',
  },
  {
    title: 'Personalized Treatment Plans',
    description:
      'Every patient receives tailored care recommendations suited to their oral health goals, schedule, and practical priorities.',
    iconName: 'FileCheck2',
  },
];

export const dentistPlaceholders = [
  {
    id: 'dentist-1',
    name: 'Dr. [Dentist Name 1]',
    designation: 'Lead General Dentist (Placeholder)',
    qualification: 'BDS / [Qualification Placeholder]',
    intro:
      'Focused on preventive dentistry, routine checkups, and clear patient communication so families feel informed and relaxed.',
    imageKey: 'dentist1',
  },
  {
    id: 'dentist-2',
    name: 'Dr. [Dentist Name 2]',
    designation: 'Restorative & Cosmetic Dentist (Placeholder)',
    qualification: 'BDS / [Specialist Qualification Placeholder]',
    intro:
      'Dedicated to gentle restorative care, tooth-colored fillings, and aesthetic smile treatments tailored to individual needs.',
    imageKey: 'dentist2',
  },
  {
    id: 'dentist-3',
    name: 'Dr. [Dentist Name 3]',
    designation: 'Orthodontic & Pediatric Care (Placeholder)',
    qualification: 'BDS / [Specialist Qualification Placeholder]',
    intro:
      'Provides patient-friendly alignment consultations and gentle dental visits designed especially for children and young adults.',
    imageKey: 'dentist3',
  },
];

export const reviewPlaceholders = [
  {
    id: 'review-1',
    author: 'Patient Name (Sample Placeholder)',
    serviceTag: 'Routine Checkup & Scaling',
    rating: 5,
    comment:
      'Sample placeholder feedback: The clinic environment felt calm and very clean, and the dentist explained every step of my checkup clearly before starting.',
  },
  {
    id: 'review-2',
    author: 'Patient Name (Sample Placeholder)',
    serviceTag: 'Dental Filling Care',
    rating: 5,
    comment:
      'Sample placeholder feedback: Booking an appointment was straightforward, waiting time was minimal, and the staff made sure I felt comfortable throughout.',
  },
  {
    id: 'review-3',
    author: 'Patient Name (Sample Placeholder)',
    serviceTag: 'Pediatric Dental Visit',
    rating: 5,
    comment:
      'Sample placeholder feedback: A welcoming clinic for families. The gentle approach helped our child feel relaxed during their first dental examination.',
  },
];

export const faqItems = [
  {
    question: 'How can I book a dental appointment?',
    answer:
      'You can request an appointment using the booking form on this page or by clicking the "Book Appointment" button in the navigation bar. Once clinic phone or WhatsApp details are configured, you can also reach the reception desk directly during opening hours.',
  },
  {
    question: 'What services does the clinic provide?',
    answer:
      'The clinic offers general dentistry, teeth cleaning and scaling, teeth whitening, dental fillings, root canal treatment, dental implants, braces and orthodontics, tooth extraction, crowns and bridges, and pediatric dentistry.',
  },
  {
    question: 'Do I need an appointment before visiting?',
    answer:
      'Booking an appointment in advance is recommended so we can reserve dedicated time for your consultation and minimize waiting. Walk-in patients are also welcome depending on same-day availability.',
  },
  {
    question: 'How often should I visit a dentist?',
    answer:
      'For most adults and children, a routine dental checkup every six months helps detect minor concerns early and keeps teeth and gums healthy. Your dentist may suggest a different interval based on your individual needs.',
  },
  {
    question: 'Is teeth cleaning necessary?',
    answer:
      'Yes. Even with regular brushing and flossing at home, hardened tartar can build up in hard-to-reach areas. Professional scaling helps remove plaque and tartar to support healthier gums and fresher breath.',
  },
  {
    question: 'How can I contact the clinic?',
    answer:
      'You can view the clinic phone number, WhatsApp option, email, opening hours, and location card in the Contact section below, or submit your preferred time through our appointment request form.',
  },
];
