import { FC } from 'react';
export interface CalendarProps {
    value: Date;
    onChange: (date: Date) => void;
    /** Раньше min и позже max выбрать нельзя. */
    min?: Date;
    max?: Date;
    /** Сегодня — число подчёркнуто. */
    today?: Date;
    /** Язык названий месяцев и дней недели. Неделя начинается с понедельника. */
    locale?: string;
    className?: string;
}
/**
 * Календарь на месяц: сетка из линий, 6 недель (дни соседних месяцев — бледнее), стрелки — соседний месяц.
 * Выбранный день залит, сегодняшний подчёркнут оранжевым.
 */
export declare const Calendar: FC<CalendarProps>;
