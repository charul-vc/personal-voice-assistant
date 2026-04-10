// 🔊 Text to Speech
function speak(text) {
  let speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-US";
  window.speechSynthesis.speak(speech);
}

// 🎤 Voice Recognition
const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();

function startVoice() {
  recognition.start();
}

recognition.onresult = function(event) {
  let command = event.results[0][0].transcript;
  alert("You said: " + command);
}


// 🔐 Login Form
/*document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let username = document.getElementById("username").value;

  let message = "Login successful. Welcome " + username + " to your voice assistant.";

  // Speak
  speak(message);
  document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let username = document.getElementById("username").value;
  let email = document.getElementById("email").value;

  let message = "Login successful. Welcome " + username + " to your voice assistant.";

  speak(message); // voice only
});*/
function loginUser(e){
  e.preventDefault();

  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value.trim();

  if(username !== "" && password !== ""){
    
    // ✅ SAVE LOGIN
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("user", username);

    // 🔊 Voice (optional)
    speak("Login successful, welcome " + username + " to your voice assistant.");

    // 🚀 REDIRECT
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1000);

  } else {
    alert("Please enter username and password");
  }
}

function speak(text){
  let speech = new SpeechSynthesisUtterance(text);
  window.speechSynthesis.speak(speech);
}
recognition.onresult = function(event) {
  let command = event.results[0][0].transcript.toLowerCase();

  // 👉 TOMORROW FIRST (important)
  if(command.includes("tomorrow")){
    localStorage.setItem("weatherDay","tomorrow");
    window.location.href = "weather.html";
  }

  // 👉 THEN TODAY
  else if(command.includes("weather")){
    localStorage.setItem("weatherDay","today");
    window.location.href = "weather.html";
  }
};




// ✅ Redirect after 2 seconds (so voice can play)
 /* setTimeout(function() {
    window.location.href = "assistant.html";
  }, 2000);
*/


