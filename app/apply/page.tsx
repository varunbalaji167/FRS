"use client";

import { useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Stepper } from "@/components/apply/stepper";
import {
  PersonalInfoStep,
  AcademicRecordStep,
  ResearchStep,
  ReferencesStep,
} from "@/components/apply/form-steps";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { applicationFormSteps } from "@/lib/mock-data";
import {
  ArrowLeft,
  ArrowRight,
  Send,
  FileText,
  CheckCircle2,
} from "lucide-react";

export default function ApplyPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const totalSteps = applicationFormSteps.length;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSubmit = () => {
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (submitted) {
    return (
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1 flex items-center justify-center px-4 py-20">
          <div className="text-center max-w-md">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
              <CheckCircle2 className="h-8 w-8 text-emerald-600" />
            </div>
            <h1 className="text-2xl font-bold font-serif text-foreground">
              Application Submitted
            </h1>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Your application has been successfully submitted. You will receive
              a confirmation email with your reference number shortly.
            </p>
            <p className="mt-4 text-sm font-medium text-primary">
              Reference: IITI/FAC/2026/XXXX
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button asChild>
                <a href="/dashboard">Track Application</a>
              </Button>
              <Button variant="outline" asChild>
                <a href="/">Return Home</a>
              </Button>
            </div>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Page Header */}
        <div className="bg-primary">
          <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-foreground/10">
                <FileText className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="font-serif text-3xl font-bold text-primary-foreground">
                Application Form
              </h1>
            </div>
            <p className="text-primary-foreground/70 max-w-2xl">
              Complete all four steps to submit your faculty application. Fields
              marked with * are mandatory.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-4xl px-4 py-8 lg:px-8">
          {/* Stepper */}
          <div className="mb-8">
            <Stepper currentStep={currentStep} />
          </div>

          {/* Form Content */}
          <Card className="border border-border">
            <CardContent className="p-6 lg:p-8">
              {currentStep === 1 && <PersonalInfoStep />}
              {currentStep === 2 && <AcademicRecordStep />}
              {currentStep === 3 && <ResearchStep />}
              {currentStep === 4 && <ReferencesStep />}

              {/* Navigation */}
              <div className="mt-8 flex items-center justify-between pt-6 border-t border-border">
                <Button
                  variant="outline"
                  onClick={handlePrev}
                  disabled={currentStep === 1}
                  className="gap-2 bg-transparent"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Previous
                </Button>

                <span className="text-sm text-muted-foreground hidden sm:block">
                  Step {currentStep} of {totalSteps}
                </span>

                {currentStep < totalSteps ? (
                  <Button onClick={handleNext} className="gap-2">
                    Next Step
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-primary-foreground"
                  >
                    <Send className="h-4 w-4" />
                    Submit Application
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
