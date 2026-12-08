export function calculerTotal(lignes, codePromo) {
  const sousTotal = lignes.reduce((somme, ligne) => somme + ligne.prix * ligne.quantite, 0);
  if (codePromo === 'fidele10') {
    return sousTotal * 0.9;
  }
  return sousTotal;
}

export function formaterPrix(montant) {
  return `${montant.toFixed(2).replace('.', ',')} €`;
}
