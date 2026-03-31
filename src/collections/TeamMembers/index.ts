import { CollectionConfig } from 'payload'
import { authenticated } from '@/access/authenticated'
import { anyone } from '@/access/anyone'
export const TeamMembers: CollectionConfig = {
  slug: 'team-members',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'team'],
  },
  access: {
    create: authenticated,
    read: anyone,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'team',
      type: 'text',
    },
    {
      name: 'profile',
      type: 'upload',
      relationTo: 'media',
      hasMany: false,
    },
    {
      name: 'linkedin',
      type: 'text',
    },
    {
      name: 'iscore',
      type: 'checkbox',
    },
  ],
}
