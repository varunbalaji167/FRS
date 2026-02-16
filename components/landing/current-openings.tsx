import Link from "next/link"
import { ArrowRight, Calendar, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { jobOpenings } from "@/lib/mock-data"

export function CurrentOpenings() {
  const featured = jobOpenings.slice(0, 4)

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Current Openings
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground">
            Featured Positions
          </h2>
        </div>
        <Button asChild variant="outline" className="w-fit bg-transparent">
          <Link href="/jobs">
            View All Openings
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {featured.map((job) => (
          <Card
            key={job.id}
            className="group border border-border transition-all hover:border-primary/30 hover:shadow-md"
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <Badge variant="secondary" className="text-xs font-medium">
                      {job.departmentCode}
                    </Badge>
                    <Badge variant="outline" className="text-xs capitalize">
                      {job.position.replace("-", " ")}
                    </Badge>
                  </div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {job.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                    {job.description}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {job.location}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  Deadline: {new Date(job.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                </span>
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <Button asChild variant="ghost" size="sm" className="text-primary hover:text-primary">
                  <Link href={`/jobs?id=${job.id}`}>
                    View Details
                    <ArrowRight className="ml-1 h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
