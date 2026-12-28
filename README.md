<p align="center">
  <img src="https://img.shields.io/badge/Obsidian-1.10.2%2B-D2495B?logo=obsidian&amp;logoColor=white" alt="Obsidian 1.10.2+">
</p>

<p align="center">
  <img src="docs/readme/cover.png" alt="Person Network for Obsidian" width="100%">
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.ru.md">Русский</a> · <a href="README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <a href="#demo">Demo</a> · <a href="#get-started-beginner">Get started: Beginner</a> · <a href="#get-started-advanced">Get started: Advanced</a> · <a href="#support">Support</a> · <a href="LICENSE">MIT License</a>
</p>

Person Network builds a relationship graph from note properties. Click a person in the graph to open their note.

## Demo

<p align="center"><img src="docs/readme/demo.gif" alt="Open the network, find Maya and open the note for Leo" width="100%"></p>
<p align="center"><em>Open the network, find Maya and open the note for Leo</em></p>

## Get started: Beginner

### 1. Install Person Network

In Obsidian, open **Settings → Community plugins → Browse**.

Search for Person Network, then select **Install** and **Enable**.

### 2. Create three notes

Create the notes `Maya Chen`, `Leo Park`, and `Nora Vale`. In Source mode, paste the matching block, including the `---` delimiters, at the very top of each note. Names and the company in this example are fictional.

`Maya Chen`

```yaml
---
tags: [person]
relation: friend
company: Northstar
potential_contacts:
  - "[[Leo Park]]"
---
```

`Leo Park`

```yaml
---
tags: [person]
relation: colleague
company: Northstar
---
```

`Nora Vale`

```yaml
---
tags: [person]
relation: friend
---
```

![Person note properties with group membership](docs/readme/01-person-properties-groups.png)

### 3. Filter the graph and open a note

1. Open the command palette and run **Open person network**. The graph should show three people and a line between Maya and Leo. If the line is hidden, open the gear panel and enable relationship lines under **Display**.
2. On desktop, hover over Maya to see her connection to Leo. In the gear panel, open **Filters** and search for `Maya`. Only Maya’s card should remain. Clear the search to see Leo again, then close the gear panel.
3. Click Leo’s card. Obsidian opens the `Leo Park` note.

![Person Network graph with the Filters panel open](docs/readme/02-graph-filters.png)

## Get started: Advanced

### Note properties

| Property | Value |
| --- | --- |
| `tags` | Include `person` to show the note in the graph. |
| `name` | Display name. Leave it empty to use the file name. |
| `photo` | Path to an image within the vault, such as `Attachments/maya.jpg`. |
| `relation` | Role name from the plugin settings, such as `friend`. |
| `company` | Company name displayed below the person’s name. |
| `potential_contacts` | List of names or wikilinks. |
| `layers` | List of group IDs, such as `[family, project-alpha]`. |

Change the recognition tag and property names in the Person Network settings. The `company` key is fixed. For example, after mapping the name field to `full_name`, use `full_name: Maya Chen` to set the label. Use **Exclude paths** to omit a comma-separated list of folders or files.

### Roles, companies, and layouts

A role sets the card border color and style. Its score runs from 1 to 10. Higher scores place people closer to the center in **Orbit**. An unknown role uses the default appearance and triggers a warning. The graph also flags duplicate names.

In **Orbit**, select your own note in the plugin settings to put it at the center. If no note is selected, set a custom center label in plugin settings. People from the same company occupy nearby positions on the same orbit. You can pause rotation in **Display**.

In **Space**, cards move in a free layout and your own note is a regular node. Use the display controls to adjust the layout forces. Hover over a person to highlight their connections or over a company name to highlight people from that company. Hold `Shift` to hide the tooltip.

### Groups and Euler circles

In the plugin settings, create a group with a name, unique ID, color, and priority. For a group with ID `project-alpha`, add `layers: [project-alpha]` to each member’s properties. With two IDs, a person belongs to both groups and appears in their overlap in **Space**. A group with one visible member stays in the list without drawing a circle.

Use the graph’s groups panel to hide a circle with the eye button or hide its members with the person button. Group definitions and visibility are shared by the standalone graph and Bases views. You can edit group definitions in plugin settings in either layout.

### Filters, navigation, and export

Use **Filters** to search and add conditions on note properties. For example, set `company` to equal `Northstar` and `relation` to equal `colleague`. Match all conditions to show Northstar colleagues, or match any to show anyone who meets either condition.

Use **Display** to switch layouts, toggle relationship lines and potential contacts, and adjust card size and line thickness. On desktop, scroll to zoom, drag empty space to pan, and double-click empty space to fit the graph in the view. The graph remembers filters, zoom, camera position, and display options. Use PNG export to save the current graph as an image.

![Space layout with shared groups and an active filter](docs/readme/03-space-groups-filter.png)

### Contacts and photos

Use a plain name, a wikilink such as `[[People/Leo Park|Leo]]`, or a note alias in the contacts list. A resolved person becomes a connection. An unresolved entry appears as a potential contact when that display option is enabled. Click a potential contact to create a note using the folder and template selected in plugin settings. In the template, `{{name}}` becomes the contact’s name.

On desktop, right-click a card and choose **Edit photo crop**. Move and zoom the photo inside the square. The framing is saved in plugin settings and the source image is preserved. This also works for the center card in **Orbit**.

### Bases

Enable the **Bases** core plugin, open a base, and add a **Person Network** view. Use Bases filters to select the available notes. In that view’s options, map the name, photo, role, and contacts fields, and set relationship lines, potential contacts, and link distance as needed. Each Bases view has its own filters and options and uses the shared groups. If you change the Bases integration toggle in plugin settings, reload the plugin or Obsidian.

![Person Network view in Bases](docs/readme/04-bases-view.png)

The plugin runs locally on desktop and mobile without an account or telemetry. The interface is available in English and Russian.

## Support

[GitHub Issues](https://github.com/oxilldat/obsidian-person-network/issues) · [Telegram](https://t.me/oxilldat) · [Boosty](https://boosty.to/oxilldat) · [YouTube](https://www.youtube.com/@oxilldat)
