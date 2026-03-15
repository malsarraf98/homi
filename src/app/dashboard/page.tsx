"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import {
  Lead,
  getScoreColor,
  getScoreGlowClass,
  getStatusStyle,
  estimatedPipelineValue,
} from "@/lib/mockData";
import { fetchLeads, seedLeadsForUser } from "@/lib/supabaseLeads";
import { createClient } from "@/lib/supabase/client";

function StatCard({
  label,
  value,
  sub,
  color,
}: {
  label: string;
  value: string | number;
  sub?: string;
  color?: string;
}) {
  return (
    <div className="rounded-2xl border border-[#1E2738] bg-[#141820] p-5">
      <p className="text-xs font-medium text-[#64748B] uppercase tracking-wider mb-2">{label}</p>
      <p
        className="text-3xl font-bold text-[#F1F5F9]"
        style={{ color: color, fontFamily: "'Playfair Display', serif" }}
      >
        {value}
      </p>
      {sub && <p className="text-xs text-[#64748B] mt-1">{sub}</p>}
    </div>
  );
}

export default function DashboardPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadLeads() {
      setLoading(true);
      let data = await fetchLeads();

      if (data.length === 0) {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          await seedLeadsForUser(user.id);
          data = await fetchLeads();
        }
      }

      setLeads(data);
      setLoading(false);
    }

    loadLeads();
  }, []);

  if (loading) {
    return <div className="p-6 text-[#64748B]">Loading...</div>;
  }

  const hotLeads = leads.filter((l) => l.status === "Hot");
  const topFive = [...leads].sort((a, b) => b.aiScore - a.aiScore).slice(0, 5);
  const pipeline = estimatedPipelineValue(leads);
  const topLead = topFive[0] ?? null;

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Leads"
          value={leads.length}
          sub="In your pipeline"
        />
        <StatCard
          label="Hot Leads"
          value={hotLeads.length}
          sub="Score 80+ or Hot status"
          color="#EF4444"
        />
        <StatCard
          label="AI Top Picks"
          value={5}
          sub="Highest scoring today"
          color="#3B82F6"
        />
        <StatCard
          label="Est. Pipeline"
          value={pipeline}
          sub="Active leads only"
          color="#10B981"
        />
      </div>

      {/* AI Insight Banner */}
      <div className="rounded-2xl border border-[#3B82F6]/30 bg-gradient-to-r from-[#1e3a5f] to-[#141820] p-6 flex items-start gap-4">
        <div className="w-11 h-11 rounded-xl bg-[#3B82F6]/20 border border-[#3B82F6]/30 flex items-center justify-center shrink-0 text-xl">
          🤖
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold text-[#3B82F6] uppercase tracking-wider">
              Homi AI — Weekly Insight
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] animate-pulse"></span>
          </div>
          <p className="text-sm text-[#F1F5F9] leading-relaxed">
            {topLead ? (
              <>
                Your hottest lead this week is{" "}
                <span className="font-semibold text-[#3B82F6]">{topLead.name}</span> from{" "}
                {topLead.address} — {topLead.aiInsight}
              </>
            ) : (
              "Add leads to your pipeline to get AI-powered insights."
            )}
          </p>
        </div>
      </div>

      {/* Top 5 AI-Ranked Leads */}
      <div className="rounded-2xl border border-[#1E2738] bg-[#141820] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1E2738]">
          <div>
            <h2 className="text-base font-semibold text-[#F1F5F9]">Top 5 AI-Ranked Leads</h2>
            <p className="text-xs text-[#64748B] mt-0.5">Sorted by AI score — highest priority first</p>
          </div>
          <Link
            href="/dashboard/leads"
            className="text-xs font-medium text-[#3B82F6] hover:underline"
          >
            View all leads →
          </Link>
        </div>

        <div className="divide-y divide-[#1E2738]">
          {topFive.map((lead, i) => {
            const scoreColor = getScoreColor(lead.aiScore);
            const glowClass = getScoreGlowClass(lead.aiScore);
            const statusStyle = getStatusStyle(lead.status);

            return (
              <div
                key={lead.id}
                className="flex items-center gap-4 px-6 py-4 hover:bg-[#1E2738]/40 transition-colors"
              >
                {/* Rank */}
                <div className="w-6 text-center text-sm font-bold text-[#64748B]">
                  {i + 1}
                </div>

                {/* Score badge */}
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold shrink-0 ${glowClass}`}
                  style={{ backgroundColor: scoreColor }}
                >
                  {lead.aiScore}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#F1F5F9] truncate">{lead.name}</p>
                  <p className="text-xs text-[#64748B] truncate">{lead.address} · {lead.budget}</p>
                </div>

                {/* Status pill */}
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-medium shrink-0 hidden sm:inline-flex ${statusStyle.bg} ${statusStyle.text}`}
                >
                  {lead.status}
                </span>

                {/* View button */}
                <Link
                  href={`/dashboard/leads?id=${lead.id}`}
                  className="px-3 py-1.5 rounded-lg border border-[#1E2738] text-xs font-medium text-[#94A3B8] hover:border-[#3B82F6] hover:text-[#3B82F6] transition-colors shrink-0"
                >
                  View
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick status summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {(["New", "Contacted", "Nurturing", "Hot", "Closed"] as const).map((status) => {
          const count = leads.filter((l) => l.status === status).length;
          const style = getStatusStyle(status);
          return (
            <div
              key={status}
              className="rounded-xl border border-[#1E2738] bg-[#141820] p-4 text-center"
            >
              <span
                className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium mb-2 ${style.bg} ${style.text}`}
              >
                {status}
              </span>
              <p className="text-2xl font-bold text-[#F1F5F9]">{count}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
