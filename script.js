
// =====================================
// THE RAGE ROOM 2.0
// INTERACTIVE JAVASCRIPT
// =====================================

// PATIENCE METER

let patience = 100;

const patienceValue = document.getElementById("patienceValue");
const patienceFill = document.getElementById("patienceFill");
const patienceStatus = document.getElementById("patienceStatus");
const patienceMessage = document.getElementById("patienceMessage");

function reducePatience(amount = 5) {

    patience = Math.max(0, patience - amount);

    patienceValue.textContent = patience + "%";
    patienceFill.style.width = patience + "%";

    if (patience > 70) {
        patienceStatus.textContent = "UNREASONABLY CALM";
        patienceMessage.textContent = "Your peace is temporary. Enjoy it.";
    }
    else if (patience > 40) {
        patienceStatus.textContent = "SLIGHTLY IRRITATED";
        patienceMessage.textContent = "Something is definitely wrong here.";
    }
    else if (patience > 15) {
        patienceStatus.textContent = "ANGER DETECTED";
        patienceMessage.textContent = "You are questioning your life choices.";
    }
    else if (patience > 0) {
        patienceStatus.textContent = "CRITICAL CONDITION";
        patienceMessage.textContent = "Even this website is surprised you survived.";
    }
    else {
        patienceStatus.textContent = "PATIENCE DESTROYED";
        patienceMessage.textContent = "CONGRATULATIONS. YOU HAVE REACHED PEAK RAGE.";
    }
}

// RESET BUTTON

document.getElementById("resetPatience").addEventListener("click", () => {

    patience = 100;

    patienceValue.textContent = "100%";
    patienceFill.style.width = "100%";
    patienceStatus.textContent = "UNREASONABLY CALM";
    patienceMessage.textContent = "Your peace is temporary. Enjoy it.";

    showToast("SANITY RESTORED. FOR NOW.");

});

// YES / NO / OKAY BUTTONS

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const okayBtn = document.getElementById("okayBtn");

const choiceResult = document.getElementById("choiceResult");

let yesResponses = [
    "THAT CONFIDENCE IS SUSPICIOUS.",
    "YES? ARE YOU ABSOLUTELY SURE?",
    "WOW. SOMEONE LOVES CHAOS.",
    "YOUR PATIENCE HAS LEFT THE CHAT.",
    "DECISION ACCEPTED. REGRET LOADING..."
];

let noResponses = [
    "NICE TRY. YOU STILL CLICKED.",
    "NO? THAT'S A VERY INTERESTING YES.",
    "YOUR RESISTANCE IS IMPRESSIVE.",
    "THE CHAOS DOES NOT CARE.",
    "DENIAL DETECTED."
];

let okayResponses = [
    "OKAY? THAT'S NOT A PLAN.",
    "VERY CONVINCING. NOT.",
    "THE MOST STUDENT ANSWER EVER.",
    "OKAY. YOUR PROBLEMS REMAIN.",
    "ACCEPTED. CHAOS CONTINUES."
];

function randomResponse(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// BUTTON DANCE

function danceButton(button) {

    button.classList.remove("dancing");

    void button.offsetWidth;

    button.classList.add("dancing");

    setTimeout(() => {
        button.classList.remove("dancing");
    }, 550);
}

// BUTTON SHUFFLE

function shuffleButton(button) {

    const container = document.querySelector(".choice-buttons");
    const buttons = Array.from(container.children);

    const randomButton = buttons[
        Math.floor(Math.random() * buttons.length)
    ];

    if (randomButton !== button) {
        container.insertBefore(button, randomButton);
    }

    danceButton(button);
}

// YES BUTTON

yesBtn.addEventListener("click", () => {

    reducePatience(8);

    choiceResult.textContent = randomResponse(yesResponses);

    shuffleButton(yesBtn);

    showToast("YES BUTTON HAS DEVELOPED MAIN CHARACTER SYNDROME.");

});

// NO BUTTON

noBtn.addEventListener("click", () => {

    reducePatience(5);

    choiceResult.textContent = randomResponse(noResponses);

    danceButton(noBtn);

});

// OKAY BUTTON

okayBtn.addEventListener("click", () => {

    reducePatience(8);

    choiceResult.textContent = randomResponse(okayResponses);

    shuffleButton(okayBtn);

    showToast("OKAY HAS BEEN ACCEPTED. CHAOS HAS NOT.");

});

// TOAST NOTIFICATIONS

const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");

let toastTimer;

function showToast(message) {

    toastMessage.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3500);

}

document.getElementById("closeToast").addEventListener("click", () => {

    toast.classList.remove("show");

    clearTimeout(toastTimer);

});

// CHAOS MODE

const chaosBtn = document.getElementById("chaosBtn");

let chaosActive = false;

chaosBtn.addEventListener("click", () => {

    chaosActive = !chaosActive;

    document.body.classList.toggle("chaos-mode", chaosActive);

    if (chaosActive) {

        chaosBtn.innerHTML = "CHAOS: ON ↗";

        showToast("WARNING: CHAOS MODE ACTIVATED.");

    } else {

        chaosBtn.innerHTML = "CHAOS MODE ↗";

        showToast("CHAOS MODE DEACTIVATED. PEACE RESTORED.");

    }

});

// STUDENT TOOLS - TEMPORARY PREVIEW

document.getElementById("attendanceBtn").addEventListener("click", () => {
    showToast("ATTENDANCE CALCULATOR IS COMING IN THE NEXT UPDATE.");
});

document.getElementById("focusBtn").addEventListener("click", () => {
    showToast("FOCUS MODE: YOUR PHONE IS STILL DISTRACTING YOU.");
});

document.getElementById("assignmentBtn").addEventListener("click", () => {
    showToast("ASSIGNMENT RESCUE IS UNDER CONSTRUCTION.");
});

// WELCOME MESSAGE

console.log("RAGE ROOM 2.0 INITIALIZED.");
console.log("WARNING: PATIENCE NOT INCLUDED.");

// =====================================
// PHASE 3 - ANTI GRAVITY CONTROLLER
// =====================================

const gravityBtn = document.getElementById("gravityBtn");

let gravityActive = false;

gravityBtn.addEventListener("click", () => {

    gravityActive = !gravityActive;

    document.body.classList.toggle("gravity-mode", gravityActive);

    gravityBtn.classList.toggle("active", gravityActive);

    if (gravityActive) {

        gravityBtn.innerHTML =
            '<span class="gravity-indicator"></span> ANTI-GRAVITY: ON';

        showToast("GRAVITY HAS LEFT THE CHAT. GOOD LUCK.");

    } else {

        gravityBtn.innerHTML =
            '<span class="gravity-indicator"></span> ANTI-GRAVITY: OFF';

        showToast("GRAVITY RESTORED. BORING.");

    }

});


// =====================================
// PHASE 3 - EXTRA RAGE MESSAGES
// =====================================

const insaneMessages = [
    "WHY ARE YOU STILL HERE?",
    "YOUR PATIENCE HAS FILED A COMPLAINT.",
    "SYSTEM ERROR: TOO MUCH CONFIDENCE.",
    "EVEN YOUR MOUSE NEEDS A BREAK.",
    "THIS WEBSITE HAS ZERO CHILL.",
    "YOUR SEMESTER CALLED. IT WANTS ATTENTION.",
    "STOP CLICKING. JUST KIDDING. CLICK AGAIN."
];

let rageClickCount = 0;

document.querySelectorAll(".choice-btn").forEach(button => {

    button.addEventListener("click", () => {

        rageClickCount++;

        // Every third interaction triggers an extra message.
        if (rageClickCount % 3 === 0) {

            const randomIndex = Math.floor(
                Math.random() * insaneMessages.length
            );

            showToast(insaneMessages[randomIndex]);

        }

    });

});


// =====================================
// PHASE 3 - RANDOM BUTTON DANCE
// =====================================

function rageDance() {

    if (!document.body.classList.contains("chaos-mode")) {
        return;
    }

    const buttons = [yesBtn, okayBtn];

    const randomButton =
        buttons[Math.floor(Math.random() * buttons.length)];

    danceButton(randomButton);

}

// Random dance is activated by clicking Chaos Mode,
// not by running an endless background timer.

chaosBtn.addEventListener("click", () => {

    if (document.body.classList.contains("chaos-mode")) {
        rageDance();
    }

});
