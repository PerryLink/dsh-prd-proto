<div align="center">

# dsh-prd-proto

**Plugin de maquettes filaires interactives basse fidélité et d'audit de plan de marquage pour DeepSeek Harness : analyse les flux PRD en Markdown, génère un wireframe HTML autonome sans CDN à 4 états avec inspecteur de tracking, et audite de manière déterministe les contrôles non marqués et événements orphelins.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | **Français** | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.3` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-prd-proto` (ID Cordis `perrylink-prd-proto`) extrait écrans, contrôles et transitions depuis des PRD Markdown, génère un wireframe HTML autonome hors ligne (Web / Mini-Program / Mobile App, 4 états et inspecteur de marquage) et identifie de façon déterministe `uninstrumented_controls` et `orphan_events`.

## Démarrage rapide

1. Installez le plugin dans votre espace de travail DSH :

```bash
dsh plugin --profile <name> add dsh-prd-proto
```

2. Vérifiez que `perrylink-prd-proto` est monté dans votre profil :

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-prd-proto'
```

3. Premier essai :

> Analyse les écrans et boutons de `./docs/checkout-prd.md`, génère un wireframe App HTML autonome avec 4 états et mode inspecteur de tracking, puis crée la table de marquage et audite les oublis.

Pour désinstaller : `dsh plugin --profile <name> remove dsh-prd-proto`.

## Capacités clés

- **Analyse structurée des flux PRD** : Extrait écrans, boutons, formulaires, listes et transitions depuis Markdown.
- **Wireframe 4 états + inspecteur de tracking** : Bascule Normal, Vide, Chargement, Erreur et affiche au clic l'événement et ses propriétés.
- **Multi-viewports** : Web, Mini-Program et Mobile App hors ligne sans pilote de navigateur ni plugin Figma.
- **Audit déterministe des écarts** : Compare contrôles et spécification de marquage par différence ensembliste.

## Commandes, outils et interface

Enregistre 4 outils principaux produisant des wireframes HTML hors ligne :

| Outil | Risque | Rôle |
| :--- | :--- | :--- |
| `prd_parse_flows` | R0 (lecture seule) | Extrait écrans, contrôles interactifs et transitions depuis un PRD Markdown |
| `prd_render_wireframe` | R1 (écriture locale) | Génère un wireframe HTML autonome sans CDN à 4 états avec inspecteur |
| `prd_generate_tracking_spec` | R0 (lecture seule) | Génère la table normalisée des événements et paramètres de tracking |
| `prd_audit_tracking_gaps` | R0 (lecture seule) | Signale de manière déterministe `uninstrumented_controls` et `orphan_events` |

## Configuration

Aucune clé de configuration supplémentaire n'est requise. Le montage est géré automatiquement par `cordis.patch.yml` :

```yaml
- insert:
    - id: perrylink-prd-proto
      name: 'dsh-prd-proto'
```

## Limites de sécurité et compatibilité

- **Double axe de confidentialité** : Isolation `Plugin Local-Only` (HTML généré sans CDN externe) ; frontière de bout en bout `Egress: Unknown (Host-Managed)`.
- **Portée** : Maquettes basse fidélité pour revue, ne remplace pas Figma haute fidélité ; convertissez `.docx` via `dsh-ingest` au préalable.
- **Compatibilité** : DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` ; Node.js `^24.22.3 || >=26.13.1` ; zéro dépendance native.

## Développement et licence

```bash
pnpm install
pnpm run check
```

Distribué sous licence [Apache-2.0](LICENSE).
