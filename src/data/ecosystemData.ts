export interface SponsorAssetItem {
  name: string;
  tier: string;
  logoUrl: string;
  description?: string;
  /** True when the official asset is dark ink or has an opaque white background */
  lightPlate?: boolean;
}

export interface BaristaSocials {
  instagram?: string;
  github?: string;
  linkedin?: string;
}

export interface BaristaMember {
  name: string;
  role: string;
  photoUrl: string;
  socials?: BaristaSocials;
}

export interface BaristaGroup {
  id: string;
  title: string;
  subtitle: string;
  featured?: boolean;
  members: BaristaMember[];
}

export const HISTORICAL_SPONSORS_4 = {
  editionLabel: 'Hackaccino 4.0 Archive',
  tiered: [
    {
      name: 'Hackculture',
      tier: 'Platform Partner',
      logoUrl: 'https://hackaccino.in/sponsors/Hackculture.PNG',
      description:
        'Dedicated hackathon platform partner powering submissions, coordination, and developer workflows.',
    },
    {
      name: 'Genesis',
      tier: 'Co-Host',
      logoUrl: 'https://hackaccino.in/sponsors/Genesis.png',
      description:
        'Co-Host partnering with CSI Bennett University to expand the builder ecosystem.',
    },
    {
      name: 'GitHub',
      tier: 'Gold Sponsor',
      logoUrl: 'https://hackaccino.in/sponsors/Github.png',
      description:
        'Supporting collaborative open-source development and modern software delivery for student teams.',
    },
    {
      name: 'Punjab National Bank',
      tier: 'Silver Sponsor',
      logoUrl: 'https://hackaccino.in/sponsors/PNB.png',
      description:
        'Public-sector banking institution backing youth innovation and engineering initiatives.',
      lightPlate: true,
    },
    {
      name: 'Rise In',
      tier: 'Bronze Sponsor · Stellar',
      logoUrl: 'https://hackaccino.in/sponsors/Risein.PNG',
      description: 'Empowering Web3 builders exploring decentralized applications on Stellar.',
    },
    {
      name: 'BRU',
      tier: 'Coffee Sponsor',
      logoUrl: 'https://hackaccino.in/sponsors/Bru.PNG',
      description: 'Official coffee partner keeping builders fueled throughout the 24-hour sprint.',
    },
    {
      name: 'Buildit',
      tier: 'Sponsor',
      logoUrl: 'https://hackaccino.in/sponsors/Buildit.png',
      description: 'Ecosystem sponsor encouraging student teams to ship real-world software.',
    },
  ] satisfies SponsorAssetItem[],
  inKindAndMedia: [
    {
      name: 'Eventopia',
      tier: 'Digital Media Partner',
      logoUrl: 'https://hackaccino.in/sponsors/eventopia.jpeg',
      lightPlate: true,
    },
    {
      name: 'GeeksforGeeks',
      tier: 'In-Kind Sponsor',
      logoUrl: 'https://hackaccino.in/sponsors/GFG.jpeg',
      lightPlate: true,
    },
    {
      name: 'Appwrite',
      tier: 'In-Kind Sponsor',
      logoUrl: 'https://hackaccino.in/sponsors/appwrite.png',
    },
    {
      name: 'InterviewBuddy',
      tier: 'In-Kind Sponsor',
      logoUrl: 'https://hackaccino.in/sponsors/Interview%20buddy.jpeg',
      lightPlate: true,
    },
    {
      name: 'SK Printing',
      tier: 'In-Kind Sponsor',
      logoUrl: 'https://hackaccino.in/sponsors/Sk%20printing.jpeg',
      lightPlate: true,
    },
    {
      name: 'Posterly',
      tier: 'In-Kind Sponsor',
      logoUrl: 'https://hackaccino.in/sponsors/posterly.png',
    },
    {
      name: '.xyz',
      tier: 'In-Kind Sponsor',
      logoUrl: 'https://hackaccino.in/sponsors/xyz.png',
    },
    {
      name: 'Five Minutes of Beauty',
      tier: 'In-Kind Sponsor',
      logoUrl: 'https://hackaccino.in/sponsors/5%20Mins%20of%20beauty.png',
    },
    {
      name: 'Bindu',
      tier: 'In-Kind Sponsor',
      logoUrl: 'https://hackaccino.in/sponsors/Bindu.png',
      lightPlate: true,
    },
    {
      name: 'Resourcio',
      tier: 'In-Kind Sponsor',
      logoUrl: 'https://hackaccino.in/sponsors/resourcio.png',
    },
    {
      name: 'Nivixpe',
      tier: 'In-Kind Sponsor',
      logoUrl: 'https://hackaccino.in/sponsors/Nivixpe.png',
    },
    {
      name: 'Cornitos',
      tier: 'In-Kind Sponsor',
      logoUrl: 'https://hackaccino.in/sponsors/cornitos.png',
    },
  ] satisfies SponsorAssetItem[],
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
};

export const HISTORICAL_BARISTAS_4: BaristaGroup[] = [
  {
    id: 'lead-organisers',
    title: 'Lead Organisers',
    subtitle: 'Core hackathon direction · Hackaccino 4.0',
    featured: true,
    members: [
      {
        name: 'Rudraksh Jurel',
        role: 'Lead Organiser',
        photoUrl:
          'https://res.cloudinary.com/dvurstc1b/image/upload/f_auto,q_auto/v1775489829/rudraksh_f4hxf2.png',
      },
      {
        name: 'Goutam Kumar',
        role: 'Lead Organiser',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195496/hackaccino-baristas/IMG_9667%20-%20Goutam%20Hanjwani.heic',
        socials: {
          instagram:
            'https://www.instagram.com/goutam.hanjwani?igsh=Y2N4aHFndHprZDRl&utm_source=qr',
          github: 'https://github.com/goutam-lab',
          linkedin: 'https://www.linkedin.com/in/goutam-hanjwani-3b997530a/',
        },
      },
      {
        name: 'Radhika Basneth',
        role: 'Lead Organiser',
        photoUrl:
          'https://res.cloudinary.com/dvurstc1b/image/upload/f_auto,q_auto/v1775586492/Screenshot_2026-04-07_at_11.57.31_PM_uvaj3p.png',
      },
      {
        name: 'Arushi Singh',
        role: 'Lead Organiser',
        photoUrl:
          'https://res.cloudinary.com/dvurstc1b/image/upload/f_auto,q_auto/v1775489828/arushi_udt57e.jpg',
      },
      {
        name: 'Aditya Gupta',
        role: 'Lead Organiser',
        photoUrl:
          'https://res.cloudinary.com/dvurstc1b/image/upload/f_auto,q_auto/v1775489830/aditya_ns1vao.jpg',
      },
    ],
  },
  {
    id: 'organisers',
    title: 'Organisers',
    subtitle: 'Operations, outreach & execution · Hackaccino 4.0',
    members: [
      {
        name: 'Adil Aquil Ahmad',
        role: 'Organiser',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195465/hackaccino-baristas/IMG_2530%20-%20ADIL%20AQUIL%20AHMAD.heic',
        socials: {
          instagram: 'https://www.instagram.com/adilaquilahmad?igsh=OTM5OGp0ZXdlc2ww&utm_source=qr',
          github: 'http://github.com/Adil-Aquil-Ahmad/',
          linkedin: 'https://www.linkedin.com/in/adilaquil/',
        },
      },
      {
        name: 'Shimon Sarin',
        role: 'Organiser',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195510/hackaccino-baristas/WhatsApp%20Image%202026-02-18%20at%207.00.43%20PM%20-%20Shimon%20Sarin.jpg',
        socials: {
          instagram: 'https://www.instagram.com/shimon_sarin/',
          linkedin: 'https://www.linkedin.com/in/shimonsarin/',
        },
      },
      {
        name: 'Harshit Agrawal',
        role: 'Organiser',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195426/hackaccino-baristas/0eaa7865-3cb6-4f02-ad26-84b509b1b6b3%20copy%20-%20Harshit%20Agrawal.jpg',
        socials: {
          instagram: 'https://www.instagram.com/harshitkarana?igsh=eXljYXdoc2E3bzl1&utm_source=qr',
        },
      },
      {
        name: 'Rudrakshi Rai',
        role: 'Organiser',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195439/hackaccino-baristas/25D7EEE3-8394-48F1-9E08-7C54E48EAB23_1_105_c%20-%20Rudrakshi%20Rai.jpg',
        socials: {
          instagram: 'https://www.instagram.com/rigel_rai23/',
          github: 'https://github.com/rr23commits',
          linkedin: 'https://www.linkedin.com/in/rudrakshi-rai-3b7b47324/',
        },
      },
      {
        name: 'Priyansh Shukla',
        role: 'Organiser',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195490/hackaccino-baristas/IMG_7523%20-%20Priyansh%20Shukla%281%29.jpg',
      },
    ],
  },
  {
    id: 'heads',
    title: 'Department Heads',
    subtitle: 'Design, engineering, sponsorship & logistics · Hackaccino 4.0',
    members: [
      {
        name: 'Satyam Rout',
        role: 'Head',
        photoUrl:
          'https://res.cloudinary.com/dvurstc1b/image/upload/f_auto,q_auto/v1775746265/Screenshot_2026-04-09_at_8.20.27_PM_l0wysm.png',
        socials: {
          instagram: 'https://www.instagram.com/_satyam.01_/',
          github: 'https://github.com/Satyam0106',
          linkedin: 'https://www.linkedin.com/in/satyam-rout-991266325',
        },
      },
      {
        name: 'Jitesh Sharma',
        role: 'Head',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195501/hackaccino-baristas/PXL_20260215_224719698%20-%20Jitesh%20Sharma.jpg',
        socials: {
          instagram: 'https://www.instagram.com/jitesh.ksharma?igsh=emR3NWIyNXczMHVm',
          github: 'https://github.com/JIGGISTYLE',
          linkedin:
            'https://www.linkedin.com/in/jitesh-sharma-53953430b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
        },
      },
      {
        name: 'Navya Loshali',
        role: 'Head',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195478/hackaccino-baristas/IMG_6471%20-%20Navya%20Loshali.jpg',
        socials: {
          instagram: 'https://www.instagram.com/navya._.2231?igsh=MTlwcjF3eDk2bDNhdg==',
          linkedin:
            'https://www.linkedin.com/in/navyaloshali?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
        },
      },
      {
        name: 'Ayan Goel',
        role: 'Head',
        photoUrl:
          'https://res.cloudinary.com/dvurstc1b/image/upload/f_auto,q_auto/v1775668789/Ayan_ainr7i.heic',
        socials: {
          instagram: 'https://www.instagram.com/ay._.annn',
          github: 'https://github.com/ayandotcom',
          linkedin: 'https://www.linkedin.com/in/ayan-goel-8772962b6/',
        },
      },
      {
        name: 'Suchita Yadav',
        role: 'Head',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195467/hackaccino-baristas/IMG_3769%20-%20Suchita%20Yadav.jpg',
        socials: {
          instagram: 'https://www.instagram.com/such1ta?igsh=dXY3Ynh2Znp5OGtr&utm_source=qr',
          github: 'https://github.com/sycore-dot',
          linkedin:
            'https://www.linkedin.com/in/suchita-y-82296631a?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
        },
      },
      {
        name: 'Aaditri Chandok',
        role: 'Head',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195462/hackaccino-baristas/IMG_1972%20-%20aaditri%20Chandok.jpg',
      },
      {
        name: 'Anshul Bhathija',
        role: 'Head',
        photoUrl:
          'https://res.cloudinary.com/dvurstc1b/image/upload/f_auto,q_auto/v1775588199/Anshul_j5uzkz.jpg',
      },
      {
        name: 'Harshit Saraswat',
        role: 'Head',
        photoUrl:
          'https://res.cloudinary.com/dvurstc1b/image/upload/f_auto,q_auto/v1775489828/harshit_saraswat_yr7epz.jpg',
      },
      {
        name: 'Ronak',
        role: 'Head',
        photoUrl:
          'https://res.cloudinary.com/dvurstc1b/image/upload/f_auto,q_auto/v1775668789/Ronak_m54oko.jpg',
      },
      {
        name: 'Roshan',
        role: 'Head',
        photoUrl:
          'https://res.cloudinary.com/dvurstc1b/image/upload/f_auto,q_auto/v1775723353/Roushan_rwvfd1.png',
      },
      {
        name: 'Himanshu',
        role: 'Head',
        photoUrl:
          'https://res.cloudinary.com/dvurstc1b/image/upload/f_auto,q_auto/v1775587047/Himanshu_i18ehl.jpg',
        socials: {
          instagram: 'https://www.instagram.com/himanshu_2064?igsh=dGx3eWxsMXk0M2Ji&utm_source=qr',
          linkedin:
            'https://www.linkedin.com/in/himanshu-garg-3ab384249?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app',
        },
      },
    ],
  },
  {
    id: 'sub-heads',
    title: 'Sub-Heads',
    subtitle: 'Track coordination, hospitality & execution · Hackaccino 4.0',
    members: [
      {
        name: 'Shraddha Chaubey',
        role: 'Sub-Head',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195488/hackaccino-baristas/IMG_7367%20-%20Shraddha.jpg',
      },
      {
        name: 'Aditya Gupta',
        role: 'Sub-Head',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195446/hackaccino-baristas/IMG-20250913-WA0168%20-%20Aditya%20Gupta.jpg',
        socials: {
          instagram: 'https://www.instagram.com/aditya.gupta1903?igsh=ZGliN29uNnJjaGF4',
          github: 'https://github.com/Adit1903',
          linkedin:
            'https://www.linkedin.com/in/aditya-gupta-955678248?utm_source=share_via&utm_content=profile&utm_medium=member_android',
        },
      },
      {
        name: 'Srishti Trivedi',
        role: 'Sub-Head',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195432/hackaccino-baristas/1000170145.jpg%20-%20Srishti%20Trivedi.jpg',
        socials: {
          instagram: 'https://www.instagram.com/srishtiitrivedi/?__pwa=1#',
          github: 'https://github.com/trivedisrishti0999',
          linkedin: 'https://www.linkedin.com/in/srishtiitrivedi99',
        },
      },
      {
        name: 'Aditya Kushwaha',
        role: 'Sub-Head',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195494/hackaccino-baristas/IMG_9335%20-%20Aditya%20Kushwaha.jpg',
        socials: {
          instagram: 'https://www.instagram.com/kushwahaaaadi?igsh=bmI4a2M1ZTJtYXJh&utm_source=qr',
          github: 'https://github.com/kushwahaaadi',
          linkedin: 'https://in.linkedin.com/in/aditya-kushwaha-648551373',
        },
      },
      {
        name: 'Tanvi Bansal',
        role: 'Sub-Head',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195441/hackaccino-baristas/39F2FBB0-A5BB-4B7B-A0AD-B9001CFB28AD%20-%20Tanvi%20Bansal.jpg',
        socials: {
          instagram: 'https://www.instagram.com/tanvi_bansal01/',
          github: 'https://github.com/tanvibansal140-collab',
          linkedin: 'https://www.linkedin.com/in/tanvi-bansal-2320183b2/',
        },
      },
      {
        name: 'Parth Sharma',
        role: 'Sub-Head',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1775326032/PARTH_jenpal.jpg',
        socials: {
          instagram: 'https://www.instagram.com/_parth_937/',
          github: 'https://github.com/parth-937',
          linkedin: 'https://www.linkedin.com/in/parth-sharma-48010b37b/',
        },
      },
      {
        name: 'Arya Gupta',
        role: 'Sub-Head',
        photoUrl:
          'https://res.cloudinary.com/dvurstc1b/image/upload/f_auto,q_auto/v1775747466/Arya_sviqlz.jpg',
        socials: {
          instagram: 'https://www.instagram.com/aryyume?igsh=NGtvdjZsYXFtYzZh',
          linkedin:
            'https://www.linkedin.com/in/arya-gupta-9b4524366?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
        },
      },
      {
        name: 'Aryan Sanskar Ahuja',
        role: 'Sub-Head',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195504/hackaccino-baristas/self%20-%20Aryan%20Ahuja.jpg',
        socials: {
          instagram:
            'https://www.instagram.com/not_aryan.csval?igsh=MThrbnNzdGRsbzcwdA%3D%3D&utm_source=qr',
          github: 'https://github.com/2-claw-4-kennex',
          linkedin: 'https://www.linkedin.com/in/aryan-sanskar-ahuja-49804a308/',
        },
      },
      {
        name: 'Shubham Sharma',
        role: 'Sub-Head',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195436/hackaccino-baristas/2352e2cd-bfa8-48cd-956b-a6d841b0bdcd%20-%20Shubham%20Sharma.jpg',
        socials: {
          instagram: 'https://www.instagram.com/_shubham.39_/',
          github: 'https://github.com/coder6e43',
          linkedin: 'https://www.linkedin.com/in/shubham-sharma-605a1a38b',
        },
      },
      {
        name: 'Ayush Kumar',
        role: 'Sub-Head',
        photoUrl:
          'https://res.cloudinary.com/dvurstc1b/image/upload/f_auto,q_auto/v1775668790/Ayush_jdboir.jpg',
      },
      {
        name: 'Aman Raj',
        role: 'Sub-Head',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195444/hackaccino-baristas/IDG_20251128_133743_324%20-%20AMAN.jpg',
        socials: {
          instagram: 'https://www.instagram.com/_amanx17_?igsh=MXFpaWt3aXZxa3ozdw==',
          linkedin:
            'https://www.linkedin.com/in/aman-raj-b796b737a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app',
        },
      },
      {
        name: 'Jhalak Saraswat',
        role: 'Sub-Head',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195449/hackaccino-baristas/IMG-20251101-WA0212%20-%20Jhalak%20Saraswat%281%29.jpg',
      },
      {
        name: 'Mana Sharma',
        role: 'Sub-Head',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195453/hackaccino-baristas/IMG-20251128-WA0083%20-%20Mana%20Sharma.jpg',
      },
      {
        name: 'Anushka Srivastava',
        role: 'Sub-Head',
        photoUrl:
          'https://res.cloudinary.com/dvurstc1b/image/upload/f_auto,q_auto/v1775668789/Anushka_p9lib3.jpg',
      },
      {
        name: 'Anshul Gupta',
        role: 'Sub-Head',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1775326030/ANSHUL_ircdvh.jpg',
        socials: {
          instagram: 'https://www.instagram.com/anshulgupta0512?igsh=MTV5NXZvNjBkamVkNA==',
          github: 'https://github.com/Ansuiii0512',
          linkedin:
            'https://www.linkedin.com/in/anshul-gupta-59a440328?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
        },
      },
      {
        name: 'Shreya Chaudhary',
        role: 'Sub-Head',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195455/hackaccino-baristas/IMG-20260218-WA0002%20-%20Shreya%20Chaudhary.jpg',
        socials: {
          instagram: 'https://www.instagram.com/shreyaa_1315/',
          github: 'https://github.com/shreya13-crypto',
          linkedin: 'https://www.linkedin.com/in/shreya-chaudhary-6695a33a7/',
        },
      },
      {
        name: 'Diya',
        role: 'Sub-Head',
        photoUrl:
          'https://res.cloudinary.com/dvurstc1b/image/upload/f_auto,q_auto/v1775589121/IMG-20260206-WA0242_hkkzrn.jpg',
        socials: {
          github: 'https://github.com/diyabenettpathak-gif',
          linkedin:
            'https://www.linkedin.com/in/diya-pathak-3b187237b?utm_source=share_via&utm_content=profile&utm_medium=member_android',
        },
      },
      {
        name: 'Sagar',
        role: 'Sub-Head',
        photoUrl:
          'https://res.cloudinary.com/dvurstc1b/image/upload/f_auto,q_auto/v1775835247/Sagar_el1gpe.png',
      },
      {
        name: 'Kshitij Srivastava',
        role: 'Sub-Head',
        photoUrl:
          'https://res.cloudinary.com/dvurstc1b/image/upload/f_auto,q_auto/v1775586959/Kshitij_zyqsyu.jpg',
      },
      {
        name: 'Arjun Tiwari',
        role: 'Sub-Head',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1775326682/ARJUN_cwhyqa.jpg',
      },
      {
        name: 'Sanjana Kumari',
        role: 'Sub-Head',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1775326957/SANJANA_alm8xt.jpg',
      },
    ],
  },
  {
    id: 'team',
    title: 'Organizing Team',
    subtitle: 'Crew keeping the 24-hour brew running · Hackaccino 4.0',
    members: [
      {
        name: 'Arnav',
        role: 'Team',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195429/hackaccino-baristas/1000073010%20-%20Arnav.jpg',
        socials: {
          instagram: 'https://www.instagram.com/arnavvv_j?igsh=MWM5emExN3gxMW1lcQ==',
        },
      },
      {
        name: 'Harshit Karana',
        role: 'Team',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195476/hackaccino-baristas/IMG_6176%20-%20Harshit%20Karana.jpg',
        socials: {
          instagram: 'https://www.instagram.com/azurvane',
          github: 'https://github.com/azurvane',
        },
      },
      {
        name: 'Kashvi Jain',
        role: 'Team',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195508/hackaccino-baristas/SON08656%20-%20Kashvi%20Jain.jpg',
        socials: {
          instagram: 'https://www.instagram.com/who.is.kashvi_/',
          github: 'https://github.com/kashvi2015',
          linkedin: 'https://www.linkedin.com/in/kashvi-jain-21b527176/',
        },
      },
      {
        name: 'Karan Gupta',
        role: 'Team',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195434/hackaccino-baristas/20260128_193628%281%29%20-%20Karan%20Gupta.jpg',
        socials: {
          instagram: 'https://www.instagram.com/karan_3d2y?igsh=MXVsaXpjdWx1cjB4Yw==',
          github: 'https://github.com/karangupta-01',
          linkedin:
            'https://www.linkedin.com/in/karan-gupta-7b152434b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
        },
      },
      {
        name: 'Pushpender Chaudhary',
        role: 'Team',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195506/hackaccino-baristas/Snapchat-1811208214%20-%20Pushpender%2001.jpg',
        socials: {
          linkedin:
            'https://www.linkedin.com/in/pushpender-chaudhary-03692736b?utm_source=share_via&utm_content=profile&utm_medium=member_android',
        },
      },
      {
        name: 'Sanya Jaiswal',
        role: 'Team',
        photoUrl:
          'https://res.cloudinary.com/dejquvzim/image/upload/f_auto,q_auto/v1774195454/hackaccino-baristas/IMG-20260131-WA0036%20-%20Sanya.jpg',
        socials: {
          github: 'https://github.com/sanya-6976',
          linkedin: 'https://www.linkedin.com/in/sanya-jaiswal-ba1a55354',
        },
      },
      {
        name: 'Tanzil',
        role: 'Team',
        photoUrl:
          'https://res.cloudinary.com/dvurstc1b/image/upload/f_auto,q_auto/v1775668091/Screenshot_2026-04-08_at_10.37.55_PM_b47xk0.png',
        socials: {
          instagram: 'https://www.instagram.com/tanzil.gupta/',
          github: 'https://github.com/tanzilgupta',
          linkedin: 'https://www.linkedin.com/in/tanzil-gupta-4ba483382/',
        },
      },
      {
        name: 'Piyush Agrawal',
        role: 'Team',
        photoUrl:
          'https://res.cloudinary.com/dvurstc1b/image/upload/f_auto,q_auto/v1775723141/Piyush_dz78g0.webp',
      },
      {
        name: 'Hardik',
        role: 'Team',
        photoUrl:
          'https://res.cloudinary.com/dvurstc1b/image/upload/f_auto,q_auto/v1775716477/Hardik_dx36t7.jpg',
      },
      {
        name: 'Gourav',
        role: 'Team',
        photoUrl:
          'https://res.cloudinary.com/dvurstc1b/image/upload/f_auto,q_auto/v1775668253/Gourav_lld7nn.jpg',
      },
      {
        name: 'Abhinav',
        role: 'Team',
        photoUrl:
          'https://res.cloudinary.com/dvurstc1b/image/upload/f_auto,q_auto/v1775717015/Abhinav_qampuh.jpg',
      },
    ],
  },
];
