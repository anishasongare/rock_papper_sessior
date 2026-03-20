

    let userscore = 0;
    let computerscore = 0;
   
    choices = document.querySelectorAll(".choice");


    choices.forEach((choice) => {

        choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
            console.log(`Choice was clicked`, userchoice);
        
            playgame(userchoice);
        
        })
    });
    const gencomputerchoices = () => {
    const choicess = ["rock", "paper", "scissor"];
        const randomnumber = Math.floor(Math.random() * 3);
        console.log(`Computer choice is`, choicess[randomnumber]);
        return choicess[randomnumber];
    }

    const playgame = (userchoice ) => {
        const computerchoice = gencomputerchoices();
        let userwin;
        if (userchoice === computerchoice) {
            console.log("It's a tie!");
            document.getElementById("resultmessage").textContent = "It's a tie.play again!";
        document.getElementById("resultmessage").style.backgroundColor = "#081b31";
        }
        else {
            if(userchoice === "rock") {
            userwin = computerchoice === "scissor" ? true : false;
        }
        else if (userchoice === "paper") {
            userwin = computerchoice === "rock" ? true : false;
        }
        else if(userchoice === "scissor") {
            userwin = computerchoice === "paper" ? true : false;
        } checkwinner(userchoice, computerchoice,userwin);
    }
    } 
    const checkwinner = (userchoice, computerchoice, userwin) => {
        
        if(userwin) {
            userscore++;  
            document.getElementById("player-score").textContent = userscore;
            document.getElementById("resultmessage").textContent = `You win! your    ${userchoice} beats ${computerchoice}`;
            document.getElementById("resultmessage").style.backgroundColor = "green";
        }
        else {
            computerscore++;
            document.getElementById("computer-score").textContent = computerscore;
            document.getElementById("resultmessage").textContent = `You lose! ${computerchoice} beats your ${userchoice}`;
            document.getElementById("resultmessage").style.backgroundColor = "red";
        }
    }
    


    class user{
    
    }
    class admin extends user{
        constructor(name, age, email) {
            super(name, age);
            this.email = email;
        }