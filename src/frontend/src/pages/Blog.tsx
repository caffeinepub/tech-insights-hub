import { useSearch } from '@tanstack/react-router';
import BlogPostCard from '../components/BlogPostCard';
import CategoryFilter from '../components/CategoryFilter';
import SEOHead from '../components/SEOHead';
import { useBlogPosts, usePostsByCategory } from '../hooks/useQueries';
import { Card, CardHeader } from '@/components/ui/card';

export default function Blog() {
  const search = useSearch({ from: '/blog' });
  const selectedCategory = (search as { category?: string })?.category;

  const { data: allPosts, isLoading: isLoadingAll } = useBlogPosts();
  const { data: categoryPosts, isLoading: isLoadingCategory } = usePostsByCategory(selectedCategory || '');

  const posts = selectedCategory ? categoryPosts : allPosts;
  const isLoading = selectedCategory ? isLoadingCategory : isLoadingAll;

  return (
    <>
      <SEOHead
        title="Blog"
        description="Explore our comprehensive collection of technology articles covering AI, cybersecurity, cloud computing, software development, and emerging tech trends."
        keywords="technology blog, tech articles, AI insights, cybersecurity tips, cloud computing guides, software development tutorials"
      />

      <div className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog</h1>
            <p className="text-xl text-muted-foreground max-w-3xl">
              Explore our latest articles on technology trends, insights, and expert analysis. 
              Stay informed about the innovations shaping our digital future.
            </p>
          </div>

          {/* Category Filter */}
          <div className="mb-8">
            <h2 className="text-sm font-semibold text-muted-foreground mb-3">Filter by Category</h2>
            <CategoryFilter />
          </div>

          {/* Posts Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="h-64">
                  <CardHeader>
                    <div className="h-6 bg-muted animate-pulse rounded mb-2" />
                    <div className="h-4 bg-muted animate-pulse rounded w-3/4 mb-4" />
                    <div className="h-4 bg-muted animate-pulse rounded" />
                    <div className="h-4 bg-muted animate-pulse rounded w-5/6" />
                  </CardHeader>
                </Card>
              ))}
            </div>
          ) : posts && posts.length > 0 ? (
            <>
              <div className="mb-6 text-sm text-muted-foreground">
                Showing {posts.length} {posts.length === 1 ? 'article' : 'articles'}
                {selectedCategory && ` in ${selectedCategory}`}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post) => (
                  <BlogPostCard key={Number(post.id)} post={post} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">
                No articles found {selectedCategory && `in ${selectedCategory}`}.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
