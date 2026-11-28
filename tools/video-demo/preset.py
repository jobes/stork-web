"""Save visual demo preferences without copying identity or connection data."""
import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PRESET = ROOT / 'preset.json'
VISUAL_FIELDS = (
    'mapDefaultZoom', 'mapOverviewZoom', 'mapFollowZoom', 'mapFollowPitch',
    'mapFontSize', 'mapControlScale', 'showUtcClock', 'sunsetWarningMinutes',
    'courseLineSegmentsCount', 'courseLineSegmentDuration', 'areWidgetsDraggable',
    'widgetPositions', 'speedUnit', 'windSpeedUnit', 'altitudeUnit', 'heightUnit',
    'temperatureUnit', 'pressureUnit', 'showFlightWeather',
)


def validate(preset):
    if preset.get('version') != 1 or preset.get('viewport') != {'width': 360, 'height': 640}:
        raise ValueError('Expected a version 1 preset for the 360 × 640 demo')
    settings = preset['settings']
    if set(settings) - set(VISUAL_FIELDS):
        raise ValueError('Preset contains non-visual settings')
    for key in ('mapDefaultZoom', 'mapOverviewZoom', 'mapFollowZoom'):
        value = settings.get(key)
        if value is not None and (not isinstance(value, (int, float)) or not math.isfinite(value) or not 0 <= value <= 24):
            raise ValueError(f'Invalid {key}')
    pitch = settings.get('mapFollowPitch')
    if pitch is not None and (not isinstance(pitch, (int, float)) or not math.isfinite(pitch) or not 0 <= pitch <= 85):
        raise ValueError('Invalid mapFollowPitch')
    for position in settings.get('widgetPositions', {}).values():
        if set(position) != {'top', 'left'} or not all(
            isinstance(value, (int, float)) and math.isfinite(value) for value in position.values()
        ):
            raise ValueError('Invalid widget position')
    return preset


def load_preset():
    return validate(json.loads(PRESET.read_text())) if PRESET.exists() else None


def save_preset(session):
    path = Path(session) / 'data/com.inskycore.stork/shared_preferences.json'
    preferences = json.loads(path.read_text())
    settings = json.loads(preferences['flutter.app_settings'])
    # Use the active pilot layout, matching SettingsRepository.getSettings().
    profiles = settings.get('_pilotWidgetLayoutsById')
    if profiles is not None:
        pilot = settings.get('pilotId')
        scope = 'none' if pilot is None else f'id:{pilot}'
        settings['widgetPositions'] = profiles.get(scope, {}).get('widgetPositions', {})
    preset = dict(version=1, viewport=dict(width=360, height=640),
                  settings={key: settings[key] for key in VISUAL_FIELDS if key in settings})
    for key in ('appThemeMode', 'appLanguage'):
        if f'flutter.{key}' in preferences:
            preset[key] = preferences[f'flutter.{key}']
    validate(preset)
    temporary = PRESET.with_suffix('.tmp')
    temporary.write_text(json.dumps(preset, indent=2, allow_nan=False) + '\n')
    temporary.replace(PRESET)
    print(f'Saved demo preset: {PRESET}')
    print(f'Zoom: {preset["settings"].get("mapDefaultZoom")} / '
          f'{preset["settings"].get("mapOverviewZoom")} / '
          f'{preset["settings"].get("mapFollowZoom")}; '
          f'tilt: {preset["settings"].get("mapFollowPitch")}°; '
          f'widgets: {len(preset["settings"].get("widgetPositions", {}))}')
