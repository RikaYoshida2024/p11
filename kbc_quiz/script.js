const questions = [
  { q: "What is the capital of India?", options: ["Mumbai", "Delhi", "Kolkata", "Chennai"], answer: "Delhi" },
  { q: "Which is the largest planet?", options: ["Earth", "Jupiter", "Mars", "Venus"], answer: "Jupiter" },
  { q: "Who wrote the Ramayana?", options: ["Valmiki", "Tulsidas", "Ved Vyas", "Kalidasa"], answer: "Valmiki" }
];

let current = 0;
function loadQuestion() {
  if(current < questions.length) {
    let q = questions[current];
    document.getElementById('question').textContent = q.q;
    let optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';
    q.options.forEach(opt => {
      let btn = document.createElement('button');
      btn.textContent = opt;
      btn.onclick = () => checkAnswer(opt);
      optionsDiv.appendChild(btn);
    });
  } else {
    document.getElementById('quiz').innerHTML = "<h2>Quiz Over!</h2>";
  }
}
function checkAnswer(selected) {
  let q = questions[current];
  document.getElementById('result').textContent = selected === q.answer ? "Correct!" : "Wrong!";
  current++;
  setTimeout(loadQuestion, 1000);
}
loadQuestion();