import Link from 'next/link';
import { Text, Button, ArrowLeftIcon, AlertCircleIcon } from '@/components/atoms';
import { ROUTES } from '@/config/constants';

/**
 * NotFound - Global 404 page
 */
export default function NotFound() {
  return (
    <main className="py-16">
      <div className="max-w-md mx-auto px-4 text-center">
        {/* Icon */}
        <div className="w-20 h-20 rounded-full bg-neutral-100 dark:bg-neutral-800 mx-auto mb-6 flex items-center justify-center text-text-muted">
          <AlertCircleIcon size="xl" />
        </div>

        {/* Content */}
        <Text variant="h1" className="mb-3">
          Page Not Found
        </Text>
        <Text variant="body" color="secondary" className="mb-8">
          Sorry, we couldn't find the page you're looking for.
        </Text>

        {/* Action */}
        <Link href={ROUTES.POSTS}>
          <Button leftIcon={<ArrowLeftIcon size="sm" />}>
            Go to Posts
          </Button>
        </Link>
      </div>
    </main>
  );
}

