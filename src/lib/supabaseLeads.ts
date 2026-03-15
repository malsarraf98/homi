import { createClient } from './supabase/client'
import { Lead, LeadNote, LeadStatus, AIBreakdown } from './mockData'
import { leads as mockLeads } from './mockData'

// Fetch all leads for the current user, joining notes
export async function fetchLeads(): Promise<Lead[]> {
  try {
    const supabase = createClient()

    const { data: leadsData, error: leadsError } = await supabase
      .from('leads')
      .select('*')
      .order('ai_score', { ascending: false })

    if (leadsError) {
      console.error('Error fetching leads:', leadsError)
      return []
    }

    if (!leadsData || leadsData.length === 0) {
      return []
    }

    const leadIds = leadsData.map((l: Record<string, unknown>) => l.id as string)

    const { data: notesData, error: notesError } = await supabase
      .from('lead_notes')
      .select('*')
      .in('lead_id', leadIds)
      .order('created_at', { ascending: false })

    if (notesError) {
      console.error('Error fetching notes:', notesError)
    }

    const notesByLeadId: Record<string, LeadNote[]> = {}
    if (notesData) {
      for (const note of notesData as Record<string, unknown>[]) {
        const leadId = note.lead_id as string
        if (!notesByLeadId[leadId]) {
          notesByLeadId[leadId] = []
        }
        notesByLeadId[leadId].push({
          id: note.id as string,
          text: note.text as string,
          timestamp: note.created_at as string,
        })
      }
    }

    return leadsData.map((row: Record<string, unknown>) => ({
      id: row.id as string,
      name: row.name as string,
      email: (row.email as string) ?? '',
      phone: (row.phone as string) ?? '',
      address: (row.address as string) ?? '',
      budget: (row.budget as string) ?? '',
      status: (row.status as LeadStatus) ?? 'New',
      source: (row.source as Lead['source']) ?? 'Website',
      lastActivity: (row.last_activity as string) ?? new Date().toISOString(),
      aiScore: (row.ai_score as number) ?? 0,
      aiBreakdown: (row.ai_breakdown as AIBreakdown) ?? { behavioral: 0, financial: 0, timing: 0, engagement: 0 },
      behavioralSignals: (row.behavioral_signals as string[]) ?? [],
      aiInsight: (row.ai_insight as string) ?? '',
      notes: notesByLeadId[row.id as string] ?? [],
    }))
  } catch (err) {
    console.error('fetchLeads unexpected error:', err)
    return []
  }
}

// Seed mock leads for a new user (called when lead count is 0)
export async function seedLeadsForUser(userId: string): Promise<void> {
  try {
    const supabase = createClient()

    const rows = mockLeads.map((lead) => ({
      user_id: userId,
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      address: lead.address,
      budget: lead.budget,
      status: lead.status,
      source: lead.source,
      last_activity: lead.lastActivity,
      ai_score: lead.aiScore,
      ai_breakdown: lead.aiBreakdown,
      behavioral_signals: lead.behavioralSignals,
      ai_insight: lead.aiInsight,
    }))

    const { error } = await supabase.from('leads').insert(rows)
    if (error) {
      console.error('Error seeding leads:', error)
    }
  } catch (err) {
    console.error('seedLeadsForUser unexpected error:', err)
  }
}

// Update lead status
export async function updateLeadStatus(leadId: string, status: LeadStatus): Promise<void> {
  try {
    const supabase = createClient()

    const { error: updateError } = await supabase
      .from('leads')
      .update({ status })
      .eq('id', leadId)

    if (updateError) {
      console.error('Error updating lead status:', updateError)
      return
    }

    const { data: { user } } = await supabase.auth.getUser()
    if (user) {
      await supabase.from('lead_status_changes').insert({
        lead_id: leadId,
        user_id: user.id,
        new_status: status,
      })
    }
  } catch (err) {
    console.error('updateLeadStatus unexpected error:', err)
  }
}

// Add a note to a lead
export async function addLeadNote(leadId: string, note: LeadNote): Promise<void> {
  try {
    const supabase = createClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      console.error('No authenticated user for addLeadNote')
      return
    }

    const { error } = await supabase.from('lead_notes').insert({
      lead_id: leadId,
      user_id: user.id,
      text: note.text,
    })

    if (error) {
      console.error('Error adding lead note:', error)
    }
  } catch (err) {
    console.error('addLeadNote unexpected error:', err)
  }
}
