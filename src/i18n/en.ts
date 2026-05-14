const en = {
  nav: {
    home: 'Home',
    services: 'Services',
    gallery: 'Gallery',
    contact: 'Contact',
  },
  header: {
    title: 'METALKOMERS-70',
    subtitle: 'Facade Cladding & Aluminium Composite Panels',
  },
  home: {
    welcome: {
      title: 'WELCOME TO OUR SITE',
      description:
        'Metalkomers – 70 offers you the opportunity to have the most luxurious facade, both the complete fabrication and installation, as well as only procurement and sale of high-quality material in its pure form. We offer our dear customers interior solutions including wall and window decorations or luxury aluminium composite panel planters for your trees and flowers.',
    },
    stats: {
      title: 'BY THE NUMBERS',
      years: '25',
      yearsLabel: 'Years of experience',
      projects: '500',
      projectsLabel: 'Completed projects',
      products: '4',
      productsLabel: 'Product lines',
      clients: '200',
      clientsLabel: 'Satisfied clients',
    },
    marquee: 'QUALITY • INNOVATION • TRUST • PRECISION • EXPERTISE • RELIABILITY • HIGH STANDARDS •',
    news: {
      title: 'NEWS',
      items: [
        {
          title: 'ISO Certification',
          description: 'The company has been certified by ISO — a confirmation of our quality and reliability standards.',
        },
        {
          title: 'New Products',
          description: 'We have expanded our range with the latest Saray Group products for 2024.',
        },
      ],
    },
    cta: {
      title: 'READY TO START YOUR PROJECT?',
      description: 'Contact us today for a free consultation and quote.',
      button: 'Get in Touch',
    },
  },
  services: {
    title: 'OUR SERVICES',
    subtitle: 'Facade Cladding',
    seeMore: 'See more',
    seeLess: 'Hide',
    installation: 'Installation',
    supply: 'Supply',
    filterAll: 'All',
    items: [
      {
        id: 'saraybond',
        name: 'Saraybond',
        badge: 'Popular',
        shortDesc: 'Aluminium composite panel — ceramic imitation with a rich colour range.',
        description:
          'The latest achievement of SARAYGROOP is the new material which is a great imitation of ceramic plates, offering a rich range of colours. Ideal for modern facades, it combines aesthetics with durability.',
      },
      {
        id: 'saraybond-cotta',
        name: 'Saraybond Cotta',
        badge: 'QUALICOAT',
        shortDesc: 'QUALICOAT coating — resembles ceramic, weighs only 7 kg/m².',
        description:
          'The newest product of the Saray Group is Saray Cotta, it resembles a ceramic plate, it has an unsurpassed resistance over time with its coating (QUALICOAT). Extremely easy and economical to install, its weight is only 7 kg/m².',
      },
      {
        id: 'saraybond-a2',
        name: 'Saraybond A2',
        badge: 'A2 Core',
        shortDesc: 'Aluminium core 2.7 mm, total thickness 4 mm, weight 4.80 kg/m².',
        description:
          "SARAY A2 consists of one embossed aluminium core with a thickness of 2.7 mm, glued between two aluminium sheets. The overall thickness is 4 mm. Its weight is 4.80 kg/m². Delivers excellent rigidity and resistance.",
      },
      {
        id: 'aluface-fr',
        name: 'ALUFACE / FR',
        badge: 'Fire Rated',
        shortDesc: 'Refractory mineral core — for facades requiring high fire resistance.',
        description:
          'ALUFACE-FR consists of a refractory mineral core glued between two aluminium sheets. Mainly used for exterior cladding of buildings where fire resistance is important. Meets the strictest fire safety standards.',
      },
    ],
  },
  gallery: {
    title: 'GALLERY',
    subtitle: 'Browse our completed projects',
    close: 'Close',
    prev: 'Previous',
    next: 'Next',
    items: [
      { caption: 'Modern Office Facade' },
      { caption: 'Aluminium Cladding' },
      { caption: 'Facade System' },
      { caption: 'Commercial Centre' },
      { caption: 'Residential Building' },
      { caption: 'Interior Decoration' },
      { caption: 'Luxury Facade' },
      { caption: 'Industrial Object' },
    ],
  },
  contact: {
    title: 'CONTACT US',
    description:
      'We would love to hear from you. Get in touch with us using the form below or visit our office and firm buildings.',
    office: {
      title: 'Our Office',
      addressLabel: 'Office Address:',
      address: "ul. 'Kiril Hristov' №8, Plovdiv, Bulgaria",
    },
    buildings: {
      title: 'Our Firm Buildings',
      industrialLabel: 'Industrial Zone Plovdiv:',
      industrial: 'Southern Industrial Zone, Yuiz 33, 4004 Plovdiv, Bulgaria',
      konushLabel: 'Konush Building:',
      konush: '42.073852, 25.038185, Konush, Bulgaria',
    },
    email: {
      title: 'Email Us',
      email1Label: 'Email 1:',
      email2Label: 'Email 2:',
    },
    form: {
      title: 'Contact Form',
      name: 'Your Name',
      email: 'Email Address',
      phone: 'Phone Number',
      message: 'Your message...',
      send: 'Send',
      clear: 'Clear',
      success: 'Thank you! Your message has been sent successfully.',
      error: 'Error sending message. Please try again.',
    },
  },
  cookie: {
    message:
      'We use cookies to improve your experience. By continuing to use this site you agree to our privacy policy.',
    accept: 'Accept',
    decline: 'Decline',
  },
  privacy: {
    title: 'PRIVACY POLICY',
    content:
      'Metalkomers-70 respects your privacy. Personal data provided through the contact form is used solely to respond to your enquiries and is not shared with third parties. Data is stored securely and in accordance with applicable data protection legislation (GDPR).',
  },
  footer: {
    copyright: '© 2024 METALKOMERS-70. All rights reserved.',
    tagline: 'High-quality facade solutions from Plovdiv, Bulgaria.',
    privacy: 'Privacy',
  },
} as const

export default en
