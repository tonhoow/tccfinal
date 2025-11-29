window.onload = function () {

  document.getElementById('quiz-container').style.opacity = '1';

  const questions = [
    {
      question: "¿Cómo se dice 'casa' en español?",
      options: ["A) Casa", "B) Home", "C) Hogar", "D) Vivienda"],
      answer: "A",
      resolution: "A palavra 'casa' em espanhol também é 'casa'.",
      level: "basic"
    },
    {
      question: "¿Cuál es la forma correcta del verbo 'ser' en la frase: 'Yo ___ estudiante'?",
      options: ["A) eres", "B) soy", "C) somos", "D) es"],
      answer: "B",
      resolution: "A forma correta é 'soy'.",
      level: "basic"
    },
    {
      question: "¿Cuál es el plural de 'libro'?",
      options: ["A) libros", "B) libra", "C) libras", "D) libroes"],
      answer: "A",
      resolution: "'Libro' no plural vira 'libros'.",
      level: "basic"
    },
    {
      question: "Selecciona la frase en pasado:",
      options: ["A) Yo camino", "B) Yo caminé", "C) Yo caminaré", "D) Yo caminando"],
      answer: "B",
      resolution: "'Caminé' está no passado.",
      level: "basic"
    },
    {
      question: "¿Cómo se dice 'Thank you' en español?",
      options: ["A) Hola", "B) Gracias", "C) Adiós", "D) Por favor"],
      answer: "B",
      resolution: "'Gracias' é Thank you.",
      level: "intermediate"
    },
    {
      question: "Completa: 'Ellos ___ estudiando.'",
      options: ["A) está", "B) están", "C) somos", "D) son"],
      answer: "B",
      resolution: "A forma correta é 'están'.",
      level: "intermediate"
    },
    {
      question: "¿Cuál oración usa el condicional?",
      options: ["A) Yo iré mañana", "B) Yo iría mañana", "C) Yo fui ayer", "D) Yo voy hoy"],
      answer: "B",
      resolution: "O condicional é 'iría'.",
      level: "intermediate"
    },
    {
      question: "¿Qué palabra es un adverbio?",
      options: ["A) rápido", "B) correr", "C) muy", "D) libro"],
      answer: "C",
      resolution: "'Muy' é um advérbio.",
      level: "intermediate"
    },
    {
      question: "Selecciona el futuro perfecto:",
      options: ["A) habré comido", "B) como", "C) comía", "D) comeré"],
      answer: "A",
      resolution: "'Habré comido' é futuro perfeito.",
      level: "advanced"
    },
    {
      question: "¿Cuál es el 'Pluscuamperfecto'?",
      options: ["A) he comido", "B) había comido", "C) comeré", "D) comería"],
      answer: "B",
      resolution: "'Había comido' é mais-que-perfeito.",
      level: "advanced"
    },

    // RESTO ATÉ 15
    {
      question: "¿Cuál es el antónimo de 'feliz'?",
      options: ["A) triste", "B) rápido", "C) joven", "D) alto"],
      answer: "A",
      resolution: "'Triste' é o oposto de feliz.",
      level: "basic"
    },
    {
      question: "¿Cuál es la palabra correcta?: 'Yo ___ un carro rojo.'",
      options: ["A) tengo", "B) tiene", "C) tener", "D) tengas"],
      answer: "A",
      resolution: "O correto é 'tengo'.",
      level: "basic"
    },
    {
      question: "¿Qué significa 'escuela'?",
      options: ["A) School", "B) Hospital", "C) House", "D) Market"],
      answer: "A",
      resolution: "'Escuela' = escola.",
      level: "intermediate"
    },
    {
      question: "¿Cuál frase está en futuro?",
      options: ["A) Yo estudié", "B) Yo estudio", "C) Yo estudiaré", "D) Yo estudiaba"],
      answer: "C",
      resolution: "'Estudiaré' é futuro.",
      level: "basic"
    },
    {
      question: "Completa: 'Para mañana ya lo ___ terminado.'",
      options: ["A) habré", "B) he", "C) había", "D) habrá"],
      answer: "A",
      resolution: "'Habré terminado' é futuro perfeito.",
      level: "advanced"
    }
  ];

  let currentQuestionIndex = 0;
  let correctAnswers = { basic: 0, intermediate: 0, advanced: 0 };

  /* ===== SCORE + COMBO ========= */
  let score = 0;
  let combo = 0;
  let maxCombo = 0;

  function updateScoreDisplay() {
    const scoreEl = document.getElementById('current-score');
    const comboEl = document.getElementById('current-combo');
    if (scoreEl) scoreEl.textContent = Math.round(score);
    if (comboEl) comboEl.textContent = combo;
  }

  function applyPoints(qLevel, correct) {
    let base = qLevel === "basic" ? 10 :
               qLevel === "intermediate" ? 20 : 30;

    if (correct) {
      combo++;

      if (combo > maxCombo) maxCombo = combo;

      let multiplier = combo >= 3 ? 1.5 : 1;
      score += base * multiplier;
      score = Math.round(score);
    } else {
      combo = 0;
    }

    updateScoreDisplay();
  }

  /* ===== EXIBIR PERGUNTAS ===== */
  function showQuestion(index) {
    const question = questions[index];

    let progressPercent = ((index + 1) / questions.length) * 100;
    document.getElementById("progress").style.width = progressPercent + "%";

    document.getElementById("question-container").innerHTML = `
      <p>${question.question}</p>
      <ul>
        ${question.options.map((option, i) => `
          <li><button class="answer-btn" data-answer="${String.fromCharCode(65+i)}">${option}</button></li>
        `).join('')}
      </ul>
    `;

    document.querySelectorAll('.answer-btn').forEach(button => {
      button.addEventListener('click', function () {
        checkAnswer(button.getAttribute('data-answer'), button);
      });
    });

    updateScoreDisplay();
  }

  /* ===== CHECK ===== */
  function checkAnswer(selectedAnswer, button) {
    const question = questions[currentQuestionIndex];
    const resultContainer = document.getElementById("result-container");

    const buttons = document.querySelectorAll(".answer-btn");
    buttons.forEach(btn => btn.disabled = true);

    const isCorrect = selectedAnswer === question.answer;
    applyPoints(question.level, isCorrect);

    let feedbackHTML = '';

    if (isCorrect) {
      button.classList.add("correct");
      feedbackHTML = `<p class="correct-feedback feedback-anim">✅ Correto! ${question.resolution}</p>`;
      updateLevel(question.level, true);
    } else {
      button.classList.add("incorrect");
      const correctButton = Array.from(buttons)
        .find(btn => btn.getAttribute('data-answer') === question.answer);
      if (correctButton) correctButton.classList.add("correct");

      feedbackHTML = `<p class="incorrect-feedback feedback-anim">❌ Errado! ${question.resolution}</p>`;
      updateLevel(question.level, false);
    }

    resultContainer.innerHTML = feedbackHTML;
    resultContainer.style.display = 'block';
    resultContainer.classList.add("feedback-anim");

    setTimeout(() => nextQuestion(), 3000);
  }

  function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
      document.getElementById("result-container").style.display = 'none';
      showQuestion(currentQuestionIndex);
    } else {
      showResults();
    }
  }

  function updateLevel(level, correct) {
    if (correct) {
      if (level === "basic") correctAnswers.basic++;
      else if (level === "intermediate") correctAnswers.intermediate++;
      else if (level === "advanced") correctAnswers.advanced++;
    }
  }

  /* ===== RESULTADOS ===== */
  function showResults() {
    const totalCorrect =
      correctAnswers.basic + correctAnswers.intermediate + correctAnswers.advanced;

    let level = '';
    if (totalCorrect <= 5) level = 'Básico';
    else if (totalCorrect <= 10) level = 'Intermediário';
    else level = 'Avançado';

    window.location.href =
      `result.html?totalCorrect=${totalCorrect}&level=${level}&score=${score}&combo=${maxCombo}`;
  }

  showQuestion(currentQuestionIndex);
};
