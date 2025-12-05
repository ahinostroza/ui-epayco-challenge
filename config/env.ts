import { z } from 'zod'

const envSchema = z.object({
  NEXT_PUBLIC_API_BASE_URL: z
    .string()
    .url()
    .default('https://jsonplaceholder.typicode.com'),
  
  NEXT_PUBLIC_APP_NAME: z
    .string()
    .default('PostsApp'),
  
  NEXT_PUBLIC_POSTS_PER_PAGE: z
    .string()
    .transform((val) => parseInt(val, 10))
    .pipe(z.number().min(1).max(100))
    .default('9'),
  
  NEXT_PUBLIC_TOAST_DURATION: z
    .string()
    .transform((val) => parseInt(val, 10))
    .pipe(z.number().min(1000).max(10000))
    .default('4000'),
  
  NEXT_PUBLIC_API_TIMEOUT: z
    .string()
    .transform((val) => parseInt(val, 10))
    .pipe(z.number().min(1000).max(60000))
    .default('10000'),
  
  NEXT_PUBLIC_ENABLE_ANIMATIONS: z
    .string()
    .transform((val) => val === 'true')
    .default('true'),
  
  APP_ENV: z
    .enum(['local', 'development', 'staging', 'production'])
    .default('local'),
  
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
})

type EnvSchema = z.infer<typeof envSchema>

function validateEnv(): EnvSchema {
  const parsed = envSchema.safeParse({
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
    NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
    NEXT_PUBLIC_POSTS_PER_PAGE: process.env.NEXT_PUBLIC_POSTS_PER_PAGE,
    NEXT_PUBLIC_TOAST_DURATION: process.env.NEXT_PUBLIC_TOAST_DURATION,
    NEXT_PUBLIC_API_TIMEOUT: process.env.NEXT_PUBLIC_API_TIMEOUT,
    NEXT_PUBLIC_ENABLE_ANIMATIONS: process.env.NEXT_PUBLIC_ENABLE_ANIMATIONS,
    APP_ENV: process.env.APP_ENV,
    NODE_ENV: process.env.NODE_ENV,
  })

  if (!parsed.success) {
    console.error('❌ Invalid environment variables:')
    console.error(JSON.stringify(parsed.error.format(), null, 2))
    throw new Error('Invalid environment variables')
  }

  return parsed.data
}

export const env = validateEnv()

export const isProduction = env.NODE_ENV === 'production'
export const isDevelopment = env.NODE_ENV === 'development'
export const isTest = env.NODE_ENV === 'test'

export type { EnvSchema }

