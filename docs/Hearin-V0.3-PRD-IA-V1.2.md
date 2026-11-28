# Hearin V0.3 产品需求与信息架构 V1.2（最终候选版）

**文档版本：V1.2｜产品版本：V0.3｜日期：2026-11-04｜状态：最终候选版，待用户评审**

Hearin — Personal Listening Library · 私人聆听库

**Music Moments 增补：2026-11-28｜保持文档版本 V1.2，原章节与历史修订记录保留。**

> 本文件在 V1.1 上完善并收敛，作为后续交互设计、UI 视觉设计和技术方案的统一产品依据。已确认需求不因文档仍待评审而重新开放；Proposal 不因写入本文件而自动确认。完成本轮后不继续扩展 IA 范围，不自行进入下一阶段。

## 1. 产品定位与核心理念

### 1.1 定位

Hearin 是围绕私人声音建立的 Personal Listening Library。现场演唱、相册视频、录屏、课程、会议、播客、录音和普通音频，都可以成为用户愿意反复聆听和保存回忆的内容。媒体处理服务于聆听与整理；长期价值来自内容、用户的喜爱程度、情绪与个人记忆之间的联系。[已确认，C01–C02]

目标用户首先是项目拥有者及具有类似需求的个人使用者。当前使用场景以本地媒体为主，不推定存在公共内容目录或在线账号。[前半为 S2；后半为现有基线]

### 1.2 核心理念

私人媒体 → 统一 Track → 连续聆听与整理 → 喜爱、情绪与私人记忆。[Confirmed C01–C04]

视频音轨提取是导入能力之一；Track 才是媒体库的核心身份。视频来源、提取音频和直接导入音频均服务于同一聆听体验。私人属性跟随 Track，自定义歌单只组织引用；Liked Songs 是系统自动集合。[Confirmed C09–C11/C16，S7 数据关系]

### 1.3 状态与证据约定

| 状态 | 定义 |
|---|---|
| Confirmed / 已确认 | 用户明确确认的产品规则；后续文档只能细化，不能未经确认改变。 |
| Existing Baseline / 现有实现基线 | V0.2 记录或 V1.0 已读取代码中的行为；不等于本轮运行验收。 |
| Proposal / 建议或提案 | 保留供后续评审的安排，不自动成为确认需求。 |
| Open / 待进一步确认 | 尚未决定的产品细化、交互或技术事项，按所属阶段处理。 |

下文“提案”“基线”等中文简称与上述英文状态等价。确认范围与开发优先级分开；P0/P1 仅为建议。未标 Confirmed 或 Existing Baseline 的新增安排均为 Proposal，明确的 Open 不得以默认实现替代用户选择。

来源沿用 V1.1，新增本轮直接确认：

| 编号 | 来源 | 本文用途与限制 |
|---|---|---|
| S1 | ChatGPT 对话「播放器开发建议」，ID `6a9e66a9-9950-83ea-8729-435f62da3515` | 工具仅返回最近五轮，无更早分页；助手回复均为内容引用占位，无法读取正文。可核实用户对 Emotion、Personal Notes、私人回忆定位的原话。 |
| S2 | 保存的项目背景：`C:/Users/Bu463/.codex/attachments/09d735ce-017a-4f3a-8982-d65fbbd22e4c/pasted-text.txt` | 核实长期定位、技术路线、产品方向与小步开发原则。该资料形成于 V0.1，阶段性“不做”不能直接当作 V0.3 禁止项。 |
| S3 | Codex 对话「了解 Hearin 项目背景」，ID `01a08a9f-0b39-77d2-bb81-a97fc91aa657`，最近记录 | 用户提供的 V0.2 收尾审查说明：V0.1、V0.2-A/B/C 已完成手动验收；辅助确认切歌与同 Track 音视频切换的区别。 |
| S4 | 本地 Hearin 仓库的 `README.md`、`pages.json`、`pages/index/index.vue`、`pages/player/player.vue`、`services/trackStorage.js`、`package.json` | 核实当前代码基线；本次未运行应用，代码存在不等于本次已验收。README 与 package 版本仍为早期值，不能覆盖较新的进度证据。 |
| S5 | V1.0 文档编写请求 | 确定必须覆盖 Home、Player、Profile、Settings、二级页面及指定核心流程；并未自动确定其布局、交互规则或版本优先级。 |
| S6 | 用户 V1.1 定向修订要求 | 直接确认历史方案 A、Media Overview、Track 私人属性、三级红心与 Liked Songs、持久播放偏好、Light/Dark 及导入目标歌单。其明确内容更新 V1.0 中的证据缺口与错误待定标记。 |
| S7 | 本次 V1.2 最终修订要求（用户粘贴文本） | 确认 C15–C21、四个一级页面、Statistics 与 History 独立且清历史不清零累计值；限定 IA 范围与四份文档边界。 |
| S8 | 同项目《Hearin V0.3 核心交互设计说明 V1.1》第 2–7、9–10 节 | 核对 Profile/Your Space、Collections、Your Memories、Your Listening 的既有定位与数据边界；两份旧文档未同步事项仅记录于第 16.5 节，本轮不改其他模块。 |
| S9 | 用户 2026-11-28 的 Music Moments 定向增补要求 | 本轮功能范围、节点来源、编辑删除、自然日合并、主视图、歌曲属性关系、时间线和视觉概念的已确认依据。 |

S1 历史正文读取有限，但 S6/S7 的直接确认已补足对应决定，不再以“前者/OK”缺失为由重新询问。V1.2 沿用原读取基线，不声称本轮重新检查代码或运行应用。

## 2. V0.3 产品目标、范围与非目标

### 2.1 产品目标

1. 找到声音：从 Home、All Media、自定义歌单、Liked Songs、Listening History 回访 Track。
2. 安心聆听：继承导入和异常恢复，支持视频与纯音频，全局播放不因浏览页面中断。[C15–C16]
3. 组织内容：导入时选择歌单，导入后调整；一个 Track 可属于多个自定义歌单。[C11/C14]
4. 保留私人意义：三级红心、单一主要情绪、双字段 Notes 跟随 Track。[C03–C04/C09–C10]
5. 安排接下来听什么：Play Now、Play Next、Add to Queue 分离，Context 与临时安排独立。[C18–C21]
6. 稳定回访与概览：唯一 History、三项 Media Overview、模式/倍速恢复；不扩展复杂分析。[C07–C08/C12]

成功判断见第 12 节；不虚构增长、留存和性能数值。目标设备、库规模、兼容门槛由技术方案确认。

### 2.2 V0.3 范围

**Confirmed**：四个一级页面 Home、Player、Profile、Settings；视频导入与音频提取基线、纯音频直接导入；全局持续播放及 Home/Profile Mini Player；C03–C04、C07–C21 所规定的属性、组织、历史、概览、偏好及播放安排能力。

**Confirmed（本轮增补，S9）**：Music Moments（音乐时刻）正式纳入 V0.3，为 Your Space 中独立入口；不隶属于 Collections、Your Memories 或 Your Listening。完整规则见第 8.14 节，增补决定登记见第 13.1 节。此次仅按最新授权扩展该功能，不重新开放其他模块范围。

**Proposal**：第 4–7 节对二级页的规范归属和模块承载方式；Home 摘要、笔记索引、手动排序、批量操作、主题持久化等既有增强提案。范围与分批建议见第 11 节，不将尚未批准的增强视作承诺。

### 2.3 非目标与延后

| 项目 | 状态与理由 |
|---|---|
| 服务端、账号登录、云同步、社交发布、多人协作、商业音乐目录 | 本版不纳入的提案；现有产品无这些基础，不应因 Profile 页面自动引入账号体系。 |
| iOS/Android 原生 App、微信小程序、uni-app x、uniCloud | 当前技术路线不做，后续另议。[已确认] |
| AI 转录、Whisper、歌词/字幕时间轴、LRC/SRT、转录搜索 | 保存背景列为长期方向；建议本版延后。 |
| 时间点笔记、私人标签系统、自动情绪识别、回忆推荐 | 长期能力或新增想法；建议延后。普通 Personal Notes 不等于时间点笔记。 |
| 复杂播放统计、时段/趋势报表、年度总结 | 建议延后。**不包括已确认的 Media Overview 三指标**；累计实际播放时长属于本版确认需求，不因延后复杂分析而移除。 |
| 新建项目、替换技术栈、大规模重构 | 不在本次产品文档范围；实现需小步、可测试、可回退。[已确认原则] |

不将 Mini Player 按钮布局、动画、颜色、具体数据库结构、代码改造任务当作本文件的功能范围。System、搜索/筛选、断点续播不因“完整性”自动加入 V0.3。

## 3. 产品核心设计原则

| 原则 | 状态与约束 |
|---|---|
| Track 身份独立 | Confirmed：Emotion、Notes、Like Level 归 Track；同 Track 跨入口一致。 |
| 组织不复制媒体 | Confirmed（S7）：自定义 Playlist 只保存关系，多歌单不复制媒体文件；Liked Songs 按 Like Level 自动形成。 |
| 全局播放与页面独立 | Confirmed C15/C17：浏览页面不能重载媒体或中断音频；暂停仍保留 Mini Player，主动关闭后的细节后续决定。 |
| Context 与临时安排独立 | Confirmed C18–C21：Play Now 建新 Context 且保留 Temporary Queue；临时内容优先、结束续回 Context；Play Next 连续添加 FIFO。 |
| 记录与统计分离 | Confirmed：History 每 Track 唯一；Listening Statistics 累计实际时长，清历史不自动清零。 |
| 不强迫私人表达 | Confirmed：Emotion 可未设置/清除；Notes 两字段可空；完整正文主动打开。 |
| 事实状态优先 | Proposal（保留）：以实际媒体和持久化结果显示状态；失败不能显示假播放或假保存。 |
| 小步演进 | Confirmed C05：沿现有技术路线可测试、可回退，不为架构漂亮扩建大量空抽象。 |

已确认的红心分段点击属于既定产品规则，保留在 IA；其反馈、触达方式和清零动作留给交互设计。发现跨规则冲突须记录并交产品确认，不能自行选一个覆盖另一个。

## 4. 页面树与信息架构

四个一级页面已经确定；以下基础页面树中的二级归属是本候选版的 **IA Proposal**，用于统一后续设计，不决定底部栏样式、按钮位置或转场。共享页只有一套业务职责，可从多个入口进入。

### 4.1 基础页面树

```text
Hearin
├─ Home [一级]
│  ├─ All Media [二级：完整媒体库]
│  │  └─ Track Detail [共享详情]
│  ├─ Playlists [共享二级：自定义歌单列表]
│  │  └─ Playlist Detail [自定义歌单详情]
│  │     └─ Add Tracks / Edit Playlist [功能界面，承载形式后定]
│  ├─ Listening History [共享二级]
│  └─ Import [导入流程：视频 / 纯音频；用户选择目标歌单]
├─ Player [一级：沉浸式完整播放器]
│  ├─ Audio / Video [同 Track 的呈现模式；纯音频无 Video]
│  ├─ Playback Queue [查看 Context 与 Temporary Queue 的共享功能界面]
│  ├─ Track Detail [共享]
│  ├─ Emotion / Personal Notes [Track 属性功能界面]
│  └─ Add or Adjust Playlists [Track 归属功能界面]
├─ Profile [一级]
│  ├─ Media Overview [页内模块：Media / Playlists / Listening Time]
│  ├─ Music Moments [Your Space 独立入口；Confirmed，见第 8.14 节]
│  ├─ Playlists → Playlist Detail [共享]
│  ├─ Liked Songs [二级：系统自动集合]
│  ├─ Listening History [共享]
│  └─ Settings [另一一级页面的入口，不降低其层级]
└─ Settings [一级]
   ├─ Appearance [二级：Light / Dark；System 待定]
   └─ Playback Preferences [二级：上次模式 / 倍速恢复]

全局组件：Mini Player → 完整 Player
  出现页面：Home、Profile [Confirmed]
  播放/暂停均保留；仅主动关闭当前播放上下文后消失 [Confirmed]
```

Track Actions、三级红心、Emotion 选择、Notes 编辑、创建歌单、导入阶段/结果等是对应页面的功能界面；不强行为每项创建独立路由。Mini Player 是共享全局组件，既不是第五个一级页，也不拥有独立 Context。

Music Moments 的所属模块名称为 **Your Space**。[Confirmed，S9] 上树在既有 Profile 职责位置标出该独立入口，用于对接现有章节；不据此全局改写 Profile 的名称、底部导航或独立路由形式。它与 Collections、Your Memories、Your Listening 并列，不作为三者的子功能。节点折叠详情为同一功能内的展开内容，不新增节点详情页。

### 4.2 可选增强提案（不属于基础页面树）

- **Personal Notes Index — Proposal**：可选的 Profile 笔记索引入口，指向 Track 自身的 Notes；尚未确认，不作为 V0.3 基础页面要求。
- **About & Local Data — Proposal**：可选的 Settings 说明界面，提供版本与本地数据说明；尚未确认，不作为 V0.3 基础页面要求。

两项均沿用既有提案，不新增功能或页面承诺；如后续获批，再由交互设计确定承载形式。第 5–7 节对这两项的职责描述仅用于说明提案，不构成正式二级页归属。

本文件到此收敛 IA：搜索、复杂筛选、Emotion 聚合页、数据导出和存储管理不隐含增加新页面；音频提取 PoC 调试页不属于正式用户导航。

## 5. 全局导航与页面层级

### 5.1 一级页面职责

| 一级页 | 主要目的 | 基本跨页关系 |
|---|---|---|
| Home | 进入库、导入、常用集合 | 进入各库二级页；Mini Player 返回 Player。 |
| Player | 完整播放工作区 | 来自集合的 Play Now 或 Mini Player；可返回浏览，不停止全局音频。 |
| Profile | 私人整理、回访、概览 | 进入自定义歌单、Liked Songs、History、Settings。 |
| Settings | 应用主题与播放偏好 | 可从 Profile 等入口进入；返回来源页。具体入口与导航控件形式交互设计确定。 |

Home、Player、Profile、Settings 均属一级页面。[Confirmed S7] 一级页面是信息层级与职责划分，**不预设它们必须以四个并列 Tab 呈现**。Player 是否采用展开式工作区、各页入口与具体导航控件形式留给交互设计，不影响其一级定位和持续播放规则。

### 5.2 二级页归属与入口（IA Proposal）

| 二级页/详情 | 规范归属 | 入口及返回原则 |
|---|---|---|
| All Media | Home | Home 进入；可进入 Track Detail 或开始播放；返回 Home。 |
| Playlists / Playlist Detail | Profile 的组织领域；Home 共用快捷入口 | Home/Profile → 列表 → 详情；详情返回原列表入口。 |
| Liked Songs | Profile | Profile → 系统集合 → Track/Player；不进入用户创建/删除歌单流程。 |
| Listening History | Profile 的回访领域；Home 共用快捷入口 | Home/Profile → 历史 → Track/Player；返回原入口。 |
| Music Moments | Your Space 的独立功能入口 | 从 Your Space 进入音乐时刻时间线；不经 Collections、Your Memories 或 Your Listening 作为其父级。具体路由承载未冻结，不新增节点详情页。 |
| Track Detail | All Media 的内容详情；Player/各集合共享 | 任意 Track 入口指向同一 Track；返回调用方，不复制私人属性。 |
| Appearance / Playback Preferences | Settings | 设置首页 → 子页 → 设置首页。 |

Personal Notes Index 与 About & Local Data 仅属于第 4.2 节可选增强提案，不列入上述基础二级页表。

Import 属于 Home 的流程，Add Tracks/Edit Playlist 属于歌单详情，Playback Queue 属于 Player 的共享功能界面。Emotion、Notes、红心和歌单归属编辑复用同一 Track 功能模块；实际采用页、面板还是弹层由交互文档决定。

### 5.3 Mini Player 与页面切换

**Confirmed C15/C17/C20**：Home/Profile 有当前播放上下文时显示 Mini Player，播放或暂停都保留；点击主体进入完整 Player。页面切换不改变当前 Track、Playback Context 或 Temporary Queue，不重载媒体、不打断音频；仅用户主动关闭当前播放上下文后 Mini Player 消失。

其他二级页、Settings 是否显示 Mini Player 未确认，本文件不扩展显示范围。关闭入口、快捷控制数量及关闭后的 Track/Context/Queue 状态属于交互设计 Open；不通过隐藏 Mini Player 暗中决定清空队列。

## 6. 页面职责与功能需求

| 页面/界面 | 责任与功能要求 | 状态与边界 |
|---|---|---|
| Home | 导入、All Media、常用歌单与历史入口；全局 Mini Player。 | Mini Player Confirmed C15/C17；摘要、数量/布局 Proposal，不把首页变为所有功能的唯一入口。 |
| All Media | 全量 Track；视频/纯音频统一展示；Track 操作与来源播放。 | 基线列表/重命名/删除；统一 Track C16。Play Now/Next/Add to Queue 语义 Confirmed；入口承载交互后定。 |
| Player | 当前 Track、播放状态/进度、媒体模式、播放模式/倍速、私人属性及队列入口。 | C12/C15/C18–C21 Confirmed；纯音频无视频入口。Note Title 可以显示，正文主动打开完整查看。[C04] |
| Mini Player（组件） | Home/Profile 显示当前全局播放上下文摘要，主体返回完整 Player。 | C15/C17 Confirmed；播放/暂停均保留，主动关闭才消失；按钮、关闭入口及后续状态 Open。 |
| Profile / Media Overview | 自定义歌单、Liked Songs、History、设置；三项概览。 | C08 Confirmed：Media 为当前 Track 总数；Playlists 为自定义歌单数（不计 Liked Songs）；Listening Time 为实际累计。不是复杂分析仪表盘。 |
| Music Moments | Your Space 中独立组织值得保留的音乐时刻；自动/手动来源统一，一日一主节点，支持编辑、删除、日期合并及年/月时间线组织。 | Confirmed MM01–MM09；客观行为来自 Listening，Emotion/Notes 沿用歌曲在 Memories 中的属性；不推断情绪、不设节点级笔记；主视图一首代表歌曲、至多一个客观特征。 |
| Settings | 主题、偏好和本地数据说明。 | Light/Dark C13；模式/倍速跨 Track、刷新和重开恢复 C12；System/首次默认/主题持久化仍 Open/Proposal。 |
| Import / Target Playlist | 区分视频提取与纯音频直接导入；用户选目标歌单；呈现结果。 | C14/C16 Confirmed；无目标默认、批次归属失败反馈 Open，不自动替用户分配。 |
| Playlists | 用户自定义歌单新建、打开、重命名、删除。 | 基本管理为保留 Proposal；多成员引用 C11/S7；不把 Liked Songs 当自建歌单。 |
| Playlist Detail / Add Tracks / Edit Playlist | 成员列表与来源播放、添加/移出、归属调整、按红心排序。 | C11/C14 Confirmed；同级顺序、同歌单重复成员、手动排序/批量 Proposal/Open；移出不删内容为保留 Proposal。 |
| Liked Songs | 自动汇集 Like Level > 0，归零退出，作为 Playback Context 来源。 | C10/C20 Confirmed；无手动成员维护；默认排序 Open，等级筛选可延后。 |
| Listening History | 每 Track 唯一最近记录，更新后倒序、清空。 | C07 Confirmed；删 Track 清其记录；清历史不删媒体、不自动清零 Statistics。[S7] 精确触发/重播点 Open。 |
| Track Detail / Track Actions | 身份、可用来源与私人属性；重命名、歌单归属、删除及三种播放安排入口。 | C03–C04/C09/C14/C18 Confirmed；显示字段和入口布局 Proposal，缺失元数据不推测艺人/地点。 |
| Like Level / Emotion / Notes | 操作当前 Track 的同一份个人属性。 | C03–C04/C09 Confirmed；红心三分段，情绪单选可改/清除，Notes 双字段可空。词表、清零和编辑交互 Open。 |
| Playback Queue | 展示 Context 与 Temporary Queue 的不同角色及实际待播安排。 | C18–C21 Confirmed；队列面板形态、拖动/删除/清空/重复加入 Open，不改变已确认播放语义。 |
| Personal Notes Index（可选提案） | 若后续获批，可用于快速回访有笔记的 Track。 | 第 4.2 节 Proposal；非基础页面，不引入多笔记或时间点笔记系统。 |
| Appearance | Light/Dark 选择，保持一致主题语义。 | 两模式 Confirmed；视觉规范交 UI 文档，System Open。 |
| Playback Preferences | 恢复最后模式与倍速，默认音频来源规则。 | C12 Confirmed；纯音频播直接资源，视频优先提取音频；不顺带确认自动播放/断点续播。 |
| About & Local Data（可选提案） | 若后续获批，可承载版本、本地存储与浏览器清除数据影响说明。 | 第 4.2 节 Proposal；非基础页面，无云备份时不暗示跨设备同步或已备份。 |

保留的质量原则 Proposal：区分空、读取中、读取失败；保存完成再反馈成功；失败保留编辑内容可重试；删除说明范围，取消不改变数据；重要操作有可访问名称。具体反馈、布局与状态转场交文档 2/3。

## 7. 页面—功能模块映射

每个模块只有一个业务责任主体；多页面入口是复用，不是各自保存一套数据。以下承载关系为 IA Proposal，模块内部已确认规则维持原状态。

| 功能模块 | 主承载页面/界面 | 其他入口或展示 | 责任边界 |
|---|---|---|---|
| 导入与目标选择 | Home → Import | 无隐含自动导入入口 | 创建 Track/资源并建立用户选择的歌单关系。 |
| 完整媒体管理 | All Media → Track Detail/Actions | Player/集合共享 Track 操作 | Track 身份、重命名与全库删除，不等于移出歌单。 |
| 全局播放 | 全局能力；Player 完整界面 | Home/Profile Mini Player | 共用同一 Track/Context/Queue；Mini Player 无独立播放器职责。 |
| Play Now / Play Next / Add to Queue | 各集合的 Track 操作；Player 共享 | All Media/歌单/Liked Songs/History | 三种操作由同一播放业务模块解释；不各自定义顺序。 |
| Context / Temporary Queue | Player → Playback Queue | Mini Player 仅反映当前上下文 | 来源与临时安排分离；不是 Playlist 管理。 |
| 自定义歌单管理 | Profile/Home → Playlists/Detail | Import、Track Actions | 仅组织关系；可多归属、不复制媒体。 |
| 三级红心 / Liked Songs | Track 属性模块 / Profile → Liked Songs | Player、Track Detail、集合中属性展示 | 等级真相在 Track；系统集合由其生成，不手动维护。 |
| Emotion | Track 属性模块 | Player/Track Detail 编辑，各集合一致读取 | 单选可清除，不属于歌单或播放事件。 |
| Personal Notes | Track 属性模块 | Player 标题/正文区域；可选 Profile 索引 | 双字段可空、正文主动打开，不改 Track 名称。 |
| History | Profile/Home → Listening History | 播放模块触发唯一更新 | 最近回访索引，不是事件明细或累计时长来源。 |
| Listening Statistics / Media Overview | Profile 概览 | 全局播放提供实际时长 | 当前数量与独立累计值，不建复杂仪表盘。 |
| Music Moments | Your Space 独立入口 → 音乐时刻时间线 | 关联 Listening 行为与 Memories 中的歌曲属性；笔记编辑跳原歌曲 Notes 入口 | 跨维度组织与呈现，不接管行为记录、歌曲属性或 Collections 整理；规则见第 8.14 节。 |
| 主题与播放偏好 | Settings 子页 | Player 修改模式/倍速共用偏好 | 保存偏好不自动保存/恢复 Context 或 Queue。 |

全部基础二级页与功能界面均在第 4.1、5–6 节列明；Personal Notes Index 与 About & Local Data 仅按第 4.2 节保留为可选提案。本表不新增页面。

## 8. 核心业务流程

本节只规定业务顺序与结果。已确认交互规则保留，具体操作步骤、按钮、动画和错误呈现交核心交互设计。

### 8.1 视频导入与音频提取

Home 导入视频 → 读取媒体信息 → 提取音频 → 持久化原视频、可选提取音频与 Track → 入库并展示结果。[Existing Baseline]

逐文件处理，单项失败不阻断后续；提取失败但原视频保存成功仍可用原音轨播放，需区别完全失败。仅持久化成功项入列表；空间不足应明确提示。取消停止后续处理，已保存项保留，正在保存的事务结束后停止。[Existing Baseline] 取消系统选文件不创建记录。

### 8.2 纯音频直接导入

Home 选择纯音频 → 校验为支持资源 → 直接保存音频并创建统一 Track → 进入 All Media/可加入歌单 → 播放直接音频。[Confirmed C16]

不经过 FFmpeg 视频音频提取，不生成伪原视频入口；与视频 Track 共用私人属性、History、Statistics、Context/Queue。具体常见格式白名单、大小、浏览器兼容与异常细节在技术方案/交互设计确定，不重新讨论是否纳入 V0.3。

### 8.3 导入目标与导入后归属

导入流程中用户选择目标自定义歌单 → 成功 Track 入库并按选择建立关联 → 导入后可从 Track 操作添加或调整所属歌单。[Confirmed C14] 同 Track 可属于多个自定义歌单，媒体不复制。[C11/S7]

不选歌单时默认行为仍 Open；目标选择时点、一次多选、归属保存失败的结果、重复文件与导入后自动播放后续细化。用户主动选择不是系统自动分配；不把未选目标默认为当前歌单。[不预设]

### 8.4 从集合开始播放：Play Now

All Media / 自定义 Playlist / Liked Songs / Listening History 中执行 Play Now → 立即切换当前 Track → 以所选来源建立新的 Playback Context → 保留已有 Temporary Queue。[Confirmed C18–C20]

Play Now 不先执行临时队列而延迟所选 Track，也不自动清空原待播安排。之后临时安排按优先规则执行，结束返回此次 Play Now 建立的新 Context。本文仅明确本次播放的有效 Context 与临时队列续回目标，不规定旧 Context 是否作为历史状态保留，也不规定它是否可用于其他回退用途。

Context 成员采用动态集合还是快照、筛选后从何范围播放仍 Open；这不影响来源、继续位置和临时安排的分离。

### 8.5 Play Next、Add to Queue 与续回来源

| 操作 | 当前播放 | Context | Temporary Queue |
|---|---|---|---|
| Play Now | 立即换到所选 Track | 建立新的当前 Context | 保留已有内容，不自动清空 |
| Play Next | 不打断 | 保留来源及继续位置 | 安排在临时待播前部；连续添加按添加顺序 |
| Add to Queue | 不打断 | 保留 | 追加到末尾 |

**Confirmed C18–C21**：临时内容优先于 Context 的后续内容；临时待播结束后返回 Context，不丢继续位置。A 正在播放，依次 Play Next B/C/D，则 A → B → C → D；不能变成 A → D → C → B。已有普通临时尾部内容时，Play Next 安排在其前部，Add to Queue 继续追加末尾。

来源顺序示例：Context 当前 A、下一个 E；临时 B/C → A 结束后 B、C → 回 Context 的 E。此例按普通顺序播放说明；单曲循环、随机、手动上/下一首与临时安排的组合边界见冲突记录 O15，不自行定义。

队列重复加入、播放中继续插入、拖动、删除与清空的详细状态交互留待文档 2。清空 Temporary Queue 与关闭当前播放上下文是不同议题，不能默认等价。

### 8.6 全局持续播放与 Mini Player

Player 播放 → 返回 Home/Profile → 音频继续、Mini Player 显示 → 主体进入完整 Player，媒体不重载。[Confirmed C15/C17]

暂停后 Mini Player 仍保留；页面切换不修改 Track、Context、Temporary Queue。[C17/C20] 用户主动关闭当前播放上下文后 Mini Player 才消失；关闭如何影响 Track/Context/Queue 尚 Open，不预设停止后清空或保留。纯浏览不触发播放安排变化。

### 8.7 播放控制、偏好与音视频来源

继承播放/暂停、Seek、倍速、四种模式及失败恢复。无 Temporary Queue 的基线行为：顺序到末尾停止；单曲循环自动重播；列表循环回开头；随机避免连续同一 Track，随机前后切换不等于历史回退。倍速基线档位 0.5/0.75/1/1.25/1.5/2；Seek 不改变播放/暂停状态。[Existing Baseline]

**Confirmed C12**：记住用户最后模式、倍速，切 Track 沿用，刷新和重新打开恢复。保存偏好不等于恢复队列/进度或自动播放。

视频 Track 默认提取音频；旧或提取失败记录用原视频音轨兜底。[C12 + Baseline] 同 Track 查看原视频/返回音频保持进度、速度与播放/暂停状态；纯音频直接播音频，不提供原视频。[C16]

同来源仅改变呈现不重复加载；切换目标失败先恢复原来源，双重失败清失效状态、保留 Track 并可重试，不删资源。现有 metadata 等待 15 秒；旧请求不覆盖新选择。[Baseline] 全局化后仍须保住这些结果，具体资源生命周期设计不在本文件展开。

浏览器拒绝播放时按真实状态显示并可手动重试。[Proposal] 视频态离开 Player 时画面如何呈现/是否回音频态属于交互 Open；不得因此中断已确认的全局音频。

### 8.8 创建和管理自定义歌单

Home/Profile → 新建自定义歌单 → 添加已有 Track → 歌单详情组织与播放。[保留 Proposal] 同 Track 可加入多个歌单、不复制资源；按红心等级排序已确认。[C11/S7]

导入后 Track 操作可调整归属。[C14] 移出只改关系、删除歌单不删 Track、重命名保留身份为保留 Proposal；成员默认顺序、同名/重复成员、手动排序和播放中集合变更策略仍 Open。红心排序方向、同级次序后续细化；等级筛选可暂缓，不能用它替代已确认排序。

### 8.9 三级红心与 Liked Songs

Track 红心纵向三部分；点击某部分，该部分及之前部分填红，全红为最高；Like Level 1/2/3，0 为未收藏而非第四档。[Confirmed C09]

修改 Track Like Level → >0 自动进 Liked Songs，=0 自动退出 → 自定义歌单关系独立保留。[C10–C11] 清零动作尚 Open；不改成连续点击循环升级方案。系统集合无手动成员管理，不把 Liked Songs 转成用户歌单。

### 8.10 Emotion 与 Personal Notes

Emotion 为 Track 的单一主要情绪，可修改/清除；Notes 的 Note Title、Note Content 分别编辑且均可空；二者不属于 PlaylistMembership 或单次播放。[Confirmed C03–C04]

保存 Track 私人属性 → 首页、库、Player 及各歌单一致读取；Notes 标题可以在沉浸式 Player 显示，全文需主动打开备注区。[Confirmed] 支持标题/正文都有、仅标题、仅正文、皆空，不强制用正文生成标题或改 Track 名。[后两项为保留 Proposal]

情绪词表、Notes 保存/取消、未保存退出与空记录处理交后续细化；保留“失败保留输入可重试”的 Proposal，不在 IA 决定具体对话框。

### 8.11 History 与 Listening Statistics

实际播放 → 以 Track 唯一身份创建或更新 History 最近播放时间 → 最近在前展示；每 Track 最多一行。[Confirmed C07] 清空历史不删媒体；删除 Track 清对应记录。

实际播放区间 → 累计 Listening Statistics → Profile 的 Listening Time；暂停停止，重复收听重复计，Seek 跳跃不计。[C08] Statistics 与 History 独立，清空 History 不自动清零累计时长。[Confirmed S7] 不以历史行数、媒体进度跳跃或逐次事件表替代累计口径。

播放失败、只打开页面和纯 Seek 不记聆听为保留 Proposal；精确更新时点、同时间排序、重播起点、倍速折算及异常关闭保存后续确认。Media/Playlists 从当前有效库与自定义歌单计数，不计 Liked Songs 为用户歌单。[C08]

### 8.12 Track 删除与关联清理

全库删除 Track → 清其 Hearin 内媒体，不删外部原始文件。[Baseline] 同步清唯一 History；不再出现在 Liked Songs；歌单关系只引用已有 Track。[Confirmed C07/C10，关系清理 Proposal]

应处理失效 PlaylistMembership、Context 位置和 Temporary Queue 引用，避免继续播放无效资源。[Proposal] 当前播放被删、来源集合被删、关闭上下文后的具体续播/保留状态尚 Open，不能自行套用“删除即清空全部队列”。累计时长是否因删 Track 回减仍 Open；清历史不清零已确认，不再开放。

### 8.13 主题与偏好

Settings 选择 Light/Dark。[Confirmed C13] 模式/倍速与 Player 的修改共享最后偏好，切 Track 与重开恢复。[C12] 主题持久化、System、首次默认、偏好重置仍为 Proposal/Open；切主题不重建播放上下文或改变进度为保留质量 Proposal。

### 8.14 Music Moments（音乐时刻）

本节内容均为 **Confirmed / 已确认**（S9、MM01–MM09），除第 8.14.9 明确列出的未冻结视觉事项。只规定产品规则与概念，不定义自动识别阈值、算法、数据库结构、API 或未讨论的交互。

#### 8.14.1 功能定位与设计目标

Music Moments 是 Your Space 中的独立功能入口，正式纳入 Hearin V0.3。它记录值得保留的音乐时刻，将歌曲、情绪、个人笔记与客观聆听行为组织成具有时间连续性的个人音乐轨迹。

Music Moments 以歌曲为主体、时间为线索，是音乐时刻的集合，不是普通播放历史，也不是日记本。不要求全部普通播放记录进入此集合。

#### 8.14.2 与现有模块的关系和边界

| 模块 | 职责 | 与 Music Moments 的边界 |
|---|---|---|
| Collections | 收藏和整理用户的音频内容。 | Music Moments 不属于 Collections，不改变自定义歌单或 Liked Songs 的组织职责。 |
| Your Memories | 按照 Emotion 分类管理歌曲及其个人 Notes。 | 主观情绪和歌曲笔记归 Memories；Music Moments 关联和呈现这些既有信息，不建立另一套节点级 Emotion 或 Notes。 |
| Your Listening | 记录客观聆听行为和相关统计。 | 客观行为归 Listening；Music Moments 选取具有代表性的时刻呈现，不替代原始聆听记录或统计。 |
| Music Moments | 独立组织和呈现值得保留的音乐时刻，可关联以上不同维度的信息。 | 是 Your Space 中与上述模块并列的独立入口，不隶属于其中任何一个模块。 |

核心原则：**客观聆听行为归属于 Listening，主观情绪和歌曲笔记归属于 Memories，Music Moments 负责跨维度组织与呈现。**

#### 8.14.3 节点生成规则

**系统自动生成**：系统识别具有代表性的客观聆听时刻，生成节点后直接进入时间线，不需用户确认。自动生成是基础能力，不提供关闭自动生成的用户开关；普通播放记录不必全部进入 Music Moments。

系统可以依据具有代表性的客观聆听行为生成节点，但不能仅凭播放时间或行为推断用户情绪。用户在 Memories 或 Player 中普通添加 Emotion、Note，不因此自动生成节点。

**用户手动创建**：用户可直接在 Music Moments 中创建节点。手动节点可完全独立于聆听记录，也可关联歌曲、已有 Emotion、Notes 或聆听活动。手动和自动节点采用统一内容结构，不强制每个节点具备歌曲或聆听信息。此前删除自动节点不限制用户手动创建。

#### 8.14.4 节点编辑与删除规则

用户可编辑节点内容、修改日期、添加或调整关联歌曲、调整代表性歌曲、删除节点，以及手动创建新节点。节点内容编辑不引入独立的节点级笔记编辑系统；歌曲 Notes 的编辑关系见第 8.14.7 节。

删除节点只将其从 Music Moments 移除，不删除原始聆听记录，不连带删除关联的 Memories 内容或歌曲。用户删除自动节点后，系统记住其删除状态，不再重复自动生成同一个节点；用户仍可手动重新创建该日期的节点。此规则不扩大为禁止该日期的手动录入。

#### 8.14.5 日期组织与合并规则

**一个自然日对应一个主节点**，按用户当地时区组织。

- 同一天的自动与手动内容归入同一日期节点，同一天的多个自动聆听特征合并处理。
- 同一天手动添加的多首歌曲保留在节点内部，不因合并丢弃。
- 跨越午夜的连续聆听活动归入开始日期，并保留完整聆听信息。
- 补录历史记忆按实际发生日期归属，不按创建日期归属。
- 修改日期后若与其他日期节点重合，合并两个节点，保留原有歌曲、情绪、笔记和聆听信息；歌曲属性仍沿用原归属，不转为节点级属性。

日期合并不改变第 8.14.6 节的主视图限制：每日期一个节点、代表性歌曲有则只展示一首、至多一个代表性客观聆听特征。

#### 8.14.6 节点信息结构与展示

每个日期在主视图只展示一个节点，不要求所有节点都具备下表全部内容。

| 信息 | 主视图规则 |
|---|---|
| 日期 | 必需，依据实际事件日期。 |
| 自定义标题 | 可选，只在用户主动填写时展示，不强制填写、不自动生成。 |
| 代表性歌曲 | 有则展示，只展示一首；没有关联歌曲时不强制展示歌曲区域。 |
| Emotion | 展示对应歌曲已有的主要情绪标签，不推断或创建日期节点情绪。 |
| Notes | 展示对应歌曲已有笔记的简短摘要；不另设节点级笔记。 |
| 聆听特征 | 最多展示一个最具代表性的客观聆听特征，不要求所有节点都有。 |

聆听特征可为单曲循环次数、累计或连续聆听时长、特定时间点的聆听行为，或其他具有代表性的客观播放数据。这里只记录已确认的特征类型，不定义识别指标阈值或排序算法。

**代表性歌曲**：自动节点由系统选择当天最具代表性的一首歌曲用于主视图；用户主动指定时以用户选择优先。系统代表性选择不能覆盖用户选择。

**其他手动添加歌曲**：同日用户手动添加的其他歌曲保留在节点折叠详情内，展开后可查看；不能因为系统选了一首代表歌曲就删除这些手动添加内容。系统自动识别但未选为代表歌曲的其他候选，不进入折叠详情。折叠详情不等于新增独立节点详情页。

#### 8.14.7 歌曲、Emotion、Notes 的关系

坚持以歌曲（Track）为主体：每首歌曲最多一个主要 Emotion；Emotion 属于歌曲，不属于日期节点。同一天的不同歌曲可以有不同 Emotion 与 Notes。

Notes 沿用 Hearin 原有歌曲笔记体系，Music Moments 不新建独立节点级笔记编辑系统。用户希望在音乐星河中编辑笔记时，跳转到对应歌曲原有的 Notes 编辑入口，不另立一份节点备注。可选节点标题与歌曲 Note Title 是不同内容，不将二者混为同一字段或用节点标题替代歌曲笔记。

#### 8.14.8 时间线组织规则

时间线保持纵向连续组织，支持按年份、月份分组，默认最新优先，可切换最早优先，支持按年份、月份快速跳转。

排序依据实际事件日期，不依据节点创建日期。用户补录和修改日期后的节点按相应事件日期组织，并遵守同日合并规则。

#### 8.14.9 视觉设计方向与未冻结事项

**已确认视觉概念：不规则纵向星河轨迹（Organic Constellation Timeline）。** 纵向延伸的轨道具有轻微、不规则的曲线变化，节点沿轨道分布，年份和月份作为时间分隔；可以使用蓝绿色节点和柔和光晕，作为设计方向而非强制的组件视觉规范。

**未冻结**：轨道具体位置、歌曲信息排布、节点形态、间距、卡片形式、是否及如何左右交错，留待后续 Figma 视觉设计探索。时间组织和产品规则已经确认，不因视觉未冻结而重新开放。

本节不扩展通知、筛选器、社交分享或独立节点详情页；不决定自动识别阈值、算法、数据库结构或 API。

## 9. 核心数据实体与关系

### 9.1 产品实体

| 实体/概念 | 产品职责 | 关系与状态 |
|---|---|---|
| Track | 库的核心内容身份，展示标题和媒体信息，持有私人属性。 | Confirmed：可来自视频或直接音频；同 Track 跨入口一致。 |
| Media Resource | 可播放的资源：原视频、提取音频、直接导入音频。 | Baseline + C16：视频 Track 有原视频与可选提取音频；纯音频有直接音频、无原视频。引用/存储形式交技术方案。 |
| 自定义 Playlist | 用户组织 Track 的集合。 | Confirmed：Track 多歌单、不复制媒体；管理细节 Proposal/Open。 |
| PlaylistMembership | 自定义 Playlist 与 Track 的关联及组织顺序。 | 概念关系：每条关系引用一个歌单、一个 Track；不存 Track 私人属性。不与 Temporary Queue 混用。 |
| Listening History | 每 Track 最近一次播放的索引。 | Confirmed：最多一条、更新而非追加、最近倒序；清空不删媒体；删 Track 清其记录。 |
| Listening Statistics | 累计实际播放时间，支持最小概览。 | Confirmed C08/S7：独立于 History；暂停不计、重复听再计、纯 Seek 不计；清 History 不自动清零。 |
| Playback Context | 当前播放来源与恢复来源播放所需的位置。 | Confirmed C18–C20：来源可为 All Media、自定义歌单、Liked Songs、History；Play Now 建新 Context；临时插播不丢继续位置。 |
| Temporary Queue | 用户的临时待播安排。 | Confirmed：独立于 Context；Next 前部 FIFO、Add 末尾；Play Now 保留；优先于 Context 后续，结束续回 Context。 |
| Like Level | Track 的三级喜爱属性，0 未收藏。 | Confirmed C09–C11：自动派生 Liked Songs，支持自定义歌单按等级排序。 |
| Emotion | Track 的一个主要情绪或未设置。 | Confirmed C03：可改/清除，不属于成员/播放事件。 |
| Personal Notes | Track 的 Note Title 与 Note Content。 | Confirmed C04：分别编辑、均可空；标题可显示，正文主动打开。 |
| Preferences | 应用最后使用的模式、倍速与主题选择概念。 | Confirmed：模式/倍速重开恢复、Light/Dark；主题保存等细节 Open。 |
| Music Moments 日期节点 | 按实际日期跨维度组织音乐时刻，自动/手动来源统一，一自然日一个主节点。 | Confirmed MM01–MM09；可关联歌曲及其既有 Emotion/Notes、Listening 活动；无节点级 Emotion/Notes；标题可选；删除节点不删来源内容，自动删除状态被记住。产品规则见第 8.14 节，不指定存储结构。 |

### 9.2 关系图（产品层，不指定数据库结构）

```text
Track ── 媒体资源二选一来源形态
  ├─ 视频导入：原视频 1 + 提取音频 0..1
  └─ 纯音频导入：直接音频 1 + 原视频 0
Track ── 自身属性：Like Level / Emotion / Note Title / Note Content
自定义 Playlist 1 ── 0..N PlaylistMembership ── 1 Track
Track 1 ── 0..N PlaylistMembership（可在多个自定义歌单）
Track 1 ── 0..1 Listening History
Liked Songs = 所有 Like Level > 0 的 Track（系统集合）
全局播放状态 ── 当前 Track + Playback Context + Temporary Queue
Playback Context ── 来源集合身份 + 继续位置
Temporary Queue ── 有序临时待播 Track 引用（重复规则 Open）
实际播放区间 ── Listening Statistics 累计值（非 History 事件列表）
Profile Media Overview ── 当前 Track 数 / 自定义歌单数 / 累计实际时长
```

### 9.3 一致性约束

1. 一个 Track 可以有多自定义歌单关系，不复制媒体文件；Liked Songs 不占用普通歌单手动成员关系。[Confirmed]
2. Emotion、Notes、Like Level 的产品归属固定为 Track；物理拆分不改变归属。[Confirmed]
3. History 与 Track 一对零或一；Stats 累计与 History 行是否存在无关；清历史不自动清零统计。[Confirmed]
4. 当前播放 Track 可能来自 Temporary Queue，因此不必等于 Context 当前/锚定成员；Context 须保留续回所需位置。[C20 的必要关系]
5. Play Now 建立新的当前 Context，保留 Temporary Queue；临时安排结束后返回此次建立的新 Context。[C18–C20] 本约束不规定旧 Context 的历史保留或其他回退用途，见第 8.4 节。
6. 页面导航只改变界面，不改变 Track/Context/Queue 或重载媒体。[Confirmed]
7. Context/Queue 的应用重开恢复未确认；不能把模式/倍速持久化推导为它们也跨重开保存。
8. 删除 Track 清 History，并避免集合、Context、Queue 的无效引用；具体当前播放恢复、统计回减政策待后续确认。[确认 + Proposal/Open]
9. Playlist 删除不删 Track、重命名保留 ID/属性、迁移不重置私人字段为保留 Proposal；不能用失效快照覆盖用户新编辑值。

Music Moments 增补关系：[Confirmed，S9] 日期节点可关联歌曲及客观聆听活动；Emotion、Notes 仍属于对应 Track，同日不同歌曲可有各自属性。节点也可无关联歌曲或聆听记录。日期变更重合则合并并保留关联信息；节点移除不级联删除歌曲、Memories 或原始 Listening 记录；自动节点删除状态用于避免同节点重复自动生成。此处不决定删除 Track 后音乐时刻如何显示等未讨论情形，也不借节点关系改写原模块删除规则。

实体不等于 Store/表。本文不指定新 IndexedDB 版本号、主键/字段类型、缓存算法或全局播放器代码架构。

## 10. 现有技术基线与技术影响

### 10.1 Existing Baseline：V0.2 功能与路线

uni-app + Vue 3 + HBuilderX，当前 H5、无服务端；Chrome/Edge 验证路线，未开发原生 App/小程序。[C05/S2] 以下沿用 V1.1 的保存进度，不宣称本轮运行验证：

- 本地多视频导入；读取信息 → 提取音频 → 持久化 → 更新 Track 列表。
- 导入阶段反馈、取消、批次结果、空间不足提示；单文件失败可继续下一文件。
- 原视频与提取音频关联保存；提取失败时可保存原视频并用其音轨播放。
- Track 列表恢复、重命名、删除 Hearin 内保存的媒体；不删除外部原始文件。
- 播放/暂停、进度与拖动、上/下一首、自动下一首、四种播放模式、倍速。
- 同 Track 音视频切换保留进度、倍速和播放/暂停状态；切换失败恢复原来源；两次失败保留选中 Track 并允许重试。

V1.0 代码读取记录：IndexedDB 名为 Hearin、版本 1，已有 tracks/media；Track 包含标题、原文件名、时长、导入时间、原媒体引用及可选提取音频引用，媒体 Blob 独立保存；相关写入以事务完成为准。当前 Player 页面持有媒体并在卸载时清理，队列通过页面通信传入元数据快照。README/package 的早期版本字样不能覆盖较新的 V0.2 进度记录。

新增 Playlist、History、私人属性、Statistics、全局 Context/Temporary Queue 不能当作已实现。早期资料“没有数据库”仅属旧阶段，现已有浏览器本地数据库，仍无服务端数据库。

### 10.2 技术影响与后续方案输入

| 影响 | 必须保留的产品结果 / 技术评估议题 |
|---|---|
| 全局持续播放 | 当前页面卸载清媒体的基线不足以满足 C15；后续方案须使页面与媒体生命周期分离，不新增第二个独立播放真相。具体模块/状态库不在此选定。 |
| Context / Temporary Queue | 从单列表播放提升为来源与临时安排协同；保住来源位置、Now 保留队列、Next FIFO 和导航不变。模式交叉冲突先报告。 |
| 视频/纯音频兼容 | 纯音频绕过视频提取，来源能力准确；旧视频、提取失败、直接音频均可加载，不显示无效视频入口。格式/大小/兼容在技术文档定。 |
| 数据升级 | 兼容旧记录缺少新属性；保住标题、媒体、身份；评估升级失败恢复、多页面升级阻塞和旧结构副本验证，不在 IA 设计新表。 |
| 跨页一致性 | 现有元数据快照不得覆盖更新后的 Notes/Emotion/Like Level/标题；删除及系统集合变化与全局播放一致。 |
| 关系与导入协调 | Track/媒体入库与所选歌单归属结果应区分；部分成功、取消、目标歌单失效和关系保存失败需可解释，不能显示假成功。 |
| History 唯一更新 | 每 Track 仅更新最近时间；防止已删 Track 的迟到回调重建孤立历史；写失败不应破坏播放。[保护方式 Proposal] |
| Statistics 计时 | 实际播放区间单一口径，不用 Seek 跳差，不把重复听去重，不因 Mini Player/来源切换双算；暂停停止；保存频率/异常退出/倍速折算后定。 |
| Liked Songs 与排序 | 根据 Track 等级保持系统集合与歌单红心排序一致；不维护冲突的第二套成员真相。 |
| 偏好恢复 | 恢复最后模式/倍速，避免初始化默认值覆盖保存值；不擅自恢复队列/进度/自动播放或视频态。 |
| 资源与容量 | 保留逐文件处理、临时资源释放、异步过期保护、metadata 超时与来源恢复结果；原视频+提取音频双份占用需评估。不得承诺无限容量或永不丢失。 |
| 平台边界 | 按实际需要隔离媒体/持久化与界面，不提前重做技术栈或铺设大量空抽象；具体模块归技术方案。[C05] |
| 可用性与性能 | 长标题/笔记、窄屏、文字标签与主题语义要一致；性能指标基于设备/媒体规模验证，不编造测试结果。视觉和具体反馈交文档 2/3。 |

### 10.3 已识别规则衔接与冲突报告

- **模式与临时安排**：基线单曲循环自动重播、随机模式切换规则，与 C20 临时优先在结束/手动下一首时需要仲裁细化。两者均保留；O15 交互/产品细化确定具体边界，本文件不自动选择覆盖。
- **全局播放与旧卸载清理**：是目标对现有实现的升级差距，不是两个同级产品决定冲突；技术方案必须满足 C15，不能延续卸载停止为最终产品行为。
- **History 清空与时长**：V1.1 的 Open 已由 S7 关闭，清历史不自动清零 Statistics；不再是未决冲突。
- **视频态离开 Player / 当前播放被删或关闭**：连续音频和 Mini Player 保留规则已确认，细节状态处理尚未确认。先列 O01/O16，不自行用清空 Context/Queue 作为兜底决策。

上述细化不阻碍 IA 交付；如后续发现无法同时满足已确认规则，须报告冲突并等待产品决定，不能在技术实现中隐式取舍。

## 11. 功能优先级与版本规划

### 11.1 范围与优先级分开

用户已确认功能的存在和规则，**没有冻结团队 P0/P1 排期**。以下“核心必须实现/计划实现/暂缓”用于收敛 V0.3 交付层次；除明确 C15/C16 必须入本版外，具体分批安排仍是 Proposal，不得借分批取消已确认需求。不将所有功能标 P0，也不把按钮/UI/数据库改造列成产品功能优先级。

| 层次 | 产品能力 | 需求状态 | 开发优先级建议与范围说明 |
|---|---|---|---|
| V0.3 核心必须实现 | 视频导入、音频提取/兜底、统一 Track 与核心播放 | Existing Baseline，继承回归 | P0：保持既有闭环。 |
| V0.3 核心必须实现 | 纯音频直接导入、无视频入口 | Confirmed C16，用户明确纳入 | P0：核心来源能力。格式限制技术评估不能变成移出版范围。 |
| V0.3 核心必须实现 | 全局持续播放、Home/Profile Mini Player 与暂停保留/返回 | Confirmed C15/C17，用户明确纳入 | P0：完成页面间连续聆听；控件细节交后续设计。 |
| V0.3 核心必须实现 | 四个一级页、All Media 及必要集合入口 | 一级 Confirmed；二级承载 IA Proposal | P0：可到达、可回访，不以视觉完成度作为能力定义。 |
| V0.3 核心必须实现 | Play Now/Next/Add、Context/Queue 分离、保留队列、临时优先、FIFO | Confirmed C18–C21 | P0：一致的播放安排闭环；模式交叉先细化。 |
| V0.3 核心必须实现 | 模式/倍速记忆、来源选择与旧数据兼容 | Confirmed C12 + Baseline；兼容质量 Proposal | P0：不能仅保持会话状态。 |
| V0.3 计划实现，可技术评估/分批 | 自定义歌单基本管理、多归属、按红心排序、导入目标/后续调整 | C11/C14/S7 Confirmed；部分管理细节 Proposal | P1：仍在本版计划，批次不得改变关系规则。 |
| V0.3 计划实现，可技术评估/分批 | 分段红心与 Liked Songs、Emotion、Notes | Confirmed C03–C04/C09–C10 | P1：保留全部确认约束，不把清零/保存细节误作范围取消。 |
| V0.3 计划实现，可技术评估/分批 | History 方案 A、Media Overview 与 Statistics | Confirmed C07–C08/S7 | P1：最小回访和三个指标；不附带复杂仪表盘。 |
| V0.3 计划实现，可技术评估/分批 | Light/Dark | Confirmed C13 | P1；主题存储 Proposal、System Open，分别处理。 |
| V0.3 已确认新增范围 | Music Moments 独立入口、自动/手动节点、编辑删除、自然日合并、内容结构与年月时间线 | Confirmed S9/MM01–MM09 | 正式纳入 V0.3；本次未指定 P0/P1、开发顺序或批次，不自行补排期。 |
| 本版可选增强提案 | Home 摘要、Personal Notes Index、About & Local Data、手动成员排序、批量操作、按红心筛选 | Proposal；等级筛选可暂缓已说明 | 不列确认门槛；若时间不足延后，不削减已确认红心排序。 |
| 后续暂缓 | AI/Transcript、时间点笔记、标签、复杂统计、云同步、社交、原生 App | 长期方向或 Proposal，非本版确认范围 | 不在本轮扩展 IA。 |
| 未纳入确认范围 | 搜索、System、断点续播/Context 与 Queue 重开恢复 | Proposal/Open | 后续按所属阶段确认，不因已有技术能力自动上线。 |

### 11.2 分批建议

建议先保障旧数据与视频闭环、纯音频和全局播放，再落实 Context/Queue 规则及偏好，然后接入集合、私人属性、History/Statistics 和主题。每批可运行、可验收、可回退。[Proposal] 具体改造任务、开发顺序、测试环境与估算只在技术方案与开发计划展开。

发布前按获批范围执行第 12 节；如果技术评估影响已确认范围，应先报告再等待用户决策，不以“P1”自行删需求。

## 12. 验收标准

### 12.1 产品验收用例

保留并修订 V1.1 的 A01–A28，新增 A29–A38；这些是产品结果约束，不代表已经运行或通过。Confirmed 规则不得被实现便利性改写；Proposal 的细节须获批后成为相应门槛，排期见第 11 节。UI/反馈、格式兼容和技术测试步骤分别由后续文档细化。

| ID | 场景 | 通过标准 | 性质/依赖 |
|---|---|---|---|
| A01 | 旧库升级并刷新 | 原 Track 数量、标题及媒体引用不丢失；缺少新字段正常显示未设置；旧 Track 可播放。 | Proposal；兼容质量约束 |
| A02 | 正常/混合批量导入 | 已持久化项才进列表；提取失败但保存成功与完全失败分别反馈；单项失败不阻断后续。 | 基线回归 |
| A03 | 取消和空间不足 | 已成功项保留；取消后不处理后续项；事务结束后释放导入状态；存储不足明确提示，无假成功。 | 基线回归 |
| A04 | 页面树与返回 | 四个一级页面及第 4–5 节正式二级页可达；共享页指向同一数据；Home/Profile 可通过 Mini Player 返回完整 Player；空/错误状态原则保持可理解。 | 一级结构/Mini Player Confirmed；二级归属 IA Proposal；O10 只管细化 |
| A05 | 播放与四种模式 | 无临时插播时，播放/暂停、Seek、切歌、自动下一首、四种模式及倍速保持基线；有 Temporary Queue 时验证 C20 的临时优先，模式交叉细节按 O15 补验，不能自行覆盖任一规则。 | Existing Baseline + C20；交叉细化 O15 |
| A06 | 同 Track 音视频切换 | 播放中切换保持播放；暂停时切换保持暂停；进度和速度保留；Track ID 与私人属性不变。 | 基线 + 新属性回归 |
| A07 | 切换失败/快速切换 | 目标失败可恢复；双重失败保留选中 Track 且可重试；旧异步结果不覆盖最新选择，不删除媒体。 | 基线回归 |
| A08 | 自定义歌单关系 | 同 Track 可加入两个自定义歌单；归属彼此独立。不复制媒体文件；重命名一致、移出一个不删全库、删歌单不删 Track 按保留提案验收。 | 多歌单/不复制媒体 Confirmed C11/S7；其余 Proposal，O08 |
| A09 | 成员顺序和队列 | 重开歌单顺序符合获批规则；Playback Context 来源与入口一致，Temporary Queue 独立；播放中编辑按获批快照/同步规则执行。 | Context/Queue 分离 Confirmed C20；成员顺序/变更细节 Proposal/Open O08/O10 |
| A10 | 三级红心分段 | 纵向三部分；点击第 n 部分，第 1 至 n 部分填红；全红为最高。0 为未收藏而非第四档；Track 各入口一致。清零按最终动作另验。 | 已确认 C09；清零动作 O03，排期为建议 |
| A11 | Emotion Track 属性 | 同 Track 设置 A 再改 B 后只剩 B；可清除为未设置；首页、媒体库、播放器及不同歌单均一致。刷新保持保存值。 | 归属/单选/修改/清除/一致性已确认 C03；持久化验收提案；词表 O05 |
| A12 | Notes 字段、归属与展示 | 两字段分别编辑；都有、仅标题、仅正文、皆空均允许；不同歌单引用同 Track 的 Notes。标题可以显示于沉浸式播放器，正文需主动打开备注区完整查看。不强制生成标题或重命名 Track。 | C04 已确认；后两项保留提案；保存交互 O05 |
| A13 | Notes 写入失败与取消 | 保存失败保留输入并可重试；取消不覆盖已存内容；离开未保存编辑按获批规则处理。 | Proposal，O05 |
| A14 | History 方案 A | 连播 A、B、A 后只有 A/B 两行，A 最近时间更新且排最前；每 Track 最多一条，来源切换不产生重复行。重播起点和精确触发按待决规则补验；失败加载不记为聆听。[提案] | 唯一/更新/倒序已确认 C07；边界 O06，排期为建议 |
| A15 | 全库删除 | 取消不改数据；确认后删除库内 Track/媒体并同步删除该 Track 唯一 History；外部原文件仍在。按关系提案清成员、刷新 Liked Songs 并防失效队列。累计时长删除政策等待 O12，不能自行回减；当前 Track/Context/Temporary Queue 的具体状态恢复按 O16 补验。 | 基线 + C07/C10 已确认；关系/队列细节 Proposal/Open O08/O12/O16 |
| A16 | Light / Dark 主题 | Light、Dark 两种均可选择；覆盖主次页面和弹层。切换不改变 Track、进度或私人属性；主题刷新恢复与重置偏好不删媒体按提案补验。System 不纳入确认门槛。 | Light/Dark Confirmed C13；其余 Proposal，O09 |
| A17 | 全局持续播放 | 播放中离开 Player 返回 Home/Profile，音频继续；页面切换无媒体重载/中断、不重置进度；当前 Track、Context、Temporary Queue 不因页面切换而改变。 | Confirmed C15/C20，替换 V1.1 条件门槛 |
| A18 | 可用性 | 窄屏长标题与长笔记可阅读；重要图标有文字名称；键盘可进入和退出弹层；等级不只靠颜色表达。 | 提案，设备范围依赖 O11 |
| A19 | 清空播放历史 | 有多个历史项时清空后列表为空；Track 与原始媒体仍存在且可播放；不通过清空历史擅自清除私人属性。Listening Statistics 的累计实际时长不因清空历史自动清零。 | Confirmed C07 + S7 Statistics 补充；私人属性独立约束 |
| A20 | Liked Songs 自动维护 | 等级从 0 设为 1/2/3 后自动进入，降至 0 自动退出；无需手动维护；不提供独立手动加成员作为必要步骤。 | 已确认 C09–C10；清零动作 O03 |
| A21 | 系统集合与自定义歌单独立 | 同 Track 同时存在 Liked Songs 与多个自定义歌单；红心归零不改变自定义归属，移出自定义歌单不改变 Like Level；Profile 的 Playlists 不计 Liked Songs。 | 已确认 C08、C10–C11 |
| A22 | 自定义歌单按红心排序 | 包含 0/1/2/3 的歌单可选择按红心排序；方向及同级次序遵循获批规则；不要求先实现等级筛选。 | 排序已确认 C11；细节 O03，筛选可暂缓 |
| A23 | Media Overview 当前计数 | 有 N 个 Track 和 M 个自定义歌单时显示 Media=N、Playlists=M；同 Track 加入多个歌单不增加 Media；增删后计数按当前有效库更新。 | 已确认 C08；排期为建议 |
| A24 | 累计实际播放时长 | 按获批计时单位播放一段即增加对应有效播放时长；暂停等待不增加；重复听同一区间再次增加；纯 Seek 到更后位置不按跳跃差增加；清空 History 后累计值仍保留。 | Confirmed C08/S7；倍速/精度/保存 O12 |
| A25 | 模式/倍速跨 Track 与重开 | 修改模式和倍速后切下一 Track 继续沿用；刷新、关闭再打开后恢复最后保存值；Player/Settings 不出现互相覆盖。不得顺带假定自动播放或断点续播。 | 已确认 C12；首次默认值 O09；共享来源实现为提案 |
| A26 | 默认媒体来源 | 视频 Track 有提取音频时默认加载提取音频，可查看原视频；无提取音频的旧/提取失败 Track 保留原视频音轨兜底；纯音频 Track 直接播原音频，不能提供查看原视频。偏好恢复不把上次视频态误当默认。 | C12/C16 Confirmed + Existing Baseline |
| A27 | 导入选择歌单与后续调整 | 用户在导入时选目标歌单，成功项按所选建立关系；导入后从 Track 菜单添加/调整到其他自定义歌单，同 Track 可保留多归属。无选择、部分归属失败依最终规则补验。 | 选择/调整/多归属已确认 C14/C11；边界 O08/O13 |
| A28 | 跨功能一致性 | 同一 Track 从首页、All Media、Player、Liked Songs 和不同自定义歌单读取同一私人属性；历史唯一行不受入口影响；修改爱心不改 Emotion/Notes。 | 已确认关系 C03–C04、C07、C09–C11；刷新协调为提案 |
| A29 | Mini Player 显示与返回 | Home/Profile 正在播放时显示；暂停仍保留；页面切换不使其消失；点击主体返回完整 Player；仅主动关闭当前播放上下文后消失。 | Confirmed C15/C17；按钮与关闭后状态 O01 |
| A30 | 纯音频导入 | 导入获支持的纯音频后创建统一 Track、进入库并可播放；不执行 FFmpeg 视频提取；不提供查看原视频；可同样加入歌单和设置私人属性。 | Confirmed C16；格式/大小/兼容 O07 |
| A31 | 从不同集合 Play Now | 从 All Media、自定义歌单、Liked Songs、Listening History 对 Track 执行 Play Now，立即切换并建立对应来源的新 Playback Context；保留已有 Temporary Queue。 | Confirmed C18–C20；集合成员快照 O10 |
| A32 | Add to Queue | 当前 A 播放中将 B/C 依次 Add to Queue，A 不被打断，B/C 加到已有 Temporary Queue 的末尾。 | Confirmed C18；重复加入 O14 |
| A33 | Play Next FIFO | A 播放时依次对 B/C/D 执行 Play Next，A 不被打断，后续顺序 A → B → C → D；若已有普通待播尾部内容，Next 内容位于其前部。 | Confirmed C18/C21；进行中编辑边界 O14 |
| A34 | 临时优先与 Context 续播 | Context 中 A 后原本为 E；临时安排 B/C 后，后续先 B/C，再回 Context 的 E；Context 的来源和继续位置未因插播丢失。采用无模式冲突的顺序场景验证。 | Confirmed C20；模式交叉 O15 |
| A35 | Play Now 不清临时队列 | 已有临时 B/C 时从另一集合 Play Now X，X 立即播放，Context 更新，B/C 仍保留；后续按临时优先规则，临时安排播完回此次建立的新 Context。本用例不判断旧 Context 的历史保留或其他回退用途。 | Confirmed C18–C20 的一致结果 |
| A36 | 页面切换不改安排 | 在 B/C 临时待播且 Context 有继续位置时切 Home/Profile/Player，当前 Track、Context、Queue 次序均不因页面切换改变。暂停下同样保持。 | Confirmed C15/C17/C20 |
| A37 | Statistics 与 History 独立 | 重复听增加累计时长但同 Track 仍只有一条 History；清空 History 后媒体和累计时长保留；后续播放重新建立唯一历史行且继续累计。 | Confirmed C07/C08 + S7 Statistics 补充 |
| A38 | 关闭播放上下文边界 | 主动关闭后 Mini Player 消失；关闭入口与 Track/Context/Queue 的详细处理只按后续获批交互方案验收，不在本文件预设清空/保留。 | Confirmed C17；Open O01 |
| A39 | 独立入口与模块边界 | Music Moments 位于 Your Space，与 Collections、Your Memories、Your Listening 并列；只跨维度组织，不取代 Listening 行为或 Memories 歌曲属性。 | Confirmed MM01–MM02 |
| A40 | 自动节点生成边界 | 具有代表性的客观聆听时刻自动入时间线，无需确认、无关闭自动生成开关；不要求全部普通播放记录入选；不从行为推断情绪，普通添加 Emotion/Note 不自动建节点。 | Confirmed MM03；不在此定义代表性阈值 |
| A41 | 手动节点与统一结构 | 可直接手动建节点，独立于聆听记录，也可关联歌曲、已有 Emotion/Notes 或活动；手动/自动共用内容规则，未填写项不被强制补齐。 | Confirmed MM03/MM06 |
| A42 | 编辑、删除与不重复生成 | 可编辑内容、日期、歌曲关联及代表歌曲、删除和新建；删节点不删原 Listening、Memories 或歌曲；删自动节点后不再重复自动生成同节点，但可手动重建该日期。 | Confirmed MM04 |
| A43 | 当地自然日合并 | 同一当地自然日的自动/手动内容和多个自动特征归一主节点；同日手动多首保留；改日期与已有节点重合时合并，保留歌曲、情绪、笔记和聆听信息。 | Confirmed MM05 |
| A44 | 跨午夜与历史补录 | 跨午夜连续活动归开始日期且保留完整信息；补录按实际发生日而非创建日归属；主视图每天只一个节点。 | Confirmed MM05/MM06 |
| A45 | 主视图信息上限 | 日期必需；标题仅主动填写时显示、不强制或自动生成；有歌曲才展示歌曲区域；Emotion/Notes 读对应歌曲已有值与摘要；客观特征至多一个，不强制所有内容齐备。 | Confirmed MM06 |
| A46 | 代表歌曲与折叠内容 | 自动选当日一首代表歌曲，用户指定优先；主视图一首；手动添加的其他歌曲在折叠详情保留可查看，不被系统选择删除；未选中的其他自动候选不进折叠详情。 | Confirmed MM06 |
| A47 | 歌曲属性与笔记编辑 | 每 Track 最多一个主要 Emotion，同日不同歌曲可不同；Notes 沿用原体系，节点不另设情绪/笔记；需编辑笔记时进入对应歌曲原 Notes 入口。 | Confirmed MM07 |
| A48 | 年月时间线 | 纵向连续，支持年/月分组及快速跳转；默认最新、可切最早；按事件日期排序，补录不按创建日排。 | Confirmed MM08 |
| A49 | 视觉概念与冻结边界 | 保留不规则纵向星河概念、轻微不规则曲线、沿轨节点及年月分隔；蓝绿色/柔和光晕为可用方向；不将轨道位置、排布、形态、间距、卡片或左右交错当成已冻结规范。 | Confirmed MM09；视觉细化留 Figma |

### 12.2 交付与评审条件

1. C01–C21 及 S7 的结构/Statistics 补充在页面、流程、数据、范围和验收中一致；本轮不再扩展 IA。
2. 第 14 节剩余项交所属阶段，不阻碍 IA 评审；实现相关能力前解决其细化，不借此重新讨论已经确定的原则。
3. 开发后区分静态检查、真实浏览器验收和未验证风险；本文只进行了文档一致性检查。
4. 本最终候选版等待用户评审；不自行开始交互设计、UI 或代码实现。

### 12.3 决策与验收追溯

| 决策 | 对应业务/实体 | 验收或审查依据 |
|---|---|---|
| C01–C02 | 私人聆听库、统一 Track、记忆表达 | 第 1–3/9 节；A08/A11–A12/A28/A30，产品定位不虚构量化指标。 |
| C03–C04 | Track 的 Emotion、Notes | 第 8.10/9 节；A11–A13/A28。 |
| C05–C06 | 技术路线、长期方向及范围边界 | 第 2/10/11/15 节范围审查，不要求将远期能力实现来“通过验收”。 |
| C07–C08 | History、Statistics、Media Overview | 第 8.11/9 节；A14–A15/A19/A21/A23–A24/A37。 |
| C09–C11 | Like Level、Liked Songs、自定义歌单 | 第 8.8–8.9/9 节；A08/A10/A20–A22/A28。 |
| C12–C14 | 偏好、主题、导入目标及后续调整 | 第 8.3/8.7/8.13/9 节；A16/A25–A27。 |
| C15/C17 | 全局持续播放与 Mini Player | 第 5.3/8.6/9 节；A17/A29/A36/A38。 |
| C16 | 纯音频 Track 与直接资源 | 第 8.2/9 节；A26/A30。 |
| C18–C21 | 三种操作、Context/Temporary Queue | 第 8.4–8.5/9 节；A31–A36。 |
| MM01–MM09 | Music Moments 定位、来源、节点规则、歌曲属性及时间线 | 第 8.14/9 节；A39–A49；视觉只确认概念。 |

## 13. 已确认产品决策登记表

保留原编号 C01–C14，新增 C15–C21，不重编号。C06 是长期方向；C13/C14 行内明确的 System/未选目标等 Open 只限定剩余细节，不降低其中 Confirmed 的规则。

| ID | 决定 | 依据 |
|---|---|---|
| C01 | **已确认**：Hearin 定位为私人聆听库，将私人媒体统一抽象为 Track，像音乐一样播放、连续切换和管理。 | S2 |
| C02 | **已确认**：产品希望成为承载私人回忆的地方，记录用户与声音之间的情绪和记忆。 | S1 用户明确表达 |
| C03 | **已确认**：Emotion 是 Track 自身的个人属性；每条 Track 仅一种主要情绪，可修改或清除；首页、媒体库、播放器及不同歌单一致。 | S1、S6 |
| C04 | **已确认**：Personal Notes 是 Track 自身的个人属性；Note Title 与 Note Content 分别编辑，均可为空；标题可以显示于沉浸式播放器，正文需主动打开备注区域才能完整查看。 | S1、S6 |
| C05 | **已确认**：当前路线为 uni-app + Vue 3 + HBuilderX，先做 H5；没有服务端，不提前替换技术栈或一次开发全部远期功能。 | S2，S4 |
| C06 | **已确认（长期方向）**：包含 Playlist、多级收藏、历史、情绪、笔记；字幕/转录、AI 与移动端为后续方向。 | S2；长期方向不等于已承诺 V0.3 全量交付 |
| C07 | **已确认**：Listening History 采用方案 A，每 Track 最多一条；再次播放更新最近播放时间，倒序展示；可清空且不删媒体；删除 Track 同步清理历史。 | S6 |
| C08 | **已确认**：Profile 的 Media Overview 展示 Media（当前 Track 总数）、Playlists（自定义歌单数）、Listening Time（累计实际播放时长）；暂停不计、重复听重复计、Seek 跳过的时间不计。 | S6 |
| C09 | **已确认**：Track 的红心纵向分为三部分；点击某部分填红该部分及之前部分，全红为最高；Like Level 为 1/2/3，0 为未收藏而非第四档。 | S6 |
| C10 | **已确认**：Like Level > 0 自动进入系统生成的 Liked Songs，归零自动退出；无需手动维护；它与自定义歌单独立。 | S6 |
| C11 | **已确认**：同一 Track 可加入多个自定义歌单；自定义歌单支持按红心等级排序；按等级筛选为可暂缓的增强功能。 | S6 |
| C12 | **已确认**：记住用户上一次播放模式与倍速；切换 Track 沿用，重新打开应用恢复；视频 Track 默认媒体来源为提取音频，可切换查看原视频。纯音频来源规则由 C16 补充，不提供原视频。 | S6；音频优先已有 V0.2 基础；S7 细化适用来源 |
| C13 | **已确认**：主题提供 Light、Dark。**提案/待定**：System 跟随系统；首次默认主题尚未确定。 | S6 |
| C14 | **已确认**：导入时支持用户选择目标歌单；导入后可通过 Track 操作菜单添加或调整所属歌单。**待定**：不选择歌单的默认行为。 | S6 |
| C15 | **Confirmed**：全局持续播放；离开沉浸式 Player 返回 Home/Profile 后音频继续；页面切换不重载或中断媒体；Home/Profile 有 Mini Player，主体返回完整 Player。 | S7 |
| C16 | **Confirmed**：V0.3 支持常见纯音频直接导入；不走 FFmpeg 视频提取；统一创建 Track 入库；无原视频，不提供查看原视频。 | S7 |
| C17 | **Confirmed**：Home/Profile 的 Mini Player 在播放及暂停时均显示，只有用户主动关闭当前播放上下文后才消失；主体进入完整 Player。快捷按钮、关闭入口及关闭后 Track/Context/Queue 状态仍为 Open。 | S7 |
| C18 | **Confirmed**：Play Now 切换当前 Track 并建立新的 Playback Context；Add to Queue 不打断播放、加入 Temporary Queue 末尾；Play Next 不打断播放、加入 Temporary Queue 前部。 | S7 |
| C19 | **Confirmed**：Play Now 立即切到新 Track、更新 Playback Context，保留已有 Temporary Queue，不自动清空或删除原临时待播内容。 | S7 |
| C20 | **Confirmed**：Playback Context 表示播放来源及继续位置；Temporary Queue 表示用户临时待播安排；二者独立，临时内容优先，播完返回当前有效 Context，插播不丢原位置，页面切换不改变二者。 | S7 |
| C21 | **Confirmed**：连续 Play Next 按添加顺序排列；A 播放时依次对 B/C/D 执行，顺序为 A → B → C → D，不采用后添加者先插播。 | S7 |

**S7 结构性补充（Confirmed，未占用或改写 C 编号）**：四个一级页面 Home/Player/Profile/Settings；自定义歌单只引用、不复制媒体；Listening Statistics 与 History 独立且清空 History 不自动清零统计。对应第 4–9 节及 A04/A08/A19/A24/A37。

登记规则：后续文档可以细化，不能未经用户确认更改本表。S7 对 V1.1 Open 的关闭直接生效，无需通过历史缺失回复再次确认。

### 13.1 Music Moments 增补决定登记（2026-11-28）

以下 MM 编号仅登记本轮新增确认，不重编或改写 C01–C21；以 S9 为直接依据。

| ID | 已确认决定 | 规则与验收 |
|---|---|---|
| MM01 | Music Moments 正式纳入 V0.3，以歌曲为主体、时间为线索，组织有连续性的私人音乐轨迹。 | 第 8.14.1 节；A39 |
| MM02 | Your Space 中独立入口；Collections 组织内容，Memories 管情绪/歌曲 Notes，Listening 管客观行为，Moments 跨维度组织呈现。 | 第 8.14.2 节；A39 |
| MM03 | 自动识别代表性客观时刻直接入线、无确认/关闭开关；不推断情绪、不因普通 Emotion/Note 添加而建节点；手动可独立于聆听且统一结构。 | 第 8.14.3 节；A40–A41 |
| MM04 | 可编辑内容/日期/歌曲/代表歌曲、删除/手动新建；删除仅移除节点且记住自动节点删除状态，不重复自动生成同节点，仍可手动重建该日。 | 第 8.14.4 节；A42 |
| MM05 | 按当地自然日一日一主节点，同日合并；跨午夜活动归开始日并保完整信息；历史补录依发生日；改期重合合并且保留全部规定信息。 | 第 8.14.5 节；A43–A44 |
| MM06 | 日期必需、标题自填可选；主视图一首代表歌曲/至多一个客观特征；用户选曲优先；其他手动歌曲保留折叠区，未选自动候选不进入。 | 第 8.14.6 节；A44–A46 |
| MM07 | Emotion、Notes 均沿用 Track 属性；每歌最多一个主要情绪；无节点级笔记系统，编辑跳歌曲原 Notes 入口。 | 第 8.14.7 节；A47 |
| MM08 | 纵向连续，年/月分组与快速跳转；最新默认、可最早；按实际事件日期排序。 | 第 8.14.8 节；A48 |
| MM09 | 视觉概念为 Organic Constellation Timeline；具体布局和组件外观未冻结，留 Figma 探索。 | 第 8.14.9 节；A49 |

## 14. 待决策事项

这些是细化待办，**不阻碍本轮 IA 交付，也不增加 IA 范围**。原 O01 的持续播放与 Mini Player 是否存在、O07 的纯音频是否纳入、O12 的清历史是否清零统计均已关闭；下面保留编号仅对应缩小后的剩余议题。原 O04（私人属性归属）已关闭，原 O02 的泛化“补找历史”不再作为交付前提。

| ID | 真正未决内容（Open） | 所属阶段 | 不可改变的已确认边界 |
|---|---|---|---|
| O01 | Mini Player 快捷按钮数量/功能、关闭入口、关闭后 Track/Context/Queue 状态；一级导航控件形式；其他页是否显示组件、视频态离开时呈现 | 交互设计 | Home/Profile 播放和暂停均保留、主体回 Player、主动关闭才消失；跨页音频继续。 |
| O03 | 红心清零与反馈、三档文字名、红心排序方向/同级次序、Liked Songs 默认排序 | 交互设计 / 产品细化 | 三分段累积填红、0 非第四档、系统集合自动维护、歌单按等级排序不再待定。 |
| O05 | Emotion 词表；Notes 保存/编辑、长度、未保存退出与空记录处理 | 产品细化（词表/长度）/ 交互设计 | Track 归属、情绪单选可清除、双字段可空及正文主动打开固定。 |
| O06 | History 精确更新边界、同时间值次序、重播起点 | 产品细化 / 交互设计 | 每 Track 唯一、再听更新、倒序、清空不删媒体、删 Track 清历史固定。 |
| O07 | 纯音频格式白名单、大小限制、浏览器兼容、非法或损坏资源处理；重复文件策略 | 技术方案（兼容/限制）/ 产品细化与交互设计（重复/反馈） | V0.3 支持常见纯音频直接导入已经确定，不走 FFmpeg、不提供原视频。 |
| O08 | 不选目标歌单的默认行为；歌单同名/同歌单重复成员、默认顺序、删除确认 | 产品细化 / 交互设计 | 用户可选目标、导入后可调整，多歌单、不复制媒体、红心排序固定。 |
| O09 | 首次默认主题/速度/模式；System 是否纳入、主题持久化、偏好重置范围 | 产品细化 / 交互设计 | Light/Dark 和最后模式/倍速跨 Track/重开恢复已确认。 |
| O10 | Home 摘要、Profile 具体布局；来源集合动态/快照与播放范围、播放中集合变更 | 产品细化 / 交互设计 | 不增加页面或新功能；三项概览、Context 来源和继续位置、导航不改 Context/Queue 固定。 |
| O11 | 团队优先级建议是否接受；设备/浏览器、库规模、性能门槛与交付批次 | 技术方案与开发计划 / 产品评审 | 全局持续播放和纯音频必须在 V0.3 范围；不自行删已确认需求。 |
| O12 | Listening Time 倍速计算、精度、保存频率、异常关闭保存；删 Track/重置偏好是否影响累计值 | 产品细化 / 技术方案 | 实际播放计入，暂停不计、重复听再计、Seek 不计；清 History 不自动清零已确认。 |
| O13 | 导入目标选择时点/形式、是否一次多选、归属失败结果、导入后自动播放 | 交互设计 / 产品细化 | 用户选择与系统自动分配区分，不选目标行为不预设。 |
| O14 | Playback Queue 面板、拖动/删除/清空；重复 Track 是否可加入 Temporary Queue；消费期间继续插播的具体反馈 | 交互设计 | 不打断当前播放、Next 前部且连续 FIFO、Add 末尾、Now 保留、临时优先固定。 |
| O15 | 单曲循环/随机模式、自动结束与手动上/下一首如何衔接临时优先；Context 结束边界 | 产品细化 / 交互设计 | 保留既有模式与 C20，不用实现惯例自动覆盖；见第 10.3 节冲突报告。 |
| O16 | 删除当前 Track/来源集合时 Context 继续位置和 Temporary Queue 的失效项及当前播放如何恢复 | 交互设计 / 技术方案 | 删除 Track 清历史；不复制媒体；不得默认为删除一项就清空全部临时安排。 |

上述事项由后续对应文档细化；新的规则如影响已确认行为，应先报告冲突，再等待用户决策。搜索、复杂统计等未纳入功能不借 Open 表进入本版。

## 15. 文档体系与职责边界

后续采用四份核心文档；可以相互引用，不互相替代或重复展开同一内容。

| 文档 | 负责回答与覆盖 | 不在该文档展开 |
|---|---|---|
| 1. 产品需求与信息架构（本文件） | 产品是什么、需求与功能、页面组织、核心实体关系、V0.3 范围、确认决定与产品验收结果。 | 按钮步骤、详细状态反馈、UI 规范、具体代码/数据库设计。 |
| 2. 核心交互设计 | 如何操作、系统响应、跳转和状态变化、空/错/异常；Mini Player、Playback Queue、歌单、红心、Emotion、Notes、导入。 | 不重新定义 C01–C21，不承担视觉 token 或代码架构。 |
| 3. UI 视觉设计规范 | 页面外观、Light/Dark、颜色字体间距组件、Figma 页面/组件组织。 | 不用视觉稿暗中改变业务顺序、范围或数据归属。 |
| 4. 技术方案与开发计划 | 基于 V0.2 实现全局播放器、视频/纯音频兼容、迁移、模块边界、开发顺序、风险与测试。 | 不以实现方便替代产品决定，不把技术惯例升级为确认需求。 |

本文件保留的基线细节用于说明现状和约束，不是新架构设计。已确认红心点击、Mini Player 主体跳转等只记录既定产品行为，不继续细化控件位置、反馈或手势。

后续文档以本最终候选版经用户评审后的决定为依据；可以细化，不能未经确认改变已冻结需求。如发现技术实现与产品要求冲突，先报告冲突、影响与最小方案，再等待产品决策。文档 2–4 只在用户授权后开展，本轮不自动创建或实现。

## 16. V1.1 → V1.2 修订记录与自检

### 16.1 版本记录

| 版本 | 日期 | 内容 |
|---|---|---|
| V1.0 | 2026-11-04 | 建立独立 PRD/IA；区分来源、基线、提案与待定。 |
| V1.1 | 2026-11-04 | 修正六项决定：History 方案 A、三项概览、Track 私人属性、红心/Liked Songs、持久偏好及 Light/Dark、导入目标。保留 A01–A28。 |
| V1.2 | 2026-11-04 | 在 V1.1 上收敛为 16 节：纳入 C15–C21、四页层级/映射、纯音频与全局播放、Context/Queue、独立 Statistics；保留并更新 A01–A28，补 A29–A38；明确文档边界和阶段性 Open。 |
| V1.2 定向复核 | 2026-11-04 | 仅修正三项及交叉引用：收敛 Play Now 的旧 Context 表述；第 5.1 节改为一级页面职责且不预设四个 Tab；将 Personal Notes Index、About & Local Data 移出基础页面树，保留为可选增强提案。C01–C21、队列规则、范围、全部验收用例与 Open 清单不变。 |
| V1.2 Music Moments 增补 | 2026-11-28 | 按 S9 在第 8.14 节新增九项产品规则；同步范围、独立入口、页面职责/映射、产品关系、决定登记 MM01–MM09 与验收 A39–A49。保持版本及 16 章体系；旧模块冲突仅记录于第 16.5 节，不自行改写。 |

### 16.2 定向修订摘要

- 保留定位、C01–C14、视频基线、数据一致性/迁移/容量/异步风险和原验收价值；原章节按最终交付结构重排，而非重新开展产品讨论。
- 关闭“是否全局播放/是否 Mini Player/是否纯音频/清历史是否清统计”等旧 Open，新增 C15–C21；Home/Profile 的 Mini Player 不再是可有可无的提案。
- 拆分播放来源 Context 与 Temporary Queue；明确 Now 建新来源保留临时安排、Next 连续 FIFO、临时优先与续回位置。旧“单队列快照”改为未确认的集合成员策略，不能替代确认规则。
- Track 资源关系补纯音频分支，Statistics 从 History 独立；保留模式与临时安排衔接为明确冲突细化议题，不静默选规则。
- 建立四份文档边界，移走本阶段不应决定的详细交互、视觉与新数据库实现；保留其风险/结果约束及阶段性待办。

本次 V1.2 定向复核仅调整上述三处及第 5–7、9、11–12 节必要交叉引用。旧 Context 的存留与其他回退用途不在此作产品决定，也不新增 Open 项；两个可选界面继续保留提案价值，不计入基础页面。

### 16.3 最终文档自检结果

以下为文档内容检查，**不是代码测试或浏览器验收**。

| 项 | 检查结果 | 依据 |
|---|---|---|
| 1 | 四个一级页面完整 | 第 4–5 节 Home/Player/Profile/Settings。 |
| 2 | 基础二级页均有规范归属与入口 | 第 4.1/5.2 节，共享页返回调用来源；两项可选增强另列第 4.2 节。 |
| 3 | 要求的功能模块完整列出 | 第 6–7 节导入/播放/组织/私人属性/历史/概览/设置。 |
| 4 | 职责无相互冲突的独立副本 | 共享模块一个业务责任，Mini Player 非页面、不独立持有 Context。 |
| 5 | Track/Playlist/History/Statistics 关系一致 | 第 9 节；History 一对零或一，Statistics 独立。 |
| 6 | Like Level / Liked Songs 正确 | 自动 >0 进入、=0 退出，与自定义歌单独立。 |
| 7 | Emotion/Notes 统一归 Track | C03–C04、第 8.10/9 节、A11–A12/A28。 |
| 8 | 全局播放贯穿结构/流程/数据 | C15/C17、第 4–9 节、A17/A29/A36。 |
| 9 | Context/Temporary Queue 分离 | 第 8.4–8.5/9 节、C20、A31–A36。 |
| 10 | Play Now 保留临时安排 | C19、A31/A35，不自动清空；临时安排结束返回新 Context，不规定旧 Context 历史保留或其他回退用途。 |
| 11 | 连续 Play Next FIFO | C21、第 8.5 节、A33，A→B→C→D。 |
| 12 | 纯音频在 V0.3 范围 | C16、第 2/8.2/11 节、A30，无 FFmpeg/视频入口。 |
| 13 | C15–C21 全部登记，旧编号保留 | 第 13 节 C01–C21。 |
| 14 | 已确认规则未重新列 Open | 第 14 节仅剩细化；O04/O02 移除，O01/O07/O12 缩小。 |
| 15 | IA 未展开新交互/视觉/技术实现 | 第 15 节明确分工；现有基线记录与产品结果保留。 |
| 16 | 范围/非目标/优先级清楚 | 第 2/11 节；确认范围和团队建议分开，不全标 P0。 |
| 17 | 真正未决项保留且有阶段 | 第 14 节；包括 O15 冲突衔接，不阻碍 IA 交付。 |

### 16.4 仍未解决但不阻碍 IA 交付

Mini Player 控制/关闭状态、队列编辑及重复项、情绪词表、Notes 保存与红心清零、模式/临时安排仲裁、历史精确触发/重播点、时长倍速与异常保存、格式兼容/限制、不选歌单默认、System/首次默认、集合动态变化、删除播放项恢复、交付批次及设备门槛。均按第 14 节所属阶段处理；没有为减少 Open 而替用户决策。

本次仅产出文档：未修改 Hearin 项目代码、数据库或 Git 状态；未安装依赖、运行构建、提交或推送。保留 V1.0/V1.1 供追溯。最终候选版交用户评审，至此停止本轮 IA 扩展，不自动进入下一阶段。

### 16.5 Music Moments 增补核对与既有差异记录（2026-11-28）

**本轮改动**：在原 V1.2 内增补第 8.14.1–8.14.9 节，登记 MM01–MM09、A39–A49，并添加 Music Moments 必要的范围、入口、模块职责和产品关系引用；原 C01–C21、A01–A38 与其他模块正文保留。版本不升级，不另生一份需求文档。

**定位核对**：Music Moments 与既有《核心交互设计说明 V1.1》的 Collections/Your Memories/Your Listening 职责可共存。Emotion 与 Notes 仍归 Track；新节点不等于 History 回访索引或每次播放事件；手动独立节点不强制发生过聆听，也不借节点编辑增加第二套歌曲笔记。既有“新写 Note 先有 Emotion”规则不在本轮修改；节点标题不是歌曲 Notes。

**既有差异，先记录、不自行修改冻结决策**：

| 议题 | 原 PRD V1.2 | 已有核心交互 V1.1 | 本轮处理 |
|---|---|---|---|
| Your Space 命名与承载 | 原树以 Profile 为一级职责，未列三个分区。 | 第 2 节 Profile/Your Space 最终命名、分区位置及独立路由待确认。 | 本轮已确认 Music Moments 位于 Your Space 且与三模块并列；只对接该入口，不全局重命名旧页面。 |
| 删除 Track 与历史 | 多处写删除 Track 清对应 History，事件模型未展开。 | U1 区分最近索引与历史事件；已发生事件必须保留，删除后最近列表展示仍待细化。 | Music Moments 删除不删原 Listening；不借本功能改写 Track 删除及历史留存规则。 |
| Mini Player | C17 等仍记录用户主动关闭情形。 | U2 已改为不提供主动关闭入口。 | 属既有未同步冲突；本轮不改 Mini Player。 |
| Your Listening 范围、搜索和 System | 原范围只列最小概览，搜索/System 尚未确认。 | U3 已确认 Recent Activity 与四项 Insights/时间选项；U4/U5 确认两级搜索；System 已确认。 | 不借本次增补扩大或缩减这些模块；记录需另行同步，不重新判定已确认规则。 |

Music Moments 的新增规则未发现必须改写上述模块才能成立的直接冲突。自动代表性时刻使用 Listening 的客观信息，不把事件留存、可见 History 索引和 Moments 日期节点混为一体。原文件过往“IA 不再扩展”等收敛表述保留为阶段记录；本轮 S9 明确授权的 Music Moments 是此次限定增补。

**未冻结边界**：只确认不规则纵向星河视觉概念；轨道位置、歌曲排布、节点形态、间距、卡片、左右交错留待 Figma。代表性识别的阈值/算法及数据库/API 不在本次决定范围内，未编写默认方案；未增加节点详情页、通知、筛选器或分享等功能。

**文档自检**：16 个一级章节、C01–C21 与 A01–A38 保留；MM01–MM09 对应九个规则小节，A39–A49 覆盖来源、手动独立、删除记忆、自然日/午夜/改期合并、代表歌曲/折叠内容、歌曲属性、年月排序与视觉边界。Music Moments 仅有一个 Your Space 独立入口，无节点级情绪/笔记归属或技术实现细节。此项检查不代表代码实现或浏览器验收。
