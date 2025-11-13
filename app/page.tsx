"use client";

import { useMemo, useState } from "react";

type Leads = "I"|"II"|"III"|"aVL"|"aVF"|"aVR"|"V1"|"V2"|"V3"|"V4"|"V5"|"V6";

const defaultST: Record<Leads, number> = { I:0, II:0, III:0, aVL:0, aVF:0, aVR:0, V1:0, V2:0, V3:0, V4:0, V5:0, V6:0 };

export default function Page() {
  const [age, setAge] = useState<number>(62);
  const [sex, setSex] = useState<"male"|"female">("male");
  const [cpMin, setCpMin] = useState<number>(45);
  const [hr, setHr] = useState<number>(88);
  const [rd, setRd] = useState<boolean>(true);
  const [st, setSt] = useState<Record<Leads, number>>({...defaultST, V2:1.5, V3:2.0, V4:1.0});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ probability: number; isHighRisk: boolean; topContributors: { feature: string; contribution: number }[] }|null>(null);
  const [error, setError] = useState<string>("");

  const riskText = useMemo(() => {
    if (!result) return "";
    const pct = Math.round(result.probability * 100);
    return `${pct}% probability of STEMI`;
  }, [result]);

  async function onPredict() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          age,
          sex,
          chestPainMinutes: cpMin,
          heartRate: hr,
          reciprocalDepression: rd,
          stElev: st,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      const json = await res.json();
      setResult(json);
    } catch (e: any) {
      setError(e?.message ?? "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  function onReset() {
    setAge(62); setSex("male"); setCpMin(45); setHr(88); setRd(true); setSt({...defaultST, V2:1.5, V3:2.0, V4:1.0}); setResult(null); setError("");
  }

  function stInput(lead: Leads) {
    return (
      <div className="input" key={lead}>
        <label>{lead} (mm)</label>
        <input type="number" step="0.1" value={st[lead]}
          onChange={(e)=> setSt(prev => ({...prev, [lead]: Number(e.target.value)}))} />
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <div className="header">
          <div className="title">STEMI Detector</div>
          {result && (
            <span className={`badge ${result.isHighRisk ? "high" : "low"}`}>
              {result.isHighRisk ? "HIGH RISK" : "LOW RISK"}
            </span>
          )}
        </div>
        <p className="subtle">Educational demo only. Not for diagnosis or clinical use.</p>
        <hr />

        <div className="grid">
          <div className="input">
            <label>Age (years)</label>
            <input type="number" value={age} onChange={(e)=> setAge(Number(e.target.value))} />
          </div>
          <div className="input">
            <label>Sex</label>
            <select value={sex} onChange={(e)=> setSex(e.target.value as any)}>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
          <div className="input">
            <label>Chest pain duration (minutes)</label>
            <input type="number" value={cpMin} onChange={(e)=> setCpMin(Number(e.target.value))} />
          </div>
          <div className="input">
            <label>Heart rate (bpm)</label>
            <input type="number" value={hr} onChange={(e)=> setHr(Number(e.target.value))} />
          </div>
          <div className="input">
            <label>Reciprocal ST depression present</label>
            <select value={rd ? "yes" : "no"} onChange={(e)=> setRd(e.target.value === "yes")}>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
        </div>

        <h3 style={{ marginTop: 20 }}>ST segment (mm)</h3>
        <div className="grid">
          {(["I","II","III","aVL","aVF","aVR","V1","V2","V3","V4","V5","V6"] as Leads[]).map(lead => stInput(lead))}
        </div>

        <div className="actions">
          <button className="button" onClick={onPredict} disabled={loading}>{loading ? "Predicting..." : "Predict"}</button>
          <button className="button secondary" onClick={onReset}>Reset</button>
        </div>

        {error && <div className="result"><span className="badge high">Error</span> {error}</div>}

        {result && (
          <div className="result">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>{riskText}</div>
              <span className={`badge ${result.isHighRisk ? "high" : "low"}`}>
                {result.isHighRisk ? "HIGH RISK" : "LOW RISK"}
              </span>
            </div>
            <div className="subtle" style={{ marginTop: 8 }}>Top contributors</div>
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {result.topContributors.map((c, idx) => (
                <li key={idx}><code>{c.feature}</code>: {c.contribution.toFixed(3)}</li>
              ))}
            </ul>
            <div className="disclaimer">This tool is for education only and is not a medical device.</div>
          </div>
        )}

        <div className="footer">? {new Date().getFullYear()} STEMI Detector Demo</div>
      </div>
    </div>
  );
}
