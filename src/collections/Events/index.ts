import { CollectionConfig } from 'payload'
import { authenticated } from '@/access/authenticated'
import { anyone } from '@/access/anyone'
export const Events: CollectionConfig = {
  access: {
    create: authenticated,
    update: authenticated,
    delete: authenticated,
    read: anyone,
  },
  admin: {
    useAsTitle: 'title',
  },
  slug: 'events',
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'date',
      type: 'date',
      required: true,
    },
    {
      name: 'expiresAt',
      type: 'date',
      required: true,
    },
    {
      name: 'ongoing',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'banner',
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
