// import type { Meta, StoryObj } from "@storybook/react";
// import ResumeDownloadCell from "./LinkButton";

// const meta: Meta<typeof ResumeDownloadCell> = {
//   title: "Molecules/ResumeDownloadCell",
//   component: ResumeDownloadCell,
//   tags: ["autodocs"],

//   args: {
//     url: "https://example.com/sample_resume.pdf",
//     label: "Download Resume",
//     target: "_blank",
//     disabled: false,
//     buttonSx: {
//       backgroundColor: "#50a7ff",
//       color: "#ffffff",
//       hoverBg: "#155a9c",
//       fontSize: "14px",
//       fontWeight: 600,
//       px: 3,
//       py: 1,
//       borderRadius: "8px",
//     },
//   },

//   argTypes: {
//     url: { control: "text" },
//     label: { control: "text" },
//     disabled: { control: "boolean" },

//     target: {
//       control: "radio",
//       options: ["_blank", "_self"],
//     },

//     buttonSx: {
//       backgroundColor: { control: "color" },
//       color: { control: "color" },
//       hoverBg: { control: "color" },
//       hoverColor: { control: "color" },

//       fontSize: { control: "text" },
//       fontWeight: { control: "number" },
//       px: { control: "number" },
//       py: { control: "number" },
//       borderRadius: { control: "text" },
//     },
//   },
// };

// export default meta;
// type Story = StoryObj<typeof ResumeDownloadCell>;

// export const Playground: Story = {};

// export const SmallButton: Story = {
//   args: {
//     buttonSx: {
//       fontSize: "12px",
//       px: 2,
//       py: 0.5,
//     },
//   },
// };

// export const LargeButton: Story = {
//   args: {
//     buttonSx: {
//       fontSize: "16px",
//       px: 4,
//       py: 1.5,
//     },
//   },
// };

// export const Disabled: Story = {
//   args: {
//     disabled: true,
//   },
// };

// export const OpenInSameTab: Story = {
//   args: {
//     target: "_self",
//   },
// };
import type { Meta, StoryObj } from "@storybook/react";
import LinkButton from "./LinkButton";

const meta: Meta<typeof LinkButton> = {
  title: "Molecules/LinkButton",
  component: LinkButton,
  tags: ["autodocs"],

  args: {
    href: "https://example.com/sample.pdf",
    label: "Download",
    color: "primary",
    disabled: false,
  },

  argTypes: {
    href: { control: "text" },
    label: { control: "text" },
    disabled: { control: "boolean" },

    target: {
      control: "radio",
      options: ["_self", "_blank"],
    },

    color: {
      control: "radio",
      options: ["primary", "secondary", "danger"],
    },

    customColor: {
      control: "color",
      description: "Override background color",
    },

    customHoverColor: {
      control: "color",
      description: "Override hover color",
    },

    wrapperStyle: { control: "object" },
    linkStyle: { control: "object" },

    buttonStyle: {
      fontSize: { control: "text" },
      fontWeight: { control: "number" },
      px: { control: "number" },
      py: { control: "number" },
      borderRadius: { control: "text" },
      width: { control: "text" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof LinkButton>;

export const Playground: Story = {};

export const Secondary: Story = {
  args: {
    color: "secondary",
  },
};

export const Danger: Story = {
  args: {
    color: "danger",
  },
};

export const CustomColor: Story = {
  args: {
    customColor: "#1abc9c",
    customHoverColor: "#148f77",
  },
};

export const FullWidth: Story = {
  args: {
    buttonStyle: {
      width: "100%",
    },
    wrapperStyle: {
      width: "100%",
    },
  },
};