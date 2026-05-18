// Keeps track of which question the user is currently on
let currentQuestionIndex = 0;

// Stores the score for each personality type
let scores = {
  "The Cloud 9 friend": 0,
  "The Google Calendar friend": 0,
  "Golden Retriever friend": 0,
  "Therapist friend": 0,
  "The Overthinker friend": 0,
};

// Sets up the serial connection for external button input
const connection = SimpleWebSerial.setupSerialConnection({
  requestAccessOnPageLoad: true,
  baudRate: 9600,
});

// Listens for incoming button presses from hardware
connection.on("opcio", (data) => {
  console.log("Received button:", data);

  // Sends the button data to the main input handler
  handleInput(data);
});

// =========================
// QUIZ DATA
// =========================

// Array containing all quiz questions and answers
const quizData = [
  {
    q: "1. When trying something new, you usually:",
    cat: "The Cloud 9 friend",

    // Answer options shown to the user
    options: [
      "A. Feel excited and curious",
      "B. Feel cautious but willing",
      "C. Prefer familiar options",
      "D. Avoid it if possible",
    ],
  },

  // Additional questions follow the same structure...
  {
    q: "2. Your workspace is usually:",
    cat: "The Google Calendar friend",
    options: [
      "A. Very organized and tidy",
      "B. Mostly organized",
      "C. A bit messy",
      "D. Chaotic",
    ],
  },

  {
    q: "3. At social gatherings, you tend to:",
    cat: "Golden Retriever friend",
    options: [
      "A. Talk to many people",
      "B. Engage with a few people",
      "C. Stay quiet",
      "D. Avoid interaction",
    ],
  },

  {
    q: "4. When someone is upset, you:",
    cat: "Therapist friend",
    options: [
      "A. Immediately comfort them",
      "B. Listen and support",
      "C. Feel unsure how to respond",
      "D. Stay out of it",
    ],
  },

  {
    q: "5. When plans change suddenly:",
    cat: "The Overthinker friend",
    options: [
      "A. Adapt easily",
      "B. Adjust after a moment",
      "C. Feel uncomfortable",
      "D. Feel stressed",
    ],
  },
  {
    q: "6. You prefer tasks that are:",
    cat: "The Cloud 9 friend",
    options: [
      "A. Creative and open-ended",
      "B. Structured with flexibility",
      "C. Clearly defined",
      "D. Simple and repetitive",
    ],
  },
  {
    q: "7. When working on a long project:",
    cat: "The Google Calendar friend",
    options: [
      "A. Plan everything",
      "B. Organize as you go",
      "C. Procrastinate a bit",
      "D. Struggle to finish",
    ],
  },
  {
    q: "8. In group settings, you are usually:",
    cat: "Golden Retriever friend",
    options: [
      "A. The center of attention",
      "B. Actively participating",
      "C. Observing quietly",
      "D. Trying to leave early",
    ],
  },
  {
    q: "9. When someone disagrees with you:",
    cat: "Therapist friend",
    options: [
      "A. Enjoy debating",
      "B. Listen and consider",
      "C. Feel uncomfortable",
      "D. Take it personally",
    ],
  },
  {
    q: "10. Your emotional reactions are:",
    cat: "The Overthinker friend",
    options: [
      "A. Very stable",
      "B. Generally balanced",
      "C. Sometimes intense",
      "D. Often overwhelming",
    ],
  },
  {
    q: "11. When learning new concepts:",
    cat: "The Cloud 9 friend",
    options: [
      "A. Explore abstract ideas",
      "B. Enjoy practical learning",
      "C. Prefer clear instructions",
      "D. Avoid complex topics",
    ],
  },
  {
    q: "12. Your daily routine is:",
    cat: "The Google Calendar friend",
    options: [
      "A. Strict and consistent",
      "B. Mostly structured",
      "C. Flexible",
      "D. Unpredictable",
    ],
  },
  {
    q: "13. When meeting new people:",
    cat: "Golden Retriever friend",
    options: [
      "A. Feel energized",
      "B. Feel comfortable",
      "C. Feel a bit shy",
      "D. Feel anxious",
    ],
  },
  {
    q: "14. You would describe yourself as:",
    cat: "Therapist friend",
    options: [
      "A. Very cooperative/kind",
      "B. Generally friendly",
      "C. Selectively warm",
      "D. Often critical/distant",
    ],
  },
  {
    q: "15. When facing stress:",
    cat: "The Overthinker friend",
    options: [
      "A. Stay calm",
      "B. Manage reasonably well",
      "C. Feel tense",
      "D. Feel overwhelmed",
    ],
  },
];

// =========================
// HANDLE USER INPUT
// =========================

// Handles both hardware button presses and mouse clicks
function handleInput(buttonId) {
  // If the user is on the home screen
  if (gameState === "HOME") {
    // Switch to question mode
    gameState = "QUESTION";

    // Show the first question
    showQuestion();
  } else if (gameState === "QUESTION") {
    // Get all answer buttons
    const answerBoxes = document.querySelectorAll(".answer-box");

    // Reduce opacity of the selected answer for visual feedback
    if (answerBoxes[buttonId]) {
      answerBoxes[buttonId].style.opacity = 0.5;
    }

    // Converts button index into points:
    // Button 0 = 4 points
    // Button 1 = 3 points
    // Button 2 = 2 points
    // Button 3 = 1 point
    const points = 4 - parseInt(buttonId);

    // Get the personality category linked to the question
    const trait = quizData[currentQuestionIndex].cat;

    // Add points to the correct personality score
    scores[trait] += points;

    // Move to the next question
    currentQuestionIndex++;

    // Small delay before loading the next screen
    setTimeout(() => {
      // If there are more questions left
      if (currentQuestionIndex < quizData.length) {
        // Show the next question
        showQuestion();
      } else {
        // Otherwise show the final result
        showResults();
      }
    }, 500);
  }
}

// =========================
// SHOW FINAL RESULTS
// =========================

function showResults() {
  // Change the current game state
  gameState = "RESULT";

  // Display the result screen
  showScreen("result");

  // Find which personality has the highest score
  let topTrait = Object.keys(scores).reduce((a, b) =>
    scores[a] > scores[b] ? a : b,
  );

  // Descriptions for each personality type
  const personalityDescriptions = {
    "The Google Calendar friend":
      "Their entire life is organized down to the minute. They have reminders for reminders, somehow never miss deadlines, and genuinely feel peace after cleaning their room. If the group trip survives, it’s because of them.",

    "Therapist friend":
      "The person everyone accidentally trauma dumps to. They give thoughtful advice, remember tiny details about your life, and will defend you even when you’re not there. Their biggest weakness is caring a little too much.",

    "Golden Retriever friend":
      "They bring energy everywhere they go. Friendly, enthusiastic, and impossible not to love, they make people feel included instantly. Their positivity is contagious and they somehow turn ordinary moments into fun memories.",

    "The Cloud 9 friend":
      "Lives halfway in reality and halfway in a Pinterest board. They’re always finding new music, random passions, or life philosophies at 1 AM. Creative, curious, and constantly reinventing themselves for fun.",

    "The Overthinker friend":
      "Their mind never fully logs off. They analyze every text, every tone change, and every awkward interaction like it’s a crime documentary. But because they feel everything deeply, they’re also incredibly emotionally aware and empathetic.",
  };

  // Displays the result title
  document.getElementById("result-title").innerHTML =
    "YOU ARE<br>" + topTrait.toUpperCase();

  // Displays the result description
  document.getElementById("result-description").innerText =
    personalityDescriptions[topTrait];
}

// =========================
// GAME STATE
// =========================

// Keeps track of which screen the user is on
let gameState = "HOME";

// =========================
// SCREEN SWITCHING
// =========================

// Shows the correct screen and hides the others
function showScreen(screenName) {
  // Show or hide the home screen
  document.getElementById("home-screen").style.display =
    screenName === "home" ? "block" : "none";

  // Show or hide the question screen
  document.getElementById("question-screen").style.display =
    screenName === "question" ? "flex" : "none";

  // Show or hide the result screen
  document.getElementById("result-screen").style.display =
    screenName === "result" ? "block" : "none";
}

// =========================
// DISPLAY QUESTIONS
// =========================

function showQuestion() {
  // Switch to the question screen
  showScreen("question");

  // Get current question data
  const currentData = quizData[currentQuestionIndex];

  // Display the question text
  document.getElementById("question-text").innerText = currentData.q;

  // Select the answer container
  const optionsContainer = document.getElementById("answers");

  // Clear previous answers
  optionsContainer.innerHTML = "";

  // Apply the grid layout class
  optionsContainer.className = "answers-grid";

  // Colors used for each answer button
  const colorClasses = ["yellow", "red", "green", "blue"];

  // Create all answer buttons dynamically
  currentData.options.forEach((optText, index) => {
    // Create a new div element
    const div = document.createElement("div");

    // Add styling classes
    div.className = `answer-box ${colorClasses[index]}`;

    // Set the answer text
    div.innerText = optText;

    // Allows answers to be clicked with the mouse
    div.onclick = () => handleInput(index);

    // Add the answer button to the page
    optionsContainer.appendChild(div);
  });
}
