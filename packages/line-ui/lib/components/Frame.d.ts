import { ElementType, FC, HTMLAttributes, ReactNode } from 'react';
import { LineTone } from './Line';
export interface FrameLinesProps {
    tone?: LineTone;
    /** Какие стороны рисовать (по умолчанию все). */
    sides?: Array<'top' | 'right' | 'bottom' | 'left'>;
}
/** Линии рамки по краям родителя (position: relative). */
export declare const FrameLines: FC<FrameLinesProps>;
export interface FrameProps extends HTMLAttributes<HTMLElement> {
    as?: ElementType;
    tone?: LineTone;
    children?: ReactNode;
}
/** Блок в рамке из линий. */
export declare const Frame: FC<FrameProps>;
