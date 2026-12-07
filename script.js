
let canvas = document.getElementById("canvas")
let clr = document.getElementById("clear_btn")
let percent = document.getElementById("percent_btn")
let divide = document.getElementById("divide_btn")
let multiply = document.getElementById("multiply_btn")
let subtract = document.getElementById("subtract_btn")
let add = document.getElementById("add_btn")
let equal = document.getElementById("equal_btn")

canvas.innerHTML = "Enter a num"


let buttons = document.querySelector("section")

let inputValue = "";


let firstNum = "";
let operator = "";
let lastNum = "";

buttons.addEventListener("click", (event)=>{
    if (event.target.tagName !== "BUTTON") return;

    let clicked = event.target.textContent.trim();


     if(clicked === 'AC'){
        firstNum = ""
        lastNum = ""
        operator = ""
        canvas.innerHTML = "0"
        return
    }

    if(clicked === 'CLR'){
        firstNum = ""
        lastNum = ""
        operator = ""
        canvas.innerHTML = "0"
        return
    }

    if(["+", "-", "*","/", "%"].includes(clicked)){
        if(firstNum != ""){
            operator = clicked;
            canvas.innerHTML = `<span style="color: orange;">${firstNum}</span> ${operator}` ;
        }
        return
    }
    
    if(clicked === "="){
        if(firstNum === "" | operator === "" | lastNum === "")
            return;

    let num1 = parseFloat(firstNum);
    let num2 = parseFloat(lastNum);
    let result = 0;

    switch(operator){
        case '+':
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "/":
            result = num1 / num2;
            break;
        case "*":
            result = num1 *  num2;
            break;
        case "%":
            result = num1 % num2;
            break;
        default :
            return; 
    }

        firstNum = result  === "ERROR" ? "" : result.toString();

        console.log(result);
        canvas.innerHTML = `<span style = "color: orange">${result}</span>`;
        operator = "";
        lastNum = "";
        return;
    }

    if(operator === ""){
        firstNum += clicked;
        console.log(firstNum);
        canvas.innerHTML = `<span style="color: orange;">${firstNum}</span>` ;
    }else{
        lastNum += clicked;
        console.log(lastNum);
        canvas.innerHTML =  `<span style="color: orange;">${firstNum} ${operator} ${lastNum} </span>`;
    }


    console.log(inputValue);
})
