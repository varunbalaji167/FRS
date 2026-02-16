// // old one
// "use client"

// import { Search, X } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select"
// import { departments, positionTypes } from "@/lib/mock-data"

// interface JobFiltersProps {
//   search: string
//   onSearchChange: (value: string) => void
//   department: string
//   onDepartmentChange: (value: string) => void
//   position: string
//   onPositionChange: (value: string) => void
//   onClear: () => void
//   resultCount: number
// }

// export function JobFilters({
//   search,
//   onSearchChange,
//   department,
//   onDepartmentChange,
//   position,
//   onPositionChange,
//   onClear,
//   resultCount,
// }: JobFiltersProps) {
//   const hasFilters = search || department !== "all" || position !== "all"

//   return (
//     <div className="rounded-xl border border-border bg-card p-6">
//       <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
//         <div className="flex-1">
//           <label htmlFor="search" className="mb-1.5 block text-sm font-medium text-foreground">
//             Search
//           </label>
//           <div className="relative">
//             <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
//             <Input
//               id="search"
//               placeholder="Search by title, specialization..."
//               value={search}
//               onChange={(e) => onSearchChange(e.target.value)}
//               className="pl-9"
//             />
//           </div>
//         </div>

//         <div className="w-full lg:w-56">
//           <label htmlFor="department" className="mb-1.5 block text-sm font-medium text-foreground">
//             Department
//           </label>
//           <Select value={department} onValueChange={onDepartmentChange}>
//             <SelectTrigger id="department">
//               <SelectValue placeholder="All Departments" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="all">All Departments</SelectItem>
//               {departments.map((dept) => (
//                 <SelectItem key={dept.code} value={dept.code}>
//                   {dept.code} - {dept.name}
//                 </SelectItem>
//               ))}
//             </SelectContent>
//           </Select>
//         </div>

//         <div className="w-full lg:w-52">
//           <label htmlFor="position" className="mb-1.5 block text-sm font-medium text-foreground">
//             Position
//           </label>
//           <Select value={position} onValueChange={onPositionChange}>
//             <SelectTrigger id="position">
//               <SelectValue placeholder="All Positions" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="all">All Positions</SelectItem>
//               {positionTypes.map((pos) => (
//                 <SelectItem key={pos.value} value={pos.value}>
//                   {pos.label}
//                 </SelectItem>
//               ))}
//             </SelectContent>
//           </Select>
//         </div>

//         {hasFilters && (
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={onClear}
//             className="text-muted-foreground hover:text-foreground"
//           >
//             <X className="mr-1 h-3.5 w-3.5" />
//             Clear
//           </Button>
//         )}
//       </div>

//       <p className="mt-4 text-sm text-muted-foreground">
//         Showing <span className="font-semibold text-foreground">{resultCount}</span>{" "}
//         {resultCount === 1 ? "position" : "positions"}
//       </p>
//     </div>
//   )
// }

// // pre style
// "use client"

// import { Search, X, Filter } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select"

// interface JobFiltersProps {
//   search: string
//   onSearchChange: (value: string) => void
//   department: string
//   onDepartmentChange: (value: string) => void
//   position: string
//   onPositionChange: (value: string) => void
//   onClear: () => void
//   resultCount: number
//   // Pass real departments from Layer 5 via the Parent Page
//   departmentsList: { id: string; name: string; code: string }[]
// }

// export function JobFilters({
//   search,
//   onSearchChange,
//   department,
//   onDepartmentChange,
//   position,
//   onPositionChange,
//   onClear,
//   resultCount,
//   departmentsList=[],
// }: JobFiltersProps) {
//   const hasFilters = search || department !== "all" || position !== "all"

//   return (
//     <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
//       <div className="flex items-center gap-2 mb-4 text-primary">
//         <Filter className="h-4 w-4" />
//         <h2 className="text-sm font-bold uppercase tracking-widest">Filter Opportunities</h2>
//       </div>

//       <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
//         <div className="flex-1">
//           <Label className="mb-2 block">Keywords</Label>
//           <div className="relative">
//             <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
//             <Input
//               placeholder="Title, specialization, or skills..."
//               value={search}
//               onChange={(e) => onSearchChange(e.target.value)}
//               className="pl-9 h-10"
//             />
//           </div>
//         </div>

//         <div className="w-full lg:w-64">
//           <Label className="mb-2 block">Academic Department</Label>
//           <Select value={department} onValueChange={onDepartmentChange}>
//             <SelectTrigger className="h-10">
//               <SelectValue placeholder="All Departments" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="all">All Departments</SelectItem>
//               {departmentsList.map((dept) => (
//                 <SelectItem key={dept.id} value={dept.id}>
//                   {dept.code} - {dept.name}
//                 </SelectItem>
//               ))}
//             </SelectContent>
//           </Select>
//         </div>

//         <div className="w-full lg:w-56">
//           <Label className="mb-2 block">Position Rank</Label>
//           <Select value={position} onValueChange={onPositionChange}>
//             <SelectTrigger className="h-10">
//               <SelectValue placeholder="All Ranks" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="all">All Ranks</SelectItem>
//               <SelectItem value="Assistant Professor">Assistant Professor</SelectItem>
//               <SelectItem value="Associate Professor">Associate Professor</SelectItem>
//               <SelectItem value="Professor">Professor</SelectItem>
//             </SelectContent>
//           </Select>
//         </div>

//         {hasFilters && (
//           <Button
//             variant="ghost"
//             onClick={onClear}
//             className="h-10 text-destructive hover:bg-destructive/10"
//           >
//             <X className="mr-2 h-4 w-4" />
//             Reset
//           </Button>
//         )}
//       </div>

//       <div className="mt-4 flex items-center justify-between border-t pt-4">
//         <p className="text-xs text-muted-foreground">
//           Found <span className="font-bold text-foreground">{resultCount}</span> matching faculty positions
//         </p>
//       </div>
//     </div>
//   )
// }

// function Label({ children, className, ...props }: any) {
//   return (
//     <label className={`text-[11px] font-bold uppercase tracking-wider text-muted-foreground ${className}`} {...props}>
//       {children}
//     </label>
//   )
// }

// post styling
"use client"

import { Search, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface JobFiltersProps {
  search: string
  onSearchChange: (value: string) => void
  department: string
  onDepartmentChange: (value: string) => void
  position: string
  onPositionChange: (value: string) => void
  onClear: () => void
  resultCount: number
  departmentsList: { id: string; name: string; code: string }[]
}

export function JobFilters({
  search,
  onSearchChange,
  department,
  onDepartmentChange,
  position,
  onPositionChange,
  onClear,
  resultCount,
  departmentsList = [],
}: JobFiltersProps) {
  const hasFilters = search || department !== "all" || position !== "all"

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
        
        {/* Search */}
        <div className="flex-1">
          <label
            htmlFor="search"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Search
          </label>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="search"
              placeholder="Search by title, specialization..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        {/* Department */}
        <div className="w-full lg:w-60">
          <label
            htmlFor="department"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Department
          </label>

          <Select value={department} onValueChange={onDepartmentChange}>
            <SelectTrigger id="department">
              <SelectValue placeholder="All Departments" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {departmentsList.map((dept) => (
                <SelectItem key={dept.id} value={dept.id}>
                  {dept.code} - {dept.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Position */}
        <div className="w-full lg:w-52">
          <label
            htmlFor="position"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Position
          </label>

          <Select value={position} onValueChange={onPositionChange}>
            <SelectTrigger id="position">
              <SelectValue placeholder="All Positions" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">All Positions</SelectItem>
              <SelectItem value="Assistant Professor">Assistant Professor</SelectItem>
              <SelectItem value="Associate Professor">Associate Professor</SelectItem>
              <SelectItem value="Professor">Professor</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Clear Button */}
        {hasFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClear}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="mr-1 h-3.5 w-3.5" />
            Clear
          </Button>
        )}
      </div>

      {/* Result Count */}
      <p className="mt-4 text-sm text-muted-foreground">
        Showing{" "}
        <span className="font-semibold text-foreground">
          {resultCount}
        </span>{" "}
        {resultCount === 1 ? "position" : "positions"}
      </p>
    </div>
  )
}