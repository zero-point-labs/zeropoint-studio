import React from "react";
import { ProjectDetail } from "@/components/admin/ProjectDetail";

interface ProjectDetailPageProps {
  params: {
    id: string;
  };
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  return <ProjectDetail projectId={params.id} />;
}
