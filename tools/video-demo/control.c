// Local UI-test channel for the isolated demo. Never sends input to other apps.
#include <gtk/gtk.h>
#include <gio/gunixsocketaddress.h>
#include <sys/stat.h>
#include <unistd.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>

gchar *stork_demo_record_command(const char *line);

static GtkWidget *view;
static GtkWidget *input_view;
static GtkWindow *main_window;
static guint buttons;
static double pointer_x, pointer_y;
static gchar *socket_path;

static void describe_widget(GtkWidget *widget, GString *text, int depth) {
  g_string_append_printf(text, "%*s%s window=%d button-handler=%d motion-handler=%d key-handler=%d; ", depth, "",
                         G_OBJECT_TYPE_NAME(widget), gtk_widget_get_has_window(widget),
                         g_signal_has_handler_pending(widget, g_signal_lookup("button-press-event", GTK_TYPE_WIDGET), 0, TRUE),
                         g_signal_has_handler_pending(widget, g_signal_lookup("motion-notify-event", GTK_TYPE_WIDGET), 0, TRUE),
                         g_signal_has_handler_pending(widget, g_signal_lookup("key-press-event", GTK_TYPE_WIDGET), 0, TRUE));
  if (GTK_IS_CONTAINER(widget)) {
    GList *children = gtk_container_get_children(GTK_CONTAINER(widget));
    for (GList *item = children; item; item = item->next) describe_widget(item->data, text, depth + 1);
    g_list_free(children);
  }
}

static GtkWidget *find_view(GtkWidget *widget) {
  if (g_strcmp0(G_OBJECT_TYPE_NAME(widget), "FlView") == 0) return widget;
  if (!GTK_IS_CONTAINER(widget)) return NULL;
  GList *children = gtk_container_get_children(GTK_CONTAINER(widget));
  GtkWidget *found = NULL;
  for (GList *item = children; item && !found; item = item->next) found = find_view(item->data);
  g_list_free(children);
  return found;
}

static GtkWidget *find_input(GtkWidget *widget) {
  if (g_strcmp0(G_OBJECT_TYPE_NAME(widget), "GtkEventBox") == 0 &&
      g_signal_has_handler_pending(widget, g_signal_lookup("button-press-event", GTK_TYPE_WIDGET), 0, TRUE)) return widget;
  if (!GTK_IS_CONTAINER(widget)) return NULL;
  GList *children = gtk_container_get_children(GTK_CONTAINER(widget));
  GtkWidget *found = NULL;
  for (GList *item = children; item && !found; item = item->next) found = find_input(item->data);
  g_list_free(children);
  return found;
}

static GdkEvent *new_event(GdkEventType type) {
  GdkEvent *event = gdk_event_new(type);
  event->any.window = g_object_ref(gtk_widget_get_window(input_view));
  event->any.send_event = TRUE;
  GdkSeat *seat = gdk_display_get_default_seat(gtk_widget_get_display(view));
  gdk_event_set_device(event, type == GDK_KEY_PRESS || type == GDK_KEY_RELEASE
                                ? gdk_seat_get_keyboard(seat) : gdk_seat_get_pointer(seat));
  return event;
}

static void position(double x, double y, double *root_x, double *root_y) {
  int ox, oy;
  gdk_window_get_origin(gtk_widget_get_window(input_view), &ox, &oy);
  *root_x = ox + x;
  *root_y = oy + y;
}

static void mouse_button(gboolean down) {
  GdkEvent *event = new_event(down ? GDK_BUTTON_PRESS : GDK_BUTTON_RELEASE);
  event->button.time = (guint32)(g_get_monotonic_time() / 1000);
  event->button.x = pointer_x;
  event->button.y = pointer_y;
  position(pointer_x, pointer_y, &event->button.x_root, &event->button.y_root);
  event->button.button = 1;
  event->button.state = buttons;
  if (down) {
    gtk_widget_grab_focus(view);
    buttons |= GDK_BUTTON1_MASK;
  } else buttons &= ~GDK_BUTTON1_MASK;
  gdk_event_put(event);
  gdk_event_free(event);
}

static void move_pointer(void) {
  GdkEvent *event = new_event(GDK_MOTION_NOTIFY);
  event->motion.time = (guint32)(g_get_monotonic_time() / 1000);
  event->motion.x = pointer_x;
  event->motion.y = pointer_y;
  position(pointer_x, pointer_y, &event->motion.x_root, &event->motion.y_root);
  event->motion.state = buttons;
  gdk_event_put(event);
  gdk_event_free(event);
}

static void keyboard(guint keyval, guint modifiers, gboolean down) {
  GdkEvent *event = new_event(down ? GDK_KEY_PRESS : GDK_KEY_RELEASE);
  event->key.time = (guint32)(g_get_monotonic_time() / 1000);
  event->key.keyval = keyval;
  event->key.state = modifiers;
  GdkKeymapKey *entries = NULL;
  gint count = 0;
  if (gdk_keymap_get_entries_for_keyval(gdk_keymap_get_for_display(gtk_widget_get_display(view)),
                                       keyval, &entries, &count) && count) {
    event->key.hardware_keycode = entries[0].keycode;
    event->key.group = entries[0].group;
    if (entries[0].level == 1) event->key.state |= GDK_SHIFT_MASK;
  }
  g_free(entries);
  gunichar unicode = gdk_keyval_to_unicode(keyval);
  gchar text[8] = {0};
  if (unicode) event->key.length = g_unichar_to_utf8(unicode, text);
  event->key.string = g_strdup(text);
  // Keyboard controllers and IME run in GTK's full event pipeline, rather than
  // the pointer widget's signal handler. Keep focus within this demo window.
  gtk_window_set_focus(main_window, view);
  gdk_event_put(event);
  gdk_event_free(event);
}

static gchar *command(const gchar *line) {
  gchar *record_reply = stork_demo_record_command(line);
  if (record_reply) return record_reply;
  if (!view || !gtk_widget_get_mapped(view)) return g_strdup("ERR demo view is not ready\n");
  if (strcmp(line, "TREE") == 0) {
    GString *text = g_string_new("OK ");
    describe_widget(GTK_WIDGET(main_window), text, 0);
    g_string_append_c(text, '\n');
    return g_string_free(text, FALSE);
  }
  if (strcmp(line, "INFO") == 0) {
    GtkWidget *direct = gtk_bin_get_child(GTK_BIN(main_window));
    return g_strdup_printf("OK view=%s parent=%s width=%d height=%d scale=%d active=%d\n",
                           G_OBJECT_TYPE_NAME(view), G_OBJECT_TYPE_NAME(direct),
                           gtk_widget_get_allocated_width(view), gtk_widget_get_allocated_height(view),
                           gtk_widget_get_scale_factor(view), gtk_window_is_active(main_window));
  }
  if (strcmp(line, "FOCUS") == 0) {
    gtk_window_present(main_window);
    gtk_widget_grab_focus(view);
    return g_strdup("OK\n");
  }
  gchar verb[20];
  double x, y;
  if (sscanf(line, "%19s %lf %lf", verb, &x, &y) == 3 &&
      (strcmp(verb, "MOVE") == 0 || strcmp(verb, "DOWN") == 0)) {
    if (!isfinite(x) || !isfinite(y) || x < 0 || y < 0 || x >= gtk_widget_get_allocated_width(view) ||
        y >= gtk_widget_get_allocated_height(view)) return g_strdup("ERR coordinate outside view\n");
    pointer_x = x; pointer_y = y;
    move_pointer();
    if (strcmp(verb, "DOWN") == 0 && !buttons) mouse_button(TRUE);
    return g_strdup("OK\n");
  }
  if (strcmp(line, "UP") == 0) {
    if (buttons) mouse_button(FALSE);
    return g_strdup("OK\n");
  }
  guint keyval, modifiers, down;
  if (sscanf(line, "KEY %u %u %u", &keyval, &modifiers, &down) == 3 && down <= 1) {
    keyboard(keyval, modifiers, down);
    return g_strdup("OK\n");
  }
  if (g_str_has_prefix(line, "SCREEN ")) {
    const char *name = line + 7;
    if (!*name || strchr(name, '/') || strstr(name, "..") || !g_str_has_suffix(name, ".png"))
      return g_strdup("ERR use a PNG basename\n");
    gchar *directory = g_path_get_dirname(g_getenv("STORK_DEMO_GEOMETRY_REPORT"));
    gchar *path = g_build_filename(directory, name, NULL);
    GdkPixbuf *image = gdk_pixbuf_get_from_window(gtk_widget_get_window(GTK_WIDGET(main_window)),
                         0, 0, gtk_widget_get_allocated_width(view), gtk_widget_get_allocated_height(view));
    GError *error = NULL;
    gboolean saved = image && gdk_pixbuf_save(image, path, "png", &error, NULL);
    gchar *reply = saved ? g_strdup_printf("OK %s\n", path) : g_strdup("ERR screenshot failed\n");
    if (image) g_object_unref(image);
    g_clear_error(&error); g_free(path); g_free(directory);
    return reply;
  }
  return g_strdup("ERR unknown command\n");
}

static gboolean incoming(GSocketService *service, GSocketConnection *connection,
                         GObject *source, gpointer data) {
  (void)service; (void)source; (void)data;
  g_socket_set_timeout(g_socket_connection_get_socket(connection), 1);
  char input[4097] = {0};
  GInputStream *stream = g_io_stream_get_input_stream(G_IO_STREAM(connection));
  gssize length = 0;
  while (length < (gssize)sizeof(input) - 1 && !strchr(input, '\n')) {
    gssize part = g_input_stream_read(stream, input + length, sizeof(input) - 1 - length, NULL, NULL);
    if (part <= 0) break;
    length += part;
  }
  gchar *reply;
  if (length <= 0 || !strchr(input, '\n')) reply = g_strdup("ERR expected newline-terminated command\n");
  else {
    *strchr(input, '\n') = '\0';
    reply = command(input);
  }
  g_output_stream_write_all(g_io_stream_get_output_stream(G_IO_STREAM(connection)),
                            reply, strlen(reply), NULL, NULL, NULL);
  g_free(reply);
  g_io_stream_close(G_IO_STREAM(connection), NULL, NULL);
  return TRUE;
}

static void cleanup(void) { if (socket_path) unlink(socket_path); }

void stork_demo_control_start(GtkWindow *window, void (*show_click)(double, double)) {
  const char *path = g_getenv("STORK_DEMO_CONTROL_SOCKET");
  if (!path) return;
  main_window = window;
  view = find_view(GTK_WIDGET(window));
  if (!view) { g_warning("Demo control: no FlView found"); return; }
  g_object_add_weak_pointer(G_OBJECT(view), (gpointer *)&view);
  input_view = find_input(view);
  if (!input_view) { g_warning("Demo control: no Flutter pointer event target found"); return; }
  g_object_add_weak_pointer(G_OBJECT(input_view), (gpointer *)&input_view);
  (void)show_click;
  GSocketService *service = g_socket_service_new();
  GSocketAddress *address = g_unix_socket_address_new(path);
  GError *error = NULL;
  if (!g_socket_listener_add_address(G_SOCKET_LISTENER(service), address, G_SOCKET_TYPE_STREAM,
                                     G_SOCKET_PROTOCOL_DEFAULT, NULL, NULL, &error)) {
    g_warning("Demo control: %s", error->message);
    g_error_free(error); g_object_unref(address); g_object_unref(service); return;
  }
  g_object_unref(address);
  chmod(path, 0600);
  socket_path = g_strdup(path);
  atexit(cleanup);
  g_signal_connect(service, "incoming", G_CALLBACK(incoming), NULL);
  g_socket_service_start(service);
  g_printerr("STORK local demo control ready: %s\n", path);
}
