import { FC, ReactNode } from 'react';
export type ToastKind = 'info' | 'ok' | 'warning' | 'error';
export interface ToastItem {
    id: number | string;
    text: ReactNode;
    kind?: ToastKind;
}
export interface ToastProps {
    kind?: ToastKind;
    /** Крестик «закрыть». */
    onDismiss?: () => void;
    children?: ReactNode;
    className?: string;
}
/**
 * Уведомление: светлая панель в рамке с линией слева по виду (info — чёткая, ok — чёткая с ■,
 * warning — оранжевая, error — цветом ошибки). Появляется сразу, без анимации.
 */
export declare const Toast: FC<ToastProps>;
export interface ToastStackProps {
    toasts: ToastItem[];
    onDismiss?: (id: ToastItem['id']) => void;
    /** Где: сверху по центру (по умолчанию, игра), снизу справа (приложение на компьютере). */
    position?: 'top' | 'bottom-end';
    className?: string;
}
/** Стопка уведомлений у края экрана. Клики проходят мимо стопки (кроме самих уведомлений). */
export declare const ToastStack: FC<ToastStackProps>;
/**
 * Очередь уведомлений: `push(text, kind)` добавляет, через `duration` мс уведомление убирается само.
 * Не больше `limit` сразу — старые уходят.
 */
export declare function useToasts(duration?: number, limit?: number): {
    toasts: ToastItem[];
    push: (text: ReactNode, kind?: ToastKind) => number;
    dismiss: (id: ToastItem["id"]) => void;
};
