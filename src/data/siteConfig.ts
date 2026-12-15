export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortLabel: string;
  tagline: string;
  summary: string;
  idealFor: string;
  highlights: string[];
  scheduleNote: string;
  image: string;
}

export interface OfficeLocation {
  id: string;
  name: string;
  badge: string;
  isPrimary: boolean;
  isPlaceholder?: boolean;
  street: string;
  cityStateZip: string;
  phone: string;
  fax: string;
  email: string;
  hours: string;
  serviceAreas: string[];
  notes: string;
}

export interface CareerRole {
  id: string;
  title: string;
  type: string;
  schedule: string;
  summary: string;
  requirements: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  relation: string;
  location: string;
}

export const SITE_CONFIG = {
  brandName: "A1 Home Care Services",
  tagline: "You can't always be there. But we can.",
  yearsExperience: "30+ Years",
  satisfactionRate: "97%",
  applicantSelectivity: "1 in 25",
  logo: {
    full: "/images/brand/logo.png",
    mark: "/images/brand/logo-mark.png",
  },
  palette: {
    deepNavy: "#0A224E",
    brandNavy: "#1A3E7A",
    brandGold: "#E59F10",
    brandOrange: "#FF6A00",
    brandOrangeHover: "#D95200",
    ink: "#0F1D36",
    mutedInk: "#4A5568",
    iceSurface: "#F3F6FA",
    warmSurface: "#FFF6EE",
  },
  contact: {
    phone: "708-715-7440",
    phoneHref: "tel:+17087157440",
    fax: "708-365-2949",
    email: "Info@a1-homecareservices.com",
    emailHref: "mailto:Info@a1-homecareservices.com",
  },
  footerCredit: {
    prefix: "Designed and Developed by",
    label: "MOBRILZ.com",
    url: "http://mobrilz.com/",
  },
};

export const SERVICES: ServiceItem[] = [
  {
    id: "hourly-care",
    slug: "hourly-home-care",
    title: "Hourly Home Care",
    shortLabel: "Hourly Support",
    tagline: "Flexible, dependable help right when your family needs it.",
    summary:
      "Hourly home care gives older adults and their families practical assistance on a flexible schedule. Whether your loved one needs a few hours each morning or targeted evening check-ins, our caregivers step in seamlessly without disrupting familiar home routines.",
    idealFor: "Seniors who remain largely independent but benefit from a few steady hours of help each day or week.",
    highlights: [
      "Morning and evening routine support",
      "Meal planning, nutritious cooking, and cleanup",
      "Grocery shopping, pharmacy pickups, and errands",
      "Light housekeeping, laundry, and linen changes",
      "Warm companionship and engaging daily conversation",
    ],
    scheduleNote: "Flexible blocks starting at 4 hours per visit",
    image: "/images/hourly-care.jpg",
  },
  {
    id: "daily-24-hour-care",
    slug: "daily-home-care",
    title: "Daily & 24-Hour Home Care",
    shortLabel: "24-Hour Care",
    tagline: "Continuous day-and-night presence for uninterrupted peace of mind.",
    summary:
      "When occasional visits are no longer enough, our daily and around-the-clock care teams provide steady, rotating coverage so your loved one is never left unattended. Every shift transitions smoothly with clear care notes shared across your care coordinator.",
    idealFor: "Older adults needing continuous supervision, nighttime reassurance, or structured around-the-clock daily assistance.",
    highlights: [
      "Dedicated daytime and awake overnight caregiver shifts",
      "Consistent sleep-safety monitoring and fall prevention",
      "Scheduled medication reminders throughout day and night",
      "Structured daily meals, hydration, and light mobility",
      "Regular family updates from your local care coordinator",
    ],
    scheduleNote: "7-day coverage with coordinated shift handoffs",
    image: "/images/hero-care.jpg",
  },
  {
    id: "specialized-cognitive-care",
    slug: "specialized-care",
    title: "Specialized & Cognitive Care",
    shortLabel: "Memory & Cognitive",
    tagline: "Thoughtful support for memory changes, dementia, and complex needs.",
    summary:
      "Aging with Alzheimer's disease or cognitive decline calls for calm patience and tailored structure. Our trained caregivers pair gentle personal support with purposeful cognitive activities designed to keep aging minds engaged while preserving dignity.",
    idealFor: "Families navigating dementia, Alzheimer's, Parkinson's, or progressive memory loss at home.",
    highlights: [
      "Cognitive therapeutics and memory-stimulating activities",
      "Consistent daily cues to reduce confusion and sundowning",
      "Safe wandering prevention and calm redirection",
      "Customized care plans adjusted as needs evolve",
      "Respectful communication coached for memory support",
    ],
    scheduleNote: "Matched with specialized, dementia-trained caregivers",
    image: "/images/memory-care.jpg",
  },
  {
    id: "personal-care-mobility",
    slug: "personal-care",
    title: "Personal Care & Mobility Assistance",
    shortLabel: "Personal Care",
    tagline: "Respectful assistance with bathing, dressing, and safe movement.",
    summary:
      "Hands-on daily care requires deep respect for privacy and personal comfort. Our caregivers assist gently with Activities of Daily Living (ADLs) so seniors feel confident, well-groomed, and secure moving through every room of their home.",
    idealFor: "Clients who need dignified, hands-on physical assistance with daily hygiene and safe transfers.",
    highlights: [
      "Bathing, showering, and sponge-bath safety support",
      "Dressing, grooming, and personal hygiene assistance",
      "Safe bed, chair, and bathroom transfers",
      "Walker and wheelchair mobility accompaniment",
      "Incontinence care handled with discretion and warmth",
    ],
    scheduleNote: "Available as standalone visits or bundled daily care",
    image: "/images/personal-care.jpg",
  },
  {
    id: "companionship-homemaking",
    slug: "companionship-care",
    title: "Companionship & Homemaking",
    shortLabel: "Companionship",
    tagline: "Meaningful connection paired with a clean, organized home.",
    summary:
      "Social isolation takes a quiet toll on senior wellness. We pair each client with a compatible caregiver who brings genuine conversation, shared hobbies, and practical help keeping the household running smoothly.",
    idealFor: "Solo seniors who miss lively company, shared meals, and a well-tended home environment.",
    highlights: [
      "Shared games, reading, walks, and favorite hobbies",
      "Escorted rides to social clubs, church, and appointments",
      "Home-cooked meals tailored to dietary preferences",
      "Tidying living spaces, organizing mail, and pet care",
      "Thoughtful personality matching before care begins",
    ],
    scheduleNote: "Customizable weekly visits tailored to personal interests",
    image: "/images/services-companion.jpg",
  },
  {
    id: "respite-care",
    slug: "respite-care",
    title: "Family Respite Care",
    shortLabel: "Respite Care",
    tagline: "Reliable relief so family caregivers can rest, travel, or recharge.",
    summary:
      "Caring for a parent or spouse is rewarding, yet burnout happens quickly without backup. Our respite care steps in for an afternoon, a weekend, or a planned family trip, following your exact household routines without missing a beat.",
    idealFor: "Family caregivers balancing jobs, children, travel, or personal health appointments.",
    highlights: [
      "Short-term relief for a few hours or several days",
      "Detailed care-routine handoff before your time away",
      "Zero long-term contracts or rigid lock-in periods",
      "Dependable local supervision from our office team",
      "Peace of mind knowing your loved one is in capable hands",
    ],
    scheduleNote: "No long-term contracts required",
    image: "/images/careers-team.jpg",
  },
];

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: "chicago-hq",
    name: "Chicago Headquarters",
    badge: "Headquarters",
    isPrimary: true,
    isPlaceholder: true,
    street: "Chicago Office Address (Pending Final Client Confirmation)",
    cityStateZip: "Chicago, IL",
    phone: "708-715-7440",
    fax: "708-365-2949",
    email: "Info@a1-homecareservices.com",
    hours: "Mon - Fri: 8:30 AM - 5:00 PM (24/7 Care Line Available)",
    serviceAreas: [
      "Chicago",
      "Hyde Park",
      "Beverly",
      "Oak Lawn",
      "Evergreen Park",
      "Oak Park",
      "Evanston",
      "Greater Chicagoland",
    ],
    notes: "Primary corporate headquarters, care coordination desk, and Chicagoland client support hub. Replace street and suite once final Chicago address is confirmed.",
  },
  {
    id: "homewood-branch",
    name: "Homewood Branch Office",
    badge: "Branch Office",
    isPrimary: false,
    street: "920 175th Street, Suite 6",
    cityStateZip: "Homewood, IL 60430",
    phone: "708-715-7440",
    fax: "708-365-2949",
    email: "Info@a1-homecareservices.com",
    hours: "Mon - Fri: 8:30 AM - 5:00 PM (By Appointment & 24/7 On-Call)",
    serviceAreas: [
      "Homewood",
      "Flossmoor",
      "Olympia Fields",
      "Matteson",
      "Chicago Heights",
      "Tinley Park",
      "Orland Park",
      "Oak Forest",
    ],
    notes: "South Chicagoland branch office supporting caregiver onboarding, scheduling, and in-home assessment coordination.",
  },
];

export const CAREER_ROLES: CareerRole[] = [
  {
    id: "caregiver-companion",
    title: "In-Home Caregiver & Companion",
    type: "Full-Time / Part-Time",
    schedule: "Daytime, Evening & Weekend Shifts",
    summary:
      "Provide attentive non-medical companionship, meal preparation, light housekeeping, and daily living support to seniors in their own homes.",
    requirements: [
      "Compassionate, patient, and dependable demeanor",
      "Prior caregiving experience preferred (paid training provided)",
      "Valid driver's license and reliable transportation preferred",
      "Ability to pass background and reference screening",
    ],
  },
  {
    id: "cna-hha",
    title: "Certified Nursing Assistant (CNA) / Home Health Aide",
    type: "Full-Time / Part-Time",
    schedule: "Flexible 4-Hour to 12-Hour Shifts",
    summary:
      "Deliver dignified personal care, safe mobility transfers, grooming, and cognitive support for clients with higher daily care needs.",
    requirements: [
      "Active Illinois CNA certification or HHA training",
      "Hands-on experience with transfers and personal hygiene",
      "Current CPR / First Aid certification (or willingness to renew)",
      "Strong communication with families and care coordinators",
    ],
  },
  {
    id: "live-in-overnight",
    title: "24-Hour / Overnight Care Specialist",
    type: "Shift Rotation",
    schedule: "Overnight & Extended Coverage",
    summary:
      "Support clients who benefit from steady overnight reassurance, sleep-safety monitoring, and structured morning routines.",
    requirements: [
      "Experience supporting memory care or overnight safety",
      "Calm judgment and clear shift-log documentation",
      "Two verifiable professional or caregiving references",
      "Authorized to work in the United States",
    ],
  },
];

export const CAREGIVER_BENEFITS = [
  {
    title: "Competitive Pay & Direct Deposit",
    description: "Reliable weekly or bi-weekly pay with overtime opportunities and weekend differentials.",
  },
  {
    title: "Flexible Scheduling Around Your Life",
    description: "Choose shifts near your neighborhood in Chicago, Homewood, and South Chicagoland that fit your family.",
  },
  {
    title: "Paid Orientation & Ongoing Training",
    description: "Grow your skills in dementia support, safe transfers, and balanced senior wellness.",
  },
  {
    title: "Supportive Office Coordinators",
    description: "Work with a responsive local team you can reach 24/7 whenever you have a question on shift.",
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    title: "Selective Caregiver Hiring",
    metric: "1 in 25",
    description:
      "We carefully screen applicants through multi-step interviews, background checks, and reference verification before anyone enters a client home.",
  },
  {
    title: "High Client Satisfaction",
    metric: "97%",
    description:
      "Families consistently rate our reliability, communication, and caregiver warmth at the top of independent senior care surveys.",
  },
  {
    title: "Cognitive & Balanced Care",
    metric: "Whole Person",
    description:
      "Our approach nurtures mind, body, and daily routine through engaging activities, nutrition, and respectful companionship.",
  },
  {
    title: "No Long-Term Contracts",
    metric: "Zero Lock-In",
    description:
      "Continue care only as long as you feel 100% confident in our team, with transparent scheduling and no hidden commitments.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "Finding someone my mother trusted was our biggest worry. Within the first week, her caregiver felt like family and gave all of us our peace of mind back.",
    author: "Patricia M.",
    relation: "Daughter of Client",
    location: "Flossmoor, IL",
  },
  {
    id: "t2",
    quote:
      "The Homewood office answered every question patiently and matched my dad with a steady caregiver who cooks his favorite meals and keeps him active every afternoon.",
    author: "David R.",
    relation: "Son of Client",
    location: "Homewood, IL",
  },
  {
    id: "t3",
    quote:
      "When my husband needed specialized memory support, A1 Home Care Services stepped in with calm routines and genuine kindness. They have been our anchor.",
    author: "Eleanor K.",
    relation: "Spouse of Client",
    location: "Tinley Park, IL",
  },
  {
    id: "t4",
    quote:
      "Having reliable 24-hour coverage let our family sleep through the night again. The coordinators check in regularly and treat my father with real dignity.",
    author: "Marcus T.",
    relation: "Son of Client",
    location: "Olympia Fields, IL",
  },
  {
    id: "t5",
    quote:
      "We started with short hourly respite visits while I ran errands and worked. Their flexibility and zero long-term contract policy made all the difference.",
    author: "Sandra L.",
    relation: "Family Caregiver",
    location: "Orland Park, IL",
  },
];

export const ONBOARDING_STEPS = [
  {
    step: "01",
    title: "Speak With Our Care Team",
    description:
      "Call 708-715-7440 or submit an appointment request online. We listen to your loved one's routine, health considerations, and schedule.",
  },
  {
    step: "02",
    title: "Free In-Home Assessment",
    description:
      "A care coordinator visits your home for a complimentary, no-obligation walkthrough to build a personalized care plan and safety checklist.",
  },
  {
    step: "03",
    title: "Thoughtful Caregiver Match",
    description:
      "We introduce a vetted caregiver matched by skills, personality, and schedule, then stay closely connected with regular follow-ups.",
  },
];
