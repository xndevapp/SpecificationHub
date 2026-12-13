import { ReactNode } from 'react';
export interface SegmentedOption<T extends string> {
    value: T;
    label: ReactNode;
}
export interface SegmentedProps<T extends string> {
    value: T;
    options: SegmentedOption<T>[];
    onChange: (value: T) => void;
    /** Подпись группы для экранного диктора. */
    'aria-label'?: string;
    className?: string;
}
/**
 * Выбор одного из нескольких вариантов в рамке. Заливка выбранного переезжает на новый вариант.
 * Стрелки влево/вправо на клавиатуре — соседний вариант.
 */
export declare function Segmented<T extends string>({ value, options, onChange, className, ...rest }: SegmentedProps<T>): import("react").JSX.Element;
