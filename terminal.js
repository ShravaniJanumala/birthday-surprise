/* ============================================================
   AKSHITHA ARCHIVES // SECURITY NODE
   ARCHIVE IV EXPERIENCE ENGINE
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {

    /* ========================================================
       ELEMENTS
       ======================================================== */

    const terminal = document.getElementById("security-terminal");
    const topbar = document.querySelector(".terminal-topbar");

    const terminalOutput = document.getElementById("terminal-output");
    const accessArea = document.getElementById("access-area");
    const passwordInput = document.getElementById("password");
    const loginBtn = document.getElementById("loginBtn");

    const celestialScreen =
        document.getElementById("celestial-screen");

    const celestialConsole =
        document.getElementById("celestial-console");

    const terminalBack =
        document.getElementById("terminalBack");


    /* ========================================================
       CONFIGURATION
       ======================================================== */

    const ACCESS_CODE = "29072005";

    const NASA_UNIVERSE_URL =
        "https://eyes.nasa.gov/apps/exo/";

    const HUBBLE_URL =
        "https://science.nasa.gov/mission/hubble/multimedia/what-did-hubble-see-on-your-birthday/";

    const AKINATOR_URL =
        "https://en.akinator.com/";


    /* ========================================================
       UTILITIES
       ======================================================== */

    function wait(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }


    function escapeHTML(value) {
        return String(value)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#039;");
    }


    /* ========================================================
       TERMINAL TYPING ENGINE
       ======================================================== */

    async function typeTerminal(lines, speed = 18) {

        if (!terminalOutput) return;

        terminalOutput.innerHTML = "";

        for (const line of lines) {

            const row =
                document.createElement("div");

            row.className =
                "terminal-line";

            terminalOutput.appendChild(row);

            for (const character of line) {

                row.textContent += character;

                await wait(speed);
            }

            await wait(120);
        }
    }


    /* ========================================================
       INITIAL BOOT
       ======================================================== */

    async function bootArchive() {

        const bootLines = [

            "> BOOTING ARCHIVE OS...",
            "> INITIALIZING MEMORY CORE...",
            "> CHECKING ARCHIVE INTEGRITY...",
            "> ENCRYPTION STATUS : ACTIVE",
            "> SECURITY LEVEL : CLASSIFIED",
            "> SCANNING ENCRYPTED FILES...",
            "> SEARCHING MEMORY DATABASE...",
            "> INDEXING RECOVERED DATA...",
            "> ARCHIVE IV DETECTED.",
            "> SECURITY PROTOCOL ENGAGED.",
            "> AUTHENTICATION REQUIRED."

        ];

        await typeTerminal(bootLines);

        if (accessArea) {
            accessArea.classList.remove("hidden");
        }

        if (passwordInput) {
            passwordInput.focus();
        }
    }


    /* ========================================================
       AUTHENTICATION
       ======================================================== */

    async function authenticate() {

        if (!passwordInput) return;

        const enteredCode =
            passwordInput.value.trim().toUpperCase();


        if (!enteredCode) {

            showTerminalError(
                "> AUTHORIZATION CODE REQUIRED."
            );

            return;
        }


        if (enteredCode !== ACCESS_CODE) {

            showTerminalError(
                "> ACCESS DENIED. INVALID AUTHORIZATION CODE."
            );

            passwordInput.value = "";

            passwordInput.classList.remove(
                "input-error"
            );

            void passwordInput.offsetWidth;

            passwordInput.classList.add(
                "input-error"
            );

            return;
        }


        if (loginBtn) {
            loginBtn.disabled = true;
        }


        if (accessArea) {
            accessArea.classList.add("hidden");
        }


        await typeTerminal([

            "> AUTHORIZATION CODE ACCEPTED.",
            "> IDENTITY VERIFIED.",
            "> SECURITY CLEARANCE ACCEPTED.",
            "> DECRYPTING ARCHIVE IV...",
            "> ACCESSING CLASSIFIED MEMORY...",
            "> MEMORY DATABASE UNLOCKED.",
            "",
            "root@akshitha:~$ ARCHIVE_IV --open",
            "> ACCESS GRANTED ✔",
            "> ARCHIVE IV SUCCESSFULLY RECOVERED."

        ]);


        await wait(1000);

        await openUniverseGateway();
    }


    /* ========================================================
       TERMINAL ERROR
       ======================================================== */

    function showTerminalError(message) {

        if (!terminalOutput) return;

        const error =
            document.createElement("div");

        error.className =
            "terminal-error";

        error.textContent =
            message;

        terminalOutput.appendChild(error);
    }


    /* ========================================================
       OPEN CELESTIAL EXPERIENCE
       ======================================================== */

    async function openUniverseGateway() {

        if (terminal) {
            terminal.classList.add(
                "terminal-collapse"
            );
        }

        if (topbar) {
            topbar.classList.add(
                "terminal-collapse"
            );
        }

        if (terminalBack) {
            terminalBack.classList.add("hidden");
        }

        await wait(900);

        if (!celestialScreen) return;

        celestialScreen.classList.remove("hidden");

        await showUniverseIntroduction();
    }


    /* ========================================================
       UNIVERSE INTRODUCTION
       ======================================================== */

    async function showUniverseIntroduction() {

        if (!celestialConsole) return;

        celestialConsole.innerHTML = `

            <div class="universe-entry">

                <div class="universe-kicker">
                    ARCHIVE IV // CELESTIAL ACCESS
                </div>

                <h1>
                    EXPLORE THE UNIVERSE.
                </h1>

                <div class="universe-rule"></div>

                <p>
                    The archive has taken you farther
                    than the memory database.
                </p>

                <p class="universe-emphasis">
                    Go explore.
                </p>

                <p class="universe-small">
                    Stars. Planetary systems. Distant worlds.
                    <br>
                    Don't rush this part.
                </p>

                <button
                    id="enterUniverseBtn"
                    class="archive-primary-btn"
                >
                    ENTER THE UNIVERSE
                </button>

            </div>
        `;


        const button =
            document.getElementById(
                "enterUniverseBtn"
            );


        if (!button) return;

        button.addEventListener(
            "click",
            launchNASAUniverse
        );
    }


    /* ========================================================
       NASA UNIVERSE
       ======================================================== */

    function launchNASAUniverse() {

        window.open(
            NASA_UNIVERSE_URL,
            "_blank",
            "noopener,noreferrer"
        );

        showAfterUniverseScreen();
    }


    /* ========================================================
       AFTER NASA EXPLORATION
       ======================================================== */

    function showAfterUniverseScreen() {

        if (!celestialConsole) return;

        celestialConsole.innerHTML = `

            <div class="after-universe">

                <div class="universe-kicker">
                    ARCHIVE IV // RETURN SIGNAL
                </div>

                <h2>
                    SO...
                </h2>

                <p class="large-question">
                    WHAT DID YOU FIND OUT THERE?
                </p>

                <p>
                    Take your time.
                    <br>
                    The archive isn't going anywhere.
                </p>

                <button
                    id="continueFromUniverse"
                    class="archive-primary-btn"
                >
                    CONTINUE
                </button>

            </div>
        `;


        const button =
            document.getElementById(
                "continueFromUniverse"
            );


        if (!button) return;

        button.addEventListener(
            "click",
            launchHarryPotterObservatory
        );
    }


    /* ========================================================
       HOGWARTS RESTRICTED OBSERVATORY
       ======================================================== */

    function launchHarryPotterObservatory() {

        if (!celestialConsole) return;


        /* ====================================================
           SELF-CONTAINED HARRY POTTER OBSERVATORY STYLE
           ==================================================== */

        const existingStyle =
            document.getElementById("hp-archive-style");

        if (existingStyle) {
            existingStyle.remove();
        }


        const style =
            document.createElement("style");

        style.id =
            "hp-archive-style";

        style.textContent = `

            /* ================================================
               OBSERVATORY BASE
               ================================================ */

            .hp-observatory {

                position: relative;

                width: 100%;

                min-height: 100%;

                padding:
                    50px
                    28px
                    70px;

                box-sizing: border-box;

                color: #eee8d8;

                background:

                    radial-gradient(
                        circle at 50% 10%,
                        rgba(80, 75, 45, .10),
                        transparent 35%
                    ),

                    radial-gradient(
                        circle at 20% 80%,
                        rgba(70, 30, 70, .10),
                        transparent 35%
                    ),

                    #05070c;

                overflow: hidden;

                font-family:
                    Georgia,
                    "Times New Roman",
                    serif;

            }


            .hp-observatory::before {

                content: "";

                position: absolute;

                inset: 0;

                pointer-events: none;

                background:

                    radial-gradient(
                        circle,
                        rgba(255,255,255,.8) 0 1px,
                        transparent 1.5px
                    );

                background-size:
                    97px 113px;

                opacity: .20;

                animation:
                    sky-drift 35s linear infinite;

            }


            @keyframes sky-drift {

                from {
                    transform: translate(0,0);
                }

                to {
                    transform: translate(-97px,-113px);
                }

            }


            /* ================================================
               HEADER
               ================================================ */

            .hp-header {

                position: relative;

                z-index: 2;

                max-width: 850px;

                margin: 0 auto 30px;

                text-align: center;

            }


            .hp-mark {

                font-size: 28px;

                color: #d7bd72;

                margin-bottom: 12px;

                animation:
                    gentle-glow 3s ease-in-out infinite;

            }


            @keyframes gentle-glow {

                0%,100% {
                    opacity: .55;
                    text-shadow:
                        0 0 4px rgba(215,189,114,.2);
                }

                50% {
                    opacity: 1;
                    text-shadow:
                        0 0 16px rgba(215,189,114,.75);
                }

            }


            .hp-kicker {

                font-family:
                    "Courier New",
                    monospace;

                font-size: 10px;

                letter-spacing: 4px;

                color: #9f8b62;

                margin-bottom: 18px;

            }


            .hp-header h1 {

                margin: 0;

                font-size:
                    clamp(30px, 5vw, 54px);

                font-weight: 400;

                letter-spacing: 7px;

                color: #f4eedf;

                text-shadow:
                    0 0 20px rgba(220,205,150,.08);

            }


            .hp-header p {

                max-width: 650px;

                margin: 20px auto;

                line-height: 1.8;

                font-size: 15px;

                color: #aaa79d;

            }


            .hp-secret-line {

                display: inline-block;

                padding:
                    8px 15px;

                border:
                    1px solid
                    rgba(168,48,55,.45);

                color: #a96b70;

                font-family:
                    "Courier New",
                    monospace;

                font-size: 9px;

                letter-spacing: 3px;

            }


            /* ================================================
               STAR MAP
               ================================================ */

            .hp-sky {

                position: relative;

                width: 100%;

                max-width: 1000px;

                height: 440px;

                margin: 35px auto;

                border:
                    1px solid
                    rgba(193,171,112,.15);

                background:

                    radial-gradient(
                        circle at center,
                        rgba(38,39,58,.25),
                        transparent 65%
                    ),

                    #03050a;

                overflow: hidden;

                box-shadow:
                    inset 0 0 80px rgba(0,0,0,.85),
                    0 0 40px rgba(0,0,0,.45);

            }


            .hp-sky::before {

                content: "";

                position: absolute;

                inset: 0;

                background-image:

                    radial-gradient(
                        circle,
                        rgba(255,255,255,.9)
                        0 1px,
                        transparent 1.5px
                    );

                background-size:
                    73px 89px;

                opacity: .28;

                pointer-events: none;

            }


            .hp-sky::after {

                content: "";

                position: absolute;

                inset: 0;

                background:

                    linear-gradient(
                        90deg,
                        transparent,
                        rgba(255,255,255,.03),
                        transparent
                    );

                transform:
                    translateX(-100%);

                animation:
                    sky-scan 8s linear infinite;

                pointer-events: none;

            }


            @keyframes sky-scan {

                0% {
                    transform: translateX(-100%);
                }

                50%,100% {
                    transform: translateX(100%);
                }

            }


            /* ================================================
               THE SPARKLING STARS
               ================================================ */

            .hp-star {

                position: absolute;

                left: var(--x);

                top: var(--y);

                z-index: 10;

                width: 34px;

                height: 34px;

                transform:
                    translate(-50%,-50%);

                display: flex;

                align-items: center;

                justify-content: center;

                cursor: pointer;

                color: #fff6cf;

                font-size: 25px;

                transition:
                    transform .35s ease,
                    color .35s ease;

                animation:
                    star-float
                    var(--delay, 0s)
                    ease-in-out
                    infinite;

            }


            .hp-star::before {

                content: "";

                position: absolute;

                width: 5px;

                height: 5px;

                border-radius: 50%;

                background: #fffdf1;

                box-shadow:

                    0 0 5px #fff,

                    0 0 12px #fff4bb,

                    0 0 24px rgba(255,235,140,.8),

                    0 0 45px rgba(255,215,100,.35);

                animation:
                    star-pulse
                    2.2s ease-in-out infinite;

            }


            .hp-star::after {

                content: "";

                position: absolute;

                width: 55px;

                height: 55px;

                border-radius: 50%;

                background:
                    radial-gradient(
                        circle,
                        rgba(255,236,150,.30),
                        rgba(255,236,150,.10) 25%,
                        transparent 70%
                    );

                animation:
                    star-halo
                    2.2s ease-in-out infinite;

                pointer-events: none;

            }


            .hp-star {

                text-shadow:

                    0 0 5px #fff,

                    0 0 12px #fff4b5,

                    0 0 24px rgba(255,215,100,.8);

            }


            .hp-star:hover {

                transform:
                    translate(-50%,-50%)
                    scale(1.45);

                color: #fff9df;

            }


            .hp-star:hover::before {

                width: 8px;

                height: 8px;

                box-shadow:

                    0 0 8px #fff,

                    0 0 18px #fff5bd,

                    0 0 40px #f2d478,

                    0 0 75px rgba(255,210,100,.7);

            }


            .hp-star.selected {

                transform:
                    translate(-50%,-50%)
                    scale(1.65);

                color: #ffffff;

            }


            .hp-star.selected::before {

                width: 9px;

                height: 9px;

                box-shadow:

                    0 0 10px #fff,

                    0 0 25px #fff8ca,

                    0 0 50px #e7c55c,

                    0 0 90px rgba(230,194,82,.7);

            }


            @keyframes star-pulse {

                0%,100% {

                    transform: scale(.7);

                    opacity: .65;

                }

                50% {

                    transform: scale(1.35);

                    opacity: 1;

                }

            }


            @keyframes star-halo {

                0%,100% {

                    transform: scale(.55);

                    opacity: .25;

                }

                50% {

                    transform: scale(1.25);

                    opacity: .75;

                }

            }


            @keyframes star-float {

                0%,100% {

                    margin-top: -2px;

                }

                50% {

                    margin-top: 3px;

                }

            }


            /* ================================================
               CONSTELLATION LINES
               ================================================ */

            .hp-constellation-line {

                position: absolute;

                height: 1px;

                background:

                    linear-gradient(
                        90deg,
                        transparent,
                        rgba(198,174,103,.30),
                        transparent
                    );

                transform-origin: left center;

                opacity: .45;

                pointer-events: none;

            }


            .line-one {

                left: 18%;

                top: 25%;

                width: 58%;

                transform:
                    rotate(-8deg);

            }


            .line-two {

                left: 27%;

                top: 70%;

                width: 42%;

                transform:
                    rotate(-15deg);

            }


            .line-three {

                left: 48%;

                top: 34%;

                width: 34%;

                transform:
                    rotate(62deg);

            }


            .hp-crosshair {

                position: absolute;

                left: 50%;

                top: 50%;

                width: 100px;

                height: 100px;

                transform:
                    translate(-50%,-50%);

                border:
                    1px solid
                    rgba(197,177,111,.10);

                border-radius: 50%;

                pointer-events: none;

            }


            .hp-crosshair::before,
            .hp-crosshair::after {

                content: "";

                position: absolute;

                background:
                    rgba(197,177,111,.10);

            }


            .hp-crosshair::before {

                left: 50%;

                top: -30px;

                bottom: -30px;

                width: 1px;

            }


            .hp-crosshair::after {

                top: 50%;

                left: -30px;

                right: -30px;

                height: 1px;

            }


            .hp-instruction {

                position: absolute;

                left: 50%;

                bottom: 18px;

                transform:
                    translateX(-50%);

                font-family:
                    "Courier New",
                    monospace;

                font-size: 9px;

                letter-spacing: 4px;

                color: #77766f;

                z-index: 5;

            }


            /* ================================================
               DISCOVERY PANEL
               ================================================ */

            .hp-lore-panel {

                position: relative;

                z-index: 5;

                max-width: 850px;

                margin: 35px auto;

                min-height: 250px;

            }


            .hp-placeholder {

                text-align: center;

                padding: 45px 20px;

                border:
                    1px dashed
                    rgba(194,174,111,.18);

                color: #85837c;

            }


            .hp-placeholder-symbol {

                display: block;

                color: #b9a260;

                font-size: 24px;

                margin-bottom: 12px;

                animation:
                    gentle-glow 3s infinite;

            }


            .hp-placeholder p {

                margin: 0 0 10px;

                font-size: 17px;

            }


            .hp-placeholder small {

                font-size: 12px;

                color: #66655f;

            }


            /* ================================================
               RECORD
               ================================================ */

            .hp-record {

                padding:
                    38px;

                background:

                    linear-gradient(
                        135deg,
                        rgba(245,240,222,.035),
                        rgba(255,255,255,.01)
                    );

                border:
                    1px solid
                    rgba(194,174,111,.20);

                box-shadow:
                    0 20px 70px rgba(0,0,0,.35);

                animation:
                    record-arrival .7s ease both;

            }


            @keyframes record-arrival {

                from {

                    opacity: 0;

                    transform:
                        translateY(15px);

                }

                to {

                    opacity: 1;

                    transform:
                        translateY(0);

                }

            }


            .hp-record-kicker {

                font-family:
                    "Courier New",
                    monospace;

                font-size: 9px;

                letter-spacing: 3px;

                color: #8d8060;

                margin-bottom: 20px;

            }


            .hp-record h2 {

                margin: 0;

                font-size:
                    clamp(30px,5vw,48px);

                letter-spacing: 5px;

                font-weight: 400;

                color: #eee8d8;

            }


            .hp-record-subtitle {

                margin-top: 10px;

                color: #a89e87;

                font-size: 14px;

                letter-spacing: 1px;

            }


            .hp-record-classification {

                display: inline-block;

                margin-top: 20px;

                padding: 6px 10px;

                border:
                    1px solid
                    rgba(160,60,65,.4);

                color: #a96c70;

                font-family:
                    "Courier New",
                    monospace;

                font-size: 8px;

                letter-spacing: 2px;

            }


            .hp-record-divider {

                width: 100%;

                height: 1px;

                margin: 28px 0;

                background:

                    linear-gradient(
                        90deg,
                        transparent,
                        rgba(194,174,111,.35),
                        transparent
                    );

            }


            .hp-section-label {

                margin-bottom: 10px;

                font-family:
                    "Courier New",
                    monospace;

                font-size: 9px;

                letter-spacing: 3px;

                color: #a48f5c;

            }


            .hp-astronomy,
            .hp-wizarding,
            .hp-final-note {

                line-height: 1.9;

                font-size: 15px;

                color: #c4c0b5;

            }


            .hp-wizarding {

                color: #ddd6c5;

            }


            .hp-personal {

                margin-top: 30px;

                padding:
                    20px 22px;

                border-left:
                    2px solid
                    #8e6f35;

                background:
                    rgba(177,147,72,.045);

            }


            .hp-personal-title {

                font-family:
                    "Courier New",
                    monospace;

                font-size: 9px;

                letter-spacing: 3px;

                color: #b89e62;

                margin-bottom: 10px;

            }


            .hp-personal p {

                margin: 0;

                line-height: 1.8;

                color: #d0c9b6;

                font-size: 14px;

            }


            /* ================================================
               DISCOVERY BUTTON
               ================================================ */

            .hp-discover {

                display: inline-block;

                margin-top: 24px;

                padding: 10px 0;

                border: none;

                border-bottom:
                    1px solid
                    rgba(190,165,91,.5);

                background: none;

                color: #c7ad68;

                font-family:
                    "Courier New",
                    monospace;

                font-size: 10px;

                letter-spacing: 2px;

                cursor: pointer;

                transition:
                    color .3s ease,
                    border-color .3s ease;

            }


            .hp-discover:hover {

                color: #fff1b4;

                border-color:
                    #fff1b4;

            }


            /* ================================================
               SECONDARY REVEAL
               ================================================ */

            .hp-secondary {

                margin-top: 35px;

                padding-top: 30px;

                border-top:
                    1px dashed
                    rgba(194,174,111,.28);

                animation:
                    secondary-reveal .9s ease both;

            }


            @keyframes secondary-reveal {

                from {

                    opacity: 0;

                    transform:
                        translateY(12px);

                }

                to {

                    opacity: 1;

                    transform:
                        translateY(0);

                }

            }


            .hp-cross-reference {

                font-family:
                    "Courier New",
                    monospace;

                font-size: 9px;

                letter-spacing: 3px;

                color: #a96c70;

                margin-bottom: 18px;

            }


            .hp-secondary h3 {

                margin: 0 0 12px;

                font-size:
                    clamp(23px,4vw,35px);

                font-weight: 400;

                letter-spacing: 3px;

                color: #f0eadb;

            }


            .hp-secondary p {

                line-height: 1.9;

                color: #c5c0b2;

                font-size: 14px;

            }


            .hp-closing-line {

                margin-top: 25px;

                padding-top: 20px;

                border-top:
                    1px solid
                    rgba(255,255,255,.05);

                font-style: italic;

                color: #d9cba7;

                line-height: 1.8;

            }


            /* ================================================
               PROGRESS
               ================================================ */

            .hp-progress {

                max-width: 850px;

                margin: 20px auto;

                text-align: center;

                font-family:
                    "Courier New",
                    monospace;

                font-size: 9px;

                letter-spacing: 3px;

                color: #66655e;

            }


            /* ================================================
               FINAL GATE
               ================================================ */

            .hp-next {

                max-width: 700px;

                margin: 70px auto 0;

                text-align: center;

                padding: 50px 25px;

                animation:
                    final-arrival 1s ease both;

            }


            @keyframes final-arrival {

                from {

                    opacity: 0;

                    transform:
                        translateY(25px);

                }

                to {

                    opacity: 1;

                    transform:
                        translateY(0);

                }

            }


            .hp-next-line {

                width: 100%;

                height: 1px;

                margin-bottom: 30px;

                background:

                    linear-gradient(
                        90deg,
                        transparent,
                        rgba(194,174,111,.4),
                        transparent
                    );

            }


            .hp-next-symbol {

                font-size: 24px;

                color: #d4b86b;

                margin-bottom: 20px;

                animation:
                    gentle-glow 3s infinite;

            }


            .hp-next p {

                color: #9c998f;

                line-height: 1.8;

            }


            .hp-next-emphasis {

                font-size: 28px !important;

                color: #eee7d8 !important;

                letter-spacing: 3px;

            }


            .hp-next-small {

                font-size: 13px;

                max-width: 520px;

                margin: 20px auto 30px;

            }


            .hp-primary-btn {

                padding:
                    14px 25px;

                background:
                    transparent;

                border:
                    1px solid
                    rgba(194,174,111,.5);

                color: #d5bf80;

                font-family:
                    "Courier New",
                    monospace;

                font-size: 10px;

                letter-spacing: 2px;

                cursor: pointer;

                transition:
                    all .3s ease;

            }


            .hp-primary-btn:hover {

                background:
                    rgba(194,174,111,.08);

                border-color:
                    #e1c879;

                color: #fff1b2;

                box-shadow:
                    0 0 25px
                    rgba(194,174,111,.12);

            }


            /* ================================================
               MOBILE
               ================================================ */

            @media (max-width: 650px) {

                .hp-observatory {

                    padding:
                        35px 15px 55px;

                }


                .hp-sky {

                    height: 360px;

                }


                .hp-record {

                    padding: 24px 20px;

                }


                .hp-star {

                    font-size: 21px;

                }


                .hp-header h1 {

                    letter-spacing: 4px;

                }

            }

        `;

        document.head.appendChild(style);


        /* ====================================================
           HTML
           ==================================================== */

        celestialConsole.innerHTML = `

            <div class="hp-observatory">

                <div class="hp-header">

                    <div class="hp-mark">
                        ✦
                    </div>

                    <div class="hp-kicker">
                        ARCHIVE IV // RESTRICTED OBSERVATORY
                    </div>

                    <h1>
                        THE CELESTIAL INDEX
                    </h1>

                    <p>
                        Some names were recorded in the sky
                        long before they were recorded anywhere else.
                    </p>

                    <div class="hp-secret-line">
                        DEPARTMENT OF MYSTERIES // CELESTIAL CROSS-REFERENCE
                    </div>

                </div>


                <!-- =========================================
                     STAR MAP
                     ========================================= -->

                <div
                    class="hp-sky"
                    id="hpSky"
                >

                    <div
                        class="hp-star"
                        data-lore="regulus"
                        style="--x:18%;--y:25%;--delay:0s;"
                        aria-label="Unknown celestial anomaly"
                        title="Celestial anomaly"
                    >
                        ✦
                    </div>


                    <div
                        class="hp-star"
                        data-lore="sirius"
                        style="--x:73%;--y:18%;--delay:.7s;"
                        aria-label="Unknown celestial anomaly"
                        title="Celestial anomaly"
                    >
                        ✦
                    </div>


                    <div
                        class="hp-star"
                        data-lore="bellatrix"
                        style="--x:61%;--y:61%;--delay:1.2s;"
                        aria-label="Unknown celestial anomaly"
                        title="Celestial anomaly"
                    >
                        ✦
                    </div>


                    <div
                        class="hp-star"
                        data-lore="andromeda"
                        style="--x:27%;--y:70%;--delay:1.8s;"
                        aria-label="Unknown celestial anomaly"
                        title="Celestial anomaly"
                    >
                        ✦
                    </div>


                    <div
                        class="hp-star"
                        data-lore="cassiopeia"
                        style="--x:82%;--y:72%;--delay:2.4s;"
                        aria-label="Unknown celestial anomaly"
                        title="Celestial anomaly"
                    >
                        ✦
                    </div>


                    <div
                        class="hp-star"
                        data-lore="draco"
                        style="--x:48%;--y:34%;--delay:3s;"
                        aria-label="Unknown celestial anomaly"
                        title="Celestial anomaly"
                    >
                        ✦
                    </div>


                    <div class="hp-constellation-line line-one"></div>

                    <div class="hp-constellation-line line-two"></div>

                    <div class="hp-constellation-line line-three"></div>

                    <div class="hp-crosshair"></div>

                    <div class="hp-instruction">
                        SELECT A CELESTIAL ANOMALY
                    </div>

                </div>


                <!-- =========================================
                     DISCOVERY PANEL
                     ========================================= -->

                <div
                    id="hpLorePanel"
                    class="hp-lore-panel"
                >

                    <div class="hp-placeholder">

                        <span class="hp-placeholder-symbol">
                            ✦
                        </span>

                        <p>
                            The observatory is waiting.
                        </p>

                        <small>
                            Six celestial records have been flagged.
                            <br>
                            Investigate them in any order.
                        </small>

                    </div>

                </div>


                <!-- =========================================
                     PROGRESS
                     ========================================= -->

                <div
                    id="hpProgress"
                    class="hp-progress"
                >
                    0 / 6 CELESTIAL RECORDS DISCOVERED
                </div>


                <!-- =========================================
                     FINAL GATE
                     ========================================= -->

                <div
                    id="hpContinue"
                    class="hp-next hidden"
                >

                    <div class="hp-next-line"></div>

                    <div class="hp-next-symbol">
                        ✦
                    </div>

                    <p>
                        Six names.
                    </p>

                    <p class="hp-next-emphasis">
                        One pattern.
                    </p>

                    <p class="hp-next-small">
                        You weren't really exploring the stars.
                        You were following names.
                    </p>

                    <button
                        id="openAkinatorBtn"
                        class="hp-primary-btn"
                    >
                        ⚡ OPEN THE NEXT ARCHIVE ⚡
                    </button>

                </div>

            </div>
        `;


        initializeHPLore();
    }


    /* ========================================================
       HARRY POTTER CELESTIAL LORE
       ======================================================== */

    function initializeHPLore() {

        const stars =
            document.querySelectorAll(".hp-star");

        const panel =
            document.getElementById("hpLorePanel");

        const progress =
            document.getElementById("hpProgress");

        const next =
            document.getElementById("hpContinue");

        const discovered =
            new Set();


        /* ====================================================
           DISCOVERY DATABASE
           ==================================================== */

        const lore = {

            regulus: {

                title:
                    "REGULUS",

                subtitle:
                    "Alpha Leonis // Leo // Stellar Record",

                classification:
                    "CELESTIAL OBJECT // STELLAR SYSTEM",

                astronomy:
                    "Regulus is a bright stellar system in the constellation Leo. Its position makes it one of the defining lights associated with the celestial lion.",

                wizardTitle:
                    "REGULUS BLACK",

                wizarding:
                    "The name appears again inside the wizarding archive: Regulus Black, a member of the Black family whose story is remembered for a quiet act of rebellion against the darkness surrounding him.",

                personal:
                    "29 JULY // LEO — Your birthday falls within Leo in the Western zodiac. The archive isn't claiming that Regulus is your literal 'birth star'; it simply noticed that the celestial lion is part of the story surrounding your date.",

                final:
                    "A lion in the sky. A Black in the archive. Some names seem unusually determined to cross paths."

            },


            sirius: {

                title:
                    "SIRIUS",

                subtitle:
                    "Alpha Canis Majoris // Canis Major // The Dog Star",

                classification:
                    "CELESTIAL OBJECT // BRIGHTEST NIGHT-SKY STAR",

                astronomy:
                    "Sirius is the brightest star visible in Earth's night sky and the principal star of Canis Major, the Great Dog.",

                wizardTitle:
                    "SIRIUS BLACK",

                wizarding:
                    "The name appears again in the wizarding archive as Sirius Black. For a Harry Potter fan, the celestial connection becomes particularly striking when the Great Dog is placed beside Sirius's Animagus identity.",

                personal:
                    "",

                final:
                    "The brightest dog star in the sky. Then a name you already know."

            },


            bellatrix: {

                title:
                    "BELLATRIX",

                subtitle:
                    "Gamma Orionis // Orion // Blue-White Giant",

                classification:
                    "CELESTIAL OBJECT // HOT BLUE-WHITE STAR",

                astronomy:
                    "Bellatrix is a hot blue-white giant star in the constellation Orion, forming part of one of the most recognizable patterns in the night sky.",

                wizardTitle:
                    "BELLATRIX LESTRANGE",

                wizarding:
                    "The same name appears in the wizarding archive as Bellatrix Lestrange, one of the most formidable figures associated with Voldemort's inner circle.",

                personal:
                    "",

                final:
                    "A brilliant name in Orion. A terrifyingly memorable name in the story."

            },


            andromeda: {

                title:
                    "ANDROMEDA",

                subtitle:
                    "M31 // Andromeda Galaxy // Deep Sky",

                classification:
                    "DEEP SKY OBJECT // SPIRAL GALAXY",

                astronomy:
                    "The Andromeda Galaxy is a vast spiral galaxy beyond our Milky Way and one of the nearest major galaxies to our own.",

                wizardTitle:
                    "ANDROMEDA TONKS",

                wizarding:
                    "The name appears again in the Black family archive as Andromeda Tonks. Her story is marked by stepping away from the rigid orbit of her family and choosing a different life.",

                personal:
                    "",

                final:
                    "An entire galaxy beyond our own. A name that also became an escape from its original orbit."

            },


            cassiopeia: {

                title:
                    "CASSIOPEIA",

                subtitle:
                    "Northern Sky // The Queen // W-Shaped Constellation",

                classification:
                    "CELESTIAL OBJECT // CONSTELLATION",

                astronomy:
                    "Cassiopeia is a distinctive northern constellation recognized by its characteristic W-shaped pattern.",

                wizardTitle:
                    "CASSIOPEIA BLACK",

                wizarding:
                    "Cassiopeia Black is another celestial name appearing within the Black family's constellation-inspired naming tradition.",

                personal:
                    "",

                final:
                    "The queen-shaped constellation was already there. The archive simply found another familiar name attached to it."

            },


            draco: {

                title:
                    "DRACO",

                subtitle:
                    "The Dragon // Northern Celestial Sphere",

                classification:
                    "CELESTIAL OBJECT // CONSTELLATION",

                astronomy:
                    "Draco is a large northern constellation winding around the celestial pole. Its long curved form gives the impression of a dragon moving through the stars.",

                wizardTitle:
                    "DRACO MALFOY",

                wizarding:
                    "And this is where the pattern becomes almost impossible for a Harry Potter fan to miss: Draco, the dragon in the sky, and Draco Malfoy in the wizarding archive.",

                personal:
                    "",

                final:
                    "By now, you probably understand the pattern."

            }

        };


        /* ====================================================
           STAR INTERACTIONS
           ==================================================== */

        stars.forEach(star => {

            star.addEventListener("click", () => {

                const key =
                    star.dataset.lore;

                const record =
                    lore[key];

                if (!record) return;


                discovered.add(key);


                /* -----------------------------------------
                   SELECT STAR
                   ----------------------------------------- */

                stars.forEach(item => {

                    item.classList.remove(
                        "selected"
                    );

                });


                star.classList.add(
                    "selected"
                );


                /* -----------------------------------------
                   BUILD ASTRONOMY FIRST
                   ----------------------------------------- */

                panel.innerHTML = `

                    <div class="hp-record">

                        <div class="hp-record-kicker">
                            CELESTIAL RECORD //
                            ${key.toUpperCase()}
                        </div>

                        <h2>
                            ${escapeHTML(record.title)}
                        </h2>

                        <div class="hp-record-subtitle">
                            ${escapeHTML(record.subtitle)}
                        </div>

                        <div class="hp-record-classification">
                            ${escapeHTML(record.classification)}
                        </div>

                        <div class="hp-record-divider"></div>

                        <div class="hp-section-label">
                            OBSERVATION
                        </div>

                        <p class="hp-astronomy">
                            ${escapeHTML(record.astronomy)}
                        </p>

                        <button
                            class="hp-discover"
                            id="discoverConnection"
                        >
                            [ DISCOVER SECONDARY CROSS-REFERENCE ]
                        </button>

                    </div>

                `;


                /* -----------------------------------------
                   PANEL ANIMATION
                   ----------------------------------------- */

                panel.classList.remove(
                    "hp-panel-flash"
                );

                void panel.offsetWidth;

                panel.classList.add(
                    "hp-panel-flash"
                );


                /* -----------------------------------------
                   DISCOVERY BUTTON
                   ----------------------------------------- */

                const discoverButton =
                    document.getElementById(
                        "discoverConnection"
                    );


                if (discoverButton) {

                    discoverButton.addEventListener(
                        "click",
                        () => {

                            revealWizardingConnection(
                                record,
                                key
                            );

                        },
                        { once: true }
                    );

                }


                /* -----------------------------------------
                   PROGRESS
                   ----------------------------------------- */

                progress.textContent =
                    `${discovered.size} / 6 CELESTIAL RECORDS DISCOVERED`;


                /* -----------------------------------------
                   FINAL GATE
                   ----------------------------------------- */

                if (discovered.size === 6) {

                    setTimeout(() => {

                        next.classList.remove(
                            "hidden"
                        );

                        next.scrollIntoView({
                            behavior: "smooth",
                            block: "center"
                        });

                    }, 1000);

                }

            });

        });


        /* ====================================================
           CONTINUE BUTTON
           ==================================================== */

        const akinatorButton =
            document.getElementById(
                "openAkinatorBtn"
            );


        if (akinatorButton) {

            akinatorButton.addEventListener(
                "click",
                launchAkinatorStage
            );

        }

    }


    /* ========================================================
       REVEAL WIZARDING CONNECTION
       ======================================================== */

    function revealWizardingConnection(
        record,
        key
    ) {

        const panel =
            document.getElementById(
                "hpLorePanel"
            );

        if (!panel) return;


        const existingSecondary =
            panel.querySelector(
                ".hp-secondary"
            );

        if (existingSecondary) return;


        const secondary =
            document.createElement("div");

        secondary.className =
            "hp-secondary";


        let personalBlock = "";


        if (record.personal) {

            personalBlock = `

                <div class="hp-personal">

                    <div class="hp-personal-title">
                        PERSONAL OBSERVATION
                    </div>

                    <p>
                        ${escapeHTML(record.personal)}
                    </p>

                </div>

            `;

        }


        secondary.innerHTML = `

            <div class="hp-cross-reference">
                WIZARDING ARCHIVE // CROSS-REFERENCE FOUND
            </div>

            <h3>
                ${escapeHTML(record.wizardTitle)}
            </h3>

            <p>
                ${escapeHTML(record.wizarding)}
            </p>

            ${personalBlock}

            <div class="hp-closing-line">
                ${escapeHTML(record.final)}
            </div>

        `;


        panel
            .querySelector(".hp-record")
            .appendChild(secondary);


        /* -----------------------------------------
           SCROLL SLIGHTLY
           ----------------------------------------- */

        setTimeout(() => {

            secondary.scrollIntoView({
                behavior: "smooth",
                block: "nearest"
            });

        }, 250);

    }


    /* ========================================================
       AKINATOR STAGE
       ======================================================== */

    function launchAkinatorStage() {

        if (!celestialConsole) return;


        celestialConsole.innerHTML = `

            <div class="akinator-stage">

                <div class="akinator-kicker">
                    ARCHIVE IV // MIND READING PROTOCOL
                </div>


                <div class="akinator-symbol">
                    ◈
                </div>


                <h1>
                    THE ARCHIVE HAS ONE
                    <br>
                    MORE SURPRISE.
                </h1>


                <p>
                You once said you wished for the power to read minds...
Now the archive holds something that can.
                
                </p>


                <div class="akinator-card">

                    <div class="akinator-question">
                        THINK OF SOMEONE.
                    </div>

                    <div class="akinator-sub">
                        Don't tell the archive.
                    </div>

                </div>


                <button
                    id="playAkinator"
                    class="archive-primary-btn"
                >
                    CHALLENGE THE MIND READER
                </button>


                <p class="akinator-note">
                   A thrilling  experience awaits
                </p>

            </div>

        `;


        const button =
            document.getElementById(
                "playAkinator"
            );


        if (!button) return;


        button.addEventListener(
            "click",
            () => {

                window.open(
                    AKINATOR_URL,
                    "_blank",
                    "noopener,noreferrer"
                );

                showHubbleGateway();

            }
        );

    }


    /* ========================================================
   FINAL HUBBLE GATEWAY
   ======================================================== */

function showHubbleGateway() {

    if (!celestialConsole) return;


    celestialConsole.innerHTML = `

        <div class="hubble-gateway">

            <div class="hubble-kicker">
                ARCHIVE IV // FINAL TRANSMISSION
            </div>


            <h1>
                YOU'VE SEEN THE UNIVERSE.
            </h1>


            <div class="hubble-divider"></div>


            <p class="hubble-question">
                NOW...
            </p>


            <h2>
                WHAT DID THE UNIVERSE
                <br>
                SEE ON YOUR BIRTHDAY?
            </h2>


            <p>
                There is one final place
                the archive should send you.
            </p>


            <p class="hubble-emphasis">
                You don't need to recreate it.
            </p>


            <button
                id="hubbleBtn"
                class="hubble-btn"
            >
                FIND YOUR BIRTHDAY IN THE UNIVERSE
            </button>


            <div class="hubble-footer">
                NASA // HUBBLE SPACE TELESCOPE
            </div>


            <!-- RETURN TO ARCHIVE -->

            <div class="archive-return-wrapper">

                <div class="archive-return-line"></div>

                <button
                    id="returnToArchiveBtn"
                    class="archive-return-btn"
                >
                    ✦ RETURN TO THE ARCHIVES ✦
                </button>

                <div class="archive-return-note">
                    CASE FILE // ARCHIVE IV
                </div>

            </div>

        </div>

    `;


    /* ====================================================
       HUBBLE BUTTON
       ==================================================== */

    const button =
        document.getElementById(
            "hubbleBtn"
        );


    if (button) {

        button.addEventListener(
            "click",
            () => {

                window.open(
                    HUBBLE_URL,
                    "_blank",
                    "noopener,noreferrer"
                );

            }
        );

    }


    /* ====================================================
       RETURN TO ARCHIVE BUTTON
       ==================================================== */

    const returnButton =
        document.getElementById(
            "returnToArchiveBtn"
        );


    if (returnButton) {

        returnButton.addEventListener(
            "click",
            returnToMainArchive
        );

    }

}

/* ========================================================
   RETURN TO MAIN ARCHIVE
   ======================================================== */

async function returnToMainArchive() {

    if (!celestialConsole) return;


    celestialConsole.innerHTML = `

        <div class="archive-return-screen">

            <div class="archive-return-symbol">
                ✦
            </div>

            <div class="archive-return-kicker">
                ARCHIVE IV // CONNECTION RESTORED
            </div>

            <h1>
                YOU'RE BACK.
            </h1>

            <div class="archive-return-divider"></div>

            <p>
                The universe has been explored.
            </p>

            <p>
                The stars have been catalogued.
            </p>

            <p>
                The names have been uncovered.
            </p>

            <p class="archive-return-emphasis">
                But the archive still has
                one final secret.
            </p>

            <button
                id="finalArchiveBtn"
                class="archive-primary-btn"
            >
                RETURN TO CASE FILE
            </button>

        </div>

    `;


    /* ====================================================
       RETURN TO MAIN CASE FILE
       ==================================================== */

    const finalButton =
        document.getElementById("finalArchiveBtn");

    if (!finalButton) return;

    finalButton.addEventListener("click", () => {

        window.location.href = "index.html";

    });

}
    /* ========================================================
       RETURN TO TERMINAL
       ======================================================== */

     if (terminalBack) {

        terminalBack.addEventListener(
            "click",
            () => {

                if (celestialScreen) {

                    celestialScreen.classList.add(
                        "hidden"
                    );

                }


                if (terminal) {

                    terminal.classList.remove(
                        "terminal-collapse"
                    );

                }


                if (topbar) {

                    topbar.classList.remove(
                        "terminal-collapse"
                    );

                }


                terminalBack.classList.add(
                    "hidden"
                );

            }
        );

    }


    /* ========================================================
       LOGIN EVENTS
       ======================================================== */

    if (loginBtn) {

        loginBtn.addEventListener(
            "click",
            authenticate
        );

    }


    if (passwordInput) {

        passwordInput.addEventListener(
            "keydown",
            event => {

                if (event.key === "Enter") {

                    authenticate();

                }

            }
        );

    }


    /* ========================================================
       START ARCHIVE
       ======================================================== */

    bootArchive();
 });