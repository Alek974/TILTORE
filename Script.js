
/* =================================
   ELEKTROHUB - SCRIPT.JS
   DEL 1 AV 3
================================= */


/* =================================
   NAVIGASJON MELLOM SIDER
================================= */

const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");
const pageHeading = document.querySelector(".page-heading h1");

const pageNames = {
    dashboard: "Dashboard",
    ai: "AI-assistent",
    tools: "Verktøyguiden",
    chat: "Kollegachat",
    time: "Timeregistrering",
    settings: "Innstillinger"
};

function showPage(pageId) {

    pages.forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (!selectedPage) return;

    selectedPage.classList.add("active");

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.dataset.page === pageId) {
            link.classList.add("active");
        }
    });

    if (pageHeading) {
        pageHeading.textContent = pageNames[pageId] || "ElektroHub";
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* Navigasjonsmeny */

navLinks.forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const pageId = this.dataset.page;

        if (pageId) {
            showPage(pageId);
        }

    });

});


/* Hurtigknapper på dashboard */

document.querySelectorAll("[data-goto]").forEach(button => {

    button.addEventListener("click", function() {

        const pageId = this.dataset.goto;

        showPage(pageId);

    });

});


/* =================================
   KLOKKE OG DATO
================================= */

function updateClock() {

    const timeElement = document.getElementById("current-time");
    const dateElement = document.getElementById("current-date");

    const now = new Date();

    if (timeElement) {

        timeElement.textContent = now.toLocaleTimeString("no-NO", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });

    }

    if (dateElement) {

        dateElement.textContent = now.toLocaleDateString("no-NO", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    }

}

updateClock();

setInterval(updateClock, 1000);


/* =================================
   TIMEREGISTRERING
================================= */

const clockButton = document.querySelector(".clock-button");
const clockStatus = document.querySelector(".clock-status");

let isClockedIn = false;
let clockInTime = null;

let totalWorkedSeconds = 0;
let workTimer = null;


function formatDuration(seconds) {

    const hours = Math.floor(seconds / 3600);

    const minutes = Math.floor((seconds % 3600) / 60);

    const remainingSeconds = seconds % 60;

    return [
        String(hours).padStart(2, "0"),
        String(minutes).padStart(2, "0"),
        String(remainingSeconds).padStart(2, "0")
    ].join(":");

}


function updateWorkTimer() {

    if (!isClockedIn || !clockInTime) return;

    const now = Date.now();

    const elapsed = Math.floor((now - clockInTime) / 1000);

    if (clockStatus) {

        clockStatus.innerHTML = `
            <span class="status-dot" style="background:#22c55e"></span>
            <span>Du er stemplet inn - ${formatDuration(elapsed)}</span>
        `;

    }

}


if (clockButton) {

    clockButton.addEventListener("click", function() {

        if (!isClockedIn) {

            // STEMPLE INN

            isClockedIn = true;

            clockInTime = Date.now();

            clockButton.innerHTML = `
                <i class="fa-solid fa-stop"></i>
                Stemple ut
            `;

            clockButton.style.color = "#dc2626";

            clockStatus.innerHTML = `
                <span class="status-dot" style="background:#22c55e"></span>
                <span>Du er stemplet inn</span>
            `;

            workTimer = setInterval(updateWorkTimer, 1000);

            alert("Du er nå stemplet inn!");

        } else {

            // STEMPLE UT

            const clockOutTime = Date.now();

            const workedSeconds = Math.floor(
                (clockOutTime - clockInTime) / 1000
            );

            totalWorkedSeconds += workedSeconds;

            isClockedIn = false;

            clockInTime = null;

            clearInterval(workTimer);

            clockButton.innerHTML = `
                <i class="fa-solid fa-play"></i>
                Stemple inn
            `;

            clockButton.style.color = "#1d4ed8";

            clockStatus.innerHTML = `
                <span class="status-dot" style="background:#f87171"></span>
                <span>Ikke stemplet inn</span>
            `;

            alert(
                "Du har stemplet ut!\nArbeidstid: " +
                formatDuration(workedSeconds)
            );

        }

    });

}

// =================================
// AI-ASSISTENT
// =================================

const aiForm = document.getElementById("ai-form");
const aiInput = document.getElementById("ai-input");
const aiMessages = document.getElementById("ai-messages");


// Legg til melding i chatten

function addAIMessage(message, type) {

    const messageElement = document.createElement("div");

    messageElement.className = type === "user"
        ? "ai-message user-message"
        : "ai-message";

    if (type === "user") {

        messageElement.innerHTML = `
            <p style="
                margin-left:auto;
                background:#1d4ed8;
                color:white;
                padding:13px 16px;
                border-radius:12px;
                max-width:85%;
            "></p>
        `;

        messageElement.querySelector("p").textContent = message;

    } else {

        messageElement.innerHTML = `
            <div class="ai-message-icon">
                <i class="fa-solid fa-robot"></i>
            </div>
            <p></p>
        `;

        messageElement.querySelector("p").textContent = message;

    }

    aiMessages.appendChild(messageElement);

    aiMessages.scrollTop = aiMessages.scrollHeight;

}


// Send spørsmål til AI-grensesnittet

if (aiForm) {

    aiForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const question = aiInput.value.trim();

        if (!question) return;

        addAIMessage(question, "user");

        aiInput.value = "";

        setTimeout(() => {

            addAIMessage(
                "Dette er en demonstrasjon av ElektroHub AI. For å gi deg ordentlige faglige svar må vi koble appen til en AI-tjeneste. Spørsmålet ditt er registrert i grensesnittet.",
                "ai"
            );

        }, 700);

    });

}


// Forslagsknapper

const suggestionButtons = document.querySelectorAll(".suggestion-card");

suggestionButtons.forEach(button => {

    button.addEventListener("click", function() {

        const suggestion = this.querySelector("span").textContent;

        const questions = {
            "Feilsøking": "Jeg trenger hjelp med feilsøking. Hva bør jeg undersøke?",
            "Verktøy": "Kan du forklare hvordan elektrikerverktøy brukes?",
            "Fagkunnskap": "Jeg ønsker å lære mer om elektrofaget og regelverket."
        };

        aiInput.value = questions[suggestion] || suggestion;

        aiInput.focus();

    });

});


// =================================
// VERKTØYGUIDE - SØK
// =================================

const toolSearch = document.querySelector(".tools-search input");

const toolCards = document.querySelectorAll(".tool-card");


if (toolSearch) {

    toolSearch.addEventListener("input", function() {

        const searchText = this.value.toLowerCase().trim();

        toolCards.forEach(card => {

            const toolName = card.querySelector("h3")
                .textContent.toLowerCase();

            const toolDescription = card.querySelector("p")
                .textContent.toLowerCase();

            const toolCategory = card.querySelector(".tool-category")
                .textContent.toLowerCase();

            const matches =
                toolName.includes(searchText) ||
                toolDescription.includes(searchText) ||
                toolCategory.includes(searchText);

            card.style.display = matches ? "block" : "none";

        });

    });

}


// =================================
// VERKTØY - LES MER
// =================================

const toolInformation = {

    "Multimeter": {
        title: "Multimeter",
        description:
            "Et multimeter er et måleinstrument som brukes til å måle elektriske størrelser som spenning, strøm og resistans. Det finnes både digitale og analoge multimetre. Kontroller alltid instrumentets målekategori, tilstand og bruksanvisning før bruk."
    },

    "Avmantlingstang": {
        title: "Avmantlingstang",
        description:
            "En avmantlingstang brukes til å fjerne isolasjon fra elektriske ledere uten å skade lederen. Det finnes forskjellige typer tilpasset ulike kabeldimensjoner."
    },

    "Elektrisk drill": {
        title: "Elektrisk drill",
        description:
            "En elektrisk drill brukes til boring og montering. Elektrikere bruker den blant annet til feste av kabelkanaler og montering av utstyr."
    },

    "Laseravstandsmåler": {
        title: "Laseravstandsmåler",
        description:
            "En laseravstandsmåler brukes til å måle avstander raskt og nøyaktig. Den kan være nyttig ved planlegging av kabelstrekk og plassering av utstyr."
    }

};


toolCards.forEach(card => {

    const button = card.querySelector(".secondary-button");

    button.addEventListener("click", function() {

        const toolName = card.querySelector("h3").textContent;

        const information = toolInformation[toolName];

        if (!information) return;

        alert(
            information.title + "\n\n" +
            information.description
        );

    });

});


// =================================
// SLUTT PÅ DEL 2
// =================================

// =================================
// CHAT SYSTEM
// =================================


// Hent chat-elementer

const chatForm = document.querySelector(".chat-input");
const chatInput = document.querySelector(".chat-input input");
const chatMessages = document.querySelector(".chat-messages");


// Hent lagrede meldinger

let savedMessages = JSON.parse(
    localStorage.getItem("elektrohub_messages") || "[]"
);


// Lag chatmelding

function createChatMessage(message, type, time) {

    const messageElement = document.createElement("div");

    messageElement.className = "message " + type;

    const textElement = document.createElement("div");
    textElement.textContent = message;

    const timeElement = document.createElement("span");
    timeElement.textContent = time;

    messageElement.appendChild(textElement);
    messageElement.appendChild(timeElement);

    chatMessages.appendChild(messageElement);

    chatMessages.scrollTop = chatMessages.scrollHeight;

}


// Last inn meldinger

if (chatMessages && savedMessages.length > 0) {

    chatMessages.innerHTML = "";

    savedMessages.forEach(message => {

        createChatMessage(
            message.text,
            message.type,
            message.time
        );

    });

}


// Send melding

if (chatForm) {

    chatForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const message = chatInput.value.trim();

        if (!message) return;

        const now = new Date();

        const time = now.toLocaleTimeString("no-NO", {
            hour: "2-digit",
            minute: "2-digit"
        });

        createChatMessage(message, "sent", time);

        savedMessages.push({
            text: message,
            type: "sent",
            time: time
        });

        localStorage.setItem(
            "elektrohub_messages",
            JSON.stringify(savedMessages)
        );

        chatInput.value = "";

    });

}


// =================================
// BYTTE MELLOM SAMTALER
// =================================

const chatContacts = document.querySelectorAll(".chat-contact");

chatContacts.forEach(contact => {

    contact.addEventListener("click", function() {

        chatContacts.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        const contactName = this.querySelector("h4").textContent;

        const chatHeader = document.querySelector(".chat-header h3");

        if (chatHeader) {
            chatHeader.textContent = contactName;
        }

        const chatType = contact.closest(".chat-sidebar")
            .querySelectorAll("h4");

        const group = this.querySelector(".group-avatar");

        const headerSubtitle = document.querySelector(".chat-header p");

        if (headerSubtitle) {
            headerSubtitle.textContent = group
                ? "Gruppechat"
                : "Privat samtale";
        }

        // Tømmer samtalen ved bytte.
        // Ekte separate samtaler kobles til backend senere.

        if (chatMessages) {
            chatMessages.innerHTML = "";
        }

    });

});


// =================================
// NY SAMTALE
// =================================

const newChatButton = document.querySelector(".new-chat-button");

if (newChatButton) {

    newChatButton.addEventListener("click", function() {

        const name = prompt(
            "Skriv navnet på kollegaen eller gruppen:"
        );

        if (!name || !name.trim()) return;

        const contact = document.createElement("div");

        contact.className = "chat-contact";

        contact.innerHTML = `
            <div class="user-avatar">NY</div>
            <div>
                <h4></h4>
                <p>Ny samtale</p>
            </div>
        `;

        contact.querySelector("h4").textContent = name.trim();

        document.querySelector(".chat-sidebar").appendChild(contact);

        contact.addEventListener("click", function() {

            chatContacts.forEach(item => {
                item.classList.remove("active");
            });

            this.classList.add("active");

            document.querySelector(".chat-header h3").textContent =
                name.trim();

            document.querySelector(".chat-header p").textContent =
                "Ny samtale";

            chatMessages.innerHTML = "";

        });

        alert("Samtalen er opprettet lokalt!");

    });

}


// =================================
// LAGRE TIMEREGISTRERING
// =================================

// Hent tidligere lagrede timer

let savedWorkSeconds = Number(
    localStorage.getItem("elektrohub_work_seconds") || 0
);

totalWorkedSeconds = savedWorkSeconds;


// Hent tidligere innstempling

const savedClockIn = localStorage.getItem(
    "elektrohub_clock_in"
);

if (savedClockIn) {

    clockInTime = Number(savedClockIn);

    isClockedIn = true;

    if (clockButton) {

        clockButton.innerHTML = `
            <i class="fa-solid fa-stop"></i>
            Stemple ut
        `;

        clockButton.style.color = "#dc2626";

    }

    if (clockStatus) {

        clockStatus.innerHTML = `
            <span class="status-dot" style="background:#22c55e"></span>
            <span>Du er stemplet inn</span>
        `;

    }

    workTimer = setInterval(updateWorkTimer, 1000);

}


// Oppdater lagring ved inn- og utstempling

if (clockButton) {

    const originalClockHandler = clockButton.onclick;

}


// =================================
// LAGRE INNSTEMPLET TID
// =================================

// Registrer innstempling og utstempling permanent lokalt

if (clockButton) {

    clockButton.addEventListener("click", function() {

        if (isClockedIn) {

            localStorage.removeItem("elektrohub_clock_in");

            localStorage.setItem(
                "elektrohub_work_seconds",
                totalWorkedSeconds
            );

        } else {

            localStorage.setItem(
                "elektrohub_clock_in",
                clockInTime
            );

        }

    });

}


// =================================
// EKSTRA FINPUSS
// =================================


// Vis bekreftelse når brukeren klikker på menyen

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", function() {

        console.log(
            "ElektroHub: Åpnet " +
            (this.dataset.page || "meny")
        );

    });

});


// Velkommen i konsollen

console.log(
    "%c⚡ ElektroHub er startet!",
    "color:#3b82f6;font-size:18px;font-weight:bold;"
);


// =================================
// SLUTT PÅ SCRIPT.JS
// =================================
