import { AnchorHTMLAttributes, FC, FormHTMLAttributes, HTMLAttributes, MouseEvent, ReactNode } from 'react';
export interface RowProps extends HTMLAttributes<HTMLDivElement> {
    /** Прижать к краю: `end` — вправо, `between` — по краям. */
    justify?: 'start' | 'center' | 'end' | 'between';
    /** По нижнему краю (поля формы и кнопка рядом) вместо середины. */
    align?: 'center' | 'end' | 'start';
    /** Не переносить на следующую строку. */
    nowrap?: boolean;
    children?: ReactNode;
}
/** Элементы в ряд через 8px: кнопки, метки, поля. Не помещаются — переносятся. */
export declare const Row: FC<RowProps>;
/** Пустое место в `Row`: всё, что после него, — у правого края. */
export declare const Spacer: FC;
/** Форма: поля, заметка и кнопки друг под другом через 12px. Enter в поле отправляет. */
export declare const Form: FC<FormHTMLAttributes<HTMLFormElement>>;
export interface SiteLink {
    label: ReactNode;
    href: string;
    /** Открытый раздел. */
    active?: boolean;
    /** Свой переход (маршрутизатор приложения): отменяет обычный через `event.preventDefault()`. */
    onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}
export interface SiteBarProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    /** Открыть боковое меню (`SideLayout open`): кнопка «меню» — только на узком экране, где оно спрятано. */
    onMenu?: () => void;
    /** Слева от названия. */
    before?: ReactNode;
    /** Название сайта — обычно ссылка на главную. */
    brand: ReactNode;
    links?: SiteLink[];
    /** Справа: вход, тема. */
    after?: ReactNode;
}
/**
 * Шапка сайта: название, разделы, кнопки справа. Разделы — ячейки между линиями; метка открытого —
 * оранжевая линия снизу, переезжает на новый. На узком экране разделы встают второй строкой.
 * Ставится в `Page header` (с `sticky` — всегда видна).
 */
export declare const SiteBar: FC<SiteBarProps>;
export interface SideLayoutProps extends HTMLAttributes<HTMLDivElement> {
    /** Боковое меню: дерево. */
    side: ReactNode;
    /** Над деревом, не прокручивается вместе с ним: выбор раздела, поиск. */
    sideTop?: ReactNode;
    /** Заголовок меню (на узком экране — с крестиком). */
    sideTitle?: ReactNode;
    /** Открыто ли меню на узком экране — там оно поверх страницы. */
    open?: boolean;
    onClose?: () => void;
    children?: ReactNode;
}
/**
 * Меню слева и страница справа. На широком экране меню закреплено под шапкой (`SiteBar` в `Page sticky`),
 * своей полосы прокрутки у него нет: колесо мыши двигает и страницу, и меню, меню доходит до своего края и
 * стоит. Место в меню не сбрасывается при смене страницы. На узком экране меню открывается поверх (`open`).
 */
export declare const SideLayout: FC<SideLayoutProps>;
export interface TreeProps {
    children?: ReactNode;
    className?: string;
    'aria-label'?: string;
}
/**
 * Дерево разделов: плотные строки без линий между ними, вложенные — правее, со стрелкой «раскрыть».
 * Метка открытой строки — оранжевая линия слева, переезжает на новую. Строки — `TreeItem` подряд,
 * вложенность задаёт `depth`.
 */
export declare const Tree: FC<TreeProps>;
export interface TreeItemProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    /** Вложенность, с нуля. */
    depth?: number;
    /** Раскрыта ли ветка; без `onToggle` стрелки нет. */
    open?: boolean;
    onToggle?: () => void;
    active?: boolean;
    /** Раздел без своей страницы — приглушённым цветом. */
    muted?: boolean;
    /** Перед названием: `Mark`. */
    before?: ReactNode;
    /** Справа: метки, число. */
    after?: ReactNode;
    children?: ReactNode;
}
/** Строка дерева: стрелка раскрывает ветку, остальное — ссылка. */
export declare const TreeItem: FC<TreeItemProps>;
export type MarkShape = 'empty' | 'dot' | 'half' | 'slash' | 'cross' | 'full';
export interface MarkProps {
    /** Состояние — формой, а не только цветом: пустой, с точкой, наполовину, перечёркнут раз и дважды, залит. */
    shape: MarkShape;
    accent?: boolean;
    /** Приглушённый (устаревшее). */
    muted?: boolean;
    /** Подпись для экранного диктора; без неё метка — украшение. */
    label?: string;
    className?: string;
}
/** Квадратик-метка состояния 10×10: различается формой, поэтому понятен и без цвета. */
export declare const Mark: FC<MarkProps>;
export interface DisclosureProps {
    title: ReactNode;
    /** Перед названием: метка. */
    before?: ReactNode;
    /** После названия: числа, пояснение. */
    meta?: ReactNode;
    /** Кнопки справа — нажимаются отдельно от раскрытия. */
    action?: ReactNode;
    open: boolean;
    onToggle: () => void;
    children?: ReactNode;
    className?: string;
}
/**
 * Строка, под которой раскрывается содержимое (файл и его изменения). В отличие от `ListGroup`,
 * справа могут стоять свои кнопки.
 */
export declare const Disclosure: FC<DisclosureProps>;
export interface FlyoutProps extends HTMLAttributes<HTMLDivElement> {
    open: boolean;
    onClose: () => void;
    /** Элемент, у которого стоит окошко: спрашивается заново при каждом пересчёте места. */
    anchor: () => Element | null | undefined;
    /** Нажатие по этим элементам окошко не закрывает (другая правка в тексте откроет его у себя). */
    keepOpen?: (target: Element) => boolean;
    children?: ReactNode;
}
/**
 * Окошко у любого элемента страницы (правка в тексте, слово): под ним, а если снизу нет места — над ним.
 * Держится за элемент при прокрутке. Закрывается нажатием мимо и Esc. В отличие от `Popover`, кнопка
 * рядом не нужна; в отличие от `Menu` — внутри что угодно и остальная страница доступна.
 */
export declare const Flyout: FC<FlyoutProps>;
export interface CommandItem {
    key: string;
    label: ReactNode;
    /** Слева: значок или короткая подпись («H2»). */
    icon?: ReactNode;
}
export interface CommandMenuProps {
    open: boolean;
    /** Точка под курсором ввода, координаты окна. */
    at: {
        x: number;
        y: number;
    };
    items: CommandItem[];
    /** Подсвеченный пункт: стрелки и Enter обрабатывает само поле ввода — фокус остаётся в нём. */
    active: number;
    onSelect: (index: number) => void;
    'aria-label'?: string;
}
/** Меню команд у курсора ввода (набрали «/»): фокус не забирает, нажатие мышью — выбор. */
export declare const CommandMenu: FC<CommandMenuProps>;
