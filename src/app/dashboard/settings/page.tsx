export default function SettingsPage() {
  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <div className="rounded-2xl border border-[#1E2738] bg-[#141820] p-6">
        <h2 className="text-base font-semibold text-[#F1F5F9] mb-1">Profile</h2>
        <p className="text-sm text-[#64748B] mb-6">Manage your account details.</p>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#94A3B8] mb-2">Full name</label>
            <input
              type="text"
              defaultValue="Jane Davis"
              className="w-full px-4 py-3 rounded-xl bg-[#0B0E11] border border-[#1E2738] text-[#F1F5F9] text-sm focus:outline-none focus:border-[#3B82F6] transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#94A3B8] mb-2">Email</label>
            <input
              type="email"
              defaultValue="jane@homi.ai"
              className="w-full px-4 py-3 rounded-xl bg-[#0B0E11] border border-[#1E2738] text-[#F1F5F9] text-sm focus:outline-none focus:border-[#3B82F6] transition-colors"
            />
          </div>
          <button className="px-6 py-2.5 rounded-xl bg-[#3B82F6] text-white text-sm font-semibold hover:bg-[#2563EB] transition-colors">
            Save changes
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-[#1E2738] bg-[#141820] p-6">
        <h2 className="text-base font-semibold text-[#F1F5F9] mb-1">Plan</h2>
        <p className="text-sm text-[#64748B] mb-4">You are on the Pro plan.</p>
        <div className="flex items-center justify-between p-4 rounded-xl border border-[#3B82F6]/30 bg-[#1e3a5f]/30">
          <div>
            <p className="text-sm font-semibold text-[#F1F5F9]">Homi Pro</p>
            <p className="text-xs text-[#64748B]">$50/month · Renews Apr 15, 2026</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#3B82F6] text-white text-xs font-semibold">Active</span>
        </div>
      </div>
    </div>
  );
}
