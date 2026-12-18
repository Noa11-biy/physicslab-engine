# Sécurité / Security

## Signaler une faille

N'ouvrez pas d'issue publique. Sur la page GitHub de téléchargement, onglet **Security**, bouton **Report a vulnerability** :
le rapport reste privé. Indiquez la version, les étapes pour reproduire et, le cas échéant, le fichier en cause.

## Vérifier le téléchargement

Comparez l'empreinte du fichier reçu à celle de `SHA256SUMS.txt`, publiée avec chaque version :

```powershell
Get-FileHash .\PhysicsLabEngine-1.2.1-setup.exe -Algorithm SHA256
```

## À savoir

Un projet reçu peut contenir du code C#, qui s'exécute avec **vos droits d'utilisateur**. Le moteur demande votre accord avant de le lancer (« Faire confiance à ce projet ? ») : ne l'accordez qu'à un projet dont vous connaissez l'auteur.

## Reporting a vulnerability

Do not open a public issue. On the GitHub download page, open the **Security** tab and use **Report a vulnerability**:
the report stays private. Give the version, the steps to reproduce, and the offending file if any.

A project you receive may contain C# code, which runs with **your user rights**. The engine asks for your agreement before running it: only give it to a project whose author you know.
