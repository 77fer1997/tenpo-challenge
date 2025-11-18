import styles from './LogoutButton.module.scss';

interface LogoutButtonProps {
    onClick: () => void;
    text?: string;
}

export const LogoutButton = ({ onClick, text = 'Cerrar Sesión' }: LogoutButtonProps) => {
    return (
        <button onClick={onClick} className={styles['logout-button']}>
            {text}
        </button>
    );
};
