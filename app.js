const max = prompt("Enter a max number");
console.log(max);

const random = Math.floor(Math.random() * max + 1);
//console.log(random);

let guess = prompt("Guess the number");
while(true)
{
    if(guess=="quit")
    {
        console.log("User quit");
        break;
    }
    if(guess==random)
    {
        console.log("Congrats! You guessed the number! random number was :",random)
        break;
    }

    else if(guess<random)
    {
        guess = prompt("your guess was too small! guess again...")
    }

    else if(guess>random)
    {
        guess = prompt("your guess was too large! guess again...")
    }
    else
    {
        guess = prompt("your guess was wrong. please try again!")
    }

}