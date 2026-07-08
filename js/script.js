// ===========================navbar st=========================================================
        // ১. স্ক্রোল ইফেক্ট (নেভবার ছোট হওয়া)
        window.addEventListener('scroll', function() {
            const nav = document.querySelector('.water-luxury-nav');
            if (window.scrollY > 40) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        });

        // ২. বাবল অ্যানিমেশন ক্যানভাস ইঞ্জিন
        const canvas = document.getElementById('bubbleCanvas');
        const ctx = canvas.getContext('2d');
        let bubbleArray = [];

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        class Bubble {
            constructor(x, y, isScroll = false) {
                this.x = x;
                this.y = y;
                this.size = Math.random() * 6 + 2; /* বুদবুদের সুন্দর সাইজ */
                this.speedX = Math.random() * 2 - 1;
                this.speedY = isScroll ? (Math.random() * -4 - 1) : (Math.random() * -1.5 - 0.5);
                this.opacity = 1;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.size > 0.2) this.size -= 0.03;
                this.opacity -= 0.006;
            }
            draw() {
                ctx.save();
                ctx.shadowBlur = 10;
                ctx.shadowColor = '#ffffff';
                ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity * 0.6})`;
                ctx.strokeStyle = `rgba(255, 255, 255, ${this.opacity * 0.8})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
                ctx.restore();
            }
        }

        // মাউস কার্সার নাড়ালে বুদবুদ বের হবে
        window.addEventListener('mousemove', function(event) {
            for (let i = 0; i < 2; i++) {
                bubbleArray.push(new Bubble(event.clientX, event.clientY));
            }
        });

        // স্ক্রোল করলে নিচ থেকে পানির বুদবুদ উঠবে
        window.addEventListener('scroll', function() {
            for (let i = 0; i < 3; i++) {
                let randomX = Math.random() * canvas.width;
                bubbleArray.push(new Bubble(randomX, canvas.height - 10, true));
            }
        });

        // অ্যানিমেশন লুপ সচল রাখা
        function handleBubbles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < bubbleArray.length; i++) {
                bubbleArray[i].update();
                bubbleArray[i].draw();
                
                if (bubbleArray[i].size <= 0.4 || bubbleArray[i].opacity <= 0) {
                    bubbleArray.splice(i, 1);
                    i--;
                }
            }
            requestAnimationFrame(handleBubbles);
        }
        handleBubbles();

        // মোবাইল মেনু ওপেন/ক্লোজ করার টগল স্ক্রিপ্ট (FIXED)
        const menuBtn = document.querySelector('.water-menu-btn');
        const navCollapse = document.querySelector('.navbar-collapse-custom');
        menuBtn.addEventListener('click', () => {
            navCollapse.classList.toggle('show');
        });

        // ===============================navbar end================================================










































 /*==============================
        TYPING EFFECT
==============================*/

const typingElement = document.getElementById("typing");

const words = [
    "Web Designer",
    "Front-End Developer",
    "UI Designer",
    "Freelancer",
    "Creative Coder"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect() {

    let currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent = currentWord.substring(0, charIndex++);

        if (charIndex > currentWord.length) {
            deleting = true;
            setTimeout(typingEffect, 1500);
            return;
        }

    } else {

        typingElement.textContent = currentWord.substring(0, charIndex--);

        if (charIndex < 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }

    }

    setTimeout(typingEffect, deleting ? 60 : 120);
}

typingEffect();


/*==============================
        COUNTER
==============================*/

const counters = document.querySelectorAll(".counter-box h2");

const counterObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const counter=entry.target;

const target=parseInt(counter.innerText);

let count=0;

const speed=target/100;

const update=()=>{

count+=speed;

if(count<target){

counter.innerText=Math.floor(count)+"+";

requestAnimationFrame(update);

}else{

counter.innerText=target+"+";

}

}

update();

counterObserver.unobserve(counter);

}

});

});

counters.forEach(counter=>{

counterObserver.observe(counter);

});


/*==============================
        PROFILE TILT
==============================*/

const profile=document.querySelector(".profile-box");

profile.addEventListener("mousemove",(e)=>{

const rect=profile.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateY=((x-rect.width/2)/18);

const rotateX=((rect.height/2-y)/18);

profile.style.transform=`rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

});

profile.addEventListener("mouseleave",()=>{

profile.style.transform="rotateX(0) rotateY(0)";

});


/*==============================
        SCROLL REVEAL
==============================*/

const reveals=document.querySelectorAll(".hero-title,.typing-wrapper,.hero-description,.hero-buttons,.social-icons,.profile-box,.counter-box");

const revealObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

reveals.forEach(item=>{

item.style.opacity="0";
item.style.transform="translateY(50px)";
item.style.transition=".8s";

revealObserver.observe(item);

});


/*==============================
      SMOOTH SCROLL
==============================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({

behavior:"smooth"

});

});

});
// =============================hero section end=============================








































/*=====================================
      PORTFOLIO FILTER
======================================*/

const filterBtns=document.querySelectorAll(".portfolio-filter button");
const items=document.querySelectorAll(".portfolio-item");

filterBtns.forEach(btn=>{

btn.addEventListener("click",()=>{

filterBtns.forEach(b=>b.classList.remove("active"));

btn.classList.add("active");

const filter=btn.dataset.filter;

items.forEach(item=>{

if(filter==="all"){

item.style.display="block";

}else{

item.style.display=item.classList.contains(filter)
?"block":"none";

}

});

});

});







































































































































































































/*=========================================
        WATER SKILLS SECTION JS
=========================================*/

document.addEventListener("DOMContentLoaded", () => {

    const section = document.querySelector(".water-skills-section");

    if (!section) return;

    const fills = section.querySelectorAll(".water-fill");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                fills.forEach(fill => {

                    const width = fill.offsetWidth;

                    fill.style.width = "0px";

                    fill.style.transition = "none";

                    requestAnimationFrame(() => {

                        fill.style.transition = "width 2s ease";

                        fill.style.width = width + "px";

                    });

                });

                observer.disconnect();

            }

        });

    }, {
        threshold: 0.35
    });

    observer.observe(section);

});


/*=========================================
      FLOATING CARD EFFECT
=========================================*/

document.querySelectorAll(".water-skill-card").forEach((card, index) => {

    card.style.animationDelay = (index * 0.2) + "s";

});


/*=========================================
      RIPPLE HOVER EFFECT
=========================================*/

document.querySelectorAll(".water-skill-card").forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.background =
        `radial-gradient(circle at ${x}px ${y}px,
        rgba(0,255,255,.12),
        rgba(255,255,255,.05) 70%)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.background = "rgba(255,255,255,.05)";

    });

});



























































































/*=========================================
        PREMIUM FOOTER CLOCK
=========================================*/

(function () {

    const time = document.getElementById("liveTime");
    const date = document.getElementById("liveDate");

    if (!time || !date) return;

    function updateClock() {

        const now = new Date();

        const days = [
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday"
        ];

        const months = [
            "January",
            "February",
            "March",
            "April",
            "May",
            "June",
            "July",
            "August",
            "September",
            "October",
            "November",
            "December"
        ];

        let h = now.getHours();
        let m = now.getMinutes();
        let s = now.getSeconds();

        const ampm = h >= 12 ? "PM" : "AM";

        h = h % 12;
        h = h ? h : 12;

        h = String(h).padStart(2, "0");
        m = String(m).padStart(2, "0");
        s = String(s).padStart(2, "0");

        time.innerHTML = `
            ${h}:${m}:${s}
            <span style="font-size:15px;">${ampm}</span>
        `;

        date.innerHTML =
            `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]}, ${now.getFullYear()}`;

    }

    updateClock();

    setInterval(updateClock, 1000);

})();