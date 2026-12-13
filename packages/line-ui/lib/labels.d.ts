/** Подписи, которые библиотека пишет сама: в выпадающих списках, у крестиков, для экранного диктора. */
export interface Labels {
    close: string;
    clear: string;
    search: string;
    notFound: string;
    loading: string;
    copy: string;
    copied: string;
    expand: string;
    collapse: string;
    enlarge: string;
    zoomIn: string;
    zoomOut: string;
    zoomReset: string;
    remove: string;
    menu: string;
}
/** Текущие подписи: компоненты читают их при отрисовке. */
export declare const labels: Labels;
/**
 * Подписи библиотеки на другом языке (по умолчанию — русские). Вызывается один раз, до первой отрисовки:
 * `applyLabels({close: 'Close', search: 'Search'})`. Можно передать не все.
 */
export declare function applyLabels(next: Partial<Labels>): void;
