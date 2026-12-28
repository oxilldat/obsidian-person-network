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
  <a href="#演示">演示</a> · <a href="#快速上手入门">快速上手：入门</a> · <a href="#快速上手进阶">快速上手：进阶</a> · <a href="#支持">支持</a> · <a href="LICENSE">MIT 许可证</a>
</p>

Person Network 根据笔记属性绘制人物关系图。点击图中的人物即可打开对应笔记。

## 演示

<p align="center"><img src="docs/readme/demo.gif" alt="打开人物关系图、查找 Maya 并打开 Leo 的笔记" width="100%"></p>
<p align="center"><em>打开人物关系图、查找 Maya 并打开 Leo 的笔记</em></p>

## 快速上手：入门

### 1. 安装 Person Network

在 Obsidian 中打开**设置 → 第三方插件 → 浏览**。

搜索 Person Network，然后选择**安装**和**启用**。

### 2. 创建三篇笔记

创建名为 `Maya Chen`、`Leo Park` 和 `Nora Vale` 的笔记。在源码模式下，将对应的属性块连同 `---` 分隔线一起粘贴到每篇笔记的最开头。示例中的姓名和公司均为虚构。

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

![含分组属性的人物笔记](docs/readme/01-person-properties-groups.png)

### 3. 筛选关系图并打开笔记

1. 打开命令面板，运行 **Open person network**。图中应出现三个人，以及连接 Maya 和 Leo 的线。如果连线没有显示，点击齿轮，在 **Display** 中开启关系连线。
2. 在桌面端，将鼠标移到 Maya 上，突出显示她与 Leo 的关系。打开齿轮面板中的 **Filters**，搜索 `Maya`。此时只会显示 Maya 的卡片。清空搜索后，Leo 会重新出现。接着点击齿轮关闭面板。
3. 点击 Leo 的卡片，Obsidian 会打开 `Leo Park` 笔记。

![打开筛选面板的 Person Network 关系图](docs/readme/02-graph-filters.png)

## 快速上手：进阶

### 笔记属性

| 属性 | 值 |
| --- | --- |
| `tags` | 添加 `person`，让笔记出现在图中。 |
| `name` | 卡片上的姓名。留空时使用文件名。 |
| `photo` | 仓库内的图片路径，例如 `Attachments/maya.jpg`。 |
| `relation` | 在插件设置中定义的角色名称，例如 `friend`。 |
| `company` | 显示在姓名下方的公司名称。 |
| `potential_contacts` | 姓名或内部链接列表。 |
| `layers` | 分组 ID 列表，例如 `[family, project-alpha]`。 |

可以在 Person Network 设置中修改识别标签和属性名。`company` 是固定属性名。例如，将姓名属性设为 `full_name` 后，`full_name: Maya Chen` 就会成为卡片上的姓名。可以在 **Exclude paths** 中输入以逗号分隔的文件夹或文件路径，以便在图中排除它们。

### 角色、公司与布局

角色决定卡片边框的颜色和样式。位置分值为 1 到 10。在 **Orbit**（轨道）中，分值越高，人物越靠近中心。未知角色使用默认样式并触发提示。图中也会提示重复姓名。

在 **Orbit** 中，可在插件设置里选择自己的笔记，将它放在中心。如果未选笔记，可以在插件设置中指定中心节点的标签。同一轨道上的同事会排列在相近的位置。可以在 **Display** 中暂停旋转。

在 **Space**（空间）中，卡片自由排列，自己的笔记也是一个普通节点。可以在显示面板中调整布局中的作用力。将鼠标移到人物上可突出显示其关系，移到公司名上可突出显示同事。按住 `Shift` 可隐藏浮动提示。

### 分组与欧拉图

在插件设置中创建分组，填写名称、唯一 ID、颜色和优先级。若分组 ID 为 `project-alpha`，给成员添加 `layers: [project-alpha]` 即可。填写两个 ID 时，人物同时属于两个组，在 **Space** 中会出现在交集里。一个分组只有一位可见成员时，分组仍列在面板里，图中不会画出圆圈。

在分组面板中，点击眼睛图标可隐藏圆圈，点击人物图标可隐藏成员。独立关系图与所有 Bases 视图共用分组定义和可见性。两种布局下都可以在插件设置中编辑分组。

### 筛选、导航与导出

在 **Filters** 中搜索人物，或按笔记属性添加条件。例如，让 `company` 等于 `Northstar`，同时让 `relation` 等于 `colleague`。匹配全部条件会显示 Northstar 的同事，匹配任一条件会显示至少满足一项的人。

在 **Display** 中切换布局、显示或隐藏连线及潜在联系人，并调整卡片大小和线条粗细。在桌面端，滚动鼠标滚轮可缩放，拖动空白处可平移，双击空白处可将图缩放至窗口大小。关系图会记住筛选条件、缩放比例、视图位置和显示选项。使用 PNG 导出可将当前关系图保存为图片。

![空间布局中的共享分组与当前筛选条件](docs/readme/03-space-groups-filter.png)

### 联系人和照片

联系人列表支持姓名、笔记别名，以及 `[[People/Leo Park|Leo]]` 这样的内部链接。找到对应人物时会建立关系。找不到时，开启潜在联系人显示后，就会看到该条目。点击潜在联系人即可按插件设置中的文件夹和模板创建笔记。模板中的 `{{name}}` 会替换为联系人姓名。

在桌面端右键点击卡片，选择 **Edit photo crop**。在方框内移动和缩放照片。裁剪参数保存在插件设置中，原图保持原样。轨道中心的卡片同样可以调整。

### Bases

启用核心插件 **Bases**，打开一个数据库并添加 **Person Network** 视图。Bases 的筛选条件决定哪些笔记进入视图。在视图选项中映射姓名、照片、角色和联系人属性，再按需调整关系连线、潜在联系人及连线距离。每个 Bases 视图有独立的筛选条件和选项，分组是共享的。在插件设置中切换 Bases 集成后，重新加载插件或 Obsidian。

![Bases 中的 Person Network 视图](docs/readme/04-bases-view.png)

Person Network 可在桌面端和移动端本地使用。插件界面支持英语和俄语，无需账号，也不收集遥测数据。

## 支持

[GitHub Issues](https://github.com/oxilldat/obsidian-person-network/issues) · [Telegram](https://t.me/oxilldat) · [Boosty](https://boosty.to/oxilldat) · [YouTube](https://www.youtube.com/@oxilldat)
