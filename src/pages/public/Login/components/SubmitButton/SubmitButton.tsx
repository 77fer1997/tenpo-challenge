import styles from './SubmitButton.module.scss';

interface SubmitButtonProps {
    isLoading: boolean;
    loadingText?: string;
    text?: string;
}

export const SubmitButton = ({
    isLoading,
    loadingText = 'Cargando...',
    text = 'Ingresar',
}: SubmitButtonProps) => {
    return (
        <button type="submit" className={styles['submit-button']} disabled={isLoading}>
            {isLoading ? loadingText : text}
        </button>
    );
};
