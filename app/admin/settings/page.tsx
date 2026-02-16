import { PasswordSettingsForm } from "@/components/auth/password-form";

export default function AdminSettingsPage() {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Institute Portal Settings
        </h1>
        <p className="text-muted-foreground">
          Manage your administrative security and profile preferences.
        </p>
      </div>
      <PasswordSettingsForm />
    </div>
  );
}
