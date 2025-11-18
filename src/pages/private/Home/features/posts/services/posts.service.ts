import axiosInstance from '@shared/config/axios.config';
import type { Post } from '../types/post.types';
import { duplicatePosts } from '../utils/posts.utils';

const TARGET_POSTS_COUNT = 2000;

/**
 * Obtiene posts desde la API y los duplica hasta alcanzar 2000 elementos
 * @returns Promise con array de posts (2000 elementos)
 * @throws Error si la petición falla
 */
export const fetchPosts = async (): Promise<Post[]> => {
    try {
        const response = await axiosInstance.get<Post[]>('/posts');
        return duplicatePosts(response.data, TARGET_POSTS_COUNT);
    } catch (error) {
        // Re-lanzar el error para que React Query lo maneje
        if (error instanceof Error) {
            throw error;
        }
        throw new Error('Error al obtener los posts');
    }
};
