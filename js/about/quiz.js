(() => {
  const questions = [
    {
      q: "Which pattern looks like a W?",
      options: ["Big Dipper", "Cassiopeia", "Summer Triangle"],
      correct: 1,
      why: "Five bright stars trace the zigzag of Cassiopeia.",
    },
    {
      q: "Which pair points towards the North Star?",
      options: ["Merak and Dubhe", "Vega and Altair", "Segin and Caph"],
      correct: 0,
      why: "Extend the line from Merak through Dubhe in the Big Dipper to look for Polaris.",
    },
    {
      q: "Which star completes the Summer Triangle with Vega and Deneb?",
      options: ["Polaris", "Schedar", "Altair"],
      correct: 2,
      why: "Altair, Vega and Deneb belong to three different constellations.",
    },
  ];
  const step = document.querySelector("#quiz-step");
  const heading = document.querySelector("#question");
  const options = document.querySelector(".options");
  const feedback = document.querySelector("#feedback");
  const next = document.querySelector("#quiz-next");
  let number = 0,
    score = 0;
  function showQuestion() {
    options.replaceChildren();
    feedback.textContent = "";
    if (number === questions.length) {
      document.dispatchEvent(new CustomEvent("aok:stamp", { detail: "quiz" }));
      step.textContent = "Challenge complete";
      heading.textContent = score + " out of 3 correct";
      next.textContent = "Try again ↺";
      return;
    }
    next.hidden = true;
    const item = questions[number];
    step.textContent = "Question 0" + (number + 1) + " / 03";
    heading.textContent = item.q;
    item.options.forEach((name, i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = name;
      button.onclick = () => {
        const correct = i === item.correct;
        if (correct) score++;
        Array.from(options.children).forEach((answer, j) => {
          answer.disabled = true;
          if (j === item.correct) answer.textContent += " ✓";
          if (i === j && !correct) answer.textContent += " ✕";
        });
        feedback.textContent = (correct ? "Correct! " : "Not quite. ") + item.why;
        next.textContent = number === 2 ? "See score →" : "Next question →";
        next.hidden = false;
      };
      options.append(button);
    });
  }
  next.onclick = () => {
    number++;
    if (number > questions.length) {
      number = 0;
      score = 0;
    }
    showQuestion();
    document.querySelector("#quiz-question").focus({ preventScroll: true });
  };
  showQuestion();
})();
