'use client';

import { useParams } from 'next/navigation';
import LeadDetail from '@/components/leads/LeadDetail';

export default function LeadDetailPage() {
  const params = useParams();
  const { id } = params;

  if (!id) return <div>Loading...</div>;

  return (
    <LeadDetail id={id} />
  );
}
