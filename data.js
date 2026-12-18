/* 站点全部内容只在这里定义一次：页面 (DOCS)、文章 (POSTS)、论文 (PAPERS)、歌单 (TRACKS)、照片 (PHOTOS)、仓库 (REPOS)、链接 (LINKS)。
   论文数据来自简历与各篇 PDF；曲目按本人给出的顺序排列。
   页面：body 是结构化块数组，不再拼接 HTML 字符串。 */

export const DOCS = {
  "p-static": {
    "group": "文章 / 随笔",
    "title": "为什么我把博客迁回了静态站",
    "meta": [
      "2026-09-18",
      "随笔",
      "约 6 分钟"
    ],
    "lede": "三年 WordPress，十九个插件。每次更新都是一次赌博。",
    "blocks": [
      {
        "type": "p",
        "content": "后台点开要等两秒，写一篇文章之前，先要等五个插件检查更新。备份文件从 40MB 涨到 900MB，其中大部分是缩略图。"
      },
      {
        "type": "p",
        "content": "导出的 Markdown 一共 412 篇。我删掉 137 篇，剩下 275 篇用 11ty 重新生成，构建时间 1.8 秒。"
      },
      {
        "type": "h3",
        "text": "换了什么"
      },
      {
        "type": "ul",
        "items": [
          "写作还是 Markdown 文件，放在 Git 里",
          "评论关掉，改成邮件",
          "统计只留一行访问日志"
        ]
      },
      {
        "type": "quote",
        "content": "站点小了，写东西的欲望反而变大了。"
      },
      {
        "type": "p",
        "content": [
          {
            "text": "现在整站 40KB，部署是一条 "
          },
          {
            "text": "git push",
            "code": true
          },
          {
            "text": "。没有后台，也就没有后台可以坏掉。"
          }
        ]
      }
    ],
    "related": [
      "p-term",
      "p-ops"
    ]
  },
  "p-ops": {
    "group": "文章 / 复盘",
    "title": "一个人的产品也需要运维",
    "meta": [
      "2026-07-06",
      "复盘",
      "约 9 分钟"
    ],
    "lede": "三个小项目，每天一万二千个请求。没有 SRE，只有我。",
    "blocks": [
      {
        "type": "p",
        "content": "产品上线只是开始。真正花时间的是那些没人看见的部分：日志、备份、告警，以及半夜被叫起来处理的那一次。"
      },
      {
        "type": "h3",
        "text": "三件必须做的事"
      },
      {
        "type": "ul",
        "items": [
          [
            {
              "text": "日志",
              "strong": true
            },
            {
              "text": "：只留错误和慢请求，30 天滚动删除"
            }
          ],
          [
            {
              "text": "备份",
              "strong": true
            },
            {
              "text": "：每天一次全量，每周一次离线放到另一台机器"
            }
          ],
          [
            {
              "text": "告警",
              "strong": true
            },
            {
              "text": "：只留两条，服务挂了、磁盘满了"
            }
          ]
        ]
      },
      {
        "type": "p",
        "content": "全部加起来不到 200 行脚本，跑在一台 2C4G 的机器上，每个月 40 块。"
      },
      {
        "type": "note",
        "content": "告警越少越好。多出来的每一条，都会训练你忽略告警。"
      }
    ],
    "related": [
      "x-queue",
      "p-static"
    ]
  },
  "p-rss": {
    "group": "文章 / 教程",
    "title": "用 200 行代码写一个 RSS 阅读器",
    "meta": [
      "2026-04-12",
      "教程",
      "约 12 分钟"
    ],
    "lede": "市面上的阅读器都在做推荐，我只想看订阅。",
    "blocks": [
      {
        "type": "p",
        "content": "用 Go 写完，含界面上统计是 213 行。没有账号系统，没有云同步，数据就是一个 SQLite 文件。"
      },
      {
        "type": "h3",
        "text": "核心只有三步"
      },
      {
        "type": "ol",
        "items": [
          "定时抓取 feed，按 GUID 去重",
          "存进 SQLite，正文用 readability 抽一遍",
          "输出一个单页，键盘 j / k 上下翻"
        ]
      },
      {
        "type": "code",
        "text": "go run ./cmd/reader -db ./feed.db"
      },
      {
        "type": "p",
        "content": "它不会提醒我有多少条未读，因为我不需要被催。想看就看，不想看就搁着。"
      }
    ],
    "related": [
      "p-noframe",
      "p-term"
    ]
  },
  "p-noframe": {
    "group": "文章 / 杂谈",
    "title": "我不用框架写前端的一年",
    "meta": [
      "2026-01-24",
      "杂谈",
      "约 8 分钟"
    ],
    "lede": "不是反框架，是想弄清楚框架到底替我做了什么。",
    "blocks": [
      {
        "type": "p",
        "content": "一年里写了四个小页面，总共 1,900 行原生 JS。最麻烦的不是状态管理，是表单校验和焦点管理——这两件事框架替你做了，但你从没注意过。"
      },
      {
        "type": "h3",
        "text": "结论"
      },
      {
        "type": "ul",
        "items": [
          "小页面确实不需要框架，加载快，改起来直观",
          "一旦开始多人协作，还是需要约定和目录结构",
          "我重新回到了框架，但这次知道它在做什么"
        ]
      },
      {
        "type": "p",
        "content": "这一年最大的收获不是「不用框架」，而是不再把框架当成黑箱。"
      }
    ],
    "related": [
      "p-rss",
      "p-static"
    ]
  },
  "p-term": {
    "group": "文章 / 教程",
    "title": "终端里的写作流程",
    "meta": [
      "2025-11-30",
      "教程",
      "约 5 分钟"
    ],
    "lede": "一个文件夹、一条命令、一个没有侧边栏的编辑器。",
    "blocks": [
      {
        "type": "p",
        "content": "我用 Neovim 写所有东西，包括这篇。目录就是一个普通文件夹，每个文件以日期开头，写完跑一条命令发布。"
      },
      {
        "type": "code",
        "text": "drafts/\n  2026-09-18-static.md\n  2026-07-06-ops.md\npublish.sh"
      },
      {
        "type": "p",
        "content": [
          {
            "text": "publish.sh",
            "code": true
          },
          {
            "text": " 做四件事：检查死链、生成 RSS、压缩图片、推送到 Git。全程不到两秒。"
          }
        ]
      },
      {
        "type": "p",
        "content": "没有编辑器状态栏，没有「上次未保存」，也没有任何东西提示我还有多少篇草稿。"
      }
    ],
    "related": [
      "p-static",
      "g-editor"
    ]
  },
  "archive": {
    "group": "归档",
    "title": "全部文章",
    "meta": [
      "5 篇",
      "按时间倒序"
    ],
    "lede": "写得不快，但每篇都改过三遍。",
    "blocks": [
      {
        "type": "links",
        "items": [
          {
            "href": "#/doc/p-static",
            "when": "2026-09-18",
            "title": "为什么我把博客迁回了静态站",
            "sub": "随笔 · 6 分钟"
          },
          {
            "href": "#/doc/p-ops",
            "when": "2026-07-06",
            "title": "一个人的产品也需要运维",
            "sub": "复盘 · 9 分钟"
          },
          {
            "href": "#/doc/p-rss",
            "when": "2026-04-12",
            "title": "用 200 行代码写一个 RSS 阅读器",
            "sub": "教程 · 12 分钟"
          },
          {
            "href": "#/doc/p-noframe",
            "when": "2026-01-24",
            "title": "我不用框架写前端的一年",
            "sub": "杂谈 · 8 分钟"
          },
          {
            "href": "#/doc/p-term",
            "when": "2025-11-30",
            "title": "终端里的写作流程",
            "sub": "教程 · 5 分钟"
          }
        ]
      },
      {
        "type": "p",
        "content": [
          {
            "text": "按标签看："
          },
          {
            "text": "随笔",
            "href": "#/tag/随笔"
          },
          {
            "text": " · "
          },
          {
            "text": "复盘",
            "href": "#/tag/复盘"
          },
          {
            "text": " · "
          },
          {
            "text": "教程",
            "href": "#/tag/教程"
          },
          {
            "text": " · "
          },
          {
            "text": "杂谈",
            "href": "#/tag/杂谈"
          }
        ]
      }
    ],
    "related": [
      "about",
      "now"
    ]
  },
  "about": {
    "group": "关于",
    "title": "关于",
    "meta": [
      "北京",
      "自 2025 年"
    ],
    "lede": "在北大读博，研究大模型怎么更省数据地学会推理。",
    "blocks": [
      {
        "type": "p",
        "content": "我是余芷茵，北京大学软件与微电子学院 2025 级直博生，在上海人工智能实验室智能体中心联合培养。本科毕业于华南理工大学，读数据科学与大数据技术。"
      },
      {
        "type": "h3",
        "text": "做什么"
      },
      {
        "type": "ul",
        "items": [
          "大语言模型的强化学习后训练，尤其是数据稀缺时的自我进化",
          "LLM 智能体的协作、评测与安全",
          "AI for Science：单细胞注释与科学发现智能体"
        ]
      },
      {
        "type": "h3",
        "text": "一点记录"
      },
      {
        "type": "ul",
        "items": [
          "本科专业排名 1/78，加权平均分 93.17/100",
          "国家奖学金；未来技术太湖学业创新奖学金一等奖",
          "第一作者论文见于 ACL、IEEE TKDE、IEEE ICBAIE"
        ]
      },
      {
        "type": "p",
        "content": [
          {
            "text": "想聊研究或合作，"
          },
          {
            "text": "写信给我",
            "href": "#/doc/contact"
          },
          {
            "text": "。也可以看看"
          },
          {
            "text": "我在忙什么",
            "href": "#/doc/now"
          },
          {
            "text": "。"
          }
        ]
      }
    ],
    "related": [
      "now",
      "research"
    ]
  },
  "now": {
    "group": "现在",
    "title": "现在",
    "meta": [
      "更新于 2026-11"
    ],
    "lede": "这一页记录的是此刻，不是履历。",
    "blocks": [
      {
        "type": "h3",
        "text": "在做"
      },
      {
        "type": "ul",
        "items": [
          "EasyRL 的后续：把「由易到难」的自我进化做得更稳",
          "数据稀缺下的 LLM 强化学习综述，ACL 2026 Oral",
          "单细胞注释的在策略自蒸馏（scOPD）"
        ]
      },
      {
        "type": "h3",
        "text": "在读"
      },
      {
        "type": "ul",
        "items": [
          "几篇讲 RL 后训练与奖励设计的近作",
          "单细胞基础模型与注释流程的旧论文"
        ]
      },
      {
        "type": "h3",
        "text": "在听"
      },
      {
        "type": "p",
        "content": "七首歌来回放，名单在首页「我喜欢的音乐」里。"
      }
    ],
    "related": [
      "about",
      "research"
    ]
  },
  "research": {
    "group": "研究",
    "title": "研究方向",
    "meta": [
      "三条线",
      "相互交叉"
    ],
    "lede": "大语言模型、强化学习、AI for Science——三件一直在做的事。",
    "blocks": [
      {
        "type": "h3",
        "text": "数据高效的强化学习"
      },
      {
        "type": "p",
        "content": "强化学习能把大模型的推理能力逼出来，但高质量标注和模型自己生成的轨迹都很贵。我关心在数据稀缺时，怎样用更少的监督、更稳的自我进化把后训练做下去。EasyRL 与那篇 ACL 2026 的综述都属于这条线。"
      },
      {
        "type": "h3",
        "text": "LLM 智能体与安全"
      },
      {
        "type": "p",
        "content": "多个智能体协作时，系统会放大单点的问题。MASK 用协作的智能体去优化对多智能体系统的对抗攻击，借此看清它们到底有多脆弱。"
      },
      {
        "type": "h3",
        "text": "AI for Science"
      },
      {
        "type": "p",
        "content": "把 LLM 接到真实的科学任务上：跨组织的单细胞注释（scRAG、scOPD），以及从假设到验证的科学发现智能体（InternAgent、Sage-A1.5）。"
      },
      {
        "type": "p",
        "content": [
          {
            "text": "全部论文都在"
          },
          {
            "text": "首页的论文列表",
            "href": "#papers"
          },
          {
            "text": "里，按发表和技术报告分开列。"
          }
        ]
      }
    ],
    "related": [
      "about",
      "honors"
    ]
  },
  "honors": {
    "group": "荣誉",
    "title": "荣誉与奖项",
    "meta": [
      "竞赛与奖学金"
    ],
    "lede": "比赛和奖学金，按类别列在这里。",
    "blocks": [
      {
        "type": "h3",
        "text": "奖学金"
      },
      {
        "type": "ul",
        "items": [
          "国家奖学金",
          "未来技术太湖学业创新奖学金一等奖",
          "科创奖学金一等奖",
          "校级奖学金二等奖",
          "未来创新奖、三好学生"
        ]
      },
      {
        "type": "h3",
        "text": "国家级 / 国际级"
      },
      {
        "type": "ul",
        "items": [
          "中国大学生程序设计竞赛（CCPC）· 国家级铜奖",
          "亚太地区大学生数学建模竞赛 · 国家级一等奖",
          "MathorCup 高校数学建模竞赛 · 国家级一等奖",
          "华数杯全国大学生数学建模竞赛 · 国家级一等奖",
          "MathorCup 高校数模大数据竞赛 · 国家级二等奖",
          "美国大学生数学建模竞赛（ICM）· 国际级二等奖"
        ]
      },
      {
        "type": "h3",
        "text": "省部级 / 校级"
      },
      {
        "type": "ul",
        "items": [
          "高教社杯全国大学生数学建模竞赛 · 省级一等奖",
          "蓝桥杯 C/C++ 程序设计大学 A 组 · 省级三等奖",
          "「21 世纪杯」全国英语演讲比赛 · 校级一等奖",
          "CATTI 杯全国翻译大赛中英笔译 · 校级一等奖"
        ]
      },
      {
        "type": "note",
        "content": "英语：CET-6 605，CET-4 623。"
      }
    ],
    "related": [
      "about",
      "research"
    ]
  },
  "contact": {
    "group": "联系",
    "title": "联系",
    "meta": [
      "邮件优先"
    ],
    "lede": "邮件最靠谱，我不常看社交软件。",
    "blocks": [
      {
        "type": "p",
        "content": [
          {
            "text": "zhiyinyu25@stu.pku.edu.cn",
            "href": "mailto:zhiyinyu25@stu.pku.edu.cn"
          }
        ]
      },
      {
        "type": "h3",
        "text": "能聊的"
      },
      {
        "type": "ul",
        "items": [
          "大模型强化学习、数据高效的自我进化",
          "LLM 智能体与安全评测",
          "AI for Science，尤其是单细胞与科学发现",
          "论文合作、访学与申请"
        ]
      },
      {
        "type": "h3",
        "text": "也在这些地方"
      },
      {
        "type": "ul",
        "items": [
          [
            {
              "text": "GitHub：YuZhiyin",
              "href": "https://github.com/YuZhiyin"
            }
          ],
          [
            {
              "text": "上海人工智能实验室 · 智能体中心",
              "strong": true
            },
            {
              "text": "（联合培养）"
            }
          ]
        ]
      },
      {
        "type": "note",
        "content": "写信时带上具体场景，回复会快很多。"
      }
    ],
    "related": [
      "about",
      "now"
    ]
  },
  "colophon": {
    "group": "本站",
    "title": "本站说明",
    "meta": [
      "手写 HTML",
      "零依赖"
    ],
    "lede": "没有框架、没有构建、没有第三方脚本。",
    "blocks": [
      {
        "type": "p",
        "content": "页面之间用原生 hash 路由，主题靠一组 CSS 变量切换，图标全是内联 SVG，字体是这个仓库里自带的三个 woff2。"
      },
      {
        "type": "h3",
        "text": "为什么这么做"
      },
      {
        "type": "p",
        "content": "因为我想知道自己的页面到底发生了什么，也想让它十年后还能打开。"
      },
      {
        "type": "p",
        "content": "配色只有三样：黑、灰、一条苹果蓝。蓝色只出现在能点的地方——按钮、链接、焦点框。其余全是灰度。"
      },
      {
        "type": "h3",
        "text": "内容"
      },
      {
        "type": "p",
        "content": [
          {
            "text": "论文按「已发表 / 技术报告」列在"
          },
          {
            "text": "首页",
            "href": "#papers"
          },
          {
            "text": "，简历在页脚与论文区都能下载。"
          }
        ]
      }
    ],
    "related": [
      "about",
      "research"
    ]
  }
};

export const PAPERS = [
  {
    "key": "survey-data-efficient-rl",
    "group": "published",
    "featured": true,
    "venue": "ACL 2026",
    "venueLong": "ACL 2026 · Main · Oral",
    "title": "A Survey of Reinforcement Learning for Large Language Models under Data Scarcity: Challenges and Solutions",
    "authors": "Zhiyin Yu, Yuchen Mou, Juncheng Yan, Junyu Luo, Chunchun Chen, …, Zhonghai Wu, Bo Zhang, Lei Bai, Xiao Luo",
    "credit": "第一作者 · 余芷茵（Zhiyin Yu）",
    "role": "第一作者",
    "first": true,
    "excerpt": "首次系统梳理数据稀缺下的 LLM 强化学习，从数据、训练、框架三层视角搭起分类体系。",
    "pdf": "ACL26_Survey_Data_efficient_RL_第一作者_.pdf",
    "figure": "survey.jpg",
    "figureW": 2000,
    "figureH": 1223
  },
  {
    "key": "easyrl",
    "group": "published",
    "venue": "ACL 2026",
    "venueLong": "ACL 2026 · Findings",
    "title": "Easy Samples Are All You Need: Self-Evolving LLMs via Data-Efficient Reinforcement Learning",
    "authors": "Zhiyin Yu, Bo Zhang, Qibin Hou, Zhonghai Wu, Xiao Luo, Lei Bai",
    "credit": "第一作者 · 余芷茵（Zhiyin Yu）",
    "role": "第一作者",
    "first": true,
    "excerpt": "只用 10% 的简单标注数据，通过由易到难的自我进化，稳定超过现有基线。",
    "pdf": "ACL26_EasyRL_第一作者_.pdf",
    "figure": "easyrl.jpg",
    "figureW": 2000,
    "figureH": 1059
  },
  {
    "key": "mask",
    "group": "published",
    "venue": "IEEE TKDE",
    "venueLong": "IEEE TKDE",
    "title": "MASK: Multi-Agent Collaboration for Optimizing Adversarial Attacks on Multi-Agent Systems",
    "authors": "Zhiyin Yu, Bo Zhang, Chong Chen, Zhonghai Wu, Xiao Luo",
    "credit": "第一作者 · 余芷茵（Zhiyin Yu）",
    "role": "第一作者",
    "first": true,
    "excerpt": "用三个协作智能体生成、聚合、评估参考论点，提升对多智能体系统的对抗攻击成功率。",
    "pdf": "TKDE26_MASK_第一作者_.pdf",
    "figure": "mask.jpg",
    "figureW": 1078,
    "figureH": 549
  },
  {
    "key": "scrag",
    "group": "published",
    "venue": "ACL 2025",
    "venueLong": "ACL 2025 · Findings",
    "title": "scRAG: Hybrid Retrieval-Augmented Generation for LLM-based Cross-Tissue Single-Cell Annotation",
    "authors": "Zhiyin Yu, Chao Zheng, Chong Chen, Xian-Sheng Hua, Xiao Luo",
    "credit": "第一作者 · 余芷茵（Zhiyin Yu）",
    "role": "第一作者",
    "first": true,
    "excerpt": "混合检索知识图谱与相似细胞，让 LLM 在跨组织单细胞注释上更准。",
    "pdf": "ACL25_scRAG_第一作者_.pdf",
    "figure": "scrag.jpg",
    "figureW": 2000,
    "figureH": 673
  },
  {
    "key": "deveval",
    "group": "published",
    "venue": "COLING 2025",
    "venueLong": "COLING 2025 · Main",
    "title": "Prompting Large Language Models to Tackle the Full Software Development Lifecycle: A Case Study",
    "authors": "Bowen Li, Wenhan Wu, Ziwei Tang, Lin Shi, …, Zhiyin Yu, et al.",
    "credit": "合作者 · 余芷茵（Zhiyin Yu）",
    "role": "合作",
    "first": false,
    "excerpt": "覆盖设计、环境、实现、测试全流程的软件开发生命周期基准，GPT-4 仍难以完成。",
    "pdf": "COLING25_DevEval.pdf",
    "figure": "deveval.jpg",
    "figureW": 1840,
    "figureH": 584
  },
  {
    "key": "security-framework",
    "group": "published",
    "venue": "IEEE ICBAIE 2023",
    "venueLong": "IEEE ICBAIE 2023",
    "title": "A Multi-dimensional Generic Evaluation Framework for the Security of Large Language Models",
    "authors": "Zhiyin Yu",
    "credit": "第一作者 · 余芷茵（Zhiyin Yu）",
    "role": "第一作者",
    "first": true,
    "excerpt": "跨语言、多类别的 LLM 安全评测框架与数据集。",
    "pdf": "IEEE_ICBAIE_Security_第一作者_.pdf",
    "figure": "icbaie.jpg",
    "figureW": 1782,
    "figureH": 657
  },
  {
    "key": "internagent",
    "group": "tech",
    "venue": "arXiv 2025",
    "venueLong": "arXiv 2025",
    "title": "InternAgent: When Agent Becomes the Scientist — Building a Closed-Loop System from Hypothesis to Verification",
    "authors": "InternAgent Team, Bo Zhang, Shiyang Feng, …, Zhiyin Yu, et al.",
    "credit": "合作者 · 余芷茵（Zhiyin Yu）",
    "role": "合作",
    "first": false,
    "excerpt": "从假设到验证的闭环科学发现智能体，支持 12 类科研任务。",
    "pdf": "InternAgent.pdf",
    "figure": "internagent.jpg",
    "figureW": 1296,
    "figureH": 1005
  },
  {
    "key": "internagent-1-5",
    "group": "tech",
    "venue": "arXiv 2026",
    "venueLong": "arXiv 2026",
    "title": "InternAgent-1.5: A Unified Agentic Framework for Long-Horizon Autonomous Scientific Discovery",
    "authors": "Shiyang Feng, Runmin Ma, Xiangchao Yan, …, 含 Zhiyin Yu",
    "credit": "合作者 · 余芷茵（Zhiyin Yu）",
    "role": "合作",
    "first": false,
    "excerpt": "面向长程自主科学发现的统一智能体框架。",
    "pdf": "InternAgent1.5.pdf",
    "figure": "internagent-1-5.jpg",
    "figureW": 1832,
    "figureH": 440
  },
  {
    "key": "sage-a1-5",
    "group": "tech",
    "venue": "arXiv 2026",
    "venueLong": "arXiv 2026",
    "title": "Sage-A1.5: From Long-Horizon Execution to Scientific Exploration with Capability Composition",
    "authors": "Wenjie Lou, Tianshuo Peng, Shiyang Feng, …, 含 Zhiyin Yu",
    "credit": "合作者 · 余芷茵（Zhiyin Yu）",
    "role": "合作",
    "first": false,
    "excerpt": "35B MoE 智能体模型，从长程执行走向开放科学探索。",
    "pdf": "Sage-A1.5.pdf",
    "figure": "sage.jpg",
    "figureW": 2000,
    "figureH": 1066
  }
];

export const TRACKS = [
  {
    "n": "01", "title": "Don't Break My Heart", "artist": "黑豹乐队", "album": "",
    "dur": 319, "cover": "01.jpg"
  },
  {
    "n": "02", "title": "克林", "artist": "棱镜乐队", "album": "",
    "dur": 303, "cover": "02.jpg"
  },
  {
    "n": "03", "title": "梦在黎明破晓时", "artist": "盘尼西林", "album": "",
    "dur": 310, "cover": "03.jpg"
  },
  {
    "n": "04", "title": "总有一天你会出现在我身边", "artist": "棱镜乐队", "album": "",
    "dur": 270, "cover": "04.jpg"
  },
  {
    "n": "05", "title": "纯洁2016", "artist": "木马", "album": "",
    "dur": 312, "cover": "05.jpg"
  },
  {
    "n": "06", "title": "情书", "artist": "腰乐队", "album": "",
    "dur": 418, "cover": "06.jpg"
  },
  {
    "n": "07", "title": "再谈记忆", "artist": "盘尼西林", "album": "",
    "dur": 339, "cover": "07.jpg"
  },
  {
    "n": "08", "title": "泪桥", "artist": "伍佰 & China Blue", "album": "",
    "dur": 225, "cover": "08.jpg"
  },
  {
    "n": "09", "title": "轮", "artist": "徐秉龙", "album": "",
    "dur": 242, "cover": "09.jpg"
  },
  {
    "n": "10", "title": "一起逃命", "artist": "太一", "album": "",
    "dur": 218, "cover": "10.jpg"
  },
  {
    "n": "11", "title": "海盗船长2.0", "artist": "花粥, 风子", "album": "",
    "dur": 288, "cover": "11.jpg"
  },
  {
    "n": "12", "title": "泸沽湖", "artist": "麻园诗人", "album": "",
    "dur": 246, "cover": "12.jpg"
  },
  {
    "n": "13", "title": "米店", "artist": "张玮玮, 郭龙", "album": "",
    "dur": 337, "cover": "13.jpg"
  },
  {
    "n": "14", "title": "你必须在一个荒唐的夜，骑着摩托穿过下雨的街", "artist": "风子", "album": "",
    "dur": 296, "cover": "14.jpg"
  },
  {
    "n": "15", "title": "Silly Girl", "artist": "Joyside", "album": "",
    "dur": 277, "cover": "15.jpg"
  },
  {
    "n": "16", "title": "人类不宜飞行", "artist": "Dear Jane", "album": "",
    "dur": 237, "cover": "16.jpg"
  }
];

export const PHOTOS = [
  {
    "src": "photo-04.jpg",
    "label": "DSC02575",
    "alt": "一墙蓝色蝴蝶标本",
    "w": 1400,
    "h": 933
  },
  {
    "src": "photo-01.jpg",
    "label": "A7C01463",
    "alt": "海边靠着矮墙站着的人",
    "w": 1400,
    "h": 933
  },
  {
    "src": "photo-02.jpg",
    "label": "A7C01675",
    "alt": "一支点亮蜡烛的生日蛋糕",
    "w": 1400,
    "h": 2100
  },
  {
    "src": "photo-03.jpg",
    "label": "DJI · 航拍",
    "alt": "海边白色建筑上方的积云",
    "w": 1400,
    "h": 788
  },
  {
    "src": "photo-05.jpg",
    "label": "DSC02753",
    "alt": "红砖楼下的路口",
    "w": 1400,
    "h": 2100
  },
  {
    "src": "photo-06.jpg",
    "label": "DSC02798",
    "alt": "石拱门里望见的钟楼",
    "w": 1400,
    "h": 2100
  },
  {
    "src": "photo-07.jpg",
    "label": "DSC03037",
    "alt": "阳光下闭眼的人",
    "w": 1400,
    "h": 933
  },
  {
    "src": "photo-08.jpg",
    "label": "IMG_3481",
    "alt": "白桦林里的狼群",
    "w": 1400,
    "h": 796
  }
];

export const LINKS = [

  {
    "name": "GitHub",
    "meta": "YuZhiyin",
    "href": "https://github.com/YuZhiyin",
    "external": true
  },
  {
    "name": "邮箱",
    "meta": "zhiyinyu25@stu.pku.edu.cn",
    "href": "mailto:zhiyinyu25@stu.pku.edu.cn"
  },
  {
    "name": "InternAgent",
    "meta": "项目页",
    "href": "https://alpha-innovator.github.io/InternAgent-project-page/",
    "external": true
  }
];

export const POSTS = [
  {
    "key": "p-static",
    "date": "2026-09-18",
    "tag": "随笔",
    "minutes": 6,
    "title": "为什么我把博客迁回了静态站",
    "excerpt": "三年 WordPress，十九个插件。每次更新都是一次赌博。"
  },
  {
    "key": "p-ops",
    "date": "2026-07-06",
    "tag": "复盘",
    "minutes": 9,
    "title": "一个人的产品也需要运维",
    "excerpt": "三个小项目，每天一万二千个请求。没有 SRE，只有我。"
  },
  {
    "key": "p-rss",
    "date": "2026-04-12",
    "tag": "教程",
    "minutes": 12,
    "title": "用 200 行代码写一个 RSS 阅读器",
    "excerpt": "市面上的阅读器都在做推荐，我只想看订阅。"
  },
  {
    "key": "p-noframe",
    "date": "2026-01-24",
    "tag": "杂谈",
    "minutes": 8,
    "title": "我不用框架写前端的一年",
    "excerpt": "不是反框架，是想弄清楚框架到底替我做了什么。"
  },
  {
    "key": "p-term",
    "date": "2025-11-30",
    "tag": "教程",
    "minutes": 5,
    "title": "终端里的写作流程",
    "excerpt": "一个文件夹、一条命令、一个没有侧边栏的编辑器。"
  }
];

export const REPOS = [
  {
    "name": "scRAG",
    "desc": "跨组织单细胞注释 · 混合检索增强生成",
    "href": "https://github.com/YuZhiyin/scRAG"
  },
  {
    "name": "EasyRL",
    "desc": "用简单样本提升大模型强化学习的数据效率",
    "href": "https://github.com/YuZhiyin/EasyRL"
  },
  {
    "name": "Data-Efficient-RL",
    "desc": "数据稀缺下的大模型强化学习综述",
    "href": "https://github.com/YuZhiyin/Data-Efficient-RL"
  },
  {
    "name": "scOPD",
    "desc": "单细胞注释 · 在线策略自蒸馏",
    "href": "https://github.com/YuZhiyin/scOPD"
  }
];
