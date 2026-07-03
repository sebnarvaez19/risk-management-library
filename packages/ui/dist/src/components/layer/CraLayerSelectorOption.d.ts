export interface CraLayerSelectorOptionProps {
    value: string;
    checked: boolean;
    onChange: (value: string) => void;
    label: string;
    description?: string;
    avatarLetters: string;
    avatarColor?: string;
    color?: string;
}
export declare const CraLayerSelectorOption: ({ value, checked, onChange, label, description, avatarLetters, avatarColor, color, }: CraLayerSelectorOptionProps) => import("react").JSX.Element;
