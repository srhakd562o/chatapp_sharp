const chatBox = document.getElementById('chat-box');
const form = document.getElementById('chat-form');
const usernameInput = document.getElementById('username');
const messageInput = document.getElementById('message');

async function loadMessages() {
  const res = await fetch('/api/chat/messages');
  const messages = await res.json();
  chatBox.innerHTML = '';
  messages.forEach(msg => {
    const div = document.createElement('div');
    div.className = 'message';
    div.innerHTML = `<strong>${msg.username}</strong>: ${msg.content}<br><span>${new Date(msg.timestamp).toLocaleTimeString()}</span>`;
    chatBox.appendChild(div);
  });
  chatBox.scrollTop = chatBox.scrollHeight;
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  await fetch('/api/chat/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: usernameInput.value,
      content: messageInput.value
    })
  });
  messageInput.value = '';
  loadMessages();
});

setInterval(loadMessages, 2000);
loadMessages();
