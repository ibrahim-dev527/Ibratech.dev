/* ================================================================
   chatbot.js — IbraTech AI Assistant
   ================================================================
   This file creates the floating chatbot on every page.
   To add new responses: add an entry to the RESPONSES array below.
   Each entry has: keywords[] and reply (string or function).
   ================================================================ */

const BOT_NAME = "IbraBot";
const OWNER_NAME = "Ibrahim";

/* ── Response Rules ──
   Each rule has:
   - keywords: array of strings to match against user message
   - reply:    string (or function returning string) to send back
*/
const RESPONSES = [
  {
    keywords: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening", "start"],
    reply: `Hey there! 👋 I'm <strong>${BOT_NAME}</strong>, ${OWNER_NAME}'s virtual assistant.<br><br>
            I can tell you about his work, services, projects, and how to get in touch.
            What would you like to know?`
  },
  {
    keywords: ["who are you", "what are you", "tell me about yourself", "introduce yourself"],
    reply: `I'm <strong>${BOT_NAME}</strong> — the AI assistant for <strong>IbraTech</strong>!<br><br>
            I represent <strong>Ibrahim Mohammed Lotsu</strong>, an Accounting student and Web Developer
            based in Ghana who bridges Business, Accounting, and Technology.<br><br>
            Ask me anything about his work! 🚀`
  },
  {
    keywords: ["what do you do", "what does ibrahim do", "skills", "expertise", "background"],
    reply: `Ibrahim wears two powerful hats 🎓💻:<br><br>
            <strong>1. Accounting Student</strong> — deep understanding of business, finance & compliance<br>
            <strong>2. Web Developer</strong> — builds websites and digital tools<br><br>
            This unique combo means he doesn't just build websites — he builds <em>business solutions</em>.`
  },
  {
    keywords: ["services", "offer", "help me with", "build", "create", "website"],
    reply: `Ibrahim offers premium web development services:<br><br>
            🏢 <strong>Business Websites</strong><br>
            🌟 <strong>Portfolio Websites</strong><br>
            🗳️ <strong>Campaign Websites</strong><br>
            🛬 <strong>Landing Pages</strong><br><br>
            High-quality work at flexible, competitive rates.<br>
            <a href="services.html" style="color:var(--gold)">→ See all services</a>`
  },
  {
    keywords: ["contact", "reach", "email", "phone", "whatsapp", "message", "get in touch"],
    reply: `You can reach Ibrahim through multiple channels:<br><br>
            📧 <a href="mailto:lotsuibrahim2@gmail.com" style="color:var(--gold)">lotsuibrahim2@gmail.com</a><br>
            📞 <a href="tel:0544824384" style="color:var(--gold)">0544824384</a><br>
            📱 <a href="https://wa.me/233544823484" target="_blank" style="color:#25d366">WhatsApp</a><br><br>
            Or <a href="contact.html" style="color:var(--gold)">fill in the contact form</a> — he responds fast! ⚡`
  },
  {
    keywords: ["projects", "portfolio", "work", "built", "examples", "show me"],
    reply: `Ibrahim has built some really cool projects! Here's a taste:<br><br>
            ✅ <strong>IbraCheck</strong> — financial audit checklist tool<br>
            💇 <strong>B_lit Hairs</strong> — beauty e-commerce site<br>
            🎓 <strong>COMSA Website</strong> — student association portal<br>
            🗳️ <strong>SRC Campaign Site</strong> — student election platform<br>
            🌾 <strong>FarmLink</strong> — AgriTech platform for Ghanaian farmers<br><br>
            <a href="projects.html" style="color:var(--gold)">→ See all projects with details</a>`
  },
  {
    keywords: ["farmlink", "farm", "agriculture", "agri", "farmers"],
    reply: `<strong>FarmLink</strong> 🌾 is one of Ibrahim's most impactful projects!<br><br>
            It's a digital platform connecting Ghanaian smallholder farmers directly with buyers,
            cutting out exploitative middlemen and giving farmers access to fair market prices.<br><br>
            It's currently in progress — built with HTML, CSS, JavaScript and a REST API backend.`
  },
  {
    keywords: ["price", "cost", "charge", "how much", "rate", "pricing", "fee", "affordable"],
    reply: `Ibrahim believes great websites shouldn't cost a fortune 💰<br><br>
            He offers <strong>flexible, competitive pricing</strong> tailored to each client's needs
            and budget — whether you're a student, startup, or established business.<br><br>
            The best way to get a quote is to <a href="contact.html" style="color:var(--gold)">get in touch</a>
            with your project details and he'll send a personalised proposal!`
  },
  {
    keywords: ["accounting", "finance", "business", "numbers"],
    reply: `Ibrahim's accounting background is his <em>secret weapon</em> 💡<br><br>
            Most developers build what looks good. Ibrahim builds what <strong>works for business</strong> —
            he understands ROI, conversion, budgeting, and business objectives.<br><br>
            That's the IbraTech advantage: <strong>business thinking + technical execution</strong>.`
  },
  {
    keywords: ["certificate", "certification", "qualified", "education", "degree"],
    reply: `Ibrahim has earned certifications across web development and digital skills.<br><br>
            Check out the <a href="certificates.html" style="color:var(--gold)">Certificates page</a>
            to see his qualifications and credentials! 🏆`
  },
  {
    keywords: ["about", "more about", "who is ibrahim", "tell me more"],
    reply: `Ibrahim Mohammed Lotsu is a multi-talented individual from Ghana 🇬🇭<br><br>
            He's studying Accounting while simultaneously building websites for clients — combining
            financial literacy with modern web development skills.<br><br>
            His mission: <em>"Bridging Business, Accounting, and Technology"</em><br><br>
            <a href="about.html" style="color:var(--gold)">→ Read his full story</a>`
  },
  {
    keywords: ["ghana", "ghanaian", "accra"],
    reply: `Yes! Ibrahim is proudly Ghanaian 🇬🇭<br><br>
            He's building digital solutions that serve Ghanaian businesses and organisations —
            from beauty brands to student associations to farmers.`
  },
  {
    keywords: ["thank", "thanks", "appreciate", "awesome", "great"],
    reply: `You're very welcome! 😊<br><br>
            If you have any more questions or want to work with Ibrahim,
            don't hesitate to <a href="contact.html" style="color:var(--gold)">reach out</a>.
            He'd love to help you build something amazing! 🚀`
  },
  {
    keywords: ["bye", "goodbye", "see you", "later", "take care"],
    reply: `Thanks for visiting IbraTech! 👋<br><br>
            Whenever you're ready to start a project, Ibrahim will be here.<br>
            Have a great day! ✨`
  }
];

const FALLBACK_RESPONSES = [
  `Hmm, I'm not sure about that one! 🤔<br>
   Try asking about Ibrahim's <strong>services</strong>, <strong>projects</strong>, or how to <strong>contact</strong> him.`,

  `I didn't quite catch that! But I can help with:<br>
   → What services are offered<br>
   → Viewing projects<br>
   → Getting in touch<br>
   → Pricing information`,

  `Good question! But that's a bit outside my knowledge.<br>
   Why not <a href="contact.html" style="color:var(--gold)">contact Ibrahim directly</a>?
   He can answer anything! 😄`
];

const SUGGESTIONS = [
  "Who are you?",
  "What services do you offer?",
  "Show me your projects",
  "How much do you charge?",
  "How can I contact you?"
];

/* ── Build the Chatbot HTML ── */
function buildChatbotHTML() {
  const wrapper = document.createElement('div');
  wrapper.id = 'chatbot-wrapper';

  wrapper.innerHTML = `
    <!-- Floating Toggle Button -->
    <button id="chatbot-toggle" aria-label="Open chat assistant" title="Chat with IbraBot">
      💬
    </button>

    <!-- Chat Window -->
    <div id="chatbot-window" role="dialog" aria-label="IbraBot chat" aria-hidden="true">
      <!-- Header -->
      <div class="chat-header">
        <div class="chat-avatar">
          <img src="images/ibrahim.jpg" alt="${OWNER_NAME}" onerror="this.style.display='none';this.parentElement.innerHTML='🤖'">
        </div>
        <div class="chat-header-info">
          <div class="chat-name">${BOT_NAME}</div>
          <div class="chat-status">Online — ${OWNER_NAME}'s Assistant</div>
        </div>
        <button class="chat-close-btn" id="chat-close" aria-label="Close chat">✕</button>
      </div>

      <!-- Messages -->
      <div class="chat-messages" id="chat-messages"></div>

      <!-- Suggestion Chips -->
      <div class="chat-suggestions" id="chat-suggestions"></div>

      <!-- Input -->
      <div class="chat-input-area">
        <textarea
          class="chat-input" id="chat-input"
          placeholder="Ask me anything…"
          rows="1"
          aria-label="Your message"
        ></textarea>
        <button class="chat-send-btn" id="chat-send" aria-label="Send message">➤</button>
      </div>
    </div>
  `;

  document.body.appendChild(wrapper);
}

/* ── Core Chat Logic ── */
function getReply(message) {
  const msg = message.toLowerCase().trim();
  for (const rule of RESPONSES) {
    if (rule.keywords.some(kw => msg.includes(kw))) {
      return typeof rule.reply === 'function' ? rule.reply(msg) : rule.reply;
    }
  }
  // Fallback
  const idx = Math.floor(Math.random() * FALLBACK_RESPONSES.length);
  return FALLBACK_RESPONSES[idx];
}

function appendMessage(html, sender) {
  const messagesEl = document.getElementById('chat-messages');
  if (!messagesEl) return;

  const msgDiv = document.createElement('div');
  msgDiv.className = `chat-msg ${sender}`;
  msgDiv.innerHTML = `
    <div class="chat-bubble">${html}</div>
  `;
  messagesEl.appendChild(msgDiv);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function showTyping() {
  const messagesEl = document.getElementById('chat-messages');
  if (!messagesEl) return null;

  const typing = document.createElement('div');
  typing.className = 'chat-msg bot';
  typing.id = 'typing-indicator';
  typing.innerHTML = `
    <div class="typing-indicator">
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
    </div>
  `;
  messagesEl.appendChild(typing);
  messagesEl.scrollTop = messagesEl.scrollHeight;
  return typing;
}

function renderSuggestions(show) {
  const container = document.getElementById('chat-suggestions');
  if (!container) return;
  if (!show) { container.innerHTML = ''; return; }

  container.innerHTML = SUGGESTIONS.map(s =>
    `<button class="chat-suggestion-btn" data-text="${s}">${s}</button>`
  ).join('');
}

function sendMessage(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  // Show user message
  appendMessage(trimmed, 'user');
  renderSuggestions(false);

  // Typing delay = feel more human
  const delay = 700 + Math.random() * 600;
  const typingEl = showTyping();

  setTimeout(() => {
    if (typingEl) typingEl.remove();
    const reply = getReply(trimmed);
    appendMessage(reply, 'bot');
    renderSuggestions(true);
  }, delay);
}

/* ── Initialise ── */
document.addEventListener('DOMContentLoaded', () => {
  buildChatbotHTML();

  const toggle   = document.getElementById('chatbot-toggle');
  const window_  = document.getElementById('chatbot-window');
  const closeBtn = document.getElementById('chat-close');
  const input    = document.getElementById('chat-input');
  const sendBtn  = document.getElementById('chat-send');
  const suggs    = document.getElementById('chat-suggestions');

  // Open/close
  toggle.addEventListener('click', () => {
    const isOpen = window_.classList.toggle('open');
    window_.setAttribute('aria-hidden', !isOpen);
    toggle.innerHTML = isOpen ? '✕' : '💬';

    if (isOpen && document.getElementById('chat-messages').children.length === 0) {
      // Welcome message
      setTimeout(() => {
        appendMessage(`Hey there! 👋 I'm <strong>${BOT_NAME}</strong>, ${OWNER_NAME}'s assistant.<br>
                       How can I help you today?`, 'bot');
        renderSuggestions(true);
      }, 300);
    }
  });

  closeBtn.addEventListener('click', () => {
    window_.classList.remove('open');
    window_.setAttribute('aria-hidden', 'true');
    toggle.innerHTML = '💬';
  });

  // Send on button click
  sendBtn.addEventListener('click', () => {
    sendMessage(input.value);
    input.value = '';
    input.style.height = 'auto';
  });

  // Send on Enter (Shift+Enter = newline)
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input.value);
      input.value = '';
      input.style.height = 'auto';
    }
  });

  // Auto-resize textarea
  input.addEventListener('input', () => {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 100) + 'px';
  });

  // Suggestion chips
  suggs.addEventListener('click', e => {
    const btn = e.target.closest('.chat-suggestion-btn');
    if (btn) {
      sendMessage(btn.dataset.text);
    }
  });
});