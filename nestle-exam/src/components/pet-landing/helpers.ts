import type { WheelEvent } from "react";
import { fallbackCategoryLabels, maxWheelContribution } from "./constants";

export function getDefinitionText(definition: string) {
  if (!definition) {
    return "";
  }

  if (typeof window === "undefined") {
    return definition
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  const documentFragment = new DOMParser().parseFromString(
    definition,
    "text/html",
  );

  return documentFragment.body.textContent?.replace(/\s+/g, " ").trim() ?? "";
}

export function getGenderSymbol(genders: string[]) {
  if (genders.includes("M") && genders.includes("F")) {
    return "⚥";
  }

  if (genders.includes("M")) {
    return "♂";
  }

  if (genders.includes("F")) {
    return "♀";
  }

  return "•";
}

export function getCategoryLabel(categoryId: string) {
  return fallbackCategoryLabels[categoryId] ?? "Special";
}

export function getNormalizedWheelDelta(event: WheelEvent<HTMLDivElement>) {
  const baseDelta =
    event.deltaMode === 1
      ? event.deltaY * 16
      : event.deltaMode === 2
        ? event.deltaY * 48
        : event.deltaY;

  if (baseDelta === 0) {
    return 0;
  }

  return (
    Math.sign(baseDelta) * Math.min(Math.abs(baseDelta), maxWheelContribution)
  );
}
