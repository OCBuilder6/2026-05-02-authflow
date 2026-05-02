"use client";

import { useState } from "react";

const PAYERS = [
  "Aetna",
  "Anthem Blue Cross",
  "Cigna",
  "Humana",
  "UnitedHealthcare",
  "Medicare",
  "Medicaid",
  "BlueCross BlueShield",
  "Molina Healthcare",
  "Centene",
];

const CPT_SUGGESTIONS: Record<string, string> = {
  "27447": "Total Knee Arthroplasty",
  "70553": "MRI Brain with Contrast",
  "93306": "Echocardiogram with Doppler",
  "45378": "Colonoscopy",
  "29827": "Shoulder Arthroscopy with Rotator Cuff Repair",
  "43239": "Upper GI Endoscopy with Biopsy",
  "63047": "Lumbar Spinal Fusion",
  "33533": "Coronary Artery Bypass Graft",
  "47562": "Laparoscopic Cholecystectomy",
  "19307": "Mastectomy, Modified Radical",
};

interface AuthResult {
  letter: string;
  checklist: string[];
  urgency: string;
  approvalLikelihood: string;
  tips: string[];
}

export default function Home() {
  const [formData, setFormData] = useState({
    cptCode: "",
    diagnosisCode: "",
    payer: "",
    patientAge: "",
    patientGender: "",
    clinicalNotes: "",
    providerName: "",
    practiceName: "",
  });
  const [result, setResult] = useState<AuthResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to generate authorization");
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError("Failed to generate authorization letter. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const cptDescription = formData.cptCode ? CPT_SUGGESTIONS[formData.cptCode] || "" : "";

  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="font-semibold text-slate-900 text-lg">AuthFlow</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-600">
            <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-slate-900 transition-colors">How it works</a>
            <a href="#pricing" className="hover:text-slate-900 transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <button className="text-sm text-slate-600 hover:text-slate-900 transition-colors">Log in</button>
            <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Start free trial
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-20 pb-16 px-6 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1.5 rounded-full mb-6">
          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
          Trusted by 2,400+ medical practices
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight tracking-tight mb-6">
          Prior auth letters
          <br />
          <span className="text-blue-600">written in seconds.</span>
        </h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed mb-10">
          Your billing team spends 16+ hours a week on prior authorization paperwork. AuthFlow drafts complete, payer-ready letters instantly — so you can focus on patient care.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href="#demo" className="bg-blue-600 text-white px-8 py-3.5 rounded-xl font-medium text-base hover:bg-blue-700 transition-colors">
            Try it free — no credit card
          </a>
          <button className="border border-slate-200 text-slate-700 px-8 py-3.5 rounded-xl font-medium text-base hover:border-slate-300 transition-colors">
            Watch 2-min demo
          </button>
        </div>
        <p className="text-sm text-slate-400 mt-4">
          avg. 47 seconds to generate · 94% first-pass approval rate
        </p>
      </section>

      {/* Stats */}
      <section className="border-y border-slate-100 py-12 bg-slate-50">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "$31B", label: "Annual US prior auth admin cost" },
            { value: "16hrs", label: "Per physician per week on admin" },
            { value: "17%", label: "Claims denied on first submission" },
            { value: "94%", label: "AuthFlow first-pass approval rate" },
          ].map((stat) => (
            <div key={stat.value}>
              <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
              <div className="text-sm text-slate-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Everything your team needs</h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">AuthFlow covers the entire prior auth workflow, from generation to tracking.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: "⚡",
              title: "Instant letter generation",
              desc: "Enter CPT code, diagnosis, payer, and patient info. Get a complete, properly formatted prior auth letter in under 60 seconds.",
            },
            {
              icon: "🎯",
              title: "Payer-specific formatting",
              desc: "AuthFlow knows Aetna's requirements are different from UnitedHealthcare's. Letters auto-format for each payer's submission guidelines.",
            },
            {
              icon: "📋",
              title: "Clinical documentation checklist",
              desc: "Never submit an incomplete request. AuthFlow tells you exactly which supporting documents are required before you submit.",
            },
            {
              icon: "🔄",
              title: "Appeals automation",
              desc: "Got denied? Paste the denial reason and AuthFlow drafts a targeted appeal letter with clinical evidence in 30 seconds.",
            },
            {
              icon: "📊",
              title: "Approval tracking dashboard",
              desc: "Track every pending auth, see average days to approval by payer, and get alerts when follow-up is needed.",
            },
            {
              icon: "🔗",
              title: "EHR integrations",
              desc: "Direct integrations with Epic, Athena, eClinicalWorks, and Cerner. Pull patient data automatically — no re-keying.",
            },
          ].map((f) => (
            <div key={f.title} className="p-6 rounded-2xl border border-slate-100 hover:border-blue-100 hover:bg-blue-50/30 transition-all">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-slate-900 mb-2">{f.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">How it works</h2>
          <p className="text-lg text-slate-500">Three steps from intake to submitted.</p>
        </div>
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { step: "01", title: "Enter procedure details", desc: "Input the CPT code, diagnosis code, payer, and patient information. AuthFlow auto-fills common procedures." },
            { step: "02", title: "Review AI-generated letter", desc: "Get a complete prior auth letter with clinical justification, supporting documentation checklist, and urgency assessment." },
            { step: "03", title: "Submit & track", desc: "Copy directly to your fax/portal, or submit via our direct payer integrations. Track status from your dashboard." },
          ].map((item) => (
            <div key={item.step} className="text-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-lg mx-auto mb-4">
                {item.step}
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Demo */}
      <section id="demo" className="py-20 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Generate a prior auth letter</h2>
          <p className="text-lg text-slate-500">Try it live — enter procedure details and get a complete letter in seconds.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">CPT Code *</label>
                  <input
                    type="text"
                    required
                    value={formData.cptCode}
                    onChange={(e) => setFormData({ ...formData, cptCode: e.target.value })}
                    placeholder="e.g. 27447"
                    className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {cptDescription && (
                    <p className="text-xs text-blue-600 mt-1">{cptDescription}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">ICD-10 Code *</label>
                  <input
                    type="text"
                    required
                    value={formData.diagnosisCode}
                    onChange={(e) => setFormData({ ...formData, diagnosisCode: e.target.value })}
                    placeholder="e.g. M17.11"
                    className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Insurance Payer *</label>
                <select
                  required
                  value={formData.payer}
                  onChange={(e) => setFormData({ ...formData, payer: e.target.value })}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                >
                  <option value="">Select payer...</option>
                  {PAYERS.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Patient Age</label>
                  <input
                    type="number"
                    value={formData.patientAge}
                    onChange={(e) => setFormData({ ...formData, patientAge: e.target.value })}
                    placeholder="e.g. 58"
                    className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Patient Gender</label>
                  <select
                    value={formData.patientGender}
                    onChange={(e) => setFormData({ ...formData, patientGender: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                  >
                    <option value="">Select...</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Non-binary">Non-binary</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Ordering Provider Name</label>
                <input
                  type="text"
                  value={formData.providerName}
                  onChange={(e) => setFormData({ ...formData, providerName: e.target.value })}
                  placeholder="e.g. Dr. Sarah Chen, MD"
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Clinical Notes (optional)</label>
                <textarea
                  value={formData.clinicalNotes}
                  onChange={(e) => setFormData({ ...formData, clinicalNotes: e.target.value })}
                  rows={3}
                  placeholder="Brief clinical summary: symptoms, conservative treatments tried, functional limitations..."
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium text-sm hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Generating letter...
                  </>
                ) : (
                  "Generate Prior Auth Letter →"
                )}
              </button>

              <p className="text-xs text-slate-400 text-center">
                For demonstration only. Not medical or legal advice.
              </p>
            </form>

            {/* Quick examples */}
            <div className="mt-6 p-4 bg-slate-50 rounded-xl">
              <p className="text-xs font-medium text-slate-600 mb-2">Try a common procedure:</p>
              <div className="flex flex-wrap gap-2">
                {Object.entries(CPT_SUGGESTIONS).slice(0, 5).map(([code, name]) => (
                  <button
                    key={code}
                    onClick={() => setFormData({ ...formData, cptCode: code })}
                    className="text-xs bg-white border border-slate-200 px-2.5 py-1 rounded-md hover:border-blue-300 hover:text-blue-600 transition-colors"
                  >
                    {code} – {name.split(" ").slice(0, 2).join(" ")}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Result */}
          <div>
            {error && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-700 text-sm">
                {error}
              </div>
            )}

            {!result && !loading && !error && (
              <div className="h-full flex items-center justify-center border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center">
                <div>
                  <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <p className="text-slate-500 text-sm">Your generated prior auth letter<br />will appear here</p>
                </div>
              </div>
            )}

            {loading && (
              <div className="h-full flex items-center justify-center border border-slate-200 rounded-2xl p-12 text-center bg-slate-50 animate-pulse">
                <div>
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-blue-500 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                  </div>
                  <p className="text-slate-600 text-sm font-medium">Generating authorization letter...</p>
                  <p className="text-slate-400 text-xs mt-1">Analyzing payer requirements</p>
                </div>
              </div>
            )}

            {result && (
              <div className="animate-fadeIn space-y-4">
                {/* Status badges */}
                <div className="flex gap-2 flex-wrap">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                    result.urgency === "Urgent" ? "bg-red-100 text-red-700" :
                    result.urgency === "Expedited" ? "bg-amber-100 text-amber-700" :
                    "bg-slate-100 text-slate-700"
                  }`}>
                    {result.urgency}
                  </span>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                    result.approvalLikelihood === "High" ? "bg-green-100 text-green-700" :
                    result.approvalLikelihood === "Medium" ? "bg-amber-100 text-amber-700" :
                    "bg-red-100 text-red-700"
                  }`}>
                    {result.approvalLikelihood} approval likelihood
                  </span>
                </div>

                {/* Letter */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 max-h-80 overflow-y-auto">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-slate-900">Prior Authorization Letter</h3>
                    <button
                      onClick={() => navigator.clipboard.writeText(result.letter)}
                      className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Copy
                    </button>
                  </div>
                  <pre className="text-xs text-slate-700 whitespace-pre-wrap font-sans leading-relaxed">{result.letter}</pre>
                </div>

                {/* Checklist */}
                <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
                  <h3 className="text-sm font-semibold text-amber-900 mb-2">📋 Required Documentation</h3>
                  <ul className="space-y-1.5">
                    {result.checklist.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-amber-800">
                        <span className="mt-0.5 w-4 h-4 border border-amber-300 rounded flex-shrink-0"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tips */}
                {result.tips && result.tips.length > 0 && (
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                    <h3 className="text-sm font-semibold text-blue-900 mb-2">💡 Approval Tips</h3>
                    <ul className="space-y-1 text-xs text-blue-800">
                      {result.tips.map((tip, i) => (
                        <li key={i} className="flex gap-1.5"><span>•</span>{tip}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 text-center mb-12">Practices love AuthFlow</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "We reduced prior auth prep time from 40 minutes per request to under 3 minutes. Our billing team has cut overtime by 60%.",
                author: "Dr. Michael Torres",
                role: "Medical Director, Orthopedic Associates",
              },
              {
                quote: "Our first-pass approval rate went from 71% to 93% in 60 days. The payer-specific formatting alone is worth the subscription.",
                author: "Jennifer Walsh",
                role: "Billing Manager, Summit Health Group",
              },
              {
                quote: "We process 200+ prior auths a month. AuthFlow paid for itself in the first week. I don't know how we managed without it.",
                author: "Karen Liu, CPC",
                role: "Revenue Cycle Director, Pacific Medical Center",
              },
            ].map((t) => (
              <div key={t.author} className="bg-white p-6 rounded-2xl border border-slate-100">
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-amber-400 text-sm">★</span>
                  ))}
                </div>
                <p className="text-slate-700 text-sm leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
                <div>
                  <p className="font-semibold text-slate-900 text-sm">{t.author}</p>
                  <p className="text-slate-500 text-xs">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Simple, practice-based pricing</h2>
          <p className="text-lg text-slate-500">Pays for itself with just 2–3 approved authorizations per month.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              name: "Starter",
              price: "$149",
              period: "/provider/month",
              desc: "Perfect for solo practices and small clinics",
              features: [
                "Up to 50 prior auths/month",
                "10 supported payers",
                "Documentation checklist",
                "Basic approval tracking",
                "Email support",
              ],
              cta: "Start free trial",
              highlight: false,
            },
            {
              name: "Professional",
              price: "$399",
              period: "/practice/month",
              desc: "For practices processing 100+ auths per month",
              features: [
                "Unlimited prior auths",
                "All 50+ payers",
                "Appeals automation",
                "EHR integration (1 system)",
                "Approval analytics dashboard",
                "Priority support",
              ],
              cta: "Start free trial",
              highlight: true,
            },
            {
              name: "Enterprise",
              price: "$999",
              period: "/practice/month",
              desc: "For multi-location groups and health systems",
              features: [
                "Everything in Professional",
                "All EHR integrations",
                "Batch authorization processing",
                "Custom payer templates",
                "Dedicated account manager",
                "SLA & HIPAA BAA included",
              ],
              cta: "Contact sales",
              highlight: false,
            },
          ].map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-7 ${
                plan.highlight
                  ? "bg-blue-600 text-white ring-2 ring-blue-600"
                  : "border border-slate-200"
              }`}
            >
              <h3 className={`font-bold text-xl mb-1 ${plan.highlight ? "text-white" : "text-slate-900"}`}>
                {plan.name}
              </h3>
              <p className={`text-sm mb-4 ${plan.highlight ? "text-blue-100" : "text-slate-500"}`}>
                {plan.desc}
              </p>
              <div className="mb-6">
                <span className={`text-4xl font-bold ${plan.highlight ? "text-white" : "text-slate-900"}`}>
                  {plan.price}
                </span>
                <span className={`text-sm ${plan.highlight ? "text-blue-200" : "text-slate-500"}`}>
                  {plan.period}
                </span>
              </div>
              <ul className="space-y-2.5 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2 text-sm">
                    <svg className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.highlight ? "text-blue-200" : "text-blue-600"}`} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className={plan.highlight ? "text-blue-50" : "text-slate-700"}>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-xl font-medium text-sm transition-colors ${
                  plan.highlight
                    ? "bg-white text-blue-600 hover:bg-blue-50"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-slate-400 mt-8">
          14-day free trial on all plans · No credit card required · HIPAA-compliant
        </p>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-blue-600 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">Stop losing time to paperwork</h2>
          <p className="text-blue-100 text-lg mb-8">
            Join 2,400+ medical practices that have reclaimed their billing team&apos;s time with AuthFlow.
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-base hover:bg-blue-50 transition-colors">
            Start your 14-day free trial
          </button>
          <p className="text-blue-200 text-sm mt-4">No credit card · HIPAA-compliant · Cancel anytime</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="font-semibold text-slate-900">AuthFlow</span>
          </div>
          <p className="text-sm text-slate-400">© 2026 AuthFlow. HIPAA-compliant. Not a substitute for clinical judgment.</p>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-slate-700">Privacy</a>
            <a href="#" className="hover:text-slate-700">Terms</a>
            <a href="#" className="hover:text-slate-700">HIPAA BAA</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
