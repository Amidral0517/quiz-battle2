
const teams = [
  {
    name: "🐻 Мазаалай баавгай",
    members: ["Саруул", "Эгшиглэн", "Алтантулга", "Ариунболд", "Ичинхорол", "Өнөболд"],
    score: 0
  },
  {
    name: "🐆 Цоохор ирвэс",
    members: ["Сувд-Эрдэнэ", "Бямбажаргал", "Амартүвшин", "Аялгуу", "Маргад", "Солонго"],
    score: 0
  },
  {
    name: "🐎 Хулан",
    members: ["Номундарь", "Нандинцэцэг", "Амин-Эрдэнэ", "Амарбаясгалан", "Мөнхбаатар", "Хадбаатар"],
    score: 0
  },
  {
    name: "🐏 Аргаль хонь",
    members: ["Мөнхтэмүүлэн", "Чинхүслэн", "Аминсүлд", "Гисэр", "Нарантунгалаг", "Хосжаргал"],
    score: 0
  },
  {
    name: "🦌 Буга",
    members: ["Цэцэн-Үжин", "Ончбилэг", "Анхзаяа", "Дөлгөөн", "Оюуномин", "Хулан"],
    score: 0
  },
  {
    name: "🦦 Булга",
    members: ["Батжаргал", "Батцэцэг", "Анхцэцэг", "Дөлгөөнмөрөн", "Саранцэцэг", "Эмүүжин"],
    score: 0
  }
];

// 10 асуулт
const questions = [
  {
    category: "Ерөнхий мэдлэг",
    question: "Animation-ийг ямар программ дээр хийсэн бэ?",
    options: ["Adobe Animate", "Google Vids", "Blender", "Canva"],
    correct: 1
  },
  {
    category: "Улаан номын амьтад",
    question: "Улаан номыг санаачлан бий болгоход голлон оролцсон эрдэмтэн хэн бэ?",
    options: ["Чарльз Дарвин", "Питер Скотт", "Альберт Эйнштейн", "Исаак Ньютон"],
    correct: 1
  },
  {
    category: "Улаан номын амьтад",
    question: "Монгол Улсын анхны Улаан ном хэдэн онд хэвлэгдсэн бэ?",
    options: ["1985 он", "1987 он", "1997 он", "2013 он"],
    correct: 1
  },
  {
    category: "Монгол бичиг",
    question: "ᠪᠤᠭᠤ гэдэг үг ямар амьтныг илэрхийлдэг вэ?",
    options: ["Буга", "Морь", "Тэмээ", "Хонь"],
    correct: 0
  },
  {
    category: "Улаан номын амьтад",
    question: "Монгол Улсын анхны Улаан номд хэдэн зүйл хөхтөн амьтан бүртгэгдсэн бэ?",
    options: ["19 зүйл", "35 зүйл", "30 зүйл", "23 зүйл"],
    correct: 1
  },
  {
    category: "Улаан номын амьтад",
    question: "Мазаалай баавгай Монгол Улсын Улаан номд анх хэдэн онд бүртгэгдсэн бэ?",
    options: ["1975 он", "1987 он", "1997 он", "2013 он"],
    correct: 1
  },
  {
    category: "Улаан номын амьтад",
    question: "Хөхтөн амьтдын бусад сээр нуруутан амьтдаас ялгарах хамгийн гол шинж чанар юу вэ?",
options: ["Зөвхөн усанд амьдардаг", "Өндөг дарж үрждэг", "Үр зулзагаа сүүгээрээ тэжээдэг", "хүйтэн цустай байдаг"],
    correct: 2
  },
  {
    category: "Монгол бичиг",
    question: "ᠮᠠᠵᠠᠯᠠᠢ ᠪᠠᠭᠠᠪᠠᠭᠠᠢ гэдэг нь ямар амьтныг илэрхийлдэг вэ?",
    options: ["Хүрэн баавгай", "Мазаалай баавгай", "Цагаан баавгай", "Хар баавгай"],
    correct: 1
  },
  {
    category: "Улаан номын амьтад",
    question: "Монгол Улсын Улаан номын хамгийн сүүлийн шинэчилсэн хэвлэл хэдэн онд гарсан бэ?",
    options: ["1987 он", "1997 он", "2006 он", "2013 он"],
    correct: 3
  },
  {
    category: "Ерөнхий мэдлэг",
    question: "Улаан номын гол зорилго юу вэ?",
    options: [
      "Амьтдыг худалдаалах",
      "Ховор, устах аюултай зүйлсийг бүртгэж хамгаалах",
      "Амьтдыг тэжээвэр болгох",
      "Амьтдын тоог цөөлөх"
    ],
    correct: 1
  }
];

let currentQuestion = 0;
let answered = false;
let selectedTeam = 0;
let quizFinished = false;

// Өнгөний сэдэв сонгох
const themeChoices = [
  "candy-pink",
  "rainbow",
  "cute-cream",
  "ocean-blue",
  "nature-green",
  "dreamy-purple"
];

function setTheme(theme) {
  const selectedTheme = themeChoices.includes(theme) ? theme : "candy-pink";
  document.body.dataset.theme = selectedTheme;

  document.querySelectorAll("[data-theme-choice]").forEach(button => {
    const isSelected = button.dataset.themeChoice === selectedTheme;
    button.setAttribute("aria-pressed", String(isSelected));
  });

  try {
    localStorage.setItem("quizBattleTheme", selectedTheme);
  } catch (error) {
    // Хөтчийн хадгалалт хаалттай байсан ч сонгосон өнгө энэ нээлттэй хуудсанд үйлчилнэ.
  }
}

function initializeTheme() {
  let savedTheme = "candy-pink";

  try {
    savedTheme = localStorage.getItem("quizBattleTheme") || savedTheme;
  } catch (error) {
    // Хадгалсан тохиргоо унших боломжгүй үед Candy Pink анхдагчаар сонгогдоно.
  }

  setTheme(savedTheme);
}

document.getElementById("themePicker").addEventListener("click", event => {
  const button = event.target.closest("[data-theme-choice]");
  if (button) setTheme(button.dataset.themeChoice);
});

// Багийн жагсаалт
function renderTeams() {
  const container = document.getElementById("teamContainer");

  container.innerHTML = teams.map(team => `
    <div class="team-card">
      <h3>👥 ${team.name}</h3>

      <div class="members">
        ${team.members.join("<br>")}
      </div>

      <div class="score">${team.score} оноо</div>
    </div>
  `).join("");

  renderTeamSelect();
}

// Баг сонгох жагсаалт
function renderTeamSelect() {
  const select = document.getElementById("teamSelect");

  select.innerHTML = teams.map((team, index) => `
    <option value="${index}">${team.name}</option>
  `).join("");

  select.value = selectedTeam;
}

// Баг сонгох
document.getElementById("teamSelect").addEventListener("change", (event) => {
  selectedTeam = Number(event.target.value);
});

// Асуулт харуулах
function renderQuestion() {
  const q = questions[currentQuestion];

  document.getElementById("questionNumber").textContent =
    `Асуулт ${currentQuestion + 1} / ${questions.length}`;

  document.getElementById("questionCategory").textContent = q.category;
  document.getElementById("questionText").textContent = q.question;

  document.getElementById("progressBar").style.width =
    `${((currentQuestion + 1) / questions.length) * 100}%`;

  const options = document.getElementById("options");

  options.innerHTML = q.options.map((option, index) => `
    <button class="option-btn" onclick="checkAnswer(${index})">
      ${String.fromCharCode(65 + index)}. ${option}
    </button>
  `).join("");

  document.getElementById("answerResult").textContent = "";
  document.getElementById("nextButton").disabled = true;

  answered = false;
}

// Хариулт шалгах
function checkAnswer(index) {
  if (answered || quizFinished) return;

  answered = true;

  const q = questions[currentQuestion];
  const buttons = document.querySelectorAll(".option-btn");

  buttons.forEach((button, i) => {
    button.disabled = true;

    if (i === q.correct) {
      button.classList.add("correct");
    } else if (i === index) {
      button.classList.add("wrong");
    }
  });

  if (index === q.correct) {
    teams[selectedTeam].score += 10;

    document.getElementById("answerResult").textContent =
      `🎉 ЗӨВ! ${teams[selectedTeam].name} +10 оноо авлаа!`;
  } else {
    document.getElementById("answerResult").textContent =
      `❌ Буруу хариулт! Зөв хариулт: ${q.options[q.correct]}`;
  }

  renderTeams();
  renderRanking();

  document.getElementById("nextButton").disabled = false;
}

// Дараагийн асуулт
function nextQuestion() {
  if (!answered || quizFinished) return;

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    finishQuiz();
  }
}

// Quiz дуусгах
function finishQuiz() {
  quizFinished = true;

  document.getElementById("questionNumber").textContent = "10 / 10";
  document.getElementById("questionCategory").textContent = "ТЭМЦЭЭН ДУУСЛАА";
  document.getElementById("questionText").textContent =
    "🎉 Бүх 10 асуулт дууслаа!";
  document.getElementById("options").innerHTML = "";
  document.getElementById("answerResult").textContent =
    "Final Ranking хэсгээс багуудын байрыг хараарай.";

  document.getElementById("nextButton").textContent = "Тэмцээн дууссан";
  document.getElementById("nextButton").disabled = true;
}

// Оноогоор эрэмбэлэх
function getRanking() {
  return [...teams].sort((a, b) => b.score - a.score);
}

// Final Ranking
function renderRanking() {
  const container = document.getElementById("rankingContainer");
  const ranking = getRanking();

  let previousScore = null;
  let previousRank = 0;

  container.innerHTML = ranking.map((team, index) => {
    const rank = team.score === previousScore
      ? previousRank
      : index + 1;

    previousScore = team.score;
    previousRank = rank;

    const medal = rank === 1 ? "🥇" :
                  rank === 2 ? "🥈" :
                  rank === 3 ? "🥉" : "🏅";

    return `
      <div class="ranking-item">
        <div class="rank-left">
          <span class="rank-number">${medal}</span>
          <strong>${rank}-р байр — ${team.name}</strong>
        </div>

        <span class="rank-score">${team.score} оноо</span>
      </div>
    `;
  }).join("");
}

// Ялагчийг тодруулах
function showWinner() {
  if (!quizFinished) {
    alert("Эхлээд бүх 10 асуултаа дуусгана уу!");
    return;
  }

  const ranking = getRanking();
  const highestScore = ranking[0].score;

  if (highestScore === 0) {
    alert("Оноо авсан баг алга байна!");
    return;
  }

  const winners = ranking.filter(team => team.score === highestScore);

  document.getElementById("winnerName").textContent =
    winners.map(team => team.name).join(" & ");

  document.getElementById("winnerMembers").textContent =
    winners.map(team =>
      `${team.name}: ${team.members.join(", ")}`
    ).join(" | ");

  document.getElementById("winnerScore").textContent =
    highestScore + " оноо";

  document.getElementById("winnerModal").classList.add("active");

  createConfetti();
}

// Confetti animation
function createConfetti() {
  const container = document.getElementById("confetti");
  container.innerHTML = "";

  for (let i = 0; i < 100; i++) {
    const piece = document.createElement("div");

    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "%";
    piece.style.backgroundColor =
      `hsl(${Math.random() * 360}, 90%, 60%)`;

    piece.style.animationDelay = Math.random() * 2 + "s";

    container.appendChild(piece);
  }
}

// Winner цонх хаах
function closeWinner() {
  document.getElementById("winnerModal").classList.remove("active");
}

// Эхлүүлэх
initializeTheme();
renderTeams();
renderRanking();
renderQuestion();
