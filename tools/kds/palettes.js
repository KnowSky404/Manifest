// Versioned role names are shared across products. Color values live only here.
export const catalog = {
  version: "0.1.0",
  palettes: {
    pinora: {
      product: "Pinora",
      title: "森林绿",
      use: "截图与标注",
      source: "apps/windows/src/Pinora.App/App.xaml",
      note: "浅色取自 Windows 画笔资源。深色为 KDS 建议方案，尚未在客户端验证。",
      guide: "把绿色留给选区、当前工具和确认动作，让画布与原图保持中性。",
      light: {
        canvas: "#F5F7F5",
        surface: "#FCFDFC",
        border: "#CBD8CF",
        ink: "#20382F",
        muted: "#50685A",
        primary: "#286447",
        onPrimary: "#FFFFFF",
        selected: "#D4E7DA",
      },
      dark: {
        canvas: "#101A15",
        surface: "#1A2821",
        border: "#364A40",
        ink: "#EAF5EE",
        muted: "#AEC3B6",
        primary: "#85D5A7",
        onPrimary: "#0D2F1D",
        selected: "#233F30",
      },
    },
    pitchlab: {
      product: "PitchLab",
      title: "声律紫",
      use: "音乐与练习",
      source: "src/styles/app.css",
      note: "取自 PitchLab Web。按钮前景由 KDS 配对。产品紫与 KDS 通用紫分别维护。",
      guide:
        "用紫色标识播放、进度和当前练习。答题选项保持等权，避免颜色暗示答案。",
      light: {
        canvas: "#F8F9FC",
        surface: "#FFFFFF",
        border: "#DFE1E9",
        ink: "#171822",
        muted: "#5F6474",
        primary: "#7234DF",
        onPrimary: "#FFFFFF",
        selected: "#F3EDFF",
      },
      dark: {
        canvas: "#13131C",
        surface: "#1F202D",
        border: "#3A3D4C",
        ink: "#F6F5FC",
        muted: "#BDC0D3",
        primary: "#C39BFF",
        onPrimary: "#201333",
        selected: "#35294A",
      },
    },
    flaremail: {
      product: "FlareMail",
      title: "雾石灰",
      use: "邮件与阅读",
      source: "src/app.css",
      note: "取自 FlareMail Web。灰白用于阅读层级，蓝色用于主要操作与选中状态。",
      guide:
        "用中性色组织发件人、主题和正文。只在写信、链接和当前选择上强调蓝色。",
      light: {
        canvas: "#F5F6F8",
        surface: "#FFFFFF",
        border: "#DFE4EB",
        ink: "#191E26",
        muted: "#364254",
        primary: "#0056C7",
        onPrimary: "#FFFFFF",
        selected: "#E0EDFF",
      },
      dark: {
        canvas: "#14161A",
        surface: "#1C1F24",
        border: "#383E48",
        ink: "#F4F6FA",
        muted: "#D7DFEA",
        primary: "#88BCFF",
        onPrimary: "#121C2C",
        selected: "#203958",
      },
    },
  },
};
export function css(id, p) {
  const rules = (mode) =>
    Object.entries({ ...p[mode], ...p.semantics?.[mode] })
      .map(
        ([key, val]) =>
          "  --kds-" +
          key.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase()) +
          ": " +
          val +
          ";",
      )
      .join("\n");
  const selector = '[data-kds="' + id + '"]';
  return (
    selector +
    " {\n" +
    rules("light") +
    "\n}\n" +
    selector +
    '[data-theme="dark"] {\n' +
    rules("dark") +
    "\n}\n"
  );
}

catalog.references = {
  pinora: {
    name: "Adobe Lightroom",
    url: "https://helpx.adobe.com/lightroom/desktop/introduction/customize-lightroom-workspace.html",
    why: "Lightroom 可以调节工作区的主题和对比度。这里用同一张画布对比带色工具栏与中性工作区，观察哪种更少干扰截图。",
  },
  pitchlab: {
    name: "Ableton Live 12",
    url: "https://www.ableton.com/en/manual/first-steps/",
    why: "Live 可以调节冷暖、色彩强度和对比度。这里保持练习内容一致，比较冷紫、暖橙和青色对节奏与注意力的影响。",
  },
  flaremail: {
    name: "Microsoft Outlook",
    url: "https://support.microsoft.com/en-gb/outlook/mail/dark-mode-in-outlook",
    why: "Outlook 支持切换阅读窗格的明暗背景。这里比较三种纸面底色和强调色，重点看长时间阅读与未读识别。",
  },
};
for (const [id, p] of Object.entries(catalog.palettes)) {
  p.family = id;
  p.status = "baseline";
}
function add(id, family, title, guide, light, dark) {
  const colors = (s) =>
    Object.fromEntries(
      Object.keys(catalog.palettes[family].light).map((key, i) => [
        key,
        "#" + s.split(" ")[i],
      ]),
    );
  catalog.palettes[id] = {
    family,
    product: catalog.palettes[family].product,
    title,
    status: "candidate",
    guide,
    light: colors(light),
    dark: colors(dark),
  };
}
add(
  "graphite",
  "pinora",
  "石墨蓝",
  "让工具栏退到画布之外，只用冷蓝标出当前工具。适合经常处理高饱和图片的场景。",
  "F0F1F3 FFFFFF D6DAE0 1B2028 545F6B 205EB1 FFFFFF E4EFFF",
  "121417 202327 40464F F4F7FA B9C4CF 90C5FF 0C2441 1F3856",
);
add(
  "ochre",
  "pinora",
  "蜂蜡黄",
  "用暖琥珀突出操作入口，和常见的蓝灰截图拉开色相距离。避免与警告色共用。",
  "F6F4EE FFFEF9 E0D9C7 28251E 665F50 865005 FFFFFF FBEAC7",
  "191711 29251C 484132 FCF6E9 CCC3AE F7C66E 382405 49371C",
);
add(
  "coral",
  "pitchlab",
  "日落橘",
  "暖色给播放按钮更强的存在感。答题反馈应避免让橙色被读成错误提示。",
  "FCF7F4 FFFFFF ECDDD7 301E1B 715752 B03922 FFFFFF FFE6DC",
  "201513 31201D 563932 FFF3EB DABDB5 FFAB91 401908 552920",
);
add(
  "lagoon",
  "pitchlab",
  "深潭青",
  "降低练习区色彩强度，保留清晰的音高曲线。适合连续练习，正确反馈需另配符号。",
  "F0F8F8 FCFFFF CCE1E2 112D32 486268 006871 FFFFFF D1F1F2",
  "0B191D 11282E 2D474C E3F8FA ABCACE 68DADC 072C30 124348",
);
add(
  "linen",
  "flaremail",
  "亚麻纸",
  "将阅读面板改为暖白，降低白底与边栏的反差。链接和未读标记使用棕红。",
  "F5F1E9 FFFDF7 DFD8CC 302C25 696053 87452E FFFFFF F6E5D9",
  "1D1916 2A2420 453D36 FCF2E5 D2C3B2 EDB394 341D15 4D3025",
);
add(
  "ink",
  "flaremail",
  "墨黑",
  "去掉彩色主操作，用字重与明暗建立层级。适合偏好黑白的界面，链接需要下划线。",
  "F4F4F4 FFFFFF DEDEDE 191919 585858 202020 FFFFFF EAEAEA",
  "121212 202020 393939 F3F3F3 BABABA F2F2F2 191919 393939",
);

// Stable palette slugs are independent of product names. Keep the original
// export keys for existing clients. The display ramp is separate from UI roles.
const collections = [
  [
    "forest",
    "pinora",
    "Forest Green",
    "183E30 286447 57916B A1C4A3 DCECDD",
    "自然 · 沉静",
  ],
  [
    "iris",
    "pitchlab",
    "Iris Violet",
    "43247F 7234DF 966AEC C5ACF8 EEE6FF",
    "灵动 · 明快",
  ],
  [
    "mist",
    "flaremail",
    "Mist Gray",
    "364254 697587 97A3B4 C7CFDA E9EDF3",
    "克制 · 清透",
  ],
  [
    "ochre",
    "ochre",
    "Honey Gold",
    "865005 BF7B1D E8AC42 F7D585 FBEAC7",
    "温暖 · 醒目",
  ],
  [
    "lagoon",
    "lagoon",
    "Deep Lagoon",
    "084952 006871 359997 83C9C1 D1F1F2",
    "清凉 · 平静",
  ],
  [
    "coral",
    "coral",
    "Sunset Coral",
    "94321F C34F3B E67C63 F6AE95 FFE6DC",
    "活力 · 温暖",
  ],
  [
    "graphite",
    "graphite",
    "Graphite Blue",
    "173664 205EB1 588FCC 9FC0E5 E4EFFF",
    "理性 · 专注",
  ],
  [
    "linen",
    "linen",
    "Natural Linen",
    "69412F 98674F BF937A DDC5AD F5F1E9",
    "柔和 · 质朴",
  ],
  [
    "ink",
    "ink",
    "India Ink",
    "191919 434343 797979 B1B1B1 EAEAEA",
    "极简 · 中性",
  ],
];
const usage = {
  forest: [
    {
      product: "Pinora",
      platform: "Windows",
      scope: "浅色画笔",
      source: "apps/windows/src/Pinora.App/App.xaml",
    },
  ],
  iris: [
    {
      product: "PitchLab",
      platform: "Web",
      scope: "浅色与深色主题",
      source: "src/styles/app.css",
    },
  ],
  mist: [
    {
      product: "FlareMail",
      platform: "Web",
      scope: "阅读背景、文字与操作色",
      source: "src/app.css",
    },
  ],
};
export const library = {
  version: "0.4.0",
  palettes: Object.fromEntries(
    collections.map(([id, key, name, ramp, mood]) => {
      const p = catalog.palettes[key];
      return [
        id,
        {
          id,
          name,
          title: p.title,
          mood,
          ramp: ramp.split(" ").map((s) => "#" + s),
          light: p.light,
          dark: p.dark,
          guide: p.guide,
          reference: catalog.references[p.family],
          example: p.family,
          legacyKey: key,
          usage: usage[id] || [],
          note: usage[id] ? p.note : "候选方案，仅用于预览，暂未记录产品采用。",
        },
      ];
    }),
  ),
};

// Content sites have no equivalent in the legacy product survey.
// Flatten the blog's translucent hairlines against each canvas for HEX export.
library.palettes.paper = {
  id: "paper",
  name: "Paper White",
  title: "纸白",
  mood: "个人博客 · 长文阅读",
  ramp: ["#0D0D0D", "#5D5D5D", "#B9B9B9", "#EDEDED", "#F9F9F9"],
  light: {
    canvas: "#FFFFFF",
    surface: "#F9F9F9",
    border: "#E2E2E2",
    ink: "#0D0D0D",
    muted: "#5D5D5D",
    primary: "#0D0D0D",
    onPrimary: "#FFFFFF",
    selected: "#EDEDED",
  },
  dark: {
    canvas: "#0D0D0D",
    surface: "#181818",
    border: "#2A2A2A",
    ink: "#F9F9F9",
    muted: "#B9B9B9",
    primary: "#FFFFFF",
    onPrimary: "#0D0D0D",
    selected: "#212121",
  },
  guide:
    "让标题和正文承担主要对比。用细线划分章节，链接保留下划线，照片和作品本身提供色彩。",
  example: "blog",
  usage: [
    {
      product: "ziteng.li",
      platform: "Web",
      scope: "个人主页与年度回顾",
      url: "https://ziteng.li/",
    },
  ],
  note: "取自 ziteng.li 的明暗主题。边线按页面底色合成，按钮与选中状态由 KDS 根据原站色值搭配。",
  reference: {
    name: "李子腾 · ziteng.li",
    url: "https://ziteng.li/",
    why: "顶部文字菜单用下划线标明当前位置。首页的编号和分隔线让读者可以跳读各节。",
  },
};

// Library-only profiles. Keep the nine legacy survey colors and A–I order intact.
function productPalette(id, repo, revision, source, product, scope, profile) {
  const url =
    "https://github.com/KnowSky404/" +
    repo +
    "/blob/" +
    revision +
    "/" +
    source;
  const { why, ...values } = profile;
  library.palettes[id] = {
    id,
    ...values,
    usage: [{ product, platform: "Web", source, url, scope }],
    reference: { name: product, url, why },
  };
}
productPalette(
  "jade",
  "SingDeck",
  "781dce66aaef6eea1c166a273a60567e3d6b34a2",
  "src/styles/globals.css",
  "SingDeck",
  "监控工作区与流量趋势",
  {
    name: "Jade Teal",
    title: "松石青",
    mood: "监控 · 实时数据",
    example: "singdeck",
    ramp: ["#0A2920", "#0B6856", "#117B65", "#61D5B3", "#DEF3EC"],
    light: {
      canvas: "#F5F7F9",
      surface: "#FFFFFF",
      border: "#DCE3EB",
      ink: "#142238",
      muted: "#5B6B80",
      primary: "#117B65",
      onPrimary: "#FFFFFF",
      selected: "#E4F7F1",
    },
    dark: {
      canvas: "#101720",
      surface: "#17212D",
      border: "#2A394A",
      ink: "#E4EDF7",
      muted: "#A5B5C9",
      primary: "#61D5B3",
      onPrimary: "#0A2920",
      selected: "#193E35",
    },
    semantics: {
      light: { seriesOne: "#169678", seriesTwo: "#347CE0" },
      dark: { seriesOne: "#61D5B3", seriesTwo: "#6DA9FF" },
    },
    guide:
      "青绿标出当前视图和主要操作。流量趋势同时用标签、单位和不同线型区分方向。",
    note: "基于 SingDeck 的 CSS 变量。原浅色选中底 #DEF3EC 搭配 #0B6856，KDS 导出用 #E4F7F1 搭配主色 #117B65。图表色单独导出。",
    why: "可折叠侧栏让出查看趋势的空间，指标卡先给即时值，折线再说明变化。",
  },
);
productPalette(
  "indigo",
  "PureTools",
  "4a1f0a18e6227883f43bc4a35f6096caa9fa3dcb",
  "src/routes/json/+page.svelte",
  "PureTools",
  "工具目录与 JSON 工作区",
  {
    name: "Indigo Violet",
    title: "靛蓝紫",
    mood: "开发 · 输入输出",
    example: "puretools",
    ramp: ["#312C85", "#4F39F6", "#7F22FE", "#A3B3FF", "#E0E7FF"],
    light: {
      canvas: "#FAFAFA",
      surface: "#FFFFFF",
      border: "#E5E5E5",
      ink: "#171717",
      muted: "#525252",
      primary: "#4F39F6",
      onPrimary: "#FFFFFF",
      selected: "#E0E7FF",
    },
    dark: {
      canvas: "#0A0A0A",
      surface: "#171717",
      border: "#262626",
      ink: "#F5F5F5",
      muted: "#A1A1A1",
      primary: "#A3B3FF",
      onPrimary: "#171717",
      selected: "#24204D",
    },
    semantics: {
      light: { brandStart: "#4F39F6", brandEnd: "#7F22FE" },
      dark: { brandStart: "#A3B3FF", brandEnd: "#C4B4FF" },
    },
    guide:
      "渐变只放在展示标题。编辑区保持中性，靛蓝标记当前模式和复制入口。工具图标可以使用独立识别色。",
    note: "从 PureTools 的 Tailwind Neutral、Indigo 与 Violet 系列适配到 sRGB。暗色按钮、渐变和选中底为 KDS 配对。",
    why: "工具目录负责发现，进入 JSON 工具后切换为输入与输出双栏，格式化与压缩共享同一份输入。",
  },
);
productPalette(
  "ledger",
  "gist-ledger",
  "ca2238b46e2ca0648417038082d6c5864dfbfb06",
  "src/components/StatisticsView.tsx",
  "GistLedger",
  "收支趋势与预算",
  {
    name: "Ledger Slate",
    title: "云笺蓝",
    mood: "个人数据 · 收支",
    example: "gistledger",
    ramp: ["#0F172A", "#334155", "#64748B", "#CBD5E1", "#F8FAFC"],
    light: {
      canvas: "#F8FAFC",
      surface: "#FFFFFF",
      border: "#E2E8F0",
      ink: "#0F172A",
      muted: "#475569",
      primary: "#4338CA",
      onPrimary: "#FFFFFF",
      selected: "#E0E7FF",
    },
    dark: {
      canvas: "#020617",
      surface: "#0F172A",
      border: "#334155",
      ink: "#E2E8F0",
      muted: "#94A3B8",
      primary: "#A5B4FC",
      onPrimary: "#0F172A",
      selected: "#1E293B",
    },
    semantics: {
      light: {
        incomeLine: "#10B981",
        expenseLine: "#F43F5E",
        incomeText: "#047857",
        expenseText: "#BE123C",
        warningText: "#92400E",
      },
      dark: {
        incomeLine: "#10B981",
        expenseLine: "#F43F5E",
        incomeText: "#6EE7B7",
        expenseText: "#FDA4AF",
        warningText: "#FCD34D",
      },
    },
    guide:
      "蓝灰底承载账目，靛蓝用于预算。金额带正负号和收支标签。趋势线颜色不用作小号正文。",
    note: "页面底色、正文及两条趋势线取自 GistLedger。其余角色由 KDS 按 Slate 与 Indigo 系列搭配。浅色图表需配合文字读数与线型。",
    why: "月份、收支和结余共同限定统计范围。录入前预览预算影响，保存后核对明细。",
  },
);
