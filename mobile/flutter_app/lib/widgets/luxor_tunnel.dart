import 'dart:math' as math;
import 'package:flutter/material.dart';
import '../theme/opa_theme.dart';

class LuxorTunnel extends StatelessWidget {
  final double progress;
  const LuxorTunnel({super.key, this.progress = 0.18});

  @override
  Widget build(BuildContext context) {
    return CustomPaint(
      painter: _LuxorTunnelPainter(progress.clamp(0.0, 1.0)),
      child: const SizedBox(height: 190, width: double.infinity),
    );
  }
}

class _LuxorTunnelPainter extends CustomPainter {
  final double progress;
  _LuxorTunnelPainter(this.progress);

  @override
  void paint(Canvas canvas, Size size) {
    final line = Paint()
      ..color = LuxorColors.text.withValues(alpha: 0.72)
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1;
    final axis = Paint()
      ..color = LuxorColors.faint
      ..strokeWidth = 1;
    final cy = size.height / 2;
    for (double x = 0; x < size.width; x += 10) {
      canvas.drawLine(Offset(x, cy), Offset(math.min(x + 4, size.width), cy), axis);
    }
    const rings = 14;
    for (var i = 0; i < rings; i++) {
      final t = i / (rings - 1);
      final cx = size.width * (0.24 + 0.42 * t);
      final rx = size.width * (0.20 - 0.105 * t);
      final ry = size.height * (0.46 - 0.24 * t);
      canvas.drawOval(Rect.fromCenter(center: Offset(cx, cy), width: rx * 2, height: ry * 2), line);
    }
    final dotX = size.width * (0.16 + 0.58 * progress);
    canvas.drawCircle(Offset(dotX, cy), 7, Paint()..color = LuxorColors.dot);
  }

  @override
  bool shouldRepaint(covariant _LuxorTunnelPainter oldDelegate) => oldDelegate.progress != progress;
}
