import { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
export interface ButtonProps extends ButtonHTMLAttributes<HTMLElement> {
    /** primary — залитая, outline — в рамке, text — текст с линией снизу. */
    mode?: 'primary' | 'outline' | 'text';
    size?: 'm' | 's';
    /** Опасное действие (удалить): заливка или текст — красным. */
    danger?: boolean;
    stretched?: boolean;
    loading?: boolean;
    /**
     * Текст вместо подписи, пока идёт `loading` (например, «Подтвердите Face ID»): кнопка остаётся
     * читаемой, а загрузка бежит линией по нижнему краю.
     */
    loadingLabel?: ReactNode;
    before?: ReactNode;
    after?: ReactNode;
    /** Кнопка-ссылка: отрисуется как <a>. */
    href?: string;
    target?: AnchorHTMLAttributes<HTMLAnchorElement>['target'];
    rel?: string;
}
export declare const Button: import("react").ForwardRefExoticComponent<ButtonProps & import("react").RefAttributes<HTMLElement>>;
export interface IconButtonProps extends ButtonHTMLAttributes<HTMLElement> {
    /** Обязательная подпись: у кнопки нет текста (её же показывает подсказка при наведении). */
    'aria-label': string;
    /** Квадрат 36×36 в рамке на светлой панели (стрелки «назад / вперёд» и т. п.). */
    framed?: boolean;
    /** Кнопка-ссылка: отрисуется как <a>. */
    href?: string;
    target?: AnchorHTMLAttributes<HTMLAnchorElement>['target'];
    rel?: string;
}
/** Кнопка-значок: 44×44 без рамки или 36×36 в рамке. С href — ссылка. */
export declare const IconButton: import("react").ForwardRefExoticComponent<IconButtonProps & import("react").RefAttributes<HTMLElement>>;
export interface FabProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    'aria-label': string;
}
/** Квадратная оранжевая кнопка действия со срезанным углом (например, «добавить»). */
export declare const Fab: import("react").ForwardRefExoticComponent<FabProps & import("react").RefAttributes<HTMLButtonElement>>;
