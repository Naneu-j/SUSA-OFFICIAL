
/* HERO IMAGE SLIDES */
const heroBg = document.getElementById("heroBg");
const heroContent = document.getElementById("heroContent");

const images = [
  "https://images.unsplash.com/photo-1523240795612-9a054b0db644",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
  "https://images.unsplash.com/photo-1491895200222-0fc4a4c35e18"
];

let currentIndex = 0;

/* Set first image */
heroBg.style.backgroundImage = `url(${images[currentIndex]})`;

function changeSlide(){
  heroBg.classList.remove("zoom");
  heroContent.classList.remove("show");

  setTimeout(()=>{
    currentIndex = (currentIndex + 1) % images.length;
    heroBg.style.backgroundImage = `url(${images[currentIndex]})`;
    heroBg.classList.add("zoom");
    heroContent.classList.add("show");
  },800);
}

/* Initial Load Animation */
window.addEventListener("load",()=>{
  setTimeout(()=> heroBg.classList.add("zoom"), 200);
  setTimeout(()=> heroContent.classList.add("show"), 1000);
});

/* Auto Slide Every 8 Seconds */
setInterval(changeSlide, 3000);

/* Navbar Scroll Effect */
const navbar = document.getElementById("navbar");

window.addEventListener("scroll",()=>{
  if(window.scrollY > window.innerHeight - 100){
    navbar.classList.add("scrolled");
  }else{
    navbar.classList.remove("scrolled");
  }
});

