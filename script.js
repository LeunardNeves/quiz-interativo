const questions = [
  {
    question: "Qual diferença entre let e const no CSS?",
    options: ["const permite mudar o valor, let não", "let cria variáveis locais, const cria funções", "let permite reatribuição, const não", "Não há diferença"],
    answer: 2
  },
  {
    question: "Em que linguagem é escrito o CSS?",
    options: ["Python", "HTML", "JavaScript", "Nenhuma das anteriores"],
    answer: 3
  },
  {
    question: "O que significa HTML?",
    options: [
      "HyperText Markup Language",
      "HighText Machine Language",
      "HyperTool Multi Language",
      "Home Text Markup Language"
    ],
    answer: 0
  },
  {
    question: "Qual função do JavaScript exibe mensagens na tela?",
    options: ["alert()", "msg()", "prompt()", "display()"],
    answer: 0
  },
  {
    question: "Qual destes é um navegador web?",
    options: ["Linux", "Firefox", "MySQL", "GitHub"],
    answer: 1
  },
  {
    question: "O que significa CSS?",
    options: [
      "Cascading Style Sheets",
      "Computer Style Syntax",
      "Colorful Style System",
      "Creative Style Selector"
    ],
    answer: 0
  },
  {
    question: "JavaScript é uma linguagem:",
    options: ["De marcação", "De programação", "De estilização", "De consulta"],
    answer: 1
  },
  {
    question: "Qual tag HTML é usada para títulos?",
    options: ["<title>", "<h1>", "<head>", "<header>"],
    answer: 1
  },
  {
    question: "Qual símbolo é usado para comentários em JavaScript?",
    options: ["<!-- -->", "//", "/* */", "#"],
    answer: 1
  },
  {
    question: "Qual comando mostra algo no console?",
    options: ["console.show()", "console.display()", "console.log()", "log.console()"],
    answer: 2
  },
  {
    question: "Qual seletor CSS seleciona um elemento por ID?",
    options: [".classe", "#id", "elemento", "*"],
    answer: 1
  },
  {
    question: "O que significa DOM?",
    options: [
      "Document Object Model",
      "Data Object Manager",
      "Display Output Mode",
      "Document Order Map"
    ],
    answer: 0
  },
  {
    question: "Qual atributo HTML define o link de uma imagem?",
    options: ["src", "href", "alt", "link"],
    answer: 0
  },
  {
    question: "Qual tag é usada para criar listas ordenadas?",
    options: ["<ol>", "<ul>", "<li>", "<list>"],
    answer: 0
  },
  {
    question: "O que o CSS controla?",
    options: ["Conteúdo", "Estrutura", "Estilo visual", "Banco de dados"],
    answer: 2
  }
];

const startScreen = document.getElementById("start-screen");
const quizContainer = document.getElementById("quiz-container");
const resultContainer = document.getElementById("result-container");
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const usernameInput = document.getElementById("username");
const userResult = document.getElementById("user-result");

let currentQuestion = 0;
let score = 0;
let username = "";

startBtn.addEventListener("click", () => {
  username = usernameInput.value.trim();
  if (!username) {
    alert("Por favor, digite seu nome!");
    return;
  }
  startScreen.classList.add("hidden");
  quizContainer.classList.remove("hidden");
  showQuestion();
});

function showQuestion() {
  const q = questions[currentQuestion];
  questionElement.textContent = q.question;
  optionsElement.innerHTML = "";
  q.options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => selectAnswer(index);
    optionsElement.appendChild(btn);
  });
}

function selectAnswer(selected) {
  const correct = questions[currentQuestion].answer;
  const buttons = optionsElement.querySelectorAll("button");
  buttons.forEach((b, i) => {
    b.disabled = true;
    if (i === correct) b.style.backgroundColor = "#00b894";
    else if (i === selected) b.style.backgroundColor = "#d63031";
  });

  if (selected === correct) score++;
  nextBtn.classList.remove("hidden");
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    nextBtn.classList.add("hidden");
    showQuestion();
  } else {
    showResults();
  }
});

function showResults() {
  quizContainer.classList.add("hidden");
  resultContainer.classList.remove("hidden");

  const total = questions.length;
  const errors = total - score;
  const percent = Math.round((score / total) * 100);

  let message = "";
  if (percent >= 80) message = "Excelente!";
  else if (percent >= 50) message = "Bom desempenho";
  else message = "Precisa melhorar";

  userResult.innerHTML = `
    <strong>${username}</strong>, você acertou <strong>${score}</strong> de <strong>${total}</strong> questões.<br>
    Aproveitamento: <strong>${percent}%</strong> — ${message}
  `;

  new Chart(document.getElementById("resultChart"), {
    type: "pie",
    data: {
      labels: ["Acertos", "Erros"],
      datasets: [{
        data: [score, errors],
        backgroundColor: ["#00b894", "#d63031"]
      }]
    }
  });
}

restartBtn.addEventListener("click", () => {
  location.reload();
});
