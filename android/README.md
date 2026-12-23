# 一起打螺丝 · Android 版

把仓库根目录的 HTML5 游戏打包成可离线游玩的 Android 应用。根目录网页文件保持不变，GitHub Pages 不受影响。

## 安装调试包

1. 用 Android Studio 打开本目录，或在本目录执行：

```bash
./gradlew assembleDebug
```

2. 生成的 APK 位于：

```text
app/build/outputs/apk/debug/app-debug.apk
```

3. 用数据线连接手机（需打开 USB 调试）后安装：

```bash
adb install -r app/build/outputs/apk/debug/app-debug.apk
```

也可以把 APK 拷到手机上直接安装（需允许安装未知来源应用）。

## 重新构建

环境要求：

- JDK 17 或更高
- Android SDK（`compileSdk 36`、Build-Tools 36）
- 在本目录创建 `local.properties`，写入 SDK 路径，例如：

```properties
sdk.dir=/opt/android-sdk
```

然后执行：

```bash
./gradlew assembleDebug
```

构建时会自动把仓库根目录的 `index.html`、`manifest.json`、`sw.js`、图标等同步进 `app/src/main/assets/`，应用从本地资源离线加载游戏。排行榜等跨域请求仍走网络。

## 说明

- 应用名：一起打螺丝
- 包名：`com.yiqidaluosi.game`
- 启动图标由根目录 `icon.svg` 生成
- WebView 已开启 JavaScript、DOM 存储和声音，并关闭缩放与过度滚动，方便触屏操作
