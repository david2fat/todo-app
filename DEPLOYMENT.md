# 🚀 雲端部署指南

## 方法一：Vercel 部署 (推薦)

### 步驟 1: 準備專案
```bash
# 確保專案可以正常建置
npm run build
```

### 步驟 2: 部署到 Vercel
1. 前往 [Vercel](https://vercel.com) 註冊帳號
2. 點擊 "New Project"
3. 連接您的 GitHub 帳號
4. 選擇此專案
5. 點擊 "Deploy"

**或使用 Vercel CLI：**
```bash
# 安裝 Vercel CLI
npm i -g vercel

# 部署
vercel
```

---

## 方法二：Netlify 部署

### 步驟 1: 準備專案
```bash
npm run build
```

### 步驟 2: 部署到 Netlify
1. 前往 [Netlify](https://netlify.com) 註冊帳號
2. 點擊 "New site from Git"
3. 連接 GitHub 並選擇專案
4. 設定建置命令：`npm run build`
5. 設定發布目錄：`build`
6. 點擊 "Deploy site"

---

## 方法三：GitHub Pages 部署

### 步驟 1: 修改 package.json
在 package.json 中新增：
```json
{
  "homepage": "https://您的用戶名.github.io/專案名稱",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

### 步驟 2: 安裝 gh-pages
```bash
npm install --save-dev gh-pages
```

### 步驟 3: 部署
```bash
npm run deploy
```

---

## 方法四：Firebase Hosting

### 步驟 1: 安裝 Firebase CLI
```bash
npm install -g firebase-tools
```

### 步驟 2: 初始化 Firebase
```bash
firebase login
firebase init hosting
```

### 步驟 3: 建置並部署
```bash
npm run build
firebase deploy
```

---

## 🔧 部署前檢查清單

- [ ] 專案可以正常建置 (`npm run build`)
- [ ] 所有測試通過 (`npm test`)
- [ ] 檢查 `public/index.html` 中的 meta 標籤
- [ ] 確認 `package.json` 中的 scripts 正確
- [ ] 檢查是否有環境變數需要設定

## 🌐 部署後檢查

1. 確認網站可以正常載入
2. 測試所有功能是否正常運作
3. 檢查 localStorage 功能
4. 測試響應式設計
5. 確認載入速度

## 📱 PWA 功能

此應用已包含基本的 PWA 功能：
- Web App Manifest
- 響應式設計
- 離線功能 (localStorage)

## 🆘 常見問題

### 建置失敗
- 檢查 Node.js 版本 (建議 16+)
- 清除 node_modules 並重新安裝
- 檢查 TypeScript 錯誤

### 路由問題
- 確保 SPA 路由設定正確
- 檢查 404 重定向設定

### 效能問題
- 使用生產建置 (`npm run build`)
- 啟用 gzip 壓縮
- 使用 CDN 