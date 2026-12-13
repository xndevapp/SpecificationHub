import { FC, HTMLAttributes, ReactNode } from 'react';
export interface NoteProps extends HTMLAttributes<HTMLDivElement> {
    /** info — чёткая линия, warning — оранжевая, error — цветом ошибки (и сразу читается диктором). */
    mode?: 'info' | 'warning' | 'error';
    /** Кнопка справа от текста: что с этим сделать. */
    action?: ReactNode;
}
/** Заметка: текст с вертикальной линией слева. */
export declare const Note: FC<NoteProps>;
export interface PlaceholderProps extends HTMLAttributes<HTMLDivElement> {
    /** Над текстом: значок или `Loader`. */
    icon?: ReactNode;
    /** Заголовок: что случилось. Под ним — пояснение (children). */
    heading?: ReactNode;
    action?: ReactNode;
    /** На всю высоту экрана. */
    stretched?: boolean;
}
/** Заглушка экрана: пояснение и действие по центру (загрузка, пусто, ошибка). */
export declare const Placeholder: FC<PlaceholderProps>;
export interface TitleProps extends HTMLAttributes<HTMLHeadingElement> {
    level?: 1 | 2 | 3;
}
export declare const Title: FC<TitleProps>;
export declare const Text: FC<HTMLAttributes<HTMLParagraphElement>>;
export declare const Caption: FC<HTMLAttributes<HTMLSpanElement>>;
export interface TopBarProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    before?: ReactNode;
    title?: ReactNode;
    after?: ReactNode;
}
/**
 * Верхняя панель экрана — ячейки сетки: кнопка слева | заголовок | кнопки справа, между ними вертикальные
 * линии, снизу — линия во всю ширину.
 */
export declare const TopBar: FC<TopBarProps>;
