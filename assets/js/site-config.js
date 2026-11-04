/* =====================================================================
   GLORY GROUP HOME INC. — CENTRAL SITE SETTINGS
   ---------------------------------------------------------------------
   This is the ONE file to edit when availability or contact details
   change. Every page (the website and the Case Manager Information
   Sheet) reads its openings, referral status, phone, email and address
   from here.

   Examples:
     vacancies: 3   ->  "3 Openings"
     vacancies: 2   ->  "2 Openings"
     vacancies: 1   ->  "1 Opening"
     vacancies: 0   ->  "No Current Openings"
   ===================================================================== */

window.GLORY_SITE = {
  /* ---------- Availability ---------- */
  vacancies: 3,
  acceptingReferrals: true,

  /* ---------- Business & contact ---------- */
  businessName: "Glory Group Home Inc.",
  service: "Adult 24-Hour Residential Services",
  phone: "503-573-7272",
  email: "glorygh2023@gmail.com",
  address: {
    street: "9437 NE Blue Heron Ct",
    city: "Portland",
    state: "OR",
    zip: "97211",
  },

  /* ---------- Home ---------- */
  residentCapacity: 3, // total residents the home is designed for

  /* ---------- Website address ----------
     Used for the QR code on the Case Manager Information Sheet.
     Update this when the site is published on its final domain.        */
  websiteUrl: "https://alem-medtracker.github.io/AGH-med-tracker2/",

  /* ---------- Referral inquiry form ----------
     Leave empty ("") and the form opens a pre-filled email to the
     address above. To receive submissions directly, paste the endpoint
     from a form service (for example a Formspree form URL) here.       */
  formEndpoint: "",

  /* ---------- Section pictures ----------
     Pictures in the Support, Transportation, Neighborhood and Activities
     sections. They currently show illustrations. To use a real photo,
     put it in assets/img/gallery/, then change "src" to its file name,
     update "alt" to describe it, and set "caption" to "" (or your own
     caption). Set "src" to "" to show a "Photo coming soon" space.      */
  sectionPhotos: {
    support: {
      src: "assets/img/illustrations/cooking-together.svg",
      alt: "Illustration of adults cooking a meal together in a home kitchen",
      caption: "Illustration",
    },
    transportation: {
      src: "assets/img/illustrations/heading-out.svg",
      alt: "Illustration of adults heading out together in a van for a community outing",
      caption: "Illustration",
    },
    neighborhood: {
      src: "assets/img/illustrations/neighborhood-walk.svg",
      alt: "Illustration of neighbors walking together on a tree-lined residential street",
      caption: "Illustration",
    },
    activities: {
      src: "assets/img/illustrations/art-and-games.svg",
      alt: "Illustration of adults enjoying an afternoon of art and board games together",
      caption: "Illustration",
    },
  },

  /* ---------- Photo gallery ----------
     Add real photos of the home to assets/img/gallery/ and set "src"
     below (e.g. "assets/img/gallery/living-room.jpg"). Rooms without a
     photo display a tidy "photo coming soon" space, or are hidden when
     showEmptyGallerySlots is false.                                     */
  showEmptyGallerySlots: true,
  gallery: [
    { id: "exterior", label: "Exterior", src: "assets/img/home/exterior-1600.jpg", alt: "Front exterior of Glory Group Home Inc., a single-family home in Northeast Portland, Oregon" },
    { id: "living-room", label: "Living Room", src: "", alt: "Living room at Glory Group Home Inc." },
    { id: "kitchen", label: "Kitchen", src: "", alt: "Kitchen at Glory Group Home Inc." },
    { id: "dining", label: "Dining Area", src: "", alt: "Dining area at Glory Group Home Inc." },
    { id: "bedroom-1", label: "Bedroom 1", src: "", alt: "Resident bedroom at Glory Group Home Inc." },
    { id: "bedroom-2", label: "Bedroom 2", src: "", alt: "Resident bedroom at Glory Group Home Inc." },
    { id: "bedroom-3", label: "Bedroom 3", src: "", alt: "Resident bedroom at Glory Group Home Inc." },
    { id: "bathroom", label: "Bathroom", src: "", alt: "Bathroom at Glory Group Home Inc." },
    { id: "outdoor", label: "Outdoor Space", src: "", alt: "Outdoor space at Glory Group Home Inc." },
    { id: "neighborhood", label: "Neighborhood", src: "", alt: "The residential neighborhood around Glory Group Home Inc." },
  ],
};
