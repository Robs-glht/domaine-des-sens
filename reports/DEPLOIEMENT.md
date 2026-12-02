# Déploiement E-v2 (02/12/2026 ~19 h 15, GO Julien)

- **EN LIGNE (nouvelle version, branche e-v2)** : https://domaine-des-sens.parallel-monitor-bridge.workers.dev/e/
  Vérifié : /e/ 200, /e/favicon.svg 200, /e/boutique/ 200, /a/ 200, polices woff2 locales servies. Compte Cloudflare : julien.lopato@gmail.com (cfa35c879999a3f920fecdc3fc988f90).
- **domaine-des-sens.everbase.fr = ANCIENNE version** (constaté après déploiement : Google Fonts, favicon 404). La zone everbase.fr n'est PAS dans le compte Cloudflare de Julien (erreur API 10082 « Can't infer zone ») : elle appartient vraisemblablement au compte de Robin (à vérifier avec lui).
  Options pour y mettre la nouvelle version : ① Robin déploie la branche e-v2 depuis son compte ; ② la zone everbase.fr est ajoutée/partagée au compte de Julien, puis `npx wrangler deploy` refait le rattachement. Aucune action sur les DNS sans décision de Julien.
- Piste kvm2 (root@147.93.94.185) abandonnée à la demande de Julien au profit de Cloudflare ; rien n'y a été copié ni lancé.
