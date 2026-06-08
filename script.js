function calculateFootprint(){

    let transport =
        parseInt(document.getElementById("transport").value);

    let electricity =
        parseInt(document.getElementById("electricity").value);

    let waste =
        parseInt(document.getElementById("waste").value);

    let electricityScore = 0;

    if(electricity < 100){
        electricityScore = 10;
    }
    else if(electricity <= 300){
        electricityScore = 20;
    }
    else{
        electricityScore = 40;
    }

    let total =
        transport +
        electricityScore +
        waste;

    let status = "";

    if(total <= 30){
        status = "Low Impact 🌿";
    }
    else if(total <= 60){
        status = "Moderate Impact 🌱";
    }
    else{
        status = "High Impact ⚠️";
    }

    document.getElementById("result").innerHTML =
        "Score: " + total +
        "<br>Status: " + status;
        let badge = "";

if (total <= 20) {
    badge = "🏅 Eco Beginner";
}
else if (total <= 50) {
    badge = "🌿 Green Warrior";
}
else {
    badge = "🌍 Planet Protector";
}

document.getElementById("badge").innerHTML =
"<h3>" + badge + "</h3>";
let tip = "";

if (total <= 20) {
    tip = "Great job! Keep using sustainable transportation.";
}
else if (total <= 50) {
    tip = "Try reducing electricity consumption to lower your footprint.";
}
else {
    tip = "Consider public transport and reducing household waste.";
}

document.getElementById("tip").innerHTML =
"<p><strong>Eco Tip:</strong> " + tip + "</p>";
let progress = Math.max(0, 100 - total);

document.getElementById("progress-bar").style.width =
progress + "%";

let history =
document.getElementById("history");

history.innerHTML +=
"<li>Score: " + total + " | " + status + "</li>";
}
function checkGoal() {}
function checkbox() {

    let goal =
    parseInt(document.getElementById("goalInput").value);

    let scoreText =
    document.getElementById("result").innerText;

    let score =
    parseInt(scoreText.replace("Score:",""));

    if(score <= goal){
        document.getElementById("goalResult").innerHTML =
        "🎉 Goal Achieved!";
    }
    else{
        document.getElementById("goalResult").innerHTML =
        "⚠️ Try reducing your footprint further.";
    }
}
function toggleTheme() {
    document.body.classList.toggle("dark-mode");
}
function downloadReport() {
    alert("Download button works");
}