export interface CraPanelHeaderProps {
    title: string;
    onClose: () => void;
    disabled?: boolean;
}
export declare const CraPanelHeader: ({ title, onClose, disabled }: CraPanelHeaderProps) => import("react").JSX.Element;
