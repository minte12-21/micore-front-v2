import AdminGate from '@/components/admin/AdminGate';

export const metadata = { title: 'Admin – Micore Solutions', robots: { index: false, follow: false } };

export default function AdminPage() {
  return <AdminGate />;
}
