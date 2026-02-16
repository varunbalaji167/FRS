"use client"

import { useState, useMemo } from "react"
import { JobFilters } from "@/components/jobs/job-filters"
import { JobCard } from "@/components/jobs/job-card"
//  Import types from your generated Prisma client
import { JobOpening, Department } from "@/lib/generated/prisma/client"

// Define the shape of the data including the relation
type JobWithDepartment = JobOpening & {
  department: Department;
};

interface JobsClientPageProps {
  initialJobs: JobWithDepartment[];
  departmentsList: Department[];
}

export function JobsClientPage({ initialJobs, departmentsList }: JobsClientPageProps) {
  const [search, setSearch] = useState("")
  const [department, setDepartment] = useState("all")
  const [position, setPosition] = useState("all")

  const filtered = useMemo(() => {
    return initialJobs.filter((job) => {
      // Search matching title or specialization
      const matchesSearch =
        !search ||
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.specialization.toLowerCase().includes(search.toLowerCase());

      // Filter by Department ID (not code)
      const matchesDept =
        department === "all" || job.departmentId === department;

      // Filter by Position string
      const matchesPos = 
        position === "all" || job.position === position;

      return matchesSearch && matchesDept && matchesPos;
    });
  }, [search, department, position, initialJobs]);

  const handleClear = () => {
    setSearch("")
    setDepartment("all")
    setPosition("all")
  }

  return (
    <>
      <JobFilters
        search={search}
        onSearchChange={setSearch}
        department={department}
        onDepartmentChange={setDepartment}
        position={position}
        onPositionChange={setPosition}
        onClear={handleClear}
        resultCount={filtered.length}
        departmentsList={departmentsList}
      />

      {filtered.length > 0 ? (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {filtered.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <div className="mt-12 text-center py-16 rounded-xl border border-dashed">
          <p className="text-muted-foreground">No faculty positions match your current filters.</p>
        </div>
      )}
    </>
  );
}