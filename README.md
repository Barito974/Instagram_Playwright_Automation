# 🤖 Instagram Playwright Automation

## 🌟 Présentation
Ce projet est un outil d'automatisation robuste (End-to-End) pour Instagram, conçu avec **Playwright**. Il ne s'agit pas d'un simple script de clic basique, mais d'une automatisation dotée d'**intelligence de navigation** :

- 🔐 **Connexion automatisée** à Instagram avec gestion adaptative de la bannière de cookies.
- 🎯 **Ciblage dynamique** : Parcours d'une liste JSON paramétrable d'utilisateurs (`targets`).
- 🧠 **Compréhension intelligente du DOM** : 
  - Détecte l'état d'abonnement (sait cliquer sur "Message" ou trouver le menu "Options" si la discussion directe est masquée).
  - Contourne les difficultés liées aux traductions aléatoires d'Instagram (français/anglais) en ciblant les nœuds du DOM natif React (`contenteditable="true"`).
- 📸 **Auto-documentation des échecs** : Sauvegarde intelligemment une copie statique HTML du DOM en cas de modification de l'interface par Meta, permettant un débogage ultra-rapide sans rouler la tête sur le clavier.
- 🚀 **Prêt pour l'intégration continue** : Fonctionne parfaitement en mode Headless (invisible) en tâche de fond.

*(Prochaine étape prévue : Intégration d'un pont Telnet pour chatter sur Instagram en direct depuis son Terminal de Commandes Linux/Windows)*

## Prerequisites
Before running the test, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v16 or later recommended)
- [Playwright](https://playwright.dev/)

## Setup
1. Clone this repository:
   ```sh
   git clone https://github.com/Barito974/Instagram_Playwright_Automation
   cd Instagram_Playwright_Automation
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Install Playwright browsers:
   ```sh
   npx playwright install
   ```

## Configuration
The application URL and test credentials are loaded dynamically from the Playwright config and JSON test data file. Ensure the following setup:
- `APPLICATION_URL` is fetched from `playwright.config.ts`.
- `EMAIL` and `PASSWORD` are read from `testdata.json`.

Example `testdata.json`:
```json
{
  "email": "your-email@example.com",
  "password": "your-password"
}
```

Don't forget to set up an instagram account for these tests, as it'll require a valid account to log in at. Furthermore, you can configurite all this in the `playwright.config.ts` file.

### Fragments
Fragments are required if we have different configurations for development, production, and staging environments. This ensures that different `APPLICATION_URL` and API endpoints are correctly set up based on the environment.

## Running the Test
Execute the test using one of the following commands:
```sh
# Run tests in headed mode and generate report
npm run test

# Run tests in headless mode and generate report
npm run headless-test

# Run tests in Playwright UI for debugging
npm run debug-test-dev
```

## Test Flow
The test follows these steps:

### 1. Login to Instagram
- Navigates to Instagram.
- Logs in using provided credentials.

### 2. Search for a User
- Searches for a user from the landing page.

### 3. Click on the Message Button
- Navigates to the user's account page.
- Clicks on the message button.

### 4. Validate the Username
- Ensures the correct user is selected in the message page.

### 5. Send a Message
- Enters and sends a message to the selected user.

## Test Case
The detailed test case is documented in a Google Spreadsheet. You can access it here:
[Instagram E2E Test Case](https://docs.google.com/spreadsheets/d/1IuN880tinX60OjQdC9Sb_5DeeYhz6hkIHEPZ0DiYBmE/edit?usp=sharing)

## File Structure
```
├── pages/
│   ├── landing.page.ts
│   ├── account.page.ts
│   ├── message.page.ts
│   ├── login.page.ts
├── constants/
│   ├── app.constant.ts
├── testdata/
│   ├── testdata.json
├── tests/
│   ├── instagram.test.ts
├── package.json
├── playwright.config.ts
└── README.md
```

## Reporting
To generate a Playwright report after execution:
```sh
npx playwright show-report
```

## Fixing apps
Il semble que certains modules ne soient pas à jours et présentes des failles.
Il suffit d'éxécuter la commande :

'''sh
npm audit --fix
'''

## Sources
This project has been updated, from this (repository)[https://github.com/Beardo-cs/Instagram_Playwright_Automation], which was an old github project made by (Beardo-CS)[https://github.com/Beardo-cs/], an indian engineer.
I prefer to mention that I began from his work, as I wanted to be able to test playwright directly :)
