const contactForm = document.querySelector(".contact-form");
const contactStatus = document.querySelector("#contact-status");
const submitButton = contactForm.querySelector('button[type="submit"]');

contactForm.addEventListener("submit", async (event) => { // auf Absenden reagieren; async, damit await verwenden kann --> asynchrone Anfrage
    event.preventDefault(); // normales Absenden & Neuladen der Seite verhindern --> immer ausführen, unabhängig davon, ob beim API-Aufruf Fehler kommt

    contactStatus.textContent = ""; // damit dann bei 2. Sendevorgang nicht immer noch diesselbe Erfolgs-/Fehlermeldung vom 1. Mal angezeigt wird
    submitButton.disabled = true;

    try {        
        const formData = new FormData(contactForm);
        const name = formData.get("name");
        const email = formData.get("email");
        const topic = formData.get("topic");
        const message = formData.get("message");

        const contactMessage = {name, email, topic, message};

        const response = await fetch('/api/messages', {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(contactMessage)}); // POST, da Nachricht ja absenden, mit stringify Objekt als JSON-Text übertragen

        if (!response.ok) {
            throw new Error(`Server responded with status ${response.status}`);
        }

        contactStatus.textContent = "Your note has been saved. Thank you for sharing!";
        contactForm.reset(); // damit nach Absenden Kontaktformular geleert wird

    } catch (error) {
        console.error("Could not send message:", error);
        contactStatus.textContent = "Your note could not be sent. Please try again.";
    } finally {
        submitButton.disabled = false;
    }
});
