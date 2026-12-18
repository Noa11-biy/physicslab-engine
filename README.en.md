<p align="center">
  <img src="images/logo.png" alt="PhysicsLab Engine logo" width="112">
</p>

<h1 align="center">PhysicsLab Engine</h1>

<p align="center">
  Simulate physics in 3D, with measurements to back it up:<br>
  a scene editor and its calculation engine, for Windows.
</p>

<p align="center">
  <a href="../../releases/latest"><img src="https://img.shields.io/github/v/release/Noa11-biy/physicslab-engine?label=version" alt="Latest release"></a>
  <img src="https://img.shields.io/badge/Windows-10%20%7C%2011-0078D4" alt="Windows 10 and 11">
  <img src="https://img.shields.io/badge/price-free-2ea44f" alt="Free">
  <a href="LICENSE.txt"><img src="https://img.shields.io/badge/license-proprietary-lightgrey" alt="License"></a>
</p>

<p align="center">
  <b><a href="../../releases/latest">Download</a></b> ·
  <a href="#getting-started">Getting started</a> ·
  <a href="RELEASE-NOTES-1.2.1.md">Release notes</a> ·
  <a href="https://noa11-biy.github.io/physicslab-engine/bug-en.html">Report a bug</a> ·
  <a href="README.md">Français</a>
</p>

![The home screen and its tutorials](images/en/home.png)

## Features

- **Scene editor**: shapes, object hierarchy and joints (spring, rod, ball joint, hinge), with move, rotate and scale tools in a 3D or 2D view.
- **Physics**: rigid bodies and collisions, gravitation, electric and magnetic fields, waves, heat, fluids, plasma and quantum mechanics.
- **Guided tutorials**: each scene compares the measured result with the value the formula gives.
- **Live measurements**: curves are drawn while the scene runs, with a playback speed adjustable from 1/8 to ×8.
- **Scripts** in C#, Lua or block graphs, with a built-in console for testing commands.
- **Export**: a scene can be exported as a standalone program. C# scripts then need .NET on the computer that runs it.
- French and English interface, dark or light theme.

| Interference | Flow | Lua script |
|:---:|:---:|:---:|
| ![Young's slits](images/en/waves.png) | ![Wake behind a cylinder](images/en/fluid.png) | ![Script editor](images/en/script.png) |

## Installation

Files are in the [latest release](../../releases/latest).

| File | Use |
|---|---|
| `PhysicsLabEngine-x.y.z-setup.exe` | Installs on your computer, no administrator rights needed |
| `PhysicsLabEngine-x.y.z-portable.zip` | No installation: unzip and run `PhysicsLabEngine.exe` |

The application is not signed, so Windows may show "Windows protected your PC".
After checking the file's hash, choose **More info**, then **Run anyway**.

```powershell
Get-FileHash .\PhysicsLabEngine-1.2.1-setup.exe -Algorithm SHA256
```

The value must match the one published in `SHA256SUMS.txt`.

## System requirements

| | |
|---|---|
| Operating system | Windows 10 or 11, 64-bit |
| Graphics | Vulkan 1.3 capable, up-to-date driver |
| C# scripts | .NET 10 SDK (optional, also needed by the C# tutorials) |

## Getting started

1. Open the first tutorial from the home screen.
2. Add an object with **Add**, then adjust it in **Details**.
3. Press `Space` to run the simulation and `Esc` to stop it: the scene returns to its initial state.

| Shortcut | Action |
|---|---|
| `W` `E` `R` | Move, rotate, scale |
| `V`, `Shift+V` | Toggle 3D or 2D, front or top |
| `F` | Focus on the selection |
| `+` `-` `Home` | Faster, slower, real time |
| `Ctrl+Z`, `Ctrl+Y` | Undo, redo |
| `F1` | All shortcuts |

## Security

A project you receive may contain C# code, which runs with your user rights. The engine asks for your agreement before running it: only give it to a project whose author you know.
To report a vulnerability, see the [security policy](SECURITY.md).

## License

PhysicsLab Engine is free of charge. Selling or modifying it is not allowed; your scenes and scripts remain yours.
Read the [full terms](LICENSE.txt).
