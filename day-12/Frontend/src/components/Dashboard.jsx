

export default function Dashboard({ data }) {
  if (!data) {
    return (
      <div className="no-face">
        <div className="face-icon">◎</div>
        <h2>No Face Detected</h2>
        <p>Please position your face in front of the camera.</p>
      </div>
    );
  }

  const metrics = [
    { label: "Smile", value: data.smile, icon: "😊" },
    { label: "Eye Blink", value: data.blink, icon: "👁️" },
    { label: "Mouth Open", value: data.mouthOpen, icon: "😮" },
    { label: "Eyebrow Raised", value: data.eyebrowUp, icon: "🤨" }
  ];

  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <div>
          <span className="dashboard-tag">AI VISION SYSTEM</span>
          <h1>Facial Expression Dashboard</h1>
          <p>Real-time facial movement analysis</p>
        </div>

        <span className="live-badge">
          <span className="live-dot"></span>
          LIVE TRACKING
        </span>
      </div>

      <div className="metrics-grid">
        {metrics.map((item) => (
          <div className="metric-card" key={item.label}>
            <div className="metric-top">
              <span className="metric-icon">{item.icon}</span>
              <span className="metric-label">{item.label}</span>
            </div>

            <h2>{Math.round(item.value * 100)}%</h2>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${Math.min(100, Math.max(0, item.value * 100))}%`
                }}
              />
            </div>

            <span className="metric-caption">Movement score</span>
          </div>
        ))}
      </div>

      <div className="movement-panel">
        <div className="panel-heading">
          <div>
            <h2>Detected Movements</h2>
            <p>Live facial movement indicators</p>
          </div>
          <span className="system-status">SYSTEM ACTIVE</span>
        </div>

        <div className="movement-list">
          {Object.entries(data.movements || {}).map(
            ([key, value]) => (
              <div className="movement-item" key={key}>
                <div className="movement-name">
                  <span className={value ? "status-icon active" : "status-icon"}>
                    {value ? "✓" : "–"}
                  </span>
                  <span>{key.replace(/([A-Z])/g, " $1")}</span>
                </div>

                <span className={value ? "detected" : "not-detected"}>
                  {value ? "DETECTED" : "NOT DETECTED"}
                </span>
              </div>
            )
          )}
        </div>
      </div>

      <div className="dashboard-footer">
        <span>Powered by Google MediaPipe</span>
        <span>Real-Time Face Tracking</span>
      </div>

    </div>
  );
}
