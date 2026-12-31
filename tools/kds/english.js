// Explanatory copy only. Palette values, usage links and exported IDs stay shared.
export const references = {
  pinora:
    "Compare a tinted toolbar with a neutral workspace, as in Lightroom, and check which draws less attention away from the image.",
  pitchlab:
    "Live adjusts warmth, intensity and contrast. Compare violet, orange and teal while keeping the listening exercise the same.",
  flaremail:
    "Outlook lets readers change the reading pane background. Compare surfaces for longer sessions and check how easily unread messages stand out.",
  blog: "The header underlines the current section. Numbers and fine dividers help readers scan the home page.",
};
export const palettes = {
  forest: {
    caption: "Capture",
    mood: "Natural · Quiet",
    guide:
      "Reserve green for the selection, active tool and confirmation. Keep the canvas neutral.",
    scope: "Light brushes",
    note: "Light colors come from the Windows app. The proposed dark theme still needs native testing.",
  },
  iris: {
    caption: "Music practice",
    mood: "Bright · Expressive",
    guide:
      "Use violet for playback, progress and the current exercise. Give all answers equal emphasis.",
    scope: "Light and dark themes",
    note: "Based on PitchLab Web. KDS pairs the button text and maintains its own general accent.",
  },
  mist: {
    caption: "Email",
    mood: "Calm · Clear",
    guide:
      "Use neutrals for sender, subject and body. Save blue for compose, links and the current selection.",
    scope: "Reading surfaces, text and actions",
    note: "Based on the FlareMail web inbox.",
  },
  paper: {
    caption: "Personal blog",
    mood: "Reading · Essays",
    guide:
      "Let type carry the contrast. Divide sections with fine lines, underline links and let the work supply the color.",
    scope: "Home and year in review",
    note: "Based on ziteng.li. Borders are blended over the canvas. KDS pairs button and selection colors.",
  },
  ochre: {
    caption: "Capture",
    mood: "Warm · Distinct",
    guide:
      "Amber controls stand out against blue-gray images. Use a distinct warning treatment.",
  },
  lagoon: {
    caption: "Music practice",
    mood: "Cool · Focused",
    guide:
      "Subdued teal keeps the pitch curve clear during longer sessions. Add a symbol for correct answers.",
  },
  coral: {
    caption: "Music practice",
    mood: "Warm · Lively",
    guide:
      "Use coral to bring playback forward. Distinguish it clearly from errors.",
  },
  graphite: {
    caption: "Capture",
    mood: "Cool · Precise",
    guide:
      "Reserve blue for the active tool. Keep other controls neutral around colorful images.",
  },
  linen: {
    caption: "Email",
    mood: "Soft · Natural",
    guide:
      "Use warm white to soften the transition to the sidebar and brown-red for links and unread items.",
  },
  ink: {
    caption: "Email",
    mood: "Minimal · Neutral",
    guide:
      "Use weight and contrast for hierarchy. Underline links in this monochrome theme.",
  },
};

Object.assign(references, {
  singdeck:
    "A collapsible sidebar leaves room for trends. Metric cards show the current values before the chart adds context.",
  puretools:
    "Find a tool in the directory, then format or compress the same input in a two-pane workspace.",
  gistledger:
    "Match totals to the selected month. Preview the budget impact before saving and check the resulting entry.",
});
Object.assign(palettes, {
  jade: {
    caption: "Monitoring",
    mood: "Live metrics",
    scope: "Dashboard and traffic trends",
    guide:
      "Reserve teal for the current view and main action. Label traffic directions and distinguish series with line styles and units.",
    note: "SingDeck pairs #DEF3EC with #0B6856. KDS pairs #E4F7F1 with #117B65 on light selections. Chart roles are separate.",
  },
  indigo: {
    caption: "Developer tools",
    mood: "Input and output",
    scope: "Directory and JSON workspace",
    guide:
      "Keep gradients in display headings. Use neutral editors and indigo for the current mode and copy action. Tool icons can use their own colors.",
    note: "Adapted from PureTools Tailwind Neutral, Indigo and Violet in sRGB. KDS pairs dark buttons, gradient stops and selection surfaces.",
  },
  ledger: {
    caption: "Personal finance",
    mood: "Income and spending",
    scope: "Trends and budgets",
    guide:
      "Use slate for entries and indigo for budgets. Pair signed amounts with labels. Reserve line colors for charts.",
    note: "GistLedger supplies the canvas, text and two line colors. KDS adapts other roles from Slate and Indigo. Add values and line styles on light charts.",
  },
});
