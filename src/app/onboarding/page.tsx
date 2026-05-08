import type { Metadata } from "next";
import { ModulePicker } from "./module-picker";

export const metadata: Metadata = {
  title: "Choose Paths",
};

export default function OnboardingPage() {
  return <ModulePicker />;
}
