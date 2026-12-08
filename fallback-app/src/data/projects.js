export const projects = [
  {
    title: 'FlightJournal',
    role: 'Machine Learning & Backend',
    summary: 'Compare entered fares with published U.S. historical averages and track your own comparable quotes. No mode fetches live fares.',
    impact: [
      'Built a REST API targeting .NET 10.',
      'Included an experimental YYZ–CUN Buy/Wait demo using ONNX.',
      'Kept the experimental model separate from historical fare comparisons.'
    ],
    tags: ['Python', 'C#', 'ONNX', 'Docker', 'REST API'],
    github: 'https://github.com/shuxianho07/Flight-Ticket-Predictor',
    demo: ''
  },
  {
    title: 'Futures Market Analysis Model',
    role: 'Data Engineering & Analysis',
    summary: 'Processed 50K+ high-frequency futures records per day using Python and PostgreSQL for accurate short-term price movement analysis.',
    impact: [
      'Detected ~200 daily volume spikes using rolling statistics and Z-score-based anomaly detection.',
      'Visualized historical and real-time liquidity shifts with Seaborn dashboards.',
      'Reduced manual monitoring time by 75%.'
    ],
    tags: ['Python', 'SQL', 'Pandas', 'Plotly', 'Seaborn'],
    github: 'https://github.com/shuxianho07/Futures-Market-Analysis-Model',
    demo: ''
  },
  {
    title: 'Automated Financial Reporting System',
    role: 'Automation & BI',
    summary: 'Built a reporting automation prototype using 10,000+ synthetic daily transactions.',
    impact: [
      'Used SQL views to validate and flag discrepancies in the demo data.',
      'Visualized the validated reporting data in Power BI.'
    ],
    tags: ['VBA', 'SQL', 'Excel', 'Power BI', 'Docker'],
    github: 'https://github.com/shuxianho07/Automated-Financial-Reporting',
    demo: ''
  }
];
