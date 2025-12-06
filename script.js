const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const saveBtn = document.getElementById('saveBtn');
const transcriptEl = document.getElementById('transcript');
const notesList = document.getElementById('notesList');

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let finalTranscript = '';

if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = function (e) {
        let interim = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
            const transcript = e.results[i][0].transcript;
            if (e.results[i].isFinal) {
                finalTranscript += transcript + ' ';
            } else {
                interim += transcript;
            }
        }
        transcriptEl.value = (finalTranscript + interim).trim();
        saveBtn.disabled = transcriptEl.value.trim() === '';
    };

    recognition.onstart = function () {
        startBtn.disabled = true;
        stopBtn.disabled = false;
        startBtn.innerHTML = '<i class="fas fa-microphone"></i> Listening...'; 
    };

    recognition.onend = function () {
        startBtn.disabled = false;
        stopBtn.disabled = true;
        startBtn.innerHTML = '<i class="fas fa-microphone"></i> Start Listening';
    };
}

startBtn.addEventListener('click', function () {
    if (!recognition) {
        alert('SpeechRecognition not supported in this browser');
        return;
    }
    finalTranscript = '';
    transcriptEl.value = '';
    recognition.start();
});

stopBtn.addEventListener('click', function () {
    if (!recognition) return;
    recognition.stop();
});

transcriptEl.addEventListener('input', function () {
    saveBtn.disabled = transcriptEl.value.trim() === '';
});

saveBtn.addEventListener('click', function () {
    const text = transcriptEl.value.trim();
    if (!text) return;

    const li = document.createElement('li');
    li.textContent = text;
    notesList.prepend(li);

    transcriptEl.value = '';
    finalTranscript = '';
    saveBtn.disabled = true;
});
