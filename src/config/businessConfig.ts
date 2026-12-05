export type EnquiryType =
  | 'general'
  | 'annual'
  | 'personal'
  | 'visit'
  | 'turf';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  overview: string;
  whoItSuits: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  enquiryType: EnquiryType;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  zone: string;
  caption: string;
  aspectClass: string;
  objectPosition?: string;
  featured?: boolean;
}

export interface MembershipTier {
  id: string;
  name: string;
  subtitle: string;
  enquiryType: EnquiryType;
  confirmedPrice: string | null;
  billingLabel?: string;
  summary: string;
  isPromo?: boolean;
}

export const BUSINESS_CONFIG = {
  brandName: 'Power Smack Fitness Studio',
  shortBrandName: 'Power Smack',
  tagline: 'BUILT BY DISCIPLINE.',
  locationCity: 'Thanjavur',
  locationState: 'Tamil Nadu',
  locationCountry: 'India',

  stats: {
    gymAreaSqFt: 4500,
    gymAreaLabel: 'Fitness Studio',
    turfAreaSqFt: 8000,
    turfAreaLabel: 'Sports Turf',
  },

  contact: {
    phoneDisplay: '095000 29243',
    phoneHref: 'tel:+919500029243',
    whatsappNumber: '919500029243',
    whatsappDisplay: '+91 95000 29243',
    whatsappBaseUrl: 'https://wa.me/919500029243',
    instagramHandle: '@powersmack_thanjavur',
    instagramUrl: 'https://www.instagram.com/powersmack_thanjavur/',
  },

  address: {
    draftLine:
      'Indra Nagar Main Road, Serfoji Ground backside, Devan Nagar 1st Street, opposite Mother MIRA School, Thanjavur, Tamil Nadu',
    isDraftNote: 'Address details editable upon final owner confirmation.',
    mapsQueryUrl:
      'https://www.google.com/maps/search/?api=1&query=Power+Smack+Fitness+Studio+Indra+Nagar+Main+Road+Thanjavur',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Indra+Nagar+Main+Road,+Thanjavur,+Tamil+Nadu&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },

  hours: {
    confirmed: false,
    placeholderNote: 'Opening hours to be confirmed with the studio.',
    slots: [
      { label: 'Morning Session', value: 'Hours to be confirmed' },
      { label: 'Evening Session', value: 'Hours to be confirmed' },
      { label: 'Sunday Schedule', value: 'Hours to be confirmed' },
    ],
  },

  membership: {
    /**
     * IMPORTANT: Based on publicly visible promotional material, a ₹7,500/year
     * promotion has been noted. Set `annualPromoConfirmedByOwner` to `true`
     * ONLY after the gym owner confirms its active validity.
     */
    annualPromoConfirmedByOwner: false,
    annualPromoAmountINR: 7500,
    annualPromoPeriod: 'per year',
    unconfirmedDisplayText: 'Contact us for membership details',
    tiers: [
      {
        id: 'annual',
        name: 'Annual Membership',
        subtitle: 'Full-Year Studio Access',
        enquiryType: 'annual' as EnquiryType,
        confirmedPrice: null,
        summary:
          'Long-term training access to the 4,500 sq. ft. fitness studio floor. Contact our team directly for current annual plan availability and terms.',
        isPromo: true,
      },
      {
        id: 'standard',
        name: 'Standard Membership',
        subtitle: 'Flexible Training Access',
        enquiryType: 'general' as EnquiryType,
        confirmedPrice: null,
        summary:
          'Access to free weights, plate-loaded strength equipment, and cardio machines in a spacious, motivating environment.',
      },
      {
        id: 'personal-training',
        name: 'Personal Training',
        subtitle: '1-on-1 Coaching Guidance',
        enquiryType: 'personal' as EnquiryType,
        confirmedPrice: null,
        summary:
          'Dedicated support from friendly trainers tailored to your current experience level, movement form, and personal fitness goals.',
      },
    ] satisfies MembershipTier[],
  },

  photos: {
    exteriorHero: {
      src: '/assets/aistudio/Screenshot_20261202_235200_Google_6babe959.jpg',
      alt: 'Nighttime exterior facade of Power Smack Fitness Studio in Thanjavur showing illuminated red and white signage and glass frontage',
    },
    strengthFloor: {
      src: '/assets/aistudio/Screenshot_20261202_235135_Google_5bbba83d.jpg',
      alt: 'Spacious main strength training floor at Power Smack Fitness Studio featuring plate-loaded machines, squat racks, and free weights',
    },
    indoorTurfStrip: {
      src: '/assets/aistudio/Screenshot_20261202_234806_Chrome_7e0996e2.jpg',
      alt: 'Indoor green conditioning turf strip with heavy punching bag, agility ladder, and Power Smack wall branding',
    },
    trainerAndMember: {
      src: '/assets/aistudio/Screenshot_20261202_234837_Chrome_99c9d144.jpg',
      alt: 'Friendly trainer and member smiling together inside Power Smack Fitness Studio in front of the studio wall',
    },
    cardioZone: {
      src: '/assets/aistudio/Screenshot_20261202_234801_Chrome_72d7542a.jpg',
      alt: 'Cardio training zone with commercial treadmills and stair climber facing natural daylight windows at Power Smack Fitness Studio',
    },
  },

  gallery: [
    {
      id: 'main-floor',
      src: '/assets/aistudio/Screenshot_20261202_235135_Google_5bbba83d.jpg',
      alt: 'Spacious strength training floor at Power Smack Fitness Studio with yellow plate-loaded machines and free weights',
      title: 'Main Strength & Plate-Loaded Floor',
      zone: '4,500 Sq. Ft. Studio',
      caption:
        'Open-plan strength training floor equipped with plate-loaded machines, incline benches, dumbbell racks, and multi-station cable rigs.',
      aspectClass: 'aspect-[4/3]',
      objectPosition: 'object-center',
      featured: true,
    },
    {
      id: 'cardio-deck',
      src: '/assets/aistudio/Screenshot_20261202_234801_Chrome_72d7542a.jpg',
      alt: 'Treadmills and stair climber in the daylight cardio zone at Power Smack Fitness Studio',
      title: 'Window-Front Cardio Deck',
      zone: 'Endurance Zone',
      caption:
        'Commercial treadmills and stair climber positioned along wide street-facing daylight windows.',
      aspectClass: 'aspect-[3/4]',
      objectPosition: 'object-center',
    },
    {
      id: 'indoor-conditioning',
      src: '/assets/aistudio/Screenshot_20261202_234806_Chrome_7e0996e2.jpg',
      alt: 'Indoor green conditioning turf strip with hanging red punching bag and agility ladder',
      title: 'Indoor Functional Turf & Bag Bay',
      zone: 'Conditioning Strip',
      caption:
        'Dedicated indoor turf lane with heavy punching bag and agility gear built around the studio motto: Process is more important than results.',
      aspectClass: 'aspect-[3/4]',
      objectPosition: 'object-center',
    },
  ] satisfies GalleryPhoto[],

  services: [
    {
      id: 'weight-training',
      number: '01',
      title: 'Weight Training',
      shortDescription:
        'Structured resistance training across free weights, Olympic bars, and plate-loaded machines.',
      overview:
        'Build foundational strength and proper lifting mechanics across our spacious 4,500 sq. ft. floor featuring dumbbells, benches, squat stations, and plate-loaded rigs.',
      whoItSuits: 'Beginners learning form and experienced lifters training heavy.',
      image: '/assets/aistudio/Screenshot_20261202_235135_Google_5bbba83d.jpg',
      imageAlt: 'Free weights and plate-loaded machines at Power Smack Fitness Studio',
      imagePosition: 'object-center',
      enquiryType: 'general',
    },
    {
      id: 'muscle-building',
      number: '02',
      title: 'Muscle Building',
      shortDescription:
        'Progressive resistance splits using targeted isolation and compound stations.',
      overview:
        'Train every major muscle group with consistent progressive overload using our multi-angle presses, leg presses, cable towers, and free-weight stations.',
      whoItSuits: 'Members focused on hypertrophy, posture, and balanced physique work.',
      enquiryType: 'general',
    },
    {
      id: 'personal-training',
      number: '03',
      title: 'Personal Training',
      shortDescription:
        'One-on-one coaching, form checks, and steady accountability with friendly trainers.',
      overview:
        'Work directly with attentive trainers who adapt workouts to your starting fitness level, schedule, and long-term training pace.',
      whoItSuits: 'Anyone wanting direct coaching, technique guidance, or structured sessions.',
      image: '/assets/aistudio/Screenshot_20261202_234837_Chrome_99c9d144.jpg',
      imageAlt: 'Trainer and member at Power Smack Fitness Studio',
      imagePosition: 'object-top',
      enquiryType: 'personal',
    },
    {
      id: 'cardio-fitness',
      number: '04',
      title: 'Cardio Fitness',
      shortDescription:
        'Stamina and conditioning sessions on commercial treadmills, stair climbers, and indoor turf.',
      overview:
        'Improve cardiovascular endurance and daily energy levels on our window-front cardio machines and indoor conditioning lane.',
      whoItSuits: 'All fitness levels looking to build stamina and heart-rate conditioning.',
      image: '/assets/aistudio/Screenshot_20261202_234801_Chrome_72d7542a.jpg',
      imageAlt: 'Commercial treadmills and stair climber at Power Smack Fitness Studio',
      imagePosition: 'object-center',
      enquiryType: 'general',
    },
    {
      id: 'fat-loss-fitness',
      number: '05',
      title: 'Fat-Loss Fitness',
      shortDescription:
        'Balanced resistance and conditioning routines designed for sustainable body composition work.',
      overview:
        'Combine full-body strength sessions, agility work on the indoor turf, and consistent cardio output at a sustainable intensity.',
      whoItSuits: 'Members building regular workout consistency and active habits.',
      image: '/assets/aistudio/Screenshot_20261202_234806_Chrome_7e0996e2.jpg',
      imageAlt: 'Indoor turf agility and punching bag conditioning lane',
      imagePosition: 'object-center',
      enquiryType: 'general',
    },
    {
      id: 'bodybuilding-coaching',
      number: '06',
      title: 'Bodybuilding Coaching',
      shortDescription:
        'Disciplined split programming and machine-assisted volume training for serious lifters.',
      overview:
        'Structured split training utilizing heavy plate-loaded equipment, cable stations, and progressive intensity tracking.',
      whoItSuits: 'Dedicated lifters pursuing structured physique training.',
      enquiryType: 'personal',
    },
    {
      id: 'diet-guidance',
      number: '07',
      title: 'Diet Guidance',
      shortDescription:
        'Practical everyday nutrition orientation to support your gym routine and recovery.',
      overview:
        'General meal-timing and macronutrient habit guidance discussed alongside your studio training schedule—practical and easy to follow.',
      whoItSuits: 'Members wanting clear nutritional habits aligned with training.',
      enquiryType: 'personal',
    },
    {
      id: 'transformation-programs',
      number: '08',
      title: 'Transformation Programs',
      shortDescription:
        'Goal-oriented multi-week training commitment pairing studio coaching with steady tracking.',
      overview:
        'Stay accountable with regular check-ins, structured strength and conditioning blocks, and a motivating gym community.',
      whoItSuits: 'Members ready for consistent multi-month training commitment.',
      enquiryType: 'personal',
    },
  ] satisfies ServiceItem[],

  enquiryTemplates: [
    {
      id: 'general' as EnquiryType,
      label: 'General membership enquiry',
      shortLabel: 'General Membership',
      message:
        'Hello Power Smack Fitness Studio, I would like to know more about membership options, timings, and joining details in Thanjavur.',
    },
    {
      id: 'annual' as EnquiryType,
      label: 'Annual membership enquiry',
      shortLabel: 'Annual Membership',
      message:
        'Hello Power Smack Fitness Studio, I am interested in your Annual Membership plan. Please share current pricing and details.',
    },
    {
      id: 'personal' as EnquiryType,
      label: 'Personal training enquiry',
      shortLabel: 'Personal Training',
      message:
        'Hello Power Smack Fitness Studio, I would like details about Personal Training and coaching availability.',
    },
    {
      id: 'visit' as EnquiryType,
      label: 'Gym visit enquiry',
      shortLabel: 'Book a Gym Visit',
      message:
        'Hello Power Smack Fitness Studio, I would like to visit the 4,500 sq. ft. studio in Thanjavur. Please share your opening hours.',
    },
    {
      id: 'turf' as EnquiryType,
      label: 'Sports turf enquiry',
      shortLabel: 'Sports Turf',
      message:
        'Hello Power Smack Fitness Studio, I would like to enquire about your 8,000 sq. ft. attached sports turf and availability.',
    },
  ],
};

export function buildWhatsAppUrl(enquiryType: EnquiryType, customName?: string, customNote?: string): string {
  const template =
    BUSINESS_CONFIG.enquiryTemplates.find((t) => t.id === enquiryType) ??
    BUSINESS_CONFIG.enquiryTemplates[0];

  const parts = [template.message];
  if (customName && customName.trim().length > 0) {
    parts.push(`Name: ${customName.trim()}`);
  }
  if (customNote && customNote.trim().length > 0) {
    parts.push(`Note: ${customNote.trim()}`);
  }

  const encoded = encodeURIComponent(parts.join('\n'));
  return `${BUSINESS_CONFIG.contact.whatsappBaseUrl}?text=${encoded}`;
}
