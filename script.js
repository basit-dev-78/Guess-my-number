let secretNumber = Math.trunc(Math.random() * 20) + 1;
    let score = 20;
    let highscore = 0;
    let leaderboard = [];

    const message = document.querySelector(".message");
    const scoreEl = document.querySelector(".score");
    const highscoreEl = document.querySelector(".highscore");
    const numberEl = document.querySelector(".number");
    const leaderboardPanel = document.getElementById("leaderboard");
    const overlay = document.getElementById("overlay");

    function toggleLeaderboard() {
        leaderboardPanel.classList.toggle("open");
        overlay.classList.toggle("show");
    }

    function updateLeaderboard() {
        const list = document.getElementById("leaderList");
        list.innerHTML = "";

        leaderboard.slice(0, 10).forEach((entry, i) => {
            let li = document.createElement("li");
            li.textContent = `${i + 1}. Score: ${entry}`;
            list.appendChild(li);
        });
    }

    function checkGuess() {
        const guess = Number(document.getElementById("guess").value);

        if (!guess) {
            message.textContent = "⛔ No number!";
            return;
        }

        if (guess === secretNumber) {
            message.textContent = "🎉 Correct!";
            numberEl.textContent = secretNumber;
            document.body.style.background = "#3a8f3a";

            if (score > highscore) {
                highscore = score;
                highscoreEl.textContent = highscore;
            }

            leaderboard.push(score);
            leaderboard.sort((a, b) => b - a);
            updateLeaderboard();

        } else {
            if (score > 1) {
                message.textContent = guess > secretNumber ? "📈 Too high!" : "📉 Too low!";
                score--;
                scoreEl.textContent = score;
            } else {
                message.textContent = "💀 You lost!";
                scoreEl.textContent = 0;
            }
        }
    }

    function resetGame() {
        score = 20;
        message.textContent = "Start guessing...";
        scoreEl.textContent = score;
        numberEl.textContent = "?";
        document.getElementById("guess").value = "";
        document.body.style.background = "#1a1a1a";

        secretNumber = Math.trunc(Math.random() * 20) + 1;
    }