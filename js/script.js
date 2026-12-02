document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const status = document.getElementById("form-status");
  form.addEventListener("submit", event => {
    if (!form.reportValidity()) { event.preventDefault(); return; }
    if (form.action.includes("FORM_ID")) {
      event.preventDefault();
      status.textContent = "Configurá tu identificador de Formspree para habilitar el envío.";
      status.setAttribute("role", "alert");
      return;
    }
    status.textContent = "Enviando mensaje…";
    status.setAttribute("role", "status");
  });
});
