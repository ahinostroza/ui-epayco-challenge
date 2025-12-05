'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { Text, FileTextIcon, PlusIcon, SparklesIcon } from '@/components/atoms'
import { ROUTES } from '@/config/constants'

interface NavItem {
  href: string
  label: string
  icon: React.ReactNode
}

const navItems: NavItem[] = [
  { href: ROUTES.POSTS, label: 'Posts', icon: <FileTextIcon size="sm" /> },
]

export function Header() {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === ROUTES.HOME) {
      return pathname === href
    }
    return pathname.startsWith(href)
  }

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="sticky top-0 z-40 glass-effect border-b border-border-default"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            href={ROUTES.POSTS}
            className="flex items-center gap-3 group"
          >
            <motion.div
              whileHover={{ rotate: 10 }}
              transition={{ type: 'spring', stiffness: 400 }}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white shadow-lg"
            >
              <SparklesIcon size="md" />
            </motion.div>
            <Text variant="h4" className="hidden sm:block font-bold">
              <span className="gradient-text">PostsApp</span>
            </Text>
          </Link>

          <nav className="flex items-center gap-2" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold
                  transition-colors duration-200
                  ${
                    isActive(item.href)
                      ? 'text-primary-600 dark:text-primary-400'
                      : 'text-text-secondary hover:text-text-primary hover:bg-neutral-100 dark:hover:bg-neutral-800'
                  }
                `}
                aria-current={isActive(item.href) ? 'page' : undefined}
              >
                {item.icon}
                <span className="hidden sm:inline">{item.label}</span>
                {isActive(item.href) && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 bg-primary-100 dark:bg-primary-900/30 rounded-xl -z-10"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </Link>
            ))}

            <Link href={ROUTES.POST_NEW}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="
                  ml-2 flex items-center gap-2 px-5 py-2.5 rounded-xl
                  bg-gradient-to-r from-primary-500 to-primary-600 text-white text-sm font-semibold
                  hover:from-primary-600 hover:to-primary-700
                  shadow-md hover:shadow-lg
                  transition-all duration-200
                "
              >
                <PlusIcon size="sm" />
                <span className="hidden sm:inline">New Post</span>
              </motion.button>
            </Link>
          </nav>
        </div>
      </div>
    </motion.header>
  )
}
