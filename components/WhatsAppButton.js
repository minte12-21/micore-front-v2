'use client';
import Icon from './Icons';
import { useApp } from './Providers';
import { company } from '@/lib/data';
import './WhatsAppButton.css';

export default function WhatsAppButton() {
  const { t } = useApp();
  return (
    <a className="wa" href={`https://wa.me/${company.phone}`} target="_blank" rel="noopener noreferrer" aria-label={t('wa')} title={t('wa')}>
      <Icon name="whatsapp" size={28} strokeWidth={1.8} />
    </a>
  );
}
