let player1Score = 0;
let player2Score = 0;

function rollDice() {

    let dice1 = Math.floor(Math.random() * 6) + 1;
    let dice2 = Math.floor(Math.random() * 6) + 1;

    let diceFaces = ["", "⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

    document.getElementById("dice1").innerText = diceFaces[dice1];
    document.getElementById("dice2").innerText = diceFaces[dice2];

    let result = "";

    if (dice1 > dice2) {
        result = "🏆 Player 1 Wins!";
        player1Score++;
    } else if (dice2 > dice1) {
        result = "🏆 Player 2 Wins!";
        player2Score++;
    } else {
        result = "🤝 It's a Draw!";
    }

    document.getElementById("result").innerText = result;
    document.getElementById("score1").innerText = player1Score;
    document.getElementById("score2").innerText = player2Score;
}

function resetGame(){

    player1Score = 0;
    player2Score = 0;

    document.getElementById("score1").innerText = 0;
    document.getElementById("score2").innerText = 0;

    document.getElementById("dice1").innerText = "🎲";
    document.getElementById("dice2").innerText = "🎲";

    document.getElementById("result").innerText = "Click Roll to Start";

}