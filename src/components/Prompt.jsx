import React from "react";

export default function Prompt({ cmd, cursor = false }) {
  return (
    <p className="prompt-line">
      <span className="user">aditya@devops</span>:<span className="path">~</span>${" "}
      <span className="cmd" style={{ "--n": cmd.length }}>{cmd}</span>
      {cursor && <span className="cursor"></span>}
    </p>
  );
}
