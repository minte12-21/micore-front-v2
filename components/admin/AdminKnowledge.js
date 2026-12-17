import AdminCrud from './AdminCrud';
const fields = [
  { name: 'title', label: 'Title (e.g. Pricing, Opening hours)', required: true, max: 160 },
  { name: 'content', label: 'What the AI assistant should know', type: 'textarea', required: true, max: 3000 },
  { name: 'sort_order', label: 'Order', type: 'number', def: 0, min: 0 },
];
export default function AdminKnowledge() {
  return <AdminCrud resource="knowledge" title="AI knowledge notes" fields={fields} titleOf={(i) => i.title} subOf={(i) => i.content} />;
}
