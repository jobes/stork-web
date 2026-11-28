import 'dart:async';
import 'dart:io';

import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:http/io_client.dart';
import 'package:material_ui/material_ui.dart';
import 'package:sentry_flutter/sentry_flutter.dart';
import 'package:stork/core/providers/shared_preferences_provider.dart';
import 'package:stork/core/startup/first_frame_startup.dart';
import 'package:stork/core/utils/time_utils.dart';
import 'package:stork/features/map/data/repositories/notam_repository.dart';
import 'package:stork/main.dart' as stork;

import 'notam_demo_client.dart';

void main() {
  // A normal launch, even of this bundle, continues to use the real source.
  if (Platform.environment['STORK_DEMO_NOTAMS_EMPTY'] != '1' ||
      Platform.environment['STORK_DEMO_PROFILE'] != 'recording') {
    stork.main();
    return;
  }
  runZonedGuarded(
    () {
      appStopwatch.start();
      SentryWidgetsFlutterBinding.ensureInitialized();
      runApp(
        FirstFrameStartup(
          appBuilder: (_) => ProviderScope(
            overrides: [
              notamRepositoryProvider.overrideWith((ref) {
                final client = DemoNotamClient(IOClient());
                ref.onDispose(client.close);
                return HttpNotamRepository(
                  client: client,
                  loadPreferences: () =>
                      ref.read(sharedPreferencesProvider.future),
                );
              }),
            ],
            child: const stork.StorkApp(),
          ),
        ),
      );
    },
    (error, stackTrace) {
      debugPrint('Demo error: $error\n$stackTrace');
      unawaited(Sentry.captureException(error, stackTrace: stackTrace));
    },
  );
}
