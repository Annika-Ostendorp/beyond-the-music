
const recordId = document.body.dataset.recordId;

// passenden Datensatz von API anfordern --> wie bei app.js --> Daten vom Server laden
async function loadRecord(recordId) {
    try {
        const response = await fetch(`/api/records/${recordId}`);

        if (response.status === 404) {
            throw new Error("NOT_FOUND");
        }

        if (!response.ok) {
            throw new Error(`Server responded with status ${response.status}`);
        }
        const data = await response.json();
        renderRecord(data);
        return data;
    } catch (error) {
        console.error("Could not load record:", error);

        const errorMessage = document.querySelector("#record-error");
        
        if (error.message === "NOT_FOUND") {
            errorMessage.textContent = "Record not found.";
        } else {
            errorMessage.textContent = "Server- or network error. Please try again later.";
        }
        
        errorMessage.hidden = false;

        // Seiteninhalte dann auch ausblenden, wenn Record nicht gefunden
        const mainElements = document.querySelectorAll("main > *"); //alle direkten Kinderelemente von main auswählen

        mainElements.forEach((element) => {
            if (element.id !== "record-error") {
                element.hidden = true;
            }
        });
    }
}
loadRecord(recordId);

function renderRecord(record) { // damit Künstlernamen im HTML anzeigen
    const coverElement = document.querySelector("#record-cover");
    coverElement.src = record.coverImage;
    coverElement.alt = record.coverAlt;

    const titleMainElement = document.querySelector("#record-title-main");
    const titleEmphasisElement = document.querySelector("#record-title-emphasis");

    if (titleMainElement && titleEmphasisElement) { // die beiden Elemente nur auf RAYE Seite
        const words = record.title.split(" ");

        titleMainElement.textContent = words.slice(0,3).join(" ");
        titleEmphasisElement.textContent = words.slice(-2).join(" ");
    }

    const titleElement = document.querySelector("#paracosm-title");
    if (titleElement) { // weil RAYE Seite kein Element mit ID paracosm-title hat
        titleElement.textContent = record.title;
    }
    
    const artistElement = document.querySelector("#record-artist"); // HTML-Element finden auf Detailseiten --> Artist-ID
    artistElement.textContent = record.artist;

    const releaseTypeElement = document.querySelector("#record-release-type");
    releaseTypeElement.textContent = record.releaseType;

    const releaseDateElement = document.querySelector("#record-release-date");
    const releaseDate = new Date(record.releaseDate); // JS-Funktion kann Datumsstring aus API in Date-Objekt umwandeln

    releaseDateElement.textContent = releaseDate.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long", // damit Monat ausgeschrieben wird 
        year: "numeric"
    });

    const scopeElement = document.querySelector("#record-scope");
    scopeElement.textContent = `${record.trackCount} tracks`;

    const musicalStyleElement = document.querySelector("#record-musical-style");
    record.genres.forEach((genre) => {
        const genreElement = document.createElement("dd");
        genreElement.textContent = genre;

        musicalStyleElement.append(genreElement);
    });

    const collaboratorsElement = document.querySelector("#record-collaborators");
    if (collaboratorsElement) { // bei Absolutely Album z.B. keine Collaborator
        record.collaborators.forEach((collaborator) => {
            const collaboratorElement = document.createElement("dd");
            collaboratorElement.textContent = collaborator;

            collaboratorsElement.append(collaboratorElement);
        });
    }
}