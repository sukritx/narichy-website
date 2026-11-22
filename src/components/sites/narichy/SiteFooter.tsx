"use client";

import Link from "next/link";
import { footerMenu, INSTAGRAM, LINE_OA, SHOPEE, TIKTOK } from "./data";
import {
  IconInstagram,
  IconLine,
  IconShopee,
  IconTikTok,
} from "./icons";

export function SiteFooter() {
  return (
    <footer className="boj-footer">
      <div className="boj-footer-inner">
        <div className="boj-footer-blocks">
          <div className="boj-footer-block">
            <h3 className="boj-footer-title">เมนู</h3>
            <ul className="boj-footer-links">
              {footerMenu.map((item) => (
                <li key={item.label}>
                  {item.href.startsWith("/") ? (
                    <Link href={item.href}>{item.label}</Link>
                  ) : (
                    <a href={item.href} target="_blank" rel="noreferrer">
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="boj-footer-block">
            <h3 className="boj-footer-title">ติดต่อเรา</h3>
            <p className="boj-footer-contact">
              Narichy Thailand
              <br />
              กรุงเทพฯ ประเทศไทย
              <br />
              ลิขสิทธิ์ © 2026 สงวนลิขสิทธิ์
            </p>
            <div className="boj-socials">
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <IconInstagram />
              </a>
              <a
                href={TIKTOK}
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
              >
                <IconTikTok />
              </a>
              <a
                href={SHOPEE}
                target="_blank"
                rel="noreferrer"
                aria-label="Shopee"
              >
                <IconShopee />
              </a>
              <a
                href={LINE_OA}
                target="_blank"
                rel="noreferrer"
                aria-label="LINE"
              >
                <IconLine />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
