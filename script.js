document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const quoteForm = document.getElementById("quoteForm");
  const notesField = document.getElementById("notes");
  const formMessage = document.getElementById("formMessage");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "✕" : "☰";
    });
  }

  const params = new URLSearchParams(window.location.search);
  const visualizerConfig = params.get("config");

  if (visualizerConfig && notesField) {
    notesField.value = `Visualizer Selection: ${visualizerConfig}\n`;
  }

  if (quoteForm) {
    quoteForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const location = document.getElementById("location").value.trim();
      const projectType = document.getElementById("projectType").value;
      const category = document.getElementById("category").value;
      const notes = notesField.value.trim();

      if (!name || !phone || !location) {
        formMessage.textContent = "Please fill in your name, phone number, and location.";
        return;
      }

      const whatsappNumber = "919642625857";
      const messageLines = [
        "Hello Achyuta uPVC Team, I would like a quote:",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Location: ${location}`,
        `Project Type: ${projectType}`,
        `Category: ${category}`,
        notes ? `Details: ${notes}` : ""
      ].filter(Boolean);

      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(messageLines.join("\n"))}`;

      formMessage.textContent = "Opening WhatsApp with your quote request...";
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      quoteForm.reset();
    });
  }
});
