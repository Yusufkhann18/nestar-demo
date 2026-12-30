import { Button } from "@mui/material";
import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
function Community() {
  return (
    <section className="community">
      <img width="306" src="/communityImg.png" alt="" />
      <h1>Community</h1>
      <p>Say hello to the Nestar community.</p>
      <Button variant="contained" onClick={() => window.alert("Hi MIT")}>
        PressIt
      </Button>
    </section>
  );
}
export default withLayoutBasic(Community);
