import { MouseEvent, ReactNode } from 'react';
export interface ChoiceOption<T extends string | number> {
    value: T;
    label: ReactNode;
    /** Выбран (включён). */
    on?: boolean;
    /** Приглушён: выбрать можно, но сейчас не действует (очки ночного видения без шлема). */
    dim?: boolean;
    disabled?: boolean;
    /** Подсказка при наведении. */
    title?: string;
}
export interface ChoicesProps<T extends string | number> {
    options: ChoiceOption<T>[];
    /** Нажатие на вариант: один из многих или включить/выключить — решает приложение по `on`. */
    onPick: (value: T, event: MouseEvent<HTMLButtonElement>) => void;
    /** Столбцов в сетке (по умолчанию 3). */
    columns?: number;
    /** Атрибут data-call у кнопок — для проверок скриптом (`[data-call="body"][data-value="2"]`). */
    name?: string;
    'aria-label'?: string;
    /** Несколько вариантов могут быть включены сразу (role="checkbox"), иначе — один (role="radio"). */
    multiple?: boolean;
    className?: string;
}
/**
 * Сетка вариантов в общих линиях (как ячейки таблицы): выбранные залиты цветом линий.
 * Для длинных наборов, где `Segmented` не помещается: персонажи, расцветки, вещи по слотам.
 * Клавиатура: Tab — в сетку, стрелки — по сетке, пробел/Enter — выбрать.
 */
export declare function Choices<T extends string | number>({ options, onPick, columns, name, multiple, className, ...rest }: ChoicesProps<T>): import("react").JSX.Element;
