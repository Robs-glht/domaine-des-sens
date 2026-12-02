# Sol — validation finale E-v2

**PAS ENCORE montrable au client** · 02/12/2026 · `e-v2` / `354ec86` · Chrome local, captures desktop 1440 px et mobile 320 px relues à l’œil pour les six pages.

## Trois corrections exigées avant la démo

1. **Accueil : des images de scènes précédentes restent visibles et cachent le texte.** Au clavier, suivre Histoire → Cultures → Venir par le rail des chapitres. Après 5 s, le paysage d’Histoire et la gravure d’olive recouvrent toujours le titre et les coordonnées. Vu dans `final/desktop-5.png` et reproduit dans `/tmp/dds-e-v2/final/sol-venir-apres-cultures.png`. `public/e/index.html:148–149,176–177,523–525` : un enfant `.step.on` reste `visible` malgré le parent masqué. Masquer vraiment les étapes des scènes sorties, sans casser le mode empilé ; vérifier le rendu après transition, pas seulement la classe `.cur`.
2. **Commande de démo : enlever la promesse de paiement et laisser le lien e-mail utilisable.** `public/e/index.html:409` affiche « Paiement sécurisé » alors que la boutique ne prend aucun paiement (capture `desktop-4.png`). Après `Commander` puis Tab, le lien prend le focus, mais au bout de 2,2 s il disparaît et le focus retombe sur `BODY` : reproduit en Chrome (`public/e/index.html:666–669`). Afficher la vraie règle — commande par e-mail uniquement — et laisser l’adresse utilisable au clavier jusqu’à fermeture du panier. Le même minuteur est à harmoniser dans Domaine (`:195`), Cultures (`:177`) et Mentions légales (`:168`).
3. **Filigrane iStock sur la gravure d’amande.** Visible sur `cultures-desktop.png` et `mobile-320-cultures.png`. Remplacer par une image autorisée ou un visuel provisoire propre, sans effacer le filigrane de l’original (`public/e/cultures/index.html:139`, `public/e/index.html:382`).

## Vérifié

- 54 contrôles mécaniques et 61 tests unitaires/statiques relancés avec succès ; l’intégration fournie est verte sur 6/6 sections, mais ne vérifie pas le rendu composite de la dernière scène ni le maintien du focus sur le lien de commande.
- Contrôle Chrome indépendant : six routes sous `/e/`, un `h1` et `noindex, nofollow` sur chacune, aucune requête de ressource externe observée. Le checkout n'appelle ni paiement ni backend ; le formulaire avec JS prépare un `mailto` (`public/e/venir/index.html:525–540`). Aucun envoi effectué.
- Contraste d’ouverture, échantillonné dans Chrome à 1440 × 900 : **11,9:1** minimum mesuré pour « Boutique » dans le menu, **5,0:1** pour « Découvrir le domaine » (seuil AA 4,5:1). Ce contrôle ne vaut pas pour toutes les scènes à fond photo. `prefers-reduced-motion` : six scènes empilées, défilement `auto`, aucune animation infinie observée sur l’accueil. Les captures montrent un accueil et une boutique cohérents, y compris à 320 px, hors défauts ci-dessus.
- Prix vérifiés dans `inventory/content/accueil.md:181–185` : 50 cl 20 €, 25 cl 11 €, 2 L 69 €. Les dates de première récolte se contredisent dans l’inventaire (`:110–148`) : à confirmer avec le client, comme les prix, avant publication. Les informations légales manquantes sont signalées en TODO (`public/e/mentions-legales/index.html:128–132`).
- **Avant de partager une URL** : corriger le formulaire sans JavaScript (`public/e/venir/index.html:395–415`). Chrome a tenté un GET contenant nom, courriel, sujet et message dans l’URL, contrairement au texte affiché. Requête locale interceptée avec des données factices. Sans JS, ne laisser disponible que le lien e-mail direct.

Rejouer les trois corrections en navigateur et relire les captures avant le GO de Julien. Aucun code modifié, aucun déploiement.
