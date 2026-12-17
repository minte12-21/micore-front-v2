import AdminCrud from './AdminCrud';
const fields = [
  { name: 'name', label: 'Name (e.g. Daniel Bekele)', required: true, max: 100 },
  { name: 'role_en', label: 'Role (English)', max: 100 },
  { name: 'role_am', label: 'Role (አማርኛ)', hint: 'optional', max: 100 },
  { name: 'quote_en', label: 'What they said (English)', type: 'textarea', required: true, max: 1000 },
  { name: 'quote_am', label: 'What they said (አማርኛ)', type: 'textarea', hint: 'optional', max: 1000 },
  { name: 'rating', label: 'Stars (1-5)', type: 'number', def: 5, min: 1, maxv: 5 },
  { name: 'image_url', label: 'Photo', type: 'image', hint: 'optional — otherwise the first letters of the name are shown' },
  { name: 'sort_order', label: 'Order (0 = first)', type: 'number', def: 0, min: 0 },
];
export default function AdminTestimonials() {
  return <AdminCrud resource="testimonials" title="testimonials" fields={fields} titleOf={(i) => i.name} subOf={(i) => i.quote_en} imageOf={(i) => i.image_url} />;
}
