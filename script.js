let string = "";
let buttons = document.querySelectorAll('.button_1');
let display = document.querySelector('.button_2');
buttons.forEach((buttons)=>{
    buttons.addEventListener('click',(e)=>{
        let value = e.target.innerHTML;
        if(value === "="){
            string = eval(string);
            display.innerHTML = string;
        }
        else if(value === "⌫"){
            string = string.slice(0,-1);
            display.innerHTML = string;
        }
        else if(value === "÷"){
            string += "/";
            display.innerHTML = string;
        }
        else{
            string += value;
            display.innerHTML = string;
        }
    });
});