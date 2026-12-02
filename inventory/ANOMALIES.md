# Anomalies constatées sur le site actuel (02/12/2026)

1. **URLs produit inversées** (vérifié en direct le 02/12/2026) :
   - `https://ledomainedessens.fr/product/huile-dolive-50-cl/` affiche **« Huile d'olive 25cl » — 11 €**
   - `https://ledomainedessens.fr/product/huile-dolive-25-cl/` affiche **« Huile d'olive 50cl » — 20 €**
   - Le bidon 2 L est à 69 €. Prix à faire confirmer par le client avant mise en production de la nouvelle boutique.
   - Décision E-v2 : les nouvelles fiches utiliseront les bons libellés ; prévoir des redirections depuis les anciennes URLs (à consigner dans `inventory/redirects.csv` au moment du multipage).
2. Menu du site actuel : « Histoire », « E-Boutique », « Contact » pointent tous vers la home (une-page) ; seul `my-account` est séparé.
3. Plusieurs balises meta description sont absentes du site actuel (champs vides dans `pages.csv`).
