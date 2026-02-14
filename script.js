const moon = document.querySelector(".moon");
const moonScene = document.getElementById("moonScene");
const question = document.getElementById("question");
const enterGalaxy = document.getElementById("enterGalaxy");
const universe = document.getElementById("universe");
const galaxy = document.getElementById("galaxy");
const letter = document.getElementById("letter");
const music = document.getElementById("music");

const phrases = [
"mi amorshito",
"mi vida",
"mi todo",
"mi keni",
"mi cosita preciosha",
"mi diosa griega",
"mi linda y inteligente novia",
"mi futura esposa",
"mi cielo",
"mi corazoncito"
];

moon.onclick = ()=>{
  moonScene.style.display="none";
  question.classList.remove("hidden");
};

enterGalaxy.onclick = ()=>{
  question.style.display="none";
  universe.classList.remove("hidden");
  letter.classList.remove("hidden");
  music.play();
  createGalaxy();
};

function createGalaxy(){

  // ⭐ Estrellas
  for(let i=0;i<350;i++){
    let star=document.createElement("div");
    star.style.position="absolute";
    star.style.width="3px";
    star.style.height="3px";
    star.style.background="white";
    star.style.borderRadius="50%";
    star.style.boxShadow="0 0 8px white";
    star.style.left=Math.random()*100+"%";
    star.style.top=Math.random()*100+"%";
    star.style.transform=`translateZ(${Math.random()*1000-500}px)`;
    galaxy.appendChild(star);
  }

  // ❤️ Corazones
  for(let i=0;i<120;i++){
    let heart=document.createElement("div");
    heart.innerHTML="❤️";
    heart.style.position="absolute";
    heart.style.fontSize=(Math.random()*15+10)+"px";
    heart.style.left=Math.random()*100+"%";
    heart.style.top=Math.random()*100+"%";
    heart.style.transform=`translateZ(${Math.random()*800-400}px)`;
    heart.style.filter="drop-shadow(0 0 6px red)";
    galaxy.appendChild(heart);
  }

  // 💜 Frases flotando en profundidad
  phrases.forEach(text=>{
    let phrase=document.createElement("div");
    phrase.className="phrase";
    phrase.innerText=text;
    phrase.style.left=Math.random()*90+"%";
    phrase.style.top=Math.random()*90+"%";
    phrase.style.transform=`translateZ(${Math.random()*700-350}px)`;
    galaxy.appendChild(phrase);
  });

  // 🎥 Movimiento cámara suave 3D
  let angle=0;
  function animate(){
    angle+=0.0015;
    galaxy.style.transform=`rotateY(${angle}rad) rotateX(${angle/4}rad)`;
    requestAnimationFrame(animate);
  }
  animate();
}