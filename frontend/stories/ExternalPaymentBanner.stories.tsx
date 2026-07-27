import type { Meta, StoryObj } from "@storybook/react";
import ExternalPaymentBanner from "@/components/ExternalPaymentBanner";

const meta: Meta<typeof ExternalPaymentBanner> = {
  title: "Components/ExternalPaymentBanner",
  component: ExternalPaymentBanner,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Banner displayed when a payment request originates from an external URI. Shows the origin domain, a contextual message, and provides a dismiss button to close the banner.",
      },
    },
  },
  argTypes: {
    message: { control: "text" },
    originDomain: { control: "text" },
    onDismiss: { action: "onDismiss" },
  },
};

export default meta;
type Story = StoryObj<typeof ExternalPaymentBanner>;

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Default banner with no custom message or origin domain. Displays the fallback message: 'Send a payment using the pre-filled form below.'",
      },
    },
  },
};

export const WithOriginDomain: Story = {
  args: {
    originDomain: "app.stellar.org",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Banner showing the origin domain of the external payment request. The domain is displayed in monospace font for clarity.",
      },
    },
  },
};

export const WithCustomMessage: Story = {
  args: {
    message: "Pay 10 XLM to support this creator's work.",
    originDomain: "creatorapp.io",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Banner with a custom message and origin domain. The custom message replaces the default fallback text.",
      },
    },
  },
};

export const Dismissed: Story = {
  args: {
    message: "This banner will be dismissed when onDismiss is triggered.",
  },
  parameters: {
    docs: {
      description: {
        story:
          "When the user clicks the close button, `onDismiss` is called. The parent component should stop rendering the banner to show the dismissed state.",
      },
    },
  },
};
