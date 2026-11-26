import type { Metadata } from 'next';
import { AdminDashboard } from '@/components/AdminDashboard';

export const metadata: Metadata = {
  title: 'Panel de Administración | Cuestionario TFM',
  description: 'Panel protegido para estadísticas, exportación CSV y generación de código QR.',
};

export default function AdminPage() {
  return <AdminDashboard />;
}
