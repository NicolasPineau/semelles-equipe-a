export const produits = [
  { id: 1, nom: 'Basket Nuage', prix: 89 },
  { id: 2, nom: 'Richelieu Cuir Noir', prix: 129 },
  { id: 3, nom: 'Bottine Daim', prix: 115 },
  { id: 4, nom: 'Running Éclair', prix: 99 },
  { id: 5, nom: 'Mocassin Cognac', prix: 95 },
  { id: 6, nom: 'Sandale Rivage', prix: 49 },
];

export function filtrerProduits(liste, texte) {
  const recherche = texte.trim().toLowerCase();
  return liste.filter((produit) => produit.nom.toLowerCase().includes(recherche));
}

export function afficherProduits(liste, conteneur, auClic) {
  conteneur.replaceChildren();
  for (const produit of liste) {
    const li = document.createElement('li');
    const titre = document.createElement('h3');
    titre.textContent = produit.nom;
    const prix = document.createElement('p');
    prix.textContent = `${produit.prix} €`;
    const bouton = document.createElement('button');
    bouton.textContent = 'Ajouter au panier';
    bouton.addEventListener('click', () => auClic(produit));
    li.append(titre, prix, bouton);
    conteneur.append(li);
  }
}
