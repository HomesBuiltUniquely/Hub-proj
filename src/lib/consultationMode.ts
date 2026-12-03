export type ConsultationModeSlug = "experience-center" | "virtual-meeting";

export const CONSULTATION_MODE_VIRTUAL: ConsultationModeSlug = "virtual-meeting";
export const CONSULTATION_MODE_EXPERIENCE: ConsultationModeSlug = "experience-center";

/** CRM `meeting_type` for Meta Ads website leads (virtual-by-policy). */
export const META_LEAD_DEFAULT_MEETING_TYPE = "VIRTUAL_MEETING" as const;

export type CrmMeetingType = "VIRTUAL_MEETING" | "SHOWROOM_VISIT" | "SITE_VISIT";

const VALID_SLUGS: ConsultationModeSlug[] = [
  CONSULTATION_MODE_EXPERIENCE,
  CONSULTATION_MODE_VIRTUAL,
];

/** Accept legacy `video-call` and normalize to canonical slug. */
export function normalizeConsultationMode(raw?: string | null): ConsultationModeSlug | null {
  if (!raw || !raw.trim()) return null;
  const key = raw.trim().toLowerCase().replace(/_/g, "-");
  if (key === "video-call" || key === "virtual-meeting" || key === "virtual meeting") {
    return CONSULTATION_MODE_VIRTUAL;
  }
  if (key === "experience-center" || key === "experience center" || key === "experience center visit") {
    return CONSULTATION_MODE_EXPERIENCE;
  }
  if (VALID_SLUGS.includes(key as ConsultationModeSlug)) {
    return key as ConsultationModeSlug;
  }
  return null;
}

export function isConsultationModeSlug(raw: string): raw is ConsultationModeSlug {
  return normalizeConsultationMode(raw) !== null;
}

export function toDisplayLabel(mode?: string | null): string {
  const normalized = normalizeConsultationMode(mode);
  if (normalized === CONSULTATION_MODE_VIRTUAL) return "Virtual Meeting";
  if (normalized === CONSULTATION_MODE_EXPERIENCE) return "Experience Center Visit";
  return mode?.trim() || "Not provided";
}

export function toCrmMeetingType(mode?: string | null): CrmMeetingType | null {
  const normalized = normalizeConsultationMode(mode);
  if (normalized === CONSULTATION_MODE_VIRTUAL) return "VIRTUAL_MEETING";
  if (normalized === CONSULTATION_MODE_EXPERIENCE) return "SHOWROOM_VISIT";
  return null;
}