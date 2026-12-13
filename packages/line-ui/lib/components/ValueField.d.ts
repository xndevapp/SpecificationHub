import { FC, HTMLAttributes, ReactNode } from 'react';
export interface ValueFieldProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** Подпись над значением — как у поля формы. */
    label: ReactNode;
    /** Значение — моноширинным шрифтом, чтобы ширина не менялась, когда символы скрыты точками. */
    children: ReactNode;
    /** Кнопки-значки справа: показать, скопировать. */
    actions?: ReactNode;
}
/**
 * Поле только для чтения: подпись, значение и кнопки-значки справа. Для данных, которые
 * показываются частично скрытыми (логин, пароль): •••• той же ширины, что и сам текст.
 */
export declare const ValueField: FC<ValueFieldProps>;
