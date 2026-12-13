"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  PhoneCall,
  Image as ImageIcon,
  MonitorSmartphone,
  Mic,
  Square,
  MapPin,
  Globe,
  X,
  AlertCircle,
  Loader2,
  ShieldAlert,
  Sparkles,
  Crosshair,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { formatTimer } from "@/lib/formatters";
import { MAX_TOTAL_MEDIA_BYTES } from "@/lib/security";
import { generateIncidentId, saveIncident } from "@/lib/store";
import type {
  AnalysisMode,
  EvidenceItem,
  IncidentModality,
  IncidentReport,
  UrgencyLevel,
} from "@/lib/types";

interface AttachedMedia {
  id: string;
  type: "image" | "screenshot" | "audio";
  name: string;
  mimeType: string;
  sizeBytes: number;
  previewUrl: string;
  base64Data: string;
}

const LANGUAGES = [
  "English",
  "Hindi (हिन्दी)",
  "Tamil (தமிழ்)",
  "Telugu (తెలుగు)",
  "Bengali (বাংলা)",
  "Marathi (मराठी)",
];

const QUICK_SCENARIOS = [
  {
    label: "Kitchen gas leak",
    text: "Strong LPG gas smell coming from the ground floor apartment kitchen near Koramangala 4th Block. Everyone stepped outside. Main valve is still closed but neighbor heard a hissing sound near the regulator.",
    location: "Koramangala 4th Block, Building 12",
  },
  {
    label: "Highway scooter crash",
    text: "Delivery scooter collided with a turning cab near Silk Board flyover service lane. Rider is awake and seated by the curb holding his right shoulder. Traffic is piling up behind them.",
    location: "Silk Board Service Lane, Eastbound",
  },
  {
    label: "Sudden fainting",
    text: "An elderly commuter collapsed on the platform staircase at Indiranagar metro station. Breathing looks shallow and bystanders are fanning him. Station staff have been called.",
    location: "Indiranagar Metro Station, Gate B",
  },
  {
    label: "रसोई में गैस लीक",
    language: "Hindi (हिन्दी)",
    text: "रसोई से तेज़ LPG गैस की गंध आ रही है, सब लोग बाहर निकल गए हैं। रेगुलेटर के पास सीटी जैसी आवाज़ सुनाई दे रही है।",
    location: "Koramangala 4th Block, Building 12",
  },
];

export default function ReportEmergencyPage() {
  const router = useRouter();
  const [description, setDescription] = useState("");
  const [locationLabel, setLocationLabel] = useState("");
  const [language, setLanguage] = useState("English");
  const [mediaList, setMediaList] = useState<AttachedMedia[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [locLoading, setLocLoading] = useState(false);

  // Voice recording state
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [waveLevels, setWaveLevels] = useState<number[]>(
    Array.from({ length: 24 }, () => 18)
  );
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const elapsedRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Submit state
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzeStage, setAnalyzeStage] = useState(0);

  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const screenshotInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close().catch(() => {});
    };
  }, []);

  const fileToBase64 = (file: Blob): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = String(reader.result || "");
        const comma = result.indexOf(",");
        resolve(comma >= 0 ? result.slice(comma + 1) : result);
      };
      reader.onerror = () => reject(new Error("Could not read file"));
      reader.readAsDataURL(file);
    });

  const handleFileAttach = async (
    files: FileList | null,
    type: "image" | "screenshot"
  ) => {
    if (!files || files.length === 0) return;
    setErrorMsg(null);
    const additions: AttachedMedia[] = [];
    let runningBytes = mediaList.reduce((sum, item) => sum + item.sizeBytes, 0);

    for (const file of Array.from(files)) {
      if (!file.type.startsWith("image/")) {
        setErrorMsg("Please attach a valid image file (JPEG, PNG, or WebP).");
        continue;
      }
      if (runningBytes + file.size > MAX_TOTAL_MEDIA_BYTES) {
        setErrorMsg(
          `Adding "${file.name}" would exceed the 3 MB combined attachment limit.`
        );
        continue;
      }
      try {
        const base64Data = await fileToBase64(file);
        const previewUrl = `data:${file.type};base64,${base64Data}`;
        runningBytes += file.size;
        additions.push({
          id: `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          type,
          name: file.name,
          mimeType: file.type,
          sizeBytes: file.size,
          previewUrl,
          base64Data,
        });
      } catch {
        setErrorMsg(`Failed to process "${file.name}".`);
      }
    }

    if (additions.length > 0) {
      setMediaList((prev) => [...prev, ...additions].slice(0, 6));
    }
  };

  const stopRecording = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setIsRecording(false);
    setWaveLevels(Array.from({ length: 24 }, () => 18));
  };

  const startRecording = async () => {
    setErrorMsg(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setErrorMsg(
        "Voice recording is not supported in this browser. Please type your emergency details instead."
      );
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = MediaRecorder.isTypeSupported("audio/webm")
        ? "audio/webm"
        : "audio/mp4";
      const recorder = new MediaRecorder(stream, { mimeType });
      mediaRecorderRef.current = recorder;
      audioChunksRef.current = [];

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) audioChunksRef.current.push(ev.data);
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(audioChunksRef.current, { type: mimeType });
        if (blob.size <= 0) return;
        const currentTotal = mediaList.reduce(
          (sum, item) => sum + item.sizeBytes,
          0
        );
        if (currentTotal + blob.size > MAX_TOTAL_MEDIA_BYTES) {
          setErrorMsg(
            "Voice recording exceeds the 3 MB combined attachment limit."
          );
          return;
        }
        const base64Data = await fileToBase64(blob);
        const previewUrl = URL.createObjectURL(blob);
        setMediaList((prev) => {
          const prevBytes = prev.reduce((sum, item) => sum + item.sizeBytes, 0);
          if (prevBytes + blob.size > MAX_TOTAL_MEDIA_BYTES) {
            setErrorMsg(
              "Voice recording exceeds the 3 MB combined attachment limit."
            );
            return prev;
          }
          return [
            ...prev,
            {
              id: `audio-${Date.now()}`,
              type: "audio" as const,
              name: `voice-memo-${formatTimer(elapsedRef.current).replace(":", "m")}s.webm`,
              mimeType,
              sizeBytes: blob.size,
              previewUrl,
              base64Data,
            },
          ].slice(0, 6);
        });
      };

      // Live Web Audio waveform visualization
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        const ctx = new AudioCtx();
        audioCtxRef.current = ctx;
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 64;
        source.connect(analyser);
        const dataArray = new Uint8Array(analyser.frequencyBinCount);

        const tick = () => {
          analyser.getByteFrequencyData(dataArray);
          const next = Array.from({ length: 24 }, (_, idx) => {
            const val = dataArray[idx % dataArray.length] ?? 0;
            return Math.max(14, Math.min(100, Math.round((val / 255) * 100)));
          });
          setWaveLevels(next);
          rafRef.current = window.requestAnimationFrame(tick);
        };
        tick();
      } catch {
        // Waveform fallback not critical
      }

      recorder.start();
      elapsedRef.current = 0;
      setRecordSeconds(0);
      setIsRecording(true);
      timerRef.current = window.setInterval(() => {
        setRecordSeconds((s) => {
          if (s >= 120) {
            stopRecording();
            return s;
          }
          const next = s + 1;
          elapsedRef.current = next;
          return next;
        });
      }, 1000);
    } catch {
      setErrorMsg(
        "Microphone permission was denied. You can continue by typing or attaching photos."
      );
    }
  };

  const handleUseLocation = () => {
    setErrorMsg(null);
    if (!navigator.geolocation) {
      setErrorMsg("Geolocation is unavailable in this browser.");
      return;
    }
    setLocLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setLocationLabel(
          `GPS ${latitude.toFixed(4)}° N, ${longitude.toFixed(4)}° E`
        );
        setLocLoading(false);
      },
      () => {
        setErrorMsg(
          "Could not retrieve device location. Please enter a landmark or street name manually."
        );
        setLocLoading(false);
      },
      { timeout: 8000 }
    );
  };

  const removeMedia = (id: string) => {
    setMediaList((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!description.trim() && mediaList.length === 0) {
      setErrorMsg(
        "Please describe the emergency or attach a photo, screenshot, or voice memo."
      );
      return;
    }

    setIsAnalyzing(true);
    setAnalyzeStage(1);
    const stageTimer = window.setTimeout(() => setAnalyzeStage(2), 750);

    try {
      const modalitiesSet = new Set<IncidentModality>();
      if (description.trim()) modalitiesSet.add("text");
      for (const m of mediaList) modalitiesSet.add(m.type);
      const modalities = Array.from(modalitiesSet);

      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          description: description.trim(),
          locationLabel: locationLabel.trim() || undefined,
          language,
          modalities,
          mediaParts: mediaList.map((m) => ({
            mimeType: m.mimeType,
            data: m.base64Data,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Analysis request failed.");
      }

      setAnalyzeStage(3);

      const evidenceItems: EvidenceItem[] = [];
      if (description.trim()) {
        evidenceItems.push({
          id: `ev-text-${Date.now()}`,
          type: "text",
          name: "Written bystander report",
          mimeType: "text/plain",
          note: description.trim().slice(0, 120),
        });
      }
      for (const m of mediaList) {
        evidenceItems.push({
          id: m.id,
          type: m.type,
          name: m.name,
          mimeType: m.mimeType,
          previewUrl: m.type === "audio" ? undefined : m.previewUrl,
          sizeBytes: m.sizeBytes,
          note: `${Math.max(1, Math.round(m.sizeBytes / 1024))} KB ${m.type} attachment`,
        });
      }

      const id = generateIncidentId();
      const newIncident: IncidentReport = {
        id,
        title: data.title,
        category: data.category,
        urgency: data.urgency as UrgencyLevel,
        urgencyScore: data.urgencyScore ?? 75,
        urgencyRationale: data.urgencyRationale,
        summary: data.summary,
        locationLabel: locationLabel.trim() || "Location pending confirmation",
        coordinates: {
          x: 20 + Math.floor(Math.random() * 60),
          y: 22 + Math.floor(Math.random() * 56),
        },
        language,
        createdAt: new Date().toISOString(),
        modalities,
        analysisMode: (data.analysisMode as AnalysisMode) || "simulated_fallback",
        isSimulatedData: false,
        rawDescription: description.trim() || "(Submitted via attached media)",
        voiceTranscript: data.voiceTranscript,
        evidenceItems,
        userClaims: data.userClaims ?? [],
        observableEvidence: data.observableEvidence ?? [],
        aiInference: data.aiInference ?? [],
        missingInformation: data.missingInformation ?? [],
        actions: (data.actions ?? []).map(
          (
            a: { title: string; detail: string; priority: "IMMEDIATE" | "NEXT" | "MONITOR" },
            idx: number
          ) => ({
            id: `act-${idx + 1}`,
            title: a.title,
            detail: a.detail,
            priority: a.priority,
            completed: false,
          })
        ),
        dispatcherScript: data.dispatcherScript,
        recommendedResourceIds: data.recommendedResourceIds ?? ["er-112"],
      };

      saveIncident(newIncident);
      window.clearTimeout(stageTimer);
      router.push(`/incidents/${id}`);
    } catch (err) {
      window.clearTimeout(stageTimer);
      setIsAnalyzing(false);
      setAnalyzeStage(0);
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Unable to analyze report right now. Please call 112 directly if urgent."
      );
    }
  };

  return (
    <AppShell
      breadcrumbs={[
        { label: "Command Center", href: "/dashboard" },
        { label: "Report Emergency" },
      ]}
      title="Multimodal Emergency Intake"
      subtitle="Share what happened using text, photos, screenshots, or voice. Sahaay AI organizes the details into a calm, evidence-separated report."
    >
      {/* Always-accessible Emergency Action Strip */}
      <div className="mb-6 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3">
          <ShieldAlert className="h-5 w-5 text-[#DC2626] shrink-0 mt-0.5 sm:mt-0" />
          <div className="text-xs sm:text-[13px] text-[#7F1D1D]">
            <strong className="font-semibold">Immediate life-safety threat?</strong>{" "}
            Do not wait for AI analysis. Call India&apos;s unified emergency number
            directly right now.
          </div>
        </div>
        <a
          href="tel:112"
          className="shrink-0 inline-flex items-center justify-center gap-2 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] px-4 py-2 text-xs font-semibold text-white transition-colors"
        >
          <PhoneCall className="h-4 w-4" />
          <span>Call 112 Now</span>
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Intake Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-8 rounded-xl border border-slate-200 bg-white overflow-hidden"
        >
          <div className="p-5 sm:p-6 space-y-6">
            {/* Description */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <label
                  htmlFor="emergency-description"
                  className="text-sm font-semibold text-slate-900"
                >
                  What is happening right now?
                </label>
                <span className="font-mono text-[11px] text-slate-600 tabular-nums">
                  {description.length}/4000
                </span>
              </div>
              <textarea
                id="emergency-description"
                rows={5}
                maxLength={4000}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what you see, hear, or smell. Include floor, landmark, injuries, or hazards if known. Short phrases are completely fine."
                className="w-full rounded-lg border border-slate-300 bg-slate-50/40 px-4 py-3 text-sm sm:text-[15px] text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#1D4ED8] focus:outline-none transition-colors leading-relaxed"
              />

              {/* Quick simulated test inputs */}
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-mono text-slate-600 uppercase tracking-[0.08em]">
                  Try sample:
                </span>
                {QUICK_SCENARIOS.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => {
                      setDescription(s.text);
                      setLocationLabel(s.location);
                      if ("language" in s && s.language) {
                        setLanguage(s.language);
                      }
                      setErrorMsg(null);
                    }}
                    className="rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors cursor-pointer"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Multimodal Capture Controls */}
            <div className="space-y-3">
              <p className="text-sm font-semibold text-slate-900">
                Add supporting evidence{" "}
                <span className="font-normal text-slate-500">(optional)</span>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Photo Upload */}
                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => handleFileAttach(e.target.files, "image")}
                />
                <button
                  type="button"
                  onClick={() => imageInputRef.current?.click()}
                  className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 hover:border-[#0D9488] hover:bg-[#F0FDFA]/50 px-4 py-5 text-center transition-colors cursor-pointer"
                >
                  <ImageIcon className="h-5 w-5 text-[#0D9488]" />
                  <span className="text-xs font-semibold text-slate-800">
                    Upload Photo
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Scene image ≤ 3 MB total
                  </span>
                </button>

                {/* Screenshot Upload */}
                <input
                  ref={screenshotInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) =>
                    handleFileAttach(e.target.files, "screenshot")
                  }
                />
                <button
                  type="button"
                  onClick={() => screenshotInputRef.current?.click()}
                  className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 hover:border-[#1D4ED8] hover:bg-[#EFF6FF]/50 px-4 py-5 text-center transition-colors cursor-pointer"
                >
                  <MonitorSmartphone className="h-5 w-5 text-[#1D4ED8]" />
                  <span className="text-xs font-semibold text-slate-800">
                    Add Screenshot
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Map pin / chat ≤ 3 MB total
                  </span>
                </button>

                {/* Voice Recording */}
                <button
                  type="button"
                  onClick={isRecording ? stopRecording : startRecording}
                  aria-pressed={isRecording}
                  className={`flex flex-col items-center justify-center gap-2 rounded-lg border px-4 py-5 text-center transition-colors cursor-pointer ${
                    isRecording
                      ? "border-[#DC2626] bg-[#FEF2F2] text-[#B91C1C]"
                      : "border-dashed border-slate-300 hover:border-[#DC2626] hover:bg-[#FEF2F2]/40 text-slate-800"
                  }`}
                >
                  {isRecording ? (
                    <Square className="h-5 w-5 fill-[#DC2626] text-[#DC2626]" />
                  ) : (
                    <Mic className="h-5 w-5 text-[#DC2626]" />
                  )}
                  <span className="text-xs font-semibold">
                    {isRecording ? "Stop Recording" : "Record Voice"}
                  </span>
                  <span className="text-[11px] font-mono tabular-nums text-slate-500">
                    {isRecording
                      ? `REC ${formatTimer(recordSeconds)}`
                      : "Up to 2 min audio"}
                  </span>
                </button>
              </div>

              {/* Animated Live Recording Waveform */}
              {isRecording && (
                <div className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#DC2626] animate-pulse" />
                    <span className="font-mono text-xs font-semibold text-[#B91C1C] tabular-nums">
                      {formatTimer(recordSeconds)}
                    </span>
                  </div>
                  <div
                    className="flex-1 flex items-center justify-center gap-[3px] h-9"
                    aria-hidden="true"
                  >
                    {waveLevels.map((lvl, idx) => (
                      <span
                        key={idx}
                        className="w-1 rounded-full bg-[#DC2626] transition-[height] duration-75"
                        style={{ height: `${lvl}%` }}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={stopRecording}
                    className="shrink-0 rounded-md bg-[#DC2626] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#B91C1C] cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              )}

              {/* Media Previews */}
              {mediaList.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {mediaList.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-2.5"
                    >
                      {item.type === "audio" ? (
                        <div className="h-12 w-12 rounded-md bg-[#0B1220] text-white flex items-center justify-center shrink-0">
                          <Mic className="h-5 w-5" />
                        </div>
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.previewUrl}
                          alt={item.name}
                          className="h-12 w-12 rounded-md object-cover border border-slate-200 shrink-0"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-slate-900 truncate">
                          {item.name}
                        </p>
                        <p className="text-[11px] font-mono text-slate-500 uppercase">
                          {item.type} •{" "}
                          {Math.max(1, Math.round(item.sizeBytes / 1024))} KB
                        </p>
                        {item.type === "audio" && (
                          <audio
                            controls
                            src={item.previewUrl}
                            className="mt-2 h-8 w-full max-w-[240px]"
                            preload="metadata"
                          />
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeMedia(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1.5 rounded text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Location & Language */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label
                  htmlFor="location-input"
                  className="block text-sm font-semibold text-slate-900 mb-1.5"
                >
                  Location / Landmark{" "}
                  <span className="font-normal text-slate-500">(optional)</span>
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <MapPin className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="location-input"
                      type="text"
                      value={locationLabel}
                      onChange={(e) => setLocationLabel(e.target.value)}
                      placeholder="Street, area, or nearby landmark"
                      className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleUseLocation}
                    disabled={locLoading}
                    className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 px-3 py-2.5 text-xs font-medium text-slate-700 transition-colors cursor-pointer disabled:opacity-60"
                    title="Use current GPS coordinates"
                  >
                    {locLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Crosshair className="h-4 w-4" />
                    )}
                    <span className="hidden sm:inline">GPS</span>
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="language-select"
                  className="block text-sm font-semibold text-slate-900 mb-1.5"
                >
                  Report Language
                </label>
                <div className="relative">
                  <Globe className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="language-select"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                  >
                    {LANGUAGES.map((lang) => (
                      <option key={lang} value={lang}>
                        {lang}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Validation Error */}
            {errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-xs sm:text-[13px] text-[#991B1B]"
              >
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>

          {/* Submit Footer */}
          <div className="px-5 sm:px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              Separates user claims, observable evidence, and AI inference
              automatically.
            </p>
            <button
              type="submit"
              disabled={isAnalyzing}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0C1627] hover:bg-[#182945] disabled:opacity-70 px-6 py-3 text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Analyzing Incident…</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Analyze Incident</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Right Side Safety & Live Processing Guide */}
        <aside aria-label="Reporting guidance" className="lg:col-span-4 space-y-4">
          {isAnalyzing && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-5 space-y-3"
            >
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-[#1D4ED8] shrink-0" />
                <h2 className="text-xs font-mono font-semibold uppercase tracking-[0.12em] text-[#1E40AF]">
                  Live Analysis In Progress
                </h2>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Sending your actual submitted modalities to the server for
                evidence-separated triage:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {description.trim() && (
                  <span className="font-mono text-[10.5px] px-2 py-0.5 rounded bg-white border border-blue-200 text-slate-800">
                    Text ({description.trim().length} chars)
                  </span>
                )}
                {mediaList.filter((m) => m.type === "image").length > 0 && (
                  <span className="font-mono text-[10.5px] px-2 py-0.5 rounded bg-white border border-teal-200 text-slate-800">
                    Photos ×{mediaList.filter((m) => m.type === "image").length}
                  </span>
                )}
                {mediaList.filter((m) => m.type === "screenshot").length > 0 && (
                  <span className="font-mono text-[10.5px] px-2 py-0.5 rounded bg-white border border-blue-200 text-slate-800">
                    Screenshots ×
                    {mediaList.filter((m) => m.type === "screenshot").length}
                  </span>
                )}
                {mediaList.filter((m) => m.type === "audio").length > 0 && (
                  <span className="font-mono text-[10.5px] px-2 py-0.5 rounded bg-white border border-red-200 text-slate-800">
                    Voice ×{mediaList.filter((m) => m.type === "audio").length}
                  </span>
                )}
              </div>
              <p className="text-[11px] font-mono text-slate-500">
                {analyzeStage >= 3
                  ? "Response validated — opening report…"
                  : "Awaiting Gemini response (no fake progress estimate)…"}
              </p>
            </div>
          )}

          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="text-sm font-semibold text-slate-900">
              Helpful details to include
            </h2>
            <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-slate-400 shrink-0" />
                <span>Exact landmark, floor number, or nearest junction.</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-slate-400 shrink-0" />
                <span>Whether anyone is injured, unconscious, or trapped.</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-slate-400 shrink-0" />
                <span>Visible hazards (smoke, fuel leak, traffic, downed wire).</span>
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2">
            <h2 className="text-sm font-semibold text-slate-900">
              Responsible AI notice
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Sahaay AI never dispatches emergency services on its own and never
              treats unverified statements as confirmed facts. Always review the
              generated summary before relaying it to a dispatcher.
            </p>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}
