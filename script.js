
const mylabel = document.getElementById("mylabel");
const mybutton = document.getElementById("mybutton");
const max = 6;
const min = 1;
let randomNum;

document.getElementById("mybutton").onclick = function() 
{
    randomNum = Math.floor(Math.random() * max) + min;
    document.getElementById("mylabel").textContent =  randomNum;
}