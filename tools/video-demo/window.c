// Recording-only GTK adapter, loaded exclusively into the demo process.
// No modification of the STORK binary or global desktop configuration.
#define _GNU_SOURCE
#include <dlfcn.h>
#include <gtk/gtk.h>
#include <stdlib.h>

void stork_demo_control_start(GtkWindow *window, void (*show_click)(double, double));
void stork_demo_record_init(GtkWindow *window, void (*paint_click)(cairo_t *));

static GtkWidget *demo_window;
static GtkWidget *pulse_window;
static gint64 pulse_started;
static guint pulse_timer;

static void paint_ring(cairo_t *cr, double x, double y) {
  double progress = (g_get_monotonic_time() - pulse_started) / 450000.0;
  if (progress < 0 || progress >= 1) return;
  // Keep the click clearly visible; fade only over the final quarter.
  double alpha = progress < .75 ? 1 : (1 - progress) / .25;
  double radius = 8 + 18 * (1 - (1 - progress) * (1 - progress));
  cairo_arc(cr, x, y, radius, 0, 2 * G_PI);
  cairo_set_source_rgba(cr, .50, .81, .89, .38 * alpha);
  cairo_fill_preserve(cr);
  cairo_set_source_rgba(cr, 0, 0, 0, .85 * alpha);
  cairo_set_line_width(cr, 7);
  cairo_stroke_preserve(cr);
  cairo_set_source_rgba(cr, .50, .81, .89, alpha);
  cairo_set_line_width(cr, 4);
  cairo_stroke(cr);
}

static gboolean draw_pulse(GtkWidget *widget, cairo_t *cr, gpointer data) {
  (void)widget; (void)data;
  cairo_set_operator(cr, CAIRO_OPERATOR_SOURCE);
  cairo_set_source_rgba(cr, 0, 0, 0, 0);
  cairo_paint(cr);
  cairo_set_operator(cr, CAIRO_OPERATOR_OVER);
  paint_ring(cr, 40, 40);
  return FALSE;
}

static void paint_recorded_pulse(cairo_t *cr) {
  if (!pulse_window || !demo_window || !gtk_widget_get_mapped(pulse_window)) return;
  int x, y, main_x, main_y;
  gdk_window_get_origin(gtk_widget_get_window(pulse_window), &x, &y);
  gdk_window_get_origin(gtk_widget_get_window(demo_window), &main_x, &main_y);
  cairo_save(cr);
  paint_ring(cr, x - main_x + 40, y - main_y + 40);
  cairo_restore(cr);
}

static gboolean tick_pulse(gpointer data) {
  (void)data;
  if (!pulse_window || g_get_monotonic_time() - pulse_started >= 450000) {
    if (pulse_window) gtk_widget_hide(pulse_window);
    pulse_timer = 0;
    return G_SOURCE_REMOVE;
  }
  gtk_widget_queue_draw(pulse_window);
  return G_SOURCE_CONTINUE;
}

static void show_pulse(double root_x, double root_y) {
  if (!pulse_window) {
    pulse_window = gtk_window_new(GTK_WINDOW_POPUP);
    gtk_window_set_title(GTK_WINDOW(pulse_window), "STORK click indicator");
    gtk_window_set_accept_focus(GTK_WINDOW(pulse_window), FALSE);
    gtk_window_set_focus_on_map(GTK_WINDOW(pulse_window), FALSE);
    gtk_window_set_skip_taskbar_hint(GTK_WINDOW(pulse_window), TRUE);
    gtk_window_set_skip_pager_hint(GTK_WINDOW(pulse_window), TRUE);
    gtk_window_set_keep_above(GTK_WINDOW(pulse_window), TRUE);
    gtk_window_set_transient_for(GTK_WINDOW(pulse_window), GTK_WINDOW(demo_window));
    gtk_window_set_destroy_with_parent(GTK_WINDOW(pulse_window), TRUE);
    gtk_widget_set_app_paintable(pulse_window, TRUE);
    GdkVisual *visual = gdk_screen_get_rgba_visual(gtk_widget_get_screen(pulse_window));
    if (!visual) {
      gtk_widget_destroy(pulse_window);
      pulse_window = NULL;
      g_warning("STORK click indicator requires an RGBA visual");
      return;
    }
    gtk_widget_set_visual(pulse_window, visual);
    gtk_widget_set_size_request(pulse_window, 80, 80);
    g_signal_connect(pulse_window, "draw", G_CALLBACK(draw_pulse), NULL);
    g_object_add_weak_pointer(G_OBJECT(pulse_window), (gpointer *)&pulse_window);
    gtk_widget_realize(pulse_window);
    cairo_region_t *empty = cairo_region_create();
    gdk_window_input_shape_combine_region(gtk_widget_get_window(pulse_window), empty, 0, 0);
    cairo_region_destroy(empty);
    gdk_window_set_pass_through(gtk_widget_get_window(pulse_window), TRUE);
  }
  pulse_started = g_get_monotonic_time();
  gtk_window_move(GTK_WINDOW(pulse_window), (int)root_x - 40, (int)root_y - 40);
  gtk_widget_show(pulse_window);
  gdk_window_raise(gtk_widget_get_window(pulse_window));
  gtk_widget_queue_draw(pulse_window);
  if (!pulse_timer) pulse_timer = g_timeout_add(16, tick_pulse, NULL);
}

static gboolean save_test_pulse(gpointer data) {
  (void)data;
  const char *path = getenv("STORK_DEMO_PULSE_TEST_IMAGE");
  if (path && pulse_window && gtk_widget_get_mapped(pulse_window)) {
    GdkPixbuf *image = gdk_pixbuf_get_from_window(gtk_widget_get_window(pulse_window), 0, 0, 80, 80);
    if (image) {
      gdk_pixbuf_save(image, path, "png", NULL, NULL);
      g_object_unref(image);
      g_printerr("STORK visible click indicator test: %s\n", path);
    }
  }
  return G_SOURCE_REMOVE;
}

static gboolean test_pulse(gpointer data) {
  (void)data;
  if (!demo_window || !gtk_widget_get_mapped(demo_window)) return G_SOURCE_CONTINUE;
  int x, y;
  gdk_window_get_origin(gtk_widget_get_window(demo_window), &x, &y);
  show_pulse(x + 180, y + 320);
  g_timeout_add(100, save_test_pulse, NULL);
  return G_SOURCE_REMOVE;
}

typedef struct { GdkEventFunc callback; gpointer data; GDestroyNotify destroy; } Handler;

static void dispatch_event(GdkEvent *event, gpointer data) {
  Handler *handler = data;
  if (demo_window && event->type == GDK_BUTTON_PRESS && event->button.button == 1) {
    GdkWindow *window = gtk_widget_get_window(demo_window);
    if (window && gdk_window_get_toplevel(event->button.window) == window) {
      show_pulse(event->button.x_root, event->button.y_root);
    }
  }
  // Always forward the unchanged event to GTK's original callback, exactly once.
  handler->callback(event, handler->data);
}

static void free_handler(gpointer data) {
  Handler *handler = data;
  if (handler->destroy) handler->destroy(handler->data);
  g_free(handler);
}

void gdk_event_handler_set(GdkEventFunc callback, gpointer data, GDestroyNotify notify) {
  void (*original)(GdkEventFunc, gpointer, GDestroyNotify) = dlsym(RTLD_NEXT, "gdk_event_handler_set");
  if (!callback || !getenv("STORK_DEMO_CLICK_PULSES")) {
    original(callback, data, notify);
    return;
  }
  Handler *handler = g_new(Handler, 1);
  *handler = (Handler){callback, data, notify};
  original(dispatch_event, handler, free_handler);
}

static int dimension(const char *name, int fallback) {
  const char *value = getenv(name);
  if (!value) return fallback;
  char *end = NULL;
  long parsed = strtol(value, &end, 10);
  return end && *end == '\0' && parsed >= 200 && parsed <= 4096
             ? (int)parsed : fallback;
}

static gboolean report_size(gpointer data) {
  GtkWindow *window = GTK_WINDOW(data);
  if (!gtk_widget_get_mapped(GTK_WIDGET(window))) return G_SOURCE_CONTINUE;
  GtkWidget *content = gtk_bin_get_child(GTK_BIN(window));
  if (!content) return G_SOURCE_CONTINUE;
  int width = gtk_widget_get_allocated_width(content);
  int height = gtk_widget_get_allocated_height(content);
  int scale = gtk_widget_get_scale_factor(content);
  if (width <= 1 || height <= 1) return G_SOURCE_CONTINUE;
  int requested_width = dimension("STORK_DEMO_WIDTH", 360);
  int requested_height = dimension("STORK_DEMO_HEIGHT", 640);
  gboolean matches = width == requested_width && height == requested_height && scale == 1;
  gchar *report = g_strdup_printf(
      "{\"logical_width\":%d,\"logical_height\":%d,\"scale\":%d,"
      "\"pixel_width\":%d,\"pixel_height\":%d,\"matches_request\":%s}\n",
      width, height, scale, width * scale, height * scale, matches ? "true" : "false");
  const char *path = getenv("STORK_DEMO_GEOMETRY_REPORT");
  if (path) {
    GError *error = NULL;
    if (!g_file_set_contents(path, report, -1, &error)) {
      g_printerr("STORK demo: cannot write geometry report: %s\n", error->message);
      g_error_free(error);
    }
  }
  g_printerr("STORK demo geometry: %s", report);
  g_free(report);
  stork_demo_control_start(window, show_pulse);
  stork_demo_record_init(window, paint_recorded_pulse);
  return G_SOURCE_REMOVE;
}

// STORK installs a GTK header before setting its default window size.
void gtk_window_set_titlebar(GtkWindow *window, GtkWidget *titlebar) {
  (void)titlebar;
  void (*original)(GtkWindow *, GtkWidget *) = dlsym(RTLD_NEXT, "gtk_window_set_titlebar");
  original(window, NULL);
}

void gtk_window_set_default_size(GtkWindow *window, gint width, gint height) {
  void (*original)(GtkWindow *, gint, gint) = dlsym(RTLD_NEXT, "gtk_window_set_default_size");
  if (gtk_window_get_window_type(window) == GTK_WINDOW_POPUP) {
    original(window, width, height);
    return;
  }
  int target_width = dimension("STORK_DEMO_WIDTH", 360);
  int target_height = dimension("STORK_DEMO_HEIGHT", 640);
  gtk_window_set_decorated(window, FALSE);
  gtk_window_set_resizable(window, FALSE);
  original(window, target_width, target_height);
  if (getenv("STORK_DEMO_CLICK_PULSES")) {
    demo_window = GTK_WIDGET(window);
    g_object_add_weak_pointer(G_OBJECT(window), (gpointer *)&demo_window);
    if (getenv("STORK_DEMO_PULSE_TEST_IMAGE")) g_timeout_add(2000, test_pulse, NULL);
  }
  g_timeout_add_full(G_PRIORITY_DEFAULT, 250, report_size,
                     g_object_ref(window), g_object_unref);
}
