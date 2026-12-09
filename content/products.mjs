export const site = {
  name: "Haru 软件集",
  subtitle: "为认真生活的你，做一点好用的软件。",
  origin: "https://scj040921.github.io",
  base: "/haruapps/",
  author: "scj040921",
  contentReviewedAt: "2026-10-15T00:00:00+08:00",
};

export const products = [
  {
    id: "resume-studio",
    releaseHighlights: {
      tag: "v0.9.11",
      items: [
        ["笔试复盘", "按题号或标题直接跳转，返回时继续上次浏览的位置。"],
        ["面试练习", "优化标记后切题与随机抽题，处理空题库和只有一题的情况。"],
      ],
    },
    name: "拾简",
    english: "Resume Studio",
    repo: "scj040921/resume-studio",
    icon: "resume-studio.png",
    number: "01",
    category: "效率 · 求职",
    color: "violet",
    tagline: "从一份简历，到下一段旅程。",
    description: "把简历、心仪的岗位和面试准备放在一起，让每一步求职都有条理。",
    platforms: ["Windows", "Android"],
    requirements: "Windows 10 2004 及以上 · x64；Android 8.0 及以上",
    summary: "电脑认真打磨，手机随时准备。",
    detail:
      "在电脑上编辑简历、预览并导出 PDF，在手机上查看资料、准备面试。收藏岗位、跟进投递，再用自己的 WebDAV 服务连接两端。",
    features: [
      {
        icon: "document",
        title: "让内容成为主角",
        text: "多份简历、模块排序与模板预览，支持照片、字体和排版设置。导出 PDF 只包含你实际填写的内容。",
      },
      {
        icon: "briefcase",
        title: "让求职进展有迹可循",
        text: "收藏职位，记录投递时间线，保存简历快照，关联笔试与面试日程，把复盘留给下一次机会。",
      },
      {
        icon: "cards",
        title: "把面试资料变成题卡",
        text: "导入 Markdown、TXT、DOCX 或文字型 PDF，按标题拆题，隐藏答案自测，分别记录记住与未掌握的题目。",
      },
      {
        icon: "sync",
        title: "在自己的设备间继续",
        text: "Windows 与 Android 通过你配置的 WebDAV 同步资料。账号密钥分别留在本机，冲突时由你选择保留方向。",
      },
    ],
    steps: [
      "安装并创建第一份简历",
      "选择模板，完善并预览内容",
      "导出 PDF，记录一次投递",
    ],
    notes: [
      "当前提供 PDF 导出，没有 Word 导出。",
      "AI 优化需要自行配置兼容接口；仅在主动请求时发送相关内容。",
      "WebDAV 同步包以明文保存在你选择的服务器，请使用个人目录。",
    ],
    sourceDocs: [
      "README.md",
      "docs/INSTALLATION.md",
      "docs/ANDROID.md",
      "docs/UPDATES.md",
    ],
  },
  {
    id: "haruphoto",
    releaseHighlights: {
      tag: "v1.3.12",
      items: [
        ["按序号跳转", "在查看器按 Ctrl+G，输入照片序号直接跳转。"],
        ["返回图库定位", "从查看器回到当前结果，在图库中找到对应照片。"],
      ],
    },
    name: "Haruphoto",
    english: "Photo Album",
    repo: "scj040921/haruphoto",
    icon: "haruphoto.png",
    number: "02",
    category: "影像 · 整理",
    color: "sage",
    tagline: "让值得记住的瞬间，再次被看见。",
    description:
      "一个属于本机的照片空间。整理、收藏、对比，在照片与地点之间重温生活。",
    platforms: ["Windows"],
    requirements: "Windows 10 1809 及以上 · x64，或 Windows 11 x64",
    summary: "少一点寻找，多一点欣赏。",
    detail:
      "把散落在文件夹里的照片带入同一座图库。用分类、评分和收藏理清线索，再用大图、对比和地图相册，慢慢看见那些熟悉的日常。",
    features: [
      {
        icon: "grid",
        title: "把照片整理成自己的秩序",
        text: "导入文件或文件夹，通过分类、收藏、评分与筛选组织照片，在网格与原比例瀑布流之间选择喜欢的浏览方式。",
      },
      {
        icon: "image",
        title: "给每张照片一点空间",
        text: "大图预览、缩放平移、胶片条与全屏浏览。2–4 张对比选片与同步缩放，让相近的瞬间更容易选择。",
      },
      {
        icon: "map",
        title: "在地图上重温一次出发",
        text: "地图相册支持搜索地名、定位地点和放置照片。照片、地点记录和批注保存在本机；底图与地点搜索需要联网。",
      },
      {
        icon: "heart",
        title: "让日常浏览更合心意",
        text: "浅色与深色主题、外观设置和可关闭的动效。可配置文件夹自动扫描，让新增照片进入自己的整理节奏。",
      },
    ],
    steps: [
      "安装并导入一个照片文件夹",
      "建立分类，收藏喜欢的照片",
      "打开大图或地图，重新发现回忆",
    ],
    notes: [
      "目前仅提供 Windows x64 版，没有 Android 版。",
      "安装器尚未商业代码签名；请从本页官方发行地址下载并核对校验值。",
      "地点搜索会把输入的地名发送给 OpenStreetMap Nominatim，地图底图的地名语言由图块服务决定。",
    ],
    sourceDocs: [
      "README.md",
      "docs/RELEASE_NOTES_v1.3.8.md",
      "docs/UPDATE_CHANNELS.md",
    ],
  },
  {
    id: "harumusic",
    releaseHighlights: {
      tag: "v0.1.16",
      items: [
        [
          "切歌状态更清楚",
          "新曲准备播放前保留上一首的封面和歌词，播放栏显示缓冲状态。",
        ],
        ["Windows 桌面歌词", "歌词高亮跟随实际播放时间，缓冲时暂停。"],
      ],
    },
    name: "HaruMusic",
    english: "Music Player",
    repo: "scj040921/HaruMusic",
    androidRepo: "scj040921/haruapps",
    androidMin: "7.0",
    icon: "harumusic.png",
    number: "03",
    category: "音乐 · 聆听",
    color: "sage",
    tagline: "给音乐留一点空间。",
    description: "Windows 和 Android 音乐播放器，让播放、歌词与曲库陪伴日常。",
    platforms: ["Windows", "Android"],
    requirements: "Windows x64 · Android 7.0 及以上",
    summary: "打开音乐，享受当下。",
    detail:
      "在电脑或手机上聆听音乐，浏览曲库与歌词，按自己的习惯调整播放设置。",
    features: [],
    steps: [
      "选择 Windows 安装包或 Android APK",
      "安装并打开 HaruMusic",
      "浏览音乐，调整播放设置",
    ],
    notes: [
      "音乐内容与服务的可用性取决于对应服务及其使用条款。",
      "HaruMusic 基于 AlgerMusicPlayer，源码与许可信息见项目仓库。",
    ],
    sourceDocs: ["README.md", "LICENSE"],
  },
  {
    id: "harutv",
    releaseHighlights: {
      tag: "v0.4.1",
      items: [
        [
          "桌面网页点播",
          "从搜索结果进入应用内的网页播放器，选择可用线路和剧集。",
        ],
        ["保留观看进度", "在观看记录找到已播放内容，方便回到之前的位置。"],
      ],
    },
    name: "haruTV",
    english: "Windows 影视播放器",
    repo: "scj040921/haruTV",
    prereleaseChannel: "preview",
    icon: "harutv.png",
    number: "04",
    category: "影视 · 发现",
    color: "violet",
    tagline: "从发现下一部，到接着看完。",
    description:
      "面向 Windows 的影视发现与播放应用。浏览推荐和厂牌目录、搜索片名，并从观看记录继续。",
    platforms: ["Windows"],
    requirements: "Windows x64",
    summary: "在同一个窗口里找片和续看。",
    detail:
      "首页适合随手挑选，分类和厂牌目录适合按偏好浏览。找到作品后，可搜索可用片源，并在本机记录观看进度。",
    steps: [
      "下载 Windows x64 预览版",
      "安装并打开 haruTV",
      "浏览首页或搜索片名",
    ],
    notes: [
      "当前公开发行是开发预览版，安装包未做商业代码签名。",
      "目录与推荐用于发现影片，实际播放取决于所选片源和网络。",
      "应用在本机保存观看进度，部分网页片源可能要求在站点内完成验证。",
    ],
    sourceDocs: ["HARUTV.md", "NOTICE.md"],
  },
];
