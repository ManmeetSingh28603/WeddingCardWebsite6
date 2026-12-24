/**
 * Wedding Card Configuration
 * --------------------------
 * Populated with all confirmed details & photos from details.txt and pics/.
 * Items marked as pending/optional can be updated as soon as you confirm them.
 */
window.CARD_DATA = {
  // ---------- Page / Browser Tab Metadata ----------
  pageTitle: "Chandresh weds Shraddha — Wedding Invitation",
  pageDescription:
    "You are cordially invited to celebrate the wedding of Chandresh & Shraddha on Tuesday, 26 January 2027 in Lucknow.",

  // ---------- Rope Pull Curtain Intro ----------
  enableRopeGate: true,
  ropeHandlePercent: 78,
  ropeHint: "Pull the rope",
  ropeHintSecondary: "", // Optional Hindi/Punjabi subtitle

  // ---------- Background Music ----------
  musicUrl: "./assets/audio/taj.mp3",
  musicVolume: 0.6,
  autoPlayOnInteract: true,

  // ---------- Couple Core Details ----------
  groomName: "Chandresh",
  brideName: "Shraddha",
  heroWedsLabel: "weds",

  // Options: "hindu" | "muslim" | "christian" | "sikh" | "jain" | "buddhist" | "other"
  religion: "hindu",
  // Options: "groom" | "bride"
  hostSide: "groom",

  // Optional overrides (leave empty to use religion preset)
  customBlessingSymbol: "ॐ",
  customBlessingLine: "With the blessings of Lord Ganesha",
  customCeremonyName: "Wedding Ceremony",

  // ---------- Main Invitation Section ----------
  groomFamily: {
    grandfather: "Late Smt. Shakuntala Devi",
    grandmother: "Late Shri Chote Lal Verma",
    father: "Mrs. Dolly Verma",
    mother: "Mr. Manish Kumar Verma",
  },
  brideFamily: {
    grandfather: "Late Smt. Prabhawati Soni",
    grandmother: "Late Shri Bhagwan Soni",
    father: "Mrs. Kaushalya Soni",
    mother: "Mr. Ghanshyam Soni",
  },
  weddingDateDisplay: "Tuesday, 26 January 2027",
  weddingTimeDisplay: "8:00 PM",
  weddingVenue: "MAPPLE PARADISE",
  weddingCity: "Amar Shaheed Path, Opp. Omaxe City, Lucknow - 226025",
  weddingNote: "",
  inviteClosingLine: "Your gracious presence will make our day complete.",

  // ---------- Meet The Couple Flip Card ----------
  coupleHeading: "Meet The Couple",
  coupleSubheading: "Tap the card to see both",
  coupleGroom: {
    role: "Groom",
    roleHindi: "दूल्हा",
    name: "Chandresh",
    photo: "./assets/photos/groom.jpg",
    fallbackInitial: "C",
    relationLabel: "Son of",
    fatherName: "Mr. Manish Kumar Verma",
    motherName: "Mrs. Dolly Verma",
    address: "1/43, Ruchi Khand 2, Sharda Nagar, Lucknow - 226012",
  },
  coupleBride: {
    role: "Bride",
    roleHindi: "दुल्हन",
    name: "Shraddha",
    photo: "./assets/photos/bride.jpg",
    fallbackInitial: "S",
    relationLabel: "Daughter of",
    fatherName: "Mr. Ghanshyam Soni",
    motherName: "Mrs. Kaushalya Soni",
    address: "", // Pending confirmation
  },
  coupleTabs: {
    groom: "Dulha",
    bride: "Dulhan",
    hint: "Tap · Swipe · or use the buttons",
  },

  // ---------- Wedding Functions / Events ----------
  eventsHeading: "Wedding Events",
  eventsSubheading: "Aap sabhi ko saadar amantran",
  events: [
    {
      title: "Shubh Tilak",
      date: "Sunday, 24 January 2027",
      time: "7:00 AM",
      venue: "At Residence",
      address: "1/43, Ruchi Khand 2, Sharda Nagar, Lucknow - 226012",
      note: "",
      mapUrl: "",
    },
    {
      title: "Mehendi",
      date: "Sunday, 24 January 2027",
      time: "",
      venue: "",
      address: "",
      note: "",
      mapUrl: "",
    },
    {
      title: "Sangeet Ki Shaam",
      date: "Sunday, 24 January 2027",
      time: "",
      venue: "",
      address: "",
      note: "",
      mapUrl: "",
    },
    {
      title: "Haldi",
      date: "Friday, 22 January 2027",
      time: "8:00 PM",
      venue: "At Residence",
      address: "1/43, Ruchi Khand 2, Sharda Nagar, Lucknow - 226012",
      note: "",
      mapUrl: "",
    },
    {
      title: "Saat Phere",
      date: "Tuesday, 26 January 2027",
      time: "8:00 PM",
      venue: "MAPPLE PARADISE",
      address: "Amar Shaheed Path, Opp. Omaxe City, Lucknow - 226025",
      note: "Departure of Barat at 5:00 PM from our residence",
      mapUrl: "",
    },
    {
      title: "Vidaai",
      date: "Wednesday, 27 January 2027",
      time: "8:00 AM",
      venue: "MAPPLE PARADISE",
      address: "Amar Shaheed Path, Opp. Omaxe City, Lucknow - 226025",
      note: "",
      mapUrl: "",
    },
  ],

  // ---------- Save The Date & Scratch-to-Reveal Countdown ----------
  saveTheDateTitle: "Save The Date",
  saveTheDateSubtitle: "The Countdown to Forever",
  // Counting down to Wedding Ceremony / Saat Phere (8:00 PM IST on 26 Jan 2027, per uploaded schedule).
  targetDateISO: "2027-01-26T20:00:00+05:30",
  scratchLabel: "Scratch",
  scratchHint: "Scratch to reveal",
  revealAllLabel: "Reveal all",
  saveTheDateMessage:
    "Join us to witness and celebrate the formation of this sacred bond. We hope you will be a part of our special day.",
  saveTheDateDoneText: "Today is our special day!",

  // ---------- Family Members (Optional Section — pending relations confirmation) ----------
  familyTitle: "Family Members",
  familySubtitle: "The pillars of our joy and celebrations",
  familyTagline: "Eagerly Awaiting Your Presence",
  familyQuote:
    "May the bond of relationships last forever, and flowers of joy bloom in life.",
  familyMembers: [],

  // ---------- Our Gallery (5 unique couple photos from pics/; duplicate skipped) ----------
  galleryTitle: "Our Gallery",
  gallerySubtitle: "Moments we will treasure forever",
  photos: [
    "./assets/photos/gallery-1.jpg",
    "./assets/photos/gallery-2.jpg",
    "./assets/photos/gallery-3.jpg",
    { src: "./assets/photos/gallery-4.jpg", position: "36% 20%" },
    "./assets/photos/gallery-5.jpg",
  ],
  placeholderPhotoCount: 5,

  // ---------- RSVP Section ----------
  rsvpGreeting: "Dear Honoured Guest",
  rsvpMessage:
    "We would be delighted to have you celebrate our special day with us. Kindly let us know if you'll be joining us.",
  rsvpQuestion: "Will you be joining us for our wedding celebration?",
  rsvpYesLabel: "Yes, I'll Be There ❤️",
  rsvpNoLabel: "Regretfully, I Can't Attend",
  rsvpMealOptions: ["Vegetarian", "Non-Vegetarian", "Jain"],
  rsvpMaxGuests: 5,
  rsvpWishesMax: 200,
  // Pending confirmation: details.txt lists 9936573023 and 7705026035
  rsvpWhatsapp: "",
  rsvpEndpoint: "",

  // ---------- Thank You Section ----------
  thankYouTitle: "Thank You",
  thankYouMessage:
    "Your presence, love and blessings mean the world to us. Thank you for making our special day even more memorable.",
  thankYouNames: "Chandresh & Shraddha",
  thankYouClosing: "With Love ❤️",
  socialLinks: [],

  // ---------- Template Asset Paths (Local, downloaded via Playwright) ----------
  assets: {
    rope: "./assets/media/punjabi/invite/rope.webp",
    sky: "./assets/media/punjabi/invite/sky.webp",
    temple: "./assets/media/Rammandir/Rammandir.webp",
    heroTree: "./assets/media/Rammandir/bottom-flower.webp",
    inviteBg: "./assets/media/Rammandir/background1.webp",
    mandap: "./assets/media/Rammandir/mandap4.webp",
    ground: "./assets/media/Jagannath/ground.webp",
    corner: "./assets/media/Rammandir/corner.webp",
    inviteCouple: "./assets/media/Rammandir/couple.webp",
    borderTop: "./assets/media/Rammandir/bottom-border2.webp",
    sectionBg: "./assets/media/Rammandir/background3.webp",
    coupleCardPaper: "./assets/media/Jagannath/paper2.webp",
    divider: "./assets/media/punjabi/invite/divider.webp",
    flower1: "./assets/media/punjabi/invite/flower1.webp",
    flower2: "./assets/media/punjabi/invite/flower2.webp",
    flower3: "./assets/media/punjabi/invite/flower3.webp",
    scrollRoller: "./assets/media/Jagannath/role.webp",
    scrollPaper: "./assets/media/Jagannath/paper.webp",
    lamp: "./assets/media/punjabi/invite/lamp.webp",
    scratchFrame: "./assets/media/punjabi/invite/eraser.webp",
    saveCouple: "./assets/media/punjabi/invite/couple1.webp",
    saveGround: "./assets/media/punjabi/invite/ground1.webp",
    familyBg: "./assets/media/punjabi/invite/invitation-bg.webp",
    familyRoller: "./assets/media/punjabi/invite/roller.webp",
    familyPaper: "./assets/media/punjabi/invite/paper.webp",
    rsvpBg: "./assets/media/punjabi/invite/rsvp-bg.webp",
    rsvpCorner: "./assets/media/punjabi/invite/royalcorner.webp",
  },
};
