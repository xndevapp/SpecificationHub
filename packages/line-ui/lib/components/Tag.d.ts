import { FC, HTMLAttributes } from 'react';
export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
    /** `line` — тонкая рамка (по умолчанию), `accent` — оранжевая заливка, `strong` — чёрная рамка, `negative` — красная (удаляется). */
    tone?: 'line' | 'accent' | 'strong' | 'negative';
}
/**
 * Метка-признак: короткая подпись ЗАГЛАВНЫМИ в прямоугольной рамке, без скруглений.
 * Для состояний и свойств строки — «ПАРОЛЬ», «PASSKEY ×2», «ЖДЁТ ПОДТВЕРЖДЕНИЯ».
 */
export declare const Tag: FC<TagProps>;
