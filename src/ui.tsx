import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import Publish from "./components/Publish";
import Settings from "./components/Settings";
import type { WebhookDraft } from "./components/Webhook";
import Button from "./components/common/Button";
import ErrorText from "./components/common/ErrorText";
import Loading from "./components/common/Loading";
import Main from "./components/common/Main";
import { StickyTab, TabItem } from "./components/common/Tab";
import {
  sendToPlugin,
  type GithubSettings,
  type PluginMessage,
  type PluginSettings,
} from "./messages";

type View = "settings" | "publish";
type SettingsMessage = Extract<
  PluginMessage,
  { type: "settingsLoaded" | "settingsError" }
>;

function Plugin({ settings }: { settings: PluginSettings }) {
  const [githubData, setGithubData] = useState(settings.githubData);
  const [view, setView] = useState<View>(githubData ? "publish" : "settings");
  const [publishRevision, setPublishRevision] = useState(0);
  const [busy, setBusy] = useState(false);
  const [webhook, setWebhook] = useState<WebhookDraft>({
    enabled: Boolean(settings.webhookData),
    webhookUrl: settings.webhookData?.webhookUrl ?? "",
    data: settings.webhookData?.data ?? "",
  });

  function saveGithub(next: GithubSettings) {
    sendToPlugin({ type: "setGithubData", githubData: next });
    setGithubData(next);
    setPublishRevision((revision) => revision + 1);
    setView("publish");
  }

  function changeWebhook(next: WebhookDraft) {
    setWebhook(next);

    if (!next.enabled) {
      sendToPlugin({ type: "setWebhookData", webhookData: null });
    } else if (next.webhookUrl && next.data) {
      const { webhookUrl, data } = next;
      sendToPlugin({
        type: "setWebhookData",
        webhookData: { webhookUrl, data },
      });
    }
  }

  return (
    <>
      {githubData && (
        <StickyTab aria-label="Plugin pages">
          <TabItem
            type="button"
            active={view === "settings"}
            disabled={busy}
            onClick={() => setView("settings")}
          >
            Settings
          </TabItem>
          <TabItem
            type="button"
            active={view === "publish"}
            disabled={busy}
            onClick={() => setView("publish")}
          >
            Publish
          </TabItem>
        </StickyTab>
      )}
      <Main>
        {view === "settings" && (
          <Settings githubData={githubData} onSave={saveGithub} />
        )}
        {githubData && (
          <section hidden={view !== "publish"} aria-label="Publish">
            <Publish
              key={publishRevision}
              githubData={githubData}
              webhook={webhook}
              onWebhookChange={changeWebhook}
              busy={busy}
              onBusyChange={setBusy}
            />
          </section>
        )}
      </Main>
    </>
  );
}

function App() {
  const [message, setMessage] = useState<SettingsMessage | null>(null);

  function requestSettings() {
    setMessage(null);
    sendToPlugin({ type: "loadSettings" });
  }

  useEffect(() => {
    function handleMessage(
      event: MessageEvent<{ pluginMessage?: PluginMessage }>,
    ) {
      const pluginMessage = event.data?.pluginMessage;
      if (
        pluginMessage?.type === "settingsLoaded" ||
        pluginMessage?.type === "settingsError"
      ) {
        setMessage(pluginMessage);
      }
    }

    window.addEventListener("message", handleMessage);
    sendToPlugin({ type: "loadSettings" });
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  if (!message) return <Loading label="Loading settings…" />;

  if (message.type === "settingsLoaded") {
    return <Plugin settings={message.settings} />;
  }

  return (
    <Main>
      <ErrorText>Could not load plugin settings.</ErrorText>
      <Button type="button" variant="outline" onClick={requestSettings}>
        Retry
      </Button>
    </Main>
  );
}

const root = document.getElementById("react-page");
if (!root) {
  throw new Error("Missing plugin UI root.");
}

createRoot(root).render(<App />);
