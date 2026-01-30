unction aiSpeak() {
  let text = "Бұл Н әрпі. Үлкен Н, кіші н. Айтайық: н н н";
  let msg = new SpeechSynthesisUtterance(text);
  msg.lang = "kk-KZ";
  speechSynthesis.speak(msg);
}

function aiListen() {
  const recognition = new webkitSpeechRecognition();
  recognition.lang = "kk-KZ";

  recognition.onresult = function(event) {
    let speech = event.results[0][0].transcript.toLowerCase();

    if (speech.includes("н")) {
      document.getElementById("answer").innerText =
        "✅ Жарайсың! Дұрыс оқыдың";
    } else {
      document.getElementById("answer").innerText =
        "❌ Тағы бір рет айтып көрейік";
    }
  };

  recognition.start();
}