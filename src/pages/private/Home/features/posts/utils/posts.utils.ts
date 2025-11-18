import type { Post } from '../types/post.types';

/**
 * Duplica un array de posts hasta alcanzar el tamaño objetivo
 * Mantiene IDs únicos secuenciales
 * @param posts - Array original de posts
 * @param targetSize - Tamaño objetivo del array resultante
 * @returns Array de posts duplicados con IDs únicos
 */
export const duplicatePosts = (posts: Post[], targetSize: number): Post[] => {
    if (posts.length === 0) return [];
    if (posts.length >= targetSize) return posts.slice(0, targetSize);

    const repetitions = Math.ceil(targetSize / posts.length);

    return Array.from({ length: repetitions }, (_, repIndex) =>
        posts.map((post, postIndex) => ({
            ...post,
            id: repIndex * posts.length + postIndex + 1,
        }))
    )
        .flat()
        .slice(0, targetSize);
};
