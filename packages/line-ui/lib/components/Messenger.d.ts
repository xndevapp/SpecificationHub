import { ButtonHTMLAttributes, CSSProperties, FC, HTMLAttributes, ReactNode } from 'react';
export interface SplitViewProps extends HTMLAttributes<HTMLDivElement> {
    /** Левая колонка (списки). */
    side: ReactNode;
    /** Правая колонка (содержимое). */
    main: ReactNode;
    /**
     * Какая колонка видна на узком экране (до 900px показывается одна): `side` или `main`.
     * На широком видны обе.
     */
    focus?: 'side' | 'main';
}
/**
 * Две колонки во всю высоту окна: список слева, содержимое справа, между ними — отступ --lu-gutter.
 * На узком экране (телефон) видна одна колонка — та, что в `focus`; переходов-выездов нет.
 */
export declare const SplitView: FC<SplitViewProps>;
export interface ScreenProps extends HTMLAttributes<HTMLDivElement> {
    /** Шапка — обычно `TopBar`: отдельный блок в своей рамке. */
    header?: ReactNode;
    /** Блок под шапкой через отступ (поиск) — своя рамка. */
    bar?: ReactNode;
    /** Нижний блок (поле ввода): стоит у нижнего края экрана. */
    footer?: ReactNode;
    /** Отступ от системных зон телефона (вырез, полоса «домой»). */
    safeArea?: boolean;
    children?: ReactNode;
}
/**
 * Экран ровно во всю высоту окна: шапка вверху, блоки (`Block`, `ScrollBlock`) через отступ, `footer`
 * внизу. Длинное содержимое прокручивается внутри своего `ScrollBlock`, шапка и нижний блок на месте.
 * Рамки облегают содержимое: короткий список — короткая рамка, линий до низа экрана нет.
 */
export declare const Screen: FC<ScreenProps>;
export interface ScrollBlockProps extends HTMLAttributes<HTMLDivElement> {
    /** Прижат к низу экрана (переписка: новые сообщения внизу, над полем ввода). */
    bottom?: boolean;
    /** Занимает всю свободную высоту, даже когда содержимого мало. */
    grow?: boolean;
    /** Свойства прокручиваемой части (ref передаётся через `ref` самого блока). */
    bodyClassName?: string;
    bodyStyle?: CSSProperties;
    children?: ReactNode;
}
/**
 * Блок экрана с прокруткой внутри: рамка облегает содержимое, пока оно помещается, и упирается
 * в свободную высоту экрана, когда нет. `ref` — прокручиваемый элемент.
 */
export declare const ScrollBlock: import("react").ForwardRefExoticComponent<ScrollBlockProps & import("react").RefAttributes<HTMLDivElement>>;
export interface ScrollStackProps extends HTMLAttributes<HTMLDivElement> {
    children?: ReactNode;
}
/**
 * Несколько отдельных блоков (`Block`), которые прокручиваются вместе между шапкой и нижним блоком
 * экрана: страница сведений, настройки. Между блоками — тот же отступ, что и на экране; рамки
 * облегают содержимое. `ref` — прокручиваемый элемент.
 */
export declare const ScrollStack: import("react").ForwardRefExoticComponent<ScrollStackProps & import("react").RefAttributes<HTMLDivElement>>;
export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
    /** Имя: из него — две буквы, пока нет фото. */
    title?: string;
    /** Адрес фото. */
    src?: string;
    /** Сторона квадрата, px. */
    size?: number;
    /** Метка в правом нижнем углу (сервис: «T», «VK»). */
    badge?: ReactNode;
    /** В сети — оранжевый квадратик в правом верхнем углу. */
    online?: boolean;
}
export declare function initials(title?: string): string;
/** Аватар — квадрат: фото или две буквы имени на светлой панели в рамке. */
export declare const Avatar: FC<AvatarProps>;
export interface CounterProps extends HTMLAttributes<HTMLSpanElement> {
    /** Число; без него (или 0) — квадратная точка «помечено». */
    value?: number;
    /** Без звука — серый, а не оранжевый. */
    muted?: boolean;
    /** Больше этого — «999+». */
    max?: number;
}
/** Счётчик непрочитанного: число в залитом квадрате (оранжевом или сером), без числа — точка. */
export declare const Counter: FC<CounterProps>;
export interface ChatItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'title'> {
    avatar?: ReactNode;
    title: ReactNode;
    /** Значки после названия (без звука, проверенный). */
    titleAfter?: ReactNode;
    /** Время последнего сообщения. */
    date?: ReactNode;
    /** Последнее сообщение, «печатает…», черновик. */
    preview?: ReactNode;
    /** Справа под временем: счётчик или значок закрепа. */
    after?: ReactNode;
    /** Открытый чат — метка списка (`List`) переезжает на него. */
    active?: boolean;
}
/**
 * Строка чата для `List`: аватар, название и время, ниже — последнее сообщение и счётчик.
 * Линия снизу общая с соседней строкой.
 */
export declare const ChatItem: import("react").ForwardRefExoticComponent<ChatItemProps & import("react").RefAttributes<HTMLButtonElement>>;
/** Дата между днями переписки: подпись ЗАГЛАВНЫМИ в рамке, по сторонам — линии. */
export declare const DaySeparator: FC<HTMLAttributes<HTMLDivElement>>;
/** Служебное сообщение (закрепил, добавил участника) — мелкий текст по центру. */
export declare const ServiceMessage: FC<HTMLAttributes<HTMLDivElement>>;
export interface MessageRowProps extends HTMLAttributes<HTMLDivElement> {
    /** Своё сообщение — справа. */
    out?: boolean;
    /** Слева от пузыря (аватар в группе); `true` — пустое место той же ширины. */
    avatar?: ReactNode;
    /** Первое в группе подряд идущих от одного автора — больше отступ сверху. */
    first?: boolean;
}
/** Строка переписки: (аватар) и пузырь, свои — у правого края. */
export declare const MessageRow: import("react").ForwardRefExoticComponent<MessageRowProps & import("react").RefAttributes<HTMLDivElement>>;
export interface BubbleProps extends HTMLAttributes<HTMLDivElement> {
    out?: boolean;
    /** Без рамки и фона: стикер, кружок, крупные эмодзи. */
    bare?: boolean;
    /** Только фото и видео без подписи — без полей, время поверх. */
    media?: boolean;
    /** Подсветить (переход к сообщению). */
    flash?: boolean;
    /** Выбрано (выбор нескольких сообщений). */
    selected?: boolean;
}
/**
 * Пузырь сообщения — светлая панель в рамке из линий; у своего справа оранжевая толстая линия.
 * Внутри — `BubbleText`, вложения, `MessageMeta`.
 */
export declare const Bubble: import("react").ForwardRefExoticComponent<BubbleProps & import("react").RefAttributes<HTMLDivElement>>;
/** Имя автора над текстом (группы). */
export declare const BubbleFrom: FC<HTMLAttributes<HTMLDivElement>>;
export interface BubbleTextProps extends HTMLAttributes<HTMLDivElement> {
    /** Место справа в последней строке под время (`MessageMeta`), px. */
    metaWidth?: number;
}
/** Текст сообщения: переносы сохраняются, в последней строке оставлено место под время. */
export declare const BubbleText: FC<BubbleTextProps>;
export interface MessageMetaProps extends HTMLAttributes<HTMLSpanElement> {
    time: ReactNode;
    edited?: boolean;
    /** Своё: отправлено (одна галочка) или прочитано (две). */
    status?: 'sent' | 'read' | string;
    /** Перед временем: значки (исчезнет через…, эффект). */
    before?: ReactNode;
    /** Поверх фото. */
    overlay?: boolean;
}
/** Время, «изм.» и галочки — в правом нижнем углу пузыря. */
export declare const MessageMeta: FC<MessageMetaProps>;
export interface QuoteProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    /** Чьё сообщение. */
    title?: ReactNode;
    /** Текст одной строкой. */
    text?: ReactNode;
    /** Нажимается (переход к сообщению). */
    onClick?: () => void;
}
/** Цитата в пузыре и над полем ввода (ответ, пересылка): оранжевая линия слева, автор и текст. */
export declare const Quote: FC<QuoteProps>;
export interface ReactionChip {
    key: string;
    emoji: ReactNode;
    count: number;
    mine?: boolean;
}
export interface ReactionsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onToggle'> {
    items: ReactionChip[];
    onToggle?: (key: string) => void;
}
/** Реакции под сообщением: эмодзи и число в рамке; моя — оранжевая рамка. */
export declare const Reactions: FC<ReactionsProps>;
export interface ReactionPickerProps {
    /** Доступные реакции: ключ и сама реакция (эмодзи или картинка). */
    items: {
        key: string;
        emoji: ReactNode;
        mine?: boolean;
        title?: string;
    }[];
    onPick: (key: string) => void;
    /** Столбцов в сетке (по умолчанию 8). */
    columns?: number;
    className?: string;
}
/** Выбор реакции в меню сообщения: сетка, своя реакция залита акцентом (повторное нажатие — снять). */
export declare const ReactionPicker: FC<ReactionPickerProps>;
export interface MediaBoxProps extends HTMLAttributes<HTMLDivElement> {
    /** Ширина и высота оригинала — для пропорций до загрузки. */
    ratio?: [number, number];
    /** Нажимается (открыть во весь экран). */
    pressable?: boolean;
}
/** Место под фото или видео: пропорции оригинала, пока грузится — серая заглушка. */
export declare const MediaBox: import("react").ForwardRefExoticComponent<MediaBoxProps & import("react").RefAttributes<HTMLDivElement>>;
/** Альбом: фото и видео сеткой, между ними — тонкие промежутки. */
export declare const Album: FC<HTMLAttributes<HTMLDivElement> & {
    count: number;
}>;
export interface FileRowProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'title'> {
    /** Расширение в квадрате слева. */
    ext?: string;
    title: ReactNode;
    subtitle?: ReactNode;
    busy?: boolean;
}
/** Файл в сообщении: квадрат с расширением, имя и размер. */
export declare const FileRow: FC<FileRowProps>;
export interface WaveformProps extends HTMLAttributes<HTMLDivElement> {
    /** Высоты столбиков 0…1. */
    bars: number[];
    /** Сыграно, 0…1: столбики до этой доли — оранжевые. */
    progress?: number;
}
/** Волна голосового: столбики-прямоугольники, сыгранная часть оранжевая. */
export declare const Waveform: import("react").ForwardRefExoticComponent<WaveformProps & import("react").RefAttributes<HTMLDivElement>>;
export interface ComposerProps extends HTMLAttributes<HTMLDivElement> {
    /** Слева от поля (прикрепить). */
    before?: ReactNode;
    /** Справа от поля (эмодзи, голосовое, отправить). */
    after?: ReactNode;
    /** Над полем (ответ, вложения) — ячейки через линию. */
    top?: ReactNode;
    children?: ReactNode;
}
/**
 * Нижняя панель переписки — как `TopBar`, только снизу: кнопки слева | поле | кнопки справа,
 * между ними вертикальные линии; над ней — необязательные строки (`top`).
 */
export declare const Composer: FC<ComposerProps>;
/** Строка над полем ввода (ответ на сообщение, правка, вложения): линия снизу. */
export declare const ComposerStrip: FC<HTMLAttributes<HTMLDivElement>>;
