let quiz = [
  {
    question: "What is the capital of Pakistan?",
    options: ["Karachi", "Lahore", "Islamabad", "Multan"],
    correctAnswer: "Islamabad",
    time: 60,
    marks: 2
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Venus", "Jupiter"],
    correctAnswer: "Mars",
    time: 60,
    marks: 2
  },
  {
    question: "Who is the founder of Pakistan?",
    options: ["Allama Iqbal", "Quaid-e-Azam", "Liaquat Ali Khan", "Sir Syed Ahmad Khan"],
    correctAnswer: "Quaid-e-Azam",
    time: 60,
    marks: 2
  },
  {
    question: "What is 5 + 3 ?",
    options: ["6", "8", "9", "10"],
    correctAnswer: "8",
    time: 60,
    marks: 2
  },
  {
    question: "Which is the largest ocean in the world?",
    options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
    correctAnswer: "Pacific Ocean",
    time: 60,
    marks: 2
  },
  {
    question: "Which programming language is known as the language of the web?",
    options: ["C++", "Python", "JavaScript", "Java"],
    correctAnswer: "JavaScript",
    time: 60,
    marks: 2
  },
  {
    question: "Who wrote the national anthem of Pakistan?",
    options: ["Allama Iqbal", "Hafeez Jalandhari", "Faiz Ahmad Faiz", "Josh Malihabadi"],
    correctAnswer: "Hafeez Jalandhari",
    time: 60,
    marks: 2
  },
  {
    question: "Which gas do humans need to breathe?",
    options: ["Carbon Dioxide", "Oxygen", "Nitrogen", "Helium"],
    correctAnswer: "Oxygen",
    time: 60,
    marks: 2
  },
  {
    question: "What is the currency of Pakistan?",
    options: ["Dollar", "Rupee", "Taka", "Rial"],
    correctAnswer: "Rupee",
    time: 60,
    marks: 2
  },
  {
    question: "Which is the smallest continent in the world?",
    options: ["Asia", "Europe", "Australia", "Africa"],
    correctAnswer: "Australia",
    time: 60,
    marks: 2
  },
  {
    question: "In which year did Pakistan get independence?",
    options: ["1940", "1945", "1947", "1950"],
    correctAnswer: "1947",
    time: 60,
    marks: 2
  },
  {
    question: "Which is the fastest animal on land?",
    options: ["Lion", "Cheetah", "Horse", "Tiger"],
    correctAnswer: "Cheetah",
    time: 60,
    marks: 2
  },
  {
    question: "HTML is used for?",
    options: ["Styling", "Structure of webpage", "Database", "Hosting"],
    correctAnswer: "Structure of webpage",
    time: 60,
    marks: 2
  },
  {
    question: "Which one is not a programming language?",
    options: ["Python", "Java", "HTML", "C#"],
    correctAnswer: "HTML",
    time: 60,
    marks: 2
  },
  {
    question: "Which city is known as the city of lights in Pakistan?",
    options: ["Lahore", "Karachi", "Faisalabad", "Islamabad"],
    correctAnswer: "Karachi",
    time: 60,
    marks: 2
  }
];

let currentQuestion = 0
let score = 0

let timer;
let timeLeft = quiz[currentQuestion].time

let showQuestion = () => {
   let q = quiz[currentQuestion]
   document.getElementById('question').innerText = q.question

   let optionsDiv = document.getElementById('options')
   optionsDiv.innerText = ""

   q.options.forEach (option => {
    let button = document.createElement('button')
    button.innerText = option
    button.onclick = () => checkAnswer(option)
    optionsDiv.appendChild(button)

   })

   timeLeft = q.time
   document.getElementById('timer').innerText = "time" + timeLeft
   clearInterval(timer)
   timer = setInterval(() => {
    timeLeft--
    document.getElementById('timer').innerText = "time" + timeLeft
    if (timeLeft <=0 ){
        setInterval(timer)
        nextQuestion()
    }
   },500)
}
   let checkAnswer = (selected) => {
if (selected === quiz[currentQuestion].correctAnswer){
    score += quiz [currentQuestion].marks
}
nextQuestion()
   }


let nextQuestion = () => {
    currentQuestion++
    if (currentQuestion < quiz.length){
        showQuestion()
    }else {
        document.getElementById("quiz-container"). style.display = "none"
        document.getElementById("score").innerText = "yourscore" + score
    }

}

showQuestion()
