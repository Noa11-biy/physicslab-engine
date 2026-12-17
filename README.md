<p align="center">
  <img src="images/logo.png" alt="Logo de PhysicsLab Engine" width="112">
</p>

<h1 align="center">PhysicsLab Engine</h1>

<p align="center">
  Éditeur et moteur de simulation physique en 3D pour Windows.<br>
  Construisez une scène, lancez-la, mesurez ce qui se passe.
</p>

<p align="center">
  <a href="../../releases/latest"><img src="https://img.shields.io/github/v/release/Noa11-biy/physicslab-engine?label=version" alt="Dernière version"></a>
  <img src="https://img.shields.io/badge/Windows-10%20%7C%2011-0078D4" alt="Windows 10 et 11">
  <img src="https://img.shields.io/badge/prix-gratuit-2ea44f" alt="Gratuit">
  <a href="LICENSE.txt"><img src="https://img.shields.io/badge/licence-propri%C3%A9taire-lightgrey" alt="Licence"></a>
</p>

<p align="center">
  <b><a href="../../releases/latest">Télécharger</a></b> ·
  <a href="#premiers-pas">Premiers pas</a> ·
  <a href="RELEASE-NOTES-1.0.2.md">Notes de version</a> ·
  <a href="https://noa11-biy.github.io/physicslab-engine/bug.html">Signaler un bug</a> ·
  <a href="README.en.md">English</a>
</p>

![L'écran d'accueil et ses tutoriels](images/home.png)

## Fonctionnalités

- **Éditeur de scène** : formes, hiérarchie, liaisons, champs, gizmos, vues 3D et 2D.
- **Simulation** : collisions, ressorts et charnières, gravitation, charges, ondes, chaleur, fluides, plasma, quantique.
- **Mesure** : courbes en direct pendant la lecture, vitesse de simulation réglable.
- **Scripts** : comportements en C#, en Lua ou en graphes de blocs, avec console intégrée.
- **Export** : une scène devient un programme autonome.
- **Tutoriels guidés**, qui confrontent chacun une mesure à sa formule.
- **Tableau périodique** interactif, interface en français ou en anglais, thème sombre ou clair.

| Interférences | Écoulement | Tableau périodique |
|:---:|:---:|:---:|
| ![Fentes de Young](images/waves.png) | ![Sillage derrière un cylindre](images/fluid.png) | ![Fiche du fer](images/table.png) |

## Installation

Les fichiers se trouvent dans la [dernière version](../../releases/latest).

| Fichier | Usage |
|---|---|
| `PhysicsLabEngine-x.y.z-setup.exe` | Installation sur le poste, sans droits administrateur |
| `PhysicsLabEngine-x.y.z-portable.zip` | Sans installation : décompressez l'archive et lancez `PhysicsLabEngine.exe` |

L'application n'étant pas signée, Windows peut afficher « Windows a protégé votre ordinateur ».
Après avoir vérifié l'empreinte du fichier, choisissez **Informations complémentaires**, puis **Exécuter quand même**.

```powershell
Get-FileHash .\PhysicsLabEngine-1.0.2-setup.exe -Algorithm SHA256
```

La valeur doit correspondre à celle publiée dans `SHA256SUMS.txt`.

## Configuration requise

| | |
|---|---|
| Système | Windows 10 ou 11, 64 bits |
| Carte graphique | Compatible Vulkan 1.3, pilote à jour |
| Scripts C# | SDK .NET 10 (facultatif, également requis par les tutoriels en C#) |

## Premiers pas

1. Ouvrez le tutoriel **Poser et lancer** depuis l'écran d'accueil.
2. Ajoutez un objet avec **Ajouter**, puis réglez-le dans **Détails**.
3. Lancez la simulation avec `Espace` et arrêtez-la avec `Échap` : la scène revient à son état initial.

| Raccourci | Action |
|---|---|
| `W` `E` `R` | Déplacer, tourner, redimensionner |
| `V`, `Maj+V` | Basculer 3D ou 2D, face ou dessus |
| `F` | Centrer la vue sur la sélection |
| `+` `-` `Origine` | Accélérer, ralentir, temps réel |
| `Ctrl+Z`, `Ctrl+Y` | Annuler, rétablir |
| `F1` | Afficher tous les raccourcis |

## Sécurité

Un projet peut contenir du code C#. L'application ne l'exécute qu'après votre accord, et ce code dispose alors des mêmes droits que vous.
N'accordez votre confiance qu'aux projets dont vous connaissez l'origine. Pour signaler une faille, consultez la [politique de sécurité](SECURITY.md).

## Licence

PhysicsLab Engine est gratuit. Sa revente et sa modification ne sont pas autorisées ; vos scènes et vos scripts restent les vôtres.
Consultez les [conditions complètes](LICENSE.txt).
