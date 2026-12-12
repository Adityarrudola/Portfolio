import React from "react";

export default function StatusBar({ activePage }) {
  const page = activePage === "portfolio" ? "projects" : activePage;
  return (
    <footer className="status-bar">
      <span className="seg seg-mode">NORMAL</span>
      <span className="seg">~/{page}</span>
      <span className="seg seg-green">● open to DevOps roles</span>
      <span className="spacer"></span>
      <span className="seg">Delhi NCR · IST</span>
      <span className="seg">AWS · GCP · K8s</span>
    </footer>
  );
}
