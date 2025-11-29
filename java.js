window.onload = function () {

  document.getElementById('quiz-container').style.opacity = '1';

  const questions = [
    {
      question: "Qual é o pronome correto para substituir o nome 'John' na frase: 'John is my friend'?",
      options: ["A) She", "B) He", "C) It", "D) They"],
      answer: "B",
      resolution: "A resposta correta é 'He', pois estamos falando de um nome masculino.",
      level: "basic"
    },
    {
      question: "Escolha a opção correta para completar a frase: 'I ______ to the store every week.'",
      options: ["A) go", "B) goes", "C) going", "D) gone"],
      answer: "A",
      resolution: "A forma correta é 'go', pois estamos falando no presente, com sujeito 'I'.",
      level: "basic"
    },
    {
      question: "Qual a forma correta do verbo 'to be' na frase 'We ______ happy'?",
      options: ["A) am", "B) is", "C) are", "D) be"],
      answer: "C",
      resolution: "A forma correta é 'are', pois estamos falando no plural.",
      level: "basic"
    },
    {
      question: "Escolha a opção correta para a frase: 'They ______ football every Sunday.'",
      options: ["A) plays", "B) playing", "C) played", "D) play"],
      answer: "D",
      resolution: "A forma correta é 'play', pois estamos falando de uma ação habitual no presente.",
      level: "basic"
    },
    {
      question: "Qual a opção correta para completar a frase: 'She ______ a book now.'",
      options: ["A) reads", "B) reading", "C) is reading", "D) read"],
      answer: "C",
      resolution: "A forma correta é 'is reading', pois estamos no presente contínuo.",
      level: "intermediate"
    },
    {
      question: "Escolha a frase que está no 'Past Continuous':",
      options: ["A) He is writing a letter.", "B) He wrote a letter.", "C) He was writing a letter.", "D) He writes a letter."],
      answer: "C",
      resolution: "A forma correta é 'was writing', que é o 'Past Continuous'.",
      level: "intermediate"
    },
    {
      question: "Qual a tradução correta de 'She has been to the USA'?",
      options: ["A) Ela foi para os Estados Unidos.", "B) Ela tem ido para os Estados Unidos.", "C) Ela esteve nos Estados Unidos.", "D) Ela está indo para os Estados Unidos."],
      answer: "C",
      resolution: "A resposta correta é 'Ela esteve nos Estados Unidos', pois é um presente perfeito.",
      level: "intermediate"
    },
    {
      question: "Escolha a alternativa que usa o comparativo corretamente.",
      options: ["A) He is more taller than me.", "B) He is taller than me.", "C) He is more tall than me.", "D) He is more better than me."],
      answer: "B",
      resolution: "A forma correta é 'taller', pois estamos utilizando o comparativo.",
      level: "intermediate"
    },
    {
      question: "Escolha a alternativa que apresenta a forma correta de um futuro perfeito.",
      options: ["A) I will have eaten", "B) I will have eat", "C) I have eaten", "D) I had eaten"],
      answer: "A",
      resolution: "A forma correta é 'will have eaten', que é o futuro perfeito.",
      level: "advanced"
    },
    {
      question: "Qual frase usa o 'Third Conditional' corretamente?",
      options: ["A) If I had studied, I would pass the test.", "B) If I study, I will pass the test.", "C) If I had studied, I would have passed the test.", "D) If I will study, I would pass."],
      answer: "C",
      resolution: "A forma correta é 'If I had studied, I would have passed the test', que é o 'Third Conditional'.",
      level: "advanced"
    },
    // 5 novas questões (total 15)
    {
      question: "Complete: 'There ____ many people at the concert last night.'",
      options: ["A) is", "B) are", "C) were", "D) be"],
      answer: "C",
      resolution: "Usamos 'were' para o passado plural.",
      level: "basic"
    },
    {
      question: "Which is the correct passive form: 'They build houses' -> ?",
      options: ["A) Houses are built", "B) Houses build", "C) Houses were building", "D) Houses is built"],
      answer: "A",
      resolution: "A voz passiva correta no presente é 'Houses are built'.",
      level: "intermediate"
    },
    {
      question: "Choose the correct conditional: 'If I ______ time, I would travel more.'",
      options: ["A) have", "B) had", "C) will have", "D) would have"],
      answer: "B",
      resolution: "Condicional irreal no presente usa 'If I had...'.",
      level: "intermediate"
    },
    {
      question: "Which word is an adverb in the sentence: 'She sings beautifully'?",
      options: ["A) She", "B) sings", "C) beautifully", "D) sing"],
      answer: "C",
      resolution: "'Beautifully' descreve como ela canta — é um advérbio.",
      level: "basic"
    },
    {
      question: "Pick the correct form: 'By next year I _____ my degree.'",
      options: ["A) will finish", "B) will have finished", "C) have finished", "D) finished"],
      answer: "B",
      resolution: "Uso do futuro perfeito: 'will have finished'.",
      level: "advanced"
    }
  ];

  let currentQuestionIndex = 0;
  let correctAnswers = { basic: 0, intermediate: 0, advanced: 0 };

  /* SISTEMA DE PONTOS + COMBO */
  let score = 0;
  let combo = 0;
  let maxCombo = 0;   // <— ADICIONADO

  function updateScoreDisplay() {
    const scoreEl = document.getElementById('current-score');
    const comboEl = document.getElementById('current-combo');
    if (scoreEl) scoreEl.textContent = Math.round(score);
    if (comboEl) comboEl.textContent = combo;
  }

  function applyPoints(qLevel, correct) {
    let base = qLevel === "basic" ? 10 :
               qLevel === "intermediate" ? 20 :
               30;

    if (correct) {
      combo++;

      // 🔥 SALVAR COMBO MÁXIMO
      if (combo > maxCombo) maxCombo = combo;

      let multiplier = combo >= 3 ? 1.5 : 1;
      score += base * multiplier;
      score = Math.round(score);
    } else {
      combo = 0;
    }
    updateScoreDisplay();
  }

  function showQuestion(index) {
    const question = questions[index];
    const questionContainer = document.getElementById("question-container");

    let progressPercent = ((index + 1) / questions.length) * 100;
    document.getElementById("progress").style.width = progressPercent + "%";

    questionContainer.innerHTML = `
      <p>${question.question}</p>
      <ul>
        ${question.options.map((option, i) => `
          <li>
            <button class="answer-btn" data-answer="${String.fromCharCode(65 + i)}">${option}</button>
          </li>
        `).join('')}
      </ul>
    `;

    const answerButtons = document.querySelectorAll('.answer-btn');
    answerButtons.forEach(button => {
      button.addEventListener('click', function() {
        checkAnswer(button.getAttribute('data-answer'), button);
      });
    });

    updateScoreDisplay();
  }

  function checkAnswer(selectedAnswer, button) {
    const question = questions[currentQuestionIndex];
    const resultContainer = document.getElementById("result-container");

    const buttons = document.querySelectorAll(".answer-btn");
    buttons.forEach(btn => btn.disabled = true);

    let isCorrect = selectedAnswer === question.answer;

    applyPoints(question.level, isCorrect);

    let feedbackHTML = '';

    if (isCorrect) {
      button.classList.add("correct");
      feedbackHTML = `<p class="correct-feedback feedback-anim">✅ Correto! ${question.resolution}</p>`;
      updateLevel(question.level, true);
    } else {
      button.classList.add("incorrect");
      const correctButton = Array.from(buttons).find(
        btn => btn.getAttribute('data-answer') === question.answer
      );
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
      showQuestion(currentQuestionIndex);
      document.getElementById("result-container").style.display = 'none';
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

  function showResults() {
    const totalCorrect =
      correctAnswers.basic +
      correctAnswers.intermediate +
      correctAnswers.advanced;

    let level = '';
    if (totalCorrect <= 5) level = 'Básico';
    else if (totalCorrect <= 10) level = 'Intermediário';
    else level = 'Avançado';

    // 🔥 ENVIA O COMBO MÁXIMO
    window.location.href =
      `result.html?totalCorrect=${totalCorrect}&level=${level}&score=${score}&combo=${maxCombo}`;
  }

  showQuestion(currentQuestionIndex);
};
