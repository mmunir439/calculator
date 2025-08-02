let input=document.querySelector("input");
let clear=document.querySelector("#clear");
let back=document.querySelector("#back");
let numbers=[0,1,2,3,4,5,6,7,8,9];
let operators=["+","-","*","/"];
let one=document.querySelector("#one"); 
let two=document.querySelector("#two"); 
let three=document.querySelector("#three"); 
let four=document.querySelector("#four"); 
let five=document.querySelector("#five"); 
let six=document.querySelector("#six"); 
let seven=document.querySelector("#seven"); 
let eight=document.querySelector("#eight"); 
let nine=document.querySelector("#nine"); 
let zero=document.querySelector("#zero");
let equals=document.querySelector("#equals");
let h1=document.querySelector("h1");
let span=document.querySelector("span");
let minus=document.querySelector("#minus");
let plus=document.querySelector("#plus");
let multiply=document.querySelector("#multiply");
let divide=document.querySelector("#divide");
let result;
let inputValue=document.querySelector("#inputValue");
let color=["red","blue","green","yellow","orange","purple","blueviolet","brown","black"];
/**clear*/
clear.addEventListener("click",function(){
    input.value="";
    inputValue.textContent="";
})
input.addEventListener("input",function(){
    inputValue.textContent=input.value;
})
one.addEventListener("click",function(){
     inputValue.textContent=input.value += "1"
})
two.addEventListener("click",function(){
     inputValue.textContent=input.value += "2"
})
three.addEventListener("click",function(){
     inputValue.textContent=input.value += "3"
})
four.addEventListener("click",function(){
     inputValue.textContent=input.value += "4"
})
five.addEventListener("click",function(){
    inputValue.textContent=input.value += "5"
})
six.addEventListener("click",function(){
     inputValue.textContent=input.value += "6"
})
seven.addEventListener("click",function(){
     inputValue.textContent=input.value += "7"
})
eight.addEventListener("click",function(){
     inputValue.textContent=input.value += "8"
})
zero.addEventListener("click",function(){
    inputValue.textContent=input.value += "0"
})
nine.addEventListener("click",function(){
    inputValue.textContent=input.value += "9"
})
minus.addEventListener("click",function minus(){
    inputValue.textContent=input.value += "-";
})
plus.addEventListener("click",function plus(){
    inputValue.textContent=input.value += "+";
})
multiply.addEventListener("click",function multiply(){
    inputValue.textContent=input.value += "*";
})
divide.addEventListener("click",function divide(){
 inputValue.textContent=input.value += "/";
})
equals.addEventListener("click",function equals(){
    if(input.value.includes("-") || input.value.includes("+") || input.value.includes("*") || input.value.includes("/")){
        result = eval(input.value);
        inputValue.textContent = result;
        input.value=result;
    }
    else{
        inputValue.textContent = "Please enter operator";
    }
})
back.addEventListener("click",function(){
    input.value = input.value.slice(0, -1);
    inputValue.textContent = input.value;
})
let colorIndex = 0;
setInterval(function() {
    h1.style.color = color[colorIndex];
    span.style.color = color[colorIndex];
    colorIndex = (colorIndex + 1) % color.length; // Loop back to 0 after last color
}, 1000);
