import React from "react";
import { ClientDetail } from "@/components/admin/ClientDetail";

interface ClientDetailPageProps {
  params: {
    id: string;
  };
}

export default function ClientDetailPage({ params }: ClientDetailPageProps) {
  return <ClientDetail clientId={params.id} />;
}
