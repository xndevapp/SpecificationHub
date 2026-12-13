import { FC, ReactNode } from 'react';
export interface SelectOption {
    value: string;
    label: string;
}
export interface SelectProps {
    options: SelectOption[];
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    /** Поиск по списку: поле ввода над вариантами. */
    searchable?: boolean;
    /** Крестик «очистить» у выбранного значения. */
    clearable?: boolean;
    /** Список ещё загружается. */
    loading?: boolean;
    disabled?: boolean;
    /** Текст, когда по поиску ничего нет. */
    emptyText?: ReactNode;
    'aria-label'?: string;
    className?: string;
}
/**
 * Выбор из списка: кнопка в рамке, под ней — список (с поиском, если searchable).
 * Клавиатура: стрелки — по списку, Enter — выбрать, Esc — закрыть. Закрывается и нажатием вне списка.
 */
export declare const Select: FC<SelectProps>;
