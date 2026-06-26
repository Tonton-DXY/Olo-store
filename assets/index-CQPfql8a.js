(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(s){if(s.ep)return;s.ep=!0;const i=t(s);fetch(s.href,i)}})();const $=[{icon:"🎧",name:"Audio",count:12,slug:"audio"},{icon:"📱",name:"Smartphones",count:18,slug:"smartphones"},{icon:"💻",name:"Ordinateurs",count:9,slug:"ordinateurs"},{icon:"⌚",name:"Montres",count:7,slug:"montres"},{icon:"⌨️",name:"Accessoires",count:24,slug:"accessoires"}],g=[{id:"casque-pro-x",name:"Casque Pro X",brand:"O'lo Audio",desc:"Réduction de bruit active, 40h d'autonomie, son Hi-Fi",price:249,priceOld:299,rating:4.8,ratingCount:2400,badge:"promo",badgeLabel:"Promo",img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",category:"audio"},{id:"nova-12",name:"Nova 12 Ultra",brand:"O'lo Mobile",desc:'Écran 6.7" 120Hz, triple capteur 50MP, charge rapide 65W',price:1099,priceOld:null,rating:4.9,ratingCount:1800,badge:"new",badgeLabel:"Nouveau",img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80",category:"smartphones"},{id:"air-laptop-15",name:"Air Laptop 15",brand:"O'lo Compute",desc:`Ultra-fin 15.6", puce M-Pro, 18h d'autonomie, 16 Go RAM`,price:1499,priceOld:null,rating:4.7,ratingCount:950,badge:null,badgeLabel:null,img:"https://images.unsplash.com/photo-1484788984921-03950022c38b?w=600&q=80",category:"ordinateurs"},{id:"pulse-watch",name:"Pulse Watch",brand:"O'lo Wear",desc:"Suivi santé avancé, GPS intégré, étanche 50m, 7j d'autonomie",price:329,priceOld:379,rating:4.6,ratingCount:3100,badge:"pct",badgeLabel:"-13%",img:"https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&q=80",category:"montres"},{id:"buds-air",name:"Buds Air Pro",brand:"O'lo Audio",desc:"ANC adaptatif, son spatial, autonomie 36h avec boîtier",price:149,priceOld:179,rating:4.5,ratingCount:4200,badge:"promo",badgeLabel:"Promo",img:"https://images.unsplash.com/photo-1631867675167-90a456a90863?w=600&q=80",category:"audio"},{id:"phone-s22",name:"Phone S22 Lite",brand:"O'lo Mobile",desc:'Compact 6.1", 5G, batterie 4500mAh, design ultra-léger 168g',price:649,priceOld:null,rating:4.4,ratingCount:2200,badge:null,badgeLabel:null,img:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&q=80",category:"smartphones"},{id:"tab-pro-x",name:"Tab Pro X",brand:"O'lo Compute",desc:'Tablette 12" OLED, stylet inclus, parfaite pour la création',price:899,priceOld:null,rating:4.8,ratingCount:620,badge:"new",badgeLabel:"Nouveau",img:"https://images.unsplash.com/photo-1589739900266-43b2843f4c12?w=600&q=80",category:"ordinateurs"},{id:"clavier-mech",name:"Clavier Mecha 75",brand:"O'lo Accessories",desc:"Mécanique TKL, switches Red, rétroéclairage RGB, USB-C",price:89,priceOld:null,rating:4.7,ratingCount:1540,badge:null,badgeLabel:null,img:"https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80",category:"accessoires"},{id:"cam-360",name:"Cam 360 Ultra",brand:"O'lo Vision",desc:"Caméra 8K 360°, stabilisation IA, waterproof, WiFi 6",price:449,priceOld:499,rating:4.6,ratingCount:870,badge:"pct",badgeLabel:"-10%",img:"https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?w=600&q=80",category:"accessoires"}];function q(){const e=new IntersectionObserver(n=>{n.forEach((t,a)=>{t.isIntersecting&&(setTimeout(()=>{t.target.classList.add("visible")},a*60),e.unobserve(t.target))})},{threshold:.1});document.querySelectorAll(".fade-in").forEach(n=>e.observe(n))}let l=[];function x(){return l}function P(){return l.reduce((e,n)=>e+n.qty,0)}function j(){return l.reduce((e,n)=>e+n.price*n.qty,0)}function F(e){const n=l.find(t=>t.id===e.id);n?n.qty++:l.push({...e,qty:1})}function S(e){l=l.filter(n=>n.id!==e)}function H(e,n){const t=l.find(a=>a.id===e);t&&(t.qty+=n,t.qty<=0&&S(e))}const p=new Set;function R(e){return p.has(e)?(p.delete(e),!1):(p.add(e),!0)}function N(e){return p.has(e)}function u(e,n=3e3){const t=document.getElementById("toast-container");if(!t)return;const a=document.createElement("div");a.className="toast",a.innerHTML=`<span>${e}</span>`,t.appendChild(a),setTimeout(()=>{a.classList.add("removing"),a.addEventListener("animationend",()=>a.remove(),{once:!0})},n)}function b(){const e=document.getElementById("cart-count");e&&(e.textContent=String(P()))}function _(){var e,n;(e=document.getElementById("btn-search"))==null||e.addEventListener("click",()=>{u("🔍 Recherche bientôt disponible")}),(n=document.getElementById("btn-wishlist-nav"))==null||n.addEventListener("click",()=>{u("❤️ Wishlist bientôt disponible")})}const z=655.957;function m(e){return Math.round(e*z).toLocaleString("fr-FR")+" FCFA"}function w(e){const n=document.getElementById("products-grid");if(n){if(!e.length){n.innerHTML=`
      <div class="products-empty">
        <div class="empty-icon">🔍</div>
        <p class="empty-title">Aucun produit trouvé</p>
        <p class="empty-sub">Essayez un autre mot-clé ou catégorie.</p>
      </div>`;return}n.innerHTML=e.map(t=>{const a=N(t.id),s="★".repeat(Math.round(t.rating))+"☆".repeat(5-Math.round(t.rating)),i=(t.ratingCount/1e3).toFixed(1);return`
    <div class="product-card fade-in" id="card-${t.id}">
      <div class="product-img">
        <img src="${t.img}" alt="${t.name}" loading="lazy">
        <div class="product-badges">
          ${t.badge?`<span class="badge badge-${t.badge}">${t.badgeLabel}</span>`:""}
        </div>
        <button
          class="btn-wishlist ${a?"active":""}"
          data-id="${t.id}"
          aria-label="${a?"Retirer des favoris":"Ajouter aux favoris"}"
        >${a?"❤️":"🤍"}</button>
      </div>
      <div class="product-body">
        <div class="product-brand">${t.brand}</div>
        <div class="product-name">${t.name}</div>
        <div class="product-desc">${t.desc}</div>
        <div class="product-rating">
          <span class="stars">${s}</span>
          <span class="rating-num">${t.rating}</span>
          <span class="rating-count">(${i}k)</span>
        </div>
        <div class="product-footer">
          <div class="price-wrap">
            <span class="price-current">${m(t.price)}</span>
            ${t.priceOld?`<span class="price-old">${m(t.priceOld)}</span>`:""}
          </div>
          <button class="btn-add" data-id="${t.id}">+ Panier</button>
        </div>
      </div>
    </div>`}).join(""),n.querySelectorAll(".btn-add").forEach(t=>{t.addEventListener("click",()=>{const a=t.dataset.id??"",s=e.find(i=>i.id===a);s&&(F(s),b(),u(`✅ ${s.name} ajouté au panier`),t.textContent="✓ Ajouté !",t.classList.add("added"),setTimeout(()=>{t.textContent="+ Panier",t.classList.remove("added")},1500))})}),n.querySelectorAll(".btn-wishlist").forEach(t=>{t.addEventListener("click",()=>{const a=t.dataset.id??"",s=R(a);t.classList.toggle("active",s),t.innerHTML=s?"❤️":"🤍",t.setAttribute("aria-label",s?"Retirer des favoris":"Ajouter aux favoris"),u(s?"❤️ Ajouté à votre wishlist":"💔 Retiré de la wishlist")})}),q()}}let k="";function D(){return k}function y(e){k=e}function C(e,n){const t=n.toLowerCase().trim();return t?e.filter(a=>a.name.toLowerCase().includes(t)||a.brand.toLowerCase().includes(t)||a.desc.toLowerCase().includes(t)||a.category.toLowerCase().includes(t)):e}let v="all";function V(){const e=document.getElementById("categories-grid");if(!e)return;const t=[{slug:"all",name:"Tous",icon:"🛍️",count:g.length},...$];e.innerHTML=t.map(a=>`
    <button class="cat-card fade-in ${a.slug===v?"active-cat":""}" data-slug="${a.slug}">
      <div class="cat-icon">${a.icon}</div>
      <div class="cat-name">${a.name}</div>
      <div class="cat-count">${a.count} produit${a.count>1?"s":""}</div>
    </button>
  `).join(""),e.querySelectorAll(".cat-card").forEach(a=>{a.addEventListener("click",()=>{var s;v=a.dataset.slug??"all",window.__activeCatSlug=v,e.querySelectorAll(".cat-card").forEach(i=>i.classList.remove("active-cat")),a.classList.add("active-cat"),W(),(s=document.getElementById("catalogue"))==null||s.scrollIntoView({behavior:"smooth"})})}),q()}function W(){var s;const e=D(),n=v;let t=g;n!=="all"&&(t=t.filter(i=>i.category===n)),e&&(t=C(t,e));const a=document.getElementById("catalogue-filter-label");if(a)if(n==="all"&&!e)a.textContent="Tous les produits";else{const i=((s=$.find(o=>o.slug===n))==null?void 0:s.name)??"Tous";a.textContent=e?`"${e}"${n!=="all"?` dans ${i}`:""} — ${t.length} résultat${t.length>1?"s":""}`:`${i} — ${t.length} produit${t.length>1?"s":""}`}w(t)}function G(){var e,n;E(),(e=document.getElementById("cart-overlay"))==null||e.classList.add("open"),(n=document.getElementById("cart-drawer"))==null||n.classList.add("open"),document.body.style.overflow="hidden"}function O(){var e,n;(e=document.getElementById("cart-overlay"))==null||e.classList.remove("open"),(n=document.getElementById("cart-drawer"))==null||n.classList.remove("open"),document.body.style.overflow=""}function E(){const e=document.getElementById("cart-items-list"),n=document.getElementById("cart-footer"),t=document.getElementById("cart-total"),a=x();if(!(!e||!n||!t)){if(!a.length){e.innerHTML=`
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <p class="cart-empty-title">Votre panier est vide</p>
        <p class="cart-empty-sub">Ajoutez des produits pour commencer !</p>
      </div>`,n.style.display="none";return}n.style.display="block",t.textContent=m(j()),e.innerHTML=a.map(s=>`
    <div class="cart-item" data-id="${s.id}">
      <div class="cart-item-img">
        <img src="${s.img}" alt="${s.name}">
      </div>
      <div class="cart-item-info">
        <div class="cart-item-name">${s.name}</div>
        <div class="cart-item-price">${m(s.price*s.qty)}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" data-action="dec" data-id="${s.id}">−</button>
          <span class="qty-num">${s.qty}</span>
          <button class="qty-btn" data-action="inc" data-id="${s.id}">+</button>
          <button class="btn-remove-item" data-id="${s.id}" aria-label="Supprimer">🗑</button>
        </div>
      </div>
    </div>`).join(""),e.querySelectorAll(".qty-btn").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.id??"",o=s.dataset.action==="inc"?1:-1;H(i,o),b(),E()})}),e.querySelectorAll(".btn-remove-item").forEach(s=>{s.addEventListener("click",()=>{S(s.dataset.id??""),b(),E(),u("🗑 Article retiré du panier")})})}}function U(){var e,n,t,a;(e=document.getElementById("btn-open-cart"))==null||e.addEventListener("click",G),(n=document.getElementById("btn-close-cart"))==null||n.addEventListener("click",O),(t=document.getElementById("cart-overlay"))==null||t.addEventListener("click",O),(a=document.getElementById("btn-checkout"))==null||a.addEventListener("click",()=>{u("✅ Commande — intégrez votre API de paiement ici !")})}function K(){const e=document.getElementById("btn-newsletter"),n=document.getElementById("newsletter-email");e==null||e.addEventListener("click",()=>{if(!n)return;const t=n.value.trim();if(!t||!t.includes("@")){u("⚠️ Veuillez entrer une adresse email valide.");return}u(`📬 Merci ! ${t} inscrit avec succès.`),n.value=""})}function Q(){J(),Y()}function L(e,n){var s;let t=g;n!=="all"&&(t=t.filter(i=>i.category===n)),e&&(t=C(t,e));const a=document.getElementById("catalogue-filter-label");if(a)if(n==="all"&&!e)a.textContent="Tous les produits";else{const i=((s=$.find(o=>o.slug===n))==null?void 0:s.name)??"Tous";a.textContent=e?`"${e}"${n!=="all"?` dans ${i}`:""} — ${t.length} résultat${t.length>1?"s":""}`:`${i} — ${t.length} produit${t.length>1?"s":""}`}w(t)}function J(){const e=document.getElementById("catalogue-search-input"),n=document.getElementById("catalogue-search-clear");e&&(e.addEventListener("input",()=>{const t=e.value;y(t);const a=window.__activeCatSlug??"all";L(t,a),n&&(n.style.display=t?"flex":"none")}),n==null||n.addEventListener("click",()=>{e.value="",y(""),L("",window.__activeCatSlug??"all"),n.style.display="none",e.focus()}))}function X(e,n){const t=new RegExp(`(${n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")})`,"gi");return e.replace(t,"<mark>$1</mark>")}function Y(){const e=document.getElementById("btn-search"),n=document.getElementById("search-modal"),t=document.getElementById("search-overlay"),a=document.getElementById("header-search-input"),s=document.getElementById("btn-close-search"),i=document.getElementById("header-search-results");if(!n||!a||!i)return;function o(){n.classList.add("open"),t.classList.add("open"),document.body.style.overflow="hidden",setTimeout(()=>a.focus(),100)}function c(){n.classList.remove("open"),t.classList.remove("open"),document.body.style.overflow="",a.value="",i.innerHTML=""}e==null||e.addEventListener("click",o),t==null||t.addEventListener("click",c),s==null||s.addEventListener("click",c),document.addEventListener("keydown",d=>{d.key==="Escape"&&n.classList.contains("open")&&c()}),a.addEventListener("input",()=>{const d=a.value.trim();if(!d){i.innerHTML="";return}const I=C(g,d).slice(0,6);if(!I.length){i.innerHTML=`<div class="sr-no-result">Aucun résultat pour "<strong>${d}</strong>"</div>`;return}i.innerHTML=I.map(r=>`
      <div class="sr-item" data-category="${r.category}">
        <div class="sr-img"><img src="${r.img}" alt="${r.name}"></div>
        <div class="sr-info">
          <div class="sr-name">${X(r.name,d)}</div>
          <div class="sr-brand">${r.brand}</div>
        </div>
        <div class="sr-price">${m(r.price)}</div>
      </div>
    `).join(""),i.querySelectorAll(".sr-item").forEach(r=>{r.addEventListener("click",()=>{var T;const B=r.dataset.category??"all";y(d),window.__activeCatSlug=B,L(d,B),c(),(T=document.getElementById("catalogue"))==null||T.scrollIntoView({behavior:"smooth"})})})})}const Z=`Tu es l'assistant virtuel de O'lo Store, une boutique tech basée à Libreville, Gabon. Tu aides les clients à trouver le produit idéal selon leurs besoins et leur budget.

Voici le catalogue actuel (en FCFA) :
${g.map(e=>`- ${e.name} (${e.brand}) — ${m(e.price)}${e.priceOld?` au lieu de ${m(e.priceOld)}`:""} — Catégorie: ${e.category} — ${e.desc}`).join(`
`)}

Règles :
- Réponds toujours en français, de façon chaleureuse et concise
- Quand tu recommandes un produit, mentionne son nom exact et son prix en FCFA
- Si le client a un petit budget, oriente-le vers les options abordables
- Ne réponds qu'aux questions liées à la tech, aux produits du catalogue ou au service client
- Maximum 3 phrases par réponse`,h=[];function ee(){te(),ne()}function te(){document.body.insertAdjacentHTML("beforeend",`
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
  `)}function ne(){const e=document.getElementById("chatbot-fab"),n=document.getElementById("chatbot-window"),t=document.getElementById("chatbot-input"),a=document.getElementById("chatbot-send"),s=e.querySelector(".chatbot-fab-icon"),i=e.querySelector(".chatbot-fab-close");let o=!1;e.addEventListener("click",()=>{o=!o,n.classList.toggle("open",o),s.style.display=o?"none":"block",i.style.display=o?"block":"none",o&&t.focus()}),a.addEventListener("click",()=>A(t)),t.addEventListener("keydown",c=>{c.key==="Enter"&&!c.shiftKey&&A(t)})}async function A(e){var a,s;const n=e.value.trim();if(!n)return;e.value="",f("user",n),h.push({role:"user",content:n});const t=ae();try{const c=((s=(a=(await(await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-6",max_tokens:1024,system:Z,messages:h})})).json()).content)==null?void 0:a[0])==null?void 0:s.text)??"Désolé, je n'ai pas pu répondre. Réessayez !";M(t),f("assistant",c),h.push({role:"assistant",content:c})}catch{M(t),f("assistant","⚠️ Connexion impossible. Vérifiez votre réseau et réessayez.")}}function f(e,n){const t=document.getElementById("chatbot-messages"),a=document.createElement("div");a.className=`chatbot-msg ${e}`,a.innerHTML=`<div class="msg-bubble">${n.replace(/\n/g,"<br>")}</div>`,t.appendChild(a),t.scrollTop=t.scrollHeight}function ae(){const e="typing-"+Date.now(),n=document.getElementById("chatbot-messages");return n.insertAdjacentHTML("beforeend",`
    <div class="chatbot-msg assistant" id="${e}">
      <div class="msg-bubble typing">
        <span></span><span></span><span></span>
      </div>
    </div>
  `),n.scrollTop=n.scrollHeight,e}function M(e){var n;(n=document.getElementById(e))==null||n.remove()}document.addEventListener("DOMContentLoaded",()=>{_(),V(),w(g),b(),U(),K(),Q(),ee()});
