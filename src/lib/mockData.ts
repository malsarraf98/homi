export type LeadStatus = "New" | "Contacted" | "Nurturing" | "Hot" | "Closed";
export type LeadSource =
  | "Zillow"
  | "Realtor.com"
  | "Referral"
  | "Website"
  | "Open House";

export interface LeadNote {
  id: string;
  text: string;
  timestamp: string;
}

export interface AIBreakdown {
  behavioral: number; // max 40
  financial: number;  // max 30
  timing: number;     // max 20
  engagement: number; // max 10
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  budget: string;
  status: LeadStatus;
  source: LeadSource;
  lastActivity: string;
  aiScore: number;
  aiBreakdown: AIBreakdown;
  behavioralSignals: string[];
  aiInsight: string;
  notes: LeadNote[];
}

export const leads: Lead[] = [
  {
    id: "1",
    name: "Sarah Chen",
    email: "sarah.chen@gmail.com",
    phone: "(617) 555-0142",
    address: "Newton, MA",
    budget: "$700,000 - $850,000",
    status: "Hot",
    source: "Zillow",
    lastActivity: "2026-03-14T09:30:00Z",
    aiScore: 94,
    aiBreakdown: { behavioral: 38, financial: 28, timing: 18, engagement: 10 },
    behavioralSignals: [
      "Viewed 18 listings in the past week",
      "Saved 7 properties in Newton and Brookline",
      "Requested 3 private showings",
      "Pre-approved for $750,000",
      "Opened every email within 2 hours",
    ],
    aiInsight:
      "Sarah is exhibiting all the hallmarks of an imminent buyer — high listing engagement, recent pre-approval, and rapid response times signal she is ready to make an offer within 30 days.",
    notes: [
      {
        id: "n1-1",
        text: "Called Sarah — she loves the Newton colonial on Elm St. Scheduling showing for Saturday.",
        timestamp: "2026-03-13T14:00:00Z",
      },
      {
        id: "n1-2",
        text: "Pre-approval letter received from Rocket Mortgage. $750K max.",
        timestamp: "2026-03-10T11:00:00Z",
      },
    ],
  },
  {
    id: "2",
    name: "Marcus Rivera",
    email: "mrivera@outlook.com",
    phone: "(617) 555-0219",
    address: "Brookline, MA",
    budget: "$550,000 - $700,000",
    status: "Hot",
    source: "Referral",
    lastActivity: "2026-03-13T16:45:00Z",
    aiScore: 89,
    aiBreakdown: { behavioral: 35, financial: 27, timing: 17, engagement: 10 },
    behavioralSignals: [
      "Viewed 14 listings this week",
      "Saved 6 properties in Brookline",
      "Attended 2 open houses",
      "Replied to all 4 emails same day",
    ],
    aiInsight:
      "Marcus is a highly engaged buyer referred by a trusted client — his consistent engagement and Brookline focus make him a top-priority prospect for immediate outreach.",
    notes: [
      {
        id: "n2-1",
        text: "Marcus was referred by David Kim. Very motivated, wants to move before school year.",
        timestamp: "2026-03-12T10:00:00Z",
      },
    ],
  },
  {
    id: "3",
    name: "Emily Thornton",
    email: "emily.thornton@yahoo.com",
    phone: "(781) 555-0388",
    address: "Lexington, MA",
    budget: "$900,000 - $1,200,000",
    status: "Hot",
    source: "Realtor.com",
    lastActivity: "2026-03-14T07:00:00Z",
    aiScore: 87,
    aiBreakdown: { behavioral: 34, financial: 29, timing: 15, engagement: 9 },
    behavioralSignals: [
      "Inquired about 5 luxury listings",
      "Pre-approved for $1.1M",
      "Has cash for 30% down payment",
      "Looking to close within 60 days",
    ],
    aiInsight:
      "Emily has strong financial qualifications and a clear timeline, making her a high-value lead who could close quickly with the right luxury property introduction.",
    notes: [],
  },
  {
    id: "4",
    name: "James Okonkwo",
    email: "j.okonkwo@protonmail.com",
    phone: "(617) 555-0471",
    address: "Cambridge, MA",
    budget: "$600,000 - $750,000",
    status: "Nurturing",
    source: "Website",
    lastActivity: "2026-03-11T13:00:00Z",
    aiScore: 76,
    aiBreakdown: { behavioral: 28, financial: 24, timing: 16, engagement: 8 },
    behavioralSignals: [
      "Viewed 9 listings in Cambridge",
      "Downloaded the buyer's guide",
      "Clicked mortgage calculator 4 times",
      "Attended 1 open house in Somerville",
    ],
    aiInsight:
      "James is actively researching the market and shows financial awareness — a personalized follow-up with Cambridge comps could accelerate his decision.",
    notes: [
      {
        id: "n4-1",
        text: "Sent Cambridge market report. James responded positively, wants more info on condos.",
        timestamp: "2026-03-09T09:00:00Z",
      },
    ],
  },
  {
    id: "5",
    name: "Priya Patel",
    email: "priya.patel@gmail.com",
    phone: "(978) 555-0122",
    address: "Weston, MA",
    budget: "$1,000,000 - $1,500,000",
    status: "Contacted",
    source: "Referral",
    lastActivity: "2026-03-10T15:30:00Z",
    aiScore: 72,
    aiBreakdown: { behavioral: 26, financial: 28, timing: 12, engagement: 6 },
    behavioralSignals: [
      "Viewed 6 luxury listings in Weston",
      "Pre-approved for $1.3M",
      "Inquired about school districts",
    ],
    aiInsight:
      "Priya has exceptional financial capacity and a referral relationship — her slower engagement suggests she is still in early stages but warrants consistent nurturing.",
    notes: [],
  },
  {
    id: "6",
    name: "Derek Walsh",
    email: "dwalsh1985@gmail.com",
    phone: "(617) 555-0356",
    address: "Somerville, MA",
    budget: "$450,000 - $600,000",
    status: "New",
    source: "Zillow",
    lastActivity: "2026-03-14T11:00:00Z",
    aiScore: 68,
    aiBreakdown: { behavioral: 25, financial: 20, timing: 14, engagement: 9 },
    behavioralSignals: [
      "Viewed 8 listings today",
      "Saved 3 properties in Somerville",
      "Opened inquiry email within 1 hour",
    ],
    aiInsight:
      "Derek is a fresh lead showing strong initial interest — fast follow-up within the next 24 hours will significantly improve conversion likelihood.",
    notes: [],
  },
  {
    id: "7",
    name: "Natalie Brooks",
    email: "natalie.brooks@icloud.com",
    phone: "(781) 555-0293",
    address: "Wellesley, MA",
    budget: "$800,000 - $1,000,000",
    status: "Hot",
    source: "Open House",
    lastActivity: "2026-03-13T18:00:00Z",
    aiScore: 85,
    aiBreakdown: { behavioral: 33, financial: 26, timing: 17, engagement: 9 },
    behavioralSignals: [
      "Attended 3 open houses this month",
      "Followed up by phone after each visit",
      "Saved 5 Wellesley properties",
      "Pre-approved for $950K",
    ],
    aiInsight:
      "Natalie's in-person open house engagement combined with her financial pre-approval makes her a conversion-ready lead who responds best to live showings.",
    notes: [
      {
        id: "n7-1",
        text: "Met Natalie at the Wellesley Hills open house. Very interested in the colonial on Cedar Rd.",
        timestamp: "2026-03-11T17:00:00Z",
      },
    ],
  },
  {
    id: "8",
    name: "Tom Fitzgerald",
    email: "tfitz@comcast.net",
    phone: "(617) 555-0587",
    address: "Medford, MA",
    budget: "$400,000 - $550,000",
    status: "Nurturing",
    source: "Realtor.com",
    lastActivity: "2026-03-08T10:00:00Z",
    aiScore: 63,
    aiBreakdown: { behavioral: 22, financial: 19, timing: 14, engagement: 8 },
    behavioralSignals: [
      "Viewed 10 listings over 2 weeks",
      "Clicked price reduction alerts 3 times",
      "Opened 5 of 6 email campaigns",
    ],
    aiInsight:
      "Tom is price-sensitive but consistently engaged — highlighting value-priced listings with recent reductions could trigger a move to active showings.",
    notes: [],
  },
  {
    id: "9",
    name: "Angela Kim",
    email: "angela.kim@gmail.com",
    phone: "(617) 555-0614",
    address: "Jamaica Plain, MA",
    budget: "$500,000 - $650,000",
    status: "Contacted",
    source: "Zillow",
    lastActivity: "2026-03-12T09:00:00Z",
    aiScore: 70,
    aiBreakdown: { behavioral: 26, financial: 22, timing: 14, engagement: 8 },
    behavioralSignals: [
      "Viewed 11 listings in JP and Roslindale",
      "Saved 4 multi-family properties",
      "Asked about rental income potential",
    ],
    aiInsight:
      "Angela's interest in investment potential multi-families signals a value-driven buyer — connect her with properties showing strong rental yields to accelerate engagement.",
    notes: [],
  },
  {
    id: "10",
    name: "Robert Huang",
    email: "rob.huang@hotmail.com",
    phone: "(617) 555-0778",
    address: "Arlington, MA",
    budget: "$600,000 - $800,000",
    status: "Closed",
    source: "Referral",
    lastActivity: "2026-02-28T12:00:00Z",
    aiScore: 91,
    aiBreakdown: { behavioral: 37, financial: 27, timing: 18, engagement: 9 },
    behavioralSignals: [
      "Closed on Arlington property Feb 28",
      "Highly engaged throughout process",
      "Referred 2 new leads post-close",
    ],
    aiInsight:
      "Robert successfully closed on his dream home — he has already referred two friends and represents a strong long-term relationship asset.",
    notes: [
      {
        id: "n10-1",
        text: "Closing completed! Robert is thrilled with the property. Sending gift basket.",
        timestamp: "2026-02-28T15:00:00Z",
      },
    ],
  },
  {
    id: "11",
    name: "Samantha Ito",
    email: "sam.ito@gmail.com",
    phone: "(781) 555-0431",
    address: "Needham, MA",
    budget: "$650,000 - $850,000",
    status: "New",
    source: "Website",
    lastActivity: "2026-03-14T08:00:00Z",
    aiScore: 61,
    aiBreakdown: { behavioral: 22, financial: 21, timing: 12, engagement: 6 },
    behavioralSignals: [
      "Signed up for property alerts",
      "Viewed 5 listings on website",
      "Downloaded school district report",
    ],
    aiInsight:
      "Samantha is an early-stage lead focused on family needs — sending a personalized Needham neighborhood guide would be a strong first touch.",
    notes: [],
  },
  {
    id: "12",
    name: "Kevin O'Brien",
    email: "kob1972@gmail.com",
    phone: "(617) 555-0829",
    address: "Dorchester, MA",
    budget: "$350,000 - $475,000",
    status: "Nurturing",
    source: "Open House",
    lastActivity: "2026-03-09T14:00:00Z",
    aiScore: 58,
    aiBreakdown: { behavioral: 20, financial: 16, timing: 14, engagement: 8 },
    behavioralSignals: [
      "Attended 1 open house",
      "Viewed 7 listings in Dorchester",
      "Asked about first-time buyer programs",
    ],
    aiInsight:
      "Kevin is a first-time buyer who needs educational support — connecting him with down payment assistance programs will build trust and move him forward.",
    notes: [],
  },
  {
    id: "13",
    name: "Linda Park",
    email: "linda.park@yahoo.com",
    phone: "(617) 555-0935",
    address: "Brighton, MA",
    budget: "$475,000 - $600,000",
    status: "Contacted",
    source: "Realtor.com",
    lastActivity: "2026-03-11T11:30:00Z",
    aiScore: 66,
    aiBreakdown: { behavioral: 24, financial: 20, timing: 14, engagement: 8 },
    behavioralSignals: [
      "Viewed 9 listings in Brighton and Allston",
      "Clicked 3 virtual tour links",
      "Replied to initial outreach",
    ],
    aiInsight:
      "Linda's virtual tour engagement suggests remote browsing — scheduling an in-person showing would be a strong conversion step given her budget fit.",
    notes: [],
  },
  {
    id: "14",
    name: "Carlos Mendez",
    email: "c.mendez@gmail.com",
    phone: "(617) 555-0163",
    address: "Hyde Park, MA",
    budget: "$380,000 - $500,000",
    status: "New",
    source: "Zillow",
    lastActivity: "2026-03-14T10:00:00Z",
    aiScore: 55,
    aiBreakdown: { behavioral: 20, financial: 15, timing: 13, engagement: 7 },
    behavioralSignals: [
      "Submitted Zillow inquiry today",
      "Viewed 4 listings in Hyde Park",
      "Saved 1 property",
    ],
    aiInsight:
      "Carlos is a brand-new lead — quick personalized outreach referencing his saved property can establish rapport before competitors reach him.",
    notes: [],
  },
  {
    id: "15",
    name: "Diana Ross",
    email: "dross_ma@outlook.com",
    phone: "(781) 555-0274",
    address: "Framingham, MA",
    budget: "$420,000 - $560,000",
    status: "Nurturing",
    source: "Website",
    lastActivity: "2026-03-07T16:00:00Z",
    aiScore: 52,
    aiBreakdown: { behavioral: 18, financial: 16, timing: 11, engagement: 7 },
    behavioralSignals: [
      "Subscribed to weekly listing emails",
      "Viewed 6 properties in Framingham",
      "Has not responded to last 2 emails",
    ],
    aiInsight:
      "Diana's engagement has cooled — try a pattern interrupt like a price drop alert or a personalized video message to re-engage this lead.",
    notes: [],
  },
  {
    id: "16",
    name: "Michael Torres",
    email: "mtorres88@gmail.com",
    phone: "(617) 555-0342",
    address: "East Boston, MA",
    budget: "$400,000 - $520,000",
    status: "Contacted",
    source: "Open House",
    lastActivity: "2026-03-10T13:00:00Z",
    aiScore: 64,
    aiBreakdown: { behavioral: 23, financial: 19, timing: 14, engagement: 8 },
    behavioralSignals: [
      "Attended East Boston open house",
      "Asked detailed questions about neighborhood",
      "Viewed 7 nearby listings after visit",
    ],
    aiInsight:
      "Michael's detailed in-person questions reveal genuine interest — a follow-up with East Boston neighborhood stats would resonate strongly with him.",
    notes: [],
  },
  {
    id: "17",
    name: "Sophie Larson",
    email: "sophielarson@icloud.com",
    phone: "(617) 555-0415",
    address: "South End, MA",
    budget: "$750,000 - $950,000",
    status: "Hot",
    source: "Referral",
    lastActivity: "2026-03-13T14:00:00Z",
    aiScore: 82,
    aiBreakdown: { behavioral: 32, financial: 26, timing: 16, engagement: 8 },
    behavioralSignals: [
      "Pre-approved for $900K",
      "Viewed 11 South End listings",
      "Referred by top client Jane Mills",
      "Scheduled 2 showings this week",
    ],
    aiInsight:
      "Sophie comes with a warm referral and a clear budget — her scheduled showings indicate she is in active decision mode and needs a smooth experience.",
    notes: [],
  },
  {
    id: "18",
    name: "Aaron Goldstein",
    email: "aaron.g@gmail.com",
    phone: "(617) 555-0598",
    address: "Watertown, MA",
    budget: "$550,000 - $700,000",
    status: "Nurturing",
    source: "Zillow",
    lastActivity: "2026-03-06T10:00:00Z",
    aiScore: 57,
    aiBreakdown: { behavioral: 20, financial: 19, timing: 11, engagement: 7 },
    behavioralSignals: [
      "Viewed 8 Watertown listings",
      "Clicked mortgage calculator twice",
      "Opened 3 of 5 emails",
    ],
    aiInsight:
      "Aaron is quietly researching the Watertown market — a comparative market analysis sent directly to him could prompt a meaningful conversation.",
    notes: [],
  },
  {
    id: "19",
    name: "Rachel Nguyen",
    email: "racheln@yahoo.com",
    phone: "(617) 555-0661",
    address: "Quincy, MA",
    budget: "$420,000 - $560,000",
    status: "New",
    source: "Realtor.com",
    lastActivity: "2026-03-14T06:30:00Z",
    aiScore: 59,
    aiBreakdown: { behavioral: 21, financial: 17, timing: 13, engagement: 8 },
    behavioralSignals: [
      "Created Realtor.com profile today",
      "Viewed 5 listings in Quincy",
      "Saved 2 condos",
    ],
    aiInsight:
      "Rachel just entered the market — early outreach with a Quincy condo guide will establish you as her trusted agent before she explores further.",
    notes: [],
  },
  {
    id: "20",
    name: "William Grant",
    email: "wgrant@comcast.net",
    phone: "(617) 555-0753",
    address: "Milton, MA",
    budget: "$700,000 - $900,000",
    status: "Closed",
    source: "Referral",
    lastActivity: "2026-03-01T12:00:00Z",
    aiScore: 88,
    aiBreakdown: { behavioral: 34, financial: 27, timing: 18, engagement: 9 },
    behavioralSignals: [
      "Closed on Milton home March 1",
      "Smooth transaction, no contingency issues",
      "Left 5-star Google review",
    ],
    aiInsight:
      "William closed successfully and left a glowing review — follow up in 6 months to discuss appreciation and referral opportunities.",
    notes: [],
  },
  {
    id: "21",
    name: "Tanya Moreira",
    email: "tmoreira@gmail.com",
    phone: "(617) 555-0824",
    address: "Malden, MA",
    budget: "$370,000 - $490,000",
    status: "Contacted",
    source: "Zillow",
    lastActivity: "2026-03-11T09:00:00Z",
    aiScore: 62,
    aiBreakdown: { behavioral: 22, financial: 18, timing: 14, engagement: 8 },
    behavioralSignals: [
      "Viewed 8 Malden listings",
      "Responded to initial email",
      "Asked about commuter rail access",
    ],
    aiInsight:
      "Tanya's commuter rail question is a key insight — highlighting proximity to MBTA stations in your listings will align directly with her priorities.",
    notes: [],
  },
  {
    id: "22",
    name: "Nathan Osei",
    email: "n.osei@protonmail.com",
    phone: "(617) 555-0917",
    address: "Waltham, MA",
    budget: "$500,000 - $650,000",
    status: "Nurturing",
    source: "Website",
    lastActivity: "2026-03-05T15:00:00Z",
    aiScore: 49,
    aiBreakdown: { behavioral: 17, financial: 16, timing: 10, engagement: 6 },
    behavioralSignals: [
      "Viewed 6 Waltham listings over 3 weeks",
      "Has not opened last 3 emails",
      "Visited website 2x last month",
    ],
    aiInsight:
      "Nathan's engagement has stalled — consider a re-engagement campaign with a fresh angle like a new listing alert matching his saved searches.",
    notes: [],
  },
  {
    id: "23",
    name: "Heather Simmons",
    email: "heather.s@gmail.com",
    phone: "(781) 555-0182",
    address: "Woburn, MA",
    budget: "$450,000 - $580,000",
    status: "New",
    source: "Open House",
    lastActivity: "2026-03-14T12:00:00Z",
    aiScore: 65,
    aiBreakdown: { behavioral: 24, financial: 19, timing: 14, engagement: 8 },
    behavioralSignals: [
      "Attended open house this morning",
      "Picked up listing brochure",
      "Left contact card voluntarily",
    ],
    aiInsight:
      "Heather proactively left her contact at the open house — this self-qualification behavior is a strong buying signal worth immediate follow-up.",
    notes: [],
  },
  {
    id: "24",
    name: "George Abara",
    email: "gabara@gmail.com",
    phone: "(617) 555-0256",
    address: "Roxbury, MA",
    budget: "$360,000 - $470,000",
    status: "Nurturing",
    source: "Realtor.com",
    lastActivity: "2026-03-08T11:00:00Z",
    aiScore: 51,
    aiBreakdown: { behavioral: 18, financial: 15, timing: 11, engagement: 7 },
    behavioralSignals: [
      "Viewed 7 listings in Roxbury",
      "Saved 2 properties",
      "Opened 2 of 5 emails",
    ],
    aiInsight:
      "George is a passive researcher — a phone call with a genuine market update could shift him from passive to active engagement.",
    notes: [],
  },
  {
    id: "25",
    name: "Chloe Manning",
    email: "chloe.manning@icloud.com",
    phone: "(617) 555-0389",
    address: "Beacon Hill, MA",
    budget: "$850,000 - $1,100,000",
    status: "Hot",
    source: "Referral",
    lastActivity: "2026-03-13T10:00:00Z",
    aiScore: 83,
    aiBreakdown: { behavioral: 32, financial: 27, timing: 16, engagement: 8 },
    behavioralSignals: [
      "Pre-approved for $1.05M",
      "Viewed 10 Beacon Hill listings",
      "Referred by attorney David Lee",
      "Ready to close within 45 days",
    ],
    aiInsight:
      "Chloe has legal and financial backing and a clear timeline — introducing her to off-market Beacon Hill properties could seal this deal quickly.",
    notes: [],
  },
  {
    id: "26",
    name: "Felix Wagner",
    email: "felix.wagner@gmail.com",
    phone: "(617) 555-0472",
    address: "South Boston, MA",
    budget: "$550,000 - $700,000",
    status: "Contacted",
    source: "Zillow",
    lastActivity: "2026-03-12T14:00:00Z",
    aiScore: 69,
    aiBreakdown: { behavioral: 25, financial: 22, timing: 14, engagement: 8 },
    behavioralSignals: [
      "Viewed 10 South Boston listings",
      "Favorited 4 properties",
      "Replied to follow-up email",
    ],
    aiInsight:
      "Felix is methodically comparing options in Southie — sharing a curated shortlist based on his saved properties will accelerate his decision.",
    notes: [],
  },
  {
    id: "27",
    name: "Isabelle Dupont",
    email: "isabelle.d@outlook.com",
    phone: "(617) 555-0545",
    address: "Charlestown, MA",
    budget: "$650,000 - $820,000",
    status: "Nurturing",
    source: "Website",
    lastActivity: "2026-03-09T13:00:00Z",
    aiScore: 60,
    aiBreakdown: { behavioral: 22, financial: 20, timing: 12, engagement: 6 },
    behavioralSignals: [
      "Viewed 8 Charlestown townhouses",
      "Downloaded neighborhood guide",
      "Clicked virtual tour 3 times",
    ],
    aiInsight:
      "Isabelle's repeated virtual tour clicks suggest she cannot visit in person — offering a live video walkthrough could break through this barrier.",
    notes: [],
  },
  {
    id: "28",
    name: "Marcus Webb",
    email: "mwebb@protonmail.com",
    phone: "(617) 555-0638",
    address: "Back Bay, MA",
    budget: "$900,000 - $1,300,000",
    status: "Hot",
    source: "Referral",
    lastActivity: "2026-03-14T08:30:00Z",
    aiScore: 90,
    aiBreakdown: { behavioral: 36, financial: 28, timing: 17, engagement: 9 },
    behavioralSignals: [
      "Pre-approved for $1.25M",
      "Viewed 13 Back Bay listings",
      "Referred by mortgage broker Tim Hayes",
      "Asked for off-market inventory",
    ],
    aiInsight:
      "Marcus's request for off-market properties signals a sophisticated buyer at the ready — exclusive inventory access would be a compelling differentiator here.",
    notes: [],
  },
  {
    id: "29",
    name: "Grace Owusu",
    email: "g.owusu@gmail.com",
    phone: "(617) 555-0721",
    address: "Fenway, MA",
    budget: "$480,000 - $620,000",
    status: "New",
    source: "Realtor.com",
    lastActivity: "2026-03-14T09:00:00Z",
    aiScore: 56,
    aiBreakdown: { behavioral: 20, financial: 18, timing: 11, engagement: 7 },
    behavioralSignals: [
      "Submitted Realtor.com inquiry",
      "Viewed 5 Fenway condos",
      "Saved 2 studio listings",
    ],
    aiInsight:
      "Grace is just entering the Fenway condo market — an introductory call to understand her timeline and must-haves would be a high-value first step.",
    notes: [],
  },
  {
    id: "30",
    name: "Oscar Delgado",
    email: "oscar.d85@gmail.com",
    phone: "(617) 555-0894",
    address: "Roslindale, MA",
    budget: "$420,000 - $540,000",
    status: "Contacted",
    source: "Open House",
    lastActivity: "2026-03-11T16:00:00Z",
    aiScore: 67,
    aiBreakdown: { behavioral: 24, financial: 20, timing: 15, engagement: 8 },
    behavioralSignals: [
      "Attended 2 Roslindale open houses",
      "Very engaged in walkthrough conversations",
      "Pre-qualified up to $520K",
    ],
    aiInsight:
      "Oscar's open house enthusiasm and pre-qualification suggest he is ready but needs the right property fit — a curated showing tour could close this gap.",
    notes: [],
  },
  {
    id: "31",
    name: "Vivian Chu",
    email: "vchu@icloud.com",
    phone: "(617) 555-0167",
    address: "Allston, MA",
    budget: "$380,000 - $500,000",
    status: "Nurturing",
    source: "Zillow",
    lastActivity: "2026-03-07T12:00:00Z",
    aiScore: 54,
    aiBreakdown: { behavioral: 19, financial: 16, timing: 12, engagement: 7 },
    behavioralSignals: [
      "Viewed 7 Allston listings",
      "Clicked price comparison tool",
      "Opened 3 of 6 emails",
    ],
    aiInsight:
      "Vivian is price-conscious and doing her own research — sending a detailed value analysis comparing Allston to Brighton prices could help her see the opportunity.",
    notes: [],
  },
  {
    id: "32",
    name: "Patrick Malone",
    email: "pmalone@comcast.net",
    phone: "(617) 555-0249",
    address: "West Roxbury, MA",
    budget: "$500,000 - $650,000",
    status: "Closed",
    source: "Open House",
    lastActivity: "2026-02-15T12:00:00Z",
    aiScore: 86,
    aiBreakdown: { behavioral: 33, financial: 26, timing: 18, engagement: 9 },
    behavioralSignals: [
      "Closed on West Roxbury home",
      "Smooth 30-day close",
      "Referred one friend already",
    ],
    aiInsight:
      "Patrick closed and referred a friend within weeks — maintain this relationship with quarterly check-ins to drive more referrals.",
    notes: [],
  },
  {
    id: "33",
    name: "Hannah Lee",
    email: "hannah.lee22@gmail.com",
    phone: "(617) 555-0332",
    address: "Chestnut Hill, MA",
    budget: "$750,000 - $950,000",
    status: "Contacted",
    source: "Referral",
    lastActivity: "2026-03-12T11:00:00Z",
    aiScore: 73,
    aiBreakdown: { behavioral: 27, financial: 25, timing: 14, engagement: 7 },
    behavioralSignals: [
      "Referred by past client Amy Tran",
      "Viewed 8 Chestnut Hill listings",
      "Pre-approved for $900K",
    ],
    aiInsight:
      "Hannah's referral origin and strong pre-approval make her a solid prospect — a warm call mentioning Amy's recommendation will build instant trust.",
    notes: [],
  },
  {
    id: "34",
    name: "David Russo",
    email: "d.russo@yahoo.com",
    phone: "(617) 555-0415",
    address: "Brookline, MA",
    budget: "$600,000 - $780,000",
    status: "Nurturing",
    source: "Realtor.com",
    lastActivity: "2026-03-08T14:00:00Z",
    aiScore: 61,
    aiBreakdown: { behavioral: 22, financial: 20, timing: 12, engagement: 7 },
    behavioralSignals: [
      "Viewed 9 Brookline listings",
      "Used search filters extensively",
      "Bookmarked 3 new construction homes",
    ],
    aiInsight:
      "David's interest in new construction is a differentiator — connecting him with builder relationships and pre-sale opportunities could be a compelling value-add.",
    notes: [],
  },
  {
    id: "35",
    name: "Mia Johansson",
    email: "mia.j@gmail.com",
    phone: "(617) 555-0508",
    address: "Newton, MA",
    budget: "$800,000 - $1,050,000",
    status: "Hot",
    source: "Zillow",
    lastActivity: "2026-03-13T15:00:00Z",
    aiScore: 81,
    aiBreakdown: { behavioral: 31, financial: 26, timing: 16, engagement: 8 },
    behavioralSignals: [
      "Viewed 12 Newton listings this week",
      "Scheduled showing for Tuesday",
      "Pre-approved for $1M",
      "Saved 5 Newton properties",
    ],
    aiInsight:
      "Mia is in active search mode in Newton with a confirmed showing — ensuring a smooth experience this week could accelerate her to an offer.",
    notes: [],
  },
  {
    id: "36",
    name: "Victor Nwosu",
    email: "v.nwosu@outlook.com",
    phone: "(617) 555-0681",
    address: "Mattapan, MA",
    budget: "$320,000 - $430,000",
    status: "New",
    source: "Zillow",
    lastActivity: "2026-03-14T07:30:00Z",
    aiScore: 48,
    aiBreakdown: { behavioral: 17, financial: 14, timing: 11, engagement: 6 },
    behavioralSignals: [
      "Just submitted Zillow inquiry",
      "Viewed 3 listings in Mattapan",
    ],
    aiInsight:
      "Victor is a very early-stage lead — a friendly introduction email with an easy call-to-action will set the tone without overwhelming him.",
    notes: [],
  },
  {
    id: "37",
    name: "Olivia Hart",
    email: "olivia.h@icloud.com",
    phone: "(617) 555-0764",
    address: "Dedham, MA",
    budget: "$450,000 - $590,000",
    status: "Contacted",
    source: "Website",
    lastActivity: "2026-03-12T16:00:00Z",
    aiScore: 65,
    aiBreakdown: { behavioral: 24, financial: 19, timing: 14, engagement: 8 },
    behavioralSignals: [
      "Signed up via website contact form",
      "Viewed 8 Dedham listings",
      "Replied to welcome email",
    ],
    aiInsight:
      "Olivia self-initiated contact through your website — this intent signal is strong, and personalizing follow-ups with Dedham-specific data will increase her confidence.",
    notes: [],
  },
  {
    id: "38",
    name: "Samuel Park",
    email: "sam.park@gmail.com",
    phone: "(617) 555-0837",
    address: "Revere, MA",
    budget: "$380,000 - $490,000",
    status: "Nurturing",
    source: "Open House",
    lastActivity: "2026-03-06T13:00:00Z",
    aiScore: 53,
    aiBreakdown: { behavioral: 19, financial: 15, timing: 12, engagement: 7 },
    behavioralSignals: [
      "Attended 1 Revere open house",
      "Viewed 6 listings since then",
      "Opened 2 of 4 emails",
    ],
    aiInsight:
      "Samuel showed initial enthusiasm at the open house but has since slowed down — re-engaging with a new price range listing in Revere could reignite his interest.",
    notes: [],
  },
  {
    id: "39",
    name: "Elena Petrov",
    email: "elena.petrov@gmail.com",
    phone: "(617) 555-0920",
    address: "Belmont, MA",
    budget: "$700,000 - $900,000",
    status: "Nurturing",
    source: "Referral",
    lastActivity: "2026-03-09T10:00:00Z",
    aiScore: 74,
    aiBreakdown: { behavioral: 27, financial: 25, timing: 15, engagement: 7 },
    behavioralSignals: [
      "Referred by architect friend",
      "Interested in historic homes",
      "Viewed 9 Belmont listings",
      "Pre-approved for $850K",
    ],
    aiInsight:
      "Elena's referral source and interest in historic architecture create a natural opportunity to invite her to a curated historic homes tour in Belmont.",
    notes: [],
  },
  {
    id: "40",
    name: "Isaac Morgan",
    email: "i.morgan@protonmail.com",
    phone: "(617) 555-0103",
    address: "Winthrop, MA",
    budget: "$420,000 - $540,000",
    status: "Contacted",
    source: "Realtor.com",
    lastActivity: "2026-03-11T10:00:00Z",
    aiScore: 63,
    aiBreakdown: { behavioral: 23, financial: 19, timing: 13, engagement: 8 },
    behavioralSignals: [
      "Viewed 8 Winthrop listings",
      "Liked waterfront properties",
      "Responded to email inquiry",
    ],
    aiInsight:
      "Isaac's waterfront preference is a clear buying motivation — highlighting Winthrop's oceanfront value compared to Marblehead and Swampscott will resonate strongly.",
    notes: [],
  },
  {
    id: "41",
    name: "Fiona Blake",
    email: "fiona.blake@yahoo.com",
    phone: "(617) 555-0276",
    address: "Canton, MA",
    budget: "$500,000 - $660,000",
    status: "New",
    source: "Zillow",
    lastActivity: "2026-03-14T11:30:00Z",
    aiScore: 60,
    aiBreakdown: { behavioral: 21, financial: 19, timing: 13, engagement: 7 },
    behavioralSignals: [
      "Submitted Zillow inquiry this morning",
      "Viewed 6 Canton listings",
      "Saved 3 single-family homes",
    ],
    aiInsight:
      "Fiona's single-family focus and fresh inquiry make her a warm lead — reach out within the hour to convert initial curiosity into a scheduled showing.",
    notes: [],
  },
  {
    id: "42",
    name: "Liam Harrington",
    email: "lharrington@gmail.com",
    phone: "(617) 555-0359",
    address: "Stoughton, MA",
    budget: "$380,000 - $490,000",
    status: "Nurturing",
    source: "Website",
    lastActivity: "2026-03-08T15:00:00Z",
    aiScore: 50,
    aiBreakdown: { behavioral: 18, financial: 15, timing: 11, engagement: 6 },
    behavioralSignals: [
      "Subscribed to listing alerts",
      "Viewed 5 Stoughton listings",
      "Has not replied to any outreach",
    ],
    aiInsight:
      "Liam is subscribed but silent — a text message outreach with a personal touch may cut through the noise better than another email campaign.",
    notes: [],
  },
];

export function getScoreColor(score: number): string {
  if (score >= 80) return "#EF4444";
  if (score >= 60) return "#F59E0B";
  return "#3B82F6";
}

export function getScoreGlowClass(score: number): string {
  if (score >= 80) return "glow-red";
  if (score >= 60) return "glow-amber";
  return "glow-blue";
}

export function getScoreBgClass(score: number): string {
  if (score >= 80) return "bg-[#EF4444]";
  if (score >= 60) return "bg-[#F59E0B]";
  return "bg-[#3B82F6]";
}

export function getStatusStyle(status: LeadStatus): {
  bg: string;
  text: string;
} {
  const map: Record<LeadStatus, { bg: string; text: string }> = {
    New: { bg: "bg-[#1e3a5f]", text: "text-[#3B82F6]" },
    Contacted: { bg: "bg-[#3d2e00]", text: "text-[#F59E0B]" },
    Nurturing: { bg: "bg-[#2e1f5e]", text: "text-[#8B5CF6]" },
    Hot: { bg: "bg-[#4a1515]", text: "text-[#EF4444]" },
    Closed: { bg: "bg-[#0f3328]", text: "text-[#10B981]" },
  };
  return map[status];
}

export function estimatedPipelineValue(leadsData: Lead[]): string {
  const active = leadsData.filter(
    (l) => l.status !== "Closed"
  );
  let total = 0;
  for (const lead of active) {
    const match = lead.budget.match(/\$([0-9,]+)\s*-\s*\$([0-9,]+)/);
    if (match) {
      const low = parseInt(match[1].replace(/,/g, ""), 10);
      const high = parseInt(match[2].replace(/,/g, ""), 10);
      total += (low + high) / 2;
    }
  }
  const millions = total / 1_000_000;
  return `$${millions.toFixed(1)}M`;
}
