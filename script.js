// ===============================
// GENERATIVEPS
// script.js
// ===============================

// ===============================
// Navbar Scroll
// ===============================

const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.style.background = "rgba(10,10,10,.95)";
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.35)";
        navbar.style.top = "10px";

    }else{

        navbar.style.background = "rgba(20,20,20,.70)";
        navbar.style.boxShadow = "none";
        navbar.style.top = "20px";

    }

});

// ===============================
// Mobile Menu
// ===============================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if(menuBtn){

    menuBtn.addEventListener("click",()=>{

        navLinks.classList.toggle("active");

    });

}

// ===============================
// Counter Animation
// ===============================

const counters = document.querySelectorAll(".stats .card h1");

counters.forEach(counter=>{

    const target = parseInt(counter.innerText);

    if(isNaN(target)) return;

    let count = 0;

    const speed = target / 80;

    const update = ()=>{

        count += speed;

        if(count < target){

            counter.innerText = Math.floor(count);

            requestAnimationFrame(update);

        }else{

            counter.innerText = target;

        }

    }

    update();

});

// ===============================
// Copy Hosts
// ===============================

const copyBtn = document.querySelector(".copy");

if(copyBtn){

copyBtn.onclick = ()=>{

const text = document.querySelector("pre").innerText;

navigator.clipboard.writeText(text);

copyBtn.innerHTML="Copied ✓";

setTimeout(()=>{

copyBtn.innerHTML="Copy";

},2000);

}

}

// ===============================
// Tabs
// ===============================

const tabs=document.querySelectorAll(".tab");

const tutorial=document.querySelector(".tutorial");

const hosts=`127.0.0.1 growtopia1.com
127.0.0.1 growtopia2.com
127.0.0.1 www.growtopia1.com
127.0.0.1 www.growtopia2.com`;

tabs.forEach(tab=>{

tab.addEventListener("click",()=>{

tabs.forEach(x=>x.classList.remove("active"));

tab.classList.add("active");

const os=tab.innerText;

if(os=="Windows"){

tutorial.querySelector("h2").innerHTML="Windows Installation";

tutorial.querySelector("pre").innerHTML=hosts;

}

if(os=="Android"){

tutorial.querySelector("h2").innerHTML="Android Installation";

tutorial.querySelector("pre").innerHTML=

`Install Virtual Host
Import Hosts
Open Growtopia`;

}

if(os=="iOS"){

tutorial.querySelector("h2").innerHTML="iOS Installation";

tutorial.querySelector("pre").innerHTML=

`[General]
bypass-system = true

[Rule]
FINAL,DIRECT

[Host]
growtopia1.com = 159.223.46.92
growtopia2.com = 159.223.46.92
www.growtopia1.com = 159.223.46.92
www.growtopia2.com = 159.223.46.92`;

}

});

});

// ===============================
// Scroll Animation
// ===============================

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll("section").forEach(section=>{

section.classList.add("hidden");

observer.observe(section);

});

// ===============================
// Hero Parallax
// ===============================

window.addEventListener("mousemove",(e)=>{

const hero=document.querySelector(".hero");

const x=(window.innerWidth/2-e.pageX)/40;

const y=(window.innerHeight/2-e.pageY)/40;

hero.style.backgroundPosition=`${x}px ${y}px`;

});

// ===============================
// Discord Button Hover
// ===============================

document.querySelectorAll(".btn").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform="translateY(-5px) scale(1.03)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="translateY(0) scale(1)";

});

});

// ===============================
// Fake Online Counter
// ===============================

const online=document.querySelector(".stats .card:nth-child(2) h1");

if(online){

let players=95;

setInterval(()=>{

players+=Math.floor(Math.random()*3)-1;

if(players<90) players=90;

if(players>110) players=110;

online.innerHTML=players;

},4000);

}

// ===============================
// Floating Animation Speed Random
// ===============================

document.querySelectorAll(".floating").forEach(box=>{

box.style.animationDuration=

Math.floor(Math.random()*6+8)+"s";

});

// ===============================
// Console
// ===============================

console.log("%cGenerativePS",
"color:red;font-size:35px;font-weight:bold;");

console.log("Website Loaded Successfully!");

const glow=document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX+"px";
glow.style.top=e.clientY+"px";

});

for(let i=0;i<40;i++){

let p=document.createElement("div");

p.className="particle";

document.body.appendChild(p);

p.style.left=Math.random()*100+"%";

p.style.top=Math.random()*100+"%";

p.style.animationDuration=5+Math.random()*10+"s";

}