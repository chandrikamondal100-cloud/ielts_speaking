// ================================
// IELTS Speaking Practice
// ================================

// -------------------------------
// Random IELTS Questions
// -------------------------------

const questions = [
    "Describe your hometown.",
    "Describe your favorite teacher.",
    "Describe a memorable journey.",
    "Describe your best friend.",
    "Describe your favorite book.",
    "Describe a place you would like to visit.",
    "Describe an interesting person.",
    "Describe your favorite movie.",
    "Describe your daily routine.",
    "Describe your university."
];

const question = document.getElementById("question");
const newQuestion = document.getElementById("newQuestion");

newQuestion.addEventListener("click", () => {

    let random = Math.floor(Math.random() * questions.length);

    question.innerHTML = questions[random];

});

// -------------------------------
// Recording
// -------------------------------

let mediaRecorder;
let audioChunks = [];
let audioBlob;

const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const pauseBtn = document.getElementById("pause");
const audioPlayer = document.getElementById("audioPlayer");
const downloadBtn = document.getElementById("download");

// -------------------------------
// Timer
// -------------------------------

let seconds = 0;
let minutes = 0;
let timer;

const minText = document.getElementById("minutes");
const secText = document.getElementById("seconds");

function startTimer(){

    timer = setInterval(()=>{

        seconds++;

        if(seconds==60){

            minutes++;
            seconds=0;

        }

        minText.innerText = String(minutes).padStart(2,"0");
        secText.innerText = String(seconds).padStart(2,"0");

    },1000);

}

function stopTimer(){

    clearInterval(timer);

}

function resetTimer(){

    seconds=0;
    minutes=0;

    minText.innerText="00";
    secText.innerText="00";

}

// -------------------------------
// Speech Recognition
// -------------------------------

const transcript = document.getElementById("transcript");

let SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

console.log("SpeechRecognition:", window.SpeechRecognition);
console.log("webkitSpeechRecognition:", window.webkitSpeechRecognition);

if (!SpeechRecognition) {
    alert("Your browser does not support Speech Recognition.\nPlease use Google Chrome or Microsoft Edge.");
}

let recognition;

if (SpeechRecognition) {

    recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onstart = () => {
        console.log("Recognition started...");
    };

    recognition.onresult = (event) => {

        let finalTranscript = "";

        for (let i = 0; i < event.results.length; i++) {
            finalTranscript += event.results[i][0].transcript;
        }

        transcript.value = finalTranscript;
    };

    recognition.onerror = (event) => {
        console.log("Recognition Error:", event.error);
    };

    recognition.onend = () => {
        console.log("Recognition ended.");
    };
}

// -------------------------------
// Start Recording
// -------------------------------

startBtn.addEventListener("click", async()=>{

    audioChunks=[];

    const stream = await navigator.mediaDevices.getUserMedia({

        audio:true

    });

    mediaRecorder = new MediaRecorder(stream);

    mediaRecorder.start();

    startTimer();

    if(recognition){

        recognition.start();

    }

    mediaRecorder.ondataavailable = (event)=>{

        audioChunks.push(event.data);

    };

    mediaRecorder.onstop=()=>{

        audioBlob = new Blob(audioChunks,{

            type:"audio/webm"

        });

        const audioURL = URL.createObjectURL(audioBlob);

        audioPlayer.src = audioURL;

    };

});

// -------------------------------
// Stop Recording
// -------------------------------

stopBtn.addEventListener("click",()=>{

    if(mediaRecorder){

        mediaRecorder.stop();

    }

    stopTimer();

    if(recognition){

        recognition.stop();

    }

});

// -------------------------------
// Pause / Resume
// -------------------------------

let paused=false;

pauseBtn.addEventListener("click",()=>{

    if(!mediaRecorder) return;

    if(!paused){

        mediaRecorder.pause();

        if(recognition){

            recognition.stop();

        }

        stopTimer();

        pauseBtn.innerHTML='<i class="fa-solid fa-play"></i> Resume';

        paused=true;

    }

    else{

        mediaRecorder.resume();

        if(recognition){

            recognition.start();

        }

        startTimer();

        pauseBtn.innerHTML='<i class="fa-solid fa-pause"></i> Pause';

        paused=false;

    }

});

// -------------------------------
// Download
// -------------------------------

downloadBtn.addEventListener("click",()=>{

    if(!audioBlob){

        alert("Please record something first.");

        return;

    }

    const link=document.createElement("a");

    link.href=URL.createObjectURL(audioBlob);

    link.download="IELTS_Speaking_Record.webm";

    link.click();

});

// -------------------------------
// Dummy Score
// -------------------------------

const analyzeBtn=document.getElementById("analyze");

analyzeBtn.addEventListener("click",()=>{

    let fluency=(Math.random()*2+6).toFixed(1);

    let vocabulary=(Math.random()*2+6).toFixed(1);

    let grammar=(Math.random()*2+6).toFixed(1);

    let pronunciation=(Math.random()*2+6).toFixed(1);

    let overall=((

        Number(fluency)+
        Number(vocabulary)+
        Number(grammar)+
        Number(pronunciation)

    )/4).toFixed(1);

    document.getElementById("fluency").innerHTML=fluency;

    document.getElementById("vocabulary").innerHTML=vocabulary;

    document.getElementById("grammar").innerHTML=grammar;

    document.getElementById("pronunciation").innerHTML=pronunciation;

    document.getElementById("overallBand").innerHTML=overall;

    document.getElementById("feedback").innerHTML=`

    <ul>

        <li>✔ Keep speaking naturally.</li>

        <li>✔ Avoid long pauses.</li>

        <li>✔ Use more advanced vocabulary.</li>

        <li>✔ Speak clearly and confidently.</li>

        <li>✔ Practice every day for better fluency.</li>

    </ul>

    `;

});