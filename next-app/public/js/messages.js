
const messagesStatus = document.querySelector("#messages-status");
const messagesList = document.querySelector("#messages-list");
const showMoreButton = document.querySelector("#show-more-messages");

async function loadMessages() {
    try {
        const response = await fetch("/api/messages");

        if (!response.ok) {
            throw new Error(`Server responded with status ${response.status}`);
        }
        const messages = await response.json();
        messages.reverse(); // neueste Nachrichten sollen oben stehen

        if (messages.length === 0) {
            messagesStatus.textContent = "No messages yet.";
            return; // keine Nachrichten vorhanden --> gesamte Funktion kann enden
        }

        const pageSize = 6;
        let visibleCount = 6; // zunächst nur 6 messages anzeigen

        function appendMessages(entries) {
            for (const message of entries) {
                const card = document.createElement("article");
                card.classList.add("message-card"); // damit erhält jedes erzeugte article Klasse message-card --> praktisch für CSS
                
                card.dataset.topic = message.topic || "general";

                const nameHeading = document.createElement("h3");
                nameHeading.textContent = message.name;
                card.appendChild(nameHeading);

                const topicParagraph = document.createElement("p");
                topicParagraph.textContent = message.topic || "General"; // weil topic ja optional ist
                card.appendChild(topicParagraph);

                const messageParagraph = document.createElement("p");
                messageParagraph.textContent = message.message;
                card.appendChild(messageParagraph);

                messagesList.appendChild(card);
            }
        }

        appendMessages(messages.slice(0, visibleCount)); // zunächst nur die ersten 6 Messages anzeigen

        showMoreButton.hidden = messages.length <= visibleCount; // Button muss nicht angezeigt werden, wenn weniger oder genau 6 Nachrichten nur da sind

        showMoreButton.addEventListener("click", () => {
            const nextMessages = messages.slice(visibleCount, visibleCount + pageSize); // nächste 6 Nachrichten anzeigen
            appendMessages(nextMessages);

            visibleCount += nextMessages.length;
            showMoreButton.hidden = visibleCount >= messages.length;
        });

        messagesStatus.textContent = ""; // wenn Nachrichten vorhanden, soll "Loading messages..." verschwinden

    } catch (error) {
        console.error("Could not load messages:", error);
        messagesStatus.textContent = "Could not load messages. Please try again.";
    }
}
loadMessages();