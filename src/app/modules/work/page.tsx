import type { Metadata } from "next";
import { WorkCommandCenter } from "./work-command-center";

export const metadata: Metadata = {
  title: "Work Module",
};

export default function WorkModulePage() {
  return <WorkCommandCenter />;
}
