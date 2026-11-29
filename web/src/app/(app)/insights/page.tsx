"use client";

import { useQuery } from "@tanstack/react-query";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  DataTable,
  EmptyState,
  LoadingBlock,
  Panel,
  type DataColumn,
} from "@/components/ui";
import { api } from "@/lib/api";
import type { FunnelStep } from "@/lib/api-types";

export default function InsightsPage() {
  const insightsQuery = useQuery({
    queryKey: ["insights"],
    queryFn: () => api.insights.get(),
    retry: false,
  });

  if (insightsQuery.isLoading) {
    return <LoadingBlock label="LOADING PRODUCT INSIGHTS..." />;
  }

  if (insightsQuery.isError || !insightsQuery.data) {
    return (
      <EmptyState
        title="INSIGHTS UNAVAILABLE"
        message="Analytics data could not be loaded from the backend API."
        actionLabel="Return to dashboard"
        actionHref="/dashboard"
      />
    );
  }

  const data = insightsQuery.data;
  const maxFunnel = Math.max(1, ...data.funnel.map((f) => f.count));

  const funnelCols: DataColumn<FunnelStep>[] = [
    {
      key: "step",
      header: "FUNNEL STEP",
      render: (r) => <span className="font-mono font-bold">{r.step}</span>,
    },
    {
      key: "count",
      header: "USERS",
      align: "right",
      render: (r) => <span className="font-mono">{r.count}</span>,
    },
    {
      key: "bar",
      header: "CONVERSION BAR",
      render: (r) => {
        const pct = Math.round((r.count / maxFunnel) * 100);
        return (
          <div className="flex items-center gap-3 min-w-[180px]">
            <div className="flex-1 h-4 border-2 border-ink bg-paper">
              <div
                className="h-full bg-accent"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="font-mono text-xs w-10 text-right">{pct}%</span>
          </div>
        );
      },
    },
  ];

  const metricsData = [
    { name: "D1 RET", pct: data.d1_return_rate },
    { name: "D7 RET", pct: data.d7_return_rate },
    { name: "TASK COMP", pct: data.weekly_task_completion },
    { name: "ADHERENCE", pct: data.plan_adherence },
    { name: "REPLAN", pct: data.replan_acceptance },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Insights</h1>
        <p className="text-sm text-muted">
          Retention, task adherence, and onboarding-to-proof funnel metrics.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {metricsData.map((m) => (
          <Panel key={m.name} title={m.name}>
            <p className="font-mono text-3xl font-bold text-ink">
              {Math.round(m.pct)}%
            </p>
          </Panel>
        ))}
      </div>

      <Panel title="CONVERSION FUNNEL">
        <DataTable
          columns={funnelCols}
          rows={data.funnel}
          rowKey={(r) => r.step}
        />
      </Panel>

      <Panel title="RETENTION & ADHERENCE RATES (%)">
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={metricsData}>
              <CartesianGrid stroke="#D4D4D0" strokeDasharray="0" />
              <XAxis
                dataKey="name"
                stroke="#111111"
                tick={{ fontSize: 11, fontFamily: "monospace" }}
              />
              <YAxis
                domain={[0, 100]}
                stroke="#111111"
                tick={{ fontSize: 11, fontFamily: "monospace" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  border: "2px solid #111111",
                  borderRadius: 0,
                }}
              />
              <Bar dataKey="pct" fill="#1F4FFF" isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Panel>
    </div>
  );
}
