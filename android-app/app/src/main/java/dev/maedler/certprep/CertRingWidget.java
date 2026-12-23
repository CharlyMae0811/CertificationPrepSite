package dev.maedler.certprep;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.RectF;
import android.graphics.Typeface;
import android.widget.RemoteViews;

import org.json.JSONObject;

import java.io.InputStream;
import java.nio.charset.StandardCharsets;

/**
 * "Cert Ring" widget: two activity-style rings for one certification.
 * Outer ring = mastered, inner ring = seen, both as a share of the question bank.
 * Each widget instance remembers its own certification and scope (whole bank or
 * curated set), both picked in CertRingConfigActivity.
 */
public class CertRingWidget extends AppWidgetProvider {
    static final String PREFS = "certRing";
    static final String[] IDS = {"aip", "saa", "abs", "sap"};
    static final String[] NAMES = {"AI Practitioner", "Solutions Architect Associate",
            "AI Business Strategist", "Solutions Architect Professional"};
    static final String[] CODES = {"AIF-C01", "SAA-C03", "AIB-C01", "SAP-C02"};

    static int index(String id) {
        for (int i = 0; i < IDS.length; i++) if (IDS[i].equals(id)) return i;
        return -1;
    }

    static final String SCOPE_ALL = "all", SCOPE_CURATED = "curated";
    static void setCert(Context ctx, int widgetId, String cert, String scope) {
        ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
                .putString("w" + widgetId, cert).putString("s" + widgetId, scope).apply();
    }
    static boolean curated(Context ctx, int widgetId) {
        return SCOPE_CURATED.equals(ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString("s" + widgetId, SCOPE_ALL));
    }

    /** Redraws every Cert Ring widget (called after new progress arrives). */
    static void refreshAll(Context ctx) {
        AppWidgetManager m = AppWidgetManager.getInstance(ctx);
        for (int id : m.getAppWidgetIds(new ComponentName(ctx, CertRingWidget.class))) draw(ctx, m, id);
    }

    @Override
    public void onUpdate(Context ctx, AppWidgetManager m, int[] ids) {
        for (int id : ids) draw(ctx, m, id);
    }

    @Override
    public void onDeleted(Context ctx, int[] ids) {
        SharedPreferences.Editor e = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit();
        for (int id : ids) { e.remove("w" + id); e.remove("s" + id); }
        e.apply();
    }

    private static int total(Context ctx, String cert, boolean curated) {
        try (InputStream in = ctx.getAssets().open("bank-totals.json")) {
            byte[] b = new byte[in.available()];
            int n = in.read(b);
            JSONObject j = new JSONObject(new String(b, 0, Math.max(n, 0), StandardCharsets.UTF_8));
            if (curated) { JSONObject c = j.optJSONObject("curated"); return c == null ? 0 : c.optInt(cert, 0); }
            return j.optInt(cert, 0);
        } catch (Exception e) {
            return 0;
        }
    }

    static void draw(Context ctx, AppWidgetManager m, int widgetId) {
        String cert = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString("w" + widgetId, null);
        int i = index(cert);
        if (i < 0) return; // not configured yet

        boolean cur = curated(ctx, widgetId);
        int seen = 0, mastered = 0, tot = total(ctx, cert, cur);
        try {
            String data = ctx.getSharedPreferences(StreakWidget.PREFS, Context.MODE_PRIVATE)
                    .getString(StreakWidget.KEY_DATA, "{}");
            JSONObject c = new JSONObject(data).optJSONObject("certs");
            JSONObject me = c == null ? null : c.optJSONObject(cert);
            // Curated counts come from the site (quiz pages / progress page); the site's
            // total wins over the bundled one if present, so a re-curated set shows right.
            if (me != null && cur) me = me.optJSONObject("curated");
            if (me != null) {
                seen = me.optInt("seen"); mastered = me.optInt("mastered");
                if (cur && me.optInt("total") > 0) tot = me.optInt("total");
            }
        } catch (Exception ignored) { }
        if (tot > 0) { seen = Math.min(seen, tot); mastered = Math.min(mastered, tot); }

        RemoteViews v = new RemoteViews(ctx.getPackageName(), R.layout.widget_ring);
        v.setImageViewBitmap(R.id.rRing, rings(tot == 0 ? 0f : mastered / (float) tot,
                tot == 0 ? 0f : seen / (float) tot, CODES[i]));
        v.setTextViewText(R.id.rName, NAMES[i] + (cur ? " · curated" : ""));
        v.setTextViewText(R.id.rNums, mastered + " mastered · " + seen + " seen");

        Intent open = new Intent(ctx, MainActivity.class)
                .setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP)
                .putExtra(MainActivity.EXTRA_PATH, "progress.html");
        v.setOnClickPendingIntent(R.id.rRoot, PendingIntent.getActivity(ctx, widgetId, open,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
        m.updateAppWidget(widgetId, v);
    }

    /** Two concentric progress rings with rounded ends, like an activity ring. */
    private static Bitmap rings(float mastered, float seen, String code) {
        int s = 360;
        Bitmap bmp = Bitmap.createBitmap(s, s, Bitmap.Config.ARGB_8888);
        Canvas c = new Canvas(bmp);
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        p.setStyle(Paint.Style.STROKE);
        p.setStrokeCap(Paint.Cap.ROUND);

        float outerW = 40f, innerW = 32f, gap = 10f;
        RectF outer = new RectF(outerW / 2 + 6, outerW / 2 + 6, s - outerW / 2 - 6, s - outerW / 2 - 6);
        float in = outerW + gap + innerW / 2 + 6;
        RectF inner = new RectF(in, in, s - in, s - in);

        ring(c, p, outer, outerW, 0x333D7A4A, 0xFF3D7A4A, mastered);   // green: mastered
        ring(c, p, inner, innerW, 0x33E8A04A, 0xFFE8A04A, seen);       // orange: seen

        Paint t = new Paint(Paint.ANTI_ALIAS_FLAG);
        t.setTextAlign(Paint.Align.CENTER);
        t.setColor(0xFF16130F);
        t.setTypeface(Typeface.create(Typeface.SERIF, Typeface.BOLD));
        t.setTextSize(64f);
        c.drawText(Math.round(mastered * 100) + "%", s / 2f, s / 2f + 14f, t);
        t.setTypeface(Typeface.MONOSPACE);
        t.setTextSize(24f);
        t.setColor(0xFF8A8275);
        c.drawText(code, s / 2f, s / 2f + 50f, t);
        return bmp;
    }

    private static void ring(Canvas c, Paint p, RectF r, float w, int track, int color, float frac) {
        p.setStrokeWidth(w);
        p.setColor(track);
        c.drawArc(r, 0, 360, false, p);
        if (frac <= 0f) return;
        p.setColor(color);
        c.drawArc(r, -90, Math.max(2f, Math.min(1f, frac) * 360f), false, p);
    }
}
