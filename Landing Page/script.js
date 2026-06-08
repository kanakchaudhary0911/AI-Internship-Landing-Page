function createStar(){

    const star =
    document.createElement("div");

    star.classList.add("star");

    star.style.left =
    Math.random()*window.innerWidth + "px";

    star.style.animationDuration =
    (Math.random()*3+2)+"s";

    document
    .getElementById("stars")
    .appendChild(star);

    setTimeout(()=>{
        star.remove();
    },5000);
}

setInterval(createStar,150);

const themeToggle =
document.getElementById("themeToggle");

themeToggle.addEventListener(
"click",
()=>{

document.body.classList.toggle(
"light-mode"
);

themeToggle.innerHTML =
document.body.classList.contains(
"light-mode"
)
? "☀️"
: "🌙";

});