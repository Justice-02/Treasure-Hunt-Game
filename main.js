"use strict";

const $ = id => document.getElementById(id);

const welcome = $("welcome");
const game = $("game");
const finish = $("finish");
const area = $("playArea");

let level = 0;
let score = 0;
let completed = false;
let firstClickTime = 0;

const challenges = [

    // CHALLENGE 1: MOUSE MOVEMENT
    {
        title: "1. Find the Hidden Treasure",
        text: "Move your mouse pointer onto the treasure chest.",
        instruction: "Move the pointer onto the chest without clicking.",

        render() {
            area.innerHTML = `
                <div class="center" style="padding:45px">
                    <button class="target" id="target">🧰</button>
                </div>
            `;

            $("target").addEventListener("mouseenter", () => {
                win("Excellent! You completed mouse movement.");
            });
        }
    },

    // CHALLENGE 2: SINGLE CLICK
    {
        title: "2. Click to Collect",
        text: "Collect the gold coin.",
        instruction: "Click the gold coin once using the left mouse button.",

        render() {
            area.innerHTML = `
                <div class="center" style="padding:45px">
                    <button class="target" id="target">🪙</button>
                </div>
            `;

            $("target").addEventListener("click", () => {
                win("Correct! You used a single-click.");
            });
        }
    },

    // CHALLENGE 3: DOUBLE CLICK
    {
        title: "3. Unlock the Treasure Chest",
        text: "The treasure chest is locked.",
        instruction: "Double-click the lock to open the chest.",

        render() {
            area.innerHTML = `
                <div class="center" style="padding:45px">
                    <button class="target" id="target">🔒</button>
                </div>
            `;

            $("target").addEventListener("click", () => {
                const now = Date.now();

                if (now - firstClickTime <= 650 && firstClickTime !== 0) {
                    win("Well done! You completed a double-click.");
                }

                firstClickTime = now;
            });
        }
    },

    // CHALLENGE 4: RIGHT CLICK
    {
        title: "4. Discover the Secret Clue",
        text: "A secret clue is hidden in the map.",
        instruction: "Right-click the map using your mouse.",

        render() {
            area.innerHTML = `
                <div class="center" style="padding:45px">
                    <button class="target" id="target">🗺️</button>
                </div>
            `;

            $("target").addEventListener("contextmenu", event => {
                event.preventDefault();

                win("Great discovery! You used a right-click.");
            });
        }
    },

    // CHALLENGE 5: DRAG AND DROP
    {
        title: "5. Move the Treasure Home",
        text: "Move the diamond into the treasure box.",
        instruction: "Hold the diamond, drag it into the green box and release.",

        render() {
            area.innerHTML = `
                <div class="row" style="min-height:210px">

                    <div>
                        <div class="target" id="drag"
                             draggable="true">💎</div>
                        <p>Drag this diamond</p>
                    </div>

                    <div class="dropzone" id="drop">
                        Drop treasure here
                    </div>

                </div>
            `;

            const drag = $("drag");
            const drop = $("drop");

            drag.addEventListener("dragstart", event => {
                event.dataTransfer.setData("text/plain", "diamond");
            });

            drop.addEventListener("dragover", event => {
                event.preventDefault();
            });

            drop.addEventListener("drop", event => {
                event.preventDefault();

                if (event.dataTransfer.getData("text/plain") === "diamond") {
                    drop.innerHTML = "💎 Treasure received!";drag.classList.add("hidden");

                    win("Excellent! You dragged and dropped the diamond.");
                }
            });

            // Touch and pointer support
            let moving = false;

            drag.addEventListener("pointerdown", event => {
                moving = true;
                drag.setPointerCapture(event.pointerId);
            });

            drag.addEventListener("pointermove", event => {
                if (!moving) return;

                const box = drop.getBoundingClientRect();

                if (
                    event.clientX >= box.left &&
                    event.clientX <= box.right &&
                    event.clientY >= box.top &&
                    event.clientY <= box.bottom
                ) {
                    drop.dataset.ready = "yes";
                }
            });

            drag.addEventListener("pointerup", () => {
                if (moving && drop.dataset.ready === "yes") {
                    drop.innerHTML = "💎 Treasure received!";
                    drag.classList.add("hidden");

                    win("Excellent! You dragged and dropped the diamond.");
                }

                moving = false;
            });
        }
    },

    // CHALLENGE 6: SCROLLING
    {
        title: "6. Search for the Final Treasure",
        text: "The final treasure is hidden at the bottom of the list.",
        instruction: "Scroll down inside the box until you find the treasure.",

        render() {
            let items = "";

            for (let i = 1; i <= 9; i++) {
                items += `
                    <div class="scroll-item">
                        Clue ${i}: Search for the treasure 🔎
                    </div>
                `;
            }

            items += `
                <div class="scroll-item">
                    🎉 FINAL TREASURE FOUND! 🎉
                </div>
            `;

            area.innerHTML = `
                <div class="scrollbox" id="scrollbox">
                    ${items}
                </div>
            `;

            $("scrollbox").addEventListener("scroll", () => {
                const box = $("scrollbox");

                if (
                    box.scrollTop + box.clientHeight >=
                    box.scrollHeight - 5
                ) {
                    win("Fantastic! You successfully used scrolling.");
                }
            });
        }
    }
];


// COMPLETE A CHALLENGE
function win(message) {

    if (completed) return;

    completed = true;

    score += 10;

    $("score").textContent = score;

    $("progress").style.width =
        ((level + 1) / 6 * 100) + "%";

    $("feedback").textContent = "✓ " + message;

    $("nextBtn").classList.remove("hidden");

}


// DISPLAY A CHALLENGE
function showLevel() {

    completed = false;
    firstClickTime = 0;

    $("levelLabel").textContent =
        Challenge ${level + 1} of 6;

    $("challengeTitle").textContent =
        challenges[level].title;

    $("challengeText").textContent =
        challenges[level].text;

    $("instruction").textContent =
        challenges[level].instruction;

    $("feedback").textContent = "";

    $("nextBtn").classList.add("hidden");

    challenges[level].render();
}


// START GAME
$("startBtn").addEventListener("click", () => {

    welcome.classList.add("hidden");

    game.classList.remove("hidden");

    showLevel();

});


// NEXT CHALLENGE
$("nextBtn").addEventListener("click", () => {

    if (!completed) return;

    level++;

    if (level >= challenges.length) {

        game.classList.add("hidden");

        finish.classList.remove("hidden");

        $("finalMessage").textContent =
            Your final score is ${score} out of 60.;

    } else {

        showLevel();

    }

});


// RESTART GAME
$("restartBtn").addEventListener("click", () => {

    level = 0;
    score = 0;

    $("score").textContent = "0";

    $("progress").style.width = "0";

    finish.classList.add("hidden");

    game.classList.remove("hidden");showLevel();

});
