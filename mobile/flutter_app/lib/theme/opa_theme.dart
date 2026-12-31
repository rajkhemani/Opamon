import 'package:flutter/material.dart';

class LuxorColors {
  static const background = Color(0xFF0B0B0C);
  static const surface = Color(0xFF121214);
  static const panel = Color(0xFF17181A);
  static const panelRaised = Color(0xFF1D1E21);
  static const text = Color(0xFFECEDEF);
  static const muted = Color(0xA3ECEDEF);
  static const faint = Color(0x66ECEDEF);
  static const line = Color(0x29ECEDEF);
  static const lineStrong = Color(0x57ECEDEF);
  static const dot = Color(0xFFF4F5F7);
  static const inverseText = Color(0xFF0B0B0C);
  static const dangerSignal = Color(0xFFE5484D);
  static const grey100 = Color(0xFFF4F5F7);
  static const grey300 = Color(0xFFC9CCD1);
  static const grey500 = Color(0xFF8B9096);
  static const grey700 = Color(0xFF4A4D52);
  static const grey900 = Color(0xFF17181A);
}

ThemeData opaTheme() {
  return ThemeData.dark(useMaterial3: true).copyWith(
    scaffoldBackgroundColor: LuxorColors.background,
    colorScheme: const ColorScheme.dark(
      primary: LuxorColors.text,
      secondary: LuxorColors.grey300,
      surface: LuxorColors.surface,
      onSurface: LuxorColors.text,
      error: LuxorColors.dangerSignal,
    ),
    cardTheme: CardThemeData(
      color: LuxorColors.panel,
      elevation: 0,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(2),
        side: const BorderSide(color: LuxorColors.line),
      ),
    ),
    dividerTheme: const DividerThemeData(color: LuxorColors.line, thickness: 1),
  );
}
