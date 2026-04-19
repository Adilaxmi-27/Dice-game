let score1 = 0;
let score2 = 0;

// Dice images mapping
function getDiceImage(num) {
  const images = {
    1: "1/1b/Dice-1-b.svg",
    2: "5/5f/Dice-2-b.svg",
    3: "b/b1/Dice-3-b.svg",
    4: "f/fd/Dice-4-b.svg",
    5: "0/08/Dice-5-b.svg",
    6: "2/26/Dice-6-b.svg"
  };
  return "https://upload.wikimedia.org/wikipedia/commons/" + images[num];
}

function rollDice() {
  const status = document.getElementById("status");
  const sound = document.getElementById("rollSound");

  // Play sound
  sound.currentTime = 0;
  sound.play();

  // Animation text
  status.innerText = "🎲 Rolling...";

  // Shake animation
  document.getElementById("die1").style.transform = "rotate(360deg)";
  document.getElementById("die2").style.transform = "rotate(360deg)";

  setTimeout(() => {
    let p1 = Math.floor(Math.random() * 6) + 1;
    let p2 = Math.floor(Math.random() * 6) + 1;

    document.getElementById("die1").src = getDiceImage(p1);
    document.getElementById("die2").src = getDiceImage(p2);

    // Reset rotation
    document.getElementById("die1").style.transform = "rotate(0deg)";
    document.getElementById("die2").style.transform = "rotate(0deg)";

    // Decide winner
    if (p1 > p2) {
      status.innerText = "🏆 Player 1 Wins!";
      score1++;
    } else if (p2 > p1) {
      status.innerText = "🏆 Player 2 Wins!";
      score2++;
    } else {
      status.innerText = "🤝 It's a Draw!";
    }

    // Update scores
    document.getElementById("score1").innerText = score1;
    document.getElementById("score2").innerText = score2;

    // Check final winner
    if (score1 === 3 || score2 === 3) {
      setTimeout(() => {
        alert((score1 > score2 ? "🎉 Player 1" : "🎉 Player 2") + " Wins the Game!");
        resetGame();
      }, 300);
    }

  }, 800);
}

function resetGame() {
  score1 = 0;
  score2 = 0;

  document.getElementById("score1").innerText = 0;
  document.getElementById("score2").innerText = 0;
  document.getElementById("status").innerText = "🔄 Game Reset! Play Again!";
}