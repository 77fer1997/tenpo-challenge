import styles from './LoadingState.module.scss';

interface LoadingStateProps {
    message?: string;
}

export const LoadingState = ({ message = 'Cargando...' }: LoadingStateProps) => {
    return <div className={styles['loading-state']}>{message}</div>;
};
