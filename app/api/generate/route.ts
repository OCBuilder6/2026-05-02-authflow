import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

const CPT_DESCRIPTIONS: Record<string, string> = {
  "27447": "Total Knee Arthroplasty (total knee replacement)",
  "70553": "MRI Brain with and without contrast",
  "93306": "Echocardiography with spectral Doppler",
  "45378": "Colonoscopy, diagnostic",
  "29827": "Arthroscopy, shoulder, with rotator cuff repair",
  "43239": "Upper gastrointestinal endoscopy with biopsy",
  "63047": "Laminectomy, lumbar, for spinal fusion",
  "33533": "Coronary artery bypass graft using arterial graft",
  "47562": "Laparoscopic cholecystectomy",
  "19307": "Mastectomy, modified radical",
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { cptCode, diagnosisCode, payer, patientAge, patientGender, clinicalNotes, providerName, practiceName } = body;

    if (!cptCode || !diagnosisCode || !payer) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const procedureDescription = CPT_DESCRIPTIONS[cptCode] || `Procedure ${cptCode}`;
    const today = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

    const prompt = `You are an expert medical billing specialist with 20 years of experience writing successful prior authorization letters for insurance payers. 

Generate a complete, professional prior authorization request letter for the following:

**Procedure:** CPT ${cptCode} — ${procedureDescription}
**Diagnosis:** ICD-10 ${diagnosisCode}
**Payer:** ${payer}
**Patient:** ${patientAge ? `${patientAge} year old` : "Adult"} ${patientGender || "patient"}
**Ordering Provider:** ${providerName || "Requesting Physician, MD"}
**Practice:** ${practiceName || "Medical Associates"}
**Date:** ${today}
${clinicalNotes ? `**Clinical Notes:** ${clinicalNotes}` : ""}

Respond in this exact JSON format:
{
  "letter": "The complete formal prior authorization letter text (professional letterhead format, 300-500 words)",
  "checklist": ["List of 4-6 specific required supporting documents for this procedure and payer"],
  "urgency": "Routine|Expedited|Urgent",
  "approvalLikelihood": "High|Medium|Low",
  "tips": ["2-3 specific tips to maximize approval for this payer and procedure"]
}

Make the letter:
- Professional and formal
- Clinically specific to the procedure
- Include medical necessity justification
- Reference ${payer} by name
- Include the CPT and ICD-10 codes explicitly
- Be compelling and evidence-based
`;

    const message = await client.messages.create({
      model: "claude-3-5-haiku-20241022",
      max_tokens: 1500,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== "text") {
      throw new Error("Unexpected response type");
    }

    // Parse JSON from response
    const jsonMatch = content.text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Could not parse response");
    }

    const result = JSON.parse(jsonMatch[0]);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Error generating auth letter:", error);
    return NextResponse.json(
      { error: "Failed to generate authorization letter" },
      { status: 500 }
    );
  }
}
