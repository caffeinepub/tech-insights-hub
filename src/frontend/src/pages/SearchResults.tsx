import { useSearch, Link } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import BlogPostCard from '../components/BlogPostCard';
import SEOHead from '../components/SEOHead';
import { useSearchPosts } from '../hooks/useQueries';

export default function SearchResults() {
  const search = useSearch({ from: '/search' });
  const query = (search as { q?: string })?.q || '';
  const { data: results, isLoading } = useSearchPosts(query);

  return (
    <>
      <SEOHead
        title={`Search Results for "${query}"`}
        description={`Search results for ${query} on Tech Insights Hub`}
      />

      <div className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <Button asChild variant="ghost" className="mb-8">
            <Link to="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Link>
          </Button>

          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Search Results
            </h1>
            <p className="text-xl text-muted-foreground">
              {query ? `Results for "${query}"` : 'Please enter a search query'}
            </p>
          </div>

          {/* Results */}
          {!query ? (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">
                Use the search bar above to find articles.
              </p>
            </div>
          ) : isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-64 bg-muted animate-pulse rounded-lg" />
              ))}
            </div>
          ) : results && results.length > 0 ? (
            <>
              <div className="mb-6 text-sm text-muted-foreground">
                Found {results.length} {results.length === 1 ? 'result' : 'results'}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.map((post) => (
                  <BlogPostCard key={Number(post.id)} post={post} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground mb-4">
                No results found for "{query}"
              </p>
              <p className="text-muted-foreground">
                Try different keywords or browse all articles
              </p>
              <Button asChild className="mt-6">
                <Link to="/blog">View All Articles</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
