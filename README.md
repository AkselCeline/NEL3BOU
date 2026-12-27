# NEL3BOU · نلعبو

Vitrine de huit jeux de société algériens. Ouvrez `/partie.html#souk` pour jouer une première partie guidée en français ou en darija. Le menu donne accès aux huit jeux. Six initiations se jouent seul, Wach Teqsed ? à trois et 1000 EXCUSES à quatre autour du même écran. Les parties sont en mémoire et les règles complètes restent accessibles à tout moment. Les PDF de Mercato, Souk et Wach Teqsed ? incluent du matériel à découper.

## Exécuter

Depuis la racine du dépôt, lancez `python -m http.server 8080 --bind 127.0.0.1 --directory public` et ouvrez http://127.0.0.1:8080/#benna.

## Vercel

Importez le dépôt dans Vercel, choisissez Other, gardez la racine du dépôt et le répertoire de sortie public. Le script Node seo.js génère les liens absolus, robots.txt et sitemap.xml lors du déploiement. SITE_URL permet de remplacer le domaine de production Vercel. Aucun paquet à installer. Les huit fiches sont accessibles depuis /#jeux et le guide interactif depuis /apprendre.html.

## Périmètre

Les prix sont indicatifs. Le panier reste sur l’appareil. Les commandes et paiements sont désactivés dans cette prévisualisation. Le catalogue est une copie des fiches de lancement. L’atelier, les jeux complets, les données des clients et la base SQLite locale ne sont pas publiés. Avant d’accepter des commandes, raccorder un service de vente avec stockage persistant et contrôle du stock côté serveur.
