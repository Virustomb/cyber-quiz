const questions = [
  {
    question: "What is phishing?",
    answers: [
      { text: "A type of hacking attack using fake emails", correct: true },
      { text: "A new social media trend", correct: false },
      { text: "A password manager", correct: false },
      { text: "A form of data encryption", correct: false }
    ]
  },
  {
    question: "What should you avoid doing on public Wi-Fi?",
    answers: [
      { text: "Online banking", correct: true },
      { text: "Watching YouTube", correct: false },
      { text: "Reading news", correct: false },
      { text: "Listening to music", correct: false }
    ]
  },
  {
    question: "Which one is a strong password?",
    answers: [
      { text: "password123", correct: false },
      { text: "MyName2024", correct: false },
      { text: "T!p@#9wLz&", correct: true },
      { text: "letmein", correct: false }
    ]
  },
  {
    question: "What does 2FA stand for?",
    answers: [
      { text: "Second Free Access", correct: false },
      { text: "Two-Factor Authentication", correct: true },
      { text: "Two-File Authorization", correct: false },
      { text: "Tactical Firewall Access", correct: false }
    ]
  },
  {
    question: "Which of the following is a common sign of a phishing email?",
    answers: [
      { text: "Unexpected attachments", correct: true },
      { text: "No spelling errors", correct: false },
      { text: "Emails from known colleagues", correct: false },
      { text: "Emails with no links", correct: false }
    ]
  },
  {
    question: "What does a firewall do?",
    answers: [
      { text: "Protects against unauthorized access", correct: true },
      { text: "Cleans your hard drive", correct: false },
      { text: "Boosts internet speed", correct: false },
      { text: "Prevents software updates", correct: false }
    ]
  },
  {
    question: "What is malware?",
    answers: [
      { text: "Malicious software", correct: true },
      { text: "A hardware upgrade", correct: false },
      { text: "Antivirus software", correct: false },
      { text: "Cloud storage", correct: false }
    ]
  },
  {
    question: "Why are software updates important?",
    answers: [
      { text: "They fix security vulnerabilities", correct: true },
      { text: "They make the interface prettier", correct: false },
      { text: "They change your wallpaper", correct: false },
      { text: "They delete old files", correct: false }
    ]
  },
  {
    question: "Which of the following is a secure practice?",
    answers: [
      { text: "Using different passwords for every account", correct: true },
      { text: "Writing passwords on paper", correct: false },
      { text: "Using 'admin' as your password", correct: false },
      { text: "Sharing login credentials", correct: false }
    ]
  },
  {
    question: "What does HTTPS mean in a web address?",
    answers: [
      { text: "The site is secure", correct: true },
      { text: "The site is under maintenance", correct: false },
      { text: "The site is unencrypted", correct: false },
      { text: "It uses hyper video", correct: false }
    ]
  },
  {
    question: "What is a VPN used for?",
    answers: [
      { text: "Encrypting internet traffic", correct: true },
      { text: "Speeding up your internet", correct: false },
      { text: "Sharing Wi-Fi", correct: false },
      { text: "Creating email accounts", correct: false }
    ]
  },
  {
    question: "What is social engineering?",
    answers: [
      { text: "Manipulating people to reveal confidential info", correct: true },
      { text: "A new type of coding", correct: false },
      { text: "System updates", correct: false },
      { text: "Software licensing", correct: false }
    ]
  },
  {
    question: "Which is not a safe practice online?",
    answers: [
      { text: "Clicking unknown email links", correct: true },
      { text: "Using antivirus software", correct: false },
      { text: "Backing up data", correct: false },
      { text: "Using a password manager", correct: false }
    ]
  },
  {
    question: "Which of the following is a type of malware?",
    answers: [
      { text: "Ransomware", correct: true },
      { text: "Chrome", correct: false },
      { text: "Excel", correct: false },
      { text: "Google Docs", correct: false }
    ]
  },
  {
    question: "Which password is the most secure?",
    answers: [
      { text: "Xy!72k&9Lp@", correct: true },
      { text: "password123", correct: false },
      { text: "admin2020", correct: false },
      { text: "abc12345", correct: false }
    ]
  },
  {
    question: "Which device needs antivirus protection?",
    answers: [
      { text: "All of them", correct: true },
      { text: "Only desktop computers", correct: false },
      { text: "Only mobile phones", correct: false },
      { text: "Only tablets", correct: false }
    ]
  },
  {
    question: "Which is a benefit of encryption?",
    answers: [
      { text: "Protects data from unauthorized access", correct: true },
      { text: "Increases storage space", correct: false },
      { text: "Reduces screen brightness", correct: false },
      { text: "Deletes old files", correct: false }
    ]
  },
  {
    question: "What does a password manager do?",
    answers: [
      { text: "Stores and generates secure passwords", correct: true },
      { text: "Deletes old passwords", correct: false },
      { text: "Tracks your emails", correct: false },
      { text: "Manages cookies", correct: false }
    ]
  },
  {
    question: "What should you do after receiving a suspicious email?",
    answers: [
      { text: "Delete it or report it", correct: true },
      { text: "Reply asking for clarification", correct: false },
      { text: "Click any links to check", correct: false },
      { text: "Forward it to your friends", correct: false }
    ]
  },
  {
    question: "Why should you back up your data?",
    answers: [
      { text: "To prevent data loss", correct: true },
      { text: "To clear space", correct: false },
      { text: "To remove viruses", correct: false },
      { text: "To increase battery life", correct: false }
    ]
  }
];

const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const resultContainer = document.getElementById("result-container");
const scoreSpan = document.getElementById("score");
const totalSpan = document.getElementById("total");
const restartBtn = document.getElementById("restart-btn");

let currentQuestion = 0;
let score = 0;

function showQuestion(index) {
  const q = questions[index];
  questionEl.textContent = q.question;
  answerEl.innerHTML = "";

  q.answers.forEach(ans => {
    const li = document.createElement("li");
    li.textContent = ans.text;
    li.onclick = () => {
      if (ans.correct) score++;
      currentQuestion++;
      if (currentQuestion < questions.length) {
        showQuestion(currentQuestion);
      } else {
        showResult();
      }
    };
    answerEl.appendChild(li);
  });
}

function showResult() {
  document.getElementById("question-container").classList.add("hidden");
  nextBtn.classList.add("hidden");
  resultContainer.classList.remove("hidden");
  scoreSpan.textContent = score;
  totalSpan.textContent = questions.length;
}

restartBtn.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  resultContainer.classList.add("hidden");
  document.getElementById("question-container").classList.remove("hidden");
  nextBtn.classList.remove("hidden");
  showQuestion(currentQuestion);
});

showQuestion(currentQuestion);
