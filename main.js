// quiz questions and answer options

const questions = [
    {
        Question : "What does DOM stand for ?",

        Options : [
            "Document Object Module",
            "Document Oriented Model",
            "Digital Object Manager",
            "Document Object Model",
        ],
        Answer : 3
    },


    {
        Question : "What does Flatmap() Do ?",

        Options : [
            "Only flattens arrays",
            "Only maps over arrays",
            "Maps and flattens in one step",
            "Filters and sorts arrays",
        ],
        Answer : 2
    },


    {
        Question : "What does === mean in JavaScript ?",

        Options : [
              "Assignment operator",
              "Loose equality",
              "Strict equality",
              "Not equal",
        ],
        Answer : 2
    },

    {
        Question : "what is the output of the following code ? console.log(1 === '1')",

        Options : [
            "True",
            "false",
            "Error",
            "undefined",
        ],
        Answer : 1
    },

{
    Question : "which is a Higher-order function",

    Options : [
        "map()",
        "filter()",
        "forEach()",
        "All of the above",
    ],
    Answer : 3
},

{
    Question : "Which method adds an event listener",

    Options : [
        "addEvent()",
        "addEventListener()",
        "addListener()",
        "EventListener()",
    ],

    Answer : 1
}


];

let currentQuestion = 0;  // tracks current question index
let score = 0;            // tracks total score
let selected = null;      // tracks selected answer index


// Load question on page ready
loadQuestion();

//function to load the current question and options

function loadQuestion() {
   const questionText = document.getElementById("Questiontext");
   const questionNumber =  document.getElementById("questionnumber")
   const answerBtns = document.querySelectorAll(".AnswerBtn");
   const nextBtn = document.getElementById("NextBtn");


// reset selected Answer and Button style
  selected = null;
    nextBtn.disabled = true;                        // disable next until answered
    answerBtns.forEach(btn => {
        btn.classList.remove("correct", "wrong", "selected");  // clear styles
        btn.disabled = false;                       // re-enable buttons

});


    // update question number and text
    let q = questions[currentQuestion];
    questionNumber.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
    questionText.textContent   = q.Question;        // display question

    // update answer buttons
    answerBtns.forEach((btn, i) => {
        btn.textContent = q.Options[i];             // set answer text
    });
};

function selectAnswer(index) {

    // prevent changing answer after selection
    if (selected !== null) return;

    selected = index;                               // store selected answer
    const answerBtns = document.querySelectorAll(".AnswerBtn");
    const correctIndex = questions[currentQuestion].Answer;

    // highlight correct and wrong answers
    answerBtns.forEach((btn, i) => {
        btn.disabled = true;                        // lock all buttons
        if (i === correctIndex) {
            btn.classList.add("correct");           // green for correct
        } else if (i === index) {
            btn.classList.add("wrong");             // red for wrong
        }
    });

    // increment score if correct
    if (index === correctIndex) {
        score++;
    }

    // enable next button
    document.getElementById("NextBtn").disabled = false;
};


function nextQuestion() {

    currentQuestion++;                              // move to next question

    if (currentQuestion < questions.length) {
        loadQuestion();                             // load next question
    } else {
        showScore();                                // show final score
    }
}

function showScore() {

    // calculate percentage
    let percentage = Math.round((score / questions.length) * 100);

    // build result message
    let message = "";
    if      (percentage === 100) message = "Perfect Score! 🏆";
    else if (percentage >= 80)   message = "Excellent! 🎉";
    else if (percentage >= 60)   message = "Good Job! 👍";
    else if (percentage >= 40)   message = "Keep Practicing! 📚";
    else                         message = "Keep Studying! 💪";

    // show score as alert
    alert(
        `Quiz Complete!\n\n` +
        `Score     : ${score} / ${questions.length}\n` +
        `Percentage: ${percentage}%\n\n` +
        `${message}`
    );

    // reset quiz
    currentQuestion = 0;
    score           = 0;
    loadQuestion();
}

