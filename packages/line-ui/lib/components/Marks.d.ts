import { ElementType, FC, HTMLAttributes, ReactNode } from 'react';
export interface CornersProps {
    /** brackets — уголки-скобки по углам (как метки обреза), squares — оранжевые квадратики. */
    variant?: 'brackets' | 'squares';
    /** Отступить от краёв блока внутрь. */
    inset?: boolean;
    className?: string;
}
/** Метки по четырём углам родителя (position: relative). */
export declare const Corners: FC<CornersProps>;
/** Квадратик-маркер (перед заголовком раздела, в углу карточки). */
export declare const Bullet: FC<{
    accent?: boolean;
    className?: string;
}>;
export interface HeadingProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
    title: ReactNode;
    subtitle?: ReactNode;
    /** Уровень заголовка для экранного диктора и структуры страницы. */
    level?: 2 | 3 | 4;
}
/** Заголовок раздела: «■ Название» и мелкая подпись под ним. */
export declare const Heading: FC<HeadingProps>;
export interface DisplayProps extends HTMLAttributes<HTMLElement> {
    as?: ElementType;
    /** Размер шрифта: число — px, строка — любое значение CSS (например, '18vw'). */
    size?: number | string;
}
/** Крупный заголовок квадратным шрифтом ЗАГЛАВНЫМИ (как «LABS» внизу страницы). */
export declare const Display: FC<DisplayProps>;
/** Мелкая подпись ЗАГЛАВНЫМИ с разрядкой. */
export declare const Label: FC<HTMLAttributes<HTMLSpanElement>>;
export interface SurfaceProps extends HTMLAttributes<HTMLElement> {
    as?: ElementType;
    /** Рамка из линий сетки вокруг. */
    framed?: boolean;
    /** Уголки-метки внутри. */
    corners?: boolean;
    children?: ReactNode;
}
/** Светлая панель-ячейка на сером фоне. */
export declare const Surface: FC<SurfaceProps>;
export interface PageGridProps {
    /**
     * Где стоят вертикальные линии сетки, по ширине экрана: числа — доли ширины (0…1),
     * 'start' и 'end' — у краёв с отступом --lu-gutter. По умолчанию — только у краёв.
     */
    columns?: Array<number | 'start' | 'end'>;
    className?: string;
}
/**
 * Сетка страницы: вертикальные линии во всю высоту экрана, под содержимым.
 * Светлые панели содержимого закрывают линии там, где лежат, — как ячейки в сетке.
 */
export declare const PageGrid: FC<PageGridProps>;
