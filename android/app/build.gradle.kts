plugins {
    id("com.android.application")
}

// Keep web/ as the single source of truth for the assets packaged by the APK.
val syncWebAssets by tasks.registering(Copy::class) {
    val webRoot = rootProject.projectDir.parentFile.resolve("web")
    from(webRoot) {
        include("index.html", "manifest.webmanifest", "sw.js")
        into("www")
    }
    from(webRoot.resolve("icons")) {
        into("www/icons")
    }
    into(layout.projectDirectory.dir("src/main/assets"))
}

tasks.named("preBuild").configure {
    dependsOn(syncWebAssets)
}

android {
    namespace = "com.absbillspliter.app"
    compileSdk = 37

    defaultConfig {
        applicationId = "com.absbillspliter.app"
        minSdk = 23
        targetSdk = 34
        versionCode = 693
        versionName = "6.9.2-sharefix"
    }
}

dependencies {
    implementation("androidx.core:core:1.15.0")
    implementation("androidx.webkit:webkit:1.12.1")
}
