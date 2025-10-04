
# Installation du moteur de jeu (JavaScript/Node.js)

Ce fichier décrit comment installer et lancer le moteur de jeu généré par l'IA en JavaScript.

## Prérequis
- Windows, Mac ou Linux
- Node.js (https://nodejs.org)
- (Optionnel) Git

## Étapes d'installation
1. Téléchargez le dossier du moteur de jeu.
2. Ouvrez un terminal ou PowerShell.
3. Placez-vous dans le dossier du moteur.
4. Installez les dépendances :
   ```
   npm install
   ```
5. Lancez l'éditeur ou le moteur :
   ```
   node main.js
   ```

## Fonctionnalités incluses
- Éditeur visuel drag and drop
- Système de plugins/extensions
- Scripting intégré
- Support réseau/multijoueur
- Gestion des assets

## Exportation en .exe
1. Installez l'outil pkg :
   ```
   npm install -g pkg
   ```
2. Générez le .exe :
   ```
   pkg main.js --output monjeu.exe
   ```
   Le fichier .exe sera créé dans le dossier courant.

## Support
Pour toute question, contactez l'équipe IA ou consultez la documentation générée.
