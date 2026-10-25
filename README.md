# Escale Mayenne

Site statique HTML5, CSS et JavaScript natif. Aucun framework, aucune dépendance de compilation, aucun backend.

## Arborescence

- `/` : accueil, appartements, réservation et accès aux guides.
- `/appartements/la-bicyclette/` : page à compléter avec les informations validées.
- `/appartements/en-roue-libre/` : page à compléter avec les informations validées.
- `/guides/la-bicyclette/` : adresse permanente du guide et du QR code.
- `/guides/en-roue-libre/` : adresse permanente du guide et du QR code.
- `public/` : fichiers HTML, CSS, JavaScript et ressources statiques publiés tels quels.
- `public/assets/css/style.css` : identité visuelle et responsive.
- `public/assets/js/config.js` : URL Smoobu à renseigner.
- `wrangler.jsonc` : hébergement Cloudflare Workers Static Assets.

## Développement

Python 3 suffit pour l’aperçu local des fichiers publiés :

```sh
npm run preview
```

Ouvrir http://localhost:4173. Le serveur sert les fichiers de `public/` : les modifications sont donc visibles après un simple rechargement de la page. Il ne reproduit pas les en-têtes et redirections Cloudflare.

## Déploiement via Git

Dans Cloudflare Workers, connecter ce dépôt Git via Workers Builds, choisir la branche de production, puis configurer :

- aucune commande de build ;
- commande de déploiement : `npx wrangler deploy` ;
- racine : celle du dépôt.

Configurer le domaine `escale-mayenne.fr` dans Cloudflare après validation du contenu. Aucun compte, domaine ou pipeline n’est connecté par ce dépôt seul. Ne pas publier la racine du dépôt : seul `public/` contient les fichiers publics.

Documentation : https://developers.cloudflare.com/workers/static-assets/ et https://developers.cloudflare.com/workers/ci-cd/builds/.

## Smoobu

Renseigner `bookingUrl` dans `assets/js/config.js` avec l’URL HTTPS fournie par Smoobu. Le lien est alors activé ; aucune requête Smoobu ni cookie tiers n’est chargé sur l’accueil. Pour le moment, un texte d’attente est affiché. Ce premier lot prépare un lien vers le moteur, pas un calendrier intégré : un widget nécessite son code officiel, ses identifiants publics et une adaptation ciblée de la CSP. Ne jamais mettre une clé API privée dans le navigateur.

## Guides depuis Notion

Le contenu Notion n’a pas encore été fourni ni importé. Workflow prévu sans backend : exporter la page Notion validée, puis reporter son contenu sémantique dans le `index.html` du guide concerné et versionner avec Git. Conserver le cadre du site et les liens relatifs ; ne pas publier l’export brut ou ses scripts. Les modifications Notion ne sont pas automatiquement synchronisées.

Encoder les URL suivantes dans les futurs QR codes, sans lien direct vers Notion :

- https://escale-mayenne.fr/guides/la-bicyclette/
- https://escale-mayenne.fr/guides/en-roue-libre/

Ces chemins doivent rester permanents, indépendamment du contenu ou de la source Notion. Les guides portent `noindex` et un en-tête `X-Robots-Tag`, mais sont publics : cela ne constitue pas une protection d’accès. Ne pas y publier de codes d’entrée confidentiels.

## Contenu et publication

Seuls les noms des logements et la ville sont confirmés. Les visuels sont des compositions typographiques abstraites, pas des représentations des logements. Restent à fournir : photos, descriptions, capacité, équipements, conditions, URL Smoobu, pages Notion et coordonnées légales de l’exploitant.

Les pages appartements sont provisoirement `noindex` et absentes du sitemap. Après validation de leurs contenus, activer leur indexation et ajouter leurs URL dans `sitemap.xml`. Les guides restent exclus. Ajouter les mentions légales et les informations de confidentialité selon les services réellement utilisés avant lancement public.

Polices : Manrope et Inter chargées via Google Fonts avec `display=swap`, polices système de secours. Pour supprimer ces requêtes tierces, prévoir les fichiers WOFF2 sous licence et les auto-héberger.

Accessibilité : navigation sans JavaScript, lien d’évitement, titres hiérarchisés, focus visible, mouvements réduits et mise en page responsive. Aucun audit WCAG complet ou score Lighthouse n’est revendiqué.
