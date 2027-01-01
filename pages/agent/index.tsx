import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import Agents from "@/libs/components/Agents";
function AgentList() {
  return (
    <section>
      <h1>Agents</h1>
      <p>Select a local agent to see homes in their city.</p>
      <Agents />
    </section>
  );
}
export default withLayoutBasic(AgentList);
