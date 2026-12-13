import { FC, HTMLAttributes, ReactNode } from 'react';
export interface ColumnsProps extends HTMLAttributes<HTMLDivElement> {
    /**
     * Колонки: число — столько равных, строка — свой `grid-template-columns` («2fr 1fr», «320px 1fr»).
     * По умолчанию две равные.
     */
    columns?: number | string;
    /** Колонки сверху по своему содержимому (по умолчанию) или одной высоты (`stretch`). */
    align?: 'start' | 'stretch';
    children?: ReactNode;
}
/**
 * Колонки блоков на экране компьютера: внутри `Page blocks` — блоки (`Block`) рядом, через отступ --lu-gutter.
 * В окне уже 720px колонки встают одна под другой.
 */
export declare const Columns: FC<ColumnsProps>;
/** Уровень связи 0…4 по пингу: до 50 мс — 4, до 100 — 3, до 180 — 2, больше — 1; нет пинга — 0. */
export declare function pingLevel(ping?: number | null): number;
export interface SignalProps {
    /** Пинг, мс: уровень считается сам (`pingLevel`). */
    ping?: number | null;
    /** Уровень 0…bars вместо пинга (качество связи из другого источника). */
    level?: number;
    /** Палочек: 3 или 4 (по умолчанию). */
    bars?: 3 | 4;
    /** Показать число «42 мс» справа. */
    showValue?: boolean;
    className?: string;
}
/**
 * Качество связи — палочки из прямых, от низкой к высокой. Горящие — цветом текста, одна палочка — цветом ошибки,
 * нет связи — все пустые. Для строки сервера, игрока в списке.
 */
export declare const Signal: FC<SignalProps>;
export interface WindowBarProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    /** Название окна (или значок и название). */
    title?: ReactNode;
    /** Слева от названия: значок, меню. */
    before?: ReactNode;
    /** Справа перед кнопками окна: свои кнопки (настройки, аккаунт). */
    after?: ReactNode;
    onMinimize?: () => void;
    /** «Развернуть» — только если передан. `maximized` меняет значок на «восстановить». */
    onMaximize?: () => void;
    maximized?: boolean;
    onClose?: () => void;
    /** Подписи кнопок (по умолчанию «Свернуть», «Развернуть»/«Восстановить», «Закрыть»). */
    minimizeLabel?: string;
    closeLabel?: string;
}
/**
 * Заголовок безрамочного окна (Wails, WebView2, Electron): за свободное место окно перетаскивается
 * (`--wails-draggable: drag`, `-webkit-app-region: drag`), кнопки и `after` — нет. Кнопки «свернуть», «развернуть»,
 * «закрыть» — квадраты из прямых; «закрыть» при наведении — цветом ошибки. Снизу — линия.
 */
export declare const WindowBar: FC<WindowBarProps>;
export interface StatusItem {
    /** Мелкая подпись перед значением: «сервер данных». */
    label?: ReactNode;
    value: ReactNode;
    /** accent — оранжевое (идёт работа), negative — ошибка, muted — неактивное. */
    tone?: 'accent' | 'negative' | 'muted';
    /** Квадратная точка перед значением цветом tone. */
    dot?: boolean;
    /** Подсказка при наведении. */
    title?: string;
}
export interface StatusBarProps extends HTMLAttributes<HTMLElement> {
    /** Ячейки слева, между ними вертикальные линии. */
    items?: StatusItem[];
    /** Справа: версия, кнопка. */
    after?: ReactNode;
}
/**
 * Строка состояния внизу окна: ячейки «подпись значение» через вертикальные линии, сверху — линия. Числа и
 * подписи мелкие моноширинные; фоновые процессы — `tone="accent"` с точкой.
 */
export declare const StatusBar: FC<StatusBarProps>;
export interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
    /** Сверху: `WindowBar`. */
    bar?: ReactNode;
    /** Снизу: `StatusBar`. */
    status?: ReactNode;
    children?: ReactNode;
}
/**
 * Каркас окна приложения во всю высоту окна: полоса окна сверху, тело с прокруткой, строка состояния снизу —
 * полосы на месте, прокручивается только тело. `Page` внутри тела заполняет его по высоте (как `Page fill`).
 */
export declare const AppShell: FC<AppShellProps>;
