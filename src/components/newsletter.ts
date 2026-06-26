import { showToast } from './toast';

// ─── Gestion du formulaire newsletter ────────────────────────────────────────
export function initNewsletter(): void {
  const btn = document.getElementById('btn-newsletter');
  const input = document.getElementById('newsletter-email') as HTMLInputElement | null;

  btn?.addEventListener('click', () => {
    if (!input) return;
    const email = input.value.trim();
    if (!email || !email.includes('@')) {
      showToast('⚠️ Veuillez entrer une adresse email valide.');
      return;
    }
    showToast(`📬 Merci ! ${email} inscrit avec succès.`);
    input.value = '';
  });
}