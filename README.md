# Lueur — Landing cosmétique botanique

Boutique d'une marque de soin botanique fictive. Trois produits présentés comme
un rituel en trois gestes, actifs nommés en clair, panier complet — et zéro
JavaScript livré sur les pages de contenu.

**[Voir le site →](https://lueur-cosmetique.vercel.app/)**

## Le parti pris

La marque a pour argument la sobriété : formules courtes, ingrédients lisibles,
rien qu'on ne puisse nommer. Un site lourd aurait contredit le produit avant la
première phrase.

D'où trois choix :

- **Un rituel, pas une grille.** Le catalogue se lit en trois gestes successifs
  plutôt qu'en vignettes alignées — la présentation raconte l'usage.
- **L'actif et le prix en clair** sur chaque référence. Rien à déplier, rien à
  demander.
- **Aucun JavaScript sur les pages de contenu.** Le panier vit dans un îlot
  isolé, chargé seulement quand il sert. Le reste est du HTML statique.

## Stack

Astro · TypeScript · CSS · Vercel

Astro pour l'hydratation partielle : c'est la seule façon d'avoir un panier
réactif sans imposer un runtime à qui vient simplement lire une fiche produit.

## Statut

Projet de démonstration, conçu et développé de bout en bout — marque, contenus
et interface sont fictifs. Il sert à montrer une approche, pas à vendre du soin.

## Étude de cas

Les décisions de conception sont détaillées ici :
**[michaelkodji.com/fr/projects/lueur-cosmetique](https://michaelkodji.com/fr/projects/lueur-cosmetique)**

---

Michael Kodji — développeur web full stack, Abidjan · [michaelkodji.com](https://michaelkodji.com)
