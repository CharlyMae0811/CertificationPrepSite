package dev.maedler.certprep;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.KeyEvent;
import android.view.WindowInsets;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.JavascriptInterface;
import android.webkit.JsPromptResult;
import android.webkit.JsResult;
import android.webkit.WebChromeClient;
import android.webkit.WebViewClient;
import android.widget.EditText;
import android.widget.FrameLayout;

import androidx.webkit.WebViewAssetLoader;

/**
 * Shows the bundled study site in a WebView.
 *
 * Pages are served from https://appassets.androidplatform.net/assets/ by
 * WebViewAssetLoader, so every page shares one origin and quiz history,
 * bookmarks and exam scores persist in localStorage between pages and launches.
 */
public class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final String BASE_URL = "https://" + HOST + "/assets/";
    private static final String START_URL = BASE_URL + "index.html";
    /** Optional page to open, relative to the bundled site (used by the Cert Ring widget). */
    static final String EXTRA_PATH = "path";

    private WebView webView;
    private UpdateChecker updates;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        final WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
                .setDomain(HOST)
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        webView = new WebView(this);
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(0xFFF4F1EA);
        root.addView(webView, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        setContentView(root);

        // Android 15 draws apps edge to edge. Pad the page so it starts below the
        // status bar and ends above the navigation bar.
        root.setOnApplyWindowInsetsListener((v, insets) -> {
            int top, bottom, left, right;
            if (Build.VERSION.SDK_INT >= 30) {
                Insets bars = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                top = bars.top; bottom = bars.bottom; left = bars.left; right = bars.right;
            } else {
                top = insets.getSystemWindowInsetTop(); bottom = insets.getSystemWindowInsetBottom();
                left = insets.getSystemWindowInsetLeft(); right = insets.getSystemWindowInsetRight();
            }
            v.setPadding(left, top, right, bottom);
            return insets;
        });

        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setSupportZoom(true);
        s.setBuiltInZoomControls(true);
        s.setDisplayZoomControls(false);

        // study-core.js sends daily answer counts here for the home-screen widget.
        // The WebView only ever shows the bundled pages, so only they can call it.
        final android.content.Context app = getApplicationContext();
        webView.addJavascriptInterface(new Object() {
            @JavascriptInterface
            public void updateWidget(String json) {
                if (json != null && json.length() < 20000) StreakWidget.save(app, json);
            }

            /** Installed app version, shown in the main page footer, e.g. "1.11 (2026-11-12)". */
            @JavascriptInterface
            public String appVersion() {
                try {
                    return app.getPackageManager().getPackageInfo(app.getPackageName(), 0).versionName;
                } catch (Exception e) {
                    return "";
                }
            }
        }, "CertPrepNative");

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return loader.shouldInterceptRequest(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (HOST.equals(uri.getHost())) return false; // bundled page
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, uri)); // e.g. official exam guide
                } catch (ActivityNotFoundException ignored) { }
                return true;
            }
        });

        // Without a WebChromeClient the WebView answers every alert/confirm/prompt
        // silently (confirm() returns false), so "Submit your exam?" could never be accepted.
        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onJsAlert(WebView view, String url, String message, JsResult result) {
                new AlertDialog.Builder(MainActivity.this)
                        .setMessage(message)
                        .setPositiveButton(android.R.string.ok, (d, w) -> result.confirm())
                        .setOnCancelListener(d -> result.confirm())
                        .show();
                return true;
            }

            @Override
            public boolean onJsConfirm(WebView view, String url, String message, JsResult result) {
                new AlertDialog.Builder(MainActivity.this)
                        .setMessage(message)
                        .setPositiveButton(android.R.string.ok, (d, w) -> result.confirm())
                        .setNegativeButton(android.R.string.cancel, (d, w) -> result.cancel())
                        .setOnCancelListener(d -> result.cancel())
                        .show();
                return true;
            }

            @Override
            public boolean onJsPrompt(WebView view, String url, String message, String defaultValue, JsPromptResult result) {
                final EditText input = new EditText(MainActivity.this);
                input.setSingleLine(true);
                if (defaultValue != null) input.setText(defaultValue);
                new AlertDialog.Builder(MainActivity.this)
                        .setMessage(message)
                        .setView(input)
                        .setPositiveButton(android.R.string.ok, (d, w) -> result.confirm(input.getText().toString()))
                        .setNegativeButton(android.R.string.cancel, (d, w) -> result.cancel())
                        .setOnCancelListener(d -> result.cancel())
                        .show();
                return true;
            }
        });

        if (savedInstanceState != null) webView.restoreState(savedInstanceState);
        else webView.loadUrl(startUrl(getIntent()));

        updates = new UpdateChecker(this);
        if (savedInstanceState == null) updates.checkOnLaunch();
    }

    // Only simple page names inside the bundled site are accepted.
    private static String startUrl(Intent i) {
        String p = i == null ? null : i.getStringExtra(EXTRA_PATH);
        return p != null && p.matches("[A-Za-z0-9-]+\\.html") ? BASE_URL + p : START_URL;
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        if (intent.getStringExtra(EXTRA_PATH) != null && webView != null) webView.loadUrl(startUrl(intent));
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (updates != null) updates.resumePendingInstall();
    }

    @Override
    protected void onDestroy() {
        if (updates != null) updates.release();
        super.onDestroy();
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        webView.saveState(outState);
    }

    @Override
    public boolean onKeyDown(int keyCode, KeyEvent event) {
        if (keyCode == KeyEvent.KEYCODE_BACK && webView.canGoBack()) {
            webView.goBack();
            return true;
        }
        return super.onKeyDown(keyCode, event);
    }
}
