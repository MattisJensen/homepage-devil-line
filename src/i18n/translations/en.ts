import type { Translations } from "./de";

const en: Translations = {
  locale: "en-US",

  // -- Navigation --
  nav: {
    home: "Home",
    events: "Events",
    spots: "Spots",
    videos: "Videos",
    contact: "Contact",
    openMenu: "Open main menu",
    closeMenu: "Close menu",
  },

  // -- Media consent --
  media: {
    settings: "Privacy settings",
    configure: "Change settings",
    blockedVideo: "Allow YouTube in your privacy settings to watch this video here.",
    blockedMap: "Allow Google Maps in your privacy settings to see this map here.",
    close: "Close",
    necessary: "Necessary",
    always: "Always on",
    remember: "Remembers your choice for 180 days.",
    youtube: "Show YouTube videos",
    maps: "Show Google Maps",
    youtubeDetail: "Play videos directly on this site.",
    mapsDetail: "Explore surf spots and hazards on an interactive map.",
    description: "With your consent, Google receives your IP address and may use cookies for analytics and transfer data to the US.",
    duration: "Change or withdraw consent anytime under “Privacy settings” in the footer.",
    allow: "Allow all",
    deny: "Necessary only",
    save: "Save selection",
    openVideo: "Watch on YouTube",
    openMap: "Open in Google Maps",
  },

  // -- Footer --
  footer: {
    allRightsReserved: "All rights reserved.",
    impressum: "Site Notice",
    privacyPolicy: "Privacy Policy",
    languageSwitcherLabel: "Switch language",
  },

  // -- Common UI --
  common: {
    learnMore: "Learn more",
    goToEvent: "View event",
    registerNow: "Register now!",
    send: "Send",
    subscribe: "Subscribe",
    goBackHome: "Go back home",
    breadcrumbEvents: "Events",
  },

  // -- 404 --
  notFound: {
    pageTitle: "404",
    title: "This page could not be found.",
    description:
      "You may have mistyped the address or the page may have moved.",
    goHome: "Go back home",
  },

  instagram: { title: "The crew on Instagram", post: "Instagram post" },

  // -- Home Page --
  home: {
    pageTitle: "Home",
    metaDescription:
      "Welcome to Devil-Line Windsurfing – your home for wind and water.",
    heading: "Devil-Line Windsurfing",
    heroImageAlt:
      "Two surfers riding together on a tandem windsurf board, enjoying the waves",
    introImageAlt: "Tandem windsurfing",
    intro: "Your home for wind and water. Whether you're a seasoned pro or just starting out - we bring windsurfers together for unforgettable sessions, events and good times on and off the water. Discover training camps, competitions and a crew that shares your passion for the sport.",
    badge: "Work Less - Surf More",
    teamHeading: "Meet the Crew",
    teamDescription:
      "Devil-Line Windsurfing is a team of dedicated windsurfers, creatives and event organizers with a shared mission: to advance the sport and make it accessible for everyone. From training sessions and tournaments to championships and relaxed barbecue evenings - we organize events that bring the windsurf community together and spread the joy of wind and water.",
    team: {
      jan: {
        role: "Founder",
        description:
          "leads with vision and passion, inspires the entire team and brings windsurfers together on water and land.",
      },
      peer: {
        role: "Co-Founder & Social Media Manager",
        description:
          "connects our community, shares our story and keeps everyone updated on the latest events.",
      },
      mattis: {
        role: "Media Designer & Software Engineer",
        description:
          "is the creative mind behind our visuals and the architect of our digital world.",
      },
      knipsi: {
        role: "Photo & Video Specialist",
        description:
          "captures our enthusiasm and spirit – with her camera she makes every moment unforgettable.",
      },
    },
  },

  // -- Contact Page --
  contact: {
    pageTitle: "Contact",
    metaDescription:
      "Contact Devil-Line Windsurfing – we'd love to hear from you.",
    heading: "Contact",
    description: "For questions or inquiries, we're happy to help.",
    form: {
      name: "Name",
      email: "Email",
      message: "Message",
      submit: "Send",
    },
  },

  // -- Events Listing --
  events: {
    pageTitle: "Events",
    metaDescription:
      "Our windsurfing events – Bork Havn Fjord Opening, Foil & Slalom Training and more.",
    heading: "Events",
    description:
      "From competitions in Denmark to training camps at Lake Wittensee – here you'll find all Devil-Line Windsurfing events.",
    training: {
      title: "Foil & Slalom Training Wittensee",
      subtitle: "Lake Wittensee, Schleswig-Holstein · Germany",
      description:
        "High-level foil and slalom training focused on competition preparation. For windsurfers and wing foilers – open to all levels.",
      badge: "Devil-Line x WCWR",
      imageAlt: "Foil surfer training at Lake Wittensee",
    },
    fjordOpening2022: {
      title: "Bork Havn Fjord Opening 2022",
      subtitle: "May 2022 · Denmark",
      description:
        "Finally back after two years of Covid break! Races, equipment testing and fun for all levels at Ringkøbing Fjord.",
      badge: "Devil-Line × West Wind Bork",
      imageAlt: "Windsurfer at Ringkøbing Fjord",
    },
    fjordOpening2020: {
      title: "Bork Havn Fjord Opening 2020",
      subtitle: "May 9–10, 2020 · Denmark",
      description:
        "The Classic Race at the WW-Blow Out – despite the Covid cancellation, we made the main race happen.",
      badge: "Devil-Line × West Wind Bork",
      imageAlt: "Windsurfer at Ringkøbing Fjord",
    },
  },

  // -- Training Wittensee --
  trainingWittensee: {
    pageTitle: "Foil & Slalom Training Wittensee",
    metaDescription:
      "High-level foil and slalom training at Lake Wittensee for windsurfers and wing foilers.",
    heroImageAlt:
      "Windsurfer during foil and slalom training at Lake Wittensee",
    breadcrumb: "Foil & Slalom Training Wittensee",
    heading: "Foil & Slalom Training Wittensee",
    intro: "High-level foil and slalom training focused on the best possible preparation for national and international events.",
    aboutHeading: "About the Training",
    aboutContent: `<p>As in previous years, there will again be high-level <strong>foil and slalom training</strong> focused on the best possible preparation for national and international events. The training targets the key aspects of slalom racing, with intensive focus on <strong>starts and jibes</strong>.</p>
<p>Of course, other aspects will also be covered, including any specific areas participants want to work on.</p>
<p>The training is open to anyone who races competitively, wants to start racing, or simply enjoys slalom sailing. There are no restrictions – everyone is welcome to participate.</p>
<blockquote>A big thanks to the <strong>German Windsurfing Association (GWA)</strong>, the Windsurfer Class Association and the <strong>Deutsche Wing Foil Vereinigung (DWFV)</strong>, who continue to support our project in 2025. Thanks to this partnership, we can keep participation fees low despite generally rising costs.</blockquote>`,
    infoCard: {
      venueLabel: "Venue",
      venue: "Lake Wittensee",
      venueRegion: "Schleswig-Holstein, Germany",
      organizersLabel: "Organizers",
      organizers:
        "Devil-Line Windsurfing & Windsurfing Club Wittensee-Rendsburg",
      audienceLabel: "Who is it for?",
      audience: ["Windsurfers", "Wing foilers", "All levels welcome"],
      supportLabel: "Supported by",
      support: [
        "German Windsurfing Association (GWA)",
        "Windsurfer Class Association",
        "Deutsche Wing Foil Vereinigung (DWFV)",
      ],
      focusLabel: "Focus areas",
      focus: ["Starts", "Jibes", "Individual training goals"],
      ctaButton: "Registration & more info →",
    },
    galleryHeading: "Gallery",
    galleryImages: {
      foil01: "Foil surfer training at Lake Wittensee",
      foil02: "Foil surfer training at Lake Wittensee",
      foil03: "Foil surfer training at Lake Wittensee",
      foil04: "Foil surfer training at Lake Wittensee",
      training05: "Windsurfer during slalom training at Lake Wittensee",
      trainingHero: "Foil surfer training at Lake Wittensee",
    },
    ctaHeading: "Register now!",
    ctaDescription:
      "Find all further information, dates and registration on the Windsurfing Club Wittensee-Rendsburg website.",
    ctaButton: "Go to official training page →",
  },

  // -- Fjord Opening Index --
  fjordOpening: {
    pageTitle: "Bork Havn Fjord Opening",
    metaDescription:
      "The big windsurfing event by Devil-Line Windsurfing at Ringkøbing Fjord in Denmark – all editions at a glance.",
    heroImageAlt:
      "Windsurfer at Ringkøbing Fjord during the Bork Havn Fjord Opening",
    breadcrumb: "Bork Havn Fjord Opening",
    heading: "Bork Havn Fjord Opening",
    intro: "Our annual highlight at Ringkøbing Fjord – windsurfing, competitions and a great community, in the heart of Danish nature.",
    description: `<p>The <strong>Bork Havn Fjord Opening (BHFO)</strong> is the big windsurfing event by Devil-Line Windsurfing in collaboration with <strong>WestWind Bork Havn</strong> in Denmark. At the expansive bay of Ringkøbing Fjord, windsurfers of all levels come together for races, fun on the water and great vibes on the beach.</p>
<p>Whether beginner or experienced racer – everyone is welcome, regardless of equipment and skill level. No license or sail number is required. Just make sure you have <strong>liability insurance</strong> and personal safety equipment.</p>`,
    years: {
      y2022: {
        subtitle: "May 2022",
        description:
          "Finally back after two years of Covid break! Races, equipment testing and fun for all levels.",
      },
      y2020: {
        subtitle: "May 9–10, 2020",
        description:
          "The main race as WW-Blow Out – despite the Covid cancellation, we made the Classic Race happen.",
      },
    },
  },

  // -- Fjord Opening 2020 --
  fjordOpening2020: {
    pageTitle: "Bork Havn Fjord Opening 2020",
    metaDescription:
      "Bork Havn Fjord Opening 2020 – cancelled but not defeated: The Classic Race at the WW-Blow Out.",
    heroImageAlt:
      "Windsurfer at Ringkøbing Fjord during the Bork Havn Fjord Opening",
    breadcrumb: "2020",
    heading: "Fjord Opening 2020",
    subtitle:
      "Cancelled – but not defeated: The WW-Blow Out as an alternative.",
    aboutHeading: "About the Event",
    aboutContent: `<p>The Fjord Opening 2019 was amazing – and the Fjord Opening 2020 unfortunately had to be cancelled due to Covid-19. But that didn't stop us from making the main race happen!</p>
<p>That's why Devil-Line Windsurfing, in collaboration with WestWind Bork, invited everyone to the <strong>Bork Havn Fjord Opening 2020 at the WW-Blow Out</strong>!</p>
<h3 class="font-bold">Program</h3>
<ul><li><strong>1 hour Classic Race</strong> (depending on weather and wind conditions)</li><li>30 minute break</li></ul>
<p>Everyone is welcome – regardless of equipment and fitness level. No license or sail number is required. Please ensure you have liability insurance and personal safety equipment.</p>`,
    detailsHeading: "Details 2020",
    details: {
      whenLabel: "When",
      when: "May 9–10, 2020",
      whereLabel: "Where",
      where: "WestWind Bork, Denmark",
      whereAddress: "Bryggen 10, 6893 Hemmet",
      organizersLabel: "Organizers",
      organizers: "Devil-Line Windsurfing & WestWind Bork Havn",
      safetyLabel: "Safety",
      safety: [
        "Certified swim vest required",
        "Foil riders must wear a helmet",
      ],
      accommodationLabel: "Accommodation",
      accommodation: "Danland",
    },
  },

  // -- Fjord Opening 2022 --
  fjordOpening2022: {
    pageTitle: "Bork Havn Fjord Opening 2022",
    metaDescription:
      "This year too, the Bork Havn Fjord Opening had to be cancelled due to Covid-19. But we're already planning the next big event!",
    heroImageAlt:
      "Windsurfer at Ringkøbing Fjord during the Bork Havn Fjord Opening",
    breadcrumb: "2022",
    heading: "Fjord Opening 2022",
    subtitle:
      "This year too, the Bork Havn Fjord Opening had to be cancelled due to Covid-19. But we're already planning the next big event!",
    aboutHeading: "About the Event",
    aboutContent: `<p>The Fjord Opening 2019 was amazing – and unfortunately the Fjord Opening 2020 &amp; 2021 had to be cancelled due to Covid-19. But that didn't stop us from planning the next big event for 2022!</p>
<p>Devil-Line Windsurfing, in collaboration with WestWind Bork, warmly invites you to the <strong>Bork Havn Fjord Opening 2022</strong>!</p>
<p>Depending on weather and wind conditions, there will be a variety of different races. We promise an exciting and diverse day of windsurfing with fun for everyone!</p>
<p>Everyone is welcome – regardless of equipment and fitness level. You'll also have the opportunity to test the <strong>latest equipment from various brands</strong>!</p>
<blockquote>As an alternative to the BHFO 2021, we tried to offer several small training sessions – thanks to everyone who participated!</blockquote>`,
    detailsHeading: "Details 2022",
    details: {
      whenLabel: "When",
      when: "May 2022 (date TBA)",
      whereLabel: "Where",
      where: "WestWind Bork, Denmark",
      whereAddress: "Bryggen 10, 6893 Hemmet",
      organizersLabel: "Organizers",
      organizers: "Devil-Line Windsurfing & WestWind Bork Havn",
      programLabel: "Program",
      program: "Various races depending on weather and wind conditions",
      equipmentLabel: "Equipment Testing",
      equipment:
        "Latest equipment from various brands available for testing",
      safetyLabel: "Safety",
      safety: [
        "Certified swim vest required",
        "Foil riders must wear a helmet",
      ],
      accommodationLabel: "Accommodation",
      accommodation: "Danland",
      accommodationNote:
        "Limited special offer for BHFO participants available",
    },
  },

  // -- Spots --
  spots: {
    pageTitle: "Spots",
    metaDescription:
      "Windsurf spots – Lake Wittensee and Bork Havn: conditions, hazards and tips.",
    wittensee: {
      title: "Lake Wittensee, Schleswig-Holstein",
      conditionsHeading: "Spot Conditions",
      conditionsContent: `<p>The <strong>Wittensee</strong> spot is located between Rendsburg and Eckernförde. The inland lake is over 20\u00a0m deep and offers sometimes gusty winds. It's more suitable for advanced riders, as there is very little standing depth. Being able to waterstart is therefore an advantage.</p>
<p>There is good entry access and free parking available. Choppy waves form over shallow areas in the lake and can be quite pronounced in strong winds – perfect for jumping.</p>
<p><strong>Optimal wind:</strong> SW, NW (surf spot Haby) and SE, NE (surf spot Sande).</p>`,
      videoTitle: "Drone Flight Wittensee",
      videoDate: "Oct 10, 2013",
      dangersHeading: "Hazards",
      dangersContent: `<p>There are some rocks and occasional old boat mooring stones in the water, which are usually clearly visible. Caution is advised around the islands and near the point at the WCWR club grounds – especially between the official surf spot and the swimming area (Gr. Wittensee-Haby) and at Bünsdorfer Spitze. There are pronounced rocky sections and shoals!</p>`,
    },
    borkHavn: {
      title: "Bork Havn, Ringkøbing Fjord",
      conditionsHeading: "Spot Conditions",
      conditionsContent: `<p>The bay at <strong>Bork Havn</strong> is over 1\u00a0km wide and offers perfect flat water conditions with wind directions between southwest and northeast. Only in strong northerly winds from the bay opening does it get choppy – but then also with small jump ramps.</p>
<p>The spot is mostly standing depth. Only in the back third, about 100\u00a0m from the reed belt, and to the right of the harbor entrance does it get deeper. The extremely shallow shore areas (20-30\u00a0m) and rocks can damage fins. Rule of thumb: the longer the fin, the further out you should push – with a 50cm race fin it definitely gets tricky.</p>
<p>Due to its vastness and flat water, the spot is ideal for beginners, jibe learners and freestylers. There is free parking, sanitary facilities with changing rooms and showers (shower tokens needed). The surf shop Westwind Bork Havn is well-stocked, fairly priced and just a stone's throw from the water. Even for a day trip, this spot is worth it.</p>`,
      videoTitle: "Drone Flight Bork Havn",
      videoDate: "Sep 5, 2013",
      dangersHeading: "Hazards",
      dangersContent: `<p>Diagonally opposite (west) of the harbor exit, the depth suddenly drops from non-standing depth to sandbank level (depending on water level, as shallow as 20\u00a0cm). This can usually be recognized by the water color.</p>
<p>Additionally, small sandbars (diameter approx. 10-15\u00a0m) have formed between the large red channel buoy (to the west) and the creek outlet near the Viking village due to channel dredging work. These shift over time as they are churned by choppy waves during strong winds – sometimes only 20\u00a0cm deep.</p>`,
    },
  },

  // -- Videos --
  videos: {
    pageTitle: "Videos",
    metaDescription:
      "Videos from Devil-Line Windsurfing – sessions, events and more.",
    heading: "Discover our Videos",
    errorMessage:
      "Unable to load YouTube videos. Please try again later.",
    noVideos: "No videos found.",
    subscribe: "Subscribe",
  },

  // -- More --
  more: {
    pageTitle: "More",
    metaDescription: "Pages and settings at Devil-Line Windsurfing.",
    heading: "More",
    subtitle: "Pages and settings",
    pagesLabel: "Pages",
    languageLabel: "Language",
    contactLabel: "Contact",
    languageOptions: {
      de: "German",
      en: "English",
    },
  },
};

export default en;
