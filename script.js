// ======================
// MOBILE MENU
// ======================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if(menuBtn){

menuBtn.addEventListener("click",()=>{

navLinks.classList.toggle("active");

});

}



// ======================
// CLOSE MENU AFTER CLICK
// ======================

document.querySelectorAll(".nav-links a").forEach(link=>{

link.addEventListener("click",()=>{

navLinks.classList.remove("active");

});

});




// ======================
// FADE IN ANIMATION
// ======================

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:0.15
});



const hiddenElements = document.querySelectorAll(

".about, .card, .review, .promise, .contact-item, .stat-card"

);


hiddenElements.forEach(el=>{

observer.observe(el);

});




// ======================
// NAVBAR SHADOW
// ======================

window.addEventListener("scroll",()=>{

const navbar=document.querySelector(".navbar");


if(window.scrollY>50){

navbar.style.boxShadow=

"0 15px 35px rgba(0,0,0,0.08)";

}

else{

navbar.style.boxShadow=

"0 10px 30px rgba(0,0,0,0.04)";

}

});




// ======================
// HERO IMAGE FLOAT EFFECT
// ======================

const img1=document.querySelector(".img1");

const img2=document.querySelector(".img2");


window.addEventListener("mousemove",(e)=>{


let x=(window.innerWidth/2 - e.pageX)/80;

let y=(window.innerHeight/2 - e.pageY)/80;


if(img1){

img1.style.transform=

`translate(${x}px,${y}px)`;

}


if(img2){

img2.style.transform=

`translate(${-x}px,${-y}px)`;

}


});




// ======================
// CARD HOVER EFFECT
// ======================

const cards=document.querySelectorAll(

".card,.promise,.review,.contact-item"

);


cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transition=".35s";

card.style.transform=

"translateY(-10px)";

});


card.addEventListener("mouseleave",()=>{

card.style.transform=

"translateY(0px)";

});

});




// ======================
// WHATSAPP BUTTON PULSE
// ======================

const whatsapp=document.querySelector(

".whatsapp-btn"

);


setInterval(()=>{

whatsapp.animate([

{

transform:"scale(1)"

},

{

transform:"scale(1.08)"

},

{

transform:"scale(1)"

}

],{

duration:1200

});

},2000);
