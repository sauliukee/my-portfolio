import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      nav: { home: "Home", projects: "Projects", contact: "Contact" },
      landing: {
        hello: "Hello, I'm",
        role: "IT Specialist | Web Development | Systems & Automation"

,
        // 💡 pakeistas sakinys
        oneLiner: "I am an Information Technology student with hands-on experience in web development, databases, and system automation, passionate about building efficient and reliable IT solutions.",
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
        role: "Pradedančioji IT specialistė | Web kūrimas | Sistemos ir automatizavimas",
        // 💡 pakeistas sakinys
        oneLiner: "Esu IT studentė, turinti praktikos web kūrime, duomenų bazių valdyme ir sistemų automatizavimo srityse,  siekianti spręsti IT problemas ir kurti. ",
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
