import { RefObject } from 'react';
export interface MarkerBox {
    left: number;
    top: number;
    width: number;
    height: number;
}
/**
 * Где стоит выбранный элемент (`[data-lu-active]`) внутри контейнера — по нему встаёт метка выбранного.
 * Пересчитывается после отрисовки и при изменении размеров; состояние меняется, только если место другое.
 */
export declare function useMarker(ref: RefObject<HTMLElement>): MarkerBox | undefined;
