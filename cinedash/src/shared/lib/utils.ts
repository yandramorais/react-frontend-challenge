export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('pt-BR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function getImageUrl(path: string | null, size: 'sm' | 'md' | 'lg' = 'md'): string {
  if (!path) {
    return 'https://via.placeholder.com/300x450?text=No+Image';
  }

  const sizes: Record<string, string> = {
    sm: 'w342',
    md: 'w500',
    lg: 'w780',
  };

  return `https://image.tmdb.org/t/p/${sizes[size]}${path}`;
}

export function truncateText(text: string, length: number = 150): string {
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
}
