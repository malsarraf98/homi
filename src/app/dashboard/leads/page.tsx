"use client";

import { useState, useCallback, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Lead,
  LeadStatus,
  LeadNote,
  getScoreColor,
  getScoreGlowClass,
  getStatusStyle,
} from "@/lib/mockData";
import { fetchLeads, updateLeadStatus, addLeadNote } from "@/lib/supabaseLeads";
import LeadDetailPanel from "@/components/LeadDetailPanel";

type SortKey = "score-desc" | "score-asc" | "name-asc" | "activity-desc";

function formatActivity(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays}d ago`;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function LeadsContent() {
  const [leadsData, setLeadsData] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<LeadStatus | "All">("All");
  const [sortKey, setSortKey] = useState<SortKey>("score-desc");
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    async function loadLeads() {
      setLoading(true);
      const data = await fetchLeads();
      setLeadsData(data);
      setLoading(false);
    }
    loadLeads();
  }, []);

  // Derive selected lead ID directly from URL — no effect needed
  const selectedLeadId = searchParams.get("id");

  const handleSelectLead = useCallback(
    (id: string) => {
      router.replace(`/dashboard/leads?id=${id}`, { scroll: false });
    },
    [router]
  );

  const handleClosePanel = useCallback(() => {
    router.replace("/dashboard/leads", { scroll: false });
  }, [router]);

  const handleStatusChange = useCallback(async (id: string, status: LeadStatus) => {
    setLeadsData((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status } : l))
    );
    await updateLeadStatus(id, status);
  }, []);

  const handleNoteAdd = useCallback(async (id: string, note: LeadNote) => {
    setLeadsData((prev) =>
      prev.map((l) =>
        l.id === id ? { ...l, notes: [note, ...l.notes] } : l
      )
    );
    await addLeadNote(id, note);
  }, []);

  const selectedLead = leadsData.find((l) => l.id === selectedLeadId) ?? null;

  // Filter & sort
  const filtered = leadsData
    .filter((l) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        l.name.toLowerCase().includes(q) ||
        l.address.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q);
      const matchStatus = statusFilter === "All" || l.status === statusFilter;
      return matchSearch && matchStatus;
    })
    .sort((a, b) => {
      if (sortKey === "score-desc") return b.aiScore - a.aiScore;
      if (sortKey === "score-asc") return a.aiScore - b.aiScore;
      if (sortKey === "name-asc") return a.name.localeCompare(b.name);
      if (sortKey === "activity-desc")
        return (
          new Date(b.lastActivity).getTime() - new Date(a.lastActivity).getTime()
        );
      return 0;
    });

  if (loading) {
    return <div className="p-6 text-[#64748B] text-sm">Loading leads...</div>;
  }

  return (
    <div className="p-6 space-y-4">
      {/* Filters bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, city, email..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#141820] border border-[#1E2738] text-[#F1F5F9] placeholder-[#64748B] text-sm focus:outline-none focus:border-[#3B82F6] transition-colors"
          />
        </div>

        {/* Status filter */}
        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value as LeadStatus | "All")
          }
          className="px-3 py-2.5 rounded-xl bg-[#141820] border border-[#1E2738] text-[#94A3B8] text-sm focus:outline-none focus:border-[#3B82F6] transition-colors"
        >
          <option value="All">All Statuses</option>
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Nurturing">Nurturing</option>
          <option value="Hot">Hot</option>
          <option value="Closed">Closed</option>
        </select>

        {/* Sort */}
        <select
          value={sortKey}
          onChange={(e) => setSortKey(e.target.value as SortKey)}
          className="px-3 py-2.5 rounded-xl bg-[#141820] border border-[#1E2738] text-[#94A3B8] text-sm focus:outline-none focus:border-[#3B82F6] transition-colors"
        >
          <option value="score-desc">Score: High to Low</option>
          <option value="score-asc">Score: Low to High</option>
          <option value="name-asc">Name: A to Z</option>
          <option value="activity-desc">Recent Activity</option>
        </select>
      </div>

      {/* Results count */}
      <p className="text-xs text-[#64748B]">
        Showing {filtered.length} of {leadsData.length} leads
      </p>

      {/* Table */}
      <div className="rounded-2xl border border-[#1E2738] bg-[#141820] overflow-hidden">
        {/* Table header */}
        <div className="hidden md:grid grid-cols-[80px_1fr_120px_140px_110px_110px_100px] gap-4 px-5 py-3 border-b border-[#1E2738] bg-[#0B0E11]/40">
          {["AI Score", "Name", "City", "Budget", "Status", "Source", "Activity"].map(
            (col) => (
              <span
                key={col}
                className="text-xs font-semibold text-[#64748B] uppercase tracking-wider"
              >
                {col}
              </span>
            )
          )}
        </div>

        {/* Rows */}
        <div className="divide-y divide-[#1E2738]">
          {filtered.length === 0 ? (
            <div className="py-16 text-center text-[#64748B] text-sm">
              No leads match your filters.
            </div>
          ) : (
            filtered.map((lead) => {
              const scoreColor = getScoreColor(lead.aiScore);
              const glowClass = getScoreGlowClass(lead.aiScore);
              const statusStyle = getStatusStyle(lead.status);
              const isSelected = selectedLeadId === lead.id;

              return (
                <button
                  key={lead.id}
                  onClick={() => handleSelectLead(lead.id)}
                  className={`w-full text-left px-5 py-4 hover:bg-[#1E2738]/50 transition-colors block ${
                    isSelected ? "bg-[#1E2738]/70" : ""
                  }`}
                >
                  {/* Mobile layout */}
                  <div className="md:hidden flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold shrink-0 ${glowClass}`}
                      style={{ backgroundColor: scoreColor }}
                    >
                      {lead.aiScore}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#F1F5F9] truncate">
                        {lead.name}
                      </p>
                      <p className="text-xs text-[#64748B] truncate">
                        {lead.address} · {lead.budget}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-medium shrink-0 ${statusStyle.bg} ${statusStyle.text}`}
                    >
                      {lead.status}
                    </span>
                  </div>

                  {/* Desktop layout */}
                  <div className="hidden md:grid grid-cols-[80px_1fr_120px_140px_110px_110px_100px] gap-4 items-center">
                    {/* Score */}
                    <div>
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold ${glowClass}`}
                        style={{ backgroundColor: scoreColor }}
                      >
                        {lead.aiScore}
                      </div>
                    </div>

                    {/* Name */}
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#F1F5F9] truncate">
                        {lead.name}
                      </p>
                      <p className="text-xs text-[#64748B] truncate">{lead.email}</p>
                    </div>

                    {/* City */}
                    <span className="text-sm text-[#94A3B8] truncate">
                      {lead.address.replace(", MA", "")}
                    </span>

                    {/* Budget */}
                    <span className="text-sm text-[#94A3B8] truncate">
                      {lead.budget}
                    </span>

                    {/* Status */}
                    <div>
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusStyle.bg} ${statusStyle.text}`}
                      >
                        {lead.status}
                      </span>
                    </div>

                    {/* Source */}
                    <span className="text-sm text-[#94A3B8] truncate">
                      {lead.source}
                    </span>

                    {/* Activity */}
                    <span className="text-xs text-[#64748B]">
                      {formatActivity(lead.lastActivity)}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Detail panel */}
      {selectedLead && (
        <LeadDetailPanel
          lead={selectedLead}
          onClose={handleClosePanel}
          onStatusChange={handleStatusChange}
          onNoteAdd={handleNoteAdd}
        />
      )}
    </div>
  );
}

export default function LeadsPage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 text-[#64748B] text-sm">Loading leads...</div>
      }
    >
      <LeadsContent />
    </Suspense>
  );
}
