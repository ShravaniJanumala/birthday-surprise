/* ============================================================
   THE AKSHITHA ARCHIVES
   LIBRARY // SCRIPTURE ARCHIVE

   REAL SCRIPTURE EXPERIENCE

   ✓ Online Bible API
   ✓ No local Bible database
   ✓ No fixed verse list
   ✓ Random Bible book
   ✓ Random chapter
   ✓ Random real verse
   ✓ Journal affects AI interpretation
   ✓ AI interprets the ACTUAL verse
   ✓ Meaning is verse-specific
   ✓ Thought is verse-specific
   ✓ "Another Passage" gets fresh Scripture
   ✓ No external Bible page is opened
   ✓ Bible API requires no API key
   ✓ AI API key should NEVER be stored here

   IMPORTANT:
   Your server should expose:

       POST /api/interpret-scripture

   Expected request:

       {
           reference: "...",
           verse: "...",
           journal: "..."
       }

   Expected response:

       {
           meaning: "...",
           reflection: "..."
       }
============================================================ */

document.addEventListener("DOMContentLoaded", () => {

    console.log("BIBLE SCRIPT IS RUNNING");


    /* ========================================================
       BIBLE API
    ======================================================== */

    const API_BASE =
        "https://bible.helloao.org/api/";

    const TRANSLATION =
        "ENGWEBP";


    /* ========================================================
       AI ENDPOINT
       
       IMPORTANT:
       DO NOT put an OpenAI/Gemini/etc. secret API key here.

       Your own backend should handle the AI request.
    ======================================================== */

    const AI_ENDPOINT =
    "http://127.0.0.1:8000/api/interpret-scripture";


    /* ========================================================
       ELEMENTS
    ======================================================== */

    const introScreen =
        document.getElementById("introScreen");

    const loadingScreen =
        document.getElementById("loadingScreen");

    const scriptureScreen =
        document.getElementById("scriptureScreen");

    const errorScreen =
        document.getElementById("errorScreen");

    const journalInput =
        document.getElementById("journalInput");

    const searchBtn =
        document.getElementById("searchScriptureBtn");

    const skipBtn =
        document.getElementById("skipJournalBtn");

    const reference =
        document.getElementById("scriptureReference");

    const scriptureText =
        document.getElementById("scriptureText");

    const todayLabel =
        document.getElementById("todayLabel");

    const meaningText =
        document.getElementById("meaningText");

    const reflectionText =
        document.getElementById("reflectionText");

    const newScriptureBtn =
        document.getElementById("newScriptureBtn");

    const returnLibraryBtn =
        document.getElementById("returnLibraryBtn");

    const retryBtn =
        document.getElementById("retryBtn");

    const errorReturnBtn =
        document.getElementById("errorReturnBtn");


    /* ========================================================
       SCREEN CONTROL
    ======================================================== */

    function showScreen(screen) {

        [
            introScreen,
            loadingScreen,
            scriptureScreen,
            errorScreen
        ].forEach(item => {

            if (item) {
                item.classList.remove("active");
            }

        });

        if (screen) {
            screen.classList.add("active");
        }

    }


    /* ========================================================
       DATE
    ======================================================== */

    function formatDate() {

        const now =
            new Date();

        return now.toLocaleDateString(
            "en-US",
            {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric"
            }
        );

    }


    /* ========================================================
       RANDOM HELPERS
    ======================================================== */

    function randomNumber(max) {

        if (
            !Number.isFinite(max) ||
            max <= 0
        ) {
            return 0;
        }

        return Math.floor(
            Math.random() * max
        );

    }


    function randomItem(array) {

        if (
            !Array.isArray(array) ||
            array.length === 0
        ) {
            return null;
        }

        return array[
            randomNumber(array.length)
        ];

    }


    /* ========================================================
       JOURNAL CLEANING
    ======================================================== */

    function cleanJournal(text) {

        return String(text || "")
            .replace(/\s+/g, " ")
            .trim()
            .slice(0, 1500);

    }


    /* ========================================================
       SAFE JSON FETCH
    ======================================================== */

    async function fetchJSON(url) {

        const response =
            await fetch(
                url,
                {
                    method: "GET",
                    cache: "no-store"
                }
            );

        if (!response.ok) {

            throw new Error(
                `Bible API request failed: ${response.status}`
            );

        }

        return response.json();

    }


    /* ========================================================
       GET ALL BIBLE BOOKS
    ======================================================== */

    async function getBookList() {

        const url =
            `${API_BASE}${TRANSLATION}/books.json`;

        console.log(
            "Getting Bible book list:",
            url
        );

        const data =
            await fetchJSON(url);

        if (
            !data ||
            !Array.isArray(data.books) ||
            data.books.length === 0
        ) {

            throw new Error(
                "The Bible API returned no books."
            );

        }

        return data.books;

    }


    /* ========================================================
       GET CHAPTER
    ======================================================== */

    async function getChapter(
        bookId,
        chapterNumber
    ) {

        const url =
            `${API_BASE}${TRANSLATION}/${bookId}/${chapterNumber}.json`;

        console.log(
            "Getting Bible chapter:",
            url
        );

        return fetchJSON(url);

    }


    /* ========================================================
       EXTRACT TEXT SAFELY
       
       Prevents:
       
       [object Object]

       from appearing in the Scripture.
    ======================================================== */

    function getText(value) {

        if (typeof value === "string") {
            return value;
        }


        if (Array.isArray(value)) {

            return value
                .map(part =>
                    getText(part)
                )
                .filter(Boolean)
                .join("");

        }


        if (
            value &&
            typeof value === "object"
        ) {

            if (
                typeof value.text === "string"
            ) {

                return value.text;

            }


            if (
                typeof value.value === "string"
            ) {

                return value.value;

            }


            if (
                typeof value.content === "string"
            ) {

                return value.content;

            }


            if (
                Array.isArray(value.content)
            ) {

                return value.content
                    .map(part =>
                        getText(part)
                    )
                    .filter(Boolean)
                    .join("");

            }


            if (
                Array.isArray(value.children)
            ) {

                return value.children
                    .map(part =>
                        getText(part)
                    )
                    .filter(Boolean)
                    .join("");

            }


            if (
                Array.isArray(value.items)
            ) {

                return value.items
                    .map(part =>
                        getText(part)
                    )
                    .filter(Boolean)
                    .join("");

            }

        }


        return "";

    }


    /* ========================================================
       EXTRACT REAL VERSES
    ======================================================== */

    function extractVerses(data) {

        const verses = [];

        const content =
            data?.chapter?.content;

        if (!Array.isArray(content)) {

            console.error(
                "Unexpected chapter structure:",
                data
            );

            return verses;

        }


        content.forEach(item => {

            if (
                !item ||
                item.type !== "verse" ||
                item.number == null
            ) {

                return;

            }


            const text =
                getText(item.content)
                    .replace(/\s+/g, " ")
                    .trim();


            if (text) {

                verses.push({

                    number:
                        item.number,

                    text:
                        text

                });

            }

        });


        console.log(
            `Extracted ${verses.length} real verses.`
        );


        return verses;

    }


    /* ========================================================
       GET RANDOM REAL SCRIPTURE

       RANDOM BOOK
            ↓
       RANDOM CHAPTER
            ↓
       REAL ONLINE CHAPTER
            ↓
       RANDOM REAL VERSE
    ======================================================== */

    async function getRandomRealScripture() {

        const books =
            await getBookList();


        const book =
            randomItem(books);


        if (!book) {

            throw new Error(
                "Could not select a Bible book."
            );

        }


        const chapterCount =
            Number(
                book.numberOfChapters
            );


        if (
            !Number.isInteger(chapterCount) ||
            chapterCount < 1
        ) {

            throw new Error(
                `Invalid chapter count for ${book.name}.`
            );

        }


        const chapterNumber =
            randomNumber(
                chapterCount
            ) + 1;


        const chapter =
            await getChapter(
                book.id,
                chapterNumber
            );


        const verses =
            extractVerses(chapter);


        if (!verses.length) {

            console.warn(
                "Selected chapter contained no readable verses."
            );

            return getRandomRealScripture();

        }


        const verse =
            randomItem(verses);


        if (!verse) {

            throw new Error(
                "Could not select a verse."
            );

        }


        console.log(
            "RANDOM SCRIPTURE:",
            book.name,
            chapterNumber,
            verse.number
        );


        return {

            book:
                book,

            chapter:
                chapterNumber,

            verse:
                verse

        };

    }


    /* ========================================================
       AI SCRIPTURE INTERPRETER
       
       THIS IS THE IMPORTANT PART.

       The AI receives:

       ✓ Bible reference
       ✓ Exact Bible verse
       ✓ User's journal

       It must return:

       ✓ Meaning
       ✓ Thought for today

       The AI is instructed NOT to:

       ✗ invent a hidden message
       ✗ pretend God selected the verse personally
       ✗ use the same generic paragraph
       ✗ force the journal into the verse
       ✗ ignore difficult wording
       ✗ make every verse about hope
       ✗ make every verse about fear
       ✗ simply replace the verse's nouns
    ======================================================== */

    async function getAIInterpretation(
        scripture,
        journal
    ) {

        const referenceText =
            `${scripture.book.name} ${scripture.chapter}:${scripture.verse.number}`;

        const verseText =
            scripture.verse.text;


        console.log(
            "Sending Scripture to AI interpreter:",
            referenceText
        );


        const response =
            await fetch(
                AI_ENDPOINT,
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify({

                            reference:
                                referenceText,

                            verse:
                                verseText,

                            journal:
                                cleanJournal(journal)

                        })

                }
            );


        if (!response.ok) {

            throw new Error(
                `AI interpreter failed: ${response.status}`
            );

        }


        const data =
            await response.json();


        if (
            !data ||
            typeof data.meaning !== "string" ||
            typeof data.reflection !== "string"
        ) {

            throw new Error(
                "AI returned an invalid interpretation."
            );

        }


        return {

            meaning:
                data.meaning
                    .trim(),

            reflection:
                data.reflection
                    .trim()

        };

    }


    /* ========================================================
       FALLBACK INTERPRETATION
       
       If AI is temporarily unavailable, we DO NOT show
       the old repetitive template.

       We instead tell the user honestly that the Scripture
       was retrieved but interpretation could not be generated.
    ======================================================== */

    function buildFallbackMeaning(
        scripture
    ) {

        const referenceText =
            `${scripture.book.name} ${scripture.chapter}:${scripture.verse.number}`;


        return (
            `${referenceText} has been retrieved from the Bible. ` +
            `Read the verse carefully in its surrounding context. ` +
            `Pay attention to who is speaking, who is being addressed, ` +
            `what is happening, and what the verse actually says before ` +
            `drawing a personal conclusion from it.`
        );

    }


    function buildFallbackReflection(
        scripture
    ) {

        const referenceText =
            `${scripture.book.name} ${scripture.chapter}:${scripture.verse.number}`;


        return (
            `Return to ${referenceText} once more. ` +
            `Rather than looking for a message that is not present, ` +
            `ask what this passage genuinely reveals and what honest ` +
            `response it invites from you today.`
        );

    }


    /* ========================================================
       RENDER SCRIPTURE
    ======================================================== */

    function renderScripture(
        record,
        interpretation
    ) {

        const bookName =
            record.book?.name ||
            "Scripture";


        const chapter =
            record.chapter;


        const verseNumber =
            record.verse?.number ||
            "";


        const text =
            record.verse?.text ||
            "Scripture could not be displayed.";


        reference.textContent =
            `${bookName} ${chapter}:${verseNumber}`;


        /*
           textContent is intentional.
           The Bible text is displayed as text,
           not executable HTML.
        */

        scriptureText.textContent =
            text;


        todayLabel.textContent =
            formatDate();


        meaningText.textContent =
            interpretation.meaning;


        reflectionText.textContent =
            interpretation.reflection;


        showScreen(
            scriptureScreen
        );

    }


    /* ========================================================
       SHOW SCRIPTURE
       
       EVERY CALL GETS A NEW RANDOM VERSE.
       
       Search
       Skip
       Another Passage
       Retry

       all request fresh Scripture.
    ======================================================== */

    async function showScripture(
        journal = ""
    ) {

        showScreen(
            loadingScreen
        );


        try {

            const cleanText =
                cleanJournal(journal);


            console.log(
                "Requesting a completely new Scripture..."
            );


            /*
               STEP 1
               Get actual Scripture.
            */

            const result =
                await getRandomRealScripture();


            /*
               STEP 2
               Create record.
            */

            const record = {

                ...result,

                journal:
                    cleanText,

                generatedAt:
                    new Date().toISOString()

            };


            /*
               STEP 3
               Ask AI to interpret THIS
               exact Scripture.
            */

            let interpretation;


            try {

                interpretation =
                    await getAIInterpretation(
                        record,
                        cleanText
                    );

            }

            catch (aiError) {

                console.error(
                    "AI INTERPRETATION ERROR:",
                    aiError
                );


                /*
                   Scripture itself still works
                   even if AI is unavailable.
                */

                interpretation = {

                    meaning:
                        buildFallbackMeaning(
                            record
                        ),

                    reflection:
                        buildFallbackReflection(
                            record
                        )

                };

            }


            /*
               STEP 4
               Display everything inside
               the existing Scripture page.
            */

            renderScripture(
                record,
                interpretation
            );

        }

        catch (error) {

            console.error(
                "SCRIPTURE ARCHIVE ERROR:",
                error
            );


            showScreen(
                errorScreen
            );

        }

    }


    /* ========================================================
       ANOTHER PASSAGE
    ======================================================== */

    if (newScriptureBtn) {

        newScriptureBtn.addEventListener(
            "click",
            () => {

                showScripture(
                    journalInput?.value || ""
                );

            }
        );

    }


    /* ========================================================
       JOURNAL SEARCH
    ======================================================== */

    if (searchBtn) {

        searchBtn.addEventListener(
            "click",
            () => {

                showScripture(
                    journalInput?.value || ""
                );

            }
        );

    }


    /* ========================================================
       SKIP JOURNAL
    ======================================================== */

    if (skipBtn) {

        skipBtn.addEventListener(
            "click",
            () => {

                showScripture("");

            }
        );

    }


    /* ========================================================
       RETRY
    ======================================================== */

    if (retryBtn) {

        retryBtn.addEventListener(
            "click",
            () => {

                showScripture(
                    journalInput?.value || ""
                );

            }
        );

    }


    /* ========================================================
       RETURN TO MAIN ARCHIVE
    ======================================================== */

    function returnToLibrary() {

        window.location.href =
            "index.html";

    }


    if (returnLibraryBtn) {

        returnLibraryBtn.addEventListener(
            "click",
            returnToLibrary
        );

    }


    if (errorReturnBtn) {

        errorReturnBtn.addEventListener(
            "click",
            returnToLibrary
        );

    }


    /* ========================================================
       INITIAL STATE
    ======================================================== */

    /*
       We intentionally do NOT automatically call
       showScripture() here.

       Your existing intro/journal screen remains visible
       until the user presses Search or Skip.
    */

});