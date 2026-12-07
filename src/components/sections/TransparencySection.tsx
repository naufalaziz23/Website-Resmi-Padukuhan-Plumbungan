import Link from 'next/link';
import { ArrowRight, CheckCircle2, TrendingUp } from 'lucide-react';
import { developmentData, budgetSummary } from '@/data/development';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { cn } from '@/lib/utils';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/shared/MotionPrimitives';

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
}

const statusConfig = {
  selesai: { label: 'Selesai', color: 'bg-emerald-100 text-emerald-800' },
  'dalam-proses': { label: 'Dalam Proses', color: 'bg-blue-100 text-blue-800' },
  perencanaan: { label: 'Perencanaan', color: 'bg-amber-100 text-amber-800' },
};

export function TransparencySection() {
  const projects = developmentData.slice(0, 3);
  const realizationPercent = Math.round((budgetSummary.totalRealized / budgetSummary.totalBudget) * 100);

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <FadeInUp className="flex items-end justify-between mb-10">
          <SectionHeader
            label="Transparansi"
            title="Transparansi Pembangunan"
            description={`Informasi penggunaan anggaran dan progres pembangunan tahun ${budgetSummary.year}.`}
            align="left"
            className="mb-0"
          />
          <Link
            href="/transparansi"
            className="hidden sm:inline-flex items-center gap-1.5 text-brand-green font-medium text-sm hover:gap-3 transition-all flex-shrink-0"
          >
            Lihat semua
            <ArrowRight className="w-4 h-4" />
          </Link>
        </FadeInUp>

        {/* Budget Summary */}
        <FadeInUp delay={0.08} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="md:col-span-1 bg-brand-green text-white rounded-xl p-6 shadow-xs">
            <div className="text-white/75 text-sm mb-1">Total Anggaran {budgetSummary.year}</div>
            <div className="text-2xl font-bold">{formatCurrency(budgetSummary.totalBudget)}</div>
            <div className="mt-4 flex items-center gap-2 text-white/85 text-sm">
              <TrendingUp className="w-4 h-4" />
              <span>Realisasi {realizationPercent}%</span>
            </div>
            <div className="mt-2 bg-white/20 rounded-full h-2 overflow-hidden">
              <div
                className="bg-white rounded-full h-2 transition-all duration-700"
                style={{ width: `${realizationPercent}%` }}
              />
            </div>
          </div>

          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {budgetSummary.categories.slice(0, 4).map((cat) => {
              const pct = Math.round((cat.realized / cat.budget) * 100);
              return (
                <div key={cat.name} className="bg-brand-cream rounded-xl p-4 border border-gray-100 hover:border-brand-green/20 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-brand-dark font-medium text-sm">{cat.name}</span>
                    <span className="text-brand-green font-bold text-sm">{pct}%</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-brand-green rounded-full h-1.5 transition-all duration-700"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="text-brand-muted text-xs mt-1.5">
                    {formatCurrency(cat.realized)} / {formatCurrency(cat.budget)}
                  </div>
                </div>
              );
            })}
          </div>
        </FadeInUp>

        {/* Projects */}
        <StaggerContainer className="space-y-3">
          {projects.map((project) => {
            const status = statusConfig[project.status];
            return (
              <StaggerItem key={project.id}>
                <div className="bg-brand-cream border border-gray-100 rounded-xl p-5 hover:border-brand-green/25 hover:shadow-xs transition-all duration-200">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className="font-semibold text-brand-dark text-sm">{project.title}</h3>
                        <span className={cn('text-xs font-medium px-2 py-0.5 rounded', status.color)}>
                          {status.label}
                        </span>
                      </div>
                      <p className="text-brand-muted text-sm">{project.description}</p>
                      <div className="flex flex-wrap gap-4 mt-2 text-xs text-brand-muted">
                        <span>Anggaran: <strong className="text-brand-dark">{formatCurrency(project.budget)}</strong></span>
                        <span>Sumber: <strong className="text-brand-dark">{project.source}</strong></span>
                        <span>Lokasi: <strong className="text-brand-dark">{project.location}</strong></span>
                      </div>
                    </div>
                    {project.status === 'selesai' && (
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    )}
                  </div>
                  {project.status !== 'selesai' && (
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-xs text-brand-muted mb-1">
                        <span>Progres</span>
                        <span>{project.progress}%</span>
                      </div>
                      <div className="bg-gray-200 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="bg-brand-green rounded-full h-1.5 transition-all duration-700"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
