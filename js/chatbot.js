// Market Sikshya Chatbot (UI + FAQ logic)




document.addEventListener('DOMContentLoaded', () => {
  const chatToggle = document.getElementById('chatToggle');
  const chatWindow = document.getElementById('chatWindow');
  const chatClose = document.getElementById('chatClose');
  const chatMessages = document.getElementById('chatMessages');
  const chatForm = document.getElementById('chatForm');
  const chatText = document.getElementById('chatText');

  // Ensure chatbot is CLOSED on page load
chatWindow.style.display = 'none';
chatToggle.style.display = 'flex';

  if(!chatToggle || !chatWindow) return;

  function openChat(){
    chatWindow.style.display = 'block';
    chatWindow.setAttribute('aria-hidden','false');
    chatToggle.style.display = 'none';
    setTimeout(() => chatText && chatText.focus(), 50);
  }

  function closeChat(){
    chatWindow.style.display = 'none';
    chatWindow.setAttribute('aria-hidden','true');
    chatToggle.style.display = 'inline-flex';
  }

  function addMsg(text, who='bot'){
    const div = document.createElement('div');
    div.className = 'msg ' + who;
    div.innerText = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function botReply(userText){
    const t = userText.toLowerCase();

    if(t.includes('course') || t.includes('class') || t.includes('program')){
      addMsg("We offer Forex Trading Program, NEPSE Trading Program, Beginner Bootcamp, and Mentorship. Please visit the Courses page or book a free demo.", 'bot');
      return;
    }
    if(t.includes('fee') || t.includes('price') || t.includes('cost')){
      addMsg("Fees depend on the program and batch. Please submit an inquiry and we’ll share current details.", 'bot');
      return;
    }
    if(t.includes('demo') || t.includes('free')){
      addMsg("Yes, we provide a free demo class. Go to the Contact page to book.", 'bot');
      return;
    }
    if(t.includes('signal') || t.includes('guarantee') || t.includes('profit')){
      addMsg("We do not provide signals or profit guarantees. Market Sikshya provides education only. Trading involves risk.", 'bot');
      return;
    }
    if(t.includes('location') || t.includes('kathmandu')){
      addMsg("We are based in Kathmandu, Nepal. Online and physical batches depend on schedule.", 'bot');
      return;
    }

    addMsg("Thanks for your message. Please tell us whether you're interested in Forex or NEPSE and your experience level.", 'bot');
  }

  // ===== Draggable robot button (reliable) =====
const chatbotWrap = document.querySelector('.chatbot');

let isDragging = false;
let moved = false;
let startX = 0;
let startY = 0;
let startLeft = 0;
let startTop = 0;

function clamp(value, min, max){
  return Math.min(Math.max(value, min), max);
}

chatToggle.addEventListener('pointerdown', (e) => {
  // Only left-click / primary pointer
  if (e.button !== 0) return;

  isDragging = true;
  moved = false;

  // Capture pointer so movement continues even if cursor leaves the button
  chatToggle.setPointerCapture(e.pointerId);

  const rect = chatbotWrap.getBoundingClientRect();
  startLeft = rect.left;
  startTop = rect.top;

  startX = e.clientX;
  startY = e.clientY;

  chatbotWrap.classList.add('dragging');

  // IMPORTANT: convert from "right/top/transform" positioning to "left/top"
  chatbotWrap.style.right = 'auto';
  chatbotWrap.style.transform = 'none';

  // If left/top not set yet, set them now
  chatbotWrap.style.left = startLeft + 'px';
  chatbotWrap.style.top = startTop + 'px';

  e.preventDefault();
});

chatToggle.addEventListener('pointermove', (e) => {
  if (!isDragging) return;

  const dx = e.clientX - startX;
  const dy = e.clientY - startY;

  // treat as drag only after small movement threshold
  if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;

  const newLeft = startLeft + dx;
  const newTop = startTop + dy;

  // Keep it within viewport (so it never disappears off-screen)
  const wrapRect = chatbotWrap.getBoundingClientRect();
  const maxLeft = window.innerWidth - wrapRect.width - 8;
  const maxTop = window.innerHeight - wrapRect.height - 8;

  chatbotWrap.style.left = clamp(newLeft, 8, maxLeft) + 'px';
  chatbotWrap.style.top = clamp(newTop, 8, maxTop) + 'px';
});

chatToggle.addEventListener('pointerup', (e) => {
  if (!isDragging) return;

  isDragging = false;
  chatbotWrap.classList.remove('dragging');

  // If user did NOT drag, treat as a click to open
  if (!moved) openChat();
});

// Safety: if pointer capture is lost
chatToggle.addEventListener('lostpointercapture', () => {
  isDragging = false;
  chatbotWrap.classList.remove('dragging');
});

  chatClose.addEventListener('click', closeChat);

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = (chatText.value || '').trim();
    if(!text) return;
    addMsg(text, 'user');
    chatText.value = '';
    setTimeout(() => botReply(text), 300);
  });

  document.addEventListener('click', (e) => {
    if(e.target.classList.contains('chip')){
      const q = e.target.getAttribute('data-q');
      addMsg(e.target.innerText, 'user');
      setTimeout(() => botReply(q), 200);
    }
  });
});
