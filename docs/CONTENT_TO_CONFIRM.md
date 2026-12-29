# Route 961 — à confirmer avec le gérant

Tout ce qui est sur le site vient d'Instagram (@route961.fr) ou de la fiche Google, relevé le 10/12/2026.
Ces points-là restent à valider avant la mise en ligne.

## Prix (priorité)
Les prix viennent des pages **Deliveroo / Uber Eats** (prix livraison), relevés le 10/12/2026. Les prix en salle sont souvent plus bas.
Ils se changent dans `content/carte.json`, ou par le gérant dans Locabey Editor.
| Plat | Prix sur le site | Note |
|---|---|---|
| Shawarma poulet | 10,50 € · menu 14,50 € | |
| Shish taouk | 10,50 € · menu 14,50 € | |
| Chicken Caesar wrap | 9,50 € · menu 13,90 € | |
| Veggy wrap (falafel) | 8,50 € · menu 11,90 € | |
| 961 Burger | 11,50 € · menu 15,90 € | Uber Eats affiche 12 € |
| Burger à la libanaise | 11,50 € · menu 15,90 € | |
| 961 Wings | 8 pcs 10,90 € · 10 pcs 12,90 € · 12 pcs 14,90 € | |
| Falafels (portion) | 7,50 € | |
| Frites / Canette / Eau 50 cl | 3,90 € / 3,00 € / 2,50 € | taille de la canette ? |
| Open Wings | 18 € / pers. | confirmé par Instagram |

Prix **inconnus**, affichés « Prix en boutique » : King 961, Sandwich XL, Double Patty, Hommos, Assiette Shish Taouk.
- « Double Steak » et « Double Patty » (deux posts Instagram « Nouveauté ») : même produit ? Le site n'affiche que Double Patty.
- Wraps : le site dit « menu = frites + sauce + boisson » (avis client + carte livraison). À confirmer.
- Wings : 961, Garlic love, Barbecue chill = les trois recettes ? D'autres ?

## Photos attribuées à un plat
Les photos Google publiées par Route 961 n'ont pas de légende. Sur le site :
- la photo du burger (`hero-burger`, `dish-burger-961`) est présentée comme le **961 Burger** ;
- la photo des wings en boîte vichy (`dish-wings`) comme les **961 Wings**.
Si ce sont d'autres plats, on échange les légendes.

## Infos pratiques
- **Halal ?** Google classe le lieu « halal », mais le restaurant ne le dit nulle part : rien n'est écrit sur le site. Si oui, on l'ajoute (ticker + FAQ), c'est un vrai argument.
- **Réservation :** le site dit « pas besoin de réserver, sauf Open Wings ». OK ?
- **Livraison :** le lien « Commander » pointe vers leur lien Instagram, qui s'appelle *ladonis* sur Deliveroo (`/lille/lille-gambetta/ladonis`). Bon lien ? Ont-ils un lien Uber Eats à ajouter ?
- **Métro :** « Gambetta, ligne 1 » (la ligne a été ajoutée par nous).
- **Horaires :** ceux de Google (lun 19h–22h30 · mar–sam 12h–15h / 19h–23h · dim 12h–15h / 19h–22h30). Jours fériés ?
- **Végétarien :** Veggy wrap, falafels, hommos, frites. Sauces et pain sans produit animal ?
- **Too Good To Go :** ils y sont (panier 3,49 €). On l'ajoute au site ?
- **Allergènes :** pas encore d'info. Le restaurateur peut les cocher plat par plat dans Locabey Editor ; d'ici là, le site renvoie vers l'équipe.

## Textes
- « 961, c'est l'indicatif du Liban » : c'est bien l'idée du nom ?
- Prénoms des gérants (les avis parlent de propriétaires accueillants) : on peut les citer dans « À propos » ?
- Année d'ouverture : inconnue, non écrite.

## Technique
- **Domaine :** `https://route961.fr` est mis par défaut (canonical, sitemap, robots, JSON-LD) : à remplacer par le vrai domaine dans `src/lib/site.ts` et `public/robots.txt`.
- **Logo vectoriel :** le seul fichier trouvé fait 150 px. Le wordmark est reconstruit en CSS (Oswald + Outfit). Si le gérant a le fichier source (AI/SVG/PNG HD), on peut l'utiliser.
