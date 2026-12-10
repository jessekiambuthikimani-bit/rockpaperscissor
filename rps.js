const rock = document.getElementById("rock");
const paper = document.getElementById("paper");
const scissors = document.getElementById("scissors");
const point = document.getElementById("points");
const play = document.getElementById("plays");
const text = document.getElementById("text");
const comp = document.getElementById("comp");
const you = document.getElementById("you");


let points = 100;
let plays = 0;

alert ("play");

function determine(choise){
    let random;
    function random_choise(){
        const choises = ["rock", "paper", "scissors"];
        let rand_index = Math.floor(Math.random() * 3);
        let rand_element = choises[rand_index];
        return rand_element;
    };

    function compare(user_choise, rand){
        if (((user_choise === "rock") && (rand === "scissors")) || ((user_choise === "paper") && (rand === "rock")) || ((user_choise === "scissors") && (rand === "paper"))) {
            text.textContent = "WIN!!";
            document.body.style.backgroundColor = "#acf0ca";
            points++;
            point.textContent = points;
            setTimeout(() => {
                document.body.style.backgroundColor = "#ffffff";
            }, 500);
        }else{
            text.textContent = `LOSS!!`;
            document.body.style.backgroundColor = "#f68989";
            points--;
            point.textContent = points;
            setTimeout(() => {
                document.body.style.backgroundColor = "#ffffff";
            }, 500);
        };
        comp.textContent = rand;
        you.textContent = user_choise;
    };

    random = random_choise();    
    compare(choise, random);
    plays++;
    play.textContent = plays;
};

let choosen;

rock.addEventListener("click", () => {
    choosen = "rock";
    determine(choosen);
});

paper.addEventListener("click", () => {
    choosen = "paper";
    determine(choosen);
});

scissors.addEventListener("click", () => {
    choosen = "scissors";
    determine(choosen);
});

