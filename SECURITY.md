# Sécurité / Security

## Signaler une faille

N'ouvre pas d'issue publique. Sur la page GitHub de téléchargement, onglet **Security**, bouton **Report a vulnerability** :
le rapport reste privé. Indique la version, ce qu'il faut faire pour reproduire, et le fichier piégé s'il y en a un.

## Vérifier le téléchargement

Compare l'empreinte du fichier reçu à celle de `SHA256SUMS.txt`, publiée avec chaque version :

```powershell
Get-FileHash .\PhysicsLabEngine-1.0.0-setup.exe -Algorithm SHA256
```

## À savoir

Un projet peut contenir du code C#. Le moteur ne l'exécute qu'après ton accord (« Faire confiance à ce projet ? »),
et ce code a alors **tous tes droits**. N'accepte que si tu sais d'où vient le projet.

## Reporting a vulnerability

Do not open a public issue. On the GitHub download page, open the **Security** tab and use **Report a vulnerability**:
the report stays private. Give the version, the steps to reproduce, and the offending file if any.

A project may contain C# code. The engine runs it only after you trust the project, and it then has **all your rights**.
