import { CollectionConfig } from 'payload'
import { authenticated } from '@/access/authenticated'
import { anyone } from '@/access/anyone'

export const Announcements: CollectionConfig = {
  slug: 'announcements',
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  timestamps: true,
  fields: [
    {
      name: 'message',
      type: 'textarea',
      required: true,
    },
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'expiresAt',
      type: 'date',
    },
  ],
}
