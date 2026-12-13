import { CSSProperties, FC } from 'react';
export type LineSide = 'top' | 'bottom' | 'left' | 'right';
/** grid — светлая линия сетки и рамок, strong — чёткая (цвет текста), accent — оранжевая. */
export type LineTone = 'grid' | 'strong' | 'accent';
export interface LineProps {
    /** Вертикальная (по умолчанию горизонтальная). При side — по стороне. */
    vertical?: boolean;
    /** У какого края родителя (родитель должен быть position: relative). Без side — линия в потоке. */
    side?: LineSide;
    tone?: LineTone;
    /** Толстая (2px): метка выбранного, линия заметки. */
    thick?: boolean;
    className?: string;
    style?: CSSProperties;
}
/** Линия: в потоке или у края родителя. */
export declare const Line: FC<LineProps>;
