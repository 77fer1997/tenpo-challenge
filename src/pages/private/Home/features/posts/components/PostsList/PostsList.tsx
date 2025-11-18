import { usePosts } from '../../hooks/usePosts';
import { LoadingState } from '../LoadingState/LoadingState';
import { ErrorState } from '../ErrorState/ErrorState';
import { PostsGrid } from '../PostsGrid/PostsGrid';

export const PostsList = () => {
    const { posts, isLoading, error } = usePosts();

    if (isLoading) {
        return <LoadingState message="Cargando posts..." />;
    }

    if (error) {
        return (
            <ErrorState message="Error al cargar los posts. Por favor, intenta nuevamente." />
        );
    }

    if (!posts || posts.length === 0) {
        return null;
    }

    return <PostsGrid posts={posts} />;
};
