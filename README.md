# Hunt Stand Map — setup

A phone app for placing up to 20 hunting stands on a satellite map, assigning hunters, and sharing a link every hunter can open.

## 1. Put it on GitHub Pages (computer, about 5 minutes)

1. Unzip **hunt-map.zip**.
2. Sign in at github.com. Click **+ → New repository**, name it `hunt-map`, choose **Public**, then **Create repository**.
3. On the new repository's page, click **uploading an existing file**. Drag in all the files from inside the unzipped folder (not the folder itself), then click **Commit changes**.
4. Go to **Settings → Pages**. Under **Branch**, choose **main** and **/(root)**, then **Save**.
5. After a minute or two your app is live at `https://YOUR-USERNAME.github.io/hunt-map/`.

## 2. Add your Google Maps key (so everyone gets Google's satellite map)

1. In the Google Cloud console, edit your API key:
   - **Application restrictions → Websites**: add `https://YOUR-USERNAME.github.io/*`
   - **API restrictions → Restrict key**: only **Maps JavaScript API**
   - Save.
2. Optional cap: **APIs & Services → Maps JavaScript API → Quotas**, set map loads per day to about 300.
3. In your GitHub repository, open **config.js**, click the pencil icon, paste the key between the quotes, and click **Commit changes**.
4. Wait a minute, open your link and reload. **Hunt details** should say **Version 7 · map: Google**.

If Google refuses the key, the app switches to the free Esri satellite map and shows a card saying why.

## 3. On your phone

- Open your link in Chrome, then ⋮ → **Install app**.
- To bring over hunts from the old file: in the old copy tap **Hunts → Download backup**, then in the app tap **Hunts → Restore backup**.
- Before a hunt, at home on Wi-Fi: **Hunt details → Save map for offline** (stores Esri imagery around your stands).

## 4. Sharing with hunters

**Share → Copy map link** and paste it into your group text. Each hunter opens the map, picks their name, and gets their stand with a **Directions** button. The group text from **Copy group text** works too, with a Google Maps link per stand.

## Updating later

Upload only the new **index.html** (and **sw.js** if it changed) with **Add file → Upload files**. Never re-upload **config.js** — it holds your key.
