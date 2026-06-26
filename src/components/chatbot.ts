import { PRODUCTS } from '../data/products';
import { toFCFA } from '../utils/currency';

const SYSTEM_PROMPT = `Tu es l'assistant virtuel de O'lo Store, une boutique tech basée à Libreville, Gabon. Tu aides les clients à trouver le produit idéal selon leurs besoins et leur budget.

Voici le catalogue actuel (en FCFA) :
${PRODUCTS.map(p => `- ${p.name} (${p.brand}) — ${toFCFA(p.price)}${p.priceOld ? ` au lieu de ${toFCFA(p.priceOld)}` : ''} — Catégorie: ${p.category} — ${p.desc}`).join('\n')}

Règles :
- Réponds toujours en français, de façon chaleureuse et concise
- Quand tu recommandes un produit, mentionne son nom exact et son prix en FCFA
- Si le client a un petit budget, oriente-le vers les options abordables
- Ne réponds qu'aux questions liées à la tech, aux produits du catalogue ou au service client
- Maximum 3 phrases par réponse`;

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const history: Message[] = [];

export function initChatbot(): void {
  injectHTML();
  bindEvents();
}

function injectHTML(): void {
  document.body.insertAdjacentHTML('beforeend', `
    <button class="chatbot-fab" id="chatbot-fab" aria-label="Assistant O'lo">
      <span class="chatbot-fab-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-message-circle"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M3 20l1.3 -3.9c-2.324 -3.437 -1.426 -7.872 2.1 -10.374c3.526 -2.501 8.59 -2.296 11.845 .48c3.255 2.777 3.695 7.266 1.029 10.501c-2.666 3.235 -7.615 4.215 -11.574 2.293l-4.7 1" /></svg>
      </span>
      <span class="chatbot-fab-close" style="display:none">✕</span>
    </button>

    <div class="chatbot-window" id="chatbot-window">
      <div class="chatbot-header">
        <div class="chatbot-avatar">🤖</div>
        <div>
          <div class="chatbot-name">O'Bot</div>
          <div class="chatbot-status">En ligne</div>
        </div>
      </div>
      <div class="chatbot-messages" id="chatbot-messages">
        <div class="chatbot-msg assistant">
          <div class="msg-bubble">Bonjour ! 👋 Je suis l'assistant O'lo Store. Dites-moi votre besoin ou votre budget, je vous guide vers le meilleur produit !</div>
        </div>
      </div>
      <div class="chatbot-input-area">
        <input
          type="text"
          id="chatbot-input"
          placeholder="Ex: smartphone à moins de 500 000 FCFA…"
          autocomplete="off"
        >
        <button id="chatbot-send" aria-label="Envoyer">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 2 11 13"/><path d="M22 2 15 22 11 13 2 9l20-7z"/></svg>
        </button>
      </div>
    </div>
  `);
}

function bindEvents(): void {
  const fab     = document.getElementById('chatbot-fab')!;
  const window_ = document.getElementById('chatbot-window')!;
  const input   = document.getElementById('chatbot-input') as HTMLInputElement;
  const sendBtn = document.getElementById('chatbot-send')!;
  const fabIcon  = fab.querySelector('.chatbot-fab-icon') as HTMLElement;
  const fabClose = fab.querySelector('.chatbot-fab-close') as HTMLElement;

  let open = false;

  fab.addEventListener('click', () => {
    open = !open;
    window_.classList.toggle('open', open);
    fabIcon.style.display  = open ? 'none' : 'block';
    fabClose.style.display = open ? 'block' : 'none';
    if (open) input.focus();
  });

  sendBtn.addEventListener('click', () => sendMessage(input));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) sendMessage(input);
  });
}

async function sendMessage(input: HTMLInputElement): Promise<void> {
  const text = input.value.trim();
  if (!text) return;

  input.value = '';
  appendMessage('user', text);
  history.push({ role: 'user', content: text });

  const typingId = appendTyping();

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1024,
        system: SYSTEM_PROMPT,
        messages: history,
      }),
    });

    const data = await response.json();
    const reply = data.content?.[0]?.text ?? "Désolé, je n'ai pas pu répondre. Réessayez !";

    removeTyping(typingId);
    appendMessage('assistant', reply);
    history.push({ role: 'assistant', content: reply });

  } catch {
    removeTyping(typingId);
    appendMessage('assistant', "⚠️ Connexion impossible. Vérifiez votre réseau et réessayez.");
  }
}

function appendMessage(role: 'user' | 'assistant', text: string): void {
  const container = document.getElementById('chatbot-messages')!;
  const div = document.createElement('div');
  div.className = `chatbot-msg ${role}`;
  div.innerHTML = `<div class="msg-bubble">${text.replace(/\n/g, '<br>')}</div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function appendTyping(): string {
  const id = 'typing-' + Date.now();
  const container = document.getElementById('chatbot-messages')!;
  container.insertAdjacentHTML('beforeend', `
    <div class="chatbot-msg assistant" id="${id}">
      <div class="msg-bubble typing">
        <span></span><span></span><span></span>
      </div>
    </div>
  `);
  container.scrollTop = container.scrollHeight;
  return id;
}

function removeTyping(id: string): void {
  document.getElementById(id)?.remove();
}
