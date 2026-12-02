import { StyleSheet, View, type ViewProps } from "react-native";

import { colors, radius, spacing } from "@/theme";

/** Card de vidrio — base de todas las superficies (STYLE_GUIDE §6). */
export function GlassCard({ style, children, ...rest }: ViewProps) {
  return (
    <View
      style={StyleSheet.flatten([
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          borderWidth: 1,
          borderRadius: radius.xl,
          padding: spacing.lg,
        },
        style,
      ])}
      {...rest}
    >
      {children}
    </View>
  );
}
