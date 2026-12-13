import { ButtonHTMLAttributes, FC } from 'react';
export interface SwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'type' | 'role'> {
    checked: boolean;
    onChange: (checked: boolean) => void;
}
/**
 * Переключатель «вкл/выкл»: рамка и квадратный бегунок. Включён — рамка залита акцентом, бегунок
 * переезжает вправо. Для экранного диктора — role="switch" (aria-checked); подпись — aria-label
 * или aria-labelledby.
 */
export declare const Switch: FC<SwitchProps>;
