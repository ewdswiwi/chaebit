
const themes = {
    christmas: {
        images: [
            "ch1.jpg",
            "ch2.jpg",
            "ch3.jpg"
        ],
        background: "chback.jpg"
    },

    jewelry: {
        images: [
            "je1.jpg",
            "je2.jpg",
            "je3.jpg"
        ],
        background: "jeback.jpg"
    },

    summer: {
        images: [
            "su1.jpg",
            "su2.jpg",
            "su3.jpg"
        ],
        background: "suback.jpg"
    },

    london: {
        images: [
            "lo1.jpg",
            "lo2.jpg",
            "lo3.jpg"
        ],
        background: "loback.jpg"
    }
};

// Theme menu
const themeButton = document.getElementById("themeButton");
const themeMenu = document.getElementById("themeMenu");

themeButton.addEventListener("click", () => {
    themeMenu.classList.toggle("open");
});

// Theme selection
function changeTheme(theme) {
    if (!themes[theme]) return;

    document.body.dataset.theme = theme;
    localStorage.setItem("chaebitTheme", theme);

    themeMenu.classList.remove("open");

    renderGallery(theme);
    applyBackground(theme);
}

document.querySelectorAll("[data-theme]").forEach(button => {
    if (button.tagName === "BUTTON") {
        button.addEventListener("click", () => {
            changeTheme(button.dataset.theme);
        });
    }
});

// Photo gallery
function renderGallery(theme) {
    const gallery = document.getElementById("photoGallery");

    gallery.innerHTML = "";

    themes[theme].images.forEach((url, index) => {
        const card = document.createElement("div");
        card.className = "photo-card";

        if (url.startsWith("BURAYA_")) {
            card.innerHTML = `
                <div class="photo-placeholder">
                    CHAEBIT PHOTO ${index + 1} ♡
                </div>
            `;
        } else {
            const img = document.createElement("img");
            img.src = url;
            img.alt = "Chaewon photo";
            card.appendChild(img);
        }

        gallery.appendChild(card);
    });
}

// Background
function applyBackground(theme) {
    const custom = localStorage.getItem("chaebitBackground_" + theme);
    const background = custom || themes[theme].background;

    if (background.startsWith("BURAYA_")) {
        document.body.style.backgroundImage = "";
    } else {
        document.body.style.backgroundImage =
            `linear-gradient(rgba(255,255,255,0.12), rgba(255,255,255,0.12)), url("${background}")`;

        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundPosition = "center";
        document.body.style.backgroundAttachment = "fixed";
    }
}

// Custom background selector
const backgroundControl = document.createElement("div");
backgroundControl.className = "background-control";

const backgroundButton = document.createElement("button");
backgroundButton.textContent = "✧ Choose background";

backgroundControl.appendChild(backgroundButton);

document.querySelector(".welcome").after(backgroundControl);

backgroundButton.addEventListener("click", () => {
    const currentTheme = document.body.dataset.theme;

    const url = prompt("Paste your background image URL:");

    if (url === null) return;

    if (!url.trim()) return;

    if (!/^https?:\/\//i.test(url.trim())) {
        alert("Please enter a valid image URL.");
        return;
    }

    localStorage.setItem(
        "chaebitBackground_" + currentTheme,
        url.trim()
    );

    applyBackground(currentTheme);
});

// Daily checklist
const checkboxes = document.querySelectorAll("#habitList input");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

function updateProgress() {
    const completed = [...checkboxes].filter(box => box.checked).length;
    const total = checkboxes.length;

    progressText.textContent = `${completed} of ${total} completed`;
    progressFill.style.width = `${(completed / total) * 100}%`;

    localStorage.setItem(
        "chaebitHabits",
        JSON.stringify([...checkboxes].map(box => box.checked))
    );
}

const savedHabits = JSON.parse(
    localStorage.getItem("chaebitHabits") || "[]"
);

checkboxes.forEach((box, index) => {
    box.checked = savedHabits[index] || false;
    box.addEventListener("change", updateProgress);
});

updateProgress();

// Mood tracker
const moodButtons = document.querySelectorAll(".mood-option");
const moodText = document.getElementById("moodText");

const moodMessages = [
    "Feeling sunny today! ☀️",
    "A little flower energy 🌷",
    "Taking it slow today ☁️",
    "Time to rest and recharge 🌙"
];

moodButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
        moodButtons.forEach(item => item.style.outline = "none");

        button.style.outline = "2px solid var(--accent)";
        moodText.textContent = moodMessages[index];

        localStorage.setItem("chaebitMood", index);
    });
});

const savedMood = localStorage.getItem("chaebitMood");

if (savedMood !== null && moodButtons[savedMood]) {
    moodButtons[savedMood].click();
}

// Diary
const diaryNote = document.getElementById("diaryNote");
const saveStatus = document.getElementById("saveStatus");

diaryNote.value = localStorage.getItem("chaebitDiary") || "";

diaryNote.addEventListener("input", () => {
    localStorage.setItem("chaebitDiary", diaryNote.value);
    saveStatus.textContent = "Saved with love ♡";
});

// Initial theme
const savedTheme = localStorage.getItem("chaebitTheme") || "summer";
changeTheme(savedTheme);

