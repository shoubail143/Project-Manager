// src/store/useProjectStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Project = {
  id: string;
  name: string;
  description: string;
  createdAt: string;
};
export type Task = {
  id: string;
  title: string;
  description: string;
  priority: "LOW" | "MEDIUM" | "HIGH";
  status: "TODO" | "IN_PROGRESS" | "DONE";
};
export type TeamMember = {
  id: string;
  name: string;
  role: string;
  status: "online" | "away" | "offline";
  color: string;
};

type ProjectStore = {
  projects: Project[];
  tasks: Record<string, Task[]>;
  teamMembers: TeamMember[];
  reminders: Record<string, string[]>; // 👈 NEW: e.g. { "2026-12-03": ["Finish UI", "Team sync"] }

  addProject: (project: Omit<Project, "id" | "createdAt">) => void;
  deleteProject: (projectId: string) => void;
  addTask: (projectId: string, task: Omit<Task, "id">) => void;
  updateTaskStatus: (
    projectId: string,
    taskId: string,
    newStatus: Task["status"],
  ) => void;
  deleteTask: (projectId: string, taskId: string) => void;
  addTeamMember: (member: Omit<TeamMember, "id">) => void;
  removeTeamMember: (memberId: string) => void;

  // 👈 NEW ACTIONS
  addReminder: (date: string, text: string) => void;
  removeReminder: (date: string, index: number) => void;
};

export const useProjectStore = create<ProjectStore>()(
  persist(
    (set) => ({
      projects: [],
      tasks: {},
      teamMembers: [],
      reminders: {}, // Initialized empty

      addProject: (project) =>
        set((state) => ({
          projects: [
            ...state.projects,
            {
              ...project,
              id: crypto.randomUUID(),
              createdAt: new Date().toISOString(),
            },
          ],
        })),
      deleteProject: (projectId) =>
        set((state) => {
          const newProjects = state.projects.filter((p) => p.id !== projectId);
          const newTasks = { ...state.tasks };
          delete newTasks[projectId];
          return { projects: newProjects, tasks: newTasks };
        }),
      addTask: (projectId, task) =>
        set((state) => ({
          tasks: {
            ...state.tasks,
            [projectId]: [
              ...(state.tasks[projectId] || []),
              { ...task, id: crypto.randomUUID() },
            ],
          },
        })),
      updateTaskStatus: (projectId, taskId, newStatus) =>
        set((state) => ({
          tasks: {
            ...state.tasks,
            [projectId]: (state.tasks[projectId] || []).map((t) =>
              t.id === taskId ? { ...t, status: newStatus } : t,
            ),
          },
        })),
      deleteTask: (projectId, taskId) =>
        set((state) => ({
          tasks: {
            ...state.tasks,
            [projectId]: (state.tasks[projectId] || []).filter(
              (t) => t.id !== taskId,
            ),
          },
        })),
      addTeamMember: (member) =>
        set((state) => ({
          teamMembers: [
            ...state.teamMembers,
            { ...member, id: crypto.randomUUID() },
          ],
        })),
      removeTeamMember: (memberId) =>
        set((state) => ({
          teamMembers: state.teamMembers.filter((m) => m.id !== memberId),
        })),

      // NEW REMINDER LOGIC
      addReminder: (date, text) =>
        set((state) => ({
          reminders: {
            ...state.reminders,
            [date]: [...(state.reminders[date] || []), text],
          },
        })),
      removeReminder: (date, index) =>
        set((state) => {
          const newRemindersForDate = [...(state.reminders[date] || [])];
          newRemindersForDate.splice(index, 1);
          return {
            reminders: {
              ...state.reminders,
              [date]: newRemindersForDate,
            },
          };
        }),
    }),
    { name: "matrix-project-storage" },
  ),
);
