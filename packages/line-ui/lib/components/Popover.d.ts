import { FC, ReactNode } from 'react';
export interface PopoverProps {
    /** То, что открывает окошко (кнопка). Окошко появляется под ним. */
    trigger: ReactNode;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    children?: ReactNode;
    /** По какому краю триггера выровнять окошко. */
    align?: 'start' | 'end';
    className?: string;
}
/**
 * Окошко под кнопкой: светлая панель в рамке. Закрывается нажатием вне него и клавишей Esc.
 * Без анимации — сразу на месте.
 */
export declare const Popover: FC<PopoverProps>;
