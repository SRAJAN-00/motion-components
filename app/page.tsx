import { LineNav } from "./components/Button";
import Cardhover from "./components/Cardhover";
import Hovercards from "./components/Hovercards";
import LandingPage from "./components/landingpage";
import Sharebutton from "./components/Sharebutton";

export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center overflow-hidden bg-neutral-50 font-sans">
      {/* <LineNav
        activeHref="/components/code-block-command"
        items={[
          {
            title: "Apple Hello Effect",
            href: "/components/apple-hello-effect",
          },
          {
            title: "Code Block Command",
            href: "/components/code-block-command",
          },
          { title: "Copy Button", href: "/components/copy-button" },
        ]}
      />

      <Cardhover /> */}
      {/* <LandingPage /> */}
      <Sharebutton />
    </main>
  );
}
