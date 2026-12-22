export default function TornEdge({ flip = false, color = "#FFD700" }: { flip?: boolean; color?: string }) {
  return (
    <div className={`w-full overflow-hidden ${flip ? "rotate-180" : ""} h-8 sm:h-[60px]`} style={{ marginTop: flip ? 0 : "-1px", marginBottom: flip ? "-1px" : 0 }}>
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-full">
        <path d="M0,0 L48,12 L96,4 L144,18 L192,8 L240,22 L288,6 L336,16 L384,2 L432,20 L480,10 L528,24 L576,6 L624,14 L672,4 L720,22 L768,8 L816,18 L864,2 L912,16 L960,6 L1008,20 L1056,12 L1104,24 L1152,4 L1200,18 L1248,8 L1296,14 L1344,2 L1392,20 L1440,10 L1440,60 L0,60 Z" fill={color} />
      </svg>
    </div>
  );
}
