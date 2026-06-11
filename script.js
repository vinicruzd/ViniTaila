/* =========================================
   CONFIGURAÇÕES PRINCIPAIS
   ========================================= */

/*
  Data de início do relacionamento:
  19/09/2025

  IMPORTANTE:
  Em JavaScript o mês começa do zero:
  Janeiro = 0
  Fevereiro = 1
  Março = 2
  Abril = 3
  Maio = 4
  Junho = 5
  Julho = 6
  Agosto = 7
  Setembro = 8
*/
const startDate = new Date(2025, 8, 19, 0, 0, 0);

/*
  Texto da carta.
  Depois você pode editar isso do jeito que quiser.
*/
const loveLetterText = `

Meu amor,   

acredito que essa carta e esse presente são pouco para demontrar o quanto eu te amo, mas vai passar 
um pouco do que sinto por você.


A nossa historia não começou no dia 19 de setembro e muito menos no dia 15 de março de 2025, 
quando a gente conversou pela primeira vez.

A nossa historia já está escrita por Deus quando saímos da maternidade.

Ele decidiu que fomos feitos um para o outro e preparou uma linda historia pra gente.

Esse será o nosso primeiro dia dos namorados, mas espero que seja o primeiro de muitos.

Por muito tempo eu orei por uma pessoa que fosse do jeito que você é, e nesse dia a gente pode comemorar nossa companhia.

Eu não vejo mais minha vida sem você nunca pensei que iria amar alguém como eu amo você. Eu quero ficar com você pra sempre.

Te amo muito meu amor, feliz dia dos namorados! ❤️
`;

/* =========================================
   ELEMENTOS DO HTML
   ========================================= */
const yearsEl = document.getElementById("years");
const monthsEl = document.getElementById("months");
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const counterTextEl = document.getElementById("counterText");

const startBtn = document.getElementById("startBtn");
const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

const galleryItems = document.querySelectorAll(".gallery-item");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const closeModal = document.getElementById("closeModal");

const revealItems = document.querySelectorAll(".reveal");
const heartsContainer = document.getElementById("hearts");
const typedLetterEl = document.getElementById("typedLetter");

const introScreen = document.getElementById("introScreen");
const openExperienceBtn = document.getElementById("openExperienceBtn");

const slides = document.querySelectorAll(".slide");
const sliderDotsContainer = document.getElementById("sliderDots");
const prevSlideBtn = document.getElementById("prevSlide");
const nextSlideBtn = document.getElementById("nextSlide");

const surpriseBtn = document.getElementById("surpriseBtn");
const hiddenMessage = document.getElementById("hiddenMessage");

/* =========================================
   FUNÇÃO AUXILIAR
   ========================================= */
function pad(value) {
  return String(value).padStart(2, "0");
}

/* =========================================
   CALCULAR TEMPO DE RELACIONAMENTO
   ========================================= */
function getDuration(fromDate, toDate) {
  let years = toDate.getFullYear() - fromDate.getFullYear();
  let months = toDate.getMonth() - fromDate.getMonth();
  let days = toDate.getDate() - fromDate.getDate();
  let hours = toDate.getHours() - fromDate.getHours();
  let minutes = toDate.getMinutes() - fromDate.getMinutes();
  let seconds = toDate.getSeconds() - fromDate.getSeconds();

  if (seconds < 0) {
    seconds += 60;
    minutes--;
  }

  if (minutes < 0) {
    minutes += 60;
    hours--;
  }

  if (hours < 0) {
    hours += 24;
    days--;
  }

  if (days < 0) {
    const lastDayOfPreviousMonth = new Date(
      toDate.getFullYear(),
      toDate.getMonth(),
      0
    ).getDate();

    days += lastDayOfPreviousMonth;
    months--;
  }

  if (months < 0) {
    months += 12;
    years--;
  }

  return { years, months, days, hours, minutes, seconds };
}

/* =========================================
   ATUALIZAR CONTADOR
   ========================================= */
function updateCounter() {
  const now = new Date();
  const duration = getDuration(startDate, now);

  yearsEl.textContent = pad(duration.years);
  monthsEl.textContent = pad(duration.months);
  daysEl.textContent = pad(duration.days);
  hoursEl.textContent = pad(duration.hours);
  minutesEl.textContent = pad(duration.minutes);
  secondsEl.textContent = pad(duration.seconds);

  counterTextEl.textContent =
    //`${duration.years} anos, ${duration.months} meses, ${duration.days} dias, ` +
    //`${duration.hours} horas, ${duration.minutes} minutos e ${duration.seconds} segundos ao seu lado.`;

     ` ${duration.months} meses, ${duration.days} dias, ` +
    `${duration.hours} horas, ${duration.minutes} minutos e ${duration.seconds} segundos ao seu lado.`;
}

updateCounter();
setInterval(updateCounter, 1000);

/* =========================================
   BOTÃO "VER NOSSA HISTÓRIA"
   ========================================= */
startBtn.addEventListener("click", () => {
  document.getElementById("carta").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

/* =========================================
   MÚSICA COM FADE
   ========================================= */
let isPlaying = false;

async function playMusicWithFade() {
  if (!bgMusic) return;

  bgMusic.volume = 0;
  await bgMusic.play();

  let volume = 0;
  const fade = setInterval(() => {
    volume += 0.05;

    if (volume >= 1) {
      volume = 1;
      clearInterval(fade);
    }

    bgMusic.volume = volume;
  }, 120);
}

function pauseMusicWithFade() {
  if (!bgMusic) return;

  let volume = bgMusic.volume;

  const fade = setInterval(() => {
    volume -= 0.05;

    if (volume <= 0) {
      volume = 0;
      clearInterval(fade);
      bgMusic.pause();
    }

    bgMusic.volume = volume;
  }, 120);
}

musicBtn.addEventListener("click", async () => {
  try {
    if (!isPlaying) {
      await playMusicWithFade();
      isPlaying = true;
      musicBtn.textContent = "⏸ Pausar música";
    } else {
      pauseMusicWithFade();
      isPlaying = false;
      musicBtn.textContent = "▶ Tocar nossa música";
    }
  } catch (error) {
    console.error("Erro ao tocar música:", error);
  }
});

/* =========================================
   TELA DE ABERTURA
   ========================================= */
if (openExperienceBtn) {
  openExperienceBtn.addEventListener("click", async () => {
    introScreen.classList.add("hidden");

    try {
      await playMusicWithFade();
      isPlaying = true;
      musicBtn.textContent = "⏸ Pausar música";
    } catch (error) {
      console.log("Áudio não iniciou automaticamente:", error);
    }
  });
}

/* =========================================
   GALERIA / MODAL
   ========================================= */
galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    const imagePath = item.getAttribute("data-full");
    modalImg.src = imagePath;
    modal.classList.remove("hidden");
  });
});

closeModal.addEventListener("click", () => {
  modal.classList.add("hidden");
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.classList.add("hidden");
  }
});

/* =========================================
   REVEAL ON SCROLL
   ========================================= */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => observer.observe(item));

/* =========================================
   CORAÇÕES FLUTUANDO
   ========================================= */
function createHeart() {
  const heart = document.createElement("span");
  heart.classList.add("heart");
  heart.textContent = "❤";

  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.fontSize = `${12 + Math.random() * 18}px`;
  heart.style.animationDuration = `${5 + Math.random() * 5}s`;
  heart.style.opacity = `${0.25 + Math.random() * 0.35}`;

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 11000);
}

setInterval(createHeart, 500);

/* =========================================
   CARTA COM EFEITO DE DIGITAÇÃO
   ========================================= */
let letterStarted = false;

function typeLetter() {
  if (letterStarted) return;
  letterStarted = true;

  let index = 0;
  typedLetterEl.textContent = "";

  const interval = setInterval(() => {
    typedLetterEl.textContent += loveLetterText[index];
    index++;

    if (index >= loveLetterText.length) {
      clearInterval(interval);
    }
  }, 22);
}

const letterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        typeLetter();
      }
    });
  },
  { threshold: 0.35 }
);

letterObserver.observe(document.getElementById("carta"));

/* =========================================
   SLIDER PREMIUM
   ========================================= */
let currentSlide = 0;
let sliderInterval;

function createSliderDots() {
  if (!sliderDotsContainer || slides.length === 0) return;

  sliderDotsContainer.innerHTML = "";

  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.classList.add("slider-dot");

    if (index === 0) {
      dot.classList.add("active");
    }

    dot.addEventListener("click", () => {
      goToSlide(index);
      restartSliderAutoPlay();
    });

    sliderDotsContainer.appendChild(dot);
  });
}

function updateSlider() {
  const dots = document.querySelectorAll(".slider-dot");

  slides.forEach((slide, index) => {
    slide.classList.toggle("active", index === currentSlide);
  });

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentSlide);
  });
}

function goToSlide(index) {
  currentSlide = index;
  updateSlider();
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  updateSlider();
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  updateSlider();
}

function startSliderAutoPlay() {
  sliderInterval = setInterval(nextSlide, 4000);
}

function restartSliderAutoPlay() {
  clearInterval(sliderInterval);
  startSliderAutoPlay();
}

if (slides.length > 0) {
  createSliderDots();
  updateSlider();
  startSliderAutoPlay();
}

if (nextSlideBtn) {
  nextSlideBtn.addEventListener("click", () => {
    nextSlide();
    restartSliderAutoPlay();
  });
}

if (prevSlideBtn) {
  prevSlideBtn.addEventListener("click", () => {
    prevSlide();
    restartSliderAutoPlay();
  });
}

/* =========================================
   SURPRESA FINAL
   ========================================= */
function heartBurst() {
  for (let i = 0; i < 18; i++) {
    const heart = document.createElement("span");
    heart.classList.add("heart");
    heart.textContent = "❤";

    heart.style.left = `${45 + Math.random() * 10}%`;
    heart.style.top = `70%`;
    heart.style.fontSize = `${14 + Math.random() * 18}px`;
    heart.style.opacity = "0.8";
    heart.style.animationDuration = `${2 + Math.random() * 2}s`;

    heartsContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 4000);
  }
}

if (surpriseBtn && hiddenMessage) {
  surpriseBtn.addEventListener("click", () => {
    hiddenMessage.classList.add("show");
    heartBurst();
  });
}

/* =========================================
   ATUALIZAR AO VOLTAR PARA A ABA
   ========================================= */
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    updateCounter();
  }
});
