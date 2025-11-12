import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useJobStore = create(
  persist(
    (set) => ({
      jobs: [],
      addJob: (newJob) =>
        set((state) => ({
          jobs: [
            ...state.jobs,
            {
              id: Date.now(),
              title: newJob.jobName,
              salary_range: {
                display_text: `Rp${newJob.minSalary} - Rp${newJob.maxSalary}`,
              },
              list_card: {
                badge: "Active",
                started_on_text: new Date().toLocaleDateString("id-ID"),
                cta: "Manage Job",
              },
            },
          ],
        })),
      removeJob: (id) =>
        set((state) => ({
          jobs: state.jobs.filter((job) => job.id !== id),
        })),
      clearJobs: () => set({ jobs: [] }), // opsional: buat reset semua job
    }),
    {
      name: "job-storage", // nama key di localStorage
      getStorage: () => localStorage, // default: localStorage
    }
  )
);
