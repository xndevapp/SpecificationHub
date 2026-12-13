import { ReactNode } from 'react';
export type SortDirection = 'asc' | 'desc';
export interface TableSort {
    key: string;
    direction: SortDirection;
}
export interface TableColumn<T> {
    key: string;
    title: ReactNode;
    /** Ширина: число — px, строка — любое значение для grid-template-columns ('2fr', 'minmax(120px, 1fr)'). По умолчанию 1fr. */
    width?: number | string;
    /** end — по правому краю (числа: пинг, игроки, размер). */
    align?: 'start' | 'end';
    /** Столбец можно сортировать нажатием на заголовок. */
    sortable?: boolean;
    /** Содержимое ячейки; по умолчанию — row[key]. */
    render?: (row: T) => ReactNode;
}
export interface TableProps<T> {
    columns: TableColumn<T>[];
    rows: T[];
    /** Ключ строки (id сервера). */
    rowKey: (row: T) => string;
    /** Сортировка показывается в заголовке; сами строки сортирует приложение (см. `sortRows`). */
    sort?: TableSort;
    onSortChange?: (sort: TableSort) => void;
    /** Выбранная строка (ключ). Метка выбранного — оранжевая линия слева, переезжает на новую строку. */
    selected?: string | null;
    onSelect?: (key: string, row: T) => void;
    /** Двойной щелчок или Enter по строке (например, «подключиться»). */
    onActivate?: (key: string, row: T) => void;
    /** Высота области строк; больше — прокрутка, заголовок остаётся на месте. */
    maxHeight?: number | string;
    /** Текст, когда строк нет. */
    empty?: ReactNode;
    'aria-label'?: string;
    className?: string;
}
/**
 * Таблица для компьютера (список серверов, файлов): столбцы, сортировка по заголовку, выбранная строка.
 * Строки — одна сетка столбцов, между ними линии. Клавиатура: Tab — в таблицу (на выбранную строку),
 * ↑/↓ — соседняя строка, Home/End — первая/последняя, Enter — `onActivate`.
 */
export declare function Table<T>({ columns, rows, rowKey, sort, onSortChange, selected, onSelect, onActivate, maxHeight, empty, className, ...rest }: TableProps<T>): import("react").JSX.Element;
/** Отсортировать строки по столбцу: числа — как числа, остальное — как строки (по-русски, без учёта регистра). */
export declare function sortRows<T>(rows: T[], sort: TableSort | undefined, value?: (row: T, key: string) => unknown): T[];
