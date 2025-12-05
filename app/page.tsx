import { redirect } from 'next/navigation';
import { ROUTES } from '@/config/constants';

/**
 * HomePage - Redirects to posts page
 */
export default function HomePage() {
  redirect(ROUTES.POSTS);
}
