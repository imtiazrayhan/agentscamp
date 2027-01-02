// With npm run dev running, open http://localhost:3001/search?q=zzzxqvnosuchtopic
// in Blood Browser and evaluate this file, awaiting the returned promise.
(async () => {
  const label = "Voice & Multimodal";
  const path = "/topics/multimodal-ai";

  function check(condition, message) {
    if (!condition) throw new Error(message);
  }

  async function waitFor(description, find) {
    const deadline = Date.now() + 15000;
    while (Date.now() < deadline) {
      const result = find();
      if (result) return result;
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    throw new Error(`Timed out waiting for ${description} at ${location.href}`);
  }

  // The empty state only appears once the shared search index is ready.
  await waitFor("the unrelated query to finish", () =>
    document.querySelector("main")?.innerText.includes("No results for"),
  );
  check(
    !document.querySelector('main a[href^="/topics/"]'),
    "Unexpected topic for unrelated query",
  );

  document.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true }));
  const input = await waitFor("the palette", () =>
    document.querySelector('[role="dialog"] input[cmdk-input]'),
  );
  // Use the native setter so React observes the change on the input event.
  const { set: setValue } = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  );
  setValue.call(input, label);
  input.dispatchEvent(new Event("input", { bubbles: true }));

  const option = `[cmdk-item][data-value="${path}"]`;
  const shortcut = await waitFor("the topic shortcut", () =>
    document.querySelector(option),
  );
  check(
    document.querySelectorAll(option).length === 1,
    "Duplicate palette shortcut",
  );
  check(
    shortcut.getClientRects().length && shortcut.innerText.includes(label),
    "Missing palette label",
  );

  const seeAll = await waitFor("See all results", () =>
    [...document.querySelectorAll("[cmdk-item]")].find((item) =>
      item.innerText.includes("See all results"),
    ),
  );
  seeAll.click();
  await waitFor("full search with the original query", () =>
    location.pathname === "/search" &&
    new URLSearchParams(location.search).get("q") === label &&
    document.querySelector('main input[type="search"]')?.value === label,
  );

  const link = `a[href="${path}"]`;
  const topic = await waitFor("the collection link", () =>
    document.querySelector(`main nav[aria-label="Topic collections"] ${link}`),
  );
  check(
    document.querySelectorAll(`main ${link}`).length === 1,
    "Duplicate full search link",
  );
  check(
    topic.getClientRects().length && topic.innerText.trim() === label,
    "Missing full search label",
  );
  topic.click();

  const glossary = await waitFor("the collection's Glossary filter", () =>
    location.pathname === path &&
    [...document.querySelectorAll('main [aria-label="Filter by content type"] button')]
      .find((button) => button.innerText.startsWith("Glossary")),
  );
  const tool = 'main h3 a[href="/tools/assemblyai"]';
  check(document.querySelector(tool), "Expected AssemblyAI before filtering");
  glossary.click();
  await waitFor("Glossary selection", () =>
    glossary.getAttribute("aria-pressed") === "true",
  );
  check(!document.querySelector(tool), "Glossary still shows AssemblyAI");
  const voice = document.querySelector('main h3 a[href="/glossary/voice-cloning"]');
  check(
    voice?.getClientRects().length && voice.innerText.trim() === "Voice Cloning",
    "Missing Voice Cloning",
  );
  return "One collection in each search view and Voice Cloning visible under Glossary";
})();
