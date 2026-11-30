# 日文天國 JLPT N5→N1

手機也好用的日文學習網站：單字卡、文法、練習測驗、聽力題、五十音描紅。

**線上使用：** https://bigjasonbigbig.github.io/jlpt-ladder/
（iPhone 用 Safari 開啟 →「分享」→「加入主畫面」，可離線使用）

## 功能
- N5–N1 單字 8,000+、文法 360+，★ 標示考試重點，重點單字附例句
- 單字卡（間隔複習）、分組練習、只練不熟
- 測驗：看日文選中文、中翻日、漢字讀音、例句填空、文法填空、聽音選單字／中文、錯題本
- 五十音表與描紅練習（筆順示範、自動評分）
- 男聲／女聲朗讀（使用裝置內建日文語音）
- 離線可用（Service Worker）

## 檔案
- `index.html`：網站本體
- `data/`：單字 `v*.json`、文法 `g*.json`、筆順 `kana.json`
- `sw.js`：離線快取，更新網站時請修改裡面的 `VERSION`

## 資料來源
- 單字表參考 Jonathan Waller 的 JLPT 詞彙表（tanos.co.uk）與 open-anki-jlpt-decks，中文釋義為本站編寫
- 五十音筆順：KanjiVG（Ulrich Apel，CC BY-SA 3.0）
- 描紅字形：Klee One（Fontworks，SIL Open Font License 1.1）
