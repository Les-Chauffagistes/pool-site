"use client";

import { useEffect, useState } from "react";
import { getPoolBaseStats } from "@/app/api";
import UnitConverter from "@/../lib/UnitConverter";
import styles from "../page.module.css";

const formatMembers = new Intl.NumberFormat("fr-FR");

export default function HomeStats() {
  const [hashrate, setHashrate] = useState<string | null>(null);
  const [memberCount, setMemberCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    async function loadHashrate() {
      try {
        const pool = await getPoolBaseStats();
        const value = UnitConverter.fromStringToNumber(pool.hashrates.hashrate1hr);
        if (active && Number.isFinite(value) && value >= 0) {
          const formatted = UnitConverter.fromNumberToString(value);
          setHashrate(formatted.includes(" ") ? `${formatted}H/s` : `${formatted} H/s`);
        }
      } catch {
        // Keep the placeholder when the pool data is unavailable.
      }
    }

    async function loadMemberCount() {
      try {
        const response = await fetch("/api/discord-members");
        if (!response.ok) return;

        const { memberCount } = await response.json();
        if (active && Number.isSafeInteger(memberCount) && memberCount >= 0) {
          setMemberCount(memberCount);
        }
      } catch {
        // Keep the placeholder when Discord is unavailable.
      }
    }

    void loadHashrate();
    void loadMemberCount();
    return () => {
      active = false;
    };
  }, []);

  return (
    <dl className={styles.homeStats} aria-label="Statistiques">
      <div>
        <dt>Hashrate de la pool (1 h)</dt>
        <dd>{hashrate ?? "—"}</dd>
      </div>
      <div>
        <dt>Membres Discord</dt>
        <dd>{memberCount === null ? "—" : formatMembers.format(memberCount)}</dd>
      </div>
    </dl>
  );
}
