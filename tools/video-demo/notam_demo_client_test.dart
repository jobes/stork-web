import 'dart:convert';

import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:stork/features/map/data/repositories/notam_repository.dart';

import 'notam_demo_client.dart';

void main() {
  test(
    'repository accepts empty fixture without reaching the real source',
    () async {
      final client = DemoNotamClient(
        MockClient((_) async {
          fail('Fixture must not access the upstream endpoint');
        }),
      );
      final repository = HttpNotamRepository(client: client);
      final result = await repository.fetchNotamsByLocations(['LZPE']);
      expect(result.notams, isEmpty);
      expect(result.hasIssue, isFalse);
      expect(result.oldestFetch, isNotNull);
      client.close();
    },
  );

  test('only exact GET endpoint is intercepted', () async {
    final forwarded = <String>[];
    final client = DemoNotamClient(
      MockClient((request) async {
        forwarded.add('${request.method} ${request.url}');
        return http.Response('upstream', 200);
      }),
    );
    final empty = await client.get(
      Uri.parse('https://notams.online/api/notams.php?location=LZPE'),
    );
    expect(jsonDecode(empty.body), {'success': true, 'notams': []});
    for (final url in [
      'https://api.open-meteo.com/v1/forecast',
      'https://notams.online/another-path',
      'http://notams.online/api/notams.php',
      'https://notams.online:444/api/notams.php',
    ]) {
      expect((await client.get(Uri.parse(url))).body, 'upstream');
    }
    expect(
      (await client.post(Uri.parse('https://notams.online/api/notams.php')))
          .body,
      'upstream',
    );
    expect(forwarded.length, 5);
    client.close();
  });
}
