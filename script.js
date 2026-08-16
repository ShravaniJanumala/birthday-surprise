/* =========================================================
THE AKSHITHA ARCHIVES
MAIN SCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {


console.log("THE AKSHITHA ARCHIVES — SCRIPT LOADED");


/* =====================================================
   ELEMENTS
===================================================== */

const intro =
    document.getElementById("intro");

const archiveRoom =
    document.getElementById("archive-room");

const enterBtn =
    document.getElementById("enter");


const popup =
    document.getElementById("popup");

const popupBody =
    document.getElementById("popup-body");

const closePopup =
    document.getElementById("close-popup");


const progressFill =
    document.getElementById("progress-fill");

const progressText =
    document.getElementById("progress-text");


const libraryPage =
    document.getElementById("library-page");

const backLibrary =
    document.getElementById("back-library");

const nextPage =
    document.getElementById("next-page");

const scrapPage =
    document.getElementById("scrapPage");

const memoryTitle =
    document.getElementById("memoryTitle");

const memoryNumber =
    document.getElementById("memoryNumber");

const bookText =
    document.getElementById("bookText");

const pageNumber =
    document.getElementById("pageNumber");


/* =====================================================
   PROGRESS
===================================================== */

let progress =
    Number(localStorage.getItem("archiveProgress")) || 0;


const recovered =
    JSON.parse(
        localStorage.getItem("recoveredArchives") || "[]"
    );


function refreshProgress() {

    progressFill.style.width =
        progress + "%";

    progressText.innerText =
        progress + "%";

}


function updateProgress(amount, archiveName) {

    if (
        archiveName &&
        recovered.includes(archiveName)
    ) {
        refreshProgress();
        return;
    }


    progress += amount;


    if (progress > 100) {
        progress = 100;
    }


    localStorage.setItem(
        "archiveProgress",
        progress
    );


    if (archiveName) {

        recovered.push(archiveName);

        localStorage.setItem(
            "recoveredArchives",
            JSON.stringify(recovered)
        );

    }


    refreshProgress();

}


refreshProgress();



/* =====================================================
   OPEN MAIN ARCHIVE
===================================================== */

enterBtn.addEventListener("click", () => {

    console.log("OPEN THE ARCHIVE CLICKED");

    intro.classList.add("hidden");

    archiveRoom.classList.remove("hidden");

    archiveRoom.scrollTop = 0;

});



/* =====================================================
   POPUP
===================================================== */

function openPopup(title, message) {

    popupBody.innerHTML = `

        <h2>${title}</h2>

        <p>
            ${message}
        </p>

    `;

    popup.classList.remove("hidden");

}


closePopup.addEventListener("click", () => {

    popup.classList.add("hidden");

});


popup.addEventListener("click", (event) => {

    if (event.target === popup) {

        popup.classList.add("hidden");

    }

});



/* =====================================================
   ARCHIVE II — SCRAPBOOK MEMORIES
===================================================== */

const memories = [

    {
        title:
            "Every archive begins with a story.",

        text:
            "And some stories become important simply because of the people inside them."
    },


    {
        title:
            "The little things mattered.",

        text:
            "Some people don't realise the comfort they give to others. You do it effortlessly."
    },


    {
        title:
            "A quiet kind of magic.",

        text:
            "You make people feel included without even trying."
    },


    {
        title:
            "No spotlight required.",

        text:
            "You never ask for attention, yet people naturally enjoy being around you."
    },


    {
        title:
            "Definitely worth preserving.",

        text:
            "Those random funny surprised expressions deserved to be archived forever. 😂"
    },


    {
        title:
            "A page worth keeping.",

        text:
            "Some memories aren't perfect. That's exactly what makes them priceless."
    },


    {
        title:
            "Thank you.",

        text:
            "Thank you for every laugh, every conversation, every tiny moment and every memory we've shared."
    },


    {
        title:
            "Archive II — Complete.",

        text:
            "Happy 21st Birthday, Akshitha. Some memories deserve a permanent place in the archive. ❤️"
    }

];


let currentMemory = 0;

let isTurning = false;


function displayMemory() {

    const memory =
        memories[currentMemory];


    memoryTitle.innerText =
        memory.title;


    bookText.innerText =
        memory.text;


    memoryNumber.innerText =
        "MEMORY #" +
        String(currentMemory + 1).padStart(2, "0");


    pageNumber.innerText =
        String(currentMemory + 2).padStart(2, "0");


    if (
        currentMemory ===
        memories.length - 1
    ) {

        nextPage.innerText =
            "ARCHIVE II RECOVERED ✔";

    } else {

        nextPage.innerText =
            "Turn Page →";

    }

}



/* =====================================================
   OPEN SCRAPBOOK
===================================================== */

document
    .getElementById("objects")
    .addEventListener("click", () => {


        archiveRoom.classList.add("hidden");

        libraryPage.classList.remove("hidden");


        currentMemory = 0;

        isTurning = false;

        nextPage.disabled = false;

        displayMemory();


        /*
           Archive II counts as recovered only
           after the final memory is reached.
        */

    });



/* =====================================================
   TURN SCRAPBOOK PAGE
===================================================== */

nextPage.addEventListener("click", () => {


    if (isTurning) {
        return;
    }


    /*
       If the final memory is already showing,
       recover Archive II.
    */

    if (
        currentMemory ===
        memories.length - 1
    ) {

        updateProgress(
            20,
            "Archive II"
        );


        nextPage.innerText =
            "ARCHIVE II RECOVERED ✔";


        nextPage.disabled = true;


        return;

    }


    isTurning = true;


    /*
       Start page-turn animation.
    */

    scrapPage.classList.add("turning");


    setTimeout(() => {


        currentMemory++;


        displayMemory();


        /*
           Remove the turning state so the
           next page can be turned.
        */

        scrapPage.classList.remove("turning");


        /*
           Small paper-entry animation.
        */

        scrapPage.animate(

            [
                {
                    opacity: 0,
                    transform:
                        "rotateY(12deg)"
                },

                {
                    opacity: 1,
                    transform:
                        "rotateY(0deg)"
                }
            ],

            {
                duration: 650,
                easing:
                    "cubic-bezier(.2,.7,.2,1)"
            }

        );


        isTurning = false;


    }, 700);

});



/* =====================================================
   RETURN FROM SCRAPBOOK
===================================================== */

backLibrary.addEventListener("click", () => {

    libraryPage.classList.add("hidden");

    archiveRoom.classList.remove("hidden");

});



/* =====================================================
   PHOTO ARCHIVE
===================================================== */

document
    .getElementById("photos")
    .addEventListener("click", () => {


        recoverArchive(
            "Recovering Archive I...",
            "gallery.html",
            20,
            "Archive I"
        );

    });



/* =====================================================
   MUSIC ARCHIVE
===================================================== */

document
    .getElementById("music")
    .addEventListener("click", () => {


        recoverArchive(
            "Recovering Archive III...",
            "music.html",
            20,
            "Archive III"
        );

    });



/* =====================================================
   TERMINAL ARCHIVE
===================================================== */

document
    .getElementById("terminal")
    .addEventListener("click", () => {


        recoverArchive(
            "Recovering Archive IV...",
            "terminal.html",
            20,
            "Archive IV"
        );

    });



/* =====================================================
   FINAL ARCHIVE
===================================================== */

document
    .getElementById("gift")
    .addEventListener("click", () => {


        if (progress >= 80) {

            window.location.href =
                "gift.html";

        } else {

            openPopup(
                "ARCHIVE LOCKED",
                "Recover every archive before opening the final archive."
            );

        }

    });



/* =====================================================
   RECOVERY ANIMATION
===================================================== */

function recoverArchive(
    title,
    page,
    points,
    archiveName
) {


    /*
       Already recovered?
       Go directly to the archive.
    */

    if (recovered.includes(archiveName)) {

        window.location.href =
            page;

        return;

    }


    popup.classList.remove("hidden");


    popupBody.innerHTML = `

        <h2>
            ${title}
        </h2>


        <p
            id="statusText"
            class="recovery-status"
        >
            Initializing Recovery...
        </p>


        <div class="loader">

            <div
                id="loaderBar"
                class="loader-fill"
            ></div>

        </div>


        <p
            id="percent"
            class="loader-percent"
        >
            0%
        </p>

    `;


    const bar =
        document.getElementById("loaderBar");


    const status =
        document.getElementById("statusText");


    const percent =
        document.getElementById("percent");


    let width = 0;


    const loading =
        setInterval(() => {


            width++;


            bar.style.width =
                width + "%";


            percent.innerText =
                width + "%";


            if (width === 15) {

                status.innerText =
                    "Searching Memory Files...";

            }


            if (width === 35) {

                status.innerText =
                    "Decrypting Archive...";

            }


            if (width === 55) {

                status.innerText =
                    "Recovering Lost Memories...";

            }


            if (width === 75) {

                status.innerText =
                    "Restoring Archive Integrity...";

            }


            if (width === 95) {

                status.innerText =
                    "Archive Successfully Recovered ✔";

            }


            if (width >= 100) {


                clearInterval(loading);


                updateProgress(
                    points,
                    archiveName
                );


                setTimeout(() => {

                    window.location.href =
                        page;

                }, 700);

            }


        }, 25);

}



/* =====================================================
   TEST RESET
===================================================== */

window.resetArchive = function () {

    localStorage.removeItem(
        "archiveProgress"
    );

    localStorage.removeItem(
        "recoveredArchives"
    );


    progress = 0;

    recovered.length = 0;


    refreshProgress();


    console.log(
        "ARCHIVE PROGRESS RESET TO 0%"
    );

};


});
/* =====================================================
   BIBLE ARCHIVE
===================================================== */

const openBible =
    document.getElementById("openBible");


if (openBible) {

    openBible.addEventListener("click", () => {

        window.location.href = "bible.html";

    });

}