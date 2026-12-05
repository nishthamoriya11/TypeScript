let slides= [
    {
        title: "The Forty Rules of Love",
        author: "Elif Shafak",
        image: "images/40-rules.webp",
        description: "A modern-day woman reading a manuscript finds her own life changing as she follows the story of the poet Rumi and his spiritual teacher Shams in 13th-century Turkey."
    },
    {
        title: "Before the Coffee Gets Cold",
        author: "Toshikazu Kawaguchi",
        image: "images/coffee-gets-cold.webp",
        description: "In a small Tokyo café, customers can travel back in time, but only until their coffee goes cold. Each visitor has someone they wish they could speak to once more."
    },
    {
        title: "Days at the Morisaki Bookshop",
        author: "Satoshi Yagisawa",
        image: "images/morisaki.webp",
        description: "After a painful breakup, a young woman moves into the tiny room above her eccentric uncle's secondhand bookshop in Tokyo, slowly finding healing and new beginnings through books."
    }
    ,
    {
        title: "A Little Life",
        author: "Hanya Yanagihara",
        image: "images/little-life.webp",
        description: "Follows four friends from their college years into middle age in New York, centred on one of them, Jude, and on how the past shapes the way a person lives and loves."
    }
];
let currentIndex=0;
const slider = document.getElementById("slider");
const slide = document.querySelector(".slide");

const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

function showslide(){
    let slide = slides[currentIndex];

    document.querySelector(".slide").classList.add("hide");
    setTimeout(() => {
        document.getElementById("image").src= slide.image;
        document.getElementById("author").textContent = slide.author;
        document.getElementById("title").textContent = slide.title;
        document.getElementById("desc").textContent = slide.description;
        document.querySelector(".slide").classList.remove("hide");
    }, 300);
}


function nextSlide(){
    console.log(currentIndex);
    if(currentIndex < slides.length-1){
        currentIndex++;
    }
    else{
        currentIndex = 0;
    }
    showslide();
}
document.getElementById("next").addEventListener("click",nextSlide);

function prevSlide(){
    console.log(currentIndex);
    if(currentIndex > 0){
        currentIndex--;
    }
    else{
        currentIndex = slides.length-1;
    }
    showslide();
}
document.getElementById("prev").addEventListener("click",prevSlide);

let timerID = null;
function autoStart(){
    if(timerID != null){
        return;
    }
    else{
        timerID=setInterval(nextSlide,3000)
    }
}
function autoStop(){
    clearInterval(timerID)
    timerID = null;
}
// document.addEventListener("mouseenter",autoStop);
// document.addEventListener("mouseleave",autoStart)

// autoStart();
showslide();

