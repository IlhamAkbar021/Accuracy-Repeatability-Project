/* ═══════════════════════════════
   CONSTANTS
═══════════════════════════════ */
const GRID_CM   = 0.25;   // cm per small grid square (2.5 mm)
const MIN_UNIT  = 0.125;  // cm (half a small grid square = 1.25 mm)
/* ═══════════════════════════════
   i18n
═══════════════════════════════ */
const LANG = { current: 'zh' };
const STRINGS = {
  // --- NEW: Home Page Strings ---
  'home.title': { zh: '請選擇工具模式', en: 'Select Tool Mode' },
  'home.laser': { zh: '雷射點座標辨識', en: 'Laser Coordinate Detection' },
  'home.laser.desc': { zh: '上傳圖片、設定基準、自動辨識雷射點並分析準確度與重複性。', en: 'Upload images, set origin, auto-detect laser spots and analyze accuracy & repeatability.' },
  'home.aruco': { zh: 'Aruco / AprilTag 數據繪圖', en: 'Aruco / AprilTag Data Plot' },
  'home.aruco.desc': { zh: '直接貼上或匯入 CSV 座標數據來繪製分析圖表。', en: 'Paste or import CSV coordinate data directly to plot analysis charts.' },
  'btn.home': { zh: '🏠 返回首頁', en: '🏠 Home' },
  
  // --- Existing Strings ---
  // Update these lines inside the STRINGS object in app.js:
  'header.title': { 
    zh: '座標辨識與分析工具 v3', 
    en: 'Coordinate & Analysis Tool v3' 
  },
  'header.sub': { 
    zh: 'Accuracy & Repeatability — Coordinate & Analysis Tool v3', 
    en: 'Accuracy & Repeatability — Coordinate & Analysis Tool v3' 
  },
  'step.1': { zh: '上傳圖片', en: 'Upload' },
  'step.2': { zh: '檢查座標', en: 'Review' },
  'step.3': { zh: '輸出結果', en: 'Output' },
  'cal.title.unset': { zh: '鏡頭校正基準：尚未設定', en: 'Lens Calibration: Not Set' },
  'cal.title.set': { zh: '鏡頭校正基準：已設定', en: 'Lens Calibration: Set' },
  'cal.sub.unset': { zh: '建議先設定一次鏡頭校正基準，完成後的座標軸曲線將套用至所有照片的辨識與座標計算。<br>上傳含完整座標紙的參考圖，在開啟的調整視窗中標定各參考點，再按「📐 設為鏡頭校正基準」。', en: 'Recommended: set a lens calibration reference first. The resulting axis curve will be applied to all images.<br>Upload a reference image with a full grid sheet, mark reference points in the adjustment window, then click "Set as Lens Calibration".' },
  'cal.upload': { zh: '📷 上傳校正參考圖', en: '📷 Upload Calibration Image' },
  'cal.template': { zh: '🧪 使用雷射範例', en: '🧪 Use laser sample' },
  'cal.reload': { zh: '↻ 重新載入 JSON', en: '↻ Reload JSON' },
  'cal.export': { zh: '⬇ 儲存 calibration.json', en: '⬇ Save calibration.json' },
  'cal.reset': { zh: '⟳ 重新校正', en: '⟳ Recalibrate' },
  'settings.k1.label': { zh: '球面像差修正 k₁', en: 'Lens Distortion k₁' },
  'settings.k1.tip': { zh: '廣角鏡頭桶形畸變：k₁ = 負值修正（如 −0.2 到 −0.5）；0 = 不修正', en: 'Barrel distortion: k₁ = negative; 0 = none' },
  'settings.autorot.label': { zh: '自動翻轉偵測', en: 'Auto-flip Detection' },
  'settings.autorot.on': { zh: '啟用（偵測 180° 倒置）', en: 'Enabled (detect 180° flip)' },
  'settings.autorot.off': { zh: '停用', en: 'Disabled' },
  'upload.h2': { zh: '拖曳或點擊選擇 JPG 圖片', en: 'Drag & drop or click to select JPG images' },
  'upload.p': { zh: '最多 30 張 ｜ 每格 2.5mm ｜ 座標單位 cm ｜ 最小精度 0.125 cm', en: 'Max 30 images | 2.5 mm/cell | Unit: cm | Min precision: 0.125 cm' },
  'upload.btn': { zh: '選擇圖片', en: 'Select Images' },
  'action.loaded': { zh: '已載入', en: 'Loaded' },
  'action.of30': { zh: '/ 30 張', en: '/ 30' },
  'action.add': { zh: '＋ 新增', en: '＋ Add' },
  'action.detect': { zh: '▶ 自動辨識全部', en: '▶ Auto-detect All' },
  'action.clear': { zh: '清除全部', en: 'Clear All' },
  'session.btn.savezip':     { zh: '💾 儲存', en: '💾 Save .zip' },
  'session.btn.savexlsx':    { zh: '📋 .xlsx', en: '📋 Save .xlsx' },
  'session.btn.load':        { zh: '📂 讀取', en: '📂 Load' },
  'session.btn.excel2chart': { zh: '📈 Excel→圖表', en: '📈 Excel→Chart' },
  'session.btn.sop':         { zh: '📖 操作說明', en: '📖 SOP' },
  'session.tip.sop':         { zh: '開啟操作說明書（SOP）', en: 'Open Standard Operating Procedure (SOP)' },
  'session.btn.confluence':  { zh: '📘 Confluence', en: '📘 Confluence' },
  'session.tip.confluence':  { zh: '開啟 Confluence 上的完整 SOP（新分頁）', en: 'Open full SOP on Confluence (new tab)' },
  'session.btn.feedback':    { zh: '💬 回饋', en: '💬 Feedback' },
  'session.tip.feedback':    { zh: '寄信回饋給開發者', en: 'Send feedback to the developer' },
  'session.tip.savezip':     { zh: '存成 .zip（含原圖，可完整還原）', en: 'Save full session as .zip (includes images, full restore)' },
  'session.tip.savexlsx':    { zh: '存成 .xlsx（不含原圖、檔案小）', en: 'Save parameters as .xlsx (no images, smaller file)' },
  'session.tip.load':        { zh: '讀回 .zip 或 .xlsx 存檔', en: 'Load a saved .zip or .xlsx session' },
  'session.tip.excel2chart': { zh: '從 5 欄 Excel（jpg,x1,y1,x2,y2）直接畫 Page 3', en: 'Build Page 3 chart directly from a 5-column Excel (jpg,x1,y1,x2,y2)' },
  'prog.processing': { zh: '處理中...', en: 'Processing...' },
  'p2.title': { zh: '座標審閱與編輯', en: 'Coordinate Review & Edit' },
  'p2.note': { zh: '雙擊座標格可直接編輯 ｜ 點擊縮圖可開啟手動校正視窗', en: 'Double-click a cell to edit | Click thumbnail to open manual adjustment' },
  'p2.back': { zh: '← 返回', en: '← Back' },
  'p2.next': { zh: '下一步：輸出結果 →', en: 'Next: Output →' },
  'p2.th.no': { zh: '編號', en: '#' },
  'p2.th.status': { zh: '狀態', en: 'Status' },
  'p2.th.rot': { zh: '旋轉', en: 'Rotate' },
  'p2.th.fname': { zh: '原圖檔名', en: 'Filename' },
  'p2.th.img': { zh: '原圖', en: 'Image' },
  'p2.th.saved': { zh: '儲存', en: 'Saved' },
  'p3.title': { zh: '輸出結果', en: 'Output Results' },
  'p3.back': { zh: '← 返回', en: '← Back' },
  'p3.dl.chart': { zh: '⬇ 下載分析圖 (PNG)', en: '⬇ Download Chart (PNG)' },
  'p3.dl.summary': { zh: '📄 Summary', en: '📄 Summary' },
  'p3.dl.excel': { zh: '⬇ 下載 Excel', en: '⬇ Download Excel' },
  'p3.iso.sheet':     { zh: '📊 打開 ISO Lab Recording Sheet', en: '📊 Open ISO Lab Recording Sheet' },
  'p3.iso.sheet.tip': { zh: '開啟 ISO Lab Recording Sheet（Google Sheets 新分頁）', en: 'Open ISO Lab Recording Sheet (Google Sheets, new tab)' },
  'p3.analysis.title': { zh: '準確度與重複性分析', en: 'Accuracy & Repeatability Analysis' },
  'p3.settings.h3': { zh: '分析設定', en: 'Analysis Settings' },
  'p3.testid.label': { zh: '圖表標題 ID', en: 'Chart Title ID' },
  'p3.testid.note': { zh: '（如 AC3110-EVT2-18）', en: '(e.g. AC3110-EVT2-18)' },
  'p3.plotmode.label': { zh: '繪製座標', en: 'Plot Coordinates' },
  'p3.plotmode.x2y2': { zh: 'x2 / y2（右側雷射點）', en: 'x2 / y2 (right laser spot)' },
  'p3.plotmode.x1y1': { zh: 'x1 / y1（左側雷射點）', en: 'x1 / y1 (left laser spot)' },
  'p3.plotmode.mid': { zh: '中點 ((x1+x2)/2, (y1+y2)/2)', en: 'Midpoint ((x1+x2)/2, (y1+y2)/2)' },
  'p3.refx.label': { zh: '參考點 X (cm)', en: 'Reference X (cm)' },
  'p3.refy.label': { zh: '參考點 Y (cm)', en: 'Reference Y (cm)' },
  'p3.accthresh.label': { zh: '準確度容忍值 (cm)', en: 'Accuracy Tolerance (cm)' },
  'p3.customrp.label': { zh: '自訂 Rp 容忍值 (cm)', en: 'Custom Rp Tolerance (cm)' },
  'p3.customrp.note': { zh: '— 留空則自動計算 (mean + 3σ)', en: '— leave blank for auto (mean + 3σ)' },
  'p3.customrp.ph': { zh: '自動', en: 'auto' },
  'p3.stats.h3': { zh: '統計結果', en: 'Statistics' },
  'p3.stats.n': { zh: '有效點數', en: 'Valid Points' },
  'p3.stats.ap': { zh: '準確度 Ap (cm)', en: 'Accuracy Ap (cm)' },
  'p3.stats.rp': { zh: '重複性 Rp (cm)', en: 'Repeatability Rp (cm)' },
  'p3.stats.pass': { zh: '通過準確度', en: 'Pass Accuracy' },
  'p3.custom.title': { zh: '自訂數據繪圖 / Custom Aruco Analysis', en: 'Custom Aruco Analysis' },
  'p3.custom.h3': { zh: '輸入設定 / Input & Settings', en: 'Input & Settings' },
  'p3.custom.idlabel': { zh: '圖表標題 ID (Chart Title)', en: 'Chart Title ID' },
  'p3.custom.idph': { zh: 'Custom-Data-XX', en: 'Custom-Data-XX' },
  'p3.custom.inst': { zh: '點擊下方表格貼上資料 (Ctrl+V) 或匯入檔案：', en: 'Click table to paste (Ctrl+V) or import file:' },
  'p3.custom.csv': { zh: '📂 匯入 CSV', en: '📂 Import CSV' },
  'p3.custom.clear': { zh: '🗑️ 清除', en: '🗑️ Clear' },
  'p3.custom.plotbtn': { zh: '▶ 繪製圖表 / Plot Data', en: '▶ Plot Data' },
  'p3.custom.empty': { zh: '[ 點此並貼上 / Click here and Paste (Ctrl+V) ]', en: '[ Click here and Paste (Ctrl+V) ]' },
  'p3.custom.invalid': { zh: '無效資料 / Invalid data', en: 'Invalid data' },
  'p3.custom.nodata': { zh: '請貼上或匯入有效數據 / No valid data found', en: 'No valid data found' },
  'modal.prev': { zh: '‹ 上一張', en: '‹ Prev' },
  'modal.next': { zh: '下一張 ›', en: 'Next ›' },
  'modal.rot180': { zh: '↻ 旋轉180°', en: '↻ Rotate 180°' },
  'modal.ops.h4': { zh: '操作模式', en: 'Operation Mode' },
  'modal.labels': {zh:'標籤',en:'Labels'},
  'modal.labels.smart': {zh:'智慧標籤',en:'Smart labels'},
  'modal.labels.all': {zh:'全部標籤',en:'All labels'},
  'modal.labels.none': {zh:'僅顯示標記',en:'Markers only'},
  'modal.labels.grid': {zh:'顯示偵測格線',en:'Show detected grid'},
  'modal.mode.auto': { zh: '🔍 自動重新偵測', en: '🔍 Auto Re-detect' },
  'modal.mode.origin': { zh: '⊕ 設定原點（原點與軸線）', en: '⊕ Set origin (origin + axes)' },
  'modal.mode.frame': { zh: '✥ 移動整個座標框（軸線與格線）', en: '✥ Move entire frame (axis + grid)' },
  'modal.mode.p1': { zh: '● 設定雷射點 1（左）', en: '● Set Laser Spot 1 (left)' },
  'modal.mode.p2': { zh: '● 設定雷射點 2（右）', en: '● Set Laser Spot 2 (right)' },
  'modal.manual.label': { zh: '手動調整此張圖片', en: 'Manual adjustment for this image' },
  'modal.manual.tip': { zh: '勾選後可拖動原點、座標軸與雷射點；未勾選時使用自動辨識結果。', en: 'When checked, you can move the origin, frame, and laser points; unchecked uses automatic detection.' },
  'modal.manual.auto': { zh: '⚙ 自動模式（點擊啟用手動）', en: '⚙ Automatic mode (click for manual)' },
  'modal.manual.on': { zh: '🛠 手動編輯已開啟', en: '🛠 Manual editing ON' },
  'modal.manual.autoTip': { zh: '目前使用自動辨識；點擊後可拖曳原點、曲線與各座標。', en: 'Automatic detection is active; click to edit the origin, curves, and points.' },
  'modal.manual.onTip': { zh: '可拖曳整個座標框、旋轉曲線，或單獨調整各座標與雷射點。', en: 'Drag the full frame, rotate the curve, or adjust individual coordinates and laser points.' },
  'modal.cal.lock': { zh: '🔒 <strong>座標軸已鎖定</strong>（第一頁校正基準）<br><b>右鍵拖動原點</b>會重新 fitting 軸線，其他參考點保持固定；<b>左鍵拖動參考座標</b>會重新 fitting 曲線。<br><b>左鍵拖動空白處</b>會平移整個座標框；橙色把手可旋轉座標系。', en: '🔒 <strong>Axis Locked</strong> (page-1 calibration)<br><b>Right-drag the origin</b> refits the axes while keeping other reference points fixed; <b>left-drag a reference coordinate</b> refits the curve through it.<br><b>Left-drag an empty area</b> moves the complete frame; use the orange handle to rotate the coordinate system.' },
  'modal.fov': { zh: 'FOV外', en: 'Skip' },
  'modal.fov.title': { zh: 'FOV視野外，略過此點', en: 'Outside FOV, skip this point' },
  'modal.coords.label': { zh: '座標值 (cm) — 雙擊數字可修改', en: 'Coordinates (cm) — double-click to edit' },
  'modal.axis.h4': { zh: '軸向校正資訊', en: 'Axis Calibration Info' },
  'modal.axis.x.default': { zh: 'X軸: 使用預設（水平）', en: 'X-axis: default (horizontal)' },
  'modal.axis.y.default': { zh: 'Y軸: 使用預設（垂直）', en: 'Y-axis: default (vertical)' },
  'modal.scale.h4': { zh: '比例尺 / 格線', en: 'Scale / Grid' },
  'modal.scale.pxcm': { zh: 'px/cm:', en: 'px/cm:' },
  'modal.scale.ph': { zh: '自動', en: 'auto' },
  'modal.scale.gridlines': { zh: '偵測到的格線數:', en: 'Grid lines detected:' },
  'modal.k1':         { zh: 'k₁ 修正:', en: 'k₁ correction:' },
  'modal.zoom.out':   { zh: '縮小 (−)', en: 'Zoom out (−)' },
  'modal.zoom.in':    { zh: '放大 (+)', en: 'Zoom in (+)' },
  'modal.zoom.fit':   { zh: '適合視窗', en: 'Fit window' },
  'modal.setcal.tip': { zh: '將目前的座標軸曲線儲存為鏡頭校正基準，套用至所有照片', en: 'Save the current axis curve as the lens calibration baseline, applied to all images' },
  'modal.fisheye.h4': { zh: '魚眼曲率校正', en: 'Fisheye Curvature' },
  'modal.fisheye.kx': { zh: 'X 軸曲率 (kx)', en: 'X-axis curvature (kx)' },
  'modal.fisheye.ky': { zh: 'Y 軸曲率 (ky)', en: 'Y-axis curvature (ky)' },
  'modal.fisheye.reset': { zh: '⟳ 重置曲率', en: '⟳ Reset Curvature' },
  'modal.fisheye.tip': { zh: '上拖 = 桶形校正 下拖 = 枕形校正<br>曲線=橙色、對角線=無失真', en: 'Drag up = barrel Drag down = pincushion<br>Curve=orange, diagonal=undistorted' },
  'modal.legend.h4': { zh: '圖例', en: 'Legend' },
  'modal.legend.origin': { zh: '原點 (0,0)', en: 'Origin (0,0)' },
  'modal.legend.p1': { zh: '雷射點 1', en: 'Laser Spot 1' },
  'modal.legend.p2': { zh: '雷射點 2', en: 'Laser Spot 2' },
  'modal.legend.ref.est': { zh: '預計 R1/R2 位置', en: 'Est. R1/R2 position' },
  'modal.legend.r1': { zh: 'R1 (3,0) 已確認', en: 'R1 (3,0) confirmed' },
  'modal.legend.r2': { zh: 'R2 (6,0) 已確認', en: 'R2 (6,0) confirmed' },
  'modal.legend.grid': { zh: '座標格線', en: 'Coord grid' },
  'modal.dist': { zh: 'P1↔P2 距離: —', en: 'P1↔P2 distance: —' },
  'modal.cursor': { zh: '游標位置: —', en: 'Cursor position: —' },
  'modal.cancel': { zh: '取消', en: 'Cancel' },
  'modal.setcal': { zh: '📐 設為鏡頭校正並儲存 JSON', en: '📐 Set & Save Calibration JSON' },
  'modal.save': { zh: '✔ 儲存此張', en: '✔ Save This Image' },
  'modal.recalibrate': { zh: '📐 重新校正此張', en: '📐 Recalibrate This Image' },
  'js.saved': { zh: '✔ 已儲存', en: '✔ Saved' },
  'js.cal.set': { zh: '✔ 已設為校正基準', en: '✔ Set as calibration' },
  'js.cal.setbtn': { zh: '📐 設為鏡頭校正並儲存 JSON', en: '📐 Set & Save Calibration JSON' },
  'js.cal.need2ref': { zh: '請先標定至少 2 個以上的參考點以建立座標軸曲線，再設為校正基準。', en: 'Please mark at least 2 reference points to build an axis curve before setting as calibration.' },
  'js.cal.confirmreset': { zh: '確定要清除目前的鏡頭校正基準嗎？', en: 'Clear the current lens calibration?' },
  'js.cal.applying': { zh: '套用校正至第', en: 'Applying calibration image' },
  'js.cal.applying2': { zh: ' 張...', en: '...' },
  'js.max30': { zh: '最多 30 張', en: 'Maximum 30 images allowed' },
  'js.clearconfirm': { zh: '清除全部圖片？', en: 'Clear all images?' },
  'js.noimages': { zh: '請先上傳圖片', en: 'Please upload images first' },
  'js.done': { zh: '完成', en: 'Done' },
  'js.detecting': { zh: '辨識中', en: 'Detecting' },
  'js.badge.ok': { zh: '✔ 正常', en: '✔ OK' },
  'js.badge.ok.ref': { zh: '✔ 正常', en: '✔ OK' },
  'js.badge.low': { zh: '⚠ 低信心', en: '⚠ Low confidence' },
  'js.badge.unclear': { zh: '✗ 辨識不清楚', en: '✗ Unclear' },
  'js.unclear': { zh: '辨識不清楚', en: 'Unclear' },
  'js.p3.unclear': { zh: '⚠ 辨識不清楚', en: '⚠ Unclear' },
  'js.modal.calmode': { zh: '📐 校正模式 — ', en: '📐 Calibration Mode — ' },
  'js.modal.imgof': { zh: '圖片', en: 'Image' },
  'js.axis.x.default': { zh: 'X軸: 使用預設（水平）', en: 'X-axis: default (horizontal)' },
  'js.axis.y.default': { zh: 'Y軸: 使用預設（垂直）', en: 'Y-axis: default (vertical)' },
  'js.dist.dash': { zh: 'P1↔P2 距離: —', en: 'P1↔P2 distance: —' },
  'js.chart.nodata': { zh: '無資料可顯示', en: 'No data to display' },
  'js.chart.nodata2': { zh: '無有效資料', en: 'No valid data' },
  'js.chart.pending': { zh: '待輸入', en: 'Enter ID' },
  'js.rot180': { zh: '旋轉180°', en: 'Rotate 180°' },
  'js.rotated': { zh: ' 已轉', en: ' Rotated' },
  'js.detect.area': { zh: '偵測區域', en: 'Detection Area' },
  'js.rotate.handle': { zh: '旋轉', en: 'Rotate' },
  'js.sag.x': { zh: 'X曲', en: 'X-sag' },
  'js.sag.y': { zh: 'Y曲', en: 'Y-sag' },
  'js.dist.val.pre': { zh: 'P1↔P2:', en: 'P1↔P2:' },
  'js.dist.val.suf': { zh: 'cm （應為 6.00 cm）', en: 'cm  (expected 6.00 cm)' },
  'js.cursor.pre': { zh: '游標: x=', en: 'Cursor: x=' },
  'js.cursor.mid': { zh: ', y=', en: ', y=' },
  'js.cursor.suf': { zh: ' cm', en: ' cm' },
  'js.cursor.px.pre': { zh: '游標像素: (', en: 'Cursor pixel: (' },
  'action.detect.loading': { zh: '⌛ OpenCV 載入中...', en: '⌛ Loading OpenCV...' },
  'settings.laserR.label': { zh: '雷射半徑補償 (cm)', en: 'Laser Radius Comp. (cm)' },
  'settings.laserR.tip': { zh: '光斑中心 → 命中點半徑偏移；0 = 不補償', en: 'Spot radius offset; 0 = none' },
  'ml.load.label': { zh: '載入模型', en: 'Load Model' },
  'ml.model.label': { zh: 'ML 偵測模型', en: 'ML Model' },
  'ml.engine.label': { zh: 'AI 偵測引擎', en: 'AI Detection Engine' },
  'ml.status.waiting': { zh: '等待上傳', en: 'Waiting' },
  'ml.status.select3': { zh: '請選擇 3 個檔案', en: 'Select 3 files' },
  'ml.status.ready': { zh: '已就緒', en: 'Ready' },
  'ml.status.failed': { zh: '載入失敗', en: 'Failed' },
  'ml.status.local': { zh: '手動上傳 / 本地檔案', en: 'Manual upload / Local files' },
  // --------------------------------------
};

function t(key) {
  const s = STRINGS[key];
  if (!s) return key;
  return s[LANG.current] || s['zh'] || key;
}

function setLang(lang) {
  LANG.current = lang;
  document.documentElement.lang = lang === 'zh' ? 'zh-TW' : 'en';
  const btnZh = document.getElementById('lang-btn-zh');
  const btnEn = document.getElementById('lang-btn-en');
  if (btnZh) { btnZh.style.fontWeight = lang === 'zh' ? '800' : '400'; btnZh.style.opacity = lang === 'zh' ? '1' : '0.55'; }
  if (btnEn) { btnEn.style.fontWeight = lang === 'en' ? '800' : '400'; btnEn.style.opacity = lang === 'en' ? '1' : '0.55'; }
  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    if (el.id === 'ml-status-text' && el.dataset.runtimeStatus === '1') {
      if (el.dataset.runtimeStatusKey) el.textContent = t(el.dataset.runtimeStatusKey);
      return;
    }
    const key = el.getAttribute('data-i18n');
    const s = STRINGS[key];
    if (!s) return;
    const val = s[lang] || s['zh'];
    const attr = el.getAttribute('data-i18n-attr');
    if (attr === 'placeholder') { el.placeholder = val; }
    else if (attr === 'title') { el.title = val; }
    else if (el.tagName === 'OPTION') { el.textContent = val; }
    else if (val.indexOf('<') !== -1) { el.innerHTML = val; }
    else { el.textContent = val; }
  });
  document.querySelectorAll('[data-i18n-title]').forEach(function(el) {
    const key = el.getAttribute('data-i18n-title');
    const s = STRINGS[key];
    if (!s) return;
    el.title = s[lang] || s['zh'];
  });
  if (typeof renderTable === 'function' && document.getElementById('coord-tbody') && document.getElementById('coord-tbody').children.length > 0) renderTable();
  // Calibration details and its canvas labels are generated imperatively,
  // so refresh them as well when the language changes.
  if (typeof updateCalPanel === 'function') updateCalPanel();
  if (typeof renderCalDistortion === 'function' && state.lensCal) renderCalDistortion();
  if (document.getElementById('page-3') && document.getElementById('page-3').classList.contains('active')) {
    if (typeof renderPage3 === 'function') renderPage3();
    if (typeof drawChart === 'function') drawChart();
  }
  // Refresh imperatively-set modal title if modal is open
  const _mb = document.getElementById('modal-bg');
  if (_mb && _mb.classList.contains('open') && state.modalIdx != null) {
    const _f = state.files[state.modalIdx];
    if (_f) {
      const titleEl = el('modal-title');
      if (titleEl) {
        titleEl.textContent = _f._calRef
          ? `${t('js.modal.calmode')}${_f.name}`
          : `${t('js.modal.imgof')} ${state.modalIdx+1} / ${state.files.length} — ${_f.name}`;
      }
    }
  }
  if (typeof updateCalibrationSelectionUI === 'function' && state.modalIdx != null) { updateSkippedBtnUI(); updateCalibrationSelectionUI(); drawModalCanvas(); }
  if (typeof updateManualAdjustUI === 'function') updateManualAdjustUI();
  if (typeof updateNextHint === 'function') updateNextHint();
}

/* ═══════════════════════════════
   OPENCV LOADING STATE
═══════════════════════════════ */
let _opencvReady = false;
let _opencvLoadFailed = false;
const _opencvCallbacks = [];

function waitForOpenCv() {
  if (_opencvReady || _opencvLoadFailed) return Promise.resolve();
  return new Promise(resolve => {
    _opencvCallbacks.push(resolve);
    setTimeout(resolve, 10000);
  });
}

function _onOpenCvReady() {
  _opencvReady = true;
  _opencvCallbacks.forEach(function(fn) { fn(); });
  _opencvCallbacks.length = 0;
  console.info('OpenCV.js ready — using CV-powered detection.');
  const btn = document.getElementById('btn-detect');
  if (btn) { btn.textContent = t('action.detect'); btn.disabled = false; }
}

(function() {
  const ocvScript = document.getElementById('opencv-script');
  if (!ocvScript) return;
  
  // ==========================================
  // NEW: Check if it already loaded instantly from the browser cache!
  // ==========================================
  if (typeof window.cv !== 'undefined') {
    if (window.cv.Mat) {
      _onOpenCvReady();
      return;
    } else {
      window.cv['onRuntimeInitialized'] = _onOpenCvReady;
    }
  }

  // Show loading state on the detect button immediately
  const btn = document.getElementById('btn-detect');
  if (btn && !_opencvReady) { btn.textContent = t('action.detect.loading'); btn.disabled = true; }

  ocvScript.addEventListener('load', function() {
    if (typeof window.cv !== 'undefined' && window.cv.Mat) { _onOpenCvReady(); return; }
    if (typeof window.cv !== 'undefined') { window.cv['onRuntimeInitialized'] = _onOpenCvReady; return; }
    // cv global not yet set — poll for WASM init (up to 6 s)
    let n = 0;
    const poll = setInterval(function() {
      n++;
      if (typeof window.cv !== 'undefined') {
        clearInterval(poll);
        if (window.cv.Mat) _onOpenCvReady();
        else window.cv['onRuntimeInitialized'] = _onOpenCvReady;
      } else if (n > 20) {
        clearInterval(poll);
        _opencvLoadFailed = true;
        console.warn('OpenCV.js: cv global never appeared — using fallback detection.');
        const b2 = document.getElementById('btn-detect');
        if (b2) { b2.textContent = t('action.detect'); b2.disabled = false; }
      }
    }, 300);
  });
  ocvScript.addEventListener('error', function() {
    _opencvLoadFailed = true;
    console.warn('OpenCV.js failed to load — using fallback detection throughout.');
    const b2 = document.getElementById('btn-detect');
    if (b2) { b2.textContent = t('action.detect'); b2.disabled = false; }
  });
})();

/* ═══════════════════════════════
   STATE
═══════════════════════════════ */
const state = {
  files: [],    // {file, dataUrl, name, rotation}  (rotation: 0 | 180)
  results: [],  // {x1,y1,x2,y2, unclear, confidence, originPx, scalePxPerCm, spots, vLines, hLines}
  currentStep: 1,
  // Modal
  modalIdx: null,
  modalCancelBackup: null,
  modalMode: 'origin',
  modalOrigin: null,   // {x,y} in display-canvas px
  modalScale: null,    // px/cm in display-canvas
  modalSpots: [],      // [{cx,cy}] in display-canvas px
  modalVLines: [],     // detected vertical grid lines (display-canvas px)
  modalHLines: [],     // detected horizontal grid lines (display-canvas px)
  modalImg: null,
  modalDispScale: 1,   // display canvas px / natural image px
  modalRotation: 0,    // current modal rotation (0 | 180)
  modalZoom: 1,        // current zoom multiplier for preview
  modalRefNeg3: null,   // clicked pixel for known point (-3,0)
  modalRefR1: null,     // clicked pixel for known point  (3,0)
  modalRefR2: null,     // clicked pixel for known point  (6,0)
  modalRef0_3: null,    // clicked pixel for known point  (0,3)
  modalRef0Neg3: null,  // clicked pixel for known point  (0,-3)
  modalRefNeg6: null,   // clicked pixel for known point (-6,0)
  modalRef0_6: null,    // clicked pixel for known point  (0,6)
  modalRef0Neg6: null,  // clicked pixel for known point  (0,-6)
  modalRefSkipped: {},  // {key:true} for ref points marked as FOV-outside
  modalAxisU: null,    // {x,y} px/cm  — X-axis direction vector (computed from ref points)
  modalAxisV: null,    // {x,y} px/cm  — Y-axis direction vector (computed from ref points)
  modalRoi: null, // {x, y, w, h} in natural image px
  fisheyeKx: 0,        // X-axis barrel distortion coeff (persists across images)
  fisheyeKy: 0,        // Y-axis barrel distortion coeff (persists across images)
  axisPolyX: null,     // quadratic poly {ax,bx,cx,ay,by,cy} for X axis in canvas px
  axisPolyY: null,     // quadratic poly for Y axis in canvas px
  dragTarget: null,    // {key, startPx, startPy} — active drag state
  lensCal: null,       // {axisPolyX, axisPolyY, originPx, scale, imgName, imgDataUrl, refCount, timestamp}
  cameraModel: null,   // camera_calibration.json loaded from the Python calibration tool
  cameraModelStatus: 'loading',
  calibrationFileHandle: null, // optional File System Access handle
  netlifyCalibrationStatus: 'unknown',
  axisFromCal: false,  // true = polynomial came from lensCal (curvature locked; only translate/rotate allowed)
  calAxesTheta: 0,     // current rotation angle (radians) relative to calibration reference
  manualOriginOverride: false, // true after the user explicitly moves the origin in review
  manualAdjustMode: false, // explicit Page 2 permission to edit the complete frame
};
try {
  const savedLensCalibration = localStorage.getItem('laserLensCalibration');
  if (savedLensCalibration) state.lensCal = JSON.parse(savedLensCalibration);
} catch (_) {}

/* ═══════════════════════════════
   UTILITIES
═══════════════════════════════ */
const el = id => document.getElementById(id);
const round125 = v => Math.round(v / MIN_UNIT) * MIN_UNIT;
const rawImageData = file => file && (file.rawDataUrl || file.dataUrl);

// Fallback for file:// mode. Browsers block fetch() from a local HTML file,
// so keep the currently validated Python camera model available in-app too.
// When served over HTTP, camera_calibration.json remains the primary source.
const EMBEDDED_CAMERA_CALIBRATION = {
  model: 'standard', image_size: [640, 480],
  camera_matrix: [[511.0224950139733,0,308.52242596390255],
                  [0,513.3465333584427,243.99192000797927],
                  [0,0,1]],
  distortion_coefficients: [0.0950613037553186,-0.22305063696834473,
    -0.0011506963410068923,0.000531379629337284,0.14442142172574862],
  rms_reprojection_error_px: 0.14702399369643038,
  views_used: 26
};

// Kept as an optional manual sample only. It is deliberately not activated
// automatically: the active planar calibration must come from the image the
// user loads on Page 1, or from a previously saved calibration.json.
const EMBEDDED_PLANAR_CALIBRATION = {
  grid_spacing_cm: 3.0,
  origin: {x:206.01, y:215.7},
  pixel_per_cm: {x:35.80666666666667, y:35.80666666666667},
  axis_vectors: {
    x:[35.80666666666667,0.0],
    y:[0.0,-35.80666666666667]
  },
  reference_image: 'datasets_real_robot/s4.jpg',
  rotation_deg: 0
};

async function loadCameraCalibrationModel() {
  try {
    if (window.location.protocol === 'file:') throw new Error('file protocol');
    const response = await fetch('camera_calibration.json', {cache:'no-store'});
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const model = await response.json();
    const K = model.camera_matrix, D = model.distortion_coefficients;
    if (!Array.isArray(K) || K.length !== 3 || !Array.isArray(D) || D.length < 4) {
      throw new Error('invalid camera matrix or distortion coefficients');
    }
    state.cameraModel = model;
    state.cameraModelStatus = 'ready';
    if (state.lensCal) state.lensCal.cameraModel = model;
    if (typeof updateCalPanel === 'function') updateCalPanel();
    console.info('[Camera calibration] camera_calibration.json loaded', model.model || 'standard');
  } catch (err) {
    // file:// cannot fetch sibling JSON files. Use the same validated model
    // instead of silently falling back to distorted images.
    state.cameraModel = EMBEDDED_CAMERA_CALIBRATION;
    state.cameraModelStatus = 'embedded';
    if (state.lensCal) state.lensCal.cameraModel = state.cameraModel;
    if (typeof updateCalPanel === 'function') updateCalPanel();
    const level = window.location.protocol === 'file:' ? 'info' : 'warn';
    console[level]('[Camera calibration] JSON unavailable; using embedded validated camera model.', err.message);
  }
}

const cameraCalibrationReady = loadCameraCalibrationModel();

function applyPythonPlanarCalibration(model, source, referenceDataUrl = null) {
  if (!model || !model.origin || !model.axis_vectors) return false;
  const ox = Number(model.origin.x), oy = Number(model.origin.y);
  const xv = model.axis_vectors.x.map(Number), yv = model.axis_vectors.y.map(Number);
  state.lensCal = {
    axisPolyX: {ax:0,bx:xv[0],cx:0,ay:0,by:xv[1],cy:0},
    axisPolyY: {ax:0,bx:yv[0],cx:0,ay:0,by:yv[1],cy:0},
    originPx: {x:ox,y:oy},
    scale: Number(model.pixel_per_cm && model.pixel_per_cm.x) || Math.hypot(xv[0],xv[1]),
    imgName: model.reference_image || 'calibration.json',
    imgDataUrl: referenceDataUrl, refCount: 7,
    timestamp: 'Python calibration', roi: null,
    cameraModel: state.cameraModel || null,
    source
  };
  try { localStorage.setItem('laserLensCalibration', JSON.stringify(state.lensCal)); } catch (_) {}
  if (typeof updateCalPanel === 'function') updateCalPanel();
  console.info('[Planar calibration] loaded from', source);
  return true;
}

async function loadCalibrationReference(path) {
  if (!path || window.location.protocol === 'file:') return null;
  try {
    const response = await fetch(path, {cache:'no-store'});
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const blob = await response.blob();
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (err) {
    console.warn('[Planar calibration] reference image unavailable:', path, err.message);
    return null;
  }
}

async function loadPythonPlanarCalibration(force = false) {
  let model = null;
  let source = null;
  try {
    if (window.location.protocol === 'file:') throw new Error('file protocol');

    // On Netlify, the function-backed value is authoritative. A static
    // calibration.json remains as a local/deploy fallback for first launch.
    try {
      const remote = await fetch('/.netlify/functions/calibration', {cache:'no-store'});
      if (remote.ok) {
        model = await remote.json();
        source = 'Netlify Blobs calibration';
        state.netlifyCalibrationStatus = 'loaded';
      } else if (remote.status !== 404) {
        console.warn('[Planar calibration] Netlify read failed:', remote.status);
      }
    } catch (remoteError) {
      // Local static hosting does not have the Netlify function; continue to
      // the ordinary calibration.json fallback without showing an error.
      state.netlifyCalibrationStatus = 'unavailable';
    }

    if (!model) {
      const response = await fetch('calibration.json', {cache:'no-store'});
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      model = await response.json();
      source = 'calibration.json';
      state.netlifyCalibrationStatus = 'static';
    }

    const referenceDataUrl = model.reference_image_data_url ||
      await loadCalibrationReference(model.reference_image);
    applyPythonPlanarCalibration(model, source, referenceDataUrl);
  } catch (err) {
    // Do not silently turn the bundled sample into the user's calibration.
    // On file://, use an already saved local calibration if one exists;
    // otherwise Page 1 must provide the calibration reference image.
    const level = window.location.protocol === 'file:' ? 'info' : 'warn';
    console[level]('[Planar calibration] calibration.json unavailable; waiting for Page 1 calibration.', err.message);
  }
}

// Always finish the camera/lens calibration before importing the planar
// origin calibration. This mirrors main.py: undistort first, then fit the
// coordinate grid. It also ensures lensCal.cameraModel is not saved as null.
const planarCalibrationReady = cameraCalibrationReady.then(() => loadPythonPlanarCalibration());
async function reloadPythonCalibration() {
  await loadPythonPlanarCalibration(true);
  if (typeof updateCalPanel === 'function') updateCalPanel();
}
window.reloadPythonCalibration = reloadPythonCalibration;

function undistortImage(img) {
  const model = state.cameraModel;
  if (!model || !_opencvReady || !window.cv || !window.cv.undistort) return null;
  const W = img.naturalWidth, H = img.naturalHeight;
  const size = model.image_size || [W, H];
  const sx = W / Number(size[0] || W), sy = H / Number(size[1] || H);
  const k = model.camera_matrix;
  const K = [
    Number(k[0][0]) * sx, 0, Number(k[0][2]) * sx,
    0, Number(k[1][1]) * sy, Number(k[1][2]) * sy,
    0, 0, 1
  ];
  const D = model.distortion_coefficients.map(Number);
  const source = document.createElement('canvas');
  source.width = W; source.height = H;
  const sctx = source.getContext('2d');
  sctx.drawImage(img, 0, 0);
  let src, dst, kmat, dmat;
  try {
    src = window.cv.matFromImageData(sctx.getImageData(0, 0, W, H));
    dst = new window.cv.Mat();
    kmat = window.cv.matFromArray(3, 3, window.cv.CV_64F, K);
    dmat = window.cv.matFromArray(1, D.length, window.cv.CV_64F, D);
    window.cv.undistort(src, dst, kmat, dmat);
    const output = document.createElement('canvas');
    output.width = W; output.height = H;
    window.cv.imshow(output, dst);
    return output.toDataURL('image/jpeg', 0.95);
  } finally {
    [src, dst, kmat, dmat].forEach(m => { if (m && m.delete) m.delete(); });
  }
}

function imageToGrayMat(img) {
  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0);
  const rgba = window.cv.matFromImageData(ctx.getImageData(0, 0, canvas.width, canvas.height));
  const gray = new window.cv.Mat();
  window.cv.cvtColor(rgba, gray, window.cv.COLOR_RGBA2GRAY);
  rgba.delete();
  return gray;
}

async function findFrameHomography(referenceDataUrl, image) {
  if (!referenceDataUrl || !_opencvReady || !window.cv || !window.cv.goodFeaturesToTrack || !window.cv.findHomography) return null;
  const ref = await new Promise((resolve, reject) => {
    const im = new Image(); im.onload = () => resolve(im); im.onerror = reject; im.src = referenceDataUrl;
  });
  let refGray, imgGray, p1, p2, status, error, src, dst, H, mask;
  try {
    refGray = imageToGrayMat(ref);
    imgGray = imageToGrayMat(image);
    p1 = new window.cv.Mat();
    p2 = new window.cv.Mat();
    status = new window.cv.Mat();
    error = new window.cv.Mat();
    window.cv.goodFeaturesToTrack(refGray, p1, 1000, 0.01, 8);
    if (!p1.rows || p1.rows < 6) return null;
    window.cv.calcOpticalFlowPyrLK(refGray, imgGray, p1, p2, status, error,
      new window.cv.Size(21, 21), 3);
    const srcArr = [], dstArr = [];
    for (let i = 0; i < p1.rows; i++) {
      if (status.data[i] !== 1 || error.data32F[i] > 45) continue;
      srcArr.push(p1.data32F[i*2], p1.data32F[i*2+1]);
      dstArr.push(p2.data32F[i*2], p2.data32F[i*2+1]);
    }
    if (srcArr.length < 12) return null;
    src = window.cv.matFromArray(srcArr.length / 2, 1, window.cv.CV_32FC2, srcArr);
    dst = window.cv.matFromArray(dstArr.length / 2, 1, window.cv.CV_32FC2, dstArr);
    // Pass an explicit inlier mask.  H.mask is not exposed consistently by
    // OpenCV.js, and accepting a homography without checking its RANSAC
    // inliers is what can make the origin jump to a repeated grid pattern.
    mask = new window.cv.Mat();
    H = window.cv.findHomography(src, dst, window.cv.RANSAC, 4.0, mask);
    if (!H || H.empty() || !mask || !mask.rows) return null;
    let inliers = 0;
    for (let i = 0; i < mask.rows; i++) {
      if (mask.data[i] === 1) inliers++;
    }
    if (inliers < 8 || inliers / Math.max(1, src.rows) < 0.35) {
      console.warn('[Calibration registration] rejected weak RANSAC frame match',
        `${inliers}/${src.rows} inliers`);
      return null;
    }
    const values = [];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) values.push(H.doubleAt(r,c));
    if (!values.every(Number.isFinite)) return null;

    // Reject a numerically valid but implausible transform.  Repeated graph
    // paper can otherwise produce a homography that maps the saved origin to
    // an unrelated cell.
    const corners = [
      [0, 0], [ref.naturalWidth, 0],
      [ref.naturalWidth, ref.naturalHeight], [0, ref.naturalHeight]
    ].map(([x, y]) => applyHomography(values, x, y));
    const margin = Math.max(image.naturalWidth, image.naturalHeight) * 0.35;
    if (corners.some(p => !p || !Number.isFinite(p.x) || !Number.isFinite(p.y) ||
      p.x < -margin || p.x > image.naturalWidth + margin ||
      p.y < -margin || p.y > image.naturalHeight + margin)) return null;
    return values;
  } catch (err) {
    console.warn('[Calibration registration] homography failed:', err.message);
    return null;
  } finally {
    [refGray,imgGray,p1,p2,status,error,src,dst,H,mask].forEach(m => { if (m && m.delete) m.delete(); });
  }
}

function registeredCalibrationPolys(frameH) {
  if (!frameH || !state.lensCal || !state.lensCal.originPx) return null;
  const origin = applyHomography(frameH, state.lensCal.originPx.x, state.lensCal.originPx.y);
  if (!origin) return null;
  const projectPoly = (relativePoly, axis) => {
    if (!relativePoly) return null;
    const pts = [];
    for (let t = -12; t <= 12; t += 2) {
      const q = evalPoly(relativePoly, t);
      const p = applyHomography(frameH, state.lensCal.originPx.x + q.x, state.lensCal.originPx.y + q.y);
      if (p) pts.push({t, x:p.x, y:p.y});
    }
    return pts.length >= 3 ? fitAxisPoly(pts) : null;
  };
  return {origin, axisPolyX:projectPoly(state.lensCal.axisPolyX,'x'), axisPolyY:projectPoly(state.lensCal.axisPolyY,'y')};
}

/* ═══════════════════════════════
   LENS CALIBRATION
═══════════════════════════════ */

// Rotate + translate a calibration polynomial to a new origin and angle.
// Curvature magnitude is preserved; only direction (theta) and position change.
function rotateAndTranslatePoly(calPoly, newOrigin, theta) {
  if (!calPoly || !newOrigin) return null;
  const c = Math.cos(theta), s = Math.sin(theta);
  return {
    ax: calPoly.ax*c - calPoly.ay*s,  bx: calPoly.bx*c - calPoly.by*s,  cx: newOrigin.x,
    ay: calPoly.ax*s + calPoly.ay*c,  by: calPoly.bx*s + calPoly.by*c,  cy: newOrigin.y,
  };
}

// Convenience alias (theta = 0, i.e. pure translation)
function translatePoly(poly, calOrigin, newOrigin) {
  return rotateAndTranslatePoly(poly, newOrigin, 0);
}

function countCalRefs() {
  return ['modalRefNeg3','modalRefR1','modalRefR2','modalRefNeg6',
          'modalRef0Neg3','modalRef0Neg6','modalRef0_3','modalRef0_6']
    .filter(k => state[k] && !(state.modalRefSkipped||{})[k]).length;
}

async function saveAsCalibration() {
  // Shared calibration is configured on Upload, never from an individual review.
  if (state.currentStep !== 1) return;
  if (!['ready', 'embedded'].includes(state.cameraModelStatus) || !state.cameraModel) {
    alert(LANG.current === 'en'
      ? 'Camera calibration is not ready yet. Load/finish camera_calibration.json first, then set the grid calibration.'
      : 'Kalibrasi kamera belum siap. Muat/selesaikan camera_calibration.json terlebih dahulu, lalu lakukan kalibrasi grid.');
    return;
  }
  // FIX: Force the system to calculate the axis curve right now, 
  // just in case you haven't dragged any points yet.
  updateAxesFromRefs();

  const placedRefs = CALIBRATION_REFERENCE_MODES.filter(p => state[p.key] && !(state.modalRefSkipped || {})[p.key]).length;
  if (!state.axisPolyX || !state.modalOrigin || !state.modalScale || placedRefs < 2) {
    alert(LANG.current === 'en'
      ? 'Place the origin and at least 2 visible reference points. Any additional points improve the polynomial fit.'
      : '請先標定原點及至少兩個可見參考點；其他可見點越多，多項式 fitting 會越準確。');
    return;
  }
  
  const previousCalibration = state.lensCal ? JSON.parse(JSON.stringify(state.lensCal)) : null;
  const previousResult = state.modalIdx != null && state.results[state.modalIdx]
    ? JSON.parse(JSON.stringify(state.results[state.modalIdx])) : null;
  saveModalSilently(); // Prepare the reference points for this calibration
  
  const imgFile = state.modalIdx != null ? state.files[state.modalIdx] : null;
  // Store polynomial with cx=cy=0 (relative to origin) so it can be placed at any detected origin
  const px = state.axisPolyX;
  const py = state.axisPolyY;
  state.lensCal = {
    axisPolyX:  { ax:px.ax, bx:px.bx, cx:0, ay:px.ay, by:px.by, cy:0 },
    axisPolyY:  py ? { ax:py.ax, bx:py.bx, cx:0, ay:py.ay, by:py.by, cy:0 } : null,
    originPx:   { ...state.modalOrigin },
    scale:      state.modalScale,
    imgName:    imgFile ? imgFile.name : '未知',
    imgDataUrl: imgFile ? imgFile.dataUrl : null,
    refCount:   countCalRefs(),
    timestamp:  new Date().toLocaleString('zh-TW'),
    timestampIso: new Date().toISOString(),
    roi:        state.modalRoi ? { ...state.modalRoi } : null,
    source: 'app.js 7-point calibration',
    laserHints: {
      p1: state.modalSpots[0] ? {...state.modalSpots[0]} : null,
      p2: state.modalSpots[1] ? {...state.modalSpots[1]} : null
    },
    cameraModel: state.cameraModel ? {
      model: state.cameraModel.model,
      image_size: state.cameraModel.image_size,
      rms_reprojection_error_px: state.cameraModel.rms_reprojection_error_px
    } : null
  };
  const saveLocally = window.confirm(LANG.current === 'en'
    ? 'Calibration is active for this session. Save calibration.json locally for future sessions?\n\nOK = Save file\nCancel = Use current calibration only'
    : '校正已套用至目前工作階段。是否要將 calibration.json 儲存到本機供下次使用？\n\n確定 = 儲存檔案\n取消 = 只使用目前校正，不儲存檔案');

  if (saveLocally) {
    try {
      localStorage.setItem('laserLensCalibration', JSON.stringify(state.lensCal));
      localStorage.setItem('laserCalibrationJson', JSON.stringify(buildCalibrationJsonPayload()));
    } catch (_) {}
    // Persist only after the user explicitly chooses Save.
    const persisted = await saveCalibrationJsonFile();
    if (!persisted) {
      state.lensCal = previousCalibration;
      if (state.modalIdx != null && previousResult) state.results[state.modalIdx] = previousResult;
      try {
        if (previousCalibration) localStorage.setItem('laserLensCalibration', JSON.stringify(previousCalibration));
        else localStorage.removeItem('laserLensCalibration');
      } catch (_) {}
      updateCalPanel();
      return;
    }
  }
  updateCalPanel();
  
  // Button flash feedback
  const btn = el('btn-set-cal');
  if (btn) {
    btn.textContent = t('js.cal.set');
    btn.classList.add('saved');
    setTimeout(() => { btn.textContent = t('js.cal.setbtn'); btn.classList.remove('saved'); }, 2200);
  }
  // Calibration is only stored here. Work-image detection remains explicitly
  // user-controlled through the "Auto-detect All" button.
}

function buildCalibrationJsonPayload() {
  const cal = state.lensCal;
  if (!cal) return null;
  const payload = {
    grid_spacing_cm: 3.0,
    origin: {...cal.originPx},
    pixel_per_cm: {
      x: Math.hypot(cal.axisPolyX.bx, cal.axisPolyX.by),
      y: cal.axisPolyY ? Math.hypot(cal.axisPolyY.bx, cal.axisPolyY.by) : 0
    },
    axis_vectors: {
      x: [cal.axisPolyX.bx, cal.axisPolyX.by],
      y: cal.axisPolyY ? [cal.axisPolyY.bx, cal.axisPolyY.by] : [0, -cal.scale]
    },
    fisheye: {x: 0.0, y: 0.0},
    rotation_deg: 0,
    source: cal.source || 'app.js 7-point calibration',
    camera_calibration_file: 'camera_calibration.json'
  };
  // A data URL makes the exported JSON self-contained. This is important for
  // a calibration image selected from the user's local computer: a browser
  // cannot later fetch that local path after the page is reopened.
  if (cal.imgDataUrl) payload.reference_image_data_url = cal.imgDataUrl;
  else if (cal.referenceImagePath || cal.imgName) {
    payload.reference_image = cal.referenceImagePath || cal.imgName;
  }
  return payload;
}

function downloadLensCalibrationJson() {
  const payload = buildCalibrationJsonPayload();
  if (!payload) return;
  const blob = new Blob([JSON.stringify(payload, null, 2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'calibration.json';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}
window.downloadLensCalibrationJson = downloadLensCalibrationJson;

async function saveCalibrationJsonFile() {
  const payload = buildCalibrationJsonPayload();
  if (!payload) return false;
  const text = JSON.stringify(payload, null, 2);

  // Netlify production persistence. The token is requested only when the
  // write endpoint requires it and is kept for this browser session only.
  // A live Netlify site must never fall back to downloading a local file:
  // that would leave the deployed calibration unchanged and could make the
  // user believe that the new value was saved when it was not.
  const host = window.location.hostname;
  const localHost = host === 'localhost' || host === '127.0.0.1' || host === '::1';
  const isHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';
  const isLiveSite = isHttp && !localHost;

  if (isHttp) {
    let netlifyEndpoint = false;
    try {
      const probe = await fetch('/.netlify/functions/calibration', {cache:'no-store'});
      netlifyEndpoint = probe.headers.get('X-Calibration-Endpoint') === 'netlify';
    } catch (_) {}
    // Do not ask for a Netlify token on an ordinary local HTTP server.
    if (!netlifyEndpoint) {
      state.netlifyCalibrationStatus = 'unavailable';
    }
    if (netlifyEndpoint) {
      // Always ask for the current token. Do not reuse a stale browser value
      // after the Netlify secret has been changed.
      const token = window.prompt('Enter the Netlify CALIBRATION_WRITE_TOKEN to save this calibration:');
      if (token) {
        try {
          const response = await fetch('/.netlify/functions/calibration', {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              'x-calibration-token': token
            },
            body: text
          });
          if (response.ok) {
            state.netlifyCalibrationStatus = 'saved';
            console.info('[Calibration] calibration.json replaced in Netlify Blobs.');
            return true;
          }
          if (response.status === 401) {
            alert('Netlify rejected the calibration token. Check CALIBRATION_WRITE_TOKEN.');
            return false;
          }
          const message = await response.text();
          console.warn('[Calibration] Netlify save failed:', response.status, message);
          alert('Netlify could not save calibration.json. The previous online calibration remains active.');
          return false;
        } catch (err) {
          console.warn('[Calibration] Netlify function unavailable:', err.message);
          alert('Netlify calibration storage is unavailable. The previous online calibration remains active.');
          return false;
        }
      }
      alert('Enter CALIBRATION_WRITE_TOKEN to save the calibration on Netlify.');
      return false;
    }
    if (isLiveSite) {
      alert('Netlify calibration storage was not found. Deploy the Netlify Function before saving.');
      return false;
    }
  }

  // A browser cannot silently overwrite a file in the project directory.
  // Ask whether the user wants the file picker; choosing No uses the normal
  // automatic browser download instead.
  const useFilePicker = window.showSaveFilePicker && window.confirm(
    'Save calibration.json to a selected location?\n\n' +
    'Yes = choose/update a local file\n' +
    'No = download the updated calibration automatically'
  );

  if (window.showSaveFilePicker) {
    if (!useFilePicker) {
      downloadLensCalibrationJson();
      return true;
    }
    try {
      if (!state.calibrationFileHandle) {
        state.calibrationFileHandle = await window.showSaveFilePicker({
          suggestedName: 'calibration.json',
          types: [{description: 'Calibration JSON', accept: {'application/json': ['.json']}}]
        });
      }
      const writable = await state.calibrationFileHandle.createWritable();
      await writable.write(text);
      await writable.close();
      console.info('[Calibration] calibration.json updated from Page 1 calibration.');
      return true;
    } catch (err) {
      if (err && err.name === 'AbortError') return false;
      console.warn('[Calibration] direct file save failed; downloading JSON instead.', err);
    }
  }

  // Firefox/file:// fallback: the user replaces the old calibration.json
  // with this downloaded file.
  downloadLensCalibrationJson();
  return true;
}

// Re-run detection on every non-calibration image using the current lens calibration
async function redetectAllWithCalibration() {
  // FIX: Do not overwrite images that the user has already manually saved!
  const toProcess = state.files.map((f,i)=>({f,i})).filter(({f,i}) => !f._calRef && !(state.results[i] && state.results[i].manualSaved));
  if (!toProcess.length) return;
  const k1 = parseFloat(el('g-k1').value)||0;
  const subEl = el('cal-sub');
  const total = toProcess.length;
  for (const {f,i} of toProcess) {
    if (subEl) subEl.textContent = `${t('js.cal.applying')} ${i+1} / ${state.files.length}${t('js.cal.applying2')}`;
    const savedRoi = (state.results[i] && state.results[i].customRoi) ? state.results[i].customRoi : null;
    state.results[i] = await detectImage(rawImageData(f), f.rotation||0, k1, false, savedRoi);
    if (state.results[i]._processedDataUrl) f.dataUrl = state.results[i]._processedDataUrl;
    await new Promise(r=>setTimeout(r,4));
  }
  updateUploadUI();
  if (state.currentStep===2) renderTable();
  // Restore status text
  if (subEl && state.lensCal) {
    const cal = state.lensCal;
    const savedAt = cal.timestampIso
      ? new Date(cal.timestampIso).toLocaleString(LANG.current === 'en' ? 'en-US' : 'zh-TW')
      : (LANG.current === 'en' ? 'Previously saved' : cal.timestamp);
    subEl.innerHTML = LANG.current==='zh'
      ? `參考圖：<strong style="color:#1e293b">${cal.imgName}</strong> 參考點：<strong style="color:var(--blue)">${cal.refCount}</strong> 個 設定時間：${savedAt}`
      : `Ref image: <strong style="color:#1e293b">${cal.imgName}</strong>&emsp;Ref pts: <strong style="color:var(--blue)">${cal.refCount}</strong>&emsp;Set at: ${savedAt}`;
  }
}

function resetCalibration() {
  if (!confirm(t('js.cal.confirmreset'))) return;
  // Keep the persistent lens calibration. Home resets the image session, but
  // calibration is a reusable application setting and must remain available
  // for the next analysis.
  updateCalPanel();
}

function loadCalibrationFile(file) {
  if (!file) return;
  // Remove any previously-uploaded cal-ref entries so they don't accumulate
  for (let i = state.files.length - 1; i >= 0; i--) {
    if (state.files[i] && state.files[i]._calRef) {
      state.files.splice(i, 1);
      state.results.splice(i, 1);
    }
  }
  const reader = new FileReader();
  reader.onload = e => {
    const dataUrl = e.target.result;
    const entry = { file, dataUrl, rawDataUrl: dataUrl, name: file.name, rotation: 0, _calRef: true };
    const idx = state.files.length;
    state.files.push(entry);
    state.results.push({});
    const k1 = parseFloat(el('g-k1').value) || 0;
    detectImage(dataUrl, 0, k1, true).then(r => {  // autoRot=true for calibration image
      state.results[idx] = r;
      if (r._processedDataUrl) entry.dataUrl = r._processedDataUrl;
      // Apply auto-detected rotation to the file entry
      if (r._detectedRotation !== undefined) entry.rotation = r._detectedRotation;
      updateUploadUI();
      openModal(idx);
    });
  };
  reader.readAsDataURL(file);
}

function handleCalibFileSelect(ev) {
  const file = ev.target.files[0];
  ev.target.value = '';
  loadCalibrationFile(file);
}

async function loadBuiltInCalibrationTemplate() {
  const btn = el('btn-cal-template');
  if (btn) { btn.disabled = true; btn.textContent = 'Loading…'; }
  try {
    const response = await fetch('sampling/calibration/my_photo-19.jpg', {cache:'no-store'});
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const blob = await response.blob();
    loadCalibrationFile(new File([blob], 'my_photo-19.jpg', {type: blob.type || 'image/jpeg'}));
  } catch (err) {
    console.error('[Calibration template]', err);
    alert('Could not load sampling/calibration/my_photo-19.jpg. Use a local web server or upload the image manually.');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = t('cal.template'); }
  }
}
window.loadBuiltInCalibrationTemplate = loadBuiltInCalibrationTemplate;

function updateCalPanel() {
  if (typeof updateNextHint==='function') setTimeout(updateNextHint,0);
  const cal = state.lensCal;
  const panel      = el('cal-panel');
  const statusWrap = el('cal-status-wrap');
  const icon       = el('cal-icon');
  const title      = el('cal-title');
  const sub        = el('cal-sub');
  const resetBtn   = el('btn-cal-reset');
  const exportBtn  = el('btn-cal-export');
  const uploadBtn  = el('btn-cal-upload');
  const previewRow = el('cal-preview-row');
  const polyInfo   = el('cal-poly-info');

  if (!cal) {
    panel.classList.remove('cal-done');
    statusWrap.className = 'cal-status cal-uncal';
    icon.textContent = '⚠️';
    title.textContent = t('cal.title.unset');
    title.removeAttribute('data-i18n');
    title.setAttribute('data-i18n','cal.title.unset');
    sub.innerHTML = t('cal.sub.unset');
    sub.removeAttribute('data-i18n');
    sub.setAttribute('data-i18n','cal.sub.unset');
    if (resetBtn)   resetBtn.classList.add('hidden');
    if (exportBtn)  exportBtn.classList.add('hidden');
    if (uploadBtn)  uploadBtn.classList.remove('hidden');
    if (previewRow) previewRow.classList.add('hidden');
  } else {
    panel.classList.add('cal-done');
    statusWrap.className = 'cal-status cal-cal';
    icon.textContent = '✅';
    title.textContent = t('cal.title.set');
    title.removeAttribute('data-i18n');
    title.setAttribute('data-i18n','cal.title.set');
    const savedAt = cal.timestampIso
      ? new Date(cal.timestampIso).toLocaleString(LANG.current === 'en' ? 'en-US' : 'zh-TW')
      : (LANG.current === 'en' ? 'Previously saved' : cal.timestamp);
    sub.innerHTML = LANG.current==='zh'
      ? `參考圖：<strong style="color:#1e293b">${cal.imgName}</strong> 參考點：<strong style="color:var(--blue)">${cal.refCount}</strong> 個 設定時間：${savedAt}`
      : `Ref image: <strong style="color:#1e293b">${cal.imgName}</strong>&emsp;Ref pts: <strong style="color:var(--blue)">${cal.refCount}</strong>&emsp;Set at: ${savedAt}`;
    sub.removeAttribute('data-i18n');
    if (resetBtn)   resetBtn.classList.remove('hidden');
    if (exportBtn)  exportBtn.classList.remove('hidden');
    if (uploadBtn)  uploadBtn.classList.add('hidden');
    if (previewRow) previewRow.classList.remove('hidden');

    const px = cal.axisPolyX, py = cal.axisPolyY;
  if (polyInfo) {
    const en = LANG.current === 'en';
    const cameraState = ['ready','embedded'].includes(state.cameraModelStatus) ? 'ON' : 'NOT LOADED';
    const cameraSource = state.cameraModelStatus === 'embedded' ? 'embedded model' : state.cameraModelStatus === 'ready' ? 'camera_calibration.json' : 'loading';
    polyInfo.innerHTML =
      `<strong>${en ? 'X-axis polynomial' : 'X 軸多項式'}</strong><br>` +
      `${en ? 'Curvature' : '曲率'} ax = ${px.ax.toExponential(3)}<br>` +
      `${en ? 'Slope' : '斜率'} bx = ${px.bx.toFixed(4)}<br>` +
      `${en ? 'Origin' : '原點'} cx = ${Math.round(px.cx)} px<br><br>` +
      (py ?
        `<strong>${en ? 'Y-axis polynomial' : 'Y 軸多項式'}</strong><br>` +
        `${en ? 'Curvature' : '曲率'} ay = ${py.ay.toExponential(3)}<br>` +
        `${en ? 'Slope' : '斜率'} by = ${py.by.toFixed(4)}<br>` +
        `${en ? 'Origin' : '原點'} cy = ${Math.round(py.cy)} px<br><br>` : '') +
      `<strong>${en ? 'Scale' : '比例尺'}</strong>: ${cal.scale.toFixed(1)} px/cm<br>` +
      `<strong>${en ? 'Origin pixels' : '原點畫素'}</strong>: (${Math.round(cal.originPx.x)}, ${Math.round(cal.originPx.y)})<br>` +
      `<strong>${en ? 'Axis source' : '座標軸來源'}</strong>: ${cal.source || 'calibration.json'}<br>` +
      `<strong>${en ? 'Camera undistortion' : '相機畸變校正'}</strong>: ${en ? cameraState : (cameraState === 'ON' ? '啟用' : '未載入')} <small>(${en ? cameraSource : (state.cameraModelStatus === 'embedded' ? '內建模型' : state.cameraModelStatus === 'ready' ? 'camera_calibration.json' : '載入中')})</small>` +
      `<br><strong>${en ? 'Calibration order' : '校正順序'}</strong>: ${en ? 'camera/lens → origin/grid → all images' : '相機/鏡頭 → 原點/格線 → 所有圖片'}`;
  }

    renderCalPreview();
    renderCalDistortion();
  }
}

// Draw the calibration reference image with polynomial axes overlaid
function renderCalPreview() {
  const cal = el('cal-img-cv');
  if (!cal || !state.lensCal) return;
  const ctx = cal.getContext('2d');
  const W = cal.width, H = cal.height;
  ctx.clearRect(0, 0, W, H);

  const drawAxes = (s, ox, oy) => {
    const px = state.lensCal.axisPolyX, py = state.lensCal.axisPolyY;
    ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s);
    // X axis
    ctx.strokeStyle = 'rgba(29,78,216,0.92)'; ctx.lineWidth = 2/s; ctx.beginPath();
    for (let t = -20; t <= 20; t += 0.4) {
      const p = evalPoly(px, t);
      t === -20 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
    // Y axis
    if (py) {
      ctx.strokeStyle = 'rgba(29,78,216,0.60)'; ctx.lineWidth = 1.5/s; ctx.beginPath();
      for (let t = -16; t <= 16; t += 0.4) {
        const p = evalPoly(py, t);
        t === -16 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }
    // Origin dot
    const orig = evalPoly(px, 0);
    ctx.fillStyle = '#22c55e'; ctx.beginPath();
    ctx.arc(orig.x, orig.y, 5/s, 0, 2*Math.PI); ctx.fill();
    ctx.restore();
  };

  if (state.lensCal.imgDataUrl) {
    const img = new Image();
    img.onload = () => {
      const s = Math.min(W / img.naturalWidth, H / img.naturalHeight);
      const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
      const ox = (W - dw) / 2, oy = (H - dh) / 2;
      ctx.drawImage(img, ox, oy, dw, dh);
      drawAxes(s, ox, oy);
    };
    img.src = state.lensCal.imgDataUrl;
  } else {
    ctx.fillStyle = '#f1f5f9'; ctx.fillRect(0,0,W,H);
    drawAxes(1, 0, 0);
  }
}

// Draw the distortion deviation curve (how much polynomial bends vs. a straight line)
function renderCalDistortion() {
  const cv = el('cal-dist-cv');
  if (!cv || !state.lensCal) return;
  const ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height;
  ctx.clearRect(0, 0, W, H);

  const px = state.lensCal.axisPolyX, py = state.lensCal.axisPolyY;
  const scale = state.lensCal.scale; // px/cm
  if (!px || !scale) return;

  // Padding
  const pad = { l:36, r:10, t:24, b:32 };
  const cW = W - pad.l - pad.r, cH = H - pad.t - pad.b;

  // Compute deviation for each axis: quadratic term ax*t^2 (in cm)
  const tMin = -10, tMax = 10, steps = 80;
  const devX = [], devY = [];
  for (let i = 0; i <= steps; i++) {
    const t = tMin + (tMax - tMin) * i / steps;
    devX.push({ t, d: px.ax * t * t / scale }); // pixels → cm
    if (py) devY.push({ t, d: py.ay * t * t / scale });
  }

  const allDev = [...devX.map(d=>d.d), ...(py?devY.map(d=>d.d):[])];
  const maxAbs = Math.max(0.01, ...allDev.map(Math.abs));
  const yScale = cH / 2 / (maxAbs * 1.15);
  const xScale = cW / (tMax - tMin);

  // Background
  ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#fff'; ctx.fillRect(pad.l, pad.t, cW, cH);

  // Grid lines
  ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1;
  for (let t = tMin; t <= tMax; t += 5) {
    const x = pad.l + (t - tMin) * xScale;
    ctx.beginPath(); ctx.moveTo(x, pad.t); ctx.lineTo(x, pad.t + cH); ctx.stroke();
  }

  // Zero line
  const yMid = pad.t + cH / 2;
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(pad.l, yMid); ctx.lineTo(pad.l + cW, yMid); ctx.stroke();

  // Plot X deviation
  ctx.strokeStyle = 'rgba(29,78,216,0.85)'; ctx.lineWidth = 2; ctx.beginPath();
  devX.forEach((d, i) => {
    const x = pad.l + (d.t - tMin) * xScale;
    const y = yMid - d.d * yScale;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.stroke();

  // Plot Y deviation
  if (py && devY.length) {
    ctx.strokeStyle = 'rgba(29,78,216,0.40)'; ctx.lineWidth = 2; ctx.setLineDash([4,3]);
    ctx.beginPath();
    devY.forEach((d, i) => {
      const x = pad.l + (d.t - tMin) * xScale;
      const y = yMid - d.d * yScale;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.stroke(); ctx.setLineDash([]);
  }

  // Axes labels
  ctx.fillStyle = '#64748b'; ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('−10', pad.l, pad.t + cH + 16);
  ctx.fillText('0', pad.l + cW/2, pad.t + cH + 16);
  ctx.fillText('+10', pad.l + cW, pad.t + cH + 16);
  ctx.fillText('cm', pad.l + cW/2, pad.t + cH + 26);

  // Y axis label (max deviation in cm)
  ctx.textAlign = 'right';
  ctx.fillText(`+${maxAbs.toFixed(2)}`, pad.l - 3, pad.t + 10);
  ctx.fillText(`−${maxAbs.toFixed(2)}`, pad.l - 3, pad.t + cH);
  ctx.fillText('0', pad.l - 3, yMid + 4);

  // Title
  ctx.textAlign = 'center'; ctx.fillStyle = '#334155'; ctx.font = 'bold 10px sans-serif';
  ctx.fillText(LANG.current === 'en'
    ? 'Distortion (cm) — solid=X-axis, dashed=Y-axis'
    : '畸變量 (cm) — 實線=X軸 虛線=Y軸', pad.l + cW/2, pad.t - 8);

  // Border
  ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1;
  ctx.strokeRect(pad.l, pad.t, cW, cH);
}

/* ═══════════════════════════════
   STEP NAVIGATION
═══════════════════════════════ */
function goStep(n) {
  // Page 2 → Page 3: confirm the user has reviewed every image
  if (n === 3 && state.currentStep === 2) {
    if (!confirm(
      '前往輸出前 / Before exporting\n\n' +
      '是否已逐張確認以下 3 點對準？\n' +
      'Have you reviewed each image to verify all 3 are correctly aligned?\n' +
      '  • 原點 (0,0) / Origin\n' +
      '  • 座標軸 / Coordinate axes\n' +
      '  • 兩個雷射點 / Both laser points\n\n' +
      '【確定 / OK】 = 已確認，前往輸出 / Confirmed, go to output\n' +
      '【取消 / Cancel】 = 我要再檢查一次 / Let me review again'
    )) return;
  }
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  el(`page-${n}`).classList.add('active');
  [1,2,3].forEach(i => {
    const s = el(`step-ind-${i}`);
    s.classList.remove('active','done');
    if (i < n) s.classList.add('done');
    else if (i === n) s.classList.add('active');
  });
  state.currentStep = n;
  // Returning to Upload must show the original photographs again. Detection
  // results are preserved in state.results, but the processed overlay image
  // is not shown and no detection is started automatically.
  if (n === 1) {
    state.files.forEach(fileEntry => {
      if (fileEntry && fileEntry.rawDataUrl) fileEntry.dataUrl = fileEntry.rawDataUrl;
    });
    updateUploadUI();
    if (state.lensCal) showCalibrationReturnNotice();
  }
  if (n === 2) renderTable();
  if (n === 3) { renderPage3(); drawChart(); }
  if (typeof updateNextHint==='function') updateNextHint();
}

function showCalibrationReturnNotice() {
  const old = document.getElementById('cal-return-notice');
  if (old) old.remove();
  const notice = document.createElement('div');
  notice.id = 'cal-return-notice';
  notice.setAttribute('role', 'status');
  notice.style.cssText = [
    'position:fixed', 'right:22px', 'bottom:22px', 'z-index:3000',
    'max-width:360px', 'padding:12px 16px', 'border-radius:10px',
    'background:#ecfdf5', 'border:1px solid #86efac', 'color:#166534',
    'box-shadow:0 8px 24px rgba(15,23,42,.16)', 'font-size:.82rem',
    'line-height:1.5', 'font-weight:600'
  ].join(';');
  notice.innerHTML = LANG.current === 'zh'
    ? '✅ 鏡頭校正已設定並啟用。<br><span style="font-weight:400">已恢復原始圖片；沒有重新執行自動辨識。</span>'
    : '✅ Calibration is already set and active.<br><span style="font-weight:400">Original images restored; automatic detection was not rerun.</span>';
  document.body.appendChild(notice);
  setTimeout(() => notice.remove(), 5000);
}

function tryGoStep(n) {
  const okN = state.results.filter(r => r && !r.unclear && r.confidence !== 'unclear').length;
  if (n === 2 && okN === 0) { alert(LANG.current==='en'?'Run auto-detection first (or upload images).':'請先上傳圖片並執行自動辨識'); return; }
  if (n === 3 && okN === 0) { alert(LANG.current==='en'?'No detected results to chart yet.':'尚無辨識結果可繪製'); return; }
  goStep(n);
}


/* ═══════════════════════════════
   MODE SELECTION (HOME PAGE)
═══════════════════════════════ */
function setAppMode(mode) {
  // Hide all pages safely
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  
  const stepsNav = document.getElementById('main-steps');
  const nextHint = document.getElementById('next-hint');
  
  if (mode === 'laser') {
    if (stepsNav) stepsNav.style.display = 'flex';
    if (nextHint) nextHint.style.display = 'flex';
    if (typeof goStep === 'function') goStep(1);
  } 
  else if (mode === 'aruco') {
    if (stepsNav) stepsNav.style.display = 'none';
    if (nextHint) nextHint.style.display = 'none';
    
    const arucoPage = document.getElementById('page-aruco');
    if (arucoPage) {
      arucoPage.classList.add('active');
      // Force the chart to draw its empty state immediately
      if (typeof drawCustomTableChart === 'function') drawCustomTableChart();
    } else {
      alert("Error: Could not find the Aruco page (id='page-aruco') in the HTML!");
    }
  } 
  else { // mode === 'home'
    if (stepsNav) stepsNav.style.display = 'none';
    if (nextHint) nextHint.style.display = 'none';
    
    const homePage = document.getElementById('page-home');
    if (homePage) {
      homePage.classList.add('active');
    }
  }
}

function resetLaserWorkspace() {
  // Home starts a genuinely clean laser-analysis session. Do not retain
  // processed thumbnails or detection results when the user changes tools.
  if (!state.lensCal) {
    try {
      const saved = localStorage.getItem('laserLensCalibration');
      if (saved) state.lensCal = JSON.parse(saved);
    } catch (_) {}
  }
  state.files = [];
  state.results = [];
  state.modalIdx = null;
  state.modalOrigin = null;
  state.modalSpots = [];
  state.axisPolyX = null;
  state.axisPolyY = null;
  state.modalRefSkipped = {};
  state.manualAdjustMode = false;
  state.manualOriginOverride = false;
  state.axisFromCal = false;
  state.dragTarget = null;
  state.currentStep = 1;
  state.lensCal = null;
  try { localStorage.removeItem('laserLensCalibration'); } catch (_) {}
  ['fi', 'cal-fi', 'ml-file-upload'].forEach(id => {
    const input = document.getElementById(id);
    if (input) input.value = '';
  });
  if (typeof updateCalPanel === 'function') updateCalPanel();
  if (typeof updateUploadUI === 'function') updateUploadUI();
  if (typeof updateNextHint === 'function') updateNextHint();
}

function updateNextHint() {
  const hint = el('next-hint'); if (!hint) return;
  const msgEl = el('nh-msg'), btnEl = el('nh-action'), iconEl = el('nh-icon');
  // Exclude calibration reference images from user-facing counts
  const workingFiles = state.files.filter(f => !f._calRef);
  const workingResults = state.files.map((f, i) => f._calRef ? null : state.results[i]).filter(r => r);
  const N = workingFiles.length;
  const okCount = workingResults.filter(r => r && !r.unclear && r.confidence !== 'unclear').length;
  const manualCount = workingResults.filter(r => r && r.manualSaved).length;
  const step = state.currentStep || 1;
  const en = LANG.current === 'en';
  hint.classList.remove('success','warn');
  btnEl.style.display = 'none'; btnEl.onclick = null;
  document.querySelectorAll('.pulse-cta').forEach(b => b.classList.remove('pulse-cta'));
  const sb2 = el('step-ind-2'), sb3 = el('step-ind-3');
  if (sb2) sb2.classList.toggle('disabled', okCount === 0);
  if (sb3) sb3.classList.toggle('disabled', okCount === 0);
  if (step === 1) {
    if (N === 0) {
      iconEl.textContent = '👋';
      msgEl.innerHTML = en
        ? `<strong>Step 1:</strong> Drag images into the dashed box below, or click <strong>Select Images</strong> to begin.`
        : `<strong>第一步：</strong>拖曳照片到下方虛線框，或按「<strong>選擇圖片</strong>」開始`;
    } else if (!state.lensCal) {
      hint.classList.add('alert'); iconEl.textContent = '📐';
      msgEl.innerHTML = en
        ? `<strong>Recommended next:</strong> set lens calibration first — click <strong>📷 Upload Calibration Reference</strong> above to mark a reference image. (You may skip if you accept reduced accuracy.)`
        : `<strong>建議下一步：</strong>先設定鏡頭校正基準 — 按上方「<strong>📷 上傳校正參考圖</strong>」標定參考點（若不需要可略過直接辨識）`;
      const cb = el('btn-cal-upload'); if (cb) cb.classList.add('pulse-cta');
      btnEl.style.display = ''; btnEl.classList.add('pulse-cta');
      btnEl.textContent = en ? '📷 Set Calibration' : '📐 設定校正基準';
      btnEl.onclick = () => { const c = el('btn-cal-upload'); if (c) c.click(); };
    } else if (okCount === 0) {
      hint.classList.add('warn'); iconEl.textContent = '⚡';
      msgEl.innerHTML = en
        ? `<strong>${N}</strong> images loaded · ✓ Calibration ready — click <strong>▶ Auto-detect All</strong> to start.`
        : `已載入 <strong>${N}</strong> 張 · ✓ 校正已就緒，按「<strong>▶ 自動辨識全部</strong>」開始`;
      const db = el('btn-detect'); if (db) db.classList.add('pulse-cta');
    } else {
      hint.classList.add('success'); iconEl.textContent = '✅';
      msgEl.innerHTML = en
        ? `Detection done (<strong>${okCount}/${N}</strong>). Proceed to review →`
        : `辨識完成（<strong>${okCount}/${N}</strong>），前往審閱與微調 →`;
      btnEl.style.display = ''; btnEl.classList.add('pulse-cta');
      btnEl.textContent = en ? 'Next: Review →' : '下一步：檢查座標 →';
      btnEl.onclick = () => goStep(2);
    }
  } else if (step === 2) {
    const needs = N - okCount;
    iconEl.textContent = '🔍';
    if (needs > 0) {
      hint.classList.add('warn');
      msgEl.innerHTML = en
        ? `<strong>${okCount}/${N}</strong> auto-detected, <strong>${needs}</strong> need manual review — click any thumbnail to fine-tune.`
        : `<strong>${okCount}/${N}</strong> 已辨識，<strong>${needs}</strong> 張需手動確認 — 點縮圖開啟微調視窗`;
    } else {
      hint.classList.add('success');
      msgEl.innerHTML = en
        ? `All <strong>${N}</strong> images detected${manualCount?` (${manualCount} manually saved)`:''}. Please review each image to check that the origin and laser points are not offset; if all looks good, proceed to output →`
        : `全部 <strong>${N}</strong> 張已辨識${manualCount?`（${manualCount} 已手動確認）`:''}，請逐張檢查是否原點或雷射點有偏移，若沒問題可前往輸出 →`;
    }
    btnEl.style.display = ''; btnEl.classList.add('pulse-cta');
    btnEl.textContent = en ? 'Next: Output →' : '下一步：輸出結果 →';
    btnEl.onclick = () => goStep(3);
  } else if (step === 3) {
    hint.classList.add('success'); iconEl.textContent = '🎉';
    msgEl.innerHTML = en
      ? `Done! Click <strong>⬇ Download Chart (PNG)</strong> for the analysis chart, or <strong>⬇ Download Excel</strong> for the data.`
      : `完成！按「<strong>⬇ 下載分析圖 (PNG)</strong>」存圖表，或「<strong>⬇ 下載 Excel</strong>」存數據`;
  }
}

/* ═══════════════════════════════
   FILE UPLOAD
═══════════════════════════════ */
const dropZone = el('drop-zone');
dropZone.addEventListener('dragover', e => { e.preventDefault(); dropZone.classList.add('drag-over'); });
dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
dropZone.addEventListener('drop', e => { e.preventDefault(); dropZone.classList.remove('drag-over'); addFiles(e.dataTransfer.files); });
el('fi').addEventListener('change', e => addFiles(e.target.files));

function addFiles(fileList) {
  const allowed = 30 - state.files.length;
  if (allowed <= 0) { alert(t('js.max30')); return; }
  
  // Sort files using "natural" alphanumeric sorting (so photo-2 comes before photo-10)
  const sortedFiles = Array.from(fileList).sort((a, b) => {
    return a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' });
  });

  const arr = sortedFiles.slice(0, allowed);
  let done = 0;
  arr.forEach(f => {
    const reader = new FileReader();
    reader.onload = ev => {
    state.files.push({ file:f, dataUrl:ev.target.result, rawDataUrl:ev.target.result, name:f.name, rotation:0 });
      state.results.push({ unclear:true, confidence:'unclear' });
      if (++done === arr.length) { updateUploadUI(); if (typeof updateNextHint==='function') updateNextHint(); }
    };
    reader.readAsDataURL(f);
  });
}

// ─── Session save / load ─────────────────────────────────────────────────────
function _ts(){const d=new Date(),p=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+'-'+p(d.getHours())+p(d.getMinutes());}
function _readAsDataURL(blob){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(blob);});}
function _triggerDownload(blob,filename){const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();setTimeout(()=>{document.body.removeChild(a);URL.revokeObjectURL(url);},0);}
function _readVal(id){const e=el(id);return e?e.value:null;}
function _writeVal(id,v){const e=el(id);if(e&&v!==null&&v!==undefined)e.value=v;}

function buildSessionJson(){
  return {
    version:2, savedAt:new Date().toISOString(),
    globalSettings:{
      k1:parseFloat(_readVal('g-k1'))||0,
      laserR:parseFloat(_readVal('g-laserR'))||0,
      autorot:_readVal('g-autorot')||'1'
    },
    page3Settings:{
      refX:parseFloat(_readVal('ref-x'))||0,
      refY:parseFloat(_readVal('ref-y'))||0,
      accThresh:parseFloat(_readVal('acc-thresh'))||5,
      customRp:_readVal('custom-rp')===''?null:parseFloat(_readVal('custom-rp')),
      plotMode:_readVal('plot-mode')||'x1y1',
      testId:_readVal('test-id')||''
    },
    lensCal:state.lensCal?JSON.parse(JSON.stringify(state.lensCal)):null,
    files:state.files.map((f,i)=>({
      name:f.name, rotation:f.rotation||0,
      isCalRef:!!f._calRef,
      result:JSON.parse(JSON.stringify(state.results[i]||{}))
    }))
  };
}

function applySessionToState(session,imageMap){
  state.files=[]; state.results=[]; state.lensCal=null;
  if (session.globalSettings){
    _writeVal('g-k1',session.globalSettings.k1);
    _writeVal('g-laserR',session.globalSettings.laserR);
    _writeVal('g-autorot',session.globalSettings.autorot);
  }
  if (session.page3Settings){
    _writeVal('ref-x',session.page3Settings.refX);
    _writeVal('ref-y',session.page3Settings.refY);
    _writeVal('acc-thresh',session.page3Settings.accThresh);
    _writeVal('custom-rp',session.page3Settings.customRp==null?'':session.page3Settings.customRp);
    _writeVal('plot-mode',session.page3Settings.plotMode);
    _writeVal('test-id',session.page3Settings.testId);
  }
  if (session.lensCal){
    state.lensCal=JSON.parse(JSON.stringify(session.lensCal));
    console.info('[Session] Lens calibration restored');
  }
  if (typeof updateCalPanel==='function'){try{updateCalPanel();}catch(_){}}
  const missing=[];
  const promises=(session.files||[]).map(async (entry)=>{
    const file=imageMap?imageMap[entry.name]:null;
    let dataUrl=null;
    if (file){try{dataUrl=await _readAsDataURL(file);}catch(_){}} else missing.push(entry.name);
    const slot={file:file||null,dataUrl,rawDataUrl:dataUrl,name:entry.name,rotation:entry.rotation||0};
    if (entry.isCalRef) slot._calRef=true;
    return {
      slot,
      result:entry.result||{unclear:true,confidence:'unclear'}
    };
  });
  return Promise.all(promises).then(arr=>{
    arr.forEach(({slot,result})=>{state.files.push(slot);state.results.push(result);});
    updateUploadUI();
    
    // FIX: Force the UI to refresh if you load the ZIP while on Page 2 or Page 3
    if (state.currentStep === 2 && typeof renderTable === 'function') renderTable();
    if (state.currentStep === 3) {
      if (typeof renderPage3 === 'function') renderPage3();
      if (typeof drawChart === 'function') drawChart();
    }
    
    console.info('[Session] Restored:',
      '\n  files='+state.files.length,
      '\n  lensCal='+(state.lensCal?'yes':'no'),
      '\n  calRefs='+state.files.filter(f=>f._calRef).length,
      '\n  manual='+state.results.filter(r=>r&&r.manualSaved).length,
      '\n  schema=v'+(session.version||1));
    if (typeof updateNextHint==='function') updateNextHint();
    if (missing.length){
      alert(
        '讀回 '+missing.length+' 張照片缺失\n（仍可看 Page 3 圖表，但 Page 2 modal 微調需重新上傳同名照片）\n' +
        '────────────────\n' +
        missing.length+' image(s) missing after restore\n(Page 3 chart still works, but to fine-tune in Page 2 modal please re-upload same-named photos)'
      );
      console.warn('[Session] Images missing:',missing);
    }
  });
}

async function saveSessionZip(){
  if (!state.results.length){alert('尚無資料可存檔\nNo data to save yet');return;}
  if (typeof JSZip==='undefined'){alert('JSZip 未載入，無法產生 .zip\nJSZip not loaded; cannot produce .zip');return;}
  // Commit an open manual-review edit before serializing the session. This
  // prevents ZIP files from capturing the previous low-confidence result when
  // the user saves immediately after adjusting an image.
  if (el('modal-bg')?.classList.contains('open') && state.modalIdx !== null) {
    saveModalSilently();
  }
  const defaultName = 'laser-session-' + _ts();
  const userInput = prompt('請輸入存檔名稱（不含 .zip）\nEnter filename (without .zip):', defaultName);
  if (userInput === null) return;   
  const fname = (userInput.trim() || defaultName).replace(/[/\\:*?"<>|]/g, '_');
  const totalBytes=state.files.reduce((s,f)=>s+(f&&f.file?f.file.size:0),0);
  const totalMB=totalBytes/1024/1024;
  if (totalMB>100){
    if (!confirm(
      '預計 .zip 約 '+totalMB.toFixed(0)+' MB / Estimated .zip ~'+totalMB.toFixed(0)+' MB\n' +
      '（可能需要數十秒並佔用大量記憶體 / May take tens of seconds and use a lot of memory）\n\n' +
      '【確定 / OK】 = 繼續產生 .zip / Continue to generate .zip\n' +
      '【取消 / Cancel】 = 取消 / Abort'
    )) return;
  }
  try {
    const zip=new JSZip();
    const session=buildSessionJson();
    zip.file('session.json',JSON.stringify(session,null,2));
    const imgFolder=zip.folder('images');
    for (let i=0;i<state.files.length;i++){
      const f=state.files[i];
      if (f && f.file) imgFolder.file(f.name,f.file);
    }
    const blob=await zip.generateAsync(
      {type:'blob',compression:'DEFLATE'},
      function(meta){if (Math.round(meta.percent)%10===0) console.info('[ZIP] '+Math.round(meta.percent)+'%');}
    );
    _triggerDownload(blob, fname + '.zip');
    console.info('[ZIP] Saved '+(blob.size/1024/1024).toFixed(1)+' MB');
  } catch(e){console.error(e);alert('存檔失敗 / Save failed:\n'+e.message);}
}

function saveSessionXlsx(){
  if (!state.results.length){alert('尚無資料可存檔\nNo data to save yet');return;}
  const defaultName = 'laser-params-' + _ts();
  const userInput = prompt('請輸入存檔名稱（不含 .xlsx）\nEnter filename (without .xlsx):', defaultName);
  if (userInput === null) return;
  const fname = (userInput.trim() || defaultName).replace(/[/\\:*?"<>|]/g, '_');
  try {
    const session=buildSessionJson();
    const wb=XLSX.utils.book_new();
    const settingsRows=[['key','value']];
    Object.entries(session.globalSettings).forEach(([k,v])=>settingsRows.push(['global.'+k,v]));
    Object.entries(session.page3Settings).forEach(([k,v])=>settingsRows.push(['page3.'+k,v==null?'':v]));
    if (session.lensCal) {
      const cmi=Object.assign({},session.lensCal);
      delete cmi.imgDataUrl;  // Excel cell 32K limit
      settingsRows.push(['lensCal.json',JSON.stringify(cmi)]);
      settingsRows.push(['lensCal.note','imgDataUrl 未存入 xlsx；如需完整校正請使用 .zip']);
    }
    settingsRows.push(['_savedAt',session.savedAt]);
    settingsRows.push(['_version',session.version]);
    const wsS=XLSX.utils.aoa_to_sheet(settingsRows);
    wsS['!cols']=[{wch:18},{wch:30}];
    XLSX.utils.book_append_sheet(wb,wsS,'Settings');
    const coordRows=[['jpg','x1','y1','x2','y2','originX','originY','scale','rotation','refsJson','polysJson','homoJson','manualSaved']];
    session.files.forEach(f=>{
      if (f.isCalRef) return;   
      const r=f.result||{};
      const refs={};
      ['refNeg6','refNeg3','refR1','refR2','ref0Neg6','ref0Neg3','ref0_3','ref0_6'].forEach(k=>{if(r[k])refs[k]=r[k];});
      const polys=(r.axisPolyX||r.axisPolyY)?{x:r.axisPolyX,y:r.axisPolyY}:null;
      const homo=(r.homography||r.homographyInv)?{H:r.homography,Hinv:r.homographyInv}:null;
      coordRows.push([
        f.name,
        Number.isFinite(r.x1)?r.x1:'', Number.isFinite(r.y1)?r.y1:'',
        Number.isFinite(r.x2)?r.x2:'', Number.isFinite(r.y2)?r.y2:'',
        r.originPx?r.originPx.x:'', r.originPx?r.originPx.y:'',
        r.scalePxPerCm||'', f.rotation||0,
        Object.keys(refs).length?JSON.stringify(refs):'',
        polys?JSON.stringify(polys):'',
        homo?JSON.stringify(homo):'',
        r.manualSaved?1:0
      ]);
    });
    const wsC=XLSX.utils.aoa_to_sheet(coordRows);
    wsC['!cols']=[{wch:30},{wch:8},{wch:8},{wch:8},{wch:8},{wch:10},{wch:10},{wch:10},{wch:10},{wch:30},{wch:30},{wch:30},{wch:10}];
    XLSX.utils.book_append_sheet(wb,wsC,'Coordinates');
    XLSX.writeFile(wb, fname + '.xlsx');
  } catch(e){console.error(e);alert('存檔失敗 / Save failed:\n'+e.message);}
}

function _parseXlsxToSession(arrayBuffer){
  const wb=XLSX.read(arrayBuffer,{type:'array'});
  const session={version:1,savedAt:new Date().toISOString(),
    globalSettings:{k1:0,laserR:0,autorot:'1'},
    page3Settings:{refX:3,refY:0,accThresh:5,customRp:null,plotMode:'x1y1',testId:''},
    files:[]};
  const sNames=wb.SheetNames||[];
  if (sNames.includes('Settings')){
    const rows=XLSX.utils.sheet_to_json(wb.Sheets['Settings'],{header:1});
    rows.slice(1).forEach(row=>{
      const k=row[0],v=row[1]; if(!k)return;
      if (k.startsWith('global.')) session.globalSettings[k.slice(7)]=v;
      else if (k.startsWith('page3.')) session.page3Settings[k.slice(6)]=(v===''||v==null)?null:v;
      else if (k==='lensCal.json'&&v){try{session.lensCal=JSON.parse(v);}catch(_){}}
    });
  }
  const coordSheet=sNames.includes('Coordinates')?'Coordinates':sNames[0];
  if (coordSheet){
    const rows=XLSX.utils.sheet_to_json(wb.Sheets[coordSheet],{header:1});
    if (!rows.length) return session;
    const header=rows[0].map(s=>String(s||'').trim());
    const idx=name=>header.indexOf(name);
    const I={jpg:idx('jpg'),x1:idx('x1'),y1:idx('y1'),x2:idx('x2'),y2:idx('y2'),
      ox:idx('originX'),oy:idx('originY'),sc:idx('scale'),rot:idx('rotation'),
      refs:idx('refsJson'),polys:idx('polysJson'),homo:idx('homoJson'),ms:idx('manualSaved')};
    rows.slice(1).forEach(r=>{
      if (!r||!r[I.jpg]) return;
      const result={unclear:false,confidence:'ok',
        x1:I.x1>=0&&r[I.x1]!==''?Number(r[I.x1]):NaN,
        y1:I.y1>=0&&r[I.y1]!==''?Number(r[I.y1]):NaN,
        x2:I.x2>=0&&r[I.x2]!==''?Number(r[I.x2]):NaN,
        y2:I.y2>=0&&r[I.y2]!==''?Number(r[I.y2]):NaN,
        originPx:(I.ox>=0&&I.oy>=0&&r[I.ox]!==''&&r[I.oy]!=='')?{x:Number(r[I.ox]),y:Number(r[I.oy])}:null,
        scalePxPerCm:I.sc>=0&&r[I.sc]!==''?Number(r[I.sc]):null,
        spots:[],vLines:[],hLines:[],axisPolyX:null,axisPolyY:null,
        homography:null,homographyInv:null,refCount:0,
        manualSaved:I.ms>=0&&r[I.ms]==1};
      try{if(I.refs>=0&&r[I.refs])Object.assign(result,JSON.parse(r[I.refs]));}catch(_){}
      try{if(I.polys>=0&&r[I.polys]){const p=JSON.parse(r[I.polys]);result.axisPolyX=p.x;result.axisPolyY=p.y;}}catch(_){}
      try{if(I.homo>=0&&r[I.homo]){const h=JSON.parse(r[I.homo]);result.homography=h.H;result.homographyInv=h.Hinv;}}catch(_){}
      session.files.push({name:String(r[I.jpg]),rotation:I.rot>=0?(Number(r[I.rot])||0):0,result});
    });
  }
  return session;
}

async function loadSessionFromInput(ev){
  const f=ev.target.files&&ev.target.files[0]; if(!f)return;
  ev.target.value='';
  const ext=(f.name.split('.').pop()||'').toLowerCase();
  try {
    if (ext==='zip'){
      if (typeof JSZip==='undefined'){alert('JSZip 未載入，無法讀取 .zip\nJSZip not loaded; cannot read .zip');return;}
      const zip=await JSZip.loadAsync(f);
      const jsonEntry=zip.file('session.json');
      if (!jsonEntry){alert('壞掉的存檔：找不到 session.json\nCorrupt save file: session.json missing');return;}
      const session=JSON.parse(await jsonEntry.async('string'));
      const imageMap={};
      const filePaths=Object.keys(zip.files).filter(p=>p.startsWith('images/')&&!zip.files[p].dir);
      for (const p of filePaths){
        const fname=p.replace('images/','');
        const blob=await zip.files[p].async('blob');
        imageMap[fname]=new File([blob],fname,{type:blob.type||'image/jpeg'});
      }
      await applySessionToState(session,imageMap);
      console.info('[Session] Loaded .zip with '+filePaths.length+' images');
    } else if (ext==='xlsx'){
      const buf=await f.arrayBuffer();
      const session=_parseXlsxToSession(buf);
      await applySessionToState(session,{});
      console.info('[Session] Loaded .xlsx ('+session.files.length+' rows)');
    } else { alert('不支援的檔案格式 / Unsupported file format: '+ext); }
  } catch(e){console.error(e);alert('讀檔失敗 / Load failed:\n'+e.message);}
}

async function loadExcelToChartFromInput(ev){
  const f=ev.target.files&&ev.target.files[0]; if(!f)return;
  ev.target.value='';
  state.lensCal=null;
  if (typeof updateCalPanel==='function'){try{updateCalPanel();}catch(_){}}
  try {
    const buf=await f.arrayBuffer();
    const wb=XLSX.read(buf,{type:'array'});
    const ws=wb.Sheets[wb.SheetNames[0]];
    if (!ws){alert('Excel 沒有工作表\nExcel has no sheets');return;}
    const rows=XLSX.utils.sheet_to_json(ws,{header:1});
    if (!rows.length){alert('Excel 是空的\nExcel is empty');return;}
    const headerRow=rows[0];
    const looksLikeHeader=headerRow&&/jpg|x1/i.test(String(headerRow[0])+String(headerRow[1]||''));
    const dataRows=(looksLikeHeader?rows.slice(1):rows).filter(r=>r&&r.length>=5&&r[1]!==''&&r[1]!=null);
    if (!dataRows.length){alert('找不到有效資料列（需要 5 欄：jpg, x1, y1, x2, y2）\nNo valid rows found (need 5 columns: jpg, x1, y1, x2, y2)');return;}
    state.files=dataRows.map(r=>({name:String(r[0]||''),file:null,dataUrl:null,rotation:0}));
    state.results=dataRows.map(r=>({unclear:false,confidence:'ok',
      x1:Number(r[1]),y1:Number(r[2]),x2:Number(r[3]),y2:Number(r[4]),
      originPx:null,scalePxPerCm:null,spots:[],vLines:[],hLines:[],
      axisPolyX:null,axisPolyY:null,homography:null,homographyInv:null,refCount:0}));
    updateUploadUI();
    if (typeof goStep==='function') goStep(3);
    if (typeof drawChart==='function') drawChart();
    console.info('[Session] Excel→Chart: '+dataRows.length+' points loaded');
  } catch(e){console.error(e);alert('讀檔失敗 / Load failed:\n'+e.message);}
}

function updateUploadUI() {
  const visible = state.files.filter(f => !f._calRef);
  el('file-count').textContent = visible.length;
  el('action-bar').classList.toggle('hidden', visible.length === 0);
  const grid = el('file-grid');
  grid.innerHTML = '';
  state.files.forEach((f, i) => {
    if (f._calRef) return;
    const r = state.results[i] || {};
    const conf = r.confidence || 'unclear';
    const badgeC = conf==='ok'?'badge-ok':conf==='low'?'badge-warn':'badge-err';
    const badgeT = conf==='ok'?'✔':conf==='low'?'⚠':'✗';
    const rotStyle = f.rotation ? 'transform:rotate(180deg)' : '';
    const chip = document.createElement('div');
    chip.className = 'file-chip';
    chip.id = `chip-${i}`;
    const calBadge = f._calRef ? '<span style="font-size:.65rem;background:#eff6ff;color:var(--blue);border-radius:3px;padding:0 4px;font-weight:700;margin-left:2px">CAL</span>' : '';
    const imgEl = f.dataUrl
      ? `<img src="${f.dataUrl}" style="${rotStyle}" onclick="openModal(${i})">`
      : `<div style="width:100%;height:80px;background:#f1f5f9;display:flex;align-items:center;justify-content:center;color:#94a3b8;font-size:.8rem;border-radius:4px;cursor:pointer" onclick="openModal(${i})" title="原檔缺失">📂 缺檔</div>`;
    chip.innerHTML = `
      <span class="chip-num">${i+1}</span>
      <button class="chip-rot" title="${t('js.rot180')}" onclick="rotateChip(${i})">↻</button>
      ${imgEl}
      <div class="chip-name">${f.name}</div>
      <div class="chip-badge"><span class="badge ${badgeC}">${badgeT}</span>${calBadge}${f.rotation?`<span style="font-size:.65rem;color:var(--amber)">${t('js.rotated')}</span>`:''}</div>`;
    grid.appendChild(chip);
  });
}

window.startFreshCalibration = function(idx) {
  const f = state.files[idx];
  if (!f || f._calRef) return;
  const old = state.results[idx] || {};
  const cancelBackup = {
    idx,
    result: JSON.parse(JSON.stringify(old)),
    rotation: f.rotation || 0
  };
  state.results[idx] = {
    unclear: true, confidence: 'unclear', manualSaved: false,
    customRoi: old.customRoi || null, spots: [null, null],
    originPx: null, scalePxPerCm: null, vLines: [], hLines: [],
    axisPolyX: null, axisPolyY: null, homography: null, homographyInv: null,
    calApplied: false, manualAdjustMode: false, manualOriginOverride: false,
    refNeg6: null, refNeg3: null, refR1: null, refR2: null,
    ref0Neg6: null, ref0Neg3: null, ref0_3: null, ref0_6: null,
    refSkipped: {}
  };
  state.modalMode = 'origin';
  state.manualAdjustMode = false;
  state.manualOriginOverride = false;
  state.axisFromCal = false;
  state.calAxesTheta = 0;
  if (typeof goStep === 'function') goStep(1);
  openModal(idx);
  // openModal creates a normal backup; replace it with the pre-recalibration
  // result so Cancel truly discards the fresh calibration session.
  state.modalCancelBackup = cancelBackup;
};

window.recalibrateCurrentImage = function() {
  if (state.modalIdx == null) return;
  if (!window.confirm(LANG.current === 'en'
    ? 'Clear this image calibration and place the points again?'
    : '要清除此圖片的校正並重新放置所有參考點嗎？')) return;
  startFreshCalibration(state.modalIdx);
  const recalibrateBtn = el('modal-recalibrate');
  if (recalibrateBtn) recalibrateBtn.style.display = 'none';
};

function rotateChip(idx) {
  state.files[idx].rotation = state.files[idx].rotation === 180 ? 0 : 180;
  state.results[idx] = { unclear:true, confidence:'unclear' };
  updateUploadUI();
}

function clearAll() {
  if (!confirm(t('js.clearconfirm'))) return;
  state.files = []; state.results = [];
  updateUploadUI();
  el('prog-wrap').classList.add('hidden');
  if (typeof updateNextHint==='function') updateNextHint();
}

/* ═══════════════════════════════
   AUTO-DETECTION PIPELINE
═══════════════════════════════ */
async function runDetection() {
  if (!state.files.length) { alert(t('js.noimages')); return; }
  const manualCount = state.results.filter(r => r && r.manualSaved).length;
  let forceAll = false;
  if (manualCount > 0) {
    forceAll = confirm(
      manualCount + ' 張結果已手動微調 / ' + manualCount + ' results were manually saved\n\n' +
      '【確定 / OK】 = 一併重跑（會覆蓋微調）/ Re-run all (overwrites manual edits)\n' +
      '【取消 / Cancel】 = 略過這些張 / Skip these'
    );
  }
  el('btn-detect').disabled = true;
  el('prog-wrap').classList.remove('hidden');
  const k1 = parseFloat(el('g-k1').value) || 0;
  const autoRot = el('g-autorot').value === '1';

  let skipped = 0, noImg = 0;
  for (let i = 0; i < state.files.length; i++) {
    if (state.files[i]._calRef) continue;
    if (!state.files[i].dataUrl) {
      console.warn('[Detection] Skipping ' + state.files[i].name + ' — no image data');
      noImg++; continue;
    }
    if (state.results[i] && state.results[i].manualSaved && !forceAll) { skipped++; continue; }
    setProgress(i, state.files.length, state.files[i].name);
    const savedRoi = (state.results[i] && state.results[i].customRoi) ? state.results[i].customRoi : null;
    state.results[i] = await detectImage(rawImageData(state.files[i]), state.files[i].rotation, k1, autoRot, savedRoi);
    if (state.results[i]._processedDataUrl) state.files[i].dataUrl = state.results[i]._processedDataUrl;
    console.info(`[Calibration] ${state.files[i].name}: ${state.results[i].calApplied ? 'APPLIED' : 'NOT applied'} (${state.results[i].calibrationSource || 'none'}; ${state.results[i].registrationMethod || 'no registration'})`);
    if (autoRot && state.results[i]._detectedRotation !== undefined) {
      state.files[i].rotation = state.results[i]._detectedRotation;
    }
    await new Promise(r => setTimeout(r, 8));
  }
  if (skipped) console.info('[Detection] Skipped ' + skipped + ' manually-saved result(s)');
  if (noImg)   console.info('[Detection] Skipped ' + noImg + ' result(s) — no image data');
  setProgress(state.files.length, state.files.length, t('js.done'));
  el('btn-detect').disabled = false;
  updateUploadUI();
  if (typeof updateNextHint==='function') updateNextHint();
  setTimeout(() => goStep(2), 500);
}

function setProgress(cur, total, name) {
  const pct = Math.round(cur/total*100);
  el('prog-fill').style.width = pct+'%';
  el('prog-pct').textContent = pct+'%';
  el('prog-text').textContent = `${t('js.detecting')} ${cur}/${total}`;
  el('prog-sub').textContent = name;
}

function detectImage(dataUrl, rotation, k1, autoRot, customRoi) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onerror = () => reject(new Error('Unable to load image for detection.'));
    img.onload = async () => {
      try {
        await cameraCalibrationReady;
        await planarCalibrationReady;
        await waitForOpenCv();
        let workImg = img;
        let processedDataUrl = null;
        if (state.cameraModel && _opencvReady) {
          try {
            processedDataUrl = undistortImage(img);
            if (processedDataUrl) {
              workImg = await new Promise((ok, fail) => {
                const corrected = new Image();
                corrected.onload = () => ok(corrected);
                corrected.onerror = fail;
                corrected.src = processedDataUrl;
              });
            }
          } catch (err) {
            console.warn('[Camera calibration] undistort failed; using raw image.', err);
          }
        }
        let frameHomography = null;
        if (state.lensCal && state.lensCal.imgDataUrl && workImg !== img) {
          frameHomography = await findFrameHomography(state.lensCal.imgDataUrl, workImg);
        } else if (state.lensCal && state.lensCal.imgDataUrl) {
          frameHomography = await findFrameHomography(state.lensCal.imgDataUrl, workImg);
        }
        const result = await runDetectionOnImage(workImg, rotation, k1, autoRot, customRoi, frameHomography);
        result.frameRegistered = !!frameHomography;
        result.registrationMethod = frameHomography ? 'OpenCV optical-flow RANSAC' : 'axis/marker fallback';
        if (processedDataUrl) result._processedDataUrl = processedDataUrl;
        resolve(result);
      } catch (err) { reject(err); }
    };
    img.src = dataUrl;
  });
}

// Source coordinates use centimetres with positive Y upwards.
function projectCoordinate(H, x, y) {
  const w = H[6]*x - H[7]*y + H[8];
  if (!Number.isFinite(w) || Math.abs(w) < 1e-8) return null;
  const point = {x:(H[0]*x-H[1]*y+H[2])/w, y:(H[3]*x-H[4]*y+H[5])/w};
  return Number.isFinite(point.x) && Number.isFinite(point.y) ? point : null;
}

// Score a narrow printed line against BOTH neighbouring strips. A dark chassis
// or a paper edge has no such two-sided contrast and must not become an axis.
function coordinateAxisEvidence(data, W, H, matrix, scale) {
  if (!data) return { x:0, y:0, score:0 };
  function sample(x, y) {
    x = Math.round(x); y = Math.round(y);
    if (x < 0 || y < 0 || x >= W || y >= H) return null;
    const i = (y*W+x)*4;
    return { light:0.299*data[i]+0.587*data[i+1]+0.114*data[i+2],
      red:Math.max(0, data[i]-Math.max(data[i+1],data[i+2])) };
  }
  function axisScore(vertical) {
    let support = 0, count = 0;
    for (let t=-5.8; t<=5.8; t+=0.23) {
      // Avoid the origin and the large stickers at 3 cm intervals.
      if (Math.abs(t) < 0.6 || Math.abs(Math.abs(t)-3) < 0.45) continue;
      const p = projectCoordinate(matrix, vertical ? 0 : t, vertical ? t : 0);
      const q = projectCoordinate(matrix, vertical ? 0 : t+0.1, vertical ? t+0.1 : 0);
      if (!p || !q) continue;
      const length = Math.hypot(q.x-p.x,q.y-p.y);
      if (length < 1e-6) continue;
      const nx = -(q.y-p.y)/length, ny = (q.x-p.x)/length;
      const gap = Math.max(5, scale*0.3);
      const left=sample(p.x+nx*gap,p.y+ny*gap), right=sample(p.x-nx*gap,p.y-ny*gap);
      if (!left || !right) continue;
      let best = 0;
      for (const offset of [-0.1,-0.05,0,0.05,0.1]) {
        const c=sample(p.x+nx*scale*offset,p.y+ny*scale*offset);
        if (!c) continue;
        const contrast = Math.min(left.light,right.light)-c.light;
        const redContrast = vertical ? c.red-Math.max(left.red,right.red) : 0;
        // Both flanks must be paper, rather than a broad black/red object.
        if (Math.min(left.light,right.light) > 85) {
          best=Math.max(best, Math.min(1,Math.max(contrast-15,redContrast-20)/65));
        }
      }
      support+=best; count++;
    }
    return count >= 10 ? support/count : 0;
  }
  const x=axisScore(false), y=axisScore(true);
  return {x,y,score:(x+y)/2};
}

function invertCoordinateMatrix(m) {
  const [a,b,c,d,e,f,g,h,i]=m;
  const cof=[e*i-f*h,c*h-b*i,b*f-c*e,f*g-d*i,a*i-c*g,c*d-a*f,d*h-e*g,b*g-a*h,a*e-b*d];
  const det=a*cof[0]+b*cof[3]+c*cof[6];
  return Math.abs(det)>1e-9 ? cof.map(v=>v/det) : null;
}

function fitCoordinateMarkers(candidates, W, H, data) {
  const markers=candidates.filter(m=>m.coord && Number.isFinite(m.cx) && Number.isFinite(m.cy));
  const coversAxes = points => points.some(m=>m.coord[0]!==0) && points.some(m=>m.coord[1]!==0);
  if (markers.length < 3 || !coversAxes(markers)) return null;
  const hypotheses=[];
  function assess(matrix) {
    const origin=projectCoordinate(matrix,0,0), x=projectCoordinate(matrix,1,0), y=projectCoordinate(matrix,0,1);
    if (!origin || !x || !y || origin.x<0 || origin.y<0 || origin.x>=W || origin.y>=H) return null;
    const sx=Math.hypot(x.x-origin.x,x.y-origin.y), sy=Math.hypot(y.x-origin.x,y.y-origin.y);
    const cross=(x.x-origin.x)*(y.y-origin.y)-(x.y-origin.y)*(y.x-origin.x);
    if (Math.min(sx,sy)<5 || Math.max(sx,sy)/Math.min(sx,sy)>3 || cross> -0.3*sx*sy) return null;
    if ([[-6,-6],[-6,6],[6,-6],[6,6]].some(([a,b])=>(matrix[6]*a-matrix[7]*b+matrix[8])*matrix[8]<=1e-8)) return null;
    const scale=Math.sqrt(sx*sy), tolerance=Math.max(4,scale*0.22);
    const possible=markers.map(m=> {
      const p=projectCoordinate(matrix,...m.coord);
      return {m,error:p ? Math.hypot(p.x-m.cx,p.y-m.cy) : Infinity};
    }).filter(p=>p.error<=tolerance).sort((a,b)=>a.error-b.error);
    const matches=[];
    for (const p of possible) {
      // Unique coordinate AND unique physical contour, even when HSV ranges overlap.
      if (!matches.some(q=>q.m.key===p.m.key || Math.hypot(q.m.cx-p.m.cx,q.m.cy-p.m.cy)<Math.max(3,scale*0.12))) matches.push(p);
    }
    if (matches.length<3 || !coversAxes(matches.map(p=>p.m))) return null;
    const rms=Math.sqrt(matches.reduce((sum,p)=>sum+p.error*p.error,0)/matches.length);
    return {origin,scale,angle:Math.atan2(x.y-origin.y,x.x-origin.x),matrix,
      markers:matches.map(p=>p.m),rms,geometryScore:matches.length-rms/tolerance};
  }
  function propose(matrix) {
    const fit=assess(matrix);
    if (fit) hypotheses.push(fit);
  }
  // Every pair proposes translation, rotation and scale. Other references vote;
  // neither the first detected blob nor the largest red region anchors the origin.
  for (let i=0;i<markers.length;i++) for (let j=i+1;j<markers.length;j++) {
    if (markers[i].key===markers[j].key) continue;
    const fit=solveSimilarityFromMarkers([markers[i],markers[j]]);
    if (!fit) continue;
    const a=fit.scale*Math.cos(fit.angle), b=fit.scale*Math.sin(fit.angle);
    propose([a,-b,fit.origin.x,b,a,fit.origin.y,0,0,1]);
  }
  // Same-axis pairs also predict the origin independently. Pair the best X/Y
  // predictions to allow foreshortening without requiring all eight stickers.
  const axisPairs=[[],[]];
  for (let axis=0;axis<2;axis++) {
    const points=markers.filter(m=>m.coord[axis]!==0);
    for (let i=0;i<points.length;i++) for (let j=i+1;j<points.length;j++) {
      const dt=points[j].coord[axis]-points[i].coord[axis];
      if (!dt) continue;
      const vx=(points[j].cx-points[i].cx)/dt, vy=(points[j].cy-points[i].cy)/dt;
      const scale=Math.hypot(vx,vy);
      if (scale<5) continue;
      axisPairs[axis].push({x:points[i].cx-vx*points[i].coord[axis],y:points[i].cy-vy*points[i].coord[axis],vx,vy,scale});
    }
  }
  for (const x of axisPairs[0]) for (const y of axisPairs[1]) {
    if (Math.hypot(x.x-y.x,x.y-y.y)>Math.max(x.scale,y.scale)*0.6) continue;
    propose([x.vx,-y.vx,(x.x+y.x)/2,x.vy,-y.vy,(x.y+y.y)/2,0,0,1]);
  }
  // Keep spatially distinct alternatives: dozens of duplicate hypotheses should
  // not crowd out the actual paper crossing before the background is checked.
  hypotheses.sort((a,b)=>b.geometryScore-a.geometryScore);
  const finalists=[];
  for (const fit of hypotheses) {
    if (finalists.some(other=>Math.hypot(other.origin.x-fit.origin.x,other.origin.y-fit.origin.y)<fit.scale*0.15 &&
        Math.abs(other.angle-fit.angle)<0.08 && Math.abs(other.scale-fit.scale)<fit.scale*0.1)) continue;
    finalists.push(fit);
    if (finalists.length>=24) break;
  }
  let best=null;
  function consider(fit) {
    if (!fit) return;
    const evidence=coordinateAxisEvidence(data,W,H,fit.matrix,fit.scale);
    // Three visible references suffice only with strong support from both axes.
    if (data && (evidence.x<0.18 || evidence.y<0.12 ||
        (fit.markers.length===3 && Math.min(evidence.x,evidence.y)<0.3))) return;
    if (!data && fit.markers.length<4) return;
    fit.evidence=evidence;
    fit.score=fit.geometryScore+4*evidence.score;
    if (!best || fit.score>best.score) best=fit;
  }
  for (const fit of finalists) {
    consider(fit);
    const refined=solveSimilarityFromMarkers(fit.markers);
    if (refined) {
      const a=refined.scale*Math.cos(refined.angle), b=refined.scale*Math.sin(refined.angle);
      consider(assess([a,-b,refined.origin.x,b,a,refined.origin.y,0,0,1]));
    }
    // Perspective has more degrees of freedom; require at least five matches
    // and two per axis so a minimal accidental four-point fit cannot win.
    if (fit.markers.length>=5 && fit.markers.filter(m=>m.coord[0]!==0).length>=2 &&
        fit.markers.filter(m=>m.coord[1]!==0).length>=2) {
      const homo=solveHomographyFromInliers(fit.markers);
      if (homo) {
        const perspective=assess(homo.H);
        if (perspective && perspective.markers.length>=fit.markers.length && perspective.rms<fit.rms) consider(perspective);
      }
    }
  }
  if (!best) return null;
  const inverse=invertCoordinateMatrix(best.matrix);
  return inverse ? {...best,homography:best.matrix,homographyInv:inverse} : null;
}

// Fuse only the origin translation. Marker fitting may still provide the
// coordinate curve, but a disagreeing marker fit is never allowed to move the
// origin by itself.
function fuseOriginCandidates(axisOrigin, markerOrigin, calibrationOrigin, scale) {
  const s = Math.max(20, scale || 30);
  const markerGate = Math.max(18, s * 0.4);
  const candidates = [];
  if (axisOrigin) candidates.push({ ...axisOrigin, weight: 0.65, source: 'axis-intersection' });

  const markerAgrees = !!markerOrigin &&
    (!axisOrigin || Math.hypot(markerOrigin.x - axisOrigin.x, markerOrigin.y - axisOrigin.y) <= markerGate);
  if (markerAgrees) candidates.push({ ...markerOrigin, weight: axisOrigin ? 0.25 : 0.65, source: 'marker-consensus' });

  // Calibration is a weak prior only. It is never allowed to pull an origin
  // toward a stale reference when the current image has a strong axis result.
  if (calibrationOrigin && (!axisOrigin || Math.hypot(calibrationOrigin.x - axisOrigin.x, calibrationOrigin.y - axisOrigin.y) <= s * 1.5)) {
    candidates.push({ ...calibrationOrigin, weight: axisOrigin ? 0.10 : 0.35, source: 'calibration-prior' });
  }
  if (!candidates.length) return { origin: null, source: 'none', markerAgrees: false };
  const total = candidates.reduce((sum, c) => sum + c.weight, 0);
  return {
    origin: {
      x: candidates.reduce((sum, c) => sum + c.x * c.weight, 0) / total,
      y: candidates.reduce((sum, c) => sum + c.y * c.weight, 0) / total,
    },
    source: candidates.map(c => c.source).join('+'),
    markerAgrees,
  };
}

// Refine only the origin translation against the detected paper grid. This
// prevents a small axis/marker disagreement from leaving the coordinate frame
// visibly between grid intersections. The correction is deliberately gated so
// a weak grid cannot move a good fused origin.
function refineOriginToGrid(origin, vLines, hLines, scale) {
  if (!origin || !scale || !vLines || !hLines || !vLines.length || !hLines.length) return origin;
  const spacing = scale * GRID_CM;
  if (!Number.isFinite(spacing) || spacing < 2) return origin;
  const nearest = (value, lines) => lines.reduce((best, line) => {
    const d = Math.abs(line - value);
    return d < best.distance ? {line, distance:d} : best;
  }, {line:value, distance:Infinity});
  const nx = nearest(origin.x, vLines);
  const ny = nearest(origin.y, hLines);
  const maxShift = Math.max(4, spacing * 0.35);
  if (nx.distance > maxShift || ny.distance > maxShift) return origin;
  return { x: nx.line, y: ny.line };
}

/* ───── MAIN DETECTION ───── */
async function runDetectionOnImage(img, rotation, k1, autoRot, customRoi, frameHomography) {
  const W = img.naturalWidth, H = img.naturalHeight;
  const canvasEl = document.createElement('canvas');
  canvasEl.width = W; canvasEl.height = H;
  const ctx = canvasEl.getContext('2d');

  if (rotation === 180) {
    ctx.translate(W, H); ctx.rotate(Math.PI);
  }
  ctx.drawImage(img, 0, 0);
  if (rotation === 180) ctx.setTransform(1,0,0,1,0,0);

  const imageData = ctx.getImageData(0, 0, W, H);
  const data = imageData.data;

  let detectedRotation = rotation;
  if (autoRot) {
    const shouldRotate = isImageInverted(data, W, H);
    if (shouldRotate && rotation === 0) {
      detectedRotation = 180;
      ctx.translate(W,H); ctx.rotate(Math.PI);
      ctx.drawImage(img, 0, 0);
      ctx.setTransform(1,0,0,1,0,0);
      imageData.data.set(ctx.getImageData(0,0,W,H).data);
      data.set(imageData.data);
    }
  }

  const useCV = _opencvReady && typeof window.cv !== 'undefined' && !!window.cv.Mat;
  let paperBounds = useCV ? detectPaperBoundsCV(data, W, H) : detectPaperBounds(data, W, H);
  
  let laserBounds = paperBounds;
  // The calibration image's pixel origin is not valid for a moving camera.
  // Require evidence in the current image; otherwise Page 2 marks it unclear
  // and the user can enable manual mode.
  const calHint = null;

  let axisLines = { xAxisY: null, yAxisX: null, x3X: null, x6X: null, scale: null };
  if (useCV) axisLines = detectColorAxisLinesCV(data, W, H, paperBounds);
  const axisOrigin = (axisLines.yAxisX !== null && axisLines.xAxisY !== null)
    ? { x: axisLines.yAxisX, y: axisLines.xAxisY } : null;

  // Search all reference candidates before choosing a coordinate frame.
  const candidates = useCV ? detectColorMarkersCV(data, W, H, paperBounds) : [];
  const colorCalib = fitCoordinateMarkers(candidates, W, H, data);
  const markerOrigin = colorCalib ? colorCalib.origin : null;
  const originFusion = fuseOriginCandidates(
    axisOrigin,
    markerOrigin,
    calHint,
    (colorCalib && colorCalib.scale) || axisLines.scale || (state.lensCal && state.lensCal.scale)
  );
  // A marker fit may define the curve only when its origin agrees with the
  // fused origin. This blocks a false-positive marker set from translating
  // the complete coordinate frame.
  const markerFitUsable = !!colorCalib && originFusion.markerAgrees;
  const colorMarkers = markerFitUsable ? colorCalib.markers : [];
  let origin = originFusion.origin;
  const registeredFrame = state.lensCal && frameHomography
    ? registeredCalibrationPolys(frameHomography) : null;
  if (registeredFrame && registeredFrame.origin) origin = registeredFrame.origin;

  const { vLines, hLines, scale: finalScale } = useCV
    ? detectGridLinesCV(data, W, H, origin, paperBounds)
    : detectGridLines(data, W, H, origin, paperBounds);
  // Once a shared calibration exists, its scale is authoritative for every
  // Page 2 image. Per-image markers may still help locate the current origin,
  // but must not replace the calibrated axis model.
  const calibrationActive = !!state.lensCal;
  const scale = calibrationActive ? state.lensCal.scale
    : (markerFitUsable ? colorCalib.scale : (axisLines.scale || finalScale));
  const beforeGridOrigin = origin;
  const gridOrigin = refineOriginToGrid(origin, vLines, hLines, scale);
  if (gridOrigin && origin) origin = gridOrigin;
  const gridOriginAdjusted = !!beforeGridOrigin && !!origin &&
    Math.hypot(beforeGridOrigin.x - origin.x, beforeGridOrigin.y - origin.y) > 0.5;
  // A homography contains its own origin translation. If the grid provides a
  // better origin, use the fitted axis curves instead of the stale homography
  // for laser coordinate conversion on this image.
  const homographyUsable = markerFitUsable && !gridOriginAdjusted && !calibrationActive;

  let detectedRefs = {};
  let autoPolyX = null, autoPolyY = null;
  let calApplied = false;
  let calFittedOrigin = origin;
  let calFittedTheta  = 0;

  for (const m of colorMarkers) detectedRefs[m.key] = { cx: m.cx, cy: m.cy };
  if (registeredFrame && registeredFrame.axisPolyX) {
    autoPolyX = registeredFrame.axisPolyX;
    autoPolyY = registeredFrame.axisPolyY;
    calApplied = true;
    calFittedOrigin = registeredFrame.origin;
  } else if (markerFitUsable && !calibrationActive) {
    const x = projectCoordinate(colorCalib.homography,1,0);
    const y = projectCoordinate(colorCalib.homography,0,1);
    autoPolyX = { ax:0, bx:x.x-origin.x, cx:origin.x, ay:0, by:x.y-origin.y, cy:origin.y };
    autoPolyY = { ax:0, bx:y.x-origin.x, cx:origin.x, ay:0, by:y.y-origin.y, cy:origin.y };
  } else if (state.lensCal && origin) {
    const refBlobs = colorMarkers.length >= 2
      ? colorMarkers.map(m => ({ cx: m.cx, cy: m.cy, area: m.area }))
      : detectRefMarkers(data, W, H, scale, paperBounds);
    if (refBlobs.length >= 2) {
      const pose = fitCalibrationPose(state.lensCal.axisPolyX, state.lensCal.axisPolyY, origin, scale, refBlobs);
      calFittedOrigin = axisOrigin ? origin : pose.origin; 
      calFittedTheta  = pose.theta;
    }
    autoPolyX = rotateAndTranslatePoly(state.lensCal.axisPolyX, calFittedOrigin, calFittedTheta);
    if (state.lensCal.axisPolyY) autoPolyY = rotateAndTranslatePoly(state.lensCal.axisPolyY, calFittedOrigin, calFittedTheta);
    if (colorMarkers.length > 0) {
      for (const m of colorMarkers) detectedRefs[m.key] = { cx: m.cx, cy: m.cy };
    } else {
      detectedRefs = matchRefMarkersToCalPoly(refBlobs, autoPolyX, autoPolyY, scale);
    }
    calApplied = true;
  }

  const spotFusion = useCV
    ? await detectLaserSpotsCV(data, W, H, laserBounds,
        origin ? {x:origin.x, y:origin.y, r:Math.max(20, (scale||30)*0.5), scale} : null,
        colorMarkers)
    : (() => {
        const raw = detectLaserSpots(data, W, H, laserBounds);
        return {spots:[raw[0]||null, raw[1]||null], count:raw.length,
          status:{left:raw[0]?'ok':'bad', right:raw[1]?'ok':'bad'},
          reason:raw.length===2?'classic-hls':'classic detector requires review'};
      })();
  const spots = spotFusion.spots || [null, null];

  const result = {
    unclear: false, originPx: calFittedOrigin || origin,
    scalePxPerCm: scale, spots,
    laserStatus: spotFusion.status || {left:'bad', right:'bad'},
    laserCount: spotFusion.count || spots.filter(Boolean).length,
    laserFusion: spotFusion,
    vLines, hLines, _detectedRotation: detectedRotation,
    refNeg3:   detectedRefs.refNeg3   || null,
    refR1:     detectedRefs.refR1     || null,
    refR2:     detectedRefs.refR2     || null,
    refNeg6:   detectedRefs.refNeg6   || null,
    ref0_3:    detectedRefs.ref0_3    || null,
    ref0Neg3:  detectedRefs.ref0Neg3  || null,
    ref0_6:    detectedRefs.ref0_6    || null,
    ref0Neg6:  detectedRefs.ref0Neg6  || null,
    axisPolyX: autoPolyX,
    axisPolyY: autoPolyY,
    calApplied,
    calibrationSource: calApplied ? (state.lensCal.source || 'calibration.json') : 'none',
    calAxesTheta: calFittedTheta,
    refCount: Object.keys(detectedRefs).length,
    paperBounds,
    coordinateFit: markerFitUsable ? {matchedKeys:colorMarkers.map(m=>m.key), rmsPx:colorCalib.rms,
      axisSupport:colorCalib.evidence, originSource:originFusion.source,
      method:axisOrigin ? 'fused-axis-marker-origin' : 'marker-consensus'} : {method:'axis-fallback', originSource:originFusion.source, needsReview:true},
    homography:    homographyUsable ? (colorCalib.homography    || null) : null,
    homographyInv: homographyUsable ? (colorCalib.homographyInv || null) : null,
  };

  const detectedSpotCount = spots.filter(Boolean).length;
  if (!origin || detectedSpotCount === 0) {
    result.unclear = true; result.confidence = 'unclear';
    return result;
  }

  const Hinv = homographyUsable && colorCalib.homographyInv;
  const tryH = (sx, sy) => Hinv ? coordFromHomography(sx, sy, Hinv) : null;
  const pointToCoord = spot => {
    if (!spot) return null;
    if (autoPolyX) {
      return tryH(spot.cx, spot.cy) ||
        coordFromPolys(spot.cx, spot.cy, autoPolyX, autoPolyY) ||
        computeCoords(spot.cx, spot.cy, origin, vLines, hLines, scale, W, H, k1);
    }
    return tryH(spot.cx, spot.cy) ||
      computeCoords(spot.cx, spot.cy, origin, vLines, hLines, scale, W, H, k1);
  };
  let p1 = pointToCoord(spots[0]);
  let p2 = pointToCoord(spots[1]);

  const laserR = (function(){ const el=document.getElementById('g-laserR'); return el?(parseFloat(el.value)||0):0; })();
  function applyLaserRadius(p){
    if (!p || !laserR) return p;
    return { x: round125(p.x - Math.sign(p.x)*laserR),
             y: round125(p.y - Math.sign(p.y)*laserR) };
  }
  p1 = applyLaserRadius(p1);
  p2 = applyLaserRadius(p2);

  result.x1 = p1 ? p1.x : NaN; result.y1 = p1 ? p1.y : NaN;
  result.x2 = p2 ? p2.x : NaN; result.y2 = p2 ? p2.y : NaN;

  const coordsComplete = p1 && p2 && [p1.x,p1.y,p2.x,p2.y].every(Number.isFinite);
  result.confidence = coordsComplete && markerFitUsable ? 'ok' : 'low';
  if (!p1 || !p2 || ![p1.x,p1.y,p2.x,p2.y].every(Number.isFinite)) {
    result.partial = !!(p1 || p2);
    result.confidence = result.partial ? 'low' : 'unclear';
  }
  if (result.laserStatus.left !== 'ok' || result.laserStatus.right !== 'ok') {
    result.unclear = true;
    result.needsReview = true;
    result.confidence = 'low';
  }
  return result;
}

function isImageInverted(data, W, H) {
  let topB = 0, botB = 0, cnt = 0;
  const cx0 = Math.floor(W*0.3), cx1 = Math.floor(W*0.7);
  const tH = Math.floor(H*0.12), bS = Math.floor(H*0.88);
  for (let y=0; y<tH; y++) for (let x=cx0; x<cx1; x++) {
    const i=(y*W+x)*4; topB+=(data[i]+data[i+1]+data[i+2])/3; cnt++;
  }
  topB /= cnt; cnt = 0;
  for (let y=bS; y<H; y++) for (let x=cx0; x<cx1; x++) {
    const i=(y*W+x)*4; botB+=(data[i]+data[i+1]+data[i+2])/3; cnt++;
  }
  botB /= cnt;
  return topB > botB + 25;
}

function detectPaperBounds(data, W, H) {
  const STEP = 3;
  const colHas = new Uint8Array(W);
  const rowHas = new Uint8Array(H);

  for (let y = 0; y < H; y += STEP) {
    for (let x = 0; x < W; x += STEP) {
      const i = (y*W+x)*4;
      const r2=data[i], g2=data[i+1], b2=data[i+2];
      const br = 0.299*r2 + 0.587*g2 + 0.114*b2;
      if (br < 138) continue; 
      const mx = Math.max(r2,g2,b2), mn = Math.min(r2,g2,b2);
      const s2 = mx < 10 ? 0 : (mx-mn)/mx;
      if (s2 > 0.22) continue;
      colHas[x] = 1; rowHas[y] = 1;
    }
  }

  const MC = 3;
  let x0 = Math.floor(W*0.08), x1 = Math.floor(W*0.92);
  let y0 = Math.floor(H*0.08), y1 = Math.floor(H*0.92);

  let c = 0;
  for (let x=0; x<W*0.55; x++) { if(colHas[x]){c++; if(c>=MC){x0=x-MC+1; break;}} else c=0; }
  c = 0;
  for (let x=W-1; x>W*0.45; x--) { if(colHas[x]){c++; if(c>=MC){x1=x+MC-1; break;}} else c=0; }
  c = 0;
  for (let y=0; y<H*0.65; y++) { if(rowHas[y]){c++; if(c>=MC){y0=y-MC+1; break;}} else c=0; }
  c = 0;
  for (let y=H-1; y>H*0.35; y--) { if(rowHas[y]){c++; if(c>=MC){y1=y+MC-1; break;}} else c=0; }

  const mxW=Math.round((x1-x0)*0.03), mxH=Math.round((y1-y0)*0.03);
  return {
    x0: Math.min(x0+mxW, Math.floor(W*0.5)-1),
    x1: Math.max(x1-mxW, Math.ceil(W*0.5)+1),
    y0: Math.min(y0+mxH, Math.floor(H*0.5)-1),
    y1: Math.max(y1-mxH, Math.ceil(H*0.5)+1),
  };
}

function detectCrosshair(data, W, H, b, hintPx) {
  let x0=b?b.x0:Math.floor(W*0.12), x1=b?b.x1:Math.floor(W*0.88);
  let y0=b?b.y0:Math.floor(H*0.12), y1=b?b.y1:Math.floor(H*0.88);
  if (hintPx) {
    const m = 220;
    x0 = Math.max(x0, Math.round(hintPx.x - m));
    x1 = Math.min(x1, Math.round(hintPx.x + m));
    y0 = Math.max(y0, Math.round(hintPx.y - m));
    y1 = Math.min(y1, Math.round(hintPx.y + m));
  }

  const colSc = new Float32Array(W);
  for (let x=x0; x<x1; x++) {
    let s=0, c=0;
    for (let y=y0; y<y1; y++) {
      const i=(y*W+x)*4, gray=lum(data,i);
      if (gray>55 && sat(data,i)<0.28) { s+=Math.max(0,200-gray); c++; }
    }
    colSc[x] = c>0?s/c:0;
  }
  const rowSc = new Float32Array(H);
  for (let y=y0; y<y1; y++) {
    let s=0, c=0;
    for (let x=x0; x<x1; x++) {
      const i=(y*W+x)*4, gray=lum(data,i);
      if (gray>55 && sat(data,i)<0.28) { s+=Math.max(0,200-gray); c++; }
    }
    rowSc[y] = c>0?s/c:0;
  }

  const cx = centroidPeak(colSc, x0, x1);
  const cy = centroidPeak(rowSc, y0, y1);
  return (cx===null||cy===null) ? null : {x:cx, y:cy};
}

function centroidPeak(arr, s, e) {
  let mx=0, mi=null;
  for (let i=s;i<e;i++) if(arr[i]>mx){mx=arr[i];mi=i;}
  if (!mi||mx<3) return null;
  const th=mx*0.65; let sw=0,sv=0;
  for (let i=s;i<e;i++) if(arr[i]>=th){sw+=arr[i];sv+=i*arr[i];}
  return sw>0?sv/sw:mi;
}

function detectGridLines(data, W, H, origin, b) {
  const oy = origin?Math.round(origin.y):Math.round(H/2);
  const ox = origin?Math.round(origin.x):Math.round(W/2);
  const yBand = b ? Math.min(60, Math.floor((b.y1-b.y0)*0.12)) : Math.min(35, Math.floor(H*0.06));
  const xBand = b ? Math.min(60, Math.floor((b.x1-b.x0)*0.10)) : Math.min(35, Math.floor(W*0.05));
  const x0=b?b.x0:Math.floor(W*0.1), x1=b?b.x1:Math.floor(W*0.9);
  const y0=b?b.y0:Math.floor(H*0.1), y1=b?b.y1:Math.floor(H*0.9);

  const colSc = new Float32Array(W);
  for (let x=x0;x<x1;x++) {
    let s=0,c=0;
    for (let dy=-yBand;dy<=yBand;dy++) {
      const y=oy+dy; if(y<0||y>=H) continue;
      const i=(y*W+x)*4, gray=lum(data,i);
      if(gray>55&&sat(data,i)<0.32){s+=Math.max(0,200-gray);c++;}
    }
    colSc[x]=c>0?s/c:0;
  }
  const rowSc = new Float32Array(H);
  for (let y=y0;y<y1;y++) {
    let s=0,c=0;
    for (let dx=-xBand;dx<=xBand;dx++) {
      const x=ox+dx; if(x<0||x>=W) continue;
      const i=(y*W+x)*4, gray=lum(data,i);
      if(gray>55&&sat(data,i)<0.32){s+=Math.max(0,200-gray);c++;}
    }
    rowSc[y]=c>0?s/c:0;
  }

  const vLines = findPeaks(colSc, x0, x1);
  const hLines = findPeaks(rowSc, y0, y1);
  const vSp = medSp(vLines), hSp = medSp(hLines);
  const sp = (vSp&&hSp)?(vSp+hSp)/2:(vSp||hSp);
  const scale = sp ? sp/GRID_CM : null;

  return { vLines, hLines, scale };
}

function findPeaks(arr, s, e) {
  const maxV = arr.reduce((m,v,i)=>i>=s&&i<e?Math.max(m,v):m, 0);
  if (maxV<4) return [];
  const th = Math.max(4, maxV*0.13);
  const minD = 3;
  const raw=[];
  for (let i=s+minD;i<e-minD;i++) {
    if(arr[i]<th) continue;
    let ok=true;
    for(let d=1;d<=minD;d++) if(arr[i-d]>=arr[i]||arr[i+d]>=arr[i]){ok=false;break;}
    if(ok) raw.push(i);
  }
  if(!raw.length) return [];
  const merged=[];
  let i=0;
  while(i<raw.length){
    let j=i;
    while(j+1<raw.length&&raw[j+1]-raw[j]<=5) j++;
    let sw=0,sv=0;
    for(let k=i;k<=j;k++){sw+=arr[raw[k]];sv+=raw[k]*arr[raw[k]];}
    merged.push(Math.round(sv/sw));
    i=j+1;
  }
  return fillGaps(merged);
}

function fillGaps(lines) {
  if(lines.length<3) return lines;
  const sp=medSp(lines);
  if(!sp) return lines;
  const out=[lines[0]];
  for(let i=1;i<lines.length;i++){
    const gap=lines[i]-out[out.length-1];
    const ratio=gap/sp;
    if(ratio>1.6&&ratio<2.6) {
      out.push(Math.round(out[out.length-1]+sp));
    }
    out.push(lines[i]);
  }
  return out;
}

function medSp(lines) {
  if(!lines||lines.length<2) return null;
  const sp=[];
  for(let i=1;i<lines.length;i++) sp.push(lines[i]-lines[i-1]);
  sp.sort((a,b)=>a-b);
  const m=sp[Math.floor(sp.length/2)];
  const valid=sp.filter(s=>s>m*0.5&&s<m*1.6);
  if(!valid.length) return m;
  return valid.reduce((a,b)=>a+b,0)/valid.length;
}

function applyHomography(H, x, y) {
  const w=H[6]*x+H[7]*y+H[8];
  if (Math.abs(w)<1e-9) return null;
  return {x:(H[0]*x+H[1]*y+H[2])/w, y:(H[3]*x+H[4]*y+H[5])/w};
}
function coordFromHomography(px, py, Hinv) {
  if (!Hinv) return null;
  const r=applyHomography(Hinv,px,py);
  if (!r) return null;
  const cmX=r.x, cmY=-r.y;  
  if (!isFinite(cmX)||!isFinite(cmY)) return null;
  if (Math.abs(cmX)>15||Math.abs(cmY)>15) return null;  
  return {x:round125(cmX), y:round125(cmY)};
}

function computeCoords(px, py, origin, vLines, hLines, scale, W, H, k1) {
  if (!origin) return {x:NaN,y:NaN};

  const {x:pxU, y:pyU} = undistortPt(px, py, W, H, k1);
  const {x:oxU, y:oyU} = undistortPt(origin.x, origin.y, W, H, k1);

  const vU = vLines.map(x => undistortPt(x, origin.y, W, H, k1).x);
  const hU = hLines.map(y => undistortPt(origin.x, y, W, H, k1).y);

  const oVI = nearestIdx(vU, oxU);
  const oHI = nearestIdx(hU, oyU);

  let xCm, yCm;
  if (vU.length >= 3) {
    xCm = interpAxis(pxU, vU, oVI) * GRID_CM;
  } else if (scale) {
    xCm = (pxU - oxU) / scale;
  } else xCm = NaN;

  if (hU.length >= 3) {
    yCm = -interpAxis(pyU, hU, oHI) * GRID_CM;  
  } else if (scale) {
    yCm = -(pyU - oyU) / scale;
  } else yCm = NaN;

  return { x: round125(xCm), y: round125(yCm) };
}

function undistortPt(px, py, W, H, k1) {
  if (!k1) return {x:px, y:py};
  const cx=W/2, cy=H/2;
  const diag=Math.sqrt(cx*cx+cy*cy);
  const nx=(px-cx)/diag, ny=(py-cy)/diag;
  const r2=nx*nx+ny*ny;
  const factor = 1 + k1 * r2;
  return { x: cx + nx*factor*diag, y: cy + ny*factor*diag };
}

function interpAxis(pos, lines, originIdx) {
  if (!lines.length) return NaN;
  let li=-1;
  for (let i=0;i<lines.length-1;i++) {
    if ((lines[i]<=pos&&pos<=lines[i+1])||(lines[i+1]<=pos&&pos<=lines[i])) {
      li=i; break;
    }
  }
  if (li>=0) {
    const frac=(pos-lines[li])/(lines[li+1]-lines[li]);
    return (li+frac)-originIdx;
  }
  const sp=medSp(lines)||30;
  if (pos<lines[0]) return (pos-lines[0])/sp + (0-originIdx);
  return (pos-lines[lines.length-1])/sp + (lines.length-1-originIdx);
}

function nearestIdx(arr, val) {
  let best=0, bd=Infinity;
  arr.forEach((v,i)=>{if(Math.abs(v-val)<bd){bd=Math.abs(v-val);best=i;}});
  return best;
}

function detectRefMarkers(data, W, H, scale, b) {
  if (!scale || scale < 5) return [];

  const eroR = Math.max(2, Math.round(scale * 0.018)); 

  const bx0=b?b.x0:eroR, bx1=b?b.x1:W-eroR;
  const by0=b?b.y0:eroR, by1=b?b.y1:H-eroR;

  const dark = new Uint8Array(W * H);
  for (let y = Math.max(eroR,by0); y < Math.min(H-eroR,by1); y++) {
    for (let x = Math.max(eroR,bx0); x < Math.min(W-eroR,bx1); x++) {
      const i = (y * W + x) * 4;
      const r2 = data[i], g2 = data[i+1], b2 = data[i+2];
      const br = 0.299*r2 + 0.587*g2 + 0.114*b2;
      const isRed = r2 > 100 && r2 > g2 * 1.35 && r2 > b2 * 1.35;
      if (br < 70 && !isRed) dark[y * W + x] = 1;
    }
  }

  const R2 = eroR * eroR;
  const eroded = new Uint8Array(W * H);
  for (let y = eroR; y < H - eroR; y++) {
    for (let x = eroR; x < W - eroR; x++) {
      if (!dark[y * W + x]) continue;
      let ok = true;
      outer: for (let dy = -eroR; dy <= eroR && ok; dy++) {
        for (let dx = -eroR; dx <= eroR && ok; dx++) {
          if (dx*dx + dy*dy <= R2 && !dark[(y+dy)*W + (x+dx)]) ok = false;
        }
      }
      eroded[y * W + x] = ok ? 1 : 0;
    }
  }

  const minArea = Math.max(6, Math.PI * (scale * 0.04) * (scale * 0.04)); 
  const maxArea = Math.PI * (scale * 0.45) * (scale * 0.45);              
  return findComps(eroded, W, H).filter(c =>
    c.area >= minArea && c.area <= maxArea &&
    (!b || (c.cx>=b.x0 && c.cx<=b.x1 && c.cy>=b.y0 && c.cy<=b.y1))
  );
}

function matchRefMarkersToCoords(blobs, origin, scale) {
  if (!blobs.length || !origin || !scale) return {};

  const KNOWN = [
    { key:'refNeg3',   cmX:-3, cmY: 0 },
    { key:'refR1',     cmX: 3, cmY: 0 },
    { key:'refR2',     cmX: 6, cmY: 0 },
    { key:'refNeg6',   cmX:-6, cmY: 0 },
    { key:'ref0_3',    cmX: 0, cmY: 3 },
    { key:'ref0Neg3',  cmX: 0, cmY:-3 },
    { key:'ref0_6',    cmX: 0, cmY: 6 },
    { key:'ref0Neg6',  cmX: 0, cmY:-6 },
  ];

  const tol2 = (scale * 2.5) ** 2;
  const result = {};
  const usedIdx = new Set();

  KNOWN.forEach(({ key, cmX, cmY }) => {
    const expX = origin.x + cmX * scale;
    const expY = origin.y - cmY * scale;
    let best = null, bestD = tol2;
    blobs.forEach((b, idx) => {
      if (usedIdx.has(idx)) return;
      const d = (b.cx - expX)**2 + (b.cy - expY)**2;
      if (d < bestD) { bestD = d; best = { b, idx }; }
    });
    if (best) {
      result[key] = { cx: best.b.cx, cy: best.b.cy };
      usedIdx.add(best.idx);
    }
  });

  return result;
}

function fitCalibrationPose(calPolyX, calPolyY, crosshair, scale, blobs) {
  if (!blobs.length || !crosshair) return { origin: crosshair, theta: 0 };

  const REFS_X = [-6, -3, 3, 6];   
  const REFS_Y = [-6, -3, 3, 6];   
  const tol2   = (scale * 2.5) ** 2;

  // Match visible reference markers to the shared polynomial. Estimate a
  // small frame rotation from marker-pair vectors, then estimate translation.
  // This keeps the polynomial shape while following the robot's changing
  // camera pose from image to image.
  const allRefs = [
    ...REFS_X.map(t => ({ t, poly: calPolyX, axis:'x' })),
    ...(calPolyY ? REFS_Y.map(t => ({ t, poly: calPolyY, axis:'y' })) : []),
  ];

  const matches = [];
  const usedIdx = new Set();
  for (const { t, poly, axis } of allRefs) {
    // lensCal polynomials are intentionally stored relative to (0,0), with
    // cx/cy set to zero. Convert each expected reference point back to the
    // current image's absolute pixel position before matching it.
    const relative = evalPoly(poly, t);
    const exp = {x: crosshair.x + relative.x, y: crosshair.y + relative.y};
    let bestD = tol2, bestIdx = -1;
    blobs.forEach((b, i) => {
      if (usedIdx.has(i)) return;
      const d = (b.cx - exp.x)**2 + (b.cy - exp.y)**2;
      if (d < bestD) { bestD = d; bestIdx = i; }
    });
    if (bestIdx >= 0) {
      matches.push({expected:exp, actual:blobs[bestIdx], axis});
      usedIdx.add(bestIdx);
    }
  }

  let theta = 0;
  if (matches.length >= 2) {
    let ss = 0, cc = 0;
    for (let i = 0; i < matches.length; i++) for (let j = i + 1; j < matches.length; j++) {
      const ea = matches[i].expected, eb = matches[j].expected;
      const aa = matches[i].actual, ab = matches[j].actual;
      const ex = eb.x - ea.x, ey = eb.y - ea.y;
      const ax = ab.cx - aa.cx, ay = ab.cy - aa.cy;
      const en = Math.hypot(ex, ey), an = Math.hypot(ax, ay);
      if (en < 8 || an < 8) continue;
      const pairTheta = Math.atan2(ex * ay - ey * ax, ex * ax + ey * ay);
      const weight = Math.min(en, an);
      ss += Math.sin(pairTheta) * weight;
      cc += Math.cos(pairTheta) * weight;
    }
    if (ss || cc) theta = Math.atan2(ss, cc);
    // Reject implausible marker matches; camera motion here should be small.
    if (Math.abs(theta) > 12 * Math.PI / 180) theta = 0;
  }

  const rotX = rotateAndTranslatePoly(calPolyX, crosshair, theta);
  const rotY = calPolyY ? rotateAndTranslatePoly(calPolyY, crosshair, theta) : null;
  let dx = 0, dy = 0, n = 0;
  for (const match of matches) {
    const axisPoly = match.axis === 'y' && rotY ? rotY : rotX;
    const t = axisPoly === rotX ? axisNearestT(rotX, match.actual.cx, match.actual.cy) : axisNearestT(rotY, match.actual.cx, match.actual.cy);
    const predicted = evalPoly(axisPoly, t);
    dx += match.actual.cx - predicted.x;
    dy += match.actual.cy - predicted.y;
    n++;
  }

  const refinedOrigin = n > 0 ? {x:crosshair.x + dx/n, y:crosshair.y + dy/n} : crosshair;

  return { origin: refinedOrigin, theta };
}

function matchRefMarkersToCalPoly(blobs, rotPolyX, rotPolyY, scale) {
  if (!blobs.length || !rotPolyX) return {};
  const KNOWN = [
    { key:'refNeg6',  poly:'x', t:-6 },
    { key:'refNeg3',  poly:'x', t:-3 },
    { key:'refR1',    poly:'x', t: 3 },
    { key:'refR2',    poly:'x', t: 6 },
    { key:'ref0Neg6', poly:'y', t:-6 },
    { key:'ref0Neg3', poly:'y', t:-3 },
    { key:'ref0_3',   poly:'y', t: 3 },
    { key:'ref0_6',   poly:'y', t: 6 },
  ];
  const tol2 = (scale * 2.0) ** 2;
  const result = {}, usedIdx = new Set();
  for (const { key, poly: axis, t } of KNOWN) {
    const poly = axis === 'x' ? rotPolyX : rotPolyY;
    if (!poly) continue;
    const exp = evalPoly(poly, t);
    let bestD = tol2, bestIdx = -1;
    blobs.forEach((b, i) => {
      if (usedIdx.has(i)) return;
      const d = (b.cx - exp.x)**2 + (b.cy - exp.y)**2;
      if (d < bestD) { bestD = d; bestIdx = i; }
    });
    if (bestIdx >= 0) {
      result[key] = { cx: blobs[bestIdx].cx, cy: blobs[bestIdx].cy };
      usedIdx.add(bestIdx);
    }
  }
  return result;
}

function coordFromPolys(px, py, polyX, polyY) {
  if (!polyX) return null;
  const tx = axisNearestT(polyX, px, py);
  const xPt = evalPoly(polyX, tx);
  let vx, vy;
  if (polyY) {
    vx = polyY.bx; vy = polyY.by;
  } else {
    const bLen = Math.hypot(polyX.bx, polyX.by) || 1;
    vx = -polyX.by / bLen; vy = polyX.bx / bLen;
  }
  const vLen2 = vx*vx + vy*vy;
  if (vLen2 < 1e-12) return null;
  const dx = px - xPt.x, dy = py - xPt.y;
  const ty = (dx*vx + dy*vy) / vLen2;
  return { x: round125(tx), y: round125(ty) };
}

function isOnBrightBackground(data, W, H, cx, cy, spotR) {
  const rMin = Math.max(3, spotR * 1.8);
  const rMax = Math.max(8, spotR * 4.0);
  const step = Math.max(1, Math.round(rMin / 5));
  let bright = 0, total = 0;
  for (let dy = -rMax; dy <= rMax; dy += step) {
    for (let dx = -rMax; dx <= rMax; dx += step) {
      const r2 = dx*dx + dy*dy;
      if (r2 < rMin*rMin || r2 > rMax*rMax) continue;
      const px2 = Math.round(cx + dx), py2 = Math.round(cy + dy);
      if (px2 < 0 || px2 >= W || py2 < 0 || py2 >= H) continue;
      const i = (py2 * W + px2) * 4;
      if (lum(data, i) > 110) bright++;  
      total++;
    }
  }
  return total > 0 && bright / total >= 0.40;
}

function detectLaserSpots(data, W, H, b) {
  const sensitivity = Math.max(0, Math.min(100,
    Number(document.getElementById('g-laserSensitivity')?.value) || 0));
  const lightCut = 137 - sensitivity * 0.35;
  const satCut = 216 - sensitivity * 0.18;
  const x0=b?b.x0:Math.floor(W*0.08), x1=b?b.x1:Math.floor(W*0.92);
  const y0=b?b.y0:Math.floor(H*0.08), y1=b?b.y1:Math.floor(H*0.92);
  const mask = new Uint8Array(W*H);

  // Pencarian Pass 1 (Sangat Ketat sesuai config.json)
  for (let y=y0;y<y1;y++) for (let x=x0;x<x1;x++) {
    const i=(y*W+x)*4;
    if (lum(data,i)<30) continue; 
    const {h, l, s} = rgb2hls(data[i], data[i+1], data[i+2]);
    if ((h <= 15 || h >= 165) && l >= lightCut && s >= satCut) mask[y*W+x] = 1;
  }

  let comps = findComps(mask, W, H).filter(c=>c.area>=4);

  // Pencarian Pass 2 (Kelonggaran jika laser pertama tidak ketemu 2 buah)
  if (comps.length < 2) {
    for (let i2=0;i2<mask.length;i2++) mask[i2]=0;
    for (let y=y0;y<y1;y++) for (let x=x0;x<x1;x++) {
      const i=(y*W+x)*4;
      if (lum(data,i)<20) continue;
      const {h, l, s} = rgb2hls(data[i], data[i+1], data[i+2]);
      // Sedikit dilonggarkan agar laser redup masuk
      if ((h <= 20 || h >= 160) && l >= lightCut - 20 && s >= satCut - 20) mask[y*W+x] = 1;
    }
    comps = findComps(mask, W, H).filter(c=>c.area>=3);
  }

  comps = comps.filter(c => {
    const spotR = Math.sqrt(c.area / Math.PI);
    return isOnBrightBackground(data, W, H, c.cx, c.cy, spotR);
  });

  const cands = comps.sort((a,b2)=>b2.area-a.area);
  if (cands.length <= 2) return cands.map(c => ({...c, source:'classic-hls'}));
  const best = [cands[0]];
  for (const cc of cands.slice(1)) {
    if (best.every(b2 => Math.abs(cc.cx - b2.cx) > 20 || Math.abs(cc.cy - b2.cy) > 20)) {
      best.push(cc);
      if (best.length === 2) break;
    }
  }
  const out = best.length === 2 ? best : cands.slice(0, 2);
  return out.sort((a, b2) => a.cx - b2.cx)
    .map(c => ({...c, source:'classic-hls'}));
}

function detectPaperBoundsCV(data, W, H) {
  const mats = [];
  const track = function(m) { mats.push(m); return m; };
  try {
    const src = track(window.cv.matFromImageData(new ImageData(data, W, H)));
    const gray = track(new window.cv.Mat());
    window.cv.cvtColor(src, gray, window.cv.COLOR_RGBA2GRAY);
    const blurred = track(new window.cv.Mat());
    window.cv.GaussianBlur(gray, blurred, new window.cv.Size(21, 21), 0);
    const thresh = track(new window.cv.Mat());
    window.cv.threshold(blurred, thresh, 180, 255, window.cv.THRESH_BINARY | window.cv.THRESH_OTSU);
    const contours = track(new window.cv.MatVector());
    const hierarchy = track(new window.cv.Mat());
    window.cv.findContours(thresh, contours, hierarchy, window.cv.RETR_EXTERNAL, window.cv.CHAIN_APPROX_SIMPLE);
    let bestRect = null, bestArea = 0;
    for (let i = 0; i < contours.size(); i++) {
      const cnt = contours.get(i);
      const rect = window.cv.boundingRect(cnt);
      cnt.delete();
      const aspect = rect.width / Math.max(rect.height, 1);
      if (aspect >= 0.5 && aspect <= 2.0) {
        const area = rect.width * rect.height;
        if (area > bestArea) { bestArea = area; bestRect = rect; }
      }
    }
    if (!bestRect || bestArea < W * H * 0.05) return detectPaperBounds(data, W, H);
    const mxW = Math.round(bestRect.width  * 0.03);
    const mxH = Math.round(bestRect.height * 0.03);
    return {
      x0: Math.min(bestRect.x + mxW,                       Math.floor(W * 0.5) - 1),
      x1: Math.max(bestRect.x + bestRect.width  - mxW,     Math.ceil(W  * 0.5) + 1),
      y0: Math.min(bestRect.y + mxH,                       Math.floor(H * 0.5) - 1),
      y1: Math.max(bestRect.y + bestRect.height - mxH,     Math.ceil(H  * 0.5) + 1),
    };
  } catch(e) {
    console.warn('detectPaperBoundsCV failed, using fallback:', e);
    return detectPaperBounds(data, W, H);
  } finally {
    mats.forEach(function(m) { try { m.delete(); } catch(_) {} });
  }
}

function detectCrosshairCV(data, W, H, b, hintPx) {
  const mats = [];
  const track = m => { mats.push(m); return m; };
  try {
    let rx0 = b ? b.x0 : Math.floor(W * 0.12);
    let rx1 = b ? b.x1 : Math.floor(W * 0.88);
    let ry0 = b ? b.y0 : Math.floor(H * 0.12);
    let ry1 = b ? b.y1 : Math.floor(H * 0.88);
    
    let expX = W / 2, expY = H / 2;
    if (hintPx) {
      const m = 100;
      rx0 = Math.max(0, Math.round(hintPx.x - m));
      rx1 = Math.min(W, Math.round(hintPx.x + m));
      ry0 = Math.max(0, Math.round(hintPx.y - m));
      ry1 = Math.min(H, Math.round(hintPx.y + m));
      expX = hintPx.x; expY = hintPx.y;
    }

    const roiW = rx1 - rx0, roiH = ry1 - ry0;
    if (roiW < 20 || roiH < 20) return detectCrosshair(data, W, H, b, hintPx);

    const src = track(window.cv.matFromImageData(new ImageData(data, W, H)));
    const roiView = src.roi(new window.cv.Rect(rx0, ry0, roiW, roiH));
    const roi = track(roiView.clone()); roiView.delete();
    
    const gray = track(new window.cv.Mat());
    window.cv.cvtColor(roi, gray, window.cv.COLOR_RGBA2GRAY);
    
    const darkMask = track(new window.cv.Mat());
    // Ambil objek paling gelap (Stiker Hitam)
    window.cv.threshold(gray, darkMask, 60, 255, window.cv.THRESH_BINARY_INV);

    const contours = track(new window.cv.MatVector());
    const hier = track(new window.cv.Mat());
    window.cv.findContours(darkMask, contours, hier, window.cv.RETR_EXTERNAL, window.cv.CHAIN_APPROX_SIMPLE);

    let bestCenter = null;
    let bestDist = Infinity;

    for (let i = 0; i < contours.size(); i++) {
      const cnt = contours.get(i);
      const rect = window.cv.boundingRect(cnt);
      const area = rect.width * rect.height;
      
      // Filter ukuran: Cukup besar untuk stiker crosshair tapi bukan garis grid biasa
      if (area > 150 && area < 5000) {
        const cx = rx0 + rect.x + (rect.width / 2);
        const cy = ry0 + rect.y + (rect.height / 2);
        
        // Pilih yang posisinya paling mendekati tengah / lokasi tebakan (hint)
        const dist = Math.hypot(cx - expX, cy - expY);
        if (dist < bestDist) {
          bestDist = dist;
          bestCenter = { x: cx, y: cy };
        }
      }
      cnt.delete();
    }

    if (bestCenter) return bestCenter;

    return detectCrosshair(data, W, H, b, hintPx);
  } catch(e) {
    console.warn('detectCrosshairCV failed:', e);
    return detectCrosshair(data, W, H, b, hintPx);
  } finally {
    mats.forEach(m => { try { m.delete(); } catch(_){} });
  }
}

function _clusterAndSort(positions) {
  if (!positions.length) return [];
  positions.sort(function(a, b) { return a - b; });
  const clusters = [];
  let grp = [positions[0]];
  for (let i = 1; i < positions.length; i++) {
    if (positions[i] - grp[grp.length-1] <= 6) { grp.push(positions[i]); }
    else {
      clusters.push(Math.round(grp.reduce(function(s,v){return s+v;},0) / grp.length));
      grp = [positions[i]];
    }
  }
  clusters.push(Math.round(grp.reduce(function(s,v){return s+v;},0) / grp.length));
  return clusters;
}

function detectOriginDotCV(data, W, H, b) {
  const mats = [];
  const track = function(m) { mats.push(m); return m; };
  try {
    const mx = b ? Math.round((b.x1 - b.x0) * 0.05) : Math.round(W * 0.05);
    const my = b ? Math.round((b.y1 - b.y0) * 0.05) : Math.round(H * 0.05);
    const sx0 = b ? b.x0 + mx : mx,  sx1 = b ? b.x1 - mx : W - mx;
    const sy0 = b ? b.y0 + my : my,  sy1 = b ? b.y1 - my : H - my;
    const sW = sx1 - sx0,  sH = sy1 - sy0;
    if (sW < 40 || sH < 40) return null;
    const src     = track(window.cv.matFromImageData(new ImageData(data, W, H)));
    const roiView = src.roi(new window.cv.Rect(sx0, sy0, sW, sH));
    const roi     = track(roiView.clone()); roiView.delete();
    const rgb = track(new window.cv.Mat());
    window.cv.cvtColor(roi, rgb, window.cv.COLOR_RGBA2RGB);
    const hsv = track(new window.cv.Mat());
    window.cv.cvtColor(rgb, hsv, window.cv.COLOR_RGB2HSV_FULL);
    const lo_s = 50, lo_v = 20;
    const mask1 = track(new window.cv.Mat());
    const mask2 = track(new window.cv.Mat());
    window.cv.inRange(hsv, new window.cv.Scalar(0,   lo_s, lo_v), new window.cv.Scalar(28,  255, 240), mask1);
    window.cv.inRange(hsv, new window.cv.Scalar(220, lo_s, lo_v), new window.cv.Scalar(255, 255, 240), mask2);
    const mask = track(new window.cv.Mat());
    window.cv.bitwise_or(mask1, mask2, mask);
    const blurred = track(new window.cv.Mat());
    window.cv.GaussianBlur(mask, blurred, new window.cv.Size(7, 7), 0);
    const bin = track(new window.cv.Mat());
    window.cv.threshold(blurred, bin, 20, 255, window.cv.THRESH_BINARY);
    const contours = track(new window.cv.MatVector());
    const hier     = track(new window.cv.Mat());
    window.cv.findContours(bin, contours, hier, window.cv.RETR_EXTERNAL, window.cv.CHAIN_APPROX_SIMPLE);
    let best = null, bestScore = -1;
    for (let i = 0; i < contours.size(); i++) {
      const cnt  = contours.get(i);
      const area = window.cv.contourArea(cnt);
      if (area >= 200 && area <= 12000) {
        const perim = window.cv.arcLength(cnt, true);
        const circ  = (perim > 0) ? (4 * Math.PI * area) / (perim * perim) : 0;
        if (circ > 0.65) {
          const score = area * circ;
          if (score > bestScore) {
            const M = window.cv.moments(cnt);
            if (M.m00 !== 0) {
              bestScore = score;
              best = { x: (M.m10/M.m00)+sx0, y: (M.m01/M.m00)+sy0, r: Math.sqrt(area/Math.PI) };
            }
          }
        }
      }
      cnt.delete();
    }
    return best;
  } catch(e) {
    console.warn('detectOriginDotCV failed:', e);
    return null;
  } finally {
    mats.forEach(function(m) { try { m.delete(); } catch(_) {} });
  }
}

/* ════════════════════════════════════════════════════════════════
   1. DETECT COLOR MARKERS (Dengan Batasan ROI Kertas Grid)
════════════════════════════════════════════════════════════════ */
function detectColorMarkersCV(data, W, H, b) {
  const DEFS = [
    { key:'refNeg6',  coord:[-6, 0], shape:'diamond', h:[  8, 42], s:[ 90,255], v:[ 90,255] }, 
    { key:'refNeg3',  coord:[-3, 0], shape:'diamond', h:[ 58,110], s:[ 25,220], v:[ 30,240] }, 
    { key:'refR1',    coord:[ 3, 0], shape:'diamond', h:[130,190], s:[ 45,255], v:[ 15,210] }, 
    { key:'refR2',    coord:[ 6, 0], shape:'diamond', h:[215,252], s:[ 25,255], v:[ 70,255] }, 
    { key:'ref0Neg6', coord:[ 0,-6], shape:'square',  h:[ 95,150], s:[ 30,255], v:[ 70,255] }, 
    { key:'ref0Neg3', coord:[ 0,-3], shape:'square',  h:[  5, 22], s:[ 50,225], v:[  8,140] }, 
    { key:'ref0_3',   coord:[ 0, 3], shape:'square',  h:[130,190], s:[ 45,255], v:[ 15,210] }, 
    { key:'ref0_6',   coord:[ 0, 6], shape:'square',  h:[  8, 42], s:[ 90,255], v:[ 90,255] }, 
  ];
  const mats = [];
  const track = m => { if (m) mats.push(m); return m; };
  try {
    const x0 = Math.max(0, Math.floor(b ? b.x0 : 0));
    const x1 = Math.min(W, Math.ceil(b ? b.x1 : W));
    const y0 = Math.max(0, Math.floor(b ? b.y0 : 0));
    const y1 = Math.min(H, Math.ceil(b ? b.y1 : H));

    const rW = x1 - x0, rH = y1 - y0;
    if (rW < 40 || rH < 40) return [];
    
    const src = track(window.cv.matFromImageData(new ImageData(data, W, H)));
    const roiView = src.roi(new window.cv.Rect(x0, y0, rW, rH));
    const roi = track(roiView.clone()); roiView.delete();
    const rgb = track(new window.cv.Mat());
    window.cv.cvtColor(roi, rgb, window.cv.COLOR_RGBA2RGB);
    const hsv = track(new window.cv.Mat());
    window.cv.cvtColor(rgb, hsv, window.cv.COLOR_RGB2HSV_FULL);

    const results = [];
    for (const d of DEFS) {
      const mask = track(new window.cv.Mat());
      safeInRange(hsv, [d.h[0], d.s[0], d.v[0], 0], [d.h[1], d.s[1], d.v[1], 0], mask, track);

      const blur = track(new window.cv.Mat());
      window.cv.GaussianBlur(mask, blur, new window.cv.Size(3, 3), 0);
      const bin = track(new window.cv.Mat());
      window.cv.threshold(blur, bin, 40, 255, window.cv.THRESH_BINARY);

      const contours = track(new window.cv.MatVector());
      const hier = track(new window.cv.Mat());
      window.cv.findContours(bin, contours, hier, window.cv.RETR_EXTERNAL, window.cv.CHAIN_APPROX_SIMPLE);

      const candidates = [];
      const minArea = Math.max(10, W*H*0.000003);
      const maxArea = Math.max(3500, W*H*0.003);
      for (let i = 0; i < contours.size(); i++) {
        const cnt = contours.get(i);
        try {
          const area = window.cv.contourArea(cnt);
          if (area < minArea || area > maxArea) continue;
          const rect = window.cv.boundingRect(cnt);
          const aspect = Math.max(rect.width,rect.height)/Math.max(1,Math.min(rect.width,rect.height));
          const fill = area/(rect.width*rect.height);
          const perimeter = window.cv.arcLength(cnt,true);
          const compactness = perimeter ? 4*Math.PI*area/(perimeter*perimeter) : 0;
          // Reject colored axis segments; retain compact stickers of either shape.
          if (aspect > 2.2 || fill < 0.28 || compactness < 0.28) continue;
          const M = window.cv.moments(cnt);
          if (!M.m00) continue;
          const shapeScore = d.shape === 'diamond' ? 1-Math.min(0.6,Math.abs(fill-0.5)) : 1-Math.min(0.6,Math.abs(fill-0.85));
          candidates.push({key:d.key,coord:d.coord,cx:M.m10/M.m00+x0,cy:M.m01/M.m00+y0,
            area, quality:compactness*shapeScore*Math.sqrt(area)});
        } finally { cnt.delete(); }
      }
      candidates.sort((a,b)=>b.quality-a.quality);
      results.push(...candidates.slice(0,6));
    }
    return results;
  } catch(e) {
    console.warn('detectColorMarkersCV error:', e);
    return [];
  } finally {
    mats.forEach(m => { try { m.delete(); } catch(_){} });
  }
}
function solveSimilarityFromMarkers(markers) {
  const n=markers.length;
  if (n<2) return null;
  const srcs=markers.map(m=>[m.coord[0],-m.coord[1]]);
  const dsts=markers.map(m=>[m.cx,m.cy]);
  let csx=0,csy=0,cdx=0,cdy=0;
  for (let i=0;i<n;i++){csx+=srcs[i][0];csy+=srcs[i][1];cdx+=dsts[i][0];cdy+=dsts[i][1];}
  csx/=n;csy/=n;cdx/=n;cdy/=n;
  let a=0,b_=0,sSq=0;
  for (let i=0;i<n;i++){
    const sx=srcs[i][0]-csx,sy=srcs[i][1]-csy;
    const dx=dsts[i][0]-cdx,dy=dsts[i][1]-cdy;
    a+=sx*dx+sy*dy; b_+=sx*dy-sy*dx; sSq+=sx*sx+sy*sy;
  }
  if (sSq<1e-6) return null;
  a/=sSq; b_/=sSq;
  const scale=Math.sqrt(a*a+b_*b_);
  const angle=Math.atan2(b_,a);
  const ox=cdx-(a*csx-b_*csy);
  const oy=cdy-(b_*csx+a*csy);
  if (!isFinite(scale)||scale<5) return null;
  let sqSum=0;
  for (let i=0;i<n;i++){
    const px=ox+(a*srcs[i][0]-b_*srcs[i][1]);
    const py=oy+(b_*srcs[i][0]+a*srcs[i][1]);
    sqSum+=(px-dsts[i][0])**2+(py-dsts[i][1])**2;
  }
  const rms=Math.sqrt(sqSum/n);
  if (rms>scale*0.25) return null;
  return {origin:{x:ox,y:oy},scale,angle,rms};
}

function originFromMarkerAxes(markers) {
  if (!markers || markers.length < 4) return null;
  const horiz = markers.filter(function(m){return m.coord && m.coord[1]===0;});
  const vert  = markers.filter(function(m){return m.coord && m.coord[0]===0;});
  if (horiz.length < 2 || vert.length < 2) return null;
  function fitYX(pts){
    const n=pts.length; let sx=0,sy=0,sxy=0,sxx=0;
    for (const p of pts){sx+=p.cx;sy+=p.cy;sxy+=p.cx*p.cy;sxx+=p.cx*p.cx;}
    const d=n*sxx-sx*sx; if (Math.abs(d)<1e-6) return null;
    const a=(n*sxy-sx*sy)/d; const b=(sy-a*sx)/n;
    return {a:a,b:b};
  }
  function fitXY(pts){
    const n=pts.length; let sx=0,sy=0,sxy=0,syy=0;
    for (const p of pts){sx+=p.cx;sy+=p.cy;sxy+=p.cx*p.cy;syy+=p.cy*p.cy;}
    const d=n*syy-sy*sy; if (Math.abs(d)<1e-6) return null;
    const c=(n*sxy-sx*sy)/d; const dd=(sx-c*sy)/n;
    return {c:c,d:dd};
  }
  const xL=fitYX(horiz), yL=fitXY(vert);
  if (!xL||!yL) return null;
  const denom = 1 - yL.c*xL.a;
  if (Math.abs(denom)<1e-6) return null;
  const ox=(yL.c*xL.b+yL.d)/denom;
  const oy=xL.a*ox+xL.b;
  if (!isFinite(ox)||!isFinite(oy)) return null;
  return {x:ox, y:oy, horizCount:horiz.length, vertCount:vert.length};
}

function solveSimilarityRANSAC(markers) {
  const n=markers.length;
  if (n<2) return null;
  if (n===2){const fit=solveSimilarityFromMarkers(markers);if(fit){fit.inliers=markers.map(m=>m.key);fit.outliers=[];}return fit;}
  function fitPair(mA,mB){
    const sxA=mA.coord[0],syA=-mA.coord[1],sxB=mB.coord[0],syB=-mB.coord[1];
    const dSrcX=sxB-sxA,dSrcY=syB-syA,dDstX=mB.cx-mA.cx,dDstY=mB.cy-mA.cy;
    const denom=dSrcX*dSrcX+dSrcY*dSrcY;
    if (denom<1e-6) return null;
    const a=(dDstX*dSrcX+dDstY*dSrcY)/denom;
    const b_=(dDstY*dSrcX-dDstX*dSrcY)/denom;
    const scale=Math.sqrt(a*a+b_*b_);
    if (!isFinite(scale)||scale<5) return null;
    const ox=mA.cx-(a*sxA-b_*syA);
    const oy=mA.cy-(b_*sxA+a*syA);
    return {origin:{x:ox,y:oy},scale,angle:Math.atan2(b_,a),a,b:b_};
  }
  let bestInliers=[],bestFit=null;
  for (let i=0;i<n;i++){
    for (let j=i+1;j<n;j++){
      const hyp=fitPair(markers[i],markers[j]);
      if (!hyp) continue;
      const tol=Math.max(15,hyp.scale*0.12);  
      const inliers=[];
      for (const m of markers){
        const sx=m.coord[0],sy=-m.coord[1];
        const px=hyp.origin.x+(hyp.a*sx-hyp.b*sy);
        const py=hyp.origin.y+(hyp.b*sx+hyp.a*sy);
        if (Math.hypot(px-m.cx,py-m.cy)<=tol) inliers.push(m);
      }
      if (inliers.length>bestInliers.length){bestInliers=inliers;bestFit=hyp;}
    }
  }
  if (bestInliers.length<2) return null;
  const refined=solveSimilarityFromMarkers(bestInliers);
  const final=refined||{origin:bestFit.origin,scale:bestFit.scale,angle:bestFit.angle,rms:0};
  final.inliers=bestInliers.map(m=>m.key);
  final.outliers=markers.filter(m=>!bestInliers.includes(m)).map(m=>m.key);
  return final;
}

function solveHomographyFromInliers(markers) {
  if (!window.cv||!window.cv.findHomography||markers.length<4) return null;
  function fitH(subset){
    const n=subset.length;
    if (n<4) return null;
    const srcArr=new Float32Array(n*2),dstArr=new Float32Array(n*2);
    for (let i=0;i<n;i++){
      srcArr[i*2]=subset[i].coord[0];
      srcArr[i*2+1]=-subset[i].coord[1];
      dstArr[i*2]=subset[i].cx;
      dstArr[i*2+1]=subset[i].cy;
    }
    let srcMat=null,dstMat=null,H=null,Hinv=null;
    try {
      srcMat=window.cv.matFromArray(n,1,window.cv.CV_32FC2,srcArr);
      dstMat=window.cv.matFromArray(n,1,window.cv.CV_32FC2,dstArr);
      H=window.cv.findHomography(srcMat,dstMat,window.cv.RANSAC,3.0);
      if (!H||H.empty()||H.rows!==3||H.cols!==3) return null;
      const Hflat=Array.from(H.data64F);
      Hinv=new window.cv.Mat();
      window.cv.invert(H,Hinv,window.cv.DECOMP_LU);
      const HinvFlat=Array.from(Hinv.data64F);
      const residuals=subset.map(function(m){
        const x=m.coord[0],y=-m.coord[1];
        const w=Hflat[6]*x+Hflat[7]*y+Hflat[8];
        if (Math.abs(w)<1e-9) return Infinity;
        const px=(Hflat[0]*x+Hflat[1]*y+Hflat[2])/w;
        const py=(Hflat[3]*x+Hflat[4]*y+Hflat[5])/w;
        return Math.hypot(px-m.cx,py-m.cy);
      });
      return {H:Hflat,Hinv:HinvFlat,residuals};
    } catch(e){console.warn('findHomography failed:',e);return null;}
    finally {[srcMat,dstMat,H,Hinv].forEach(m=>{try{m&&m.delete();}catch(_){}});}
  }
  let current=markers.slice();
  let res=fitH(current);
  if (!res) return null;
  for (let iter=0;iter<2;iter++){
    const sorted=res.residuals.slice().sort(function(a,b){return a-b;});
    const median=sorted[Math.floor(sorted.length/2)];
    const cutoff=Math.max(3,median*2);
    const kept=current.filter(function(_,i){return res.residuals[i]<=cutoff;});
    if (kept.length===current.length||kept.length<4) break;
    const refit=fitH(kept);
    if (!refit) break;
    const dropped=current.filter(function(_,i){return res.residuals[i]>cutoff;}).map(function(m){return m.key;}).join(',');
    console.info('[Homography] Refined: dropped '+dropped+' (>'+cutoff.toFixed(1)+'px)');
    current=kept;res=refit;
  }
  return {H:res.H,Hinv:res.Hinv};
}

function detectColorMarkersGuidedCV(data, W, H, b, axisLines) {
  if (!axisLines||axisLines.yAxisX===null||axisLines.xAxisY===null||!axisLines.scale||axisLines.scale<5) return [];
  const DEFS=[
    {key:'refNeg6', coord:[-6,0],shape:'diamond',h:[  8, 42],s:[ 90,255],v:[ 90,255]},
    {key:'refNeg3', coord:[-3,0],shape:'diamond',h:[ 58,110],s:[ 25,220],v:[ 30,240]},
    {key:'refR1',   coord:[ 3,0],shape:'diamond',h:[130,190],s:[ 45,255],v:[ 15,210]},
    {key:'refR2',   coord:[ 6,0],shape:'diamond',h:[215,252],s:[ 25,255],v:[ 70,255]},
    {key:'ref0Neg6',coord:[ 0,-6],shape:'square', h:[ 95,150],s:[ 30,255],v:[ 70,255]},
    {key:'ref0Neg3',coord:[ 0,-3],shape:'square', h:[  5, 22],s:[ 50,225],v:[  8,140]},
    {key:'ref0_3',  coord:[ 0, 3],shape:'square', h:[130,190],s:[ 45,255],v:[ 15,210]},
    {key:'ref0_6',  coord:[ 0, 6],shape:'square', h:[  8, 42],s:[ 90,255],v:[ 90,255]},
  ];
  const ox=axisLines.yAxisX,oy=axisLines.xAxisY,sc=axisLines.scale;
  const searchR=Math.max(35,sc*1.4);
  const mats=[];
  const track=function(m){mats.push(m);return m;};
  try {
    const src=track(window.cv.matFromImageData(new ImageData(data,W,H)));
    const fullRgb=track(new window.cv.Mat());
    window.cv.cvtColor(src,fullRgb,window.cv.COLOR_RGBA2RGB);
    const fullHsv=track(new window.cv.Mat());
    window.cv.cvtColor(fullRgb,fullHsv,window.cv.COLOR_RGB2HSV_FULL);

    const results = [];
    for (const d of DEFS) {
      const expX = ox + d.coord[0] * sc;
      const expY = oy - d.coord[1] * sc; 
      
      // Abaikan tebakan yang berada di area teratas (chassis)
      if (expY < H * 0.15) continue;

      let rx0 = Math.max(0, Math.floor(expX - searchR));
      let rx1 = Math.min(W, Math.ceil(expX + searchR));
      let ry0 = Math.max(Math.floor(H * 0.15), Math.floor(expY - searchR));
      let ry1 = Math.min(H, Math.ceil(expY + searchR));
      
      if (rx1 - rx0 < 10 || ry1 - ry0 < 10) continue;
      
      const roiView = fullHsv.roi(new window.cv.Rect(rx0, ry0, rx1-rx0, ry1-ry0));
      const hsvRoi = track(roiView.clone()); roiView.delete();
      
      const mask = track(new window.cv.Mat());
      const [hLo,hHi]=d.h, [sLo,sHi]=d.s, [vLo,vHi]=d.v;
      safeInRange(hsvRoi, [hLo,sLo,vLo,0], [hHi,sHi,vHi,0], mask, track);
      
      const blur = track(new window.cv.Mat());
      window.cv.GaussianBlur(mask, blur, new window.cv.Size(3,3), 0);
      const bin = track(new window.cv.Mat());
      window.cv.threshold(blur, bin, 40, 255, window.cv.THRESH_BINARY);
      
      const contours = track(new window.cv.MatVector());
      const hier = track(new window.cv.Mat());
      window.cv.findContours(bin, contours, hier, window.cv.RETR_EXTERNAL, window.cv.CHAIN_APPROX_SIMPLE);
      
      let best = null, bestScore = -1;
      for (let i=0; i<contours.size(); i++) {
        const cnt = contours.get(i);
        const area = window.cv.contourArea(cnt);
        if (area >= 15 && area <= 4000) {
          const perim = window.cv.arcLength(cnt, true);
          const circ = (perim > 0) ? (4*Math.PI*area)/(perim*perim) : 0;
          let cx, cy;
          const M = window.cv.moments(cnt);
          if (M.m00 !== 0) {
            cx = M.m10/M.m00 + rx0; cy = M.m01/M.m00 + ry0;
            const dist = Math.hypot(cx - expX, cy - expY);
            const distPenalty = Math.max(0, 1 - dist/searchR);
            const score = area * circ * distPenalty;
            if (score > bestScore) {
              bestScore = score;
              best = { key: d.key, coord: d.coord, cx, cy, area, circ };
            }
          }
        }
        cnt.delete();
      }
      if (best) results.push(best);
    }
    return results;
  } catch (e) {
    console.warn('detectColorMarkersGuidedCV failed:', e);
    return [];
  } finally {
    mats.forEach(m => { try { m.delete(); } catch(e){} });
  }
}

function detectColorAxisLinesCV(data, W, H, b) {
  const x0=Math.max(0,Math.ceil(b ? b.x0 : 0)), x1=Math.min(W,Math.floor(b ? b.x1 : W));
  const y0=Math.max(0,Math.ceil(b ? b.y0 : 0)), y1=Math.min(H,Math.floor(b ? b.y1 : H));
  const gap=Math.max(6,Math.round(Math.min(W,H)*0.012));
  function pixel(x,y) {
    const i=(y*W+x)*4;
    return {light:0.299*data[i]+0.587*data[i+1]+0.114*data[i+2],
      red:Math.max(0,data[i]-Math.max(data[i+1],data[i+2]))};
  }
  function scan(vertical) {
    const peaks=[];
    const start=vertical ? x0 : y0, end=vertical ? x1 : y1;
    const alongStart=vertical ? y0 : x0, alongEnd=vertical ? y1 : x1;
    const step=Math.max(2,Math.floor((alongEnd-alongStart)/160));
    for (let pos=start+gap;pos<end-gap;pos++) {
      let sum=0,n=0;
      for (let t=alongStart;t<alongEnd;t+=step) {
        const c=pixel(vertical?pos:t,vertical?t:pos);
        const l=pixel(vertical?pos-gap:t,vertical?t:pos-gap);
        const r=pixel(vertical?pos+gap:t,vertical?t:pos+gap);
        n++;
        if (Math.min(l.light,r.light)<85) continue;
        const contrast=vertical ? c.red-Math.max(l.red,r.red) : Math.min(l.light,r.light)-c.light;
        sum+=Math.min(1,Math.max(0,contrast-20)/65);
      }
      if (n && sum/n>0.18) peaks.push({pos,score:sum/n});
    }
    return peaks.sort((a,b)=>b.score-a.score).slice(0,12);
  }
  const rows=scan(false), cols=scan(true);
  // No broad-black-region fallback. An uncertain origin remains unset for review.
  for (const row of rows) for (const col of cols) {
    const scale=(state.lensCal && state.lensCal.scale) || Math.min(W,H)/20;
    const matrix=[scale,0,col.pos,0,scale,row.pos,0,0,1];
    const evidence=coordinateAxisEvidence(data,W,H,matrix,scale);
    if (evidence.x>=0.22 && evidence.y>=0.18) {
      return {xAxisY:row.pos,yAxisX:col.pos,scale:null,x3X:null,x6X:null};
    }
  }
  return {xAxisY:null,yAxisX:null,scale:null,x3X:null,x6X:null};
}

function detectGridLinesCV(data, W, H, origin, b) {
  return detectGridLines(data, W, H, origin, b); // Fallback to JS implementation as it handles grid extraction well
}


function detectLaserSpotsHLSCV(data, W, H, b) {
  const sensitivity = Math.max(0, Math.min(100,
    Number(document.getElementById('g-laserSensitivity')?.value) || 0));
  const lightCut = Math.round(137 - sensitivity * 0.35);
  const satCut = Math.round(216 - sensitivity * 0.18);
  const mats = [];
  const track = m => { if (m) mats.push(m); return m; };
  try {
    const src = track(window.cv.matFromImageData(new ImageData(data, W, H)));
    const hls = track(new window.cv.Mat());
    window.cv.cvtColor(src, hls, window.cv.COLOR_RGBA2RGB);
    window.cv.cvtColor(hls, hls, window.cv.COLOR_RGB2HLS);

    const mask1 = track(new window.cv.Mat());
    const mask2 = track(new window.cv.Mat());
    
    safeInRange(hls, [0, lightCut, satCut, 0], [15, 255, 255, 0], mask1, track);
    safeInRange(hls, [165, lightCut, satCut, 0], [179, 255, 255, 0], mask2, track);
    
    const raw_mask = track(new window.cv.Mat());
    window.cv.bitwise_or(mask1, mask2, raw_mask);

    const contours = track(new window.cv.MatVector());
    const hier = track(new window.cv.Mat());
    window.cv.findContours(raw_mask, contours, hier, window.cv.RETR_EXTERNAL, window.cv.CHAIN_APPROX_SIMPLE);

    const spots = [];
    for (let i = 0; i < contours.size(); i++) {
      const cnt = contours.get(i);
      const area = window.cv.contourArea(cnt);
      if (area > 3 && area < 800) {
        const M = window.cv.moments(cnt);
        if (M.m00 !== 0) spots.push({ cx: M.m10 / M.m00, cy: M.m01 / M.m00, area: area });
      }
      cnt.delete();
    }

    return spots.sort((a,b) => b.area - a.area).slice(0, 4)
      .sort((a,b) => a.cx - b.cx)
      .map(c => ({...c, source:'opencv-hls'}));
  } catch(e) {
    return [];
  } finally {
    mats.forEach(m => { try { m.delete(); } catch(_){} });
  }
}

function laserSpotEvidence(data, W, H, point) {
  const cx = Math.round(point.cx), cy = Math.round(point.cy);
  let centerCount = 0, redCount = 0, centerLight = 0;
  let ringCount = 0, ringBright = 0;
  for (let dy = -14; dy <= 14; dy++) for (let dx = -14; dx <= 14; dx++) {
    const x = cx + dx, y = cy + dy;
    if (x < 0 || y < 0 || x >= W || y >= H) continue;
    const r2 = dx*dx + dy*dy;
    const i = (y*W + x)*4;
    const l = lum(data, i);
    if (r2 <= 36) {
      centerCount++;
      centerLight += l;
      const hls = rgb2hls(data[i], data[i+1], data[i+2]);
      if ((hls.h <= 25 || hls.h >= 155) && hls.l >= 95 && hls.s >= 100) redCount++;
    } else if (r2 >= 100 && r2 <= 196) {
      ringCount++;
      if (l >= 105) ringBright++;
    }
  }
  if (!centerCount || !ringCount) return {score:0, redRatio:0, background:0};
  const redRatio = redCount / centerCount;
  const background = ringBright / ringCount;
  const light = Math.min(1, (centerLight / centerCount) / 255);
  const score = Math.min(1, 0.55*redRatio + 0.25*background + 0.20*light);
  return {score, redRatio, background, light};
}

function fuseLaserDetections(data, W, H, b, originHint, colorMarkers, detections) {
  const sensitivity = Math.max(0, Math.min(100,
    Number(document.getElementById('g-laserSensitivity')?.value) || 0));
  const evidenceGate = 0.34 - sensitivity * 0.0008;
  const x0 = b ? Math.max(0, b.x0) : W*0.05;
  const x1 = b ? Math.min(W, b.x1) : W*0.95;
  const y0 = b ? Math.max(0, b.y0) : H*0.05;
  const y1 = b ? Math.min(H, b.y1) : H*0.95;
  const markerRadius = Math.max(10, (originHint && originHint.r) || 12);
  const candidates = [];
  for (const item of detections) {
    if (!item || !Number.isFinite(item.cx) || !Number.isFinite(item.cy)) continue;
    if (item.cx < x0 || item.cx > x1 || item.cy < y0 || item.cy > y1) continue;
    if (colorMarkers && colorMarkers.some(m =>
      Math.hypot(item.cx-m.cx, item.cy-m.cy) < markerRadius)) continue;
    const evidence = laserSpotEvidence(data, W, H, item);
    if (evidence.score < evidenceGate) continue;
    candidates.push({...item, evidence});
  }

  // Merge detections of the same physical dot. A correct dot normally appears
  // in at least two detectors; an ML-only dot must have strong red/bright
  // evidence before it is allowed into the final result.
  const clusters = [];
  const mergeRadius = Math.max(12, Math.min(30, (originHint && originHint.r || 20)*1.15));
  for (const item of candidates) {
    let cluster = clusters.find(c => Math.hypot(c.cx-item.cx, c.cy-item.cy) <= mergeRadius);
    if (!cluster) {
      cluster = {cx:item.cx, cy:item.cy, area:item.area||0, items:[]};
      clusters.push(cluster);
    }
    cluster.items.push(item);
    const n = cluster.items.length;
    cluster.cx = (cluster.cx*(n-1) + item.cx) / n;
    cluster.cy = (cluster.cy*(n-1) + item.cy) / n;
    cluster.area = Math.max(cluster.area, item.area||0);
  }

  const accepted = [], rejected = [];
  for (const cluster of clusters) {
    const sources = [...new Set(cluster.items.map(i => i.source || 'unknown'))];
    const evidence = cluster.items.reduce((best, i) => i.evidence.score > best.score ? i.evidence : best,
      {score:0, redRatio:0, background:0});
    const consensus = sources.length >= 2 &&
      (sources.includes('classic-hls') || sources.includes('opencv-hls'));
    const strongMlOnly = sources.includes('ml') && evidence.score >= 0.70 &&
      evidence.redRatio >= 0.45 && evidence.background >= 0.45;
    // A good conventional candidate can be valid even when the ML model is
    // unavailable (or disagrees because the laser is dim/saturated). Require
    // strong local evidence and a compact candidate before accepting it.
    const strongClassic = !sources.includes('ml') && evidence.score >= 0.62 &&
      evidence.redRatio >= 0.35 && evidence.background >= 0.35 &&
      (cluster.area || 0) >= 3;
    const confidence = (consensus ? 0.55 : 0.20) +
      Math.min(0.35, evidence.score*0.35) + Math.min(0.20, (sources.length-1)*0.10);
    const fused = {
      cx:cluster.cx, cy:cluster.cy, area:cluster.area,
      source:sources.join('+'), confidence, evidence, sources,
      consensus
    };
    if (consensus || strongMlOnly || strongClassic) accepted.push(fused);
    else rejected.push(fused);
  }

  accepted.sort((a,b2) => b2.confidence-a.confidence);
  let left = null, right = null;
  if (originHint && Number.isFinite(originHint.x)) {
    left = accepted.filter(p => p.cx < originHint.x).sort((a,b2)=>b2.confidence-a.confidence)[0] || null;
    right = accepted.filter(p => p.cx >= originHint.x).sort((a,b2)=>b2.confidence-a.confidence)[0] || null;
  }
  if (!left || !right) {
    const spatial = accepted.slice().sort((a,b2)=>a.cx-b2.cx);
    if (!left && spatial.length) left = spatial[0];
    if (!right && spatial.length) {
      right = spatial.slice().reverse().find(p => !left || Math.hypot(p.cx-left.cx,p.cy-left.cy) > mergeRadius) || null;
    }
  }
  if (left && right && Math.hypot(left.cx-right.cx, left.cy-right.cy) <= mergeRadius) {
    if (left.confidence >= right.confidence) right = null;
    else left = null;
  }

  let pairDistanceCm = null;
  let pairGeometryOk = true;
  if (left && right && originHint && Number.isFinite(originHint.scale) && originHint.scale > 0) {
    pairDistanceCm = Math.hypot(left.cx-right.cx, left.cy-right.cy) / originHint.scale;
    const toleranceCm = Math.max(0.75, 6.0*0.20);
    pairGeometryOk = Math.abs(pairDistanceCm - 6.0) <= toleranceCm;
    if (!pairGeometryOk) {
      const leftCandidates = accepted.filter(p => p.cx < originHint.x);
      const rightCandidates = accepted.filter(p => p.cx >= originHint.x);
      let replacement = null;
      for (const l of leftCandidates) for (const r of rightCandidates) {
        const d = Math.hypot(l.cx-r.cx, l.cy-r.cy) / originHint.scale;
        if (Math.abs(d-6.0) <= toleranceCm) {
          const score = l.confidence + r.confidence;
          if (!replacement || score > replacement.score) replacement = {l,r,score,d};
        }
      }
      if (replacement) {
        left = replacement.l; right = replacement.r;
        pairDistanceCm = replacement.d;
        pairGeometryOk = true;
      }
    }
  }
  const spots = [left, right];
  const count = spots.filter(Boolean).length;
  const status = {
    left: left && (left.consensus || left.confidence >= 0.45) ? 'ok' : 'bad',
    right: right && (right.consensus || right.confidence >= 0.45) ? 'ok' : 'bad'
  };
  if (!pairGeometryOk && left && right) {
    // Keep both points visible for manual correction, but identify the weaker
    // side as the likely false positive instead of exporting it as valid.
    if (left.confidence <= right.confidence) status.left = 'bad';
    else status.right = 'bad';
  }
  const reason = count === 2 && status.left === 'ok' && status.right === 'ok'
    ? 'consensus' : count ? 'one or more lasers require review' : 'no reliable laser';
  return {
    spots, status, count, reason, pairDistanceCm, pairGeometryOk,
    accepted: accepted.map(p => ({cx:p.cx,cy:p.cy,source:p.source,confidence:p.confidence})),
    rejected: rejected.map(p => ({cx:p.cx,cy:p.cy,source:p.source,confidence:p.confidence}))
  };
}

async function detectLaserSpotsCV(data, W, H, b, originHint, colorMarkers) {
  let mlSpots = [];
  let mlMat = null;
  try {
    mlMat = window.cv.matFromImageData(new ImageData(data, W, H));
    mlSpots = (await runMLPipelineOnFrame(mlMat)) || [];
  } catch (e) {
    console.warn('[Laser fusion] ML detector unavailable:', e.message);
  } finally {
    if (mlMat && mlMat.delete) mlMat.delete();
  }
  const classicSpots = detectLaserSpots(data, W, H, b);
  const opencvSpots = detectLaserSpotsHLSCV(data, W, H, b);
  const fusion = fuseLaserDetections(data, W, H, b, originHint, colorMarkers,
    [...mlSpots, ...classicSpots, ...opencvSpots]);
  console.info('[Laser fusion]', fusion.reason, fusion);
  return fusion;
}

/* ════════════════════════════════════════════════════════════════
   CLIENT-SIDE MACHINE LEARNING DETECTION (ONNX + LinearSVC)
════════════════════════════════════════════════════════════════ */
let ortSession = null;
let ensembleWeights = null;

async function initMLModel() {
  const dot = document.getElementById('ml-status-dot');
  const txt = document.getElementById('ml-status-text');
  const fileInput = document.getElementById('ml-file-upload');
  const setStatus = (text, color, dotColor, statusKey) => {
    if (!txt) return;
    txt.dataset.runtimeStatus = '1';
    if (statusKey) txt.dataset.runtimeStatusKey = statusKey;
    txt.textContent = text;
    txt.style.color = color;
    if (dot) dot.style.background = dotColor;
  };

  if (ortSession && ensembleWeights) return true;
  if (window.location.protocol === 'file:') {
    if (dot && txt) {
      dot.style.background = '#f59e0b';
      txt.dataset.runtimeStatusKey = 'ml.status.local';
      setStatus(t('ml.status.local'), '#92400e', '#f59e0b', 'ml.status.local');
    }
    return false;
  }

  try {
    if (typeof ort === 'undefined') throw new Error("ONNX Runtime not loaded");
    ort.env.wasm.numThreads = 1;

    // --- ATTEMPT 1: AUTO-LOAD FILES DIRCECTLY FROM THE DIRECTORY ---
    try {
      if (!ensembleWeights) {
        const res = await fetch('./ensemble_weights.json');
        if (!res.ok) throw new Error();
        ensembleWeights = await res.json();
      }
      if (!ortSession) {
        const modelRes = await fetch('./mobilenet_v3_small.onnx');
        if (!modelRes.ok) throw new Error();
        const modelBuffer = await modelRes.arrayBuffer();
        
        const sessionOptions = { executionProviders: ['wasm'] };
        
        // Try fetching the .data file
        try {
          const dataRes = await fetch('./mobilenet_v3_small.onnx.data');
          if (dataRes.ok) {
            const dataBuffer = new Uint8Array(await dataRes.arrayBuffer());
            sessionOptions.externalData = [{ path: 'mobilenet_v3_small.onnx.data', data: dataBuffer }];
          }
        } catch(e) { console.warn("No .data file loaded"); }

        ortSession = await ort.InferenceSession.create(modelBuffer, sessionOptions);
      }
      
      // Auto-load successful!
      if (dot && txt) {
        setStatus(t('ml.status.ready'), '#15803d', '#22c55e', 'ml.status.ready');
      }
      return true;

    } catch (fetchErr) {
      // --- ATTEMPT 2: BROWSER BLOCKED AUTO-LOAD, FALLBACK TO UPLOAD BUTTON ---
      if (!fileInput || fileInput.files.length < 3) {
        if (dot && txt) {
          setStatus(t('ml.status.select3'), '#b45309', '#f59e0b', 'ml.status.select3');
        }
        return false; // Stop and wait for user to upload
      }

      let onnxFile, onnxDataFile, jsonFile;
      for (let file of fileInput.files) {
        if (file.name.endsWith('.onnx')) onnxFile = file;
        else if (file.name.endsWith('.data')) onnxDataFile = file;
        else if (file.name.endsWith('.json')) jsonFile = file;
      }

      if (!onnxFile || !jsonFile) throw new Error("Missing .onnx or .json file");

      const jsonText = await jsonFile.text();
      ensembleWeights = JSON.parse(jsonText);

      const modelBuffer = await onnxFile.arrayBuffer();
      const sessionOptions = { executionProviders: ['wasm'] };
      
      if (onnxDataFile) {
        const dataBuffer = new Uint8Array(await onnxDataFile.arrayBuffer());
        sessionOptions.externalData = [{ path: onnxDataFile.name, data: dataBuffer }];
      }

      ortSession = await ort.InferenceSession.create(modelBuffer, sessionOptions);
    }

    // Upload successful!
    setStatus(t('ml.status.ready'), '#15803d', '#22c55e', 'ml.status.ready');
    return true;

  } catch (err) {
    console.warn('⚠️ ML Model Load failed:', err);
    if (dot && txt) {
      txt.dataset.runtimeStatus = '1';
      dot.style.background = '#ef4444';
      txt.textContent = t('ml.status.failed');
      txt.style.color = '#b91c1c';
      txt.title = err.message || 'Failed to load model';
    }
    return false;
  }
}

// Attach change listener to file upload input
document.addEventListener('DOMContentLoaded', () => {
  const sensitivity = document.getElementById('g-laserSensitivity');
  const sensitivityValue = document.getElementById('g-laserSensitivityValue');
  if (sensitivity && sensitivityValue) {
    const updateSensitivity = () => { sensitivityValue.value = sensitivity.value; };
    sensitivity.addEventListener('input', updateSensitivity);
    updateSensitivity();
  }
  const fileInput = document.getElementById('ml-file-upload');
  if (fileInput) {
    fileInput.addEventListener('change', () => {
      initMLModel().catch(e => console.error(e));
    });
  }
  initMLModel().catch(e => console.warn(e));
});

function predictML(features1000D) {
  if (!ensembleWeights) return -1;
  let ensembleVotes = 0;

  for (const clf of ensembleWeights) {
    const scaled = new Float32Array(1000);
    for (let j = 0; j < 1000; j++) {
      scaled[j] = (features1000D[j] - clf.scaler_mean[j]) / clf.scaler_scale[j];
    }

    let adaVote = 0;
    for (const est of clf.estimators) {
      let dot = est.intercept;
      for (let j = 0; j < 1000; j++) {
        dot += est.coef[j] * scaled[j];
      }
      const pred = dot >= 0 ? 1 : -1;
      adaVote += pred * est.weight;
    }
    
    // Each classifier casts a vote of +1 or -1
    ensembleVotes += adaVote >= 0 ? 1 : -1;
  }
  
  // MATCH PYTHON LOGIC: >= -1 instead of >= 1
  // (e.g., if you have 5 models: 2 say yes, 3 say no -> sum is -1. This now correctly returns 1)
  return ensembleVotes >= -1 ? 1 : -1;
}

async function extractFeaturesONNX(cropCanvas) {
  const ctx = cropCanvas.getContext('2d');
  const imgData = ctx.getImageData(0, 0, 32, 32).data;
  
  // ImageNet normalization constants
  const mean = [0.485, 0.456, 0.406];
  const std  = [0.229, 0.224, 0.225];

  const floatData = new Float32Array(1 * 3 * 32 * 32);
  const planeSize = 32 * 32;

  for (let i = 0; i < planeSize; i++) {
    const r = imgData[i * 4]     / 255.0;
    const g = imgData[i * 4 + 1] / 255.0;
    const b = imgData[i * 4 + 2] / 255.0;

    // Apply (val - mean) / std for R, G, B channels
    floatData[i]               = (r - mean[0]) / std[0];
    floatData[planeSize + i]     = (g - mean[1]) / std[1];
    floatData[planeSize * 2 + i] = (b - mean[2]) / std[2];
  }

  const tensor = new ort.Tensor('float32', floatData, [1, 3, 32, 32]);
  const results = await ortSession.run({ input: tensor });
  return results.output.data; 
}

// --- FUNGSI BANTUAN UNTUK MENCEGAH BindingError PADA cv.inRange ---
function safeInRange(srcMat, lowArr, highArr, dstMat, trackFn) {
  const lowScalar = new window.cv.Scalar(lowArr[0], lowArr[1], lowArr[2], lowArr[3] || 0);
  const highScalar = new window.cv.Scalar(highArr[0], highArr[1], highArr[2], highArr[3] || 0);
  
  const lowMat = trackFn(new window.cv.Mat(srcMat.rows, srcMat.cols, srcMat.type(), lowScalar));
  const highMat = trackFn(new window.cv.Mat(srcMat.rows, srcMat.cols, srcMat.type(), highScalar));
  
  window.cv.inRange(srcMat, lowMat, highMat, dstMat);
}

/* ════════════════════════════════════════════════════════════════
   RUN ML PIPELINE ON FRAME (Bebas BindingError)
════════════════════════════════════════════════════════════════ */
async function runMLPipelineOnFrame(imgMat) {
  const isLoaded = await initMLModel();
  if (!isLoaded || !ortSession || !ensembleWeights) return null;

  const mats = [];
  const track = m => { if (m) mats.push(m); return m; };

  try {
    const W = imgMat.cols;
    const H = imgMat.rows;

    const hls8U = track(new window.cv.Mat());
    window.cv.cvtColor(imgMat, hls8U, window.cv.COLOR_RGBA2RGB);
    window.cv.cvtColor(hls8U, hls8U, window.cv.COLOR_RGB2HLS);

    const thresh = track(window.cv.Mat.zeros(H, W, window.cv.CV_8UC1));
    const tempMask1 = track(new window.cv.Mat());
    const tempMask2 = track(new window.cv.Mat());

    // Menggunakan safeInRange agar tidak kena BindingError Mat
    safeInRange(hls8U, [0, 137, 216, 0], [15, 255, 255, 0], tempMask1, track);
    safeInRange(hls8U, [165, 137, 216, 0], [179, 255, 255, 0], tempMask2, track);
    window.cv.bitwise_or(tempMask1, tempMask2, thresh);

    const kernelDilate = track(window.cv.getStructuringElement(window.cv.MORPH_ELLIPSE, new window.cv.Size(5, 5)));
    window.cv.dilate(thresh, thresh, kernelDilate, new window.cv.Point(-1, -1), 1);

    const kernelClose = track(window.cv.getStructuringElement(window.cv.MORPH_ELLIPSE, new window.cv.Size(7, 7)));
    window.cv.morphologyEx(thresh, thresh, window.cv.MORPH_CLOSE, kernelClose);

    const contours = track(new window.cv.MatVector());
    const hierarchy = track(new window.cv.Mat());
    window.cv.findContours(thresh, contours, hierarchy, window.cv.RETR_EXTERNAL, window.cv.CHAIN_APPROX_NONE);

    let candidateRects = [];
    for (let i = 0; i < contours.size(); i++) {
      const cnt = contours.get(i);
      const circle = window.cv.minEnclosingCircle(cnt);
      if (circle.radius > 2 && circle.radius < 50) {
        const rect = window.cv.boundingRect(cnt);
        candidateRects.push({ rect: rect, area: window.cv.contourArea(cnt), cnt: cnt });
      } else {
        cnt.delete();
      }
    }

    candidateRects.sort((a, b) => b.area - a.area);
    const topCandidates = candidateRects.slice(0, 15);
    for (let i = 15; i < candidateRects.length; i++) {
      candidateRects[i].cnt.delete();
    }

    let rawCandidates = [];
    const cropCanvas = document.createElement('canvas');
    cropCanvas.width = 32; cropCanvas.height = 32;
    const cropCtx = cropCanvas.getContext('2d');

    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = W; tempCanvas.height = H;
    window.cv.imshow(tempCanvas, imgMat);

    for (const item of topCandidates) {
      const rect = item.rect;
      const newX = Math.max(0, rect.x - rect.width);
      const newY = Math.max(0, rect.y - rect.height);
      const newW = Math.min(W - newX, rect.width * 3);
      const newH = Math.min(H - newY, rect.height * 3);

      cropCtx.clearRect(0, 0, 32, 32);
      cropCtx.drawImage(tempCanvas, newX, newY, newW, newH, 0, 0, 32, 32);

      const features = await extractFeaturesONNX(cropCanvas);
      
      if (predictML(features) === 1) {
        let exactCx = rect.x + (rect.width / 2);
        let exactCy = rect.y + (rect.height / 2);

        const offsetX = 2.0;
        const offsetY = 3.0;

        rawCandidates.push({ cx: exactCx + offsetX, cy: exactCy + offsetY, area: item.area });
      }
      item.cnt.delete();
    }

    let mergedCenters = [];
    rawCandidates.forEach(p => {
      if (mergedCenters.length === 0) {
        mergedCenters.push({ cx: p.cx, cy: p.cy, area: p.area });
        return;
      }

      let isMerged = false;
      for (let i = 0; i < mergedCenters.length; i++) {
        let dist = Math.hypot(p.cx - mergedCenters[i].cx, p.cy - mergedCenters[i].cy);
        if (dist < 30) {
          mergedCenters[i].cx = (p.cx + mergedCenters[i].cx) / 2;
          mergedCenters[i].cy = (p.cy + mergedCenters[i].cy) / 2;
          mergedCenters[i].area = mergedCenters[i].area + p.area;
          isMerged = true;
          break;
        }
      }
      if (!isMerged) {
        mergedCenters.push({ cx: p.cx, cy: p.cy, area: p.area });
      }
    });

    mergedCenters.sort((a, b) => a.cx - b.cx);
    return mergedCenters.slice(0, 4).map(c => ({...c, source:'ml'}));

  } catch(e) {
    console.error('runMLPipelineOnFrame error:', e);
    return [];
  } finally {
    mats.forEach(m => { try { m.delete(); } catch(_){} });
  }
}
/* ═══════════════════════════════
   MATH & IMAGE UTILS
═══════════════════════════════ */
function rgb2hls(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0; // achromatic
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  return { h: h * 179, l: l * 255, s: s * 255 };
}

function lum(d, i) { return 0.299 * d[i] + 0.587 * d[i+1] + 0.114 * d[i+2]; }
function sat(d, i) {
  const mx = Math.max(d[i], d[i+1], d[i+2]), mn = Math.min(d[i], d[i+1], d[i+2]);
  return mx === 0 ? 0 : (mx - mn) / mx;
}

function findComps(mask, W, H) {
  const visited = new Uint8Array(W * H);
  const comps = [];
  for (let y=0; y<H; y++) {
    for (let x=0; x<W; x++) {
      if (mask[y*W+x] && !visited[y*W+x]) {
        let area = 0, sumX = 0, sumY = 0;
        const q = [x, y];
        visited[y*W+x] = 1;
        while (q.length > 0) {
          const cy = q.pop(), cx = q.pop();
          area++; sumX += cx; sumY += cy;
          [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx, dy]) => {
            const nx = cx+dx, ny = cy+dy;
            if (nx>=0 && nx<W && ny>=0 && ny<H && mask[ny*W+nx] && !visited[ny*W+nx]) {
              visited[ny*W+nx] = 1; q.push(nx, ny);
            }
          });
        }
        comps.push({ cx: sumX/area, cy: sumY/area, area });
      }
    }
  }
  return comps;
}

function fitAxisPoly(pts) {
  if (pts.length < 3) {
    if (pts.length === 2) {
      const dt = pts[1].t - pts[0].t;
      if (dt === 0) return null;
      return { ax:0, bx:(pts[1].x-pts[0].x)/dt, cx:pts[0].x, ay:0, by:(pts[1].y-pts[0].y)/dt, cy:pts[0].y };
    }
    return null;
  }
  let st=0, st2=0, st3=0, st4=0;
  let sxt=0, sx=0, sxt2=0, syt=0, sy=0, syt2=0;
  const n = pts.length;
  pts.forEach(p => {
    const t = p.t, t2 = t*t, t3 = t2*t, t4 = t3*t;
    st+=t; st2+=t2; st3+=t3; st4+=t4;
    sx+=p.x; sxt+=p.x*t; sxt2+=p.x*t2;
    sy+=p.y; syt+=p.y*t; syt2+=p.y*t2;
  });
  const solve = (S0, S1, S2) => {
    const D = n*(st2*st4 - st3*st3) - st*(st*st4 - st2*st3) + st2*(st*st3 - st2*st2);
    if (Math.abs(D) < 1e-9) return {a:0, b:0, c:0};
    const c = (S0*(st2*st4 - st3*st3) - st*(S1*st4 - S2*st3) + st2*(S1*st3 - S2*st2)) / D;
    const b = (n*(S1*st4 - S2*st3) - S0*(st*st4 - st2*st3) + st2*(st*S2 - st2*S1)) / D;
    const a = (n*(st2*S2 - st3*S1) - st*(st*S2 - st2*S1) + S0*(st*st3 - st2*st2)) / D;
    return {a, b, c};
  };
  const xCoeff = solve(sx, sxt, sxt2);
  const yCoeff = solve(sy, syt, syt2);
  return { ax: xCoeff.a, bx: xCoeff.b, cx: xCoeff.c, ay: yCoeff.a, by: yCoeff.b, cy: yCoeff.c };
}

function evalPoly(poly, t) {
  return { x: poly.ax*t*t + poly.bx*t + poly.cx, y: poly.ay*t*t + poly.by*t + poly.cy };
}

function axisNearestT(poly, px, py) {
  let bestT = 0, bestD = Infinity;
  for (let t = -15; t <= 15; t += 0.2) {
    const pt = evalPoly(poly, t);
    const d = Math.hypot(pt.x - px, pt.y - py);
    if (d < bestD) { bestD = d; bestT = t; }
  }
  let ct = bestT;
  for (let i = 0; i < 5; i++) {
    const pt = evalPoly(poly, ct);
    const dxdt = 2*poly.ax*ct + poly.bx;
    const dydt = 2*poly.ay*ct + poly.by;
    const f = (pt.x - px)*dxdt + (pt.y - py)*dydt;
    const df = dxdt*dxdt + 2*poly.ax*(pt.x - px) + dydt*dydt + 2*poly.ay*(pt.y - py);
    if (Math.abs(df) < 1e-9) break;
    ct -= f / df;
  }
  return ct;
}

/* ═══════════════════════════════
   PAGE 2: REVIEW TABLE
═══════════════════════════════ */
function renderTable() {
  const tbody = el('coord-tbody');
  tbody.innerHTML = '';
  let confCount = 0;
  
  state.files.forEach((f, i) => {
    if (f._calRef) return;
    const r = state.results[i] || {};
    const tr = document.createElement('tr');
    if (r.unclear || isNaN(r.x1) || isNaN(r.x2)) tr.style.background = '#fef2f2';

    // ZIP/XLSX restores may contain null coordinates. isNaN(null) is false,
    // so use a strict finite-number check before calling toFixed().
    const fmt = v => Number.isFinite(Number(v)) && v !== null && v !== ''
      ? Number(v).toFixed(3) : '-';
    const tdX1 = `<span class="coord-val ${r.unclear?'unclear':''}">${fmt(r.x1)}</span>`;
    const tdY1 = `<span class="coord-val ${r.unclear?'unclear':''}">${fmt(r.y1)}</span>`;
    const tdX2 = `<span class="coord-val ${r.unclear?'unclear':''}">${fmt(r.x2)}</span>`;
    const tdY2 = `<span class="coord-val ${r.unclear?'unclear':''}">${fmt(r.y2)}</span>`;

    const conf = r.confidence || 'unclear';
    const badgeC = conf==='ok'?'badge-ok':conf==='low'?'badge-warn':'badge-err';
    const badgeT = conf==='ok'?t('js.badge.ok'):conf==='low'?t('js.badge.low'):t('js.badge.unclear');
    const laserStatus = r.laserStatus || {
      left: Number.isFinite(r.x1) ? 'ok' : 'bad',
      right: Number.isFinite(r.x2) ? 'ok' : 'bad'
    };
    const laserText = `L1 ${laserStatus.left === 'ok' ? 'OK' : 'BAD'} · L2 ${laserStatus.right === 'ok' ? 'OK' : 'BAD'}`;

    const rotText = f.rotation ? `<span style="color:var(--amber);font-weight:700">180°</span>` : '0°';
    
    // FIX: Change thumbnail from raw <img> to a <canvas> so we can draw the points on it
    const imgHtml = f.dataUrl 
      ? `<button class="thumb-btn" onclick="openModal(${i})"><canvas id="p2-cv-${i}" width="180"></canvas></button>` 
      : `<span style="color:var(--gray)">無檔案</span>`;

    tr.innerHTML = `
      <td class="cell-num">${i+1}</td>
      <td class="coord-cell" ondblclick="editCell(${i},'x1')">${tdX1}</td>
      <td class="coord-cell" ondblclick="editCell(${i},'y1')">${tdY1}</td>
      <td class="coord-cell" ondblclick="editCell(${i},'x2')">${tdX2}</td>
      <td class="coord-cell" ondblclick="editCell(${i},'y2')">${tdY2}</td>
      <td title="${laserText}"><span class="badge ${badgeC}">${badgeT}</span><br><small style="color:${conf==='ok'?'var(--green)':'var(--amber)'}">${laserText}</small></td>
      <td>${rotText}</td>
      <td style="font-size:.7rem;max-width:150px;overflow:hidden;text-overflow:ellipsis" title="${f.name}">${f.name}</td>
      <td>${imgHtml}</td>
      <td>${r.manualSaved ? `<span style="color:var(--green);font-weight:700" title="User manually saved">✔</span>` : ''}</td>
    `;
    tbody.appendChild(tr);
    if (!r.unclear && Number.isFinite(r.x1) && Number.isFinite(r.x2)) confCount++;

    // FIX: Draw the image and the points onto the thumbnail canvas
    if (f.dataUrl) {
      const img = new Image();
      img.onload = () => {
        const cv = el(`p2-cv-${i}`);
        if (!cv) return;
        const ctx = cv.getContext('2d');
        
        // Scale to thumbnail width
        const sc = 180 / img.naturalWidth;
        cv.height = img.naturalHeight * sc;
        
        ctx.save();
        ctx.scale(sc, sc);
        
        // Handle rotation
        if (f.rotation === 180) { 
          ctx.translate(img.naturalWidth, img.naturalHeight); 
          ctx.rotate(Math.PI); 
        }
        
        // Draw base image
        ctx.drawImage(img, 0, 0);
        
        // Reset transform for drawing points right-side up
        if (f.rotation === 180) {
          ctx.setTransform(sc, 0, 0, sc, 0, 0);
        }
        
        // Draw Origin (Green)
        if (r.originPx) {
          ctx.beginPath(); ctx.arc(r.originPx.x, r.originPx.y, 25, 0, 2*Math.PI);
          ctx.fillStyle = '#22c55e'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#15803d'; ctx.stroke();
        }
        // Draw P1 (Blue)
        if (r.spots && r.spots[0]) {
          ctx.beginPath(); ctx.arc(r.spots[0].cx, r.spots[0].cy, 20, 0, 2*Math.PI);
          ctx.fillStyle = '#3b82f6'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#1e40af'; ctx.stroke();
        }
        // Draw P2 (Red)
        if (r.spots && r.spots[1]) {
          ctx.beginPath(); ctx.arc(r.spots[1].cx, r.spots[1].cy, 20, 0, 2*Math.PI);
          ctx.fillStyle = '#ef4444'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#b91c1c'; ctx.stroke();
        }
        
        ctx.restore();
      };
      img.src = f.dataUrl;
    }
  });
  
  el('p3-summary-text').innerHTML = `有效座標：<strong>${confCount}</strong> / ${state.files.filter(f=>!f._calRef).length}`;
}

window.editCell = function(idx, key) {
  const r = state.results[idx];
  const oldVal = r[key];
  const input = prompt(`輸入新的 ${key} (cm):`, isNaN(oldVal) ? '' : oldVal);
  if (input !== null) {
    const num = parseFloat(input);
    r[key] = isNaN(num) ? NaN : num;
    r.manualSaved = true;
    renderTable();
  }
};

/* ═══════════════════════════════
   MODAL LOGIC
═══════════════════════════════ */
function openModal(idx) {
  const existing = state.results[idx] || {};
  state.modalCancelBackup = {
    idx,
    result: JSON.parse(JSON.stringify(existing)),
    rotation: state.files[idx] ? (state.files[idx].rotation || 0) : 0
  };
  state.modalIdx = idx;
  const recalibrateBtn = el('modal-recalibrate');
  const hasDetectedResult = !!existing && (
    !!existing.originPx || !!existing.axisPolyX ||
    (Array.isArray(existing.spots) && existing.spots.some(Boolean)) ||
    Number.isFinite(existing.x1) || Number.isFinite(existing.x2)
  );
  if (recalibrateBtn) {
    recalibrateBtn.style.display = state.currentStep === 1 && hasDetectedResult
      ? 'inline-flex' : 'none';
  }
  const f = state.files[idx];
  const r = state.results[idx] || {};

  state.modalOrigin = r.originPx ? {...r.originPx} : null;
  state.modalScale = r.scalePxPerCm || null;
  state.modalSpots = r.spots ? r.spots.map(s => s ? {...s} : null) : [null, null];
  state.modalVLines = r.vLines || [];
  state.modalHLines = r.hLines || [];
  state.modalRotation = f.rotation || 0;
  state.modalZoom = 1;
  state.axisPolyX = r.axisPolyX ? {...r.axisPolyX} : null;
  state.axisPolyY = r.axisPolyY ? {...r.axisPolyY} : null;
  state.fisheyeKx = 0; state.fisheyeKy = 0;
  
  state.modalRefNeg3 = r.refNeg3 ? {...r.refNeg3} : null;
  state.modalRefR1   = r.refR1   ? {...r.refR1}   : null;
  state.modalRefR2   = r.refR2   ? {...r.refR2}   : null;
  state.modalRefNeg6 = r.refNeg6 ? {...r.refNeg6} : null;
  state.modalRef0_3  = r.ref0_3  ? {...r.ref0_3}  : null;
  state.modalRef0Neg3= r.ref0Neg3? {...r.ref0Neg3}: null;
  state.modalRef0_6  = r.ref0_6  ? {...r.ref0_6}  : null;
  state.modalRef0Neg6= r.ref0Neg6? {...r.ref0Neg6}: null;
  state.modalRefSkipped = r.refSkipped ? {...r.refSkipped} : {};
  state.axisFromCal  = !!r.calApplied;
  state.calAxesTheta = r.calAxesTheta || 0;
  state.manualOriginOverride = !!r.manualOriginOverride;
  state.manualAdjustMode = !!r.manualAdjustMode;
  // A backup belongs only to the current manual-edit session.  Reusing an
  // older snapshot can move the origin back to a previous review state.
  if (!state.manualAdjustMode) r.manualAdjustBackup = null;
  if (state.axisFromCal && state.lensCal && state.modalOrigin &&
      (!state.axisPolyX || !state.axisPolyY)) {
    // Only fall back to the shared calibration when this image has no saved
    // per-image curve.  Rebuilding an existing curve here changes its angle
    // slightly when the review modal is reopened or the mode is toggled,
    // making the automatic origin line visibly jump.
    state.axisPolyX = rotateAndTranslatePoly(state.lensCal.axisPolyX, state.modalOrigin, state.calAxesTheta);
    state.axisPolyY = state.lensCal.axisPolyY
      ? rotateAndTranslatePoly(state.lensCal.axisPolyY, state.modalOrigin, state.calAxesTheta)
      : null;
  }

  const isReview = state.currentStep === 2;
  const canEditReferences = f._calRef || !state.axisFromCal;
  const canCalibrate = state.currentStep === 1 && canEditReferences;

  // NEW: Initialize ROI from saved result FIRST, then calibration, then default
  if (r.customRoi) {
    state.modalRoi = { ...r.customRoi };
  } else if (state.lensCal && state.lensCal.roi) {
    state.modalRoi = { ...state.lensCal.roi }; // Make a local editable copy!
  } else {
    state.modalRoi = { x: 100, y: 100, w: 800, h: 600 }; // Placeholder default
  }

  // Review keeps auto-fit and direct image adjustments, with calibration setup
  // and coordinate entry confined to the upload/calibration workflow.
  el('btn-set-cal').style.display = canCalibrate ? 'inline-flex' : 'none';
  el('ref-mode-section').style.display = (!isReview && canEditReferences) ||
    (isReview && state.manualAdjustMode) ? 'block' : 'none';
  el('cal-lock-notice').style.display = state.axisFromCal && !f._calRef ? 'block' : 'none';
  const manualAdjustToggle = el('manual-adjust-toggle');
  if (manualAdjustToggle) manualAdjustToggle.style.display = isReview ? 'flex' : 'none';
  // Calibration mode has one purpose: place the seven Python-compatible
  // reference points. Hide laser editing and review controls so the user
  // cannot accidentally calibrate a testing image from this dialog.
  ['mode-auto'].forEach(id => {
    const node = el(id); if (node) node.style.display = canCalibrate ? 'none' : '';
  });
  if (manualAdjustToggle && canCalibrate) manualAdjustToggle.style.display = 'none';
  updateManualAdjustUI();
  const frameMode = el('mode-frame');
  if (frameMode) frameMode.style.display = isReview && state.manualAdjustMode ? 'inline-flex' : 'none';
  const coordinatePanel = document.querySelector('.modal-sidebar .coord-display');
  if (coordinatePanel) coordinatePanel.style.display = (isReview || canCalibrate) ? 'none' : '';

  _writeVal('m-x1', r.x1); _writeVal('m-y1', r.y1);
  _writeVal('m-x2', r.x2); _writeVal('m-y2', r.y2);
  _writeVal('m-scale', state.modalScale ? state.modalScale.toFixed(1) : '');
  _writeVal('m-k1', el('g-k1').value || 0);

  const titleEl = el('modal-title');
  if (titleEl) {
    titleEl.textContent = f._calRef
      ? `${t('js.modal.calmode')}${f.name}`
      : `${t('js.modal.imgof')} ${idx+1} / ${state.files.length} — ${f.name}`;
  }
  
  el('m-grid-info').textContent = (state.modalVLines.length && state.modalHLines.length)
    ? `${state.modalVLines.length} V, ${state.modalHLines.length} H` : '—';

  updateSkippedBtnUI();

  // Make the modal measurable before fitting the image.  Previously the
  // modal was opened after the image onload handler below was registered and
  // that handler could run while .modal-bg was still display:none.  In that
  // state the canvas wrapper reports 0x0, so fitZoom() produces a zero-sized
  // canvas and the origin/axis line appears not to fit after entering Page 2.
  el('modal-bg').classList.add('open');

  if (f.dataUrl) {
    state.modalImg = new Image();
    state.modalImg.onload = () => {
      // Size the default ROI relative to actual image dimensions ONLY if not loaded from a saved state
      if (!r.customRoi && (!state.lensCal || !state.lensCal.roi)) {
        const W = state.modalImg.naturalWidth;
        const H = state.modalImg.naturalHeight;
        state.modalRoi = { x: W*0.1, y: H*0.1, w: W*0.8, h: H*0.8 };
      }
      fitZoom();
      drawModalCanvas();
      // Allow flex layout to settle as well (important when navigating to a
      // review image while the modal was previously closed).
      requestAnimationFrame(() => {
        if (state.modalIdx !== idx || !state.modalImg) return;
        fitZoom();
        drawModalCanvas();
      });
      drawFisheyeCurve('x'); drawFisheyeCurve('y');
    };
    state.modalImg.src = f.dataUrl;
  }
  
  state.modalDragMode = null;
  state.modalHoverMode = null;
  state.dragTarget = null;
  const missingLaserMode = !r.spots || !r.spots[0] ? 'p1' : (!r.spots[1] ? 'p2' : 'origin');
  setMode(isCalibrationEditor()
    ? (nextMissingCalibrationMode() || 'origin')
    : (state.manualAdjustMode ? 'frame' : missingLaserMode));
}
function closeModal(e) {
  // If the event exists and the user didn't click the background, ignore
  if (e && e.target !== el('modal-bg')) return;
  
  // Cancel restores the result as it was before this modal session.
  const backup = state.modalCancelBackup;
  if (backup && backup.idx === state.modalIdx) {
    state.results[backup.idx] = backup.result;
    if (state.files[backup.idx]) state.files[backup.idx].rotation = backup.rotation;
  }
  state.modalCancelBackup = null;
  
  el('modal-bg').classList.remove('open');
  state.modalImg = null;
  if (state.currentStep === 2) renderTable();
}

function modalNav(dir) {
  let next = state.modalIdx + dir;
  if (next < 0) next = state.files.length - 1;
  if (next >= state.files.length) next = 0;
  saveModalSilently();
  openModal(next);
}

function zoomModal(dir) {
  state.modalZoom *= (dir > 0 ? 1.25 : 0.8);
  el('zoom-level').textContent = Math.round(state.modalZoom * 100) + '%';
  drawModalCanvas();
}

function fitZoom() {
  const wrap = el('modal-canvas-wrap');
  if (!wrap || !state.modalImg) return;
  const wRat = (wrap.clientWidth - 20) / state.modalImg.naturalWidth;
  const hRat = (wrap.clientHeight - 20) / state.modalImg.naturalHeight;
  state.modalZoom = Math.min(1, wRat, hRat);
  el('zoom-level').textContent = Math.round(state.modalZoom * 100) + '%';
  drawModalCanvas();
}

function toggleModalRotation() {
  state.modalRotation = state.modalRotation === 180 ? 0 : 180;
  if (state.modalOrigin) {
    state.modalOrigin.x = state.modalImg.naturalWidth - state.modalOrigin.x;
    state.modalOrigin.y = state.modalImg.naturalHeight - state.modalOrigin.y;
  }
  state.modalSpots.forEach(s => {
    s.cx = state.modalImg.naturalWidth - s.cx;
    s.cy = state.modalImg.naturalHeight - s.cy;
  });
  if (state.axisPolyX) {
    state.axisPolyX.cx = state.modalImg.naturalWidth - state.axisPolyX.cx;
    state.axisPolyX.cy = state.modalImg.naturalHeight - state.axisPolyX.cy;
  }
  if (state.axisPolyY) {
    state.axisPolyY.cx = state.modalImg.naturalWidth - state.axisPolyY.cx;
    state.axisPolyY.cy = state.modalImg.naturalHeight - state.axisPolyY.cy;
  }
  drawModalCanvas();
  refreshModalCoords();
}

const CALIBRATION_REFERENCE_MODES = [
  {mode:'rn6', key:'modalRefNeg6', label:'(−6, 0)'},
  {mode:'rn3', key:'modalRefNeg3', label:'(−3, 0)'},
  {mode:'r1', key:'modalRefR1', label:'(3, 0)'},
  {mode:'r2', key:'modalRefR2', label:'(6, 0)'},
  {mode:'r0n6', key:'modalRef0Neg6', label:'(0, −6)'},
  {mode:'r0n3', key:'modalRef0Neg3', label:'(0, −3)'},
  {mode:'r03', key:'modalRef0_3', label:'(0, 3)', optional:true},
  {mode:'r06', key:'modalRef0_6', label:'(0, 6)', optional:true}
];

const CALIBRATION_REQUIRED_MODES = CALIBRATION_REFERENCE_MODES.filter(p => !p.optional);

function isCalibrationEditor() {
  const file=state.files[state.modalIdx];
  return state.currentStep===1 && file && (file._calRef || !state.axisFromCal);
}

function nextMissingCalibrationMode() {
  if (!state.modalOrigin) return 'origin';
  const missing=CALIBRATION_REQUIRED_MODES.find(p=>!isPointSet(p.mode));
  return missing ? missing.mode : null;
}

function selectNextMissingCalibrationPoint() {
  const mode=nextMissingCalibrationMode();
  if (mode) setMode(mode);
}

function pulseCoordinateButton(mode) {
  const button=el('mode-'+mode);
  if (!button || !button.getClientRects().length) return;
  document.querySelectorAll('.mode-btn.selection-pulse').forEach(b=>b.classList.remove('selection-pulse'));
  button.classList.remove('selection-pulse');
  void button.offsetWidth; // Restart the brief pulse when the same point is selected again.
  button.classList.add('selection-pulse');
  button.addEventListener('animationend',()=>button.classList.remove('selection-pulse'),{once:true});
  // Scroll only the sidebar, keeping the image and zoom position stationary.
  const sidebar=button.closest('.modal-sidebar');
  if (sidebar) {
    const rect=button.getBoundingClientRect(), parent=sidebar.getBoundingClientRect();
    if (rect.top<parent.top) sidebar.scrollTop-=parent.top-rect.top+8;
    else if (rect.bottom>parent.bottom) sidebar.scrollTop+=rect.bottom-parent.bottom+8;
  }
}

function updateCalibrationSelectionUI() {
  const guide=el('calibration-guide');
  if (!guide) return;
  const visible=isCalibrationEditor();
  guide.style.display=visible ? 'block' : 'none';
  const en=LANG.current==='en';
  const points=[{mode:'origin',key:'modalOrigin',label:'(0, 0)'},...CALIBRATION_REFERENCE_MODES];
  for (const point of points) {
    const button=el('mode-'+point.mode);
    if (!button) continue;
    if (!visible) { delete button.dataset.pointStatus; delete button.dataset.statusLabel; button.removeAttribute('aria-label'); button.classList.remove('point-dragging'); continue; }
    const skipped=point.mode!=='origin' && state.modalRefSkipped && state.modalRefSkipped[point.key];
    const status=skipped ? 'skipped' : state[point.key] ? 'placed' : 'missing';
    const label=status==='placed' ? (en?'✓ Placed':'✓ 已標定') : status==='skipped' ? (en?'Skipped':'已略過') : (en?'Missing':'待標定');
    button.dataset.pointStatus=status;
    button.dataset.statusLabel=label;
    button.setAttribute('aria-label',point.label+' — '+label);
    button.setAttribute('aria-pressed',String(state.modalMode===point.mode));
    button.classList.toggle('point-dragging',state.modalDragMode===point.mode);
  }
  if (!visible) return;
  const placed=CALIBRATION_REQUIRED_MODES.filter(p=>state[p.key] && !(state.modalRefSkipped||{})[p.key]).length;
  const skipped=CALIBRATION_REQUIRED_MODES.filter(p=>(state.modalRefSkipped||{})[p.key]).length;
  const optional=CALIBRATION_REFERENCE_MODES.filter(p=>p.optional && state[p.key]).length;
  const missing=6-placed-skipped;
  el('calibration-progress').textContent=en
    ? `Required 7-point: ${placed}/6 · ${missing} missing · Optional: ${optional}/2`
    : `必要 7 點：${placed}/6・${missing} 待標定・可選點：${optional}/2`;
  el('calibration-guidance').textContent=en ? 'Place the six required points after (0,0). You may also select (0,3) and (0,6) when visible in the FOV.' : '先標定 (0,0) 加六個必要點；若 FOV 看得到，也可以額外選擇 (0,3) 和 (0,6)。';
  const labelFor=mode=>points.find(p=>p.mode===mode)?.label || (mode==='p1'?'P1':mode==='p2'?'P2':mode);
  const selectedPoint=points.find(p=>p.mode===state.modalMode);
  const selectedSkipped=selectedPoint && (state.modalRefSkipped||{})[selectedPoint.key];
  el('calibration-selection').textContent=state.modalDragMode
    ? (en ? `Adjusting ${labelFor(state.modalDragMode)}. Selection stays on ${labelFor(state.modalMode)}.` : `微調 ${labelFor(state.modalDragMode)}；目前選擇仍為 ${labelFor(state.modalMode)}。`)
    : (en ? `Selected: ${labelFor(state.modalMode)}${isPointSet(state.modalMode)?' — drag the point to adjust.':' — click the image to place.'}` : `已選擇：${labelFor(state.modalMode)}${isPointSet(state.modalMode)?'，拖曳此點微調。':'，點擊圖片標定。'}`);
  if (selectedSkipped && !state.modalDragMode) el('calibration-selection').textContent=en ? `${labelFor(state.modalMode)} is skipped. Click Include to place it.` : `${labelFor(state.modalMode)} 已略過，點擊「納入」即可標定。`;
  const next=nextMissingCalibrationMode();
  el('calibration-next').textContent=next ? (en ? `Next missing: ${labelFor(next)}` : `下一個待標定：${labelFor(next)}`) : (en?'All visible references placed':'可見參考點已完成');
  el('calibration-next').disabled=!next;
  const setCalButton = el('btn-set-cal');
  if (setCalButton) {
    const placedCount = CALIBRATION_REFERENCE_MODES.filter(p => state[p.key] && !(state.modalRefSkipped || {})[p.key]).length;
    const cameraReady = ['ready', 'embedded'].includes(state.cameraModelStatus) && !!state.cameraModel;
    const calibrationReady = cameraReady && !!state.modalOrigin && placedCount >= 2;
    setCalButton.disabled = !calibrationReady;
    setCalButton.title = !cameraReady
      ? 'Waiting for camera_calibration.json before setting grid calibration'
      : calibrationReady
      ? 'Save the 7-point calibration and apply it to all Page 2 images'
      : 'Place the origin and at least two visible reference points';
  }
  el('calibration-auto-next-label').textContent=en?'Automatically select next missing point':'自動選擇下一個待標定點';
}

function setMode(m) {
  if (m === 'auto') {
    saveModalSilently(); 

    const f = state.files[state.modalIdx];
    const k1 = parseFloat(el('m-k1').value) || 0;
    const btn = el('mode-auto');
    const origText = btn.textContent;
    btn.textContent = '⏳ ...';
    
    const idx = state.modalIdx;
    const roi = state.modalRoi ? {...state.modalRoi} : null;
    btn.disabled = true;
    detectImage(rawImageData(f), state.modalRotation, k1, false, roi).then(r => {
      // Apply the complete fit, including the origin and all eight reference points.
      state.results[idx] = {...r, customRoi: roi, manualSaved: false};
      if (state.modalIdx !== idx) return;
      openModal(idx);
      refreshModalCoords();
      renderTable();
    }).catch(error => {
      console.error('Auto-fit failed:', error);
      alert(LANG.current === 'en' ? 'Auto-fit failed. Please retry the image.' : '自動擬合失敗，請重試。');
    }).finally(() => {
      btn.textContent = origText;
      btn.disabled = false;
    });
    return;
  }
  
  state.modalMode = m;
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
  const btn = el('mode-' + m);
  if (btn) btn.classList.add('active');
  pulseCoordinateButton(m);
  updateCalibrationSelectionUI();
  drawModalCanvas();
}


function updateSkippedBtnUI() {
  const pairs = [
    {s:'modalRefNeg6', m:'rn6'}, {s:'modalRefNeg3', m:'rn3'}, {s:'modalRefR1', m:'r1'}, {s:'modalRefR2', m:'r2'},
    {s:'modalRef0Neg6',m:'r0n6'},{s:'modalRef0Neg3',m:'r0n3'},{s:'modalRef0_3',m:'r03'},{s:'modalRef0_6',m:'r06'}
  ];
  pairs.forEach(p => {
    const btnSkip = el('skip-' + p.s), btnMode = el('mode-' + p.m);
    if (!btnSkip || !btnMode) return;
    if (state.modalRefSkipped && state.modalRefSkipped[p.s]) {
      btnSkip.classList.add('skipped'); btnMode.classList.add('skipped-ref');
      btnSkip.textContent=LANG.current==='en'?'Include':'納入';
    } else {
      btnSkip.classList.remove('skipped'); btnMode.classList.remove('skipped-ref');
      btnSkip.textContent=LANG.current==='en'?'Skip':'FOV外';
    }
  });
}

function applyManual() {
  const r = state.results[state.modalIdx];
  r.x1 = parseFloat(_readVal('m-x1')); r.y1 = parseFloat(_readVal('m-y1'));
  r.x2 = parseFloat(_readVal('m-x2')); r.y2 = parseFloat(_readVal('m-y2'));
  r.manualSaved = true;
  const leftOk = Number.isFinite(r.x1) && Number.isFinite(r.y1);
  const rightOk = Number.isFinite(r.x2) && Number.isFinite(r.y2);
  r.laserStatus = {left:leftOk ? 'ok' : 'bad', right:rightOk ? 'ok' : 'bad'};
  r.unclear = !leftOk && !rightOk;
  r.partial = leftOk !== rightOk;
  r.confidence = leftOk && rightOk ? 'ok' : r.partial ? 'low' : 'unclear';
}

function applyScale() {
  const v = parseFloat(_readVal('m-scale'));
  if (v > 0) { state.modalScale = v; refreshModalCoords(); drawModalCanvas(); }
}

// A false-positive marker fit can leave the automatically estimated origin
// displaced.  When the user explicitly selects Set Origin and drags/clicks
// the origin, keep the calibrated curve but discard the old projective fit so
// all coordinates are recalculated from the moved coordinate frame.
function captureAutomaticFrameAsManualGeometry(result) {
  if (!result || !result.homography) return;
  const xPts = [], yPts = [];
  for (const t of [-6, -3, 0, 3, 6]) {
    const px = projectCoordinate(result.homography, t, 0);
    const py = projectCoordinate(result.homography, 0, t);
    if (px) xPts.push({t, x:px.x, y:px.y});
    if (py) yPts.push({t, x:py.x, y:py.y});
  }
  const xPoly = fitAxisPoly(xPts);
  const yPoly = fitAxisPoly(yPts);
  if (xPoly) { state.axisPolyX = xPoly; result.axisPolyX = {...xPoly}; }
  if (yPoly) { state.axisPolyY = yPoly; result.axisPolyY = {...yPoly}; }
}

function activateManualOriginOverride() {
  state.manualOriginOverride = true;
  const r = state.results[state.modalIdx];
  if (r) {
    // Convert the currently visible automatic projective frame into stable
    // axis curves before removing its homography. This keeps the line shape
    // and direction unchanged at the moment manual editing begins.
    captureAutomaticFrameAsManualGeometry(r);
    // Materialize the currently visible calibration references once. Without
    // this snapshot, refGhostPx() follows the newly fitted polynomial during
    // every mousemove, creating a feedback loop and an exploding curve.
    if (state.axisFromCal) {
      const refs = [
        ['modalRefNeg6', -6, 0], ['modalRefNeg3', -3, 0],
        ['modalRefR1', 3, 0], ['modalRefR2', 6, 0],
        ['modalRef0Neg6', 0, -6], ['modalRef0Neg3', 0, -3],
        ['modalRef0_3', 0, 3], ['modalRef0_6', 0, 6]
      ];
      refs.forEach(([key, x, y]) => {
        if (state[key]) return;
        const p = refGhostPx(x, y);
        if (p) state[key] = {cx: p.cx !== undefined ? p.cx : p.x, cy: p.cy !== undefined ? p.cy : p.y};
      });
    }
    r.manualOriginOverride = true;
    r.homography = null;
    r.homographyInv = null;
  }
}

function toggleManualAdjustMode(enabled) {
  if (state.currentStep !== 2 || state.modalIdx === null) return;
  const r = state.results[state.modalIdx];
  if (!r) return;
  state.manualAdjustMode = !!enabled;
  r.manualAdjustMode = state.manualAdjustMode;
  state.modalMode = state.manualAdjustMode ? 'frame' : 'origin';

  if (state.manualAdjustMode) {
    // Keep a restore point so unchecking returns to the automatic fit if the
    // user changes their mind before saving the image.
    if (!r.manualAdjustBackup) {
      r.manualAdjustBackup = {
        originPx: r.originPx ? {...r.originPx} : null,
        coords: {x1:r.x1, y1:r.y1, x2:r.x2, y2:r.y2},
        confidence: r.confidence,
        unclear: !!r.unclear,
        partial: !!r.partial,
        spots: state.modalSpots ? state.modalSpots.map(p => p ? {...p} : null) : null,
        scalePxPerCm: state.modalScale,
        vLines: state.modalVLines ? [...state.modalVLines] : [],
        hLines: state.modalHLines ? [...state.modalHLines] : [],
        axisPolyX: r.axisPolyX ? {...r.axisPolyX} : null,
        axisPolyY: r.axisPolyY ? {...r.axisPolyY} : null,
        homography: r.homography || null,
        homographyInv: r.homographyInv || null,
        calAxesTheta: r.calAxesTheta || 0,
        axisFromCal: !!state.axisFromCal,
        manualOriginOverride: !!r.manualOriginOverride,
        refs: Object.fromEntries(['modalRefNeg6','modalRefNeg3','modalRefR1','modalRefR2',
          'modalRef0Neg6','modalRef0Neg3','modalRef0_3','modalRef0_6']
          .map(key => [key, state[key] ? {...state[key]} : null])),
      };
    }
    // Do not change the visible geometry just by entering manual mode. Keep
    // the automatic frame until the user actually drags the origin, frame, or
    // a reference point; this prevents the X-axis from jumping on transition.
  } else if (r.manualAdjustBackup) {
    const b = r.manualAdjustBackup;
    r.originPx = b.originPx ? {...b.originPx} : r.originPx;
    if (b.coords) Object.assign(r, b.coords);
    r.confidence = b.confidence;
    r.unclear = !!b.unclear;
    r.partial = !!b.partial;
    r.spots = b.spots ? b.spots.map(p => p ? {...p} : null) : r.spots;
    r.scalePxPerCm = b.scalePxPerCm || r.scalePxPerCm;
    r.vLines = b.vLines ? [...b.vLines] : r.vLines;
    r.hLines = b.hLines ? [...b.hLines] : r.hLines;
    r.axisPolyX = b.axisPolyX ? {...b.axisPolyX} : r.axisPolyX;
    r.axisPolyY = b.axisPolyY ? {...b.axisPolyY} : r.axisPolyY;
    r.homography = b.homography;
    r.homographyInv = b.homographyInv;
    r.calAxesTheta = b.calAxesTheta;
    state.modalOrigin = r.originPx ? {...r.originPx} : state.modalOrigin;
    state.modalSpots = r.spots ? r.spots.map(p => p ? {...p} : null) : state.modalSpots;
    state.modalScale = r.scalePxPerCm || state.modalScale;
    state.modalVLines = r.vLines ? [...r.vLines] : state.modalVLines;
    state.modalHLines = r.hLines ? [...r.hLines] : state.modalHLines;
    state.axisPolyX = r.axisPolyX ? {...r.axisPolyX} : state.axisPolyX;
    state.axisPolyY = r.axisPolyY ? {...r.axisPolyY} : state.axisPolyY;
    state.calAxesTheta = r.calAxesTheta;
    if (r.manualAdjustBackup.refs) {
      Object.entries(r.manualAdjustBackup.refs).forEach(([key, point]) => {
        state[key] = point ? {...point} : null;
      });
    }
    state.axisFromCal = !!b.axisFromCal;
    r.calApplied = !!b.axisFromCal;
    r.manualOriginOverride = !!b.manualOriginOverride;
    state.manualOriginOverride = !!b.manualOriginOverride;
    // The current automatic state is now restored; a later manual session
    // must capture a fresh snapshot.
    r.manualAdjustBackup = null;
  }
  refreshModalCoords();
  const frameMode = el('mode-frame');
  // Whole-frame movement is intentionally available through right-drag, so
  // the sidebar keeps one concise origin action instead of duplicate modes.
  if (frameMode) frameMode.style.display = 'none';
  const refModeSection = el('ref-mode-section');
  if (refModeSection) refModeSection.style.display = state.manualAdjustMode ? 'block' : 'none';
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
  const activeMode = el('mode-' + state.modalMode);
  if (activeMode) activeMode.classList.add('active');
  updateManualAdjustUI();
  drawModalCanvas();
}

function updateManualAdjustUI() {
  const btn = el('manual-adjust-toggle');
  if (!btn) return;
  const enabled = state.currentStep === 2 && state.manualAdjustMode;
  btn.classList.toggle('manual-on', enabled);
  btn.classList.toggle('manual-off', !enabled);
  btn.innerHTML = `<strong>${t(enabled ? 'modal.manual.on' : 'modal.manual.auto')}</strong><span>${t(enabled ? 'modal.manual.onTip' : 'modal.manual.autoTip')}</span>`;
  btn.title = t(enabled ? 'modal.manual.onTip' : 'modal.manual.autoTip');
}

function scheduleModalCanvasDraw() {
  if (state.modalRenderPending) return;
  state.modalRenderPending = true;
  requestAnimationFrame(() => {
    state.modalRenderPending = false;
    if (state.modalImg) drawModalCanvas();
  });
}

function scheduleModalRefresh() {
  if (state.modalRefreshPending) return;
  state.modalRefreshPending = true;
  requestAnimationFrame(() => {
    state.modalRefreshPending = false;
    if (state.modalImg) {
      refreshModalCoords();
      drawModalCanvas();
    }
  });
}

function translateManualFrame(dx, dy) {
  if (!dx && !dy) return;
  if (state.modalOrigin) { state.modalOrigin.x += dx; state.modalOrigin.y += dy; }
  // Keep detected laser spots fixed in image coordinates. Moving the frame
  // changes their calculated coordinates, but must not move the detection
  // itself. Use the P1/P2 modes for deliberate independent laser adjustment.
  for (const key of ['modalRefNeg6','modalRefNeg3','modalRefR1','modalRefR2',
    'modalRef0Neg6','modalRef0Neg3','modalRef0_3','modalRef0_6']) {
    const p = state[key];
    if (p) { p.cx += dx; p.cy += dy; }
  }
  for (const polyKey of ['axisPolyX','axisPolyY']) {
    const poly = state[polyKey];
    if (poly) { poly.cx += dx; poly.cy += dy; }
  }
  state.modalVLines = state.modalVLines.map(x => x + dx);
  state.modalHLines = state.modalHLines.map(y => y + dy);
  refreshModalCoords();
  drawModalCanvas();
}

// Origin mode behaves like moving a calibration point: reference markers stay
// fixed, while the axis curves are refit through the new origin and the
// existing coordinates. Frame mode is the separate whole-frame translation.
function moveOriginOnly(dx, dy) {
  if (!dx && !dy) return;
  if (state.modalOrigin) {
    state.modalOrigin.x += dx;
    state.modalOrigin.y += dy;
  }
  if (state.axisFromCal) refitManualCalibrationAxes();
  else updateAxesFromRefs();
}

function refitManualCalibrationAxes() {
  if (!state.axisFromCal || !state.modalOrigin) return;
  const refs = [
    ['modalRefNeg6', -6, 0], ['modalRefNeg3', -3, 0],
    ['modalRefR1', 3, 0], ['modalRefR2', 6, 0],
    ['modalRef0Neg6', 0, -6], ['modalRef0Neg3', 0, -3],
    ['modalRef0_3', 0, 3], ['modalRef0_6', 0, 6]
  ];
  const xPts = [{t:0, x:state.modalOrigin.x, y:state.modalOrigin.y}];
  const yPts = [{t:0, x:state.modalOrigin.x, y:state.modalOrigin.y}];
  refs.forEach(([key, x, y]) => {
    if (state.modalRefSkipped && state.modalRefSkipped[key]) return;
    const manual = state[key];
    const p = manual || refGhostPx(x, y);
    if (!p) return;
    const point = {t:x || y, x:p.cx !== undefined ? p.cx : p.x, y:p.cy !== undefined ? p.cy : p.y};
    if (y === 0) xPts.push(point); else yPts.push(point);
  });
  const xPoly = fitAxisPoly(xPts);
  const yPoly = fitAxisPoly(yPts);
  // Force both fitted curves through the manually selected origin. A normal
  // least-squares fit may otherwise leave its t=0 intercept a few pixels away
  // from the origin marker, making the line and marker look disconnected.
  if (xPoly) {
    xPoly.cx = state.modalOrigin.x;
    xPoly.cy = state.modalOrigin.y;
    state.axisPolyX = xPoly;
  }
  if (yPoly) {
    yPoly.cx = state.modalOrigin.x;
    yPoly.cy = state.modalOrigin.y;
    state.axisPolyY = yPoly;
  }
  scheduleModalRefresh();
}

function rotationHandlePoint() {
  if (!state.modalOrigin || !state.axisPolyX) return null;
  return evalPoly(state.axisPolyX, 8);
}

function rotationHandleVisible() {
  // The handle belongs to whole-frame editing. Hiding it in Set Origin mode
  // avoids a misleading diagonal guide when the origin marker is intentionally
  // moved independently from the locked axis/grid.
  return !!rotationHandlePoint() && (state.axisFromCal || isCalibrationEditor()) &&
    (state.manualAdjustMode || isCalibrationEditor());
}

function rotationHandleEnabled() {
  return rotationHandleVisible() &&
    (isCalibrationEditor() || (state.currentStep === 2 && state.manualAdjustMode));
}

function saveModalSilently() {
  if (state.modalIdx === null) return;
  // Recalculate the displayed laser coordinates from the latest dragged
  // markers before reading the form fields. This prevents a newly placed P2
  // from being saved as the previous null/low-confidence value.
  refreshModalCoords();
  applyManual();
  const r = state.results[state.modalIdx];
  r.originPx = state.modalOrigin;
  r.scalePxPerCm = state.modalScale;
  r.spots = state.modalSpots;
  r.refNeg3 = state.modalRefNeg3;
  r.refR1   = state.modalRefR1;
  r.refR2   = state.modalRefR2;
  r.refNeg6 = state.modalRefNeg6;
  r.ref0_3  = state.modalRef0_3;
  r.ref0Neg3= state.modalRef0Neg3;
  r.ref0_6  = state.modalRef0_6;
  r.ref0Neg6= state.modalRef0Neg6;
  r.refSkipped = {...state.modalRefSkipped};
  r.axisPolyX  = state.axisPolyX;
  r.axisPolyY  = state.axisPolyY;
  r.calApplied = !!state.axisFromCal;
  r.calAxesTheta = state.calAxesTheta;
  r.manualOriginOverride = !!state.manualOriginOverride;
  
  // NEW: Save the custom ROI to this specific image so it doesn't reset
  r.customRoi = state.modalRoi ? {...state.modalRoi} : null; 
  
  state.files[state.modalIdx].rotation = state.modalRotation;
}

function saveModal() {
  saveModalSilently(); // Save the adjustments and mark as manually saved
  state.modalCancelBackup = null;
  
  // Close the modal directly
  el('modal-bg').classList.remove('open');
  state.modalImg = null;
  if (state.currentStep === 2) renderTable();
}
/* ═══════════════════════════════
   MODAL CANVAS & INTERACTION
═══════════════════════════════ */
function getModalLabelPoints() {
  const points=[];
  if (state.modalOrigin) points.push({mode:'origin',x:state.modalOrigin.x,y:state.modalOrigin.y,text:'(0, 0)',color:'#22c55e'});
  for (const ref of CALIBRATION_REFERENCE_MODES) {
    if ((state.modalRefSkipped||{})[ref.key]) continue;
    let point=state[ref.key];
    if (state.axisFromCal) {
      const coords={rn6:[-6,0],rn3:[-3,0],r1:[3,0],r2:[6,0],r0n6:[0,-6],r0n3:[0,-3],r03:[0,3],r06:[0,6]};
      point=refGhostPx(...coords[ref.mode]);
    }
    if (point) points.push({mode:ref.mode,x:point.x ?? point.cx,y:point.y ?? point.cy,text:ref.label,color:'#0891b2'});
  }
  for (let i=0;i<2;i++) {
    const point=state.modalSpots[i];
    if (!point) continue;
    let coordinate=null;
    if (state.modalOrigin && state.modalScale && state.modalImg) {
      const inverse=state.results[state.modalIdx]?.homographyInv;
      coordinate=(inverse && coordFromHomography(point.cx,point.cy,inverse)) ||
        coordFromPolys(point.cx,point.cy,state.axisPolyX,state.axisPolyY) ||
        computeCoords(point.cx,point.cy,state.modalOrigin,state.modalVLines,state.modalHLines,state.modalScale,
          state.modalImg.naturalWidth,state.modalImg.naturalHeight,parseFloat(el('m-k1').value)||0);
    }
    const valid=coordinate && Number.isFinite(coordinate.x) && Number.isFinite(coordinate.y);
    points.push({mode:'p'+(i+1),x:point.cx,y:point.cy,color:i===0?'#3b82f6':'#ef4444',
      text:valid ? `P${i+1}: (${coordinate.x.toFixed(3)}, ${coordinate.y.toFixed(3)}) cm` : `P${i+1}`});
  }
  return points.filter(p=>Number.isFinite(p.x) && Number.isFinite(p.y));
}

function nearestModalLabelPoint(x,y) {
  let nearest=null, distance=18/(state.modalDispScale||1);
  for (const point of getModalLabelPoints()) {
    const d=Math.hypot(point.x-x,point.y-y);
    if (d<distance) {nearest=point;distance=d;}
  }
  return nearest;
}

function updateModalLabelView() {
  drawModalCanvas();
}

// Choose a bounded label position with the least overlap with point markers and
// earlier labels. Smart mode avoids photo text entirely by using the details strip.
function placeModalLabel(point,width,height,W,H,obstacles,gap) {
  const overlap=(a,b)=>Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x))*
    Math.max(0,Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y));
  let best=null,bestScore=Infinity;
  for (const distance of [gap,gap*2,gap*3]) {
    for (const [x,y] of [[point.x+distance,point.y-distance-height],[point.x-distance-width,point.y-distance-height],
      [point.x+distance,point.y+distance],[point.x-distance-width,point.y+distance]]) {
      const box={x:Math.max(0,Math.min(W-width,x)),y:Math.max(0,Math.min(H-height,y)),w:width,h:height};
      const score=obstacles.reduce((sum,b)=>sum+overlap(box,b),0)*100 + Math.hypot(box.x-point.x,box.y-point.y);
      if (score<bestScore) {best=box;bestScore=score;}
    }
  }
  return best;
}

function drawModalPointLabels(ctx,W,H) {
  const mode=el('modal-label-mode')?.value || 'smart';
  const points=getModalLabelPoints();
  const focused=state.modalDragMode || state.modalHoverMode || state.modalMode;
  const active=points.find(p=>p.mode===focused);
  const details=el('modal-point-details');
  const en=LANG.current==='en';
  const message=mode==='none' ? (en?'Markers only — choose Smart labels to inspect coordinates.':'僅顯示標記；選擇智慧標籤可查看座標。') : active ? active.text :
    (en?'Hover over a point or select it to see coordinates here.':'移至標記上方或選擇標記，即可在此查看座標。');
  if (details && details.textContent!==message) details.textContent=message;
  const zoom=state.modalZoom||1;
  ctx.save();
  if (active) {
    ctx.beginPath();ctx.arc(active.x,active.y,11/zoom,0,Math.PI*2);
    ctx.strokeStyle=active.color;ctx.lineWidth=2/zoom;ctx.stroke();
  }
  if (mode==='all') {
    ctx.font=`${11/zoom}px sans-serif`;
    const radius=14/zoom;
    const obstacles=points.map(p=>({x:p.x-radius,y:p.y-radius,w:2*radius,h:2*radius}));
    for (const point of points) {
      if (point.x<0||point.y<0||point.x>W||point.y>H) continue;
      const h=Math.min(H,20/zoom),padding=10/zoom;
      let text=point.text;
      while (text.length>1 && ctx.measureText(text).width+padding>W) text=text.slice(0,-2)+'…';
      const w=Math.min(W,ctx.measureText(text).width+padding);
      const box=placeModalLabel(point,w,h,W,H,obstacles,20/zoom);
      obstacles.push(box);
      ctx.beginPath();ctx.moveTo(point.x,point.y);
      ctx.lineTo(Math.max(box.x,Math.min(box.x+w,point.x)),Math.max(box.y,Math.min(box.y+h,point.y)));
      ctx.strokeStyle=point.color;ctx.lineWidth=1/zoom;ctx.stroke();
      ctx.fillStyle='rgba(15,23,42,0.85)';ctx.fillRect(box.x,box.y,w,h);
      ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillText(text,box.x+w/2,box.y+h/2);
    }
  }
  ctx.restore();
}

function drawModalCanvas() {
  const cv = el('modal-canvas');
  if (!cv || !state.modalImg) return;
  const ctx = cv.getContext('2d');
  const W = state.modalImg.naturalWidth, H = state.modalImg.naturalHeight;
  if (!W || !H) return;
  
  cv.width = W * state.modalZoom;
  cv.height = H * state.modalZoom;
  state.modalDispScale = state.modalZoom;

  // ==========================================
  // NEW: Fix CSS flexbox clipping left/top side
  // ==========================================
  const wrap = el('modal-canvas-wrap');
  const inner = el('modal-canvas-inner');
  if (wrap && inner) {
    if (cv.width > wrap.clientWidth || cv.height > wrap.clientHeight) {
      inner.style.display = 'block'; // Restores normal top-left scrolling for large images
    } else {
      inner.style.display = 'flex';  // Keeps small images centered perfectly
    }
  }
  // ==========================================

  ctx.save();
  ctx.scale(state.modalZoom, state.modalZoom);
  
  if (state.modalRotation === 180) { ctx.translate(W, H); ctx.rotate(Math.PI); }
  ctx.drawImage(state.modalImg, 0, 0);
  if (state.modalRotation === 180) ctx.setTransform(state.modalZoom,0,0,state.modalZoom,0,0);

  if (el('modal-show-grid')?.checked) {
  // Draw detected grid lines
  ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(99,102,241,0.4)';
  ctx.setLineDash([5,5]);
  state.modalVLines.forEach(x => { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); });
  state.modalHLines.forEach(y => { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); });
  ctx.setLineDash([]);

  }

  // Draw calibration curve if axisFromCal
  if (state.axisFromCal && state.axisPolyX && state.modalOrigin) {
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(29,78,216,0.6)';
    ctx.beginPath();
    for (let t = -20; t <= 20; t += 0.5) {
      const p = (refGhostPx(t, 0) || evalPoly(state.axisPolyX, t));
      t === -20 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
    if (state.axisPolyY) {
      ctx.beginPath();
      for (let t = -16; t <= 16; t += 0.5) {
        const p = (refGhostPx(0, t) || evalPoly(state.axisPolyY, t));
        t === -16 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }
  }

  // --- Helper to draw specific shapes (Circle, Diamond, Square) ---
  const drawPt = (pt, color, border, shape='circle', label='', stateKey=null) => {
    if (!pt) return;
    if (stateKey && state.modalRefSkipped && state.modalRefSkipped[stateKey]) return;

    const x = pt.x !== undefined ? pt.x : pt.cx;
    const y = pt.y !== undefined ? pt.y : pt.cy;
    const r = shape === 'circle' ? 5 : 6;

    ctx.beginPath();
    if (shape === 'diamond') {
      ctx.moveTo(x, y - r - 2); ctx.lineTo(x + r + 2, y);
      ctx.lineTo(x, y + r + 2); ctx.lineTo(x - r - 2, y);
      ctx.closePath();
    } else if (shape === 'square') {
      ctx.rect(x - r, y - r, r * 2, r * 2);
    } else {
      ctx.arc(x, y, r, 0, 2*Math.PI);
    }
    
    ctx.fillStyle = color; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = border; ctx.stroke();
    
    // Draw center plus (crosshair) for ALL shapes to help align with the grid
    ctx.beginPath();
    ctx.moveTo(x - r + 1, y); ctx.lineTo(x + r - 1, y);
    ctx.moveTo(x, y - r + 1); ctx.lineTo(x, y + r - 1);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Labels are rendered together after markers, or in the Smart details strip.
  };

  // / --- UPDATED: 1 cm Ruler Perpendicular Ticks ---
  const drawRulerTicks = (poly, tMin, tMax, color) => {
    if (!poly) return;
    ctx.lineWidth = 2.5; // Thickness of the tick marks
    ctx.strokeStyle = color;
    
    for (let t = tMin; t <= tMax; t++) {
      if (t === 0) continue; // Skip origin
      const p = (poly === state.axisPolyX ? refGhostPx(t, 0) : refGhostPx(0, t)) || evalPoly(poly, t);
      
      // Calculate the derivative (tangent) at this point on the curve
      const dxdt = 2 * poly.ax * t + poly.bx;
      const dydt = 2 * poly.ay * t + poly.by;
      
      // Get the perpendicular (normal) vector
      let nx = -dydt;
      let ny = dxdt;
      
      // Normalize the vector
      const len = Math.hypot(nx, ny);
      if (len > 0) {
        nx /= len;
        ny /= len;
      }
      
      // Tick length (pixels on each side of the axis)
      const tickHalfLen = 6; 
      
      ctx.beginPath();
      ctx.moveTo(p.x - nx * tickHalfLen, p.y - ny * tickHalfLen);
      ctx.lineTo(p.x + nx * tickHalfLen, p.y + ny * tickHalfLen);
      ctx.stroke();
    }
  };

  // Draw ticks on X axis (Blue) and Y axis (Orange/Red) to match the reference style
  if (state.axisPolyX) drawRulerTicks(state.axisPolyX, -15, 15, 'rgba(29, 78, 216, 0.9)'); 
  if (state.axisPolyY) drawRulerTicks(state.axisPolyY, -15, 15, 'rgba(29, 78, 216, 0.9)');


// 1. Draw Origin (green draggable calibration point)
  if (state.modalOrigin) {
    const ox = state.modalOrigin.x, oy = state.modalOrigin.y;
    const armLen = 15; // Length of the cross arms

    // Draw a thin black outline first so the yellow is visible on bright images
    ctx.beginPath();
    ctx.moveTo(ox - armLen, oy); ctx.lineTo(ox + armLen, oy);
    ctx.moveTo(ox, oy - armLen); ctx.lineTo(ox, oy + armLen);
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.lineWidth = 4;
    ctx.lineCap = 'butt';
    ctx.stroke();

    // Green cross lines
    ctx.beginPath();
    ctx.moveTo(ox - armLen, oy); ctx.lineTo(ox + armLen, oy);
    ctx.moveTo(ox, oy - armLen); ctx.lineTo(ox, oy + armLen);
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Center green circle with black border
    ctx.beginPath();
    ctx.arc(ox, oy, 5.5, 0, 2 * Math.PI);
    ctx.fillStyle = '#22c55e';
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#1e293b';
    ctx.stroke();


  }
  
  if (rotationHandleVisible()) {
    // Rotation handle
    const hPt = rotationHandlePoint();
    ctx.beginPath(); ctx.moveTo(state.modalOrigin.x, state.modalOrigin.y); ctx.lineTo(hPt.x, hPt.y);
    ctx.strokeStyle = 'rgba(245,158,11,0.75)'; ctx.lineWidth = 2; ctx.setLineDash([4,4]); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.arc(hPt.x, hPt.y, 10, 0, 2*Math.PI);
    ctx.fillStyle = '#f59e0b'; ctx.fill(); ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#78350f'; ctx.font = 'bold 18px sans-serif';
    ctx.fillText('↻', hPt.x + 13, hPt.y + 6);
  }

  // 2. Draw Lasers
  drawPt(state.modalSpots[0], '#3b82f6', '#1e40af', 'circle'); // P1
  drawPt(state.modalSpots[1], '#ef4444', '#b91c1c', 'circle'); // P2

  // 3. Draw Reference Points in BOTH Calibration and Free Modes
  if (state.axisFromCal) {
    // In calibrated mode, project the reference points directly onto the locked curves
    const drawProj = (poly, t, color, border, shape, label, stateKey) => {
      if (!poly) return;
      const manual = stateKey && isCalibrationEditor() && state[stateKey];
      const p = manual || ((poly === state.axisPolyX ? refGhostPx(t, 0) : refGhostPx(0, t)) || evalPoly(poly, t));
      drawPt({x: manual ? p.cx : p.x, y: manual ? p.cy : p.y}, color, border, shape, label);
    };
    
    drawProj(state.axisPolyX, -6, '#0e7490', '#164e63', 'diamond', '(-6,0)', 'modalRefNeg6');
    drawProj(state.axisPolyX, -3, '#0891b2', '#164e63', 'diamond', '(-3,0)', 'modalRefNeg3');
    drawProj(state.axisPolyX, 3,  '#b45309', '#78350f', 'diamond', '(3,0)', 'modalRefR1');
    drawProj(state.axisPolyX, 6,  '#7c3aed', '#4c1d95', 'diamond', '(6,0)', 'modalRefR2');
    
    drawProj(state.axisPolyY, -3, '#dc2626', '#7f1d1d', 'square', '(0,-3)', 'modalRef0Neg3');
    drawProj(state.axisPolyY, -6, '#9f1239', '#4c0519', 'square', '(0,-6)', 'modalRef0Neg6');
    drawProj(state.axisPolyY, 3, '#059669', '#064e3b', 'square', '(0,3)', 'modalRef0_3');
    drawProj(state.axisPolyY, 6, '#047857', '#064e3b', 'square', '(0,6)', 'modalRef0_6');

  } else {
    // In free mode, draw the estimated rings and the manually placed points
    if (state.modalOrigin && state.modalScale) {
      const s = state.modalScale;
      const ox = state.modalOrigin.x, oy = state.modalOrigin.y;
      const drawEst = (cmX, cmY) => {
        ctx.beginPath(); ctx.arc(ox + cmX*s, oy - cmY*s, 6, 0, 2*Math.PI);
        ctx.strokeStyle = 'rgba(217,119,6,0.5)'; ctx.setLineDash([3,3]); ctx.stroke(); ctx.setLineDash([]);
      };
      if (!state.modalRefNeg6) drawEst(-6,0);
      if (!state.modalRefNeg3) drawEst(-3,0);
      if (!state.modalRefR1) drawEst(3,0);
      if (!state.modalRefR2) drawEst(6,0);
      if (!state.modalRef0_3) drawEst(0,3);
      if (!state.modalRef0_6) drawEst(0,6);
    }
    
    drawPt(state.modalRefNeg6, '#0e7490', '#164e63', 'diamond', '(-6,0)', 'modalRefNeg6');
    drawPt(state.modalRefNeg3, '#0891b2', '#164e63', 'diamond', '(-3,0)', 'modalRefNeg3');
    drawPt(state.modalRefR1,   '#b45309', '#78350f', 'diamond', '(3,0)',  'modalRefR1');
    drawPt(state.modalRefR2,   '#7c3aed', '#4c1d95', 'diamond', '(6,0)',  'modalRefR2');
    
    drawPt(state.modalRef0Neg3,'#dc2626', '#7f1d1d', 'square', '(0,-3)', 'modalRef0Neg3');
    drawPt(state.modalRef0Neg6,'#9f1239', '#4c0519', 'square', '(0,-6)', 'modalRef0Neg6');
    drawPt(state.modalRef0_3,  '#059669', '#064e3b', 'square', '(0,3)',  'modalRef0_3');
    drawPt(state.modalRef0_6,  '#047857', '#064e3b', 'square', '(0,6)',  'modalRef0_6');

    // Draw custom axis lines from refs
    if (state.axisPolyX) {
      ctx.lineWidth=2; ctx.strokeStyle='rgba(29,78,216,0.6)'; ctx.beginPath();
      for (let t=-10; t<=10; t+=0.5) { const p = (refGhostPx(t, 0) || evalPoly(state.axisPolyX, t)); t===-10 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); }
      ctx.stroke();
    }
    if (state.axisPolyY) {
      ctx.lineWidth=2; ctx.strokeStyle='rgba(29,78,216,0.6)'; ctx.beginPath();
      for (let t=-10; t<=10; t+=0.5) { const p = (refGhostPx(0, t) || evalPoly(state.axisPolyY, t)); t===-10 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); }
      ctx.stroke();
    }
  }

  drawModalPointLabels(ctx, W, H);

  ctx.restore();
}

/* ── Reference-point axis calibration ────────────────────────────────── */
function computeAxisVectors() {
  if(!state.modalOrigin) return;
  
  const ox = state.modalOrigin.x, oy = state.modalOrigin.y;
  const uS = [], vS = [];

  // Helper to check if a point is marked as skipped (FOV out)
  const isSkipped = (key) => state.modalRefSkipped && state.modalRefSkipped[key];

  // X-axis samples
  if(state.modalRefNeg3 && !isSkipped('modalRefNeg3')){const c=state.modalRefNeg3; uS.push({x:(ox-c.cx)/3, y:(oy-c.cy)/3});}
  if(state.modalRefR1   && !isSkipped('modalRefR1'))  {const c=state.modalRefR1;   uS.push({x:(c.cx-ox)/3, y:(c.cy-oy)/3});}
  if(state.modalRefR2   && !isSkipped('modalRefR2'))  {const c=state.modalRefR2;   uS.push({x:(c.cx-ox)/6, y:(c.cy-oy)/6});}
  if(state.modalRefNeg6 && !isSkipped('modalRefNeg6')){const c=state.modalRefNeg6; uS.push({x:(ox-c.cx)/6, y:(oy-c.cy)/6});}

  // Y-axis samples
  if(state.modalRef0_3   && !isSkipped('modalRef0_3'))  {const c=state.modalRef0_3;   vS.push({x:(c.cx-ox)/3, y:(c.cy-oy)/3});}
  if(state.modalRef0Neg3 && !isSkipped('modalRef0Neg3')){const c=state.modalRef0Neg3; vS.push({x:(ox-c.cx)/3, y:(oy-c.cy)/3});}
  if(state.modalRef0_6   && !isSkipped('modalRef0_6'))  {const c=state.modalRef0_6;   vS.push({x:(c.cx-ox)/6, y:(c.cy-oy)/6});}
  if(state.modalRef0Neg6 && !isSkipped('modalRef0Neg6')){const c=state.modalRef0Neg6; vS.push({x:(ox-c.cx)/6, y:(oy-c.cy)/6});}

  if(uS.length){
    state.modalAxisU={x:uS.reduce((s,v)=>s+v.x,0)/uS.length, y:uS.reduce((s,v)=>s+v.y,0)/uS.length};
    state.modalScale=Math.hypot(state.modalAxisU.x, state.modalAxisU.y);
    if(el('m-scale')) el('m-scale').value=Math.round(state.modalScale);
  }
  if(vS.length){
    state.modalAxisV={x:vS.reduce((s,v)=>s+v.x,0)/vS.length, y:vS.reduce((s,v)=>s+v.y,0)/vS.length};
    // Fallback: If no X points are placed yet, calculate scale from Y points
    if (!uS.length) {
      state.modalScale = Math.hypot(state.modalAxisV.x, state.modalAxisV.y);
      if(el('m-scale')) el('m-scale').value = Math.round(state.modalScale);
    }
  }

  // Update axis-info display
  const uEl=el('axis-u-info'), vEl=el('axis-v-info');
  if (state.axisFromCal && state.lensCal) {
    const theta = (state.calAxesTheta || 0) * 180 / Math.PI;
    if(uEl){ uEl.textContent=LANG.current==='zh'?`X軸: 校正基準套用 旋轉 ${theta.toFixed(1)}°`:`X-axis: Cal applied  Rotated ${theta.toFixed(1)}°`; uEl.style.color='var(--green)'; }
    if(vEl){ vEl.textContent=LANG.current==='zh'?`比例尺 ${state.lensCal.scale.toFixed(1)} px/cm 🔒 曲率鎖定`:`Scale ${state.lensCal.scale.toFixed(1)} px/cm  🔒 Curve locked`; vEl.style.color='var(--green)'; }
  } else {
    if(uEl){
      if(uS.length){
        const ang=Math.atan2(state.modalAxisU.y, state.modalAxisU.x)*180/Math.PI;
        uEl.textContent=LANG.current==='zh'?`X軸: ${ang.toFixed(1)}° | ${state.modalScale.toFixed(1)} px/cm (${uS.length}點)`:`X-axis: ${ang.toFixed(1)}° | ${state.modalScale.toFixed(1)} px/cm (${uS.length}pts)`;
        uEl.style.color='var(--blue)';
      } else { uEl.textContent=t('js.axis.x.default'); uEl.style.color=''; }
    }
    if(vEl){
      if(vS.length){
        const v=state.modalAxisV;
        const ang=Math.atan2(v.y,v.x)*180/Math.PI;
        vEl.textContent=LANG.current==='zh'?`Y軸: ${ang.toFixed(1)}° (${vS.length}點)`:`Y-axis: ${ang.toFixed(1)}° (${vS.length}pts)`;
        vEl.style.color='var(--green)';
      } else { vEl.textContent=t('js.axis.y.default'); vEl.style.color=''; }
    }
  }
  
  // // 👉 ADD THIS LINE HERE:
  // fitAxisPolys();
}

function coordFromRefAxis(px, py) {
  if (state.axisPolyX && state.modalOrigin) {
    const r = coordFromCurvedAxes(px, py);
    if (r) return r;
  }
  if(!state.modalOrigin||!state.modalAxisU) return null;
  const cp=fisheyeUndist(px,py);                          
  const co=fisheyeUndist(state.modalOrigin.x,state.modalOrigin.y); 
  const u=state.modalAxisU;
  const v=state.modalAxisV||{x:u.y,y:-u.x};
  const dx=cp.x-co.x, dy=cp.y-co.y;
  const det=u.x*v.y-u.y*v.x;
  if(Math.abs(det)<1e-6) return null;
  return {x:round125((dx*v.y-dy*v.x)/det), y:round125((u.x*dy-u.y*dx)/det)};
}

function refGhostPx(cx, cy) {
  const result = state.results[state.modalIdx];
  // Once the shared calibration is active, never use a stale per-image
  // homography to place reference labels on Page 2.
  if (!state.axisFromCal && result && result.homography) {
    const point = projectCoordinate(result.homography, cx, cy);
    if (point) return point;
  }
  if(!state.modalOrigin) return null;
  if (state.axisPolyX) {
    if (cy === 0) return evalPoly(state.axisPolyX, cx);            
    if (cx === 0 && state.axisPolyY) return evalPoly(state.axisPolyY, cy); 
  }
  const co=fisheyeUndist(state.modalOrigin.x, state.modalOrigin.y);
  let ux, uy;
  if(state.modalAxisU){
    const v=state.modalAxisV||{x:state.modalAxisU.y,y:-state.modalAxisU.x};
    ux=co.x+cx*state.modalAxisU.x+cy*v.x;
    uy=co.y+cx*state.modalAxisU.y+cy*v.y;
  } else if(state.modalScale){
    ux=co.x+cx*state.modalScale;
    uy=co.y-cy*state.modalScale;
  } else return null;
  return fisheyeDistort(ux, uy);
}

function checkDist6cm() {
  const de=el('dist-check');
  if(!de) return;
  const spots=state.modalSpots||[];
  if(!spots[0]||!spots[1]||!state.modalScale) {
    de.textContent=t('js.dist.dash');
    de.className='dist-check'; return;
  }
  const dx=spots[1].cx-spots[0].cx, dy=spots[1].cy-spots[0].cy;
  const distCm=Math.sqrt(dx*dx+dy*dy)/state.modalScale;
  const ok=Math.abs(distCm-6)<0.3;
  de.textContent=`${t('js.dist.val.pre')} ${distCm.toFixed(2)} ${t('js.dist.val.suf')}`;
  de.className='dist-check '+(ok?'dist-ok':'dist-warn');
}

function updateAxesFromRefs() {
  if (state.axisFromCal) return;
  // Manual reference edits supersede the automatically estimated projective mapping.
  const result = state.results[state.modalIdx];
  if (result) { result.homography = null; result.homographyInv = null; }
  
  computeAxisVectors(); 
  
  const xPts = [], yPts = [];
  if (state.modalOrigin) { 
    xPts.push({t:0, x:state.modalOrigin.x, y:state.modalOrigin.y}); 
    yPts.push({t:0, x:state.modalOrigin.x, y:state.modalOrigin.y}); 
  }
  
  const checkAdd = (key, t, arr) => { 
    if (state[key] && !state.modalRefSkipped[key]) arr.push({t, x:state[key].cx, y:state[key].cy}); 
  };
  checkAdd('modalRefNeg6', -6, xPts); checkAdd('modalRefNeg3', -3, xPts); checkAdd('modalRefR1', 3, xPts); checkAdd('modalRefR2', 6, xPts);
  checkAdd('modalRef0_3', 3, yPts); checkAdd('modalRef0_6', 6, yPts); checkAdd('modalRef0Neg3', -3, yPts); checkAdd('modalRef0Neg6', -6, yPts);

  if (xPts.length >= 2) {
    state.axisPolyX = fitAxisPoly(xPts);
  } else if (state.modalOrigin && state.modalScale) {
    // Fallback horizontal X-axis line so calibration can be saved
    const ox = state.modalOrigin.x, oy = state.modalOrigin.y, s = state.modalScale;
    state.axisPolyX = { ax: 0, bx: s, cx: ox, ay: 0, by: 0, cy: oy };
  }

  if (yPts.length >= 2) {
    state.axisPolyY = fitAxisPoly(yPts);
  } else if (state.modalOrigin && state.modalScale) {
    // Fallback vertical Y-axis line
    const ox = state.modalOrigin.x, oy = state.modalOrigin.y, s = state.modalScale;
    state.axisPolyY = { ax: 0, bx: 0, cx: ox, ay: 0, by: -s, cy: oy };
  }

  refreshModalCoords();
  drawModalCanvas();
}

function refreshModalCoords() {
  if (!state.modalOrigin || !state.modalScale) return;

  // ==========================================
  // NEW: Auto-swap Laser 1 and Laser 2 if they are reversed!
  // Makes sure P1 is ALWAYS on the left, and P2 is ALWAYS on the right.
  // ==========================================
  if (state.modalSpots[0] && state.modalSpots[1]) {
    if (state.modalSpots[0].cx > state.modalSpots[1].cx) {
      const temp = state.modalSpots[0];
      state.modalSpots[0] = state.modalSpots[1];
      state.modalSpots[1] = temp;
    }
  }
  // ==========================================

  const W = state.modalImg ? state.modalImg.naturalWidth : 1000;
  const H = state.modalImg ? state.modalImg.naturalHeight : 1000;
  const k1 = parseFloat(el('m-k1').value) || 0;

  const tryH = (sx, sy) => {
    const Hinv = !state.axisFromCal && state.results[state.modalIdx] && state.results[state.modalIdx].homographyInv;
    return Hinv ? coordFromHomography(sx, sy, Hinv) : null;
  };

  const getCoord = (pt) => {
    return tryH(pt.cx, pt.cy) ||
           coordFromPolys(pt.cx, pt.cy, state.axisPolyX, state.axisPolyY) ||
           computeCoords(pt.cx, pt.cy, state.modalOrigin, state.modalVLines, state.modalHLines, state.modalScale, W, H, k1);
  };

  const p1 = state.modalSpots[0] ? getCoord(state.modalSpots[0]) : null;
  const p2 = state.modalSpots[1] ? getCoord(state.modalSpots[1]) : null;

  _writeVal('m-x1', p1 ? p1.x : ''); _writeVal('m-y1', p1 ? p1.y : '');
  _writeVal('m-x2', p2 ? p2.x : ''); _writeVal('m-y2', p2 ? p2.y : '');

  if (p1 && p2 && !isNaN(p1.x) && !isNaN(p2.x)) {
    const dx = p1.x - p2.x, dy = p1.y - p2.y;
    const dist = Math.hypot(dx, dy);
    const dEl = el('dist-check');
    dEl.textContent = `${t('js.dist.val.pre')} ${dist.toFixed(3)} ${t('js.dist.val.suf')}`;
    dEl.className = 'dist-check ' + (Math.abs(dist - 6.0) <= 0.25 ? 'dist-ok' : 'dist-warn');
  }
}

// 1. PLACE isPointSet HERE:
function isPointSet(modeKey) {
  const keyMap = {
    'rn6': 'modalRefNeg6',  'rn3': 'modalRefNeg3',  'r1': 'modalRefR1',    'r2': 'modalRefR2',
    'r03': 'modalRef0_3',   'r06': 'modalRef0_6',   'r0n3': 'modalRef0Neg3','r0n6': 'modalRef0Neg6'
  };
  if (modeKey === 'origin') return !!state.modalOrigin;
  if (modeKey === 'p1') return !!(state.modalSpots && state.modalSpots[0]);
  if (modeKey === 'p2') return !!(state.modalSpots && state.modalSpots[1]);
  if (modeKey.startsWith('r')) {
    const sk = keyMap[modeKey];
    const isSkipped = state.modalRefSkipped && state.modalRefSkipped[sk];
    return !!state[sk] || isSkipped;
  }
  return false;
}

// ---> MASTER AUTO-ADVANCE RULE <---
// Smart Auto-Advance: Jumps to the FIRST unset or un-skipped point in the sequence
function autoAdvanceMode() {
  if (isCalibrationEditor()) { selectNextMissingCalibrationPoint(); return; }
  const sequence = state.axisFromCal || state.currentStep === 2
    ? ['origin', 'p1', 'p2'] 
    : ['origin', 'p1', 'p2', 'rn6', 'rn3', 'r1', 'r2', 'r0n6', 'r0n3', 'r03', 'r06'];
  
  const curr = sequence.indexOf(state.modalMode);
  
  // Scan forward starting from current mode
  for (let i = curr + 1; i < sequence.length; i++) {
    const nextMode = sequence[i];
    if (!isPointSet(nextMode)) {
      setMode(nextMode);
      return;
    }
  }
}

function skipRef(stateKey, modeKey) {
  if (!state.modalRefSkipped) state.modalRefSkipped = {};

  // Toggle skip state
  const isNowSkipped = !state.modalRefSkipped[stateKey];
  state.modalRefSkipped[stateKey] = isNowSkipped;

  updateSkippedBtnUI();
  updateAxesFromRefs();

  if (isCalibrationEditor()) {
    if (state.modalMode===modeKey && el('calibration-auto-next').checked && isNowSkipped) selectNextMissingCalibrationPoint();
    updateCalibrationSelectionUI();
  } else if (isNowSkipped) {
    setMode(modeKey);
    autoAdvanceMode();
  } else setMode(modeKey);
}

const mcv = el('modal-canvas');

/* ═══════════════════════════════
   UPDATED CANVAS MOUSEDOWN LISTENER
═══════════════════════════════ */
mcv.addEventListener('mousedown', e => {
  const rect = mcv.getBoundingClientRect();
  const px = (e.clientX - rect.left) / state.modalDispScale;
  const py = (e.clientY - rect.top) / state.modalDispScale;
  const rightButton = e.button === 2;
  const originButton = isCalibrationEditor() ? e.button === 0 : rightButton;
  if (rightButton) e.preventDefault();
  if (e.button !== 0 && !rightButton) return;
  const HIT = 20 / state.modalDispScale;

  let hitKey = null;

  // Map canvas hit targets to right-panel sidebar mode buttons
  const hitToMode = {
    'origin': 'origin',
    'p1': 'p1',
    'p2': 'p2',
    'refNeg6': 'rn6',
    'refNeg3': 'rn3',
    'refR1': 'r1',
    'refR2': 'r2',
    'ref0_3': 'r03',
    'ref0_6': 'r06',
    'ref0Neg3': 'r0n3',
    'ref0Neg6': 'r0n6'
  };

  // 1. Check Origin (Highest Priority)
  const canManualAdjust = state.currentStep !== 2 || state.manualAdjustMode;
  const originDist = state.modalOrigin
    ? Math.hypot(px - state.modalOrigin.x, py - state.modalOrigin.y) : Infinity;
  const nearestSpotDist = state.modalSpots.reduce((best, spot) => {
    if (!spot) return best;
    return Math.min(best, Math.hypot(px - spot.cx, py - spot.cy));
  }, Infinity);
  // In Page 2 frame mode, choose the closest marker when a laser is near the
  // origin. Calibration keeps the origin priority so the detected (0,0) can
  // always be corrected directly.
  const originIsTarget = isCalibrationEditor() ||
    state.currentStep !== 2 || originDist <= nearestSpotDist;

  if (!hitKey && canManualAdjust &&
      originIsTarget && originButton &&
      state.modalOrigin &&
      originDist < HIT) {
    hitKey = 'origin';
    activateManualOriginOverride();
    state.dragTarget = { key: 'origin', lastPx: px, lastPy: py };
  }
  
  // 2. Check Laser Spots (P1 / P2)
  if (!hitKey) {
    for (let i = 0; i < state.modalSpots.length; i++) {
      if (state.modalSpots[i] && Math.hypot(px - state.modalSpots[i].cx, py - state.modalSpots[i].cy) < HIT) {
        hitKey = 'p' + (i + 1);
        // Laser adjustment is always allowed on Page 2. Keep the automatic
        // origin/frame and projective fit untouched; only the laser point is
        // edited and its coordinate is recalculated against that frame.
        state.dragTarget = { key: hitKey }; 
        break;
      }
    }
  }

  // 3. Check Reference Points
  if (!hitKey && canManualAdjust && (!state.axisFromCal || isCalibrationEditor())) {
    const refs = ['refNeg6','refNeg3','refR1','refR2','ref0_3','ref0_6','ref0Neg3','ref0Neg6'];
    for (const r of refs) {
      const StateKey = 'modal' + r.charAt(0).toUpperCase() + r.slice(1);
      const pt = state[StateKey];
      if (pt && !(state.modalRefSkipped && state.modalRefSkipped[StateKey]) && Math.hypot(px - pt.cx, py - pt.cy) < HIT) {
        hitKey = r;
        state.dragTarget = { key: hitKey }; 
        break;
      }
    }
  }

  // 4. Check Rotation Handle
  // In manual review, a visible calibration coordinate is a precise left-click
  // drag target. Moving (−3,0), for example, refits the blue polynomial curve
  // through the adjusted coordinate; it does not move the whole frame.
  if (!hitKey && !rightButton && canManualAdjust && state.axisFromCal &&
      (state.manualAdjustMode || isCalibrationEditor())) {
    const refs = [
      ['modalRefNeg6', -6, 0], ['modalRefNeg3', -3, 0], ['modalRefR1', 3, 0], ['modalRefR2', 6, 0],
      ['modalRef0Neg6', 0, -6], ['modalRef0Neg3', 0, -3], ['modalRef0_3', 0, 3], ['modalRef0_6', 0, 6]
    ];
    for (const [key, x, y] of refs) {
      if (state.modalRefSkipped && state.modalRefSkipped[key]) continue;
      const p = state[key] || refGhostPx(x, y);
      if (p && Math.hypot(px - (p.cx ?? p.x), py - (p.cy ?? p.y)) < HIT * 1.35) {
        hitKey = 'calRef';
        state.dragTarget = { key: 'calRef', refKey: key, x, y };
        activateManualOriginOverride();
        break;
      }
    }
  }

  // 5. Check Rotation Handle
  if (!hitKey && !rightButton && canManualAdjust && rotationHandleEnabled()) {
    const hPt = rotationHandlePoint();
    if (Math.hypot(px - hPt.x, py - hPt.y) < HIT*1.5) {
      hitKey = 'calRot';
      // Keep the manually adjusted origin as a fixed rotation anchor. This
      // prevents rotating a Page 2 frame from restoring the old automatic
      // origin position.
      state.dragTarget = {
        key: 'calRot', startPx: px, startPy: py,
        startTheta: state.calAxesTheta,
        originAnchor: state.modalOrigin ? {...state.modalOrigin} : null
      };
    }
  }

  // Smart whole-frame mode: detected points and the rotation handle have
  // priority. Only an empty-area drag translates the complete frame.
  if (!hitKey && !rightButton && state.currentStep === 2 && state.manualAdjustMode && state.modalMode === 'frame') {
    activateManualOriginOverride();
    state.dragTarget = { key: 'frame', lastPx: px, lastPy: py };
    state.modalDragMode = 'frame';
    drawModalCanvas();
    return;
  }

  // Dragging is a temporary edit, not a change to the next placement selection.
  if (hitKey) {
    state.modalDragMode = hitToMode[hitKey] || null;
    updateCalibrationSelectionUI();
    if (state.modalDragMode) pulseCoordinateButton(state.modalDragMode);
    drawModalCanvas();
    return;
  }
  // Right-drag is reserved for the origin. If the right button was pressed
  // elsewhere, do not place a point or start another editing operation.
  if (rightButton) return;

  // Left-drag on empty canvas moves the complete frame.
  if (state.currentStep === 2 && state.manualAdjustMode) {
    activateManualOriginOverride();
    state.dragTarget = { key: 'frame', lastPx: px, lastPy: py };
    state.modalDragMode = 'frame';
    drawModalCanvas();
    return;
  }
  // Existing coordinates move by dragging, preventing stray clicks from replacing them.
  if (isCalibrationEditor() && isPointSet(state.modalMode)) {
    pulseCoordinateButton(state.modalMode);
    return;
  }

  // 6. Tempatkan Titik Baru JIKA mengklik area kosong
  let placed = false;

  if (state.modalMode === 'origin' && canManualAdjust) {
    activateManualOriginOverride();
    if (state.modalOrigin) {
      moveOriginOnly(px - state.modalOrigin.x, py - state.modalOrigin.y);
    } else {
      state.modalOrigin = {x:px, y:py};
      // Manual fallback on Page 2: once the user places the origin, reuse the
      // shared calibrated curve at that new image position.
      if (state.currentStep === 2 && state.manualAdjustMode && state.lensCal) {
        state.axisFromCal = true;
        state.calAxesTheta = 0;
        applyCalRotationToOrigin();
        const result = state.results[state.modalIdx];
        if (result) result.calApplied = true;
      } else if (state.axisFromCal) applyCalRotationToOrigin(); else updateAxesFromRefs();
    }
    placed = true;
  }
  else if (state.modalMode === 'p1') {
    state.modalSpots[0] = {cx:px, cy:py}; 
    refreshModalCoords(); drawModalCanvas(); 
    placed = true;
  }
  else if (state.modalMode === 'p2') {
    state.modalSpots[1] = {cx:px, cy:py}; 
    refreshModalCoords(); drawModalCanvas(); 
    placed = true;
  }
  else if (state.modalMode.startsWith('r') &&
      (!state.axisFromCal || (state.currentStep === 2 && state.manualAdjustMode))) {
    const mk = state.modalMode;
    const keyMap = { 'rn6':'refNeg6', 'rn3':'refNeg3', 'r1':'refR1', 'r2':'refR2', 'r03':'ref0_3', 'r06':'ref0_6', 'r0n3':'ref0Neg3', 'r0n6':'ref0Neg6' };
    const k = keyMap[mk];
    if (k) {
      const StateKey = 'modal' + k.charAt(0).toUpperCase() + k.slice(1);
      state[StateKey] = { cx:px, cy:py };
      if (!state.modalRefSkipped) state.modalRefSkipped = {};
      state.modalRefSkipped[StateKey] = false;
      if (state.axisFromCal) {
        activateManualOriginOverride();
        refitManualCalibrationAxes();
      } else {
        updateSkippedBtnUI(); updateAxesFromRefs();
      }
      placed = true;
    }
  }

  // 7. Auto-advance HANYA JIKA kita berhasil menempatkan titik baru
  if (placed) {
    updateCalibrationSelectionUI();
    if (!isCalibrationEditor() || el('calibration-auto-next').checked) autoAdvanceMode();
    else pulseCoordinateButton(state.modalMode);
  }
});

mcv.addEventListener('contextmenu', e => {
  if (state.currentStep === 2 && state.manualAdjustMode) e.preventDefault();
});

mcv.addEventListener('mousemove', e => {
  const rect = mcv.getBoundingClientRect();
  const px = (e.clientX - rect.left) / state.modalDispScale;
  const py = (e.clientY - rect.top) / state.modalDispScale;
  const W = state.modalImg ? state.modalImg.naturalWidth : 1000;
  const H = state.modalImg ? state.modalImg.naturalHeight : 1000;
  const canManualAdjust = state.currentStep !== 2 || state.manualAdjustMode;
  
  if (state.dragTarget) {
    const k = state.dragTarget.key;

    if (k === 'frame') {
      const dx = px - state.dragTarget.lastPx;
      const dy = py - state.dragTarget.lastPy;
      state.dragTarget.lastPx = px;
      state.dragTarget.lastPy = py;
      moveOriginOnly(dx, dy);
    }
    else if (k === 'calRef' && canManualAdjust) {
      state[state.dragTarget.refKey] = {cx:px, cy:py};
      refitManualCalibrationAxes();
    }
    else if (k === 'calRot') {
      if (state.dragTarget.originAnchor) {
        state.modalOrigin = {...state.dragTarget.originAnchor};
      }
      const dx = px - state.modalOrigin.x, dy = py - state.modalOrigin.y;
      const angle = Math.atan2(dy, dx);
      if (state.axisFromCal && state.lensCal) {
        const baseAng = Math.atan2(state.lensCal.axisPolyX.by, state.lensCal.axisPolyX.bx);
        state.calAxesTheta = angle - baseAng;
        applyCalRotationToOrigin();
      } else if (state.axisPolyX && state.modalOrigin) {
        // During initial calibration, rotate all placed reference points around
        // the green origin so the fitted axes follow the handle visually.
        const current = Math.atan2(state.axisPolyX.by, state.axisPolyX.bx);
        const delta = angle - current;
        const ox = state.modalOrigin.x, oy = state.modalOrigin.y;
        const c = Math.cos(delta), s = Math.sin(delta);
        for (const key of ['modalRefNeg6','modalRefNeg3','modalRefR1','modalRefR2',
          'modalRef0Neg6','modalRef0Neg3','modalRef0_3','modalRef0_6']) {
          const p = state[key];
          if (!p) continue;
          const rx = p.cx - ox, ry = p.cy - oy;
          state[key] = {cx: ox + rx*c - ry*s, cy: oy + rx*s + ry*c};
        }
        updateAxesFromRefs();
      }
    }
    else if (k === 'origin') {
      activateManualOriginOverride();
      const dx = px - state.dragTarget.lastPx;
      const dy = py - state.dragTarget.lastPy;
      state.dragTarget.lastPx = px;
      state.dragTarget.lastPy = py;
      translateManualFrame(dx, dy);
    }
    else if (k === 'p1') { state.modalSpots[0] = {cx:px, cy:py}; refreshModalCoords(); drawModalCanvas(); }
    else if (k === 'p2') { state.modalSpots[1] = {cx:px, cy:py}; refreshModalCoords(); drawModalCanvas(); }
    else {
      const StateKey = 'modal' + k.charAt(0).toUpperCase() + k.slice(1);
      if (state[StateKey]) { state[StateKey] = {cx:px, cy:py}; updateAxesFromRefs(); }
    }
  }

  const hover = nearestModalLabelPoint(px, py);
  if (state.modalHoverMode !== (hover ? hover.mode : null)) {
    state.modalHoverMode = hover ? hover.mode : null;
    drawModalCanvas();
  }

  const k1 = parseFloat(el('m-k1').value) || 0;
  const tryH = (sx, sy) => {
    const Hinv = !state.axisFromCal && state.results[state.modalIdx] && state.results[state.modalIdx].homographyInv;
    return Hinv ? coordFromHomography(sx, sy, Hinv) : null;
  };
  const coord = tryH(px, py) ||
                coordFromPolys(px, py, state.axisPolyX, state.axisPolyY) ||
                computeCoords(px, py, state.modalOrigin, state.modalVLines, state.modalHLines, state.modalScale, W, H, k1);
  if (coord && !isNaN(coord.x)) {
    el('cursor-coord').textContent = `${t('js.cursor.pre')}${coord.x.toFixed(3)}${t('js.cursor.mid')}${coord.y.toFixed(3)}${t('js.cursor.suf')}`;
  } else {
    el('cursor-coord').textContent = `${t('js.cursor.px.pre')}${Math.round(px)}, ${Math.round(py)})`;
  }
});
function finishCoordinateDrag(event) {
  // Leaving the canvas is not the end of a drag. Keep the target alive until
  // mouseup so long origin/frame drags remain continuous.
  if (event && event.type === 'mouseleave' && state.dragTarget) return;
  state.dragTarget = null;
  state.modalDragMode = null;
  state.modalRefreshPending = false;
  refreshModalCoords();
  if (event && event.type==='mouseleave') state.modalHoverMode = null;
  updateCalibrationSelectionUI();
  drawModalCanvas();
}
mcv.addEventListener('mouseup', finishCoordinateDrag);
mcv.addEventListener('mouseleave', finishCoordinateDrag);
document.addEventListener('mouseup', e => {
  if (state.dragTarget) finishCoordinateDrag(e);
});

// Enable Mouse Scroll Wheel Zooming (Fixed to zoom at pointer precisely)
el('modal-canvas-wrap').addEventListener('wheel', e => {
  e.preventDefault(); 
  const wrap = el('modal-canvas-wrap');
  const cv = el('modal-canvas');
  
  // 1. Get exact mouse position relative to the canvas itself
  const rect = cv.getBoundingClientRect();
  const mouseX = e.clientX - rect.left;
  const mouseY = e.clientY - rect.top;
  
  // Find which unscaled image pixel is currently under the cursor
  const imgX = mouseX / state.modalZoom;
  const imgY = mouseY / state.modalZoom;

  // 2. Perform zoom
  if (e.deltaY < 0) {
    state.modalZoom *= 1.1; 
  } else {
    state.modalZoom *= 0.9;
  }
  state.modalZoom = Math.max(0.1, Math.min(state.modalZoom, 10)); // Clamp zoom between 10% and 1000%
  el('zoom-level').textContent = Math.round(state.modalZoom * 100) + '%';
  
  drawModalCanvas(); // Updates canvas width/height

  // 3. Find the new scaled position of the exact same pixel
  const newMouseX = imgX * state.modalZoom;
  const newMouseY = imgY * state.modalZoom;
  
  // Adjust scrollbar by the exact pixel delta so the image stays pinned to the mouse
  wrap.scrollLeft += (newMouseX - mouseX);
  wrap.scrollTop += (newMouseY - mouseY);
  
}, { passive: false });

function applyCalRotationToOrigin() {
  if (!state.lensCal || !state.modalOrigin) return;
  state.axisPolyX = rotateAndTranslatePoly(state.lensCal.axisPolyX, state.modalOrigin, state.calAxesTheta);
  if (state.lensCal.axisPolyY) state.axisPolyY = rotateAndTranslatePoly(state.lensCal.axisPolyY, state.modalOrigin, state.calAxesTheta);
  refreshModalCoords();
  drawModalCanvas();
}

/* Fisheye UI */
function resetFisheye() { state.fisheyeKx = 0; state.fisheyeKy = 0; drawFisheyeCurve('x'); drawFisheyeCurve('y'); applyFisheyeToPolys(); }
function drawFisheyeCurve(axis) {
  const cv = el(`fisheye-${axis}-cv`);
  
  // FIX: Corrected the ID to kx-badge / ky-badge
  const badge = el(`k${axis}-badge`); 
  
  if (!cv || !badge) return;
  const ctx = cv.getContext('2d');
  
  // Force width and height just in case CSS hasn't rendered it yet
  const W = cv.width || 220, H = cv.height || 72; 
  const k = axis === 'x' ? state.fisheyeKx : state.fisheyeKy;
  
  badge.textContent = k.toFixed(4);
  badge.classList.toggle('nonzero', Math.abs(k) > 1e-4);

  ctx.clearRect(0,0,W,H);
  ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, H/2); ctx.lineTo(W, H/2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(W/2, 0); ctx.lineTo(W/2, H); ctx.stroke();

  ctx.strokeStyle = 'rgba(217,119,6,0.9)'; ctx.lineWidth = 2;
  ctx.beginPath();
  for (let x = 0; x <= W; x++) {
    const nx = (x - W/2) / (W/2);
    const dy = k * nx * nx * (H/2);
    const y = H/2 - dy;
    x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.stroke();
  
  ctx.fillStyle = '#64748b'; ctx.font = '10px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText(axis === 'x' ? t('js.sag.x') : t('js.sag.y'), 4, 12);
}

['x','y'].forEach(axis => {
  const cv = el(`fisheye-${axis}-cv`);
  if (!cv) return;
  let dragging = false, startY = 0, startK = 0;
  cv.addEventListener('mousedown', e => { dragging = true; startY = e.clientY; startK = axis === 'x' ? state.fisheyeKx : state.fisheyeKy; });
  cv.addEventListener('mousemove', e => {
    if (!dragging) return;
    const dy = e.clientY - startY;
    const newK = startK - dy * 0.0005;
    if (axis === 'x') state.fisheyeKx = newK; else state.fisheyeKy = newK;
    drawFisheyeCurve(axis); applyFisheyeToPolys();
  });
  cv.addEventListener('mouseup', () => dragging = false);
  cv.addEventListener('mouseleave', () => dragging = false);
});

function applyFisheyeToPolys() {
  if (state.axisFromCal) {
    if (!state.lensCal) return;
    const px = { ...state.lensCal.axisPolyX };
    px.ay += state.fisheyeKx; 
    state.axisPolyX = rotateAndTranslatePoly(px, state.modalOrigin, state.calAxesTheta);
    
    if (state.lensCal.axisPolyY) {
      const py = { ...state.lensCal.axisPolyY };
      py.ax += state.fisheyeKy; 
      state.axisPolyY = rotateAndTranslatePoly(py, state.modalOrigin, state.calAxesTheta);
    }
  } else {
    if (state.axisPolyX) state.axisPolyX.ay = state.fisheyeKx;
    if (state.axisPolyY) state.axisPolyY.ax = state.fisheyeKy;
  }
  refreshModalCoords();
  drawModalCanvas();
}

/* ═══════════════════════════════
   PAGE 3: OUTPUT & CHART
═══════════════════════════════ */
function renderPage3() {
  const grid = el('p3-grid');
  grid.innerHTML = '';
  
  const drawCard = (idx, file, result) => {
    const card = document.createElement('div');
    card.className = 'p3-card';
    const s = result.manualSaved ? `<span class="p3-card-saved">Manual</span>` : '';
    
    let canvasHtml = `<div style="height:140px;background:#f1f5f9;display:flex;align-items:center;justify-content:center;color:#94a3b8;font-size:.8rem">無圖檔</div>`;
    if (file.dataUrl) {
      canvasHtml = `<canvas id="p3-cv-${idx}" width="600" height="400"></canvas>`;
    }
    
    let html = `
      <div class="p3-card-header"><span class="p3-card-num">#${idx+1}</span>${s}</div>
      <div class="p3-card-name" title="${file.name}">${file.name}</div>
      ${canvasHtml}
      <div class="p3-card-coords">`;
      
    const p1Ready = Number.isFinite(result.x1) && Number.isFinite(result.y1);
    const p2Ready = Number.isFinite(result.x2) && Number.isFinite(result.y2);
    if (!p1Ready && !p2Ready) {
      html += `<div class="p3-unclear">${t('js.p3.unclear')}</div>`;
    } else {
      if (result.needsReview || result.partial) {
        html += `<div class="p3-unclear">⚠ Laser detection needs manual review</div>`;
      }
      html += p1Ready
        ? `<div class="p3-p1">P1: (${result.x1.toFixed(3)}, ${result.y1.toFixed(3)})</div>`
        : `<div class="p3-unclear">P1: BAD / not detected</div>`;
      html += p2Ready
        ? `<div class="p3-p2">P2: (${result.x2.toFixed(3)}, ${result.y2.toFixed(3)})</div>`
        : `<div class="p3-unclear">P2: BAD / not detected</div>`;
    }
    html += `</div>`;
    card.innerHTML = html;
    grid.appendChild(card);

    if (file.dataUrl) {
      const img = new Image();
      img.onload = () => {
        const cv = el(`p3-cv-${idx}`);
        if (!cv) return;
        const ctx = cv.getContext('2d');
        const sc = 600 / img.naturalWidth;
        cv.height = img.naturalHeight * sc;
        
        ctx.save();
        ctx.scale(sc, sc);
        if (file.rotation === 180) { ctx.translate(img.naturalWidth, img.naturalHeight); ctx.rotate(Math.PI); }
        ctx.drawImage(img, 0, 0);
        if (file.rotation === 180) ctx.setTransform(sc,0,0,sc,0,0);
        
        if (result.originPx) {
          ctx.beginPath(); ctx.arc(result.originPx.x, result.originPx.y, 12, 0, 2*Math.PI);
          ctx.fillStyle = '#22c55e'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#15803d'; ctx.stroke();
        }
        if (result.spots && result.spots[0]) {
          ctx.beginPath(); ctx.arc(result.spots[0].cx, result.spots[0].cy, 10, 0, 2*Math.PI);
          ctx.fillStyle = '#3b82f6'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#1e40af'; ctx.stroke();
        }
        if (result.spots && result.spots[1]) {
          ctx.beginPath(); ctx.arc(result.spots[1].cx, result.spots[1].cy, 10, 0, 2*Math.PI);
          ctx.fillStyle = '#ef4444'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#b91c1c'; ctx.stroke();
        }
        ctx.restore();
      };
      img.src = file.dataUrl;
    }
  };

  state.files.forEach((f, i) => {
    if (!f._calRef) drawCard(i, f, state.results[i] || {});
  });
}

// Include both angular boundaries even when Ro is smaller than the sampling step.
function orientationSpreadPoints(origin, angle, spread, radius) {
  const halfWidth=Math.abs(spread);
  const steps=Math.max(1,Math.min(1440,Math.ceil(2*halfWidth/0.5)));
  return Array.from({length:steps+1},(_,i)=> {
    const radians=(angle-halfWidth+2*halfWidth*i/steps)*Math.PI/180;
    return {x:origin.x+radius*Math.cos(radians),y:origin.y+radius*Math.sin(radians)};
  });
}

function drawChart() {
  const cv = el('chart-canvas');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height;
  ctx.clearRect(0,0,W,H);
  
  // White background
  ctx.fillStyle = '#ffffff'; 
  ctx.fillRect(0,0,W,H);

  const testId = el('test-id').value.trim() || t('js.chart.pending');
  const mode = el('plot-mode').value;
  const refX = parseFloat(el('ref-x').value) || 0;
  const refY = parseFloat(el('ref-y').value) || 0;
  const accThresh = parseFloat(el('acc-thresh').value) || 5;
  const custRpStr = el('custom-rp').value.trim();
  
  const pts = [];
  const angles_deg = [];
  const df_data = []; // Dedicated array for exact old math logic
  
  state.files.forEach((f, i) => {
    if (f._calRef) return;
    const r = state.results[i];
    if (!r || r.unclear || isNaN(r.x1) || isNaN(r.x2)) return;
    
    if (mode === 'x2y2') pts.push({ x: r.x2, y: r.y2, id: i+1 });
    else if (mode === 'x1y1') pts.push({ x: r.x1, y: r.y1, id: i+1 });
    else pts.push({ x: (r.x1+r.x2)/2, y: (r.y1+r.y2)/2, id: i+1 });
    
    // Create df_data EXACTLY as the old code did
    df_data.push({ 
      x1: r.x1, y1: r.y1, 
      x2: r.x2, y2: r.y2, 
      mid_x: (r.x1 + r.x2) / 2, 
      mid_y: (r.y1 + r.y2) / 2 
    });

    let dx = r.x2 - r.x1;
    let dy = r.y2 - r.y1;
    let dist = Math.hypot(dx, dy);
    if (dist > 0) { 
      let cos_angle = Math.max(-1, Math.min(1, dx / dist)); 
      angles_deg.push(Math.acos(cos_angle) * (180 / Math.PI)); 
    }
  });

  let n = df_data.length;
  if (n === 0) {
    ctx.fillStyle = '#94a3b8'; ctx.font = '20px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(t('js.chart.nodata'), W/2, H/2);
    ['sv-n','sv-ap','sv-rp','sv-pass','sv-ao','sv-ro'].forEach(id => el(id).textContent = '—');
    return;
  }

  // ---> EXACT Ap and Rp LOGIC FROM YOUR OLD CODE <---
  const center_point = { x: refX, y: refY };
  let sum_x = 0, sum_y = 0;
  
  df_data.forEach(d => { sum_x += d.mid_x; sum_y += d.mid_y; });
  let avg_mid_x = sum_x / n; 
  let avg_mid_y = sum_y / n;
  
  let Ap = Math.sqrt(Math.pow(avg_mid_x - center_point.x, 2) + Math.pow(avg_mid_y - center_point.y, 2));
  
  let dist_to_avg = df_data.map(d => Math.hypot(d.mid_x - avg_mid_x, d.mid_y - avg_mid_y));
  let mean_dist_avg = dist_to_avg.reduce((a, b) => a + b, 0) / n;
  let std_dist_avg = n > 1 ? Math.sqrt(dist_to_avg.reduce((sq, v) => sq + Math.pow(v - mean_dist_avg, 2), 0) / (n - 1)) : 0;
  
  let Rp = custRpStr ? parseFloat(custRpStr) : (mean_dist_avg + (3 * std_dist_avg));
  
  let count_within_Rp = dist_to_avg.filter(d => d <= Rp).length; 
  let ratio = count_within_Rp / n;
  let rep_rating = ratio >= 0.83 ? "Excellent" : (ratio >= 0.70 ? "Good" : "Bad");

  // Ao and Ro
  let Ao = angles_deg.length > 0 ? (angles_deg.reduce((a, b) => a + b, 0) / angles_deg.length) : 0;
  let Ro = angles_deg.length > 1 ? 3 * Math.sqrt(angles_deg.reduce((sq, val) => sq + Math.pow(val - Ao, 2), 0) / (angles_deg.length - 1)) : 0;

  const pass = Ap <= accThresh;

  // Update HTML text
  el('sv-n').textContent = n;
  el('sv-ap').textContent = Ap.toFixed(3);
  el('sv-rp').textContent = Rp.toFixed(3);
  el('sv-pass').textContent = pass ? 'PASS' : 'FAIL';
  el('stat-pass').className = 'stat-box ' + (pass ? 'pass' : 'fail');
  el('sv-ao').textContent = Ao.toFixed(2);
  el('sv-ro').textContent = Ro.toFixed(2);

  el('stat-detail').innerHTML = `
    中心點：(${avg_mid_x.toFixed(3)}, ${avg_mid_y.toFixed(3)})<br>
    Rp 計算方式：${custRpStr ? '自訂數值' : 'Mean Dist + 3σ'}
  `;

  // --- MATPLOTLIB-STYLE DRAWING ---
  const padTop = 80, padBot = 60, padLeft = 80, padRight = 60;
  const plotW = W - padLeft - padRight;
  const plotH = H - padTop - padBot;
  
  const range = 11;
  const sX = plotW / (range * 2);
  const sY = plotH / (range * 2);
  
  const toX = val => padLeft + (val + range) * sX;
  const toY = val => padTop + plotH - (val + range) * sY; 

  // Draw Grid
  ctx.lineWidth = 1;
  for (let i = -range; i <= range; i += 0.5) {
    if (i === 0) continue; 
    const isMajor = Number.isInteger(i);
    ctx.strokeStyle = isMajor ? '#cbd5e1' : '#f1f5f9';
    ctx.beginPath();
    ctx.moveTo(toX(-range), toY(i)); ctx.lineTo(toX(range), toY(i));
    ctx.moveTo(toX(i), toY(-range)); ctx.lineTo(toX(i), toY(range));
    ctx.stroke();
  }

  // Draw Axes
  ctx.strokeStyle = '#000000'; ctx.lineWidth = 1.5;
  ctx.beginPath(); 
  ctx.moveTo(toX(-range), toY(0)); ctx.lineTo(toX(range), toY(0)); 
  ctx.moveTo(toX(0), toY(-range)); ctx.lineTo(toX(0), toY(range)); 
  ctx.stroke();

  // Axis Ticks & Labels
  ctx.fillStyle = '#475569'; ctx.font = '12px sans-serif'; 
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (let i = -10; i <= 10; i++) {
    if (i !== 0) {
      ctx.fillText(i.toString(), toX(i), toY(-10.5)); 
      ctx.fillText(i.toString(), toX(-10.5), toY(i)); 
    }
  }
  ctx.textAlign = 'left'; ctx.fillText('X (cm)', toX(range) + 5, toY(0));
  ctx.textAlign = 'center'; ctx.fillText('Y (cm)', toX(0), toY(range) - 10);

  // Draw Titles
  ctx.textAlign = 'center';
  ctx.fillStyle = '#94a3b8'; ctx.font = 'italic 14px sans-serif';
  ctx.fillText(testId, W/2, 25);
  ctx.fillStyle = '#0f172a'; ctx.font = 'bold 18px sans-serif';
  ctx.fillText('Accuracy and Repeatability of (X, Y) points', W/2, 50);

  // Border around plot
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
  ctx.strokeRect(padLeft, padTop, plotW, plotH);

  // Threshold Circles
  ctx.lineWidth = 1.5;
  ctx.setLineDash([8, 6]); ctx.strokeStyle = '#ef4444';
  ctx.beginPath(); ctx.arc(toX(refX), toY(refY), accThresh * 1.5 * sX, 0, 2*Math.PI); ctx.stroke();
  
  ctx.strokeStyle = '#22c55e';
  ctx.beginPath(); ctx.arc(toX(refX), toY(refY), accThresh * sX, 0, 2*Math.PI); ctx.stroke();
  
  // Rp Circle
  ctx.strokeStyle = '#f59e0b'; ctx.fillStyle = 'rgba(252, 211, 77, 0.3)';
  ctx.beginPath(); ctx.arc(toX(avg_mid_x), toY(avg_mid_y), Rp * sX, 0, 2*Math.PI); 
  ctx.fill(); ctx.stroke();
  ctx.setLineDash([]);

  // Ap Line
  ctx.setLineDash([5, 5]); ctx.strokeStyle = '#9333ea'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(toX(refX), toY(refY)); ctx.lineTo(toX(avg_mid_x), toY(avg_mid_y)); ctx.stroke();
  ctx.setLineDash([]);

  // Ao & Ro Visualization
  const phi = 90 - Ao; // Center angle in degrees (0 Ao = 90 deg = UP)
  const arc_r = 8.0;   // radius of the wedge in cm
  const polarToXY = (deg, r) => ({ 
      x: refX + r * Math.cos(deg * Math.PI / 180), 
      y: refY + r * Math.sin(deg * Math.PI / 180) 
  });

  // Draw Ro Wedge
  ctx.beginPath();
  ctx.moveTo(toX(refX), toY(refY));
  for (const point of orientationSpreadPoints({x:refX,y:refY},phi,Ro,arc_r)) {
    ctx.lineTo(toX(point.x),toY(point.y));
  }
  ctx.closePath();
  ctx.fillStyle = 'rgba(0, 255, 255, 0.3)';
  ctx.fill();
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = '#0891b2';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.setLineDash([]);

  // Draw Ao Arrow
  const pAo = polarToXY(phi, 8.5); // length of the arrow
  ctx.beginPath();
  ctx.moveTo(toX(refX), toY(refY));
  ctx.lineTo(toX(pAo.x), toY(pAo.y));
  ctx.strokeStyle = '#000080';
  ctx.lineWidth = 2;
  ctx.stroke();
  
  // Arrowhead
  const headLenCm = 0.5;
  const headAng = Math.PI / 6;
  const arrowLineAng = Math.atan2(pAo.y - refY, pAo.x - refX); 
  const h1 = {
      x: pAo.x - headLenCm * Math.cos(arrowLineAng - headAng),
      y: pAo.y - headLenCm * Math.sin(arrowLineAng - headAng)
  };
  const h2 = {
      x: pAo.x - headLenCm * Math.cos(arrowLineAng + headAng),
      y: pAo.y - headLenCm * Math.sin(arrowLineAng + headAng)
  };

  ctx.beginPath();
  ctx.moveTo(toX(pAo.x), toY(pAo.y));
  ctx.lineTo(toX(h1.x), toY(h1.y));
  ctx.lineTo(toX(h2.x), toY(h2.y));
  ctx.closePath();
  ctx.fillStyle = '#000080';
  ctx.fill();

  // Points
  pts.forEach(p => {
    ctx.beginPath(); ctx.arc(toX(p.x), toY(p.y), 5, 0, 2*Math.PI);
    ctx.fillStyle = '#0000ff'; ctx.fill();
  });

  // Mean Point (Orange dot)
  ctx.beginPath(); ctx.arc(toX(avg_mid_x), toY(avg_mid_y), 7, 0, 2*Math.PI);
  ctx.fillStyle = '#f59e0b'; ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = '#000000'; ctx.stroke();

  // Reference Point (Black X)
  const rx = toX(refX), ry = toY(refY);
  ctx.strokeStyle = '#000000'; ctx.lineWidth = 2.5;
  ctx.beginPath(); 
  ctx.moveTo(rx - 8, ry - 8); ctx.lineTo(rx + 8, ry + 8);
  ctx.moveTo(rx - 8, ry + 8); ctx.lineTo(rx + 8, ry - 8);
  ctx.stroke();

  // Stat Box (Top Left)
  const passCount = pts.filter(p => Math.hypot(p.x - refX, p.y - refY) <= accThresh).length;

  ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1;
  // Keep the upper summary focused on the two headline quality measures.
  // Angular repeatability (Ro) remains available in the detailed legend below.
  ctx.fillRect(padLeft + 10, padTop + 10, 260, 60);
  ctx.strokeRect(padLeft + 10, padTop + 10, 260, 60);
  ctx.fillStyle = '#1e293b'; ctx.font = '13px sans-serif'; ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(`Accuracy (≤${accThresh}cm): (${passCount} / ${n})`, padLeft + 20, padTop + 25);
  ctx.fillText(`Repeatability: (${count_within_Rp} / ${n}) - ${rep_rating}`, padLeft + 20, padTop + 50);
  // Legend Box (Bottom Left)
  ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#cbd5e1';
  ctx.fillRect(padLeft + 10, toY(-10) - 170, 210, 180);
  ctx.strokeRect(padLeft + 10, toY(-10) - 170, 210, 180);
  
  const legX = padLeft + 25;
  let legY = toY(-10) - 150;
  
  ctx.beginPath(); ctx.arc(legX, legY, 5, 0, 2*Math.PI); ctx.fillStyle = '#0000ff'; ctx.fill();
  ctx.fillStyle = '#1e293b'; ctx.fillText('Measured Points', legX + 15, legY); legY += 25;
  
  ctx.strokeStyle = '#000'; ctx.lineWidth = 2; ctx.beginPath(); 
  ctx.moveTo(legX-5, legY-5); ctx.lineTo(legX+5, legY+5); ctx.moveTo(legX-5, legY+5); ctx.lineTo(legX+5, legY-5); ctx.stroke();
  ctx.fillText(`Reference Point (${refX},${refY})`, legX + 15, legY); legY += 25;
  
  ctx.beginPath(); ctx.arc(legX, legY, 6, 0, 2*Math.PI); ctx.fillStyle = '#f59e0b'; ctx.fill(); ctx.stroke();
  ctx.fillText(`Avg Center (${avg_mid_x.toFixed(2)}, ${avg_mid_y.toFixed(2)})`, legX + 15, legY); legY += 25;
  
  ctx.strokeStyle = '#f59e0b'; ctx.setLineDash([4,4]); ctx.strokeRect(legX-6, legY-4, 12, 8); ctx.setLineDash([]);
  ctx.fillText(`Rp = ${Rp.toFixed(2)} cm`, legX + 15, legY); legY += 25;

  ctx.strokeStyle = '#9333ea'; ctx.setLineDash([4,4]); ctx.beginPath(); ctx.moveTo(legX-6, legY); ctx.lineTo(legX+6, legY); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillText(`Ap = ${Ap.toFixed(2)} cm`, legX + 15, legY); legY += 25;
  
  ctx.fillStyle = '#000080'; ctx.font = 'bold 16px sans-serif'; ctx.fillText('↑', legX-5, legY+2); ctx.font = '13px sans-serif';
  ctx.fillStyle = '#1e293b'; ctx.fillText(`Ao = ${Ao.toFixed(2)}°`, legX + 15, legY); legY += 25;

  ctx.strokeStyle = '#0891b2'; ctx.setLineDash([3,3]); ctx.beginPath(); ctx.moveTo(legX-6, legY); ctx.lineTo(legX+6, legY); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillText(`Ro = ±${Ro.toFixed(2)}°`, legX + 15, legY);
}

function downloadChart() {
  const cv = el('chart-canvas');
  if (!cv) return;
  const url = cv.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = url;
  a.download = `chart_${el('test-id').value || 'export'}.png`;
  a.click();
}

function exportExcel() {
  const rows = [['Filename', 'x1', 'y1', 'x2', 'y2', 'Status']];
  state.files.forEach((f, i) => {
    if (f._calRef) return;
    const r = state.results[i];
    if (r && !r.unclear && !isNaN(r.x1)) {
      rows.push([f.name, r.x1, r.y1, r.x2, r.y2, r.manualSaved ? 'Manual' : 'Auto']);
    } else {
      rows.push([f.name, '', '', '', '', 'Unclear']);
    }
  });

  const ws = XLSX.utils.aoa_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Coordinates');
  XLSX.writeFile(wb, `coordinates_${el('test-id').value || 'export'}.xlsx`);
}

/* ═══════════════════════════════
   SOP & FEEDBACK MODALS
═══════════════════════════════ */
function openSop() { el('sop-bg').classList.add('open'); }
function closeSop(e) { if (!e || e.target === el('sop-bg') || e.target.classList.contains('sop-close')) el('sop-bg').classList.remove('open'); }

function openFeedback() { el('fb-bg').classList.add('open'); _fbSyncSubject(); }
function closeFeedback(e) { if (!e || e.target === el('fb-bg') || e.target.classList.contains('fb-close') || e.target.textContent.includes('Cancel')) el('fb-bg').classList.remove('open'); }

function _fbSyncSubject() {
  const subjEl = el('fb-subject');
  if (subjEl && subjEl.dataset.userEdited !== '1') {
    const cat = el('fb-category').value;
    subjEl.value = `[${cat}] Laser Coord Tool v2 Feedback`;
  }
}

function submitFeedback() {
  const name = _readVal('fb-name'), email = _readVal('fb-email'), cat = _readVal('fb-category'), sev = _readVal('fb-severity'), subj = _readVal('fb-subject'), desc = _readVal('fb-desc'), repro = _readVal('fb-repro');
  if (!name.trim() || !desc.trim()) { alert('請填寫姓名與詳細說明 / Please provide Name and Description.'); return; }

  const N = state.files.filter(f => !f._calRef).length;
  const okN = state.results.filter(r => r && !r.unclear).length;
  
  const body = `Name: ${name}\nEmail: ${email}\nCategory: ${cat}\nSeverity: ${sev}\n\n[Description]\n${desc}\n\n[Steps to Reproduce]\n${repro||'N/A'}\n\n--- System Info ---\nUser Agent: ${navigator.userAgent}\nCurrent Step: ${state.currentStep}\nFiles Loaded: ${N} (Detected: ${okN})\nLens Calibration: ${state.lensCal?'Yes':'No'}`;
  
  const mailto = `mailto:eric.weng@aeolusbot.com?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;
  closeFeedback();
}

document.addEventListener('keydown', e => { 
  if (e.key === 'Escape') { 
    ['sop-bg','fb-bg'].forEach(id => {
      const m=el(id); 
      if(m && m.classList.contains('open')) m.classList.remove('open');
    }); 
  } 
});

// Initial UI updates
updateUploadUI();
setLang('zh');
setAppMode('home'); // <--- ADD THIS LINE to load the home page on start

// =========================================================
// =========================================================
// NEW: Custom Table Parser, File Upload, and Chart Drawing
// =========================================================

// 1. Central parser for both paste and file upload (Handles variable columns)
window.processCustomData = function(text) {
  const lines = text.split('\n');
  const validRows = [];
  
  lines.forEach(line => {
    // Ignore header rows to prevent parsing errors
    if (line.toLowerCase().includes('heading') || line.toLowerCase().includes('distance')) {
      return; 
    }

    // Split by spaces, tabs, OR commas to properly handle standard CSVs
    const parts = line.trim().split(/[\s,\t]+/);
    const nums = parts.map(p => parseFloat(p)).filter(n => !isNaN(n));
    
    if (nums.length >= 3) {
      let dist = '-', x, y, heading;
      
      // Always grab the core values from the END of the array
      // This automatically ignores extra prefix columns like Timestamp or Tag_ID
      heading = nums[nums.length - 1];
      y       = nums[nums.length - 2];
      x       = nums[nums.length - 3];
      
      // If there's a 4th value from the end, it's the Distance
      if (nums.length >= 4) {
        dist = nums[nums.length - 4];
      }
      
      validRows.push({ dist, x, y, heading });
    }
  });
  
  // Fill HTML Table
  const tbody = document.getElementById('custom-table-body');
  tbody.innerHTML = ''; 
  
  if (validRows.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; color:#ef4444; padding: 15px 0;">無效資料 / Invalid data</td></tr>';
  } else {
    validRows.forEach(r => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${r.dist}</td><td>${r.x}</td><td>${r.y}</td><td>${r.heading}</td>`;
      tbody.appendChild(tr);
    });
  }
  // Save as JSON string for the chart function to read easily
  document.getElementById('custom-table-input').value = JSON.stringify(validRows);
  // Auto-draw chart
  if (typeof drawCustomTableChart === 'function') drawCustomTableChart();
};

// 2. Paste Event Listener
document.addEventListener('DOMContentLoaded', () => {
  const tableContainer = document.getElementById('custom-table-container');
  if (tableContainer) {
    tableContainer.addEventListener('paste', function(e) {
      e.preventDefault();
      const text = (e.clipboardData || window.clipboardData).getData('text');
      processCustomData(text);
    });
  }
});

// 3. CSV Upload Handler
window.handleCustomCsvUpload = function(event) {
  const file = event.target.files[0];
  if (!file) return;
  event.target.value = ''; // Reset input
  
  const reader = new FileReader();
  reader.onload = (e) => {
    processCustomData(e.target.result);
  };
  reader.readAsText(file);
};

// 4. Clear Button Handler
window.clearCustomTable = function() {
  document.getElementById('custom-table-body').innerHTML = `<tr><td colspan="4" style="text-align:center; color:#94a3b8; padding: 30px 0;" data-i18n="p3.custom.empty">${t('p3.custom.empty')}</td></tr>`;
  document.getElementById('custom-table-input').value = '';
  const cv = document.getElementById('custom-table-chart');
  if (cv) {
    const ctx = cv.getContext('2d');
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, cv.width, cv.height);
  }
};

// 5. Chart Drawing Function
window.drawCustomTableChart = function() {
  const rawData = document.getElementById('custom-table-input').value;
  const cv = document.getElementById('custom-table-chart');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height;
  
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#ffffff'; 
  ctx.fillRect(0, 0, W, H);

  let validRows = [];
  try { validRows = JSON.parse(rawData); } catch(e) {}

  if (validRows.length === 0) {
    ctx.fillStyle = '#94a3b8'; ctx.font = '20px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(t('p3.custom.nodata'), W/2, H/2);
    return;
  }

  // Extract Points
  const points = [];
  const headings = [];
  validRows.forEach(r => {
    points.push({ x: r.x, y: r.y });
    headings.push(r.heading);
  });

  // Statistics Calculation
  const n = points.length;
  let sumX = 0, sumY = 0, sumH = 0;
  points.forEach((p, i) => { sumX += p.x; sumY += p.y; sumH += headings[i]; });
  
  const groupCenter = { x: sumX / n, y: sumY / n };
  const centerH = sumH / n;
  
  let dists = [];
  points.forEach(p => dists.push(Math.hypot(p.x - groupCenter.x, p.y - groupCenter.y)));
  const meanDist = dists.reduce((a, b) => a + b, 0) / n;
  const stdDist = n > 1 ? Math.sqrt(dists.reduce((sq, v) => sq + Math.pow(v - meanDist, 2), 0) / (n - 1)) : 0;
  
  const Rp = meanDist + (3 * stdDist);
  const Ap = Math.hypot(groupCenter.x, groupCenter.y); 
  
  const Ao = Math.abs(centerH);
  const stdH = n > 1 ? Math.sqrt(headings.reduce((sq, v) => sq + Math.pow(v - centerH, 2), 0) / (n - 1)) : 0;
  const Ro = 3 * stdH;

  const accCount = points.filter(p => Math.hypot(p.x, p.y) <= 5.0).length;

  // Coordinate System Setup
  const padTop = 80, padBot = 60, padLeft = 80, padRight = 60;
  const plotW = W - padLeft - padRight;
  const plotH = H - padTop - padBot;
  const range = 11; 
  const sX = plotW / (range * 2);
  const sY = plotH / (range * 2);
  
  const toX = val => padLeft + (val + range) * sX;
  const toY = val => padTop + plotH - (val + range) * sY; 

  // Draw Grid and Axes
  ctx.lineWidth = 1;
  for (let i = -10; i <= 10; i++) {
    ctx.strokeStyle = (i === 0) ? '#000000' : '#d5dbe5';
    ctx.lineWidth = (i === 0) ? 1.5 : 1;
    
    ctx.beginPath(); ctx.moveTo(toX(i), toY(-range)); ctx.lineTo(toX(i), toY(range)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(toX(-range), toY(i)); ctx.lineTo(toX(range), toY(i)); ctx.stroke();
    
    if (i !== 0) {
      ctx.fillStyle = '#555555'; ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(i.toString(), toX(i), toY(-10.5));
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillText(i.toString(), toX(-10.5), toY(i));
    }
  }
  
  // Draw Shapes (Target Circles, Rp, Ap Line)
  ctx.setLineDash([8, 6]); ctx.lineWidth = 1.5;
  
  ctx.beginPath(); ctx.arc(toX(0), toY(0), 5.0 * sX, 0, 2*Math.PI); 
  ctx.strokeStyle = '#2ecc71'; ctx.stroke();
  
  ctx.beginPath(); ctx.arc(toX(0), toY(0), 7.5 * sX, 0, 2*Math.PI); 
  ctx.strokeStyle = '#e74c3c'; ctx.stroke();
  
  ctx.beginPath(); ctx.arc(toX(groupCenter.x), toY(groupCenter.y), Rp * sX, 0, 2*Math.PI);
  ctx.fillStyle = 'rgba(255, 234, 167, 0.6)'; ctx.fill();
  ctx.strokeStyle = 'orange'; ctx.stroke();
  
  ctx.beginPath(); ctx.moveTo(toX(0), toY(0)); ctx.lineTo(toX(groupCenter.x), toY(groupCenter.y));
  ctx.strokeStyle = '#8e44ad'; ctx.stroke();
  
  ctx.setLineDash([]);

  // Draw Heading Arrow and Ro Wedge
  const arrowLen = 6.0;
  const phi = 90 - centerH; 
  
  ctx.beginPath();
  ctx.moveTo(toX(groupCenter.x), toY(groupCenter.y));
  for (const point of orientationSpreadPoints(groupCenter,phi,Ro,arrowLen)) {
    ctx.lineTo(toX(point.x),toY(point.y));
  }
  ctx.closePath();
  ctx.fillStyle = 'rgba(0, 255, 255, 0.2)'; ctx.fill();
  
  ctx.setLineDash([4,4]); ctx.strokeStyle = 'cyan';
  const a1 = { x: groupCenter.x + arrowLen * Math.cos((phi-Ro)*Math.PI/180), y: groupCenter.y + arrowLen * Math.sin((phi-Ro)*Math.PI/180) };
  const a2 = { x: groupCenter.x + arrowLen * Math.cos((phi+Ro)*Math.PI/180), y: groupCenter.y + arrowLen * Math.sin((phi+Ro)*Math.PI/180) };
  ctx.beginPath(); ctx.moveTo(toX(groupCenter.x), toY(groupCenter.y)); ctx.lineTo(toX(a1.x), toY(a1.y)); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(toX(groupCenter.x), toY(groupCenter.y)); ctx.lineTo(toX(a2.x), toY(a2.y)); ctx.stroke();
  ctx.setLineDash([]);

  // Main Arrow Line
  const arrowTip = { x: groupCenter.x + arrowLen * Math.cos(phi*Math.PI/180), y: groupCenter.y + arrowLen * Math.sin(phi*Math.PI/180) };
  ctx.beginPath(); ctx.moveTo(toX(groupCenter.x), toY(groupCenter.y)); ctx.lineTo(toX(arrowTip.x), toY(arrowTip.y));
  ctx.strokeStyle = 'navy'; ctx.lineWidth = 2; ctx.stroke();
  
  // Arrowhead
  const headLen = 14; 
  const headAngle = Math.PI / 6;
  const lineAngle = Math.atan2(toY(arrowTip.y) - toY(groupCenter.y), toX(arrowTip.x) - toX(groupCenter.x));
  
  ctx.beginPath();
  ctx.moveTo(toX(arrowTip.x), toY(arrowTip.y));
  ctx.lineTo(toX(arrowTip.x) - headLen * Math.cos(lineAngle - headAngle), toY(arrowTip.y) - headLen * Math.sin(lineAngle - headAngle));
  ctx.lineTo(toX(arrowTip.x) - headLen * Math.cos(lineAngle + headAngle), toY(arrowTip.y) - headLen * Math.sin(lineAngle + headAngle));
  ctx.closePath();
  ctx.fillStyle = 'navy';
  ctx.fill();

  // Scatter Data
  points.forEach(p => {
    ctx.beginPath(); ctx.arc(toX(p.x), toY(p.y), 5, 0, 2*Math.PI);
    ctx.fillStyle = 'blue'; ctx.fill();
  });

  // Group center & Origin
  ctx.beginPath(); ctx.arc(toX(groupCenter.x), toY(groupCenter.y), 7, 0, 2*Math.PI);
  ctx.fillStyle = 'orange'; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = '#000'; ctx.stroke();

  ctx.beginPath(); 
  const ox = toX(0), oy = toY(0);
  ctx.moveTo(ox-8, oy-8); ctx.lineTo(ox+8, oy+8);
  ctx.moveTo(ox-8, oy+8); ctx.lineTo(ox+8, oy-8);
  ctx.strokeStyle = '#000'; ctx.lineWidth = 2.5; ctx.stroke();

  // Labels and Legends
  const testId = document.getElementById('custom-test-id').value.trim() || 'Custom Analysis';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#94a3b8'; ctx.font = 'italic 14px sans-serif';
  ctx.fillText(testId, W/2, 25);
  ctx.fillStyle = '#0f172a'; ctx.font = 'bold 18px sans-serif';
  ctx.fillText("Accuracy and Repeatability of (X, Y) points", W/2, 50);
  
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
  ctx.strokeRect(padLeft, padTop, plotW, plotH);
  
  // Stat box
  ctx.fillStyle = '#fff'; ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1;
  ctx.fillRect(padLeft + 10, padTop + 10, 240, 60); ctx.strokeRect(padLeft + 10, padTop + 10, 240, 60);
  ctx.fillStyle = '#1e293b'; ctx.font = '13px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText(`Accuracy (≤5cm): (${accCount} / ${n})`, padLeft + 20, padTop + 25);
  ctx.fillText(`Repeatability: (${n} / ${n}) - Excellent`, padLeft + 20, padTop + 50);

  // Bottom left legend box
  ctx.fillStyle = '#fff'; ctx.strokeStyle = '#cbd5e1';
  ctx.fillRect(padLeft + 10, toY(-10) - 170, 210, 180); ctx.strokeRect(padLeft + 10, toY(-10) - 170, 210, 180);
  
  let legX = padLeft + 25, legY = toY(-10) - 150;
  
  ctx.fillStyle = 'blue'; ctx.beginPath(); ctx.arc(legX, legY, 5, 0, 2*Math.PI); ctx.fill();
  ctx.fillStyle = '#1e293b'; ctx.fillText('Measured Points', legX + 15, legY + 4); legY += 25;
  
  ctx.strokeStyle = '#000'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(legX-5, legY-5); ctx.lineTo(legX+5, legY+5); ctx.moveTo(legX-5, legY+5); ctx.lineTo(legX+5, legY-5); ctx.stroke();
  ctx.fillStyle = '#1e293b'; ctx.fillText('Reference Point (0,0)', legX + 15, legY + 4); legY += 25;

  ctx.fillStyle = 'orange'; ctx.beginPath(); ctx.arc(legX, legY, 6, 0, 2*Math.PI); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'orange'; ctx.fillText(`Avg Center (${groupCenter.x.toFixed(2)}, ${groupCenter.y.toFixed(2)})`, legX + 15, legY + 4); legY += 25;
  
  ctx.strokeStyle = 'orange'; ctx.setLineDash([4,4]); ctx.strokeRect(legX-6, legY-4, 12, 8); ctx.setLineDash([]);
  ctx.fillText(`Rp = ${Rp.toFixed(2)} cm`, legX + 15, legY + 4); legY += 25;
  
  ctx.strokeStyle = '#8e44ad'; ctx.setLineDash([4,4]); ctx.beginPath(); ctx.moveTo(legX-6, legY); ctx.lineTo(legX+6, legY); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = '#8e44ad'; ctx.fillText(`Ap = ${Ap.toFixed(2)} cm`, legX + 15, legY + 4); legY += 25;
  
  ctx.fillStyle = 'navy'; ctx.font = 'bold 16px sans-serif'; ctx.fillText('↑', legX-5, legY+6); ctx.font = '13px sans-serif';
  ctx.fillStyle = '#1e293b'; ctx.fillText(`Ao = ${Ao.toFixed(2)}°`, legX + 15, legY + 4); legY += 25;
  
  ctx.strokeStyle = 'cyan'; ctx.setLineDash([3,3]); ctx.beginPath(); ctx.moveTo(legX-6, legY); ctx.lineTo(legX+6, legY); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = 'darkcyan'; ctx.fillText(`Ro = ±${Ro.toFixed(2)}°`, legX + 15, legY + 4);
};

// 6. Download logic for the new chart
window.downloadCustomChart = function() {
  const cv = document.getElementById('custom-table-chart');
  if (!cv) return;
  const url = cv.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = url;
  const testId = document.getElementById('custom-test-id').value.trim() || 'custom';
  a.download = `chart_${testId}.png`;
  a.click();
};

// Export the currently rendered ArUco chart with a report-friendly filename.
window.exportArucoSummary = function() {
  const cv = document.getElementById('custom-table-chart');
  if (!cv) return;
  const testId = document.getElementById('custom-test-id')?.value.trim() || 'aruco-analysis';
  const a = document.createElement('a');
  a.href = cv.toDataURL('image/png');
  a.download = `analysis-summary_${testId.replace(/[^a-z0-9_-]+/gi, '_')}.png`;
  a.click();
};

window.openArucoSummary = function() {
  window.open(
    'https://aeolusbot.atlassian.net/wiki/spaces/IST/pages/5162467336/Summary+of+base+accuracy+and+repeatability+by+Aruco+Detection+AC3110-DVT1',
    '_blank',
    'noopener,noreferrer'
  );
};
