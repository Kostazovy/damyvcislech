// Mobilní menu
const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");

navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
});

nav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  })
);

// Kontaktní formulář
// Web je statický — pro produkci nastavte FORM_ENDPOINT na službu typu
// Formspree (https://formspree.io) a formulář se odešle přes fetch.
// Dokud endpoint není nastaven, zobrazí se pouze potvrzení (lokální režim).
const FORM_ENDPOINT = ""; // např. "https://formspree.io/f/xxxxxxxx"

const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  status.className = "form__status";
  status.textContent = "";

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const button = form.querySelector("button[type=submit]");
  button.disabled = true;
  button.textContent = "Odesílám…";

  try {
    if (FORM_ENDPOINT) {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("Odeslání selhalo");
    } else {
      // Lokální režim bez backendu — simulace odeslání
      await new Promise((r) => setTimeout(r, 600));
    }
    status.classList.add("is-success");
    status.textContent =
      "Děkujeme za zprávu! Ozveme se vám do 24 hodin.";
    form.reset();
  } catch (err) {
    status.classList.add("is-error");
    status.textContent =
      "Zprávu se nepodařilo odeslat. Zkuste to prosím znovu, nebo nám napište na info@damyvcislech.cz.";
  } finally {
    button.disabled = false;
    button.textContent = "Odeslat zprávu";
  }
});
