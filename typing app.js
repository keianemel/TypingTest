const texts = [
    "Charlie Puth is an American singer, songwriter, and music producer, born on December 2, 1991, in New Jersey. He gained widespread recognition in 2015 with the hit song “See You Again,” which he co-wrote and performed with Wiz Khalifa for the *Furious 7* soundtrack. Known for his strong vocal ability and perfect pitch, Puth writes and produces much of his own music, blending pop and R&B with catchy melodies and prominent bass lines. Over the years, he has released several popular songs, including “Attention,” “We Don’t Talk Anymore,” “One Call Away,” and “Light Switch,” establishing himself as a prominent figure in modern pop music.",
    "Batman is a fictional superhero created by DC Comics, first appearing in 1939. His real identity is **Bruce Wayne**, a wealthy businessman from Gotham City who dedicates his life to fighting crime after witnessing the murder of his parents as a child. Unlike many superheroes, Batman has no superpowers; instead, he relies on his intelligence, detective skills, physical training, advanced technology, and strong sense of justice. Operating mainly at night, he uses fear as a weapon against criminals and is known for his dark costume, the Batcave, and his iconic Batmobile. Batman is one of the most popular and influential superheroes in comic book history.",
    "Benson Boone is an American singer and songwriter, born on June 25, 2002. He first gained public attention after briefly appearing on *American Idol* in 2021, though he chose to leave the show to pursue his own musical career. Boone rose to wider fame through social media platforms like TikTok, where his emotional and heartfelt pop songs resonated with a large audience. He is best known for songs such as “Ghost Town,” “In the Stars,” and “Beautiful Things,” and his style is characterized by expressive lyrics, strong melodies, and a piano-driven sound. Benson Boone is considered one of the rising talents in modern pop music.",
    "Ed Sheeran is a British singer, songwriter, and musician, born on February 17, 1991, in Halifax, England. He gained worldwide fame with his debut album *+* in 2011, which featured hits like “The A Team” and “Lego House.” Known for his heartfelt lyrics, catchy melodies, and a blend of pop, folk, and R&B influences, Sheeran has released numerous chart-topping songs including “Shape of You,” “Perfect,” and “Bad Habits.” In addition to his own music, he has written songs for other artists such as Justin Bieber, One Direction, and Taylor Swift, earning multiple Grammy Awards and international acclaim for his talent and songwriting."
];

// Elements
const textDisplay = document.getElementById("textDisplay");
const inputText = document.getElementById("inputText");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const restartBtn = document.getElementById("restartBtn");
const timeSelect = document.getElementById("timeSelect");

// Modal
const resultModal = document.getElementById("resultModal");
const finalTimeEl = document.getElementById("finalTime");
const finalWpmEl = document.getElementById("finalWpm");
const finalAccuracyEl = document.getElementById("finalAccuracy");
const closeModalBtn = document.getElementById("closeModal");

// Screens
const homeScreen = document.getElementById("homeScreen");
const typingScreen = document.getElementById("typingScreen");

let time = 60;
let totalTime = 60;
let timer = null;
let currentText = "";

// Screen switching
function goToTyping() {
    homeScreen.classList.remove("active");
    typingScreen.classList.add("active");
}

function goHome() {
    typingScreen.classList.remove("active");
    homeScreen.classList.add("active");
}

// Load random text
function loadText() {
    currentText = texts[Math.floor(Math.random() * texts.length)];
    textDisplay.innerHTML = "";
    currentText.split("").forEach(char => {
        const span = document.createElement("span");
        span.innerText = char;
        textDisplay.appendChild(span);
    });
}

// Timer
function startTimer() {
    timer = setInterval(() => {
        time--;
        timeEl.innerText = time;
        if (time === 0) {
            clearInterval(timer);
            inputText.disabled = true;
            showResults();
        }
    }, 1000);
}

// Typing
inputText.addEventListener("input", () => {
    const input = inputText.value.split("");
    const spans = textDisplay.querySelectorAll("span");
    let correct = 0;

    spans.forEach((span, i) => {
        if (!input[i]) span.classList.remove("correct","incorrect");
        else if(input[i] === span.innerText){ span.classList.add("correct"); span.classList.remove("incorrect"); correct++; }
        else{ span.classList.add("incorrect"); span.classList.remove("correct"); }
    });

    const minutes = (totalTime - time)/60;
    const wordsTyped = inputText.value.length/5;
    const wpm = Math.round(wordsTyped / minutes) || 0;
    wpmEl.innerText = wpm;
    const accuracy = Math.round((correct/input.length)*100) || 100;
    accuracyEl.innerText = accuracy;
});

// Results
function showResults() {
    finalTimeEl.innerText = totalTime;
    finalWpmEl.innerText = wpmEl.innerText;
    finalAccuracyEl.innerText = accuracyEl.innerText;
    resultModal.style.display = "flex";
}

closeModalBtn.addEventListener("click", () => resultModal.style.display="none");

restartBtn.addEventListener("click", () => {
    clearInterval(timer);
    totalTime = parseInt(timeSelect.value);
    time = totalTime;
    timeEl.innerText = time;
    inputText.value = "";
    inputText.disabled = false;
    wpmEl.innerText = 0;
    accuracyEl.innerText = 100;
    loadText();
    startTimer();
    inputText.focus();
});

// Initial load
loadText();
