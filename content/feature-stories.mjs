// Website illustrations explain actual features with fictional sample content.
export const featureStories = {
  "resume-studio": [
    {
      id: "resume",
      label: "简历与 PDF",
      icon: "document",
      visual: "templates",
      kicker: "WRITE · ARRANGE · EXPORT",
      title: "一份经历，找到适合自己的表达。",
      description:
        "先把经历写清楚，再决定它如何呈现。多份简历、模块排序和模板预览，让你为不同岗位保留独立的准备，而不是反复覆盖同一个文件。",
      points: [
        [
          "内容与版式一起打磨",
          "设置照片、字体、字号、行距和强调色，按需要移动或隐藏模块。",
        ],
        [
          "示例帮你理解，实际内容由你填写",
          "模板中的示例用于预览，导出前检查实际内容、分页和联系方式。",
        ],
        [
          "把投递版本留住",
          "导出 PDF，结合历史版本和投递快照，回看自己当时发出的内容。",
        ],
      ],
      guide: "resume-pdf",
      guideLabel: "查看简历编辑与 PDF 导出教程",
      caption: "版式功能示意 · 虚构简历与简化模板，非应用截图",
    },
    {
      id: "applications",
      label: "岗位与投递",
      icon: "briefcase",
      visual: "applications",
      kicker: "SAVE · FOLLOW UP · REVIEW",
      title: "心仪的岗位，不再散落在聊天和网页里。",
      description:
        "把职位线索、投递记录与后续安排放进同一条求职路径。准备面试时，可以回到岗位要求，也能找到那次投递关联的简历内容。",
      points: [
        [
          "收藏具体职位",
          "通过链接、分享文本或内置浏览器手动收藏；重复收藏时保留已写好的备注。",
        ],
        [
          "记下进展与安排",
          "记录投递时间线，关联笔试、面试或截止日程，减少来回查找。",
        ],
        [
          "给下一次留一点经验",
          "保留简历快照和复盘记录，回顾每次机会中的收获。",
        ],
      ],
      guide: "resume-install",
      guideLabel: "从安装和创建第一份简历开始",
      caption: "求职流程示意 · 虚构岗位与示例状态，非应用截图",
    },
    {
      id: "interview",
      label: "面试题卡",
      icon: "cards",
      visual: "interview",
      kicker: "IMPORT · RECALL · REPEAT",
      title: "从“看过了”，到真的能回答。",
      description:
        "把长篇资料拆成一道道题，每次专注一个问题。先尝试回忆，再核对答案，用掌握标记决定下一轮该练什么。",
      points: [
        [
          "沿着标题拆分题目",
          "支持 Markdown、TXT、DOCX 与文字型 PDF，导入前选择标题层级并预览。",
        ],
        [
          "隐藏答案，主动回忆",
          "逐题阅读，通过点击、滚轮或方向键切题，按自己的节奏练习。",
        ],
        [
          "把时间留给薄弱部分",
          "分别记录已记住与未掌握，筛选需要再次复习的问题。",
        ],
      ],
      guide: "resume-interview",
      guideLabel: "查看题库导入与背诵教程",
      caption: "题卡功能示意 · 示例题目，非应用截图",
    },
    {
      id: "sync",
      label: "跨端同步",
      icon: "sync",
      visual: "sync",
      kicker: "WINDOWS + ANDROID",
      title: "电脑上认真打磨，手机上随时准备。",
      description:
        "在电脑上完成排版，在手机上查看简历、收藏和面试资料。使用你配置的 WebDAV 连接两端，资料存放的服务由你选择。",
      points: [
        [
          "准备同一个实际目录",
          "电脑和手机分别配置地址、用户名与应用密码，先从资料完整的一端同步。",
        ],
        [
          "一端结束，再到另一端继续",
          "同步以整套资料替换为主，两端都修改时需要明确选择保留方向。",
        ],
        [
          "知道哪些会同步",
          "简历、照片、收藏、日程和题库可同步；Cookie、密钥、密码与导出的 PDF 不随包上传。",
        ],
      ],
      guide: "resume-sync",
      guideLabel: "查看首次 WebDAV 同步教程",
      caption: "跨端同步关系示意 · 需自行配置 WebDAV，并非实时协同编辑",
    },
  ],
  haruphoto: [
    {
      id: "library",
      label: "分类与收藏",
      icon: "grid",
      visual: "library",
      kicker: "IMPORT · ORGANIZE · REDISCOVER",
      title: "从散落的文件夹，到有自己的秩序。",
      description:
        "先导入熟悉的一组照片，再慢慢整理。文件名搜索、分类、收藏和评分可以搭配使用，让“那张照片放在哪儿”更容易有答案。",
      points: [
        [
          "从文件或文件夹开始",
          "支持多选图片，也可以导入文件夹并扫描其中的照片。",
        ],
        [
          "给照片加上自己的线索",
          "建立旅行、家人等分类，用收藏和 1–5 星评分表达偏好。",
        ],
        [
          "按合适的方式浏览",
          "选择规整网格或原比例瀑布流，结合筛选和排序，专注当前这组内容。",
        ],
      ],
      guide: "haruphoto-library",
      guideLabel: "查看导入、分类和图库整理教程",
      caption: "图库整理功能示意 · 原创风景插画，非应用截图",
    },
    {
      id: "viewer",
      label: "大图与对比",
      icon: "image",
      visual: "compare",
      kicker: "LOOK CLOSER · CHOOSE SLOWLY",
      title: "相近的瞬间，放在一起慢慢选。",
      description:
        "看完整构图，也看清那些微小的不同。大图预览和对比选片，让相近的照片不必依靠记忆来回比较。",
      points: [
        [
          "让一张照片占据视线",
          "通过大图、缩放平移、全屏与底部胶片条，按自己的节奏欣赏。",
        ],
        [
          "同时比较 2–4 张",
          "用对比选片和同步缩放查看相近区域，比较构图、焦点和细节。",
        ],
        [
          "留下更愿意重看的那张",
          "选片后结合收藏和评分回到图库，让下一次回顾更容易。",
        ],
      ],
      guide: "haruphoto-viewer",
      guideLabel: "查看大图浏览与对比选片教程",
      caption: "双图对比功能示意 · 原创风景插画，非应用截图",
    },
    {
      id: "map",
      label: "地图相册",
      icon: "map",
      visual: "map",
      kicker: "EVERY MEMORY HAS A PLACE",
      title: "把照片，放回记忆发生的地方。",
      description:
        "当地点也成为线索，一次出发就有了另一种回顾方式。搜索地名、定位地图，再为一组照片保存地点与批注。",
      points: [
        [
          "按需要搜索地点",
          "输入地名后按回车或点击搜索提交，从结果中选择合适的位置。",
        ],
        [
          "放置照片，留下记录",
          "核对预览中的照片批次，将照片与地点组织在一起。",
        ],
        [
          "分清本机记录与在线服务",
          "照片、地点和批注留在本机；底图与地名搜索需要联网，搜索词发送给 Nominatim。",
        ],
      ],
      guide: "haruphoto-map",
      guideLabel: "查看地点搜索与地图相册教程",
      caption: "照片与地点关系示意 · 原创示意地图，不代表真实地理位置",
    },
    {
      id: "appearance",
      label: "主题与扫描",
      icon: "heart",
      visual: "appearance",
      kicker: "YOUR PHOTOS · YOUR PACE",
      title: "打开图库，也打开自己的浏览节奏。",
      description:
        "白天整理，晚上欣赏。选择舒适的主题和布局，把整理方式慢慢调成自己的习惯，让工具服务照片。",
      points: [
        ["选择舒服的主题", "支持浅色、深色与跟随系统，可配置外观方案和动效。"],
        [
          "让新增照片接上整理节奏",
          "按需要配置文件夹自动扫描，也可以关闭监控后手动导入。",
        ],
        [
          "更新由自己确认",
          "在设置中检查正式版或 Nightly，确认后下载更新，程序会校验安装资源。",
        ],
      ],
      guide: "haruphoto-install",
      guideLabel: "查看安装、升级与版本选择说明",
      caption: "浅色与深色浏览功能示意 · 原创插画，非应用截图",
    },
  ],
  harumusic: [
    {
      id: "discover",
      label: "发现与曲库",
      icon: "search",
      visual: "music-library",
      kicker: "DISCOVER · ORGANIZE",
      title: "找到想听的，留在自己的曲库。",
      description: "从音乐浏览开始，搜索想听的内容，回到熟悉的歌单与曲库。",
      points: [
        ["搜索音乐", "输入关键词查找想听的内容。"],
        ["浏览歌单", "在歌单与歌曲列表中挑选下一首。"],
        ["继续聆听", "从播放列表回到正在听的音乐。"],
      ],
      guide: "harumusic-install",
      guideLabel: "查看 HaruMusic 入门指南",
      caption: "音乐浏览示意 · 虚构内容，非应用截图",
    },
    {
      id: "player",
      label: "播放与队列",
      icon: "cards",
      visual: "music-player",
      kicker: "PLAY · PAUSE · CONTINUE",
      title: "让播放顺着你的节奏。",
      description: "在播放界面查看当前曲目，切换歌曲、调整播放进度与音量。",
      points: [
        ["常用控制集中在一起", "播放、暂停与切歌操作随手可及。"],
        ["查看播放队列", "在列表中查看接下来要听的内容。"],
        ["调整聆听进度", "按需要调整进度和音量。"],
      ],
      guide: "harumusic-install",
      guideLabel: "查看 HaruMusic 入门指南",
      caption: "播放器功能示意 · 虚构曲目，非应用截图",
    },
    {
      id: "lyrics",
      label: "歌词展示",
      icon: "document",
      visual: "music-lyrics",
      kicker: "LISTEN · READ · FEEL",
      title: "让歌词和旋律一起流动。",
      description: "打开播放界面，边听边看歌词，将注意力留给音乐。",
      points: [
        ["歌词随播放呈现", "在歌词视图中阅读当前歌曲的文字。"],
        ["专注聆听", "放大播放界面，减少其他内容的干扰。"],
        ["按喜好调整", "根据个人偏好设置歌词显示。"],
      ],
      guide: "harumusic-install",
      guideLabel: "查看 HaruMusic 入门指南",
      caption: "歌词界面示意 · 示例文字，非应用截图",
    },
    {
      id: "settings",
      label: "外观与设置",
      icon: "sync",
      visual: "music-settings",
      kicker: "MAKE IT YOURS",
      title: "把播放器调成喜欢的样子。",
      description: "在设置中选择适合自己的界面和播放体验，让日常使用更顺手。",
      points: [
        ["界面偏好", "根据使用环境调整外观。"],
        ["歌词偏好", "选择适合阅读的显示方式。"],
        ["播放设置", "按自己的设备和习惯调整。"],
      ],
      guide: "harumusic-install",
      guideLabel: "查看 HaruMusic 入门指南",
      caption: "设置页面示意 · 非应用截图",
    },
  ],
  harutv: [
    {
      id: "discover",
      label: "片单与搜索",
      icon: "search",
      image: "harutv-home.webp",
      kicker: "影片发现",
      title: "从推荐开始，也能直接搜片名。",
      description:
        "首页按内容类型和题材组织推荐。已有目标时，用搜索框查找影片。",
      points: [
        [
          "按题材浏览",
          "从电影、剧集、动漫等分类开始，再按题材、地区或年代缩小范围。",
        ],
        ["从上次的位置继续", "打开观看记录，找到之前看的内容并续播。"],
      ],
      guide: "harutv-install",
      guideLabel: "查看安装与使用说明",
      caption: "haruTV 项目截图 · 首页与推荐",
    },
    {
      id: "brands",
      label: "厂牌目录",
      icon: "grid",
      image: "harutv-brands.webp",
      kicker: "厂牌浏览",
      title: "顺着喜欢的厂牌找下一部。",
      description: "从厂牌专区进入作品目录，适合按制作或发行厂牌探索。",
      points: [
        ["在目录内搜索", "输入作品名，或按类型、题材和年份筛选。"],
        ["从目录转到搜索", "打开感兴趣的作品，再查看有哪些可用的播放来源。"],
      ],
      guide: "harutv-install",
      guideLabel: "查看安装与使用说明",
      caption: "haruTV 项目截图 · 厂牌目录",
    },
  ],
};
