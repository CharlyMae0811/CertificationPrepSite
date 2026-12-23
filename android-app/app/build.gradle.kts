import java.util.Properties

plugins {
    id("com.android.application")
}

// Version is bumped by build-apk.command on every release build.
val versionProps = Properties().apply {
    rootProject.file("version.properties").inputStream().use { load(it) }
}

// Release signing key lives outside the project (~/.certprep), so it is never
// synced to the website. Back it up: updates must be signed with the same key.
val keyProps = Properties().apply {
    val f = File(System.getProperty("user.home"), ".certprep/keystore.properties")
    if (f.exists()) f.inputStream().use { load(it) }
}

// Where the app looks for updates. Overridable for local testing only:
//   gradle assembleRelease -PupdateBase=http://10.0.2.2:8460/
val updateBase = (project.findProperty("updateBase") as String?) ?: "https://your-site.example.com/downloads/"

android {
    namespace = "dev.maedler.certprep"
    compileSdk = 35

    defaultConfig {
        applicationId = "dev.maedler.certprep"
        minSdk = 26
        targetSdk = 35
        versionCode = ((project.findProperty("versionCodeOverride") as String?) ?: versionProps.getProperty("versionCode")).toInt()
        versionName = (project.findProperty("versionNameOverride") as String?) ?: versionProps.getProperty("versionName")
        buildConfigField("String", "UPDATE_BASE_URL", "\"$updateBase\"")
        // Plain http is only allowed for the local test server.
        manifestPlaceholders["cleartext"] = updateBase.startsWith("http://").toString()
    }

    signingConfigs {
        create("release") {
            if (keyProps.isEmpty) throw GradleException("Missing ~/.certprep/keystore.properties (release signing key)")
            storeFile = file(keyProps.getProperty("storeFile"))
            storePassword = keyProps.getProperty("storePassword")
            keyAlias = keyProps.getProperty("keyAlias")
            keyPassword = keyProps.getProperty("keyPassword")
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            signingConfig = signingConfigs.getByName("release")
        }
    }

    buildFeatures { buildConfig = true }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    // The study site is copied into build/site by sync_assets.py and bundled as assets.
    sourceSets["main"].assets.srcDir(layout.projectDirectory.dir("../build/site"))
}

dependencies {
    implementation("androidx.webkit:webkit:1.18.0")
}
