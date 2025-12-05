import Link from 'next/link';
import { Text, Button, ArrowLeftIcon, AlertCircleIcon } from '@/components/atoms';
import { ROUTES } from '@/config/constants';

/**
 * NotFound - 404 page for posts
 */
export default function PostNotFound() {
  return (
    <main className="py-16">
      <div className="max-w-md mx-auto px-4 text-center">
        {/* Icon */}
        <div className="w-20 h-20 rounded-full bg-error-light mx-auto mb-6 flex items-center justify-center text-error">
          <AlertCircleIcon size="xl" />
        </div>

        {/* Content */}
        <Text variant="h1" className="mb-3">
          Post Not Found
        </Text>
        <Text variant="body" color="secondary" className="mb-8">
          The post you're looking for doesn't exist or has been deleted.
        </Text>

        {/* Action */}
        <Link href={ROUTES.POSTS}>
          <Button leftIcon={<ArrowLeftIcon size="sm" />}>
            Back to Posts
          </Button>
        </Link>
      </div>
    </main>
  );
}

