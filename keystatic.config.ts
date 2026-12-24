import { config, fields, collection, singleton } from '@keystatic/core';

export default config({
  storage: { kind: 'local' },
  singletons: {
    hero: singleton({
      label: 'Hero',
      path: 'src/content/sections/hero',
      schema: {
        titre: fields.text({ label: 'Primary Title' }),
        sousTitre: fields.text({ label: 'Subtitle' }),
        description: fields.text({ label: 'Summary', multiline: true }),
      },
    }),
    contact: singleton({
      label: 'Contact',
      path: 'src/content/sections/contact',
      schema: {
        titre: fields.text({ label: 'Heading' }),
        description: fields.text({ label: 'Description', multiline: true }),
        email: fields.text({ label: 'Email' }),
        github: fields.text({ label: 'GitHub URL' }),
        linkedin: fields.text({ label: 'LinkedIn URL' }),
        orcid: fields.text({ label: 'ORCID URL' }),
        location: fields.text({ label: 'Location' }),
      },
    }),
  },
  collections: {
    projets: collection({
      label: 'Projects',
      slugField: 'titre',
      path: 'src/content/projets/*',
      format: { contentField: 'contenu' },
      schema: {
        titre: fields.slug({ name: { label: 'Title' } }),
        categorie: fields.text({ label: 'Category' }),
        domain: fields.select({
          label: 'Domain',
          options: [
            { label: 'AI & Health Informatics', value: 'ai-health' },
            { label: 'Security & Systems', value: 'security-systems' },
            { label: 'Software & Cloud', value: 'software-cloud' },
          ],
          defaultValue: 'software-cloud',
        }),
        status: fields.text({ label: 'Status (optional)' }),
        featured: fields.checkbox({ label: 'Featured', defaultValue: false }),
        repoUrl: fields.text({ label: 'Repository URL (optional)' }),
        description_courte: fields.text({ label: 'Short Description', multiline: true }),
        tags: fields.array(fields.text({ label: 'Tag' }), { label: 'Technologies' }),
        ordre: fields.integer({ label: 'Order', defaultValue: 1 }),
        screenshots: fields.array(
          fields.image({
            label: 'Screenshot',
            directory: 'public/images/projets',
            publicPath: '/images/projets/',
          }),
          {
            label: 'Screenshots',
            itemLabel: (props) => (props.value ? 'Image' : 'New image'),
          }
        ),
        contenu: fields.document({ label: 'Details', formatting: true, images: true }),
      },
    }),
    parcours: collection({
      label: 'Experience & Education',
      slugField: 'titre',
      path: 'src/content/parcours/*',
      schema: {
        titre: fields.slug({ name: { label: 'Role / Degree' } }),
        date: fields.text({ label: 'Period' }),
        description: fields.text({ label: 'Description', multiline: true }),
        ordre: fields.integer({ label: 'Order (1 = most recent)', defaultValue: 1 }),
      },
    }),
  },
});
