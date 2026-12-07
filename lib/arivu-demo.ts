// Transcripts shown in the ARIVU LLM voice-agent sandbox on www.cubeaisolutions.com/arivu-llm.
// Only agents whose transcript was captured from the live page are listed.

export type Turn = { who: "agent" | "user"; ta: string; en?: string };

export const arivuAgents: { name: string; subtitle: string; persona: string; turns: Turn[] }[] = [
  {
    name: "Cart Recovery Nudge",
    subtitle: "பொருட்கள் மீட்பு நினைவூட்டல் • E-commerce assistant",
    persona: "Simran (செல்வி)",
    turns: [
      {
        who: "agent",
        ta: "வணக்கம்! உங்கள் கார்ட்டில் சில பொருட்கள் உள்ளன. அவற்றை ஆர்டர் செய்து முடிக்க உதவலாமா?",
        en: "Hi, I noticed you left a few items in your cart. Would you like help completing the order?",
      },
      {
        who: "user",
        ta: "ஆமாம், ஆனா எனக்கு வெள்ளிக்கிழமைக்குள்ள டெலிவரி வேணும்.",
        en: "Yes, but I need delivery by Friday.",
      },
      {
        who: "agent",
        ta: "நிச்சயமாக! உங்கள் பின்கோடுக்கு வெள்ளிக்கிழமை மாலைக்குள் டெலிவரி செய்ய முடியும். ஆர்டரை உறுதி செய்யலாமா?",
        en: "I can check the available delivery window before you continue.",
      },
    ],
  },
];
