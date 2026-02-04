let countdown = 10;
let balloonPicked = 0;
let heartUnlocked = 0;

const balloonMessages = [
  "You came into my life like a blessing, and since then everything has changed. I never believed someone could mean so much to me, but now you are my peace, my happiness, and my favorite part of every day. I love you more than words can ever explain mera bachaaa 🫂💋❤️. ",
  "Every moment I spend with you feels like a beautiful dream. Your smile makes my heart feel calm, and your presence makes my world feel complete. I don’t want a perfect life, I just want a life with you in it 💞. Ummmmaaaahhhhhh💋💋💋💋💋💋.",
  "Happy Birthday Junaid 🫂❤️. Today I just want to remind you how special you are to me. You are not only the most beautiful person in my life, but also the most important one. I pray that your life is filled with endless happiness, success, and peace. I love you more than you can ever imagine🎂💋❤️.",
  "Happy Birthday my jaan ❤️🎂. I can’t explain how grateful I am for you. You are my peace in stress, my happiness in sadness, and my strength in difficult times. I pray that Allah gives you a life full of blessings and keeps you always smiling. You mean everything to me 🫂🥺❤️.",
  "You are my favorite thought in the morning and my last thought at night. I may not always find the perfect words, but my heart always knows one truth: I love you deeply, honestly, and completely ❤️🫂.",
  "No matter how hard my day is, one message from you can make everything feel better. You have this magical power to make me feel calm and happy. I want to love you in a way that makes you feel safe, special, and truly valued ❤️🫂."
];

const heartMessages = [
  "If love had a face, it would look like you. If happiness had a voice, it would sound like your laughter. You have become my favorite reason to smile, and I can’t imagine my life without you. I love you endlessly 🫂💋❤️. ",
  "Happy Birthday Hubby 🎂❤️. On this special day, I want to thank you for coming into my life and making everything brighter. You have given me love, care, and happiness in ways I never expected. I promise to always stay with you, support you, and love you with my whole heart😘🫂❤️",
  "Happy Birthday my meri zindagi 🎂❤️. Today is not just your birthday, it’s the day the most beautiful soul came into this world. I want you to know that you are the best thing that ever happened to me. I will always be proud of you, stand by you, and love you more with every passing day. Happy Birthday my everything 🫂💋❤️.",
  "Sometimes I look at you and wonder how I got so lucky. You are the most beautiful part of my life, and I feel safe when I’m with you. I want to hold your hand through every situation, every happiness, and every challenge 🫂❤️. "
];

const letterContent = `
My Sweet Sugar Plum 💋🍫❤️‍🔥<br>
The most handsome caring and amazing man in the whole world 💋🌎❤️.<br>
I honestly don’t even know where to start because one message can never be enough to describe how much you mean to me 🫂❤️.  
You’re not just my Partner you’re my best friend my safe place my biggest support and the reason behind so many of my smiles🥹. Every single day with you feels like a blessing I never want to take for granted ❤️.
<br>
I wish i could wrap all my love all my prayers and all my happiness into one gift and give it to you today🥹.<br>
Thank you for loving me the way you do so patiently so purely and so deeply🫂❤️. 
Thank you for understanding my moods handling my drama listening to my random talks and still choosing me again and again🥹❤️. 
Your hugs feel like home your voice feels like peace and your presence alone makes everything in life feel easier.<br>
I am so proud of the person you are your strength your kindness your heart.
You deserve all the happiness in this world not just today but every single day of your life.
I pray this year brings you success good health endless smiles and all the dreams you secretly wish for.
And through everything i promise to stand beside you support you annoy you love you and grow old with you 🥹🫂❤️.<br>
You are my today my tomorrow and my always.
I fall in love with you a little more every day. 
Thank you for being mine. I am the luckiest wife ever.<br>
I love you infinite ♾️💋🫂❤️.<br>
Happy Birthday my love, my life, my forever ❤️🎂✨
`;

function nextScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => screen.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

/* INTRO COUNTDOWN */
const countdownEl = document.getElementById("countdownNumber");

const timer = setInterval(() => {
  countdownEl.textContent = countdown;
  countdown--;

  if (countdown < 0) {
    clearInterval(timer);
    nextScreen("balloonScreen");
  }
}, 1000);


/* BALLOON GAME */
function pickBalloon(index) {
  if (balloonPicked >= 6) return;

  document.getElementById("balloonMessage").textContent = balloonMessages[index];
  balloonPicked++;

  if (balloonPicked >= 1) {
    document.getElementById("balloonContinueBtn").classList.remove("hidden");
  }
}

/* HEART UNLOCK */
function tapHeart() {
  if (heartUnlocked >= 4) return;

  document.getElementById("heartMessage").textContent = heartMessages[heartUnlocked];
  heartUnlocked++;

  document.getElementById("heartCount").textContent = heartUnlocked;

  if (heartUnlocked === 4) {
    document.getElementById("heartContinueBtn").classList.remove("hidden");
  }
}

/* MUSIC PLAYER */
const audio = document.getElementById("songAudio");

const playPauseBtn = document.getElementById("playPauseBtn");

function togglePlay() {
  if (audio.paused) {
    audio.play();
    playPauseBtn.textContent = "⏸️";
  } else {
    audio.pause();
    playPauseBtn.textContent = "▶️";
  }
}
audio.addEventListener("ended", () => {
  playPauseBtn.textContent = "▶️";
});


function rewindSong() {
  audio.currentTime = Math.max(0, audio.currentTime - 10);
}

function forwardSong() {
  audio.currentTime = Math.min(audio.duration, audio.currentTime + 10);
}

/* GIFT */
function openGift() {
  document.querySelector(".gift").textContent = "🎊";
  document.getElementById("giftContinueBtn").classList.remove("hidden");
}

/* LETTER TYPING */
function startTypingLetter() {
  const letterEl = document.getElementById("letterText");
  letterEl.innerHTML = "";

  let i = 0;
  const speed = 25;

  const typeInterval = setInterval(() => {
    letterEl.innerHTML = letterContent.slice(0, i);
    i++;

    if (i > letterContent.length) {
      clearInterval(typeInterval);
      document.getElementById("celebrateBtn").classList.remove("hidden");
    }
  }, speed);
}

document.getElementById("celebrateBtn").addEventListener("click", () => {
  nextScreen("cakeScreen");
});

/* CAKE */
function bringCake() {
  document.getElementById("cakeArea").classList.remove("hidden");
  document.getElementById("cakeContinueBtn").classList.remove("hidden");

  // bring a cake button hide
  event.target.classList.add("hidden");
}


/* SLIDER SURPRISE */
function revealSurprise() {
  const slider = document.getElementById("surpriseSlider");

  if (slider.value >= 90) {
    document.getElementById("surpriseContent").classList.remove("hidden");

    // hide slider + heading
    slider.classList.add("hidden");
    document.getElementById("sliderHeading").classList.add("hidden");
  }
}


/* FINAL SURPRISE */
function finalSurprise() {
  nextScreen("finalScreen");

  const emojis = ["😘", "💋", "❤️", "❤️‍🔥", "♾️", "🫂"];
  const emojiRain = document.getElementById("emojiRain");

  let startTime = Date.now();

  const interval = setInterval(() => {
    const emoji = document.createElement("div");
    emoji.classList.add("emoji");

    emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    emoji.style.left = Math.random() * 100 + "vw";
    emoji.style.animationDuration = (Math.random() * 2 + 2) + "s";

    emojiRain.appendChild(emoji);

    setTimeout(() => {
      emoji.remove();
    }, 4000);

    if (Date.now() - startTime > 30000) {
      clearInterval(interval);
    }
  }, 200);
}

/* FIX: Start typing when letter screen opens */
const oldNextScreen = nextScreen;
nextScreen = function(id){
  document.querySelectorAll(".screen").forEach(screen => screen.classList.remove("active"));
  document.getElementById(id).classList.add("active");

  if(id === "letterScreen"){
    startTypingLetter();
  }
}
