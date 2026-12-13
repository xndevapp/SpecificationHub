import { FC } from 'react';
export interface LoaderProps {
    size?: 'm' | 'l';
    /** Подпись для экранного диктора. */
    label?: string;
    className?: string;
}
/** Загрузка: короткий отрезок ездит туда-обратно по линии. */
export declare const Loader: FC<LoaderProps>;
