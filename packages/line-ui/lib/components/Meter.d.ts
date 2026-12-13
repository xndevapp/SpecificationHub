import { FC } from 'react';
export interface MeterProps {
    /** Доля от 0 до 1 (значения за краями прижимаются). */
    value: number;
    /** accent — тревожное значение (например, диск почти заполнен). */
    tone?: 'default' | 'accent';
    /** Подпись для экранного диктора: «Диск /: занято 76%». */
    label: string;
    className?: string;
}
/** Заполненность: линия во всю ширину, занятая часть — толще и темнее. */
export declare const Meter: FC<MeterProps>;
