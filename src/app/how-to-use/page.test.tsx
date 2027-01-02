import test from "node:test";
import assert from "node:assert/strict";
import {
  Children,
  isValidElement,
  type ComponentProps,
  type ReactNode,
} from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CopyButton } from "@/components/content/CopyButton";
import Page from "./page";

function cliSection() {
  const section = Children.toArray(Page().props.children).find(
    (child) => isValidElement<{ id?: string }>(child) && child.props.id === "cli",
  );
  assert.ok(section, "The home page CLI link targets #cli");
  return section;
}

test("each How to Use copy action writes exactly one CLI command to the clipboard", async (t) => {
  const actions: ComponentProps<typeof CopyButton>[] = [];

  function collectButtons(children: ReactNode) {
    Children.forEach(children, (child) => {
      if (
        isValidElement<ComponentProps<typeof CopyButton>>(child) &&
        child.type === CopyButton
      ) {
        actions.push(child.props);
      } else if (isValidElement<{ children?: ReactNode }>(child)) {
        collectButtons(child.props.children);
      }
    });
  }

  collectButtons(cliSection());
  const expected = [
    ["Copy picker command", "npx agentscamp"],
    ["Copy full catalog command", "npx agentscamp --all"],
    ["Copy all agents command", "npx agentscamp install agents"],
    [
      "Copy add command",
      "npx agentscamp add skills/dependency-audit commands/plan-feature",
    ],
    ["Copy search command", 'npx agentscamp search "code review"'],
  ];
  assert.deepEqual(
    actions.map(({ label, text, getText }) => [label, getText ? getText() : text]),
    expected,
  );

  const writes: string[] = [];
  const clipboard = {
    async writeText(value: string) {
      writes.push(value);
    },
  };
  const original = Object.getOwnPropertyDescriptor(globalThis, "navigator");
  Object.defineProperty(globalThis, "navigator", {
    configurable: true,
    value: { clipboard },
  });
  t.after(() => {
    if (original) Object.defineProperty(globalThis, "navigator", original);
    else Reflect.deleteProperty(globalThis, "navigator");
  });

  // Static HTML drops event handlers. Capture the native button while React
  // is rendering so CopyButton's hooks run and we can invoke its real handler.
  const buttons: ReturnType<typeof CopyButton>[] = [];
  function CaptureButton(props: ComponentProps<typeof CopyButton>) {
    const button = CopyButton(props);
    buttons.push(button);
    return button;
  }

  for (const action of actions) {
    renderToStaticMarkup(<CaptureButton {...action} />);
  }
  assert.equal(buttons.length, expected.length);
  for (const [index, button] of buttons.entries()) {
    const [label, command] = expected[index];
    assert.equal(button.type, "button");
    assert.equal(button.props["aria-label"], label);
    await button.props.onClick();
    assert.deepEqual(writes.splice(0), [command], label);
  }
});

test("the full catalog command shows its global destination beside the button", () => {
  const row = renderToStaticMarkup(cliSection())
    .split("</li>")
    .find((item) => item.includes("npx agentscamp --all"));
  assert.ok(row);
  assert.match(row, /full catalog globally in ~\/\.claude\//);
  assert.match(row, /aria-label="Copy full catalog command"/);
});
