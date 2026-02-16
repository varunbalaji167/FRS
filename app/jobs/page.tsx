// "use client"

// import { useState, useMemo } from "react"
// import { SiteHeader } from "@/components/site-header"
// import { SiteFooter } from "@/components/site-footer"
// import { JobFilters } from "@/components/jobs/job-filters"
// import { JobCard } from "@/components/jobs/job-card"
// import { jobOpenings } from "@/lib/mock-data"
// import { Briefcase } from "lucide-react"

// export default function JobsPage() {
//   const [search, setSearch] = useState("")
//   const [department, setDepartment] = useState("all")
//   const [position, setPosition] = useState("all")

//   const filtered = useMemo(() => {
//     return jobOpenings.filter((job) => {
//       const matchesSearch =
//         !search ||
//         job.title.toLowerCase().includes(search.toLowerCase()) ||
//         job.specialization.toLowerCase().includes(search.toLowerCase()) ||
//         job.department.toLowerCase().includes(search.toLowerCase())

//       const matchesDept =
//         department === "all" || job.departmentCode === department

//       const matchesPos = position === "all" || job.position === position

//       return matchesSearch && matchesDept && matchesPos
//     })
//   }, [search, department, position])

//   const handleClear = () => {
//     setSearch("")
//     setDepartment("all")
//     setPosition("all")
//   }

//   return (
//     <div className="flex min-h-screen flex-col">
//       <SiteHeader />
//       <main className="flex-1">
//         {/* Page Header */}
//         <div className="bg-primary">
//           <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
//             <div className="flex items-center gap-3 mb-3">
//               <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-foreground/10">
//                 <Briefcase className="h-5 w-5 text-primary-foreground" />
//               </div>
//               <h1 className="font-serif text-3xl font-bold text-primary-foreground">
//                 Current Openings
//               </h1>
//             </div>
//             <p className="text-primary-foreground/70 max-w-2xl">
//               Explore faculty positions across all departments. Use the filters below to find
//               positions matching your expertise and career level.
//             </p>
//           </div>
//         </div>

//         <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
//           <JobFilters
//             search={search}
//             onSearchChange={setSearch}
//             department={department}
//             onDepartmentChange={setDepartment}
//             position={position}
//             onPositionChange={setPosition}
//             onClear={handleClear}
//             resultCount={filtered.length}
//           />

//           {filtered.length > 0 ? (
//             <div className="mt-6 grid gap-6 md:grid-cols-2">
//               {filtered.map((job) => (
//                 <JobCard key={job.id} job={job} />
//               ))}
//             </div>
//           ) : (
//             <div className="mt-12 text-center py-16 rounded-xl border border-dashed border-border">
//               <Briefcase className="mx-auto h-12 w-12 text-muted-foreground/40" />
//               <h3 className="mt-4 text-lg font-semibold text-foreground">
//                 No positions found
//               </h3>
//               <p className="mt-2 text-sm text-muted-foreground">
//                 Try adjusting your filters or search terms to find relevant openings.
//               </p>
//             </div>
//           )}
//         </div>
//       </main>
//       <SiteFooter />
//     </div>
//   )
// }


// import { prisma } from "@/lib/prisma";
// import { JobService } from "@/server/services/JobService";
// import { SiteHeader } from "@/components/site-header";
// import { SiteFooter } from "@/components/site-footer";
// import { Briefcase } from "lucide-react";
// import { JobsClientPage } from "@/components/jobs/JobsClientPage";

// export default async function JobsPage() {
//   // Fetch only PUBLISHED jobs from the database (Layer 5)
//   // JobService.getJobsForUser should return jobs with 'include: { department: true }'
//   const jobs = await JobService.getJobsForUser(); 
  
//   const departments = await prisma.department.findMany({
//     orderBy: { name: "asc" },
//   });

//   return (
//     <div className="flex min-h-screen flex-col bg-background">
//       <SiteHeader />
//       <main className="flex-1">
//         {/* Institutional Hero Section */}
//         <div className="bg-primary text-primary-foreground">
//           <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
//             <div className="flex items-center gap-3 mb-4">
//               <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm">
//                 <Briefcase className="h-6 w-6 text-white" />
//               </div>
//               <h1 className="font-serif text-4xl font-bold tracking-tight">
//                 Faculty Recruitment
//               </h1>
//             </div>
//             <p className="text-primary-foreground/80 max-w-2xl text-lg leading-relaxed">
//               Join the academic excellence of IIT Indore. Explore current faculty openings 
//               and research opportunities across our specialized departments.
//             </p>
//           </div>
//         </div>

//         <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
//           {/* Client-side interactivity starts here */}
//           <JobsClientPage 
//             initialJobs={jobs as any} 
//             departmentsList={departments} 
//           />
//         </div>
//       </main>
//       <SiteFooter />
//     </div>
//   );
// }

import { prisma } from "@/lib/prisma";
import { JobService } from "@/server/services/JobService";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Briefcase } from "lucide-react";
import { JobsClientPage } from "@/components/jobs/JobsClientPage";

export default async function JobsPage() {
  const jobs = await JobService.getJobsForUser();

  const departments = await prisma.department.findMany({
    orderBy: { name: "asc" },
  });

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        <div className="bg-primary">
          <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-foreground/10">
                <Briefcase className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="font-serif text-3xl font-bold text-primary-foreground">
                Current Openings
              </h1>
            </div>

            <p className="text-primary-foreground/70 max-w-2xl">
              Explore faculty positions across all departments. Use the filters below to find
              positions matching your expertise and career level.
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
          <JobsClientPage
            initialJobs={jobs as any}
            departmentsList={departments}
          />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}