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
      name: 'description',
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
      validate: (value, { data }) => {
        if (!value || !data.startdate) return true

        const completion = new Date(value)
        const start = new Date(data.startdate)

        if (completion < start) {
          return 'Completion date must be after start date'
        }

        return true
      },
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
      hasMany: true,
    },
  ],
}
