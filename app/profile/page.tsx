import { ProfileBio } from "@/components/profile/profile-bio";
import { ProfileCard } from "@/components/profile/profile-card";
import { ProfileProductions } from "@/components/profile/profile-production.";
import { ProfileSocial } from "@/components/profile/profile-social";

export default function Page() {
  return (
    <main className="min-h-screen container mx-auto">
      <div className="p-6 max-w-auto">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Profile</h1>
          <p className="text-muted-foreground">Your profile description here</p>
        </div>

        {/* Profile Card and Bio Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <ProfileCard />
          <ProfileBio />
        </div>

        {/* Productions */}
        <div>
          <ProfileProductions />
        </div>
      </div>
    </main>
  );
}
