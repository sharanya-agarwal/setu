"use client";

import type { WidgetSpec } from "@/components/lesson-player/types";
import type { WidgetSetting } from "@/components/lesson-player/challenge";
import { DesignCycle } from "./design-cycle";
import { FractionBars } from "./fraction-bars";
import { RatioBar } from "./ratio-bar";
import { SliderCompare } from "./slider-compare";
import { StatesOfMatter } from "./states-of-matter";

/**
 * An explore widget from lesson data (the task widgets — number line, sort, label — are hosted by the player).
 * `onSetting` reports where the student has set it (a challenge's "That's the setting" cue follows it);
 * pass a stable function, such as a state setter.
 */
export function ExploreWidget({ spec, onSetting }: { spec: WidgetSpec; onSetting?: (s: WidgetSetting) => void }) {
  switch (spec.type) {
    case "ratio-bar":
      return <RatioBar a={spec.a} b={spec.b} total={spec.total} labels={spec.labels} unit={spec.unit} onChange={onSetting} />;
    case "fraction-bars":
      return <FractionBars numerator={spec.numerator} denominator={spec.denominator} onChange={onSetting} />;
    case "states-of-matter":
      return <StatesOfMatter temperature={spec.temperature} onChange={onSetting} />;
    case "design-cycle":
      return <DesignCycle stage={spec.stage} onChange={onSetting} />;
    case "slider-compare":
      return <SliderCompare spec={spec} onChange={onSetting} />;
    default:
      return null;
  }
}
