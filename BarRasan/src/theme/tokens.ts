// src/theme/tokens.ts;
export const tokens = {
  colors: {
    primary: {
      DEFAULT: "#2797A7",
      dark: "#1F7D8A",
      darker: "#1A6C78",
      light: "#E0F2F4",
      lighter: "#F0F9FA",
      ink: "#1A1A1A",
    },

    accent: {
      DEFAULT: "#F0CD34",
      dark: "#D4B429",
    },

    status: {
      success: {
        DEFAULT: "#10B981",
        light: "#D1FAE5",
      },
      error: {
        DEFAULT: "#EF4444",
        light: "#FEE2E2",
      },
      warning: {
        DEFAULT: "#F59E0B",
        light: "#FEF3C7",
      },
      info: {
        DEFAULT: "#3B82F6",
        light: "#DBEAFE",
      },
      neutral: {
        DEFAULT: "#6B7280",
        light: "#F3F4F6",
      },
    },

    neutral: {
      background: "#F8F9FA",
      surface: "#FFFFFF",
      text: "#0F172A",
      muted: "#475569",
      border: "#E2E8F0",
      iconMuted: "#9CA3AF",
    },
  },

  radius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    "2xl": 24,
    full: 9999,
  },

  typography: {
    fontFamily: {
      body: "Roboto",
    },
  },

  shadows: {
    card: {
      shadowColor: "#0F172A",
      shadowOpacity: 0.08,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 2 },
      elevation: 2,
    },
  },
} as const;

export type Tokens = typeof tokens;
