import { HomeHeader } from './features/header';
import { PostsList } from './features/posts';
import { PostsStats } from './features/stats';
import { usePosts } from './features/posts';
import styles from './Home.module.scss';

const Home = () => {
    const { posts } = usePosts();

    return (
        <div className={styles.home}>
            <HomeHeader />
            <div className={styles.home__content}>
                <PostsStats count={posts.length} />
                <PostsList />
            </div>
        </div>
    );
};

export default Home;
