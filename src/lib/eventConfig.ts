export interface NavLinkItem {
  label: string;
  href: string;
}

export interface TrackItem {
  index: string;
  title: string;
  focus: string;
  brief: string;
  note?: string;
}

export interface TimelineDaySlot {
  time: string;
  title: string;
}

export interface TimelineDayGroup {
  dayLabel: string;
  subtitle: string;
  slots: TimelineDaySlot[];
}

export interface PrizeTierItem {
  tier: string;
  title: string;
  detail: string;
}

export interface PartnerItem {
  name: string;
  role: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SocialLinkItem {
  label: string;
  href: string;
}

export const EVENT_CONFIG = {
  brandTitle: 'HACKACCINO 5.0',
  organizer: 'CSI BENNETT UNIVERSITY',
  organizerFull: 'Computer Society of India — Bennett University Student Chapter',
  presenterLine: 'CSI BENNETT UNIVERSITY PRESENTS',
  tagline: '24 Hours. Endless Possibilities.',
  concept: 'Beyond the Screen',
  durationLabel: '24-HOUR HACKATHON',
  supportingExperienceCopy:
    'A 24-hour open-innovation hackathon bringing developers, designers and innovators together.',
  venue: {
    campus: 'Bennett University',
    addressLine: 'Plot Nos 8-11, TechZone II, Greater Noida 201310, Uttar Pradesh',
  },
  contactEmail: 'contact@hackaccino.in',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/hackaccino/' },
    { label: 'X / Twitter', href: 'https://x.com/csi_bu' },
    { label: 'WhatsApp', href: 'https://chat.whatsapp.com/JEeZsXsMtI266hzd96ebjz' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/csibennett/' },
  ] satisfies SocialLinkItem[],
  registration: {
    status: 'pending' as 'pending' | 'open',
    ctaLabel: 'REGISTER NOW',
    pendingNote:
      'Hackaccino 5.0 dates and registration portal are pending official announcement by CSI Bennett University. Reach out to contact@hackaccino.in for updates.',
  },
  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Tracks', href: '#tracks' },
    { label: 'Timeline', href: '#timeline' },
    { label: 'FAQs', href: '#faqs' },
  ] satisfies NavLinkItem[],
  about: {
    headline: 'FROM COFFEE TO CODE.',
    lead: 'Hackaccino 5.0 is the fifth edition of CSI Bennett University’s flagship 24-hour open-innovation hackathon. Following the momentum of previous editions—which drew 3,600+ hackers, national-level initiatives like KAVACH and ANRF-sponsored Smart Ecotech, and a 2,500+ member campus tech community—Hackaccino turns wild ideas into working prototypes in a single night.',
    csiSummary:
      'Computer Society of India (CSI) Bennett University Chapter drives monthly bootcamps, GitHub & AI/ML workshops, TechVivadh, and flagship hackathons backed by a 5,000+ email network and 5M+ Instagram Reels reach.',
    pillars: [
      { label: 'Format', value: '24-Hour Open Innovation' },
      { label: 'Campus', value: 'Bennett University, Greater Noida' },
      { label: 'Community', value: '3,600+ Prior Turnout · CSI BU' },
    ],
  },
  tracksNote:
    'Reference track lineup from Hackaccino 4.0. Official 5.0 tracks and partner problem statements will be confirmed prior to kickoff.',
  tracks: [
    {
      index: '01',
      title: 'AI / ML',
      focus: 'Intelligent Systems & Applied Machine Learning',
      brief:
        'Design intelligent systems that learn from data, automate decisions, and solve real-world problems using artificial intelligence and machine learning.',
    },
    {
      index: '02',
      title: 'Cloud',
      focus: 'Scalable Platforms & Modern Deployment',
      brief:
        'Develop scalable, secure, and high-performance applications using cloud platforms and modern deployment technologies.',
    },
    {
      index: '03',
      title: 'Duality',
      focus: 'Autonomous Terrain Segmentation (4.0 Partner Track)',
      brief:
        'Design intelligent models that understand and interpret off-road environments by segmenting terrain elements, enabling robust decision-making in real-world autonomous systems.',
    },
    {
      index: '04',
      title: 'Web3',
      focus: 'Decentralized Apps & Smart Contracts',
      brief:
        'Build decentralized applications and explore the future of the internet with blockchain technology and smart contracts.',
    },
    {
      index: '05',
      title: 'Open Innovation',
      focus: 'Any Stack, Any Real-World Challenge',
      brief:
        'Propose and build innovative solutions to real-life challenges using any technology of your choice.',
    },
  ] satisfies TrackItem[],
  timelineNote:
    'Standard 24-hour flow modeled on Hackaccino 4.0. Official Hackaccino 5.0 calendar dates are pending confirmation.',
  timelineDays: [
    {
      dayLabel: 'DAY 01',
      subtitle: 'Arrival, Pitching & Overnight Sprint',
      slots: [
        { time: '08:00 AM – 10:00 AM', title: 'Registrations & Check-in' },
        { time: '10:00 AM – 11:30 AM', title: 'Opening Ceremony & Orientation' },
        { time: '12:00 PM', title: 'Hackathon Begins' },
        { time: '03:00 PM – 05:00 PM', title: 'Idea Pitching Round' },
        { time: '05:00 PM – 06:00 PM', title: 'Refreshment Break (Snacks on us) & GFG Contest' },
        { time: 'Overnight', title: 'Hacking Continues' },
      ],
    },
    {
      dayLabel: 'DAY 02',
      subtitle: 'Freeze, Evaluation & Closing Results',
      slots: [
        { time: '08:00 AM', title: 'Breakfast (On Us)' },
        { time: '12:00 PM', title: 'Coding Round Ends' },
        { time: '12:00 PM – 01:00 PM', title: 'Break & Preparation Time' },
        { time: '01:00 PM – 04:00 PM', title: 'Evaluation & Judging Round' },
        { time: '04:00 PM – 05:30 PM', title: 'Closing Ceremony & Results' },
      ],
    },
  ] satisfies TimelineDayGroup[],
  prizesNote:
    'Official prize pool figures and sponsor-backed category rewards for Hackaccino 5.0 will be announced once partner confirmations finalize.',
  prizes: [
    {
      tier: '01',
      title: 'Overall Winner',
      detail:
        'Awarded to the team demonstrating the strongest combination of technical depth, product clarity, and live execution.',
    },
    {
      tier: '02',
      title: 'Track Honors',
      detail:
        'Category awards recognizing top builds across each announced hackathon track and problem domain.',
    },
    {
      tier: '03',
      title: 'Craft & Innovation Mentions',
      detail:
        'Special jury recognition for standout interface design, engineering rigor, or original problem solving.',
    },
  ] satisfies PrizeTierItem[],
  partnersArchive: {
    heading: 'HACKACCINO 4.0 ECOSYSTEM',
    note: 'Hackaccino 5.0 partner roster is currently forming. Below is the verified sponsor and community network that powered Hackaccino 4.0.',
    tieredSponsors: [
      { name: 'Hackculture', role: 'Platform Partner' },
      { name: 'Genesis', role: 'Co-Host' },
      { name: 'GitHub', role: 'Gold Sponsor' },
      { name: 'Punjab National Bank', role: 'Silver Sponsor' },
      { name: 'Rise In', role: 'Bronze Sponsor · Stellar' },
      { name: 'BRU', role: 'Coffee Sponsor' },
      { name: 'Buildit', role: 'Sponsor' },
    ] satisfies PartnerItem[],
    inKindSponsors: [
      { name: 'Eventopia', role: 'Digital Media Partner' },
      { name: 'GeeksforGeeks', role: 'In-Kind Sponsor' },
      { name: 'Appwrite', role: 'In-Kind Sponsor' },
      { name: 'InterviewBuddy', role: 'In-Kind Sponsor' },
      { name: 'SK Printing', role: 'In-Kind Sponsor' },
      { name: 'Posterly', role: 'In-Kind Sponsor' },
      { name: '.xyz', role: 'In-Kind Sponsor' },
      { name: 'Five Minutes of Beauty', role: 'In-Kind Sponsor' },
      { name: 'Bindu', role: 'In-Kind Sponsor' },
      { name: 'Resourcio', role: 'In-Kind Sponsor' },
      { name: 'Nivixpe', role: 'In-Kind Sponsor' },
      { name: 'Cornitos', role: 'In-Kind Sponsor' },
    ] satisfies PartnerItem[],
    communityPartners: [
      'GDGIEM',
      'HackInfinity',
      'CodeChef',
      'CodeVerse',
      'IEEE Galgotias',
      'SkillSeeker',
      'Tanuibf',
      'DevOps',
    ],
  },
  baristasAndJury: {
    juryStatusNote:
      'Industry engineers, product designers, and alumni mentors evaluating Hackaccino 5.0 submissions will be announced ahead of kickoff. Interested sponsors, community partners, and judges can connect at contact@hackaccino.in.',
    leadOrganisers4: [
      'Rudraksh Jurel',
      'Goutam Kumar',
      'Radhika Basneth',
      'Arushi Singh',
      'Aditya Gupta',
    ],
  },
  faqIntro: 'Check-in, eligibility, team guidelines, and venue essentials for Hackaccino.',
  faqEssentials: [
    { label: 'Team Size', value: '2–5 Members' },
    { label: 'Entry Fee', value: 'Free (No Registration Fee)' },
    { label: 'Check-In IDs', value: 'Aadhar + Copy & Student ID' },
    { label: 'Campus Venue', value: 'Bennett University, TechZone II' },
  ],
  faqs: [
    {
      question: 'How big can the team be?',
      answer: 'The maximum team size is 5 and the minimum size is 2.',
    },
    {
      question: 'I am a school student or under 18 years, can I participate?',
      answer:
        "Yes, this hackathon is open for all; however, if you are under 18, you need to bring a signed NOC (No Objection Certificate) and your parent's consent with you.",
    },
    {
      question: 'What documents do I need to bring for check-in?',
      answer:
        'All outside students need to bring their Aadhar card, a physical copy of their Aadhar card, and their official student ID card for verification at the entrance.',
    },
    {
      question: 'Is there a registration or participation fee?',
      answer: 'No, there is no registration fee. Participation in Hackaccino is entirely free.',
    },
    {
      question: 'Will we get travel reimbursement?',
      answer:
        'No, since we are a student-run hackathon operating on a non-profit basis, we are unable to reimburse travel expenses.',
    },
    {
      question: 'How will we get shortlisted?',
      answer:
        'Teams are shortlisted based on the details submitted in the registration form, alongside an evaluation of their LinkedIn and GitHub profiles.',
    },
    {
      question: 'When will Hackaccino 5.0 dates open, and how does the site work without WebGL?',
      answer:
        'Official Hackaccino 5.0 dates and registration links are pending confirmation by CSI Bennett University. All event details remain accessible in a static layout if WebGL is unavailable or reduced motion is preferred.',
    },
  ] satisfies FaqItem[],
} as const;
