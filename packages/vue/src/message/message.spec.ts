import { describe, it, expect, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { UMessage } from "./index";
import { messageStyleModule } from "./message-style";

describe("UMessage", () => {
  it("renders default slot content with default info severity", () => {
    const wrapper = mount(UMessage, { slots: { default: "Hello" } });
    const root = wrapper.find(".u-message");
    expect(root.text()).toContain("Hello");
    expect(root.classes()).toContain("u-message-info");
  });

  it("applies the severity class", () => {
    const wrapper = mount(UMessage, { props: { severity: "error" }, slots: { default: "Oops" } });
    const root = wrapper.find(".u-message");
    expect(root.classes()).toContain("u-message-error");
    expect(root.attributes("data-severity")).toBe("error");
    expect(root.attributes("data-p")).toBe("error");
  });

  it("row 4: uses assertive and atomic alert live-region semantics", () => {
    const wrapper = mount(UMessage, { slots: { default: "Alert" } });
    const root = wrapper.find(".u-message");
    expect(root.attributes("role")).toBe("alert");
    expect(root.attributes("aria-live")).toBe("assertive");
    expect(root.attributes("aria-atomic")).toBe("true");
  });

  it("does not render a close button when closable is false", () => {
    const wrapper = mount(UMessage, { slots: { default: "Hi" } });
    expect(wrapper.find(".u-message-close-button").exists()).toBe(false);
  });

  it("closes and emits close when the close button is clicked", async () => {
    const wrapper = mount(UMessage, { props: { closable: true }, slots: { default: "Hi" } });
    const button = wrapper.find(".u-message-close-button");
    expect(button.exists()).toBe(true);
    await button.trigger("click");
    expect(wrapper.find(".u-message").exists()).toBe(false);
    expect(wrapper.emitted("close")).toHaveLength(1);
  });

  it("auto-closes after the life delay elapses", async () => {
    vi.useFakeTimers();
    const wrapper = mount(UMessage, { props: { life: 1000 }, slots: { default: "Bye" } });
    expect(wrapper.find(".u-message").exists()).toBe(true);
    vi.advanceTimersByTime(1000);
    await wrapper.vm.$nextTick();
    expect(wrapper.find(".u-message").exists()).toBe(false);
    vi.useRealTimers();
  });

  it("renders a default severity icon when no icon is provided", () => {
    const wrapper = mount(UMessage, { props: { severity: "success" }, slots: { default: "Done" } });
    expect(wrapper.find(".pi-check").exists()).toBe(true);
  });

  it("row 3: supports #icon, #closeicon, and #container slots", async () => {
    const wrapper = mount(UMessage, {
      props: { closable: true },
      slots: {
        default: "Body",
        icon: '<span class="custom-icon">!</span>',
        closeicon: '<span class="custom-close">X</span>',
      },
    });
    expect(wrapper.find(".custom-icon").text()).toBe("!");
    expect(wrapper.find(".custom-close").text()).toBe("X");

    const containerWrapper = mount(UMessage, {
      slots: {
        container:
          '<template #container="{ closeCallback }"><button class="custom-btn" @click="closeCallback">Dismiss</button></template>',
      },
    });
    await containerWrapper.find(".custom-btn").trigger("click");
    expect(containerWrapper.emitted("close")).toHaveLength(1);
    expect(containerWrapper.find(".u-message").exists()).toBe(false);
  });

  it("row 5: runs the appear and leave transitions before removing the root", async () => {
    const onBeforeLeave = vi.fn();
    const onAfterLeave = vi.fn();
    const wrapper = mount(UMessage, {
      props: { closable: true, pt: { transition: { onBeforeLeave, onAfterLeave } } },
      attrs: { style: { animationDuration: "1s", animationDelay: "0s" } },
      slots: { default: "Animated" },
      global: { stubs: { transition: false } },
      attachTo: document.body,
    });
    try {
      const root = wrapper.get(".u-message");
      expect(root.classes()).toContain("u-message-enter-active");
      await vi.waitFor(() => expect(root.classes()).toContain("u-message-enter-to"));
      await root.trigger("animationend");
      expect(root.classes()).not.toContain("u-message-enter-active");
      await wrapper.get(".u-message-close-button").trigger("click");
      expect(wrapper.emitted("close")).toHaveLength(1);
      expect(root.element.isConnected).toBe(true);
      expect(onBeforeLeave).toHaveBeenCalledWith(root.element);
      expect(onAfterLeave).not.toHaveBeenCalled();
      expect(root.classes()).toContain("u-message-leave-active");
      await vi.waitFor(() => expect(root.classes()).toContain("u-message-leave-to"));
      await root.trigger("animationend");
      expect(root.element.isConnected).toBe(false);
      expect(onAfterLeave).toHaveBeenCalledWith(root.element);
    } finally {
      wrapper.unmount();
    }
  });

  it("row 6: forwards attributes and pt to sections", () => {
    const wrapper = mount(UMessage, {
      attrs: { id: "msg-1" },
      props: {
        closable: true,
        pt: {
          root: { "data-r": "1" },
          contentWrapper: { "data-w": "1" },
          content: { "data-c": "1" },
          icon: { "data-i": "1" },
          text: { "data-t": "1" },
          closeButton: { "data-cb": "1" },
          closeIcon: { "data-ci": "1" },
        },
        ptOptions: { mergeProps: true },
      },
      slots: { default: "PT" },
    });
    const root = wrapper.find(".u-message");
    expect(root.attributes("id")).toBe("msg-1");
    expect(root.attributes("data-r")).toBe("1");
    expect(root.attributes("data-pc-name")).toBe("message");
    expect(wrapper.find(".u-message-content-wrapper").attributes("data-w")).toBe("1");
    expect(wrapper.find(".u-message-content").attributes("data-c")).toBe("1");
    expect(wrapper.find(".u-message-icon").attributes("data-i")).toBe("1");
    expect(wrapper.find(".u-message-text").attributes("data-t")).toBe("1");
    expect(wrapper.find(".u-message-close-button").attributes("data-cb")).toBe("1");
    expect(wrapper.find(".u-message-close-icon").attributes("data-ci")).toBe("1");
  });

  it("row 8: unstyled drops component classes", () => {
    const wrapper = mount(UMessage, {
      props: { unstyled: true, pt: { root: { class: "custom-root" } } },
      slots: { default: "Plain" },
    });
    const root = wrapper.find('[role="alert"]');
    expect(root.classes()).not.toContain("u-message");
    expect(root.classes()).toContain("custom-root");
  });

  it("row 9: per-instance dt attaches a scoped attribute selector", () => {
    const wrapper = mount(UMessage, {
      props: { dt: { borderRadius: "12px" } },
      slots: { default: "Token" },
      global: { stubs: { transition: false } },
    });
    const attrNames = Object.keys(wrapper.find(".u-message").attributes());
    expect(attrNames.some((name) => /^pc\d+/.test(name))).toBe(true);
  });

  it("row 10: consumes shared uix-styles message CSS", () => {
    expect(messageStyleModule.css).toContain(".u-message-content-wrapper");
    expect(messageStyleModule.css).toContain("dt('message.text.font.weight')");
  });
});
