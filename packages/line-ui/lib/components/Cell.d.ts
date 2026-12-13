import { FC, HTMLAttributes, ReactNode } from 'react';
export interface CellProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    /**
     * Заголовок раздела — внутри ячейки, ЗАГЛАВНЫМИ мелким шрифтом, как подпись поля формы:
     * на всех экранах заголовки разделов и подписи выглядят одинаково.
     */
    title?: ReactNode;
    subtitle?: ReactNode;
    /** Справа от заголовка, в одну строку с ним: метка, кнопка-значок. */
    aside?: ReactNode;
    /** Светлая панель (заливка ячейки). */
    surface?: boolean;
    /** Без полей — для содержимого, у которого свои строки и линии (List). */
    flush?: boolean;
    /** Широкие поля — для текста, который читают (`Prose`); на узком экране — обычные. */
    roomy?: boolean;
    /** Линия снизу (по умолчанию есть) — общая с ячейкой под ней. */
    line?: boolean;
    children?: ReactNode;
}
/**
 * Ячейка сетки экрана: участок рамки `Page` во всю её ширину. Соседние ячейки делят одну линию —
 * никаких рамок внутри рамок и двойных линий. Содержимое — с полями --lu-pad от линий.
 */
export declare const Cell: FC<CellProps>;
