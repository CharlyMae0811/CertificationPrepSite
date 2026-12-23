package dev.maedler.certprep;

import android.app.Activity;
import android.appwidget.AppWidgetManager;
import android.content.Intent;
import android.graphics.Typeface;
import android.os.Bundle;
import android.view.Gravity;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;

/** Shown when a Cert Ring widget is added (or reconfigured): pick the certification, then the scope. */
public class CertRingConfigActivity extends Activity {
    private int widgetId;
    private String cert;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Cancelling (back) removes a newly added widget.
        setResult(RESULT_CANCELED);
        widgetId = getIntent().getIntExtra(AppWidgetManager.EXTRA_APPWIDGET_ID,
                AppWidgetManager.INVALID_APPWIDGET_ID);
        if (widgetId == AppWidgetManager.INVALID_APPWIDGET_ID) { finish(); return; }
        showCertStep();
    }

    @Override
    public void onBackPressed() {
        // From the scope step, back returns to the certification list instead of cancelling.
        if (cert != null) { cert = null; showCertStep(); return; }
        super.onBackPressed();
    }

    private LinearLayout page(String titleText, String subText) {
        float d = getResources().getDisplayMetrics().density;
        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setPadding((int) (24 * d), (int) (48 * d), (int) (24 * d), (int) (24 * d));
        root.setBackgroundColor(0xFFF4F1EA);

        TextView title = new TextView(this);
        title.setText(titleText);
        title.setTextSize(24);
        title.setTypeface(Typeface.create(Typeface.SERIF, Typeface.BOLD));
        title.setTextColor(0xFF16130F);
        root.addView(title);

        TextView sub = new TextView(this);
        sub.setText(subText);
        sub.setTextColor(0xFF6B6457);
        sub.setPadding(0, (int) (6 * d), 0, (int) (18 * d));
        root.addView(sub);
        return root;
    }

    private Button option(String label) {
        float d = getResources().getDisplayMetrics().density;
        Button b = new Button(this);
        b.setText(label);
        b.setAllCaps(false);
        b.setGravity(Gravity.START | Gravity.CENTER_VERTICAL);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        lp.bottomMargin = (int) (8 * d);
        b.setLayoutParams(lp);
        return b;
    }

    private void showCertStep() {
        LinearLayout root = page("Which certification?",
                "The ring fills as you master questions (outer, green) and see them (inner, orange).");
        for (int i = 0; i < CertRingWidget.IDS.length; i++) {
            final String c = CertRingWidget.IDS[i];
            Button b = option(CertRingWidget.NAMES[i] + "   ·   " + CertRingWidget.CODES[i]);
            b.setOnClickListener(x -> { cert = c; showScopeStep(); });
            root.addView(b);
        }
        setContentView(root);
    }

    private void showScopeStep() {
        LinearLayout root = page("Which questions?",
                "All questions counts the whole bank. Curated set counts only the hand-picked set "
                + "(the best question per topic, from official and Tutorials Dojo sources where possible), "
                + "the same one as the Curated toggle in Quiz Me.");
        Button all = option("All questions");
        all.setOnClickListener(x -> finishWith(CertRingWidget.SCOPE_ALL));
        root.addView(all);
        Button cur = option("Curated set");
        cur.setOnClickListener(x -> finishWith(CertRingWidget.SCOPE_CURATED));
        root.addView(cur);
        setContentView(root);
    }

    private void finishWith(String scope) {
        CertRingWidget.setCert(this, widgetId, cert, scope);
        CertRingWidget.draw(this, AppWidgetManager.getInstance(this), widgetId);
        setResult(RESULT_OK, new Intent().putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, widgetId));
        finish();
    }
}
