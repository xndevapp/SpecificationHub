import { FC, SVGProps } from 'react';
/** Отрезок значка: x1, y1, x2, y2 в сетке 24×24. Точка — отрезок нулевой длины (квадратный конец). */
export type Segment = [number, number, number, number];
/**
 * Значки, которые умеют перестраиваться друг в друга. Формы те же, что у Icon* (только прямые
 * линии), записанные отрезками.
 */
export declare const MORPH_ICONS: {
    back: [number, number, number, number][];
    forward: [number, number, number, number][];
    close: [number, number, number, number][];
    menu: [number, number, number, number][];
    plus: [number, number, number, number][];
    check: [number, number, number, number][];
    search: Segment[];
    lock: Segment[];
    unlock: Segment[];
    phone: Segment[];
    edit: [number, number, number, number][];
    copy: Segment[];
    eye: [number, number, number, number][];
    settings: [number, number, number, number][];
    mic: Segment[];
    send: [number, number, number, number][];
};
export type MorphIconName = keyof typeof MORPH_ICONS;
export interface MorphIconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
    name: MorphIconName;
    size?: number;
    /**
     * Место значка (например, 'topbar-before'). Значок с тем же id помнит последнюю форму, даже если
     * экран сменился и значок отрисован заново, — и перестраивается из неё в новую.
     */
    id?: string;
}
/**
 * Значок из прямых линий, который при смене `name` не меняется скачком, а перестраивается:
 * отрезки старой формы переезжают в отрезки новой (замок → стрелка, лупа → крестик).
 * При «Уменьшить движение» в системе — сразу новая форма.
 */
export declare const MorphIcon: FC<MorphIconProps>;
