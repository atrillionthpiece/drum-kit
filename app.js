let bassDrum = new Audio("bass-drum.mp3");
let cymbalCrash = new Audio("cymbal-crash.mp3");
let cymbalDrum = new Audio("cymbal-drum.mp3");
let example = new Audio("example.mp3");
let highTom = new Audio("high-tom.mp3");
let hitHat = new Audio("hit-hat.mp3");
let longCymbal = new Audio("long-ride-cymbal.mp3");
let midTom = new Audio("mid-tom.mp3");
let snareDrum = new Audio("snare-drum.mp3");

const hithat = document.querySelector(".hit-hat");
const midtom = document.querySelector(".mid-tom");
const longcymbal = document.querySelector(".ride-cymbal");
const snaredrum = document.querySelector(".snare-drum");
const hightom = document.querySelector(".high-tom");
const Example = document.querySelector(".example");
const cymbaldrum = document.querySelector(".cymbal-drum");
const cymbalcrash = document.querySelector(".crash-cymbal");
const bassdrum = document.querySelector(".bass-drum");

const playHitHat = () => {
    hitHat.currentTime = 0; // Rewind to start
    hitHat.play();
};

const playMidTom = () =>{
    midTom.currentTime= 0;
    midTom.play();
};

const playlongcymbal = () =>{
    longCymbal.currentTime = 0;
    longCymbal.play();
};

const playsnaredrum = () =>{
    snareDrum.currentTime = 0;
    snareDrum.play();
};

const playhightom = () =>{
    highTom.currentTime = 0;
    highTom.play();
};

const playexample = () =>{
    example.currentTime = 0;
    example.play();
};

const playcymbaldrum = ()=>{
    cymbalDrum.currentTime = 0 ;
    cymbalDrum.play();
};

const playcymbalcrash = () =>{
    cymbalCrash.currentTime = 0;
    cymbalCrash.play();
};

const playbassdrum = () =>{
    bassDrum.currentTime = 0 ;
    bassDrum.play();
};

bassdrum.addEventListener("click", playbassdrum);
cymbalcrash.addEventListener("click", playcymbalcrash);
cymbaldrum.addEventListener("click", playcymbaldrum);
Example.addEventListener("click", playexample);
hightom.addEventListener("click", playhightom);
snaredrum.addEventListener("click", playsnaredrum);
longcymbal.addEventListener("click", playlongcymbal);
midtom.addEventListener("click", playMidTom);
hithat.addEventListener("click", playHitHat);

window.addEventListener("keydown", (event) => {
    // Check if the pressed key is "a" (case-sensitive)
    if (event.key === "a" || event.key === "A") {
        playHitHat();
    }
});
window.addEventListener("keydown", (event) => {
    // Check if the pressed key is "a" (case-sensitive)
    if (event.key === "s" || event.key === "S") {
        playcymbalcrash();
    }
});

window.addEventListener("keydown", (event) => {
    // Check if the pressed key is "a" (case-sensitive)
    if (event.key === "d" || event.key === "D") {
        playsnaredrum();
    }
});

window.addEventListener("keydown", (event) => {
    // Check if the pressed key is "a" (case-sensitive)
    if (event.key === "f" || event.key === "F") {
        playhightom();
    }
});

window.addEventListener("keydown", (event) => {
    // Check if the pressed key is "a" (case-sensitive)
    if (event.key === "h" || event.key === "H") {
        playMidTom();
    }
});

window.addEventListener("keydown", (event) => {
    // Check if the pressed key is "a" (case-sensitive)
    if (event.key === "j" || event.key === "J") {
        playbassdrum();
    }
});

window.addEventListener("keydown", (event) => {
    // Check if the pressed key is "a" (case-sensitive)
    if (event.key === "k" || event.key === "K") {
        playlongcymbal();
    }
});

window.addEventListener("keydown", (event) => {
    // Check if the pressed key is "a" (case-sensitive)
    if (event.key === "l" || event.key === "L") {
        playcymbaldrum();
    }
});

window.addEventListener("keydown", (event) => {
    // Check if the pressed key is "a" (case-sensitive)
    if (event.key === "e" || event.key === "E") {
        playexample();
    }
});

