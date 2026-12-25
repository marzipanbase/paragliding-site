// Статті: поля, правила й перевірки. Як додати статтю, описано в README.md
import { defineCollection } from 'astro:content';
import { glob, type Loader } from 'astro/loaders';
import { z } from 'astro/zod';
import { sections } from './data/site';

const files = glob({ base: './src/content/statti', pattern: '**/*.md' });

// Чернетки перевіряються, але не зберігаються: ні текст, ні фото не потрапляють у збірку
const withoutDrafts: Loader = {
  name: 'statti-bez-chernetok',
  load: ({ store, ...context }) =>
    files.load({
      ...context,
      store: {
        ...store,
        set: (entry) => {
          if (!entry.data.draft) return store.set(entry);
          store.delete(entry.id); // стаття могла лишитися з попередньої збірки
          return false;
        },
      },
    }),
};

const text = (field: string) => {
  const error = `Заповніть обов'язкове поле ${field}.`;
  return z.string({ error }).trim().min(1, { error });
};

const flag = (field: string) =>
  z.boolean({ error: `У полі ${field} має бути true або false.` }).default(true);

const sectionNames = sections.map(({ label }) => label);

const statti = defineCollection({
  loader: withoutDrafts,
  schema: ({ image }) =>
    z
      .object({
        title: text('title'),
        description: text('description'),
        section: z.enum(sectionNames, {
          error: `У полі section має бути один із розділів: ${sectionNames.join(', ')}.`,
        }),
        updated: z
          .date({ error: 'Дату в полі updated запишіть так: 2026-12-25, без лапок.' })
          .optional(),
        photo: image().optional(),
        photoAlt: text('photoAlt').optional(),
        sources: z
          .array(
            z.object({
              text: text('text у sources'),
              href: z
                .url({
                  protocol: /^https?$/,
                  error: 'Адреса href у sources має починатися з https://',
                })
                .optional(),
            }),
            { error: 'Поле sources має бути списком джерел.' },
          )
          .default([]),
        needsReview: flag('needsReview'),
        draft: flag('draft'),
      })
      .superRefine(({ photo, photoAlt, needsReview, draft }, context) => {
        if (photo && !photoAlt) {
          context.addIssue({
            code: 'custom',
            path: ['photoAlt'],
            message: 'Стаття має фото, тому опишіть його в полі photoAlt.',
          });
        }
        if (!draft && needsReview) {
          context.addIssue({
            code: 'custom',
            path: ['needsReview'],
            message:
              'Статтю не можна публікувати без перевірки інструктором. Після перевірки поставте needsReview: false, а до неї залиште draft: true.',
          });
        }
      }),
});

export const collections = { statti };
