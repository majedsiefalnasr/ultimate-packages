import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { describe, expect, it } from "vitest";
import { UTerminalService } from "@ultimate/ng-core";
import { UTerminal } from "./terminal";

describe("UTerminal", () => {
  it("renders the welcome message when provided", () => {
    @Component({
      standalone: true,
      imports: [UTerminal],
      template: `<u-terminal welcomeMessage="Welcome!"></u-terminal>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-terminal-welcome-message")?.textContent).toBe(
      "Welcome!"
    );
  });

  it("submits a command on Enter and echoes it in the command list", () => {
    @Component({ standalone: true, imports: [UTerminal], template: `<u-terminal></u-terminal>` })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector(".u-terminal-prompt-value");
    input.value = "help";
    input.dispatchEvent(new Event("input"));
    fixture.detectChanges();
    input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
    fixture.detectChanges();

    const commandValue = fixture.nativeElement.querySelector(".u-terminal-command-value");
    expect(commandValue?.textContent).toBe("help");
    expect(input.value).toBe("");
  });

  it("does not submit an empty command", () => {
    @Component({ standalone: true, imports: [UTerminal], template: `<u-terminal></u-terminal>` })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector(".u-terminal-prompt-value");
    input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll(".u-terminal-command").length).toBe(0);
  });

  it("renders a response published via UTerminalService against the most recent command", () => {
    @Component({ standalone: true, imports: [UTerminal], template: `<u-terminal></u-terminal>` })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector(".u-terminal-prompt-value");
    input.value = "ls";
    input.dispatchEvent(new Event("input"));
    fixture.detectChanges();
    input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
    fixture.detectChanges();

    const service = TestBed.inject(UTerminalService);
    service.sendResponse("file1.txt file2.txt");
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector(".u-terminal-command-response")?.textContent).toBe(
      "file1.txt file2.txt"
    );
  });

  it("focuses the input when the terminal is clicked", () => {
    @Component({ standalone: true, imports: [UTerminal], template: `<u-terminal></u-terminal>` })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    document.body.appendChild(fixture.nativeElement);
    const root: HTMLElement = fixture.nativeElement.querySelector(".u-terminal");
    const input: HTMLInputElement = fixture.nativeElement.querySelector(".u-terminal-prompt-value");
    root.click();
    expect(document.activeElement).toBe(input);
    fixture.nativeElement.remove();
  });

  it("sets the autofocus attribute on the input by default", () => {
    @Component({ standalone: true, imports: [UTerminal], template: `<u-terminal></u-terminal>` })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector(".u-terminal-prompt-value");
    expect(input.hasAttribute("autofocus")).toBe(true);
    fixture.nativeElement.remove();
  });

  it("omits the autofocus attribute when autofocus is false", () => {
    @Component({
      standalone: true,
      imports: [UTerminal],
      template: `<u-terminal [autofocus]="false"></u-terminal>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector(".u-terminal-prompt-value");
    expect(input.hasAttribute("autofocus")).toBe(false);
    expect(document.activeElement).not.toBe(input);
    fixture.nativeElement.remove();
  });

  it("applies pt attributes and respects ptOptions", () => {
    @Component({
      standalone: true,
      imports: [UTerminal],
      template: `<u-terminal
        welcomeMessage="Hi"
        [pt]="{
          root: { 'data-test': 'root', class: 'pt-root' },
          welcomeMessage: { 'data-test': 'welcome' },
          commandList: { 'data-test': 'commandList' },
          command: { 'data-test': 'command' },
          promptLabel: { 'data-test': 'promptLabel' },
          commandValue: { 'data-test': 'commandValue' },
          commandResponse: { 'data-test': 'commandResponse' },
          prompt: { 'data-test': 'prompt' },
          promptValue: { 'data-test': 'input' },
        }"
        [ptOptions]="{ mergeProps: true }"
      ></u-terminal>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement.querySelector("u-terminal");
    const input: HTMLInputElement = host.querySelector(".u-terminal-prompt-value")!;
    input.value = "ping";
    input.dispatchEvent(new Event("input"));
    fixture.detectChanges();
    input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
    fixture.detectChanges();
    TestBed.inject(UTerminalService).sendResponse("pong");
    fixture.detectChanges();

    expect(host.getAttribute("data-test")).toBe("root");
    expect(host.classList.contains("u-terminal")).toBe(true);
    expect(host.classList.contains("pt-root")).toBe(true);
    expect(host.querySelector(".u-terminal-welcome-message")?.getAttribute("data-test")).toBe(
      "welcome"
    );
    expect(host.querySelector(".u-terminal-command-list")?.getAttribute("data-test")).toBe(
      "commandList"
    );
    expect(host.querySelector(".u-terminal-command")?.getAttribute("data-test")).toBe("command");
    expect(
      host.querySelector(".u-terminal-command .u-terminal-prompt-label")?.getAttribute("data-test")
    ).toBe("promptLabel");
    expect(host.querySelector(".u-terminal-command-value")?.getAttribute("data-test")).toBe(
      "commandValue"
    );
    expect(host.querySelector(".u-terminal-command-response")?.getAttribute("data-test")).toBe(
      "commandResponse"
    );
    expect(host.querySelector(".u-terminal-prompt")?.getAttribute("data-test")).toBe("prompt");
    expect(
      host.querySelector(".u-terminal-prompt .u-terminal-prompt-label")?.getAttribute("data-test")
    ).toBe("promptLabel");
    expect(host.querySelector(".u-terminal-prompt-value")?.getAttribute("data-test")).toBe("input");
  });

  it("renders without component classes when unstyled is true", () => {
    @Component({
      standalone: true,
      imports: [UTerminal],
      template: `<u-terminal welcomeMessage="Hi" [unstyled]="true"></u-terminal>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement.querySelector("u-terminal");
    expect(host.classList.contains("u-terminal")).toBe(false);
    expect(host.querySelector("input")?.classList.contains("u-terminal-prompt-value")).toBe(false);
  });

  it("scopes per-instance dt tokens onto the host element", () => {
    @Component({
      standalone: true,
      imports: [UTerminal],
      template: `<u-terminal [dt]="{ background: '#112233' }"></u-terminal>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement.querySelector("u-terminal");
    const hasScopedAttr = Array.from(host.attributes).some((attr) => attr.name.startsWith("pc"));
    expect(hasScopedAttr).toBe(true);
  });
});
