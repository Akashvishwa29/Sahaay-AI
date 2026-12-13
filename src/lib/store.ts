"use client";

import { SEED_INCIDENTS } from "./seed-data";
import type { IncidentReport } from "./types";

const STORAGE_KEY = "sahaay_ai_incidents_v1";

function safeRead(): IncidentReport[] {
  if (typeof window === "undefined") return SEED_INCIDENTS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_INCIDENTS));
      return SEED_INCIDENTS;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_INCIDENTS));
      return SEED_INCIDENTS;
    }
    return parsed as IncidentReport[];
  } catch {
    return SEED_INCIDENTS;
  }
}

function safeWrite(list: IncidentReport[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Handle storage quota gracefully
    const trimmed = list.map((item) => ({
      ...item,
      evidenceItems: item.evidenceItems.map((ev) => ({
        ...ev,
        previewUrl:
          ev.previewUrl && ev.previewUrl.length > 200_000
            ? undefined
            : ev.previewUrl,
      })),
    }));
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
    } catch {
      // Ignore if still unable to persist
    }
  }
}

export function loadIncidents(): IncidentReport[] {
  return safeRead().sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getIncidentById(id: string): IncidentReport | undefined {
  return loadIncidents().find((item) => item.id === id);
}

export function saveIncident(incident: IncidentReport): IncidentReport[] {
  const existing = loadIncidents().filter((item) => item.id !== incident.id);
  const next = [incident, ...existing];
  safeWrite(next);
  return next;
}

export function updateIncidentAction(
  incidentId: string,
  actionId: string,
  completed: boolean
): IncidentReport | undefined {
  const list = loadIncidents();
  const idx = list.findIndex((i) => i.id === incidentId);
  if (idx === -1) return undefined;
  const target = list[idx];
  const updated: IncidentReport = {
    ...target,
    actions: target.actions.map((a) =>
      a.id === actionId ? { ...a, completed } : a
    ),
  };
  list[idx] = updated;
  safeWrite(list);
  return updated;
}

export function updateDispatcherScript(
  incidentId: string,
  script: string
): IncidentReport | undefined {
  const list = loadIncidents();
  const idx = list.findIndex((i) => i.id === incidentId);
  if (idx === -1) return undefined;
  const updated: IncidentReport = {
    ...list[idx],
    dispatcherScript: script,
  };
  list[idx] = updated;
  safeWrite(list);
  return updated;
}

export function resetDemoData(): IncidentReport[] {
  safeWrite(SEED_INCIDENTS);
  return SEED_INCIDENTS;
}

/** Deletes a single incident record from local browser storage. */
export function deleteIncident(incidentId: string): IncidentReport[] {
  const next = loadIncidents().filter((item) => item.id !== incidentId);
  safeWrite(next);
  return next;
}

/** Permanently deletes all stored incident records from local browser storage. */
export function clearAllIncidents(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
  } catch {
    // Ignore storage errors
  }
}

export function generateIncidentId(): string {
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `INC-${suffix}`;
}

export function formatRelativeTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Just now";
  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}
