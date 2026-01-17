alert("Game is about to start ,Get ready!!");
let userScore=0;          
let systemScore=0;
let drawScore=0;

const choices =document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScorePara=document.querySelector("#user-score");
const systemScorePara=document.querySelector("#system-score");
const drawScorePara=document.querySelector("#draw-score");

const getSystemChoice = () =>{
    const options =["rock","paper","scissors"];
    //get random number from 0 to 2
    let ind=Math.floor(Math.random()*3);
    return options[ind];
};

const drawGame =()=>{
    msg.innerText="   Game was Draw!!   ";
    drawScore++;
    drawScorePara.innerText=drawScore;
    msg.style.backgroundColor ="#081b31";
}

const showWinner =(userWin,userChoice,systemChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
        msg.innerText=`User Win!! your ${userChoice} beats ${systemChoice}`;
        msg.style.backgroundColor ="green";
    }else{
        systemScore++;
        systemScorePara.innerText=systemScore;
        msg.innerText=`User loose!! ${systemChoice} beats your ${userChoice}`;
        msg.style.backgroundColor ="red";
    }
}
const playGame = (userChoice) =>{
    console.log("user choice =",userChoice);
    const systemChoice =getSystemChoice();
    console.log("System choice =",systemChoice);

    if(userChoice===systemChoice){
        drawGame();
    } else{
        let userWin=true;
        if(userChoice === "rock") {
            //scissors ,paper
            userWin = systemChoice ==="paper" ? false : true;
        } else if(userChoice ==="paper") {
            // rock,scissors
            userWin = systemChoice==="scissors" ? false : true;
        } else{
            //rock ,paper
            userWin = systemChoice==="rock" ? false : true;
        }
        showWinner(userWin,userChoice,systemChoice);
    }

};

choices.forEach((choice) => {
    console.log(choice);
    choice.addEventListener("click",()=>{
        const userChoice =choice.getAttribute("id");
        playGame(userChoice);
    })
});
