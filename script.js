let userScore = 0;
let computerScore = 0;

// Pattern Recognition Memory
let userHistory = {
  rock: 0,
  paper: 0,
  scissors: 0
};

// AI Choice Function (Smart AI)
function computerMoveAI() {
  let moves = ["rock", "paper", "scissors"];

  // Find user's most played move
  let mostPlayed = Object.keys(userHistory).reduce((a, b) =>
    userHistory[a] > userHistory[b] ? a : b
  );

  // AI counters the most played move
  if (mostPlayed === "rock") return "paper";
  if (mostPlayed === "paper") return "scissors";
  if (mostPlayed === "scissors") return "rock";

  // fallback random
  return moves[Math.floor(Math.random() * 3)];
}

// Main Game Function
function playGame(userChoice) {
  // Update history for AI learning
  userHistory[userChoice]++;

  let computerChoice = computerMoveAI();

  document.getElementById("moves").innerText =
    `You chose: ${userChoice.toUpperCase()} | Computer chose: ${computerChoice.toUpperCase()}`;

  let result = "";

  if (userChoice === computerChoice) {
    result = "😐 It's a Draw!";
  }
  else if (
    (userChoice === "rock" && computerChoice === "scissors") ||
    (userChoice === "paper" && computerChoice === "rock") ||
    (userChoice === "scissors" && computerChoice === "paper")
  ) {
    result = "🎉 You Win!";
    userScore++;
  }
  else {
    result = "🤖 Computer Wins!";
    computerScore++;
  }

  document.getElementById("resultMessage").innerText = result;
  document.getElementById("userScore").innerText = userScore;
  document.getElementById("computerScore").innerText = computerScore;
}

// Reset Game
function resetGame() {
  userScore = 0;
  computerScore = 0;

  userHistory = { rock: 0, paper: 0, scissors: 0 };

  document.getElementById("userScore").innerText = 0;
  document.getElementById("computerScore").innerText = 0;
  document.getElementById("resultMessage").innerText = "Make your move!";
  document.getElementById("moves").innerText = "";
}
