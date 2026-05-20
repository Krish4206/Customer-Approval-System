import React from "react";

interface StatusChartProps {
  pending: number;
  approved: number;
  rejected: number;
  total: number;
}

export const DonutChart: React.FC<StatusChartProps> = ({ pending, approved, rejected, total }) => {
  if (total === 0) {
    return (
      <svg width="140" height="140" viewBox="0 0 140 140">
        <circle cx="70" cy="70" r="60" fill="none" stroke="#e2e8f0" strokeWidth="16" />
        <text x="70" y="70" textAnchor="middle" dominantBaseline="central" fill="#94a3b8" fontSize="14" fontWeight="600">No Data</text>
      </svg>
    );
  }

  const radius = 58;
  const cx = 70, cy = 70;
  const describeArc = (startAngle: number, endAngle: number): string => {
    const startRad = ((startAngle - 90) * Math.PI) / 180;
    const endRad = ((endAngle - 90) * Math.PI) / 180;
    const x1 = cx + radius * Math.cos(startRad);
    const y1 = cy + radius * Math.sin(startRad);
    const x2 = cx + radius * Math.cos(endRad);
    const y2 = cy + radius * Math.sin(endRad);
    const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;
    return `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`;
  };

  let currentAngle = 0;
  const pendingAngle = (pending / total) * 360;
  const approvedAngle = (approved / total) * 360;
  const rejectedAngle = (rejected / total) * 360;

  const pendingPath = pending > 0 ? describeArc(currentAngle, currentAngle + pendingAngle) : null;
  currentAngle += pendingAngle;
  const approvedPath = approved > 0 ? describeArc(currentAngle, currentAngle + approvedAngle) : null;
  currentAngle += approvedAngle;
  const rejectedPath = rejected > 0 ? describeArc(currentAngle, currentAngle + rejectedAngle) : null;

  return (
    <svg width="140" height="140" viewBox="0 0 140 140">
      <circle cx="70" cy="70" r={radius} fill="none" stroke="#f1f5f9" strokeWidth="16" />
      {pendingPath && <path d={pendingPath} fill="none" stroke="#f59e0b" strokeWidth="16" strokeLinecap="round" />}
      {approvedPath && <path d={approvedPath} fill="none" stroke="#10b981" strokeWidth="16" strokeLinecap="round" />}
      {rejectedPath && <path d={rejectedPath} fill="none" stroke="#ef4444" strokeWidth="16" strokeLinecap="round" />}
      <text x="70" y="62" textAnchor="middle" dominantBaseline="central" fill="#1e293b" fontSize="28" fontWeight="800">{total}</text>
      <text x="70" y="82" textAnchor="middle" dominantBaseline="central" fill="#94a3b8" fontSize="11" fontWeight="600">Total</text>
    </svg>
  );
};

interface BarChartProps {
  pending: number;
  approved: number;
  rejected: number;
  maxValue: number;
}

export const BarChart: React.FC<BarChartProps> = ({ pending, approved, rejected, maxValue }) => {
  const chartHeight = 180, barWidth = 60, chartGap = 30;
  const chartWidth = barWidth * 3 + chartGap * 2 + 80;
  const maxH = maxValue > 0 ? maxValue : 1;
  const gridValues = [0, 0.25, 0.5, 0.75, 1];
  const bars = [
    { label: "Pending", value: pending, color: "#f59e0b" },
    { label: "Approved", value: approved, color: "#10b981" },
    { label: "Rejected", value: rejected, color: "#ef4444" },
  ];

  return (
    <svg width="100%" height={chartHeight + 40} viewBox={`0 0 ${chartWidth} ${chartHeight + 40}`}>
      {gridValues.map((frac) => {
        const y = chartHeight - frac * chartHeight;
        return (
          <g key={frac}>
            <line x1="60" y1={y} x2={chartWidth - 10} y2={y} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4 4" />
            <text x="55" y={y + 4} textAnchor="end" fill="#94a3b8" fontSize="10">{Math.round(frac * maxH)}</text>
          </g>
        );
      })}
      {bars.map((bar, i) => {
        const barHeight = (bar.value / maxH) * chartHeight;
        const x = 70 + i * (barWidth + chartGap);
        const y = chartHeight - barHeight;
        return (
          <g key={bar.label}>
            <rect x={x} y={y} width={barWidth} height={barHeight} fill={bar.color} rx="6" ry="6" opacity="0.85" />
            {bar.value > 0 && <text x={x + barWidth / 2} y={y - 8} textAnchor="middle" fill="#1e293b" fontSize="14" fontWeight="700">{bar.value}</text>}
            <text x={x + barWidth / 2} y={chartHeight + 18} textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="600">{bar.label}</text>
          </g>
        );
      })}
    </svg>
  );
};