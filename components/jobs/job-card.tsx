// // old one
// import Link from "next/link";
// import { ArrowRight, Calendar, MapPin, Users as UsersIcon } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Card, CardContent } from "@/components/ui/card";
// import type { JobOpening } from "@/lib/mock-data";

// interface JobCardProps {
//   job: JobOpening;
// }

// export function JobCard({ job }: JobCardProps) {
//   const deadlineDate = new Date(job.deadline);
//   const now = new Date();
//   const daysLeft = Math.ceil(
//     (deadlineDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24),
//   );

//   return (
//     <Card className="group border border-border transition-all hover:border-primary/30 hover:shadow-md">
//       <CardContent className="p-6">
//         <div className="flex flex-wrap items-center gap-2 mb-3">
//           <Badge variant="secondary" className="text-xs font-medium">
//             {job.departmentCode}
//           </Badge>
//           <Badge variant="outline" className="text-xs capitalize">
//             {job.position.replace("-", " ")}
//           </Badge>
//           {daysLeft > 0 && daysLeft <= 14 && (
//             <Badge className="bg-amber-100 text-amber-800 border-amber-200 text-xs">
//               {daysLeft} days left
//             </Badge>
//           )}
//           {job.openPositions > 1 && (
//             <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 text-xs">
//               {job.openPositions} openings
//             </Badge>
//           )}
//         </div>

//         <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
//           {job.title}
//         </h3>

//         <p className="mt-1 text-sm font-medium text-primary">
//           {job.specialization}
//         </p>

//         <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-2">
//           {job.description}
//         </p>

//         <div className="mt-4">
//           <p className="text-xs font-medium text-foreground mb-2">
//             Qualifications:
//           </p>
//           <ul className="space-y-1">
//             {job.qualifications.slice(0, 2).map((qual, i) => (
//               <li
//                 key={i}
//                 className="text-xs text-muted-foreground flex items-start gap-2"
//               >
//                 <span className="mt-1.5 h-1 w-1 rounded-full bg-primary shrink-0" />
//                 {qual}
//               </li>
//             ))}
//             {job.qualifications.length > 2 && (
//               <li className="text-xs text-primary font-medium">
//                 +{job.qualifications.length - 2} more requirements
//               </li>
//             )}
//           </ul>
//         </div>

//         <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
//           <span className="flex items-center gap-1">
//             <MapPin className="h-3.5 w-3.5" />
//             {job.location}
//           </span>
//           <span className="flex items-center gap-1">
//             <Calendar className="h-3.5 w-3.5" />
//             Deadline:{" "}
//             {deadlineDate.toLocaleDateString("en-IN", {
//               day: "numeric",
//               month: "short",
//               year: "numeric",
//             })}
//           </span>
//           <span className="flex items-center gap-1">
//             <UsersIcon className="h-3.5 w-3.5" />
//             {job.openPositions}{" "}
//             {job.openPositions === 1 ? "position" : "positions"}
//           </span>
//         </div>

//         <div className="mt-5 flex gap-3 pt-4 border-t border-border">
//           <Button asChild size="sm" className="flex-1">
//             <Link href="/apply">Apply Now</Link>
//           </Button>
//           <Button asChild variant="outline" size="sm">
//             <Link href={`/jobs?id=${job.id}`}>
//               Details
//               <ArrowRight className="ml-1 h-3.5 w-3.5" />
//             </Link>
//           </Button>
//         </div>
//       </CardContent>
//     </Card>
//   );
// }


// // pre style
// "use client"

// import Link from "next/link"
// import { ArrowRight, Calendar, MapPin, Users as UsersIcon } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Badge } from "@/components/ui/badge"
// import { Card, CardContent } from "@/components/ui/card"

// // Import the type from your Prisma generation
// import { JobOpening, Department } from "@/lib/generated/prisma/client"

// interface JobCardProps {
//   job: JobOpening & { department: Department }
// }

// export function JobCard({ job }: JobCardProps) {
//   const deadlineDate = new Date(job.deadline)
//   const now = new Date()
//   const daysLeft = Math.ceil(
//     (deadlineDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
//   )

//   // In Layer 5 we stored requirements as Text.
//   // We split by newline or period to show them as a list.
// // 🛡️ Added safety: Fallback to empty string if requirements is null
// const qualificationsList = (job.requirements || "")
//   .split(/[.\n]/)
//   .filter((q) => q.trim().length > 0);

//   return (
//     <Card className="group border border-border transition-all hover:border-primary/30 hover:shadow-md">
//       <CardContent className="p-6">
//         <div className="flex flex-wrap items-center gap-2 mb-3">
//           <Badge variant="secondary" className="text-xs font-medium">
//             {job.department.code}
//           </Badge>
//           <Badge variant="outline" className="text-xs capitalize">
//             {job.position.replace("-", " ")}
//           </Badge>
//           {daysLeft > 0 && daysLeft <= 14 && (
//             <Badge className="bg-amber-100 text-amber-800 border-amber-200 text-xs animate-pulse">
//               Closing Soon: {daysLeft} days left
//             </Badge>
//           )}
//         </div>

//         <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
//           {job.title}
//         </h3>

//         <p className="mt-1 text-sm font-medium text-primary italic">
//           Specialization: {job.specialization}
//         </p>

//         <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-2">
//           {job.description}
//         </p>

//         <div className="mt-4">
//           <p className="text-xs font-bold uppercase tracking-wider text-foreground mb-2">Key Qualifications:</p>
//           <ul className="space-y-1.5">
//             {qualificationsList.slice(0, 2).map((qual, i) => (
//               <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
//                 <span className="mt-1.5 h-1 w-1 rounded-full bg-primary shrink-0" />
//                 <span className="line-clamp-1">{qual.trim()}</span>
//               </li>
//             ))}
//             {qualificationsList.length > 2 && (
//               <li className="text-xs text-primary font-medium pl-3">
//                 + See {qualificationsList.length - 2} more requirements in details
//               </li>
//             )}
//           </ul>
//         </div>

//         <div className="mt-6 flex flex-wrap items-center gap-4 text-[11px] text-muted-foreground border-t pt-4">
//           <span className="flex items-center gap-1.5">
//             <MapPin className="h-3 w-3 text-primary" />
//             {job.location}
//           </span>
//           <span className="flex items-center gap-1.5">
//             <Calendar className="h-3 w-3 text-primary" />
//             Deadline: {deadlineDate.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
//           </span>
//           <span className="flex items-center gap-1.5">
//             <UsersIcon className="h-3 w-3 text-primary" />
//             {job.openPositions} {job.openPositions === 1 ? "Opening" : "Openings"}
//           </span>
//         </div>

//         <div className="mt-5 flex gap-3">
//           <Button asChild size="sm" className="flex-1 font-semibold">
//             <Link href={`/jobs/apply/${job.id}`}>Apply Now</Link>
//           </Button>
//           <Button asChild variant="outline" size="sm">
//             <Link href={`/jobs/${job.id}`}>
//               View Details
//               <ArrowRight className="ml-1 h-3.5 w-3.5" />
//             </Link>
//           </Button>
//         </div>
//       </CardContent>
//     </Card>
//   )
// }


// post styling
"use client"

import Link from "next/link"
import { ArrowRight, Calendar, MapPin, Users as UsersIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

import { JobOpening, Department } from "@/lib/generated/prisma/client"

interface JobCardProps {
  job: JobOpening & { department: Department }
}

export function JobCard({ job }: JobCardProps) {
  const deadlineDate = new Date(job.deadline)
  const now = new Date()

  const daysLeft = Math.ceil(
    (deadlineDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
  )

  //  Proper JSON parsing
  let qualificationsList: string[] = []

  try {
    qualificationsList = JSON.parse(job.requirements || "[]")
  } catch {
    qualificationsList = []
  }

  return (
    <Card className="group border border-border transition-all hover:border-primary/30 hover:shadow-md">
      <CardContent className="p-6">

        {/* Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Badge variant="secondary" className="text-xs font-medium">
            {job.department.code}
          </Badge>

          <Badge variant="outline" className="text-xs capitalize">
            {job.position}
          </Badge>

          {daysLeft > 0 && daysLeft <= 14 && (
            <Badge className="bg-amber-50 text-amber-700 border-amber-200 text-xs">
              {daysLeft} days left
            </Badge>
          )}

          {job.openPositions > 1 && (
            <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 text-xs">
              {job.openPositions} openings
            </Badge>
          )}
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
          {job.title}
        </h3>

        {/* Specialization */}
        <p className="mt-1 text-sm font-medium text-primary">
          {job.specialization}
        </p>

        {/* Description */}
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {job.description}
        </p>

        {/* Qualifications */}
        <div className="mt-4">
          <p className="text-xs font-medium text-foreground mb-2">
            Qualifications:
          </p>

          <ul className="space-y-1">
            {qualificationsList.slice(0, 2).map((qual, i) => (
              <li
                key={i}
                className="text-xs text-muted-foreground flex items-start gap-2"
              >
                <span className="mt-1.5 h-1 w-1 rounded-full bg-primary shrink-0" />
                {qual}
              </li>
            ))}

            {qualificationsList.length > 2 && (
              <li className="text-xs text-primary font-medium">
                +{qualificationsList.length - 2} more requirements
              </li>
            )}
          </ul>
        </div>

        {/* Meta Info */}
        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-primary" />
            {job.location}
          </span>

          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5 text-primary" />
            Deadline:{" "}
            {deadlineDate.toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>

          <span className="flex items-center gap-1">
            <UsersIcon className="h-3.5 w-3.5 text-primary" />
            {job.openPositions}{" "}
            {job.openPositions === 1 ? "position" : "positions"}
          </span>
        </div>

        {/* Buttons */}
        <div className="mt-5 flex gap-3 pt-4 border-t border-border">
          <Button asChild size="sm" className="flex-1">
            <Link href={`/jobs/apply/${job.id}`}>
              Apply Now
            </Link>
          </Button>

          <Button asChild variant="outline" size="sm">
            <Link href={`/jobs/${job.id}`}>
              Details
              <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>

      </CardContent>
    </Card>
  )
}