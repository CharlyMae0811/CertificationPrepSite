package dev.maedler.certprep;

import android.app.Activity;
import android.app.AlertDialog;
import android.app.DownloadManager;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.Settings;
import android.text.InputType;
import android.util.Base64;
import android.widget.EditText;
import android.widget.Toast;

import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.File;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;

/**
 * Checks the study site for a newer APK and offers to install it.
 *
 * - Reads version.json next to the APK on the password-protected site.
 * - If the host answers 403 (not reachable from this network), the check stays silent.
 * - On a 401 the user is asked for the site password once. It is kept in this
 *   app's private storage and is never shipped inside the APK.
 * - The APK is downloaded with DownloadManager and handed to Android's
 *   installer, which only accepts it if it is signed with the same key.
 */
final class UpdateChecker {
    private static final String PREFS = "updates";
    private static final String KEY_PW = "sitePassword";
    private static final String KEY_SNOOZE = "snoozeUntil";
    private static final String KEY_DOWNLOAD = "downloadId";
    private static final String KEY_PENDING = "pendingInstall";
    private static final String FILE_NAME = "CertPrep-update.apk";
    private static final long DAY = 24L * 60 * 60 * 1000;

    private final Activity activity;
    private final SharedPreferences prefs;
    private final String base = BuildConfig.UPDATE_BASE_URL;
    private BroadcastReceiver receiver;

    UpdateChecker(Activity activity) {
        this.activity = activity;
        this.prefs = activity.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    /** Called on launch. Runs in the background and never blocks studying. */
    void checkOnLaunch() {
        if (System.currentTimeMillis() < prefs.getLong(KEY_SNOOZE, 0)) return;
        new Thread(this::fetchVersion, "update-check").start();
    }

    /** Called from onResume: finish an install the user had to allow in Settings. */
    void resumePendingInstall() {
        if (prefs.getBoolean(KEY_PENDING, false) && canInstall()) {
            prefs.edit().putBoolean(KEY_PENDING, false).apply();
            install();
        }
    }

    void release() {
        if (receiver != null) {
            try { activity.unregisterReceiver(receiver); } catch (IllegalArgumentException ignored) { }
            receiver = null;
        }
    }

    private static String authHeader(String pw) {
        String token = Base64.encodeToString((":" + pw).getBytes(StandardCharsets.UTF_8), Base64.NO_WRAP);
        return "Basic " + token;
    }

    // ---------- version check ----------

    private void fetchVersion() {
        HttpURLConnection c = null;
        try {
            c = (HttpURLConnection) new URL(base + "version.json").openConnection();
            c.setConnectTimeout(8000);
            c.setReadTimeout(8000);
            c.setUseCaches(false);
            String pw = prefs.getString(KEY_PW, null);
            if (pw != null) c.setRequestProperty("Authorization", authHeader(pw));
            int code = c.getResponseCode();
            if (code == 401) {
                prefs.edit().remove(KEY_PW).apply();
                final boolean wasWrong = pw != null;
                activity.runOnUiThread(() -> askPassword(wasWrong));
                return;
            }
            if (code != 200) return; // 403 = not reachable from this network; try next launch

            StringBuilder body = new StringBuilder();
            try (BufferedReader r = new BufferedReader(
                    new InputStreamReader(c.getInputStream(), StandardCharsets.UTF_8))) {
                String line;
                while ((line = r.readLine()) != null) body.append(line);
            }
            JSONObject j = new JSONObject(body.toString());
            int remote = j.getInt("versionCode");
            String name = j.optString("versionName", String.valueOf(remote));
            String apk = j.optString("apk", "CertPrep.apk");
            if (remote > BuildConfig.VERSION_CODE) {
                activity.runOnUiThread(() -> offerUpdate(name, apk));
            }
        } catch (Exception ignored) {
            // Offline or unreachable: studying continues, check again next launch.
        } finally {
            if (c != null) c.disconnect();
        }
    }

    // ---------- dialogs ----------

    private void askPassword(boolean wasWrong) {
        if (activity.isFinishing()) return;
        EditText input = new EditText(activity);
        input.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_PASSWORD);
        input.setHint("Site password");
        int pad = (int) (20 * activity.getResources().getDisplayMetrics().density);
        input.setPadding(pad, pad / 2, pad, pad / 2);
        new AlertDialog.Builder(activity)
                .setTitle(wasWrong ? "Password didn't work" : "Check for app updates")
                .setMessage("Enter the study site password once so the app can look for new versions.")
                .setView(input)
                .setPositiveButton("Check", (d, w) -> {
                    String pw = input.getText().toString();
                    if (pw.isEmpty()) return;
                    prefs.edit().putString(KEY_PW, pw).apply();
                    new Thread(this::fetchVersion, "update-check").start();
                })
                .setNegativeButton("Not now", (d, w) -> snooze(7))
                .show();
    }

    private void offerUpdate(String versionName, String apk) {
        if (activity.isFinishing()) return;
        new AlertDialog.Builder(activity)
                .setTitle("Update available")
                .setMessage("Version " + versionName + " is ready. Download and install it now? Your progress is kept.")
                .setPositiveButton("Update", (d, w) -> startDownload(apk))
                .setNegativeButton("Later", (d, w) -> snooze(1))
                .show();
    }

    private void snooze(int days) {
        prefs.edit().putLong(KEY_SNOOZE, System.currentTimeMillis() + days * DAY).apply();
    }

    // ---------- download ----------

    private File updateFile() {
        return new File(activity.getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS), FILE_NAME);
    }

    private void startDownload(String apk) {
        File f = updateFile();
        if (f.exists()) f.delete();
        DownloadManager.Request req = new DownloadManager.Request(Uri.parse(base + apk))
                .setTitle("Cert Prep update")
                .setMimeType("application/vnd.android.package-archive")
                .setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE)
                .setDestinationInExternalFilesDir(activity, Environment.DIRECTORY_DOWNLOADS, FILE_NAME);
        String pw = prefs.getString(KEY_PW, null);
        if (pw != null) req.addRequestHeader("Authorization", authHeader(pw));

        DownloadManager dm = (DownloadManager) activity.getSystemService(Context.DOWNLOAD_SERVICE);
        registerReceiver();
        long id = dm.enqueue(req);
        prefs.edit().putLong(KEY_DOWNLOAD, id).apply();
        Toast.makeText(activity, "Downloading update…", Toast.LENGTH_SHORT).show();
    }

    private void registerReceiver() {
        release();
        receiver = new BroadcastReceiver() {
            @Override
            public void onReceive(Context ctx, Intent intent) {
                long id = intent.getLongExtra(DownloadManager.EXTRA_DOWNLOAD_ID, -1);
                if (id == prefs.getLong(KEY_DOWNLOAD, -2)) onDownloadFinished(id);
            }
        };
        IntentFilter filter = new IntentFilter(DownloadManager.ACTION_DOWNLOAD_COMPLETE);
        if (Build.VERSION.SDK_INT >= 33) {
            activity.registerReceiver(receiver, filter, Context.RECEIVER_EXPORTED);
        } else {
            activity.registerReceiver(receiver, filter);
        }
    }

    private void onDownloadFinished(long id) {
        release();
        DownloadManager dm = (DownloadManager) activity.getSystemService(Context.DOWNLOAD_SERVICE);
        boolean ok = false;
        try (Cursor cur = dm.query(new DownloadManager.Query().setFilterById(id))) {
            if (cur != null && cur.moveToFirst()) {
                int status = cur.getInt(cur.getColumnIndexOrThrow(DownloadManager.COLUMN_STATUS));
                ok = status == DownloadManager.STATUS_SUCCESSFUL;
            }
        }
        if (!ok || !isValidUpdate()) {
            Toast.makeText(activity, "Update download failed. It will be offered again next launch.",
                    Toast.LENGTH_LONG).show();
            return;
        }
        if (canInstall()) {
            install();
        } else {
            // Android requires a one-time "allow installs from this app" switch.
            prefs.edit().putBoolean(KEY_PENDING, true).apply();
            new AlertDialog.Builder(activity)
                    .setTitle("Allow updates")
                    .setMessage("Android needs a one-time permission for Cert Prep to install its updates. "
                            + "Turn on \"Allow from this source\", then come back.")
                    .setPositiveButton("Open settings", (d, w) -> activity.startActivity(
                            new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                                    Uri.parse("package:" + activity.getPackageName()))))
                    .setNegativeButton("Cancel", (d, w) -> prefs.edit().putBoolean(KEY_PENDING, false).apply())
                    .show();
        }
    }

    /** The file must be our own app, and newer than what is installed. */
    private boolean isValidUpdate() {
        File f = updateFile();
        if (!f.exists()) return false;
        PackageInfo info = activity.getPackageManager().getPackageArchiveInfo(f.getAbsolutePath(), 0);
        if (info == null || !activity.getPackageName().equals(info.packageName)) return false;
        long code = Build.VERSION.SDK_INT >= 28 ? info.getLongVersionCode() : info.versionCode;
        return code > BuildConfig.VERSION_CODE;
    }

    private boolean canInstall() {
        return activity.getPackageManager().canRequestPackageInstalls();
    }

    private void install() {
        DownloadManager dm = (DownloadManager) activity.getSystemService(Context.DOWNLOAD_SERVICE);
        Uri uri = dm.getUriForDownloadedFile(prefs.getLong(KEY_DOWNLOAD, -1));
        if (uri == null || !isValidUpdate()) return;
        Intent i = new Intent(Intent.ACTION_VIEW)
                .setDataAndType(uri, "application/vnd.android.package-archive")
                .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
        activity.startActivity(i);
    }
}
