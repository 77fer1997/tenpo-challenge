import styles from './PostsStats.module.scss';

interface PostsStatsProps {
    count: number;
}

export const PostsStats = ({ count }: PostsStatsProps) => {
    return (
        <div className={styles['posts-stats']}>
            <p className={styles['posts-stats__text']}>
                Mostrando <strong className={styles['posts-stats__count']}>{count}</strong> Posts
            </p>
        </div>
    );
};
