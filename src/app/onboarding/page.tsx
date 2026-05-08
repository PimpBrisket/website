import type { Metadata } from "next";
import { ModulePicker } from "./module-picker";

export const metadata: Metadata = {
  title: "Module Picker",
};

export default function OnboardingPage() {
  return <ModulePicker />;
}
