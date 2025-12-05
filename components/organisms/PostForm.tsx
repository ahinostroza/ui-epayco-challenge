'use client'

import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button, Input, TextArea, Text, ArrowLeftIcon } from '@/components/atoms'
import { FormField, Card } from '@/components/molecules'
import { usePostForm } from '@/hooks'
import { usePosts, useToast } from '@/context'
import { ROUTES, VALIDATION } from '@/config/constants'
import Link from 'next/link'
import type { Post, PostFormValues } from '@/types'

interface PostFormProps {
  post?: Post
  mode: 'create' | 'edit'
}

export function PostForm({ post, mode }: PostFormProps) {
  const router = useRouter()
  const { createPost, updatePost } = usePosts()
  const toast = useToast()

  const isEdit = mode === 'edit' && post

  const handleSubmit = async (values: PostFormValues) => {
    try {
      if (isEdit) {
        await updatePost(post.id, values)
        toast.success('Post updated', 'Your changes have been saved successfully.')
        router.push(ROUTES.POST_DETAIL(post.id))
      } else {
        const newPost = await createPost(values)
        toast.success('Post created', 'Your new post has been published.')
        router.push(ROUTES.POST_DETAIL(newPost.id))
      }
    } catch {
      toast.error(
        isEdit ? 'Update failed' : 'Creation failed',
        'There was an error. Please try again.'
      )
    }
  }

  const {
    values,
    errors,
    isSubmitting,
    isDirty,
    handleChange,
    handleSubmit: onSubmit,
  } = usePostForm({
    initialValues: post ? {
      title: post.title,
      body: post.body,
      userId: post.userId,
    } : undefined,
    onSubmit: handleSubmit,
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="max-w-2xl mx-auto"
    >
      <Link
        href={isEdit ? ROUTES.POST_DETAIL(post.id) : ROUTES.POSTS}
        className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary mb-6 transition-colors font-medium"
      >
        <ArrowLeftIcon size="sm" />
        <span>{isEdit ? 'Back to post' : 'Back to posts'}</span>
      </Link>

      <Card padding="lg" animate={false}>
        <div className="mb-8">
          <Text variant="h2" className="mb-2">
            {isEdit ? 'Edit Post' : 'Create New Post'}
          </Text>
          <Text variant="body" color="secondary">
            {isEdit
              ? 'Make changes to your post below.'
              : 'Fill out the form below to create a new post.'}
          </Text>
        </div>

        <form onSubmit={onSubmit} className="space-y-6">
          <FormField
            label="Title"
            error={errors.title}
            required
            hint={`${VALIDATION.TITLE_MIN_LENGTH}-${VALIDATION.TITLE_MAX_LENGTH} characters`}
          >
            <Input
              type="text"
              value={values.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="Enter a descriptive title"
              maxLength={VALIDATION.TITLE_MAX_LENGTH}
              disabled={isSubmitting}
            />
          </FormField>

          <FormField
            label="Content"
            error={errors.body}
            required
            hint={`At least ${VALIDATION.BODY_MIN_LENGTH} characters`}
          >
            <TextArea
              value={values.body}
              onChange={(e) => handleChange('body', e.target.value)}
              placeholder="Write your post content here..."
              rows={8}
              maxLength={VALIDATION.BODY_MAX_LENGTH}
              disabled={isSubmitting}
            />
          </FormField>

          <FormField
            label="Author ID"
            error={errors.userId}
            required
            hint="Enter a user ID (1-10)"
          >
            <Input
              type="number"
              value={values.userId}
              onChange={(e) => handleChange('userId', parseInt(e.target.value) || 0)}
              min={1}
              max={10}
              disabled={isSubmitting}
            />
          </FormField>

          <div className="flex justify-between text-sm text-text-muted pt-2">
            <span>
              Title: {values.title.length}/{VALIDATION.TITLE_MAX_LENGTH}
            </span>
            <span>
              Content: {values.body.length}/{VALIDATION.BODY_MAX_LENGTH}
            </span>
          </div>

          <div className="flex flex-col-reverse sm:flex-row gap-3 pt-6 border-t border-border-default">
            <Link
              href={isEdit ? ROUTES.POST_DETAIL(post.id) : ROUTES.POSTS}
              className="flex-1 sm:flex-none"
            >
              <Button
                type="button"
                variant="secondary"
                fullWidth
                disabled={isSubmitting}
              >
                Cancel
              </Button>
            </Link>
            <Button
              type="submit"
              variant="primary"
              isLoading={isSubmitting}
              disabled={!isDirty && !!isEdit}
              className="flex-1 sm:flex-none sm:min-w-[140px]"
            >
              {isEdit ? 'Save Changes' : 'Create Post'}
            </Button>
          </div>
        </form>
      </Card>
    </motion.div>
  )
}
