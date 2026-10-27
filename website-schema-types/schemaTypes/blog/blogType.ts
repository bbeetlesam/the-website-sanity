import { defineField, defineType } from 'sanity';

const blogType = defineType({
  name: 'blog',
  title: 'Blog',
  type: 'document',

  fields: [
    // The title of the Blog
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),

    // The url slug of the Blog
    defineField({
      name: 'slug',
      type: 'slug',
      validation: (rule) => rule.required(),
      options: {
        source: 'title',
      },
    }),

    // The author of the Blog (single person)
    defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: [{ type: 'author' }],
      validation: (rule) => rule.required(),
    }),

    // The publication date of the Blog
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'date',
      validation: (rule) => rule.required(),
    }),

    // The category of the Blog
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Music - Songs, Albums, etc.', value: 'music' },
          { title: 'Tech - Programming, Dev, etc.', value: 'tech' },
          { title: 'Art - Visuals, Paintings, etc.', value: 'art' },
          {
            title: 'Thought - Contemplations, Opinions, etc.',
            value: 'thought',
          },
          { title: 'Miscellaneous - Unsure on the category?', value: 'misc' },
        ],
        layout: 'radio',
      },
      initialValue: 'misc',
      validation: (rule) => rule.required(),
    }),

    // The excerpt (short sentence) of the Blog
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      validation: (rule) => rule.required(),
    }),

    // The main content of the Blog
    defineField({
      name: 'body',
      type: 'array',
      of: [{ type: 'block' }],
      validation: (rule) => rule.required(),
    }),
  ],

  preview: {
    select: {
      title: 'title',
      author: 'author.nickname',
      publishedAt: 'publishedAt',
    },

    prepare({ title, author, publishedAt }) {
      return {
        title,
        subtitle: `${author} · ${publishedAt}`,
      };
    },
  },
});

export default blogType;
