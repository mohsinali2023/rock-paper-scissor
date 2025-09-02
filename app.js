let compScore = 0;
let userScore = 0;


const choices = document.querySelectorAll(".choice");

let userScorePara=document.querySelector("#userScore");
let computerScorePara=document.querySelector("#compScore");
const msg = document.querySelector("#msg");

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    compChoiceIndex = Math.floor(Math.random() * 3);

    return options[compChoiceIndex];
}

const gameDraw = () => {
    console.log("game was draw");
}

const showWinner = (userWin,compChoice,userChoice) => {

    if (userWin) {
        console.log("you won");

        userScore++;
        userScorePara.innerText=userScore;
        msg.innerText=`You won. ${userChoice} takes over the ${compChoice}`;
        msg.style.backgroundColor="green";
    }
    else {
        console.log("you lost");
        compScore++;
        computerScorePara.innerText=compScore;
        msg.innerText=`You lost. ${compChoice} takes over the ${userChoice}`;
        msg.style.backgroundColor="red";
        
    }
}

const playGame = (userChoice) => {
    console.log("userChoice==", userChoice);

    //generate computer choice
    const compChoice = genCompChoice();
    console.log("computer choice==", compChoice);


    if (userChoice === compChoice) {
        gameDraw();
    }
    else {
        let userWin = true;

        if (userChoice === "rock") {
            //paper,scissors
            userWin = compChoice === "paper" ? false : true;
        }
        else if (userChoice === "paper") {
            // rock,scissors
            userWin = compChoice === "scissors" ? false : true;
        }
        else {
            //paper, rock
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin,compChoice,userChoice);
    }

    

};
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        // play game
        playGame(userChoice);
    });
});

