
// ==========================================
// THE AKSHITHA ARCHIVES
// FINAL ARCHIVE — COMPLETE gift.js
// ==========================================

// ==========================================
// ELEMENTS
// ==========================================

const giftScreen = document.getElementById("giftScreen");
const giftImage = document.getElementById("giftImage");
const giftContainer = document.getElementById("giftContainer");

const memoryContainer = document.getElementById("memoryContainer");

const envelopeScreen = document.getElementById("envelopeScreen");
const emojiEnvelope = document.getElementById("emojiEnvelope");
const realEnvelope = document.getElementById("realEnvelope");

const letterScreen = document.getElementById("letterScreen");
const paper = document.getElementById("paper");
const typingText = document.getElementById("typingText");

const endingScreen = document.getElementById("endingScreen");
const returnBtn = document.getElementById("returnBtn");

const bgMusic = document.getElementById("bgMusic");


// ==========================================
// FINAL LETTER
// ==========================================

const finalLetter = `Twenty one years.

Thousands of little moments.

Some lasted only seconds.

Some became unforgettable memories.

Some looked ordinary.

Yet somehow became priceless.

This archive was never really about folders.

It was always about you.

Thank you for every smile.

Thank you for every laugh.

Thank you for simply being yourself.

May this next chapter bring beautiful memories,

peaceful mornings,

wonderful adventures,

songs you'll always remember,

and countless reasons to smile.

Happy Birthday, Akshitha ❤️

— From someone who wanted these memories to last forever.`;


// ==========================================
// MEMORIES
// ==========================================

const memories = [

    {
        title: "Recovered Memory #01",
        text: "📷 Every birthday deserves to be remembered forever."
    },

    {
        title: "Recovered Memory #02",
        text: "😂 That crazy smile absolutely belonged in this archive."
    },

    {
        title: "Recovered Memory #03",
        text: "👭 Some photos aren't perfect... they're priceless."
    },

    {
        title: "Recovered Memory #04",
        text: "💛 Thank you for every memory we've shared."
    }

];


// ==========================================
// INITIAL STATE
// ==========================================

createStars();


// ==========================================
// STARS
// ==========================================

function createStars() {

    const stars = document.getElementById("stars");

    if (!stars) return;

    for (let i = 0; i < 150; i++) {

        const star = document.createElement("div");

        star.className = "star";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.animationDuration =
            (2 + Math.random() * 4) + "s";

        star.style.animationDelay =
            (Math.random() * 4) + "s";

        stars.appendChild(star);
    }
}


// ==========================================
// GIFT CLICK
// ==========================================

giftImage.addEventListener("click", openGift);

function openGift() {

    giftImage.style.pointerEvents = "none";

    // Music
    if (bgMusic) {

        bgMusic.volume = 0;

        bgMusic.play().catch(() => {});

        const fade = setInterval(() => {

            if (bgMusic.volume < 0.45) {

                bgMusic.volume += 0.05;

            } else {

                clearInterval(fade);

            }

        }, 180);
    }


    // Gift animation
    giftImage.animate(

        [
            {
                transform: "scale(1)"
            },

            {
                transform: "scale(1.12) rotate(-5deg)"
            },

            {
                transform: "scale(.9) rotate(5deg)"
            },

            {
                transform: "scale(1.15)"
            },

            {
                transform: "scale(0)",
                opacity: 0
            }
        ],

        {
            duration: 1200,
            easing: "ease-in-out",
            fill: "forwards"
        }

    );


    createSparkles();
    createHearts();


    // Completely remove gift area
    setTimeout(() => {

        giftContainer.style.display = "none";

        const hint = document.getElementById("giftHint");

        if (hint) {
            hint.style.display = "none";
        }

        showMemory(0);

    }, 1300);
}


// ==========================================
// SPARKLES
// ==========================================

function createSparkles() {

    for (let i = 0; i < 90; i++) {

        const spark = document.createElement("div");

        spark.innerHTML =
            ["✨", "⭐", "🌟", "💛"]
            [Math.floor(Math.random() * 4)];

        spark.style.position = "fixed";

        spark.style.left =
            window.innerWidth / 2 + "px";

        spark.style.top =
            window.innerHeight / 2 + "px";

        spark.style.fontSize =
            (18 + Math.random() * 22) + "px";

        spark.style.pointerEvents = "none";

        spark.style.zIndex = "9999";

        document.body.appendChild(spark);


        const x =
            Math.random() * 900 - 450;

        const y =
            Math.random() * -700;

        setTimeout(() => {

            spark.animate(

                [
                    {
                        transform: "translate(0,0) scale(1)",
                        opacity: 1
                    },

                    {
                        transform:
                            `translate(${x}px,${y}px)
                             rotate(${Math.random() * 720}deg)
                             scale(.4)`,

                        opacity: 0
                    }
                ],

                {
                    duration: 2500,
                    easing: "ease-out",
                    fill: "forwards"
                }

            );

        }, 30);


        setTimeout(() => {

            spark.remove();

        }, 2700);
    }
}


// ==========================================
// HEARTS
// ==========================================

function createHearts() {

    for (let i = 0; i < 20; i++) {

        const heart = document.createElement("div");

        heart.innerHTML = "❤️";

        heart.style.position = "fixed";

        heart.style.left =
            (45 + Math.random() * 10) + "%";

        heart.style.bottom = "140px";

        heart.style.fontSize = "28px";

        heart.style.pointerEvents = "none";

        heart.style.zIndex = "9999";

        document.body.appendChild(heart);


        setTimeout(() => {

            heart.animate(

                [
                    {
                        transform: "translateY(0) scale(.8)",
                        opacity: 1
                    },

                    {
                        transform:
                            `translate(
                                ${Math.random() * 160 - 80}px,
                                -350px
                            )
                            scale(1.3)`,

                        opacity: 0
                    }
                ],

                {
                    duration: 4000,
                    easing: "ease-out",
                    fill: "forwards"
                }

            );

        }, 80);


        setTimeout(() => {

            heart.remove();

        }, 4200);
    }
}


// ==========================================
// MEMORY CARDS
// ==========================================

function showMemory(index) {

    if (index >= memories.length) {

        memoryContainer.innerHTML = "";

        setTimeout(() => {

            showEnvelope();

        }, 800);

        return;
    }


    memoryContainer.innerHTML = "";


    const card = document.createElement("div");

    card.className = "memoryCard";


    card.innerHTML = `

        <h2>${memories[index].title}</h2>

        <p>${memories[index].text}</p>

    `;


    memoryContainer.appendChild(card);


    card.animate(

        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-40%) scale(.9)"
            },

            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1)"
            }
        ],

        {
            duration: 700,
            fill: "forwards"
        }
    );


    // Stay visible
    setTimeout(() => {

        card.animate(

            [
                {
                    opacity: 1
                },

                {
                    opacity: 0
                }
            ],

            {
                duration: 700,
                fill: "forwards"
            }

        );


        setTimeout(() => {

            showMemory(index + 1);

        }, 700);

    }, 2600);
}


// ==========================================
// SHOW ENVELOPE
// ==========================================

function showEnvelope() {

    envelopeScreen.classList.remove("hidden");


    // IMPORTANT:
    // Remove hidden class instead of changing display,
    // because CSS has !important.

    emojiEnvelope.style.display = "flex";

    realEnvelope.classList.add("hidden");

    realEnvelope.style.opacity = "0";

    realEnvelope.style.transform = "scale(.7)";
}


// ==========================================
// CLICK EMOJI ENVELOPE
// ==========================================

emojiEnvelope.addEventListener("click", openEmojiEnvelope);


function openEmojiEnvelope() {

    emojiEnvelope.style.pointerEvents = "none";


    emojiEnvelope.animate(

        [
            {
                transform: "scale(1)",
                opacity: 1
            },

            {
                transform: "scale(.2)",
                opacity: 0
            }
        ],

        {
            duration: 700,
            easing: "ease-in-out",
            fill: "forwards"
        }

    );


    setTimeout(() => {

        emojiEnvelope.style.display = "none";


        // FIXED:
        // Remove hidden class.
        realEnvelope.classList.remove("hidden");

        realEnvelope.style.display = "block";


        realEnvelope.animate(

            [
                {
                    opacity: 0,
                    transform: "scale(.7)"
                },

                {
                    opacity: 1,
                    transform: "scale(1)"
                }
            ],

            {
                duration: 900,
                easing: "ease-out",
                fill: "forwards"
            }

        );

    }, 700);
}


// ==========================================
// CLICK REAL ENVELOPE
// ==========================================

realEnvelope.addEventListener("click", openRealEnvelope);


function openRealEnvelope() {

    realEnvelope.style.pointerEvents = "none";


    realEnvelope.animate(

        [
            {
                transform: "scale(1)",
                opacity: 1
            },

            {
                transform: "scale(1.06)",
                opacity: 1
            },

            {
                transform: "scale(.85)",
                opacity: 0
            }
        ],

        {
            duration: 900,
            easing: "ease-in-out",
            fill: "forwards"
        }

    );


    setTimeout(() => {

        envelopeScreen.classList.add("hidden");

        letterScreen.classList.remove("hidden");

        paper.scrollTop = 0;

        typingText.textContent = "";

        startTypewriter();

    }, 900);
}


// ==========================================
// TYPEWRITER
// ==========================================

function startTypewriter() {

    typingText.textContent = "";

    let index = 0;

    const speed = 38;


    const timer = setInterval(() => {

        if (index >= finalLetter.length) {

            clearInterval(timer);

            showSignature();

            return;
        }


        typingText.textContent +=
            finalLetter.charAt(index);

        index++;


        // IMPORTANT:
        // Scroll the PAPER, not the text.
        paper.scrollTop = paper.scrollHeight;


    }, speed);
}


// ```javascript
// ==========================================
// SIGNATURE + CINEMATIC ENVELOPE CLOSE
// ==========================================

function showSignature() {

    const signature = document.createElement("div");

    signature.id = "signature";

    signature.innerHTML = `

        <br><br>

        <h2 style="color:#9b1d30;">
            ❤️ Happy Birthday ❤️
        </h2>

        <h3>
            — With best wishes
        </h3>

    `;

    signature.style.opacity = "0";
    signature.style.transition = "opacity 2s ease";

    typingText.appendChild(signature);

    setTimeout(() => {

        signature.style.opacity = "1";

        paper.scrollTop = paper.scrollHeight;

    }, 200);


    // Let her see the signature
    setTimeout(() => {

        cinematicEnvelopeClose();

    }, 4500);
}


// ==========================================
// CINEMATIC ENVELOPE CLOSING
// ==========================================

function cinematicEnvelopeClose() {

    // Create cinematic overlay
    const cinematic = document.createElement("div");

    cinematic.id = "cinematicEnding";

    cinematic.innerHTML = `

        <div id="signalNoise"></div>

        <div id="signalText">
            SIGNAL LOST
        </div>

        <div id="recoveryText">
            DISPLAY RECOVERY...
        </div>

        <div id="ledBoard">

            <div id="ledScanlines"></div>

            <div id="ledText"></div>

        </div>

    `;

    document.body.appendChild(cinematic);


    // ------------------------------------------
    // STEP 1 — CAMERA PULL BACK
    // ------------------------------------------

    paper.animate(

        [
            {
                transform: "scale(1)",
                opacity: 1
            },

            {
                transform: "scale(.92)",
                opacity: .8
            },

            {
                transform: "scale(.72)",
                opacity: 0
            }

        ],

        {
            duration: 1600,
            easing: "ease-in-out",
            fill: "forwards"
        }

    );


    // ------------------------------------------
    // STEP 2 — MUSIC CUTS
    // ------------------------------------------

    if (bgMusic) {

        const fade = setInterval(() => {

            if (bgMusic.volume > 0.03) {

                bgMusic.volume -= 0.06;

            } else {

                clearInterval(fade);

                bgMusic.pause();

            }

        }, 80);

    }


    // ------------------------------------------
    // STEP 3 — SCREEN GOES DARK
    // ------------------------------------------

    setTimeout(() => {

        letterScreen.classList.add("hidden");

        cinematic.classList.add("blackout");

    }, 1500);


    // ------------------------------------------
    // STEP 4 — SIGNAL LOST
    // ------------------------------------------

    setTimeout(() => {

        cinematic.classList.add("signalGlitch");

        document.getElementById("signalText")
            .classList.add("showSignal");

    }, 2300);


    // ------------------------------------------
    // STEP 5 — SIGNAL DISAPPEARS
    // ------------------------------------------

    setTimeout(() => {

        document.getElementById("signalText")
            .classList.remove("showSignal");

    }, 3300);


    // ------------------------------------------
    // STEP 6 — RECOVERY MESSAGE
    // ------------------------------------------

    setTimeout(() => {

        document.getElementById("recoveryText")
            .classList.add("showRecovery");

    }, 3900);


    // ------------------------------------------
    // STEP 7 — RECOVERY DISAPPEARS
    // ------------------------------------------

    setTimeout(() => {

        document.getElementById("recoveryText")
            .classList.remove("showRecovery");

    }, 5100);


    // ------------------------------------------
    // STEP 8 — GIANT LED SCREEN
    // ------------------------------------------

    setTimeout(() => {

        const board =
            document.getElementById("ledBoard");

        board.classList.add("boardPowerOn");

    }, 5600);


    // ------------------------------------------
    // STEP 9 — FIRST MESSAGE
    // ------------------------------------------

    setTimeout(() => {

        showLEDMessage(

            `SOME MEMORIES WERE NEVER MEANT
             <span>TO STAY INSIDE ARCHIVES.</span>`

        );

    }, 6800);


    // ------------------------------------------
    // STEP 10 — TURN SCREEN OFF
    // ------------------------------------------

    setTimeout(() => {

        const board =
            document.getElementById("ledBoard");

        board.classList.remove("messageVisible");

        board.classList.add("boardPowerOff");

    }, 10500);


    // ------------------------------------------
    // STEP 11 — SECOND MESSAGE
    // ------------------------------------------

    setTimeout(() => {

        const board =
            document.getElementById("ledBoard");

        board.classList.remove("boardPowerOff");

        board.classList.add("boardPowerOn");

        setTimeout(() => {

            showLEDMessage(

                `THEY WERE ALWAYS MEANT
                 <span>TO STAY INSIDE HEARTS ❤️</span>`

            );

        }, 700);

    }, 11900);


    // ------------------------------------------
    // STEP 12 — FINISH
    // ------------------------------------------

    setTimeout(() => {

        const board =
            document.getElementById("ledBoard");

        board.classList.remove("messageVisible");

        board.classList.add("boardPowerOff");

    }, 15800);


    setTimeout(() => {

        cinematic.remove();

        showArchiveComplete();

    }, 17400);
}


// ==========================================
// LED MESSAGE
// ==========================================

function showLEDMessage(text) {

    const board =
        document.getElementById("ledBoard");

    const ledText =
        document.getElementById("ledText");

    ledText.innerHTML = text;

    board.classList.add("messageVisible");
}


// ==========================================
// ARCHIVE COMPLETE
// ==========================================

function showArchiveComplete() {

    endingScreen.classList.remove("hidden");

    const box =
        document.querySelector(".endingBox");

    box.animate(

        [
            {
                transform: "scale(.4)",
                opacity: 0
            },

            {
                transform: "scale(1.08)",
                opacity: 1
            },

            {
                transform: "scale(1)",
                opacity: 1
            }

        ],

        {
            duration: 1400,
            easing: "cubic-bezier(.16,1,.3,1)",
            fill: "forwards"
        }

    );
}


// ==========================================
// RETURN BUTTON
// ==========================================

returnBtn.addEventListener("click", () => {

    if (!bgMusic) {

        location.href = "index.html";

        return;

    }

    bgMusic.pause();

    location.href = "index.html";

});


// ==========================================
// CINEMATIC ENDING CSS
// ==========================================

const cinematicStyle =
document.createElement("style");

cinematicStyle.innerHTML = `

/* =========================================
   CINEMATIC BLACKOUT
========================================= */

#cinematicEnding {

    position: fixed;

    inset: 0;

    background: #000;

    z-index: 999999;

    overflow: hidden;

    opacity: 1;

    transition:
        background 1s ease;

}


/* =========================================
   STATIC / DIGITAL NOISE
========================================= */

#signalNoise {

    position: absolute;

    inset: 0;

    opacity: 0;

    pointer-events: none;

    background:

        repeating-linear-gradient(
            0deg,
            rgba(255,255,255,.035) 0px,
            rgba(255,255,255,.035) 1px,
            transparent 1px,
            transparent 4px
        );

}


#cinematicEnding.signalGlitch
#signalNoise {

    opacity: .8;

    animation:
        glitchNoise .12s infinite;

}


@keyframes glitchNoise {

    0% {
        transform: translate(0);
        opacity: .2;
    }

    25% {
        transform: translate(-3px,2px);
        opacity: .8;
    }

    50% {
        transform: translate(3px,-2px);
        opacity: .4;
    }

    75% {
        transform: translate(-2px,-1px);
        opacity: .9;
    }

    100% {
        transform: translate(0);
        opacity: .3;
    }

}


/* =========================================
   SIGNAL LOST
========================================= */

#signalText {

    position: absolute;

    left: 50%;
    top: 50%;

    transform:
        translate(-50%,-50%)
        scale(.8);

    color: #ff3b3b;

    font-family:
        monospace;

    font-size:
        clamp(18px,3vw,32px);

    letter-spacing:
        7px;

    opacity: 0;

    text-shadow:
        0 0 12px rgba(255,0,0,.7);

}


#signalText.showSignal {

    opacity: 1;

    animation:
        signalFlicker .8s steps(2);

}


@keyframes signalFlicker {

    0% { opacity:0; }

    15% { opacity:1; }

    25% { opacity:.2; }

    40% { opacity:1; }

    55% { opacity:.1; }

    70% { opacity:1; }

    100% { opacity:1; }

}


/* =========================================
   DISPLAY RECOVERY
========================================= */

#recoveryText {

    position: absolute;

    left: 50%;
    top: 50%;

    transform:
        translate(-50%,-50%);

    color: #e9e9e9;

    font-family:
        monospace;

    font-size:
        clamp(16px,2.5vw,27px);

    letter-spacing:
        5px;

    opacity: 0;

}


#recoveryText.showRecovery {

    opacity: 1;

    animation:
        recoveryPulse 1.1s ease-in-out infinite;

}


@keyframes recoveryPulse {

    0%,100% {
        opacity:.35;
    }

    50% {
        opacity:1;
    }

}


/* =========================================
   GIANT LED BOARD
========================================= */

#ledBoard {

    position: absolute;

    left: 50%;
    top: 50%;

    width: 12vw;
    height: 4vh;

    transform:
        translate(-50%,-50%)
        scaleX(.05)
        scaleY(.05);

    background:

        linear-gradient(
            180deg,
            #090909,
            #151515
        );

    border:
        1px solid
        rgba(255,255,255,.15);

    box-shadow:
        0 0 0 rgba(255,255,255,0);

    opacity: 0;

    overflow: hidden;

    transition:
        width 1.3s cubic-bezier(.16,1,.3,1),
        height 1.3s cubic-bezier(.16,1,.3,1),
        transform 1.3s cubic-bezier(.16,1,.3,1),
        opacity .6s ease,
        box-shadow 1.3s ease;

}


#ledBoard.boardPowerOn {

    width: 94vw;

    height: 62vh;

    transform:
        translate(-50%,-50%)
        scale(1);

    opacity: 1;

    box-shadow:

        0 0 25px rgba(255,255,255,.08),

        0 0 80px rgba(255,255,255,.05);

}


/* =========================================
   LED SCANLINES
========================================= */

#ledScanlines {

    position: absolute;

    inset: 0;

    pointer-events: none;

    background:

        repeating-linear-gradient(
            0deg,
            transparent 0px,
            transparent 4px,
            rgba(255,255,255,.025) 5px,
            transparent 6px
        );

    opacity: .8;

}


/* =========================================
   LED TEXT
========================================= */

#ledText {

    position: absolute;

    inset: 0;

    display: flex;

    flex-direction: column;

    justify-content: center;

    align-items: center;

    text-align: center;

    padding: 6vw;

    box-sizing: border-box;

    color: #f5f5f5;

    font-family:
        Arial,
        Helvetica,
        sans-serif;

    font-weight: 800;

    font-size:
        clamp(24px,5vw,76px);

    line-height: 1.15;

    letter-spacing:
        clamp(2px,.5vw,8px);

    opacity: 0;

    transform:
        scale(.92);

    text-shadow:
        0 0 8px rgba(255,255,255,.35),

        0 0 25px rgba(255,255,255,.12);

}


#ledText span {

    margin-top: 22px;

    font-size:
        .72em;

    opacity: .9;

}


/* =========================================
   MESSAGE ACTIVATION
========================================= */

#ledBoard.messageVisible #ledText {

    opacity: 1;

    transform: scale(1);

    transition:
        opacity .7s ease,
        transform .7s cubic-bezier(.16,1,.3,1);

    animation:
        ledFlicker 1.1s ease;

}


@keyframes ledFlicker {

    0% {
        opacity:0;
        transform:scale(.98);
    }

    15% {
        opacity:.7;
    }

    22% {
        opacity:.2;
    }

    35% {
        opacity:1;
    }

    100% {
        opacity:1;
        transform:scale(1);
    }

}


/* =========================================
   POWER OFF
========================================= */

#ledBoard.boardPowerOff {

    width: 12vw;

    height: 4vh;

    transform:
        translate(-50%,-50%)
        scaleX(.02)
        scaleY(.02);

    opacity: 0;

    box-shadow:
        0 0 40px rgba(255,255,255,.2);

    transition:
        all .9s cubic-bezier(.7,0,.84,0);

}


/* =========================================
   MOBILE
========================================= */

@media(max-width:600px){

    #ledBoard.boardPowerOn {

        width: 96vw;

        height: 55vh;

    }

    #ledText {

        font-size:
            clamp(21px,7vw,42px);

        padding: 8vw;

    }

}

`;

document.head.appendChild(cinematicStyle);


// ==========================================
// SHOOTING STARS
// ==========================================

setInterval(() => {

    const star = document.createElement("div");

    star.style.position = "fixed";

    star.style.left =
        Math.random() * window.innerWidth + "px";

    star.style.top = "-20px";

    star.style.width = "3px";

    star.style.height = "90px";

    star.style.background =
        "linear-gradient(white,transparent)";

    star.style.transform =
        "rotate(35deg)";

    star.style.opacity = ".9";

    star.style.pointerEvents = "none";

    star.style.zIndex = "1";


    document.body.appendChild(star);


    star.animate(

        [
            {
                transform:
                    "translate(0,0) rotate(35deg)",
                opacity: 1
            },

            {
                transform:
                    "translate(350px,500px) rotate(35deg)",
                opacity: 0
            }

        ],

        {
            duration: 1800,
            easing: "ease-in",
            fill: "forwards"
        }

    );


    setTimeout(() => {

        star.remove();

    },1800);

},4500);

