import WebsiteHealth from "@/components/ui/Dashboard/WebsiteHealth";
import HealthTrend from "@/components/ui/Dashboard/HealthTrend";
import StatCard from "@/components/ui/StatCard";
import DashboardLayout from "@/components/layout/DashboardLayout";
import RecentScans from "@/components/ui/Dashboard/RecentScans";
import { Box, TriangleAlert, Heart, RefreshCw } from "lucide-react";





export default function Home() {




  const metrics = [
  {
    id: 1,
    title: "Total Scans",
    value: 128,
    icon: Box,
    iconClassName: 'text-primary w-14 h-14'
  },
  {
    id: 2,
    title: "Issues Found",
    value: 24,
    icon: TriangleAlert,
    iconClassName: 'text-danger w-14 h-14'
  },
  {
    id: 3,
    title: "Avg. Health Score",
    value: "38%",
    icon: Heart,
    iconClassName: 'text-success bg-success/20 w-14 h-14 rounded-xl px-2'
  },
  {
    id: 4,
    title: "Active Scans",
    value: 4,
    icon: RefreshCw,
    iconClassName: 'text-primary w-14 h-14'
  },
];





  return (
    <DashboardLayout>
    <section className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <StatCard 
            title={metric.title} 
            value={metric.value} 
            icon={metric.icon}
            iconClassName={metric.iconClassName}
            key={metric.id}
            />
          ))}
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-1 md:grid-cols-2">
          <WebsiteHealth />
          <HealthTrend />
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-8">
          <div className="hidden xl:block lg:col-span-5">
              <RecentScans />
          </div>
          
        </div>
     </section>
    </DashboardLayout>
  );
}
