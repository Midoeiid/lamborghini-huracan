let div =document.getElementById("z")
let p =document.getElementById("p")

let count=0;

p.addEventListener("click" ,()=>{
count ++;

div.innerText=count;

})