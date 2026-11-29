"use client";

import React, { useState } from "react";
import { PixelIcon } from "./PixelIcons";
import { playBlockClick, playHoverBlip } from "@/lib/retro-audio";

export default function InventorySection({ active, categories }) {
  const firstItem = categories[0]?.items[0] || null;
  const [selected, setSelected] = useState(firstItem);

  return (
    <section className={active ? "on" : ""} id="inventory">
      <div className="mc-section-header">
        <h2 className="mc-section-title">INVENTORY</h2>
        <span className="mc-section-sub">HOVER OR CLICK ANY ITEM SLOT</span>
      </div>

      <div className="mc-inventory-wrap">
        {/* Left: Categorized Minecraft Inventory Slots */}
        <div className="mc-inv-categories">
          {categories.map((cat) => (
            <div key={cat.id} className="mc-inv-cat-box">
              <div className="mc-inv-cat-title">{cat.label}</div>
              <div className="mc-inv-slots">
                {cat.items.map((item) => {
                  const isSelected = selected?.name === item.name;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      className={`mc-inv-slot ${isSelected ? "selected" : ""}`}
                      onMouseEnter={() => {
                        playHoverBlip();
                        setSelected(item);
                      }}
                      onClick={() => {
                        playBlockClick();
                        setSelected(item);
                      }}
                    >
                      <PixelIcon name={item.icon} size={26} />
                      <span style={{ fontFamily: "var(--font-pixel)", fontSize: "7.5px", lineHeight: 1.3 }}>
                        {item.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Right: Minecraft Item Tooltip Inspector */}
        <aside className="mc-inv-tooltip" aria-live="polite">
          {selected ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ background: "#1D172E", border: "2px solid var(--sky-accent)", padding: "8px" }}>
                  <PixelIcon name={selected.icon} size={32} />
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-pixel)", fontSize: "12px", color: "var(--gold)" }}>
                    {selected.name}
                  </div>
                  <div style={{ fontFamily: "var(--font-pixel)", fontSize: "8px", color: "var(--sky-accent)", marginTop: "6px" }}>
                    CATEGORY: {selected.category}
                  </div>
                </div>
              </div>

              <p style={{ fontSize: "14px", lineHeight: 1.6, color: "var(--cream)" }}>
                {selected.desc}
              </p>
            </div>
          ) : (
            <p style={{ fontSize: "13px" }}>Select an inventory slot to inspect its details.</p>
          )}
        </aside>
      </div>
    </section>
  );
}
