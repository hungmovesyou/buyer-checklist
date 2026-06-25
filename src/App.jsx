import { useState } from "react";

const phases = [
  {
    num: 1,
    title: "Get your finances in order",
    sub: "Before you look at a single listing",
    color: { bg: "#E6F1FB", text: "#185FA5" },
    items: [
      {
        text: "Pull your credit reports from all three bureaus (Equifax, Experian, TransUnion)",
        note: "Free at annualcreditreport.com · 680+ opens most doors; 740+ gets best rates",
      },
      {
        text: "Calculate your debt-to-income (DTI) ratio",
        note: "NYC prices push DTI tight · target under 43% for conventional loans",
        nycTip: true,
      },
      {
        text: "Gather 2 years of tax returns, W-2s (or 1099s), and 2–3 months of bank statements",
        note: "Self-employed? Lenders want 2 full years of filed returns",
      },
      {
        text: "Confirm your down payment source and that funds are seasoned (60+ days in your account)",
        note: "Gift funds require a signed gift letter · undocumented cash cannot be used",
      },
    ],
  },
  {
    num: 2,
    title: "Get pre-approved (not just pre-qualified)",
    sub: "The difference matters in NYC",
    color: { bg: "#E1F5EE", text: "#0F6E56" },
    items: [
      {
        text: "Interview at least 2–3 lenders (bank, credit union, mortgage broker)",
        note: "Rate shopping within 14 days = one credit pull",
      },
      {
        text: "Get a full pre-approval letter — not a soft pre-qual",
        note: "Sellers and listing agents in NYC won't take you seriously without it",
      },
      {
        text: "Understand your loan type",
        note: "Co-ops require board approval · condos allow conventional/FHA · many Queens/Brooklyn 1–2 family homes qualify for FHA (3.5% down)",
        nycTip: true,
      },
    ],
  },
  {
    num: 3,
    title: "Understand the real costs",
    sub: "NYC has costs most cities don't",
    color: { bg: "#FAEEDA", text: "#854F0B" },
    items: [
      {
        text: "Budget 2–4% of purchase price for closing costs",
        note: "Includes NYC/NYS transfer tax, mansion tax ($1M+), attorney fees, title insurance, lender fees",
        nycTip: true,
      },
      {
        text: "Hire a real estate attorney before going into contract",
        note: "NY is an attorney-closing state · budget $1,500–$3,000 · do not skip this",
        nycTip: true,
      },
      {
        text: "Research first-time buyer programs in your borough",
        note: "SONYMA, HPD HomeFirst, NYC HomeFirst grant (up to $100K for eligible buyers) · income limits apply",
      },
      {
        text: "Factor in monthly carrying costs beyond mortgage (PITI)",
        note: "Co-op: maintenance fees · Condo: common charges + property tax · House: utilities, insurance, repairs",
      },
    ],
  },
  {
    num: 4,
    title: "Define your search",
    sub: "Know what you're actually looking for",
    color: { bg: "#FAECE7", text: "#993C1D" },
    items: [
      {
        text: "Decide: co-op, condo, or 1–2 family home?",
        note: "Co-ops have board approval · condos allow subletting/investment · 1–2 family can qualify for FHA and generate rental income",
      },
      {
        text: "Identify your target neighborhoods and commute tolerance",
        note: "Subway access, school zones, and flood zone (FEMA maps) all affect value and insurance cost",
      },
      {
        text: "Set your non-negotiables vs. nice-to-haves in writing",
        note: "You will be tempted to compromise on the wrong things under offer pressure",
      },
    ],
  },
  {
    num: 5,
    title: "Offer, contract & closing",
    sub: "When you find the one",
    color: { bg: "#EAF3DE", text: "#3B6D11" },
    items: [
      {
        text: "Submit a strong offer with your pre-approval letter attached",
        note: "NYC is competitive · proof of funds for down payment strengthens your position",
      },
      {
        text: "Get a home inspection before signing contract",
        note: "Not legally required, but skipping it is how buyers inherit expensive surprises",
      },
      {
        text: "Sign contract of sale (attorney review period) and wire 10% deposit",
        note: "Co-ops: board package comes next · Condos: waiver of right of first refusal",
      },
    ],
  },
];

const TOTAL = phases.reduce((acc, p) => acc + p.items.length, 0);

export default function App() {
  const [checked, setChecked] = useState({});

  const toggle = (phaseIdx, itemIdx) => {
    const key = `${phaseIdx}-${itemIdx}`;
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetAll = () => setChecked({});

  const doneCount = Object.values(checked).filter(Boolean).length;
  const pct = Math.round((doneCount / TOTAL) * 100);

  return (
    <div style={{ maxWidth: 680, margin: "0 auto", padding: "2rem 1.25rem", fontFamily: "system-ui, sans-serif", color: "#1a1a1a" }}>

      {/* Header */}
      <div style={{ marginBottom: "1.5rem" }}>
        <span style={{ display: "inline-block", fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20, background: "#E6F1FB", color: "#185FA5", marginBottom: 10, letterSpacing: "0.03em" }}>
          NYC First-Time Buyer Checklist
        </span>
        <h1 style={{ fontSize: 26, fontWeight: 600, lineHeight: 1.3, marginBottom: 6 }}>
          Your path from browsing to closing
        </h1>
        <p style={{ fontSize: 14, color: "#555", lineHeight: 1.6, marginBottom: "1rem" }}>
          Queens · Brooklyn · Staten Island — check off each step as you go.
        </p>

        {/* Progress bar */}
        <div style={{ background: "#f0f0f0", borderRadius: 20, height: 6, marginBottom: 6, overflow: "hidden" }}>
          <div style={{ height: 6, borderRadius: 20, background: "#2d9e6b", width: `${pct}%`, transition: "width 0.3s" }} />
        </div>
        <p style={{ fontSize: 12, color: "#888" }}>{doneCount} of {TOTAL} steps complete</p>
      </div>

      {/* Phases */}
      {phases.map((phase, pIdx) => (
        <div key={pIdx} style={{ marginBottom: "1.75rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: phase.color.bg, color: phase.color.text, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600, flexShrink: 0 }}>
              {phase.num}
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600 }}>{phase.title}</div>
              <div style={{ fontSize: 12, color: "#888", marginTop: 1 }}>{phase.sub}</div>
            </div>
          </div>

          <div style={{ marginLeft: 38, display: "flex", flexDirection: "column", gap: 6 }}>
            {phase.items.map((item, iIdx) => {
              const key = `${pIdx}-${iIdx}`;
              const done = !!checked[key];
              return (
                <div
                  key={iIdx}
                  onClick={() => toggle(pIdx, iIdx)}
                  style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 12px", background: "#fff", border: "1px solid #e5e5e5", borderRadius: 8, cursor: "pointer", opacity: done ? 0.5 : 1, transition: "opacity 0.15s" }}
                >
                  <div style={{ width: 18, height: 18, borderRadius: 4, border: done ? "none" : "1.5px solid #ccc", background: done ? "#2d9e6b" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                    {done && <span style={{ color: "#fff", fontSize: 11, fontWeight: 700 }}>✓</span>}
                  </div>
                  <div>
                    <div style={{ fontSize: 13, lineHeight: 1.5, textDecoration: done ? "line-through" : "none", color: done ? "#999" : "#1a1a1a" }}>
                      {item.text}
                      {item.nycTip && (
                        <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 7px", borderRadius: 10, background: "#FFF3CD", color: "#856404", marginLeft: 6, verticalAlign: "middle", whiteSpace: "nowrap" }}>
                          NYC tip
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: 11, color: "#aaa", marginTop: 2 }}>{item.note}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {pIdx < phases.length - 1 && (
            <div style={{ height: 1, background: "#f0f0f0", margin: "1.25rem 0 0 38px" }} />
          )}
        </div>
      ))}

      {/* CTA */}
      <div style={{ padding: "14px 16px", background: "#f7f7f7", borderRadius: 10, border: "1px solid #e5e5e5", marginTop: "1rem" }}>
        <p style={{ fontSize: 13, color: "#555", lineHeight: 1.6 }}>
          <strong style={{ color: "#1a1a1a" }}>Ready to get started?</strong> Your first move is pulling your credit and knowing your monthly budget. Questions specific to Queens, Brooklyn, or Staten Island?{" "}
          <a href="mailto:hungmovesyou@gmail.com" style={{ color: "#185FA5" }}>Reach out directly.</a>
        </p>
      </div>

      {/* Reset */}
      <button
        onClick={resetAll}
        style={{ marginTop: "1rem", fontSize: 12, color: "#aaa", background: "none", border: "none", cursor: "pointer", padding: "4px 0" }}
      >
        Reset checklist
      </button>
    </div>
  );
}