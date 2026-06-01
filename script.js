const card=document.getElementById("card");

// 3D PROFILE EFFECT
card.addEventListener("mousemove",(e)=>{

let x=(e.offsetX-card.clientWidth/2)/20;
let y=(e.offsetY-card.clientHeight/2)/20;

card.style.transform=`rotateY(${x}deg) rotateX(${-y}deg)`;

});

card.addEventListener("mouseleave",()=>{
card.style.transform="rotateY(0deg) rotateX(0deg)";
});

// COPY EMAIL
function copyEmail(){
navigator.clipboard.writeText("ravi.dev@gmail.com");
alert("Email copied!");
}

// SMOOTH SCROLL
document.querySelectorAll("a[href^='#']").forEach(a=>{
a.addEventListener("click",(e)=>{
e.preventDefault();
document.querySelector(a.getAttribute("href"))
.scrollIntoView({behavior:"smooth"});
});
});