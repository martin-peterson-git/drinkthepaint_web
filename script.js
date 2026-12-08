// Menyknappen: visar och döljer menyn i mobilen
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("nav");

menuButton.addEventListener("click", function () {
  nav.classList.toggle("open");

  const isOpen = nav.classList.contains("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

// Anmälan: kontrollera fälten innan anmälan skickas
const form = document.querySelector("#signup-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const dateInput = document.querySelector("#date");
const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const dateError = document.querySelector("#date-error");
const confirmation = document.querySelector("#confirmation");
const messageInput = document.querySelector("#message");
const messageError = document.querySelector("#message-error");
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let allOk = true;

    // Name: visa felmeddelandet när det är tomt
    if (nameInput.value.trim() === "") {
      nameError.classList.remove("hidden");
      allOk = false;
    } else {
      nameError.classList.add("hidden");
    }

    // Email: använder webbläsarens email-validering, visa felmeddelandet när det är tomt
    if (emailInput.validity.valid) {
      emailError.classList.add("hidden");
    } else {
      emailError.classList.remove("hidden");
      allOk = false;
    }

    // Datum: visa felmeddelandet när det är tomt
    if (dateInput.value === "") {
      dateError.classList.remove("hidden");
      allOk = false;
    } else {
      dateError.classList.add("hidden");
    }

    // Meddelande: visa felmeddelandet när det är tomt
    if (messageInput.value.trim() === "") {
      messageError.classList.remove("hidden");
      allOk = false;
    } else {
      messageError.classList.add("hidden");
    }

    if (allOk) {
      confirmation.textContent =
        "Thanks " +
        nameInput.value.trim() +
        "! I've received your message. I'll get back to you at " +
        emailInput.value +
        ".";
      confirmation.classList.remove("hidden");
      form.reset();
    } else {
      confirmation.classList.add("hidden");
    }
  });
}
