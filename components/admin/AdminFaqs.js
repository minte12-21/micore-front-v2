import AdminCrud from './AdminCrud';
const fields = [
  { name: 'q_en', label: 'Question (English)', required: true, max: 255 },
  { name: 'a_en', label: 'Answer (English)', type: 'textarea', required: true, max: 2000 },
  { name: 'q_am', label: 'Question (አማርኛ)', hint: 'optional', max: 255 },
  { name: 'a_am', label: 'Answer (አማርኛ)', type: 'textarea', hint: 'optional', max: 2000 },
  { name: 'keywords', label: 'Keywords for the AI', hint: 'optional, space separated', max: 255 },
  { name: 'sort_order', label: 'Order (0 = first)', type: 'number', def: 0, min: 0 },
];
export default function AdminFaqs() {
  return <AdminCrud resource="faqs" title="FAQs" fields={fields} titleOf={(i) => i.q_en} subOf={(i) => i.a_en} />;
}
