function sendData() {
  let text = document.getElementById("input").value;

  fetch("http://127.0.0.1:5000/process", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({text: text})
  })
  .then(res => res.json())
  .then(data => {
    let tasks = data.tasks;
    let html = "<table border='1'><tr><th>Person</th><th>Task</th><th>Deadline</th><th>Status</th></tr>";

    tasks.forEach(t => {
      html += `<tr>
        <td>${t.person}</td>
        <td>${t.task}</td>
        <td>${t.deadline}</td>
        <td>${t.status}</td>
      </tr>`;
    });

    html += "</table>";

    document.getElementById("output").innerHTML = html;
  });
}
function aiSpeak(text) {
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(text);
    synth.speak(utterance);
}

function startVoice() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return alert("Browser not supported");

    const recognition = new SpeechRecognition();
    const btn = document.getElementById('mic-dash-btn');
    const statusText = document.getElementById('voice-status-text');
    const wave = document.getElementById('waveform-container');
    const aiInput = document.getElementById('ai-input');

    recognition.onstart = () => {
        btn.classList.add('listening');
        btn.innerText = "🛑 Stop Listening";
        statusText.innerText = "LISTENING...";
        statusText.style.color = "var(--danger)";
        wave.style.display = "flex";
    };

    recognition.onresult = (event) => {
        const command = event.results[0][0].transcript;
        aiInput.value = command;
        
        log("VOICE_ENGINE", `Capture: "${command}"`);
        
        // Finalize
        aiSpeak("Processing task command");
        triggerAgents();
    };

    recognition.onend = () => {
        btn.classList.remove('listening');
        btn.innerText = "🎙️ Start Voice Command";
        statusText.innerText = "AI ASSISTANT STANDBY";
        statusText.style.color = "#94a3b8";
        wave.style.display = "none";
    };

    recognition.start();
}