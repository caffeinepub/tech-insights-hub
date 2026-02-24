import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { BlogPost } from '../backend';

// Get all blog posts
export function useBlogPosts() {
  const { actor, isFetching } = useActor();

  return useQuery<BlogPost[]>({
    queryKey: ['blogPosts'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPosts();
    },
    enabled: !!actor && !isFetching,
  });
}

// Get posts by category
export function usePostsByCategory(category: string) {
  const { actor, isFetching } = useActor();

  return useQuery<BlogPost[]>({
    queryKey: ['blogPosts', 'category', category],
    queryFn: async () => {
      if (!actor || !category) return [];
      return actor.getPostsByCategory(category);
    },
    enabled: !!actor && !isFetching && !!category,
  });
}

// Search posts
export function useSearchPosts(query: string) {
  const { actor, isFetching } = useActor();

  return useQuery<BlogPost[]>({
    queryKey: ['blogPosts', 'search', query],
    queryFn: async () => {
      if (!actor || !query) return [];
      return actor.searchPosts(query);
    },
    enabled: !!actor && !isFetching && !!query,
  });
}

// Get categories
export function useCategories() {
  const { actor, isFetching } = useActor();

  return useQuery<string[]>({
    queryKey: ['categories'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCategories();
    },
    enabled: !!actor && !isFetching,
  });
}
