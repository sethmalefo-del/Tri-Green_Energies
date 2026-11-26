// Centralised content data for the Tri-Green Energies site.

export const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#sectors', label: 'Sectors' },
  { href: '#why', label: 'Why Us' },
  { href: '#contact', label: 'Get a Quote', cta: true },
];

export const services = [
  {
    kicker: 'E',
    iconClass: 'ico-y',
    title: 'Engineering & design',
    desc: 'We audit your site, analyse your energy profile, and engineer a bespoke system to maximise output for your exact requirements.',
    list: [
      'On-site energy audit & assessment',
      'Load profile & consumption analysis',
      'System sizing, shading & yield modelling',
      'Full electrical drawings & SLD',
      'COC & SSEG application support',
    ],
    icon: 'M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01',
  },
  {
    kicker: 'P',
    iconClass: 'ico-t',
    title: 'Procurement',
    desc: 'We source only tier-1 certified components through our established supplier network — quality and warranty compliance guaranteed.',
    list: [
      'Tier-1 panels (Mono PERC / TOPCon)',
      'Premium inverters (Deye, Sunsynk, SMA)',
      'Lithium-ion battery storage systems',
      'Mounting structures & BOS equipment',
      'Full supply chain & logistics management',
    ],
    icon: 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16zM3.27 6.96 12 12.01l8.73-5.05M12 22.08V12',
  },
  {
    kicker: 'C',
    iconClass: 'ico-g',
    title: 'Construction & installation',
    desc: 'Our certified teams execute every project to SANS & SSEG standards — on time, on budget, fully compliant.',
    list: [
      'Installation by qualified electricians',
      'Roof & ground-mount structures',
      'System commissioning & testing',
      'COC issuance & SSEG registration',
      'Remote monitoring setup & handover',
    ],
    icon: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z',
  },
];

export const steps = [
  {
    stepClass: 's1',
    num: '01',
    title: 'Site assessment & quote',
    desc: 'Our engineers visit your site, review your bills, and deliver a detailed proposal with full ROI projections — at no cost to you.',
  },
  {
    stepClass: 's2',
    num: '02',
    title: 'System design & approval',
    desc: 'Once you sign off, we finalise drawings, submit compliance applications, and procure your equipment.',
  },
  {
    stepClass: 's3',
    num: '03',
    title: 'Installation & construction',
    desc: 'Our certified team installs panels, inverter, batteries, and wiring to SANS and SSEG standards.',
  },
  {
    stepClass: 's4',
    num: '04',
    title: 'Commissioning & handover',
    desc: 'We test every component, issue your COC, set up remote monitoring, and hand you a fully live system.',
  },
];

export const sectors = [
  {
    name: 'Commercial',
    desc: 'Offices & business parks cutting operating costs and energy risk.',
    icon: 'M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01',
    active: true,
  },
  {
    name: 'Industrial',
    desc: 'Factories & warehouses with high daytime loads — ideal solar candidates.',
    icon: 'M2 20h20M4 20V8l4-3v15M10 20V5l4 2v13M16 20v-8l4 2v6M6 11v.01M6 14v.01',
  },
  {
    name: 'Healthcare',
    desc: 'Clinics & hospitals that cannot afford interruptions — guaranteed uptime.',
    icon: 'M12 8v13M7 21V8M3 11l9-7 9 7M5 21H3M21 21h-6M19 21V8',
  },
  {
    name: 'Education',
    desc: 'Schools & universities reducing costs and building sustainable campuses.',
    icon: 'M4 21V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14M9 21v-5h6v5M8 9h.01M12 9h.01M16 9h.01',
  },
  {
    name: 'Retail',
    desc: 'Keeping trading floors open regardless of loadshedding schedules.',
    icon: 'M3 9h18l-1 12H4L3 9zM3 9l2-5h14l2 5M9 14h6',
  },
  {
    name: 'Agriculture',
    desc: 'Farms & agri-processing plants powered reliably off-grid or hybrid.',
    icon: 'M12 2C7 7 7 12 7 14a5 5 0 0 0 10 0c0-2 0-7-5-12zM12 14a2 2 0 0 0 2-2',
  },
  {
    name: 'Hospitality',
    desc: 'Hotels & lodges protecting guest experience and reducing utility spend.',
    icon: 'M2 21h20M4 21V10l8-6 8 6v11M9 21v-5h6v5M9 13h.01M15 13h.01',
  },
  {
    name: 'Residential',
    desc: 'Premium home installs with battery backup for total energy independence.',
    icon: 'M3 12l9-9 9 9M5 12v8a1 1 0 0 0 1 1h4v-5h4v5h4a1 1 0 0 0 1-1v-8',
  },
];

export const stats = [
  { count: 50, suffix: '+', label: 'Projects installed' },
  { count: 500, suffix: 'kW+', label: 'Total capacity deployed' },
  { count: 80, suffix: '%', label: 'Average energy cost saving' },
  { count: 5, suffix: 'yr', label: 'Workmanship warranty' },
];

export const whyFeatures = [
  {
    iconClass: 'ico-t',
    title: 'Single-point accountability',
    desc: 'One contract, one team, one contact. No finger-pointing between suppliers and installers. We own the entire project from design to handover.',
    icon: 'M12 12m-10 0a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M12 12m-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0',
  },
  {
    iconClass: 'ico-y',
    title: 'Certified & compliant installations',
    desc: 'All work performed by registered electricians, fully compliant with SANS 10142, NRS 097, SSEG regulations, and municipal grid-tie requirements.',
    icon: 'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11',
  },
  {
    iconClass: 'ico-g',
    title: 'Transparent ROI projections',
    desc: 'Every proposal includes detailed financial modelling — payback period, annual savings, and 20-year return — all clearly presented before you commit.',
    icon: 'M3 3v18h18M7 14l4-4 4 4 5-5',
  },
  {
    iconClass: 'ico-t',
    title: 'Post-installation support',
    desc: 'Remote monitoring, scheduled maintenance, and a dedicated support line keep your system producing at peak output long after commissioning day.',
    icon: 'M3 11h18a11 11 0 0 1-18 0zM11 3a8 8 0 0 1 8 8M3 11a8 8 0 0 1 8-8',
  },
];

export const testimonials = [
  {
    stars: 5,
    text: 'Tri-Green designed and installed a 30kW system at our warehouse. From first meeting to commissioning took 6 weeks. Our electricity bill dropped by 75% immediately. Exceptional work.',
    initials: 'MV',
    avClass: 'av-t',
    name: 'Michael van der Berg',
    role: 'Operations Director — Logistics Firm, Gauteng',
  },
  {
    stars: 5,
    text: 'Loadshedding was ruining patient care. Tri-Green installed a hybrid solar and battery system — we haven\u2019t had a single interruption since. Worth every rand.',
    initials: 'DN',
    avClass: 'av-g',
    name: 'Dr. Nomsa Dlamini',
    role: 'Practice Owner — Medical Centre, KZN',
  },
  {
    stars: 5,
    text: 'What impressed me most was the detailed proposal — exact production estimates, savings figures, and payback period. Everything they projected has been accurate to within 5%.',
    initials: 'JP',
    avClass: 'av-y',
    name: 'Johan Pieterse',
    role: 'Property Owner — Commercial Portfolio, Western Cape',
  },
];

export const contactItems = [
  {
    label: 'Phone',
    value: '+27 (0) 10 000 0000',
    icon: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z',
  },
  {
    label: 'Email',
    value: 'info@trigreenenergies.co.za',
    icon: 'M2 4h20v16H2zM22 7l-10 5L2 7',
  },
  {
    label: 'Head office',
    value: 'Johannesburg, South Africa',
    icon: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0zM12 10m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0',
  },
  {
    label: 'Business hours',
    value: 'Mon – Fri: 07:30 – 17:00',
    icon: 'M12 12m-10 0a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M12 6v6l4 2',
  },
];

export const sectorOptions = [
  'Commercial', 'Industrial', 'Healthcare', 'Education',
  'Retail', 'Agriculture', 'Hospitality', 'Residential',
];

export const billOptions = [
  'R1,000 – R5,000',
  'R5,000 – R15,000',
  'R15,000 – R50,000',
  'R50,000 – R100,000',
  'R100,000+',
];

export const footerCols = [
  {
    title: 'Services',
    links: [
      { label: 'Solar system design', href: '#services' },
      { label: 'Equipment procurement', href: '#services' },
      { label: 'Solar installation', href: '#services' },
      { label: 'Battery storage', href: '#services' },
      { label: 'System commissioning', href: '#services' },
      { label: 'Remote monitoring', href: '#services' },
    ],
  },
  {
    title: 'Sectors',
    links: [
      { label: 'Commercial', href: '#sectors' },
      { label: 'Industrial', href: '#sectors' },
      { label: 'Healthcare', href: '#sectors' },
      { label: 'Agriculture', href: '#sectors' },
      { label: 'Education', href: '#sectors' },
      { label: 'Residential', href: '#sectors' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', href: '#why' },
      { label: 'Our team', href: '#why' },
      { label: 'Projects', href: '#sectors' },
      { label: 'Contact', href: '#contact' },
      { label: 'Get a quote', href: '#contact' },
    ],
  },
];
