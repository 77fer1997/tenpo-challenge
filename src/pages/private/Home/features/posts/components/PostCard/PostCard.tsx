import { memo } from 'react';
import type { Post } from '../../types/post.types';
import styles from './PostCard.module.scss';

interface PostCardProps {
    post: Post;
}

export const PostCard = memo(({ post }: PostCardProps) => {
    return (
        <div className={styles['post-card']}>
            <div className={styles['post-card__header']}>
                <span className={styles['post-card__id']}>Post #{post.id}</span>
                <span className={styles['post-card__user']}>User {post.userId}</span>
            </div>
            <div className={styles['post-card__content']}>
                <h3 className={styles['post-card__title']}>{post.title}</h3>
                <p className={styles['post-card__body']}>{post.body}</p>
            </div>
        </div>
    );
});

PostCard.displayName = 'PostCard';
