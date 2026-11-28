// Capture this demo's X11 backing surface only, with its identical click pulse.
#include <gtk/gtk.h>
#include <math.h>
#include <string.h>
#include <stdio.h>
#include <signal.h>

static GtkWindow *window;
static void (*paint_click)(cairo_t *);
static GSubprocess *encoder;
static GOutputStream *input;
static cairo_surface_t *previous;
static gint64 started;
static guint frames, limit, duplicates, timer;
static gchar *output_path;
static gchar *failure;

void stork_demo_record_init(GtkWindow *main_window, void (*paint)(cairo_t *)) {
  window = main_window;
  paint_click = paint;
  g_object_add_weak_pointer(G_OBJECT(window), (gpointer *)&window);
}

static gboolean write_frame(cairo_surface_t *surface) {
  GError *error = NULL;
  cairo_surface_flush(surface);
  if (!g_output_stream_write_all(input, cairo_image_surface_get_data(surface),
                                 360 * 640 * 4, NULL, NULL, &error)) {
    failure = g_strdup(error->message);
    g_error_free(error);
    return FALSE;
  }
  frames++;
  return TRUE;
}

static void finish(void) {
  GError *error = NULL;
  g_output_stream_close(input, NULL, NULL);
  if (!g_subprocess_wait_check(encoder, NULL, &error)) {
    if (!failure) failure = g_strdup(error->message);
    g_error_free(error);
  }
  gchar *stats = g_strdup_printf(
      "{\"width\":360,\"height\":640,\"fps\":30,\"frames\":%u,"
      "\"duration_ms\":%u,\"duplicated_frames\":%u,\"success\":%s}\n",
      frames, frames * 1000 / 30, duplicates, failure ? "false" : "true");
  gchar *path = g_strconcat(output_path, ".json", NULL);
  g_file_set_contents(path, stats, -1, NULL);
  g_free(path); g_free(stats);
  if (previous) cairo_surface_destroy(previous);
  previous = NULL;
  g_clear_object(&encoder);
  input = NULL;
  timer = 0;
}

static gboolean tick(gpointer data) {
  (void)data;
  if (!window || !gtk_widget_get_mapped(GTK_WIDGET(window))) {
    failure = g_strdup("Demo window is not mapped");
    finish(); return G_SOURCE_REMOVE;
  }
  guint due = MIN(limit, (guint)((g_get_monotonic_time() - started) * 30 / 1000000) + 1);
  if (frames >= due) return G_SOURCE_CONTINUE;
  // Preserve real elapsed time if a renderer frame takes longer than 1/30 s.
  while (previous && frames + 1 < due) {
    if (!write_frame(previous)) { finish(); return G_SOURCE_REMOVE; }
    duplicates++;
  }
  GdkPixbuf *image = gdk_pixbuf_get_from_window(
      gtk_widget_get_window(GTK_WIDGET(window)), 0, 0, 360, 640);
  if (!image) {
    failure = g_strdup("Cannot capture the demo backing surface");
    finish(); return G_SOURCE_REMOVE;
  }
  cairo_surface_t *surface = cairo_image_surface_create(CAIRO_FORMAT_ARGB32, 360, 640);
  cairo_t *cr = cairo_create(surface);
  gdk_cairo_set_source_pixbuf(cr, image, 0, 0);
  cairo_paint(cr);
  if (paint_click) paint_click(cr);
  cairo_destroy(cr);
  g_object_unref(image);
  if (previous) cairo_surface_destroy(previous);
  previous = surface;
  if (!write_frame(surface)) { finish(); return G_SOURCE_REMOVE; }
  if (frames >= limit) { finish(); return G_SOURCE_REMOVE; }
  return G_SOURCE_CONTINUE;
}

gchar *stork_demo_record_command(const char *line) {
  if (strcmp(line, "RECORD_STATUS") == 0) {
    if (failure) return g_strdup_printf("ERR %s\n", failure);
    return g_strdup_printf("OK active=%d frames=%u duplicated=%u file=%s\n",
                           timer != 0, frames, duplicates, output_path ? output_path : "none");
  }
  if (strcmp(line, "RECORD_STOP") == 0) {
    if (timer) {
      g_source_remove(timer);
      finish();
    }
    return g_strdup("OK stopped\n");
  }
  if (!g_str_has_prefix(line, "RECORD ")) return NULL;
  char name[128], trailing;
  double seconds;
  if (sscanf(line, "RECORD %127s %lf %c", name, &seconds, &trailing) != 2 ||
      !isfinite(seconds) || seconds < 1 || seconds > 120 ||
      !g_str_has_suffix(name, ".mp4") || strchr(name, '/') || strstr(name, ".."))
    return g_strdup("ERR expected RECORD basename.mp4 seconds (1..120)\n");
  if (timer) return g_strdup("ERR recording is already active\n");
  if (!window || gtk_widget_get_allocated_width(GTK_WIDGET(window)) != 360 ||
      gtk_widget_get_allocated_height(GTK_WIDGET(window)) != 640 ||
      gtk_widget_get_scale_factor(GTK_WIDGET(window)) != 1)
    return g_strdup("ERR recording requires a 360x640 window at scale 1\n");
  gchar *directory = g_path_get_dirname(g_getenv("STORK_DEMO_GEOMETRY_REPORT"));
  gchar *path = g_build_filename(directory, name, NULL);
  g_free(directory);
  if (g_file_test(path, G_FILE_TEST_EXISTS)) {
    g_free(path); return g_strdup("ERR recording file already exists\n");
  }
  g_clear_pointer(&failure, g_free);
  // Encoder failures should return an error, not terminate the GUI process.
  signal(SIGPIPE, SIG_IGN);
  g_free(output_path); output_path = path;
  GError *error = NULL;
  encoder = g_subprocess_new(G_SUBPROCESS_FLAGS_STDIN_PIPE,
      &error, "ffmpeg", "-hide_banner", "-loglevel", "error", "-n",
      "-f", "rawvideo", "-pixel_format", "bgra", "-video_size", "360x640",
      "-framerate", "30", "-i", "pipe:0", "-an", "-c:v", "libx264",
      "-preset", "fast", "-crf", "18", "-pix_fmt", "yuv420p",
      "-movflags", "+faststart", output_path, NULL);
  if (!encoder) {
    gchar *reply = g_strdup_printf("ERR %s\n", error->message);
    g_error_free(error); return reply;
  }
  input = g_subprocess_get_stdin_pipe(encoder);
  frames = duplicates = 0;
  limit = (guint)llround(seconds * 30);
  started = g_get_monotonic_time();
  timer = g_timeout_add(5, tick, NULL);
  return g_strdup_printf("OK recording=%s frames=%u fps=30 started_us=%" G_GINT64_FORMAT "\n", output_path, limit, started);
}
