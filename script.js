const quizData = [
  {
    question: "Which is the largest planet in our Solar System?",
    a: "Earth",
    b: "Jupiter",
    c: "Saturn",
    d: "Mars",
    correct: "b",
  },
  {
    question: "Who is known as the Father of the Nation in India?",
    a: "Jawaharlal Nehru",
    b: "Sardar Vallabhbhai Patel",
    c: "Mahatma Gandhi",
    d: "B. R. Ambedkar",
    correct: "c",
  },
  {
    question: "Which is the national animal of India?",
    a: "Elephant",
    b: "Tiger",
    c: "Lion",
    d: "Leopard",
    correct: "b",
  },
  {
    question: "What is the capital of Australia?",
    a: "Sydney",
    b: "Melbourne",
    c: "Canberra",
    d: "Brisbane",
    correct: "c",
  },
  {
    question: "Who wrote the Indian National Anthem?",
    a: "Rabindranath Tagore",
    b: "Bankim Chandra Chatterjee",
    c: "Sarojini Naidu",
    d: "Subhas Chandra Bose",
    correct: "a",
  },
  {
    question: "Which is the largest ocean in the world?",
    a: "Atlantic Ocean",
    b: "Indian Ocean",
    c: "Pacific Ocean",
    d: "Arctic Ocean",
    correct: "c",
  },
  {
    question: "Who was the first President of India?",
    a: "Rajendra Prasad",
    b: "Zakir Hussain",
    c: "Sarvepalli Radhakrishnan",
    d: "V. V. Giri",
    correct: "a",
  },
  {
    question: "Which country is known as the Land of Rising Sun?",
    a: "China",
    b: "Japan",
    c: "Korea",
    d: "Thailand",
    correct: "b",
  },
  {
    question: "In which year did India get independence?",
    a: "1945",
    b: "1947",
    c: "1950",
    d: "1952",
    correct: "b",
  },
  {
    question: "Which is the smallest continent?",
    a: "Australia",
    b: "Europe",
    c: "Antarctica",
    d: "South America",
    correct: "a",
  },
  {
    question: "Who invented the light bulb?",
    a: "Thomas Edison",
    b: "Alexander Graham Bell",
    c: "Nikola Tesla",
    d: "Isaac Newton",
    correct: "a",
  },
  {
    question: "Which is the longest river in the world?",
    a: "Amazon",
    b: "Nile",
    c: "Yangtze",
    d: "Ganga",
    correct: "b",
  },
  {
    question: "Who was the first woman Prime Minister of India?",
    a: "Indira Gandhi",
    b: "Sarojini Naidu",
    c: "Pratibha Patil",
    d: "Sonia Gandhi",
    correct: "a",
  },
  {
    question: "Which gas do plants release during photosynthesis?",
    a: "Carbon dioxide",
    b: "Oxygen",
    c: "Nitrogen",
    d: "Hydrogen",
    correct: "b",
  },
  {
    question: "Which is the largest desert in the world?",
    a: "Thar Desert",
    b: "Gobi Desert",
    c: "Sahara Desert",
    d: "Kalahari Desert",
    correct: "c",
  },
  {
    question: "Which Indian city is known as the Pink City?",
    a: "Udaipur",
    b: "Jaipur",
    c: "Jodhpur",
    d: "Bikaner",
    correct: "b",
  },
  {
    question: "What is the currency of Japan?",
    a: "Yuan",
    b: "Yen",
    c: "Won",
    d: "Dollar",
    correct: "b",
  },
  {
    question: "Who is known as the Missile Man of India?",
    a: "Homi J. Bhabha",
    b: "Vikram Sarabhai",
    c: "A. P. J. Abdul Kalam",
    d: "Rakesh Sharma",
    correct: "c",
  },
  {
    question: "Which is the largest country in the world by area?",
    a: "Canada",
    b: "China",
    c: "Russia",
    d: "USA",
    correct: "c",
  },
  {
    question: "Which planet is known as the Red Planet?",
    a: "Venus",
    b: "Mars",
    c: "Jupiter",
    d: "Mercury",
    correct: "b",
  }
];

const questionEl = document.getElementById("question");
const answersEls = document.querySelectorAll(".answer"); 
// console.log(answersEls)
const a_text = document.getElementById("a_text");
const b_text = document.getElementById("b_text");
const c_text = document.getElementById("c_text");
const d_text = document.getElementById("d_text");
const submitBtn = document.getElementById("submit"); 
const attempted_questions = document.getElementById("attempted_questions");

let currentQuiz = 0;
let score = 0;

loadQuiz();

function loadQuiz() {
  deselectAnswers();

  const currentQuizData = quizData[currentQuiz];
  questionEl.innerText = currentQuizData.question;
  a_text.innerText = currentQuizData.a;
  b_text.innerText = currentQuizData.b;
  c_text.innerText = currentQuizData.c;
  d_text.innerText = currentQuizData.d;
}

function getSelected() {
  let answer = undefined;
  
  answersEls.forEach((ans) => {
    if (ans.checked) {
      answer = ans.id;
    }
  });
  // console.log(answer)
  return answer;
  
}

function deselectAnswers() {
  answersEls.forEach((ans) => (ans.checked = false));
}

submitBtn.addEventListener("click", () => {
  const answer = getSelected();

  if (answer) { 
    attempted_questions.innerText = currentQuiz+1
    if (answer === quizData[currentQuiz].correct) {
      score++; 
      
    }

    currentQuiz++;
    if (currentQuiz < quizData.length) {
      loadQuiz();
    } else {
      document.querySelector(".quiz-container").innerHTML = `
        <h2>You answered correctly ${score}/${quizData.length} questions</h2>
        <button onclick="location.reload()">Reload</button>
      `;
    }
  }
});