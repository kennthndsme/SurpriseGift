
// PAGE NAVIGATION

/**
 * Shows the selected page.
 * @param {string} pageId
 */
function showPage(pageId) {
    document.querySelectorAll(".page").forEach((page) => {
        page.classList.remove("active");
    });

    const targetPage = document.getElementById(pageId);

    if (targetPage) {
        targetPage.classList.add("active");
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
}

function showChoices() {
    showPage("choicesPage");
}

function showNoPage() {
    showPage("noPage");
}

function goHome() {
    showPage("homePage");
}

function openMemories() {
    showPage("memoriesPage");
}

function openLetter() {
    showPage("letterPage");
}

function openFuturePlans() {
    showPage("futurePage");
}

function openBouquet() {
    showPage("bouquetPage");
}


// START SURPRISE AND MUSIC

function startSurprise() {
    showChoices();

    const music = /** @type {HTMLAudioElement|null} */ (
        document.getElementById("bgMusic")
    );

    if (music) {
        music.play().catch((error) => {
            console.log("Music could not start:", error);
        });
    }
}


// FUTURE PLANS

const plans = {
    1: "One day, laagon nato ang mga lugar na walay ge huna2 na problema. 🫶",
    2: "Mag build tag beautiful and happy future na everyday nato ma feel ang love sa isig usa. 🫶",
    3: "No matter what happens, Pilion tika hantud sa hantud and seryoso kos tanan nakong gepang sulti. 🫶"
};

/**
 * Reveals a future plan.
 * @param {number} number
 */
function revealPlan(number) {
    const planElement = document.getElementById("plan" + number);
    const planText = plans[number];

    if (!planElement || !planText) {
        return;
    }

    planElement.textContent = planText;

    planElement.classList.remove("plan-revealed");

    // Restart the animation.
    void planElement.offsetWidth;

    planElement.classList.add("plan-revealed");
}


// BUTTON ACTIONS

const actionHandlers = {
    startSurprise,
    showNoPage,
    goHome,
    showChoices,
    openMemories,
    openLetter,
    openFuturePlans,
    openBouquet
};


// CLICK EVENT HANDLER

document.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof Element)) {
        return;
    }

    // Handle page navigation buttons.
    const actionButton = target.closest("[data-action]");

    if (actionButton) {
        const actionName = actionButton.getAttribute("data-action");

        if (
            actionName &&
            Object.prototype.hasOwnProperty.call(actionHandlers, actionName)
        ) {
            actionHandlers[actionName]();
        }
    }

    // Handle future plan cards.
    const planButton = target.closest("[data-reveal-plan]");

    if (planButton) {
        const planNumber = Number(
            planButton.getAttribute("data-reveal-plan")
        );

        if (Number.isInteger(planNumber)) {
            revealPlan(planNumber);
        }
    }
});
