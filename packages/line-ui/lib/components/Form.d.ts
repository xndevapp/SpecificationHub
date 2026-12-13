import { AnchorHTMLAttributes, CSSProperties, FC, InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react';
export interface FieldProps {
    /** Подпись над полем (мелкими заглавными). */
    label?: ReactNode;
    /** Пояснение под полем. */
    caption?: ReactNode;
    /**
     * Ошибка: текст под полем цветом ошибки вместо пояснения, линия поля внутри — тем же цветом
     * (Input и Textarea внутри Field — сами по себе, без `invalid`).
     */
    error?: ReactNode;
    children?: ReactNode;
    className?: string;
}
/** Поле формы: подпись, элемент, пояснение или ошибка. */
export declare const Field: FC<FieldProps>;
export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    /** Значение неверно: линия снизу цветом ошибки, aria-invalid. Внутри `Field error` — само. */
    invalid?: boolean;
}
/**
 * Текстовое поле: только линия снизу. Шрифт 16px — иначе iOS увеличивает страницу при вводе.
 */
export declare const Input: import("react").ForwardRefExoticComponent<InputProps & import("react").RefAttributes<HTMLInputElement>>;
export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    /** Моноширинный шрифт: ключи, коды, конфигурация. */
    mono?: boolean;
}
/** Многострочное поле: как Input — только линия снизу, 16px. Высота — по rows. */
export declare const Textarea: import("react").ForwardRefExoticComponent<TextareaProps & import("react").RefAttributes<HTMLTextAreaElement>>;
export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    /** Значок «откроется на другом сайте». */
    external?: boolean;
}
/** Ссылка в тексте: подчёркнута. Для другого сайта — со значком. */
export declare const Link: FC<LinkProps>;
export interface SkeletonProps {
    width?: CSSProperties['width'];
    height?: CSSProperties['height'];
    className?: string;
}
/** Заглушка на месте загружаемого: светлый прямоугольник. */
export declare const Skeleton: FC<SkeletonProps>;
