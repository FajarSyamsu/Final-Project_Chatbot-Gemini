const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

let conversationHistory = [];

form.addEventListener('submit', async function (e) {
    e.preventDefault();
    const userMessage = input.value.trim();
    if (!userMessage) return;

    appendMessage('user', userMessage);
    input.value = '';

    conversationHistory.push({ role: 'user', text: userMessage });

    const botMessageElement = document.createElement('div');
    botMessageElement.classList.add('message', 'bot');
    botMessageElement.textContent = 'DevBot sedang berpikir...';
    chatBox.appendChild(botMessageElement);
    chatBox.scrollTop = chatBox.scrollHeight;

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ conversation: conversationHistory })
        });

        if (!response.ok) throw new Error('Gagal mengambil respon dari server.');

        const data = await response.json();

        if (data && data.result) {
            botMessageElement.textContent = data.result;
            conversationHistory.push({ role: 'model', text: data.result });
        } else {
            botMessageElement.textContent = 'Maaf, tidak ada respon yang diterima.';
        }
    } catch (error) {
        console.error(error);
        botMessageElement.textContent = 'Gagal terhubung ke server.';
    } finally {
        chatBox.scrollTop = chatBox.scrollHeight;
    }
});

function appendMessage(sender, text) {
    const msg = document.createElement('div');
    msg.classList.add('message', sender);
    msg.textContent = text;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
}