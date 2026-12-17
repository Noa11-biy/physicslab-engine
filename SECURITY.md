# Sécurité / Security

## Signaler une faille

N'ouvrez pas d'issue publique. Sur la page GitHub de téléchargement, onglet **Security**, bouton **Report a vulnerability** :
le rapport reste privé. Indiquez la version, les étapes pour reproduire et, le cas échéant, le fichier en cause.

## Vérifier le téléchargement

Comparez l'empreinte du fichier reçu à celle de `SHA256SUMS.txt`, publiée avec chaque version :

```powershell
Get-FileHash .\PhysicsLabEngine-1.1.0-setup.exe -Algorithm SHA256
```

## À savoir

Un projet peut contenir du code C#. L'application ne l'exécute qu'après votre accord (« Faire confiance à ce projet ? »),
et ce code dispose alors des **mêmes droits que vous**. N'acceptez que si vous connaissez l'origine du projet.

## Reporting a vulnerability

Do not open a public issue. On the GitHub download page, open the **Security** tab and use **Report a vulnerability**:
the report stays private. Give the version, the steps to reproduce, and the offending file if any.

A project may contain C# code. The engine runs it only after you trust the project, and it then has **all your rights**.
