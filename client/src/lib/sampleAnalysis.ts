export type EvidenceItem = { title: string; detail: string; evidence: string };
export type DateItem = { date: string; label: string; urgency: "high" | "medium" | "low"; evidence: string };
export type RiskItem = { title: string; detail: string; level: "high" | "medium" | "low"; evidence: string };
export type ActionItem = EvidenceItem & { priority: "now" | "next" | "later" };

export type RelayAnalysis = {
  documentType: string;
  summary: string;
  keyPoints: EvidenceItem[];
  dates: DateItem[];
  obligations: EvidenceItem[];
  risks: RiskItem[];
  actions: ActionItem[];
};

export const sampleDocument = `Subject: Changes to your electricity account\n\nStarting 1 December, your current plan will move to the Flex Saver tariff. Your estimated monthly payment will change to €64.80.\n\nYou can keep this plan, choose another tariff, or cancel without an exit fee before 28 November. If you do nothing, the new tariff will begin automatically. To compare options, have your meter reading ready and contact support before 6pm on 28 November.\n\nPlease note: the estimate is based on your last 12 months of usage and may change with actual consumption.`;

export const sampleAnalysis: RelayAnalysis = {
  documentType: "Utility account notice",
  summary: "Your electricity plan will change automatically on 1 December unless you choose a different plan or cancel by 28 November. The estimated monthly payment will be €64.80, but the final amount can vary with your usage.",
  keyPoints: [
    { title: "Automatic change", detail: "The Flex Saver tariff starts on 1 December if you take no action.", evidence: "“If you do nothing, the new tariff will begin automatically.”" },
    { title: "Estimated payment", detail: "The notice estimates a monthly payment of €64.80.", evidence: "“Your estimated monthly payment will change to €64.80.”" },
    { title: "No-exit-fee window", detail: "You can switch or cancel before the deadline without an exit fee.", evidence: "“Cancel without an exit fee before 28 November.”" },
  ],
  dates: [
    { date: "28 Nov", label: "Decision deadline", urgency: "high", evidence: "“Before 28 November.”" },
    { date: "1 Dec", label: "New tariff begins", urgency: "medium", evidence: "“Starting 1 December…”" },
  ],
  obligations: [
    { title: "Choose or confirm a plan", detail: "Decide whether the new tariff works for you before the deadline.", evidence: "“You can keep this plan, choose another tariff, or cancel…”" },
    { title: "Prepare your meter reading", detail: "Have the latest reading ready if you contact support to compare options.", evidence: "“Have your meter reading ready…”" },
  ],
  risks: [
    { title: "Missed deadline", detail: "Doing nothing means the new tariff starts automatically.", level: "high", evidence: "“If you do nothing, the new tariff will begin automatically.”" },
    { title: "Payment may vary", detail: "€64.80 is an estimate based on past usage, not a guaranteed bill.", level: "medium", evidence: "“The estimate is based on your last 12 months of usage…”" },
  ],
  actions: [
    { title: "Compare before 28 November", detail: "Check the new estimate against your current plan and usage.", priority: "now", evidence: "“Contact support before 6pm on 28 November.”" },
    { title: "Find your latest meter reading", detail: "Keep it beside you when contacting support.", priority: "next", evidence: "“Have your meter reading ready…”" },
    { title: "Set a reminder for 1 December", detail: "Confirm which tariff is active after the change date.", priority: "later", evidence: "“The new tariff will begin automatically.”" },
  ],
};
