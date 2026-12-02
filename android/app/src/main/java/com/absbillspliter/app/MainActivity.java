package com.absbillspliter.app;

import android.app.Activity;
import android.content.ClipData;
import android.content.Intent;
import android.util.Base64;
import android.net.Uri;
import android.os.Bundle;
import android.provider.MediaStore;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.webkit.WebViewAssetLoader;
import androidx.core.content.FileProvider;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;

public final class MainActivity extends Activity {
    private static final int PICK_IMAGE = 692;
    private static final int CAPTURE_IMAGE = 693;
    private ValueCallback<Uri[]> pendingFileCallback;
    private Uri pendingCameraUri;
    private WebView webView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        webView = new WebView(this);
        webView.setBackgroundColor(0xFF0C1412);
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(true);

        WebViewAssetLoader assetLoader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public android.webkit.WebResourceResponse shouldInterceptRequest(
                    WebView view, WebResourceRequest request) {
                return assetLoader.shouldInterceptRequest(request.getUrl());
            }
        });
        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback,
                    FileChooserParams params) {
                if (pendingFileCallback != null) pendingFileCallback.onReceiveValue(null);
                pendingFileCallback = callback;
                if (params.isCaptureEnabled()) {
                    launchCamera();
                    return true;
                }
                Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType("image/*");
                intent.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, false);
                startActivityForResult(intent, PICK_IMAGE);
                return true;
            }
        });
        webView.addJavascriptInterface(new AndroidShareBridge(this), "AndroidShare");

        setContentView(webView);
        webView.loadUrl("https://appassets.androidplatform.net/assets/www/index.html");
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if ((requestCode != PICK_IMAGE && requestCode != CAPTURE_IMAGE) || pendingFileCallback == null) return;
        Uri[] result = null;
        if (resultCode == Activity.RESULT_OK) {
            if (requestCode == CAPTURE_IMAGE && pendingCameraUri != null) {
                result = new Uri[]{pendingCameraUri};
            } else if (data != null && data.getData() != null) {
                result = new Uri[]{data.getData()};
            }
        }
        pendingFileCallback.onReceiveValue(result);
        pendingFileCallback = null;
        pendingCameraUri = null;
    }

    private void launchCamera() {
        try {
            File directory = new File(getCacheDir(), "camera");
            if (!directory.exists() && !directory.mkdirs()) throw new IOException("Could not create camera cache");
            File image = File.createTempFile("receipt_", ".jpg", directory);
            pendingCameraUri = FileProvider.getUriForFile(this,
                    getPackageName() + ".fileprovider", image);
            Intent intent = new Intent(MediaStore.ACTION_IMAGE_CAPTURE);
            intent.putExtra(MediaStore.EXTRA_OUTPUT, pendingCameraUri);
            intent.setClipData(ClipData.newRawUri("receipt", pendingCameraUri));
            intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
            startActivityForResult(intent, CAPTURE_IMAGE);
        } catch (Exception error) {
            pendingCameraUri = null;
            Intent gallery = new Intent(Intent.ACTION_OPEN_DOCUMENT);
            gallery.addCategory(Intent.CATEGORY_OPENABLE);
            gallery.setType("image/*");
            startActivityForResult(gallery, PICK_IMAGE);
        }
    }

    @Override
    protected void onDestroy() {
        if (webView != null) webView.destroy();
        super.onDestroy();
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) webView.goBack();
        else super.onBackPressed();
    }

    private static final class AndroidShareBridge {
        private final Activity activity;

        AndroidShareBridge(Activity activity) { this.activity = activity; }

        @JavascriptInterface
        public void shareImage(String base64Png, String title, String message) {
            activity.runOnUiThread(() -> {
                try {
                    byte[] image = Base64.decode(base64Png, Base64.DEFAULT);
                    File directory = new File(activity.getCacheDir(), "shared");
                    if (!directory.exists() && !directory.mkdirs()) throw new IOException("Could not create share cache");
                    File output = File.createTempFile("abs_summary_", ".png", directory);
                    try (FileOutputStream stream = new FileOutputStream(output)) {
                        stream.write(image);
                    }
                    Uri uri = FileProvider.getUriForFile(activity,
                            activity.getPackageName() + ".fileprovider", output);
                    Intent share = new Intent(Intent.ACTION_SEND);
                    share.setType("image/png");
                    share.putExtra(Intent.EXTRA_STREAM, uri);
                    share.putExtra(Intent.EXTRA_TEXT, message);
                    share.putExtra(Intent.EXTRA_TITLE, title);
                    share.setClipData(ClipData.newUri(activity.getContentResolver(), title, uri));
                    share.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    activity.startActivity(Intent.createChooser(share, title));
                } catch (Exception error) {
                    android.widget.Toast.makeText(activity, "Could not open the share menu. Try again.",
                            android.widget.Toast.LENGTH_SHORT).show();
                }
            });
        }
    }
}
