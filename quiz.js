const allQuestions = {
  general: [
    {question: "Capital of France?", options:["Paris","Berlin","Madrid","Rome"], answer:0},
    {question: "Earth is a...", options:["Planet","Star","Moon","Asteroid"], answer:0},
    {question: "Sun rises from?", options:["East","West","North","South"], answer:0},
    {question: "Largest ocean?", options:["Pacific","Atlantic","Indian","Arctic"], answer:0},
    {question: "H2O is?", options:["Water","Oxygen","Hydrogen","Carbon"], answer:0}
  ],
  math: [
    {question: "2+2=?", options:["3","4","5","6"], answer:1},
    {question: "5*6=?", options:["30","25","35","40"], answer:0},
    {question: "Square root of 49?", options:["6","7","8","9"], answer:1},
    {question: "10/2=?", options:["2","4","5","6"], answer:2},
    {question: "7+8=?", options:["14","15","16","17"], answer:1}
  ],
  science: [
    {question: "H is?", options:["Helium","Hydrogen","Hafnium","Hassium"], answer:1},
    {question: "Sun is a?", options:["Planet","Star","Moon","Comet"], answer:1},
    {question: "Water formula?", options:["H2O","CO2","O2","H2"], answer:0},
    {question: "Light speed?", options:["3x10^8 m/s","1x10^6 m/s","5x10^7 m/s","3x10^5 m/s"], answer:0},
    {question: "Earth's gravity?", options:["9.8 m/s²","8.8 m/s²","10 m/s²","9 m/s²"], answer:0}
  ]
};

// Get type & number
const type = localStorage.getItem("quizType") || "general";
const numQuestions = parseInt(localStorage.getItem("quizNum")) || 5;

// Random questions
let questions = allQuestions[type].sort(()=>0.5-Math.random()).slice(0,numQuestions);

let currentQuestion = 0;
let score = 0;

// DOM elements
const questionEl = document.getElementById("question");
const optionBtns = document.querySelectorAll(".option-btn");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const progressEl = document.querySelector(".progress");
const scoreEl = document.getElementById("score");
const timerEl = document.getElementById("timer");
const backBtn = document.getElementById("back-btn");

// Timer
let seconds = 0, minutes = 0;
let timerInterval = setInterval(()=>{
  seconds++;
  if(seconds===60){seconds=0; minutes++;}
  const sec = seconds<10?`0${seconds}`:seconds;
  const min = minutes<10?`0${minutes}`:minutes;
  timerEl.textContent = `Time: ${min}:${sec}`;
},1000);

// Back button
backBtn.addEventListener("click", ()=>{
  clearInterval(timerInterval);
  window.location.href = "index.html";
});

function loadQuestion(){
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  optionBtns.forEach((btn,i)=>{
    btn.textContent = q.options[i];
    btn.disabled = false;
    btn.style.background="#673ab7";
  });
  feedbackEl.textContent="";
  nextBtn.style.display="none";
}

optionBtns.forEach((btn,i)=>{
  btn.addEventListener("click", ()=>{
    const q = questions[currentQuestion];
    optionBtns.forEach(b=>b.disabled=true);
    if(i===q.answer){
      btn.style.background="#4caf50";
      feedbackEl.textContent="Correct!";
      score++;
    }else{
      btn.style.background="#f44336";
      feedbackEl.textContent=`Wrong! Correct: ${q.options[q.answer]}`;
    }
    scoreEl.textContent=`Score: ${score}`;
    nextBtn.style.display="block";
    progressEl.style.width = `${((currentQuestion+1)/questions.length)*100}%`;
  });
});

nextBtn.addEventListener("click", ()=>{
  currentQuestion++;
  if(currentQuestion<questions.length){
    loadQuestion();
  }else{
    questionEl.textContent="Quiz Finished!";
    document.querySelector(".options").style.display="none";
    nextBtn.style.display="none";
    feedbackEl.textContent=`Final Score: ${score}/${questions.length}`;
    clearInterval(timerInterval);
  }
});

loadQuestion();
