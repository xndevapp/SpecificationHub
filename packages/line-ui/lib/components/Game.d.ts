import { FC, HTMLAttributes, ReactNode } from 'react';
export interface GameLayerProps extends HTMLAttributes<HTMLDivElement> {
    children?: ReactNode;
}
/**
 * Слой игры на весь экран: прозрачный фон у html, body и самого слоя, клики проходят сквозь пустые места.
 * Тема — тёмная, плотность — компьютер (их ставит приложение: `applyTheme('dark')`, `applyDensity('desktop')`).
 */
export declare const GameLayer: FC<GameLayerProps>;
export type HudPlace = 'top-left' | 'top' | 'top-right' | 'left' | 'center' | 'right' | 'bottom-left' | 'bottom' | 'bottom-right';
export interface HudAnchorProps extends HTMLAttributes<HTMLDivElement> {
    /** Где на экране: угол, край или центр (отступ от края — --lu-gutter). */
    place: HudPlace;
    /** Ловит мышь (меню, кнопки). По умолчанию HUD прозрачен для кликов. */
    interactive?: boolean;
    children?: ReactNode;
}
/** Место элемента HUD на экране. */
export declare const HudAnchor: FC<HudAnchorProps>;
export interface HudPanelProps extends HTMLAttributes<HTMLDivElement> {
    /** Рамка из линий (по умолчанию есть). */
    framed?: boolean;
    /** Плотнее фон — для меню, где много текста. */
    solid?: boolean;
    children?: ReactNode;
}
/** Полупрозрачная тёмная панель HUD: текст читается на любой сцене. */
export declare const HudPanel: FC<HudPanelProps>;
export interface ValueBarProps {
    /** Подпись слева (ЗДОРОВЬЕ, ТОПЛИВО) или значок. */
    label?: ReactNode;
    value: number;
    max?: number;
    /** Как показать число справа; по умолчанию — округлённое значение. `false` — без числа. */
    valueText?: ReactNode | false;
    /** Доля, ниже которой полоса оранжевая (по умолчанию 0,5) и цветом ошибки (0,25). */
    warnAt?: number;
    dangerAt?: number;
    /** Ширина полосы, px (по умолчанию тянется). */
    width?: number;
    className?: string;
}
/**
 * Полоса значения HUD: подпись | полоса | число. Полоса цветом текста, при малом значении — оранжевая,
 * при очень малом — цветом ошибки. Значение меняется сразу, без перехода (каждый кадр перехода — перерисовка страницы).
 */
export declare const ValueBar: FC<ValueBarProps>;
export interface ReadoutProps {
    value: ReactNode;
    /** Подпись под числом: КМ/Ч, ПЕРЕДАЧА, ОБ/МИН. */
    label?: ReactNode;
    /** Мелко после числа: «/ 3 МАГ.». */
    suffix?: ReactNode;
    size?: 's' | 'm' | 'l';
    /** Сколько знаков держать местом (чтобы соседи не прыгали): 3 — «184». */
    digits?: number;
    /** accent — оранжевое (пусто, перегрев), danger — цветом ошибки. */
    tone?: 'default' | 'accent' | 'danger';
    align?: 'start' | 'end';
    className?: string;
}
/** Крупное число с подписью: скорость, передача, обороты, патроны. Цифры моноширинные — число не дёргается. */
export declare const Readout: FC<ReadoutProps>;
export interface CounterItem {
    label: ReactNode;
    value: ReactNode;
    key?: string;
}
/** Счётчики в строку через вертикальные линии: «УБИЙСТВ 3 | СМЕРТЕЙ 1 | ИГРОКОВ 2». */
export declare const Counters: FC<{
    items: CounterItem[];
    className?: string;
}>;
export interface SlotMark {
    label: ReactNode;
    /** mine — моё место (оранжевое), taken — занято другим, free — свободно. */
    state?: 'mine' | 'taken' | 'free';
    /** Клавиша места (1–8). */
    hotkey?: ReactNode;
    key?: string;
}
/** Метки мест (места в машине, слоты): клавиша и название; моё — оранжевое, занятое — приглушено. */
export declare const SlotMarks: FC<{
    items: SlotMark[];
    className?: string;
}>;
/** Клавиша: E, F3, ЛКМ — в квадрате из линий. */
export declare const Kbd: FC<HTMLAttributes<HTMLElement>>;
export interface KeyHintProps {
    keys: ReactNode | ReactNode[];
    children?: ReactNode;
    className?: string;
}
/** Подсказка: клавиша(и) и действие — «[E] сесть», «[W] газ». */
export declare const KeyHint: FC<KeyHintProps>;
export type CrosshairShape = 'plus' | 'x' | 'ring' | 'brackets';
export interface CrosshairProps {
    /** Форма: `plus` — четыре черты крестом, `x` — косым крестом, `ring` — крест в кольце из коротких штрихов,
     *  `brackets` — две скобки по бокам. */
    shape?: CrosshairShape;
    /** Сторона квадрата, в который вписана форма при `scale` 1, px. */
    size?: number;
    /** Масштаб формы (разброс оружия: больше — шире). Точка от него не зависит. */
    scale?: number;
    /** Черты формы и точка в центре; `dotScale` — размер точки (1 — своя для формы). */
    cross?: boolean;
    dot?: boolean;
    dotScale?: number;
    /** Цвет (CSS); по умолчанию цвет текста. */
    color?: string;
    /** Тёмный край в 1 px — чтобы прицел читался на светлой сцене. */
    edge?: boolean;
    /** Прозрачность всего прицела, 0–1. */
    opacity?: number;
    className?: string;
}
/**
 * Прицел в центре экрана, вписанный в квадрат `size` × `scale`: форма из прямых черт и квадратная точка. Значения
 * меняются сразу, без переходов (каждый кадр перехода — перерисовка страницы). Ставится прямо в `GameLayer`.
 */
export declare const Crosshair: FC<CrosshairProps>;
export interface WorldMarkProps {
    /** Клавиша действия, например «E». Без неё и без `action` — одна точка. */
    keys?: ReactNode;
    /** Короткое действие: «Открыть», «Взять». */
    action?: ReactNode;
    /** Объект виден, но действовать нельзя (далеко, заперто): точка приглушена, без клавиши. */
    dim?: boolean;
    className?: string;
}
/**
 * Метка объекта в мире: квадратная точка на объекте, справа от неё клавиша и действие — «■ [E] Открыть». Ставит её
 * игра (каждый кадр в точку объекта на экране); опорная точка — центр `.lu-worldmark__dot`. Без анимаций.
 */
export declare const WorldMark: FC<WorldMarkProps>;
export interface AimMarkProps {
    /** Стрелка у края экрана вместо кольца: точка за краем; смотрит вправо, поворачивает тот, кто её ставит. */
    edge?: boolean;
    /** Цвет линии (CSS); край — тёмный. */
    color?: string;
    /** Радиус кольца, px. */
    radius?: number;
    className?: string;
}
/**
 * Метка точки, куда направлен ствол, когда она не под прицелом: кольцо из 24 прямых отрезков с тёмным краем, или
 * стрелка-треугольник у края экрана (`edge`). Центр рисунка — сама точка (опорная для игры). Без анимаций: появление
 * и прозрачность задаёт игра.
 */
export declare const AimMark: FC<AimMarkProps>;
export interface RadialSector {
    key: string;
    /** Подпись (показывается в центре у выбранного). */
    label?: ReactNode;
    /** Картинка-значок (белая на прозрачном): URL или data:. */
    icon?: string;
    /** Масштаб значка (1 — по умолчанию). */
    iconScale?: number;
    /** Доля круга относительно других секторов (1 — по умолчанию): шире — больше. */
    weight?: number;
    /** Второй круг у этого сектора (варианты: какой из пистолетов): делит дугу сектора снаружи. */
    sub?: {
        key: string;
        icon?: string;
        selected?: boolean;
    }[];
}
export interface RadialMenuProps {
    sectors: RadialSector[];
    /** Ключ выбранного сектора: оранжевая заливка и линия. */
    selected?: string;
    /** Внешний радиус круга, px. */
    radius?: number;
    /** Что в середине (по умолчанию — подпись выбранного). */
    center?: ReactNode;
    className?: string;
}
/**
 * Круговое меню (выбор оружия и предметов): сектора поровну по кругу, первый сверху, по часовой стрелке; значок в
 * середине сектора. Выбранный — оранжевая заливка и линия; у сектора с `sub` снаружи второй круг из его вариантов.
 * Выбор ведёт игра (колесо мыши, стик) — меню мышь не ловит. Без анимаций.
 */
export declare const RadialMenu: FC<RadialMenuProps>;
export interface LoadingScreenProps {
    /** Заголовок крупным квадратным шрифтом. */
    title?: ReactNode;
    /** Что сейчас грузится: «Загрузка карты…». */
    status?: ReactNode;
    className?: string;
}
/**
 * Экран загрузки во всё окно: сплошной фон, заголовок, `Loader` и строка состояния под ним, по центру. Для
 * игры (между картами) и приложений; не прозрачен.
 */
export declare const LoadingScreen: FC<LoadingScreenProps>;
