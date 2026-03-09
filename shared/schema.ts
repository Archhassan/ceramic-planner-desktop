import { z } from 'zod'

export const projectSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1, 'Project name is required'),
  description: z.string().optional(),
  data: z.record(z.any()).default({}),
  createdAt: z.date(),
  updatedAt: z.date(),
  syncedAt: z.date().optional(),
})

export type Project = z.infer<typeof projectSchema>

export const syncMetadataSchema = z.object({
  projectId: z.string().uuid(),
  lastSyncedAt: z.date(),
  deviceId: z.string(),
  version: z.number(),
})

export type SyncMetadata = z.infer<typeof syncMetadataSchema>
