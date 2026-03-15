"use client";

import { useState } from "react";
import {
  Lead,
  LeadStatus,
  LeadNote,
  getScoreColor,
  getScoreGlowClass,
  getStatusStyle,
} from "@/lib/mockData";

interface LeadDetailPanelProps {
  lead: Lead;
  onClose: () => void;
  onStatusChange: (id: string, status: LeadStatus) => void;
  onNoteAdd: (id: string, note: LeadNote) => void;
}

const ALL_STATUSES: LeadStatus[] = ["New", "Contacted", "Nurturing", "Hot", "Closed"];

function ContactRow({ icon, value }: { icon: React.ReactNode; value: string }) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="text-[#64748B] shrink-0">{icon}</span>
      <span className="text-[#94A3B8] truncate">{value}</span>
    </div>
  );
}

function ProgressBar({
  label,
  value,
  max,
  color,
}: {
  label: string;
  value: number;
  max: number;
  color: string;
}) {
  const pct = Math.round((value / max) * 100);
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs text-[#94A3B8]">{label}</span>
        <span className="text-xs font-semibold" style={{ color }}>
          {value}/{max}
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-[#0B0E11] overflow-hidden">
        <div
          className="h-full rounded-full progress-bar"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

export default function LeadDetailPanel({
  lead,
  onClose,
  onStatusChange,
  onNoteAdd,
}: LeadDetailPanelProps) {
  const [noteText, setNoteText] = useState("");

  const scoreColor = getScoreColor(lead.aiScore);
  const glowClass = getScoreGlowClass(lead.aiScore);

  function handleAddNote() {
    if (!noteText.trim()) return;
    const newNote: LeadNote = {
      id: `note-${Date.now()}`,
      text: noteText.trim(),
      timestamp: new Date().toISOString(),
    };
    onNoteAdd(lead.id, newNote);
    setNoteText("");
  }

  function formatDate(iso: string) {
    const d = new Date(iso);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  }

  const sortedNotes = [...lead.notes].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-30 bg-black/50"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed right-0 top-0 bottom-0 z-40 w-full max-w-md bg-[#141820] border-l border-[#1E2738] flex flex-col overflow-hidden slide-in-right">
        {/* Header */}
        <div className="flex items-center gap-4 px-5 py-4 border-b border-[#1E2738] shrink-0">
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center text-white text-sm font-bold shrink-0 ${glowClass}`}
            style={{ backgroundColor: scoreColor }}
          >
            {lead.aiScore}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-base font-semibold text-[#F1F5F9] truncate">{lead.name}</h2>
            <p className="text-xs text-[#64748B] truncate">{lead.address} · {lead.source}</p>
          </div>
          <button
            onClick={onClose}
            className="text-[#64748B] hover:text-[#F1F5F9] transition-colors shrink-0"
            aria-label="Close panel"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {/* Contact Info */}
          <section>
            <h3 className="text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-3">
              Contact Info
            </h3>
            <div className="space-y-2.5">
              <ContactRow
                icon={
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                  </svg>
                }
                value={lead.email}
              />
              <ContactRow
                icon={
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                }
                value={lead.phone}
              />
              <ContactRow
                icon={
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                }
                value={lead.address}
              />
              <ContactRow
                icon={
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                }
                value={lead.budget}
              />
            </div>
          </section>

          {/* Status selector */}
          <section>
            <h3 className="text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-3">
              Status
            </h3>
            <div className="flex flex-wrap gap-2">
              {ALL_STATUSES.map((s) => {
                const style = getStatusStyle(s);
                const isActive = lead.status === s;
                return (
                  <button
                    key={s}
                    onClick={() => onStatusChange(lead.id, s)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${
                      isActive
                        ? `${style.bg} ${style.text} border-transparent`
                        : "bg-transparent border-[#1E2738] text-[#64748B] hover:border-[#2d3a52]"
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </section>

          {/* AI Score Breakdown */}
          <section>
            <h3 className="text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-3">
              AI Score Breakdown
            </h3>
            <div className="rounded-xl border border-[#1E2738] bg-[#0B0E11] p-4 space-y-3.5">
              <ProgressBar
                label="Behavioral"
                value={lead.aiBreakdown.behavioral}
                max={40}
                color="#8B5CF6"
              />
              <ProgressBar
                label="Financial"
                value={lead.aiBreakdown.financial}
                max={30}
                color="#3B82F6"
              />
              <ProgressBar
                label="Timing"
                value={lead.aiBreakdown.timing}
                max={20}
                color="#F59E0B"
              />
              <ProgressBar
                label="Engagement"
                value={lead.aiBreakdown.engagement}
                max={10}
                color="#10B981"
              />
              <div className="pt-2 border-t border-[#1E2738] flex items-center justify-between">
                <span className="text-xs text-[#64748B]">Total Score</span>
                <span
                  className="text-sm font-bold"
                  style={{ color: scoreColor }}
                >
                  {lead.aiScore} / 100
                </span>
              </div>
            </div>
          </section>

          {/* Behavioral Signals */}
          <section>
            <h3 className="text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-3">
              Behavioral Signals
            </h3>
            <ul className="space-y-2">
              {lead.behavioralSignals.map((signal) => (
                <li key={signal} className="flex items-start gap-2.5 text-sm text-[#94A3B8]">
                  <svg
                    className="w-4 h-4 text-[#10B981] mt-0.5 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {signal}
                </li>
              ))}
            </ul>
          </section>

          {/* AI Insight */}
          <section>
            <h3 className="text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-3">
              AI Insight
            </h3>
            <div className="rounded-xl border border-[#8B5CF6]/30 bg-[#2e1f5e]/30 p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-base">🤖</span>
                <span className="text-xs font-semibold text-[#8B5CF6]">Homi AI</span>
              </div>
              <p className="text-sm text-[#C4B5FD] leading-relaxed">{lead.aiInsight}</p>
            </div>
          </section>

          {/* Notes */}
          <section>
            <h3 className="text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-3">
              Notes
            </h3>

            {/* Add note */}
            <div className="mb-4">
              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Add a note about this lead..."
                rows={3}
                className="w-full px-4 py-3 rounded-xl bg-[#0B0E11] border border-[#1E2738] text-[#F1F5F9] placeholder-[#64748B] text-sm focus:outline-none focus:border-[#3B82F6] transition-colors resize-none"
              />
              <button
                onClick={handleAddNote}
                disabled={!noteText.trim()}
                className="mt-2 px-4 py-2 rounded-xl bg-[#3B82F6] text-white text-sm font-semibold hover:bg-[#2563EB] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Add Note
              </button>
            </div>

            {/* Existing notes */}
            {sortedNotes.length === 0 ? (
              <p className="text-sm text-[#64748B] italic">No notes yet. Add your first note above.</p>
            ) : (
              <div className="space-y-3">
                {sortedNotes.map((note) => (
                  <div
                    key={note.id}
                    className="rounded-xl border border-[#1E2738] bg-[#0B0E11] p-4"
                  >
                    <p className="text-sm text-[#F1F5F9] leading-relaxed">{note.text}</p>
                    <p className="text-xs text-[#64748B] mt-2">{formatDate(note.timestamp)}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
