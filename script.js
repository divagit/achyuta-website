document.addEventListener("DOMContentLoaded", () => {
  const quoteForm = document.getElementById("quoteForm");
  const notesField = document.getElementById("notes");
  const formMessage = document.getElementById("formMessage");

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
        "Hello Achyuta UPVC Team, I would like a quote:",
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
