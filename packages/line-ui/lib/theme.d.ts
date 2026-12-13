export type Theme = 'light' | 'dark';
/**
 * Тема библиотеки: светлая, тёмная или null — как в системе (prefers-color-scheme).
 * Ставится атрибутом data-lu-theme на корень (по умолчанию <html>).
 */
export declare function applyTheme(theme: Theme | null, root?: HTMLElement): void;
/**
 * Плотность: `touch` — телефон (по умолчанию: крупные строки и кнопки под палец, поле ввода 16px),
 * `desktop` — компьютер (мышь и клавиатура): строки и кнопки ниже, наведение подсвечивает, размеры —
 * под 1080p, в окне от 1300px высотой или 2200px шириной (1440p и больше) — крупнее, в окне ниже 800px — мельче.
 * Ставится атрибутом data-lu-density на корень (по умолчанию <html>).
 */
export type Density = 'touch' | 'desktop';
export declare function applyDensity(density: Density, root?: HTMLElement): void;
/**
 * Плотность по устройству: мышь — `desktop`, палец — `touch`; следит за сменой (подключили мышь к планшету).
 * Для сайта, который открывают и с компьютера, и с телефона. Возвращает функцию «перестать следить».
 */
export declare function applyAutoDensity(root?: HTMLElement): () => void;
