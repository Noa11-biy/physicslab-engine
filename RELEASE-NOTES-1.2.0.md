# PhysicsLab Engine 1.2.0

- **Mises à jour** : une fois par jour au plus, le moteur vérifie qu'une nouvelle version existe et le propose. Vous pouvez la reporter.
  Installé avec l'installeur, il la télécharge, vérifie son empreinte SHA-256 puis se relance. Une copie portable renvoie vers le site.
- La recherche contacte GitHub (votre adresse IP et le numéro de version lui sont visibles) et se coupe dans **Préférences**.
  **Aide > Rechercher une mise à jour** la lance à la demande.

---

**Updates**: at most once a day, the engine checks whether a new version exists and offers it. You can postpone it.
When installed with the installer, it downloads it, verifies its SHA-256 checksum and restarts. A portable copy points to the website.
The check contacts GitHub (it sees your IP address and the version number) and can be turned off in **Preferences**.
**Help > Check for updates** runs it on demand.

Deux fichiers : `-setup.exe` (installation sans droits administrateur) et `-portable.zip`. Empreintes dans `SHA256SUMS.txt`.
Vos projets et vos réglages sont conservés lors d'une mise à jour avec l'installeur.

**Limites connues** : l'application n'est pas signée (avertissement de Windows) ; les scripts C# demandent le SDK .NET 10 ;
une carte graphique compatible Vulkan 1.3 est nécessaire. La 1.1.0 ne sait pas se mettre à jour : téléchargez la 1.2.0 une dernière fois à la main.
