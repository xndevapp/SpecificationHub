import { FC, ReactNode } from 'react';
export interface DialogProps {
    open: boolean;
    /** Закрыть: Esc, крестик, нажатие по затемнению (если `dismissible`). */
    onClose: () => void;
    title?: ReactNode;
    children?: ReactNode;
    /** Кнопки внизу справа (главная — последней). */
    actions?: ReactNode;
    /** Ширина окна, px. */
    width?: number;
    /** Закрывать нажатием по затемнению и Esc (по умолчанию да). Для «нельзя без ответа» — false. */
    dismissible?: boolean;
    /** Куда вставить окно (по умолчанию document.body). */
    container?: HTMLElement | null;
    className?: string;
}
/**
 * Окно-диалог поверх экрана: затемнение и рамка из линий, сразу на месте (без анимации).
 * Фокус переходит в окно и не выходит из него по Tab; после закрытия возвращается туда, где был.
 */
export declare const Dialog: FC<DialogProps>;
