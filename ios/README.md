# 一起打螺丝 · iOS 版

这是网页游戏的原生 iOS 外壳：用 Swift / SwiftUI + `WKWebView` 离线加载 App 内打包的游戏资源。仓库根目录的网页文件保持不变，GitHub Pages 仍可正常访问。

`ios/YiqiDaluosi/Game/` 里是从仓库根目录复制过来的游戏文件（`index.html`、`icon.svg`、`manifest.json` 等）。如果网页版有更新，把这些文件再复制进该目录后重新编译即可。

## 在 Mac 上打开工程

1. 安装 [Xcode](https://developer.apple.com/xcode/)（建议 16 或更新版本）。
2. 用 Xcode 打开 `ios/YiqiDaluosi.xcodeproj`。
3. 顶部 Scheme 选 `YiqiDaluosi`，设备选一台 iPhone 模拟器，按 `⌘R` 运行。

命令行构建示例：

```bash
cd ios
xcodebuild -project YiqiDaluosi.xcodeproj -scheme YiqiDaluosi \
  -destination 'platform=iOS Simulator,name=iPhone 18 Pro' \
  -configuration Debug build
```

## 签名并安装到真机 iPhone

1. 用数据线连接 iPhone，并在手机上点「信任此电脑」。
2. 打开 Xcode → **Settings / 设置** → **Accounts / 账户**，登录你的 Apple ID。
3. 在工程左侧选中 `YiqiDaluosi` 目标 → **Signing & Capabilities**：
   - 勾选 **Automatically manage signing**
   - **Team** 选你的个人团队或公司团队
   - 如提示 Bundle Identifier 冲突，把 `com.yiqidaluosi.game` 改成你自己的唯一 ID
4. 顶部设备列表选中你的 iPhone（不要选模拟器）。
5. 按 `⌘R` 编译并安装。
6. 若手机提示「未受信任的开发者」：打开 **设置 → 通用 → VPN 与设备管理**，信任对应的开发者 App。
7. 免费 Apple ID 安装的 App 大约 7 天后需要重新用 Xcode 安装一次；付费开发者账号可走 TestFlight 或正式发布。

首次在真机运行时，请允许 App 使用网络（光荣榜需要联网；单机打螺丝不依赖网络）。声音会在你第一次点按屏幕后开启。
