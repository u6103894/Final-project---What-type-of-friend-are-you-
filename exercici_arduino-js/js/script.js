let currentQuestionIndex = 0;
let scores = {
  "The Cloud 9 friend": 0,
  "The Google Calendar friend": 0,
  "Golden Retriever friend": 0,
  "Therapist friend": 0,
  "The Overthinker friend": 0,
};
const connection = SimpleWebSerial.setupSerialConnection({
  requestAccessOnPageLoad: true,
  baudRate: 9600,
});
connection.on("opcio", (data) => {
  console.log("Received button:", data);
  handleInput(data);
});

const quizData = [
  {
    q: "1. When trying something new, you usually:",
    cat: "The Cloud 9 friend",
    options: [
      "A. Feel excited and curious",
      "B. Feel cautious but willing",
      "C. Prefer familiar options",
      "D. Avoid it if possible",
    ],
  },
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

function handleInput(buttonId) {
  if (gameState === "HOME") {
    gameState = "QUESTION";
    showQuestion();
  } else if (gameState === "QUESTION") {
    // Reduce opacity of the pressed button by 50%
    const answerBoxes = document.querySelectorAll(".answer-box");
    if (answerBoxes[buttonId]) {
      answerBoxes[buttonId].style.opacity = 0.5;
    }

    // Map button 0-3 to points 4, 3, 2, 1
    const points = 4 - parseInt(buttonId);
    const trait = quizData[currentQuestionIndex].cat;
    scores[trait] += points;

    currentQuestionIndex++;

    // Add a delay to show the opacity change before the next question appears
    setTimeout(() => {
      if (currentQuestionIndex < quizData.length) {
        showQuestion();
      } else {
        showResults();
      }
    }, 500);
  }
}

function showResults() {
  gameState = "RESULT";
  showScreen("result");

  // Find highest score
  let topTrait = Object.keys(scores).reduce((a, b) =>
    scores[a] > scores[b] ? a : b,
  );

  // Personality descriptions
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

  // Set title
  document.getElementById("result-title").innerHTML =
    "YOU ARE<br>" + topTrait.toUpperCase();

  // Set description
  document.getElementById("result-description").innerText =
    personalityDescriptions[topTrait];
}

// Ensure you have a 'gameState' variable initialized
let gameState = "HOME";

// Update the DOM to show the correct page
function showScreen(screenName) {
  document.getElementById("home-screen").style.display =
    screenName === "home" ? "block" : "none";
  document.getElementById("question-screen").style.display =
    screenName === "question" ? "flex" : "none";
  document.getElementById("result-screen").style.display =
    screenName === "result" ? "block" : "none";
}

function showQuestion() {
  // Switch to the correct screen
  showScreen("question");

  // Get the data for the current question
  const currentData = quizData[currentQuestionIndex];

  // 1. Set the question text
  document.getElementById("question-text").innerText = currentData.q;

  // 2. Select the container and clear old content
  const optionsContainer = document.getElementById("answers");
  optionsContainer.innerHTML = "";
  optionsContainer.className = "answers-grid";

  // 3. Define the specific colors for the 4 slots
  const colorClasses = ["yellow", "red", "green", "blue"];

  // 4. Create and append the 4 answer boxes
  currentData.options.forEach((optText, index) => {
    const div = document.createElement("div");

    // Add the class 'answer-box' for size/layout, and the color class for the background
    div.className = `answer-box ${colorClasses[index]}`;
    div.innerText = optText;

    // Optional: Add an event listener here if you need to detect clicks
    // manually instead of relying solely on the Serial input
    div.onclick = () => handleInput(index);

    optionsContainer.appendChild(div);
  });
}
