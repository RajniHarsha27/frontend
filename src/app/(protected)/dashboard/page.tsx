"use client";

import { useAuth } from "@/hooks/useAuth";
import { PipelineCard } from "@/components/PipelineCard";
import { UserProfile } from "@/components/UserProfile";
import { RunPipelineForm } from "@/features/pipeline/RunPipelineForm";
import { ActiveRunsList } from "@/features/pipeline/ActiveRunsList";
import { RecentRunsList } from "@/features/pipeline/RecentRunsList";
import { PipelineStatusOverview } from "@/features/pipeline/PipelineStatusOverview";

export default function DashboardPage() {
  const { user } = useAuth();
  const firstName = user?.name?.split(" ")[0] ?? "there";

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PipelineCard title={`Welcome back, ${firstName}`} description="Here's what's happening with your Databricks pipelines today.">
        <UserProfile name={user?.name} email={user?.email} image={user?.image} size="lg" />
      </PipelineCard>

      <PipelineCard
        title="Pipeline Status"
        description="Overview of all pipeline runs"
        action={<RunPipelineForm />}
      >
        <PipelineStatusOverview />
      </PipelineCard>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <PipelineCard title="Active Runs" description="Pipelines currently in progress">
          <ActiveRunsList />
        </PipelineCard>

        <PipelineCard title="Recent Runs" description="The latest completed and ongoing runs">
          <RecentRunsList />
        </PipelineCard>
      </div>
    </div>
  );
}
