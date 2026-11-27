
export type ContactMessage = {
    name: string;
    email: string;
    topic?: string;
    message: string; 
};

const messages: ContactMessage[] = [];

export async function GET(): Promise<Response> { 
    const publicMessages = messages.map(({name, topic, message}) => ({ // darf nicht Email senden -> soll privat bleiben, da sonst jeder in Netzwerktab Emails rauslesen könnte
        name, 
        topic,
        message,
    }));

    return Response.json(publicMessages);
}

export async function POST(request: Request): Promise<Response> {
    try {
        const data = await request.json();

        if (data === null || typeof data !== "object" || Array.isArray(data)) { // null --> gar keine Objektdaten gesendet? oder sind Daten kein Objekt? (also reiner String oder Zahl würde abgelehnt werden)
            return Response.json({ "error": "Invalid message data."}, { status: 400 });
        }

        if (typeof data.name !== "string" || data.name.trim() === "") { // typeof wie type() in Python; Name muss vom Typ string sein, und darf nicht leer sein oder nur aus Leerzeichen bestehen
            return Response.json({ "error": "Name is required."}, { status: 400 });
        } 

        if (typeof data.email !== "string" || data.email.trim() === "") { 
            return Response.json({ "error": "Email is required."}, { status: 400 });
        }
        
        const mailParts = data.email.trim().split("@");

        if (mailParts.length !== 2 || mailParts[0] === "" || mailParts[1] === "") { // wenn Mail bei @ geplittet dann 2 Teile! ->  vor dem @ etwas und danach muss etwas stehen
            return Response.json({"error": "Invalid email address."}, { status: 400 });
        }

        const topics = ["correction", "suggestion", "feedback", "other"];

        if (data.topic !== undefined && data.topic !== "") { // wenn Feld fehlt oder kein Topic ausgewählt wurde
            if (typeof data.topic !== "string" || !topics.includes(data.topic)) { // wenn kein String ODER Wert nicht in oberer Liste von erlaubten Themen
                return Response.json({ "error": "Invalid topic."}, { status: 400 });
            }
        }

        if (typeof data.message !== "string" || data.message.trim() === "") { 
            return Response.json({ "error": "Message is required."}, { status: 400 });
        }

        const newMessage: ContactMessage = {
            name: data.name,
            email: data.email,
            topic: data.topic,
            message: data.message,
        };

        messages.push(newMessage); // damit Nachricht auch hinzugefügt wird in messages Array -> aber verschwindet wieder nach Serverneustart

        return Response.json({success: true, message: "Message was successfully saved."}, { status: 201 });

    } catch {
        return Response.json({ "error": "Invalid JSON body."}, { status: 400 });
    }   
}