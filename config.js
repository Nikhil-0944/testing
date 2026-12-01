// ✏️ Edit ONLY this file to personalise the invitation.
window.INVITE = {
  groomName: "[GROOM_NAME]",
  brideName: "[BRIDE_NAME]",
  engagementDate: "[ENGAGEMENT_DATE]",   // display text, e.g. "Saturday, 14 February 2027"
  engagementDay: "[ENGAGEMENT_DAY]",
  engagementTime: "[ENGAGEMENT_TIME]",   // display text, e.g. "11:00 AM"
  venueName: "[VENUE_NAME]",
  venueAddress: "[VENUE_ADDRESS]",
  googleMapsLink: "[GOOGLE_MAPS_LINK]",  // if left as placeholder, a Maps search of venue + address is used
  groomFamily: "[GROOM_FAMILY]",         // use \n for line breaks
  brideFamily: "[BRIDE_FAMILY]",

  // Countdown target. ISO 8601 WITH timezone offset so it is correct for every visitor,
  // e.g. India: "2027-02-14T11:00:00+05:30". Leave "" to show dashes.
  countdownISO: "",

  music: "assets/audio/background-music.mp3", // use original / licensed music only
  photos: [
    { src: "assets/images/memory-1.webp", alt: "The couple together, photograph one" },
    { src: "assets/images/memory-2.webp", alt: "The couple together, photograph two" },
    { src: "assets/images/memory-3.webp", alt: "The couple together, photograph three" }
  ]
};
