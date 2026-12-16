/**
 * ============================================================================
 * CHINNUSREE & ASHWANTH — WEDDING INVITATION CONFIGURATION
 * ============================================================================
 * Edit any names, dates, times, story paragraphs, venue details, Google Maps
 * links, or media paths below. No build step required — save and refresh.
 * ============================================================================
 */

window.INVITATION_CONFIG = {
  // Couple & Main Metadata
  couple: {
    partnerOne: "Chinnusree",
    partnerTwo: "Ashwanth",
    brideFullName: "Chinnusree Valsalan",
    groomFullName: "Ashwanth Ashokan",
    displayNames: "Chinnusree & Ashwanth",
    pageTitle: "Chinnusree & Ashwanth — Wedding Invitation | 8 April 2027",
  },

  // Opening Cinematic Video (720x1280 fast-start muted portrait video)
  intro: {
    videoSrc: "assets/media/opening-intro.mp4",
    webmSrc: "assets/media/opening-intro.webm",
    posterSrc: "assets/media/video-poster.webp",
    buttonLabel: "TAP TO OPEN",
    hintLabel: "Tap to open your invitation",
  },

  // Background Music (plays continuously across the entire website)
  audio: {
    src: "assets/audio/wedding-theme.mp3",
    volume: 0.75,
  },

  // Main Hero Section (shown right after opening reveal)
  hero: {
    preTitle: "Together with our families, we joyfully invite you to",
    subtitle: "celebrate our wedding",
    portraitSrc: "assets/media/hero-full.webp",
    portraitAlt: "Chinnusree and Ashwanth wedding invitation portrait",
    dateText: "8 April 2027",
    dayText: "Thursday",
    scrollLabel: "SCROLL DOWN",
  },

  // Save the Date Card & Countdown
  saveTheDate: {
    heading: "Save the Date",
    dayNumber: "8",
    monthYear: "April 2027",
    weekday: "Thursday",
  },

  countdown: {
    targetIso: "2027-04-08T11:30:00+05:30",
    label: "Counting down to forever",
    completedText: "Today is the day! ♥️",
  },

  // Engagement Moments Section (real-life engagement portraits)
  engagement: {
    eyebrow: "The Beginning of Forever",
    heading: "Just Engaged",
    photos: [
      {
        src: "assets/imgs/engagement-01.webp",
        alt: "Chinnusree and Ashwanth smiling together at their engagement ceremony",
      },
      {
        src: "assets/imgs/engagement-02.webp",
        alt: "Chinnusree and Ashwanth seated portrait from their engagement",
      },
      {
        src: "assets/imgs/engagement-03.webp",
        alt: "Chinnusree and Ashwanth standing beside an arched window at their engagement",
      },
    ],
  },

  // Our Story Section
  story: {
    heading: "Our Little Story",
    paragraphs: [
      "Who knew a simple hello would lead us to the person we didn't even know our hearts were looking for? ✨",
      "From the very first day, it felt like coming home — like two souls who had already known each other in a hundred lifetimes.",
      "What started as two strangers crossing paths has effortlessly become our absolute favourite love story.",
      "And now, we can’t wait to turn this beautiful beginning into our forever. ♥️",
    ],
  },

  // Meet the Families Section
  families: {
    eyebrow: "MEET",
    heading: "the families",
    sides: [
      {
        name: "Chinnusree",
        groups: [
          { role: "Father", names: "Valsalan CP" },
          { role: "Mother", names: "Sajitha P" },
          { role: "Brothers", names: ["Mani CP", "Sreejith CP"] },
          { role: "Sisters-in-law", names: ["Sujeesha", "Harsha"] },
        ],
      },
      {
        name: "Ashwanth",
        groups: [
          { role: "Father", names: "K Ashokan" },
          { role: "Mother", names: "V Chithra" },
          { role: "Sister", names: "Anagha" },
          { role: "Brother-in-law", names: "Mayur KT" },
        ],
      },
    ],
    compliments: {
      label: "Best compliments from",
      names: "Siyanthika, Shriya & Dhruv",
    },
  },

  // Photo Gallery — Memory Lane (all 6 supplied couple photos)
  gallery: {
    heading: "The Memory Lane",
    subtitle: "A few favourite moments along our way",
    autoPlayIntervalMs: 3200,
    slides: [
      {
        src: "assets/imgs/memory-01.webp",
        alt: "Chinnusree and Ashwanth smiling together beside a golden patterned wall",
        objectPosition: "center 22%",
      },
      {
        src: "assets/imgs/memory-02.webp",
        alt: "Chinnusree and Ashwanth taking a selfie together during a flight",
        objectPosition: "center 35%",
      },
      {
        src: "assets/imgs/memory-03.webp",
        alt: "Chinnusree and Ashwanth posing together in front of a stone and lattice wall",
        objectPosition: "center 62%",
      },
      {
        src: "assets/imgs/memory-04.webp",
        alt: "Chinnusree and Ashwanth smiling together in coordinated cream traditional attire",
        objectPosition: "center 20%",
      },
      {
        src: "assets/imgs/memory-05.webp",
        alt: "Chinnusree and Ashwanth in bright raincoats fastening a helmet on a rainy ride",
        objectPosition: "center 25%",
      },
      {
        src: "assets/imgs/memory-06.webp",
        alt: "Chinnusree and Ashwanth holding hands beneath a sunlit green floral arch",
        objectPosition: "center 45%",
      },
    ],
  },

  // Event Details Section
  events: {
    eyebrow: "The Celebration",
    heading: "Event Details",
    items: [
      {
        id: "wedding",
        theme: "terracotta",
        icon: "garland",
        title: "Wedding Ceremony",
        date: "8 April 2027",
        day: "Thursday",
        time: "11:30 AM – 12:30 PM",
        venue: "Sneha Inn Business Class Hotel",
        addressLines: [
          "NH Bakkalam, Dharmasala,",
          "Kannur.",
        ],
        actionLabel: "Get Directions",
        mapUrl: "https://maps.app.goo.gl/kf9XzpstyVAXYnFS9",
      },
      {
        id: "reception",
        theme: "olive",
        icon: "lantern",
        title: "Wedding Reception",
        date: "8 April 2027",
        day: "Thursday",
        time: "6:00 PM – 10:00 PM",
        venue: "Our Residence — Chaithram",
        addressLines: [
          "Punnol, Thalassery.",
        ],
        actionLabel: "View Location",
        mapUrl: "",
      },
    ],
  },

  // RSVP Section
  rsvp: {
    eyebrow: "Kindly Respond",
    heading: "RSVP",
    subtitle: "Your presence would mean the world to us. Kindly let us know if you will join us as we begin our forever.",
    nameLabel: "FULL NAME",
    namePlaceholder: "Enter your full name",
    attendanceLabel: "WILL YOU BE ATTENDING?",
    acceptLabel: "Joyfully accepts",
    declineLabel: "Regretfully declines",
    guestCountLabel: "NUMBER OF GUESTS",
    noteLabel: "A NOTE FOR CHINNUSREE & ASHWANTH (OPTIONAL)",
    notePlaceholder: "Share your wishes",
    submitLabel: "SEND RSVP",
    endpoint: "/api/rsvp",
    fallbackEmail: "",
  },

  // Closing Blessing Section
  closing: {
    message: "Your presence and blessings will make our day complete.",
    signOff: "With love,",
    names: "Chinnusree & Ashwanth",
  },
};
