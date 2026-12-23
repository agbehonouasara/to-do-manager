export enum Status {
  Todo = 'to do',
  InProgress = 'in progress',
  Done = 'done',
}

export interface Task {
  id: string
  title: string
  status: Status
}

export type Filter = Status | 'all'

export const labels = {
  [Status.Todo]: 'À faire',
  [Status.InProgress]: 'En cours',
  [Status.Done]: 'Finies',
}
