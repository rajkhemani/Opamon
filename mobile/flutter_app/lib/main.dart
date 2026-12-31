import 'package:flutter/material.dart';
import 'theme/opa_theme.dart';
import 'widgets/luxor_tunnel.dart';

void main() => runApp(const OpaStudioApp());

class OpaStudioApp extends StatelessWidget {
  const OpaStudioApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'OPA by Luxor9 OS',
      theme: opaTheme(),
      home: const VoiceStudioScreen(),
    );
  }
}

class VoiceStudioScreen extends StatefulWidget {
  const VoiceStudioScreen({super.key});

  @override
  State<VoiceStudioScreen> createState() => _VoiceStudioScreenState();
}

class _VoiceStudioScreenState extends State<VoiceStudioScreen> {
  String state = 'Listening';
  bool approved = false;

  double get progress {
    switch (state) {
      case 'Speaking':
        return 0.58;
      case 'Interrupted':
        return 0.34;
      case 'Approval':
        return 0.82;
      default:
        return 0.22;
    }
  }

  String get stateLine {
    switch (state) {
      case 'Speaking':
        return 'OPA is speaking. Interrupt anytime.';
      case 'Interrupted':
        return 'Stopped. Say the fix.';
      case 'Approval':
        return 'Exact draft is ready. Your approval decides.';
      default:
        return 'Listening. Say the brief in one line.';
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.fromLTRB(24, 20, 24, 24),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              const Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('Luxor9', style: TextStyle(fontSize: 24, letterSpacing: -0.4)),
                  Text('OPA / VOICE STUDIO', style: TextStyle(fontFamily: 'monospace', fontSize: 11, letterSpacing: 2.2, color: LuxorColors.muted)),
                ],
              ),
              const SizedBox(height: 18),
              const Divider(height: 1),
              const SizedBox(height: 22),
              LuxorTunnel(progress: progress),
              const SizedBox(height: 18),
              Wrap(
                spacing: 8,
                runSpacing: 8,
                children: ['Listening', 'Speaking', 'Interrupted', 'Approval'].map((item) {
                  final selected = state == item;
                  return ChoiceChip(
                    label: Text(item),
                    selected: selected,
                    onSelected: (_) => setState(() => state = item),
                    selectedColor: LuxorColors.text,
                    backgroundColor: LuxorColors.panel,
                    labelStyle: TextStyle(color: selected ? LuxorColors.inverseText : LuxorColors.text),
                    side: const BorderSide(color: LuxorColors.lineStrong),
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(999)),
                  );
                }).toList(),
              ),
              const SizedBox(height: 24),
              const Text(
                'One person speaks.\nThe agency runs.',
                style: TextStyle(fontSize: 40, height: 1.08, letterSpacing: -1.1, fontWeight: FontWeight.w400),
              ),
              const SizedBox(height: 14),
              Text(stateLine, style: const TextStyle(fontSize: 16, height: 1.45, color: LuxorColors.muted)),
              const SizedBox(height: 20),
              Container(
                padding: const EdgeInsets.all(18),
                decoration: BoxDecoration(
                  color: LuxorColors.panel,
                  border: Border.all(color: LuxorColors.line),
                  borderRadius: BorderRadius.circular(2),
                ),
                child: const Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('TODAY RECORD  01 / 05', style: TextStyle(fontFamily: 'monospace', fontSize: 11, letterSpacing: 2.0, color: LuxorColors.muted)),
                    SizedBox(height: 12),
                    Text('60 second commercial. Hindi voice. English subtitles.', style: TextStyle(fontSize: 17, height: 1.35)),
                    SizedBox(height: 14),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text('S01-S05', style: TextStyle(fontFamily: 'monospace', color: LuxorColors.muted)),
                        Text('QA PENDING', style: TextStyle(fontFamily: 'monospace', color: LuxorColors.muted)),
                      ],
                    ),
                  ],
                ),
              ),
              const Spacer(),
              if (state == 'Approval') ...[
                FilledButton(
                  onPressed: () => setState(() => approved = true),
                  style: FilledButton.styleFrom(
                    backgroundColor: LuxorColors.text,
                    foregroundColor: LuxorColors.inverseText,
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(2)),
                    padding: const EdgeInsets.symmetric(vertical: 18),
                  ),
                  child: Text(approved ? 'Approved exact draft' : 'Approve exact draft'),
                ),
                const SizedBox(height: 10),
              ],
              Row(
                children: [
                  Expanded(
                    child: FilledButton(
                      onPressed: () => setState(() => state = 'Listening'),
                      style: FilledButton.styleFrom(
                        backgroundColor: LuxorColors.text,
                        foregroundColor: LuxorColors.inverseText,
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(999)),
                        padding: const EdgeInsets.symmetric(vertical: 18),
                      ),
                      child: const Text('Speak'),
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: OutlinedButton(
                      onPressed: () => setState(() => state = 'Interrupted'),
                      style: OutlinedButton.styleFrom(
                        foregroundColor: LuxorColors.text,
                        side: const BorderSide(color: LuxorColors.lineStrong),
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(999)),
                        padding: const EdgeInsets.symmetric(vertical: 18),
                      ),
                      child: const Text('Stop'),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 24),
              const Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text('STUDIO  01 / 05', style: TextStyle(fontFamily: 'monospace', fontSize: 11, letterSpacing: 2.0, color: LuxorColors.muted)),
                  _ProgressDashes(active: 0),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _ProgressDashes extends StatelessWidget {
  final int active;
  const _ProgressDashes({required this.active});

  @override
  Widget build(BuildContext context) {
    return Row(
      children: List.generate(5, (i) {
        return Container(
          width: 30,
          height: 3,
          margin: const EdgeInsets.only(left: 7),
          color: i == active ? LuxorColors.text : LuxorColors.faint,
        );
      }),
    );
  }
}
