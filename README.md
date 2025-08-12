# 待辦事項管理應用

這是一個使用 React 和 TypeScript 實作的待辦事項管理應用。

## 功能特色

### 基本功能
- ✅ 顯示待辦事項列表
- ✅ 新增待辦事項
- ✅ 切換待辦事項完成狀態
- ✅ 刪除待辦事項
- ✅ 篩選顯示（全部、已完成、未完成）
- ✅ 基本的 CSS 樣式

### 進階功能
- ✅ 使用 localStorage 儲存待辦事項，讓資料在頁面刷新後依然存在
- ✅ 新增編輯待辦事項功能

### 測試
- ✅ 撰寫完整的單元測試（使用 Jest 和 React Testing Library）

## 技術棧

- React 18.2.0
- TypeScript 4.9.5
- React Testing Library
- Jest
- CSS3 (響應式設計)

## 安裝與執行

1. 安裝依賴：
```bash
npm install
```

2. 啟動開發伺服器：
```bash
npm start
```

3. 執行測試：
```bash
npm test
```

4. 建置生產版本：
```bash
npm run build
```

## 專案結構

```
src/
├── components/
│   ├── TodoApp.tsx          # 主要應用組件
│   ├── TodoApp.css          # 組件樣式
│   └── __tests__/
│       └── TodoApp.test.tsx # 單元測試
├── types/
│   └── todo.ts              # TypeScript 類型定義
├── index.tsx                # 應用入口
├── index.css                # 全域樣式
└── setupTests.ts            # 測試設定
```

## 使用說明

1. **新增待辦事項**：在輸入框中輸入內容，按 Enter 鍵或點擊「新增」按鈕
2. **完成待辦事項**：點擊待辦事項前的 checkbox
3. **編輯待辦事項**：點擊「編輯」按鈕，修改內容後點擊「儲存」
4. **刪除待辦事項**：點擊「刪除」按鈕
5. **篩選顯示**：使用篩選按鈕查看不同狀態的待辦事項

## 設計特色

- **響應式設計**：支援桌面和行動裝置
- **現代化 UI**：使用漸層色彩和陰影效果
- **使用者體驗**：支援鍵盤操作（Enter 鍵）
- **資料持久化**：使用 localStorage 儲存資料
- **完整測試**：涵蓋所有主要功能的單元測試

## 測試覆蓋率

測試涵蓋以下功能：
- 新增待辦事項
- 切換完成狀態
- 刪除待辦事項
- 篩選功能
- 編輯待辦事項
- localStorage 功能 