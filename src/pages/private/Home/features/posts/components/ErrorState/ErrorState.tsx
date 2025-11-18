import styles from './ErrorState.module.scss';

interface ErrorStateProps {
    message?: string;
}

export const ErrorState = ({
    message = 'Error al cargar los datos. Por favor, intenta nuevamente.',
}: ErrorStateProps) => {
    return <div className={styles['error-state']}>{message}</div>;
};
