import { useRef } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import type { Post } from '../../types/post.types';
import { PostCard } from '../PostCard/PostCard';
import styles from './PostsGrid.module.scss';

interface PostsGridProps {
    posts: Post[];
}

const ESTIMATED_ROW_HEIGHT = 180;
const OVERSCAN_COUNT = 5;

export const PostsGrid = ({ posts }: PostsGridProps) => {
    const parentRef = useRef<HTMLDivElement>(null);

    const virtualizer = useVirtualizer({
        count: posts.length,
        getScrollElement: () => parentRef.current,
        estimateSize: () => ESTIMATED_ROW_HEIGHT,
        overscan: OVERSCAN_COUNT,
        measureElement: (el) => el.getBoundingClientRect().height,
    });

    return (
        <div ref={parentRef} className={styles['posts-grid-container']}>
            <div
                className={styles['posts-grid']}
                style={{ height: virtualizer.getTotalSize() }}
            >
                {virtualizer.getVirtualItems().map((item) => (
                    <div
                        key={item.key}
                        data-index={item.index}
                        ref={virtualizer.measureElement}
                        className={styles['posts-grid__item']}
                        style={{ transform: `translateY(${item.start}px)` }}
                    >
                        <PostCard post={posts[item.index]} />
                    </div>
                ))}
            </div>
        </div>
    );
};
