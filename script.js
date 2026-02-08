function showMessage() {
    let name = document.getElementById("nameInput").value;

    if (name === "") {
        alert("Please enter your name 💌");
        return;
    }

    document.getElementById("message").innerText =
        "Hello " + name + "! You look extra special today 💖";

    document.getElementById("question").classList.remove("hidden");
}

function answerYes() {
    document.getElementById("message").innerText =
        "YAY! 💕 Happy Valentine's Day! 🌹";
}

function answerNo() {
    document.getElementById("message").innerText =
        "That's okay 💔 You are still amazing ✨";
}
