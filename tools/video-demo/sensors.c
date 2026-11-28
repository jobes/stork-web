// Recording-only sensor backend using the app's real sensors_plus channels.
#define _GNU_SOURCE
#include <dlfcn.h>
#include <math.h>
#include <flutter_linux/flutter_linux.h>

typedef struct {
  FlEventChannel *channel;
  gboolean active;
  double x, y, z;
} Sensor;

static Sensor sensors[2];
static FlMethodChannel *methods;

static gboolean emit_sensors(gpointer data) {
  (void)data;
  for (unsigned int i = 0; i < G_N_ELEMENTS(sensors); i++) {
    Sensor *sensor = &sensors[i];
    if (!sensor->active) continue;
    g_autoptr(FlValue) value = fl_value_new_list();
    fl_value_append_take(value, fl_value_new_float(sensor->x));
    fl_value_append_take(value, fl_value_new_float(sensor->y));
    fl_value_append_take(value, fl_value_new_float(sensor->z));
    fl_value_append_take(value, fl_value_new_float((double)g_get_real_time()));
    GError *error = NULL;
    if (!fl_event_channel_send(sensor->channel, value, NULL, &error)) {
      g_warning("Demo sensor: %s", error->message);
      g_error_free(error);
    }
  }
  return G_SOURCE_CONTINUE;
}

static FlMethodErrorResponse *listen_sensor(FlEventChannel *channel, FlValue *args, gpointer data) {
  (void)channel; (void)args;
  ((Sensor *)data)->active = TRUE;
  g_printerr("STORK demo sensor stream subscribed\n");
  return NULL;
}

static FlMethodErrorResponse *cancel_sensor(FlEventChannel *channel, FlValue *args, gpointer data) {
  (void)channel; (void)args;
  ((Sensor *)data)->active = FALSE;
  return NULL;
}

static void configure_sensor(FlMethodChannel *channel, FlMethodCall *call, gpointer data) {
  (void)channel; (void)data;
  const char *method = fl_method_call_get_name(call);
  g_printerr("STORK demo sensor sampling: %s\n", method);
  if (g_strcmp0(method, "setAccelerationSamplingPeriod") == 0 ||
      g_strcmp0(method, "setMagnetometerSamplingPeriod") == 0) {
    fl_method_call_respond_success(call, NULL, NULL);
  } else {
    fl_method_call_respond_not_implemented(call, NULL);
  }
}

FlView *fl_view_new(FlDartProject *project) {
  FlView *(*original)(FlDartProject *) = dlsym(RTLD_NEXT, "fl_view_new");
  FlView *view = original(project);
  const char *setting = g_getenv("STORK_DEMO_COMPASS_HEADING");
  if (!setting) return view;
  double heading = g_ascii_strtod(setting, NULL);
  if (!isfinite(heading) || heading < 0 || heading >= 360) return view;
  FlBinaryMessenger *messenger = fl_engine_get_binary_messenger(fl_view_get_engine(view));
  g_autoptr(FlStandardMethodCodec) codec = fl_standard_method_codec_new();
  methods = fl_method_channel_new(messenger, "dev.fluttercommunity.plus/sensors/method", FL_METHOD_CODEC(codec));
  fl_method_channel_set_method_call_handler(methods, configure_sensor, NULL, NULL);
  double angle = heading * G_PI / 180;
  sensors[0] = (Sensor){.x = 0, .y = 0, .z = 9.80665};
  sensors[1] = (Sensor){.x = -50 * sin(angle), .y = 50 * cos(angle), .z = -35};
  const char *names[] = {"dev.fluttercommunity.plus/sensors/accelerometer",
                         "dev.fluttercommunity.plus/sensors/magnetometer"};
  for (unsigned int i = 0; i < G_N_ELEMENTS(sensors); i++) {
    sensors[i].channel = fl_event_channel_new(messenger, names[i], FL_METHOD_CODEC(codec));
    fl_event_channel_set_stream_handlers(sensors[i].channel, listen_sensor, cancel_sensor, &sensors[i], NULL);
  }
  g_timeout_add(100, emit_sensors, NULL);
  g_printerr("STORK demo compass: %.1f degrees through accelerometer + magnetometer\n", heading);
  return view;
}
