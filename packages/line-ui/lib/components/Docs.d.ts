import { ElementType, FC, HTMLAttributes, ReactNode } from 'react';
export interface ProseProps extends HTMLAttributes<HTMLDivElement> {
    /** Готовый HTML вместо children (уже безопасный: библиотека его не проверяет). */
    html?: string;
    /** Нажатие на картинку открывает её во весь экран (`Lightbox`). Картинка внутри ссылки остаётся ссылкой. */
    zoomImages?: boolean;
}
/**
 * Текст документа: оформляет обычные теги внутри — заголовки, списки, таблицы, цитаты, картинки, код. Для
 * Markdown и HTML, собранных не из компонентов библиотеки.
 *
 * Правки в тексте: `<ins>` и `<del>` — добавленное и удалённое; обёртка правки — класс `lu-change`
 * (нажимается), целый абзац или строка таблицы — ещё и `lu-change--add` / `lu-change--del`,
 * выбранная — `lu-change--active`.
 */
export declare const Prose: import("react").ForwardRefExoticComponent<ProseProps & import("react").RefAttributes<HTMLDivElement>>;
/** Код, путь, имя ветки внутри строки. */
export declare const Code: FC<HTMLAttributes<HTMLElement>>;
export interface HighlightProps {
    text: string;
    /** Что искали: совпадения (без учёта регистра) выделяются. */
    query: string;
}
/** Текст с выделенными совпадениями поиска. */
export declare const Highlight: FC<HighlightProps>;
export interface CodeBlockProps {
    code: string;
    /** Язык: подпись сверху, его же получает `highlight`. */
    lang?: string;
    /**
     * Подсветка: вернуть HTML (сразу или позже) с классами highlight.js (`hljs-keyword` и т. п.) — цвета в
     * библиотеке, сам разбор кода в приложении. Функция должна быть одной и той же между отрисовками.
     */
    highlight?: (code: string, lang?: string) => string | Promise<string>;
    /** Подпись сверху вместо названия языка; пустая строка — без подписи. */
    caption?: string;
    /** Готовый HTML этого же кода (например с пометками правок): виден, пока не пришла подсветка. */
    html?: string;
    className?: string;
}
/** Блок кода: язык и «копировать» сверху, длинные строки прокручиваются внутри. */
export declare const CodeBlock: FC<CodeBlockProps>;
export interface DiffViewProps {
    /** Изменения в виде, который даёт `git diff`: строки с «+», «-», «@@». Заголовок до первого «@@» не показывается. */
    patch: string;
    className?: string;
}
/** Изменения файла построчно: добавленные, удалённые, места в файле. */
export declare const DiffView: FC<DiffViewProps>;
export interface DiffCountProps {
    added: number;
    removed: number;
}
/** Сколько строк добавлено и удалено: «+12 −3». */
export declare const DiffCount: FC<DiffCountProps>;
export interface LightboxProps {
    open: boolean;
    onClose: () => void;
    /** Что смотрим: схема, картинка. */
    children?: ReactNode;
    'aria-label'?: string;
}
/**
 * Просмотр во весь экран: колесо и щипок приближают к точке под курсором, перетаскивание двигает,
 * двойной щелчок возвращает размер. Клавиши: «+», «−», «0», Esc.
 */
export declare const Lightbox: FC<LightboxProps>;
export interface ZoomableProps {
    /** Схема готовым HTML (SVG). */
    html: string;
    /** Что на рисунке — для экранного диктора. */
    label?: string;
    className?: string;
}
/** Схема в тексте: нажатие открывает её во весь экран (`Lightbox`). */
export declare const Zoomable: FC<ZoomableProps>;
export interface EditableProps extends Omit<HTMLAttributes<HTMLElement>, 'placeholder' | 'contentEditable'> {
    as?: ElementType;
    /** Можно ли править (по умолчанию да). */
    enabled?: boolean;
    /** Подсказка, пока пусто. */
    placeholder?: string;
}
/**
 * Текст, который правят прямо на странице: выглядит как обычный, в фокусе — оранжевая линия слева.
 * Содержимым владеет приложение через `ref` (`textContent`, `innerHTML`) — React его не трогает.
 */
export declare const Editable: import("react").ForwardRefExoticComponent<EditableProps & import("react").RefAttributes<HTMLElement>>;
export interface TagsInputProps {
    value: string[];
    onChange: (value: string[]) => void;
    placeholder?: string;
    /** Знак перед меткой — только на экране, в значение не входит: «#». */
    prefix?: string;
    'aria-label'?: string;
    className?: string;
}
/**
 * Ввод меток: Enter, запятая или уход из поля добавляют, Backspace в пустом поле убирает последнюю.
 * Повторы не добавляются.
 */
export declare const TagsInput: FC<TagsInputProps>;
