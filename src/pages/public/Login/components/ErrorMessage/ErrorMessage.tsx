import styles from './ErrorMessage.module.scss';

interface ErrorMessageProps {
    message: string;
}

export const ErrorMessage = ({ message }: ErrorMessageProps) => {
    if (!message) return null;

    return <p className={styles['error-message']}>{message}</p>;
};
