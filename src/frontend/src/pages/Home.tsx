import { Link } from '@tanstack/react-router';
import { ArrowRight, TrendingUp, Shield, Cloud, Code } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import LazyImage from '../components/LazyImage';
import BlogPostCard from '../components/BlogPostCard';
import SEOHead from '../components/SEOHead';
import { useBlogPosts } from '../hooks/useQueries';

export default function Home() {
  const { data: posts, isLoading } = useBlogPosts();
  const featuredPosts = posts?.slice(0, 3) || [];

  const features = [
    {
      icon: TrendingUp,
      title: 'AI & Machine Learning',
      description: 'Explore the latest developments in artificial intelligence and machine learning technologies.',
    },
    {
      icon: Shield,
      title: 'Cybersecurity',
      description: 'Stay protected with expert insights on security best practices and threat prevention.',
    },
    {
      icon: Cloud,
      title: 'Cloud Computing',
      description: 'Discover cloud solutions, architectures, and strategies for modern businesses.',
    },
    {
      icon: Code,
      title: 'Software Development',
      description: 'Learn about programming languages, frameworks, and development methodologies.',
    },
  ];

  return (
    <>
      <SEOHead
        title="Home"
        description="Tech Insights Hub - Your trusted source for technology insights, trends, and expert analysis on AI, cybersecurity, cloud computing, and emerging technologies."
        keywords="technology blog, AI, machine learning, cybersecurity, cloud computing, software development, tech trends"
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-muted/50 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                Welcome to <span className="text-primary">Tech Insights Hub</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Your trusted source for cutting-edge technology insights, expert analysis, and industry trends. 
                Stay ahead with in-depth articles on AI, cybersecurity, cloud computing, and more.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg">
                  <Link to="/blog">
                    Explore Articles <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/about">Learn More</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <LazyImage
                src="/assets/generated/hero-banner.dim_1920x600.png"
                alt="Technology workspace with modern devices"
                className="rounded-lg shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What We Cover</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive coverage of the most important technology topics shaping our digital future.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Latest Articles</h2>
              <p className="text-lg text-muted-foreground">
                Stay informed with our most recent technology insights and analysis.
              </p>
            </div>
            <Button asChild variant="outline" className="hidden md:flex">
              <Link to="/blog">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <Card key={i} className="h-64">
                  <CardHeader>
                    <div className="h-6 bg-muted animate-pulse rounded mb-2" />
                    <div className="h-4 bg-muted animate-pulse rounded w-3/4" />
                  </CardHeader>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredPosts.map((post) => (
                <BlogPostCard key={Number(post.id)} post={post} />
              ))}
            </div>
          )}

          <div className="mt-8 text-center md:hidden">
            <Button asChild variant="outline">
              <Link to="/blog">
                View All Articles <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay Updated</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Get the latest technology insights delivered straight to your inbox. Join our community of tech enthusiasts.
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link to="/contact">Get in Touch</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
