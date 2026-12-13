import { FC, ReactNode } from 'react';
/** Размер по-русски: 0 Б, 512 КБ, 1,2 ГБ (основание 1024; одна цифра после запятой, если меньше 100). */
export declare function formatBytes(bytes: number): string;
/** «1,2 из 2,0 ГБ» — одна единица, если обе величины в ней; иначе «512 МБ из 2,0 ГБ». */
export declare function formatBytesOf(loaded: number, total: number): string;
/** Скорость: 12,3 МБ/с. */
export declare const formatSpeed: (bytesPerSecond: number) => string;
/** Оставшееся время: 45 с, 4 мин, 1 ч 20 мин. */
export declare function formatDuration(seconds: number): string;
export interface ProgressProps {
    /** Что идёт: «Загрузка OKM 0.4.2». */
    label?: ReactNode;
    /** Доля 0…1. Без неё (и без total) — неизвестно сколько: отрезок ездит по линии. */
    value?: number;
    /** Скачано и всего, байт: «1,2 ГБ из 4,5 ГБ», доля считается сама. */
    loaded?: number;
    total?: number;
    /** Скорость, байт/с: «12,3 МБ/с» и оставшееся время. */
    speed?: number;
    /** Строка состояния вместо байтов («Проверка файлов», «Пауза»). */
    status?: ReactNode;
    /** Файлов готово и всего: «· файлов 12/40» после байтов. */
    files?: [number, number];
    /** Своя строка слева снизу вместо байтов и файлов. */
    detail?: ReactNode;
    /** Своя строка справа снизу вместо скорости и оставшегося времени. */
    aside?: ReactNode;
    /** accent — оранжевая заливка (по умолчанию), strong — цветом текста (пауза, проверка). */
    tone?: 'accent' | 'strong';
    className?: string;
}
/**
 * Полоса прогресса загрузки: подпись и проценты сверху, полоса, снизу — сколько скачано из скольких,
 * скорость и сколько осталось. Числа моноширинные — строка не дёргается при обновлении.
 */
export declare const Progress: FC<ProgressProps>;
