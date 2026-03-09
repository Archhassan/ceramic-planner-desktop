import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useToast } from './useToast'

const PROJECTS_KEY = ['projects']
const PROJECT_KEY = (id: string) => ['project', id]

export function useProjects() {
  return useQuery({
    queryKey: PROJECTS_KEY,
    queryFn: async () => {
      const projects = await window.electronAPI.getProjects()
      return projects
    },
    refetchInterval: 10000, // Refetch every 10 seconds
  })
}

export function useProject(id: string | null) {
  return useQuery({
    queryKey: PROJECT_KEY(id || ''),
    queryFn: async () => {
      if (!id) return null
      const project = await window.electronAPI.getProject(id)
      return project
    },
    enabled: !!id,
  })
}

export function useCreateProject() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation({
    mutationFn: async (data: { name: string; description?: string; data?: any }) => {
      return await window.electronAPI.createProject(data)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PROJECTS_KEY })
      toast({
        title: 'Success',
        description: 'Project created successfully',
      })
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to create project',
        variant: 'destructive',
      })
    },
  })
}

export function useUpdateProject() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation({
    mutationFn: async ({ id, ...data }: { id: string; name: string; description?: string; data?: any }) => {
      return await window.electronAPI.updateProject(id, data)
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: PROJECTS_KEY })
      queryClient.invalidateQueries({ queryKey: PROJECT_KEY(data.id) })
      toast({
        title: 'Success',
        description: 'Project updated successfully',
      })
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to update project',
        variant: 'destructive',
      })
    },
  })
}

export function useDeleteProject() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation({
    mutationFn: async (id: string) => {
      return await window.electronAPI.deleteProject(id)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PROJECTS_KEY })
      toast({
        title: 'Success',
        description: 'Project deleted successfully',
      })
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to delete project',
        variant: 'destructive',
      })
    },
  })
}
