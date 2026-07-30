/* ======================================
   APP.JS
   PT Digital Corp
====================================== */

document.addEventListener("DOMContentLoaded", function () {

    console.log("Website Loaded Successfully");

});

/* ======================================
   NAVBAR SCROLL
====================================== */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background = "rgba(5,10,25,.95)";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.3)";
        header.style.transition = ".4s";

    } else {

        header.style.background = "rgba(10,15,35,.7)";
        header.style.boxShadow = "none";

    }

});


/* ======================================
   SMOOTH SCROLL
====================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


/* ======================================
   ACTIVE MENU
====================================== */

const menu = document.querySelectorAll(".navbar ul li a");

menu.forEach(item=>{

    item.addEventListener("click",function(){

        menu.forEach(nav=>nav.classList.remove("active"));

        this.classList.add("active");

    });

});


/* ======================================
   BACK TO TOP
====================================== */

const topButton = document.createElement("button");

topButton.innerHTML="↑";

topButton.id="topButton";

document.body.appendChild(topButton);

topButton.style.position="fixed";
topButton.style.right="25px";
topButton.style.bottom="25px";
topButton.style.width="50px";
topButton.style.height="50px";
topButton.style.borderRadius="50%";
topButton.style.border="none";
topButton.style.background="#00D9FF";
topButton.style.color="#07111f";
topButton.style.fontSize="22px";
topButton.style.cursor="pointer";
topButton.style.display="none";
topButton.style.zIndex="999";

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topButton.style.display="block";

    }

    else{

        topButton.style.display="none";

    }

});

topButton.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};


/* ======================================
   CARD HOVER EFFECT
====================================== */

const cards=document.querySelectorAll(".card,.service-card,.portofolio-card");

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const centerX=rect.width/2;

const centerY=rect.height/2;

const rotateX=((y-centerY)/18);

const rotateY=((centerX-x)/18);

card.style.transform=`
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-10px)
`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="rotateX(0) rotateY(0)";

});

});


/* ======================================
   FADE IN
====================================== */

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("fade-in");

}

});

},{threshold:.2});

document.querySelectorAll("section").forEach(section=>{

observer.observe(section);

});


/* ======================================
   COUNTER
====================================== */

const counters=document.querySelectorAll(".stat h2");

const speed=80;

counters.forEach(counter=>{

const update=()=>{

const target=+counter.innerText.replace(/\D/g,'');

const count=+counter.getAttribute("data-count")||0;

const increment=Math.ceil(target/speed);

if(count<target){

counter.setAttribute("data-count",count+increment);

counter.innerText=(count+increment)+"+";

setTimeout(update,30);

}

else{

counter.innerText=target+"+";

}

};

update();

});


/* ======================================
   RIPPLE BUTTON
====================================== */

const buttons=document.querySelectorAll(".btn-primary");

buttons.forEach(button=>{

button.addEventListener("click",function(e){

const circle=document.createElement("span");

const x=e.clientX-button.offsetLeft;

const y=e.clientY-button.offsetTop;

circle.style.left=x+"px";

circle.style.top=y+"px";

circle.classList.add("ripple");

this.appendChild(circle);

setTimeout(()=>{

circle.remove();

},600);

});

});


/* ======================================
   PAGE LOADED
====================================== */

window.onload=()=>{

document.body.style.opacity="1";

};


/* ======================================
   CONSOLE
====================================== */

console.log("================================");
console.log(" PT DIGITAL CORP ");
console.log(" Company Profile 3D ");
console.log(" Version 1.0 ");
console.log("================================");