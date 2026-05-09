import StageNav from "./components/StageNav";
import DocumentStage from "./components/DocumentStage";
import RoutingFlow from "./components/RoutingFlow";
import AuditTimeline from "./components/AuditTimeline";
import ComplianceWall from "./components/ComplianceWall";
import EnvelopeCases from "./components/EnvelopeCases";
import PlanLedger from "./components/PlanLedger";
import SealCTA from "./components/SealCTA";
import LawFooter from "./components/LawFooter";

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <StageNav />
      <main>
        <DocumentStage />
        <RoutingFlow />
        <AuditTimeline />
        <ComplianceWall />
        <EnvelopeCases />
        <PlanLedger />
        <SealCTA />
      </main>
      <LawFooter />
    </div>
  );
}
