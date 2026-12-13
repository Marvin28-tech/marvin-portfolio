import React from "react";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import "./CyberLoader.css";

/**
 * CyberSpinner - Compact dual-orbital glowing spinner for buttons and inline elements
 */
export function CyberSpinner({ size = 18, className = "" }) {
  return (
    <span
      className={`cyber-spinner-inline ${className}`}
      style={{ width: size, height: size }}
      aria-label="Loading..."
    >
      <span className="cyber-orbital-ring outer" />
      <span className="cyber-orbital-ring inner" />
      <span className="cyber-orbital-core" />
    </span>
  );
}

/**
 * OperationOverlay - Futuristic glassmorphism saving modal overlay with reactor pulse
 */
export function OperationOverlay({
  show = false,
  title = "Saving changes...",
  subtitle = "Syncing with MySQL database",
  success = false,
  successTitle = "Saved successfully!",
  noun = "item"
}) {
  if (!show && !success) return null;

  return (
    <div className={`cyber-op-overlay ${success ? "success-state" : ""}`}>
      <div className="cyber-op-card">
        {/* Ambient background glow */}
        <div className="cyber-op-glow" />

        {success ? (
          <div className="cyber-op-success-icon">
            <CheckCircle2 size={46} className="text-emerald-400" />
            <div className="cyber-op-pulse-ring" />
          </div>
        ) : (
          <div className="cyber-reactor-wrap">
            <div className="cyber-reactor-ring ring-1" />
            <div className="cyber-reactor-ring ring-2" />
            <div className="cyber-reactor-ring ring-3" />
            <div className="cyber-reactor-core" />
          </div>
        )}

        <div className="cyber-op-content">
          <h3 className="cyber-op-title">
            {success ? successTitle : title}
          </h3>
          <p className="cyber-op-subtitle">
            {success ? `Your ${noun} is live and up to date` : subtitle}
          </p>
        </div>

        {!success && (
          <div className="cyber-op-bar-track">
            <div className="cyber-op-bar-fill" />
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * CyberToast - Lightweight toast alert for admin actions
 */
export function CyberToast({ message, type = "success", onClose }) {
  if (!message) return null;

  return (
    <div className={`cyber-toast cyber-toast-${type}`}>
      {type === "success" ? (
        <CheckCircle2 size={18} className="cyber-toast-icon success" />
      ) : (
        <AlertCircle size={18} className="cyber-toast-icon error" />
      )}
      <span className="cyber-toast-msg">{message}</span>
      {onClose && (
        <button type="button" className="cyber-toast-close" onClick={onClose}>
          ✕
        </button>
      )}
    </div>
  );
}

export default { CyberSpinner, OperationOverlay, CyberToast };
