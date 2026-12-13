import { FC, ReactNode } from 'react';
export interface PullToRefreshProps {
    onRefresh: () => void;
    /** Идёт обновление — показывается полоска загрузки сверху. */
    isFetching?: boolean;
    children?: ReactNode;
    className?: string;
}
/**
 * Обновить, потянув вниз от самого верха. Содержимое за пальцем не едет: сверху растёт оранжевая линия —
 * когда она дошла до края, отпускание обновляет. Пока идёт обновление — сверху полоска загрузки.
 */
export declare const PullToRefresh: FC<PullToRefreshProps>;
