# Instagram Playwright Automation - Guide d'Utilisation (UsageGuide)

Bienvenue dans le projet **Instagram Playwright Automation** ! Ce document explique le fonctionnement du code actuel, ce qu'il permet de faire, et propose des pistes pour l'améliorer et ajouter de nouvelles fonctionnalités.

---

## 🚀 1. Comment fonctionne le code actuel ?

Le projet repose sur le modèle de conception **Page Object Model (POM)**. Ce modèle permet de séparer la logique des tests de la structure des pages web (locators, actions). Cela rend le projet plus lisible, maintenable et réutilisable.

### Structure des fichiers principaux
- **`src/pages/`** : Contient les différentes pages ou vues de l'application Instagram.
  - **`login.page.ts`** : Gère la navigation vers Instagram et la connexion. C'est ici que le refus des cookies (`Decline optional cookies` ou `Decline All Cookies`) a été implémenté pour pouvoir accéder au formulaire de connexion sereinement.
  - **`landing.page.ts`** : Page d'accueil une fois connecté. Gère la recherche d'un utilisateur (`SearchUser`).
  - **`account.page.ts`** : Page de profil d'un utilisateur cible pour pouvoir interagir (cliquer sur "Message").
  - **`message.page.ts`** : Gère l'envoi du message privé et la validation du destinataire.
- **`src/tests/instagram.spec.ts`** : Le fichier de test principal. Il instancie les Pages, et effectue le scénario de test étape par étape (`test.step`).

---

## 🎯 2. Que permet-il de faire ?

À ce stade, le projet effectue de bout-en-bout le scénario (End-to-End ou E2E) suivant :
1. **Ouvrir Instagram** et refuser automatiquement la bannière des cookies pour accéder aux champs d'identification.
2. **Se connecter** en utilisant des identifiants (récupérés ailleurs, typiquement depuis un fichier de constantes ou des variables d'environnement).
3. **Rechercher un profil spécifique** en cliquant sur le bouton de recherche et en tapant le nom d'utilisateur (exemple : `theexotic_h_`).
4. **Aller sur la page de ce profil** puis cliquer sur le bouton "Message".
5. **Vérifier** que le nom d'utilisateur correspond dans la fenêtre de chat.
6. **Écrire et envoyer** un message.

L'objectif est de vérifier l'intégrité de bout-en-bout du processus de communication d'Instagram avec un profil précis.

---

## 🛠️ 3. Comment améliorer le code et définir de nouvelles fonctions ?

### Amélioration des Sélecteurs (Locators)
Le code actuel utilise parfois des chemins XPath absolus ou liés à des textes durs (ex: `//*[@name="username"]` ou `//*[text()='theexotic_h_']`). 
**Comment améliorer :** 
- Utilisez les sélecteurs recommandés par Playwright orientés sur l'accessibilité : `page.getByRole()`, `page.getByPlaceholder()`, ou `page.getByLabel()`.
- Exemple dans `login.page.ts` : `await this.page.getByLabel('Password').fill(password);` au lieu de `//*[@name="password"]`.

### Gestion Globale des Données (Data-Driven Testing)
Actuellement, certaines données comme le nom d'utilisateur (`theexotic_h_`) sont écrites "en dur" (hardcodées) dans les fichiers de page :
**Comment améliorer :**
- Passez ces données en paramètres de vos méthodes (ex: `async SearchUser(username: string)`).
- Lisez les valeurs cibles depuis le fichier `src/tests/resources/testdata.json`.

### Gérer la robustesse du chargement des éléments
L'UI d'Instagram peut être lente ou modifier ses éléments dynamiquement (A/B testing).
**Comment améliorer :**
- Utilisez `waitFor()` ou `.isVisible()` avant les clics sensibles. C'est ce qui a été fait pour le bouton des Cookies.

### Définir de Nouvelles Fonctions (Idées)
Vous pouvez étendre votre page object model pour automatiser d'autres parcours sur Instagram :
- **Liker les derniers posts** : 
  - Créez des méthodes dans `account.page.ts` : `async clickFirstPost()`, puis une méthode pour chercher le bouton en forme de cœur et cliquer dessus.
- **Suivre / Se désabonner** : 
  - Vérifiez si le bouton "Follow" ou "Following" est présent, puis cliquez dessus.
  - Exemple : `await this.page.getByRole('button', { name: 'Follow' }).click();`
- **Scraper des données** : 
  - Récupérer les nombres d'abonnés, abonnements et la description de profil (la 'Bio'). 
  - Ex : `async getFollowersCount() { return this.page.locator('...').innerText(); }`

### Intégration Continue / Actions
Afin que ce code Playwright soit utile sur le long terme sans intervention locale, ajoutez l'exécution de ces tests via **GitHub Actions** en utilisant la commande `npm run headless-test`.
