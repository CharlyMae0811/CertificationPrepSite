package dev.maedler.certprep;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.widget.RemoteViews;

import org.json.JSONObject;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Locale;

/**
 * Home-screen widget: Boxy, the current streak and today's progress.
 * Daily answer counts come from the web pages through {@link MainActivity}
 * (study-core.js calls CertPrepNative.updateWidget). The streak is worked out
 * here, so the widget is right after midnight even if the app wasn't opened.
 */
public class StreakWidget extends AppWidgetProvider {
    static final String PREFS = "streakWidget";
    static final String KEY_DATA = "data";

    /** Saves the latest counts and redraws every widget instance. */
    static void save(Context ctx, String json) {
        ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putString(KEY_DATA, json).apply();
        AppWidgetManager m = AppWidgetManager.getInstance(ctx);
        int[] ids = m.getAppWidgetIds(new ComponentName(ctx, StreakWidget.class));
        for (int id : ids) draw(ctx, m, id);
        CertRingWidget.refreshAll(ctx);
    }

    @Override
    public void onUpdate(Context ctx, AppWidgetManager m, int[] ids) {
        for (int id : ids) draw(ctx, m, id);
    }

    private static String day(Calendar c) {
        return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(c.getTime());
    }

    private static void draw(Context ctx, AppWidgetManager m, int id) {
        SharedPreferences p = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        int goal = 10, today = 0, streak = 0;
        try {
            JSONObject j = new JSONObject(p.getString(KEY_DATA, "{}"));
            goal = j.optInt("goal", 10);
            JSONObject days = j.optJSONObject("days");
            if (days == null) days = new JSONObject();
            Calendar c = Calendar.getInstance();
            today = days.optInt(day(c), 0);
            if (today < goal) c.add(Calendar.DAY_OF_YEAR, -1);   // streak survives until midnight
            while (days.optInt(day(c), 0) >= goal) { streak++; c.add(Calendar.DAY_OF_YEAR, -1); }
        } catch (Exception ignored) { }

        boolean done = today >= goal, atRisk = !done && streak > 0;
        int left = Math.max(0, goal - today);
        String face, line;
        if (done && streak > 0 && streak % 7 == 0) { face = "\\(^o^)/"; line = streak + " days! Two-pizza party."; }
        else if (done) { face = "(^\u25E1^)"; line = "Delivered. Back tomorrow!"; }
        else if (atRisk) { face = "(\u00B0\u25B3\u00B0;)"; line = left + " more or the streak goes out of stock!"; }
        else if (today > 0) { face = "(\u2022\u203F\u2022)"; line = left + " more to ship Day 1."; }
        else { face = "(\u2013_\u2013) zz"; line = "Boxy is waiting. " + goal + " questions?"; }

        RemoteViews v = new RemoteViews(ctx.getPackageName(), R.layout.widget_streak);
        v.setTextViewText(R.id.wFace, face);
        v.setTextViewText(R.id.wStreak, (streak > 0 ? "\uD83D\uDD25 " : "") + streak);
        v.setTextViewText(R.id.wUnit, streak == 1 ? "day streak" : "day streak");
        v.setTextViewText(R.id.wLine, line);
        v.setTextViewText(R.id.wToday, "Today " + Math.min(today, 999) + " / " + goal);
        v.setProgressBar(R.id.wBar, goal, Math.min(today, goal), false);

        Intent open = new Intent(ctx, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        v.setOnClickPendingIntent(R.id.wRoot, PendingIntent.getActivity(ctx, 0, open,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
        m.updateAppWidget(id, v);
    }
}
