'use client';

import { Users, Home, Hash, Building2 } from 'lucide-react';
import { statisticsData } from '@/data/statistics';
import {
  StaggerContainer,
  StaggerItem,
  AnimatedCounter,
} from '@/components/shared/MotionPrimitives';

const stats = [
  {
    icon: Users,
    value: statisticsData.population.total,
    label: 'Jiwa penduduk',
    iconClass: 'bg-[#DCFCE7] text-[#166534]',
  },
  {
    icon: Home,
    value: statisticsData.households,
    label: 'Kepala keluarga',
    iconClass: 'bg-[#DCFCE7] text-[#15803D]',
  },
  {
    icon: Hash,
    value: statisticsData.rt,
    label: 'RT aktif (RT 14–17)',
    iconClass: 'bg-[#DCE9DF] text-[#26352C]',
  },
  {
    icon: Building2,
    value: statisticsData.rw,
    label: 'RW (RW 04)',
    iconClass: 'bg-[#DCE9DF] text-[#5B7553]',
  },
];

export function StatsSection() {
  return (
    <section id="stats" className="py-8 md:py-12 bg-white">
      <div className="container-custom">
        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <StaggerItem key={stat.label}>
                <div className="bg-[#F4F8F4] border border-[#E3EDE4] rounded-xl p-4 sm:px-6 sm:py-5 hover:border-[#86A98D] transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#166534] leading-tight">
                        <AnimatedCounter value={stat.value} />
                      </div>
                      <p className="text-xs sm:text-sm text-[#55665C] mt-1 font-medium">
                        {stat.label}
                      </p>
                    </div>
                    <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${stat.iconClass}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
