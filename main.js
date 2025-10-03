let button = document.querySelectorAll("button")
let body = document.querySelector("body")
let select = document.querySelector("select")
let input = document.querySelectorAll("input")
let result = document.querySelector("#result")
let html = document.querySelector("html")

function calucaca(){
if (select.value === "+") {
    result.innerHTML = +input[0].value + +input[1].value;
}
if (select.value === "*") {
    result.innerHTML = +input[0].value * +input[1].value;
}
if (select.value === "/") {
    result.innerHTML = +input[0].value / +input[1].value;
}
if (select.value === "-") {
    result.innerHTML = +input[0].value - +input[1].value;
}
}
    
button[0].addEventListener("click" , () => calucaca())

button[1].addEventListener('click' , () => {
    html.setAttribute("data-theme", "synthwave");
})

button[2].addEventListener('click' , () => {
    html.setAttribute("data-theme", "lemonade");
})