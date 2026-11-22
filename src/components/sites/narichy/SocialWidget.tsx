"use client";

import { useEffect, useId, useState } from "react";
import { INSTAGRAM, LINE_OA, SHOPEE, TIKTOK } from "./data";
import {
  IconChat,
  IconClose,
  IconInstagram,
  IconLine,
  IconShopee,
  IconTikTok,
} from "./icons";

const channels = [
  { label: "TikTok", href: TIKTOK, Icon: IconTikTok },
  { label: "LINE", href: LINE_OA, Icon: IconLine },
  { label: "Instagram", href: INSTAGRAM, Icon: IconInstagram },
  { label: "Shopee", href: SHOPEE, Icon: IconShopee },
];

export function SocialWidget() {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className={`boj-social-widget${open ? " is-open" : ""}`}>
      <div className="boj-social-widget-panel" id={panelId} hidden={!open}>
        <p className="boj-social-widget-title">ติดต่อเรา</p>
        <ul className="boj-social-widget-list">
          {channels.map(({ label, href, Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noreferrer">
                <Icon className="boj-social-widget-icon" />
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        className="boj-social-widget-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "ปิดช่องทางติดต่อ" : "เปิดช่องทางติดต่อ"}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <IconClose /> : <IconChat />}
      </button>
    </div>
  );
}
