////////////////////////////////////////////////
// OUVERTURE DE LA LETTRE
////////////////////////////////////////////////


const button =
document.getElementById("openLetter");


const letter =
document.getElementById("letter");


button.addEventListener("click",()=>{


    letter.classList.remove("hidden");


    button.style.display="none";


    createExplosion();


});





////////////////////////////////////////////////
// COEURS QUI TOMBENT
////////////////////////////////////////////////


function createHeart(){


    const heart =
    document.createElement("div");


    heart.className="heart";


    const symbols=[
        "❤️",
        "💜",
        "💕",
        "💖",
        "🌸"
    ];


    heart.innerHTML =
    symbols[
        Math.floor(Math.random()*symbols.length)
    ];


    heart.style.left =
    Math.random()*100+"vw";


    heart.style.animationDuration =
    (3+Math.random()*5)+"s";


    heart.style.fontSize =
    (15+Math.random()*40)+"px";


    document
    .getElementById("hearts-container")
    .appendChild(heart);



    setTimeout(()=>{

        heart.remove();

    },8000);


}


setInterval(createHeart,250);





////////////////////////////////////////////////
// FEUX D'ARTIFICE
////////////////////////////////////////////////


const canvas =
document.getElementById("fireworks");


const ctx =
canvas.getContext("2d");



canvas.width =
window.innerWidth;


canvas.height =
window.innerHeight;



window.addEventListener("resize",()=>{

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

});




let particles=[];



class Particle {


constructor(x,y){


this.x=x;

this.y=y;


this.size=
Math.random()*5+2;


this.speedX=
(Math.random()-.5)*8;


this.speedY=
(Math.random()-.5)*8;


this.life=100;


}


update(){

this.x+=this.speedX;

this.y+=this.speedY;

this.life--;

}


draw(){

ctx.beginPath();

ctx.arc(
this.x,
this.y,
this.size,
0,
Math.PI*2
);


ctx.fillStyle=
"hsl("+Math.random()*360+",100%,70%)";


ctx.fill();

}


}




function fireworks(x,y){


for(let i=0;i<80;i++){

particles.push(
new Particle(x,y)
);

}


}



function animate(){


ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);



particles.forEach((p,index)=>{


p.update();

p.draw();


if(p.life<=0){

particles.splice(index,1);

}


});


requestAnimationFrame(animate);


}


animate();





setInterval(()=>{


fireworks(

Math.random()*canvas.width,

Math.random()*canvas.height/2

);


},1500);





////////////////////////////////////////////////
// EXPLOSION QUAND LA LETTRE S'OUVRE
////////////////////////////////////////////////


function createExplosion(){


for(let i=0;i<5;i++){


setTimeout(()=>{


fireworks(

canvas.width/2+
(Math.random()-0.5)*300,

canvas.height/2+
(Math.random()-0.5)*200

);


},i*300);


}


}






////////////////////////////////////////////////
// MESSAGE CONSOLE
////////////////////////////////////////////////


console.log(
"Joyeux anniversaire Myra ❤️ - Créé avec amour par Zodiac"
);
