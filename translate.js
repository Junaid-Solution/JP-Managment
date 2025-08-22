let savedLang = localStorage.getItem("language") || "en";

// Detect current page
let page = window.location.pathname;

// Default: Home page
let fileName = "translation.json";

// --- Manual mapping (your existing work – stays as is)
if (page.includes("about-us")) {
  fileName = "about.json";
} else if (page.includes("JP-Elite")) {
  fileName = "jpElite.json";
} else if (page.includes("JP-Premium")) {
  fileName = "jpPremium.json";
} else if (page.includes("JP-Starter")) {
  fileName = "jpStarter.json";
} else if (page.includes("JP-Switch")) {
  fileName = "jpSwitch.json";
} else if (page.includes("case-studies")) {
  fileName = "caseStudies.json";
} else if (page.includes("contact")) {
  fileName = "contact.json";
} else if (page.includes("imprint")) {
  fileName = "imprint.json";
} else {
  // --- ✅ Dynamic fallback (for any new page)
  if (!page.endsWith("/") && !page.endsWith("index.html")) {
    let rawName = page.split("/").pop().replace(".html", "");
    fileName = rawName.toLowerCase() + ".json";
  }
}

// ✅ Fix relative path (root vs. subfolder)
let basePath = page.endsWith("index.html") || page === "/" 
  ? "./locales/" 
  : "../locales/";

i18next
  .use(i18nextHttpBackend)
  .init({
    lng: savedLang,
    fallbackLng: "en",
    backend: {
      loadPath: basePath + "{{lng}}/" + fileName
    }
  }, function(err, t) {
    updateContent();
  });

// Function to update content
function updateContent() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.innerHTML = i18next.t(el.getAttribute("data-i18n"));
  });
}

// Handle language switch
document.querySelectorAll("[data-lang]").forEach(el => {
  el.addEventListener("click", function(e) {
    e.preventDefault();
    let lang = this.getAttribute("data-lang");
    i18next.changeLanguage(lang, () => {
      updateContent();
      localStorage.setItem("language", lang); 
    });
  });
});
