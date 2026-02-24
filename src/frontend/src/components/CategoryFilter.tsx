import { useNavigate, useSearch } from '@tanstack/react-router';
import { Badge } from '@/components/ui/badge';
import { useCategories } from '../hooks/useQueries';

export default function CategoryFilter() {
  const navigate = useNavigate();
  const search = useSearch({ from: '/blog' });
  const { data: categories, isLoading } = useCategories();
  const selectedCategory = (search as { category?: string })?.category;

  const handleCategoryClick = (category: string) => {
    if (selectedCategory === category) {
      navigate({ to: '/blog', search: {} });
    } else {
      navigate({ to: '/blog', search: { category } });
    }
  };

  const handleAllClick = () => {
    navigate({ to: '/blog', search: {} });
  };

  if (isLoading) {
    return (
      <div className="flex flex-wrap gap-2">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-6 w-24 bg-muted animate-pulse rounded-full" />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Badge
        variant={!selectedCategory ? 'default' : 'outline'}
        className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
        onClick={handleAllClick}
      >
        All
      </Badge>
      {categories?.map((category) => (
        <Badge
          key={category}
          variant={selectedCategory === category ? 'default' : 'outline'}
          className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
          onClick={() => handleCategoryClick(category)}
        >
          {category}
        </Badge>
      ))}
    </div>
  );
}
