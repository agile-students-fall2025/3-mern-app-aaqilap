import { useEffect, useState } from "react";

const API_BASE = process.env.REACT_APP_SERVER_HOSTNAME || "http://localhost:5002";

export default function AboutUs() {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/api/about`);
        setData(await res.json());
        setStatus("ready");
      } catch {
        setStatus("error");
      }
    })();
  }, []);

  if (status === "loading") return <div style={{ padding: 16 }}>Loading…</div>;
  if (status === "error")   return <div style={{ padding: 16, color: "crimson" }}>Failed to load About Us.</div>;

  return (
    <main style={{ maxWidth: 820, margin: "32px auto", padding: "0 16px" }}>
      <h1>About Us</h1>
      <h2 style={{ marginTop: 8 }}>{data.name}</h2>
      <p style={{ color: "#555", marginTop: -8 }}>{data.title}</p>
      <img
        src={data.imageUrl}
        alt={data.name}
        style={{ width: "100%", borderRadius: 12, boxShadow: "0 8px 24px rgba(0,0,0,0.12)", margin: "16px 0 24px" }}
      />
      {data.paragraphs?.map((p, i) => (
        <p key={i} style={{ lineHeight: 1.7 }}>{p}</p>
      ))}
    </main>
  );
}
