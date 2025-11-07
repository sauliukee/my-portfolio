import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      nav: { home: "Home", projects: "Projects", contact: "Contact" },
      landing: {
        hello: "Hello, I'm",
        role: "Entry-Level Frontend / Web Developer",
        // 💡 pakeistas sakinys
        oneLiner: "I'm inspired by creating beautiful, clear designs where technology meets creativity.",
        viewProjects: "View Projects",
        contactMe: "Contact Me",
        // 💡 pridėtas CV mygtukas
        ctaCV: "Download CV"
      },
      projects: { title: "Featured Projects" },
      contact: {
        title: "Contact Me",
        name: "Your Name",
        email: "Email",
        message: "Message",
        send: "Send Message",
        success: "Message sent! I’ll reply soon.",
        fail: "Something went wrong. Please try again.",
      },
    },
  },
  lt: {
    translation: {
      nav: { home: "Pradžia", projects: "Projektai", contact: "Kontaktai" },
      landing: {
        hello: "Sveiki, aš",
        role: "Pradedančioji Frontend / Web programuotoja",
        // 💡 pakeistas sakinys
        oneLiner: "Mane įkvepia kurti gražius ir aiškius dizainus, kuriuose technologijos susitinka su kūrybiškumu.",
        viewProjects: "Peržiūrėti projektus",
        contactMe: "Susisiekti",
        // 💡 pridėtas CV mygtukas
        ctaCV: "Atsisiųsti CV"
      },
      projects: { title: "Išskirtiniai projektai" },
      contact: {
        title: "Susisiekite",
        name: "Jūsų vardas",
        email: "El. paštas",
        message: "Žinutė",
        send: "Siųsti žinutę",
        success: "Žinutė išsiųsta! Greitai atrašysiu.",
        fail: "Įvyko klaida. Bandykite dar kartą.",
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "lt",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
