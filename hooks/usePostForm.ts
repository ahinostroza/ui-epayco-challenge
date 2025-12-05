'use client'

import { useState, useCallback, type FormEvent } from 'react'
import { VALIDATION } from '@/config/constants'
import type { PostFormValues, ValidationErrors } from '@/types'

interface UsePostFormOptions {
  initialValues?: Partial<PostFormValues>
  onSubmit: (values: PostFormValues) => Promise<void>
}

interface UsePostFormReturn {
  values: PostFormValues
  errors: ValidationErrors<PostFormValues>
  isSubmitting: boolean
  isDirty: boolean
  handleChange: (field: keyof PostFormValues, value: string | number) => void
  handleSubmit: (e: FormEvent) => Promise<void>
  resetForm: () => void
  setFieldError: (field: keyof PostFormValues, error: string) => void
}

const DEFAULT_VALUES: PostFormValues = {
  title: '',
  body: '',
  userId: 1,
}

function validateForm(values: PostFormValues): ValidationErrors<PostFormValues> {
  const errors: ValidationErrors<PostFormValues> = {}

  if (!values.title.trim()) {
    errors.title = 'Title is required'
  } else if (values.title.trim().length < VALIDATION.TITLE_MIN_LENGTH) {
    errors.title = `Title must be at least ${VALIDATION.TITLE_MIN_LENGTH} characters`
  } else if (values.title.length > VALIDATION.TITLE_MAX_LENGTH) {
    errors.title = `Title must be less than ${VALIDATION.TITLE_MAX_LENGTH} characters`
  }

  if (!values.body.trim()) {
    errors.body = 'Content is required'
  } else if (values.body.trim().length < VALIDATION.BODY_MIN_LENGTH) {
    errors.body = `Content must be at least ${VALIDATION.BODY_MIN_LENGTH} characters`
  } else if (values.body.length > VALIDATION.BODY_MAX_LENGTH) {
    errors.body = `Content must be less than ${VALIDATION.BODY_MAX_LENGTH} characters`
  }

  if (!values.userId || values.userId < 1) {
    errors.userId = 'Author is required'
  }

  return errors
}

export function usePostForm({
  initialValues = {},
  onSubmit,
}: UsePostFormOptions): UsePostFormReturn {
  const mergedInitialValues: PostFormValues = {
    ...DEFAULT_VALUES,
    ...initialValues,
  }

  const [values, setValues] = useState<PostFormValues>(mergedInitialValues)
  const [errors, setErrors] = useState<ValidationErrors<PostFormValues>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isDirty, setIsDirty] = useState(false)

  const handleChange = useCallback(
    (field: keyof PostFormValues, value: string | number) => {
      setValues((prev) => ({ ...prev, [field]: value }))
      setIsDirty(true)

      if (errors[field]) {
        setErrors((prev) => {
          const { [field]: _, ...rest } = prev
          return rest
        })
      }
    },
    [errors]
  )

  const handleSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault()

      const validationErrors = validateForm(values)

      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors)
        return
      }

      setIsSubmitting(true)
      setErrors({})

      try {
        await onSubmit(values)
        setIsDirty(false)
      } finally {
        setIsSubmitting(false)
      }
    },
    [values, onSubmit]
  )

  const resetForm = useCallback(() => {
    setValues(mergedInitialValues)
    setErrors({})
    setIsDirty(false)
  }, [mergedInitialValues])

  const setFieldError = useCallback(
    (field: keyof PostFormValues, error: string) => {
      setErrors((prev) => ({ ...prev, [field]: error }))
    },
    []
  )

  return {
    values,
    errors,
    isSubmitting,
    isDirty,
    handleChange,
    handleSubmit,
    resetForm,
    setFieldError,
  }
}
