import { useQuery } from '@tanstack/react-query';
import { fetchPosts } from '../services/posts.service';

/**
 * Hook personalizado para manejar la obtención de posts
 * Utiliza React Query para caché y gestión de estado
 * @returns Objeto con posts, estado de loading y error
 */
export const usePosts = () => {
    const {
        data: posts,
        isLoading,
        error,
        isError,
    } = useQuery({
        queryKey: ['posts'],
        queryFn: fetchPosts,
        staleTime: 5 * 60 * 1000, // 5 minutos - datos considerados frescos
        gcTime: 10 * 60 * 1000, // 10 minutos - tiempo en caché
        retry: 3, // Reintentar 3 veces en caso de error
        refetchOnWindowFocus: false, // No refetch al volver a la ventana
        refetchOnReconnect: true, // Refetch al reconectar internet
    });

    return {
        posts: posts ?? [],
        isLoading,
        error: isError ? error : null,
    };
};
