# PhysicsLab Engine

Un éditeur et moteur de physique pour voir et manipuler les phénomènes en 3D, du collège à l'université.
Gratuit, en français et en anglais.

![Écran d'accueil : les tutoriels rangés par domaine](images/home.png)

| Fentes de Young | Sillage derrière un cylindre | Tableau périodique |
|---|---|---|
| ![Interférences](images/waves.png) | ![Allée de tourbillons](images/fluid.png) | ![Atome de fer](images/table.png) |

- 34 tutoriels guidés : mécanique, ondes, thermodynamique, électrodynamique, fluides, plasma, quantique, relativité.
- Un éditeur de scène : formes, liaisons, champs, gizmos, lecture et pause, courbes.
- Des comportements en C#, Lua ou graphes de blocs, et l'export d'une scène en programme autonome.

## Télécharger

Dans [Releases](../../releases/latest), choisis :

| Fichier | Pour quoi |
|---|---|
| `PhysicsLabEngine-1.0.0-setup.exe` | **installer** sur ton PC (sans droits administrateur) |
| `PhysicsLabEngine-1.0.0-portable.zip` | **sans installation** : décompresse n'importe où (clé USB comprise) et lance `PhysicsLabEngine.exe` |

Le programme n'est pas signé : Windows peut afficher « Windows a protégé votre ordinateur ».
Vérifie l'empreinte ci-dessous, puis « Informations complémentaires », « Exécuter quand même ».

```powershell
Get-FileHash .\PhysicsLabEngine-1.0.0-setup.exe -Algorithm SHA256
```

Le résultat doit être identique à la ligne correspondante de `SHA256SUMS.txt`.

## Premiers pas

1. Au lancement, l'accueil propose les tutoriels : commence par « Poser et lancer ».
2. **Ajouter** pose un objet, **Détails** règle sa masse, sa vitesse et son matériau.
3. **Espace** lance la simulation ou la met en pause, **Échap** l'arrête et remet la scène comme avant.

| Touches | Effet |
|---|---|
| `W` `E` `R` | déplacer, tourner, redimensionner |
| `V`, `Maj+V` | 3D ou 2D, vue de face ou de dessus |
| `F` | centrer sur la sélection |
| `+` `-` `Origine` | plus vite, moins vite, temps réel |
| `Ctrl+Z`, `Ctrl+Y` | annuler, rétablir |
| `F1` | tous les raccourcis |

La langue et le thème se changent dans **Préférences**.

## Configuration requise

- Windows 10 ou 11, 64 bits.
- Une carte graphique compatible **Vulkan 1.3**, pilote à jour.
- Seulement pour les scripts **C#** (et les tutoriels qui en utilisent) : le **SDK .NET 10**.

## Sécurité

Un projet reçu peut contenir du code C#. Le moteur ne l'exécute qu'après ton accord, et ce code a alors tous tes droits :
n'accepte que si tu sais d'où vient le projet. Pour signaler une faille : voir [SECURITY.md](SECURITY.md).

## Licence

Gratuit, sans revente : voir [LICENSE.txt](LICENSE.txt). Ce que tu crées avec le moteur reste à toi.

---

## English

A 3D physics editor and engine to see and play with phenomena, from secondary school to university. Free, in French and English.

Get the installer (`-setup.exe`, no administrator rights) or the portable zip from [Releases](../../releases/latest).
The program is not signed, so Windows SmartScreen may warn you: check the SHA-256 against `SHA256SUMS.txt` first.

Requires 64-bit Windows 10 or 11 and a Vulkan 1.3 graphics card. C# scripts also need the .NET 10 SDK.

Free of charge, no resale: see [LICENSE.txt](LICENSE.txt).
