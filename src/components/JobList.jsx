import { useJobStore } from "./store/jobStore";
import JobItem from "./JobItem";
import EmptyState from "./Emptystate"; // 🔹 pastikan file ini ada di folder yang sama

const JobList = () => {
  const { jobs } = useJobStore(); // ambil semua job dari Zustand store

  return (
    <div className="flex flex-col gap-4">
      {jobs.length === 0 ? (
        <EmptyState />
      ) : (
        jobs.map((job) => (
          <JobItem
            key={job.id}
            job={{
              status: job.list_card?.badge || "Draft",
              startedOn: job.list_card?.started_on_text || "Unknown Date",
              title: job.title,
              salaryRange: job.salary_range?.display_text || "-",
              cta: job.list_card?.cta || "Manage Job",
            }}
          />
        ))
      )}
    </div>
  );
};

export default JobList;
