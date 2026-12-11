# D&D 2024 — Cleric Domains

[Español](README.md) | **English**

![Foundry VTT verified](https://img.shields.io/badge/dynamic/json?url=https://raw.githubusercontent.com/foundryvtt-sinregistrar/dnd5e-2024-cleric-domains/main/module.json&query=%24.compatibility.verified&label=Foundry%20VTT%20verified&color=blue&logo=foundryvirtualtabletop&logoColor=white)
![dnd5e verified](https://img.shields.io/badge/dynamic/json?url=https://raw.githubusercontent.com/foundryvtt-sinregistrar/dnd5e-2024-cleric-domains/main/module.json&query=%24.relationships.systems%5B0%5D.compatibility.verified&label=dnd5e%20verified&color=blue&logo=dungeonsanddragons&logoColor=red)
[![Downloads](https://img.shields.io/github/downloads/foundryvtt-sinregistrar/dnd5e-2024-cleric-domains/total?label=Downloads)](https://github.com/foundryvtt-sinregistrar/dnd5e-2024-cleric-domains/releases)


<p align="center">
  <img src="docs/foundry/assets/banner-cleric-domains.webp" alt="D&D5e Cleric Domains: three classic Cleric domains">
</p>

> Adds the **Knowledge**, **Nature**, and **Tempest** Cleric domains from the 2014 *Player's Handbook* to the **2024** Cleric progression.

## Status

Version **1.14.2** was verified with Foundry VTT **14.371**, dnd5e **6.1.2**, and Player’s Handbook 2024 **3.0.0**.

## Requirements

- Foundry VTT 14.367 or newer.
- The dnd5e system 6.0.3 or newer.
- The official *Dungeons & Dragons Player's Handbook* (PHB 2024) module, version 2.2.0 or newer.

## Installation

Install from Foundry's Add-on Modules browser using this manifest:

```text
https://github.com/foundryvtt-sinregistrar/dnd5e-2024-cleric-domains/releases/latest/download/module.json
```

Enable the module alongside dnd5e and PHB 2024 in the relevant world.

## Activation and use

The native **D&D 2024 - Cleric Domains** compendium contains 19 documents in three folders. Drag a domain and its features to a Cleric as you would any other dnd5e compendium content.

| Domain | Level 3 | Level 6 | Level 10 | Level 14 |
| --- | --- | --- | --- | --- |
| Knowledge Domain | Blessings of Knowledge, Knowledge of the Ages | Read Thoughts | Potent Spellcasting | Visions of the Past |
| Nature Domain | Acolyte of Nature, Charm Animals and Plants | Dampen Elements | Divine Strike | Master of Nature |
| Tempest Domain | Bonus Proficiencies, Wrath of the Storm, Destructive Wrath | Thunderous Strike | Divine Strike | Stormborn |

Features are adapted to subclass levels 3, 6, 10, and 14. Some 2014 options need a Channel Divinity use or manual configuration; each case is documented in that feature's secret DM note.

For the Tempest Domain, choose lightning or thunder when rolling damage for Wrath of the Storm. Use the Stormborn activity for a reminder of when to adjust flying speed on the character sheet.

## Updating

Document IDs, UUIDs, and automation identifiers remain stable. Imported actor copies are not synchronized automatically; consult the current compendium when incorporating later changes.

## Included content

- Knowledge domain.
- Nature domain.
- Tempest domain.
- Optional automation and safe target checks for complex features.

## Limitations

Not every 2014 subclass capability can be automated without user input. DM notes identify the required manual actions.

## Support and contributions

Report or follow issues in the [module repository](https://github.com/foundryvtt-sinregistrar/dnd5e-2024-cleric-domains/issues).

## Development

The stable-ID and translation contract is documented in [LOCALIZATION.md](LOCALIZATION.md). The Babele Spanish translation is distributed as the separate `translate-dnd5e-cleric-domains-2024-es` module.

## Screenshots

The three domains included in the module:

![Knowledge, Nature, and Tempest Domains](docs/foundry/assets/three-cleric-domains.png)

Choosing a Cleric domain when the character reaches level 3, with the base compendium in English:

![Level 3 Cleric domain selector in English](docs/foundry/assets/screenshots/Cleric-level3-choise-school-en.png)

With the [Cleric Domains Spanish Translation](https://github.com/foundryvtt-sinregistrar/translate-dnd5e-cleric-domains-2024-es) module and Babele enabled, the same selector is displayed in Spanish:

[![Level 3 Cleric domain selector in Spanish](docs/foundry/assets/screenshots/Cleric-level3-choise-school-es.png)](https://github.com/foundryvtt-sinregistrar/translate-dnd5e-cleric-domains-2024-es)

## License and credits

See [LICENSE](LICENSE) and [CHANGELOG.md](CHANGELOG.md).
