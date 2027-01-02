import { pageMeta } from "../page-meta";
import SmartQrHub from "./smart-qr-hub";

export const metadata = pageMeta(
  "Smart Student Connect",
  "Choose your next step with Polaris Global Education Center: courses, scholarships, IELTS, counselling and office directions.",
  "/connect",
);

export default function ConnectPage() {
  return <SmartQrHub />;
}
