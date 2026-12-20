plugins {
    id("com.android.application")
}

android {
    namespace = "com.yiqidaluosi.game"
    compileSdk = 36

    defaultConfig {
        applicationId = "com.yiqidaluosi.game"
        minSdk = 24
        targetSdk = 36
        versionCode = 1
        versionName = "1.0.0"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro",
            )
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    packaging {
        resources {
            excludes += "/META-INF/{AL2.0,LGPL2.1}"
        }
    }
}

dependencies {
    implementation("androidx.webkit:webkit:1.17.1")
}

val webRoot = rootProject.projectDir.parentFile
val bundledWebFiles = listOf(
    "index.html",
    "manifest.json",
    "sw.js",
    "icon.svg",
    "og-image.svg",
    "icon-192.png",
    "icon-512.png",
    "og-image.png",
)

tasks.register<Copy>("syncWebAssets") {
    description = "Copy the root HTML5 game into the Android assets folder when the web files are present."
    onlyIf { bundledWebFiles.any { webRoot.resolve(it).isFile } }
    bundledWebFiles.forEach { name ->
        val source = webRoot.resolve(name)
        if (source.isFile) {
            from(source)
        }
    }
    into(layout.projectDirectory.dir("src/main/assets"))
}

tasks.named("preBuild").configure {
    dependsOn("syncWebAssets")
}
