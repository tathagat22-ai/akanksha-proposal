const PASSWORD = "nice nice";

const memories = [
  {
    title: "Saw you virtually for the first time",
    type: "image",
    src: "/assets/memories/01-saw-you-virtually.jpeg",
    alt: "Akanksha seen virtually for the first time",
    caption:
      "Before we had dates, inside jokes, or a thousand tiny memories, there was this first glimpse. Somehow, even through a screen, you already felt special."
  },
  {
    title: "Our first date",
    type: "image",
    src: "/assets/memories/02-our-first-date.jpeg",
    alt: "Akanksha and Tathagat on their first date",
    caption:
      "The day nervousness slowly turned into comfort. I remember leaving with one quiet thought: I really, really want to see her again."
  },
  {
    title: "Experienced your nails for the first time",
    type: "video",
    src: "/assets/memories/03-experienced-your-nails.mp4",
    alt: "A video memory from the first time Tathagat experienced Akanksha's nails",
    caption:
      "A tiny detail, a very Akanksha moment, and somehow one more reason I kept smiling after the date was over."
  },
  {
    title: "When I proposed you to be my girlfriend",
    type: "video",
    src: "/assets/memories/04-proposed-girlfriend.mp4",
    alt: "The moment Tathagat asked Akanksha to be his girlfriend",
    caption:
      "This was the day I asked for a beginning. I did not know then how beautifully that beginning would become my favorite part of life."
  },
  {
    title: "Our second date",
    type: "image",
    src: "/assets/memories/05-our-second-date.jpeg",
    alt: "Akanksha and Tathagat on their second date",
    caption:
      "By now, being with you had started to feel easy in the best way. Like the world could be noisy, but beside you it would still make sense."
  },
  {
    title: "Our third date",
    type: "video",
    src: "/assets/memories/06-our-third-date.mp4",
    alt: "A video from Akanksha and Tathagat's third date",
    caption:
      "Another date, another memory, another little proof that happiness does not always arrive loudly. Sometimes it just sits next to you."
  },
  {
    title: "Our fourth date",
    type: "image",
    src: "/assets/memories/07-our-fourth-date.jpeg",
    alt: "Akanksha and Tathagat on their fourth date",
    caption:
      "Somewhere around here, I stopped counting only dates and started counting all the ways you were becoming home to me."
  },
  {
    title: "I got you tripping... in a good way",
    type: "image",
    src: "/assets/memories/08-tripping-good-way.jpeg",
    alt: "A playful memory of Akanksha",
    caption:
      "A perfect final memory before the question, because falling for you has been my favorite accident and my easiest choice."
  }
];

const noPhrases = [
  "No",
  "Wait",
  "Are you sure?",
  "Try again",
  "That button is shy",
  "Other one",
  "Almost",
  "Think again"
];

const lockScreen = document.querySelector("#lock-screen");
const experience = document.querySelector("#experience");
const passwordForm = document.querySelector("#password-form");
const passwordInput = document.querySelector("#password");
const passwordError = document.querySelector("#password-error");
const timelineList = document.querySelector("#timeline-list");
const musicToggle = document.querySelector("#music-toggle");
const noButton = document.querySelector("#no-button");
const yesButton = document.querySelector("#yes-button");
const answerField = document.querySelector("#answer-field");
const yesMessage = document.querySelector("#yes-message");
const proposalSection = document.querySelector("#proposal");
const proposalStage = document.querySelector("#proposal-stage");
const proposalSuccess = document.querySelector("#proposal-success");
const confettiLayer = document.querySelector("#confetti-layer");

let noCount = 0;
let audioContext;
let masterGain;
let musicTimer;
let melodyIndex = 0;

document.body.classList.add("is-locked");

function normalizePassword(value) {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

function unlockExperience() {
  lockScreen.hidden = true;
  experience.hidden = false;
  document.body.classList.remove("is-locked");
  sessionStorage.setItem("akanksha-proposal-unlocked", "true");
  requestAnimationFrame(() => {
    observeReveals();
    observeVideos();
  });
}

passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (normalizePassword(passwordInput.value) === PASSWORD) {
    passwordError.textContent = "";
    unlockExperience();
    return;
  }

  passwordError.textContent = "Almost. Try the phrase Tathagat says twice.";
  passwordInput.select();
});

if (sessionStorage.getItem("akanksha-proposal-unlocked") === "true") {
  unlockExperience();
}

function renderTimeline() {
  const fragment = document.createDocumentFragment();

  memories.forEach((memory, index) => {
    const item = document.createElement("article");
    item.className = "memory reveal";

    const media = document.createElement("div");
    media.className = "memory-media";

    if (memory.type === "video") {
      const video = document.createElement("video");
      video.src = memory.src;
      video.setAttribute("aria-label", memory.alt);
      video.muted = true;
      video.loop = true;
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      media.append(video);
    } else {
      const image = document.createElement("img");
      image.src = memory.src;
      image.alt = memory.alt;
      image.loading = index < 2 ? "eager" : "lazy";
      media.append(image);
    }

    const copy = document.createElement("div");
    copy.className = "memory-copy";

    const title = document.createElement("h3");
    title.textContent = memory.title;

    const caption = document.createElement("p");
    caption.textContent = memory.caption;

    copy.append(title, caption);
    item.append(media, copy);
    fragment.append(item);
  });

  timelineList.append(fragment);
}

function observeReveals() {
  const revealItems = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

function observeVideos() {
  const videos = document.querySelectorAll(".memory-media video");

  if (!("IntersectionObserver" in window)) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    },
    { threshold: 0.55 }
  );

  videos.forEach((video) => observer.observe(video));
}

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function moveNoButton(event) {
  if (event) {
    event.preventDefault();
  }

  noCount += 1;
  noButton.textContent = noPhrases[noCount % noPhrases.length];
  noButton.classList.add("is-running");

  const fieldRect = answerField.getBoundingClientRect();
  const buttonRect = noButton.getBoundingClientRect();
  const padding = 8;
  const maxLeft = Math.max(padding, fieldRect.width - buttonRect.width - padding);
  const maxTop = Math.max(padding, fieldRect.height - buttonRect.height - padding);

  let nextLeft = randomBetween(padding, maxLeft);
  let nextTop = randomBetween(padding, maxTop);
  const currentLeft = parseFloat(noButton.style.left || "0");
  const currentTop = parseFloat(noButton.style.top || "0");

  if (Math.abs(nextLeft - currentLeft) < 54) {
    nextLeft = nextLeft > fieldRect.width / 2 ? padding : maxLeft;
  }

  if (Math.abs(nextTop - currentTop) < 38) {
    nextTop = nextTop > fieldRect.height / 2 ? padding : maxTop;
  }

  noButton.style.left = `${nextLeft}px`;
  noButton.style.top = `${nextTop}px`;
  noButton.style.transform = `rotate(${randomBetween(-8, 8)}deg)`;
}

noButton.addEventListener("mouseenter", moveNoButton);
noButton.addEventListener("click", moveNoButton);
noButton.addEventListener("touchstart", moveNoButton, { passive: false });

yesButton.addEventListener("click", () => {
  proposalSection.classList.add("is-answering");
  proposalStage.classList.add("has-answer");
  yesButton.hidden = true;
  noButton.hidden = true;
  proposalSuccess.hidden = false;
  yesMessage.hidden = false;
  proposalSection.scrollIntoView({ behavior: "smooth", block: "start" });
  burstConfetti();
  playFlourish();
});

function createConfettiPiece() {
  const colors = ["#b84661", "#d8a84d", "#6c7d66", "#fff8ef", "#5f1d33"];
  const piece = document.createElement("span");
  piece.className = "confetti";
  piece.style.left = `${Math.random() * 100}%`;
  piece.style.setProperty("--drift", `${randomBetween(-180, 180)}px`);
  piece.style.setProperty("--spin", `${randomBetween(220, 820)}deg`);
  piece.style.setProperty("--duration", `${randomBetween(2.5, 4.6)}s`);
  piece.style.background = colors[Math.floor(Math.random() * colors.length)];
  confettiLayer.append(piece);
  piece.addEventListener("animationend", () => piece.remove());
}

function createFloatingHeart() {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = "love";
  heart.style.left = `${randomBetween(8, 92)}%`;
  heart.style.bottom = `${randomBetween(0, 12)}%`;
  heart.style.setProperty("--drift", `${randomBetween(-90, 90)}px`);
  heart.style.setProperty("--duration", `${randomBetween(2.8, 4.8)}s`);
  heart.style.setProperty("--size", `${randomBetween(1.1, 2.5)}rem`);
  heart.style.setProperty("--color", Math.random() > 0.5 ? "#b84661" : "#d8a84d");
  confettiLayer.append(heart);
  heart.addEventListener("animationend", () => heart.remove());
}

function burstConfetti() {
  for (let index = 0; index < 120; index += 1) {
    window.setTimeout(createConfettiPiece, index * 14);
  }

  for (let index = 0; index < 34; index += 1) {
    window.setTimeout(createFloatingHeart, index * 90);
  }
}

function ensureAudioContext() {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {
      return;
    }

    audioContext = new AudioContextClass();
    masterGain = audioContext.createGain();
    masterGain.gain.value = 0.0;
    masterGain.connect(audioContext.destination);
  }

  if (audioContext.state === "suspended") {
    audioContext.resume();
  }
}

function playNote(frequency, startTime, duration, volume = 0.08) {
  ensureAudioContext();

  if (!audioContext || !masterGain) {
    return;
  }

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, startTime);
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  oscillator.connect(gain);
  gain.connect(masterGain);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.04);
}

function playChord(root, startTime, duration) {
  playNote(root, startTime, duration, 0.045);
  playNote(root * 1.25, startTime + 0.02, duration, 0.034);
  playNote(root * 1.5, startTime + 0.04, duration, 0.03);
}

function playMelodyStep() {
  ensureAudioContext();

  if (!audioContext || !masterGain) {
    return;
  }

  const melody = [329.63, 392.0, 440.0, 392.0, 349.23, 329.63, 293.66, 329.63];
  const roots = [164.81, 196.0, 220.0, 196.0];
  const now = audioContext.currentTime;

  playNote(melody[melodyIndex % melody.length], now, 0.72, 0.06);

  if (melodyIndex % 4 === 0) {
    playChord(roots[(melodyIndex / 4) % roots.length], now, 1.8);
  }

  melodyIndex += 1;
}

function startMusic() {
  ensureAudioContext();

  if (!audioContext || !masterGain) {
    musicToggle.textContent = "No audio";
    return;
  }

  musicToggle.setAttribute("aria-pressed", "true");
  musicToggle.textContent = "Pause";
  masterGain.gain.cancelScheduledValues(audioContext.currentTime);
  masterGain.gain.linearRampToValueAtTime(0.72, audioContext.currentTime + 0.8);
  playMelodyStep();
  musicTimer = window.setInterval(playMelodyStep, 780);
}

function stopMusic() {
  if (!audioContext || !masterGain) {
    return;
  }

  musicToggle.setAttribute("aria-pressed", "false");
  musicToggle.textContent = "Music";
  masterGain.gain.cancelScheduledValues(audioContext.currentTime);
  masterGain.gain.linearRampToValueAtTime(0.0001, audioContext.currentTime + 0.5);
  window.clearInterval(musicTimer);
  musicTimer = undefined;
}

musicToggle.addEventListener("click", () => {
  if (musicTimer) {
    stopMusic();
  } else {
    startMusic();
  }
});

function playFlourish() {
  ensureAudioContext();

  if (!audioContext || !masterGain) {
    return;
  }

  const wasPlaying = Boolean(musicTimer);
  if (!wasPlaying) {
    masterGain.gain.setValueAtTime(0.72, audioContext.currentTime);
  }

  const now = audioContext.currentTime;
  [329.63, 392.0, 493.88, 659.25, 783.99].forEach((note, index) => {
    playNote(note, now + index * 0.12, 1.1, 0.09);
  });

  if (!wasPlaying) {
    masterGain.gain.linearRampToValueAtTime(0.0001, now + 2.4);
  }
}

renderTimeline();
