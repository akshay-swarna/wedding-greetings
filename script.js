/* =====================================
   WEDDING SETTINGS — EDIT THESE
===================================== */
const wedding = {
  bride: "Swarna Anugraha V",
  groom: "Akshay U",

  // "YYYY-MM-DDTHH:MM:SS"  (leave "" until confirmed)
  date: "2027-02-01T06:00:00",
  venue: "at S. Ezhil Marriage Hall, T. H. Road, Minjur",

  // Optional photo paths/URLs. Leave "" to show an elegant monogram instead.
  photos: { bride: "", groom: "" },

  // Optional programme (delete lines or leave [] to hide)


events: [
    {
        time: "Sunday<br>31<sup>st</sup> January 2027<br>7:00 PM onwards",
        title: "Wedding Reception",
        note: "An evening of joy, dance and celebration"
    },
    {
        time: "Monday<br>1<sup>st</sup> February 2027<br>6:00 AM – 7:30 AM",
        title: "Wedding Ceremony · Muhurtham",
        note: "Two hearts unite in the sacred bond of marriage"
    },
    {
        time: "Sunday<br>7<sup>th</sup> February 2027<br>6:30 PM onwards",
        title: "Post-Wedding Reception",
        note: "Celebrating the newlyweds and welcoming the bride home<br>(Venue: Town Hall, Cuddalore)"
    }
],

  whatsappMessage: `💐 WITH JOYFUL HEARTS 💐

Akshay U ❤️ Swarna Anugraha V

Together with our families, we cordially invite you to celebrate our wedding.

✨ WEDDING RECEPTION
📅 31st January 2027
🕖 7:00 PM onwards

🌸 MUHURTHAM
📅 1st February 2027
🕕 Between 6:00 AM and 7:30 AM

📍 VENUE
S. Ezhil Marriage Hall,
T. H. Road, Minjur.

📍 Google Maps:
https://maps.app.goo.gl/n6XW2bRr4YypvNzz9
✨ POST-WEDDING RECEPTION
📅 Sunday, 7th February 2027
🕡 6:30 PM onwards

Celebrating the newlyweds and welcoming the bride home.

📍 VENUE
Town Hall, Cuddalore.

Your gracious presence and blessings will make our celebration truly special.

💌 Please join us in celebrating our special day!`
};

const $ = id => document.getElementById(id);
/* ===== WEDDING BACKGROUND MUSIC ===== */

const weddingMusic = $("weddingMusic");
const musicToggle = $("musicToggle");

weddingMusic.volume = 0.35;
weddingMusic.muted = true;

let musicPlaying = false;

function startWeddingMusic() {
    weddingMusic.muted = false;

    weddingMusic.play().then(() => {
        musicPlaying = true;
        musicToggle.classList.add("playing");
        musicToggle.textContent = "♫";
        musicToggle.setAttribute("aria-label", "Pause wedding music");
    }).catch(error => {
        console.log("Music playback needs user interaction:", error);
    });
}

musicToggle.addEventListener("click", () => {
    if (musicPlaying) {
        weddingMusic.pause();
        musicPlaying = false;
        musicToggle.classList.remove("playing");
        musicToggle.textContent = "♫";
        musicToggle.setAttribute("aria-label", "Play wedding music");
    } else {
        weddingMusic.muted = false;
        weddingMusic.play().then(() => {
            musicPlaying = true;
            musicToggle.classList.add("playing");
            musicToggle.setAttribute("aria-label", "Pause wedding music");
        }).catch(error => {
            console.log("Music could not start:", error);
        });
    }
});

/* ---------- names, photos, details ---------- */
document.querySelectorAll("[data-name]").forEach(el => el.textContent = wedding[el.dataset.name]);
document.querySelectorAll("[data-initial]").forEach(el => el.textContent = (wedding[el.dataset.initial] || "?").trim()[0].toUpperCase());
document.querySelectorAll(".seal span").forEach(e =>e.textContent = wedding.groom[0].toUpperCase() + "&" + wedding.bride[0].toUpperCase());

[["brideArch", "bride"], ["groomArch", "groom"]].forEach(([id, key]) => {
  const src = wedding.photos[key]; if (!src) return;
  const img = $(id).querySelector("img");
  img.onload = () => { img.hidden = false; $(id).querySelector(".initial").style.display = "none"; };
  img.src = src;
});

const dateObj = wedding.date ? new Date(wedding.date) : null;
const validDate = dateObj && !isNaN(dateObj);
const ordinal = n => {
  const v = n % 100;
  const suf = (v >= 11 && v <= 13) ? "th" : ({ 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th");
  return n + "<sup>" + suf + "</sup>";
};
const longDate = validDate
  ? `${dateObj.toLocaleDateString("en-IN", { weekday: "long" })}, ${ordinal(dateObj.getDate())} ${dateObj.toLocaleDateString("en-IN", { month: "long" })} ${dateObj.getFullYear()}`
  : "Date to be announced";
const timeText = validDate ? dateObj.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" }) : "";

$("heroDate").innerHTML = longDate;
$("heroVenue").textContent = wedding.venue;
if ($("weddingDateText")) $("weddingDateText").innerHTML = validDate
    ? `${longDate}<br><span class="wedding-time">6:00 AM – 7:30 AM</span>`
    : longDate;
if ($("venueText")) $("venueText").textContent = wedding.venue;


/* ===== WEDDING TIMELINE — WITHOUT CALENDAR BUTTONS ===== */

$("timeline").innerHTML = (wedding.events || []).map(e => {
    return `
        <div class="tl-item">
            <div class="tl-time">${e.time}</div>
            <div class="tl-body">
                <h4>${e.title}</h4>
                <p>${e.note || ""}</p>
            </div>
        </div>
    `;
}).join("");




/* ---------- open invitation ---------- */

const opening = $("opening");
const envelope = $("weddingEnvelope");
const invitation = $("invitation");

document.body.classList.add("locked");


/* ---------- ENVELOPE SPARK BURST ---------- */

function burst() {
    for (let i = 0; i < 34; i++) {
        const sp = document.createElement("span");
        sp.className = "spark";

        const ang = Math.random() * Math.PI * 2;
        const d = 50 + Math.random() * 130;

        sp.style.setProperty("--dx", Math.cos(ang) * d + "px");
        sp.style.setProperty("--dy", Math.sin(ang) * d - 20 + "px");

        sp.style.width = sp.style.height =
            4 + Math.random() * 6 + "px";

        sp.style.animationDelay = Math.random() * 0.15 + "s";

        envelope.appendChild(sp);
        setTimeout(() => sp.remove(), 1600);
    }
}



/* ---------- ROYAL LEFT & RIGHT PARTY CONFETTI ---------- */

function launchConfetti() {
    const colors = [
        "#d5ad60",
        "#f5df9b",
        "#c04466",
        "#fff0c2",
        "#b98a3e"
    ];

    // Three celebration waves
    for (let wave = 0; wave < 3; wave++) {
        setTimeout(() => {

            ["left", "right"].forEach(side => {

                for (let i = 0; i < 55; i++) {
                    const piece = document.createElement("span");

                    piece.className = "royal-confetti";

                    // Start from bottom corners
                    piece.style.left =
                        side === "left" ? "3vw" : "97vw";

                    piece.style.bottom = "5vh";

                    piece.style.backgroundColor =
                        colors[Math.floor(Math.random() * colors.length)];

                    // Travel diagonally inward
                    const direction = side === "left" ? 1 : -1;

                    piece.style.setProperty(
                        "--dx",
                        direction * (100 + Math.random() * 300) + "px"
                    );

                    piece.style.setProperty(
                        "--dy",
                        -(200 + Math.random() * 450) + "px"
                    );

                    piece.style.setProperty(
                        "--spin",
                        (Math.random() * 1080 - 540) + "deg"
                    );

                    piece.style.setProperty(
                        "--fall",
                        (2 + Math.random() * 1.5) + "s"
                    );

                    document.body.appendChild(piece);

                    setTimeout(() => piece.remove(), 4000);
                }
            });

        }, wave * 350);
    }
}

/* ---------- OPEN INVITATION ANIMATION ---------- */

function openInvitation() {
    // Prevent the invitation from opening more than once
    if (envelope.classList.contains("pressed")) return;

    const card = document.querySelector(".opening-card");
    const flash = $("flash");

    const at = (ms, fn) => setTimeout(fn, ms);

    envelope.classList.add("pressed");

    // Start wedding music
    startWeddingMusic();

    card.classList.add("started");

    // Launch royal gold confetti
    launchConfetti();

    // Envelope spark burst
    at(600, () => {
        envelope.classList.add("cracked");
        burst();
    });

    // Open envelope flap
    at(950, () => {
        envelope.classList.add("opened");
    });

    // Envelope rises
    at(2500, () => {
        envelope.classList.add("rise");
    });

    // Envelope zoom and opening card fade
    at(3700, () => {
        envelope.classList.add("zoom");
        card.classList.add("fade-rest");
    });

    // Royal transition flash
    at(4900, () => {
        flash.classList.add("on");
    });

    // Show the wedding invitation
    at(5600, () => {
        opening.style.display = "none";
        invitation.classList.add("visible");

        document.body.classList.remove("locked");

        window.scrollTo(0, 0);

        document.querySelectorAll(".reveal").forEach(el => {
            revealObserver.observe(el);
        });

        flash.classList.remove("on");
    });
}


/* ---------- OPEN INVITATION BUTTON AND ENVELOPE EVENTS ---------- */

$("openBtn").addEventListener("click", openInvitation);

envelope.addEventListener("click", openInvitation);

opening.addEventListener("click", (e) => {
    if (e.target.closest("input, button")) return;

    if (window.matchMedia("(max-width: 600px)").matches) {
        openInvitation();
    }
});

/* ---------- fit the opening screen to the window (desktop) ---------- */
function fitOpening() {
    const card = document.querySelector(".opening-card");
    if (!card || opening.style.display === "none") return;

    card.style.zoom = "";

    if (window.matchMedia("(max-width: 600px)").matches) return;

    const avail = window.innerHeight - 24;
    const h = card.offsetHeight;

    if (h > avail) card.style.zoom = Math.max(0.5, avail / h).toFixed(3);
}

window.addEventListener("resize", fitOpening);
window.addEventListener("load", fitOpening);
fitOpening();

/* ---------- countdown ---------- */
function updateCountdown() {
  const msg = $("countdownMessage");
  if (!validDate) { msg.textContent = "Our countdown begins when the wedding date is announced."; return; }
  const diff = dateObj - Date.now();
  const set = (id, v) => $(id).textContent = String(v).padStart(2, "0");
  if (diff <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(i => set(i, 0));
    msg.textContent = "Today is the beginning of forever! ❤️"; return;
  }
  set("days", Math.floor(diff / 864e5));
  set("hours", Math.floor(diff / 36e5) % 24);
  set("minutes", Math.floor(diff / 6e4) % 60);
  set("seconds", Math.floor(diff / 1e3) % 60);
  msg.textContent = "Every second brings us closer. ❤️";
}
updateCountdown(); setInterval(updateCountdown, 1000);

/* ---------- floating gold dust ---------- */
const pc = $("particles"), sym = ["✦", "❖", "✧", "✵", "✣"];
for (let i = 0; i < 30; i++) {
  const s = document.createElement("span");
  s.className = "particle";
  s.textContent = sym[Math.floor(Math.random() * sym.length)];
  s.style.left = Math.random() * 100 + "%";
  s.style.fontSize = 8 + Math.random() * 14 + "px";
  s.style.animationDuration = 14 + Math.random() * 20 + "s";
  s.style.animationDelay = -Math.random() * 30 + "s";
  pc.appendChild(s);
}

/* ---------- mandala (generated SVG) ---------- */
(function () {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "-200 -200 400 400");
  let h = "<g fill='none' stroke='#d5ad60' stroke-width='1'>";
  [[16, 150, 36], [12, 100, 26]].forEach(([n, r, w]) => {
    for (let i = 0; i < n; i++)
      h += `<ellipse cx='0' cy='${-r}' rx='${w / 2}' ry='${w * 1.5}' transform='rotate(${i * 360 / n})'/>`;
  });
  [195, 188].forEach(r => h += `<circle r='${r}'/>`);
  h += "</g>";
  svg.innerHTML = h;
  $("mandala").appendChild(svg);
})();

/* ---------- scroll reveal ---------- */
const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); revealObserver.unobserve(e.target); } }), { threshold: 0.12 })
  : { observe: el => el.classList.add("show") };

/* ---------- WhatsApp ---------- */
if ($("whatsappButton")) $("whatsappButton").href = "https://wa.me/?text=" + encodeURIComponent(wedding.whatsappMessage + " " + location.href);
/* ===== COUPLE PORTRAIT SCROLL REVEAL ===== */
const couplePortrait = document.querySelector(".pair-portrait");
const coupleFrame = document.querySelector(".pair-frame");

if (couplePortrait && coupleFrame) {
    const portraitObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                coupleFrame.classList.add("show-portrait");

                setTimeout(() => {
                    couplePortrait.classList.add("show-caption");
                }, 700);

                portraitObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.25
    });

    portraitObserver.observe(couplePortrait);
}
/* =================================
   LOVE STORY SCROLL ANIMATION
================================= */

const loveCards = document.querySelectorAll(".love-story-card");

if ("IntersectionObserver" in window) {

    const loveObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show-love");

                loveObserver.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.2
    });

    loveCards.forEach(card => {
        loveObserver.observe(card);
    });

} else {

    loveCards.forEach(card => {
        card.classList.add("show-love");
    });

}

/* GRAND FINALE SCROLL REVEAL */

const finale = document.querySelector(".love-story-finale");

if (finale) {
    if ("IntersectionObserver" in window) {
        const finaleObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    finale.classList.add("show-finale");
                    finaleObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.25 });

        finaleObserver.observe(finale);
    } else {
        finale.classList.add("show-finale");
    }
}
