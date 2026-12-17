import AdminCrud from './AdminCrud';
const fields = [
  { name: 'title_en', label: 'Title (English)', required: true, max: 160 },
  { name: 'title_am', label: 'Title (አማርኛ)', hint: 'optional', max: 160 },
  { name: 'desc_en', label: 'Description (English)', type: 'textarea', max: 500 },
  { name: 'desc_am', label: 'Description (አማርኛ)', type: 'textarea', hint: 'optional', max: 500 },
  { name: 'image_url', label: 'Project image', type: 'image' },
  { name: 'link_url', label: 'Project URL', hint: 'where visitors go when they open it (https://...)', max: 500 },
  { name: 'sort_order', label: 'Order (0 = first)', type: 'number', def: 0, min: 0 },
];
export default function AdminProjects() {
  return <AdminCrud resource="projects" title="projects" fields={fields} titleOf={(i) => i.title_en} subOf={(i) => i.link_url || 'no link'} imageOf={(i) => i.image_url} />;
}
