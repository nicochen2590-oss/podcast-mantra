# PODCAST MANTRA

**Where Every Voice Becomes Your Mantra.**
**思想所至，世界随之展开。**

An AI-powered podcast knowledge management and discovery platform.

[简体中文](#简体中文) | [English](#english)

- **Live Demo:** https://nicochen2590-oss.github.io/podcast-mantra/
- **GitHub Repository:** https://github.com/nicochen2590-oss/podcast-mantra

---

<a id="简体中文"></a>

## 简体中文

### 01. 项目介绍｜About the Project

PODCAST MANTRA 是一个连接声音与思想的 AI 播客知识管理与探索平台。

在信息丰富的时代，我们每天接触大量播客、视频和线上内容，但有价值的信息往往分散在不同平台，难以统一管理，也很难在需要时重新找到。

MANTRA 希望改变这种状态：将分散的音视频内容转化为可阅读、可搜索、可组织、可持续探索的知识，让有价值的内容不再随着播放结束而消失。

从声音出发，让思想持续生长。

### 02. 目标用户｜Target Users

MANTRA 面向希望通过音视频内容拓展认知、积累知识和提升学习效率的人群。

- **深度播客听众：** 经常收听播客，希望保存有价值的节目、观点和金句，并在需要时快速回顾。
- **终身学习者：** 通过播客、视频和访谈学习商业、人文、科技、社会等不同领域的知识。
- **知识工作者与内容创作者：** 需要收集资料、整理信息、寻找灵感，并建立跨主题的知识联系。
- **学生与研究者：** 希望将音视频内容转化为结构化的学习材料，方便阅读、检索和复习。
- **语言学习者：** 希望通过真实语境中的表达积累语言素材，理解不同文化背景下的观点与表达方式。

### 03. 解决的问题｜Problems Addressed

传统音视频内容消费存在几个常见问题：

| 用户痛点 | MANTRA 的解决思路 |
| --- | --- |
| 内容分散在不同平台，难以统一管理 | 提供集中式内容典藏入口 |
| 长篇音视频内容耗时，难以快速获取重点 | 将节目内容整理为结构化知识阅读材料 |
| 自动转写缺少标点、段落和逻辑 | 优化转写文本的标点、断句与语义组织 |
| 听过的观点难以再次定位 | 通过搜索、时间轴和主题组织快速回访 |
| 不同节目之间缺乏联系 | 通过主题分类和关联内容探索相关知识 |
| 内容只被消费，难以沉淀 | 将音视频转化为可阅读、可检索的知识资源 |

### 04. 核心功能｜Core Features

#### 4.1 Discover｜发现

通过编辑精选、每日一荐、主题探索和最新收录，发现值得深入了解的内容。

- **每日一荐：** 通过随机抽签的方式探索一份推荐内容。
- **编辑精选：** 浏览值得花时间深入了解的节目。
- **主题探索：** 按照不同知识主题发现相关内容。
- **最新收录：** 查看最近加入平台的内容。

#### 4.2 Search｜搜索

提供统一的内容搜索入口，帮助用户定位和探索感兴趣的信息。

支持的检索范围以当前版本已建立索引的内容为准，可围绕节目标题、作者、主题及其他可检索内容展开。

#### 4.3 Library｜内容典藏

集中浏览和管理平台收录的内容。

- 提供环绕、书阵、网格和列表等多种浏览模式。
- 支持通过受支持的播客链接收录内容。
- 按照主题专辑组织内容，方便跨节目浏览。

#### 4.4 Knowledge｜知识洞察

通过主题和关键词观察内容集合中的知识分布，帮助用户发现不同内容之间的潜在联系。

#### 4.5 Podcast Detail｜单集知识页面

每一期内容围绕六个维度进行组织：

- **Knowledge Article｜知识阅读：** 将节目内容整理为更适合阅读的知识文章。
- **Mind Map｜思维导图：** 展示节目主题与观点之间的结构关系。
- **Timeline｜节目时间轴：** 按节目进程组织章节和关键内容。
- **Transcript｜逐字稿：** 提供经过整理的文本内容，方便阅读与检索。
- **Key Insights｜内容精华：** 提炼核心观点、金句和关键主题。
- **Related Content｜关联内容：** 帮助用户发现相关主题下的其他内容。

> 注：不同内容类型和节目可能存在功能支持差异，具体能力以当前线上版本为准。

### 05. 使用说明｜How to Use

#### 在线访问

直接访问：https://nicochen2590-oss.github.io/podcast-mantra/

当前版本采用公开访问模式，访客无需创建个人账号即可浏览网站内容。

**基本使用流程**

1. **进入网站：** 打开 MANTRA 首页，浏览每日一荐、编辑精选和最新收录。
2. **探索内容：** 通过搜索入口或主题专辑寻找感兴趣的节目。
3. **查看单集：** 进入节目详情页，阅读知识文章、查看思维导图、时间轴、逐字稿和精华。
4. **收录内容：** 在内容典藏页面使用链接收录入口，按照页面提示提交受支持的节目链接。
5. **继续探索：** 通过主题和关联内容发现更多相关知识。

#### 本地运行｜Run Locally

环境要求：

- Node.js 22.x
- npm
- Supabase 项目及相应环境配置

安装与启动：

```bash
# 1. Clone the repository
git clone https://github.com/nicochen2590-oss/podcast-mantra.git

# 2. Enter the project directory
cd podcast-mantra

# 3. Install dependencies
npm install

# 4. Configure environment variables
# Create a .env.local file and add the required Supabase credentials.

# 5. Start the development server
npm run dev
```

打开浏览器访问：http://localhost:3000

构建项目：

```bash
npm run build
npm run start
```

> 注意：本地运行需要正确配置项目所需的 Supabase 环境变量。具体变量名称和数据库初始化方式请以仓库中的配置文件和项目说明为准。不要将密钥提交到公开仓库。

### 06. AI 工具与技术栈｜AI Tools & Technology Stack

MANTRA 采用 AI 辅助开发与多工具协作的方式完成产品构思、开发执行、视觉设计和部署。

**AI 工具与协作分工**

| 工具 | 项目中的作用 |
| --- | --- |
| ChatGPT / GPT | 产品头脑风暴、产品定位、功能规划、用户体验讨论、问题分析及 Vibe Coding 提示词优化 |
| WorkBuddy | 协助开发任务拆解、代码执行、功能实现和项目协作 |
| DeepSeek Harness | 主要开发执行工具，承担核心代码实现、功能调试、API 接入和迭代测试 |
| 豆包 AI | 辅助部分网站视觉素材的文生图、图生图、图片生成与编辑 |

**技术栈**

| 技术 | 用途 |
| --- | --- |
| Next.js 16 | Web 应用框架 |
| React 19 | 用户界面构建 |
| TypeScript | 类型安全与代码维护 |
| Tailwind CSS 4 | 页面样式与响应式布局 |
| Supabase | 数据库及后端数据服务 |
| Lucide React | 图标资源 |
| Sharp | 图片处理 |
| Node.js 22 | 开发运行环境 |
| GitHub | 代码托管、版本管理与项目协作 |
| GitHub Pages | 项目公开展示与部署 |

**AI 协作开发流程**

```
GPT 产品构思 · 头脑风暴 · 需求分析 · 提示词优化
                ↓
WorkBuddy + DeepSeek Harness 开发任务拆解 · 核心执行 · 代码实现 · 功能测试
                ↓
Supabase 数据库与后端数据服务
                ↓
豆包 AI 部分视觉素材生成 · 图生图 · 图片编辑
                ↓
GitHub 代码管理 · 版本控制 · 项目部署与公开访问
```

### 07. 用户反馈与产品迭代｜User Feedback & Improvements

MANTRA 重视真实用户的使用体验，并通过反馈持续优化产品功能与交互设计。

以下记录两位真实体验者的反馈，以及根据反馈实际完成的改进。

#### User Feedback 01｜用户体验者 A

**用户背景：** 经常在通勤路上用手机收听播客、顺手做知识整理的 25–30 岁上班族。主要通过手机浏览器访问"声音书斋"，使用单集详情页的阅读功能（导图、时间轴、精华、逐字稿）和内容典藏的环绕视图。

**原始反馈：**

> "手机端看知识阅读按钮展示空间很少，而且还需要额外滑动一下才能看到别的功能，环绕拥挤，有点挡最上方的字。
> 点开导航栏，只有图标没有对应文字，而且图标直接出现在区域中间的很不协调。
> 手机上看导图也是只能看到二级的区域（可能缩放太大），手机上看逐字稿想看 02 以后的一直拖不过去，页面不适合手机阅读。
> 看播放进度条，也不是很友好。"

**发现的问题：**

1. 详情页标签栏挤在一行，需横向滑动才能看到"重新转写/重新整理"等按钮，功能入口不直观。
2. 内容典藏环绕视图书封排列拥挤、尺寸过大，遮挡了顶部"让每一份知识，都有迹可循"文案。
3. 手机侧栏抽屉被压缩成只剩居中图标，无文字标签，排版不协调（且存在点击无响应的层级 bug）。
4. 导图固定列宽、缩放过大，手机屏只能看到前两级，看不到全貌。
5. 逐字稿章节目录/正文在手机上拖动困难，无法顺畅看到 02 之后的内容。
6. "精华"标签页看不到金句——本机 AI 分析的精华数据从未打包进静态站。
7. 播放器控件挤在一行，时间文字被挤成竖排，进度条过短。

**对应改进：**

1. 详情页标签栏手机端改为两排：导图/时间轴/精华/关联等 6 个标签 3×2 平铺直接展开，"重新转写/重新整理"移入第二排独立按钮行。
2. 环绕视图手机端缩小书封尺寸、环形贴边，中央文案加柔光背板并上移，不再被遮挡。
3. 侧栏抽屉恢复文字标签、改为左对齐排版；同时修复了末尾 CSS 把抽屉 `z-index` 覆盖成 1 导致点不动的 bug。
4. 导图手机端整体缩放至 0.62，一屏可看到更多层级。
5. 逐字稿章节目录改为横向触摸滑动，正文放开纵向滚动，可顺畅读到 02 之后。
6. 新增合并脚本，把本机 AI 分析结果（金句、核心观点、概览等）并入静态逐字稿，精华覆盖率提升至 29/34 期，并在"精华"标签直接显示金句总数。
7. 播放器拆成两行：进度条与时间一行占满宽度，控制按钮第二行，修复时间挤成竖排。

#### User Feedback 02｜用户体验者 B

**用户背景：** APPLE 播客深度爱好者，习惯把听到的优质节目批量收藏进"声音书斋"，但初次接触小宇宙，对如何获取节目链接不熟悉。

**原始反馈（保留原话）：**

> "粘贴链接时第一无法批量粘贴，第二对于像我这样初次使用小宇宙的人来说，不太清楚哪里可以获取单集播客链接。改进措施：增加了批量的动作和指引下载等。"

**发现的问题：**

1. 添加内容时一次只能粘贴一条链接，批量收藏需重复操作，效率低。
2. 初次使用小宇宙的用户不知道去哪里复制节目链接，缺少引导和下载入口，上手门槛高。

**对应改进：**

1. 链接输入框支持一次粘贴多条链接（空格/换行分隔，最多 150 条）。
2. 批量解析后自动归档到对应专辑并直接收录，自动去重（库内已有 + 本次重复）。
3. 在小宇宙平台区域增加新手指引：说明"打开小宇宙 App → 找到节目 → 右上角分享 → 复制链接 → 回来粘贴"的操作步骤，并提供小宇宙网页版、iOS、Android 下载入口。

**反馈迭代原则：** 每条用户反馈都应对应具体的产品判断和改进记录。尚未完成的优化应标注为待改进，而不是描述成已经实现的功能。

### 08. 设计理念｜Design Philosophy

MANTRA 的视觉方向采用 **Editorial Archive｜编辑式知识典藏**。

设计灵感来自独立杂志、出版物、文化档案馆与展览图录，希望让知识管理工具同时具备阅读体验与视觉审美。

核心设计原则：

- **Editorial First：** 以内容阅读为中心，强调清晰的信息层级和编辑式排版。
- **Content First：** 让内容本身成为页面的核心，而不是依赖复杂装饰。
- **Visual Consistency：** 通过温暖的纸张色调、克制的配色和细节排版建立统一视觉语言。
- **Meaningful Interaction：** 让交互服务于内容发现和知识探索。
- **Responsive Experience：** 兼顾不同设备上的浏览体验。

### 09. 项目愿景｜Our Vision

MANTRA 不希望只是一个保存播客链接的收藏夹。

我们希望它成为一个持续生长的知识空间：让声音、影像与文字被重新理解、组织和连接，让每一次内容消费都成为下一次思考的起点。

**Ideas worth keeping.**

### 致谢｜Acknowledgements

Built with curiosity, AI-assisted development, and a belief that valuable ideas deserve to be revisited.

PODCAST MANTRA — Where Every Voice Becomes Your Mantra.

---

<a id="english"></a>

## English

### 01. About the Project

PODCAST MANTRA is an AI-powered platform for podcast knowledge management and discovery.

We consume podcasts, videos, interviews, and other digital content every day. However, valuable information is often scattered across different platforms, making it difficult to organize, revisit, and connect.

MANTRA aims to transform fragmented audio and video content into structured, searchable, and readable knowledge. It helps users move beyond passive content consumption and build a more meaningful way to discover, organize, and revisit ideas.

From every voice, a world of ideas unfolds.

### 02. Target Users

MANTRA is designed for people who use digital content as a source of learning, inspiration, and knowledge discovery.

- **Podcast Enthusiasts:** People who regularly listen to podcasts and want to preserve valuable episodes, insights, and quotes.
- **Lifelong Learners:** People interested in exploring knowledge across business, humanities, technology, society, and other fields.
- **Knowledge Workers & Content Creators:** People who collect information, organize research, develop ideas, and connect knowledge across topics.
- **Students & Researchers:** People who want to turn audio and video content into structured learning materials.
- **Language Learners:** People who learn through authentic conversations and want to explore real-world expressions and cultural perspectives.

### 03. Problems Addressed

Traditional audio and video consumption comes with several challenges:

| Problem | MANTRA's Approach |
| --- | --- |
| Content is scattered across multiple platforms | Provide a centralized content library |
| Long-form content takes time to consume | Transform content into structured reading materials |
| Raw transcripts lack punctuation and structure | Improve readability through text cleaning and semantic organization |
| Valuable ideas are difficult to revisit | Enable discovery through search, timelines, and topics |
| Knowledge remains isolated within individual episodes | Organize content by themes and related ideas |
| Content is consumed but rarely retained | Turn media into reusable knowledge resources |

### 04. Core Features

#### 4.1 Discover

Explore interesting content through editorial recommendations, daily inspiration, topic discovery, and recently added materials.

- **Daily Inspiration:** Discover a recommended piece of content through an interactive draw experience.
- **Editor's Picks:** Explore carefully selected content.
- **Explore by Topic:** Discover content organized around different knowledge areas.
- **Recently Added:** Browse the latest additions to the platform.

#### 4.2 Search

A unified search experience designed to help users locate and explore relevant content.

Search capabilities depend on the indexed data available in the current version. You can search around episode titles, authors, topics, and other indexed content.

#### 4.3 Library

A centralized space for browsing and organizing collected content.

- Multiple browsing modes, including Orbit, Bookshelf, Grid, and List.
- A link-based collection workflow for supported podcast sources.
- Topic-based collections for exploring content across episodes.

#### 4.4 Knowledge

Explore the distribution of topics and keywords across the content collection, helping users discover potential connections between different materials.

#### 4.5 Podcast Detail

Each episode is organized into six knowledge-focused sections:

- **Knowledge Article:** A structured article that presents the episode's key ideas in a readable format.
- **Mind Map:** A visual representation of the episode's topics and idea hierarchy.
- **Timeline:** A chronological overview of chapters and key moments.
- **Transcript:** A cleaned and structured text version of the episode.
- **Key Insights:** Selected takeaways, notable quotes, and important topics.
- **Related Content:** Other materials connected through relevant topics or ideas.

> Feature availability may vary depending on the source content and available data.

### 05. How to Use

#### Online Access

Visit the live website: https://nicochen2590-oss.github.io/podcast-mantra/

The current version is designed for public access. Visitors can browse the platform without creating an account.

**Basic Workflow**

1. **Discover:** Visit the homepage to explore daily recommendations, editor's picks, and recently added content.
2. **Search:** Use the search interface or topic collections to find relevant materials.
3. **Explore:** Open an episode to read its knowledge article, view the mind map, explore the timeline, and review its transcript and key insights.
4. **Collect:** Use the collection interface to submit supported podcast links.
5. **Connect:** Explore related topics and content to discover more ideas.

#### Run Locally

Requirements:

- Node.js 22.x
- npm
- A Supabase project with the required environment configuration

Installation:

```bash
# 1. Clone the repository
git clone https://github.com/nicochen2590-oss/podcast-mantra.git

# 2. Navigate to the project directory
cd podcast-mantra

# 3. Install dependencies
npm install

# 4. Configure environment variables
# Create a .env.local file with the required Supabase credentials.

# 5. Start the development server
npm run dev
```

Open: http://localhost:3000

Production build:

```bash
npm run build
npm run start
```

> Refer to the repository's environment configuration and project documentation for the exact variable names and database setup. Never commit private API keys or credentials to a public repository.

### 06. AI Tools & Technology Stack

MANTRA was developed through an AI-assisted workflow combining product ideation, implementation, visual asset creation, and deployment.

**AI Tools & Collaboration**

| Tool | Role in the Project |
| --- | --- |
| ChatGPT / GPT | Product brainstorming, feature planning, UX discussions, problem analysis, and Vibe Coding prompt refinement |
| WorkBuddy | Supporting development task breakdown, code execution, feature implementation, and project collaboration |
| DeepSeek Harness | Main development execution tool for core code implementation, debugging, API integration, and iterative testing |
| Doubao AI | Generating and editing selected visual assets through text-to-image and image-to-image workflows |

**Technology Stack**

| Technology | Purpose |
| --- | --- |
| Next.js 16 | Web application framework |
| React 19 | User interface development |
| TypeScript | Type safety and maintainability |
| Tailwind CSS 4 | Styling and responsive layouts |
| Supabase | Database and backend data services |
| Lucide React | Icon library |
| Sharp | Image processing |
| Node.js 22 | Development runtime |
| GitHub | Source code hosting, version control, and collaboration |
| GitHub Pages | Public project hosting and deployment |

**AI-assisted Development Workflow**

```
GPT Brainstorming · Product Planning · Requirements · Prompt Refinement
                ↓
WorkBuddy + DeepSeek Harness Task Breakdown · Main Execution · Code Implementation · Testing
                ↓
Supabase Database & Backend Data Services
                ↓
Doubao AI Visual Asset Generation · Image-to-Image · Image Editing
                ↓
GitHub Source Control · Version Management · Deployment & Public Access
```

### 07. User Feedback & Improvements

MANTRA values real user experiences and continuously improves its features and interactions based on feedback.

The following section documents feedback from two real users and the improvements implemented in response.

#### User Feedback 01 | User A

**User Profile:** A 25–30-year-old office worker who often listens to podcasts during the commute and casually organizes what they hear. Accesses "Sound Study" mainly via a mobile browser, making heavy use of the episode reading features (mind map, timeline, key insights, transcript) and the Library's orbit view.

**Original Feedback (verbatim):**

> "On mobile, the Knowledge Reading buttons take up very little space, and I have to scroll sideways to see the other features. The orbit view is crowded and blocks the text at the top.
> When I open the nav drawer, there are only icons with no labels, and the icons sit right in the middle of the area, which looks off.
> On mobile the mind map only shows the second level (maybe the zoom is too large), and I can't scroll past 02 in the transcript — the page just isn't suited to mobile reading.
> The playback progress bar isn't very friendly either."

**Identified Issues:**

1. The episode tab bar is crammed into a single row; users must scroll horizontally to reach "Re-transcribe / Re-organize", making key actions hard to find.
2. In the orbit view, book covers are crowded and oversized, covering the headline "Let every piece of knowledge leave a trace" at the top.
3. The mobile side drawer collapses to centered icons with no text labels, an awkward layout (plus a layering bug that made taps unresponsive).
4. The mind map uses fixed column widths and is zoomed too far in, so a phone screen only shows the first two levels.
5. The transcript chapter list and body are hard to drag on mobile, making it impossible to read past chapter 02.
6. The "Key Insights" tab shows no quotes — locally generated AI insight data was never bundled into the static site.
7. Player controls are crammed into one row; the time labels wrap vertically and the progress bar is too short.

**Improvement Made:**

1. On mobile, the tab bar is split into two rows: six tabs (mind map / timeline / insights / related, etc.) are laid out flat in a 3×2 grid, while "Re-transcribe / Re-organize" moves to its own second row of buttons.
2. In the orbit view on mobile, book covers are smaller and the ring hugs the screen edges; the central headline gains a soft backing panel and is moved up so it is no longer covered.
3. The side drawer keeps its text labels with left-aligned layout, and a bug where a trailing CSS rule overrode the drawer `z-index` to 1 (making taps unresponsive) was fixed.
4. The mind map is scaled to 0.62 on mobile, revealing more levels on a single screen.
5. The transcript chapter list now scrolls horizontally by touch and the body scrolls vertically, so reading past 02 works smoothly.
6. A merge script now folds locally generated AI analysis (quotes, takeaways, overview, etc.) into the static transcripts, raising insight coverage to 29/34 episodes and showing the quote count directly on the "Key Insights" tab.
7. The player is split into two rows: the progress bar and time fill the first row and the control buttons sit on the second, fixing the vertically wrapped time labels.

#### User Feedback 02 | User B

**User Profile:** An avid Apple Podcasts listener who likes to batch-save quality episodes into "Sound Study", but is new to Xiaoyuzhou and unsure how to obtain an episode link.

**Original Feedback (verbatim):**

> "When pasting links, first of all you can't paste in batches; second, for someone new to Xiaoyuzhou like me, it's not clear where to get a single-episode podcast link. The improvement measure: batch actions and download guidance were added."

**Identified Issues:**

1. Only one link could be pasted at a time; batch saving required repetitive operations and was inefficient.
2. New Xiaoyuzhou users did not know where to copy an episode link, and there was no guidance or download entry, creating a steep learning curve.

**Improvement Made:**

1. The link input now accepts multiple links at once (separated by spaces or line breaks, up to 150).
2. Batch parsing automatically files each episode into the matching album and saves it, with automatic de-duplication (both against the existing library and within the pasted batch).
3. A beginner guide was added to the Xiaoyuzhou platform area: step-by-step instructions ("Open the Xiaoyuzhou app → find the episode → tap Share in the top right → Copy Link → paste it here") plus links to the Xiaoyuzhou web version, iOS, and Android downloads.

**Feedback & Iteration Principle:** Each piece of feedback should lead to a clear product decision or an improvement record. Features that are still under development should be identified as planned improvements rather than presented as completed work.

### 08. Design Philosophy

MANTRA adopts an **Editorial Archive** visual direction, inspired by independent magazines, editorial publications, cultural archives, and exhibition catalogues.

The goal is to combine the functionality of a knowledge management tool with the visual quality of an editorial reading experience.

Our design principles include:

- **Editorial First:** Prioritize readable typography, clear hierarchy, and thoughtful layouts.
- **Content First:** Let the content take priority over unnecessary decoration.
- **Visual Consistency:** Use warm paper-inspired tones, restrained colors, and consistent visual details.
- **Meaningful Interaction:** Make interactions serve content discovery and knowledge exploration.
- **Responsive Experience:** Provide a coherent browsing experience across different devices.

### 09. Our Vision

MANTRA aims to be more than a place to save podcast links.

We envision a growing knowledge space where audio, video, and text can be understood, organized, and connected — turning every meaningful piece of content into an opportunity for further discovery and thought.

**Ideas worth keeping.**

### Acknowledgements

Built with curiosity, AI-assisted development, and a belief that valuable ideas deserve to be revisited.

PODCAST MANTRA — Where Every Voice Becomes Your Mantra.
