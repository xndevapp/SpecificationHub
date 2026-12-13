import React, { FC, ReactNode } from 'react';
export interface MenuProps {
    open: boolean;
    onClose: () => void;
    /**
     * Точка, у которой открыть меню (курсор при правом клике). На широком экране с мышью меню
     * встаёт у неё; без точки или на телефоне — листом снизу экрана.
     */
    at?: {
        x: number;
        y: number;
    } | null;
    /**
     * Кнопка, у которой открыть меню (вместо `at`): на ПК — под ней, если она в верхней половине окна,
     * иначе над ней; по её левому краю. На телефоне — лист снизу.
     */
    anchor?: HTMLElement | null;
    /** Заголовок над пунктами (как подпись поля). */
    title?: ReactNode;
    /** Над пунктами: например, ряд реакций. Отделяется линией. */
    top?: ReactNode;
    children?: ReactNode;
    /** Ширина всплывающего меню, px (лист снизу — во всю ширину). */
    width?: number;
    'aria-label'?: string;
    className?: string;
}
/**
 * Меню действий: на ПК — всплывающее у курсора, на телефоне — лист снизу экрана, над системной зоной.
 * Рамка из линий, пункты разделены линиями. Без анимации — сразу на месте. Закрывается нажатием мимо,
 * Esc и выбором пункта (это делает приложение в onClick пункта). Стрелки ↑↓ ходят по пунктам.
 */
export declare const Menu: FC<MenuProps>;
export interface MenuItemProps {
    icon?: ReactNode;
    /** Опасное действие (удалить) — красным. */
    danger?: boolean;
    /** Отмечен (галочка справа). */
    checked?: boolean;
    /** Подсказка справа: сочетание клавиш. */
    hint?: ReactNode;
    disabled?: boolean;
    onClick?: () => void;
    children?: ReactNode;
}
/** Пункт меню: иконка, подпись; линия над каждым пунктом, кроме первого. */
export declare const MenuItem: FC<MenuItemProps>;
export interface CheckboxProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    children?: ReactNode;
    disabled?: boolean;
    className?: string;
}
/** Флажок с подписью: квадрат из линий, включён — залит акцентом и с галочкой. */
export declare const Checkbox: FC<CheckboxProps>;
export interface ToolbarProps {
    children?: ReactNode;
    className?: string;
    style?: React.CSSProperties;
    'aria-label'?: string;
}
/**
 * Панель кнопок-значков в рамке (оформление выделенного текста и т. п.). Включённая кнопка
 * (`aria-pressed`) — залита цветом линий.
 */
export declare const Toolbar: FC<ToolbarProps>;
