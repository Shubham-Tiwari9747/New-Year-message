function goNext(p){ window.location.href = p; }

function playSong(song){
    const a = document.getElementById("audioPlayer");
    a.src = song; a.play();
}

/* Auto music first page */
const bg = document.getElementById("bgMusic");
if(bg){
    const play = ()=>{ bg.play().catch(()=>{}); };
    play();
    document.addEventListener("click", play, { once:true });
}

/* Emojis */
const emojiBox = document.querySelector(".emoji-container");
["❤️","😘"].forEach(()=>setInterval(()=>{
    const e = document.createElement("div");
    e.className="emoji";
    e.textContent = Math.random()>0.5?"❤️":"😘";
    e.style.left=Math.random()*100+"vw";
    e.style.fontSize=20+Math.random()*20+"px";
    emojiBox.appendChild(e);
    setTimeout(()=>e.remove(),20000);
},700));

/* Sparkles + fireworks */
const c=document.getElementById("sparkleCanvas");
const x=c.getContext("2d");
c.width=innerWidth;c.height=innerHeight;
let s=[];
setInterval(()=>s.push({x:Math.random()*c.width,y:Math.random()*c.height,o:1}),100);
setInterval(()=>{for(let i=0;i<30;i++)s.push({x:Math.random()*c.width,y:Math.random()*c.height/2,o:1});},2000);

(function draw(){
    x.clearRect(0,0,c.width,c.height);
    s.forEach((p,i)=>{
        x.fillStyle=`rgba(255,255,255,${p.o})`;
        x.beginPath();x.arc(p.x,p.y,2,0,6.28);x.fill();
        p.o-=0.01;if(p.o<=0)s.splice(i,1);
    });
    requestAnimationFrame(draw);
})();

/* Typewriter */
const t=document.getElementById("typeText");
if(t){
    const msg=`Every moment with you feels like a beautiful dream that I never want to wake up from.

I want you to know that you are the most precious person in my life. Every day with you is a gift, and I'm grateful for every second we share together.
As the year turns, may your days be filled with laughter, love, and new adventures. May every dream you chase bring you closer to happiness and every moment be a memory worth cherishing.

  Wishing you a fantastic 2026 ahead!\n\nHappy New Year! 🎉\n`;
    let i=0;
    (function type(){
        if(i<msg.length){ t.innerHTML+=msg[i++]; setTimeout(type,40); }
    })();
}

/* Flying hearts */
const p=document.querySelector(".proposal");
if(p) setInterval(()=>{
    const h=document.createElement("div");
    h.className="fly-heart"; h.textContent="❤️";
    h.style.setProperty("--x",(Math.random()*200-100)+"px");
    h.style.setProperty("--y",(Math.random()*-200)+"px");
    p.appendChild(h); setTimeout(()=>h.remove(),4000);
},500);
