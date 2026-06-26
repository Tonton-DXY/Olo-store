const EUR_TO_FCFA = 655.957;

export function toFCFA(eur: number): string {
  const fcfa = Math.round(eur * EUR_TO_FCFA);
  return fcfa.toLocaleString('fr-FR') + ' FCFA';
}
