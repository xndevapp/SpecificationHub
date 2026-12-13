import { CSSProperties, FC, HTMLAttributes, ReactNode } from 'react';
export interface TileGridProps<T> {
    items: T[];
    /** Ключ карточки (тот же, что `selectedKey`). */
    getKey: (item: T) => string;
    /** Содержимое ячейки — обычно `Tile`. `selected` — эта карточка выбрана. */
    renderTile: (item: T, selected: boolean) => ReactNode;
    /** Наименьшая ширина карточки, px: столбцов столько, сколько помещается (по умолчанию 180). */
    minTileWidth?: number;
    /** Высота карточки, px — одна на всю сетку, иначе не посчитать, что видно (по умолчанию 220). */
    tileHeight?: number;
    selectedKey?: string | null;
    /** Выбор карточки: щелчок, Enter или стрелки на клавиатуре. */
    onSelect?: (item: T) => void;
    /** Что показать, когда карточек нет. */
    empty?: ReactNode;
    /** Строк сверху и снизу за краем видимого (по умолчанию 3). */
    overscan?: number;
    'aria-label'?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * Сетка карточек в общих линиях (как `Choices`), с прокруткой внутри и виртуализацией: на странице только видимые строки
 * и несколько за краем, поэтому тысячи карточек не тормозят. Высота — по родителю (flex или своя `style.height`).
 * Клавиатура: стрелки — соседняя карточка (по строкам и столбцам), Home/End — первая и последняя.
 */
export declare function TileGrid<T>({ items, getKey, renderTile, minTileWidth, tileHeight, selectedKey, onSelect, empty, overscan, className, style, ...rest }: TileGridProps<T>): import("react").JSX.Element;
export interface TileProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
    /** Картинка-превью: вписывается целиком (object-fit: contain), грузится, когда видна. */
    image?: string | null;
    /** Вместо картинки (её нет или не загрузилась): значок, буквы типа. */
    placeholder?: ReactNode;
    title: ReactNode;
    /** Строка под названием мелким серым: тип, пак. */
    meta?: ReactNode;
    /** Метки внизу (обычно `Tag`). */
    tags?: ReactNode;
    /** Метка в углу картинки (обычно `Tag`): «В ПРОЕКТЕ». */
    badge?: ReactNode;
    selected?: boolean;
    /** Приглушить (не подходит под отбор, но показан). */
    dim?: boolean;
}
/**
 * Карточка для `TileGrid`: превью сверху на светлой панели, название моноширинным шрифтом в одну строку, строка
 * подробностей и метки. Выбранная — оранжевая линия по верхнему краю.
 */
export declare const Tile: FC<TileProps>;
export interface FilterChipOption<T extends string> {
    value: T;
    label: ReactNode;
    /** Сколько под этим отбором (число справа). */
    count?: number;
    /** Приглушить: под этот отбор при остальных фильтрах ничего не попадает. */
    dim?: boolean;
    title?: string;
}
export interface FilterChipsProps<T extends string> {
    options: FilterChipOption<T>[];
    /** Включённые значения. Пусто — фильтр не действует (показаны все). */
    value: T[];
    onChange: (value: T[]) => void;
    /** Можно включить несколько (по умолчанию да); иначе нажатие выбирает один, повторное — снимает. */
    multiple?: boolean;
    /** Подпись слева от чипов: «ПАК». */
    label?: ReactNode;
    /** Кнопка «все» в начале: снять отбор. Текст кнопки; без него кнопки нет. */
    allLabel?: ReactNode;
    className?: string;
}
/**
 * Фильтр-чипы: варианты отбора в строку с переносом, у каждого — число. Включённые залиты цветом линий, как в
 * `Choices`. Для каталогов: пак, тип, категория. role="checkbox" (несколько) или "radio" (один).
 */
export declare function FilterChips<T extends string>({ options, value, onChange, multiple, label, allLabel, className }: FilterChipsProps<T>): import("react").JSX.Element;
export interface SidePanelProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    title: ReactNode;
    /** Строка под заголовком: путь, тип. */
    subtitle?: ReactNode;
    /** Крестик в шапке; без обработчика крестика нет. */
    onClose?: () => void;
    closeLabel?: string;
    /** Над содержимым без полей: большое превью. */
    media?: ReactNode;
    /** Кнопки внизу панели. */
    footer?: ReactNode;
    /** Ширина, px или CSS (по умолчанию 380px). */
    width?: number | string;
    children?: ReactNode;
}
/**
 * Панель подробностей справа от списка или сетки: рамка из линий, шапка с названием и крестиком, большое превью,
 * содержимое прокручивается внутри, кнопки внизу на месте. Esc закрывает, если фокус внутри панели.
 * Высота — по родителю; в узком окне (до 720px) панель занимает всё окно поверх содержимого.
 */
export declare const SidePanel: FC<SidePanelProps>;
export interface PropItem {
    label: ReactNode;
    value: ReactNode;
    /** Значение моноширинным шрифтом с переносом в любом месте (пути, идентификаторы). */
    mono?: boolean;
}
export interface PropListProps {
    items: Array<PropItem | null | undefined | false>;
    /** Ширина колонки подписей (по умолчанию 36%). */
    labelWidth?: string;
    className?: string;
}
/**
 * Свойства «подпись — значение» строками через линии: подпись ЗАГЛАВНЫМИ слева, значение справа. Пустые пункты
 * (null, false) пропускаются — удобно для полей «если есть».
 */
export declare const PropList: FC<PropListProps>;
export interface BreakdownRow<T extends string> {
    value: T;
    label: ReactNode;
    /** Всего. Длина полосы — доля от наибольшего `count`. */
    count: number;
    /** Часть (оранжевая в начале полосы): «используется», «с превью». */
    part?: number;
}
export interface BreakdownProps<T extends string> {
    rows: BreakdownRow<T>[];
    /** Выбранные строки (метка слева). */
    selected?: T[];
    /** Нажатие на строку — отбор; без обработчика строки не нажимаются. */
    onPick?: (value: T) => void;
    /** Подпись части в подсказке: «используется». */
    partLabel?: string;
    className?: string;
}
/**
 * Разбивка по группам: строка — подпись, полоса из прямых (доля от наибольшей группы; оранжевая часть — `part`) и
 * число. Сводка каталога над списком: по пакам, категориям. С `onPick` строка — кнопка отбора.
 */
export declare function Breakdown<T extends string>({ rows, selected, onPick, partLabel, className }: BreakdownProps<T>): import("react").JSX.Element;
