export type TripType = 'oneway' | 'roundtrip' | 'airport' | 'local';
export type FleetCategory = 'all' | 'sedan' | 'suv' | 'tempo' | 'bus';
export type PolicyType = 'privacy' | 'terms' | 'cancellation';

export const CONTACT = {
  phoneDisplay: '+91 9725600302',
  phoneHref: 'tel:+919725600302',
  whatsappBase: 'https://wa.me/919725600302',
  email: 'booking@calltocab.com',
  emailHref: 'mailto:booking@calltocab.com',
  location: 'Ahmedabad, Gujarat, India',
  brandName: 'CALL TO CAB',
};

export function buildWhatsAppUrl(message: string): string {
  return `${CONTACT.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const IMAGES = {
  heroInnova:
    '/assets/aistudio/ChatGPT_Image_Dec_5__2026__08_50_10_AM-10_6b6d4650.png',
  aboutChauffeur:
    'https://lh3.googleusercontent.com/aida/ALJJyrCdiEMpmOCzhagSMB1DpULZrICOZNkyenc5Y3Tew6lKD5ukiuVf51mGrLa7jJXfzZ6YZPlpqG_kPaSgEBqyBCXZ6bCwoLvMBrVEE7uMHyhYiveD8YM63Iw1uHUrt1IaR1Bb-EL3MT8LEDoZNYCL_caVHBlvbR1Ko-3F3Osaba8BO2rMHdbp0nN-PxKHFl7x8bqbaFHFnACTFPn_ijIL8fbrG3wN4z58TvtsSCItJ0_iKmkEOraKfIcfO39AwhRWKgGP',
  whyChooseCockpit:
    'https://lh3.googleusercontent.com/aida/ALJJyrDYryRCkQqWbcwT6mHybVprfgNzDHMEsDBnLkOOL7HQxE0ifbQbSYC1usdYwKJW_AyiFFM21pbvhWJd2g6qG7qm2bsnvVb-ZOtD6YJiqkcHDD3LyHOkmhSyF8gA-pf4ZEqb3GFbhhspjyCrz70HVPC7nOgwglImxWwvqKqfFeQhEEEuRKPjCVcmIqS_2xU3zsFhwMGhdt2hEgbQmrw5VHzKBJgKRBLkDX5wPXWaRmacYcA8rTp1QW2PGu2NxTLdWdwxA-8',
  airportBanner:
    'https://lh3.googleusercontent.com/aida/ALJJyrDHH7Px2CQp2UrAUTxXvJenR9NTrjks9lTy8Kyljcnf9nIr0dBCnUqmK3QDy7odIatuNkiG39JJUt0FQgHw0gBZFoew4P_rZHkrOINUWJkB6-DcNqyIKuB59PDb_NXQgcPwYi3lpitffw2XnUiL8cxF8Fa1hLGVLvaiYTtMoDMzwwb3xK2kIXwP2b6mmAeK1efk0Y4WdnqJCzpyS76YsJun8_Yz1nhij-obLBCcESMeM3R14-Gg42A23yAh7AKWrQK0',
  promoCabBanner:
    'https://lh3.googleusercontent.com/aida/ALJJyrDS2ShNQ8sZ4-es6Qy7YOHw_mEqjfLuCWs8DgCOaK2PN5qSkNsURxCRoX37j0haOSNOfRMqKJboBDwX054XlTlX6ywq5HnBiGyxLAyq40_dy5WhoLPMgOv_prCmaqqQOx6oM1ID384Vu0kDDmkobmtAJt2c4fv1kXG109Q1DY74Ombt8EQOMwvYscQ1rVP2WVdIdJ-x8w1lM9VVTNa1Uc0UQeUvyUcNNDUpMRWZpNzAy6Cydnf5EwdJwRVs',
  finalCtaHighway:
    'https://lh3.googleusercontent.com/aida/ALJJyrAKhxkHSS4sP4P6N6SYdY4mdVJo2Q1YVa1SwVuwqVeNxKY4M3pOZbUCAU5A0clsWtitAwXOQVRGO5CPpUtu6iv9yqY2gk_oq9AOETeBcZIV1oTSON321YiFckzAwWWSSV3X7UZtOl8ZtUISQda098-p3A1SoX7w6Kew6INKfUwdDWG95CZdvp-e0MtpF5ME5ZBMI4TrMGjKKqO5ZoJMe74iIXDe7DNhuSsb2mj6tbCwhXWrDPGyZI2KiaGLS_UbLtA',
};

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'fleet', label: 'Fleet', href: '#fleet' },
  { id: 'routes', label: 'Popular Routes', href: '#routes' },
  { id: 'contact', label: 'Contact Us', href: '#contact' },
];

export interface TripTabOption {
  id: TripType;
  label: string;
  pickupPlaceholder: string;
  dropPlaceholder: string;
  defaultKm: number;
  helperLabel: string;
}

export const TRIP_TABS: TripTabOption[] = [
  {
    id: 'oneway',
    label: 'One Way',
    pickupPlaceholder: 'Ahmedabad City / Airport',
    dropPlaceholder: 'Vadodara / Surat / Rajkot',
    defaultKm: 111,
    helperLabel: 'Pay only for one-way drop distance',
  },
  {
    id: 'roundtrip',
    label: 'Round Trip',
    pickupPlaceholder: 'Ahmedabad Home / Hotel',
    dropPlaceholder: 'Dwarka / Somnath / Kevadia',
    defaultKm: 300,
    helperLabel: 'Dedicated AC cab & chauffeur for return trip',
  },
  {
    id: 'airport',
    label: 'Airport',
    pickupPlaceholder: 'SVPI Airport Terminal 1 / 2',
    dropPlaceholder: 'SG Highway / Satellite / City',
    defaultKm: 18,
    helperLabel: 'Punctual 24×7 terminal pickups & drops',
  },
  {
    id: 'local',
    label: 'Local',
    pickupPlaceholder: 'Ahmedabad Pickup Address',
    dropPlaceholder: '8 Hr / 80 km City Rental',
    defaultKm: 80,
    helperLabel: 'Flexible hourly city package in Ahmedabad',
  },
];

export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  mobileTitle: string;
  description: string;
  mobileDescription: string;
  href: string;
  tripType?: TripType;
  fleetFilter?: FleetCategory;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'oneway',
    icon: 'east',
    title: 'One Way Taxi',
    mobileTitle: 'One Way Taxi',
    description: 'Pay only for your drop distance across Gujarat with zero return-trip surcharges.',
    mobileDescription: 'Pay only for your drop distance',
    href: '#booking-form',
    tripType: 'oneway',
  },
  {
    id: 'roundtrip',
    icon: 'sync_alt',
    title: 'Round Trip Taxi',
    mobileTitle: 'Round Trip Taxi',
    description: 'Dedicated cab and driver at your disposal for same-day or multi-day return journeys.',
    mobileDescription: 'Dedicated cab for return trips',
    href: '#booking-form',
    tripType: 'roundtrip',
  },
  {
    id: 'airport',
    icon: 'flight_land',
    title: 'Airport Pickup & Drop',
    mobileTitle: 'Airport Pickup & Drop',
    description: 'Punctual 24×7 terminal pickups and drops at Ahmedabad International Airport.',
    mobileDescription: '24×7 Ahmedabad Airport transfers',
    href: '#airport',
    tripType: 'airport',
  },
  {
    id: 'local',
    icon: 'location_city',
    title: 'Local Cab Service',
    mobileTitle: 'Local Cab Service',
    description: 'Flexible city rentals in Ahmedabad for business meetings, shopping, and family visits.',
    mobileDescription: 'Flexible Ahmedabad city rides',
    href: '#booking-form',
    tripType: 'local',
  },
  {
    id: 'outstation',
    icon: 'route',
    title: 'Outstation Taxi',
    mobileTitle: 'Outstation Taxi',
    description: 'Highway-ready sedans and SUVs for Vadodara, Surat, Dwarka, Somnath, and Kutch.',
    mobileDescription: 'Intercity Gujarat highway travel',
    href: '#routes',
  },
  {
    id: 'tempo',
    icon: 'airport_shuttle',
    title: 'Tempo Traveller & Bus Rental',
    mobileTitle: 'Tempo Traveller & Bus',
    description: 'Spacious group vehicles for weddings, pilgrimages, and corporate outstation tours.',
    mobileDescription: 'Group tours & family events',
    href: '#fleet',
    fleetFilter: 'tempo',
  },
];

export interface FleetVehicle {
  id: string;
  name: string;
  mobileName?: string;
  subtitle: string;
  categories: FleetCategory[];
  ratePerKm: number;
  rateLabel: string;
  mobileRateLabel: string;
  airportFlatFare: number;
  local8HrFare: number;
  seats: string;
  luggage: string;
  image: string;
  alt: string;
  isFeaturedWide?: boolean;
  wideBadge?: string;
  wideDescription?: string;
}

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: 'swift-dzire',
    name: 'Swift Dzire',
    subtitle: 'Sedan • AC Available',
    categories: ['sedan'],
    ratePerKm: 10,
    rateLabel: '₹10/km',
    mobileRateLabel: '₹10/km',
    airportFlatFare: 499,
    local8HrFare: 1600,
    seats: '4 Passengers',
    luggage: '2 Large Bags',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAjMEwO9UyONWf3F51AivJHD7VOLlzXJISLYVoGEVii0Kn84RRlMGEjIhm_kQMPAfLJOSJBQ7LZbW_LzpwdCwJMug9LAhzxPPTVaPxLQs24mdc82bO7YpLD_CpbS2Wf1FgcPT9-7-YCNeVn0J3NlboiIkK5S6hdkXmjCOuja2WZ7AkynUpyu9oKtYDO2vbOf7AR5JRdI28LQx-z3gA6lNuNBH5PFRd-t3Mv3NVUmrjU-1WlB6dKBuMzpicb_A',
    alt: 'White Maruti Suzuki Swift Dzire Sedan',
  },
  {
    id: 'honda-amaze',
    name: 'Honda Amaze',
    subtitle: 'Sedan • AC Available',
    categories: ['sedan'],
    ratePerKm: 10,
    rateLabel: '₹10/km',
    mobileRateLabel: '₹10/km',
    airportFlatFare: 499,
    local8HrFare: 1600,
    seats: '4 Passengers',
    luggage: '2 Large Bags',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDxcfnRgutEyn2QKezb2Z3OvwNdwWV6S7zg-Kuk5-yBjfvkVncNdAEZxZ494jnIUylSVHSo4MicirDZB3KD6jGMGFzy3Mr-ANsBDciSjdVyt91b_nHqgrVRM8Xh25uVIY5WjkbmqAPh3IgEI8lR2DfhYGnRVz2nWnjmGPbVyIEHCq9EllMZiCz5ooU9iievinVCMSt8rwiDj7kjgt3qFlSQeMpYtHBWKnjkC0fw5p6tBByneeBo4nIFu-P9SA',
    alt: 'White Honda Amaze Sedan',
  },
  {
    id: 'hyundai-aura',
    name: 'Hyundai Aura',
    subtitle: 'Sedan • AC Available',
    categories: ['sedan'],
    ratePerKm: 10,
    rateLabel: '₹10/km',
    mobileRateLabel: '₹10/km',
    airportFlatFare: 499,
    local8HrFare: 1600,
    seats: '4 Passengers',
    luggage: '2 Large Bags',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDjIJIZ4FB_3pr45HQjvwP39YnqkQW2-QD_GFkbyw4ZKvn9o9_31yHmRt_7Vrq3ygZHnC4udBdY0clGZed2hKVzMAvJviJOSxpS7RQXFQZhlQ5nOBT8AjpOpKFXN0oeK3jWHbQoV-azGA3rFpk77xlp4DCuBlyGvnbbrA1V02I0nADkda1v5YrSPqsSZw4JRgrNq_571hxDdDTBNEMfhlDQ-WB4whZFr9GB3067mTTV7p8mNKK_36J4qOgN_sc',
    alt: 'White Hyundai Aura Sedan',
  },
  {
    id: 'maruti-ertiga',
    name: 'Maruti Ertiga',
    subtitle: 'SUV / MPV • AC Available',
    categories: ['suv'],
    ratePerKm: 12,
    rateLabel: '₹12/km',
    mobileRateLabel: '₹12/km',
    airportFlatFare: 699,
    local8HrFare: 2100,
    seats: '6–7 Passengers',
    luggage: '3 Large Bags',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDJpndsNZvkuFPZpjUM-HtBFzBojkzMhTaIlVdwrC7NOOp8NAgFxwmq3dFIaHmFvAe0dtyVd0A6W9v33a8H-HFYGZt2qIcFHPqGAPWbuzGggVpW0jztuHGh40b7NmBcsL6nNtteb5sjSvEtOrtl0JLBnMFJQmXoJXK3ndK24n2hSmjT2J9HyenOSMCRPulGlsNc_vDNBqowIeIos9O-aaHpW1BjbkRqxTtz-y8S5hInkUajFE_y6G5Xs739N2M',
    alt: 'White Maruti Ertiga MPV',
  },
  {
    id: 'honda-city',
    name: 'Honda City',
    subtitle: 'Executive Sedan • AC Available',
    categories: ['sedan'],
    ratePerKm: 12,
    rateLabel: '₹12/km',
    mobileRateLabel: '₹12/km',
    airportFlatFare: 749,
    local8HrFare: 2200,
    seats: '4 Passengers',
    luggage: '3 Large Bags',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD552ifrkBH4t0FvIihtvrmgkzP1VGmClFZUClYwe-wUVpHu6MK3a511qEXwjSj_cLloFOLpiKtUVUpNHBrlYkza4Xvs0tMD4QKQr0Vk9TPvtmRZbcwIQCkihVPRNqlPO4kOst0ZJ-5KG1BiISYZDBvlGnbkiKiPgJuyoZSVOXIf3nypeWmP0m2OmxUq6npQm5r073EBzM5fJLssweIIMPUylbzsSEXgyRn21rrKRK5tQesVLCBfzrxsNBJ',
    alt: 'White Honda City Executive Sedan',
  },
  {
    id: 'toyota-innova',
    name: 'Toyota Innova',
    subtitle: 'Premium SUV • AC Available',
    categories: ['suv'],
    ratePerKm: 18,
    rateLabel: '₹18/km',
    mobileRateLabel: '₹18/km',
    airportFlatFare: 999,
    local8HrFare: 2900,
    seats: '6–7 Passengers',
    luggage: '4 Large Bags',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD_9yVRTUz2OJq8kzbKXzEOxLGYxzg6DLLVCuWZvXsDUQyL3hnLMc8w9QN5hvtfKMYO9FDWwfR8dAYR1vA3Wyl9K_VfctO1vazLPMYTmCYd1nxdkwDCVL8U4VNdtZjCsFbvwcnaiR_2oIx1on3BwPB1AJ6eD3lhykGpSWP_sm6vJ_kk_4tTKDiaHBtEdU0j1s9KlkCwnn-A4JPdwOq23AAKhDhFolKkZWx8B6kBQ-owEDJEs0zS0AeaZ_g86A8',
    alt: 'White Toyota Innova SUV',
  },
  {
    id: 'tempo-traveller',
    name: 'Tempo Traveller & Bus Rental',
    mobileName: 'Tempo Traveller',
    subtitle: 'Group & Corporate Travel • AC Available',
    categories: ['tempo', 'bus'],
    ratePerKm: 25,
    rateLabel: 'Starting ₹25/km',
    mobileRateLabel: 'From ₹25/km',
    airportFlatFare: 1899,
    local8HrFare: 4500,
    seats: '12–45 Passengers',
    luggage: 'Full Carrier + Boot',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBBm8x5-6-YsgvBKl9TUISaRout1rEi-Fh7FMWuDBA2550tQmZPI9HzPDwTNI5GUMVplxxZ7MUx-jZ-CW5GTKJ_yruXNEkIg5peGyJI9JFU8E0IBGRYuZitj6XUaRr511lv608fozghcHCT1I6AZoeJWXeHFoDkg5Gg3mmosqvWCs5ys5FY6Pe1j1N5NcmmLguY7_eK--xtslLMKVXeXi1T3J_ozg1GE3wOWIt_0Hg0Kf3Dfcm8JEb17TsKaw28vQ',
    alt: 'White Force Tempo Traveller',
    isFeaturedWide: true,
    wideBadge: 'Group & Corporate Travel',
    wideDescription:
      'Spacious AC Tempo Travellers and group buses for family weddings, religious yatras, and corporate outstation tours.',
  },
];

export const FLEET_FILTERS: { id: FleetCategory; label: string }[] = [
  { id: 'all', label: 'All Vehicles' },
  { id: 'sedan', label: 'Sedan' },
  { id: 'suv', label: 'SUV' },
  { id: 'tempo', label: 'Tempo Traveller' },
  { id: 'bus', label: 'Bus' },
];

export interface RouteItem {
  id: string;
  destination: string;
  title: string;
  mobileTitle: string;
  distanceKm: number;
  duration: string;
  highway: string;
  image: string;
  alt: string;
  featuredMobile?: boolean;
}

export const POPULAR_ROUTES: RouteItem[] = [
  {
    id: 'vadodara',
    destination: 'Vadodara',
    title: 'Ahmedabad To Vadodara',
    mobileTitle: 'Ahmedabad → Vadodara',
    distanceKm: 111,
    duration: '1 hr 50 min',
    highway: 'NE1 Expressway',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCuroFLb4GxoYtoYbCf1IFXGc01q88i9WkY5NJjazEQpy6jEUmAUJDBWZAXGzdW9j0b7_OJcJYp03hPdnblKXi20SVGKnYZb6JCC4lQfkDUmxk44A0DoDikHGkDs2yycIQyxGlodNN3NXJHcEOxbAjDnhyqa9eGTy7SCNdQFOLyg3e1ARpQw7XKI08lzpVL0QqQSRXgl1Vl_SoN6NznF58R4JIhCfc6Ac5zbTllBXUcTgK9iVaPWU3GxA',
    alt: 'Laxmi Vilas Palace in Vadodara',
    featuredMobile: true,
  },
  {
    id: 'surat',
    destination: 'Surat',
    title: 'Ahmedabad To Surat',
    mobileTitle: 'Ahmedabad → Surat',
    distanceKm: 265,
    duration: '4 hr 30 min',
    highway: 'NE1 & NH48',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAk9mYfQ06kGODPMbG2qAO3rYcCEW5b3KUt-KrTGNvdnLzeyGPBAurK4PRwYhIq3zvqb5cOEs1RmBlLyy2tbELt0hBgp2qk14at5w1tUE1r369JNgIuPBCQOnR-MUyFVAHwGnexxnzT0d6WdqC1MNzK_Bm8Tj7kMfrlQ1QZmg91n7O8NH6Am109tDLsA-HeA_D5a9eEyFmVcvp_q-AmD7vngTYcRdBW6jf1O4gPdxDJtPIfUQk',
    alt: 'Surat Tapi River Bridge',
    featuredMobile: true,
  },
  {
    id: 'rajkot',
    destination: 'Rajkot',
    title: 'Ahmedabad To Rajkot',
    mobileTitle: 'Ahmedabad → Rajkot',
    distanceKm: 216,
    duration: '3 hr 50 min',
    highway: 'NH47 6-Lane',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC7DMnxYNjeustHUHMDeFYICd74yDubLxEWjMVFDBAh1VWaHgEwA9AV9T8yhIuLEJ1XnZlZdi7gvBMUg7JDMEdyKBKaqkhuwjqskay2g5Fz9ZY7Sx9YyA41gvzIwMedBZyaCe-PScJWfk9SS8sXJ8koST1ZrSCZ8rM1iaUZ37Nr1gfMWrcPRV1TVFyIR5nr2kKePkXCOlZZNV7XuJLeY79mzMqtSNVERd9tirrEqM-KNLdCIhpN',
    alt: 'Rajkot Heritage Architecture',
  },
  {
    id: 'dwarka',
    destination: 'Dwarka',
    title: 'Ahmedabad To Dwarka',
    mobileTitle: 'Ahmedabad → Dwarka',
    distanceKm: 440,
    duration: '7 hr 45 min',
    highway: 'NH47 & NH947',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAukMYuIEp5_l4eUMDhJUwkCO2jcS4otSFUQmXjA0rAfYUv9u1P6jv37KeJPQaRFJcjxTVoS9ncJQ-pIZLhRb0rln_u1_lFMEZPiMlj3VjZBHERgqhEKPq-VNlrnpAVD90RBOOb_2t8qeOSBy2xoYJUpwimxQa46x7c_jy1NJN4YJTWbb5EK5hqbAfU109WJ9mWgsse949vj0cAcQZXv7Cy4yP4D0CtD4RshCK7npRSMVXpZh2TgA',
    alt: 'Dwarkadhish Temple in Dwarka',
    featuredMobile: true,
  },
  {
    id: 'somnath',
    destination: 'Somnath',
    title: 'Ahmedabad To Somnath',
    mobileTitle: 'Ahmedabad → Somnath',
    distanceKm: 412,
    duration: '7 hr 20 min',
    highway: 'NH47 & NH27',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBs9SzBRd0WFEsVrsqSqMoX9tAs05petp0BZ59aLfO5ub8rvMn7tlyduQBsa3BE2CWRvfyOFYRWCfXSImVXkLHg5e4w6yYZd8I8EYJ_rE5MsDvtQhVDUkys9UkeGGuTnc3G3INeDgViP7mgTo2WsCe-MYAZ5Jt8UWZHwNegxjuPRKYihCYG7MY4BwNPWBf3-VXHlSWErxwo9CNMNeei_-SIfwWkgWp7rwxawDIeyAC57C2dXEU2pJHh',
    alt: 'Somnath Temple by the sea',
  },
  {
    id: 'bhuj',
    destination: 'Bhuj',
    title: 'Ahmedabad To Bhuj',
    mobileTitle: 'Ahmedabad → Bhuj',
    distanceKm: 331,
    duration: '6 hr 10 min',
    highway: 'NH947 & NH27',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBl4D4inaaSVa71f6Kn-d_bD-nYAhaZivLBvokoob8gxUCz7yQZcrPzK5rNniRBjYodSfAMt5BFarWEqX7-6R07K6E8yBKjUORZw6X5eRjZ0YIb9at-Z4LNx5cPEvEneVX4rgQt4Lh80v529ZlUnqKdCO9oUZqqHpYwfEutneaxfjR4cmZeWJS1qSRiGJPJR5ITxR1OM7H5b7zMgUtQnRZxQ6C4aKS0hFu9bkuB432DL57SP14',
    alt: 'White Rann of Kutch near Bhuj',
  },
  {
    id: 'kevadia',
    destination: 'Statue Of Unity (Kevadia)',
    title: 'Ahmedabad To Statue Of Unity',
    mobileTitle: 'Ahmedabad → Kevadia',
    distanceKm: 198,
    duration: '3 hr 30 min',
    highway: 'NE1 & SH11',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrChOrvpFn7j5gST5fvEo1M114vhoi6Iodm_CGBqOSMFvr_OUIgwxLOtM0aXSoJmhtBN1T15RxXAZ9QnAfo-aUikIfYsIs18qelubgkB_FJLJwH2WCKZGZHs7276F-2I3KqN6Fx2JwDbDmHvk6ewGhcGgWsWw69eFXGBGuzzj8xpxwTXC-NokAJK3kQVUckRloCAkwk4rXoJWJKD0y78I9vsCRH_2KSouHpoT-F8aj64_vwlJ21mHaS7UC4U5flhw3o',
    alt: 'Statue of Unity in Kevadia',
    featuredMobile: true,
  },
  {
    id: 'sasan-gir',
    destination: 'Sasan Gir',
    title: 'Ahmedabad To Sasan Gir',
    mobileTitle: 'Ahmedabad → Sasan Gir',
    distanceKm: 354,
    duration: '6 hr 40 min',
    highway: 'NH47 & NH27',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCEfhE9lENvn_yyXvkyGi8QkKZnotqSFKjBrQerMi6d4AOwG07_x6XTpwwDGgEcVl511eDtKsFML8gXccMex-v7u_o-6HYOxQ-zzI0Op1Jmd-v18UugILAdGb91IyTrl1koX7IsujQ9nhK0XP9_UoGFuqDVEEaNpEUxv7UC7rHjEHLFMX38BdZ--2q530BvarIz2aeGX-aMYfLzHfWacSZCGdauQtmO4UE3tRiM3LHLY3UN0PyWMG06Ef8',
    alt: 'Sasan Gir National Park forest road',
  },
];

export const EXTRA_CITY_DISTANCES: Record<string, { name: string; km: number; duration: string }> = {
  gandhinagar: { name: 'Gandhinagar', km: 28, duration: '45 min' },
  anand: { name: 'Anand', km: 76, duration: '1 hr 25 min' },
  nadiad: { name: 'Nadiad', km: 56, duration: '1 hr 5 min' },
  jamnagar: { name: 'Jamnagar', km: 306, duration: '5 hr 30 min' },
  bhavnagar: { name: 'Bhavnagar', km: 174, duration: '3 hr 20 min' },
  junagadh: { name: 'Junagadh', km: 318, duration: '5 hr 45 min' },
  mehsana: { name: 'Mehsana', km: 75, duration: '1 hr 30 min' },
  ambaji: { name: 'Ambaji', km: 180, duration: '3 hr 40 min' },
  udaipur: { name: 'Udaipur', km: 262, duration: '4 hr 45 min' },
  'mount abu': { name: 'Mount Abu', km: 226, duration: '4 hr 30 min' },
  mumbai: { name: 'Mumbai', km: 525, duration: '9 hr 15 min' },
  vapi: { name: 'Vapi', km: 360, duration: '6 hr 10 min' },
  diu: { name: 'Diu', km: 368, duration: '7 hr 10 min' },
  kutch: { name: 'Rann of Kutch', km: 400, duration: '7 hr 30 min' },
  airport: { name: 'SVPI Airport', km: 15, duration: '30 min' },
};

export interface TestimonialItem {
  id: string;
  initials: string;
  name: string;
  tripType: string;
  rating: number;
  text: string;
  source: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    initials: 'RP',
    name: 'Rajesh Patel',
    tripType: 'Ahmedabad Airport Transfer',
    rating: 5,
    text: 'Booked an early 3:30 AM pickup from Satellite to SVPI Terminal 2. The driver arrived 10 minutes early in a spotless Swift Dzire and the fare matched the exact WhatsApp quote.',
    source: 'Google Review',
  },
  {
    id: 'rev-2',
    initials: 'MS',
    name: 'Meera Shah',
    tripType: 'Outstation Round Trip',
    rating: 5,
    text: 'We hired a Toyota Innova for our 4-day family trip covering Dwarka, Somnath, and Sasan Gir. Very polite chauffeur, smooth highway driving, and completely transparent billing.',
    source: 'Google Review',
  },
  {
    id: 'rev-3',
    initials: 'AD',
    name: 'Ankit Desai',
    tripType: 'Corporate Cab Rental',
    rating: 5,
    text: 'Our team regularly uses Call To Cab for client pickups between Ahmedabad Airport, SG Highway, and GIFT City. Clean AC cars, crisp GST invoices, and responsive 24×7 support.',
    source: 'Google Review',
  },
  {
    id: 'rev-4',
    initials: 'KJ',
    name: 'Kavita Joshi',
    tripType: 'One Way Taxi • Vadodara',
    rating: 5,
    text: 'Needed an urgent one-way cab from Prahlad Nagar to Vadodara. Confirmation took under two minutes on call, the Honda Amaze AC worked great, and there was no return-trip charge.',
    source: 'Google Review',
  },
  {
    id: 'rev-5',
    initials: 'HM',
    name: 'Hardik Mehta',
    tripType: 'Family Tour • Statue Of Unity',
    rating: 5,
    text: 'Booked a Maruti Ertiga for a same-day return trip to Kevadia with senior citizens. The driver knew all parking entry points and waited patiently without rushing us.',
    source: 'Google Review',
  },
  {
    id: 'rev-6',
    initials: 'NP',
    name: 'Nidhi Parekh',
    tripType: 'Tempo Traveller • Group Event',
    rating: 5,
    text: 'Reserved a 17-seater AC Tempo Traveller for wedding guests travelling from Ahmedabad to Surat. Comfortable pushback seats, punctual pickup, and helpful coordination.',
    source: 'Google Review',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'How do I book a cab in Ahmedabad with Call To Cab?',
    answer:
      'Call +91 9725600302 directly, send your trip details on WhatsApp, or submit the instant fare form above for quick confirmation.',
  },
  {
    question: 'What is the starting taxi fare?',
    answer:
      'Sedan cabs like Swift Dzire, Honda Amaze, and Hyundai Aura start at ₹10/km. SUVs start at ₹12/km (Ertiga) and ₹18/km (Toyota Innova).',
  },
  {
    question: 'Do you offer one-way taxi booking from Ahmedabad?',
    answer:
      'Yes, we provide one-way drop cabs from Ahmedabad to Vadodara, Surat, Rajkot, and major Gujarat cities so you pay only for your one-way journey.',
  },
  {
    question: 'How does round-trip pricing work?',
    answer:
      'Round-trip fares are calculated transparently based on total kilometres travelled and selected vehicle category. Call us for an exact upfront quote.',
  },
  {
    question: 'Can I book Ahmedabad Airport pickup and drop 24×7?',
    answer:
      'Yes, our airport pickup and drop service operates 24×7 for both domestic and international terminals at Sardar Vallabhbhai Patel International Airport.',
  },
  {
    question: 'Are driver allowances, tolls, or state taxes included?',
    answer:
      'Toll, parking, state border tax, and applicable driver allowances are communicated clearly before your trip starts—no hidden surprises.',
  },
  {
    question: 'Which vehicles are available in your fleet?',
    answer:
      'We offer Swift Dzire, Honda Amaze, Hyundai Aura, Honda City, Maruti Ertiga, Toyota Innova, and Tempo Travellers & Buses.',
  },
  {
    question: 'Can I schedule an advance booking?',
    answer:
      'Yes, you can pre-book local, airport, and outstation cabs days or weeks in advance.',
  },
  {
    question: 'What payment options do you accept?',
    answer: 'We accept UPI, bank transfers, cash, and corporate billing options.',
  },
  {
    question: 'Is Call To Cab available 24×7?',
    answer:
      'Yes, our booking desk and dispatch support are open 24 hours a day, 7 days a week on +91 9725600302.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    icon: 'currency_rupee',
    title: 'Affordable & Transparent Fares',
    mobileTitle: 'Transparent Fares',
    description: 'Clear per-km pricing starting ₹10/km.',
  },
  {
    icon: 'verified_user',
    title: 'Professional Drivers',
    mobileTitle: 'Professional Drivers',
    description: 'Courteous, highway-experienced chauffeurs.',
  },
  {
    icon: 'ac_unit',
    title: 'Clean & Comfortable AC Cabs',
    mobileTitle: 'Clean AC Cabs',
    description: 'Sanitized interiors before every trip.',
  },
  {
    icon: 'schedule',
    title: 'On-Time Pickup & Drop',
    mobileTitle: 'On-Time Pickup',
    description: 'Punctual arrival for flights and trains.',
  },
  {
    icon: 'door_front',
    title: 'Doorstep Cab Service',
    mobileTitle: 'Doorstep Pickup',
    description: 'Pickup from your home, hotel, or office.',
  },
  {
    icon: 'headset_mic',
    title: '24×7 Customer Support',
    mobileTitle: '24×7 Support',
    description: 'Direct phone and WhatsApp assistance.',
  },
];

export const AIRPORT_FEATURES = [
  { icon: 'schedule', label: 'Scheduled Airport Pickup' },
  { icon: 'ac_unit', label: 'Comfortable AC Cabs' },
  { icon: 'badge', label: 'Professional Drivers' },
  { icon: 'support_agent', label: '24×7 Booking Support' },
  { icon: 'receipt_long', label: 'Transparent Fare Quotes' },
];

export const BOOKING_STEPS = [
  {
    icon: 'edit_location_alt',
    title: 'Enter Your Travel Details',
    description: 'Share your pickup, drop location, and travel date via call, WhatsApp, or form.',
    isLast: false,
  },
  {
    icon: 'directions_car',
    title: 'Choose Your Vehicle',
    description: 'Pick from clean AC Sedans, SUVs, Innova Crysta, or Tempo Travellers.',
    isLast: false,
  },
  {
    icon: 'check_circle',
    title: 'Confirm Your Booking',
    description: 'Receive transparent fare quote and driver details on WhatsApp or SMS.',
    isLast: false,
  },
  {
    icon: 'local_taxi',
    title: 'Enjoy Your Journey',
    description: 'Your chauffeur arrives on time at your doorstep for a smooth, safe ride.',
    isLast: true,
  },
];

export const POLICIES: Record<
  PolicyType,
  { title: string; updated: string; sections: { heading: string; body: string }[] }
> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Effective January 2026',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'When you request a fare quote or confirm a booking with Call To Cab, we collect your name, mobile number, pickup and drop locations, and travel date solely to coordinate your taxi dispatch and share chauffeur details.',
      },
      {
        heading: 'How We Use Your Details',
        body: 'Your contact details are used strictly for trip confirmations, live pickup coordination, billing invoices, and customer support. We never sell or rent customer phone numbers to third-party marketers.',
      },
      {
        heading: 'Data Contact',
        body: 'To update or remove your booking records, contact our Ahmedabad dispatch desk at booking@calltocab.com or call +91 9725600302.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'Effective January 2026',
    sections: [
      {
        heading: 'Fare Calculation',
        body: 'Base outstation fares are calculated per kilometre based on the chosen vehicle category (Sedan from ₹10/km, Ertiga/Honda City from ₹12/km, Toyota Innova from ₹18/km, Tempo Traveller from ₹25/km). Minimum daily billing kilometres apply for round-trip multi-day hires.',
      },
      {
        heading: 'Tolls, Parking & Taxes',
        body: 'Toll charges, airport parking fees, state border taxes, and applicable night/driver allowances are billed at actuals and disclosed clearly prior to trip start.',
      },
      {
        heading: 'Promotional 20% OFF Offer',
        body: 'The 20% OFF booking discount is subject to route availability, vehicle category, advance confirmation, and peak-season guidelines.',
      },
    ],
  },
  cancellation: {
    title: 'Cancellation Policy',
    updated: 'Effective January 2026',
    sections: [
      {
        heading: 'Free Cancellation Window',
        body: 'Cancel local, airport, or one-way cab bookings up to 4 hours before your scheduled pickup time at zero cancellation charge by calling +91 9725600302.',
      },
      {
        heading: 'Last-Minute Changes & Rescheduling',
        body: 'Need to shift your pickup time due to a delayed flight or train? Call our 24×7 support desk and we will reschedule your chauffeur subject to availability.',
      },
      {
        heading: 'Group & Outstation Reservations',
        body: 'For Tempo Traveller, bus rentals, and peak-season multi-day tours, advance deposit refund terms are shared clearly on WhatsApp during booking confirmation.',
      },
    ],
  },
};

export interface MatchedRouteEstimate {
  label: string;
  distanceKm: number;
  duration: string;
  isMatched: boolean;
}

export function detectRouteFromText(pickup: string, drop: string, tripType: TripType): MatchedRouteEstimate {
  const combined = `${pickup} ${drop}`.toLowerCase();

  if (tripType === 'airport') {
    return { label: 'Ahmedabad Airport Transfer', distanceKm: 18, duration: '30–45 min', isMatched: true };
  }
  if (tripType === 'local') {
    return { label: 'Ahmedabad Local (8 Hr / 80 km)', distanceKm: 80, duration: '8 hours', isMatched: true };
  }

  for (const route of POPULAR_ROUTES) {
    const destKey = route.id.replace('-', ' ');
    if (
      combined.includes(route.destination.toLowerCase()) ||
      combined.includes(destKey) ||
      (route.id === 'kevadia' && (combined.includes('statue') || combined.includes('unity') || combined.includes('kevadia'))) ||
      (route.id === 'sasan-gir' && combined.includes('gir'))
    ) {
      return {
        label: route.title,
        distanceKm: route.distanceKm,
        duration: route.duration,
        isMatched: true,
      };
    }
  }

  for (const [key, info] of Object.entries(EXTRA_CITY_DISTANCES)) {
    if (combined.includes(key)) {
      return {
        label: `Ahmedabad To ${info.name}`,
        distanceKm: info.km,
        duration: info.duration,
        isMatched: true,
      };
    }
  }

  return {
    label: drop.trim() ? `${pickup.trim() || 'Ahmedabad'} To ${drop.trim()}` : 'Custom Outstation Route',
    distanceKm: tripType === 'roundtrip' ? 250 : 120,
    duration: 'Exact time on confirmation',
    isMatched: false,
  };
}

export function calculateVehicleFare(
  vehicle: FleetVehicle,
  distanceKm: number,
  tripType: TripType
): { regularFare: number; discountedFare: number; savings: number; billedKm: number } {
  if (tripType === 'airport') {
    const regularFare = Math.round(vehicle.airportFlatFare / 0.8);
    const discountedFare = vehicle.airportFlatFare;
    return {
      regularFare,
      discountedFare,
      savings: regularFare - discountedFare,
      billedKm: distanceKm,
    };
  }

  if (tripType === 'local') {
    const regularFare = Math.round(vehicle.local8HrFare / 0.8);
    const discountedFare = vehicle.local8HrFare;
    return {
      regularFare,
      discountedFare,
      savings: regularFare - discountedFare,
      billedKm: 80,
    };
  }

  const billedKm = tripType === 'roundtrip' ? Math.max(distanceKm * 2, 250) : Math.max(distanceKm, 100);
  const discountedFare = Math.round(billedKm * vehicle.ratePerKm);
  const regularFare = Math.round(discountedFare / 0.8);
  return {
    regularFare,
    discountedFare,
    savings: regularFare - discountedFare,
    billedKm,
  };
}
