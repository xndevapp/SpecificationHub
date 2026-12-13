import { FC } from 'react';
export interface StepperProps {
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
    /** Подпись для экранного диктора (aria-label всего элемента). */
    label?: string;
    disabled?: boolean;
    className?: string;
}
/**
 * Число с кнопками «−» и «+» в рамке из линий. Стрелки вверх/вниз (и Home/End) на клавиатуре
 * тоже меняют значение. Для экранного диктора — role="spinbutton".
 */
export declare const Stepper: FC<StepperProps>;
