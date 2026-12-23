export const WHATSAPP = "918764688636";
export const wa = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

export const NAV = [["services", "Services"], ["work", "Work"], ["process", "Process"], ["pricing", "Pricing"], ["faq", "FAQ"], ["contact", "Contact"]];

export const SERVICES = [
  ["Business", "Show your services, location and contact details."],
  ["E-commerce", "Sell products with a catalogue and cart."],
  ["Gaming", "Team rosters, tournaments and community pages."],
  ["Portfolio", "Present your work to clients."],
  ["Educational", "Courses, notices and admissions."],
  ["Blog", "Articles with a clean reading layout."],
  ["Landing page", "One focused page for one goal."],
  ["Web application", "Logins, dashboards and custom tools."]
];

export const WORK = [
  { name: "Squad Arena", type: "Gaming", text: "Esports team concept with roster and match schedule.", a: "#2f6bff", b: "#8b3dff" },
  { name: "Desi Threads", type: "E-commerce", text: "Clothing store concept with a product grid.", a: "#00b3a4", b: "#2f6bff" },
  { name: "Gyan Vidyalaya", type: "Education", text: "School concept with notices and admission enquiry.", a: "#8b3dff", b: "#e0479e" }
];

export const STEPS = [
  ["Share your idea", "Tell us the pages, features and budget."],
  ["Get a quotation", "We confirm price and timeline."],
  ["We build", "Design and development start after approval."],
  ["Launch", "You review it, then it goes live."]
];

// Sample prices: अपनी असली rates डालें
export const PLANS = [
  ["Starter", "₹2,999+", ["1 page", "Mobile responsive", "WhatsApp button"]],
  ["Business", "₹7,999+", ["Up to 6 pages", "Contact form", "Basic SEO"]],
  ["Custom", "₹19,999+", ["Store or web app", "Database and login", "Admin panel"]]
];

export const FAQ = [
  ["How long does a website take?", "It depends on size. Your quotation states the timeline."],
  ["Is it built automatically by AI?", "No. We review and build every project, using AI tools to help."],
  ["Are domain and hosting included?", "They are listed separately in your quotation."]
];
