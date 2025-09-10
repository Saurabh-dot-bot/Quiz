alert("✅ script.js is connected!");

function submitQuiz() {
  // Correct answers
  const answers = {
    City: "New Delhi",
    City1: "Mumbai",
    Differentiation: "Cos x",
    City2: "Chennai",
    State: "Rajasthan"
  };

  let score = 0;
  let feedback = "";

  for (let q in answers) {
    const selected = document.querySelector(`input[name="${q}"]:checked`);
    if (selected) {
      if (selected.value === answers[q]) {
        score++;
        feedback += `<p class="correct">Question ${q}: Correct ✅</p>`;
      } else {
        feedback += `<p class="incorrect">Question ${q}: Incorrect ❌ (Correct Answer: ${answers[q]})</p>`;
      }
    } else {
      feedback += `<p class="incorrect">Question ${q}: Not Answered ❌ (Correct Answer: ${answers[q]})</p>`;
    }
  }

  document.getElementById("result").innerHTML = `You scored ${score} out of ${Object.keys(answers).length}.`;
  document.getElementById("feedback").innerHTML = feedback;
}
