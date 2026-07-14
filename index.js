const minNum = 1;
const maxNum = 100;
const answer = Math.floor(Math.random()* (maxNum - minNum + 1))

let attempts = 0;
let guess;
let running = true;


while(running){
    guess = window.prompt("Guess a number between 1 - 100")
    attempts++;
    if (guess > (answer +20)){
        window.alert("Number is too too high");
    }
    else if (guess > (answer + 10)){
        window.alert("Number is high ");
    }
    else if (guess > answer){
        window.alert("High, You are almost there");
    }
    else if (guess < (answer - 20)){
        window.alert("Number is too too low")
    }
    else if (guess < (answer - 10)){
        window.alert("Number is low");
    }
    else if (guess < answer){
        window.alert("Low, You are almost there");
    }       
    else{
        window.alert(`You found the number, it took ${attempts} attempts.`)
        running = false;
    }
    
    if (attempts == 7){
        window.alert("You are literally the worst");
    }

    if (attempts == 10){
        window.alert("It's Joever...");
        break;
}
}
