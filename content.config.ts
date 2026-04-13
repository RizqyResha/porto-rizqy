import { defineCollection, z } from '@nuxt/content'
import { asSeoCollection } from '@nuxtjs/seo/content'

const createCommonContentSchema = () => z.object({
  title: z.string().nonempty(),
  description: z.string().nonempty(),
  date: z.string().nonempty(),
})

const createCommonArticleSchema = () => z.object({
  title: z.string().nonempty(),
  description: z.string().nonempty(),
  date: z.string().nonempty(),
  image: z.string().nonempty(),
  readingTime: z.string().nonempty(),
  tags: z.array(z.string().nonempty()),
})

const createCommonProjectSchema = () => z.object({
  name: z.string().nonempty(),
  image: z.string().url(),
  link: z.string().nonempty(),
  release: z.string().nonempty(),
  date: z.string().nonempty(),
  featured: z.boolean().optional(),
})

const createCommonFaqSchema = () => z.object({
  title: z.string().nonempty(),
  subtitle: z.string().nonempty(),
  faqQuestions: z.array(
    z.object({
      title: z.string().nonempty(),
      questions: z.array(
        z.object({
          label: z.string().nonempty(),
          content: z.string().nonempty(),
        }),
      ),
    }),
  ),
})

export const collections = {
  content_en: defineCollection({
    type: 'page',
    source: {
      include: 'en/**/*.md',
      exclude: ['en/articles/*.md'],
      prefix: '/en',
    },
    schema: createCommonContentSchema(),
  }),
  content_fr: defineCollection({
    type: 'page',
    source: {
      include: 'fr/**/*.md',
      exclude: ['fr/articles/*.md'],
      prefix: '/fr',
    },
    schema: createCommonContentSchema(),
  }),
  content_id: defineCollection({
    type: 'page',
    source: {
      include: 'id/**/*.md',
      exclude: ['id/articles/*.md'],
      prefix: '/id',
    },
    schema: createCommonContentSchema(),
  }),
  articles_en: defineCollection({
    type: 'page',
    source: {
      include: 'en/articles/*.md',
      prefix: '/en/articles',
    },
    schema: createCommonArticleSchema(),
  }),
  articles_fr: defineCollection({
    type: 'page',
    source: {
      include: 'fr/articles/*.md',
      prefix: '/fr/articles',
    },
    schema: createCommonArticleSchema(),
  }),
  articles_id: defineCollection({
    type: 'page',
    source: {
      include: 'id/articles/*.md',
      prefix: '/id/articles',
    },
    schema: createCommonArticleSchema(),
  }),
  projects_en: defineCollection(
    asSeoCollection({
      type: 'data',
      source: 'en/projects/*.json',
      schema: createCommonProjectSchema(),
    }),
  ),
  projects_fr: defineCollection(
    asSeoCollection({
      type: 'data',
      source: 'fr/projects/*.json',
      schema: createCommonProjectSchema(),
    }),
  ),
  projects_id: defineCollection(
    asSeoCollection({
      type: 'data',
      source: 'id/projects/*.json',
      schema: createCommonProjectSchema(),
    }),
  ),
  stack: defineCollection({
    type: 'data',
    source: 'stack.json',
    schema: z.object({
      items: z.array(
        z.object({
          name: z.string().nonempty(),
          link: z.string().url(),
          icon: z.string().nonempty(),
        }),
      ),
    }),
  }),
  faq_en: defineCollection({
    type: 'data',
    source: 'en/faq.json',
    schema: createCommonFaqSchema(),
  }),
  faq_fr: defineCollection({
    type: 'data',
    source: 'fr/faq.json',
    schema: createCommonFaqSchema(),
  }),
  faq_id: defineCollection({
    type: 'data',
    source: 'id/faq.json',
    schema: createCommonFaqSchema(),
  }),
}
