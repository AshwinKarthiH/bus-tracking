# Google Maps API Key Setup

The bus tracking map uses the **Maps JavaScript API**. Without a key, you'll see **"For development purposes only"** watermarks.

## Steps

1. Go to [Google Cloud Console](https://console.cloud.google.com/google/maps-apis/).
2. Create or select a project.
3. Enable **Maps JavaScript API**.
4. Create credentials → **API key**.
5. (Recommended) Restrict the key to **HTTP referrers** (e.g. `localhost:*`, your domain).
6. Open `student.html.html` and set your key:

   ```html
   window.GOOGLE_MAPS_KEY = 'AIzaSy...your-key...';
   ```

7. Reload the student app. The map should load without development watermarks.

## Tracking logic

- **Bus** = **start** (red marker).
- **Student** = **destination** (blue marker).
- **Road distance** is from OSRM (actual road route, not straight line).
- **Get Directions** opens Google Maps with bus as origin and student as destination.
