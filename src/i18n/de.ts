const de = {
  nav: {
    home: 'Startseite',
    services: 'Dienstleistungen',
    contact: 'Kontakt',
  },
  header: {
    title: 'METALKOMERS-70',
    subtitle: 'Fassadenverkleidung & Aluminium-Verbundplatten',
  },
  home: {
    welcome: {
      title: 'WILLKOMMEN AUF UNSERER WEBSITE',
      description:
        'Metalkomers – 70 bietet Ihnen die Möglichkeit, die luxuriöseste Fassade zu erhalten, sowohl die komplette Herstellung und Montage als auch nur die Beschaffung und den Verkauf von hochwertigem Material in seiner reinen Form. Wir bieten unseren geschätzten Kunden Innenraumlösungen an, einschließlich Wand- und Fensterdekoration oder luxuriöse Pflanzgefäße aus Aluminium-Verbundplatten für Ihre Bäume und Blumen.',
    },
    news: {
      title: 'NEUIGKEITEN',
      items: [
        {
          title: 'ISO-Zertifizierung',
          description:
            'Das Unternehmen ist nach ISO zertifiziert — eine Bestätigung unserer Qualitäts- und Zuverlässigkeitsstandards.',
        },
        {
          title: 'Neue Produkte',
          description: 'Wir haben unser Sortiment mit den neuesten Produkten der Saray Group für 2024 erweitert.',
        },
      ],
    },
    cta: {
      title: 'BEREIT, IHR PROJEKT ZU STARTEN?',
      description: 'Kontaktieren Sie uns noch heute für eine kostenlose Beratung und ein Angebot.',
      button: 'Kontakt aufnehmen',
    },
  },
  services: {
    title: 'UNSERE DIENSTLEISTUNGEN',
    subtitle: 'Fassadenverkleidung',
    seeMore: 'Mehr anzeigen',
    seeLess: 'Ausblenden',
    installation: 'Montage',
    supply: 'Lieferung',
    items: [
      {
        id: 'saraybond',
        name: 'Saraybond',
        shortDesc: 'Aluminium-Verbundplatte — Keramikimitat mit reichem Farbspektrum.',
        description:
          'Die neueste Errungenschaft von SARAYGROOP ist das neue Material, das eine großartige Imitation von Keramikplatten darstellt und eine reiche Farbpalette bietet. Ideal für moderne Fassaden, verbindet es Ästhetik mit Langlebigkeit.',
      },
      {
        id: 'saraybond-cotta',
        name: 'Saraybond Cotta',
        shortDesc: 'QUALICOAT-Beschichtung — ähnelt Keramik, wiegt nur 7 kg/m².',
        description:
          'Das neueste Produkt der Saray Group ist Saray Cotta. Es ähnelt einer Keramikplatte und hat eine unübertroffene Beständigkeit über die Zeit mit seiner Beschichtung (QUALICOAT). Extrem leicht und wirtschaftlich zu montieren im Vergleich zur Keramikplatte — das Gewicht beträgt nur 7 kg/m².',
      },
      {
        id: 'saraybond-a2',
        name: 'Saraybond A2',
        shortDesc: 'Aluminiumkern 2,7 mm, Gesamtstärke 4 mm, Gewicht 4,80 kg/m².',
        description:
          "'SARAY A2' besteht aus einem geprägten Aluminiumkern mit einer Dicke von 2,7 mm, der zwischen zwei Aluminiumplatten geklebt ist. Die Gesamtdicke beträgt 4 mm. Das Gewicht beträgt 4,80 kg/m². Bietet ausgezeichnete Steifigkeit und Widerstandsfähigkeit.",
      },
      {
        id: 'aluface-fr',
        name: 'ALUFACE / FR',
        shortDesc: 'Feuerfester Mineralkern — für Fassaden mit hohem Brandschutzanforderungen.',
        description:
          'ALUFACE-FR besteht aus einem feuerfesten Mineralkern, der zwischen zwei Aluminiumplatten geklebt ist. Es wird hauptsächlich für die Außenverkleidung von Gebäuden verwendet, wo Feuerbeständigkeit wichtig ist. Erfüllt die strengsten Brandschutznormen.',
      },
    ],
  },
  contact: {
    title: 'KONTAKTIEREN SIE UNS',
    description:
      'Wir freuen uns, von Ihnen zu hören. Nehmen Sie über das folgende Formular Kontakt mit uns auf oder besuchen Sie unser Büro und unsere Firmengebäude.',
    office: {
      title: 'Unser Büro',
      addressLabel: 'Büro-Adresse:',
      address: "ul. 'Kiril Hristov' №8, Plovdiv, Bulgarien",
    },
    buildings: {
      title: 'Unsere Firmengebäude',
      industrialLabel: 'Industriegebiet Plovdiv:',
      industrial: 'Südliches Industriegebiet, Yuiz 33, 4004 Plovdiv, Bulgarien',
      konushLabel: 'Gebäude Konush:',
      konush: '42.073852, 25.038185, Konush, Bulgarien',
    },
    email: {
      title: 'Schreiben Sie uns',
      email1Label: 'E-Mail 1:',
      email2Label: 'E-Mail 2:',
    },
    form: {
      title: 'Kontaktformular',
      name: 'Ihr Name',
      email: 'E-Mail-Adresse',
      phone: 'Telefonnummer',
      message: 'Ihre Nachricht...',
      send: 'Senden',
      clear: 'Löschen',
      success: 'Vielen Dank! Ihre Nachricht wurde erfolgreich gesendet.',
      error: 'Fehler beim Senden der Nachricht. Bitte versuchen Sie es erneut.',
    },
  },
  privacy: {
    title: 'DATENSCHUTZRICHTLINIE',
    content:
      'Metalkomers-70 respektiert Ihre Privatsphäre. Über das Kontaktformular bereitgestellte personenbezogene Daten werden ausschließlich zur Beantwortung Ihrer Anfragen verwendet und nicht an Dritte weitergegeben. Die Daten werden sicher und gemäß den geltenden Datenschutzgesetzen (DSGVO) gespeichert.',
  },
  footer: {
    copyright: '© 2024 METALKOMERS-70. Alle Rechte vorbehalten.',
    tagline: 'Hochwertige Fassadenlösungen aus Plovdiv, Bulgarien.',
  },
} as const

export default de
