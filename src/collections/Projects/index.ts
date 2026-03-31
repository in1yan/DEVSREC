import { CollectionConfig } from 'payload'

export const Projects: CollectionConfig = {
  slug: 'projects',
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'decription',
      type: 'text',
      required: true,
    },
    {
      name: 'startdate',
      type: 'date',
      required: true,
    },
    {
      name: 'ongoing',
      type: 'checkbox',
    },
    {
      name: 'completiondate',
      type: 'date',
    },
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
    },
    {
      name: 'team',
      type: 'relationship',
      relationTo: 'team-members',
    },
  ],
}
