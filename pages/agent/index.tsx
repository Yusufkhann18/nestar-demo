import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import Agents from "@/libs/components/Agents";
function AgentList() {
  return (
    <section>
      <h1>Agents</h1>
      <p>Select an agent to see their listings.</p>
      <Agents />
    </section>
  );
}
export default withLayoutBasic(AgentList);
