"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { departments, positionTypes } from "@/lib/mock-data"
import { User, GraduationCap, BookOpen, UserCheck } from "lucide-react"

// ─── Step 1: Personal Information ──────────────────────────────────────
export function PersonalInfoStep() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <User className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Personal Information</h2>
          <p className="text-sm text-muted-foreground">Provide your basic contact details</p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name <span className="text-destructive">*</span></Label>
          <Input id="firstName" placeholder="Enter first name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name <span className="text-destructive">*</span></Label>
          <Input id="lastName" placeholder="Enter last name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email Address <span className="text-destructive">*</span></Label>
          <Input id="email" type="email" placeholder="you@example.com" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number <span className="text-destructive">*</span></Label>
          <Input id="phone" type="tel" placeholder="+91 XXXXX XXXXX" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="dob">Date of Birth</Label>
          <Input id="dob" type="date" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="nationality">Nationality</Label>
          <Input id="nationality" placeholder="e.g., Indian" />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="address">Current Address</Label>
          <Textarea id="address" placeholder="Full postal address" rows={3} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="applyDept">Department <span className="text-destructive">*</span></Label>
          <Select>
            <SelectTrigger id="applyDept">
              <SelectValue placeholder="Select department" />
            </SelectTrigger>
            <SelectContent>
              {departments.map((d) => (
                <SelectItem key={d.code} value={d.code}>
                  {d.code} - {d.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="applyPos">Position <span className="text-destructive">*</span></Label>
          <Select>
            <SelectTrigger id="applyPos">
              <SelectValue placeholder="Select position" />
            </SelectTrigger>
            <SelectContent>
              {positionTypes.map((p) => (
                <SelectItem key={p.value} value={p.value}>
                  {p.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}

// ─── Step 2: Academic Record ───────────────────────────────────────────
export function AcademicRecordStep() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <GraduationCap className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Academic Record</h2>
          <p className="text-sm text-muted-foreground">Your educational qualifications</p>
        </div>
      </div>

      {/* PhD Details */}
      <fieldset className="mb-8">
        <legend className="text-sm font-semibold text-foreground mb-4 pb-2 border-b border-border w-full">
          Doctoral Degree (Ph.D.)
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="phdUniversity">University / Institution <span className="text-destructive">*</span></Label>
            <Input id="phdUniversity" placeholder="e.g., IIT Bombay" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phdField">Field of Study <span className="text-destructive">*</span></Label>
            <Input id="phdField" placeholder="e.g., Computer Science" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phdYear">Year of Completion</Label>
            <Input id="phdYear" type="number" placeholder="2022" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phdThesis">Thesis Title</Label>
            <Input id="phdThesis" placeholder="Title of your doctoral thesis" />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="phdAdvisor">Thesis Advisor</Label>
            <Input id="phdAdvisor" placeholder="Name of your PhD advisor" />
          </div>
        </div>
      </fieldset>

      {/* Master's Details */}
      <fieldset className="mb-8">
        <legend className="text-sm font-semibold text-foreground mb-4 pb-2 border-b border-border w-full">
          {"Master's Degree"}
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="mastersUniv">University / Institution</Label>
            <Input id="mastersUniv" placeholder="e.g., IISc Bangalore" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="mastersField">Field of Study</Label>
            <Input id="mastersField" placeholder="e.g., Electrical Engineering" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="mastersYear">Year of Completion</Label>
            <Input id="mastersYear" type="number" placeholder="2018" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="mastersCgpa">CGPA / Percentage</Label>
            <Input id="mastersCgpa" placeholder="e.g., 9.2/10" />
          </div>
        </div>
      </fieldset>

      {/* Bachelor's Details */}
      <fieldset>
        <legend className="text-sm font-semibold text-foreground mb-4 pb-2 border-b border-border w-full">
          {"Bachelor's Degree"}
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="bachUniv">University / Institution</Label>
            <Input id="bachUniv" placeholder="e.g., NIT Trichy" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="bachField">Field of Study</Label>
            <Input id="bachField" placeholder="e.g., Computer Science" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="bachYear">Year of Completion</Label>
            <Input id="bachYear" type="number" placeholder="2016" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="bachCgpa">CGPA / Percentage</Label>
            <Input id="bachCgpa" placeholder="e.g., 8.5/10" />
          </div>
        </div>
      </fieldset>
    </div>
  )
}

// ─── Step 3: Research & Publications ───────────────────────────────────
export function ResearchStep() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <BookOpen className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Research & Publications</h2>
          <p className="text-sm text-muted-foreground">Details of your research experience and publications</p>
        </div>
      </div>

      <div className="grid gap-5">
        <div className="space-y-2">
          <Label htmlFor="researchArea">Primary Research Area <span className="text-destructive">*</span></Label>
          <Input id="researchArea" placeholder="e.g., Machine Learning, Quantum Computing" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="researchSummary">Research Summary <span className="text-destructive">*</span></Label>
          <Textarea
            id="researchSummary"
            placeholder="Brief description of your research interests and contributions (500 words max)"
            rows={5}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="journalPapers">Journal Publications</Label>
            <Input id="journalPapers" type="number" placeholder="0" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confPapers">Conference Papers</Label>
            <Input id="confPapers" type="number" placeholder="0" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="hIndex">H-Index</Label>
            <Input id="hIndex" type="number" placeholder="0" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="googleScholar">Google Scholar Profile URL</Label>
          <Input id="googleScholar" type="url" placeholder="https://scholar.google.com/citations?user=..." />
        </div>

        <div className="space-y-2">
          <Label htmlFor="keyPublications">Key Publications (list up to 5)</Label>
          <Textarea
            id="keyPublications"
            placeholder="1. Author(s), Title, Journal/Conference, Year&#10;2. Author(s), Title, Journal/Conference, Year"
            rows={6}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="fundedProjects">Funded Research Projects</Label>
          <Textarea
            id="fundedProjects"
            placeholder="List funded projects with funding agency and amount"
            rows={3}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="teachingExp">Teaching Experience</Label>
          <Textarea
            id="teachingExp"
            placeholder="List courses taught with institution name and duration"
            rows={3}
          />
        </div>
      </div>
    </div>
  )
}

// ─── Step 4: References ────────────────────────────────────────────────
export function ReferencesStep() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <UserCheck className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">References</h2>
          <p className="text-sm text-muted-foreground">Provide at least 3 academic referees</p>
        </div>
      </div>

      {[1, 2, 3].map((num) => (
        <fieldset key={num} className="mb-8 last:mb-0">
          <legend className="text-sm font-semibold text-foreground mb-4 pb-2 border-b border-border w-full">
            Referee {num} {num <= 2 && <span className="text-destructive">*</span>}
          </legend>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor={`refName${num}`}>Full Name</Label>
              <Input id={`refName${num}`} placeholder="Prof. / Dr. Full Name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`refDesig${num}`}>Designation</Label>
              <Input id={`refDesig${num}`} placeholder="e.g., Professor" />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`refInst${num}`}>Institution</Label>
              <Input id={`refInst${num}`} placeholder="e.g., IIT Delhi" />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`refEmail${num}`}>Email</Label>
              <Input id={`refEmail${num}`} type="email" placeholder="referee@institution.ac.in" />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`refPhone${num}`}>Phone</Label>
              <Input id={`refPhone${num}`} type="tel" placeholder="+91 XXXXX XXXXX" />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`refRelation${num}`}>Relationship</Label>
              <Input id={`refRelation${num}`} placeholder="e.g., PhD Advisor, Collaborator" />
            </div>
          </div>
        </fieldset>
      ))}

      <div className="rounded-xl border border-border bg-accent/50 p-5 mt-6">
        <h3 className="text-sm font-semibold text-foreground mb-2">Declaration</h3>
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            id="declaration"
            className="mt-1 h-4 w-4 rounded border-border text-primary focus:ring-primary"
          />
          <label htmlFor="declaration" className="text-sm text-muted-foreground leading-relaxed">
            I hereby declare that all information provided in this application is true and correct
            to the best of my knowledge. I understand that any false information may lead to
            disqualification of my candidature.
          </label>
        </div>
      </div>
    </div>
  )
}
