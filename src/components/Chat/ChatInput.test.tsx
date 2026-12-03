import { fireEvent, render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { ChatInput } from "./ChatInput";

function setup() {
  const onSubmit = vi.fn();
  render(<ChatInput onSubmit={onSubmit} value="hello" saveInto={() => {}} />);
  return { onSubmit, textarea: screen.getByRole("textbox") };
}

describe("ChatInput Enter to submit", () => {
  it("submits on Enter", () => {
    const { onSubmit, textarea } = setup();
    fireEvent.keyDown(textarea, { key: "Enter", keyCode: 13 });
    expect(onSubmit).toHaveBeenCalledWith("hello");
  });

  it("does not submit on Shift+Enter", () => {
    const { onSubmit, textarea } = setup();
    fireEvent.keyDown(textarea, { key: "Enter", shiftKey: true });
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("ignores Enter while an IME is composing", () => {
    const { onSubmit, textarea } = setup();
    fireEvent.keyDown(textarea, { key: "Enter", isComposing: true });
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("ignores Enter that confirms an IME composition in Safari (keyCode 229)", () => {
    const { onSubmit, textarea } = setup();
    fireEvent.keyDown(textarea, { key: "Enter", keyCode: 229 });
    expect(onSubmit).not.toHaveBeenCalled();
  });
});
