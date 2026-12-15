/**
 * PMBP data-source settings.
 *
 * Events and SDGs are loaded from Christian Hospital Taxila (chtaxila) so that
 * anything added on the Taxila site shows up here automatically.
 *
 * HOW TO CONNECT:
 *   1. Set the two URLs below to the JSON endpoints of the chtaxila site/API,
 *      e.g. "https://www.chtaxila.org/api/events".
 *   2. The chtaxila server must allow this site's domain via CORS
 *      (header: Access-Control-Allow-Origin: https://your-pmbp-domain).
 *   3. If the endpoint uses different field names, map them in `fieldMap`.
 *
 * If the remote request fails (or the URL is left empty), the site falls back
 * to data/events.json and data/sdgs.json, and finally to built-in sample data.
 */
window.PMBP_CONFIG = {
  eventsUrl: "",   // e.g. "https://www.chtaxila.org/api/events"
  sdgsUrl: "",     // e.g. "https://www.chtaxila.org/api/sdgs"

  localEventsUrl: "data/events.json",
  localSdgsUrl: "data/sdgs.json",

  requestTimeoutMs: 8000,
  maxEvents: 9,           // how many events to show
  autoRefreshMinutes: 10, // re-fetch while the page is open (0 = off)
  slideDurationMs: 6500,  // home page slider: time per slide

  // Map the API's field names to the ones this site uses.
  // Each entry lists candidate keys; the first one found is used.
  fieldMap: {
    event: {
      title: ["title", "name", "event_title"],
      date: ["date", "start_date", "event_date", "startDate", "created_at"],
      location: ["location", "venue", "place"],
      description: ["description", "summary", "excerpt", "body", "content"],
      image: ["image", "image_url", "thumbnail", "photo", "cover"],
      link: ["link", "url", "permalink", "slug"],
      hospital: ["hospital", "source", "organization"]
    },
    sdg: {
      number: ["number", "goal", "sdg", "id"],
      title: ["title", "name"],
      description: ["description", "summary", "details", "body"],
      color: ["color", "colour"]
    }
  },

  // Base URL used to turn relative image/link paths from the API into full URLs.
  remoteBaseUrl: "" // e.g. "https://www.chtaxila.org/"
};
