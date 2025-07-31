import DashboardLayout from '@/components/dashboard/DashboardLayout';
import AdvancedAnalytics from '@/components/dashboard/sections/AdvancedAnalytics';

export default function AdvancedAnalyticsPage() {
  return (
    <DashboardLayout
      title="Advanced Analytics"
      subtitle="Comprehensive performance insights and forecasting"
    >
      <AdvancedAnalytics />
    </DashboardLayout>
  );
}