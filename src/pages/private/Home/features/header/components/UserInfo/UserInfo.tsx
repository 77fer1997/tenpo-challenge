import styles from './UserInfo.module.scss';

interface UserInfoProps {
    email: string;
}

export const UserInfo = ({ email }: UserInfoProps) => {
    return <span className={styles['user-info']}>{email}</span>;
};
