document.addEventListener("DOMContentLoaded", () => {
  const modal = document.querySelector("#newsletter-modal");
  const open = document.querySelector("#open-modal");
  const close = document.querySelector("#close-modal");
  const form = document.querySelector("#newsletter-form");
  const email = document.querySelector("#newsletter-email");
  const error = document.querySelector("#email-error");
  let previousFocus = null;
  if (!modal || !open || !close || !form || !email || !error) return;

  const show = () => {
    previousFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    email.focus();
  };
  const hide = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    previousFocus?.focus();
  };
  open.addEventListener("click", show);
  close.addEventListener("click", hide);
  modal.addEventListener("click", (event) => { if (event.target === modal) hide(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && !modal.hidden) hide(); });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!email.checkValidity()) {
      error.textContent = "Introduz um endereço de e-mail válido.";
      email.setAttribute("aria-invalid", "true");
      email.reportValidity();
      return;
    }
    error.textContent = "Endereço validado neste navegador. A loja ainda não está ligada a um serviço de subscrição.";
    email.removeAttribute("aria-invalid");
  });
  email.addEventListener("input", () => { error.textContent = ""; email.removeAttribute("aria-invalid"); });
});