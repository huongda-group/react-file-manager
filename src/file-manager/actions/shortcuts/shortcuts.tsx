import React from "react";
import { shortcuts } from "../../../utils/shortcuts";

const ShortcutsAction = () => {
  return (
    <div className="hdgrfm-shortcuts-modal" style={{ maxHeight: "60vh", overflowY: "auto", padding: "0px 10px" }}>
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {Object.entries(shortcuts).map(([action, keys]) => (
          <li key={action} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #e5e7eb" }}>
            <span style={{ color: "#374151", fontWeight: 500 }}>
              {action.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase()).trim()}
            </span>
            <span style={{ display: "flex", gap: "4px", alignItems: "center" }}>
              {keys.map((key, i) => (
                <React.Fragment key={key}>
                  <kbd style={{
                    backgroundColor: "#f3f4f6",
                    padding: "4px 8px",
                    borderRadius: "4px",
                    fontSize: "12px",
                    border: "1px solid #d1d5db",
                    boxShadow: "0 1px 1px rgba(0,0,0,0.1)"
                  }}>{key}</kbd>
                  {i < keys.length - 1 && <span style={{ color: "#9ca3af" }}>+</span>}
                </React.Fragment>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ShortcutsAction;
