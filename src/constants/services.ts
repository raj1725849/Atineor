export interface ServiceItem {
  id: string;
  index: string;
  name: string;
  tags: string;
  year: string;
}

export const SERVICES_LIST: ServiceItem[] = [
  { id: "ai-systems", index: "01", name: "AI Automation Systems", tags: "AI · AUTOMATION · WORKFLOW", year: "2024" },
  { id: "crm", index: "02", name: "CRM & Lead Management", tags: "CRM · REAL ESTATE · SALES", year: "2024" },
  { id: "whatsapp", index: "03", name: "WhatsApp Automation", tags: "WHATSAPP · MESSAGING · BOTS", year: "2024" },
  { id: "booking", index: "04", name: "Appointment Booking", tags: "BOOKING · CALENDAR · AI", year: "2024" },
  { id: "chatbots", index: "05", name: "AI Assistants & Chatbots", tags: "AI · CHAT · SUPPORT", year: "2025" },
  { id: "voice", index: "06", name: "AI Voice Agents", tags: "VOICE · AI · CALLS", year: "2025" },
  { id: "internal", index: "07", name: "Internal Business Tools", tags: "TOOLS · WORKFLOW · OPS", year: "2025" },
  { id: "website", index: "08", name: "Website & UI Design", tags: "DESIGN · NEXTJS · FRAMER", year: "2025" },
];
