import { describe, it, expect } from "vitest";
import {
  isVerificationDoneComment,
  slugifyName,
  getFirstName,
  getInitials,
  getAvatarColor,
  FALLBACK_COMMENTS,
} from "@/data/fbLiveComments";

describe("fbLiveComments helpers", () => {
  it("detects verification-done comments regardless of accents or casing", () => {
    expect(isVerificationDoneComment("Já fiz a minha verificação agora mesmo")).toBe(true);
    expect(isVerificationDoneComment("Acabei de fazer a verificacao pelo telemóvel")).toBe(true);
    expect(isVerificationDoneComment("Concluí a verificação há instantes")).toBe(true);
    expect(isVerificationDoneComment("Fiz a minha verificação!")).toBe(true);

    expect(isVerificationDoneComment("Quanto custa a taxa?")).toBe(false);
    expect(isVerificationDoneComment("Aceita qualquer banco em Angola?")).toBe(false);
  });

  it("slugifies names cleanly for avatar paths", () => {
    expect(slugifyName("Nádia Tchissola")).toBe("nadia-tchissola");
    expect(slugifyName("Benedito Pedro")).toBe("benedito-pedro");
  });

  it("extracts first name and falls back to Visitante", () => {
    expect(getFirstName("João Manuel Silva")).toBe("João");
    expect(getFirstName("   ")).toBe("Visitante");
  });

  it("generates initials and deterministic avatar color", () => {
    expect(getInitials("Benedito Pedro")).toBe("BP");
    expect(getInitials("Maria")).toBe("MA");
    expect(getAvatarColor("Nádia Tchissola")).toBe(getAvatarColor("Nádia Tchissola"));
  });

  it("keeps 3 initial comments at time 0 and proof threads only on verification comments", () => {
    const initials = FALLBACK_COMMENTS.filter((c) => c.time === 0);
    expect(initials.length).toBe(3);

    FALLBACK_COMMENTS.forEach((thread) => {
      const hasProof = thread.threadReplies?.some((r) => Boolean(r.proofImage));
      if (hasProof) {
        expect(isVerificationDoneComment(thread.text)).toBe(true);
      }
    });
  });
});
