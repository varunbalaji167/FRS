import { PasswordSettingsForm } from "@/components/auth/password-form";
import { SiteHeader } from "@/components/site-header";

export default function ApplicantSettingsPage() {
  return (
    <>
      <SiteHeader />
      <div className="max-w-4xl mx-auto p-6 md:p-12 space-y-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">
            Account Settings
          </h1>
          <p className="text-muted-foreground">
            Manage your application portal credentials.
          </p>
        </div>
        <PasswordSettingsForm />
      </div>
    </>
  );
}
