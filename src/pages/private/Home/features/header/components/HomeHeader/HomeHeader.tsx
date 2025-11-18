import { useAuth } from '../../hooks/useAuth';
import { UserInfo } from '../UserInfo/UserInfo';
import { LogoutButton } from '../LogoutButton/LogoutButton';
import styles from './HomeHeader.module.scss';

export const HomeHeader = () => {
    const { user, logout } = useAuth();

    return (
        <header className={styles['home-header']}>
            <h1 className={styles['home-header__title']}>Dashboard</h1>
            <div className={styles['home-header__actions']}>
                {user?.email && <UserInfo email={user.email} />}
                <LogoutButton onClick={logout} />
            </div>
        </header>
    );
};
