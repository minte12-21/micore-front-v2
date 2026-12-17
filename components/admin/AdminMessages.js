import AdminCrud from './AdminCrud';
export default function AdminMessages() {
  return <AdminCrud resource="contacts" title="messages" fields={[]} readOnly titleOf={(i) => `${i.full_name} — ${i.subject}`} subOf={(i) => `${i.email} · ${i.phone} · ${i.message}`} />;
}
