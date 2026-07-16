/* ==========================================================
   SCENE 1
========================================================== */

const leftDoor = document.getElementById("leftDoor");

const rightDoor = document.getElementById("rightDoor");

const seal = document.getElementById("seal");

const centerSeal = document.getElementById("centerSeal");

const invitation = document.getElementById("invitationScene");

const openingScene = document.getElementById("openingScene");

let opened = false;

const petals =
document.getElementById("petals");

function createPetals(){

    const flowers = [

        "🌸",
        "🌺",
        "🌼",
        "🍃"

    ];

    for(let i=0;i<70;i++){

        const petal =
        document.createElement("div");

        petal.className="petal";

        petal.innerHTML=

            flowers[
                Math.floor(
                    Math.random()*flowers.length
                )
            ];

        petal.style.left=
            Math.random()*100+"vw";

        petal.style.animationDuration=
            (4+Math.random()*5)+"s";

        petal.style.animationDelay=
            Math.random()*2+"s";

        petal.style.fontSize=
            (18+Math.random()*18)+"px";

        petals.appendChild(petal);

        setTimeout(()=>{

            petal.remove();

        },9000);

    }

}

seal.addEventListener("click", () => {

    if (opened) return;

    opened = true;

    createPetals();

    /* Hide Seal */

    centerSeal.style.transition = ".5s";

    centerSeal.style.opacity = "0";



    /* Open Doors */

    leftDoor.style.transform = "translateX(-100%)";

    rightDoor.style.transform = "translateX(100%)";



    /* Show Invitation */

    setTimeout(() => {

    openingScene.style.display = "none";

    invitation.scrollIntoView({

        behavior:"smooth"

    });

},2000);

});

/* ==========================================================
   SCENE 3 SCROLL ANIMATION
========================================================== */

const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.2
});

hiddenElements.forEach(element=>{

    observer.observe(element);

});

let currentEvent = "";

const popup = document.getElementById("eventPopup");

const popupImage = document.getElementById("popupImage");

const closePopup = document.getElementById("closePopup");

document.querySelectorAll(".eventImage img").forEach(img=>{

    img.addEventListener("click",()=>{

        popupImage.src = img.src;

        currentEvent = img.id;

        popup.classList.add("active");

        setTimeout(()=>{

            prepareScratch();

        },100);

    });

});

closePopup.onclick=()=>{

    popup.classList.remove("active");

};

window.onclick=(e)=>{

    if(e.target===popup){

        popup.classList.remove("active");

    }

};

/*=========================================
SCRATCH EFFECT
=========================================*/

const dholContainer =
document.getElementById("dholContainer");

const dhol =
document.getElementById("dhol");

const tapText =
document.getElementById("tapText");

const canvas = document.getElementById("scratchCanvas");

const ctx = canvas.getContext("2d");

let drawing = false;
let tapCount = 0;

function prepareScratch(){

    canvas.style.display="block";

dholContainer.style.display="none";

dholContainer.style.opacity="1";

    canvas.style.opacity = "1";
    canvas.style.pointerEvents = "auto";

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0,0,canvas.width,canvas.height);

    switch(currentEvent){

        case "pelliOpen":
            drawHaldi();
            ctx.globalCompositeOperation="destination-out";
            break;

        case "mehendiOpen":
            drawMehendi();
            break;

        case "receptionOpen":
            drawReception();
            ctx.globalCompositeOperation="destination-out";
            break;

        case "weddingOpen":

    canvas.style.display="none";

    dholContainer.style.display="flex";

    tapCount=0;

    tapText.innerHTML="🥁 Tap the Dhol 5 Times";

    break;

    }

}

function drawHaldi(){

    ctx.fillStyle="#E1B12C";
    ctx.fillRect(0,0,canvas.width,canvas.height);

}

let heartPath;
let heartBounds = {};

function drawMehendi(){

    ctx.fillStyle = "#2E7D32";
    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    const x = canvas.width / 2;
    const y = canvas.height / 2 - 20;
    const s = 120;

    heartPath = new Path2D();

    heartPath.moveTo(x, y + 30);

    heartPath.bezierCurveTo(
        x - s,
        y - 40,
        x - s,
        y + 120,
        x,
        y + 170
    );

    heartPath.bezierCurveTo(
        x + s,
        y + 120,
        x + s,
        y - 40,
        x,
        y + 30
    );

    ctx.strokeStyle = "#8BC34A";
    ctx.lineWidth = 8;

    ctx.stroke(heartPath);

    heartBounds = {

        x : x - s,

        y : y - 40,

        w : s * 2,

        h : 210

    };

    ctx.globalCompositeOperation = "destination-out";

}

function drawReception(){

    ctx.fillStyle = "#fffaf5";
    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    const colors = [

        "#ff4d6d",   // Pink

        "#ffbe0b",   // Yellow

        "#ffffff",   // White

        "#ff8fab",   // Rose

        "#f72585"    // Dark Pink

    ];

    for(let i=0;i<900;i++){

        drawFlower(

            Math.random()*canvas.width,

            Math.random()*canvas.height,

            Math.random()*10+8,

            colors[Math.floor(Math.random()*colors.length)]

        );

    }

}

function drawFlower(x,y,r,color){

    ctx.fillStyle=color;

    for(let i=0;i<5;i++){

        const angle=i*72*Math.PI/180;

        const px=x+Math.cos(angle)*r;

        const py=y+Math.sin(angle)*r;

        ctx.beginPath();

        ctx.arc(

            px,

            py,

            r*0.6,

            0,

            Math.PI*2

        );

        ctx.fill();

    }

    ctx.beginPath();

    ctx.fillStyle="#fdd835";

    ctx.arc(

        x,

        y,

        r*0.45,

        0,

        Math.PI*2

    );

    ctx.fill();

}

canvas.addEventListener("mousedown", () => {
    drawing = true;
});

window.addEventListener("mouseup", () => {
    drawing = false;
});

canvas.addEventListener("mousemove", (e) => {

    if(!drawing) return;

    scratch(e.clientX, e.clientY);

});

canvas.addEventListener("touchstart", () => {
    drawing = true;
});

canvas.addEventListener("touchend", () => {
    drawing = false;
});

canvas.addEventListener("touchmove", (e) => {

    e.preventDefault();

    scratch(
        e.touches[0].clientX,
        e.touches[0].clientY
    );

}, { passive:false });

function scratch(clientX, clientY){

    // Mehendi will have different logic later
    if(currentEvent==="mehendiOpen"){

    const rect = canvas.getBoundingClientRect();

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    if(!ctx.isPointInPath(heartPath,x,y)) return;

    ctx.beginPath();

    ctx.arc(
        x,
        y,
        24,
        0,
        Math.PI*2
    );

    ctx.fill();

    checkReveal();

    return;

}

    const rect = canvas.getBoundingClientRect();

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.beginPath();
    ctx.arc(x, y, 40, 0, Math.PI*2);
    ctx.fill();

    checkReveal();

}

function checkReveal(){

    let startX = 0;
let startY = 0;
let width = canvas.width;
let height = canvas.height;

if(currentEvent==="mehendiOpen"){

    startX = heartBounds.x;
    startY = heartBounds.y;
    width = heartBounds.w;
    height = heartBounds.h;

}

const pixels = ctx.getImageData(
    startX,
    startY,
    width,
    height
);

    let cleared = 0;

    for(let i=3;i<pixels.data.length;i+=4){

        if(pixels.data[i]===0){

            cleared++;

        }

    }

    const percent = cleared/(width*height);

    if(percent >= 0.50){

        canvas.style.transition = ".4s";
        canvas.style.opacity = "0";
        canvas.style.pointerEvents = "none";

    }

}

dhol.onclick=()=>{

    if(currentEvent!=="weddingOpen")
        return;

    tapCount++;

    dhol.style.transform="scale(.92)";

    setTimeout(()=>{

        dhol.style.transform="scale(1)";

    },120);

    tapText.innerHTML=

        "🥁 "+tapCount+" / 5";

    if(tapCount===5){

    dholContainer.style.transition = ".5s";
    dholContainer.style.opacity = "0";

    setTimeout(()=>{

        dholContainer.style.display = "none";

        // Show the invitation directly
        popupImage.style.opacity = "1";

    },500);

}

};

/*=========================================
COUNTDOWN
=========================================*/

const weddingDate = new Date(
    "August 17, 2026 00:23:00"
).getTime();

function updateCountdown(){

    const now = new Date().getTime();

    const distance = weddingDate - now;

    const days = Math.floor(
        distance / (1000*60*60*24)
    );

    const hours = Math.floor(
        (distance % (1000*60*60*24))
        /(1000*60*60)
    );

    const minutes = Math.floor(
        (distance % (1000*60*60))
        /(1000*60)
    );

    const seconds = Math.floor(
        (distance % (1000*60))
        /1000
    );

    document.getElementById("days").innerHTML =
        String(days).padStart(2,"0");

    document.getElementById("hours").innerHTML =
        String(hours).padStart(2,"0");

    document.getElementById("minutes").innerHTML =
        String(minutes).padStart(2,"0");

    document.getElementById("seconds").innerHTML =
        String(seconds).padStart(2,"0");

}

updateCountdown();

setInterval(
    updateCountdown,
    1000
);