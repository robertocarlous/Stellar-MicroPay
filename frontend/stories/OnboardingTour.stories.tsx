import type { Meta, StoryObj } from "@storybook/react";
import OnboardingTour from "@/components/OnboardingTour";

const meta: Meta<typeof OnboardingTour> = {
  title: "Components/OnboardingTour",
  component: OnboardingTour,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "An interactive onboarding tour that guides users through the main features of the dashboard. Highlights key UI elements with tooltip overlays and provides step-by-step navigation through three tour steps: Balance, Send Form, and Transactions.",
      },
    },
  },
  argTypes: {
    isVisible: { control: "boolean" },
    onComplete: { action: "onComplete" },
    onSkip: { action: "onSkip" },
  },
};

export default meta;
type Story = StoryObj<typeof OnboardingTour>;

const MockDashboard = ({ children }: { children: React.ReactNode }) => (
  <div className="relative w-[600px] h-[400px] bg-gray-100 dark:bg-gray-900 p-6 rounded-lg">
    <div className="balance-card bg-white dark:bg-gray-800 p-4 rounded-lg shadow mb-4">
      <h3 className="font-semibold text-lg">Your Balance</h3>
      <p className="text-2xl font-bold">100.00 XLM</p>
      <p className="text-sm text-gray-500">GABC...XYZ</p>
    </div>
    <div className="send-payment-form bg-white dark:bg-gray-800 p-4 rounded-lg shadow mb-4">
      <h3 className="font-semibold text-lg mb-2">Send Payment</h3>
      <input
        type="text"
        placeholder="Recipient address"
        className="w-full p-2 border rounded mb-2"
        readOnly
      />
      <input
        type="number"
        placeholder="Amount"
        className="w-full p-2 border rounded"
        readOnly
      />
    </div>
    <a href="/transactions" className="bg-blue-500 text-white px-4 py-2 rounded inline-block">
      View Transactions
    </a>
    {children}
  </div>
);

export const Hidden: Story = {
  args: {
    isVisible: false,
  },
  parameters: {
    docs: {
      description: {
        story: "The tour is not visible when `isVisible` is false. The component renders nothing.",
      },
    },
  },
  decorators: [
    (Story: any) => (
      <MockDashboard>
        <Story />
      </MockDashboard>
    ),
  ],
};

export const Visible: Story = {
  args: {
    isVisible: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "When visible, the tour renders an overlay and a tooltip positioned over the first tour step (Balance). The tooltip shows the step title, description, progress indicator, Next button, and Skip tour link.",
      },
    },
  },
  decorators: [
    (Story: any) => (
      <MockDashboard>
        <Story />
      </MockDashboard>
    ),
  ],
};

export const WithCallbacks: Story = {
  args: {
    isVisible: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "The tour triggers `onComplete` when the user clicks 'Finish' on the last step, or `onSkip` when they click 'Skip tour'. Use the Actions panel to verify these callbacks fire.",
      },
    },
  },
  decorators: [
    (Story: any) => (
      <MockDashboard>
        <Story />
      </MockDashboard>
    ),
  ],
};
