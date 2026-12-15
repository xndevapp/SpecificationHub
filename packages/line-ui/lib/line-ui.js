import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { c as cx } from "./cx-BwSLIKAg.js";
import { forwardRef, useRef, useState, useLayoutEffect, useEffect, useMemo, useCallback, Fragment as Fragment$1, useImperativeHandle } from "react";
import { createPortal } from "react-dom";
const Line = ({ vertical, side, tone = "grid", thick, className, style }) => {
  const isVertical = side ? side === "left" || side === "right" : !!vertical;
  return /* @__PURE__ */ jsx(
    "span",
    {
      "aria-hidden": "true",
      className: cx(
        "lu-line",
        isVertical ? "lu-line--v" : "lu-line--h",
        side && `lu-line--${side}`,
        tone !== "grid" && `lu-line--${tone}`,
        thick && "lu-line--thick",
        className
      ),
      style
    }
  );
};
const ALL = ["top", "right", "bottom", "left"];
const FrameLines = ({ tone, sides = ALL }) => /* @__PURE__ */ jsx(Fragment, { children: sides.map((side) => /* @__PURE__ */ jsx(Line, { side, tone }, side)) });
const Frame = ({ as: Tag2 = "div", tone, className, children, ...rest }) => /* @__PURE__ */ jsxs(Tag2, { className: cx("lu-frame", className), ...rest, children: [
  children,
  /* @__PURE__ */ jsx(FrameLines, { tone })
] });
const labels = {
  close: "Закрыть",
  clear: "Очистить",
  search: "Поиск",
  notFound: "Ничего не найдено",
  loading: "Загрузка",
  copy: "Копировать",
  copied: "Скопировано",
  expand: "Раскрыть",
  collapse: "Свернуть",
  enlarge: "Увеличить",
  zoomIn: "Приблизить",
  zoomOut: "Отдалить",
  zoomReset: "Вернуть размер",
  remove: "Убрать",
  menu: "Меню"
};
function applyLabels(next) {
  Object.assign(labels, next);
}
const Loader = ({ size = "m", label = labels.loading, className }) => /* @__PURE__ */ jsx("span", { role: "progressbar", "aria-label": label, className: cx("lu-loader", size === "l" && "lu-loader--l", className) });
const Button = forwardRef(({
  mode = "outline",
  size = "m",
  danger,
  stretched,
  loading,
  loadingLabel,
  before,
  after,
  disabled,
  className,
  children,
  type = "button",
  href,
  target,
  rel,
  ...rest
}, ref) => {
  const inactive = disabled || loading;
  const classes = cx(
    "lu-pressable lu-button",
    `lu-button--${mode}`,
    size === "s" && "lu-button--s",
    danger && "lu-button--danger",
    stretched && "lu-button--stretched",
    loading && (loadingLabel ? "lu-button--waiting" : "lu-button--loading"),
    className
  );
  const content = /* @__PURE__ */ jsxs(Fragment, { children: [
    mode === "primary" && /* @__PURE__ */ jsx("span", { className: "lu-button__fill", "aria-hidden": "true" }),
    mode === "outline" && /* @__PURE__ */ jsx(FrameLines, {}),
    /* @__PURE__ */ jsxs("span", { className: "lu-button__content", children: [
      !(loading && loadingLabel) && before,
      mode === "text" ? /* @__PURE__ */ jsxs("span", { className: "lu-button__label", children: [
        loading && loadingLabel ? loadingLabel : children,
        /* @__PURE__ */ jsx(Line, { side: "bottom", tone: "strong" })
      ] }) : loading && loadingLabel ? loadingLabel : children,
      !(loading && loadingLabel) && after
    ] }),
    loading && /* @__PURE__ */ jsx("span", { className: "lu-button__loader", children: /* @__PURE__ */ jsx(Loader, {}) })
  ] });
  if (href !== void 0) return /* @__PURE__ */ jsx(
    "a",
    {
      ref,
      href: inactive ? void 0 : href,
      target,
      rel: rel ?? (target === "_blank" ? "noopener noreferrer" : void 0),
      "aria-disabled": inactive || void 0,
      "aria-busy": loading || void 0,
      className: classes,
      ...rest,
      children: content
    }
  );
  return /* @__PURE__ */ jsx(
    "button",
    {
      ref,
      type,
      disabled: inactive,
      "aria-busy": loading || void 0,
      className: classes,
      ...rest,
      children: content
    }
  );
});
Button.displayName = "Button";
const IconButton = forwardRef(({
  framed,
  className,
  children,
  type = "button",
  href,
  target,
  rel,
  disabled,
  ...rest
}, ref) => {
  const classes = cx("lu-pressable lu-icon-button", framed && "lu-icon-button--framed", className);
  const content = /* @__PURE__ */ jsxs(Fragment, { children: [
    children,
    framed && /* @__PURE__ */ jsx(FrameLines, {})
  ] });
  if (href !== void 0) return /* @__PURE__ */ jsx(
    "a",
    {
      ref,
      href: disabled ? void 0 : href,
      target,
      rel: rel ?? (target === "_blank" ? "noopener noreferrer" : void 0),
      "aria-disabled": disabled || void 0,
      title: rest["aria-label"],
      className: classes,
      ...rest,
      children: content
    }
  );
  return /* @__PURE__ */ jsx(
    "button",
    {
      ref,
      type,
      disabled,
      title: rest["aria-label"],
      className: classes,
      ...rest,
      children: content
    }
  );
});
IconButton.displayName = "IconButton";
const Fab = forwardRef(({ className, children, type = "button", ...rest }, ref) => /* @__PURE__ */ jsxs(
  "button",
  {
    ref,
    type,
    className: cx("lu-pressable lu-button lu-fab", className),
    ...rest,
    children: [
      /* @__PURE__ */ jsx("span", { className: "lu-button__fill", "aria-hidden": "true" }),
      /* @__PURE__ */ jsx("span", { className: "lu-button__content", children })
    ]
  }
));
Fab.displayName = "Fab";
function icon(name, paths) {
  const Icon = ({ size = 24, className, ...rest }) => /* @__PURE__ */ jsx(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      "aria-hidden": "true",
      focusable: "false",
      className: cx("lu-icon", className),
      ...rest,
      children: paths
    }
  );
  Icon.displayName = name;
  return Icon;
}
const dot = (x, y) => /* @__PURE__ */ jsx("rect", { x: x - 1.25, y: y - 1.25, width: "2.5", height: "2.5", fill: "currentColor", stroke: "none" });
const IconMenu = icon("IconMenu", /* @__PURE__ */ jsx("path", { d: "M4 7h16M4 12h16M4 17h16" }));
const IconBack = icon("IconBack", /* @__PURE__ */ jsx("path", { d: "M14.5 5.5 8 12l6.5 6.5" }));
const IconChevronRight = icon("IconChevronRight", /* @__PURE__ */ jsx("path", { d: "M9.5 5.5 16 12l-6.5 6.5" }));
const IconChevronDown = icon("IconChevronDown", /* @__PURE__ */ jsx("path", { d: "M5.5 9.5 12 16l6.5-6.5" }));
const IconClose = icon("IconClose", /* @__PURE__ */ jsx("path", { d: "M6 6l12 12M18 6 6 18" }));
const IconPlus = icon("IconPlus", /* @__PURE__ */ jsx("path", { d: "M12 4v16M4 12h16" }));
const IconSearch = icon("IconSearch", /* @__PURE__ */ jsx("path", { d: "M5 5h10v10H5zM15 15l5 5" }));
const IconMore = icon("IconMore", /* @__PURE__ */ jsxs(Fragment, { children: [
  dot(6, 12),
  dot(12, 12),
  dot(18, 12)
] }));
const IconCheck = icon("IconCheck", /* @__PURE__ */ jsx("path", { d: "M5 12.5l5 5 9-10.5" }));
const IconShare = icon("IconShare", /* @__PURE__ */ jsx("path", { d: "M12 15V4M7.5 8.5 12 4l4.5 4.5M5 12v8h14v-8" }));
const IconImage = icon("IconImage", /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("path", { d: "M4 5h16v14H4zM4 16l5-5 4 4 2.5-2.5L20 17" }),
  dot(15.5, 9)
] }));
const IconEdit = icon("IconEdit", /* @__PURE__ */ jsx("path", { d: "M15 5l4 4L9 19H5v-4L15 5ZM13 7l4 4" }));
const IconCalendar = icon("IconCalendar", /* @__PURE__ */ jsx("path", { d: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5" }));
const IconExternal = icon("IconExternal", /* @__PURE__ */ jsx("path", { d: "M13 5h6v6M19 5l-8 8M17 14v5H5V7h5" }));
const IconSettings = icon("IconSettings", /* @__PURE__ */ jsx("path", { d: "M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M6 14v6" }));
const IconInfo = icon("IconInfo", /* @__PURE__ */ jsx("path", { d: "M4 4h16v16H4zM12 11v6M12 7v2" }));
const IconUser = icon("IconUser", /* @__PURE__ */ jsx("path", { d: "M8 4h8v8H8zM4 20v-4h16v4" }));
const IconUsers = icon("IconUsers", /* @__PURE__ */ jsx("path", { d: "M4 5h7v7H4zM14 7h6v6h-6M3 20v-4h10v4M16 16h5v4" }));
const IconBell = icon("IconBell", /* @__PURE__ */ jsx("path", { d: "M6 17V9l3-4h6l3 4v8M4 17h16M10 20h4" }));
const IconNews = icon("IconNews", /* @__PURE__ */ jsx("path", { d: "M4 5h16v14H4zM7 9h10M7 12h10M7 15h6" }));
const IconBuilding = icon("IconBuilding", /* @__PURE__ */ jsx("path", { d: "M3 9 12 4l9 5M5 9v10M19 9v10M9 12v5M15 12v5M3 20h18" }));
const IconCap = icon("IconCap", /* @__PURE__ */ jsx("path", { d: "M2 9l10-5 10 5-10 5L2 9ZM6 11v6h12v-6M22 9v6" }));
const IconLock = icon("IconLock", /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("path", { d: "M5 11h14v9H5zM8 11V5h8v6" }),
  dot(12, 15.5)
] }));
const IconUnlock = icon("IconUnlock", /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("path", { d: "M5 11h14v9H5zM8 11V5h8v2" }),
  dot(12, 15.5)
] }));
const IconKey = icon("IconKey", /* @__PURE__ */ jsx("path", { d: "M3 9h8v6H3zM11 12h10M17 12v4M20 12v3" }));
const IconCopy = icon("IconCopy", /* @__PURE__ */ jsx("path", { d: "M8 8h12v12H8zM16 8V4H4v12h4" }));
const IconEye = icon("IconEye", /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("path", { d: "M2 12l5-5h10l5 5-5 5H7z" }),
  dot(12, 12)
] }));
const IconTrash = icon("IconTrash", /* @__PURE__ */ jsx("path", { d: "M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7" }));
const IconDownload = icon("IconDownload", /* @__PURE__ */ jsx("path", { d: "M12 4v11M7.5 10.5 12 15l4.5-4.5M5 17v3h14v-3" }));
const IconUpload = icon("IconUpload", /* @__PURE__ */ jsx("path", { d: "M12 15V4M7.5 8.5 12 4l4.5 4.5M5 17v3h14v-3" }));
const IconWarning = icon("IconWarning", /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("path", { d: "M12 3 21 20H3zM12 9v6" }),
  dot(12, 17.5)
] }));
const IconArrowUp = icon("IconArrowUp", /* @__PURE__ */ jsx("path", { d: "M12 20V5M6.5 10.5 12 5l5.5 5.5" }));
const IconArrowDown = icon("IconArrowDown", /* @__PURE__ */ jsx("path", { d: "M12 4v15M6.5 13.5 12 19l5.5-5.5" }));
const IconRefresh = icon("IconRefresh", /* @__PURE__ */ jsx("path", { d: "M4 12V6h14M15 3l3 3-3 3M20 12v6H6M9 21l-3-3 3-3" }));
const IconPlay = icon("IconPlay", /* @__PURE__ */ jsx("path", { d: "M7 4v16l12-8z" }));
const IconPause = icon("IconPause", /* @__PURE__ */ jsx("path", { d: "M7 5v14M17 5v14" }));
const IconFolder = icon("IconFolder", /* @__PURE__ */ jsx("path", { d: "M3 6h7l2 2h9v11H3z" }));
const IconServer = icon("IconServer", /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("path", { d: "M4 4h16v7H4zM4 13h16v7H4z" }),
  dot(8, 7.5),
  dot(8, 16.5)
] }));
const IconMinus = icon("IconMinus", /* @__PURE__ */ jsx("path", { d: "M4 12h16" }));
const IconMinimize = icon("IconMinimize", /* @__PURE__ */ jsx("path", { d: "M5 18h14" }));
const IconMaximize = icon("IconMaximize", /* @__PURE__ */ jsx("path", { d: "M5 5h14v14H5z" }));
const IconRestore = icon("IconRestore", /* @__PURE__ */ jsx("path", { d: "M4 8h12v12H4zM8 8V4h12v12h-4" }));
const IconTray = icon("IconTray", /* @__PURE__ */ jsx("path", { d: "M6 3h12v7H6zM12 12v6M9.5 15.5 12 18l2.5-2.5M3 16v5h18v-5" }));
const IconShield = icon("IconShield", /* @__PURE__ */ jsx("path", { d: "M12 3l8 3v6l-8 9-8-9V6zM8.5 12l2.5 2.5 4.5-5" }));
const IconCheckFile = icon("IconCheckFile", /* @__PURE__ */ jsx("path", { d: "M5 3h9l5 5v13H5zM14 3v5h5M8.5 14.5l2.5 2.5 4.5-5" }));
const IconSignal = icon("IconSignal", /* @__PURE__ */ jsx("path", { d: "M4 20v-3M9 20v-7M14 20V9M19 20V4" }));
const IconBrowser = icon("IconBrowser", /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("path", { d: "M3 4h18v16H3zM3 8.5h18M7 12h10" }),
  dot(5.5, 6.25),
  dot(8, 6.25),
  dot(10.5, 6.25)
] }));
const IconGamepad = icon("IconGamepad", /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("path", { d: "M3 7h18v11h-6l-1.5-2.5h-3L9 18H3zM7.5 10v5M5 12.5h5" }),
  dot(15.5, 11),
  dot(18, 13.5)
] }));
const IconAttach = icon("IconAttach", /* @__PURE__ */ jsx("path", { d: "M10 8v8h4V4H7v15h10V8" }));
const IconSmile = icon("IconSmile", /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("path", { d: "M4 4h16v16H4zM8 14.5l1.5 2h5l1.5-2" }),
  dot(9, 9.5),
  dot(15, 9.5)
] }));
const IconMic = icon("IconMic", /* @__PURE__ */ jsx("path", { d: "M9 3h6v11H9zM6 11v3l2 3h8l2-3v-3M12 17v4M8 21h8" }));
const IconSend = icon("IconSend", /* @__PURE__ */ jsx("path", { d: "M4 4l17 8-17 8 3-8zM7 12h14" }));
const IconPin = icon("IconPin", /* @__PURE__ */ jsx("path", { d: "M8 3h8M10 3v6l-3 4h10l-3-4V3M12 13v8" }));
const IconBellOff = icon("IconBellOff", /* @__PURE__ */ jsx("path", { d: "M6 17V9l3-4h6l3 4v8M4 17h16M10 20h4M3 3l18 18" }));
const IconChecks = icon("IconChecks", /* @__PURE__ */ jsx("path", { d: "M2 12.5l5 5 9-10.5M11.5 16.5l1 1 9-10.5" }));
const IconReply = icon("IconReply", /* @__PURE__ */ jsx("path", { d: "M9 5 3 11l6 6M3 11h12l5 5v3" }));
const IconForward = icon("IconForward", /* @__PURE__ */ jsx("path", { d: "M15 5l6 6-6 6M21 11H9l-5 5v3" }));
const IconChats = icon("IconChats", /* @__PURE__ */ jsx("path", { d: "M3 4h13v10H8l-5 4zM19 8h2v12l-4-3H9v-3" }));
const IconHash = icon("IconHash", /* @__PURE__ */ jsx("path", { d: "M10 4 8 20M16 4l-2 16M5 9h15M4 15h15" }));
const IconClock = icon("IconClock", /* @__PURE__ */ jsx("path", { d: "M4 4h16v16H4zM12 7v5h4" }));
const IconTimer = icon("IconTimer", /* @__PURE__ */ jsx("path", { d: "M5 7h14v14H5zM9 3h6M12 11v5" }));
const IconLink = icon("IconLink", /* @__PURE__ */ jsx("path", { d: "M10 14l4-4M8 11l-3 3v5h5l3-3M16 13l3-3V5h-5l-3 3" }));
const IconPoll = icon("IconPoll", /* @__PURE__ */ jsx("path", { d: "M5 20V10M12 20V4M19 20v-7" }));
const IconContrast = icon("IconContrast", /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("path", { d: "M4 4h16v16H4z" }),
  /* @__PURE__ */ jsx("rect", { x: "4", y: "4", width: "8", height: "16", fill: "currentColor", stroke: "none" })
] }));
const IconStar = icon("IconStar", /* @__PURE__ */ jsx("path", { d: "M12 3l2.6 6H21l-5.2 4 2 7L12 16l-5.8 4 2-7L3 9h6.4z" }));
const IconTranslate = icon("IconTranslate", /* @__PURE__ */ jsx("path", { d: "M3 5h10M8 3v2M5 5c1 4 4 7 7 8M11 5c-1 4-4 7-7 9M13 21l4-10 4 10M14.5 17.5h5" }));
const IconUnpin = icon("IconUnpin", /* @__PURE__ */ jsx("path", { d: "M8 3h8M10 3v6l-3 4h10l-3-4V3M12 13v8M3 3l18 18" }));
const IconCode = icon("IconCode", /* @__PURE__ */ jsx("path", { d: "M8.5 7 3.5 12l5 5M15.5 7l5 5-5 5" }));
const IconSpoiler = icon("IconSpoiler", /* @__PURE__ */ jsx("path", { d: "M4 4h16v16H4zM4 12l8-8M4 20 20 4M12 20l8-8" }));
const IconQuote = icon("IconQuote", /* @__PURE__ */ jsx("path", { d: "M5 5v14M9 7h10M9 12h10M9 17h6" }));
const IconClearFormat = icon("IconClearFormat", /* @__PURE__ */ jsx("path", { d: "M6 5h12M12 5v14M4 4l16 16" }));
const IconVideo = icon("IconVideo", /* @__PURE__ */ jsx("path", { d: "M3 6h13v12H3zM16 10l5-3v10l-5-3" }));
const IconFile = icon("IconFile", /* @__PURE__ */ jsx("path", { d: "M5 3h9l5 5v13H5zM14 3v5h5" }));
const IconSparkle = icon("IconSparkle", /* @__PURE__ */ jsx("path", { d: "M12 3v6M12 15v6M3 12h6M15 12h6M7 7l2.5 2.5M14.5 14.5 17 17M17 7l-2.5 2.5M9.5 14.5 7 17" }));
const IconList = icon("IconList", /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("path", { d: "M9 6.5h11M9 12h11M9 17.5h11" }),
  dot(5, 6.5),
  dot(5, 12),
  dot(5, 17.5)
] }));
const IconTodo = icon("IconTodo", /* @__PURE__ */ jsx("path", { d: "M4 5h5v5H4zM5.5 7.5l1 1 2-2.5M12 7.5h8M4 14h5v5H4zM12 16.5h8" }));
const IconArchive = icon("IconArchive", /* @__PURE__ */ jsx("path", { d: "M3 4h18v5H3zM5 9v11h14V9M10 13h4" }));
const IconUnread = icon("IconUnread", /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("path", { d: "M4 4h16v16H4z" }),
  /* @__PURE__ */ jsx("rect", { x: "9", y: "9", width: "6", height: "6", fill: "currentColor", stroke: "none" })
] }));
const IconRead = icon("IconRead", /* @__PURE__ */ jsx("path", { d: "M4 4h16v16H4zM8 12.5l3 3 5-6" }));
const IconLogout = icon("IconLogout", /* @__PURE__ */ jsx("path", { d: "M14 4h6v16h-6M10 8l-4 4 4 4M6 12h10" }));
const IconUserPlus = icon("IconUserPlus", /* @__PURE__ */ jsx("path", { d: "M6 4h6v6H6zM2 20v-5h14v5M19 8v6M16 11h6" }));
const IconUserMinus = icon("IconUserMinus", /* @__PURE__ */ jsx("path", { d: "M6 4h6v6H6zM2 20v-5h14v5M16 11h6" }));
const Corners = ({ variant = "brackets", inset, className }) => /* @__PURE__ */ jsxs(
  "span",
  {
    "aria-hidden": "true",
    className: cx("lu-corners", variant === "squares" && "lu-corners--squares", inset && "lu-corners--inset", className),
    children: [
      /* @__PURE__ */ jsx("span", {}),
      /* @__PURE__ */ jsx("span", {}),
      /* @__PURE__ */ jsx("span", {}),
      /* @__PURE__ */ jsx("span", {})
    ]
  }
);
const Bullet = ({ accent, className }) => /* @__PURE__ */ jsx("span", { "aria-hidden": "true", className: cx("lu-bullet", accent && "lu-bullet--accent", className) });
const Heading = ({ title, subtitle, level = 2, className, ...rest }) => {
  const Tag2 = `h${level}`;
  return /* @__PURE__ */ jsxs("div", { className: cx("lu-heading", className), ...rest, children: [
    /* @__PURE__ */ jsxs(Tag2, { className: "lu-heading__title", children: [
      /* @__PURE__ */ jsx(Bullet, {}),
      title
    ] }),
    subtitle && /* @__PURE__ */ jsx("div", { className: "lu-heading__subtitle", children: subtitle })
  ] });
};
const Display = ({ as: Tag2 = "div", size = 40, className, style, ...rest }) => /* @__PURE__ */ jsx(
  Tag2,
  {
    className: cx("lu-display", className),
    style: { ...style, fontSize: typeof size === "number" ? `${size}px` : size },
    ...rest
  }
);
const Label = ({ className, ...rest }) => /* @__PURE__ */ jsx("span", { className: cx("lu-label", className), ...rest });
const Surface = ({ as: Tag2 = "div", framed, corners, className, children, ...rest }) => /* @__PURE__ */ jsxs(Tag2, { className: cx("lu-surface", className), ...rest, children: [
  children,
  framed && /* @__PURE__ */ jsx(FrameLines, {}),
  corners && /* @__PURE__ */ jsx(Corners, { inset: true })
] });
const PageGrid = ({ columns = ["start", "end"], className }) => /* @__PURE__ */ jsx("div", { "aria-hidden": "true", className: cx("lu-grid", className), children: columns.map((column, i) => /* @__PURE__ */ jsx(
  Line,
  {
    vertical: true,
    style: column === "start" ? { left: "var(--lu-gutter)" } : column === "end" ? { right: "var(--lu-gutter)" } : { left: `${column * 100}%` }
  },
  i
)) });
const List = ({ children, topLine = true, className }) => {
  const ref = useRef(null);
  const [marker, setMarker] = useState();
  useLayoutEffect(() => {
    const list = ref.current;
    if (!list) return;
    const measure = () => {
      const active = list.querySelector(":scope > [data-lu-active]");
      setMarker((prev) => {
        if (!active) return void 0;
        const next = { top: active.offsetTop, height: active.offsetHeight };
        return prev && prev.top === next.top && prev.height === next.height ? prev : next;
      });
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [children]);
  return /* @__PURE__ */ jsxs("div", { ref, className: cx("lu-list", className), children: [
    topLine && /* @__PURE__ */ jsx(Line, { side: "top" }),
    children,
    marker && /* @__PURE__ */ jsx("span", { className: "lu-list__marker", style: { transform: `translateY(${marker.top}px)`, height: marker.height }, children: /* @__PURE__ */ jsx(Line, { vertical: true, tone: "accent", thick: true }) })
  ] });
};
const ListItem = ({
  before,
  after,
  subtitle,
  chevron,
  active,
  disabled,
  multiline,
  href,
  onClick,
  className,
  children,
  ...rest
}) => {
  const pressable = !disabled && (!!href || !!onClick);
  const classes = cx(
    "lu-item",
    pressable && "lu-pressable lu-item--pressable",
    disabled && "lu-item--disabled",
    multiline && "lu-item--multiline",
    active && "lu-item--active",
    className
  );
  const content = /* @__PURE__ */ jsxs(Fragment, { children: [
    before && /* @__PURE__ */ jsx("span", { className: "lu-item__before", children: before }),
    /* @__PURE__ */ jsxs("span", { className: "lu-item__body", children: [
      /* @__PURE__ */ jsx("span", { className: "lu-item__title", children }),
      subtitle && /* @__PURE__ */ jsx("span", { className: "lu-item__subtitle", children: subtitle })
    ] }),
    after && /* @__PURE__ */ jsx("span", { className: "lu-item__after", children: after }),
    chevron && /* @__PURE__ */ jsx(IconChevronRight, { className: "lu-item__chevron", size: 20 }),
    /* @__PURE__ */ jsx(Line, { side: "bottom" })
  ] });
  const common = {
    className: classes,
    "data-lu-active": active ? "" : void 0,
    "aria-current": active ? "page" : void 0,
    "aria-disabled": disabled || void 0
  };
  if (href && !disabled) return /* @__PURE__ */ jsx("a", { href, onClick, ...common, ...rest, children: content });
  if (onClick && !disabled) return /* @__PURE__ */ jsx("button", { type: "button", onClick, ...common, ...rest, children: content });
  return /* @__PURE__ */ jsx("div", { ...common, ...rest, children: content });
};
const ListHeader = ({ children, className }) => /* @__PURE__ */ jsxs("div", { className: cx("lu-list-header", className), role: "presentation", children: [
  /* @__PURE__ */ jsx(Bullet, {}),
  children,
  /* @__PURE__ */ jsx(Line, { side: "bottom" })
] });
const ListGroup = ({
  title,
  subtitle,
  before,
  count,
  open,
  defaultOpen = false,
  onToggle,
  multiline,
  children,
  className
}) => {
  const [own, setOwn] = useState(defaultOpen);
  const isOpen = open ?? own;
  const toggle = () => {
    if (open === void 0) setOwn(!isOpen);
    onToggle == null ? void 0 : onToggle(!isOpen);
  };
  return /* @__PURE__ */ jsxs("div", { className: cx("lu-list-group", isOpen && "lu-list-group--open", className), children: [
    /* @__PURE__ */ jsxs(
      "button",
      {
        type: "button",
        "aria-expanded": isOpen,
        onClick: toggle,
        className: cx("lu-item lu-pressable lu-item--pressable lu-list-group__head", multiline && "lu-item--multiline"),
        children: [
          before && /* @__PURE__ */ jsx("span", { className: "lu-item__before", children: before }),
          /* @__PURE__ */ jsxs("span", { className: "lu-item__body", children: [
            /* @__PURE__ */ jsx("span", { className: "lu-item__title", children: title }),
            subtitle && /* @__PURE__ */ jsx("span", { className: "lu-item__subtitle", children: subtitle })
          ] }),
          count !== void 0 && count !== null && /* @__PURE__ */ jsx("span", { className: "lu-item__after", children: count }),
          /* @__PURE__ */ jsx(IconChevronDown, { className: "lu-list-group__chevron", size: 20 }),
          /* @__PURE__ */ jsx(Line, { side: "bottom" })
        ]
      }
    ),
    isOpen && /* @__PURE__ */ jsxs("div", { className: "lu-list-group__items", children: [
      children,
      /* @__PURE__ */ jsx("span", { className: "lu-list-group__guide", children: /* @__PURE__ */ jsx(Line, { side: "left" }) })
    ] })
  ] });
};
function Segmented({ value, options, onChange, className, ...rest }) {
  const buttons = useRef([]);
  const selected = options.findIndex((option) => option.value === value);
  const onKeyDown = (event) => {
    var _a;
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (Math.max(0, selected) + step + options.length) % options.length;
    onChange(options[next].value);
    (_a = buttons.current[next]) == null ? void 0 : _a.focus();
  };
  return /* @__PURE__ */ jsxs(
    "div",
    {
      role: "radiogroup",
      "aria-label": rest["aria-label"],
      className: cx("lu-segmented", className),
      onKeyDown,
      children: [
        selected >= 0 && /* @__PURE__ */ jsx(
          "span",
          {
            "aria-hidden": "true",
            className: "lu-segmented__fill",
            style: { width: `${100 / options.length}%`, transform: `translateX(${selected * 100}%)` }
          }
        ),
        options.map((option, i) => /* @__PURE__ */ jsxs(
          "button",
          {
            ref: (el) => {
              buttons.current[i] = el;
            },
            type: "button",
            role: "radio",
            "aria-checked": i === selected,
            tabIndex: i === Math.max(0, selected) ? 0 : -1,
            className: "lu-pressable lu-segmented__option",
            onClick: () => option.value !== value && onChange(option.value),
            children: [
              i > 0 && /* @__PURE__ */ jsx(Line, { side: "left" }),
              option.label
            ]
          },
          option.value
        )),
        /* @__PURE__ */ jsx(FrameLines, {})
      ]
    }
  );
}
const Switch = ({ checked, onChange, className, ...rest }) => /* @__PURE__ */ jsx(
  "button",
  {
    type: "button",
    role: "switch",
    "aria-checked": checked,
    className: cx("lu-switch", checked && "lu-switch--on", className),
    onClick: () => onChange(!checked),
    ...rest,
    children: /* @__PURE__ */ jsx("span", { className: "lu-switch__knob", "aria-hidden": "true" })
  }
);
const Meter = ({ value, tone = "default", label, className }) => {
  const v = Math.min(1, Math.max(0, Number.isFinite(value) ? value : 0));
  return /* @__PURE__ */ jsx(
    "span",
    {
      role: "meter",
      "aria-label": label,
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": Math.round(v * 100),
      className: cx("lu-meter", tone === "accent" && "lu-meter--accent", className),
      children: /* @__PURE__ */ jsx("span", { className: "lu-meter__fill", style: { width: `${v * 100}%` } })
    }
  );
};
const Note = ({ mode = "info", action, className, children, ...rest }) => /* @__PURE__ */ jsxs(
  "div",
  {
    role: mode === "error" ? "alert" : void 0,
    className: cx("lu-note", `lu-note--${mode}`, action && "lu-note--action", className),
    ...rest,
    children: [
      /* @__PURE__ */ jsx(Line, { side: "left", tone: "strong", thick: true }),
      action ? /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("div", { className: "lu-note__text", children }),
        action
      ] }) : children
    ]
  }
);
const Placeholder = ({ icon: icon2, heading, action, stretched, className, children, ...rest }) => /* @__PURE__ */ jsxs("div", { className: cx("lu-placeholder", stretched && "lu-placeholder--stretched", className), ...rest, children: [
  icon2,
  heading ? /* @__PURE__ */ jsxs("div", { className: "lu-placeholder__text", children: [
    /* @__PURE__ */ jsx("h2", { className: "lu-placeholder__heading", children: heading }),
    children && /* @__PURE__ */ jsx("div", { children })
  ] }) : children && /* @__PURE__ */ jsx("div", { children }),
  action
] });
const Title = ({ level = 2, className, ...rest }) => {
  const Tag2 = `h${level}`;
  return /* @__PURE__ */ jsx(Tag2, { className: cx("lu-title", `lu-title--${level}`, className), ...rest });
};
const Text = ({ className, ...rest }) => /* @__PURE__ */ jsx("p", { className: cx("lu-text", className), ...rest });
const Caption = ({ className, ...rest }) => /* @__PURE__ */ jsx("span", { className: cx("lu-caption", className), ...rest });
const TopBar = ({ before, title, after, className, ...rest }) => /* @__PURE__ */ jsxs("header", { className: cx("lu-topbar", className), ...rest, children: [
  before && /* @__PURE__ */ jsxs("div", { className: "lu-topbar__before", children: [
    before,
    /* @__PURE__ */ jsx(Line, { side: "right" })
  ] }),
  /* @__PURE__ */ jsx("div", { className: "lu-topbar__title", children: title }),
  after && /* @__PURE__ */ jsxs("div", { className: "lu-topbar__after", children: [
    /* @__PURE__ */ jsx(Line, { side: "left" }),
    after
  ] }),
  /* @__PURE__ */ jsx(Line, { side: "bottom" })
] });
const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const Calendar = ({ value, onChange, min, max, today, locale = "ru", className }) => {
  const [month, setMonth] = useState(() => new Date(value.getFullYear(), value.getMonth(), 1));
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const start = new Date(first);
  start.setDate(first.getDate() - (first.getDay() + 6) % 7);
  const days = Array.from({ length: 42 }, (_, i) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + i));
  const minDay = min && startOfDay(min);
  const maxDay = max && startOfDay(max);
  const allowed = (d) => !(minDay && d < minDay) && !(maxDay && d > maxDay);
  const prev = new Date(month.getFullYear(), month.getMonth() - 1, 1);
  const next = new Date(month.getFullYear(), month.getMonth() + 1, 1);
  const prevOk = !minDay || new Date(month.getFullYear(), month.getMonth(), 0) >= minDay;
  const nextOk = !maxDay || next <= maxDay;
  const title = month.toLocaleDateString(locale, { month: "long", year: "numeric" }).replace(/\s*г\.?$/, "");
  const weekdays = days.slice(0, 7).map((d) => d.toLocaleDateString(locale, { weekday: "short" }).toUpperCase());
  return /* @__PURE__ */ jsxs("div", { className: cx("lu-calendar", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "lu-calendar__head", children: [
      /* @__PURE__ */ jsx(IconButton, { framed: true, "aria-label": "Предыдущий месяц", disabled: !prevOk, onClick: () => setMonth(prev), children: /* @__PURE__ */ jsx(IconBack, { size: 18 }) }),
      /* @__PURE__ */ jsx("div", { className: "lu-calendar__title", children: title.charAt(0).toUpperCase() + title.slice(1) }),
      /* @__PURE__ */ jsx(IconButton, { framed: true, "aria-label": "Следующий месяц", disabled: !nextOk, onClick: () => setMonth(next), children: /* @__PURE__ */ jsx(IconChevronRight, { size: 18 }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "lu-calendar__grid", role: "grid", children: [
      weekdays.map((w) => /* @__PURE__ */ jsx("div", { className: "lu-calendar__weekday", role: "columnheader", children: w }, w)),
      days.map((d, i) => /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          role: "gridcell",
          "aria-selected": sameDay(d, value),
          "aria-label": d.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
          disabled: !allowed(d),
          className: cx(
            "lu-pressable lu-calendar__day",
            d.getMonth() !== month.getMonth() && "lu-calendar__day--other",
            sameDay(d, value) && "lu-calendar__day--selected",
            today && sameDay(d, today) && "lu-calendar__day--today"
          ),
          onClick: () => onChange(d),
          children: [
            i % 7 > 0 && /* @__PURE__ */ jsx(Line, { side: "left" }),
            /* @__PURE__ */ jsx(Line, { side: "top" }),
            d.getDate()
          ]
        },
        d.toDateString()
      ))
    ] })
  ] });
};
const Popover = ({ trigger, open, onOpenChange, children, align = "start", className }) => {
  const ref = useRef(null);
  const change = useRef(onOpenChange);
  change.current = onOpenChange;
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) change.current(false);
    };
    const onKey = (e) => e.key === "Escape" && change.current(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown, { passive: true });
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return /* @__PURE__ */ jsxs("div", { ref, className: cx("lu-popover-anchor", className), children: [
    trigger,
    open && /* @__PURE__ */ jsxs("div", { className: cx("lu-popover", `lu-popover--${align}`), role: "dialog", children: [
      children,
      /* @__PURE__ */ jsx(FrameLines, {})
    ] })
  ] });
};
const Field = ({ label, caption, error, children, className }) => /* @__PURE__ */ jsxs("div", { className: cx("lu-field", error && "lu-field--invalid", className), children: [
  label && /* @__PURE__ */ jsx("div", { className: "lu-field__label", children: label }),
  children,
  error ? /* @__PURE__ */ jsx("div", { className: "lu-field__error", role: "alert", children: error }) : caption && /* @__PURE__ */ jsx("div", { className: "lu-field__caption", children: caption })
] });
const Input = forwardRef(({ className, invalid, ...rest }, ref) => /* @__PURE__ */ jsxs("span", { className: cx("lu-input", invalid && "lu-input--invalid", className), children: [
  /* @__PURE__ */ jsx("input", { ref, className: "lu-input__control", "aria-invalid": invalid || rest["aria-invalid"] || void 0, ...rest }),
  /* @__PURE__ */ jsx(Line, { side: "bottom", tone: "strong" })
] }));
Input.displayName = "Input";
const Textarea = forwardRef(({ className, mono, rows = 4, ...rest }, ref) => /* @__PURE__ */ jsxs("span", { className: cx("lu-input", "lu-textarea", mono && "lu-textarea--mono", className), children: [
  /* @__PURE__ */ jsx("textarea", { ref, className: "lu-input__control lu-textarea__control", rows, ...rest }),
  /* @__PURE__ */ jsx(Line, { side: "bottom", tone: "strong" })
] }));
Textarea.displayName = "Textarea";
const Link = ({ external, className, children, rel, target, ...rest }) => /* @__PURE__ */ jsxs(
  "a",
  {
    className: cx("lu-link", className),
    target,
    rel: rel ?? (target === "_blank" ? "noopener noreferrer" : void 0),
    ...rest,
    children: [
      children,
      external && /* @__PURE__ */ jsx(IconExternal, { size: 14, className: "lu-link__icon" })
    ]
  }
);
const Skeleton = ({ width = "100%", height = 14, className }) => /* @__PURE__ */ jsx("span", { "aria-hidden": "true", className: cx("lu-skeleton", className), style: { width, height } });
const Select = ({
  options,
  value,
  onChange,
  placeholder,
  searchable,
  clearable,
  loading,
  disabled,
  emptyText = labels.notFound,
  className,
  ...rest
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const root = useRef(null);
  const list = useRef(null);
  const search = useRef(null);
  const selected = options.find((option) => option.value === value);
  const canClear = !!clearable && !!selected && !disabled && !loading;
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? options.filter((option) => option.label.toLowerCase().includes(q)) : options;
  }, [options, query]);
  useEffect(() => {
    var _a;
    if (!open) return;
    setQuery("");
    setActive(Math.max(0, options.findIndex((option) => option.value === value)));
    if (searchable) (_a = search.current) == null ? void 0 : _a.focus();
    const onDown = (e) => {
      if (root.current && !root.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown, { passive: true });
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
    };
  }, [open]);
  useEffect(() => {
    var _a, _b;
    (_b = (_a = list.current) == null ? void 0 : _a.querySelector(`[data-index="${active}"]`)) == null ? void 0 : _b.scrollIntoView({ block: "nearest" });
  }, [active, open]);
  const choose = (option) => {
    if (!option) return;
    onChange(option.value);
    setOpen(false);
  };
  const onKeyDown = (e) => {
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }
    if (e.key === "Escape") setOpen(false);
    else if (e.key === "ArrowDown") setActive((i) => Math.min(shown.length - 1, i + 1));
    else if (e.key === "ArrowUp") setActive((i) => Math.max(0, i - 1));
    else if (e.key === "Enter") choose(shown[active]);
    else return;
    e.preventDefault();
  };
  return /* @__PURE__ */ jsxs("div", { ref: root, className: cx("lu-select", open && "lu-select--open", className), onKeyDown, children: [
    /* @__PURE__ */ jsxs(
      "button",
      {
        type: "button",
        className: "lu-pressable lu-select__trigger",
        "aria-haspopup": "listbox",
        "aria-expanded": open,
        "aria-label": rest["aria-label"],
        disabled,
        onClick: () => setOpen(!open),
        children: [
          /* @__PURE__ */ jsx("span", { className: cx("lu-select__value", !selected && "lu-select__value--placeholder"), children: selected ? selected.label : placeholder }),
          loading ? /* @__PURE__ */ jsx(Loader, {}) : !canClear && /* @__PURE__ */ jsx(IconChevronDown, { size: 18, className: "lu-select__chevron" }),
          /* @__PURE__ */ jsx(FrameLines, {})
        ]
      }
    ),
    canClear && /* @__PURE__ */ jsx("button", { type: "button", className: "lu-pressable lu-select__clear", "aria-label": labels.clear, onClick: () => onChange(""), children: /* @__PURE__ */ jsx(IconClose, { size: 18 }) }),
    open && /* @__PURE__ */ jsxs("div", { className: "lu-select__dropdown", children: [
      searchable && /* @__PURE__ */ jsx("div", { className: "lu-select__search", children: /* @__PURE__ */ jsx(
        Input,
        {
          ref: search,
          value: query,
          placeholder: labels.search,
          "aria-label": labels.search,
          autoComplete: "off",
          onChange: (e) => {
            setQuery(e.target.value);
            setActive(0);
          }
        }
      ) }),
      /* @__PURE__ */ jsxs("div", { ref: list, className: "lu-select__list", role: "listbox", children: [
        shown.length === 0 && /* @__PURE__ */ jsx("div", { className: "lu-select__empty", children: loading ? /* @__PURE__ */ jsx(Loader, {}) : emptyText }),
        shown.map((option, i) => /* @__PURE__ */ jsx(
          "div",
          {
            "data-index": i,
            role: "option",
            "aria-selected": option.value === value,
            className: cx(
              "lu-select__option",
              i === active && "lu-select__option--active",
              option.value === value && "lu-select__option--selected"
            ),
            onMouseEnter: () => setActive(i),
            onClick: () => choose(option),
            children: option.label
          },
          option.value
        ))
      ] }),
      /* @__PURE__ */ jsx(FrameLines, {})
    ] })
  ] });
};
const THRESHOLD = 72;
function scrollTop(el) {
  for (let node = el; node; node = node.parentElement) {
    const overflow = getComputedStyle(node).overflowY;
    if ((overflow === "auto" || overflow === "scroll") && node.scrollHeight > node.clientHeight) return node.scrollTop;
  }
  return window.scrollY || document.documentElement.scrollTop;
}
const PullToRefresh = ({ onRefresh, isFetching, children, className }) => {
  const ref = useRef(null);
  const refresh = useRef(onRefresh);
  refresh.current = onRefresh;
  const [pull, setPull] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let start = null;
    let value = 0;
    const onStart = (e) => {
      if (e.touches.length > 1 || scrollTop(el) > 0) return;
      start = { y: e.touches[0].clientY, x: e.touches[0].clientX };
    };
    const onMove = (e) => {
      if (!start) return;
      const dy = e.touches[0].clientY - start.y;
      const dx = e.touches[0].clientX - start.x;
      if (start.vertical == void 0 && Math.abs(dx) + Math.abs(dy) > 8) start.vertical = dy > 0 && Math.abs(dy) > Math.abs(dx);
      if (start.vertical === false) {
        start = null;
        return;
      }
      if (!start.vertical) return;
      value = Math.max(0, Math.min(1, dy / THRESHOLD));
      setPull(value);
    };
    const onEnd = () => {
      if ((start == null ? void 0 : start.vertical) && value >= 1) refresh.current();
      start = null;
      value = 0;
      setPull(0);
    };
    el.addEventListener("touchstart", onStart, { passive: true });
    el.addEventListener("touchmove", onMove, { passive: true });
    el.addEventListener("touchend", onEnd);
    el.addEventListener("touchcancel", onEnd);
    return () => {
      el.removeEventListener("touchstart", onStart);
      el.removeEventListener("touchmove", onMove);
      el.removeEventListener("touchend", onEnd);
      el.removeEventListener("touchcancel", onEnd);
    };
  }, []);
  return /* @__PURE__ */ jsxs("div", { ref, className: cx("lu-ptr", className), children: [
    pull > 0 && !isFetching && /* @__PURE__ */ jsx("span", { className: "lu-ptr__pull", style: { width: `${pull * 100}%` }, "aria-hidden": "true" }),
    isFetching && /* @__PURE__ */ jsx("div", { className: "lu-ptr__loading", children: /* @__PURE__ */ jsx(Loader, { label: "Обновление" }) }),
    children
  ] });
};
const Page = ({ header, bar, blocks, centered, safeArea = true, width, fill, sticky, className, style, children, ...rest }) => {
  const top = /* @__PURE__ */ jsxs(Fragment, { children: [
    header && /* @__PURE__ */ jsxs("div", { className: "lu-page__header", children: [
      header,
      /* @__PURE__ */ jsx(FrameLines, { sides: ["top", "left", "right"] })
    ] }),
    bar && /* @__PURE__ */ jsxs("div", { className: "lu-page__bar", children: [
      bar,
      /* @__PURE__ */ jsx(FrameLines, {})
    ] })
  ] });
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: cx("lu-page", !safeArea && "lu-page--plain", fill && "lu-page--fill", sticky && "lu-page--sticky", className),
      style: width === void 0 ? style : { ...style, ["--lu-page-width"]: width === true ? "none" : `${width}px` },
      ...rest,
      children: /* @__PURE__ */ jsxs("div", { className: "lu-page__column", children: [
        sticky && (header || bar) ? /* @__PURE__ */ jsx("div", { className: "lu-page__top", children: top }) : top,
        blocks ? children : /* @__PURE__ */ jsx(Block, { className: cx(centered && "lu-block--centered"), children })
      ] })
    }
  );
};
const Block = ({ className, children, ...rest }) => /* @__PURE__ */ jsxs("div", { className: cx("lu-block", className), ...rest, children: [
  /* @__PURE__ */ jsx("div", { className: "lu-block__body", children }),
  /* @__PURE__ */ jsx(FrameLines, {})
] });
const Cell = ({ title, subtitle, aside, surface, flush, roomy, line = true, className, children, ...rest }) => /* @__PURE__ */ jsxs("section", { className: cx("lu-cell", surface && "lu-cell--surface", flush && "lu-cell--flush", roomy && "lu-cell--roomy", className), ...rest, children: [
  title && /* @__PURE__ */ jsxs("header", { className: "lu-cell__head", children: [
    /* @__PURE__ */ jsxs("div", { className: "lu-cell__heading", children: [
      /* @__PURE__ */ jsx("h3", { className: "lu-cell__title", children: title }),
      subtitle && /* @__PURE__ */ jsx("div", { className: "lu-cell__subtitle", children: subtitle })
    ] }),
    aside && /* @__PURE__ */ jsx("div", { className: "lu-cell__aside", children: aside })
  ] }),
  children,
  line && /* @__PURE__ */ jsx(Line, { side: "bottom" })
] });
const ValueField = ({ label, actions, className, children, ...rest }) => /* @__PURE__ */ jsxs("div", { className: cx("lu-value", className), ...rest, children: [
  /* @__PURE__ */ jsxs("div", { className: "lu-value__main", children: [
    /* @__PURE__ */ jsx("div", { className: "lu-field__label", children: label }),
    /* @__PURE__ */ jsx("div", { className: "lu-value__text", children })
  ] }),
  actions && /* @__PURE__ */ jsx("div", { className: "lu-value__actions", children: actions })
] });
const rect = (x1, y1, x2, y2) => [[x1, y1, x2, y1], [x2, y1, x2, y2], [x2, y2, x1, y2], [x1, y2, x1, y1]];
const MORPH_ICONS = {
  back: [[14.5, 5.5, 8, 12], [8, 12, 14.5, 18.5]],
  forward: [[9.5, 5.5, 16, 12], [16, 12, 9.5, 18.5]],
  close: [[6, 6, 18, 18], [18, 6, 6, 18]],
  menu: [[4, 7, 20, 7], [4, 12, 20, 12], [4, 17, 20, 17]],
  plus: [[12, 4, 12, 20], [4, 12, 20, 12]],
  check: [[5, 12.5, 10, 17.5], [10, 17.5, 19, 7]],
  search: [...rect(5, 5, 15, 15), [15, 15, 20, 20]],
  lock: [...rect(5, 11, 19, 20), [8, 11, 8, 5], [8, 5, 16, 5], [16, 5, 16, 11], [12, 15.5, 12, 15.5]],
  unlock: [...rect(5, 11, 19, 20), [8, 11, 8, 5], [8, 5, 16, 5], [16, 5, 16, 7], [12, 15.5, 12, 15.5]],
  phone: [...rect(7, 3, 17, 21), [10, 6, 14, 6], [12, 18, 12, 18]],
  edit: [[15, 5, 19, 9], [19, 9, 9, 19], [9, 19, 5, 19], [5, 19, 5, 15], [5, 15, 15, 5], [13, 7, 17, 11]],
  copy: [...rect(8, 8, 20, 20), [16, 8, 16, 4], [16, 4, 4, 4], [4, 4, 4, 16], [4, 16, 8, 16]],
  eye: [[2, 12, 7, 7], [7, 7, 17, 7], [17, 7, 22, 12], [22, 12, 17, 17], [17, 17, 7, 17], [7, 17, 2, 12], [12, 12, 12, 12]],
  settings: [[4, 7, 14, 7], [18, 7, 20, 7], [4, 17, 6, 17], [10, 17, 20, 17], [14, 4, 14, 10], [6, 14, 6, 20]],
  mic: [...rect(9, 3, 15, 14), [6, 11, 6, 14], [6, 14, 8, 17], [8, 17, 16, 17], [16, 17, 18, 14], [18, 14, 18, 11], [12, 17, 12, 21], [8, 21, 16, 21]],
  send: [[4, 4, 21, 12], [21, 12, 4, 20], [4, 20, 7, 12], [7, 12, 4, 4], [7, 12, 21, 12]]
};
const lastShape = /* @__PURE__ */ new Map();
const DURATION = 320;
const ease = (t) => 1 - Math.pow(1 - t, 3);
function toPath(segs) {
  return segs.map((s) => `M${s[0].toFixed(2)} ${s[1].toFixed(2)}L${s[2].toFixed(2)} ${s[3].toFixed(2)}`).join("");
}
function pad(segs, n) {
  return Array.from({ length: n }, (_, i) => segs[i % segs.length]);
}
function reducedMotion() {
  return typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const MorphIcon = ({ name, size = 24, id, className, ...rest }) => {
  const pathRef = useRef(null);
  const [origin] = useState(() => id && lastShape.get(id) || MORPH_ICONS[name]);
  const shown = useRef(origin);
  const frame = useRef();
  useEffect(() => {
    const target = MORPH_ICONS[name];
    const from = shown.current;
    if (id) lastShape.set(id, target);
    const path = pathRef.current;
    if (!path) return;
    if (from === target || reducedMotion() || typeof requestAnimationFrame !== "function") {
      shown.current = target;
      path.setAttribute("d", toPath(target));
      return;
    }
    const n = Math.max(from.length, target.length);
    const a = pad(from, n);
    const b = pad(target, n);
    const start = performance.now();
    const step = (now) => {
      const t = ease(Math.min(1, (now - start) / DURATION));
      const cur = a.map((s, i) => s.map((v, k) => v + (b[i][k] - v) * t));
      shown.current = cur;
      path.setAttribute("d", toPath(cur));
      if (t < 1) frame.current = requestAnimationFrame(step);
      else shown.current = target;
    };
    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(step);
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [name, id]);
  const [initial] = useState(() => toPath(origin));
  return /* @__PURE__ */ jsx(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      "aria-hidden": "true",
      focusable: "false",
      className: cx("lu-icon", className),
      ...rest,
      children: /* @__PURE__ */ jsx("path", { ref: pathRef, d: initial })
    }
  );
};
const MOTION = {
  idle: { base: 0.95, amp: 0.05, period: 4800 },
  busy: { base: 0.77, amp: 0.05, period: 1400 },
  done: { base: 1.12, amp: 0, period: 4800 },
  error: { base: 0.95, amp: 0, period: 4800 }
};
const PRESSED = 0.84;
const EASE_MS = 220;
const Emblem = ({ icon: icon2, state = "idle", size = 112, onClick, label, className }) => {
  const corners = useRef(null);
  const target = useRef({ state, pressed: false, shakeAt: -1 });
  useEffect(() => {
    if (state === "error" && target.current.state !== "error") target.current.shakeAt = performance.now();
    target.current.state = state;
  }, [state]);
  useEffect(() => {
    var _a;
    const el = corners.current;
    if (!el) return;
    const reduce = (_a = window.matchMedia) == null ? void 0 : _a.call(window, "(prefers-reduced-motion: reduce)");
    const m0 = MOTION[target.current.state];
    let base = m0.base, amp = m0.amp, freq = 1 / m0.period, phase = 0;
    let last = performance.now();
    let frame = 0;
    const tick = (now) => {
      const dt = Math.min(now - last, 100);
      last = now;
      const t = target.current;
      const still = !!(reduce == null ? void 0 : reduce.matches);
      const m = MOTION[t.state];
      const k = 1 - Math.exp(-dt / EASE_MS);
      base += ((t.pressed ? PRESSED : m.base) - base) * k;
      amp += ((still || t.pressed ? 0 : m.amp) - amp) * k;
      freq += (1 / m.period - freq) * k;
      phase = (phase + dt * freq * 2 * Math.PI) % (2 * Math.PI);
      let x = 0;
      if (t.shakeAt >= 0 && !still) {
        const s = now - t.shakeAt;
        if (s < 420) x = 6 * Math.exp(-s / 160) * Math.sin(s / 420 * 4 * 2 * Math.PI);
        else t.shakeAt = -1;
      }
      const scale = base - amp * (1 - Math.cos(phase)) / 2;
      el.style.transform = `translateX(${x.toFixed(2)}px) scale(${scale.toFixed(4)})`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  const press = (pressed) => {
    target.current.pressed = pressed;
  };
  const classes = cx("lu-emblem", `lu-emblem--${state}`, onClick && "lu-emblem--button", className);
  const body = /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("span", { ref: corners, className: "lu-emblem__corners", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx("span", { className: "lu-emblem__corner lu-emblem__corner--tl" }),
      /* @__PURE__ */ jsx("span", { className: "lu-emblem__corner lu-emblem__corner--tr" }),
      /* @__PURE__ */ jsx("span", { className: "lu-emblem__corner lu-emblem__corner--br" }),
      /* @__PURE__ */ jsx("span", { className: "lu-emblem__corner lu-emblem__corner--bl" })
    ] }),
    /* @__PURE__ */ jsx(MorphIcon, { name: icon2, size: Math.round(size * 0.36), className: "lu-emblem__icon" })
  ] });
  if (onClick) {
    const disabled = state === "busy" || state === "done";
    return /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        className: classes,
        style: { width: size, height: size },
        "aria-label": label,
        "aria-busy": state === "busy" || void 0,
        disabled,
        onClick,
        onPointerDown: () => press(!disabled),
        onPointerUp: () => press(false),
        onPointerLeave: () => press(false),
        onPointerCancel: () => press(false),
        children: body
      }
    );
  }
  return /* @__PURE__ */ jsx("div", { "aria-hidden": "true", className: classes, style: { width: size, height: size }, children: body });
};
const Tag = ({ tone = "line", className, ...rest }) => /* @__PURE__ */ jsx("span", { className: cx("lu-tag", `lu-tag--${tone}`, className), ...rest });
const Stepper = ({ value, onChange, min = 0, max = Infinity, step = 1, label, disabled, className }) => {
  const clamp = (v) => Math.min(max, Math.max(min, v));
  const set = (v) => {
    const next = clamp(v);
    if (next !== value) onChange(next);
  };
  const onKeyDown = (e) => {
    const map = {
      ArrowUp: value + step,
      ArrowRight: value + step,
      ArrowDown: value - step,
      ArrowLeft: value - step,
      Home: Number.isFinite(min) ? min : void 0,
      End: Number.isFinite(max) ? max : void 0
    };
    const next = map[e.key];
    if (next !== void 0 && !disabled) {
      e.preventDefault();
      set(next);
    }
  };
  return /* @__PURE__ */ jsxs("span", { className: cx("lu-stepper", disabled && "lu-stepper--disabled", className), children: [
    /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        className: "lu-stepper__button",
        "aria-label": "Меньше",
        tabIndex: -1,
        disabled: disabled || value <= min,
        onClick: () => set(value - step),
        children: /* @__PURE__ */ jsx("svg", { width: "14", height: "14", viewBox: "0 0 14 14", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { d: "M2 7h10" }) })
      }
    ),
    /* @__PURE__ */ jsx(
      "span",
      {
        className: "lu-stepper__value",
        role: "spinbutton",
        tabIndex: disabled ? -1 : 0,
        "aria-label": label,
        "aria-valuenow": value,
        "aria-valuemin": Number.isFinite(min) ? min : void 0,
        "aria-valuemax": Number.isFinite(max) ? max : void 0,
        "aria-disabled": disabled || void 0,
        onKeyDown,
        children: value
      }
    ),
    /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        className: "lu-stepper__button",
        "aria-label": "Больше",
        tabIndex: -1,
        disabled: disabled || value >= max,
        onClick: () => set(value + step),
        children: /* @__PURE__ */ jsx("svg", { width: "14", height: "14", viewBox: "0 0 14 14", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { d: "M2 7h10M7 2v10" }) })
      }
    )
  ] });
};
const template = (columns) => columns.map((c) => typeof c.width === "number" ? `${c.width}px` : c.width ?? "minmax(0, 1fr)").join(" ");
function Table({
  columns,
  rows,
  rowKey,
  sort,
  onSortChange,
  selected,
  onSelect,
  onActivate,
  maxHeight,
  empty,
  className,
  ...rest
}) {
  const body = useRef(null);
  const [marker, setMarker] = useState();
  const last = useRef();
  const grid = { gridTemplateColumns: template(columns) };
  const keys = rows.map(rowKey);
  const index = selected == null ? -1 : keys.indexOf(selected);
  useLayoutEffect(() => {
    const el = body.current;
    if (!el) return;
    const measure = () => {
      const row = el.querySelector("[data-lu-selected]");
      const next = row ? { top: row.offsetTop, height: row.offsetHeight } : void 0;
      const prev = last.current;
      if (prev === next || prev && next && prev.top === next.top && prev.height === next.height) return;
      last.current = next;
      setMarker(next);
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  });
  const focusRow = (i) => {
    var _a, _b;
    const row = (_a = body.current) == null ? void 0 : _a.querySelectorAll(".lu-table__row")[i];
    row == null ? void 0 : row.focus();
    (_b = row == null ? void 0 : row.scrollIntoView) == null ? void 0 : _b.call(row, { block: "nearest" });
  };
  const onKeyDown = (event, i) => {
    const last2 = rows.length - 1;
    const next = event.key === "ArrowDown" ? Math.min(last2, i + 1) : event.key === "ArrowUp" ? Math.max(0, i - 1) : event.key === "Home" ? 0 : event.key === "End" ? last2 : -1;
    if (next >= 0) {
      event.preventDefault();
      onSelect == null ? void 0 : onSelect(keys[next], rows[next]);
      focusRow(next);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (event.key === "Enter") onActivate == null ? void 0 : onActivate(keys[i], rows[i]);
      else onSelect == null ? void 0 : onSelect(keys[i], rows[i]);
    }
  };
  const sortBy = (column) => {
    if (!onSortChange) return;
    const direction = (sort == null ? void 0 : sort.key) === column.key && sort.direction === "asc" ? "desc" : "asc";
    onSortChange({ key: column.key, direction });
  };
  return /* @__PURE__ */ jsxs("div", { role: "grid", "aria-label": rest["aria-label"], "aria-rowcount": rows.length + 1, className: cx("lu-table", className), children: [
    /* @__PURE__ */ jsxs("div", { role: "row", className: "lu-table__head", style: grid, children: [
      columns.map((column) => {
        const sorted = (sort == null ? void 0 : sort.key) === column.key;
        const label = /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("span", { className: "lu-table__title", children: column.title }),
          sorted && (sort.direction === "asc" ? /* @__PURE__ */ jsx(IconArrowUp, { size: 14 }) : /* @__PURE__ */ jsx(IconArrowDown, { size: 14 }))
        ] });
        return /* @__PURE__ */ jsx(
          "div",
          {
            role: "columnheader",
            "aria-sort": sorted ? sort.direction === "asc" ? "ascending" : "descending" : void 0,
            className: cx("lu-table__th", column.align === "end" && "lu-table__cell--end", sorted && "lu-table__th--sorted"),
            children: column.sortable && onSortChange ? /* @__PURE__ */ jsx("button", { type: "button", className: "lu-pressable lu-table__sort", onClick: () => sortBy(column), children: label }) : label
          },
          column.key
        );
      }),
      /* @__PURE__ */ jsx(Line, { side: "bottom", tone: "strong" })
    ] }),
    /* @__PURE__ */ jsxs("div", { ref: body, className: "lu-table__body", style: maxHeight !== void 0 ? { maxHeight } : void 0, children: [
      rows.length === 0 && empty && /* @__PURE__ */ jsx("div", { className: "lu-table__empty", children: empty }),
      rows.map((row, i) => {
        const key = keys[i];
        const on = i === index;
        return /* @__PURE__ */ jsxs(
          "div",
          {
            role: "row",
            "aria-selected": on,
            tabIndex: i === Math.max(0, index) ? 0 : -1,
            "data-lu-selected": on ? "" : void 0,
            className: cx("lu-pressable lu-table__row", on && "lu-table__row--selected"),
            style: grid,
            onClick: () => onSelect == null ? void 0 : onSelect(key, row),
            onDoubleClick: () => onActivate == null ? void 0 : onActivate(key, row),
            onKeyDown: (e) => onKeyDown(e, i),
            children: [
              columns.map((column) => /* @__PURE__ */ jsx(
                "div",
                {
                  role: "gridcell",
                  className: cx("lu-table__cell", column.align === "end" && "lu-table__cell--end"),
                  children: column.render ? column.render(row) : String(row[column.key] ?? "")
                },
                column.key
              )),
              /* @__PURE__ */ jsx(Line, { side: "bottom" })
            ]
          },
          key
        );
      }),
      marker && /* @__PURE__ */ jsx("span", { className: "lu-list__marker", style: { transform: `translateY(${marker.top}px)`, height: marker.height }, children: /* @__PURE__ */ jsx(Line, { vertical: true, tone: "accent", thick: true }) })
    ] })
  ] });
}
function sortRows(rows, sort, value = (row, key) => row[key]) {
  if (!sort) return rows;
  const sign = sort.direction === "asc" ? 1 : -1;
  return [...rows].sort((a, b) => {
    const x = value(a, sort.key), y = value(b, sort.key);
    if (typeof x === "number" && typeof y === "number") return (x - y) * sign;
    return String(x ?? "").localeCompare(String(y ?? ""), "ru", { sensitivity: "base", numeric: true }) * sign;
  });
}
const UNITS = ["Б", "КБ", "МБ", "ГБ", "ТБ"];
function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 Б";
  let i = 0, v = bytes;
  while (v >= 1024 && i < UNITS.length - 1) {
    v /= 1024;
    i++;
  }
  const digits = i === 0 || v >= 100 ? 0 : 1;
  return `${v.toFixed(digits).replace(".", ",")} ${UNITS[i]}`;
}
function formatBytesOf(loaded, total) {
  const a = formatBytes(loaded), b = formatBytes(total);
  const unit = b.slice(b.indexOf(" "));
  if (a.endsWith(unit) && loaded > 0) {
    let i = 0, v = total;
    while (v >= 1024 && i < UNITS.length - 1) {
      v /= 1024;
      i++;
    }
    const part = loaded / 1024 ** i;
    const digits = i === 0 || part >= 100 ? 0 : 1;
    return `${part.toFixed(digits).replace(".", ",")} из ${b}`;
  }
  return `${a} из ${b}`;
}
const formatSpeed = (bytesPerSecond) => `${formatBytes(bytesPerSecond)}/с`;
function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "";
  if (seconds < 60) return `${Math.max(1, Math.round(seconds))} с`;
  const m = Math.round(seconds / 60);
  if (m < 60) return `${m} мин`;
  return `${Math.floor(m / 60)} ч ${m % 60} мин`;
}
const Progress = ({ label, value, loaded, total, speed, status, files, detail, aside, tone = "accent", className }) => {
  const share = value ?? (total ? (loaded ?? 0) / total : void 0);
  const known = share !== void 0 && Number.isFinite(share);
  const v = known ? Math.min(1, Math.max(0, share)) : 0;
  const left = speed && total !== void 0 && loaded !== void 0 && speed > 0 ? (total - loaded) / speed : void 0;
  const size = total !== void 0 ? formatBytesOf(loaded ?? 0, total) : loaded !== void 0 ? formatBytes(loaded) : null;
  const bytes = detail ?? ([size, files ? `файлов ${files[0]}/${files[1]}` : null].filter(Boolean).join(" · ") || null);
  const rate = aside !== void 0 ? aside : speed !== void 0 ? [formatSpeed(speed), left !== void 0 && left > 0 ? `осталось ${formatDuration(left)}` : null].filter(Boolean).join(" · ") : null;
  return /* @__PURE__ */ jsxs("div", { className: cx("lu-progress", tone === "strong" && "lu-progress--strong", className), children: [
    (label || known) && /* @__PURE__ */ jsxs("div", { className: "lu-progress__head", children: [
      /* @__PURE__ */ jsx("span", { className: "lu-progress__label", children: label }),
      known && /* @__PURE__ */ jsxs("span", { className: "lu-progress__percent", children: [
        Math.floor(v * 100),
        "%"
      ] })
    ] }),
    /* @__PURE__ */ jsx(
      "span",
      {
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": known ? Math.round(v * 100) : void 0,
        "aria-label": typeof label === "string" ? label : "Загрузка",
        className: cx("lu-progress__track", !known && "lu-progress__track--indeterminate"),
        children: known && /* @__PURE__ */ jsx("span", { className: "lu-progress__fill", style: { width: `${v * 100}%` } })
      }
    ),
    (status || bytes || rate) && /* @__PURE__ */ jsxs("div", { className: "lu-progress__meta", children: [
      /* @__PURE__ */ jsx("span", { children: status ?? bytes }),
      rate && /* @__PURE__ */ jsx("span", { children: rate })
    ] })
  ] });
};
const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
const Dialog = ({
  open,
  onClose,
  title,
  children,
  actions,
  width = 480,
  dismissible = true,
  container,
  className
}) => {
  const panel = useRef(null);
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    var _a, _b;
    if (!open) return;
    const before = document.activeElement;
    const p = panel.current;
    const first = (p == null ? void 0 : p.querySelector("[data-autofocus]")) ?? ((_a = p == null ? void 0 : p.querySelector(".lu-dialog__body")) == null ? void 0 : _a.querySelector(FOCUSABLE)) ?? ((_b = p == null ? void 0 : p.querySelector(".lu-dialog__actions")) == null ? void 0 : _b.querySelector(FOCUSABLE)) ?? p;
    first == null ? void 0 : first.focus();
    return () => {
      var _a2;
      (_a2 = before == null ? void 0 : before.focus) == null ? void 0 : _a2.call(before);
    };
  }, [open]);
  if (!open || typeof document === "undefined") return null;
  const onKeyDown = (event) => {
    if (event.key === "Escape" && dismissible) {
      event.stopPropagation();
      close.current();
      return;
    }
    if (event.key !== "Tab" || !panel.current) return;
    const items = Array.from(panel.current.querySelectorAll(FOCUSABLE));
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };
  return createPortal(/* @__PURE__ */ jsx(
    "div",
    {
      className: "lu-dialog-backdrop",
      onMouseDown: (e) => {
        if (dismissible && e.target === e.currentTarget) close.current();
      },
      children: /* @__PURE__ */ jsxs(
        "div",
        {
          ref: panel,
          role: "dialog",
          "aria-modal": "true",
          "aria-label": typeof title === "string" ? title : void 0,
          tabIndex: -1,
          className: cx("lu-dialog", className),
          style: { width },
          onKeyDown,
          children: [
            title !== void 0 && /* @__PURE__ */ jsxs("header", { className: "lu-dialog__head", children: [
              /* @__PURE__ */ jsx("h2", { className: "lu-dialog__title", children: title }),
              dismissible && /* @__PURE__ */ jsx(IconButton, { "aria-label": labels.close, onClick: () => close.current(), children: /* @__PURE__ */ jsx(IconClose, { size: 18 }) }),
              /* @__PURE__ */ jsx(Line, { side: "bottom" })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "lu-dialog__body", children }),
            actions && /* @__PURE__ */ jsxs("footer", { className: "lu-dialog__actions", children: [
              /* @__PURE__ */ jsx(Line, { side: "top" }),
              actions
            ] }),
            /* @__PURE__ */ jsx(FrameLines, { tone: "strong" })
          ]
        }
      )
    }
  ), container ?? document.body);
};
const POPUP = "(min-width: 900px) and (pointer: fine)";
const Menu = ({ open, onClose, at, anchor, title, top, children, width = 260, className, ...rest }) => {
  const panel = useRef(null);
  const close = useRef(onClose);
  close.current = onClose;
  const popup = (!!at || !!anchor) && typeof window !== "undefined" && window.matchMedia(POPUP).matches;
  const [pos, setPos] = useState(null);
  useLayoutEffect(() => {
    if (!open || !popup || !panel.current) {
      setPos(null);
      return;
    }
    const w = panel.current.offsetWidth, h = panel.current.offsetHeight;
    const W = window.innerWidth, H = window.innerHeight;
    if (anchor) {
      const r = anchor.getBoundingClientRect();
      const below = r.top < H / 2;
      setPos({
        left: Math.max(8, Math.min(r.left, W - w - 8)),
        top: below ? Math.max(8, Math.min(r.bottom + 6, H - h - 8)) : Math.max(8, r.top - h - 6)
      });
    } else if (at) {
      setPos({ left: Math.max(8, Math.min(at.x, W - w - 8)), top: Math.max(8, Math.min(at.y, H - h - 8)) });
    }
  }, [open, popup, anchor, at == null ? void 0 : at.x, at == null ? void 0 : at.y]);
  useEffect(() => {
    var _a;
    if (!open) return;
    const before = document.activeElement;
    (_a = panel.current) == null ? void 0 : _a.focus({ preventScroll: true });
    return () => {
      var _a2;
      (_a2 = before == null ? void 0 : before.focus) == null ? void 0 : _a2.call(before, { preventScroll: true });
    };
  }, [open]);
  if (!open || typeof document === "undefined") return null;
  const onKeyDown = (event) => {
    var _a;
    if (event.key === "Escape") {
      event.stopPropagation();
      close.current();
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const items = Array.from(((_a = panel.current) == null ? void 0 : _a.querySelectorAll(".lu-menu__item:not([disabled])")) ?? []);
    if (!items.length) return;
    event.preventDefault();
    const i = items.indexOf(document.activeElement);
    const next = event.key === "ArrowDown" ? (i + 1) % items.length : i <= 0 ? items.length - 1 : i - 1;
    items[next].focus();
  };
  return createPortal(/* @__PURE__ */ jsx(
    "div",
    {
      className: cx("lu-menu-backdrop", popup ? "lu-menu-backdrop--popup" : "lu-menu-backdrop--sheet"),
      onMouseDown: (e) => {
        if (e.target === e.currentTarget) close.current();
      },
      onContextMenu: (e) => {
        e.preventDefault();
        if (e.target === e.currentTarget) close.current();
      },
      children: /* @__PURE__ */ jsxs(
        "div",
        {
          ref: panel,
          role: "menu",
          "aria-label": rest["aria-label"],
          tabIndex: -1,
          className: cx("lu-menu", popup ? "lu-menu--popup" : "lu-menu--sheet", className),
          style: popup ? { width, left: (pos == null ? void 0 : pos.left) ?? 0, top: (pos == null ? void 0 : pos.top) ?? 0, visibility: pos ? void 0 : "hidden" } : void 0,
          onKeyDown,
          children: [
            title && /* @__PURE__ */ jsxs("div", { className: "lu-menu__title", children: [
              title,
              /* @__PURE__ */ jsx(Line, { side: "bottom" })
            ] }),
            top && /* @__PURE__ */ jsxs("div", { className: "lu-menu__top", children: [
              top,
              /* @__PURE__ */ jsx(Line, { side: "bottom" })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "lu-menu__items", children }),
            /* @__PURE__ */ jsx(FrameLines, { tone: "strong" })
          ]
        }
      )
    }
  ), document.body);
};
const MenuItem = ({ icon: icon2, danger, checked, hint, disabled, onClick, children }) => /* @__PURE__ */ jsxs(
  "button",
  {
    type: "button",
    role: checked === void 0 ? "menuitem" : "menuitemcheckbox",
    "aria-checked": checked,
    disabled,
    className: cx("lu-pressable lu-menu__item", danger && "lu-menu__item--danger"),
    onClick,
    children: [
      /* @__PURE__ */ jsx(Line, { side: "top" }),
      icon2 && /* @__PURE__ */ jsx("span", { className: "lu-menu__icon", "aria-hidden": "true", children: icon2 }),
      /* @__PURE__ */ jsx("span", { className: "lu-menu__label", children }),
      hint && /* @__PURE__ */ jsx("span", { className: "lu-menu__hint", children: hint }),
      checked && /* @__PURE__ */ jsx(IconCheck, { size: 18 })
    ]
  }
);
const Checkbox = ({ checked, onChange, children, disabled, className }) => /* @__PURE__ */ jsxs(
  "button",
  {
    type: "button",
    role: "checkbox",
    "aria-checked": checked,
    disabled,
    className: cx("lu-pressable lu-checkbox", checked && "lu-checkbox--on", className),
    onClick: () => onChange(!checked),
    children: [
      /* @__PURE__ */ jsx("span", { className: "lu-checkbox__box", "aria-hidden": "true", children: checked && /* @__PURE__ */ jsx(IconCheck, { size: 16 }) }),
      children && /* @__PURE__ */ jsx("span", { className: "lu-checkbox__label", children })
    ]
  }
);
const Toolbar = ({ children, className, style, ...rest }) => /* @__PURE__ */ jsxs("div", { role: "toolbar", "aria-label": rest["aria-label"], className: cx("lu-toolbar", className), style, children: [
  children,
  /* @__PURE__ */ jsx(FrameLines, { tone: "strong" })
] });
const Toast = ({ kind = "info", onDismiss, children, className }) => /* @__PURE__ */ jsxs("div", { role: kind === "error" ? "alert" : "status", className: cx("lu-toast", `lu-toast--${kind}`, className), children: [
  /* @__PURE__ */ jsx(Line, { side: "left", tone: kind === "warning" ? "accent" : "strong", thick: true }),
  kind === "ok" && /* @__PURE__ */ jsx("span", { className: "lu-bullet lu-bullet--accent", "aria-hidden": "true" }),
  /* @__PURE__ */ jsx("span", { className: "lu-toast__text", children }),
  onDismiss && /* @__PURE__ */ jsx("button", { type: "button", className: "lu-pressable lu-toast__close", "aria-label": labels.close, onClick: onDismiss, children: /* @__PURE__ */ jsx(IconClose, { size: 14 }) }),
  /* @__PURE__ */ jsx(FrameLines, { sides: ["top", "right", "bottom"] })
] });
const ToastStack = ({ toasts, onDismiss, position = "top", className }) => /* @__PURE__ */ jsx("div", { className: cx("lu-toasts", `lu-toasts--${position}`, className), "aria-live": "polite", children: toasts.map((t) => /* @__PURE__ */ jsx(Toast, { kind: t.kind, onDismiss: onDismiss && (() => onDismiss(t.id)), children: t.text }, t.id)) });
function useToasts(duration = 3e3, limit = 4) {
  const [toasts, setToasts] = useState([]);
  const next = useRef(1);
  const timers = useRef(/* @__PURE__ */ new Map());
  const dismiss = useCallback((id) => {
    window.clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    setToasts((list) => list.filter((t) => t.id !== id));
  }, []);
  const push = useCallback((text, kind = "info") => {
    const id = next.current++;
    setToasts((list) => [...list, { id, text, kind }].slice(-limit));
    if (duration > 0) timers.current.set(id, window.setTimeout(() => dismiss(id), duration));
    return id;
  }, [duration, limit, dismiss]);
  useEffect(() => () => {
    timers.current.forEach((t) => window.clearTimeout(t));
  }, []);
  return { toasts, push, dismiss };
}
function Choices({
  options,
  onPick,
  columns = 3,
  name,
  multiple,
  className,
  ...rest
}) {
  const buttons = useRef([]);
  const fillers = (columns - options.length % columns) % columns;
  const first = Math.max(0, options.findIndex((o) => o.on));
  const onKeyDown = (event, i) => {
    var _a;
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : event.key === "ArrowDown" ? columns : event.key === "ArrowUp" ? -columns : 0;
    if (!step) return;
    const next = i + step;
    if (next < 0 || next >= options.length) return;
    event.preventDefault();
    (_a = buttons.current[next]) == null ? void 0 : _a.focus();
  };
  return /* @__PURE__ */ jsxs(
    "div",
    {
      role: multiple ? "group" : "radiogroup",
      "aria-label": rest["aria-label"],
      className: cx("lu-choices", className),
      style: { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` },
      children: [
        options.map((option, i) => /* @__PURE__ */ jsx(
          "button",
          {
            ref: (el) => {
              buttons.current[i] = el;
            },
            type: "button",
            role: multiple ? "checkbox" : "radio",
            "aria-checked": !!option.on,
            disabled: option.disabled,
            title: option.title ?? (typeof option.label === "string" ? option.label : void 0),
            tabIndex: multiple || i === first ? 0 : -1,
            "data-call": name,
            "data-value": option.value,
            className: cx("lu-pressable lu-choice", option.on && "lu-choice--on", option.dim && "lu-choice--dim"),
            onClick: (event) => onPick(option.value, event),
            onKeyDown: (e) => onKeyDown(e, i),
            children: option.label
          },
          option.value
        )),
        Array.from({ length: fillers }, (_, i) => /* @__PURE__ */ jsx("span", { "aria-hidden": "true", className: "lu-choice lu-choice--filler" }, `f${i}`))
      ]
    }
  );
}
const Slider = ({
  label,
  valueText,
  value,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  onCommit,
  className,
  disabled,
  ...rest
}) => {
  const share = max > min ? Math.min(1, Math.max(0, (value - min) / (max - min))) : 0;
  return /* @__PURE__ */ jsxs("label", { className: cx("lu-slider", !label && "lu-slider--bare", disabled && "lu-slider--disabled", className), children: [
    label && /* @__PURE__ */ jsx("span", { className: "lu-slider__label", children: label }),
    /* @__PURE__ */ jsxs("span", { className: "lu-slider__track", children: [
      /* @__PURE__ */ jsx("span", { className: "lu-slider__line", "aria-hidden": "true" }),
      /* @__PURE__ */ jsx("span", { className: "lu-slider__fill", "aria-hidden": "true", style: { width: `${share * 100}%` } }),
      /* @__PURE__ */ jsx(
        "input",
        {
          type: "range",
          className: "lu-slider__input",
          min,
          max,
          step,
          value,
          disabled,
          onChange: (e) => onChange(Number(e.target.value)),
          onPointerUp: (e) => onCommit == null ? void 0 : onCommit(Number(e.target.value)),
          onKeyUp: (e) => onCommit == null ? void 0 : onCommit(Number(e.target.value)),
          ...rest
        }
      )
    ] }),
    valueText !== void 0 && /* @__PURE__ */ jsx("span", { className: "lu-slider__value", children: valueText })
  ] });
};
const GameLayer = ({ className, children, ...rest }) => {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("lu-game-root");
    return () => root.classList.remove("lu-game-root");
  }, []);
  return /* @__PURE__ */ jsx("div", { className: cx("lu-game", className), ...rest, children });
};
const HudAnchor = ({ place, interactive, className, children, ...rest }) => /* @__PURE__ */ jsx("div", { className: cx("lu-hud-anchor", `lu-hud-anchor--${place}`, interactive && "lu-hud-anchor--interactive", className), ...rest, children });
const HudPanel = ({ framed = true, solid, className, children, ...rest }) => /* @__PURE__ */ jsxs("div", { className: cx("lu-hud-panel", solid && "lu-hud-panel--solid", className), ...rest, children: [
  children,
  framed && /* @__PURE__ */ jsx(FrameLines, {})
] });
const ValueBar = ({ label, value, max = 100, valueText, warnAt = 0.5, dangerAt = 0.25, width, className }) => {
  const v = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;
  const tone = v <= dangerAt ? "danger" : v <= warnAt ? "warn" : "ok";
  return /* @__PURE__ */ jsxs("div", { className: cx("lu-valuebar", `lu-valuebar--${tone}`, className), children: [
    label !== void 0 && /* @__PURE__ */ jsx("span", { className: "lu-valuebar__label", children: label }),
    /* @__PURE__ */ jsx(
      "span",
      {
        role: "meter",
        "aria-valuemin": 0,
        "aria-valuemax": max,
        "aria-valuenow": Math.round(value),
        "aria-label": typeof label === "string" ? label : void 0,
        className: "lu-valuebar__track",
        style: width ? { width } : void 0,
        children: /* @__PURE__ */ jsx("span", { className: "lu-valuebar__fill", style: { width: `${v * 100}%` } })
      }
    ),
    valueText !== false && /* @__PURE__ */ jsx("span", { className: "lu-valuebar__value", children: valueText ?? Math.round(value) })
  ] });
};
const Readout = ({ value, label, suffix, size = "m", digits, tone = "default", align = "start", className }) => /* @__PURE__ */ jsxs("div", { className: cx("lu-readout", `lu-readout--${size}`, tone !== "default" && `lu-readout--${tone}`, align === "end" && "lu-readout--end", className), children: [
  /* @__PURE__ */ jsxs("div", { className: "lu-readout__line", children: [
    /* @__PURE__ */ jsx("span", { className: "lu-readout__value", style: digits ? { minWidth: `${digits}ch` } : void 0, children: value }),
    suffix !== void 0 && /* @__PURE__ */ jsx("span", { className: "lu-readout__suffix", children: suffix })
  ] }),
  label !== void 0 && /* @__PURE__ */ jsx("div", { className: "lu-readout__label", children: label })
] });
const Counters = ({ items, className }) => /* @__PURE__ */ jsx("div", { className: cx("lu-counters", className), children: items.map((item, i) => /* @__PURE__ */ jsxs("span", { className: "lu-counters__item", children: [
  /* @__PURE__ */ jsx("span", { className: "lu-counters__label", children: item.label }),
  /* @__PURE__ */ jsx("span", { className: "lu-counters__value", children: item.value })
] }, item.key ?? i)) });
const SlotMarks = ({ items, className }) => /* @__PURE__ */ jsx("div", { className: cx("lu-slots", className), children: items.map((item, i) => /* @__PURE__ */ jsxs("span", { className: cx("lu-slot", `lu-slot--${item.state ?? "free"}`), children: [
  /* @__PURE__ */ jsx("span", { className: "lu-slot__key", children: item.hotkey ?? i + 1 }),
  /* @__PURE__ */ jsx("span", { className: "lu-slot__label", children: item.label })
] }, item.key ?? i)) });
const Kbd = ({ className, ...rest }) => /* @__PURE__ */ jsx("kbd", { className: cx("lu-kbd", className), ...rest });
const KeyHint = ({ keys, children, className }) => /* @__PURE__ */ jsxs("span", { className: cx("lu-keyhint", className), children: [
  (Array.isArray(keys) ? keys : [keys]).map((k, i) => /* @__PURE__ */ jsx(Kbd, { children: k }, i)),
  /* @__PURE__ */ jsx("span", { className: "lu-keyhint__text", children })
] });
const arms = (from, to, w, turn = 0) => [0, 90, 180, 270].map((a) => [from, -w / 2, to - from, w, a + turn]);
const CROSSHAIR_SHAPES = {
  plus: { bars: arms(16, 82, 14), dot: 12 },
  x: { bars: arms(22, 108, 18, 45), dot: 13 },
  ring: {
    bars: [
      ...arms(22, 92, 9),
      // Кольцо: по шесть штрихов в четверти, между чертами креста.
      ...[0, 90, 180, 270].flatMap((q) => [17, 28.2, 39.4, 50.6, 61.8, 73].map((a) => [53, -3, 20, 6, q + a]))
    ],
    dot: 16
  },
  brackets: {
    bars: [-1, 1].flatMap((side) => [
      [side < 0 ? -104 : 90, -88, 14, 176, 0],
      [side < 0 ? -104 : 62, -88, 42, 14, 0],
      [side < 0 ? -104 : 62, 74, 42, 14, 0]
    ]),
    dot: 19
  }
};
const Crosshair = ({
  shape = "plus",
  size = 122,
  scale = 1,
  cross = true,
  dot: dot2 = true,
  dotScale = 1,
  color,
  edge = false,
  opacity = 1,
  className
}) => {
  const s = CROSSHAIR_SHAPES[shape] ?? CROSSHAIR_SHAPES.plus;
  const k = Math.max(scale, 0.01);
  const box = size * k;
  const d = s.dot * dotScale / k;
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: cx("lu-crosshair", edge && "lu-crosshair--edge", className),
      style: { opacity, ...color ? { "--lu-crosshair-color": color } : {} },
      "aria-hidden": "true",
      children: /* @__PURE__ */ jsxs("svg", { width: box, height: box, style: { left: -box / 2, top: -box / 2 }, viewBox: "-250 -250 500 500", children: [
        cross && s.bars.map(([x, y, w, h, a], i) => /* @__PURE__ */ jsx("rect", { x, y, width: w, height: h, transform: a ? `rotate(${a})` : void 0 }, i)),
        dot2 && /* @__PURE__ */ jsx("rect", { x: -d / 2, y: -d / 2, width: d, height: d })
      ] })
    }
  );
};
const WorldMark = ({ keys, action, dim = false, className }) => /* @__PURE__ */ jsxs("span", { className: cx("lu-worldmark", dim && "lu-worldmark--dim", className), children: [
  /* @__PURE__ */ jsx("span", { className: "lu-worldmark__dot" }),
  !dim && (keys != null || action != null) && /* @__PURE__ */ jsxs("span", { className: "lu-worldmark__hint", children: [
    keys != null && /* @__PURE__ */ jsx(Kbd, { children: keys }),
    action != null && /* @__PURE__ */ jsx("span", { className: "lu-worldmark__text", children: action })
  ] })
] });
const AimMark = ({ edge = false, color, radius = 7, className }) => {
  const half = Math.ceil(radius + 3);
  const points = edge ? [[-6, 5], [3, 0], [-6, -5], [-6, 5]] : Array.from({ length: 25 }, (_, i) => [Math.cos(i * Math.PI / 12) * radius, Math.sin(i * Math.PI / 12) * radius]);
  const d = points.map(([x, y]) => `${x.toFixed(3)},${y.toFixed(3)}`).join(" ");
  return /* @__PURE__ */ jsxs(
    "svg",
    {
      className: cx("lu-aimmark", className),
      width: half * 2,
      height: half * 2,
      viewBox: `${-half} ${-half} ${half * 2} ${half * 2}`,
      style: color ? { "--lu-aimmark-color": color } : void 0,
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsx("polyline", { points: d, className: "lu-aimmark__edge" }),
        /* @__PURE__ */ jsx("polyline", { points: d, className: "lu-aimmark__line" })
      ]
    }
  );
};
function arcPoints(r, from, to) {
  const steps = Math.max(1, Math.ceil(Math.abs(to - from) / 6));
  return Array.from({ length: steps + 1 }, (_, i) => {
    const a = (from + (to - from) * i / steps - 90) * Math.PI / 180;
    return [Math.cos(a) * r, Math.sin(a) * r];
  });
}
function ringPath(r0, r1, from, to) {
  const pts = [...arcPoints(r1, from, to), ...arcPoints(r0, to, from)];
  return "M" + pts.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join("L") + "Z";
}
const RadialMenu = ({ sectors, selected, radius = 150, center, className }) => {
  const total = sectors.reduce((sum, s) => sum + (s.weight ?? 1), 0) || 1;
  const spans = sectors.map((s) => (s.weight ?? 1) / total * 360);
  const mids = spans.reduce((acc, w, i) => [...acc, i ? acc[i - 1] + (spans[i - 1] + w) / 2 : 0], []);
  const inner = radius * 0.42;
  const subOuter = radius * 1.32;
  const half = Math.ceil(subOuter + 4);
  const chosen = sectors.find((s) => s.key === selected);
  const iconSize = (radius - inner) * 0.62;
  return /* @__PURE__ */ jsxs("div", { className: cx("lu-radial", className), style: { width: half * 2, height: half * 2 }, children: [
    /* @__PURE__ */ jsxs("svg", { width: half * 2, height: half * 2, viewBox: `${-half} ${-half} ${half * 2} ${half * 2}`, "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx("path", { className: "lu-radial__hub", d: ringPath(0, inner - 4, 0, 360) }),
      sectors.map((s, i) => {
        const step = spans[i], mid = mids[i], from = mid - step / 2, to = mid + step / 2;
        const on = s.key === selected;
        const a = (mid - 90) * Math.PI / 180, rc = (inner + radius) / 2;
        const size = iconSize * (s.iconScale ?? 1);
        return /* @__PURE__ */ jsxs("g", { className: cx("lu-radial__sector", on && "lu-radial__sector--on"), children: [
          /* @__PURE__ */ jsx("path", { d: ringPath(inner, radius, from, to) }),
          s.icon && /* @__PURE__ */ jsx("image", { href: s.icon, x: Math.cos(a) * rc - size / 2, y: Math.sin(a) * rc - size / 2, width: size, height: size }),
          on && s.sub && s.sub.length > 1 && s.sub.map((v, j) => {
            const w = step / s.sub.length, f = from + j * w, t = f + w, m = (f + t) / 2;
            const b = (m - 90) * Math.PI / 180, rs = (radius + subOuter) / 2, z = (subOuter - radius) * 0.7;
            return /* @__PURE__ */ jsxs("g", { className: cx("lu-radial__sub", v.selected && "lu-radial__sub--on"), children: [
              /* @__PURE__ */ jsx("path", { d: ringPath(radius + 3, subOuter, f, t) }),
              v.icon && /* @__PURE__ */ jsx("image", { href: v.icon, x: Math.cos(b) * rs - z / 2, y: Math.sin(b) * rs - z / 2, width: z, height: z })
            ] }, v.key);
          })
        ] }, s.key);
      })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "lu-radial__center", style: { width: inner * 1.7 }, children: center ?? (chosen == null ? void 0 : chosen.label) })
  ] });
};
const LoadingScreen = ({ title, status, className }) => /* @__PURE__ */ jsxs("div", { className: cx("lu-loading-screen", className), role: "status", "aria-live": "polite", children: [
  title != null && /* @__PURE__ */ jsx("div", { className: "lu-loading-screen__title", children: title }),
  /* @__PURE__ */ jsx(Loader, { size: "l", label: "Загрузка" }),
  status != null && /* @__PURE__ */ jsx("div", { className: "lu-loading-screen__status", children: status })
] });
const Columns = ({ columns = 2, align = "start", className, style, children, ...rest }) => /* @__PURE__ */ jsx(
  "div",
  {
    className: cx("lu-columns", align === "stretch" && "lu-columns--stretch", className),
    style: { ...style, ["--lu-columns"]: typeof columns === "number" ? `repeat(${columns}, minmax(0, 1fr))` : columns },
    ...rest,
    children
  }
);
function pingLevel(ping) {
  if (ping === void 0 || ping === null || !Number.isFinite(ping) || ping < 0) return 0;
  return ping <= 50 ? 4 : ping <= 100 ? 3 : ping <= 180 ? 2 : 1;
}
const Signal = ({ ping, level, bars = 4, showValue, className }) => {
  const lit = Math.max(0, Math.min(bars, level ?? Math.ceil(pingLevel(ping) * bars / 4)));
  const text = ping !== void 0 && ping !== null && Number.isFinite(ping) ? `${Math.round(ping)} мс` : "нет связи";
  return /* @__PURE__ */ jsxs("span", { className: cx("lu-signal", lit === 1 && "lu-signal--weak", className), role: "img", "aria-label": `Связь: ${text}`, children: [
    /* @__PURE__ */ jsx("span", { className: "lu-signal__bars", "aria-hidden": "true", children: Array.from({ length: bars }, (_, i) => /* @__PURE__ */ jsx(
      "span",
      {
        className: cx("lu-signal__bar", i < lit && "lu-signal__bar--on"),
        style: { height: `${Math.round(100 * (i + 1) / bars)}%` }
      },
      i
    )) }),
    showValue && /* @__PURE__ */ jsx("span", { className: "lu-signal__value", children: text })
  ] });
};
const DRAG = { ["--wails-draggable"]: "drag", ["WebkitAppRegion"]: "drag" };
const NO_DRAG = { ["--wails-draggable"]: "no-drag", ["WebkitAppRegion"]: "no-drag" };
const WindowBar = ({
  title,
  before,
  after,
  onMinimize,
  onMaximize,
  maximized,
  onClose,
  minimizeLabel = "Свернуть",
  closeLabel = "Закрыть",
  className,
  style,
  ...rest
}) => /* @__PURE__ */ jsxs("header", { className: cx("lu-windowbar", className), style: { ...DRAG, ...style }, ...rest, children: [
  before && /* @__PURE__ */ jsx("div", { className: "lu-windowbar__before", style: NO_DRAG, children: before }),
  /* @__PURE__ */ jsx("div", { className: "lu-windowbar__title", children: title }),
  after && /* @__PURE__ */ jsx("div", { className: "lu-windowbar__after", style: NO_DRAG, children: after }),
  /* @__PURE__ */ jsxs("div", { className: "lu-windowbar__buttons", style: NO_DRAG, children: [
    onMinimize && /* @__PURE__ */ jsx("button", { type: "button", className: "lu-windowbar__button", "aria-label": minimizeLabel, title: minimizeLabel, onClick: onMinimize, children: /* @__PURE__ */ jsx(IconMinimize, { size: 16 }) }),
    onMaximize && /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        className: "lu-windowbar__button",
        "aria-label": maximized ? "Восстановить" : "Развернуть",
        title: maximized ? "Восстановить" : "Развернуть",
        onClick: onMaximize,
        children: maximized ? /* @__PURE__ */ jsx(IconRestore, { size: 16 }) : /* @__PURE__ */ jsx(IconMaximize, { size: 16 })
      }
    ),
    onClose && /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        className: "lu-windowbar__button lu-windowbar__button--close",
        "aria-label": closeLabel,
        title: closeLabel,
        onClick: onClose,
        children: /* @__PURE__ */ jsx(IconClose, { size: 16 })
      }
    )
  ] }),
  /* @__PURE__ */ jsx(Line, { side: "bottom" })
] });
const StatusBar = ({ items = [], after, className, children, ...rest }) => /* @__PURE__ */ jsxs("footer", { className: cx("lu-statusbar", className), role: "status", ...rest, children: [
  /* @__PURE__ */ jsx(Line, { side: "top" }),
  items.map((item, i) => /* @__PURE__ */ jsxs("span", { className: cx("lu-statusbar__item", item.tone && `lu-statusbar__item--${item.tone}`), title: item.title, children: [
    item.dot && /* @__PURE__ */ jsx("span", { className: "lu-statusbar__dot", "aria-hidden": "true" }),
    item.label && /* @__PURE__ */ jsx("span", { className: "lu-statusbar__label", children: item.label }),
    /* @__PURE__ */ jsx("span", { className: "lu-statusbar__value", children: item.value }),
    /* @__PURE__ */ jsx(Line, { side: "right" })
  ] }, i)),
  children,
  after && /* @__PURE__ */ jsx("span", { className: "lu-statusbar__after", children: after })
] });
const AppShell = ({ bar, status, className, children, ...rest }) => /* @__PURE__ */ jsxs("div", { className: cx("lu-appshell", className), ...rest, children: [
  bar,
  /* @__PURE__ */ jsx("div", { className: "lu-appshell__body", children }),
  status
] });
const SplitView = ({ side, main, focus = "side", className, ...rest }) => /* @__PURE__ */ jsxs("div", { className: cx("lu-split", `lu-split--${focus}`, className), ...rest, children: [
  /* @__PURE__ */ jsx("div", { className: "lu-split__side", children: side }),
  /* @__PURE__ */ jsx("div", { className: "lu-split__main", children: main })
] });
const Screen = ({ header, bar, footer, safeArea = true, className, children, ...rest }) => /* @__PURE__ */ jsxs("div", { className: cx("lu-screen", !safeArea && "lu-screen--plain", className), ...rest, children: [
  header && /* @__PURE__ */ jsxs("div", { className: "lu-page__header lu-screen__header", children: [
    header,
    /* @__PURE__ */ jsx(FrameLines, { sides: ["top", "left", "right"] })
  ] }),
  bar && /* @__PURE__ */ jsxs("div", { className: "lu-page__bar lu-screen__bar", children: [
    bar,
    /* @__PURE__ */ jsx(FrameLines, {})
  ] }),
  children,
  footer && /* @__PURE__ */ jsxs("div", { className: "lu-screen__footer", children: [
    footer,
    /* @__PURE__ */ jsx(FrameLines, {})
  ] })
] });
const ScrollBlock = forwardRef(({
  bottom,
  grow,
  className,
  bodyClassName,
  bodyStyle,
  children,
  ...rest
}, ref) => /* @__PURE__ */ jsxs("div", { className: cx("lu-block lu-scroll-block", bottom && "lu-scroll-block--bottom", grow && "lu-scroll-block--grow", className), children: [
  /* @__PURE__ */ jsx("div", { ref, className: cx("lu-block__body lu-scroll-block__body lu-scroll", bodyClassName), style: bodyStyle, ...rest, children }),
  /* @__PURE__ */ jsx(FrameLines, {})
] }));
ScrollBlock.displayName = "ScrollBlock";
const ScrollStack = forwardRef(({ className, children, ...rest }, ref) => /* @__PURE__ */ jsx("div", { ref, className: cx("lu-scroll-stack lu-scroll", className), ...rest, children }));
ScrollStack.displayName = "ScrollStack";
function initials(title = "") {
  const letters = title.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => Array.from(w)[0]).join("");
  return letters.toUpperCase() || "?";
}
const Avatar = ({ title, src, size = 44, badge, online, className, style, ...rest }) => {
  const [broken, setBroken] = useState();
  const photo = src && src !== broken;
  return /* @__PURE__ */ jsxs(
    "span",
    {
      className: cx("lu-avatar", photo && "lu-avatar--photo", className),
      style: { ...style, width: size, height: size, fontSize: Math.max(10, Math.round(size * 0.32)) },
      ...rest,
      children: [
        photo ? /* @__PURE__ */ jsx("img", { src, alt: "", draggable: false, onError: () => setBroken(src) }) : /* @__PURE__ */ jsx("span", { className: "lu-avatar__initials", "aria-hidden": "true", children: initials(title) }),
        !photo && /* @__PURE__ */ jsx(FrameLines, {}),
        badge && /* @__PURE__ */ jsx("span", { className: "lu-avatar__badge", children: badge }),
        online && /* @__PURE__ */ jsx("span", { className: "lu-avatar__online", "aria-label": "в сети" })
      ]
    }
  );
};
const Counter = ({ value, muted, max = 999, className, ...rest }) => /* @__PURE__ */ jsx("span", { className: cx("lu-counter", muted && "lu-counter--muted", !value && "lu-counter--dot", className), ...rest, children: value ? value > max ? `${max}+` : value : null });
const ChatItem = forwardRef(({
  avatar,
  title,
  titleAfter,
  date,
  preview,
  after,
  active,
  className,
  type = "button",
  ...rest
}, ref) => /* @__PURE__ */ jsxs(
  "button",
  {
    ref,
    type,
    className: cx("lu-pressable lu-item lu-item--pressable lu-chat-item", active && "lu-item--active", className),
    "data-lu-active": active ? "" : void 0,
    "aria-current": active ? "true" : void 0,
    ...rest,
    children: [
      avatar && /* @__PURE__ */ jsx("span", { className: "lu-item__before", children: avatar }),
      /* @__PURE__ */ jsxs("span", { className: "lu-chat-item__body", children: [
        /* @__PURE__ */ jsxs("span", { className: "lu-chat-item__row", children: [
          /* @__PURE__ */ jsxs("span", { className: "lu-chat-item__title", children: [
            /* @__PURE__ */ jsx("span", { className: "lu-chat-item__name", children: title }),
            titleAfter
          ] }),
          date && /* @__PURE__ */ jsx("span", { className: "lu-chat-item__date", children: date })
        ] }),
        /* @__PURE__ */ jsxs("span", { className: "lu-chat-item__row", children: [
          /* @__PURE__ */ jsx("span", { className: "lu-chat-item__preview", children: preview }),
          after && /* @__PURE__ */ jsx("span", { className: "lu-chat-item__after", children: after })
        ] })
      ] }),
      /* @__PURE__ */ jsx(Line, { side: "bottom" })
    ]
  }
));
ChatItem.displayName = "ChatItem";
const DaySeparator = ({ className, children, ...rest }) => /* @__PURE__ */ jsxs("div", { className: cx("lu-day", className), role: "separator", ...rest, children: [
  /* @__PURE__ */ jsx(Line, { className: "lu-day__line" }),
  /* @__PURE__ */ jsxs("span", { className: "lu-day__label", children: [
    children,
    /* @__PURE__ */ jsx(FrameLines, {})
  ] }),
  /* @__PURE__ */ jsx(Line, { className: "lu-day__line" })
] });
const ServiceMessage = ({ className, ...rest }) => /* @__PURE__ */ jsx("div", { className: cx("lu-service-msg", className), ...rest });
const MessageRow = forwardRef(({ out, avatar, first, className, children, ...rest }, ref) => /* @__PURE__ */ jsxs("div", { ref, className: cx("lu-msg-row", out && "lu-msg-row--out", first && "lu-msg-row--first", className), ...rest, children: [
  avatar !== void 0 && avatar !== null && avatar !== false && /* @__PURE__ */ jsx("span", { className: "lu-msg-row__avatar", children: avatar === true ? null : avatar }),
  children
] }));
MessageRow.displayName = "MessageRow";
const Bubble = forwardRef(({
  out,
  bare,
  media,
  flash,
  selected,
  className,
  children,
  ...rest
}, ref) => /* @__PURE__ */ jsxs("div", { ref, className: cx(
  "lu-bubble",
  out && "lu-bubble--out",
  bare && "lu-bubble--bare",
  media && "lu-bubble--media",
  flash && "lu-bubble--flash",
  selected && "lu-bubble--selected",
  className
), ...rest, children: [
  children,
  !bare && /* @__PURE__ */ jsx(FrameLines, { tone: selected ? "accent" : void 0 }),
  !bare && out && /* @__PURE__ */ jsx(Line, { side: "right", tone: "accent", thick: true })
] }));
Bubble.displayName = "Bubble";
const BubbleFrom = ({ className, ...rest }) => /* @__PURE__ */ jsx("div", { className: cx("lu-bubble__from", className), ...rest });
const BubbleText = ({ metaWidth = 0, className, children, style, ...rest }) => /* @__PURE__ */ jsxs("div", { className: cx("lu-bubble__text", className), style, ...rest, children: [
  children,
  metaWidth > 0 && /* @__PURE__ */ jsx("span", { className: "lu-bubble__spacer", style: { width: metaWidth }, "aria-hidden": "true" })
] });
const MessageMeta = ({ time, edited, status, before, overlay, className, ...rest }) => /* @__PURE__ */ jsxs("span", { className: cx("lu-meta", overlay && "lu-meta--overlay", className), ...rest, children: [
  before,
  edited && /* @__PURE__ */ jsx("span", { className: "lu-meta__edited", children: "изм." }),
  /* @__PURE__ */ jsx("span", { children: time }),
  status && /* @__PURE__ */ jsx(
    "span",
    {
      className: cx("lu-meta__status", status === "read" && "lu-meta__status--read"),
      "aria-label": status === "read" ? "прочитано" : "отправлено",
      children: status === "read" ? /* @__PURE__ */ jsx(IconChecks, { size: 14 }) : /* @__PURE__ */ jsx(IconCheck, { size: 14 })
    }
  )
] });
const Quote = ({ title, text, onClick, className, children, ...rest }) => {
  const content = /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Line, { side: "left", tone: "accent", thick: true }),
    title && /* @__PURE__ */ jsx("span", { className: "lu-quote__title", children: title }),
    text && /* @__PURE__ */ jsx("span", { className: "lu-quote__text", children: text }),
    children
  ] });
  if (onClick) return /* @__PURE__ */ jsx(
    "button",
    {
      type: "button",
      className: cx("lu-pressable lu-quote", className),
      onClick: (ev) => {
        ev.stopPropagation();
        onClick();
      },
      ...rest,
      children: content
    }
  );
  return /* @__PURE__ */ jsx("div", { className: cx("lu-quote", className), ...rest, children: content });
};
const Reactions = ({ items, onToggle, className, ...rest }) => /* @__PURE__ */ jsx("div", { className: cx("lu-reactions", className), ...rest, children: items.map((r) => {
  const content = /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("span", { className: "lu-reaction__emoji", children: r.emoji }),
    /* @__PURE__ */ jsx("span", { className: "lu-reaction__count", children: r.count })
  ] });
  const cls = cx("lu-reaction", r.mine && "lu-reaction--mine");
  return onToggle ? /* @__PURE__ */ jsx(
    "button",
    {
      type: "button",
      className: cx("lu-pressable", cls),
      "aria-pressed": !!r.mine,
      onClick: (ev) => {
        ev.stopPropagation();
        onToggle(r.key);
      },
      children: content
    },
    r.key
  ) : /* @__PURE__ */ jsx("span", { className: cls, children: content }, r.key);
}) });
const ReactionPicker = ({ items, onPick, columns = 8, className }) => /* @__PURE__ */ jsx(
  "div",
  {
    className: cx("lu-react-pick", className),
    role: "group",
    "aria-label": "Реакции",
    style: { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` },
    children: items.map((r) => /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        title: r.title,
        "aria-pressed": !!r.mine,
        className: cx("lu-pressable lu-react-pick__item", r.mine && "lu-react-pick__item--mine"),
        onClick: () => onPick(r.key),
        children: r.emoji
      },
      r.key
    ))
  }
);
const MediaBox = forwardRef(({ ratio, pressable, className, style, children, ...rest }, ref) => /* @__PURE__ */ jsx(
  "div",
  {
    ref,
    className: cx("lu-media", pressable && "lu-media--pressable", className),
    style: { ...style, ...ratio && ratio[0] && ratio[1] ? { aspectRatio: `${ratio[0]} / ${ratio[1]}` } : null },
    ...rest,
    children
  }
));
MediaBox.displayName = "MediaBox";
const Album = ({ count, className, ...rest }) => /* @__PURE__ */ jsx("div", { className: cx("lu-album", `lu-album--${Math.min(count, 4)}`, className), ...rest });
const FileRow = ({ ext, title, subtitle, busy, className, type = "button", ...rest }) => /* @__PURE__ */ jsxs("button", { type, className: cx("lu-pressable lu-file", busy && "lu-file--busy", className), "aria-busy": busy || void 0, ...rest, children: [
  /* @__PURE__ */ jsxs("span", { className: "lu-file__ext", children: [
    ext || "ФАЙЛ",
    /* @__PURE__ */ jsx(FrameLines, {})
  ] }),
  /* @__PURE__ */ jsxs("span", { className: "lu-file__body", children: [
    /* @__PURE__ */ jsx("span", { className: "lu-file__title", children: title }),
    subtitle && /* @__PURE__ */ jsx("span", { className: "lu-file__subtitle", children: subtitle })
  ] })
] });
const Waveform = forwardRef(({ bars, progress = 0, className, ...rest }, ref) => /* @__PURE__ */ jsx("div", { ref, className: cx("lu-wave", className), ...rest, children: bars.map((h, i) => /* @__PURE__ */ jsx(
  "i",
  {
    className: cx((i + 0.5) / bars.length <= progress && "lu-wave__on"),
    style: { height: `${Math.max(12, Math.min(1, h) * 100)}%` }
  },
  i
)) }));
Waveform.displayName = "Waveform";
const Composer = ({ before, after, top, className, children, ...rest }) => /* @__PURE__ */ jsxs("div", { className: cx("lu-composer", className), ...rest, children: [
  top,
  /* @__PURE__ */ jsxs("div", { className: "lu-composer__row", children: [
    before && /* @__PURE__ */ jsxs("div", { className: "lu-composer__before", children: [
      before,
      /* @__PURE__ */ jsx(Line, { side: "right" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "lu-composer__field", children }),
    after && /* @__PURE__ */ jsxs("div", { className: "lu-composer__after", children: [
      /* @__PURE__ */ jsx(Line, { side: "left" }),
      after
    ] })
  ] })
] });
const ComposerStrip = ({ className, children, ...rest }) => /* @__PURE__ */ jsxs("div", { className: cx("lu-composer__strip", className), ...rest, children: [
  children,
  /* @__PURE__ */ jsx(Line, { side: "bottom" })
] });
function applyTheme(theme, root = document.documentElement) {
  if (theme) root.setAttribute("data-lu-theme", theme);
  else root.removeAttribute("data-lu-theme");
}
function applyDensity(density, root = document.documentElement) {
  if (density === "desktop") root.setAttribute("data-lu-density", "desktop");
  else root.removeAttribute("data-lu-density");
}
function applyAutoDensity(root = document.documentElement) {
  const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
  const apply = () => applyDensity(mouse.matches ? "desktop" : "touch", root);
  apply();
  mouse.addEventListener("change", apply);
  return () => mouse.removeEventListener("change", apply);
}
function useMarker(ref) {
  const [box, setBox] = useState();
  const last = useRef();
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const measure = () => {
      const el = root.querySelector("[data-lu-active]");
      const next = el && el.offsetHeight ? { left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight } : void 0;
      const prev = last.current;
      if (prev === next) return;
      if (prev && next && prev.left === next.left && prev.top === next.top && prev.width === next.width && prev.height === next.height) return;
      last.current = next;
      setBox(next);
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    return () => observer.disconnect();
  });
  return box;
}
const Row = ({ justify = "start", align = "center", nowrap, className, ...rest }) => /* @__PURE__ */ jsx(
  "div",
  {
    className: cx(
      "lu-row",
      justify !== "start" && `lu-row--${justify}`,
      align !== "center" && `lu-row--align-${align}`,
      nowrap && "lu-row--nowrap",
      className
    ),
    ...rest
  }
);
const Spacer = () => /* @__PURE__ */ jsx("span", { className: "lu-spacer", "aria-hidden": "true" });
const Form = ({ className, ...rest }) => /* @__PURE__ */ jsx("form", { className: cx("lu-form", className), ...rest });
const SiteBar = ({ onMenu, before, brand, links = [], after, className, ...rest }) => {
  const nav = useRef(null);
  const marker = useMarker(nav);
  return /* @__PURE__ */ jsxs("header", { className: cx("lu-sitebar", links.length > 0 && "lu-sitebar--links", className), ...rest, children: [
    onMenu && /* @__PURE__ */ jsxs("div", { className: "lu-sitebar__before lu-sitebar__menu", children: [
      /* @__PURE__ */ jsx(IconButton, { "aria-label": labels.menu, onClick: onMenu, children: /* @__PURE__ */ jsx(IconMenu, { size: 20 }) }),
      /* @__PURE__ */ jsx(Line, { side: "right" })
    ] }),
    before && /* @__PURE__ */ jsxs("div", { className: "lu-sitebar__before", children: [
      before,
      /* @__PURE__ */ jsx(Line, { side: "right" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "lu-sitebar__brand", children: brand }),
    links.length > 0 && /* @__PURE__ */ jsxs("nav", { ref: nav, className: "lu-sitebar__nav", children: [
      links.map((link) => /* @__PURE__ */ jsx(
        "a",
        {
          href: link.href,
          onClick: link.onClick,
          className: cx("lu-pressable lu-sitebar__link", link.active && "lu-sitebar__link--active"),
          "data-lu-active": link.active ? "" : void 0,
          "aria-current": link.active ? "page" : void 0,
          children: link.label
        },
        link.href
      )),
      marker && /* @__PURE__ */ jsx(
        "span",
        {
          "aria-hidden": "true",
          className: "lu-sitebar__marker",
          style: { width: marker.width, transform: `translateX(${marker.left}px)` }
        }
      )
    ] }),
    after && /* @__PURE__ */ jsxs("div", { className: "lu-sitebar__after", children: [
      /* @__PURE__ */ jsx(Line, { side: "left" }),
      after
    ] }),
    /* @__PURE__ */ jsx(Line, { side: "bottom" })
  ] });
};
const NARROW = "(max-width: 900px)";
const SideLayout = ({ side, sideTitle, sideTop, open, onClose, className, children, ...rest }) => {
  const box = useRef(null);
  const inner = useRef(null);
  const offset = useRef(0);
  const close = useRef(onClose);
  close.current = onClose;
  const move = useCallback((to) => {
    const b = box.current, i = inner.current;
    if (!b || !i) return;
    const fixed = !window.matchMedia(NARROW).matches;
    offset.current = fixed ? Math.max(0, Math.min(to, i.offsetHeight - b.clientHeight)) : 0;
    i.style.transform = offset.current ? `translateY(${-offset.current}px)` : "";
  }, []);
  useEffect(() => {
    const onWheel = (e) => {
      var _a, _b;
      if (e.ctrlKey || ((_b = (_a = e.target) == null ? void 0 : _a.closest) == null ? void 0 : _b.call(_a, '[role="dialog"], [role="listbox"]'))) return;
      move(offset.current + e.deltaY);
    };
    const refresh = () => move(offset.current);
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("resize", refresh);
    const observer = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(refresh);
    if (observer && inner.current && box.current) {
      observer.observe(inner.current);
      observer.observe(box.current);
    }
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", refresh);
      observer == null ? void 0 : observer.disconnect();
    };
  }, [move]);
  const onFocus = (e) => {
    const b = box.current;
    if (!b || window.matchMedia(NARROW).matches) return;
    b.scrollTop = 0;
    const r = e.target.getBoundingClientRect(), v = b.getBoundingClientRect();
    if (r.top < v.top) move(offset.current + r.top - v.top - 8);
    else if (r.bottom > v.bottom) move(offset.current + r.bottom - v.bottom + 8);
  };
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      var _a;
      return e.key === "Escape" && ((_a = close.current) == null ? void 0 : _a.call(close));
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  return /* @__PURE__ */ jsxs("div", { className: cx("lu-sidelayout", open && "lu-sidelayout--open", className), ...rest, children: [
    /* @__PURE__ */ jsxs("div", { className: "lu-sidelayout__side", children: [
      (sideTitle || onClose) && /* @__PURE__ */ jsxs("div", { className: cx("lu-sidelayout__head", !sideTitle && "lu-sidelayout__head--bare"), children: [
        /* @__PURE__ */ jsx("span", { className: "lu-sidelayout__title", children: sideTitle }),
        onClose && /* @__PURE__ */ jsx("span", { className: "lu-sidelayout__close", children: /* @__PURE__ */ jsx(IconButton, { "aria-label": labels.close, onClick: onClose, children: /* @__PURE__ */ jsx(IconClose, { size: 20 }) }) }),
        /* @__PURE__ */ jsx(Line, { side: "bottom" })
      ] }),
      sideTop && /* @__PURE__ */ jsxs("div", { className: "lu-sidelayout__top", children: [
        sideTop,
        /* @__PURE__ */ jsx(Line, { side: "bottom" })
      ] }),
      /* @__PURE__ */ jsx("aside", { ref: box, className: "lu-sidelayout__view", onFocus, children: /* @__PURE__ */ jsx("div", { ref: inner, className: "lu-sidelayout__inner", children: side }) }),
      /* @__PURE__ */ jsx(FrameLines, {})
    ] }),
    /* @__PURE__ */ jsx("div", { className: "lu-sidelayout__main", children })
  ] });
};
const Tree = ({ children, className, ...rest }) => {
  const ref = useRef(null);
  const marker = useMarker(ref);
  return /* @__PURE__ */ jsxs("div", { ref, role: "tree", "aria-label": rest["aria-label"], className: cx("lu-tree", className), children: [
    children,
    marker && /* @__PURE__ */ jsx("span", { className: "lu-list__marker", style: { transform: `translateY(${marker.top}px)`, height: marker.height }, children: /* @__PURE__ */ jsx(Line, { vertical: true, tone: "accent", thick: true }) })
  ] });
};
const TreeItem = ({
  depth = 0,
  open,
  onToggle,
  active,
  muted,
  before,
  after,
  className,
  children,
  ...rest
}) => /* @__PURE__ */ jsxs(
  "div",
  {
    role: "treeitem",
    "aria-level": depth + 1,
    "aria-expanded": onToggle ? !!open : void 0,
    "aria-selected": !!active,
    "data-lu-active": active ? "" : void 0,
    className: cx("lu-tree__row", active && "lu-tree__row--active", muted && "lu-tree__row--muted", className),
    style: { ["--lu-tree-depth"]: depth },
    children: [
      onToggle ? /* @__PURE__ */ jsx("button", { type: "button", className: "lu-pressable lu-tree__toggle", "aria-label": open ? labels.collapse : labels.expand, onClick: onToggle, children: /* @__PURE__ */ jsx(IconChevronRight, { size: 14, className: cx("lu-tree__chevron", open && "lu-tree__chevron--open") }) }) : /* @__PURE__ */ jsx("span", { className: "lu-tree__toggle", "aria-hidden": "true" }),
      /* @__PURE__ */ jsxs("a", { className: "lu-pressable lu-tree__link", ...rest, children: [
        before,
        /* @__PURE__ */ jsx("span", { className: "lu-tree__title", children })
      ] }),
      after && /* @__PURE__ */ jsx("span", { className: "lu-tree__after", children: after })
    ]
  }
);
const Mark = ({ shape, accent, muted, label, className }) => /* @__PURE__ */ jsxs(
  "svg",
  {
    width: 10,
    height: 10,
    viewBox: "0 0 10 10",
    role: label ? "img" : void 0,
    "aria-label": label,
    "aria-hidden": label ? void 0 : true,
    className: cx("lu-mark", accent && "lu-mark--accent", muted && "lu-mark--muted", className),
    children: [
      /* @__PURE__ */ jsx("rect", { x: 0.5, y: 0.5, width: 9, height: 9, fill: shape === "full" ? "currentColor" : "none", stroke: "currentColor" }),
      shape === "dot" && /* @__PURE__ */ jsx("rect", { x: 3, y: 3, width: 4, height: 4, fill: "currentColor" }),
      shape === "half" && /* @__PURE__ */ jsx("rect", { x: 0.5, y: 5, width: 9, height: 4.5, fill: "currentColor" }),
      (shape === "slash" || shape === "cross") && /* @__PURE__ */ jsx("path", { d: "M0.5 9.5 9.5 0.5", stroke: "currentColor", fill: "none" }),
      shape === "cross" && /* @__PURE__ */ jsx("path", { d: "M0.5 0.5 9.5 9.5", stroke: "currentColor", fill: "none" })
    ]
  }
);
const Disclosure = ({ title, before, meta, action, open, onToggle, children, className }) => /* @__PURE__ */ jsxs("div", { className: cx("lu-disclosure", className), children: [
  /* @__PURE__ */ jsxs("div", { className: "lu-disclosure__head", children: [
    /* @__PURE__ */ jsxs("button", { type: "button", "aria-expanded": open, className: "lu-pressable lu-disclosure__toggle", onClick: onToggle, children: [
      /* @__PURE__ */ jsx(IconChevronRight, { size: 16, className: cx("lu-tree__chevron", open && "lu-tree__chevron--open") }),
      before,
      /* @__PURE__ */ jsx("span", { className: "lu-disclosure__title", children: title }),
      meta && /* @__PURE__ */ jsx("span", { className: "lu-disclosure__meta", children: meta })
    ] }),
    action && /* @__PURE__ */ jsx("div", { className: "lu-disclosure__action", children: action })
  ] }),
  open && children && /* @__PURE__ */ jsxs("div", { className: "lu-disclosure__body", children: [
    /* @__PURE__ */ jsx(Line, { side: "top" }),
    children
  ] }),
  /* @__PURE__ */ jsx(Line, { side: "bottom" })
] });
const Flyout = ({ open, onClose, anchor, keepOpen, className, children, ...rest }) => {
  const ref = useRef(null);
  const props = useRef({ onClose, anchor, keepOpen });
  props.current = { onClose, anchor, keepOpen };
  const place = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const target = props.current.anchor();
    if (!target) {
      el.style.visibility = "hidden";
      return;
    }
    const r = target.getBoundingClientRect();
    const w = el.offsetWidth, h = el.offsetHeight;
    const below = r.bottom + 8;
    const top = below + h > window.innerHeight - 8 && r.top - h - 8 >= 8 ? r.top - h - 8 : below;
    el.style.left = `${Math.max(8, Math.min(r.left, document.documentElement.clientWidth - w - 8))}px`;
    el.style.top = `${top}px`;
    el.style.visibility = "";
  }, []);
  useLayoutEffect(() => {
    if (open) place();
  });
  useEffect(() => {
    if (!open) return;
    let frame = 0;
    const replace = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(place);
    };
    const onDown = (e) => {
      var _a, _b, _c;
      const t = e.target;
      if (((_a = ref.current) == null ? void 0 : _a.contains(t)) || t.closest(".lu-lightbox") || ((_c = (_b = props.current).keepOpen) == null ? void 0 : _c.call(_b, t))) return;
      props.current.onClose();
    };
    const onKey = (e) => e.key === "Escape" && props.current.onClose();
    window.addEventListener("scroll", replace, true);
    window.addEventListener("resize", replace);
    document.addEventListener("click", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", replace, true);
      window.removeEventListener("resize", replace);
      document.removeEventListener("click", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, place]);
  if (!open || typeof document === "undefined") return null;
  return createPortal(/* @__PURE__ */ jsxs("div", { ref, role: "dialog", className: cx("lu-flyout", className), ...rest, children: [
    children,
    /* @__PURE__ */ jsx(FrameLines, { tone: "strong" })
  ] }), document.body);
};
const CommandMenu = ({ open, at, items, active, onSelect, ...rest }) => {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!open || !el) return;
    el.style.left = `${Math.max(8, Math.min(at.x, document.documentElement.clientWidth - el.offsetWidth - 8))}px`;
    el.style.top = `${Math.max(8, Math.min(at.y, window.innerHeight - el.offsetHeight - 8))}px`;
  }, [open, at.x, at.y, items.length]);
  useEffect(() => {
    var _a, _b;
    if (open) (_b = (_a = ref.current) == null ? void 0 : _a.querySelector('[aria-selected="true"]')) == null ? void 0 : _b.scrollIntoView({ block: "nearest" });
  }, [open, active]);
  if (!open || typeof document === "undefined") return null;
  return createPortal(/* @__PURE__ */ jsxs("div", { ref, role: "listbox", "aria-label": rest["aria-label"], className: "lu-command", children: [
    /* @__PURE__ */ jsx("div", { className: "lu-command__list", children: items.map((item, i) => /* @__PURE__ */ jsxs(
      "div",
      {
        role: "option",
        "aria-selected": i === active,
        className: cx("lu-command__item", i === active && "lu-command__item--active"),
        onMouseDown: (e) => {
          e.preventDefault();
          onSelect(i);
        },
        children: [
          item.icon && /* @__PURE__ */ jsx("span", { className: "lu-command__icon", "aria-hidden": "true", children: item.icon }),
          item.label
        ]
      },
      item.key
    )) }),
    /* @__PURE__ */ jsx(FrameLines, { tone: "strong" })
  ] }), document.body);
};
const zoomableImage = (target) => target instanceof HTMLImageElement && !target.closest("a") && target.naturalWidth > 0 ? target : null;
const Prose = forwardRef(({ html, zoomImages, className, children, onClick, onKeyDown, ...rest }, ref) => {
  const root = useRef(null);
  const [image, setImg] = useState(null);
  useImperativeHandle(ref, () => root.current);
  useEffect(() => {
    var _a;
    if (!zoomImages) return;
    (_a = root.current) == null ? void 0 : _a.querySelectorAll("img").forEach((img) => {
      if (img.closest("a")) return;
      img.tabIndex = 0;
      img.setAttribute("role", "button");
      if (!img.alt) img.setAttribute("aria-label", labels.enlarge);
    });
  });
  const inner = useMemo(() => html === void 0 ? void 0 : { __html: html }, [html]);
  const props = {
    ...rest,
    ref: root,
    className: cx("lu-prose", zoomImages && "lu-prose--zoom", className),
    onClick: (e) => {
      onClick == null ? void 0 : onClick(e);
      const img = zoomImages && !e.defaultPrevented && zoomableImage(e.target);
      if (img) setImg({ src: img.currentSrc || img.src, alt: img.alt });
    },
    onKeyDown: (e) => {
      onKeyDown == null ? void 0 : onKeyDown(e);
      const img = zoomImages && !e.defaultPrevented && (e.key === "Enter" || e.key === " ") && zoomableImage(e.target);
      if (!img) return;
      e.preventDefault();
      img.click();
    }
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    inner ? /* @__PURE__ */ jsx("div", { ...props, dangerouslySetInnerHTML: inner }) : /* @__PURE__ */ jsx("div", { ...props, children }),
    /* @__PURE__ */ jsx(Lightbox, { open: !!image, onClose: () => setImg(null), "aria-label": (image == null ? void 0 : image.alt) || labels.enlarge, children: /* @__PURE__ */ jsx("div", { className: "lu-lightbox__figure", children: /* @__PURE__ */ jsx("img", { src: image == null ? void 0 : image.src, alt: image == null ? void 0 : image.alt, draggable: false }) }) })
  ] });
});
Prose.displayName = "Prose";
const Code = ({ className, ...rest }) => /* @__PURE__ */ jsx("code", { className: cx("lu-code-inline", className), ...rest });
const Highlight = ({ text, query }) => {
  const q = query.trim();
  if (!q) return /* @__PURE__ */ jsx(Fragment, { children: text });
  const parts = text.split(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "ig"));
  return /* @__PURE__ */ jsx(Fragment, { children: parts.map((part, i) => i % 2 ? /* @__PURE__ */ jsx("mark", { className: "lu-highlight", children: part }, i) : /* @__PURE__ */ jsx(Fragment$1, { children: part }, i)) });
};
const CodeBlock = ({ code, lang, highlight, caption, html: plain, className }) => {
  const [html, setHtml] = useState();
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!highlight) return;
    let alive = true;
    Promise.resolve().then(() => highlight(code, lang)).then((result) => {
      if (alive) setHtml({ code, html: result });
    }).catch(() => {
    });
    return () => {
      alive = false;
    };
  }, [code, lang, highlight]);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1400);
    return () => window.clearTimeout(timer);
  }, [copied]);
  const copy = () => {
    var _a;
    (_a = navigator.clipboard) == null ? void 0 : _a.writeText(code).then(() => setCopied(true), () => {
    });
  };
  const shown = html && html.code === code ? html.html : plain;
  return /* @__PURE__ */ jsxs("div", { className: cx("lu-code", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "lu-code__head", children: [
      /* @__PURE__ */ jsx("span", { className: "lu-code__lang", children: caption ?? lang }),
      /* @__PURE__ */ jsx(IconButton, { "aria-label": copied ? labels.copied : labels.copy, onClick: copy, children: copied ? /* @__PURE__ */ jsx(IconCheck, { size: 16 }) : /* @__PURE__ */ jsx(IconCopy, { size: 16 }) }),
      /* @__PURE__ */ jsx(Line, { side: "bottom" })
    ] }),
    /* @__PURE__ */ jsx("pre", { className: "lu-code__body lu-scroll", tabIndex: 0, children: shown !== void 0 ? /* @__PURE__ */ jsx("code", { dangerouslySetInnerHTML: { __html: shown } }) : /* @__PURE__ */ jsx("code", { children: code }) }),
    /* @__PURE__ */ jsx(FrameLines, {})
  ] });
};
const DiffView = ({ patch, className }) => {
  const lines = useMemo(() => {
    const all = patch.replace(/\n$/, "").split("\n");
    const first = all.findIndex((line) => line.startsWith("@@"));
    return first > 0 ? all.slice(first) : all;
  }, [patch]);
  return /* @__PURE__ */ jsx("pre", { className: cx("lu-diff lu-scroll", className), tabIndex: 0, children: /* @__PURE__ */ jsx("code", { className: "lu-diff__lines", children: lines.map((line, i) => /* @__PURE__ */ jsxs(
    "span",
    {
      className: cx(
        "lu-diff__line",
        line.startsWith("+") && "lu-diff__line--add",
        line.startsWith("-") && "lu-diff__line--del",
        line.startsWith("@@") && "lu-diff__line--hunk"
      ),
      children: [
        line || " ",
        "\n"
      ]
    },
    i
  )) }) });
};
const DiffCount = ({ added, removed }) => /* @__PURE__ */ jsxs("span", { className: "lu-diffcount", children: [
  /* @__PURE__ */ jsxs("span", { className: "lu-diffcount__add", children: [
    "+",
    added
  ] }),
  " ",
  /* @__PURE__ */ jsxs("span", { className: "lu-diffcount__del", children: [
    "−",
    removed
  ] })
] });
const MIN_ZOOM = 0.4, MAX_ZOOM = 12;
const Lightbox = ({ open, onClose, children, ...rest }) => {
  const [view, setView] = useState({ zoom: 1, x: 0, y: 0 });
  const [drag, setDrag] = useState(false);
  const root = useRef(null);
  const stage = useRef(null);
  const pointers = useRef(/* @__PURE__ */ new Map());
  const close = useRef(onClose);
  close.current = onClose;
  const zoomBy = (factor, clientX, clientY) => {
    var _a;
    const r = (_a = stage.current) == null ? void 0 : _a.getBoundingClientRect();
    const ox = r && clientX !== void 0 ? clientX - (r.left + r.width / 2) : 0;
    const oy = r && clientY !== void 0 ? clientY - (r.top + r.height / 2) : 0;
    setView((v) => {
      const zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, v.zoom * factor));
      const k = zoom / v.zoom;
      return { zoom, x: ox - (ox - v.x) * k, y: oy - (oy - v.y) * k };
    });
  };
  const reset = () => setView({ zoom: 1, x: 0, y: 0 });
  useEffect(() => {
    if (!open) return;
    reset();
    pointers.current.clear();
    const before = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const el = root.current;
    el == null ? void 0 : el.focus({ preventScroll: true });
    const onWheel = (e) => {
      e.preventDefault();
      zoomBy(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX, e.clientY);
    };
    el == null ? void 0 : el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      var _a;
      el == null ? void 0 : el.removeEventListener("wheel", onWheel);
      document.body.style.overflow = overflow;
      (_a = before == null ? void 0 : before.focus) == null ? void 0 : _a.call(before, { preventScroll: true });
    };
  }, [open]);
  if (!open || typeof document === "undefined") return null;
  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      close.current();
    } else if (e.key === "+" || e.key === "=") zoomBy(1.25);
    else if (e.key === "-") zoomBy(1 / 1.25);
    else if (e.key === "0") reset();
  };
  const onPointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    setDrag(true);
  };
  const onPointerMove = (e) => {
    const points = pointers.current, prev = points.get(e.pointerId);
    if (!prev) return;
    const next = { x: e.clientX, y: e.clientY };
    if (points.size === 1) {
      setView((v) => ({ ...v, x: v.x + next.x - prev.x, y: v.y + next.y - prev.y }));
    } else if (points.size === 2) {
      const other = Array.from(points.entries()).find(([id]) => id !== e.pointerId)[1];
      const was = Math.hypot(prev.x - other.x, prev.y - other.y);
      const now = Math.hypot(next.x - other.x, next.y - other.y);
      if (was > 0) zoomBy(now / was, (next.x + other.x) / 2, (next.y + other.y) / 2);
    }
    points.set(e.pointerId, next);
  };
  const onPointerUp = (e) => {
    pointers.current.delete(e.pointerId);
    if (!pointers.current.size) setDrag(false);
  };
  return createPortal(/* @__PURE__ */ jsxs(
    "div",
    {
      ref: root,
      role: "dialog",
      "aria-modal": "true",
      "aria-label": rest["aria-label"],
      tabIndex: -1,
      className: "lu-lightbox",
      onKeyDown,
      children: [
        /* @__PURE__ */ jsx(
          "div",
          {
            ref: stage,
            className: cx("lu-lightbox__stage", drag && "lu-lightbox__stage--drag"),
            onPointerDown,
            onPointerMove,
            onPointerUp,
            onPointerCancel: onPointerUp,
            onDoubleClick: reset,
            children: /* @__PURE__ */ jsx("div", { className: "lu-lightbox__content", style: { transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoom})` }, children })
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "lu-lightbox__bar", children: [
          /* @__PURE__ */ jsx(IconButton, { "aria-label": labels.zoomOut, onClick: () => zoomBy(1 / 1.25), children: /* @__PURE__ */ jsx(IconMinus, { size: 18 }) }),
          /* @__PURE__ */ jsxs("span", { className: "lu-lightbox__zoom", children: [
            Math.round(view.zoom * 100),
            "%"
          ] }),
          /* @__PURE__ */ jsx(IconButton, { "aria-label": labels.zoomIn, onClick: () => zoomBy(1.25), children: /* @__PURE__ */ jsx(IconPlus, { size: 18 }) }),
          /* @__PURE__ */ jsx(IconButton, { "aria-label": labels.zoomReset, onClick: reset, children: /* @__PURE__ */ jsx(IconRestore, { size: 18 }) }),
          /* @__PURE__ */ jsx(IconButton, { "aria-label": labels.close, onClick: () => close.current(), children: /* @__PURE__ */ jsx(IconClose, { size: 18 }) }),
          /* @__PURE__ */ jsx(FrameLines, { tone: "strong" })
        ] })
      ]
    }
  ), document.body);
};
const Zoomable = ({ html, label, className }) => {
  const [open, setOpen] = useState(false);
  const inner = useMemo(() => ({ __html: html }), [html]);
  return /* @__PURE__ */ jsxs("div", { className: cx("lu-zoomable", className), children: [
    /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        className: "lu-pressable lu-zoomable__open",
        title: labels.enlarge,
        "aria-label": label ?? labels.enlarge,
        onClick: () => setOpen(true),
        children: /* @__PURE__ */ jsx("span", { className: "lu-zoomable__figure", dangerouslySetInnerHTML: inner })
      }
    ),
    /* @__PURE__ */ jsx(FrameLines, {}),
    /* @__PURE__ */ jsx(Lightbox, { open, onClose: () => setOpen(false), "aria-label": label ?? labels.enlarge, children: /* @__PURE__ */ jsx("div", { className: "lu-lightbox__figure", dangerouslySetInnerHTML: inner }) })
  ] });
};
const Editable = forwardRef(({ as: Tag2 = "div", enabled = true, placeholder, className, ...rest }, ref) => /* @__PURE__ */ jsx(
  Tag2,
  {
    ref,
    contentEditable: enabled,
    suppressContentEditableWarning: true,
    role: enabled ? "textbox" : void 0,
    "data-placeholder": placeholder,
    className: cx(enabled && "lu-editable", className),
    ...rest
  }
));
Editable.displayName = "Editable";
const TagsInput = ({ value, onChange, placeholder, prefix = "", className, ...rest }) => {
  const [text, setText] = useState("");
  const add = () => {
    let tag = text.trim();
    while (prefix && tag.startsWith(prefix)) tag = tag.slice(prefix.length).trim();
    if (tag && !value.includes(tag)) onChange([...value, tag]);
    setText("");
  };
  const onKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      add();
    } else if (e.key === "Backspace" && !text && value.length) {
      onChange(value.slice(0, -1));
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: cx("lu-tagsinput", className), children: [
    value.map((tag) => /* @__PURE__ */ jsxs("span", { className: "lu-tag lu-tagsinput__tag", children: [
      prefix,
      tag,
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          className: "lu-pressable lu-tagsinput__remove",
          "aria-label": `${labels.remove}: ${tag}`,
          onClick: () => onChange(value.filter((t) => t !== tag)),
          children: /* @__PURE__ */ jsx(IconClose, { size: 10 })
        }
      )
    ] }, tag)),
    /* @__PURE__ */ jsx(
      "input",
      {
        className: "lu-tagsinput__input",
        "aria-label": rest["aria-label"] ?? placeholder,
        placeholder,
        value: text,
        onChange: (e) => setText(e.target.value),
        onKeyDown,
        onBlur: add
      }
    )
  ] });
};
function TileGrid({
  items,
  getKey,
  renderTile,
  minTileWidth = 180,
  tileHeight = 220,
  selectedKey,
  onSelect,
  empty,
  overscan = 3,
  className,
  style,
  ...rest
}) {
  const box = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [top, setTop] = useState(0);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setSize({ width: el.clientWidth, height: el.clientHeight });
    measure();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const frame = useRef(0);
  const onScroll = useCallback(() => {
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      if (box.current) setTop(box.current.scrollTop);
    });
  }, []);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  const line = 1;
  const columns = Math.max(1, Math.floor((size.width - line) / (minTileWidth + line)));
  const rows = Math.ceil(items.length / columns);
  const rowHeight = tileHeight + line;
  const first = Math.max(0, Math.floor(top / rowHeight) - overscan);
  const last = Math.min(rows, Math.ceil((top + size.height) / rowHeight) + overscan);
  const selectedIndex = useMemo(
    () => selectedKey == null ? -1 : items.findIndex((item) => getKey(item) === selectedKey),
    [items, selectedKey, getKey]
  );
  const reveal = (index) => {
    const el = box.current;
    if (!el) return;
    const y = Math.floor(index / columns) * rowHeight;
    if (y < el.scrollTop) el.scrollTop = y;
    else if (y + rowHeight > el.scrollTop + el.clientHeight) el.scrollTop = y + rowHeight - el.clientHeight + line;
  };
  const onKeyDown = (event) => {
    if (!items.length || !onSelect) return;
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : event.key === "ArrowDown" ? columns : event.key === "ArrowUp" ? -columns : 0;
    let next = -1;
    if (step) next = selectedIndex < 0 ? 0 : selectedIndex + step;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = items.length - 1;
    if (next < 0 || next >= items.length) return;
    event.preventDefault();
    onSelect(items[next]);
    reveal(next);
  };
  const rowsOut = [];
  for (let r = first; r < last; r++) {
    const cells = [];
    for (let c = 0; c < columns; c++) {
      const i = r * columns + c;
      if (i >= items.length) {
        cells.push(/* @__PURE__ */ jsx("span", { className: "lu-tile-grid__filler", "aria-hidden": "true" }, `f${c}`));
        continue;
      }
      const item = items[i];
      const key = getKey(item);
      cells.push(/* @__PURE__ */ jsx(
        "div",
        {
          role: "gridcell",
          "aria-selected": i === selectedIndex,
          className: "lu-tile-grid__cell",
          onClick: onSelect ? () => onSelect(item) : void 0,
          children: renderTile(item, i === selectedIndex)
        },
        key
      ));
    }
    rowsOut.push(/* @__PURE__ */ jsx(
      "div",
      {
        role: "row",
        className: "lu-tile-grid__row",
        style: { top: r * rowHeight + line, height: tileHeight, gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` },
        children: cells
      },
      r
    ));
  }
  return /* @__PURE__ */ jsx(
    "div",
    {
      ref: box,
      role: "grid",
      "aria-label": rest["aria-label"],
      "aria-rowcount": rows,
      "aria-colcount": columns,
      tabIndex: 0,
      className: cx("lu-tile-grid", className),
      style,
      onScroll,
      onKeyDown,
      children: items.length === 0 ? /* @__PURE__ */ jsx("div", { className: "lu-tile-grid__empty", children: empty }) : /* @__PURE__ */ jsx("div", { className: "lu-tile-grid__body", style: { height: rows * rowHeight + line }, children: rowsOut })
    }
  );
}
const Tile = ({ image, placeholder, title, meta, tags, badge, selected, dim, className, ...rest }) => {
  const [broken, setBroken] = useState(false);
  useEffect(() => setBroken(false), [image]);
  return /* @__PURE__ */ jsxs("div", { className: cx("lu-tile", selected && "lu-tile--selected", dim && "lu-tile--dim", className), ...rest, children: [
    /* @__PURE__ */ jsxs("div", { className: "lu-tile__media", children: [
      image && !broken ? /* @__PURE__ */ jsx("img", { src: image, alt: "", loading: "lazy", decoding: "async", draggable: false, onError: () => setBroken(true) }) : /* @__PURE__ */ jsx("div", { className: "lu-tile__placeholder", children: placeholder }),
      badge && /* @__PURE__ */ jsx("div", { className: "lu-tile__badge", children: badge })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "lu-tile__text", children: [
      /* @__PURE__ */ jsx("div", { className: "lu-tile__title", title: typeof title === "string" ? title : void 0, children: title }),
      meta && /* @__PURE__ */ jsx("div", { className: "lu-tile__meta", children: meta }),
      tags && /* @__PURE__ */ jsx("div", { className: "lu-tile__tags", children: tags })
    ] }),
    selected && /* @__PURE__ */ jsx(Line, { side: "top", tone: "accent", thick: true })
  ] });
};
function FilterChips({
  options,
  value,
  onChange,
  multiple = true,
  label,
  allLabel,
  className
}) {
  const on = new Set(value);
  const toggle = (v) => {
    if (multiple) onChange(on.has(v) ? value.filter((x) => x !== v) : [...value, v]);
    else onChange(on.has(v) ? [] : [v]);
  };
  return /* @__PURE__ */ jsxs("div", { className: cx("lu-chips", className), role: "group", children: [
    label && /* @__PURE__ */ jsx("span", { className: "lu-chips__label", children: label }),
    allLabel && /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        className: cx("lu-pressable lu-chip", value.length === 0 && "lu-chip--on"),
        "aria-pressed": value.length === 0,
        onClick: () => onChange([]),
        children: allLabel
      }
    ),
    options.map((o) => /* @__PURE__ */ jsxs(
      "button",
      {
        type: "button",
        role: multiple ? "checkbox" : "radio",
        "aria-checked": on.has(o.value),
        title: o.title,
        className: cx("lu-pressable lu-chip", on.has(o.value) && "lu-chip--on", o.dim && !on.has(o.value) && "lu-chip--dim"),
        onClick: () => toggle(o.value),
        children: [
          /* @__PURE__ */ jsx("span", { className: "lu-chip__label", children: o.label }),
          o.count !== void 0 && /* @__PURE__ */ jsx("span", { className: "lu-chip__count", children: o.count })
        ]
      },
      o.value
    ))
  ] });
}
const SidePanel = ({
  title,
  subtitle,
  onClose,
  closeLabel = "Закрыть",
  media,
  footer,
  width = 380,
  className,
  style,
  children,
  onKeyDown,
  ...rest
}) => /* @__PURE__ */ jsxs(
  "aside",
  {
    className: cx("lu-side-panel", className),
    style: { ...style, ["--lu-side-width"]: typeof width === "number" ? `${width}px` : width },
    onKeyDown: (e) => {
      onKeyDown == null ? void 0 : onKeyDown(e);
      if (!e.defaultPrevented && e.key === "Escape" && onClose) {
        e.stopPropagation();
        onClose();
      }
    },
    ...rest,
    children: [
      /* @__PURE__ */ jsxs("header", { className: "lu-side-panel__head", children: [
        /* @__PURE__ */ jsxs("div", { className: "lu-side-panel__titles", children: [
          /* @__PURE__ */ jsx("div", { className: "lu-side-panel__title", children: title }),
          subtitle && /* @__PURE__ */ jsx("div", { className: "lu-side-panel__subtitle", children: subtitle })
        ] }),
        onClose && /* @__PURE__ */ jsx(IconButton, { "aria-label": closeLabel, onClick: onClose, children: /* @__PURE__ */ jsx(IconClose, {}) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "lu-side-panel__body", children: [
        media && /* @__PURE__ */ jsx("div", { className: "lu-side-panel__media", children: media }),
        children
      ] }),
      footer && /* @__PURE__ */ jsx("footer", { className: "lu-side-panel__foot", children: footer })
    ]
  }
);
const PropList = ({ items, labelWidth = "36%", className }) => /* @__PURE__ */ jsx("dl", { className: cx("lu-props", className), style: { ["--lu-props-label"]: labelWidth }, children: items.filter((x) => !!x).map((item, i) => /* @__PURE__ */ jsxs("div", { className: "lu-props__row", children: [
  /* @__PURE__ */ jsx("dt", { className: "lu-props__label", children: item.label }),
  /* @__PURE__ */ jsx("dd", { className: cx("lu-props__value", item.mono && "lu-props__value--mono"), children: item.value })
] }, i)) });
function Breakdown({ rows, selected = [], onPick, partLabel, className }) {
  const max = Math.max(1, ...rows.map((r) => r.count));
  return /* @__PURE__ */ jsx("div", { className: cx("lu-breakdown", className), role: onPick ? "group" : void 0, children: rows.map((r) => {
    const on = selected.includes(r.value);
    const body = /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("span", { className: "lu-breakdown__label", children: r.label }),
      /* @__PURE__ */ jsx("span", { className: "lu-breakdown__bar", "aria-hidden": "true", children: /* @__PURE__ */ jsx("span", { className: "lu-breakdown__fill", style: { width: `${100 * r.count / max}%` }, children: r.part !== void 0 && r.count > 0 && /* @__PURE__ */ jsx("span", { className: "lu-breakdown__part", style: { width: `${100 * r.part / r.count}%` } }) }) }),
      /* @__PURE__ */ jsxs("span", { className: "lu-breakdown__count", children: [
        r.part !== void 0 && /* @__PURE__ */ jsxs("span", { className: "lu-breakdown__part-count", children: [
          r.part,
          " / "
        ] }),
        r.count
      ] })
    ] });
    const title = r.part !== void 0 && partLabel ? `${partLabel}: ${r.part} из ${r.count}` : void 0;
    return onPick ? /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        "aria-pressed": on,
        title,
        className: cx("lu-pressable lu-breakdown__row", on && "lu-breakdown__row--on"),
        onClick: () => onPick(r.value),
        children: body
      },
      r.value
    ) : /* @__PURE__ */ jsx("div", { title, className: "lu-breakdown__row", children: body }, r.value);
  }) });
}
export {
  AimMark,
  Album,
  AppShell,
  Avatar,
  Block,
  Breakdown,
  Bubble,
  BubbleFrom,
  BubbleText,
  Bullet,
  Button,
  Calendar,
  Caption,
  Cell,
  ChatItem,
  Checkbox,
  Choices,
  Code,
  CodeBlock,
  Columns,
  CommandMenu,
  Composer,
  ComposerStrip,
  Corners,
  Counter,
  Counters,
  Crosshair,
  DaySeparator,
  Dialog,
  DiffCount,
  DiffView,
  Disclosure,
  Display,
  Editable,
  Emblem,
  Fab,
  Field,
  FileRow,
  FilterChips,
  Flyout,
  Form,
  Frame,
  FrameLines,
  GameLayer,
  Heading,
  Highlight,
  HudAnchor,
  HudPanel,
  IconArchive,
  IconArrowDown,
  IconArrowUp,
  IconAttach,
  IconBack,
  IconBell,
  IconBellOff,
  IconBrowser,
  IconBuilding,
  IconButton,
  IconCalendar,
  IconCap,
  IconChats,
  IconCheck,
  IconCheckFile,
  IconChecks,
  IconChevronDown,
  IconChevronRight,
  IconClearFormat,
  IconClock,
  IconClose,
  IconCode,
  IconContrast,
  IconCopy,
  IconDownload,
  IconEdit,
  IconExternal,
  IconEye,
  IconFile,
  IconFolder,
  IconForward,
  IconGamepad,
  IconHash,
  IconImage,
  IconInfo,
  IconKey,
  IconLink,
  IconList,
  IconLock,
  IconLogout,
  IconMaximize,
  IconMenu,
  IconMic,
  IconMinimize,
  IconMinus,
  IconMore,
  IconNews,
  IconPause,
  IconPin,
  IconPlay,
  IconPlus,
  IconPoll,
  IconQuote,
  IconRead,
  IconRefresh,
  IconReply,
  IconRestore,
  IconSearch,
  IconSend,
  IconServer,
  IconSettings,
  IconShare,
  IconShield,
  IconSignal,
  IconSmile,
  IconSparkle,
  IconSpoiler,
  IconStar,
  IconTimer,
  IconTodo,
  IconTranslate,
  IconTrash,
  IconTray,
  IconUnlock,
  IconUnpin,
  IconUnread,
  IconUpload,
  IconUser,
  IconUserMinus,
  IconUserPlus,
  IconUsers,
  IconVideo,
  IconWarning,
  Input,
  Kbd,
  KeyHint,
  Label,
  Lightbox,
  Line,
  Link,
  List,
  ListGroup,
  ListHeader,
  ListItem,
  Loader,
  LoadingScreen,
  MORPH_ICONS,
  Mark,
  MediaBox,
  Menu,
  MenuItem,
  MessageMeta,
  MessageRow,
  Meter,
  MorphIcon,
  Note,
  Page,
  PageGrid,
  Placeholder,
  Popover,
  Progress,
  PropList,
  Prose,
  PullToRefresh,
  Quote,
  RadialMenu,
  ReactionPicker,
  Reactions,
  Readout,
  Row,
  Screen,
  ScrollBlock,
  ScrollStack,
  Segmented,
  Select,
  ServiceMessage,
  SideLayout,
  SidePanel,
  Signal,
  SiteBar,
  Skeleton,
  Slider,
  SlotMarks,
  Spacer,
  SplitView,
  StatusBar,
  Stepper,
  Surface,
  Switch,
  Table,
  Tag,
  TagsInput,
  Text,
  Textarea,
  Tile,
  TileGrid,
  Title,
  Toast,
  ToastStack,
  Toolbar,
  TopBar,
  Tree,
  TreeItem,
  ValueBar,
  ValueField,
  Waveform,
  WindowBar,
  WorldMark,
  Zoomable,
  applyAutoDensity,
  applyDensity,
  applyLabels,
  applyTheme,
  cx,
  formatBytes,
  formatBytesOf,
  formatDuration,
  formatSpeed,
  initials,
  pingLevel,
  sortRows,
  useToasts
};
