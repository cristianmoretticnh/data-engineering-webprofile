/* ==============================
   DATA ENGINEER GAMER - main.js
   ============================== */

/* --- Testi & contenuti (IT/EN) --- */
const text = {
  it: {
    title:
      "🧙‍♂️ Cristian<br/><small style='font-size: 0.6em; opacity: 0.8;'>Classe: Mago dei Dati</small>",
    titleSerious:
      "Cristian Moretti<br/><small style='font-size: 0.6em; opacity: 0.8;'>Data Engineer</small>",
    skillsTitle: "Skills",
    skillsTitleSerious: "Competenze Tecniche",
    projectsTitle: "Progetti",
    projectsTitleSerious: "Progetti Sviluppati",
    contactTitle: "Contatti",
    hobbiesTitle: "Hobby",
    hobbiesTitleSerious: "Interessi Personali",
    langBtn: "🇬🇧 English",
    contactInfo: `
      📧 <a href="mailto:cristian.moretti@external.cnhind.com">cristian.moretti@external.cnhind.com</a><br/>
      💼 <a href="https://www.linkedin.com/feed/?trk=sem-ga_campid.20677489327_asid.153452322614_crid.677545198980_kw.linkedin_d.c_tid.kwd-148086543_n.g_mt.e_geo.9198703" target="_blank">LinkedIn</a><br/>
      💻 <a href="https://github.com/cristianmoretticnh" target="_blank">GitHub</a>
    `,
    projects: [
      "<b>Custom Visual Power BI</b> – <ul><li>Download CSV da Databricks in tempo reale</li><li>Upload file su Databricks</li><li>Form dinamico per input utente</li></ul>",
      "<b>Doc Pilot</b> – Pipeline Databricks per documentazione automatica con AI.",
      "<b>Connettore Custom API</b> – Integrazione con API autenticate (supporto API Key).",
    ],
    hobbies: [
      "Gaming – Principalmente RPG e strategici. Il debug nella vita reale è già abbastanza frustrante! 🎮",
      "Anime – 海賊王に、俺はなる！(Kaizoku-Ō ni, ore wa naru!) – Diventerò il Re dei Pirati! – Monkey D. Luffy 👒🏴‍☠️",
      "Cibo – Pizza > Codice. Change my mind. 🍕 (Spoiler: non puoi)",
    ],
    hobbiesSerious: [
      "Lettura – Principalmente documentazione tecnica e manuali.",
      "Formazione continua – Corsi online e certificazioni professionali.",
      "Sport – Attività fisica regolare per mantenere un sano equilibrio vita-lavoro.",
    ],
    hobbiesTitle: "Hobby",
    hobbiesTitleSerious: "Interessi Personali",
    stats: [
      ["Pigrizia", "100 / 100"],
      ["Caffeina", "☕ MAX"],
      ["Bug Creati", "429 (Troppe richieste)"],
      ["Vibe Coding", "⭐⭐⭐⭐⭐"],
      ["Sonno", "❌ Non Trovato"],
      ["Meme/Giorno", "∞"],
    ],
    statsSerious: [
      ["Esperienza", "3+ anni"],
      ["Python", "Avanzato"],
      ["SQL", "Avanzato"],
      ["Databricks", "Avanzato"],
      ["Power BI", "Intermedio"],
      ["Azure", "Intermedio"],
    ],
    /* Label dei pulsanti */
    skills: {
      python: "Python",
      sql: "SQL",
      databricks: "Databricks",
      azure: "Azure",
      webapp: "Web App",
      powerbi: "Power BI",
    },
    /* Badge di ruolo (restano fuori dai pulsanti) */
    roles: {
      python: "🧙‍♂️ Mago",
      sql: "🧙‍♂️ Mago",
      databricks: "🧙‍♂️ Mago",
      azure: "🧪 Apprendista",
      webapp: "🧪 Apprendista",
      powerbi: "🧪 Apprendista",
    },
    /* Bullet point aggiornati dal CV */
    skillDescriptions: {
      python: [
        "ETL con Python per automazione processi",
        "Librerie: Pandas, PySpark, Requests",
        "Gestione REST API",
        "Integrazione con Databricks",
      ],
      sql: [
        "Query complesse e ottimizzate",
        "Viste/funzioni per reporting (Power BI)",
        "Modellazione dati per reporting",
      ],
      databricks: [
        "Sviluppo ETL (Python/SQL) su Azure Databricks",
        "Workflow Databricks (job orchestration)",
        "Integrazione con Power Automate e altri tool",
        "Notifiche (email, Teams webhooks)",
      ],
      azure: ["Azure Functions", "Blob Storage", "Data Factory"],
      webapp: [
        "HTML · CSS · JavaScript (livello intermedio)",
        "Interfacce Flask per tool interni",
        "Chiamate REST verso API interne",
      ],
      powerbi: [
        "Custom Visual (TypeScript + pbiviz, Azure Functions)",
        "Custom Connector (Power Query SDK)",
        "Connessioni Databricks/Oracle e setup",
      ],
    },
  },

  en: {
    title:
      "🧙‍♂️ Cristian<br/><small style='font-size: 0.6em; opacity: 0.8;'>Class: Data Mage</small>",
    titleSerious:
      "Cristian Moretti<br/><small style='font-size: 0.6em; opacity: 0.8;'>Data Engineer</small>",
    skillsTitle: "Skills",
    skillsTitleSerious: "Technical Skills",
    projectsTitle: "Projects",
    projectsTitleSerious: "Developed Projects",
    contactTitle: "Contacts",
    hobbiesTitle: "Hobbies",
    hobbiesTitleSerious: "Personal Interests",
    langBtn: "🇮🇹 Italiano",
    contactInfo: `
      📧 <a href="mailto:cristian.moretti@external.cnhind.com">cristian.moretti@external.cnhind.com</a><br/>
      💼 <a href="https://www.linkedin.com/feed/?trk=sem-ga_campid.20677489327_asid.153452322614_crid.677545198980_kw.linkedin_d.c_tid.kwd-148086543_n.g_mt.e_geo.9198703" target="_blank">LinkedIn</a><br/>
      💻 <a href="https://github.com/cristianmoretticnh" target="_blank">GitHub</a>
    `,
    projects: [
      "<b>Custom Visual Power BI</b> – <ul><li>Real-time CSV downloads from Databricks</li><li>File upload to Databricks</li><li>Dynamic form for user input</li></ul>",
      "<b>Doc Pilot</b> – Databricks pipeline for automated AI documentation.",
      "<b>Custom API Connector</b> – Integration with authenticated APIs (API Key support).",
    ],
    hobbies: [
      "Gaming – Mostly RPGs and strategy games. Real-life debugging is frustrating enough! 🎮",
      "Anime – 海賊王に、俺はなる！(Kaizoku-Ō ni, ore wa naru!) – I'm gonna be King of the Pirates! – Monkey D. Luffy 👒🏴‍☠️",
      "Food – Pizza > Code. Change my mind. 🍕 (Spoiler: you can't)",
    ],
    hobbiesSerious: [
      "Reading – Mainly technical documentation and manuals.",
      "Continuous learning – Online courses and professional certifications.",
      "Sports – Regular physical activity to maintain a healthy work-life balance.",
    ],
    hobbiesTitle: "Hobbies",
    hobbiesTitleSerious: "Personal Interests",
    stats: [
      ["Laziness", "100 / 100"],
      ["Caffeine", "☕ MAX"],
      ["Bugs Created", "429 (Too many requests)"],
      ["Vibe Coding", "⭐⭐⭐⭐⭐"],
      ["Sleep", "❌ Not Found"],
      ["Memes/Day", "∞"],
    ],
    statsSerious: [
      ["Experience", "3+ years"],
      ["Python", "Advanced"],
      ["SQL", "Advanced"],
      ["Databricks", "Advanced"],
      ["Power BI", "Intermediate"],
      ["Azure", "Intermediate"],
    ],
    skills: {
      python: "Python",
      sql: "SQL",
      databricks: "Databricks",
      azure: "Azure",
      webapp: "Web App",
      powerbi: "Power BI",
    },
    roles: {
      python: "🧙‍♂️ Wizard",
      sql: "🧙‍♂️ Wizard",
      databricks: "🧙‍♂️ Wizard",
      azure: "🧪 Apprentice",
      webapp: "🧪 Apprentice",
      powerbi: "🧪 Apprentice",
    },
    skillDescriptions: {
      python: [
        "ETL scripting with Python",
        "Libraries: Pandas, PySpark, Requests",
        "REST API handling",
        "Databricks integration",
      ],
      sql: [
        "Complex, optimized queries",
        "Views/functions for reporting (Power BI)",
        "Data modeling for reporting",
      ],
      databricks: [
        "ETL development (Python/SQL) on Azure Databricks",
        "Databricks workflows (job orchestration)",
        "Integration with Power Automate & other tools",
        "Notifications (email, Teams webhooks)",
      ],
      azure: ["Azure Functions", "Blob Storage", "Data Factory"],
      webapp: [
        "HTML · CSS · JavaScript (intermediate)",
        "Flask-based UIs for internal tools",
        "REST calls to internal APIs",
      ],
      powerbi: [
        "Custom Visuals (TypeScript + pbiviz, Azure Functions)",
        "Custom Connectors (Power Query SDK)",
        "Databricks/Oracle connection setup",
      ],
    },
  },
};

/* --- Stato lingua --- */
let currentLang = "it";
let isSeriousMode = false;

/* --- DOM --- */
const btnLang = document.getElementById("toggleLang");
const btnEmergency = document.getElementById("emergencyBtn");
const title = document.getElementById("title");
const skillsTitle = document.getElementById("skillsTitle");
const projectsTitle = document.getElementById("projectsTitle");
const hobbiesTitle = document.getElementById("hobbiesTitle");
const contactTitle = document.getElementById("contactTitle");
const contactInfo = document.getElementById("contactInfo");
const techStats = document.getElementById("techStats");

/* --- Funzioni --- */
function updateLanguage() {
  const lang = text[currentLang];

  // Usa contenuti diversi in base alla modalità
  title.innerHTML = isSeriousMode ? lang.titleSerious : lang.title;
  skillsTitle.textContent = isSeriousMode
    ? lang.skillsTitleSerious
    : lang.skillsTitle;
  projectsTitle.textContent = isSeriousMode
    ? lang.projectsTitleSerious
    : lang.projectsTitle;
  hobbiesTitle.textContent = isSeriousMode
    ? lang.hobbiesTitleSerious
    : lang.hobbiesTitle;
  contactTitle.textContent = lang.contactTitle;
  btnLang.textContent = lang.langBtn;
  contactInfo.innerHTML = lang.contactInfo;

  // Aggiorna le stats
  const statEls = techStats.querySelectorAll(".stat");
  const statsToShow = isSeriousMode ? lang.statsSerious : lang.stats;
  statsToShow.forEach((stat, i) => {
    if (statEls[i]) {
      const value = stat[1];
      // Se il valore contiene ∞, aggiungi lo stile speciale
      if (value === "∞") {
        statEls[
          i
        ].innerHTML = `<span>${stat[0]}</span><span style="font-size: 2rem !important; line-height: 0.8 !important; display: inline-block;">${value}</span>`;
      } else {
        statEls[i].innerHTML = `<span>${stat[0]}</span><span>${value}</span>`;
      }
    }
  });

  const skillEls = document.querySelectorAll(".skill");
  Object.keys(lang.skills).forEach((key, i) => {
    skillEls[
      i
    ].innerHTML = `${lang.skills[key]} <span class="role-tag">${lang.roles[key]}</span>`;
    skillEls[i].setAttribute("data-skill", key);
  });

  // Aggiorna i progetti
  const projectButtons = document.querySelectorAll(".project-button");
  const projectDetails = document.querySelectorAll(".project-details");
  lang.projects.forEach((project, i) => {
    if (projectButtons[i]) {
      // Estrai il titolo del progetto (prima del –)
      const title = project
        .split("–")[0]
        .replace(/<\/?b>/g, "")
        .trim();
      projectButtons[i].textContent = title;
    }
    if (projectDetails[i]) {
      // Estrai la descrizione (dopo il –)
      const description = project.split("–")[1]?.trim() || "";
      projectDetails[i].innerHTML = description;
    }
  });

  // Aggiorna gli hobby
  const hobbyButtons = document.querySelectorAll(".hobby-button");
  const hobbyDetails = document.querySelectorAll(".hobby-details");
  const hobbiesToShow = isSeriousMode ? lang.hobbiesSerious : lang.hobbies;
  hobbiesToShow.forEach((hobby, i) => {
    if (hobbyButtons[i]) {
      const title = hobby.split("–")[0].trim();
      hobbyButtons[i].textContent = title;
    }
    if (hobbyDetails[i]) {
      // Prendi tutto dopo il primo "–"
      const parts = hobby.split("–");
      const description = parts.slice(1).join("–").trim();
      hobbyDetails[i].innerHTML = description;
    }
  });

  // Aggiorna il testo del bottone di emergenza
  if (isSeriousMode) {
    btnEmergency.textContent =
      currentLang === "it"
        ? "😎 Torna alla versione divertente!"
        : "😎 Back to fun version!";
  } else {
    btnEmergency.textContent =
      currentLang === "it"
        ? "🚨 EMERGENZA: Versione Professionale!"
        : "🚨 EMERGENCY: Professional Version!";
  }
}

btnLang.addEventListener("click", () => {
  currentLang = currentLang === "it" ? "en" : "it";
  updateLanguage();
});

btnEmergency.addEventListener("click", () => {
  isSeriousMode = !isSeriousMode;
  document.body.classList.toggle("serious-mode");
  updateLanguage();
});

/* --- Gestione click sulle skills --- */
document.addEventListener("click", (e) => {
  if (e.target.closest(".skill")) {
    const skillEl = e.target.closest(".skill");
    const key = skillEl.getAttribute("data-skill");
    const detailsEl = skillEl.nextElementSibling;

    if (detailsEl && detailsEl.classList.contains("skill-details")) {
      if (detailsEl.style.display === "block") {
        detailsEl.style.display = "none";
      } else {
        // Chiudi tutti gli altri dettagli aperti
        document.querySelectorAll(".skill-details").forEach((el) => {
          el.style.display = "none";
        });
        renderSkillDetails(detailsEl, key);
        detailsEl.style.display = "block";
      }
    }
  }

  // Gestione click sui progetti
  if (e.target.classList.contains("project-button")) {
    const detailsEl = e.target.nextElementSibling;
    if (detailsEl && detailsEl.classList.contains("project-details")) {
      if (detailsEl.style.display === "block") {
        detailsEl.style.display = "none";
      } else {
        // Chiudi tutti gli altri dettagli aperti
        document.querySelectorAll(".project-details").forEach((el) => {
          el.style.display = "none";
        });
        detailsEl.style.display = "block";
      }
    }
  }

  // Gestione click sugli hobby
  if (e.target.classList.contains("hobby-button")) {
    const detailsEl = e.target.nextElementSibling;
    if (detailsEl && detailsEl.classList.contains("hobby-details")) {
      if (detailsEl.style.display === "block") {
        detailsEl.style.display = "none";
      } else {
        // Chiudi tutti gli altri dettagli aperti
        document.querySelectorAll(".hobby-details").forEach((el) => {
          el.style.display = "none";
        });
        detailsEl.style.display = "block";
      }
    }
  }
});

function renderSkillDetails(detailsEl, key) {
  const lang = text[currentLang];
  const items = lang.skillDescriptions[key]
    .map((x) => `<li>${x}</li>`)
    .join("");
  detailsEl.innerHTML = `<b>${lang.skills[key]} (${lang.roles[key]}):</b><ul>${items}</ul>`;
}

/* --- Init --- */
updateLanguage();
