import { FC, InputHTMLAttributes, ReactNode } from 'react';
export interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'type'> {
    /** Подпись слева (ЗАГЛАВНЫМИ мелким шрифтом); без неё — только полоса. */
    label?: ReactNode;
    /** Значение справа, как его показать («+12 %», «180°»). */
    valueText?: ReactNode;
    value: number;
    min?: number;
    max?: number;
    step?: number;
    /** Каждое движение бегунка. */
    onChange: (value: number) => void;
    /** Бегунок отпустили (или изменили с клавиатуры) — например, сохранить. */
    onCommit?: (value: number) => void;
}
/**
 * Ползунок: тонкая линия, пройденная часть — оранжевая, бегунок — квадрат. Мышь, колесо нет (чтобы
 * не менять значение при прокрутке), клавиатура — стрелки, PageUp/PageDown, Home/End (как у input range).
 */
export declare const Slider: FC<SliderProps>;
