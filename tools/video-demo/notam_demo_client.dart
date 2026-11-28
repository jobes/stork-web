import 'dart:convert';

import 'package:http/http.dart' as http;

/// Recording fixture; scoped to the NOTAM repository in the demo entrypoint.
class DemoNotamClient extends http.BaseClient {
  DemoNotamClient(this._upstream);

  final http.Client _upstream;

  @override
  Future<http.StreamedResponse> send(http.BaseRequest request) async {
    final uri = request.url;
    if (request.method == 'GET' &&
        uri.scheme == 'https' &&
        uri.host == 'notams.online' &&
        uri.port == 443 &&
        uri.path == '/api/notams.php') {
      return http.StreamedResponse(
        Stream.value(utf8.encode('{"success":true,"notams":[]}')),
        200,
        headers: const {
          'content-type': 'application/json; charset=utf-8',
          'x-stork-recording-fixture': 'empty-notams',
        },
        request: request,
      );
    }
    return _upstream.send(request);
  }

  @override
  void close() => _upstream.close();
}
