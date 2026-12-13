import { AnchorHTMLAttributes, FC, ReactNode } from 'react';
export interface ListProps {
    children?: ReactNode;
    /** Линия над первой строкой. */
    topLine?: boolean;
    className?: string;
}
/**
 * Список строк, разделённых линиями. Выбранная строка (active) отмечена толстой вертикальной линией слева; при выборе другой строки
 * эта линия переезжает на неё.
 */
export declare const List: FC<ListProps>;
export interface ListItemProps extends Omit<AnchorHTMLAttributes<HTMLElement>, 'title'> {
    before?: ReactNode;
    after?: ReactNode;
    subtitle?: ReactNode;
    /** Стрелка справа — строка ведёт на другой экран. */
    chevron?: boolean;
    /** Выбранная строка (например, открытый раздел меню). */
    active?: boolean;
    disabled?: boolean;
    /** Переносить длинный текст вместо многоточия. */
    multiline?: boolean;
    children?: ReactNode;
}
export declare const ListItem: FC<ListItemProps>;
export interface ListHeaderProps {
    children?: ReactNode;
    className?: string;
}
/** Заголовок раздела внутри списка: «■ НАЗВАНИЕ» мелкими заглавными, с линией снизу. */
export declare const ListHeader: FC<ListHeaderProps>;
export interface ListGroupProps {
    /** Заголовок группы — что общее у строк (сайт, вид дубликата). */
    title: ReactNode;
    subtitle?: ReactNode;
    before?: ReactNode;
    /** Справа от заголовка: число строк в группе (обычно `Tag`). */
    count?: ReactNode;
    /** Раскрыта (управляемая группа). Без него группа помнит своё состояние сама. */
    open?: boolean;
    /** Раскрыта сначала (неуправляемая группа). */
    defaultOpen?: boolean;
    onToggle?: (open: boolean) => void;
    /** Переносить длинный заголовок вместо многоточия. */
    multiline?: boolean;
    /** Строки группы — `ListItem`; видны, пока группа раскрыта. */
    children?: ReactNode;
    className?: string;
}
/**
 * Свёрнутая группа строк внутри `List`: одна строка с заголовком, числом и стрелкой вниз; нажатие
 * раскрывает строки группы под ней — со сдвигом вправо и линией слева. Для длинных списков, где много
 * похожих строк (аккаунты одного сайта, дубликаты одного вида).
 */
export declare const ListGroup: FC<ListGroupProps>;
