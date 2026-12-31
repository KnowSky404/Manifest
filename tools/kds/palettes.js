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
    Object.entries(p[mode])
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
