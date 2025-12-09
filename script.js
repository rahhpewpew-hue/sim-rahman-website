function openChat() {
  document.getElementById("chat-window").style.display = "block";
}

function closeChat() {
  document.getElementById("chat-window").style.display = "none";
}

function sendMessage() {
  let message = document.getElementById("chat-input").value;
  if (message) {
    let messageDiv = document.createElement("div");
    messageDiv.textContent = message;
    document.querySelector(".messages").appendChild(messageDiv);
    document.getElementById("chat-input").value = ""; // 清空输入框
  }
}
