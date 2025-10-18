const correctPassword = "789123";
const apiKey = "5IgQRA.TzvxxQ:TstRzjmWpwSnDrMHo-b0-6nuj8jO293ztnW0UwGEk7c"; // Get from ably.com
let ably, channel;
let userId = "User#" + Math.floor(Math.random() * 1000);

function joinChat() {
  const enteredPassword = document.getElementById("password").value;
  if (enteredPassword !== correctPassword) {
    document.getElementById("error").textContent = "Wrong password!";
    return;
  }

  document.getElementById("login").style.display = "none";
  document.getElementById("chat-container").style.display = "block";

  ably = new Ably.Realtime(apiKey);
  channel = ably.channels.get("anonymous-chat");

  channel.subscribe((msg) => {
    addMessage(msg.data.user + ": " + msg.data.text);
  });
}

function sendMessage() {
  const msgInput = document.getElementById("message");
  const text = msgInput.value.trim();
  if (text === "") return;

  channel.publish("message", { user: userId, text });
  msgInput.value = "";
}

function addMessage(text) {
  const chatBox = document.getElementById("chat-box");
  const msgDiv = document.createElement("div");
  msgDiv.textContent = text;
  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Auto-delete messages when tab closes or refreshes
window.addEventListener("beforeunload", () => {
  if (channel) {
    channel.detach();
    channel.presence.leave();
    ably.close();
  }
});
