import React, { useState, useEffect, useMemo } from 'react';
import {
  Users,
  FileText,
  CheckCircle2,
  AlertCircle,
  Download,
  Upload,
  Lock,
  Award,
  ShieldCheck,
  Cloud,
  RefreshCw,
  LogOut,
  KeyRound,
  BookOpen,
  ClipboardCheck,
  Building2,
  History,
  X,
  HelpCircle,
  Save,
  FileSpreadsheet,
  ExternalLink,
  Copy,
  FolderOpen,
  Archive,
  RotateCcw,
} from 'lucide-react';

// ============================================================================
// BIỂU TRƯNG CHÍNH THỨC TRƯỜNG THPT NAM TRỰC (1973 - NINH BÌNH)
// ============================================================================
function NamTrucSchoolLogo({ className = 'w-16 h-16' }) {
  return (
    <svg
      viewBox="0 0 300 300"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Logo Trường THPT Nam Trực"
    >
      <defs>
        <path id="namTrucTopArc" d="M 38,155 A 112,112 0 1,1 262,155" />
      </defs>
      {/* Nền tròn trắng & 3 vòng viền đồng tâm chuẩn nhận diện */}
      <circle cx="150" cy="150" r="146" fill="#ffffff" stroke="#1e2478" strokeWidth="6" />
      <circle cx="150" cy="150" r="138" fill="none" stroke="#c81e1e" strokeWidth="3" />
      <circle cx="150" cy="150" r="132" fill="none" stroke="#1e2478" strokeWidth="2.5" />
      <circle cx="150" cy="150" r="93" fill="#ffffff" stroke="#1e2478" strokeWidth="3.5" />

      {/* Dòng chữ vòng cung: TRƯỜNG TRUNG HỌC PHỔ THÔNG NAM TRỰC */}
      <text
        fill="#1e2478"
        fontSize="16.5"
        fontWeight="900"
        fontFamily="Arial, sans-serif"
        letterSpacing="0.8"
      >
        <textPath href="#namTrucTopArc" startOffset="50%" textAnchor="middle">
          TRƯỜNG TRUNG HỌC PHỔ THÔNG NAM TRỰC
        </textPath>
      </text>

      {/* Cành nguyệt quế xanh lá bên trái */}
      <path
        d="M 124,185 C 88,162 84,116 112,84"
        fill="none"
        stroke="#047857"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <g fill="#059669">
        <ellipse cx="108" cy="87" rx="4.5" ry="9" transform="rotate(28 108 87)" />
        <ellipse cx="97" cy="100" rx="4.5" ry="9.5" transform="rotate(-38 97 100)" />
        <ellipse cx="107" cy="106" rx="4" ry="8.5" transform="rotate(25 107 106)" />
        <ellipse cx="91" cy="117" rx="4.5" ry="10" transform="rotate(-48 91 117)" />
        <ellipse cx="102" cy="122" rx="4.2" ry="8.5" transform="rotate(20 102 122)" />
        <ellipse cx="89" cy="135" rx="4.5" ry="10" transform="rotate(-55 89 135)" />
        <ellipse cx="101" cy="139" rx="4.2" ry="8.5" transform="rotate(14 101 139)" />
        <ellipse cx="92" cy="153" rx="4.5" ry="10" transform="rotate(-62 92 153)" />
        <ellipse cx="105" cy="155" rx="4.2" ry="8.5" transform="rotate(8 105 155)" />
        <ellipse cx="100" cy="169" rx="4.5" ry="9.5" transform="rotate(-68 100 169)" />
        <ellipse cx="113" cy="170" rx="4.2" ry="8.5" transform="rotate(2 113 170)" />
        <ellipse cx="112" cy="182" rx="4.2" ry="9" transform="rotate(-72 112 182)" />
      </g>

      {/* Ngọn đuốc tri thức */}
      <path
        d="M 134,118 L 154,118 L 149,179 L 139,179 Z"
        fill="#1e2478"
      />
      <rect x="131" y="112" width="26" height="4.5" rx="2" fill="#1e2478" />
      <path
        d="M 144,110 C 127,104 126,88 139,79 C 136,88 141,92 145,86 C 143,78 148,70 155,66 C 151,76 157,80 161,88 C 164,96 159,107 144,110 Z"
        fill="#dc2626"
      />

      {/* Trang sách mở & biểu tượng nguyên tử khoa học */}
      <path
        d="M 152,126 C 168,121 186,122 203,127 L 200,174 C 184,169 167,169 152,175 Z"
        fill="#ffffff"
        stroke="#1e2478"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M 152,130 C 170,126 189,127 208,132 L 204,179 C 186,174 168,174 152,179 Z"
        fill="#ffffff"
        stroke="#1e2478"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <g transform="translate(180, 152)" stroke="#dc2626" strokeWidth="1.5" fill="none">
        <ellipse rx="14" ry="5.5" transform="rotate(0)" />
        <ellipse rx="14" ry="5.5" transform="rotate(60)" />
        <ellipse rx="14" ry="5.5" transform="rotate(120)" />
        <circle r="2.2" fill="#dc2626" />
      </g>

      {/* Hai dải cánh chim & năm thành lập 1973 */}
      <path
        d="M 42,193 L 106,184 L 83,205 L 116,204 L 42,193 Z"
        fill="#1e2478"
      />
      <path
        d="M 258,193 L 194,184 L 217,205 L 184,204 L 258,193 Z"
        fill="#1e2478"
      />
      <text
        x="150"
        y="211"
        textAnchor="middle"
        fill="#dc2626"
        fontSize="27"
        fontWeight="900"
        fontFamily="Georgia, serif"
        letterSpacing="1"
      >
        1973
      </text>

      {/* Dải nền xanh dưới cùng: NINH BÌNH */}
      <path
        d="M 52,222 L 248,222 C 228,257 192,278 150,278 C 108,278 72,257 52,222 Z"
        fill="#2b348c"
        stroke="#1e2478"
        strokeWidth="2"
      />
      <text
        x="150"
        y="256"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="21"
        fontWeight="900"
        fontFamily="Georgia, serif"
        letterSpacing="1.5"
      >
        NINH BÌNH
      </text>
    </svg>
  );
}

// ============================================================================
// 1. CẤU HÌNH HỆ THỐNG & HẰNG SỐ TRƯỜNG THPT NAM TRỰC (NĂM HỌC 2026 - 2027)
// ============================================================================
const STORAGE_KEY = 'THPT_NAM_TRUC_KPI_DATA_2026_2027_v30';
const DEFAULT_CLOUD_URL =
  'https://script.google.com/macros/s/AKfycbxNamTrucKPI2026Placeholder/exec';

const GOOGLE_APPS_SCRIPT_TEMPLATE = `// ============================================================================
// MÃ GOOGLE APPS SCRIPT — TRƯỜNG THPT NAM TRỰC (NĂM HỌC 2026 - 2027)
// Chức năng: (1) Đồng bộ CSDL JSON vào Google Sheets + (2) Lưu Minh chứng vào Google Drive
// ============================================================================
const ROOT_DRIVE_FOLDER = 'Minh_Chung_THPT_Nam_Truc_2026_2027';

function getOrCreateFolder(parent, name) {
  const safeName = String(name || 'Khac').replace(/[\\\\/:*?"<>|]/g, '_').trim();
  const it = parent.getFoldersByName(safeName);
  return it.hasNext() ? it.next() : parent.createFolder(safeName);
}

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || 'load';
  if (action === 'load') {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName('Data_JSON') || ss.insertSheet('Data_JSON');
    const lastCol = sheet.getLastColumn();
    if (lastCol < 1 || sheet.getLastRow() < 1) {
      return ContentService.createTextOutput(JSON.stringify({ ok: true, data: null }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    const chunks = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
    const jsonStr = chunks.join('');
    return ContentService.createTextOutput(JSON.stringify({ ok: true, data: jsonStr ? JSON.parse(jsonStr) : null }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    // 1. Tải tệp minh chứng trực tiếp lên Google Drive của Trường
    if (body.action === 'uploadEvidence') {
      const root = body.rootFolderId
        ? DriveApp.getFolderById(body.rootFolderId)
        : getOrCreateFolder(DriveApp.getRootFolder(), ROOT_DRIVE_FOLDER);
      const deptFolder = getOrCreateFolder(root, body.deptName || 'To_Chuyen_Mon');
      const staffFolder = getOrCreateFolder(deptFolder, body.staffName || 'Vien_Chuc');
      const qFolder = getOrCreateFolder(staffFolder, body.quarter || 'Quy');

      const bytes = Utilities.base64Decode(body.base64Data);
      const blob = Utilities.newBlob(bytes, body.mimeType || 'application/octet-stream', body.fileName);
      const file = qFolder.createFile(blob);
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

      return ContentService.createTextOutput(JSON.stringify({
        ok: true,
        fileId: file.getId(),
        driveUrl: file.getUrl(),
        folderPath: (body.rootFolderId ? root.getName() : ROOT_DRIVE_FOLDER) + '/' + body.deptName + '/' + body.staffName + '/' + body.quarter
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // 2. Lưu toàn bộ CSDL đánh giá vào Google Sheets (chia khối 45.000 ký tự/ô)
    if (body.action === 'save' && body.payload) {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      const sheet = ss.getSheetByName('Data_JSON') || ss.insertSheet('Data_JSON');
      const raw = JSON.stringify(body.payload);
      const chunkSize = 45000;
      const chunks = [];
      for (let i = 0; i < raw.length; i += chunkSize) {
        chunks.push(raw.slice(i, i + chunkSize));
      }
      sheet.clearContents();
      sheet.getRange(1, 1, 1, chunks.length).setValues([chunks]);
      sheet.getRange(2, 1).setValue('Cập nhật lúc: ' + new Date().toLocaleString('vi-VN'));
      return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
    }
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}`;

// ============================================================================
// 2. DANH SÁCH 07 TỔ CHUYÊN MÔN & TỔ VĂN PHÒNG (PHÂN CÔNG PHỤ TRÁCH BGH)
// ============================================================================
const DEPARTMENTS = [
  { id: 'TOAN_TIN', name: 'Tổ Toán - Tin', headId: 1, phtId: 60 },
  { id: 'NGU_VAN', name: 'Tổ Ngữ văn', headId: 20, phtId: 21 },
  { id: 'TIENG_ANH', name: 'Tổ Tiếng Anh', headId: 32, phtId: 21 },
  { id: 'VAT_LY_CN', name: 'Tổ Vật lý - CN', headId: 40, phtId: 101 },
  { id: 'HOA_SINH', name: 'Tổ Hóa - Sinh', headId: 52, phtId: 60 },
  { id: 'TO_HOP', name: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', headId: 65, phtId: 60 },
  { id: 'VAN_PHONG', name: 'Tổ Văn phòng', headId: 92, phtId: 21 },
];

// ============================================================================
// 3. TIÊU CHÍ CHUNG 30 ĐIỂM (PHỤ LỤC 2 - BIỂU MẪU 07) & 25 TIÊU CHÍ TỔ (TC-06)
// ============================================================================
const GENERAL_CRITERIA_30 = [
  { id: '1.a', group: 'Nhóm 1. Phẩm chất chính trị, đạo đức; ý thức kỷ luật, kỷ cương (10đ)', name: 'Chấp hành đường lối, chủ trương của Đảng, chính sách, pháp luật của Nhà nước và quy định của cơ quan, đơn vị', max: 1 },
  { id: '1.b', group: 'Nhóm 1. Phẩm chất chính trị, đạo đức; ý thức kỷ luật, kỷ cương (10đ)', name: 'Có lập trường chính trị vững vàng; giữ gìn phẩm chất đạo đức, lối sống lành mạnh; không có biểu hiện suy thoái', max: 1 },
  { id: '1.c', group: 'Nhóm 1. Phẩm chất chính trị, đạo đức; ý thức kỷ luật, kỷ cương (10đ)', name: 'Thực hiện đúng chuẩn mực đạo đức nhà giáo, đạo đức nghề nghiệp; trung thực, khách quan, công bằng trong đánh giá học sinh', max: 1 },
  { id: '1.d', group: 'Nhóm 1. Phẩm chất chính trị, đạo đức; ý thức kỷ luật, kỷ cương (10đ)', name: 'Không tham nhũng, tiêu cực, lãng phí; không lợi dụng vị trí công tác để vụ lợi (kể cả dạy thêm, thu chi trái quy định)', max: 1 },
  { id: '1.đ', group: 'Nhóm 1. Phẩm chất chính trị, đạo đức; ý thức kỷ luật, kỷ cương (10đ)', name: 'Có tinh thần đoàn kết, hợp tác trong công tác', max: 1 },
  { id: '1.e', group: 'Nhóm 1. Phẩm chất chính trị, đạo đức; ý thức kỷ luật, kỷ cương (10đ)', name: 'Có tinh thần tự phê bình và phê bình; chủ động nhận diện hạn chế và khắc phục', max: 1 },
  { id: '1.g', group: 'Nhóm 1. Phẩm chất chính trị, đạo đức; ý thức kỷ luật, kỷ cương (10đ)', name: 'Chấp hành sự phân công của tổ chức; thực hiện đầy đủ chức trách, nhiệm vụ', max: 1 },
  { id: '1.h', group: 'Nhóm 1. Phẩm chất chính trị, đạo đức; ý thức kỷ luật, kỷ cương (10đ)', name: 'Thực hiện các quy định, quy chế, nội quy của Trường (giờ giấc, hồ sơ, quy tắc ứng xử)', max: 1 },
  { id: '1.i', group: 'Nhóm 1. Phẩm chất chính trị, đạo đức; ý thức kỷ luật, kỷ cương (10đ)', name: 'Thực hiện kê khai và công khai tài sản, thu nhập theo quy định (người không có nghĩa vụ được tính điểm tối đa)', max: 1 },
  { id: '1.k', group: 'Nhóm 1. Phẩm chất chính trị, đạo đức; ý thức kỷ luật, kỷ cương (10đ)', name: 'Báo cáo đầy đủ, trung thực, chính xác với cấp trên khi được yêu cầu', max: 1 },
  { id: '2.a', group: 'Nhóm 2. Năng lực chuyên môn, nghiệp vụ; trách nhiệm; thái độ phục vụ; phối hợp (10đ)', name: 'Năng lực chuyên môn, nghiệp vụ theo yêu cầu của vị trí việc làm, chuẩn nghề nghiệp', max: 3 },
  { id: '2.b', group: 'Nhóm 2. Năng lực chuyên môn, nghiệp vụ; trách nhiệm; thái độ phục vụ; phối hợp (10đ)', name: 'Khả năng đáp ứng nhiệm vụ thường xuyên và đột xuất', max: 2 },
  { id: '2.c', group: 'Nhóm 2. Năng lực chuyên môn, nghiệp vụ; trách nhiệm; thái độ phục vụ; phối hợp (10đ)', name: 'Tinh thần trách nhiệm trong thực hiện nhiệm vụ', max: 3 },
  { id: '2.d', group: 'Nhóm 2. Năng lực chuyên môn, nghiệp vụ; trách nhiệm; thái độ phục vụ; phối hợp (10đ)', name: 'Thái độ phục vụ học sinh, cha mẹ học sinh, người học và khả năng phối hợp với đồng nghiệp', max: 2 },
  { id: '3.a', group: 'Nhóm 3. Đổi mới, sáng tạo; dám nghĩ, dám làm, dám chịu trách nhiệm (10đ)', name: 'Có sản phẩm, giải pháp đột phá, sáng tạo mang lại giá trị, hiệu quả thiết thực cho tổ, Trường (chấm theo Bảng 2.3)', max: 4 },
  { id: '3.b', group: 'Nhóm 3. Đổi mới, sáng tạo; dám nghĩ, dám làm, dám chịu trách nhiệm (10đ)', name: 'Chịu trách nhiệm trước kết quả công việc; chủ động nhận trách nhiệm khi có sai sót', max: 3 },
  { id: '3.c', group: 'Nhóm 3. Đổi mới, sáng tạo; dám nghĩ, dám làm, dám chịu trách nhiệm (10đ)', name: 'Chủ động đề xuất, quyết định trong phạm vi nhiệm vụ được giao; tiên phong thực hiện nhiệm vụ mới, khó', max: 3 },
];

const ORG_CRITERIA_25 = [
  { id: 'A1.1', group: 'A1. Chấp hành chủ trương, pháp luật, chỉ đạo; kế hoạch & thích ứng (10đ)', name: 'Chấp hành chủ trương, pháp luật, quy định chuyên ngành; nội quy, quy chế của Trường', max: 2 },
  { id: 'A1.2', group: 'A1. Chấp hành chủ trương, pháp luật, chỉ đạo; kế hoạch & thích ứng (10đ)', name: 'Thực hiện chỉ đạo, điều hành của Hiệu trưởng, cấp trên', max: 2 },
  { id: 'A1.3', group: 'A1. Chấp hành chủ trương, pháp luật, chỉ đạo; kế hoạch & thích ứng (10đ)', name: 'Tham gia xây dựng kế hoạch phát triển; lập kế hoạch của tổ đúng hạn', max: 2 },
  { id: 'A1.4', group: 'A1. Chấp hành chủ trương, pháp luật, chỉ đạo; kế hoạch & thích ứng (10đ)', name: 'Tổ chức thực hiện, kiểm tra, điều chỉnh kế hoạch của tổ', max: 2 },
  { id: 'A1.5', group: 'A1. Chấp hành chủ trương, pháp luật, chỉ đạo; kế hoạch & thích ứng (10đ)', name: 'Nhận diện yêu cầu mới, chủ động thích ứng (chương trình, thi, tuyển sinh, chuyển đổi số)', max: 2 },
  { id: 'A2.1', group: 'A2. Quản lý tổ chức, nhân lực; môi trường; phối hợp, kỷ luật, kỷ cương (10đ)', name: 'Tham mưu phân công nhiệm vụ hợp lý; tham gia đánh giá viên chức đúng quy trình', max: 2 },
  { id: 'A2.2', group: 'A2. Quản lý tổ chức, nhân lực; môi trường; phối hợp, kỷ luật, kỷ cương (10đ)', name: 'Xây dựng môi trường làm việc chuyên nghiệp, minh bạch, công khai trong tổ', max: 2 },
  { id: 'A2.3', group: 'A2. Quản lý tổ chức, nhân lực; môi trường; phối hợp, kỷ luật, kỷ cương (10đ)', name: 'Bồi dưỡng, hỗ trợ chuyên môn cho thành viên', max: 2 },
  { id: 'A2.4', group: 'A2. Quản lý tổ chức, nhân lực; môi trường; phối hợp, kỷ luật, kỷ cương (10đ)', name: 'Phối hợp với các tổ, bộ phận; đoàn kết nội bộ', max: 2 },
  { id: 'A2.5', group: 'A2. Quản lý tổ chức, nhân lực; môi trường; phối hợp, kỷ luật, kỷ cương (10đ)', name: 'Kỷ luật, kỷ cương; chế độ sinh hoạt tổ (TCM ≥ 1 lần/2 tuần; Tổ VP ≥ 1 lần/tháng)', max: 2 },
  { id: 'A3.1', group: 'A3. Cải cách hành chính, CNTT, chuyển đổi số; quy trình & khắc phục hạn chế (10đ)', name: 'Giải quyết công việc, phục vụ học sinh, cha mẹ học sinh đúng quy trình, thời hạn', max: 2 },
  { id: 'A3.2', group: 'A3. Cải cách hành chính, CNTT, chuyển đổi số; quy trình & khắc phục hạn chế (10đ)', name: 'Ứng dụng công nghệ thông tin, quản lý dữ liệu (sổ điểm, học bạ, hồ sơ điện tử)', max: 2 },
  { id: 'A3.3', group: 'A3. Cải cách hành chính, CNTT, chuyển đổi số; quy trình & khắc phục hạn chế (10đ)', name: 'Rà soát, kiến nghị cải tiến quy chế, quy trình nội bộ', max: 2 },
  { id: 'A3.4', group: 'A3. Cải cách hành chính, CNTT, chuyển đổi số; quy trình & khắc phục hạn chế (10đ)', name: 'Xác định biện pháp khắc phục hạn chế đã được chỉ ra', max: 2 },
  { id: 'A3.5', group: 'A3. Cải cách hành chính, CNTT, chuyển đổi số; quy trình & khắc phục hạn chế (10đ)', name: 'Thực hiện, kiểm tra kết quả khắc phục', max: 2 },
  { id: 'B1.1', group: 'B1. Kết quả thực hiện nhiệm vụ được giao (30đ)', name: 'Nhiệm vụ theo kế hoạch (tổng điểm các nhiệm vụ tại Mẫu TC-03)', max: 25 },
  { id: 'B1.2', group: 'B1. Kết quả thực hiện nhiệm vụ được giao (30đ)', name: 'Nhiệm vụ đột xuất được giao bằng văn bản (hoặc phân bổ vào B1.1 nếu không phát sinh)', max: 5 },
  { id: 'B2.1', group: 'B2. Chất lượng sản phẩm, kết quả công việc (20đ)', name: 'Sản phẩm, kết quả đáp ứng yêu cầu chất lượng (kết quả học tập, rèn luyện; hồ sơ, dịch vụ)', max: 12 },
  { id: 'B2.2', group: 'B2. Chất lượng sản phẩm, kết quả công việc (20đ)', name: 'Phản hồi về dạy học, hỗ trợ người học, phục vụ (tra Bảng 1.5 Phụ lục 1)', max: 4 },
  { id: 'B2.3', group: 'B2. Chất lượng sản phẩm, kết quả công việc (20đ)', name: 'Cải thiện chất lượng so với kỳ trước, so với mục tiêu', max: 4 },
  { id: 'B3.1', group: 'B3. Sử dụng điều kiện làm việc; phối hợp thực hiện nhiệm vụ (10đ)', name: 'Sử dụng hiệu quả học liệu, thiết bị, phòng học bộ môn, điều kiện làm việc', max: 5 },
  { id: 'B3.2', group: 'B3. Sử dụng điều kiện làm việc; phối hợp thực hiện nhiệm vụ (10đ)', name: 'Phối hợp, hỗ trợ, vận dụng kết quả bồi dưỡng', max: 5 },
  { id: 'B4.1', group: 'B4. Đổi mới hoạt động chuyên môn, nghiệp vụ (10đ)', name: 'Điều chỉnh, cải tiến cách thực hiện công việc', max: 3 },
  { id: 'B4.2', group: 'B4. Đổi mới hoạt động chuyên môn, nghiệp vụ (10đ)', name: 'Ứng dụng công nghệ, dữ liệu vào công việc', max: 3 },
  { id: 'B4.3', group: 'B4. Đổi mới hoạt động chuyên môn, nghiệp vụ (10đ)', name: 'Giải pháp, sáng kiến áp dụng có hiệu quả', max: 4 },
];

const ORG_TASKS_CM = [
  { code: 'CM01', name: 'Xây dựng kế hoạch giáo dục của tổ; tham gia kế hoạch của Trường; đề xuất phân công chuyên môn', product: 'Kế hoạch giáo dục của tổ theo khối lớp; phương án đề xuất phân công', pt25: 2, pt30: 2 },
  { code: 'CM02', name: 'Dạy học môn học, chuyên đề học tập và hoạt động giáo dục theo phân công', product: 'Số tiết, nội dung thực hiện theo lớp; kết quả học tập', pt25: 6, pt30: 8 },
  { code: 'CM03', name: 'Kiểm tra, đánh giá; cập nhật, phân tích kết quả môn học', product: 'Ma trận, đặc tả, đề, hướng dẫn chấm; sổ điểm điện tử', pt25: 3, pt30: 4 },
  { code: 'CM04', name: 'Hỗ trợ học sinh chưa đáp ứng yêu cầu cần đạt', product: 'Danh sách, nội dung củng cố; kết quả trước và sau hỗ trợ', pt25: 2, pt30: 3 },
  { code: 'CM05', name: 'Ôn tập lớp 12 theo kế hoạch được giao', product: 'Nội dung, học liệu; buổi ôn; kết quả khảo sát điều chỉnh', pt25: 2, pt30: 3 },
  { code: 'CM06', name: 'Bồi dưỡng học sinh giỏi; hướng dẫn nghiên cứu KHKT, STEM (nếu được giao)', product: 'Chương trình, học liệu bồi dưỡng; kết quả khảo sát, thi', pt25: 2, pt30: 2 },
  { code: 'CM07', name: 'Sinh hoạt chuyên môn, nghiên cứu bài học (ít nhất 01 lần/02 tuần)', product: 'Nội dung trao đổi; bài học nghiên cứu; kết luận áp dụng', pt25: 2, pt30: 2 },
  { code: 'CM08', name: 'Bồi dưỡng, hỗ trợ đồng nghiệp; vận dụng kết quả bồi dưỡng', product: 'Kết quả bồi dưỡng; học liệu, phương pháp được áp dụng', pt25: 1, pt30: 1 },
  { code: 'CM09', name: 'Đề xuất, khai thác học liệu, thiết bị dạy học, học liệu số', product: 'Danh mục đề xuất; kế hoạch, sổ sử dụng thiết bị', pt25: 1, pt30: 1 },
  { code: 'CM10', name: 'Phối hợp giáo dục học sinh, hoạt động trải nghiệm, hướng nghiệp theo phân công', product: 'Nội dung, kết quả phần việc; thông tin chuyển GVCN', pt25: 1, pt30: 1 },
  { code: 'CM11', name: 'Tham gia đánh giá GV theo chuẩn nghề nghiệp; theo dõi, đánh giá viên chức của tổ', product: 'Điểm quý đã chấm; số liệu sơ kết, tổng kết', pt25: 1, pt30: 1 },
  { code: 'CM12', name: 'Thư viện, thiết bị, thí nghiệm, tư vấn học sinh theo phân công (hoặc phân bổ CM04/CM05)', product: 'Thiết bị bàn giao; tài liệu phục vụ; trường hợp tư vấn', pt25: 2, pt30: 2 },
];

const ORG_TASKS_VP = [
  { code: 'VP01', name: 'Lập kế hoạch hoạt động và tổ chức sinh hoạt tổ (ít nhất 01 lần/tháng)', product: 'Kế hoạch tuần, tháng, kỳ, năm; lịch và biên bản sinh hoạt', pt25: 2, pt30: 2 },
  { code: 'VP02', name: 'Tiếp nhận, đăng ký, chuyển giao, phát hành văn bản; quản lý con dấu, ký số', product: 'Sổ văn bản đến/đi; văn bản phát hành đúng thể thức', pt25: 4, pt30: 5 },
  { code: 'VP03', name: 'Lập, thu nhận, giao nộp, bảo quản hồ sơ và lưu trữ', product: 'Danh mục hồ sơ; hồ sơ sắp xếp, tra cứu nhanh', pt25: 3, pt30: 4 },
  { code: 'VP04', name: 'Giáo vụ; phối hợp tổ chức kiểm tra, thi, tuyển sinh lớp 10', product: 'Hồ sơ tuyển sinh, chuyển trường; tài liệu phục vụ thi', pt25: 3, pt30: 4 },
  { code: 'VP05', name: 'Nghiệp vụ kế toán; tham mưu hồ sơ tài chính theo phân công', product: 'Chứng từ, sổ sách, báo cáo tài chính đối chiếu', pt25: 2, pt30: 2 },
  { code: 'VP06', name: 'Nghiệp vụ thủ quỹ', product: 'Chứng từ thu chi; sổ quỹ; biên bản kiểm kê', pt25: 1, pt30: 1 },
  { code: 'VP07', name: 'Tổng hợp thống kê, rà soát dữ liệu; cập nhật CSDL ngành', product: 'Báo cáo, biểu số liệu chuẩn xác trước khi trình', pt25: 2, pt30: 3 },
  { code: 'VP08', name: 'Y tế trường học; tư vấn học sinh, hỗ trợ giáo dục hòa nhập', product: 'Hồ sơ chăm sóc sức khỏe, sơ cứu; trường hợp hỗ trợ', pt25: 2, pt30: 2 },
  { code: 'VP09', name: 'Hỗ trợ công nghệ thông tin, chuyển đổi số, xử lý sự cố', product: 'Tài khoản, thiết bị, phần mềm được hỗ trợ', pt25: 1, pt30: 1 },
  { code: 'VP10', name: 'Thư viện; thiết bị, thí nghiệm; phòng học bộ môn; theo dõi tài sản', product: 'Tài liệu phục vụ tra cứu; sổ mượn thiết bị, hiện trạng', pt25: 2, pt30: 3 },
  { code: 'VP11', name: 'Bảo vệ, phục vụ, quản lý học sinh; bảo đảm nền nếp, an toàn', product: 'Ca trực, lượt phục vụ; sổ bàn giao trực', pt25: 2, pt30: 2 },
  { code: 'VP12', name: 'Bồi dưỡng nghiệp vụ; tham gia đánh giá nhân sự hỗ trợ giáo dục', product: 'Sản phẩm vận dụng bồi dưỡng; hồ sơ đánh giá tổ', pt25: 1, pt30: 1 },
];

// ============================================================================
// 4. 17 DANH MỤC SẢN PHẨM, CÔNG VIỆC CHI TIẾT THEO VỊ TRÍ VIỆC LÀM (70 ĐIỂM/QUÝ)
// ============================================================================
const mkTask = (axis, code, name, quantity, quality, deadline, evidence, points) => ({
  axis,
  code,
  name,
  quantity,
  quality,
  deadline,
  evidence,
  points,
});

const GV_21_TASKS = [
  mkTask('T1', 'GV1.01', 'Giảng dạy môn học chính khóa theo phân công chuyên môn và thời khóa biểu', '100% số tiết phân công/quý', 'Đúng chương trình GDPT 2018, phát huy phẩm chất năng lực HS', 'Hằng tuần', 'Sổ đầu bài điện tử vnEdu, lịch báo giảng', 8),
  mkTask('T1', 'GV1.02', 'Giảng dạy chuyên đề học tập lựa chọn, HĐTN-HN, Giáo dục địa phương theo phân công', '100% số tiết chuyên đề/HĐTN', 'Bảo đảm mục tiêu chuyên đề, có sản phẩm học tập của HS', 'Theo phân phối CT', 'Kế hoạch bài dạy, sổ đầu bài vnEdu', 5),
  mkTask('T1', 'GV1.03', 'Thực hiện công tác Giáo viên chủ nhiệm lớp hoặc phối hợp quản lý nề nếp HS tại lớp dạy', '100% buổi sinh hoạt & trực lớp', 'Duy trì sĩ số, nâng cao nền nếp, phối hợp chặt chẽ CMHS', 'Hằng tuần/tháng', 'Sổ chủ nhiệm, biên bản họp CMHS, vnEdu', 7),
  mkTask('T1', 'GV1.04', 'Giáo dục đạo đức, kỹ năng sống và theo dõi sự tiến bộ của từng học sinh', '100% lớp được phân công', 'Đánh giá công bằng, kịp thời động viên và hỗ trợ HS', 'Thường xuyên', 'Sổ theo dõi HS, nhận xét học bạ điện tử', 5),
  mkTask('T2', 'GV2.01', 'Xây dựng Kế hoạch giáo dục của cá nhân theo năm học, học kỳ và điều chỉnh theo quý', '01 bản KHGD chuẩn mẫu 5512', 'Phù hợp phân phối chương trình và đối tượng HS của lớp', 'Đầu kỳ / đầu quý', 'KHGD cá nhân đã được TTCM ký duyệt', 3),
  mkTask('T2', 'GV2.02', 'Soạn Kế hoạch bài dạy (giáo án) đầy đủ, đúng tiến độ trước khi lên lớp', '100% tiết dạy trong quý', 'Đúng cấu trúc CV 5512, thể hiện rõ hoạt động của HS', 'Trước giờ dạy', 'Hồ sơ giáo án điện tử/giấy được kiểm tra', 3),
  mkTask('T2', 'GV2.03', 'Xây dựng ma trận, bản đặc tả, đề kiểm tra định kỳ và hướng dẫn chấm môn học', '100% bài KT theo phân công', 'Chính xác khoa học, đúng chuẩn mức độ nhận thức', 'Trước kỳ KT 05 ngày', 'Ma trận, đặc tả, đề & đáp án lưu tổ', 2),
  mkTask('T2', 'GV2.04', 'Coi, chấm, trả bài kiểm tra và cập nhật điểm, nhận xét lên sổ điểm điện tử vnEdu', '100% bài KT, đúng hạn', 'Chấm khách quan, vào điểm vnEdu không sai sót', 'Chậm nhất 07 ngày', 'Bài chấm lưu, dữ liệu sổ điểm vnEdu', 2),
  mkTask('T3', 'GV3.01', 'Phụ đạo, củng cố kiến thức cho học sinh chưa đáp ứng yêu cầu cần đạt', '100% buổi phụ đạo được giao', 'Có danh sách theo dõi sự tiến bộ trước và sau hỗ trợ', 'Theo KH tổ/quý', 'Sổ phụ đạo, bảng điểm đối chiếu', 3),
  mkTask('T3', 'GV3.02', 'Ôn tập thi tốt nghiệp THPT lớp 12 hoặc khảo sát chất lượng bộ môn theo kế hoạch', '100% buổi ôn/khảo sát', 'Tài liệu bám sát cấu trúc đề minh họa, phân tích phổ điểm', 'Theo KH Trường', 'Tài liệu ôn tập, bảng phân tích khảo sát', 3),
  mkTask('T3', 'GV3.03', 'Bồi dưỡng học sinh giỏi, IELTS, hướng dẫn KHKT, STEM, Khởi nghiệp, CLB học thuật', '100% kế hoạch bồi dưỡng giao', 'Học liệu chuyên sâu, nâng cao chất lượng mũi nhọn', 'Theo QĐ phân công', 'Giáo án bồi dưỡng, kết quả thi/khảo sát', 2),
  mkTask('T3', 'GV3.04', 'Tổ chức hoạt động trải nghiệm, hướng nghiệp, giáo dục hòa nhập & ngoại khóa bộ môn', 'Đầy đủ lượt hoạt động giao', 'Thiết thực, an toàn, thu hút học sinh tham gia tích cực', 'Theo KH quý', 'Kế hoạch, hình ảnh minh chứng hoạt động', 2),
  mkTask('T4', 'GV4.01', 'Tham gia đầy đủ sinh hoạt chuyên môn tổ/nhóm theo hướng nghiên cứu bài học', '≥ 01 lần / 02 tuần', 'Đóng góp ý kiến chuyên môn sâu, vận dụng sau nghiên cứu', 'Định kỳ 02 tuần', 'Biên bản sinh hoạt chuyên môn tổ', 4),
  mkTask('T4', 'GV4.02', 'Thực hiện dự giờ, thăm lớp, thao giảng và hỗ trợ chuyên môn cho đồng nghiệp', '≥ 02 tiết dự giờ / tháng', 'Ghi chép phiếu dự giờ đầy đủ, nhận xét xây dựng', 'Hằng tháng', 'Sổ dự giờ cá nhân, phiếu nhận xét', 3),
  mkTask('T4', 'GV4.03', 'Tự học, bồi dưỡng thường xuyên, chuẩn nghề nghiệp và khai thác thiết bị dạy học', '100% mô-đun BDTX / lượt mượn', 'Hoàn thành đúng hạn, sử dụng hiệu quả phòng bộ môn/TBDH', 'Theo KH năm/quý', 'Chứng nhận BDTX, sổ mượn TBDH', 3),
  mkTask('T5', 'GV5.01', 'Ứng dụng CNTT, AI và phần mềm dạy học tương tác trong thiết kế bài giảng & đánh giá', '≥ 02 bài giảng/sản phẩm số', 'Sinh động, trực quan, nâng cao hiệu quả tiếp thu của HS', 'Trong quý', 'Bài giảng điện tử, sản phẩm ứng dụng AI', 3),
  mkTask('T5', 'GV5.02', 'Xây dựng, chia sẻ học liệu số, ngân hàng câu hỏi dùng chung của tổ chuyên môn', '≥ 01 bộ học liệu số/quý', 'Đúng chuẩn định dạng, đồng nghiệp khai thác hiệu quả', 'Cuối mỗi quý', 'Kho học liệu số trên Drive tổ/Trường', 2.5),
  mkTask('T5', 'GV5.03', 'Đổi mới phương pháp dạy học, viết sáng kiến kinh nghiệm hoặc giải pháp cải tiến', '≥ 01 giải pháp/chuyên đề', 'Có tính khả thi, áp dụng thực tế mang lại hiệu quả rõ', 'Theo tiến độ năm', 'Bản thảo SKKN, biên bản góp ý của tổ', 2.5),
  mkTask('T6', 'GV6.01', 'Chấp hành kỷ luật lao động, giờ giấc lên lớp, nội quy và quy tắc ứng xử văn hóa học đường', '100% ngày công & quy định', 'Không đi muộn về sớm, chuẩn mực trong giao tiếp sư phạm', 'Hằng ngày', 'Sổ chấm công, theo dõi nền nếp Trường', 2.5),
  mkTask('T6', 'GV6.02', 'Tham gia trực tuần, coi chấm thi khảo sát, tuyển sinh lớp 10 và nhiệm vụ đột xuất', '100% lượt phân công', 'Thực hiện nghiêm túc quy chế thi, đảm bảo an toàn', 'Theo lịch phân công', 'Biên bản coi chấm thi, sổ trực tuần', 2.5),
  mkTask('T6', 'GV6.03', 'Thực hiện chế độ báo cáo, thống kê, cập nhật minh chứng KPI hằng tháng đúng thời hạn', '100% báo cáo & cập nhật MC', 'Số liệu trung thực, đầy đủ minh chứng trực tuyến', 'Cuối mỗi tháng/quý', 'Dữ liệu minh chứng trên hệ thống KPI', 2),
];

const buildManagerOrSupportCatalog = (id, title, code, prefix, coreTasks) => {
  const remaining = GV_21_TASKS.slice(coreTasks.length).map((t, idx) => ({
    ...t,
    code: `${prefix}${t.axis.slice(1)}.0${idx + 1}`,
  }));
  const combined = [...coreTasks, ...remaining];
  // Chuẩn hóa tổng điểm đúng 70.00
  const sum = combined.reduce((s, x) => s + x.points, 0);
  if (Math.abs(sum - 70) > 0.001 && combined.length > 0) {
    combined[0] = { ...combined[0], points: Math.round((combined[0].points + (70 - sum)) * 100) / 100 };
  }
  return { id, title, code, tasks: combined };
};

const POSITION_CATALOGS = [
  buildManagerOrSupportCatalog('VT01_HT', 'Hiệu trưởng (VCQL 01/GD-THPT)', 'VCQL 01/GD-THPT', 'HT', [
    mkTask('T1', 'HT1.01', 'Chỉ đạo xây dựng và tổ chức thực hiện Chiến lược, Kế hoạch giáo dục năm học toàn Trường', '01 KH năm học & chỉ đạo quý', 'Đúng định hướng Sở GD&ĐT, khả thi cao', 'Đầu năm/quý', 'Kế hoạch năm học, Nghị quyết hội nghị', 10),
    mkTask('T1', 'HT1.02', 'Quản lý tổ chức bộ máy, nhân sự 84 CBGVNV, tài chính, tài sản và cơ sở vật chất 33 lớp', '100% mảng quản trị trường', 'Công khai, minh bạch, đúng quy định pháp luật', 'Thường xuyên', 'Quyết định phân công, báo cáo tài chính', 9),
    mkTask('T1', 'HT1.03', 'Giảng dạy định mức 02 tiết/tuần và trực tiếp phụ trách, thẩm định Tổ Vật lý - CN', '100% số tiết định mức', 'Bảo đảm chất lượng giảng dạy và quản lý tổ', 'Hằng tuần/quý', 'Sổ đầu bài vnEdu, hồ sơ thẩm định tổ', 6),
  ]),
  buildManagerOrSupportCatalog('VT02_PHT_CM', 'Phó Hiệu trưởng phụ trách Chuyên môn', 'VCQL 02/GD-THPT', 'PHT', [
    mkTask('T1', 'PHT1.01', 'Tham mưu xây dựng và điều hành kế hoạch dạy học, thời khóa biểu, thi khảo sát & tốt nghiệp THPT', '100% kế hoạch chuyên môn', 'Khoa học, kịp thời, nâng cao chất lượng giáo dục', 'Hằng tháng/quý', 'Kế hoạch chuyên môn, TKB, báo cáo thi', 10),
    mkTask('T1', 'PHT1.02', 'Phụ trách, kiểm tra và thẩm định hoạt động 03 Tổ chuyên môn được phân công', '03 Tổ phụ trách', 'Đánh giá khách quan, nâng cao chất lượng sinh hoạt tổ', 'Hằng tháng/quý', 'Biên bản kiểm tra, hồ sơ thẩm định tổ', 9),
    mkTask('T1', 'PHT1.03', 'Giảng dạy định mức 04 tiết/tuần theo phân công chuyên môn', '100% tiết định mức', 'Gương mẫu đổi mới phương pháp dạy học', 'Hằng tuần', 'Sổ đầu bài điện tử vnEdu, giáo án', 6),
  ]),
  buildManagerOrSupportCatalog('VT02_PHT_CS', 'Phó Hiệu trưởng phụ trách CSVC, Văn phòng & ĐG', 'VCQL 02/GD-THPT', 'PHT', [
    mkTask('T1', 'PHT1.01', 'Tham mưu quản lý cơ sở vật chất, thiết bị dạy học, chuyển đổi số và công tác hành chính', '100% hạng mục phụ trách', 'Đảm bảo đầy đủ điều kiện dạy học an toàn, hiện đại', 'Thường xuyên', 'Kế hoạch CSVC, biên bản kiểm kê', 10),
    mkTask('T1', 'PHT1.02', 'Phụ trách, kiểm tra và thẩm định 03 Tổ (Ngữ văn, Tiếng Anh, Tổ Văn phòng)', '03 Tổ phụ trách', 'Nâng cao kỷ cương hành chính và chất lượng chuyên môn', 'Hằng tháng/quý', 'Biên bản thẩm định, sổ theo dõi', 9),
    mkTask('T1', 'PHT1.03', 'Giảng dạy định mức 04 tiết/tuần theo phân công chuyên môn', '100% tiết định mức', 'Đạt chuẩn chất lượng giảng dạy bộ môn', 'Hằng tuần', 'Sổ đầu bài điện tử vnEdu, giáo án', 6),
  ]),
  buildManagerOrSupportCatalog('VT03_TTCM', 'Tổ trưởng chuyên môn (VCQL 03/GD-THPT)', 'VCQL 03/GD-THPT', 'TT', [
    mkTask('T1', 'TT1.01', 'Giảng dạy bộ môn chính khóa theo phân công chuyên môn', '100% số tiết phân công', 'Đảm bảo chất lượng dạy học, gương mẫu trong tổ', 'Hằng tuần', 'Sổ đầu bài vnEdu, lịch báo giảng', 9),
    mkTask('T1', 'TT1.02', 'Xây dựng kế hoạch giáo dục tổ, phân công chuyên môn và điều hành sinh hoạt tổ', '≥ 01 buổi SHCM/02 tuần', 'Điều hành khoa học, đoàn kết, phát huy nội lực tổ', 'Định kỳ 02 tuần', 'Kế hoạch tổ, biên bản SHCM', 9),
    mkTask('T1', 'TT1.03', 'Giao nhiệm vụ, kiểm tra minh chứng và chấm điểm KPI quý cho thành viên trong tổ', '100% thành viên tổ', 'Khách quan, công bằng, đúng tiến độ Quy chế 243', 'Cuối mỗi quý', 'BM 02, BM 03, Biên bản họp tổ', 7),
  ]),
  buildManagerOrSupportCatalog('VT04_TTVP', 'Tổ trưởng Tổ Văn phòng kiêm Kế toán', 'VCQL 03/GD-THPT', 'VP', [
    mkTask('T1', 'VP1.01', 'Thực hiện nghiệp vụ kế toán, lập dự toán, thanh quyết toán và báo cáo tài chính công khai', '100% chứng từ, báo cáo', 'Chính xác, kịp thời, đúng quy định tài chính công', 'Hằng tháng/quý', 'Sổ kế toán, báo cáo tài chính, kho bạc', 11),
    mkTask('T1', 'VP1.02', 'Điều hành Tổ Văn phòng, tổ chức sinh hoạt định kỳ và chấm điểm KPI thành viên tổ', '≥ 01 buổi/tháng & 100% TV', 'Kỷ cương, phục vụ hiệu quả hoạt động dạy học', 'Hằng tháng/quý', 'Biên bản họp tổ, BM 03, TC-03', 8),
    mkTask('T1', 'VP1.03', 'Tổng hợp kết quả xếp loại toàn Trường (BM 06, TC-05) và lưu trữ hồ sơ viên chức', '100% hồ sơ 84 CBGVNV', 'Đầy đủ, chính xác, cập nhật CSDL ngành đúng hạn', 'Cuối kỳ/năm', 'BM 06, TC-05, hồ sơ lưu trữ', 6),
  ]),
  buildManagerOrSupportCatalog('VT05_TPCM', 'Phó Tổ trưởng chuyên môn (VCQL 04/GD-THPT)', 'VCQL 04/GD-THPT', 'TP', [
    mkTask('T1', 'TP1.01', 'Giảng dạy bộ môn chính khóa theo phân công chuyên môn', '100% số tiết phân công', 'Chất lượng giảng dạy tốt, đúng tiến độ chương trình', 'Hằng tuần', 'Sổ đầu bài vnEdu, lịch báo giảng', 10),
    mkTask('T1', 'TP1.02', 'Thực hiện công tác chủ nhiệm lớp hoặc quản lý chuyên đề, đội tuyển được phân công', '100% nhiệm vụ giao', 'Duy trì nền nếp, nâng cao kết quả học tập của lớp', 'Hằng tuần/tháng', 'Sổ chủ nhiệm, sổ điểm vnEdu', 8),
    mkTask('T1', 'TP1.03', 'Phối hợp Tổ trưởng quản lý hồ sơ chuyên môn, kiểm tra tiến độ và rà soát minh chứng tổ', '100% phần việc phối hợp', 'Hỗ trợ hiệu quả công tác điều hành tổ chuyên môn', 'Hằng tháng/quý', 'Biên bản kiểm tra hồ sơ, SHCM', 7),
  ]),
  { id: 'VT06_GV', title: 'Giáo viên THPT (CMNV 01/GD-THPT)', code: 'CMNV 01/GD-THPT', tasks: GV_21_TASKS },
  buildManagerOrSupportCatalog('VT07_BI_THU', 'Giáo viên kiêm Bí thư Đoàn trường', 'CMNV 01/GD-THPT', 'DTN', [
    mkTask('T1', 'DTN1.01', 'Giảng dạy bộ môn chính khóa theo phân công chuyên môn', '100% số tiết phân công', 'Đảm bảo chất lượng dạy học đúng chương trình', 'Hằng tuần', 'Sổ đầu bài vnEdu, giáo án', 9),
    mkTask('T1', 'DTN1.02', 'Lãnh đạo công tác Đoàn và phong trào thanh niên, giáo dục nền nếp 33 chi đoàn', '100% kế hoạch Đoàn', 'Sôi nổi, thiết thực, duy trì kỷ cương nề nếp HS', 'Hằng tuần/tháng', 'Sổ cờ đỏ, kế hoạch & báo cáo Đoàn', 10),
    mkTask('T1', 'DTN1.03', 'Tổ chức hoạt động ngoại khóa, tình nguyện, văn nghệ, thể thao và phát triển đoàn viên', 'Đầy đủ sự kiện theo quý', 'An toàn, lan tỏa giá trị tích cực trong học sinh', 'Theo lịch năm học', 'Kế hoạch, hình ảnh, quyết định kết nạp', 6),
  ]),
  buildManagerOrSupportCatalog('VT08_PBT_DOAN', 'Giáo viên kiêm Phó Bí thư Đoàn trường', 'CMNV 01/GD-THPT', 'PBT', [
    mkTask('T1', 'PBT1.01', 'Giảng dạy bộ môn chính khóa theo phân công chuyên môn', '100% số tiết phân công', 'Đảm bảo chất lượng và tiến độ giảng dạy', 'Hằng tuần', 'Sổ đầu bài vnEdu, giáo án', 10),
    mkTask('T1', 'PBT1.02', 'Phối hợp điều hành công tác thi đua cờ đỏ, theo dõi nền nếp và phong trào 33 chi đoàn', '100% tuần học trong quý', 'Tổng hợp điểm thi đua lớp công bằng, kịp thời', 'Hằng tuần', 'Bảng tổng hợp thi đua tuần/tháng', 9),
    mkTask('T1', 'PBT1.03', 'Tổ chức các hoạt động trải nghiệm, CLB thanh niên và truyền thông học đường', 'Đầy đủ lượt hoạt động', 'Hiệu quả, thu hút đông đảo đoàn viên tham gia', 'Theo KH quý', 'Minh chứng hoạt động, bài đăng truyền thông', 6),
  ]),
  buildManagerOrSupportCatalog('VT09_CNTT', 'Phó TTCM Tin học kiêm CNTT & Chuyển đổi số', 'VCQL 04/GD-THPT', 'CNTT', [
    mkTask('T1', 'CNTT1.01', 'Giảng dạy môn Tin học và ôn luyện theo phân công chuyên môn', '100% số tiết phân công', 'Phát triển năng lực số cho HS, đúng tiến độ', 'Hằng tuần', 'Sổ đầu bài vnEdu, giáo án', 9),
    mkTask('T1', 'CNTT1.02', 'Quản trị hạ tầng CNTT, mạng nội bộ, phần mềm vnEdu, CSDL ngành & hệ thống KPI Trường', '100% hệ thống vận hành ổn định', 'Hỗ trợ kỹ thuật kịp thời, đảm bảo an toàn dữ liệu', 'Thường xuyên', 'Nhật ký kỹ thuật, báo cáo CĐS', 10),
    mkTask('T1', 'CNTT1.03', 'Phối hợp điều hành Tổ Toán - Tin và tập huấn ứng dụng CNTT, AI cho CBGVNV', '≥ 01 chuyên đề/học kỳ', 'Thiết thực, nâng cao năng lực số toàn Trường', 'Theo KH năm học', 'Tài liệu tập huấn, biên bản SHCM', 6),
  ]),
  buildManagerOrSupportCatalog('VT10_TU_VAN_HS', 'Giáo viên kiêm Tư vấn tâm lý học sinh', 'CMNV 01/GD-THPT', 'TVHS', [
    mkTask('T1', 'TVHS1.01', 'Giảng dạy bộ môn chính khóa theo phân công chuyên môn', '100% số tiết phân công', 'Đảm bảo chất lượng dạy học và đánh giá HS', 'Hằng tuần', 'Sổ đầu bài vnEdu, sổ điểm', 10),
    mkTask('T1', 'TVHS1.02', 'Thực hiện công tác chủ nhiệm lớp / quản lý học sinh theo phân công', '100% nhiệm vụ lớp', 'Theo sát diễn biến tâm lý và học tập của HS', 'Hằng tuần', 'Sổ chủ nhiệm, biên bản CMHS', 7),
    mkTask('T1', 'TVHS1.03', 'Tổ chức tư vấn tâm lý học đường, hỗ trợ HS có khó khăn tâm lý và giáo dục kỹ năng sống', '100% trường hợp tiếp nhận', 'Bảo mật, chuyên nghiệp, phối hợp gia đình hiệu quả', 'Thường xuyên', 'Sổ nhật ký tư vấn (bảo mật), chuyên đề', 8),
  ]),
  buildManagerOrSupportCatalog('VT11_GIAO_VU', 'Giáo viên kiêm Giáo vụ học sinh', 'CMNV 01/GD-THPT', 'GVU', [
    mkTask('T1', 'GVU1.01', 'Giảng dạy bộ môn Tin học theo phân công chuyên môn', '100% số tiết phân công', 'Đảm bảo chất lượng và tiến độ bài dạy', 'Hằng tuần', 'Sổ đầu bài vnEdu, giáo án', 10),
    mkTask('T1', 'GVU1.02', 'Quản lý hồ sơ học sinh, học bạ điện tử, chuyển trường, xác nhận học tập và thống kê sĩ số', '100% hồ sơ 1.448 HS', 'Chính xác tuyệt đối, giải quyết đúng quy trình', 'Thường xuyên', 'Sổ đăng bộ, hồ sơ học bạ, vnEdu', 9),
    mkTask('T1', 'GVU1.03', 'Phối hợp tổ chức các kỳ kiểm tra chung, thi khảo sát, tốt nghiệp THPT và tuyển sinh lớp 10', '100% kỳ thi trong quý', 'Danh sách phòng thi, biểu mẫu đầy đủ không sai sót', 'Theo lịch thi', 'Hồ sơ kỳ thi, danh sách phòng thi', 6),
  ]),
  buildManagerOrSupportCatalog('VT12_THU_VIEN', 'Nhân viên Thư viện (VCHT07/GD-THPT)', 'VCHT07/GD-THPT', 'TV', [
    mkTask('T1', 'TV1.01', 'Tổ chức phục vụ bạn đọc (giáo viên, học sinh), quản lý mượn trả sách giáo khoa, sách tham khảo', '100% ngày làm việc/quý', 'Phục vụ tận tình, sổ mượn trả rõ ràng, đúng giờ', 'Hằng ngày', 'Sổ mượn trả sách, thống kê lượt bạn đọc', 10),
    mkTask('T1', 'TV1.02', 'Xử lý kỹ thuật nghiệp vụ thư viện, biên mục, bảo quản kho sách và kiểm kê tài sản thư viện', '100% đầu sách nhập mới', 'Phân loại khoa học, không thất thoát tài liệu', 'Hằng tháng/quý', 'Sổ đăng ký tổng quát, biên bản kiểm kê', 8),
    mkTask('T1', 'TV1.03', 'Xây dựng thư viện số, giới thiệu sách mới và tổ chức phong trào phát triển văn hóa đọc', '≥ 01 hoạt động/quý', 'Thu hút đông đảo học sinh, đạt chuẩn thư viện', 'Theo KH quý', 'Danh mục sách mới, ảnh hoạt động đọc', 7),
  ]),
  buildManagerOrSupportCatalog('VT13_THIET_BI', 'Nhân viên Thiết bị, Thí nghiệm (VCHT04/GD-THPT)', 'VCHT04/GD-THPT', 'TB', [
    mkTask('T1', 'TB1.01', 'Chuẩn bị, bàn giao thiết bị dạy học, hóa chất, dụng cụ thực hành cho các tiết học thí nghiệm', '100% phiếu báo mượn', 'Đầy đủ, đúng giờ, đảm bảo an toàn thí nghiệm', 'Hằng ngày', 'Sổ đăng ký & mượn trả thiết bị dạy học', 10),
    mkTask('T1', 'TB1.02', 'Quản lý, bảo dưỡng, vệ sinh phòng học bộ môn, sắp xếp thiết bị khoa học và kiểm kê định kỳ', '100% phòng bộ môn', 'Thiết bị luôn sẵn sàng sử dụng, không thất thoát', 'Hằng tuần/quý', 'Sổ theo dõi tài sản, biên bản kiểm kê', 9),
    mkTask('T1', 'TB1.03', 'Đề xuất mua sắm, bổ sung, sửa chữa thiết bị hư hỏng và lập danh mục thiết bị tối thiểu', 'Đầy đủ tờ trình theo kỳ', 'Sát nhu cầu thực tế các tổ chuyên môn', 'Đầu kỳ/quý', 'Tờ trình đề xuất, sổ theo dõi bảo trì', 6),
  ]),
  buildManagerOrSupportCatalog('VT14_Y_TE', 'Nhân viên Y tế trường học (VCHT06/GD-THPT)', 'VCHT06/GD-THPT', 'YT', [
    mkTask('T1', 'YT1.01', 'Trực phòng y tế, sơ cấp cứu ban đầu, chăm sóc sức khỏe cho học sinh và CBGVNV hằng ngày', '100% ca trực & ca xử lý', 'Kịp thời, đúng phác đồ, đảm bảo an toàn tính mạng', 'Hằng ngày', 'Sổ theo dõi khám sơ cứu, tủ thuốc y tế', 10),
    mkTask('T1', 'YT1.02', 'Triển khai công tác BHYT học sinh, khám sức khỏe định kỳ và phòng chống dịch bệnh học đường', '100% HS tham gia BHYT', 'Hồ sơ BHYT chuẩn xác, tuyên truyền phòng dịch kịp thời', 'Theo KH năm/quý', 'Danh sách BHYT, báo cáo y tế trường học', 9),
    mkTask('T1', 'YT1.03', 'Kiểm tra vệ sinh môi trường, an toàn thực phẩm, nguồn nước uống và báo cáo y tế định kỳ', '≥ 01 lần/tuần', 'Giữ môi trường học đường xanh, sạch, an toàn', 'Hằng tuần/tháng', 'Sổ kiểm tra vệ sinh, báo cáo định kỳ', 6),
  ]),
  buildManagerOrSupportCatalog('VT15_VAN_THU', 'Nhân viên Văn thư - Thủ quỹ (VCHT14/GD-THPT)', 'VCHT14/GD-THPT', 'VT', [
    mkTask('T1', 'VT1.01', 'Tiếp nhận, đăng ký, chuyển giao văn bản đến; kiểm tra thể thức, phát hành văn bản đi & quản lý dấu', '100% văn bản đi/đến', 'Nhanh chóng, đúng thể thức NĐ 30, bảo mật con dấu', 'Hằng ngày', 'Hệ thống iOffice, sổ văn bản đi/đến', 10),
    mkTask('T1', 'VT1.02', 'Thực hiện nghiệp vụ thủ quỹ: thu, chi tiền mặt theo phiếu, quản lý quỹ và đối chiếu kế toán', '100% chứng từ thu/chi', 'Chính xác tuyệt đối, không chênh lệch sổ quỹ', 'Hằng tháng', 'Sổ quỹ tiền mặt, biên bản kiểm kê quỹ', 9),
    mkTask('T1', 'VT1.03', 'Lập danh mục, thu nhận, sắp xếp và bảo quản hồ sơ lưu trữ cơ quan theo quy định', '100% hồ sơ lưu trữ', 'Khoa học, dễ tra cứu phục vụ thanh tra, kiểm tra', 'Theo quý/năm', 'Mục lục hồ sơ lưu trữ, tủ hồ sơ', 6),
  ]),
  buildManagerOrSupportCatalog('VT16_HDLD', 'Nhân viên Bảo vệ / Phục vụ (HĐLĐ)', 'HĐLĐ', 'HD', [
    mkTask('T1', 'HD1.01', 'Trực bảo vệ 24/24h hoặc phục vụ hội họp, tổng vệ sinh trường lớp theo phân công', '100% ca trực/ngày công', 'Đảm bảo tuyệt đối an ninh trật tự, PCCC hoặc vệ sinh sạch sẽ', 'Hằng ngày', 'Sổ giao ca trực, kiểm tra thực tế', 11),
    mkTask('T1', 'HD1.02', 'Kiểm soát người/phương tiện ra vào cổng, đóng mở phòng học hoặc chuẩn bị điều kiện hội họp', '100% lượt hoạt động', 'Đúng giờ quy định, ứng xử văn minh, lịch sự', 'Hằng ngày', 'Sổ theo dõi khách, lịch hội họp', 8),
    mkTask('T1', 'HD1.03', 'Phát hiện, báo cáo kịp thời các sự cố điện nước, cơ sở vật chất, an toàn trường học', '100% sự cố phát sinh', 'Xử lý ban đầu an toàn, báo cáo ngay Tổ VP/BGH', 'Ngay khi phát sinh', 'Sổ ghi nhận sự việc, bàn giao', 6),
  ]),
];

// ============================================================================
// 5. DANH SÁCH CHUẨN 84 CBGVNV TRƯỜNG THPT NAM TRỰC (QĐ 158 & PHỤ LỤC VII)
// ============================================================================
const INITIAL_STAFF_LIST = [
  // HIỆU TRƯỞNG (1)
  { id: 101, name: 'Đào Văn Duẩn', role: 'Hiệu trưởng', code: 'VCQL 01/GD-THPT', dept: 'VAT_LY_CN', group: 0, catalogId: 'VT01_HT', isPrincipal: true, isParty: true, teachingLoad: 'Quản lý toàn Trường + Dạy Vật lý (2t)', specialTask: 'Chỉ đạo chung toàn Trường; trực tiếp phụ trách Tổ Vật lý - CN' },

  // TỔ TOÁN - TIN (13)
  { id: 1, name: 'Đỗ Hải Thu', role: 'Tổ trưởng CM Toán - Tin', code: 'VCQL 03/GD-THPT', dept: 'TOAN_TIN', group: 1, catalogId: 'VT03_TTCM', isHead: true, isParty: true, teachingLoad: 'Toán 10A6, 12A7, 12A10; 11A5 (HKI) (14t) + TTCM (3t) = 17t', specialTask: 'Tổ trưởng CM Toán - Tin; Ôn thi tốt nghiệp 12A7, 12A10' },
  { id: 2, name: 'Bùi Thị Thủy', role: 'Phó Tổ trưởng CM Toán - Tin', code: 'VCQL 04/GD-THPT', dept: 'TOAN_TIN', group: 1, catalogId: 'VT05_TPCM', isDeputy: true, isParty: true, homeroom: '10A1', teachingLoad: 'Toán 10A1, 11A1, 11A2 (12t) + GVCN 10A1 (4t) + TPCM (1t) = 17t', specialTask: 'Phó TTCM Toán - Tin; GVCN lớp 10A1' },
  { id: 3, name: 'Hoàng Quốc Việt', role: 'Phó TTCM Tin học (CNTT & CĐS)', code: 'VCQL 04/GD-THPT', dept: 'TOAN_TIN', group: 1, catalogId: 'VT09_CNTT', isDeputy: true, isParty: true, teachingLoad: 'Tin học các lớp (12t) + TPCM (1t) + CNTT & CĐS (4t) = 17t', specialTask: 'Phó TTCM; Duy nhất kiêm nhiệm CNTT, Chuyển đổi số & HSG Tin học' },
  { id: 4, name: 'Đặng Quang Bốn', role: 'Giáo viên Tin học (kiêm Giáo vụ)', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT11_GIAO_VU', isParty: false, teachingLoad: 'Tin học các lớp (14t) + Giáo vụ (3t) = 17t', specialTask: 'Giảng dạy Tin học & kiêm nhiệm công tác Giáo vụ học sinh' },
  { id: 5, name: 'Vũ Đức Đoàn', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: true, teachingLoad: 'Toán 10A8, 10A9, 11A4, 11A7 (16t)', specialTask: 'Giảng dạy Toán khối 10, 11; phụ đạo HS yếu kém' },
  { id: 6, name: 'Đoàn Thị Hậu', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: false, teachingLoad: 'Toán 11A3, 11A9, 12A4, 12A5 (16t)', specialTask: 'Giảng dạy Toán & Ôn thi tốt nghiệp THPT 12A4, 12A5' },
  { id: 7, name: 'Tô Thị Huệ', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A2', teachingLoad: 'Toán 10A2, 12A2, 12A8 (12t) + GVCN 12A2 (4t) = 16t', specialTask: 'GVCN lớp 12A2; Ôn thi tốt nghiệp THPT 12A2, 12A8' },
  { id: 8, name: 'Đàm Thuý Vinh', role: 'Giáo viên Tin học', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A3', teachingLoad: 'Tin học các lớp (13t) + GVCN 10A3 (4t) = 17t', specialTask: 'GVCN lớp 10A3; Giảng dạy Tin học & STEM' },
  { id: 9, name: 'Trần Thị Minh Ngọc', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: true, teachingLoad: 'Toán 11A10, 12A1, 12A3 (12t) + Bồi dưỡng HSG (2t) = 14t', specialTask: 'Bồi dưỡng đội tuyển HSG Toán cấp Tỉnh & Ôn thi TN 12A1, 12A3' },
  { id: 10, name: 'Cao Thị Thắm', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '11A3', teachingLoad: 'Toán 10A4, 11A6, 11A8 (12t) + GVCN 11A3 (4t) = 16t', specialTask: 'GVCN lớp 11A3; Giảng dạy Toán khối 10, 11' },
  { id: 11, name: 'Nguyễn Thị Ngọc', role: 'Giáo viên Tin học', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: false, teachingLoad: 'Tin học các lớp khối 10, 11, 12 (17t)', specialTask: 'Giảng dạy Tin học & hỗ trợ học liệu số của tổ' },
  { id: 12, name: 'Trần Thanh Tùng', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: true, teachingLoad: 'Toán 10A3, 10A5, 10A7, 12A9 (16t)', specialTask: 'Giảng dạy Toán khối 10 & Ôn thi tốt nghiệp THPT 12A9' },
  { id: 13, name: 'Nguyễn Thị Thanh', role: 'Giáo viên Tin học', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '10A7', teachingLoad: 'Tin học các lớp (13t) + GVCN 10A7 (4t) = 17t', specialTask: 'GVCN lớp 10A7; Giảng dạy Tin học' },

  // TỔ NGỮ VĂN (12)
  { id: 20, name: 'Trần Thị Thìn', role: 'Tổ trưởng CM Ngữ văn', code: 'VCQL 03/GD-THPT', dept: 'NGU_VAN', group: 1, catalogId: 'VT03_TTCM', isHead: true, isParty: true, teachingLoad: 'Ngữ văn 12A1, 12A4, 12A7 (12t) + TTCM (3t) + HSG (2t) = 17t', specialTask: 'Tổ trưởng CM Ngữ văn; Bồi dưỡng HSG & Ôn thi TN khối 12' },
  { id: 21, name: 'Nguyễn Thị Nhàn', role: 'Phó Hiệu trưởng', code: 'VCQL 02/GD-THPT', dept: 'NGU_VAN', group: 1, catalogId: 'VT02_PHT_CS', isVicePrincipal: true, isParty: true, teachingLoad: 'Quản lý CSVC, Văn phòng + Dạy Ngữ văn (4t)', specialTask: 'Phó Hiệu trưởng phụ trách Tổ Ngữ văn, Tiếng Anh, Văn phòng' },
  { id: 22, name: 'Mai Thu Đông', role: 'Phó Tổ trưởng CM Ngữ văn', code: 'VCQL 04/GD-THPT', dept: 'NGU_VAN', group: 1, catalogId: 'VT05_TPCM', isDeputy: true, isParty: true, homeroom: '12A6', teachingLoad: 'Ngữ văn 11A2, 12A6, 12A10 (12t) + GVCN 12A6 (4t) + TPCM (1t) = 17t', specialTask: 'Phó TTCM Ngữ văn; GVCN 12A6; Ôn thi TN THPT' },
  { id: 23, name: 'Vũ Thị Hiền', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '10A8', teachingLoad: 'Ngữ văn 10A8, 10A9, 11A7 (12t) + GVCN 10A8 (4t) = 16t', specialTask: 'GVCN lớp 10A8; Giảng dạy Ngữ văn & CLB Văn học' },
  { id: 24, name: 'Nguyễn Thị Hoa', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A10', teachingLoad: 'Ngữ văn 10A1, 11A10, 12A2 (12t) + GVCN 11A10 (4t) = 16t', specialTask: 'GVCN lớp 11A10; Ôn thi tốt nghiệp 12A2' },
  { id: 25, name: 'Vũ Thị Hoài', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A4', teachingLoad: 'Ngữ văn 11A4, 12A4, 12A8 (12t) + GVCN 12A4 (4t) = 16t', specialTask: 'GVCN lớp 12A4; Ôn thi tốt nghiệp THPT' },
  { id: 26, name: 'Lê Kiêm Huyền', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '10A10', teachingLoad: 'Ngữ văn 10A10, 10A11, 11A9 (12t) + GVCN 10A10 (4t) = 16t', specialTask: 'GVCN lớp 10A10; Giảng dạy Ngữ văn' },
  { id: 27, name: 'Trần Thị Khánh Linh', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '10A11', teachingLoad: 'Ngữ văn 10A5, 10A11, 11A1 (12t) + GVCN 10A11 (4t) = 16t', specialTask: 'GVCN lớp 10A11; Giảng dạy Ngữ văn & HĐTN' },
  { id: 28, name: 'Trần Thị Xuân Nhiệm', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: true, teachingLoad: 'Ngữ văn 11A5, 12A3, 12A5, 12A9 (16t)', specialTask: 'Ôn thi tốt nghiệp THPT các lớp 12A3, 12A5, 12A9' },
  { id: 29, name: 'Lương Thị Phương', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '11A7', teachingLoad: 'Ngữ văn 10A2, 11A6, 11A7 (12t) + GVCN 11A7 (4t) = 16t', specialTask: 'GVCN lớp 11A7; Giảng dạy Ngữ văn' },
  { id: 30, name: 'Lê Thị Ánh Tuyết', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: true, teachingLoad: 'Ngữ văn 10A3, 10A6, 11A3, 12A11 (16t)', specialTask: 'Giảng dạy Ngữ văn & Bồi dưỡng HSG Ngữ văn' },
  { id: 31, name: 'Nguyễn Thị Vân', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A7', teachingLoad: 'Ngữ văn 10A4, 11A8, 12A7 (12t) + GVCN 12A7 (4t) = 16t', specialTask: 'GVCN lớp 12A7; Ôn thi tốt nghiệp THPT' },

  // TỔ TIẾNG ANH (8)
  { id: 32, name: 'Trần Thị Hạnh', role: 'Tổ trưởng CM Tiếng Anh', code: 'VCQL 03/GD-THPT', dept: 'TIENG_ANH', group: 1, catalogId: 'VT03_TTCM', isHead: true, isParty: true, teachingLoad: 'Tiếng Anh 12A1, 12A2, 12A3, 12A5 (12t) + TTCM (3t) + HSG (2t) = 17t', specialTask: 'Tổ trưởng CM Tiếng Anh; Bồi dưỡng HSG & Ôn thi TN' },
  { id: 33, name: 'Nguyễn Ngọc Hà', role: 'Phó Tổ trưởng CM Tiếng Anh', code: 'VCQL 04/GD-THPT', dept: 'TIENG_ANH', group: 1, catalogId: 'VT05_TPCM', isDeputy: true, isParty: true, teachingLoad: 'Tiếng Anh 10A1, 11A1, 12A4, 12A6 (14t) + IELTS (2t) + TPCM (1t) = 17t', specialTask: 'Phó TTCM Tiếng Anh; Bồi dưỡng đội tuyển IELTS' },
  { id: 34, name: 'Trần Thị Hải Ly', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', dept: 'TIENG_ANH', group: 2, catalogId: 'VT06_GV', isParty: false, teachingLoad: 'Tiếng Anh 10A2, 10A3, 11A2, 11A3, 12A7 (16t)', specialTask: 'Giảng dạy Tiếng Anh & Hỗ trợ HSCM, Tuyển sinh' },
  { id: 35, name: 'Trần Thanh Mai', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', dept: 'TIENG_ANH', group: 2, catalogId: 'VT06_GV', isParty: true, teachingLoad: 'Tiếng Anh 10A4, 11A4, 12A9, 12A10 (14t) + IELTS (2t) = 16t', specialTask: 'Bồi dưỡng IELTS & Ôn thi tốt nghiệp THPT' },
  { id: 36, name: 'Trần Thị Nhung', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', dept: 'TIENG_ANH', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '11A6', teachingLoad: 'Tiếng Anh 10A5, 11A5, 11A6, 11A7 (12t) + GVCN 11A6 (4t) = 16t', specialTask: 'GVCN lớp 11A6; Giảng dạy Tiếng Anh' },
  { id: 37, name: 'Nguyễn Thị Mai Thu', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', dept: 'TIENG_ANH', group: 2, catalogId: 'VT06_GV', isParty: true, teachingLoad: 'Tiếng Anh 10A6, 10A7, 10A8, 11A8, 11A9 (16t)', specialTask: 'Giảng dạy Tiếng Anh & CLB Tiếng Anh' },
  { id: 38, name: 'Nguyễn Thị Thư', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', dept: 'TIENG_ANH', group: 2, catalogId: 'VT06_GV', isParty: false, teachingLoad: 'Tiếng Anh 10A9, 10A10, 10A11, 11A10, 11A11 (16t)', specialTask: 'Giảng dạy Tiếng Anh khối 10, 11' },
  { id: 39, name: 'Vũ Thị Thúy', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', dept: 'TIENG_ANH', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A8', teachingLoad: 'Tiếng Anh 12A8, 12A11, 11A1, 10A1 (12t) + GVCN 12A8 (4t) = 16t', specialTask: 'GVCN lớp 12A8; Ôn thi tốt nghiệp THPT' },

  // TỔ VẬT LÝ - CÔNG NGHỆ (12)
  { id: 40, name: 'Đoàn Văn Doanh', role: 'Tổ trưởng CM Vật lý - CN', code: 'VCQL 03/GD-THPT', dept: 'VAT_LY_CN', group: 1, catalogId: 'VT03_TTCM', isHead: true, isParty: true, homeroom: '10A6', teachingLoad: 'Vật lý 10A6, 12A1, 12A3 (10t) + GVCN 10A6 (4t) + TTCM (3t) = 17t', specialTask: 'Tổ trưởng CM Vật lý - CN; GVCN 10A6' },
  { id: 41, name: 'Trần Văn Toan', role: 'Phó Tổ trưởng CM Vật lý - CN', code: 'VCQL 04/GD-THPT', dept: 'VAT_LY_CN', group: 1, catalogId: 'VT05_TPCM', isDeputy: true, isParty: true, homeroom: '12A1', teachingLoad: 'Vật lý 12A1, 12A2, 11A1 (10t) + GVCN 12A1 (4t) + HSG (2t) + TPCM (1t) = 17t', specialTask: 'Phó TTCM; GVCN 12A1; Bồi dưỡng HSG Vật lý' },
  { id: 42, name: 'Nguyễn Thị Bích', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '11A4', teachingLoad: 'Vật lý 10A1, 11A4, 11A5, 12A4 (12t) + GVCN 11A4 (4t) = 16t', specialTask: 'GVCN lớp 11A4; Giảng dạy Vật lý' },
  { id: 43, name: 'Vũ Hữu Ích', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A5', teachingLoad: 'Vật lý 11A2, 12A5, 12A6 (12t) + GVCN 12A5 (4t) = 16t', specialTask: 'GVCN lớp 12A5; Ôn thi tốt nghiệp THPT' },
  { id: 44, name: 'Đoàn Thị Mơ', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: false, teachingLoad: 'Vật lý 10A2, 10A3, 11A3, 11A6, 12A7 (16t)', specialTask: 'Giảng dạy Vật lý & Hướng dẫn STEM' },
  { id: 45, name: 'Trần Thị Ngân', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A9', teachingLoad: 'Vật lý 10A4, 11A8, 11A9 (12t) + GVCN 11A9 (4t) = 16t', specialTask: 'GVCN lớp 11A9; Giảng dạy Vật lý' },
  { id: 46, name: 'Vũ Thị Minh Ngọc', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '10A5', teachingLoad: 'Vật lý 10A5, 10A7, 11A7 (12t) + GVCN 10A5 (4t) = 16t', specialTask: 'GVCN lớp 10A5; Giảng dạy Vật lý' },
  { id: 47, name: 'Đoàn Văn Ngư', role: 'GV Công nghệ (Bí thư Đoàn trường)', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT07_BI_THU', isParty: true, teachingLoad: 'Công nghệ KTCN các lớp (10t) + Bí thư Đoàn trường (7t) = 17t', specialTask: 'Bí thư Đoàn trường THPT Nam Trực; Dạy Công nghệ KTCN' },
  { id: 48, name: 'Đoàn Thị Phương', role: 'GV Công nghệ (KTCN)', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: false, teachingLoad: 'Công nghệ KTCN các lớp khối 10, 11, 12 (17t)', specialTask: 'Giảng dạy Công nghệ KTCN & Hướng dẫn KHKT' },
  { id: 49, name: 'Nguyễn Thị Phượng', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A9', teachingLoad: 'Vật lý 10A8, 12A8, 12A9 (12t) + GVCN 12A9 (4t) = 16t', specialTask: 'GVCN lớp 12A9; Ôn thi tốt nghiệp THPT' },
  { id: 50, name: 'Nguyễn Lệ Thủy', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A1', teachingLoad: 'Vật lý 11A1, 10A9, 12A10 (12t) + GVCN 11A1 (4t) = 16t', specialTask: 'GVCN lớp 11A1; Giảng dạy Vật lý' },
  { id: 51, name: 'Trần Thị Xuyến', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '12A10', teachingLoad: 'Vật lý 10A10, 12A10, 12A11 (12t) + GVCN 12A10 (4t) = 16t', specialTask: 'GVCN lớp 12A10; Ôn thi tốt nghiệp THPT' },

  // TỔ HÓA - SINH (13)
  { id: 52, name: 'Trần Thị Dừa', role: 'Tổ trưởng CM Hóa - Sinh', code: 'VCQL 03/GD-THPT', dept: 'HOA_SINH', group: 1, catalogId: 'VT03_TTCM', isHead: true, isParty: true, teachingLoad: 'Hóa học 12A1, 12A2, 12A5, 11A1 (14t) + TTCM (3t) = 17t', specialTask: 'Tổ trưởng CM Hóa - Sinh; Ôn thi TN khối 12' },
  { id: 53, name: 'Trần Văn Chiêm', role: 'Phó Tổ trưởng CM Hóa - Sinh', code: 'VCQL 04/GD-THPT', dept: 'HOA_SINH', group: 1, catalogId: 'VT05_TPCM', isDeputy: true, isParty: true, teachingLoad: 'Sinh học 10A1, 11A1, 12A1, 12A3 (14t) + HSG Sinh (2t) + TPCM (1t) = 17t', specialTask: 'Phó TTCM Hóa - Sinh; Bồi dưỡng HSG Sinh học' },
  { id: 60, name: 'Nguyễn Văn Nam', role: 'Phó Hiệu trưởng', code: 'VCQL 02/GD-THPT', dept: 'HOA_SINH', group: 1, catalogId: 'VT02_PHT_CM', isVicePrincipal: true, isParty: true, teachingLoad: 'Quản lý Chuyên môn + Dạy Hóa học (4t)', specialTask: 'Phó Hiệu trưởng phụ trách Tổ Toán - Tin, Hóa - Sinh, Tổ hợp' },
  { id: 54, name: 'Vũ Ngọc Ánh', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: false, teachingLoad: 'Hóa học 10A2, 10A3, 11A2, 11A3, 12A4 (16t)', specialTask: 'Giảng dạy Hóa học & Ôn thi tốt nghiệp' },
  { id: 55, name: 'Hoàng Văn Đoàn', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: true, teachingLoad: 'Hóa học 10A4, 10A5, 11A4, 12A6, 12A7 (16t)', specialTask: 'Giảng dạy Hóa học & KHKT cấp Tỉnh' },
  { id: 56, name: 'Trần Thị Dung', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A3', teachingLoad: 'Hóa học 10A6, 11A5, 12A3 (12t) + GVCN 12A3 (4t) = 16t', specialTask: 'GVCN lớp 12A3; Ôn thi tốt nghiệp THPT' },
  { id: 57, name: 'Triệu Thị Hảo', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '11A8', teachingLoad: 'Hóa học 10A7, 11A6, 11A8 (12t) + GVCN 11A8 (4t) = 16t', specialTask: 'GVCN lớp 11A8; Giảng dạy Hóa học' },
  { id: 58, name: 'Đặng Thị Huệ', role: 'Giáo viên Sinh học', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A4', teachingLoad: 'Sinh học 10A4, 10A5, 11A2, 12A2 (12t) + GVCN 10A4 (4t) = 16t', specialTask: 'GVCN lớp 10A4; Giảng dạy Sinh học' },
  { id: 59, name: 'Trương Thị Nga', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '11A5', teachingLoad: 'Hóa học 10A8, 11A5, 12A8 (12t) + GVCN 11A5 (4t) = 16t', specialTask: 'GVCN lớp 11A5; Hướng dẫn Khởi nghiệp học sinh' },
  { id: 61, name: 'Trần Văn Ngọc', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: true, teachingLoad: 'Hóa học 10A9, 11A7, 12A9 (14t) + HSG Hóa (2t) = 16t', specialTask: 'Bồi dưỡng đội tuyển HSG Hóa học cấp Tỉnh' },
  { id: 62, name: 'Vũ Thị Nhàn', role: 'Giáo viên Sinh học', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: false, teachingLoad: 'Sinh học 10A6, 10A7, 11A3, 11A4, 12A4 (16t)', specialTask: 'Giảng dạy Sinh học & Công nghệ NN' },
  { id: 63, name: 'Nguyễn Như Quỳnh', role: 'GV Sinh học (kiêm Tư vấn HS)', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT10_TU_VAN_HS', isParty: false, homeroom: '10A2', teachingLoad: 'Sinh học 10A2, 10A3, 11A5 (10t) + GVCN 10A2 (4t) + TVTL (2t) = 16t', specialTask: 'GVCN lớp 10A2; Tư vấn tâm lý học đường' },
  { id: 64, name: 'Trần Thị Tho', role: 'Giáo viên Sinh học', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A2', teachingLoad: 'Sinh học 11A2, 12A5, 12A6 (11t) + GVCN 11A2 (4t) + HSG (2t) = 17t', specialTask: 'GVCN lớp 11A2; Bồi dưỡng HSG Sinh học' },

  // TỔ SỬ - ĐỊA - GDKT&PL - TD - QPAN (17)
  { id: 65, name: 'Nguyễn Thị Thu Hương', role: 'Tổ trưởng CM Tổ hợp', code: 'VCQL 03/GD-THPT', dept: 'TO_HOP', group: 1, catalogId: 'VT03_TTCM', isHead: true, isParty: true, teachingLoad: 'Lịch sử 12A6, 12A7, 12A8, 12A9 (12t) + TTCM (3t) + HSG (2t) = 17t', specialTask: 'Tổ trưởng CM Tổ hợp; Bồi dưỡng HSG Lịch sử' },
  { id: 66, name: 'Trần Công Đắc', role: 'Phó Tổ trưởng CM Tổ hợp', code: 'VCQL 04/GD-THPT', dept: 'TO_HOP', group: 1, catalogId: 'VT05_TPCM', isDeputy: true, isParty: true, teachingLoad: 'GDTC - GDQPAN các lớp (15t) + TPCM (1t) + Thể thao (1t) = 17t', specialTask: 'Phó TTCM Tổ hợp; Phụ trách đội tuyển TDTT & QPAN' },
  { id: 67, name: 'Trần Quang Phụng', role: 'Giáo viên Địa lý', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: true, teachingLoad: 'Địa lý 10A7, 11A7, 12A7, 12A8 (14t) + HSG Địa (2t) = 16t', specialTask: 'Bồi dưỡng HSG Địa lý & Ôn thi tốt nghiệp' },
  { id: 68, name: 'Vũ Thị Hồng Gấm', role: 'Giáo viên GDKT&PL', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A11', teachingLoad: 'GDKT&PL các lớp (12t) + GVCN 11A11 (4t) = 16t', specialTask: 'GVCN lớp 11A11; Giảng dạy GDKT&PL' },
  { id: 69, name: 'Đoàn Văn Hiện', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: false, teachingLoad: 'GDTC - GDQPAN các lớp khối 10, 11, 12 (17t)', specialTask: 'Giảng dạy GDTC - GDQPAN & Huấn luyện HKPĐ' },
  { id: 70, name: 'Đoàn Thị Hoa', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: false, teachingLoad: 'GDTC - GDQPAN các lớp khối 10, 11, 12 (17t)', specialTask: 'Giảng dạy GDTC - GDQPAN & CLB Thể thao' },
  { id: 71, name: 'Phạm Thị Loan', role: 'Giáo viên GDKT&PL', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A11', teachingLoad: 'GDKT&PL các lớp (12t) + GVCN 12A11 (4t) = 16t', specialTask: 'GVCN lớp 12A11; Ôn thi tốt nghiệp GDKT&PL' },
  { id: 72, name: 'Lê Thị Mây', role: 'Giáo viên Lịch sử', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: false, teachingLoad: 'Lịch sử 10A1..10A6, 11A1..11A4 (16t)', specialTask: 'Giảng dạy Lịch sử & GDĐP' },
  { id: 73, name: 'Lưu Thị Nga', role: 'Giáo viên Địa lý', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A9', teachingLoad: 'Địa lý các lớp (12t) + GVCN 10A9 (4t) = 16t', specialTask: 'GVCN lớp 10A9; Giảng dạy Địa lý' },
  { id: 74, name: 'Đỗ Văn Ngợi', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: true, teachingLoad: 'GDTC - GDQPAN các lớp khối 10, 11, 12 (17t)', specialTask: 'Giảng dạy GDTC - GDQPAN & An ninh quốc phòng' },
  { id: 75, name: 'Mai Thị Thanh', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: false, teachingLoad: 'GDTC - GDQPAN các lớp khối 10, 11, 12 (17t)', specialTask: 'Giảng dạy GDTC - GDQPAN' },
  { id: 76, name: 'Trần Thị Phương Thảo', role: 'Giáo viên Lịch sử', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: false, teachingLoad: 'Lịch sử 10A7..10A11, 11A5..11A8 (16t)', specialTask: 'Giảng dạy Lịch sử & HĐTN' },
  { id: 77, name: 'Lê Thị Xuân Thu', role: 'Giáo viên Lịch sử', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: true, teachingLoad: 'Lịch sử 11A9..11A11, 12A1..12A5 (16t)', specialTask: 'Ôn thi tốt nghiệp THPT môn Lịch sử' },
  { id: 78, name: 'Trần Thị Thanh Thúy', role: 'GV GDTC (Phó Bí thư Đoàn)', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT08_PBT_DOAN', isParty: true, teachingLoad: 'GDTC - GDQPAN các lớp (12t) + Phó Bí thư Đoàn (5t) = 17t', specialTask: 'Phó Bí thư Đoàn trường; Giảng dạy GDTC' },
  { id: 79, name: 'Lê Xuân Tiến', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: false, teachingLoad: 'GDTC - GDQPAN các lớp khối 10, 11, 12 (17t)', specialTask: 'Giảng dạy GDTC - GDQPAN' },
  { id: 80, name: 'Nguyễn Thị Trang', role: 'Giáo viên Địa lý', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: false, teachingLoad: 'Địa lý các lớp khối 10, 11, 12 (16t)', specialTask: 'Giảng dạy Địa lý & Ôn thi tốt nghiệp' },
  { id: 81, name: 'Đỗ Thị Yến', role: 'Giáo viên Lịch sử', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: true, teachingLoad: 'Lịch sử 12A10, 12A11 và khối 11 (16t)', specialTask: 'Giảng dạy Lịch sử & Ôn thi tốt nghiệp' },

  // TỔ VĂN PHÒNG (8)
  { id: 92, name: 'Lê Thị Thịnh', role: 'Tổ trưởng Tổ Văn phòng (Kế toán)', code: 'VCQL 03/GD-THPT', dept: 'VAN_PHONG', group: 1, catalogId: 'VT04_TTVP', isHead: true, isParty: true, teachingLoad: 'Kế toán trưởng + Điều hành Tổ Văn phòng', specialTask: 'Tổ trưởng Tổ VP; Kế toán; Tổng hợp hồ sơ xếp loại toàn Trường' },
  { id: 93, name: 'Bùi Thu Hà', role: 'Nhân viên Thiết bị, thí nghiệm', code: 'VCHT04/GD-THPT', dept: 'VAN_PHONG', group: 3, catalogId: 'VT13_THIET_BI', isParty: false, teachingLoad: 'Quản lý Thiết bị, phòng thí nghiệm bộ môn', specialTask: 'Chuẩn bị thiết bị thí nghiệm Lý - Hóa - Sinh - CN' },
  { id: 94, name: 'Nguyễn Thị Mai', role: 'Nhân viên Văn thư - Thủ quỹ', code: 'VCHT14/GD-THPT', dept: 'VAN_PHONG', group: 3, catalogId: 'VT15_VAN_THU', isParty: true, teachingLoad: 'Văn thư, lưu trữ, quản lý con dấu & Thủ quỹ', specialTask: 'Quản lý văn bản iOffice, con dấu, sổ quỹ tiền mặt' },
  { id: 95, name: 'Vũ Thị Minh Nguyệt', role: 'Nhân viên Thư viện', code: 'VCHT07/GD-THPT', dept: 'VAN_PHONG', group: 3, catalogId: 'VT12_THU_VIEN', isParty: false, teachingLoad: 'Quản lý Thư viện & phục vụ bạn đọc toàn Trường', specialTask: 'Quản lý kho sách, thư viện số & phong trào đọc sách' },
  { id: 96, name: 'Vũ Thị Phượng', role: 'Nhân viên Y tế trường học', code: 'VCHT06/GD-THPT', dept: 'VAN_PHONG', group: 3, catalogId: 'VT14_Y_TE', isParty: false, teachingLoad: 'Chăm sóc sức khỏe học đường, BHYT & phòng dịch', specialTask: 'Trực y tế, sơ cứu, quản lý BHYT 1.448 học sinh' },
  { id: 97, name: 'Trần Văn Năm', role: 'Bảo vệ (Hợp đồng)', code: 'HĐLĐ', dept: 'VAN_PHONG', group: 4, catalogId: 'VT16_HDLD', isParty: false, teachingLoad: 'Trực bảo vệ theo ca 24/24h', specialTask: 'Bảo đảm an ninh trật tự, an toàn tài sản & PCCC' },
  { id: 98, name: 'Đặng Tất Thắng', role: 'Phục vụ (Hợp đồng)', code: 'HĐLĐ', dept: 'VAN_PHONG', group: 4, catalogId: 'VT16_HDLD', isParty: false, teachingLoad: 'Phục vụ hội họp, vệ sinh khu hành chính & sân trường', specialTask: 'Phục vụ điều kiện hội họp, nước uống & vệ sinh' },
  { id: 99, name: 'Lê Anh Vũ', role: 'Bảo vệ (Hợp đồng)', code: 'HĐLĐ', dept: 'VAN_PHONG', group: 4, catalogId: 'VT16_HDLD', isParty: false, teachingLoad: 'Trực bảo vệ theo ca 24/24h', specialTask: 'Kiểm soát cổng trường, an ninh trật tự & PCCC' },
];

// ============================================================================
// 6. CÁC HÀM TÍNH ĐIỂM KPI, XẾP LOẠI, PHÂN QUYỀN & CÁ NHÂN HÓA ĐẦU VIỆC
// ============================================================================
const round2 = (n) => Math.round((Number(n) || 0) * 100) / 100;

const fmtVN = (n) => round2(n).toFixed(2).replace('.', ',');

const parseNumVN = (val) => {
  if (val === null || val === undefined) return null;
  const cleaned = String(val).replace(/%/g, '').replace(/\s+/g, '').replace(',', '.').trim();
  if (!cleaned || isNaN(Number(cleaned))) return null;
  return Number(cleaned);
};

const calcTaskKPI = (t, mode = 'eval') => {
  const sl = Number(mode === 'self' ? t.selfSL : t.evalSL) || 0;
  const cl = Number(mode === 'self' ? t.selfCL : t.evalCL) || 0;
  const td = Number(mode === 'self' ? t.selfTD : t.evalTD) || 0;
  const kpi = round2(sl * 0.2 + cl * 0.65 + td * 0.15);
  const pts = round2(((Number(t.assignedPoints) || 0) * kpi) / 100);
  return { kpi, pts };
};

const calcQuarterTotal = (tasks, mode = 'eval') => {
  if (!Array.isArray(tasks)) return 0;
  return round2(tasks.reduce((sum, t) => sum + calcTaskKPI(t, mode).pts, 0));
};

const calcGeneralTotal = (generalScores, mode = 'eval') => {
  if (!generalScores || typeof generalScores !== 'object') return 0;
  return round2(
    GENERAL_CRITERIA_30.reduce((sum, g) => sum + (Number(generalScores[g.id]?.[mode]) || 0), 0)
  );
};

const getQuarterRankShort = (pts) => {
  const v = Number(pts) || 0;
  if (v >= 63) return 'HTXS';
  if (v >= 49) return 'HTT';
  if (v >= 35) return 'HT';
  return 'KHT';
};

const getQuarterRankFull = (pts) => {
  const v = Number(pts) || 0;
  if (v >= 63) return 'Hoàn thành xuất sắc';
  if (v >= 49) return 'Hoàn thành tốt';
  if (v >= 35) return 'Hoàn thành';
  return 'Không hoàn thành';
};

const getRankLabel = (totalYear, bYear, aScore, tasks) => {
  if (totalYear < 50) return 'Không hoàn thành NV';
  if (totalYear < 70) return 'Hoàn thành nhiệm vụ';
  if (totalYear >= 90 && aScore >= 27) {
    const list = Array.isArray(tasks) ? tasks : [];
    const exceededCount = list.filter(
      (t) => Number(t.evalCL) >= 100 || Number(t.evalTD) >= 100
    ).length;
    if (list.length === 0 || exceededCount / list.length >= 0.3) {
      return 'Hoàn thành xuất sắc NV';
    }
  }
  return 'Hoàn thành tốt nhiệm vụ';
};

const canDirectEvaluate = (actor, target) => {
  if (!actor || !target || actor.id === target.id) return false;
  if (actor.id === 'ADMIN') return true;
  if (actor.id === 101) return Boolean(target.isVicePrincipal || target.isHead);
  if (actor.isVicePrincipal) {
    const d = DEPARTMENTS.find((x) => x.id === target.dept);
    return Boolean(d && d.phtId === actor.id && target.isHead);
  }
  if (actor.isHead) {
    return (
      target.dept === actor.dept &&
      !target.isPrincipal &&
      !target.isVicePrincipal
    );
  }
  return false;
};

const canApproveStep3 = (actor, target) => {
  if (!actor || !target) return false;
  if (actor.id === 'ADMIN' || actor.id === 101) return true;
  if (actor.isVicePrincipal) {
    const d = DEPARTMENTS.find((x) => x.id === target.dept);
    return Boolean(d && d.phtId === actor.id);
  }
  return false;
};

const customizeTaskNameForStaff = (staff, task) => {
  const load = staff.teachingLoad || '';
  const special = staff.specialTask || '';
  const teachPart = load.split('+')[0].trim() || load;

  if (staff.catalogId === 'VT06_GV') {
    if (task.code === 'GV1.01') {
      return `Giảng dạy môn học chính khóa theo phân công: ${teachPart}`;
    }
    if (task.code === 'GV1.02') {
      if (/HĐTN|GDĐP/i.test(load)) {
        const extra = load
          .split('+')
          .slice(1)
          .map((s) => s.trim())
          .filter((s) => /HĐTN|GDĐP/i.test(s))
          .join(', ');
        return `Giảng dạy chương trình ${extra || 'HĐTN-HN / Giáo dục địa phương'} và chuyên đề học tập theo phân công`;
      }
      return 'Giảng dạy chuyên đề học tập lựa chọn / tăng cường ôn luyện bộ môn theo kế hoạch của tổ chuyên môn';
    }
    if (task.code === 'GV1.03') {
      if (staff.homeroom) {
        return `Thực hiện công tác Giáo viên chủ nhiệm lớp ${staff.homeroom} (quản lý sĩ số, nền nếp, hạnh kiểm, sinh hoạt lớp & phối hợp CMHS)`;
      }
      return 'Thực hiện nhiệm vụ quản lý học sinh, phối hợp công tác chủ nhiệm và giáo dục nền nếp tại các lớp giảng dạy';
    }
    if (task.code === 'GV3.03') {
      if (/HSG|IELTS|KHKT|Khởi nghiệp|CLB/i.test(special)) {
        return `Thực hiện nhiệm vụ mũi nhọn / hoạt động học sinh được giao: ${special}`;
      }
    }
  }

  if (
    (staff.catalogId === 'VT03_TTCM' ||
      staff.catalogId === 'VT05_TPCM' ||
      staff.catalogId === 'VT10_TU_VAN_HS') &&
    (task.code === 'TT1.01' || task.code === 'TP1.01' || task.code === 'TVHS1.01')
  ) {
    return `Giảng dạy bộ môn chính khóa theo phân công: ${teachPart}`;
  }

  if (
    (staff.catalogId === 'VT03_TTCM' ||
      staff.catalogId === 'VT05_TPCM' ||
      staff.catalogId === 'VT10_TU_VAN_HS') &&
    (task.code === 'TT1.02' || task.code === 'TP1.02' || task.code === 'TVHS1.02') &&
    staff.homeroom
  ) {
    return `Thực hiện công tác Giáo viên chủ nhiệm lớp ${staff.homeroom} (quản lý sĩ số, nền nếp, hạnh kiểm & phối hợp CMHS)`;
  }

  if (staff.catalogId === 'VT16_HDLD') {
    const isJanitor = /Phục vụ/i.test(staff.role);
    if (task.code === 'HD1.01') {
      return isJanitor
        ? 'Phục vụ hội họp, khánh tiết, nước uống văn phòng và tổng vệ sinh các khu vực hành chính, sân trường hằng ngày'
        : 'Trực bảo vệ 24/24h theo ca, tuần tra canh gác bảo đảm an ninh trật tự, an toàn tài sản 33 phòng học và PCCC';
    }
    if (task.code === 'HD1.02') {
      return isJanitor
        ? 'Mở cửa, kiểm tra vệ sinh phòng họp, hội trường, khu vệ sinh và chuẩn bị điều kiện phục vụ các hoạt động của Trường'
        : 'Kiểm soát chặt chẽ khách và phương tiện ra vào cổng trường; đóng mở cổng và các dãy phòng học đúng giờ quy định';
    }
  }

  return task.name;
};

const buildDefaultTasksForStaff = (staff) => {
  // Bảo đảm tuyệt đối cô Vũ Thị Minh Nguyệt dùng danh mục Thư viện (13 đầu việc) & đ/c Hoàng Quốc Việt dùng CNTT (13 đầu việc)
  let catalogId = staff.catalogId;
  if (staff.id === 95) catalogId = 'VT12_THU_VIEN';
  if (staff.id === 93) catalogId = 'VT13_THIET_BI';
  if (staff.id === 3) catalogId = 'VT09_CNTT';

  const cat =
    POSITION_CATALOGS.find((c) => c.id === catalogId) ||
    POSITION_CATALOGS.find((c) => c.id === 'VT06_GV');

  return cat.tasks.map((t, idx) => ({
    id: `${staff.id}_${t.code}_${idx}`,
    axis: t.axis,
    code: t.code,
    name: customizeTaskNameForStaff(staff, t),
    quantity: t.quantity,
    quality: t.quality,
    deadline: t.deadline,
    evidence: t.evidence,
    assignedPoints: t.points,
    selfSL: 0,
    selfCL: 0,
    selfTD: 0,
    evalSL: 0,
    evalCL: 0,
    evalTD: 0,
    evidenceNote: '',
    evidenceFiles: [],
  }));
};

const createDefaultOrgEval = (deptObj) => {
  const scores = {};
  ORG_CRITERIA_25.forEach((c) => {
    scores[c.id] = { selfLevel: 0, evalLevel: 0, evidenceCode: '' };
  });
  const taskTrack = {};
  const list = deptObj.id === 'VAN_PHONG' ? ORG_TASKS_VP : ORG_TASKS_CM;
  list.forEach((t) => {
    taskTrack[t.code] = {
      resultText: '',
      completionPct: 0,
      onTime: true,
      exceeded: false,
      level: 0,
      evidenceCode: '',
    };
  });
  return {
    deptId: deptObj.id,
    scores,
    taskTrack,
    condAllOnTime: false,
    cond30Exceeded: false,
    condFixedIssues: false,
    strengths: '',
    weaknesses: '',
    phtComment: '',
    orgSigned: null,
    phtSigned: null,
    htApproved: null,
  };
};

const createInitialData = () => {
  const staffMap = {};
  INITIAL_STAFF_LIST.forEach((s) => {
    const generalScores = {};
    GENERAL_CRITERIA_30.forEach((g) => {
      generalScores[g.id] = { self: 0, eval: 0 };
    });
    staffMap[s.id] = {
      ...s,
      password: '',
      generalScores,
      quarters: {
        Q1: {
          tasks: buildDefaultTasksForStaff(s),
          approvals: { step1: null, step2: null, step3: null, step4: null },
        },
        Q2: {
          tasks: buildDefaultTasksForStaff(s),
          approvals: { step1: null, step2: null, step3: null, step4: null },
        },
        Q3: {
          tasks: buildDefaultTasksForStaff(s),
          approvals: { step1: null, step2: null, step3: null, step4: null },
        },
      },
    };
  });

  const orgEvaluations = {};
  DEPARTMENTS.forEach((d) => {
    orgEvaluations[d.id] = createDefaultOrgEval(d);
  });

  return {
    cloudUrl: DEFAULT_CLOUD_URL,
    driveRootFolderId: '',
    schoolExcellent25: false,
    staff: staffMap,
    orgEvaluations,
    backups: {
      Q1: null,
      Q2: null,
      Q3: null,
      YEAR: null,
    },
    auditLogs: [
      {
        id: 'log_init_1',
        time: new Date().toLocaleString('vi-VN'),
        isoDate: new Date().toISOString().slice(0, 10),
        userId: 'ADMIN',
        userName: 'Quản trị hệ thống (Admin)',
        dept: 'TOAN_TRUONG',
        action: 'Khởi tạo dữ liệu gốc 84 CBGVNV & 17 Danh mục VTVL chi tiết (12-13 đầu việc/vị trí)',
      },
    ],
  };
};

const normalizeAppData = (raw) => {
  const base = createInitialData();
  if (!raw || typeof raw !== 'object') return base;

  const mergedStaff = { ...base.staff };
  if (raw.staff && typeof raw.staff === 'object') {
    INITIAL_STAFF_LIST.forEach((s) => {
      const saved = raw.staff[s.id];
      if (!saved) return;
      // Nâng cấp tự động nếu danh sách đầu việc cũ chưa đủ mức chi tiết (GV 21 đầu việc, vị trí khác 16-20 đầu việc) hoặc sai mã vị trí
      const needUpgradeTasks = (qTasks) => {
        if (!Array.isArray(qTasks) || qTasks.length < 16) return true;
        if (s.catalogId === 'VT06_GV' && qTasks.length < 21) return true;
        if (s.id === 95 && qTasks.some((t) => String(t.code).startsWith('GV1'))) return true;
        if (s.id === 93 && qTasks.some((t) => String(t.code).startsWith('GV1'))) return true;
        if ([8, 11, 13].includes(s.id) && qTasks.some((t) => String(t.code).startsWith('CNTT')))
          return true;
        return false;
      };

      const mergeQuarterTasks = (qTasks) => {
        const freshTasks = buildDefaultTasksForStaff(s);
        if (!needUpgradeTasks(qTasks)) return qTasks;
        if (!Array.isArray(qTasks) || qTasks.length === 0) return freshTasks;
        // Giữ lại điểm và minh chứng cũ theo mã hoặc trục nếu trước đó người dùng đã nhập
        return freshTasks.map((ft) => {
          const oldMatch =
            qTasks.find((ot) => ot.code === ft.code) ||
            qTasks.find((ot) => ot.axis === ft.axis && (ot.selfSL > 0 || ot.evalSL > 0 || ot.evidenceNote));
          if (!oldMatch) return ft;
          return {
            ...ft,
            selfSL: Number(oldMatch.selfSL) || 0,
            selfCL: Number(oldMatch.selfCL) || 0,
            selfTD: Number(oldMatch.selfTD) || 0,
            evalSL: Number(oldMatch.evalSL) || 0,
            evalCL: Number(oldMatch.evalCL) || 0,
            evalTD: Number(oldMatch.evalTD) || 0,
            evidenceNote: oldMatch.evidenceNote || '',
            evidenceFiles: Array.isArray(oldMatch.evidenceFiles) ? oldMatch.evidenceFiles : [],
          };
        });
      };

      const quarters = {};
      ['Q1', 'Q2', 'Q3'].forEach((qk) => {
        const sq = saved.quarters?.[qk];
        quarters[qk] = {
          tasks: mergeQuarterTasks(sq?.tasks),
          approvals: {
            step1: sq?.approvals?.step1 || null,
            step2: sq?.approvals?.step2 || null,
            step3: sq?.approvals?.step3 || null,
            step4: sq?.approvals?.step4 || null,
          },
        };
      });

      const generalScores = { ...base.staff[s.id].generalScores };
      if (saved.generalScores && typeof saved.generalScores === 'object') {
        GENERAL_CRITERIA_30.forEach((g) => {
          if (saved.generalScores[g.id]) {
            generalScores[g.id] = {
              self: Number(saved.generalScores[g.id].self) || 0,
              eval: Number(saved.generalScores[g.id].eval) || 0,
            };
          }
        });
      }

      mergedStaff[s.id] = {
        ...base.staff[s.id],
        isParty: typeof saved.isParty === 'boolean' ? saved.isParty : base.staff[s.id].isParty,
        password: typeof saved.password === 'string' ? saved.password : '',
        generalScores,
        quarters,
      };
    });
  }

  const mergedOrgs = { ...base.orgEvaluations };
  if (raw.orgEvaluations && typeof raw.orgEvaluations === 'object') {
    DEPARTMENTS.forEach((d) => {
      if (raw.orgEvaluations[d.id]) {
        mergedOrgs[d.id] = {
          ...base.orgEvaluations[d.id],
          ...raw.orgEvaluations[d.id],
          scores: {
            ...base.orgEvaluations[d.id].scores,
            ...(raw.orgEvaluations[d.id].scores || {}),
          },
          taskTrack: {
            ...base.orgEvaluations[d.id].taskTrack,
            ...(raw.orgEvaluations[d.id].taskTrack || {}),
          },
        };
      }
    });
  }

  return {
    cloudUrl: raw.cloudUrl || DEFAULT_CLOUD_URL,
    driveRootFolderId: raw.driveRootFolderId || '',
    schoolExcellent25: Boolean(raw.schoolExcellent25),
    staff: mergedStaff,
    orgEvaluations: mergedOrgs,
    backups: {
      Q1: raw.backups?.Q1 || null,
      Q2: raw.backups?.Q2 || null,
      Q3: raw.backups?.Q3 || null,
      YEAR: raw.backups?.YEAR || null,
    },
    auditLogs: Array.isArray(raw.auditLogs) ? raw.auditLogs : base.auditLogs,
  };
};

// ============================================================================
// 7. XUẤT BIỂU MẪU WORD (.DOC) CHUẨN HÀNH CHÍNH & TÀI LIỆU HƯỚNG DẪN
// ============================================================================
const downloadWordHtml = (filename, title, bodyHtml, isLandscape = false) => {
  const pageSize = isLandscape ? '29.7cm 21cm' : '21cm 29.7cm';
  const fullHtml = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office'
          xmlns:w='urn:schemas-microsoft-com:office:word'
          xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <meta charset="utf-8" />
      <title>${title}</title>
      <style>
        @page Section1 {
          size: ${pageSize};
          margin: 1.5cm 1.5cm 1.5cm 2cm;
          mso-page-orientation: ${isLandscape ? 'landscape' : 'portrait'};
        }
        div.Section1 { page: Section1; }
        body {
          font-family: "Times New Roman", serif;
          font-size: 12pt;
          line-height: 1.3;
          color: #000;
        }
        table {
          border-collapse: collapse;
          width: 100%;
          margin-top: 6pt;
          margin-bottom: 6pt;
        }
        th, td {
          border: 1px solid #000;
          padding: 4pt 5pt;
          vertical-align: middle;
        }
        th {
          background-color: #f2f4f8;
          font-weight: bold;
          text-align: center;
        }
        .no-border td, .no-border th {
          border: none !important;
          padding: 2pt 4pt;
        }
        .center { text-align: center; }
        .right { text-align: right; }
        .bold { font-weight: bold; }
        .italic { font-style: italic; }
        h2 { font-size: 14pt; text-align: center; margin: 6pt 0 2pt 0; text-transform: uppercase; }
        h3 { font-size: 12pt; margin: 8pt 0 4pt 0; }
      </style>
    </head>
    <body>
      <div class="Section1">
        ${bodyHtml}
      </div>
    </body>
    </html>
  `;
  const blob = new Blob(['\ufeff', fullHtml], { type: 'application/msword;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

const getHeaderWordHtml = () => `
  <table class="no-border" style="margin-bottom:4pt;">
    <tr>
      <td class="center" style="width:45%; vertical-align:top;">
        SỞ GIÁO DỤC VÀ ĐÀO TẠO TỈNH NINH BÌNH<br/>
        <b><u>TRƯỜNG THPT NAM TRỰC</u></b>
      </td>
      <td class="center" style="width:55%; vertical-align:top;">
        <b>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</b><br/>
        <b><u>Độc lập - Tự do - Hạnh phúc</u></b>
      </td>
    </tr>
  </table>
`;

const downloadExcelHtml = (filename, sheetName, bodyHtml) => {
  const fullHtml = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office"
          xmlns:x="urn:schemas-microsoft-com:office:excel"
          xmlns="http://www.w3.org/TR/REC-html40">
    <head>
      <meta charset="utf-8" />
      <!--[if gte mso 9]>
      <xml>
        <x:ExcelWorkbook>
          <x:ExcelWorksheets>
            <x:ExcelWorksheet>
              <x:Name>${sheetName}</x:Name>
              <x:WorksheetOptions>
                <x:DisplayGridlines/>
              </x:WorksheetOptions>
            </x:ExcelWorksheet>
          </x:ExcelWorksheets>
        </x:ExcelWorkbook>
      </xml>
      <![endif]-->
      <style>
        body, table, td, th {
          font-family: "Times New Roman", serif;
          font-size: 11pt;
        }
        table { border-collapse: collapse; }
        th, td {
          border: 1px solid #000000;
          padding: 4px 6px;
          vertical-align: middle;
        }
        th {
          background-color: #e8eef5;
          font-weight: bold;
          text-align: center;
        }
        .no-border td, .no-border th { border: none !important; }
        .center { text-align: center; }
        .right { text-align: right; }
        .bold { font-weight: bold; }
        .num { mso-number-format: "0.00"; text-align: center; }
        .pct { mso-number-format: "0.0"; text-align: center; }
      </style>
    </head>
    <body>${bodyHtml}</body>
    </html>
  `;
  const blob = new Blob(['\ufeff', fullHtml], {
    type: 'application/vnd.ms-excel;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

const extractRowsFromDocxBuffer = async (arrayBuffer) => {
  const bytes = new Uint8Array(arrayBuffer);
  const view = new DataView(arrayBuffer);

  let eocdOffset = -1;
  const minOffset = Math.max(0, bytes.length - 65557);
  for (let i = bytes.length - 22; i >= minOffset; i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) {
    throw new Error('Không đọc được cấu trúc tệp .docx hợp lệ.');
  }

  const cdEntries = view.getUint16(eocdOffset + 10, true);
  let cdOffset = view.getUint32(eocdOffset + 16, true);
  const decoder = new TextDecoder('utf-8');
  let xmlString = '';

  for (let i = 0; i < cdEntries; i++) {
    if (view.getUint32(cdOffset, true) !== 0x02014b50) break;
    const method = view.getUint16(cdOffset + 10, true);
    const compSize = view.getUint32(cdOffset + 20, true);
    const nameLen = view.getUint16(cdOffset + 28, true);
    const extraLen = view.getUint16(cdOffset + 30, true);
    const commentLen = view.getUint16(cdOffset + 32, true);
    const localHeaderOffset = view.getUint32(cdOffset + 42, true);
    const fileName = decoder.decode(bytes.subarray(cdOffset + 46, cdOffset + 46 + nameLen));

    if (fileName === 'word/document.xml') {
      const lhNameLen = view.getUint16(localHeaderOffset + 26, true);
      const lhExtraLen = view.getUint16(localHeaderOffset + 28, true);
      const dataStart = localHeaderOffset + 30 + lhNameLen + lhExtraLen;
      const compBytes = bytes.subarray(dataStart, dataStart + compSize);

      if (method === 0) {
        xmlString = decoder.decode(compBytes);
      } else if (method === 8) {
        if (typeof DecompressionStream === 'undefined') {
          throw new Error('Trình duyệt chưa hỗ trợ giải nén .docx trực tiếp, vui lòng dùng Cách 2 (Copy-Paste bảng từ Word).');
        }
        const stream = new Blob([compBytes])
          .stream()
          .pipeThrough(new DecompressionStream('deflate-raw'));
        xmlString = await new Response(stream).text();
      } else {
        throw new Error('Định dạng nén .docx chưa được hỗ trợ.');
      }
      break;
    }
    cdOffset += 46 + nameLen + extraLen + commentLen;
  }

  if (!xmlString) {
    throw new Error('Không tìm thấy nội dung bảng trong tệp .docx.');
  }

  const xmlDoc = new DOMParser().parseFromString(xmlString, 'application/xml');
  const trNodes = Array.from(xmlDoc.getElementsByTagNameNS('*', 'tr'));
  return trNodes.map((tr) => {
    const tcNodes = Array.from(tr.getElementsByTagNameNS('*', 'tc'));
    return tcNodes.map((tc) => {
      const tNodes = Array.from(tc.getElementsByTagNameNS('*', 't'));
      return tNodes.map((t) => t.textContent || '').join('').replace(/\s+/g, ' ').trim();
    });
  });
};

const extractRowsFromHtmlString = (htmlText) => {
  const doc = new DOMParser().parseFromString(htmlText, 'text/html');
  const trNodes = Array.from(doc.querySelectorAll('tr'));
  return trNodes.map((tr) =>
    Array.from(tr.querySelectorAll('td, th')).map((cell) =>
      (cell.textContent || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim()
    )
  );
};

const extractRowsFromPlainText = (plainText) => {
  return String(plainText || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => line.split('\t').map((c) => c.trim()));
};

const extractTableRowsFromFile = async (file) => {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);

  if (bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b) {
    const rows = await extractRowsFromDocxBuffer(buffer);
    return {
      rows,
      previewText: rows.map((r) => r.join('\t')).join('\n'),
    };
  }

  if (
    bytes.length >= 4 &&
    bytes[0] === 0xd0 &&
    bytes[1] === 0xcf &&
    bytes[2] === 0x11 &&
    bytes[3] === 0xe0
  ) {
    throw new Error(
      'Tệp này đang ở định dạng Word 97-2003 nhị phân (.doc cũ). Vui lòng chọn Save As sang ".docx" trong Word, hoặc bôi đen bảng trong Word (Ctrl+C) rồi dán vào khung Cách 2 bên dưới.'
    );
  }

  const text = new TextDecoder('utf-8').decode(bytes);
  if (/<table|<tr/i.test(text)) {
    const rows = extractRowsFromHtmlString(text);
    return {
      rows,
      previewText: rows.map((r) => r.join('\t')).join('\n'),
    };
  }

  const rows = extractRowsFromPlainText(text);
  return {
    rows,
    previewText: text,
  };
};

// ============================================================================
// 8. ERROR BOUNDARY AN TOÀN
// ============================================================================
class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMsg: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, errorMsg: error?.message || 'Lỗi hiển thị giao diện' };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-lg border border-red-200 p-6 max-w-md w-full text-center space-y-4">
            <AlertCircle className="w-10 h-10 text-red-600 mx-auto" />
            <h2 className="text-lg font-extrabold text-slate-900">
              Hệ thống đang khôi phục phiên làm việc
            </h2>
            <p className="text-xs text-slate-600">{this.state.errorMsg}</p>
            <button
              type="button"
              onClick={() => {
                localStorage.removeItem(STORAGE_KEY);
                window.location.reload();
              }}
              className="px-4 py-2.5 rounded-xl bg-blue-700 text-white text-xs font-bold"
            >
              Khởi tạo lại phiên làm việc sạch
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ============================================================================
// 9. THÀNH PHẦN CHÍNH CỦA ỨNG DỤNG (MAIN APP)
// ============================================================================
function MainApp() {
  const [appData, setAppData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return normalizeAppData(JSON.parse(saved));
    } catch {
      // ignore parse error
    }
    return createInitialData();
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
    } catch {
      // ignore storage quota error
    }
  }, [appData]);

  // Trạng thái đăng nhập
  const [currentUserId, setCurrentUserId] = useState(null);
  const [loginDept, setLoginDept] = useState('BGH_ADMIN');
  const [loginStaffId, setLoginStaffId] = useState('101');
  const [loginPassword, setLoginPassword] = useState('123456');
  const [loginError, setLoginError] = useState('');

  // Điều hướng 7 Phân hệ
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedDeptFilter, setSelectedDeptFilter] = useState('ALL');
  const [selectedStaffId, setSelectedStaffId] = useState(1);
  const [selectedQuarter, setSelectedQuarter] = useState('Q1');
  const [selectedOrgId, setSelectedOrgId] = useState('TOAN_TIN');
  const [orgSubTab, setOrgSubTab] = useState('TC06');

  // Thông báo Toast, Trạng thái Lưu & Modals
  const [toast, setToast] = useState(null);
  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => {
      setToast((prev) => (prev && prev.msg === msg ? null : prev));
    }, 3800);
  };

  const [cloudLoading, setCloudLoading] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState('');

  const [evidenceModal, setEvidenceModal] = useState(null);
  const [uploadingDrive, setUploadingDrive] = useState(false);
  const [bm03ImportModal, setBm03ImportModal] = useState(false);
  const [bm03PasteText, setBm03PasteText] = useState('');
  const [bm03ParsedRows, setBm03ParsedRows] = useState([]);
  const [bm03ImportSource, setBm03ImportSource] = useState('auto');
  const [bm03ImportError, setBm03ImportError] = useState('');
  const [bm03FileName, setBm03FileName] = useState('');
  const [bm03PreviewRows, setBm03PreviewRows] = useState([]);

  const [bm07ImportModal, setBm07ImportModal] = useState(false);
  const [bm07PasteText, setBm07PasteText] = useState('');
  const [bm07ImportError, setBm07ImportError] = useState('');
  const [bm07PreviewRows, setBm07PreviewRows] = useState([]);

  const [tc06ImportModal, setTc06ImportModal] = useState(false);
  const [tc06PasteText, setTc06PasteText] = useState('');
  const [tc06ImportError, setTc06ImportError] = useState('');
  const [tc06PreviewRows, setTc06PreviewRows] = useState([]);

  const [changePwModal, setChangePwModal] = useState(false);
  const [pwForm, setPwForm] = useState({ oldPw: '', newPw: '', confirmPw: '' });

  // Bộ lọc & Quản trị hồ sơ (Phân hệ 6)
  const [resetTargetDept, setResetTargetDept] = useState('ALL');
  const [resetTargetStaffId, setResetTargetStaffId] = useState(1);
  const [resetCustomPw, setResetCustomPw] = useState('');
  const [backupNoteInput, setBackupNoteInput] = useState('');
  const [confirmRestoreModal, setConfirmRestoreModal] = useState(null);
  const [staffFilterDept, setStaffFilterDept] = useState('ALL');
  const [staffFilterGroup, setStaffFilterGroup] = useState('ALL');
  const [staffFilterParty, setStaffFilterParty] = useState('ALL');
  const [staffFilterPw, setStaffFilterPw] = useState('ALL');
  const [staffSearch, setStaffSearch] = useState('');

  // Bộ lọc Nhật ký người dùng Admin (Phân hệ 7)
  const [logDeptFilter, setLogDeptFilter] = useState('ALL');
  const [logUserFilter, setLogUserFilter] = useState('ALL');
  const [logDateFrom, setLogDateFrom] = useState('');
  const [logDateTo, setLogDateTo] = useState('');
  const [logKeyword, setLogKeyword] = useState('');

  const allStaffArray = useMemo(() => {
    return INITIAL_STAFF_LIST.map((base) => appData.staff[base.id] || base);
  }, [appData.staff]);

  const currentUser = useMemo(() => {
    if (!currentUserId) return null;
    if (currentUserId === 'ADMIN') {
      return {
        id: 'ADMIN',
        name: 'Quản trị hệ thống (Admin)',
        role: 'Quản trị kỹ thuật & CSDL Cloud',
        dept: 'TOAN_TRUONG',
      };
    }
    return appData.staff[currentUserId] || null;
  }, [currentUserId, appData.staff]);

  // Phân quyền phạm vi hiển thị dữ liệu theo vai trò người đăng nhập
  const isGlobalViewer = useMemo(() => {
    if (!currentUser) return false;
    return currentUser.id === 'ADMIN' || currentUser.id === 101;
  }, [currentUser]);

  const visibleDepartments = useMemo(() => {
    if (!currentUser) return [];
    if (isGlobalViewer) return DEPARTMENTS;
    if (currentUser.isVicePrincipal) {
      return DEPARTMENTS.filter((d) => d.phtId === currentUser.id);
    }
    return DEPARTMENTS.filter((d) => d.id === currentUser.dept);
  }, [currentUser, isGlobalViewer]);

  const visibleStaffArray = useMemo(() => {
    if (!currentUser) return [];
    if (isGlobalViewer) return allStaffArray;
    if (currentUser.isVicePrincipal) {
      const allowedDeptIds = new Set(visibleDepartments.map((d) => d.id));
      return allStaffArray.filter(
        (s) => s.id === currentUser.id || allowedDeptIds.has(s.dept)
      );
    }
    if (currentUser.isHead) {
      return allStaffArray.filter((s) => s.dept === currentUser.dept);
    }
    return allStaffArray.filter((s) => s.id === currentUser.id);
  }, [currentUser, isGlobalViewer, allStaffArray, visibleDepartments]);

  useEffect(() => {
    if (!currentUser) return;
    if (visibleDepartments.length > 0 && !visibleDepartments.some((d) => d.id === selectedOrgId)) {
      setSelectedOrgId(visibleDepartments[0].id);
    }
    if (!isGlobalViewer) {
      if (selectedDeptFilter === 'ALL' && visibleDepartments.length === 1) {
        setSelectedDeptFilter(visibleDepartments[0].id);
      } else if (
        selectedDeptFilter !== 'ALL' &&
        !visibleDepartments.some((d) => d.id === selectedDeptFilter)
      ) {
        setSelectedDeptFilter(visibleDepartments[0]?.id || 'ALL');
      }
      if (staffFilterDept === 'ALL' && visibleDepartments.length === 1) {
        setStaffFilterDept(visibleDepartments[0].id);
      }
    }
    if (visibleStaffArray.length > 0 && !visibleStaffArray.some((s) => s.id === selectedStaffId)) {
      const selfFound = visibleStaffArray.find((s) => s.id === currentUser.id);
      setSelectedStaffId(selfFound ? selfFound.id : visibleStaffArray[0].id);
    }
  }, [currentUser, visibleDepartments, visibleStaffArray, isGlobalViewer]);

  const appendLog = (userObj, actionText) => {
    const actor = userObj || currentUser || { id: 'SYSTEM', name: 'Hệ thống', dept: 'TOAN_TRUONG' };
    const now = new Date();
    const newEntry = {
      id: `log_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      time: now.toLocaleString('vi-VN'),
      isoDate: now.toISOString().slice(0, 10),
      userId: String(actor.id),
      userName: actor.name,
      dept: actor.dept || 'TOAN_TRUONG',
      action: actionText,
    };
    setAppData((prev) => ({
      ...prev,
      auditLogs: [newEntry, ...(prev.auditLogs || [])].slice(0, 500),
    }));
  };

  // ==========================================================================
  // ĐỒNG BỘ GOOGLE SHEETS CLOUD & LƯU DỮ LIỆU TƯỜNG MINH
  // ==========================================================================
  const handlePullFromCloud = async () => {
    if (!appData.cloudUrl || appData.cloudUrl.includes('Placeholder')) {
      showToast('Đã đồng bộ dữ liệu nội bộ Trường THPT Nam Trực.', 'info');
      return;
    }
    setCloudLoading(true);
    try {
      const res = await fetch(`${appData.cloudUrl}?action=load&t=${Date.now()}`);
      const json = await res.json();
      if (json && json.data) {
        setAppData(normalizeAppData(json.data));
        setIsDirty(false);
        appendLog(currentUser, 'Tải dữ liệu từ Google Sheets Cloud về máy');
        showToast('Đã tải dữ liệu mới nhất từ Google Sheets Cloud!');
      } else {
        showToast('Cloud chưa có bản lưu mới, giữ nguyên dữ liệu hiện tại.', 'info');
      }
    } catch {
      showToast('Không thể kết nối Google Sheets Cloud (kiểm tra mạng hoặc URL).', 'error');
    } finally {
      setCloudLoading(false);
    }
  };

  const handlePushToCloud = async () => {
    if (!appData.cloudUrl || appData.cloudUrl.includes('Placeholder')) {
      setIsDirty(false);
      setLastSavedAt(new Date().toLocaleTimeString('vi-VN'));
      showToast('Đã lưu dữ liệu cục bộ an toàn (hãy cấu hình URL Google Apps Script để đồng bộ trực tuyến).');
      return;
    }
    setCloudLoading(true);
    try {
      await fetch(appData.cloudUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'save', payload: appData }),
      });
      setIsDirty(false);
      setLastSavedAt(new Date().toLocaleTimeString('vi-VN'));
      appendLog(currentUser, 'Đẩy dữ liệu 84 CBGVNV & 07 Tổ lên Google Sheets Cloud');
      showToast('Đã đẩy dữ liệu lên Google Sheets Cloud thành công!');
    } catch {
      showToast('Lỗi khi đẩy dữ liệu lên Cloud.', 'error');
    } finally {
      setCloudLoading(false);
    }
  };

  const handleExplicitSave = (contextLabel, alsoPushCloud = false) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
      const nowStr = new Date().toLocaleTimeString('vi-VN');
      setLastSavedAt(nowStr);
      setIsDirty(false);
      appendLog(currentUser, `Lưu dữ liệu: ${contextLabel}`);
      if (alsoPushCloud) {
        handlePushToCloud();
      } else {
        showToast(`Đã lưu dữ liệu (${contextLabel}) thành công lúc ${nowStr}!`);
      }
    } catch {
      showToast('Không thể lưu dữ liệu vào bộ nhớ trình duyệt.', 'error');
    }
  };

  // ==========================================================================
  // SAO LƯU & PHỤC HỒI DỮ LIỆU THEO MỐC (QUÝ I, QUÝ II, QUÝ III, NĂM)
  // ==========================================================================
  const BACKUP_PERIODS = [
    { key: 'Q1', label: 'Kết thúc Quý I', sub: 'Giai đoạn 01/9 – 30/11/2026' },
    { key: 'Q2', label: 'Kết thúc Quý II', sub: 'Giai đoạn 01/12/2026 – 28/02/2027' },
    { key: 'Q3', label: 'Kết thúc Quý III', sub: 'Giai đoạn 01/3 – 31/5/2027' },
    { key: 'YEAR', label: 'Tổng kết Năm học', sub: 'Toàn bộ Quý I–III, BM 07 & 07 Tổ' },
  ];

  const handleCreatePeriodBackup = (periodKey, downloadJson = false) => {
    const pMeta = BACKUP_PERIODS.find((p) => p.key === periodKey) || BACKUP_PERIODS[0];
    const now = new Date();
    const staffClone = JSON.parse(JSON.stringify(appData.staff || {}));
    const orgClone = JSON.parse(JSON.stringify(appData.orgEvaluations || {}));

    let evaluatedCount = 0;
    let lockedCount = 0;
    Object.values(staffClone).forEach((s) => {
      if (periodKey === 'YEAR') {
        const hasAny =
          calcGeneralTotal(s.generalScores, 'eval') > 0 ||
          calcQuarterTotal(s.quarters?.Q1?.tasks, 'eval') > 0 ||
          calcQuarterTotal(s.quarters?.Q2?.tasks, 'eval') > 0 ||
          calcQuarterTotal(s.quarters?.Q3?.tasks, 'eval') > 0;
        if (hasAny) evaluatedCount++;
        if (s.quarters?.Q3?.approvals?.step4) lockedCount++;
      } else {
        const q = s.quarters?.[periodKey];
        if (q && (calcQuarterTotal(q.tasks, 'eval') > 0 || calcQuarterTotal(q.tasks, 'self') > 0)) {
          evaluatedCount++;
        }
        if (q?.approvals?.step4) lockedCount++;
      }
    });

    const snapshotObj = {
      periodKey,
      periodLabel: pMeta.label,
      createdAt: now.toLocaleString('vi-VN'),
      createdBy: currentUser?.name || 'Admin',
      note: backupNoteInput.trim() || `Chốt dữ liệu ${pMeta.label} năm học 2026 - 2027`,
      stats: {
        totalStaff: Object.keys(staffClone).length,
        evaluatedCount,
        lockedCount,
      },
      schoolExcellent25: Boolean(appData.schoolExcellent25),
      staff: staffClone,
      orgEvaluations: orgClone,
    };

    const nextAppData = {
      ...appData,
      backups: {
        ...(appData.backups || { Q1: null, Q2: null, Q3: null, YEAR: null }),
        [periodKey]: snapshotObj,
      },
    };
    setAppData(nextAppData);
    setBackupNoteInput('');
    appendLog(currentUser, `Tạo bản sao lưu dữ liệu mốc [${pMeta.label}] (${evaluatedCount}/84 hồ sơ có điểm)`);

    if (downloadJson) {
      const blob = new Blob([JSON.stringify(snapshotObj, null, 2)], {
        type: 'application/json;charset=utf-8',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Sao_luu_KPI_${periodKey}_THPT_Nam_Truc_${now.toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast(`Đã sao lưu [${pMeta.label}] và tải tệp dự phòng .JSON về máy!`);
    } else {
      showToast(`Đã tạo bản sao lưu [${pMeta.label}] thành công! Hãy bấm Đẩy lên Cloud để lưu đồng bộ.`);
    }
  };

  const handleRestorePeriodBackup = (snapshotObj, mode = 'PERIOD_ONLY') => {
    if (!snapshotObj || !snapshotObj.staff) {
      showToast('Dữ liệu bản sao lưu không hợp lệ.', 'error');
      return;
    }
    const pKey = snapshotObj.periodKey || 'YEAR';
    const pMeta = BACKUP_PERIODS.find((p) => p.key === pKey) || BACKUP_PERIODS[3];

    setAppData((prev) => {
      const nextStaff = { ...prev.staff };
      Object.keys(nextStaff).forEach((idKey) => {
        const snapSt = snapshotObj.staff[idKey];
        if (!snapSt) return;
        if (mode === 'FULL' || pKey === 'YEAR') {
          nextStaff[idKey] = {
            ...nextStaff[idKey],
            generalScores: JSON.parse(JSON.stringify(snapSt.generalScores || nextStaff[idKey].generalScores)),
            quarters: JSON.parse(JSON.stringify(snapSt.quarters || nextStaff[idKey].quarters)),
          };
        } else if (['Q1', 'Q2', 'Q3'].includes(pKey) && snapSt.quarters?.[pKey]) {
          nextStaff[idKey] = {
            ...nextStaff[idKey],
            quarters: {
              ...nextStaff[idKey].quarters,
              [pKey]: JSON.parse(JSON.stringify(snapSt.quarters[pKey])),
            },
          };
        }
      });

      const nextOrgs =
        (mode === 'FULL' || pKey === 'YEAR') && snapshotObj.orgEvaluations
          ? JSON.parse(JSON.stringify(snapshotObj.orgEvaluations))
          : prev.orgEvaluations;

      return {
        ...prev,
        schoolExcellent25:
          mode === 'FULL' || pKey === 'YEAR'
            ? Boolean(snapshotObj.schoolExcellent25)
            : prev.schoolExcellent25,
        staff: nextStaff,
        orgEvaluations: nextOrgs,
      };
    });

    setConfirmRestoreModal(null);
    setIsDirty(true);
    appendLog(
      currentUser,
      `Phục hồi dữ liệu từ bản sao lưu [${pMeta.label}] (Chế độ: ${
        mode === 'FULL' || pKey === 'YEAR' ? 'Toàn bộ hệ thống' : `Riêng dữ liệu ${pKey}`
      })`
    );
    showToast(
      `Đã phục hồi dữ liệu từ bản sao lưu [${pMeta.label}] thành công! Hãy bấm Đẩy lên Cloud để đồng bộ.`
    );
  };

  // ==========================================================================
  // TÍNH TOÁN TỔNG HỢP CUỐI NĂM & TRẦN HOÀN THÀNH XUẤT SẮC (20% / 25%)
  // ==========================================================================
  const annualSummaryList = useMemo(() => {
    const rawList = allStaffArray.map((s) => {
      const b1 = calcQuarterTotal(s.quarters?.Q1?.tasks, 'eval');
      const b2 = calcQuarterTotal(s.quarters?.Q2?.tasks, 'eval');
      const b3 = calcQuarterTotal(s.quarters?.Q3?.tasks, 'eval');
      const activeQs = [b1, b2, b3].filter((v) => v > 0);
      const bYear = activeQs.length > 0 ? round2(activeQs.reduce((a, b) => a + b, 0) / activeQs.length) : 0;
      const aScore = calcGeneralTotal(s.generalScores, 'eval');
      const totalYear = round2(aScore + bYear);
      const baseRank = getRankLabel(totalYear, bYear, aScore, s.quarters?.Q1?.tasks);
      return {
        ...s,
        b1,
        b2,
        b3,
        bYear,
        aScore,
        totalYear,
        baseRank,
        finalRank: baseRank,
      };
    });

    const divisor = appData.schoolExcellent25 ? 5 : 6;
    const quotas = { 1: 0, 2: 0, 3: 0 };
    [1, 2, 3].forEach((grp) => {
      const nCount = rawList.filter(
        (x) => x.group === grp && x.totalYear >= 70 && x.baseRank !== 'Không hoàn thành NV'
      ).length;
      quotas[grp] = Math.floor(nCount / divisor);
    });

    [1, 2, 3].forEach((grp) => {
      const candidates = rawList
        .filter((x) => x.group === grp && x.baseRank === 'Hoàn thành xuất sắc NV')
        .sort((a, b) => b.totalYear - a.totalYear || b.bYear - a.bYear);
      const maxSlots = quotas[grp];
      candidates.forEach((cand, idx) => {
        if (idx >= maxSlots) {
          const target = rawList.find((x) => x.id === cand.id);
          if (target) target.finalRank = 'Hoàn thành tốt nhiệm vụ';
        }
      });
    });

    return { list: rawList, quotas };
  }, [allStaffArray, appData.schoolExcellent25]);

  const calcOrgStats = (deptId) => {
    const deptInfo = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const orgEval = appData?.orgEvaluations?.[deptId] || createDefaultOrgEval(deptInfo);
    let selfA = 0;
    let evalA = 0;
    let selfB = 0;
    let evalB = 0;
    ORG_CRITERIA_25.forEach((c) => {
      const sc = orgEval.scores?.[c.id] || { selfLevel: 0, evalLevel: 0 };
      const sPts = round2((c.max * (Number(sc.selfLevel) || 0)) / 4);
      const ePts = round2((c.max * (Number(sc.evalLevel) || 0)) / 4);
      if (c.id.startsWith('A')) {
        selfA = round2(selfA + sPts);
        evalA = round2(evalA + ePts);
      } else {
        selfB = round2(selfB + sPts);
        evalB = round2(evalB + ePts);
      }
    });
    const selfTotal = round2(selfA + selfB);
    const evalTotal = round2(evalA + evalB);
    const refTotal = evalTotal > 0 ? evalTotal : selfTotal;
    const isEligibleHTXS =
      refTotal >= 90 &&
      orgEval.condAllOnTime &&
      orgEval.cond30Exceeded &&
      orgEval.condFixedIssues;

    let rank = 'Hoàn thành tốt nhiệm vụ';
    if (refTotal < 50) rank = 'Không hoàn thành NV';
    else if (refTotal < 70) rank = 'Hoàn thành nhiệm vụ';
    else if (isEligibleHTXS) rank = 'Hoàn thành xuất sắc NV';

    return { selfA, evalA, selfB, evalB, selfTotal, evalTotal, isEligibleHTXS, rank };
  };

  // ==========================================================================
  // CÁC HÀM XUẤT BIỂU MẪU WORD (.DOC) ĐẦY ĐỦ THEO PHỤ LỤC 5, PHỤ LỤC 6 & HDSD
  // ============================================================================
  const canExportPersonalForm = (staffObj) => {
    if (!currentUser || !staffObj) return false;
    if (currentUser.id === 'ADMIN' || currentUser.id === 101) return true;
    if (currentUser.isVicePrincipal) {
      if (staffObj.id === currentUser.id) return true;
      const dObj = DEPARTMENTS.find((d) => d.id === staffObj.dept);
      return Boolean(dObj && dObj.phtId === currentUser.id && !staffObj.isVicePrincipal);
    }
    if (currentUser.isHead) {
      if (staffObj.id === currentUser.id) return true;
      return (
        staffObj.dept === currentUser.dept &&
        !staffObj.isPrincipal &&
        !staffObj.isVicePrincipal
      );
    }
    return staffObj.id === currentUser.id;
  };

  const canExportOrgForms = (deptId) => {
    if (!currentUser || !deptId) return false;
    if (currentUser.id === 'ADMIN' || currentUser.id === 101) return true;
    if (currentUser.isVicePrincipal) {
      const dObj = DEPARTMENTS.find((d) => d.id === deptId);
      return Boolean(dObj && dObj.phtId === currentUser.id);
    }
    if (currentUser.isHead) {
      return currentUser.dept === deptId;
    }
    return false;
  };

  const canExportSchoolSummaryForms = useMemo(() => {
    if (!currentUser) return false;
    return (
      currentUser.id === 'ADMIN' ||
      currentUser.id === 101 ||
      Boolean(currentUser.isVicePrincipal) ||
      currentUser.id === 92
    );
  }, [currentUser]);

  const exportUserGuideWord = () => {
    const html = `
      ${getHeaderWordHtml()}
      <h2>TÀI LIỆU HƯỚNG DẪN SỬ DỤNG PHẦN MỀM</h2>
      <div class="center bold" style="font-size:13pt; margin-bottom:2pt;">HỆ THỐNG TIÊU CHÍ &amp; ĐÁNH GIÁ, XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC, TỔ CHUYÊN MÔN, TỔ VĂN PHÒNG</div>
      <div class="center bold" style="margin-bottom:10pt;">TRƯỜNG THPT NAM TRỰC — NĂM HỌC 2026 – 2027 (QUY CHẾ SỐ 243/QĐ-THPTNT)</div>

      <h3>PHẦN I. SƠ ĐỒ TỔNG QUAN LUỒNG THÔNG TIN &amp; QUY TRÌNH VẬN HÀNH HỆ THỐNG</h3>
      <p>Phần mềm quản lý tập trung toàn bộ quy trình theo dõi, chấm điểm KPI hằng quý, đánh giá 07 Tổ và xếp loại cuối năm cho <b>84 CBGVNV + 01 Quản trị viên (85 tài khoản)</b> của Trường THPT Nam Trực, kết nối đồng bộ với <b>Google Sheets</b> và kho lưu trữ minh chứng <b>Google Drive của Trường</b>.</p>

      <table style="margin:8pt 0;">
        <thead>
          <tr>
            <th style="width:18%; background:#1e3a8a; color:#fff;">GIAI ĐOẠN</th>
            <th style="width:28%; background:#1e3a8a; color:#fff;">CHỦ THỂ THỰC HIỆN</th>
            <th style="width:34%; background:#1e3a8a; color:#fff;">LUỒNG DỮ LIỆU &amp; THAO TÁC TRÊN HỆ THỐNG</th>
            <th style="width:20%; background:#1e3a8a; color:#fff;">SẢN PHẨM / BIỂU MẪU</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="center bold" style="background:#eff6ff;">GIAI ĐOẠN 1<br/>Giao nhiệm vụ</td>
            <td><b>Hiệu trưởng</b> (Đào Văn Duẩn)<br/><b>07 Tổ trưởng</b> (6 TCM + Tổ VP)</td>
            <td>• Đầu năm / Đầu Quý: Rà soát danh mục 6 Trục (70,00đ/quý) cá nhân hóa theo Phụ lục VII.<br/>• Hiệu trưởng giao nhiệm vụ cho 07 Tổ và phê duyệt Phiếu giao nhiệm vụ quý cho 84 CBGVNV.</td>
            <td>• <b>Biểu mẫu 02</b> (Cá nhân)<br/>• <b>Mẫu TC-01</b> (07 Tổ)</td>
          </tr>
          <tr>
            <td class="center bold" style="background:#ecfdf5;">GIAI ĐOẠN 2<br/>Thực hiện &amp; Tự chấm (Bước 1)</td>
            <td><b>84 CBGVNV</b> (Giáo viên, Tổ trưởng, Tổ phó, NV hỗ trợ, HĐLĐ)</td>
            <td>• Hằng tháng/Cuối quý: Tải tệp minh chứng (≤ 3MB) hoặc dán link vnEdu/iOffice &rarr; Hệ thống tự đẩy lên <b>Google Drive Trường</b>.<br/>• Nhập tỷ lệ <b>SL% / CL% / TĐ%</b> (hoặc nhập từ Excel/Word BM 03) &rarr; Bấm <b>Lưu dữ liệu</b> &rarr; Ký xác nhận <b>Bước 1</b>.</td>
            <td>• <b>Biểu mẫu 03</b> (Word &amp; Excel có công thức)<br/>• Thư mục minh chứng Drive</td>
          </tr>
          <tr>
            <td class="center bold" style="background:#fefce8;">GIAI ĐOẠN 3<br/>Cấp trên chấm điểm (Bước 2)</td>
            <td>• <b>07 Tổ trưởng</b> chấm thành viên tổ<br/>• <b>02 PHT</b> chấm Tổ trưởng phụ trách<br/>• <b>Hiệu trưởng</b> chấm 02 PHT &amp; 07 TT</td>
            <td>• Kiểm tra minh chứng trực tuyến của từng người.<br/>• Nhập điểm đánh giá <b>SL% / CL% / TĐ%</b> (hoặc nạp ngược từ file BM 03) &rarr; Bấm <b>Lưu dữ liệu</b> &rarr; Xác nhận <b>Bước 2</b>.<br/>• Họp tổ nhận xét, xuất Biên bản &amp; Bảng tổng hợp Quý của Tổ.</td>
            <td>• <b>Biểu mẫu 03</b> (Cột ĐG)<br/>• <b>Bảng tổng hợp Tổ Quý</b><br/>• <b>Biên bản họp Tổ Quý</b></td>
          </tr>
          <tr>
            <td class="center bold" style="background:#eef2ff;">GIAI ĐOẠN 4<br/>PHT Thẩm định &amp; HT Khóa sổ (Bước 3 &amp; 4)</td>
            <td>• <b>02 Phó Hiệu trưởng</b> (Thẩm định 03 Tổ phụ trách)<br/>• <b>Hiệu trưởng</b> (Thẩm định Tổ Vật lý-CN &amp; Khóa sổ toàn Trường)</td>
            <td>• Khi <b>100% thành viên tổ</b> hoàn tất Bước 1 &amp; Bước 2, PHT mở khóa <b>Thẩm định cả Tổ (Bước 3)</b>.<br/>• Hiệu trưởng duyệt &amp; khóa sổ toàn Trường (<b>Bước 4</b>), đẩy dữ liệu đồng bộ lên <b>Google Sheets Cloud</b>.</td>
            <td>• Hồ sơ quý đã khóa sổ<br/>• Dữ liệu đồng bộ Cloud</td>
          </tr>
          <tr>
            <td class="center bold" style="background:#fff1f2;">GIAI ĐOẠN 5<br/>Đánh giá Tổ &amp; Xếp loại Năm</td>
            <td>Toàn thể <b>84 CBGVNV</b>, <b>07 Tổ trưởng</b>, <b>02 PHT</b>, <b>Hiệu trưởng</b>, <b>Tổ Văn phòng</b></td>
            <td>• Đánh giá 07 Tổ (<b>TC-06, TC-03, TC-02, TC-05</b>).<br/>• Chấm Tiêu chí chung 30đ (<b>Biểu mẫu 07</b>), họp tổ (<b>BM 05</b>), tổng hợp Tổ (<b>BM 04</b>) và đối chiếu trần HTXS 20%/25% toàn Trường (<b>BM 06</b>).</td>
            <td>• <b>BM 01, 04, 05, 06, 07</b><br/>• <b>TC-01 đến TC-06</b> (Word &amp; Excel công thức)</td>
          </tr>
        </tbody>
      </table>

      <p><b>Sơ đồ cây lưu trữ minh chứng tự động trên Google Drive Trường THPT Nam Trực:</b><br/>
      <code>Google Drive Trường &rarr; Minh_Chung_THPT_Nam_Truc_2026_2027 / [Tên_Tổ] / [Họ_và_Tên] / [Quý_I_II_III] / [Tên_tệp_minh_chứng]</code></p>

      <h3>PHẦN II. HƯỚNG DẪN ĐĂNG NHẬP &amp; QUY TẮC LƯU DỮ LIỆU</h3>
      <p>1. <b>Đăng nhập nhanh:</b> Tại màn hình Đăng nhập, mục <b>1. Chọn Tổ chuyên môn / Bộ phận công tác</b> mặc định hiển thị nhóm <i>Ban Giám hiệu &amp; Quản trị viên</i>; giáo viên chọn đúng Tổ của mình (ví dụ: <i>Tổ Toán - Tin</i>, <i>Tổ Ngữ văn</i>, <i>Tổ Văn phòng</i>...) để lọc ngay danh sách tổ. Mật khẩu mặc định ban đầu là <b>123456</b> (khuyến nghị bấm nút <b>Đổi MK</b> trên thanh tiêu đề để đặt mật khẩu riêng; nếu quên mật khẩu thì liên hệ <b>Admin</b> để cấp lại).</p>
      <p>2. <b>Quy tắc Lưu &amp; Đồng bộ Cloud:</b> Đầu phiên bấm <b>Tải từ Cloud</b>; sau khi nhập điểm xong bấm nút <b>Lưu dữ liệu</b> (hoặc <b>Lưu &amp; Đẩy lên Cloud</b>) ở cuối bảng để ghi nhận dữ liệu lên máy chủ Google Sheets của Trường.</p>

      <h3>PHẦN III. HƯỚNG DẪN TỪNG BƯỚC CHO TỪNG NHÓM NGƯỜI DÙNG</h3>

      <p><b>1. Đối với Giáo viên, Viên chức hỗ trợ (Thư viện, Thiết bị, Y tế, Văn thư) &amp; Người lao động hợp đồng (Bảo vệ, Phục vụ):</b></p>
      <p>• <b>Bước 1:</b> Vào <b>Phân hệ 2 (KPI Quý)</b>, chọn đúng kỳ đánh giá (<i>Quý I, Quý II, Quý III</i>). Kiểm tra danh mục công việc cá nhân đã được giao (đủ 6 Trục = 70,00 điểm; Giáo viên đủ 21 đầu việc chi tiết, Thư viện 17 đầu việc...).</p>
      <p>• <b>Bước 2:</b> Tại từng dòng công việc, bấm nút <b>Nộp minh chứng</b> &rarr; chọn tệp từ máy tính (ảnh, PDF, Word, Excel ≤ 3MB) để hệ thống tự tải lên <b>Google Drive của Trường</b> hoặc dán đường dẫn vnEdu/iOffice/Drive, bấm <b>Xong &amp; Đóng</b>.</p>
      <p>• <b>Bước 3:</b> Nhập tỷ lệ <b>SL% / CL% / TĐ%</b> vào cột màu xanh dương <i>Viên chức tự chấm</i> (mức Đạt: 90%, Vượt yêu cầu: 100%) hoặc bấm <b>Xuất BM 03 (.doc/.xls)</b> về điền điểm rồi bấm <b>Nhập từ file BM 03</b>.</p>
      <p>• <b>Bước 4:</b> Bấm <b>Lưu dữ liệu Quý</b> ở cuối bảng, sau đó bấm <b>✓ Xác nhận tự chấm (Bước 1)</b> trên thanh phê duyệt và bấm <b>Đẩy lên Cloud</b>.</p>
      <p>• <b>Bước 5 (Cuối năm):</b> Vào <b>Phân hệ 3 (Xếp loại Năm)</b> để tự chấm Tiêu chí chung 30 điểm (<b>Biểu mẫu 07</b>), bấm <b>Lưu dữ liệu Năm</b> và xuất lưu <b>Biểu mẫu 01, 02, 03, 07</b> của cá nhân.</p>

      <p><b>2. Đối với Tổ trưởng chuyên môn (06 Tổ) &amp; Tổ trưởng Tổ Văn phòng (Đ/c Lê Thị Thịnh):</b></p>
      <p>• <b>Bước 1 (Tự đánh giá cá nhân):</b> Thực hiện đầy đủ 5 bước như Mục 1 đối với hồ sơ cá nhân của Tổ trưởng (do Hiệu trưởng/Phó Hiệu trưởng phụ trách chấm điểm).</p>
      <p>• <b>Bước 2 (Chấm điểm thành viên trong tổ):</b> Vào <b>Phân hệ 2 (KPI Quý)</b>, chọn lần lượt từng thành viên trong tổ (hệ thống tự khóa quyền chấm đối với Phó Hiệu trưởng sinh hoạt tại tổ theo đúng Điều 6 Quy chế). Kiểm tra minh chứng trực tuyến, nhập tỷ lệ <b>SL% / CL% / TĐ%</b> vào cột màu xanh lá <i>Người ĐG chấm</i> (hoặc nhập ngược từ file BM 03), bấm <b>Lưu dữ liệu</b> và bấm <b>✓ Xác nhận chấm điểm (Bước 2)</b>.</p>
      <p>• <b>Bước 3 (Xuất biên bản &amp; tổng hợp họp tổ):</b> Sau khi chấm xong cả tổ, bấm <b>Bảng Tổng hợp Tổ (.doc/.xls)</b> và <b>Biên bản họp Tổ (.doc)</b> để tổ chức họp tổ nhận xét và lưu hồ sơ.</p>
      <p>• <b>Bước 4 (Tự đánh giá Tổ cuối năm):</b> Vào <b>Phân hệ 4 (Đánh giá 07 Tổ)</b>, chấm trực tuyến 25 tiêu chí (<b>Mẫu TC-06</b>) và cập nhật 12 nhiệm vụ kế hoạch (<b>Mẫu TC-03</b>) hoặc nhập ngược từ file <b>TC-06</b>, tích chọn điều kiện xếp loại xuất sắc của tổ, nhập ưu điểm/hạn chế và bấm <b>Lưu đánh giá Tổ</b>.</p>
      <p>• <i>Riêng Tổ trưởng Tổ Văn phòng (Đ/c Lê Thị Thịnh):</i> Có thêm quyền xuất <b>Biểu mẫu 06</b> (Tổng hợp xếp loại 84 CBGVNV toàn Trường) và <b>Mẫu TC-05</b> (Tổng hợp xếp loại 07 Tổ) để tham mưu Hiệu trưởng.</p>

      <p><b>3. Đối với Phó Tổ trưởng chuyên môn (bao gồm Đ/c Hoàng Quốc Việt kiêm nhiệm CNTT &amp; CĐS):</b></p>
      <p>• Tự chấm điểm, nộp minh chứng trực tuyến hồ sơ cá nhân tại <b>Phân hệ 2</b> và <b>Phân hệ 3</b> (do Tổ trưởng trực tiếp chấm điểm); phối hợp với Tổ trưởng rà soát tiến độ chuyên môn của nhóm bộ môn được phân công. Riêng Đ/c Hoàng Quốc Việt thực hiện danh mục kiêm nhiệm CNTT &amp; Chuyển đổi số toàn Trường (19 đầu việc = 70,00đ).</p>

      <p><b>4. Đối với Phó Hiệu trưởng phụ trách Tổ (Đ/c Nguyễn Văn Nam &amp; Đ/c Nguyễn Thị Nhàn):</b></p>
      <p>• <b>Bước 1:</b> Tự chấm điểm và nộp minh chứng hồ sơ cá nhân tại <b>Phân hệ 2</b> và <b>Phân hệ 3</b> (do Hiệu trưởng Đào Văn Duẩn trực tiếp chấm điểm).</p>
      <p>• <b>Bước 2 (Chấm điểm Tổ trưởng phụ trách):</b> Vào <b>Phân hệ 2</b> và <b>Phân hệ 3</b>, chọn hồ sơ của <b>03 Tổ trưởng</b> thuộc phạm vi phụ trách (PHT Nam: <i>Toán - Tin, Hóa - Sinh, Tổ hợp</i>; PHT Nhàn: <i>Ngữ văn, Tiếng Anh, Văn phòng</i>) để trực tiếp chấm điểm và xác nhận Bước 2.</p>
      <p>• <b>Bước 3 (Thẩm định toàn bộ Tổ):</b> Theo dõi thanh tiến độ ngay đầu Phân hệ 2; khi <b>100% thành viên trong tổ</b> đã hoàn tất Tự chấm (Bước 1) và Tổ trưởng đã chấm xong (Bước 2), bấm nút <b>Thẩm định toàn bộ Tổ (Bước 3)</b>.</p>
      <p>• <b>Bước 4 (Thẩm định đánh giá Tổ cuối năm):</b> Vào <b>Phân hệ 4 (Đánh giá 07 Tổ)</b>, chấm cột <i>Thẩm định (0–4)</i> trên <b>Mẫu TC-06</b> và nhập ý kiến thẩm định của PHT vào <b>Mẫu TC-02</b>.</p>

      <p><b>5. Đối với Hiệu trưởng Trường THPT Nam Trực (Đ/c Đào Văn Duẩn):</b></p>
      <p>• Trực tiếp chấm điểm <b>02 Phó Hiệu trưởng</b> và <b>07 Tổ trưởng</b> ở Phân hệ 2 &amp; Phân hệ 3; trực tiếp thẩm định <b>Tổ Vật lý - Công nghệ</b> ở Phân hệ 2 &amp; Phân hệ 4.</p>
      <p>• Bấm <b>✓ Duyệt &amp; khóa sổ (Bước 4)</b> cuối mỗi quý; cấu hình trần HTXS (<b>20%</b> hoặc <b>25%</b>) tại Phân hệ 6 và xuất <b>Biểu mẫu 06</b>, <b>Mẫu TC-05</b> ban hành Quyết định công nhận xếp loại toàn Trường.</p>

      <p><b>6. Đối với Quản trị viên kỹ thuật hệ thống (Tài khoản Admin):</b></p>
      <p>• Vào <b>Phân hệ 6 (Hồ sơ &amp; Cloud)</b> để cấu hình URL Google Apps Script, cấp lại/reset mật khẩu cho từng tài khoản bị quên (mà không làm ảnh hưởng mật khẩu của người khác), hoặc đặt lại điểm đầu kỳ.</p>
      <p>• Vào <b>Phân hệ 7 (Nhật ký Admin)</b> để tra cứu lịch sử thao tác chi tiết đến từng giây của toàn bộ 85 tài khoản theo 05 bộ lọc và xuất báo cáo.</p>

      <h3>PHẦN IV. LỊCH TRÌNH THỰC HIỆN NĂM HỌC 2026 – 2027 (PHỤ LỤC 4)</h3>
      <table>
        <thead>
          <tr>
            <th style="width:6%">TT</th>
            <th style="width:46%">Nội dung công việc</th>
            <th style="width:26%">Người thực hiện</th>
            <th style="width:22%">Thời hạn hoàn thành</th>
          </tr>
        </thead>
        <tbody>
          <tr><td class="center">1</td><td>Phê duyệt Phiếu giao nhiệm vụ Quý I, Quý II (Biểu mẫu 02)</td><td>Hiệu trưởng; Tổ trưởng</td><td class="center bold">Chậm nhất 07/12/2026</td></tr>
          <tr><td class="center">2</td><td>Giao nhiệm vụ cho 07 Tổ (Mẫu TC-01)</td><td>Hiệu trưởng</td><td class="center bold">Chậm nhất 15/12/2026</td></tr>
          <tr><td class="center">3</td><td>Tự chấm, nộp minh chứng Drive, chấm điểm &amp; khóa sổ Quý I</td><td>Toàn thể CBGVNV; TT; BGH</td><td class="center bold">Chậm nhất 25/12/2026</td></tr>
          <tr><td class="center">4</td><td>Rà soát, giao nhiệm vụ Quý III (Biểu mẫu 02)</td><td>Tổ trưởng; Hiệu trưởng</td><td class="center bold">Chậm nhất 09/3/2027</td></tr>
          <tr><td class="center">5</td><td>Chấm điểm, phê duyệt Quý II &amp; tổng hợp kết quả 06 tháng</td><td>Toàn thể CBGVNV; TT; BGH</td><td class="center bold">Chậm nhất 19/3/2027</td></tr>
          <tr><td class="center">6</td><td>Tổ tự đánh giá cuối năm (Mẫu TC-02 đến TC-04, TC-06)</td><td>Tổ trưởng</td><td class="center bold">Chậm nhất 05/6/2027</td></tr>
          <tr><td class="center">7</td><td>Chấm điểm, phê duyệt kết quả Quý III</td><td>Toàn thể CBGVNV; TT; BGH</td><td class="center bold">Chậm nhất 08/6/2027</td></tr>
          <tr><td class="center">8</td><td>Thẩm định, tổng hợp &amp; quyết định xếp loại 07 Tổ (Mẫu TC-05)</td><td>PHT; Tổ VP; Hiệu trưởng</td><td class="center bold">Chậm nhất 10/6/2027</td></tr>
          <tr><td class="center">9</td><td>Chấm Tiêu chí chung (BM 07) &amp; tự đánh giá cuối năm (BM 01)</td><td>Toàn thể CBGVNV</td><td class="center bold">Chậm nhất 12/6/2027</td></tr>
          <tr><td class="center">10</td><td>Họp tổ nhận xét, đánh giá viên chức, CBQL; BGH (BM 05)</td><td>Tổ trưởng; Hiệu trưởng; PHT</td><td class="center bold">Chậm nhất 16/6/2027</td></tr>
          <tr><td class="center">11</td><td>Đối chiếu tỷ lệ 20%/25%, Hiệu trưởng quyết định xếp loại (BM 06)</td><td>Hiệu trưởng</td><td class="center bold">Chậm nhất 25/6/2027</td></tr>
        </tbody>
      </table>

      <h3>PHẦN V. CÂU HỎI THƯỜNG GẶP (FAQ)</h3>
      <p><b>• Nên dùng file Word (.doc) hay Excel (.xls) khi xuất biểu mẫu?</b> Dùng file <b>Excel (.xls)</b> khi cần kiểm tra công thức tính tự động (KPI%, điểm đạt, trung bình năm, trần 20%/25%) hoặc nhập điểm nhanh trên bảng tính rồi nạp ngược lại phần mềm; dùng file <b>Word (.doc)</b> khi in ấn, ký trực tiếp/ký số và đóng tập lưu trữ hồ sơ hành chính.</p>
      <p><b>• Tệp minh chứng tải lên nằm ở đâu và giới hạn bao nhiêu MB?</b> Khi kết nối Google Apps Script của Trường, tệp tải lên (tối đa <b>3 MB/tệp</b>) được lưu tự động vào thư mục <code>Minh_Chung_THPT_Nam_Truc_2026_2027</code> trên Google Drive chung của Trường và gắn đường link mở trực tiếp trong hồ sơ.</p>

      <table class="no-border" style="margin-top:14pt;">
        <tr>
          <td class="center" style="width:50%"><b>BỘ PHẬN QUẢN TRỊ HỆ THỐNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2026</i><br/><b>HIỆU TRƯỞNG</b><br/><i>(Ký, đóng dấu)</i><br/><br/><br/><b>Đào Văn Duẩn</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml('Tai_lieu_Huong_dan_Su_dung_KPI_THPT_Nam_Truc.doc', 'Hướng dẫn sử dụng chi tiết', html, false);
  };

  const exportPositionCatalogsWord = () => {
    if (!currentUser || (currentUser.id !== 'ADMIN' && currentUser.id !== 101 && !currentUser.isVicePrincipal && !currentUser.isHead)) {
      showToast('Chỉ Ban Giám hiệu, Tổ trưởng và Quản trị viên mới có thẩm quyền xuất Danh mục vị trí việc làm toàn Trường.', 'error');
      return;
    }
    const sections = POSITION_CATALOGS.map((cat, idx) => {
      const rows = cat.tasks
        .map(
          (t, i) => `
          <tr>
            <td class="center">${i + 1}</td>
            <td class="center bold">${t.axis}</td>
            <td class="center bold">${t.code}</td>
            <td>${t.name}</td>
            <td>${t.quantity}</td>
            <td>${t.quality}</td>
            <td class="center">${t.deadline}</td>
            <td>${t.evidence}</td>
            <td class="center bold">${fmtVN(t.points)}</td>
          </tr>`
        )
        .join('');
      return `
        <h3>II.${idx + 1}. ${cat.title.toUpperCase()} (${cat.code})</h3>
        <table>
          <thead>
            <tr>
              <th style="width:4%">TT</th>
              <th style="width:5%">Trục</th>
              <th style="width:9%">Mã SP</th>
              <th style="width:27%">Tên sản phẩm, công việc giao</th>
              <th style="width:12%">Số lượng</th>
              <th style="width:15%">Chất lượng</th>
              <th style="width:10%">Thời hạn</th>
              <th style="width:12%">Minh chứng</th>
              <th style="width:6%">Điểm</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>`;
    }).join('');

    const html = `
      ${getHeaderWordHtml()}
      <h2>DANH MỤC SẢN PHẨM, CÔNG VIỆC THEO VỊ TRÍ VIỆC LÀM NĂM HỌC 2026 - 2027</h2>
      <div class="center italic" style="margin-bottom:8pt;">(Ban hành kèm theo Quy chế đánh giá, xếp loại chất lượng số 243/QĐ-THPTNT của Trường THPT Nam Trực — 17 Vị trí việc làm chi tiết)</div>
      ${sections}
    `;
    downloadWordHtml('Danh_muc_Cong_viec_Vi_tri_viec_lam_THPT_Nam_Truc_2026_2027.doc', 'Danh mục vị trí việc làm', html, true);
  };

  const exportBM02Word = (staffObj, qKey) => {
    if (!canExportPersonalForm(staffObj)) {
      showToast('Bạn không có thẩm quyền xuất Biểu mẫu 02 của cá nhân này theo Quy chế 243/QĐ-THPTNT.', 'error');
      return;
    }
    const deptName = DEPARTMENTS.find((d) => d.id === staffObj.dept)?.name || '';
    const headName = allStaffArray.find((s) => s.dept === staffObj.dept && s.isHead)?.name || '';
    const q = staffObj.quarters?.[qKey] || { tasks: [] };
    const totalPts = round2(q.tasks.reduce((s, t) => s + (Number(t.assignedPoints) || 0), 0));
    const qNum = qKey.replace('Q', '');

    const rows = q.tasks
      .map(
        (t, idx) => `
        <tr>
          <td class="center">${idx + 1}</td>
          <td class="center bold">${t.axis}</td>
          <td class="center">${t.code}</td>
          <td>${t.name}</td>
          <td>${t.quantity}</td>
          <td>${t.quality}</td>
          <td class="center">${t.deadline}</td>
          <td>${t.evidence}</td>
          <td class="center bold">${fmtVN(t.assignedPoints)}</td>
        </tr>`
      )
      .join('');

    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Biểu mẫu 02 — Phụ lục 6 Quy chế 243/QĐ-THPTNT</div>
      <h2>PHIẾU GIAO NHIỆM VỤ QUÝ CHO VIÊN CHỨC</h2>
      <div class="center italic" style="margin-bottom:8pt;">(Danh mục sản phẩm, công việc giao cho viên chức) - Quý ${qNum} Năm học 2026 - 2027</div>
      <p style="margin:4pt 0;">Họ và tên: <b>${staffObj.name}</b> &nbsp;&nbsp;&nbsp;&nbsp; Vị trí việc làm (mã): <b>${staffObj.role} (${staffObj.code})</b> &nbsp;&nbsp;&nbsp;&nbsp; Tổ: <b>${deptName}</b></p>
      <table>
        <thead>
          <tr>
            <th style="width:4%">TT</th>
            <th style="width:6%">Trục</th>
            <th style="width:9%">Mã SP-CV</th>
            <th style="width:26%">Tên sản phẩm, công việc</th>
            <th style="width:12%">Yêu cầu số lượng</th>
            <th style="width:15%">Yêu cầu chất lượng</th>
            <th style="width:10%">Thời hạn, mốc</th>
            <th style="width:12%">Minh chứng</th>
            <th style="width:6%">Điểm giao</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
          <tr>
            <td colspan="8" class="right bold">Tổng điểm giao của quý</td>
            <td class="center bold">${fmtVN(totalPts)}</td>
          </tr>
        </tbody>
      </table>
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td class="center" style="width:33%"><b>VIÊN CHỨC (nhận nhiệm vụ)</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${staffObj.name}</b></td>
          <td class="center" style="width:33%"><b>NGƯỜI GIAO NHIỆM VỤ</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${headName}</b></td>
          <td class="center" style="width:34%"><i>Nam Trực, ngày ..... tháng ..... năm 20....</i><br/><b>HIỆU TRƯỞNG (phê duyệt)</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>Đào Văn Duẩn</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`BM02_Phieu_giao_nhiem_vu_${qKey}_${staffObj.name.replace(/\s+/g, '_')}.doc`, 'Biểu mẫu 02', html, true);
  };

  const exportBM03Word = (staffObj, qKey) => {
    if (!canExportPersonalForm(staffObj)) {
      showToast('Bạn không có thẩm quyền xuất Biểu mẫu 03 của cá nhân này theo Quy chế 243/QĐ-THPTNT.', 'error');
      return;
    }
    const deptName = DEPARTMENTS.find((d) => d.id === staffObj.dept)?.name || '';
    const q = staffObj.quarters?.[qKey] || { tasks: [] };
    const qNum = qKey.replace('Q', '');
    const totalAssigned = round2(q.tasks.reduce((s, t) => s + (Number(t.assignedPoints) || 0), 0));
    const totalSelf = calcQuarterTotal(q.tasks, 'self');
    const totalEval = calcQuarterTotal(q.tasks, 'eval');
    const refPts = totalEval > 0 ? totalEval : totalSelf;

    const rows = q.tasks
      .map((t, idx) => {
        const sc = calcTaskKPI(t, 'self');
        const ec = calcTaskKPI(t, 'eval');
        const evText = [
          t.evidenceNote,
          ...(t.evidenceFiles || []).map((f) => f.name),
        ]
          .filter(Boolean)
          .join('; ');
        return `
        <tr>
          <td class="center">${idx + 1}</td>
          <td class="center bold">${t.axis}</td>
          <td class="center">${t.code}</td>
          <td>${t.name}</td>
          <td class="center bold">${fmtVN(t.assignedPoints)}</td>
          <td style="font-size:10.5pt;">${evText || ''}</td>
          <td class="center">${t.selfSL || ''}</td>
          <td class="center">${t.selfCL || ''}</td>
          <td class="center">${t.selfTD || ''}</td>
          <td class="center bold">${fmtVN(sc.pts)}</td>
          <td class="center">${t.evalSL || ''}</td>
          <td class="center">${t.evalCL || ''}</td>
          <td class="center">${t.evalTD || ''}</td>
          <td class="center">${fmtVN(ec.kpi)}%</td>
          <td class="center bold">${fmtVN(ec.pts)}</td>
        </tr>`;
      })
      .join('');

    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Biểu mẫu 03 — Phụ lục 6 Quy chế 243/QĐ-THPTNT</div>
      <h2>BẢNG THEO DÕI VÀ TÍNH ĐIỂM QUÝ CỦA VIÊN CHỨC</h2>
      <div class="center italic" style="margin-bottom:8pt;">Quý ${qNum} Năm học 2026 - 2027</div>
      <p style="margin:4pt 0;">Họ và tên: <b>${staffObj.name}</b> &nbsp;&nbsp;&nbsp;&nbsp; Vị trí việc làm (mã): <b>${staffObj.role} (${staffObj.code})</b> &nbsp;&nbsp;&nbsp;&nbsp; Tổ: <b>${deptName}</b></p>
      <table>
        <thead>
          <tr>
            <th rowspan="2" style="width:3%">TT</th>
            <th rowspan="2" style="width:4%">Trục</th>
            <th rowspan="2" style="width:7%">Mã</th>
            <th rowspan="2" style="width:22%">Sản phẩm, công việc</th>
            <th rowspan="2" style="width:5%">Điểm giao</th>
            <th rowspan="2" style="width:15%">Kết quả thực hiện, minh chứng</th>
            <th colspan="4">Viên chức tự chấm</th>
            <th colspan="5">Người đánh giá chấm</th>
          </tr>
          <tr>
            <th style="width:4%">SL%</th>
            <th style="width:4%">CL%</th>
            <th style="width:4%">TĐ%</th>
            <th style="width:5%">Đạt</th>
            <th style="width:4%">SL%</th>
            <th style="width:4%">CL%</th>
            <th style="width:4%">TĐ%</th>
            <th style="width:6%">KPI%</th>
            <th style="width:5%">Đạt</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
          <tr>
            <td colspan="4" class="right bold">Cộng (điểm B của quý)</td>
            <td class="center bold">${fmtVN(totalAssigned)}</td>
            <td></td>
            <td colspan="3"></td>
            <td class="center bold">${fmtVN(totalSelf)}</td>
            <td colspan="4"></td>
            <td class="center bold">${fmtVN(totalEval)}</td>
          </tr>
        </tbody>
      </table>
      <p style="font-size:11pt; margin:4pt 0;"><i>Cách tính (Điều 18 Quy chế): vượt yêu cầu 100%, đạt 90%, chưa đạt 90% × tỷ lệ đáp ứng; sửa nội dung chính: CL ≤ 70%; không minh chứng: KPI = 0. KPI = SL×20% + CL×65% + TĐ×15%.</i></p>
      <p style="margin:4pt 0;">Mức quý (Điều 24): ${refPts >= 63 ? '☑' : '☐'} HTXS (từ 63) &nbsp;&nbsp; ${refPts >= 49 && refPts < 63 ? '☑' : '☐'} HTT (49 - dưới 63) &nbsp;&nbsp; ${refPts >= 35 && refPts < 49 ? '☑' : '☐'} HT (35 - dưới 49) &nbsp;&nbsp; ${refPts < 35 ? '☑' : '☐'} KHT (dưới 35).</p>
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td class="center" style="width:33%"><b>VIÊN CHỨC</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${staffObj.name}</b></td>
          <td class="center" style="width:33%"><b>NGƯỜI ĐÁNH GIÁ</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/></td>
          <td class="center" style="width:34%"><i>Nam Trực, ngày ..... tháng ..... năm 20....</i><br/><b>HIỆU TRƯỞNG (phê duyệt)</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>Đào Văn Duẩn</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`BM03_Bang_theo_doi_tinh_diem_${qKey}_${staffObj.name.replace(/\s+/g, '_')}.doc`, 'Biểu mẫu 03', html, true);
  };

  const exportQuarterlyOrgSummaryWord = (deptId, qKey) => {
    if (!canExportOrgForms(deptId)) {
      showToast('Chỉ Tổ trưởng và Lãnh đạo phụ trách Tổ mới có thẩm quyền xuất Bảng tổng hợp KPI Quý của Tổ.', 'error');
      return;
    }
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const members = allStaffArray.filter((s) => s.dept === deptObj.id && !s.isPrincipal);
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const phtName = allStaffArray.find((s) => s.id === deptObj.phtId)?.name || '';
    const qNum = qKey.replace('Q', '');
    let cXS = 0;
    let cT = 0;
    let cHT = 0;
    let cKHT = 0;

    const rows = members
      .map((m, i) => {
        const q = m.quarters?.[qKey] || { tasks: [], approvals: {} };
        const assigned = round2((q.tasks || []).reduce((s, t) => s + (Number(t.assignedPoints) || 0), 0));
        const selfPts = calcQuarterTotal(q.tasks, 'self');
        const evalPts = calcQuarterTotal(q.tasks, 'eval');
        const refPts = evalPts > 0 ? evalPts : selfPts;
        const kpiPct = assigned > 0 ? round2((refPts * 100) / assigned) : 0;
        const rankShort = getQuarterRankShort(refPts);
        if (rankShort === 'HTXS') cXS++;
        else if (rankShort === 'HTT') cT++;
        else if (rankShort === 'HT') cHT++;
        else cKHT++;

        const statusSteps = [
          q.approvals?.step1 ? 'B1✓' : 'B1-',
          q.approvals?.step2 ? 'B2✓' : 'B2-',
          q.approvals?.step3 ? 'B3✓' : 'B3-',
          q.approvals?.step4 ? 'B4✓' : 'B4-',
        ].join(' ');
        const grp = m.group === 4 ? 'HĐ' : `N${m.group}`;
        return `
        <tr>
          <td class="center">${i + 1}</td>
          <td class="bold">${m.name}</td>
          <td>${m.role}</td>
          <td class="center">${grp}</td>
          <td class="center">${fmtVN(assigned)}</td>
          <td class="center">${fmtVN(selfPts)}</td>
          <td class="center bold">${fmtVN(evalPts)}</td>
          <td class="center">${fmtVN(kpiPct)}%</td>
          <td class="center bold">${rankShort}</td>
          <td class="center" style="font-size:10pt;">${statusSteps}</td>
          <td></td>
        </tr>`;
      })
      .join('');

    const html = `
      ${getHeaderWordHtml()}
      <h2>BẢNG TỔNG HỢP KẾT QUẢ ĐÁNH GIÁ, XẾP LOẠI KPI QUÝ ${qNum} CỦA TỔ</h2>
      <div class="center italic" style="margin-bottom:8pt;">Đơn vị: ${deptObj.name} — Năm học 2026 - 2027</div>
      <table>
        <thead>
          <tr>
            <th style="width:4%">TT</th>
            <th style="width:18%">Họ và tên</th>
            <th style="width:20%">Chức vụ / Vị trí việc làm</th>
            <th style="width:5%">Nhóm</th>
            <th style="width:7%">Điểm giao</th>
            <th style="width:8%">Tự chấm</th>
            <th style="width:8%">ĐG chấm</th>
            <th style="width:7%">KPI (%)</th>
            <th style="width:7%">Xếp loại</th>
            <th style="width:9%">Tiến độ duyệt</th>
            <th style="width:7%">Ghi chú</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <p style="margin:6pt 0;"><b>Tổng hợp kết quả Quý ${qNum} của ${deptObj.name} (Tổng số ${members.length} người):</b> Hoàn thành xuất sắc (HTXS): <b>${cXS}</b> người; Hoàn thành tốt (HTT): <b>${cT}</b> người; Hoàn thành (HT): <b>${cHT}</b> người; Không hoàn thành (KHT): <b>${cKHT}</b> người.</p>
      <table class="no-border" style="margin-top:14pt;">
        <tr>
          <td class="center" style="width:50%"><b>TỔ TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${headName}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 20....</i><br/><b>PHÓ HIỆU TRƯỞNG PHỤ TRÁCH (THẨM ĐỊNH)</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${phtName}</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`Tong_hop_danh_gia_KPI_Quy_${qNum}_${deptObj.id}.doc`, `Tổng hợp KPI Quý ${qNum}`, html, true);
  };

  const exportQuarterlyOrgMinutesWord = (deptId, qKey) => {
    if (!canExportOrgForms(deptId)) {
      showToast('Chỉ Tổ trưởng và Lãnh đạo phụ trách Tổ mới có thẩm quyền xuất Biên bản họp KPI Quý của Tổ.', 'error');
      return;
    }
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const members = allStaffArray.filter((s) => s.dept === deptObj.id && !s.isPrincipal);
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const qNum = qKey.replace('Q', '');
    const rows = members
      .map((m, i) => {
        const q = m.quarters?.[qKey] || { tasks: [] };
        const selfPts = calcQuarterTotal(q.tasks, 'self');
        const evalPts = calcQuarterTotal(q.tasks, 'eval');
        const refPts = evalPts > 0 ? evalPts : selfPts;
        return `
        <tr>
          <td class="center">${i + 1}</td>
          <td class="bold">${m.name}</td>
          <td class="center">${fmtVN(selfPts)}</td>
          <td class="center bold">${fmtVN(evalPts)}</td>
          <td class="center bold">${getQuarterRankShort(refPts)}</td>
          <td></td>
          <td class="center">.... / ${members.length}</td>
        </tr>`;
      })
      .join('');

    const html = `
      ${getHeaderWordHtml()}
      <h2>BIÊN BẢN</h2>
      <div class="center bold" style="margin-bottom:8pt;">Họp nhận xét, đánh giá, xếp loại KPI Quý ${qNum} — Năm học 2026 - 2027</div>
      <p style="margin:4pt 0;">Thời gian: ...... giờ ...... ngày ...... tháng ...... năm 20.... ; địa điểm: Trường THPT Nam Trực</p>
      <p style="margin:4pt 0;">Đơn vị họp: <b>${deptObj.name} - Trường THPT Nam Trực</b></p>
      <p style="margin:4pt 0;">Chủ trì: <b>${headName}</b> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Chức vụ: Tổ trưởng</p>
      <p style="margin:4pt 0;">Thư ký: .............................................. &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Chức vụ: ......................................</p>
      <p style="margin:4pt 0;">Thành phần: tổng số ${members.length} người; có mặt ...... người; vắng ...... người (lý do: ..............................)</p>
      <h3 style="margin-top:10pt;">NỘI DUNG</h3>
      <p style="margin:4pt 0;">1. Chủ trì quán triệt tiêu chí đánh giá KPI Quý ${qNum} theo Quy chế số 243/QĐ-THPTNT; rà soát minh chứng trực tuyến của từng thành viên (Biểu mẫu 03).</p>
      <p style="margin:4pt 0;">2. Từng thành viên báo cáo kết quả thực hiện sản phẩm, công việc được giao trong Quý ${qNum}; tập thể tổ thảo luận, đóng góp ý kiến.</p>
      <p style="margin:4pt 0;">3. Kết quả chấm điểm và xếp loại KPI Quý ${qNum} của Tổ:</p>
      <table>
        <thead>
          <tr>
            <th style="width:5%">TT</th>
            <th style="width:24%">Họ và tên</th>
            <th style="width:11%">Tự chấm (/70)</th>
            <th style="width:11%">ĐG chấm (/70)</th>
            <th style="width:12%">Mức xếp loại Quý</th>
            <th style="width:24%">Ý kiến nhận xét chủ yếu</th>
            <th style="width:13%">Biểu quyết</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <p style="margin:6pt 0;">4. Ý kiến thống nhất &amp; kiến nghị (nếu có): ...........................................................................................</p>
      <p style="margin:6pt 0;">Cuộc họp kết thúc lúc ...... giờ ...... cùng ngày. Biên bản được thông qua trước cuộc họp, các thành viên dự họp nhất trí ...... / ...... .</p>
      <table class="no-border" style="margin-top:14pt;">
        <tr>
          <td class="center" style="width:50%"><b>THƯ KÝ</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/></td>
          <td class="center" style="width:50%"><b>CHỦ TRÌ</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${headName}</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`Bien_ban_hop_KPI_Quy_${qNum}_${deptObj.id}.doc`, `Biên bản họp KPI Quý ${qNum}`, html, false);
  };

  const exportBM07Word = (staffObj) => {
    if (!canExportPersonalForm(staffObj)) {
      showToast('Bạn không có thẩm quyền xuất Biểu mẫu 07 của cá nhân này theo Quy chế 243/QĐ-THPTNT.', 'error');
      return;
    }
    const deptName = DEPARTMENTS.find((d) => d.id === staffObj.dept)?.name || '';
    const rows = GENERAL_CRITERIA_30.map((g) => {
      const val = staffObj.generalScores?.[g.id] || { self: 0, eval: 0 };
      return `
        <tr>
          <td class="center bold">${g.id}</td>
          <td>${g.name}</td>
          <td class="center bold">${fmtVN(g.max)}</td>
          <td class="center">${val.self > 0 ? 'Đạt' : ''}</td>
          <td class="center">${val.self > 0 ? fmtVN(val.self) : ''}</td>
          <td class="center">${val.eval > 0 ? 'Đạt' : ''}</td>
          <td class="center bold">${val.eval > 0 ? fmtVN(val.eval) : ''}</td>
        </tr>`;
    }).join('');

    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Biểu mẫu 07 — Phụ lục 6 Quy chế 243/QĐ-THPTNT</div>
      <h2>BẢNG CHẤM CHI TIẾT TIÊU CHÍ CHUNG CỦA VIÊN CHỨC</h2>
      <div class="center italic" style="margin-bottom:8pt;">Năm học 2026 - 2027</div>
      <p style="margin:4pt 0;">Họ và tên: <b>${staffObj.name}</b> &nbsp;&nbsp;&nbsp;&nbsp; Vị trí việc làm: <b>${staffObj.role}</b> &nbsp;&nbsp;&nbsp;&nbsp; Tổ: <b>${deptName}</b></p>
      <table>
        <thead>
          <tr>
            <th rowspan="2" style="width:7%">Mã</th>
            <th rowspan="2" style="width:53%">Nội dung tiêu chí chung (Phụ lục 2 Quy chế 243)</th>
            <th rowspan="2" style="width:8%">Điểm tối đa</th>
            <th colspan="2">Viên chức tự chấm</th>
            <th colspan="2">Người đánh giá</th>
          </tr>
          <tr>
            <th style="width:8%">Mức</th>
            <th style="width:8%">Điểm</th>
            <th style="width:8%">Mức</th>
            <th style="width:8%">Điểm</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
          <tr>
            <td colspan="2" class="right bold">Cộng tiêu chí chung (A)</td>
            <td class="center bold">30,00</td>
            <td></td>
            <td class="center bold">${fmtVN(calcGeneralTotal(staffObj.generalScores, 'self'))}</td>
            <td></td>
            <td class="center bold">${fmtVN(calcGeneralTotal(staffObj.generalScores, 'eval'))}</td>
          </tr>
        </tbody>
      </table>
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td class="center" style="width:50%"><b>VIÊN CHỨC</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${staffObj.name}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 20....</i><br/><b>NGƯỜI ĐÁNH GIÁ</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`BM07_Tieu_chi_chung_${staffObj.name.replace(/\s+/g, '_')}.doc`, 'Biểu mẫu 07', html, false);
  };

  const exportBM01Word = (staffObj) => {
    if (!canExportPersonalForm(staffObj)) {
      showToast('Bạn không có thẩm quyền xuất Biểu mẫu 01 của cá nhân này theo Quy chế 243/QĐ-THPTNT.', 'error');
      return;
    }
    const deptName = DEPARTMENTS.find((d) => d.id === staffObj.dept)?.name || '';
    const sumItem = annualSummaryList.list.find((x) => x.id === staffObj.id) || {
      b1: 0,
      b2: 0,
      b3: 0,
      bYear: 0,
      aScore: 0,
      totalYear: 0,
      finalRank: 'Hoàn thành tốt nhiệm vụ',
    };
    const selfA = calcGeneralTotal(staffObj.generalScores, 'self');
    const selfB1 = calcQuarterTotal(staffObj.quarters?.Q1?.tasks, 'self');
    const selfB2 = calcQuarterTotal(staffObj.quarters?.Q2?.tasks, 'self');
    const selfB3 = calcQuarterTotal(staffObj.quarters?.Q3?.tasks, 'self');
    const selfBYear = round2((selfB1 + selfB2 + selfB3) / 3);
    const selfTotal = round2(selfA + selfBYear);

    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Biểu mẫu 01 — Phụ lục 6 Quy chế 243/QĐ-THPTNT</div>
      <h2>PHIẾU XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC</h2>
      <div class="center italic" style="margin-bottom:8pt;">Năm học 2026 - 2027 (Theo mẫu tại Phụ lục II Nghị định số 233/2026/NĐ-CP)</div>
      <p style="margin:3pt 0;">Họ và tên: <b>${staffObj.name}</b></p>
      <p style="margin:3pt 0;">Chức vụ, chức danh (vị trí việc làm, mã): <b>${staffObj.role} (${staffObj.code})</b></p>
      <p style="margin:3pt 0;">Đơn vị công tác: <b>${deptName} - Trường THPT Nam Trực</b></p>
      <h3>I. TỔNG HỢP KẾT QUẢ THEO DÕI, ĐÁNH GIÁ</h3>
      <table>
        <thead>
          <tr>
            <th style="width:6%">TT</th>
            <th style="width:46%">Nội dung</th>
            <th style="width:12%">Điểm tối đa</th>
            <th style="width:12%">Viên chức tự chấm</th>
            <th style="width:12%">Người đánh giá</th>
            <th style="width:12%">Cấp có thẩm quyền</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="center bold">1</td>
            <td class="bold">Kết quả theo tiêu chí chung (Biểu mẫu 07)</td>
            <td class="center bold">30,00</td>
            <td class="center bold">${fmtVN(selfA)}</td>
            <td class="center bold">${fmtVN(sumItem.aScore)}</td>
            <td class="center bold">${fmtVN(sumItem.aScore)}</td>
          </tr>
          <tr>
            <td class="center bold">2</td>
            <td class="bold">Kết quả theo tiêu chí kết quả thực hiện nhiệm vụ (B năm)</td>
            <td class="center bold">70,00</td>
            <td class="center bold">${fmtVN(selfBYear)}</td>
            <td class="center bold">${fmtVN(sumItem.bYear)}</td>
            <td class="center bold">${fmtVN(sumItem.bYear)}</td>
          </tr>
          <tr>
            <td></td>
            <td>Điểm B Quý I / Quý II / Quý III</td>
            <td class="center">70,00</td>
            <td class="center">${fmtVN(selfB1)} / ${fmtVN(selfB2)} / ${fmtVN(selfB3)}</td>
            <td class="center">${fmtVN(sumItem.b1)} / ${fmtVN(sumItem.b2)} / ${fmtVN(sumItem.b3)}</td>
            <td class="center">${fmtVN(sumItem.b1)} / ${fmtVN(sumItem.b2)} / ${fmtVN(sumItem.b3)}</td>
          </tr>
          <tr>
            <td class="center bold">3</td>
            <td class="bold">Tổng điểm theo dõi, đánh giá của năm (1 + 2)</td>
            <td class="center bold">100,00</td>
            <td class="center bold">${fmtVN(selfTotal)}</td>
            <td class="center bold">${fmtVN(sumItem.totalYear)}</td>
            <td class="center bold">${fmtVN(sumItem.totalYear)}</td>
          </tr>
        </tbody>
      </table>
      <p style="margin:4pt 0;">4. Ưu điểm: ...........................................................................................................................</p>
      <p style="margin:4pt 0;">5. Hạn chế: ...........................................................................................................................</p>
      <h3>II. VIÊN CHỨC TỰ ĐÁNH GIÁ, XẾP LOẠI CHẤT LƯỢNG</h3>
      <p style="margin:4pt 0;">☐ Hoàn thành xuất sắc nhiệm vụ &nbsp;&nbsp;&nbsp;&nbsp; ☐ Hoàn thành tốt nhiệm vụ &nbsp;&nbsp;&nbsp;&nbsp; ☐ Hoàn thành nhiệm vụ &nbsp;&nbsp;&nbsp;&nbsp; ☐ Không hoàn thành nhiệm vụ</p>
      <h3>III. KẾT QUẢ XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC CỦA CẤP CÓ THẨM QUYỀN</h3>
      <p style="margin:4pt 0;">
        ${sumItem.finalRank === 'Hoàn thành xuất sắc NV' ? '☑' : '☐'} Hoàn thành xuất sắc nhiệm vụ &nbsp;&nbsp;&nbsp;&nbsp;
        ${sumItem.finalRank === 'Hoàn thành tốt nhiệm vụ' ? '☑' : '☐'} Hoàn thành tốt nhiệm vụ &nbsp;&nbsp;&nbsp;&nbsp;
        ${sumItem.finalRank === 'Hoàn thành nhiệm vụ' ? '☑' : '☐'} Hoàn thành nhiệm vụ &nbsp;&nbsp;&nbsp;&nbsp;
        ${sumItem.finalRank === 'Không hoàn thành NV' ? '☑' : '☐'} Không hoàn thành nhiệm vụ
      </p>
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td class="center" style="width:50%"><b>VIÊN CHỨC TỰ XẾP LOẠI</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${staffObj.name}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>CẤP CÓ THẨM QUYỀN XẾP LOẠI</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>Đào Văn Duẩn</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`BM01_Phieu_xep_loai_${staffObj.name.replace(/\s+/g, '_')}.doc`, 'Biểu mẫu 01', html, false);
  };

  const exportBM04Word = (deptId) => {
    if (!canExportOrgForms(deptId)) {
      showToast('Chỉ Tổ trưởng và Lãnh đạo phụ trách Tổ mới có thẩm quyền xuất Biểu mẫu 04 của Tổ.', 'error');
      return;
    }
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const members = annualSummaryList.list.filter((s) => s.dept === deptObj.id && !s.isPrincipal);
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const rows = members
      .map((m, idx) => {
        const b06 = round2((m.b1 + m.b2) / 2);
        const grp = m.group === 4 ? 'HĐ' : m.group;
        const qRanks = `${getQuarterRankShort(m.b1)}/${getQuarterRankShort(m.b2)}/${getQuarterRankShort(m.b3)}`;
        return `
        <tr>
          <td class="center">${idx + 1}</td>
          <td class="bold">${m.name}</td>
          <td>${m.role} (${m.code})</td>
          <td class="center">${grp}</td>
          <td class="center">${fmtVN(m.b1)}</td>
          <td class="center">${fmtVN(m.b2)}</td>
          <td class="center">${fmtVN(b06)}</td>
          <td class="center">${fmtVN(m.b3)}</td>
          <td class="center bold">${fmtVN(m.bYear)}</td>
          <td class="center bold">${fmtVN(m.aScore)}</td>
          <td class="center bold">${fmtVN(m.totalYear)}</td>
          <td class="center" style="font-size:10pt;">${qRanks}</td>
        </tr>`;
      })
      .join('');

    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Biểu mẫu 04 — Phụ lục 6 Quy chế 243/QĐ-THPTNT</div>
      <h2>BẢNG THEO DÕI ĐIỂM CÁC KỲ VÀ TỔNG HỢP ĐIỂM NĂM</h2>
      <div class="center bold" style="margin-bottom:8pt;">${deptObj.name} - Năm học 2026 - 2027</div>
      <table>
        <thead>
          <tr>
            <th style="width:4%">TT</th>
            <th style="width:17%">Họ và tên</th>
            <th style="width:21%">Vị trí việc làm (mã)</th>
            <th style="width:5%">Nhóm</th>
            <th style="width:6%">B Q.I</th>
            <th style="width:6%">B Q.II</th>
            <th style="width:7%">B 06 th</th>
            <th style="width:6%">B Q.III</th>
            <th style="width:7%">B năm</th>
            <th style="width:6%">A / 30</th>
            <th style="width:7%">Điểm năm</th>
            <th style="width:8%">Mức quý</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td style="width:60%"></td>
          <td class="center" style="width:40%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>TỔ TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${headName}</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`BM04_Tong_hop_diem_nam_${deptObj.id}.doc`, 'Biểu mẫu 04', html, true);
  };

  const exportBM05Word = (deptId) => {
    if (!canExportOrgForms(deptId)) {
      showToast('Chỉ Tổ trưởng và Lãnh đạo phụ trách Tổ mới có thẩm quyền xuất Biểu mẫu 05 (Biên bản họp Tổ).', 'error');
      return;
    }
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const members = annualSummaryList.list.filter((s) => s.dept === deptObj.id && !s.isPrincipal);
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const rows = members
      .map(
        (m, i) => `
        <tr>
          <td class="center">${i + 1}</td>
          <td class="bold">${m.name}</td>
          <td class="center bold">${fmtVN(m.totalYear)}</td>
          <td class="center">${m.baseRank}</td>
          <td></td>
          <td class="center bold">${m.finalRank}</td>
          <td class="center">.... / ${members.length}</td>
        </tr>`
      )
      .join('');

    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Biểu mẫu 05 — Phụ lục 6 Quy chế 243/QĐ-THPTNT</div>
      <h2>BIÊN BẢN</h2>
      <div class="center bold" style="margin-bottom:8pt;">Họp nhận xét, đánh giá viên chức năm học 2026 - 2027</div>
      <p style="margin:4pt 0;">Thời gian: ...... giờ ...... ngày ...... tháng 6 năm 2027 ; địa điểm: Trường THPT Nam Trực</p>
      <p style="margin:4pt 0;">Đơn vị họp: <b>${deptObj.name} - Trường THPT Nam Trực</b></p>
      <p style="margin:4pt 0;">Chủ trì: <b>${headName}</b> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Chức vụ: Tổ trưởng</p>
      <p style="margin:4pt 0;">Thư ký: .............................................. &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Chức vụ: ......................................</p>
      <p style="margin:4pt 0;">Thành phần: tổng số ${members.length} người; có mặt ...... người; vắng ...... người (lý do: ..............................)</p>
      <h3>NỘI DUNG</h3>
      <p style="margin:4pt 0;">1. Chủ trì quán triệt mục đích, yêu cầu; thông báo kết quả điểm các quý của từng viên chức (Biểu mẫu 04).</p>
      <p style="margin:4pt 0;">2. Từng viên chức trình bày báo cáo tự đánh giá, tự xếp loại (Biểu mẫu 01); các thành viên nhận xét, góp ý.</p>
      <p style="margin:4pt 0;">3. Kết quả nhận xét, đề xuất:</p>
      <table>
        <thead>
          <tr>
            <th style="width:5%">TT</th>
            <th style="width:20%">Họ và tên</th>
            <th style="width:9%">Điểm năm</th>
            <th style="width:15%">Mức tự xếp loại</th>
            <th style="width:24%">Ý kiến nhận xét chủ yếu</th>
            <th style="width:15%">Mức đề xuất</th>
            <th style="width:12%">Biểu quyết</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <table class="no-border" style="margin-top:14pt;">
        <tr>
          <td class="center" style="width:50%"><b>THƯ KÝ</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/></td>
          <td class="center" style="width:50%"><b>CHỦ TRÌ</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${headName}</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`BM05_Bien_ban_hop_xep_loai_nam_${deptObj.id}.doc`, 'Biểu mẫu 05', html, false);
  };

  const exportBM06Word = () => {
    if (!canExportSchoolSummaryForms) {
      showToast('Chỉ Hiệu trưởng, Phó Hiệu trưởng, Tổ trưởng Văn phòng tổng hợp và Admin mới có thẩm quyền xuất Biểu mẫu 06 toàn Trường.', 'error');
      return;
    }
    const groupsConfig = [
      { id: 1, title: 'Nhóm 1: Phó Hiệu trưởng, tổ trưởng, tổ phó' },
      { id: 2, title: 'Nhóm 2: Giáo viên không giữ chức vụ quản lý' },
      { id: 3, title: 'Nhóm 3: Viên chức hỗ trợ không giữ chức vụ quản lý' },
      { id: 4, title: 'Người lao động hợp đồng (tổng hợp riêng, không tính tỷ lệ)' },
    ];
    let bodyRows = '';
    groupsConfig.forEach((g) => {
      const list = annualSummaryList.list.filter((x) => x.group === g.id);
      bodyRows += `<tr><td colspan="10" class="bold" style="background:#eef2ff;">${g.title} (${list.length} người)</td></tr>`;
      list.forEach((m, i) => {
        const dName = DEPARTMENTS.find((d) => d.id === m.dept)?.name || '';
        const ok227 = m.finalRank === 'Hoàn thành xuất sắc NV' ? 'Đủ ĐK' : '';
        bodyRows += `
          <tr>
            <td class="center">${i + 1}</td>
            <td class="bold">${m.name}</td>
            <td>${m.role} (${m.code})</td>
            <td>${dName}</td>
            <td class="center bold">${fmtVN(m.totalYear)}</td>
            <td class="center">${m.baseRank}</td>
            <td class="center">${m.finalRank}</td>
            <td class="center">${m.finalRank}</td>
            <td class="center bold">${m.finalRank}</td>
            <td class="center">${ok227}</td>
          </tr>`;
      });
    });

    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Biểu mẫu 06 — Phụ lục 6 Quy chế 243/QĐ-THPTNT</div>
      <h2>BẢNG TỔNG HỢP KẾT QUẢ XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC</h2>
      <div class="center italic" style="margin-bottom:8pt;">Năm học 2026 - 2027 (Danh sách theo QĐ 158/QĐ-THPT NT, không gồm Hiệu trưởng)</div>
      <table>
        <thead>
          <tr>
            <th style="width:4%">TT</th>
            <th style="width:15%">Họ và tên</th>
            <th style="width:18%">Chức vụ / vị trí việc làm</th>
            <th style="width:13%">Tổ</th>
            <th style="width:7%">Điểm năm</th>
            <th style="width:9%">Tự xếp loại</th>
            <th style="width:9%">Người ĐG</th>
            <th style="width:9%">Tập thể LĐ</th>
            <th style="width:9%">HT quyết định</th>
            <th style="width:7%">ĐK 227</th>
          </tr>
        </thead>
        <tbody>${bodyRows}</tbody>
      </table>
      <p style="margin:6pt 0;"><b>Trần hoàn thành xuất sắc nhiệm vụ (${appData.schoolExcellent25 ? '25%' : '20%'}):</b> Nhóm 1 tối đa <b>${annualSummaryList.quotas[1]}</b> người; Nhóm 2 tối đa <b>${annualSummaryList.quotas[2]}</b> người; Nhóm 3 tối đa <b>${annualSummaryList.quotas[3]}</b> người.</p>
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td class="center" style="width:50%"><b>NGƯỜI LẬP BẢNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>Lê Thị Thịnh</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>HIỆU TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>Đào Văn Duẩn</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml('BM06_Tong_hop_xep_loai_toan_Truong_2026_2027.doc', 'Biểu mẫu 06', html, true);
  };

  const exportTC01Word = (deptId) => {
    if (!canExportOrgForms(deptId)) {
      showToast('Chỉ Tổ trưởng và Lãnh đạo phụ trách Tổ mới có thẩm quyền xuất Mẫu TC-01 của Tổ.', 'error');
      return;
    }
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const list = deptObj.id === 'VAN_PHONG' ? ORG_TASKS_VP : ORG_TASKS_CM;
    const rows = list
      .map(
        (t, i) => `
        <tr>
          <td class="center">${i + 1}</td>
          <td class="center bold">${t.code}</td>
          <td>${t.name}</td>
          <td>${t.product}</td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td class="center">${t.pt25}</td>
          <td class="center bold">${t.pt30}</td>
        </tr>`
      )
      .join('');

    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Mẫu TC-01 — Phụ lục 5 Quy chế 243/QĐ-THPTNT</div>
      <h2>DANH MỤC NHIỆM VỤ, SẢN PHẨM GIAO CHO TỔ</h2>
      <div class="center italic" style="margin-bottom:8pt;">Năm học 2026 - 2027 (Từ 01/9/2026 đến 31/5/2027)</div>
      <p style="margin:4pt 0;">Đơn vị: <b>${deptObj.name}</b> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Tổ trưởng: <b>${headName}</b></p>
      <table>
        <thead>
          <tr>
            <th style="width:4%">TT</th>
            <th style="width:7%">Mã</th>
            <th style="width:24%">Nhiệm vụ</th>
            <th style="width:20%">Sản phẩm, kết quả</th>
            <th style="width:12%">Chỉ tiêu tổ</th>
            <th style="width:8%">Thời hạn</th>
            <th style="width:9%">Minh chứng</th>
            <th style="width:8%">Phụ trách</th>
            <th style="width:4%">Cột 25</th>
            <th style="width:4%">Cột 30</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
          <tr>
            <td colspan="8" class="right bold">Cộng điểm B1</td>
            <td class="center bold">30</td>
            <td class="center bold">30</td>
          </tr>
        </tbody>
      </table>
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td class="center" style="width:50%"><b>TỔ TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${headName}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 20....</i><br/><b>HIỆU TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>Đào Văn Duẩn</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`TC01_Danh_muc_nhiem_vu_${deptObj.id}.doc`, 'Mẫu TC-01', html, true);
  };

  const exportTC02Word = (deptId) => {
    if (!canExportOrgForms(deptId)) {
      showToast('Chỉ Tổ trưởng và Lãnh đạo phụ trách Tổ mới có thẩm quyền xuất Mẫu TC-02 của Tổ.', 'error');
      return;
    }
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const orgEval = appData?.orgEvaluations?.[deptObj.id] || createDefaultOrgEval(deptObj);
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const phtName = allStaffArray.find((s) => s.id === deptObj.phtId)?.name || '';
    const st = calcOrgStats(deptObj.id);

    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Mẫu TC-02 — Phụ lục 5 Quy chế 243/QĐ-THPTNT</div>
      <h2>BẢN TỰ ĐÁNH GIÁ, ĐỀ XUẤT MỨC XẾP LOẠI CHẤT LƯỢNG CỦA TỔ</h2>
      <div class="center italic" style="margin-bottom:8pt;">Năm học 2026 - 2027</div>
      <p style="margin:4pt 0;">Tổ: <b>${deptObj.name}</b> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Tổ trưởng: <b>${headName}</b></p>
      <h3>I. KẾT QUẢ TỰ CHẤM ĐIỂM (chi tiết tại Mẫu TC-06)</h3>
      <table>
        <thead>
          <tr>
            <th style="width:10%">Mã</th>
            <th style="width:46%">Nội dung</th>
            <th style="width:12%">Điểm tối đa</th>
            <th style="width:12%">Tổ tự chấm</th>
            <th style="width:12%">Thẩm định</th>
            <th style="width:8%">Ghi chú</th>
          </tr>
        </thead>
        <tbody>
          <tr><td class="center bold">A</td><td class="bold">Cộng tiêu chí chung (A1 + A2 + A3)</td><td class="center bold">30,00</td><td class="center bold">${fmtVN(st.selfA)}</td><td class="center bold">${fmtVN(st.evalA)}</td><td></td></tr>
          <tr><td class="center bold">B</td><td class="bold">Cộng tiêu chí kết quả thực hiện nhiệm vụ (B1..B4)</td><td class="center bold">70,00</td><td class="center bold">${fmtVN(st.selfB)}</td><td class="center bold">${fmtVN(st.evalB)}</td><td></td></tr>
          <tr><td></td><td class="bold">TỔNG ĐIỂM (A + B)</td><td class="center bold">100,00</td><td class="center bold">${fmtVN(st.selfTotal)}</td><td class="center bold">${fmtVN(st.evalTotal)}</td><td></td></tr>
        </tbody>
      </table>
      <h3>II. ĐIỀU KIỆN XẾP LOẠI &amp; NHẬN XÉT</h3>
      <p style="margin:3pt 0;">• 100% nhiệm vụ hoàn thành đúng hạn: <b>${orgEval.condAllOnTime ? 'Đạt' : 'Chưa xác nhận'}</b> &nbsp;|&nbsp; ≥ 30% nhiệm vụ vượt mức: <b>${orgEval.cond30Exceeded ? 'Đạt' : 'Chưa xác nhận'}</b> &nbsp;|&nbsp; Khắc phục hết hạn chế: <b>${orgEval.condFixedIssues ? 'Đạt' : 'Chưa xác nhận'}</b></p>
      <p style="margin:3pt 0;">• Ưu điểm: ${orgEval.strengths || '...................................................................................................................'}</p>
      <p style="margin:3pt 0;">• Hạn chế &amp; biện pháp khắc phục: ${orgEval.weaknesses || '...........................................................................................'}</p>
      <p style="margin:3pt 0;">• Mức đề xuất xếp loại: <b>${st.rank}</b></p>
      <p style="margin:3pt 0;">• Ý kiến thẩm định của Phó Hiệu trưởng phụ trách: ${orgEval.phtComment || '...........................................................'}</p>
      <table class="no-border" style="margin-top:14pt;">
        <tr>
          <td class="center" style="width:50%"><b>TỔ TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${headName}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>PHÓ HIỆU TRƯỞNG PHỤ TRÁCH</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${phtName}</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`TC02_Ban_tu_danh_gia_${deptObj.id}.doc`, 'Mẫu TC-02', html, false);
  };

  const exportTC03Word = (deptId) => {
    if (!canExportOrgForms(deptId)) {
      showToast('Chỉ Tổ trưởng và Lãnh đạo phụ trách Tổ mới có thẩm quyền xuất Mẫu TC-03 của Tổ.', 'error');
      return;
    }
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const orgEval = appData?.orgEvaluations?.[deptObj.id] || createDefaultOrgEval(deptObj);
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const phtName = allStaffArray.find((s) => s.id === deptObj.phtId)?.name || '';
    const list = deptObj.id === 'VAN_PHONG' ? ORG_TASKS_VP : ORG_TASKS_CM;

    const rows = list
      .map((t, i) => {
        const tr = orgEval.taskTrack?.[t.code] || {};
        return `
        <tr>
          <td class="center">${i + 1}</td>
          <td class="center bold">${t.code}</td>
          <td>${t.name}</td>
          <td>${t.product}</td>
          <td>${tr.resultText || ''}</td>
          <td class="center">${tr.completionPct || 0}%</td>
          <td class="center">${tr.onTime !== false ? 'Đúng hạn' : 'Chậm'}</td>
          <td class="center">${tr.exceeded ? '✓' : ''}</td>
          <td class="center bold">${tr.level || 0}</td>
          <td class="center">${tr.evidenceCode || ''}</td>
        </tr>`;
      })
      .join('');

    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Mẫu TC-03 — Phụ lục 5 Quy chế 243/QĐ-THPTNT</div>
      <h2>SỔ THEO DÕI KẾT QUẢ THỰC HIỆN NHIỆM VỤ CỦA TỔ</h2>
      <div class="center italic" style="margin-bottom:8pt;">Đơn vị: ${deptObj.name} — Năm học 2026 - 2027</div>
      <table>
        <thead>
          <tr>
            <th style="width:4%">TT</th>
            <th style="width:7%">Mã</th>
            <th style="width:23%">Nhiệm vụ</th>
            <th style="width:16%">Chỉ tiêu giao</th>
            <th style="width:18%">Kết quả lũy kế</th>
            <th style="width:6%">Tỷ lệ</th>
            <th style="width:8%">Tiến độ</th>
            <th style="width:5%">Vượt</th>
            <th style="width:5%">Mức</th>
            <th style="width:8%">Mã MC</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td class="center" style="width:50%"><b>TỔ TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${headName}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>PHÓ HIỆU TRƯỞNG PHỤ TRÁCH</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${phtName}</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`TC03_So_theo_doi_nhiem_vu_${deptObj.id}.doc`, 'Mẫu TC-03', html, true);
  };

  const exportTC04Word = (deptId) => {
    if (!canExportOrgForms(deptId)) {
      showToast('Chỉ Tổ trưởng và Lãnh đạo phụ trách Tổ mới có thẩm quyền xuất Mẫu TC-04 của Tổ.', 'error');
      return;
    }
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Mẫu TC-04 — Phụ lục 5 Quy chế 243/QĐ-THPTNT</div>
      <h2>DANH MỤC MINH CHỨNG ĐÁNH GIÁ, XẾP LOẠI TỔ</h2>
      <div class="center italic" style="margin-bottom:8pt;">Đơn vị: ${deptObj.name} — Năm học 2026 - 2027</div>
      <table>
        <thead>
          <tr>
            <th style="width:5%">TT</th>
            <th style="width:14%">Mã minh chứng</th>
            <th style="width:30%">Tên minh chứng (văn bản, sản phẩm, dữ liệu)</th>
            <th style="width:14%">Số, ngày / thời điểm</th>
            <th style="width:18%">Nơi lưu (đường dẫn, hồ sơ)</th>
            <th style="width:19%">Dùng cho tiêu chí, nhiệm vụ</th>
          </tr>
        </thead>
        <tbody>
          ${[1, 2, 3, 4, 5, 6, 7, 8]
            .map(
              (n) => `<tr><td class="center">${n}</td><td></td><td></td><td></td><td></td><td></td></tr>`
            )
            .join('')}
        </tbody>
      </table>
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td style="width:60%"></td>
          <td class="center" style="width:40%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>TỔ TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${headName}</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`TC04_Danh_muc_minh_chung_${deptObj.id}.doc`, 'Mẫu TC-04', html, true);
  };

  const exportTC05Word = () => {
    if (!canExportSchoolSummaryForms) {
      showToast('Chỉ Hiệu trưởng, Phó Hiệu trưởng, Tổ trưởng Văn phòng tổng hợp và Admin mới có thẩm quyền xuất Mẫu TC-05 toàn Trường.', 'error');
      return;
    }
    const rows = DEPARTMENTS.map((d, i) => {
      const st = calcOrgStats(d.id);
      const aVal = st.evalA > 0 ? st.evalA : st.selfA;
      const bVal = st.evalB > 0 ? st.evalB : st.selfB;
      const totVal = st.evalTotal > 0 ? st.evalTotal : st.selfTotal;
      return `
        <tr>
          <td class="center">${i + 1}</td>
          <td class="bold">${d.name}</td>
          <td class="center">${fmtVN(aVal)}</td>
          <td class="center">${fmtVN(bVal)}</td>
          <td class="center bold">${fmtVN(totVal)}</td>
          <td class="center">${st.isEligibleHTXS ? '100%' : ''}</td>
          <td class="center">${st.isEligibleHTXS ? '≥ 30%' : ''}</td>
          <td class="center">${st.isEligibleHTXS ? 'Có' : 'Không'}</td>
          <td class="center">${st.rank}</td>
          <td class="center">${st.rank}</td>
          <td class="center bold">${st.rank}</td>
        </tr>`;
    }).join('');

    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Mẫu TC-05 — Phụ lục 5 Quy chế 243/QĐ-THPTNT</div>
      <h2>BẢNG TỔNG HỢP KẾT QUẢ ĐÁNH GIÁ, CÔNG NHẬN XẾP LOẠI CÁC TỔ</h2>
      <div class="center italic" style="margin-bottom:8pt;">Năm học 2026 - 2027 (Tối đa 01 Tổ Hoàn thành xuất sắc nhiệm vụ theo Điều 11 Quy chế)</div>
      <table>
        <thead>
          <tr>
            <th style="width:4%">TT</th>
            <th style="width:20%">Tổ</th>
            <th style="width:6%">A / 30</th>
            <th style="width:6%">B / 70</th>
            <th style="width:7%">Tổng</th>
            <th style="width:8%">Đúng hạn</th>
            <th style="width:8%">Vượt mức</th>
            <th style="width:8%">Đủ ĐK XS</th>
            <th style="width:11%">Tổ đề xuất</th>
            <th style="width:11%">Tập thể LĐ</th>
            <th style="width:11%">HT công nhận</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td class="center" style="width:50%"><b>NGƯỜI TỔNG HỢP</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>Lê Thị Thịnh</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>HIỆU TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>Đào Văn Duẩn</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml('TC05_Tong_hop_xep_loai_07_To_2026_2027.doc', 'Mẫu TC-05', html, true);
  };

  const exportTC06Word = (deptId) => {
    if (!canExportOrgForms(deptId)) {
      showToast('Chỉ Tổ trưởng và Lãnh đạo phụ trách Tổ mới có thẩm quyền xuất Mẫu TC-06 của Tổ.', 'error');
      return;
    }
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const orgEval = appData?.orgEvaluations?.[deptObj.id] || createDefaultOrgEval(deptObj);
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const phtName = allStaffArray.find((s) => s.id === deptObj.phtId)?.name || '';
    const st = calcOrgStats(deptObj.id);

    const rows = ORG_CRITERIA_25.map((c) => {
      const sc = orgEval.scores?.[c.id] || { selfLevel: 0, evalLevel: 0, evidenceCode: '' };
      const sPts = round2((c.max * (Number(sc.selfLevel) || 0)) / 4);
      const ePts = round2((c.max * (Number(sc.evalLevel) || 0)) / 4);
      return `
        <tr>
          <td class="center bold">${c.id}</td>
          <td>${c.name}</td>
          <td class="center bold">${fmtVN(c.max)}</td>
          <td class="center">${sc.selfLevel || 0}</td>
          <td class="center">${fmtVN(sPts)}</td>
          <td class="center">${sc.evalLevel || 0}</td>
          <td class="center bold">${fmtVN(ePts)}</td>
          <td class="center">${sc.evidenceCode || ''}</td>
        </tr>`;
    }).join('');

    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Mẫu TC-06 — Phụ lục 5 Quy chế 243/QĐ-THPTNT</div>
      <h2>BẢNG CHẤM CHI TIẾT CÁC TIÊU CHÍ CỦA TỔ</h2>
      <div class="center italic" style="margin-bottom:8pt;">Đơn vị: ${deptObj.name} — Năm học 2026 - 2027</div>
      <table>
        <thead>
          <tr>
            <th rowspan="2" style="width:8%">Mã</th>
            <th rowspan="2" style="width:46%">Tiêu chí</th>
            <th rowspan="2" style="width:8%">Tối đa</th>
            <th colspan="2">Tổ tự chấm</th>
            <th colspan="2">Thẩm định</th>
            <th rowspan="2" style="width:10%">Mã minh chứng</th>
          </tr>
          <tr>
            <th style="width:7%">Mức (0-4)</th>
            <th style="width:7%">Điểm</th>
            <th style="width:7%">Mức (0-4)</th>
            <th style="width:7%">Điểm</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
          <tr>
            <td colspan="2" class="right bold">TỔNG ĐIỂM (A + B)</td>
            <td class="center bold">100,00</td>
            <td></td>
            <td class="center bold">${fmtVN(st.selfTotal)}</td>
            <td></td>
            <td class="center bold">${fmtVN(st.evalTotal)}</td>
            <td></td>
          </tr>
        </tbody>
      </table>
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td class="center" style="width:50%"><b>TỔ TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${headName}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>PHÓ HIỆU TRƯỞNG PHỤ TRÁCH</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${phtName}</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`TC06_Bang_cham_chi_tiet_${deptObj.id}.doc`, 'Mẫu TC-06', html, false);
  };

  // ==========================================================================
  // 7C. XUẤT BIỂU MẪU EXCEL (.XLS) CÓ SẴN CÔNG THỨC TÍNH TỰ ĐỘNG
  // ==========================================================================
  const exportBM03Excel = (staffObj, qKey) => {
    if (!canExportPersonalForm(staffObj)) {
      showToast('Bạn không có thẩm quyền xuất Biểu mẫu 03 của cá nhân này.', 'error');
      return;
    }
    const deptName = DEPARTMENTS.find((d) => d.id === staffObj.dept)?.name || '';
    const q = staffObj.quarters?.[qKey] || { tasks: [] };
    const qNum = qKey.replace('Q', '');
    const startRow = 7;
    const endRow = startRow + q.tasks.length - 1;

    const rows = q.tasks
      .map((t, idx) => {
        const r = startRow + idx;
        const evText = [t.evidenceNote, ...(t.evidenceFiles || []).map((f) => f.driveUrl || f.name)]
          .filter(Boolean)
          .join('; ');
        return `
        <tr>
          <td class="center">${idx + 1}</td>
          <td class="center bold">${t.axis}</td>
          <td class="center bold">${t.code}</td>
          <td>${t.name}</td>
          <td class="num bold">${Number(t.assignedPoints) || 0}</td>
          <td>${evText}</td>
          <td class="center">${Number(t.selfSL) || 0}</td>
          <td class="center">${Number(t.selfCL) || 0}</td>
          <td class="center">${Number(t.selfTD) || 0}</td>
          <td class="num bold" x:fmla="=ROUND(E${r}*(G${r}*0.2+H${r}*0.65+I${r}*0.15)/100,2)"></td>
          <td class="center">${Number(t.evalSL) || 0}</td>
          <td class="center">${Number(t.evalCL) || 0}</td>
          <td class="center">${Number(t.evalTD) || 0}</td>
          <td class="pct" x:fmla="=ROUND(K${r}*0.2+L${r}*0.65+M${r}*0.15,2)"></td>
          <td class="num bold" x:fmla="=ROUND(E${r}*N${r}/100,2)"></td>
        </tr>`;
      })
      .join('');

    const totalRow = endRow + 1;
    const html = `
      <table>
        <tr class="no-border"><td colspan="15" class="center bold" style="font-size:13pt;">BẢNG THEO DÕI VÀ TÍNH ĐIỂM KPI QUÝ ${qNum} (BIỂU MẪU 03 — CÓ CÔNG THỨC TỰ ĐỘNG)</td></tr>
        <tr class="no-border"><td colspan="15" class="center">Họ và tên: <b>${staffObj.name}</b> — Chức vụ: <b>${staffObj.role} (${staffObj.code})</b> — Tổ: <b>${deptName}</b></td></tr>
        <tr class="no-border"><td colspan="15" class="center italic">Ghi chú: Nhập trực tiếp tỷ lệ vào các cột SL%, CL%, TĐ% (G..I hoặc K..M), Excel tự động tính KPI% và Điểm đạt. Có thể lưu tệp và nhập ngược lại phần mềm.</td></tr>
        <tr><td colspan="15"></td></tr>
        <tr>
          <th rowspan="2">TT</th>
          <th rowspan="2">Trục</th>
          <th rowspan="2">Mã SP</th>
          <th rowspan="2">Sản phẩm, công việc giao</th>
          <th rowspan="2">Điểm giao</th>
          <th rowspan="2">Minh chứng / Link Drive</th>
          <th colspan="4">Viên chức tự chấm</th>
          <th colspan="5">Người đánh giá chấm</th>
        </tr>
        <tr>
          <th>SL (%)</th>
          <th>CL (%)</th>
          <th>TĐ (%)</th>
          <th>Điểm đạt</th>
          <th>SL (%)</th>
          <th>CL (%)</th>
          <th>TĐ (%)</th>
          <th>KPI (%)</th>
          <th>Điểm đạt</th>
        </tr>
        ${rows}
        <tr>
          <td colspan="4" class="right bold">CỘNG ĐIỂM B QUÝ ${qNum}</td>
          <td class="num bold" x:fmla="=SUM(E${startRow}:E${endRow})"></td>
          <td></td>
          <td colspan="3"></td>
          <td class="num bold" x:fmla="=SUM(J${startRow}:J${endRow})"></td>
          <td colspan="4"></td>
          <td class="num bold" x:fmla="=SUM(O${startRow}:O${endRow})"></td>
        </tr>
        <tr>
          <td colspan="4" class="right bold">XẾP LOẠI QUÝ (ĐIỀU 24 QUY CHẾ)</td>
          <td colspan="5"></td>
          <td class="center bold" x:fmla='=IF(J${totalRow}>=63,"HTXS",IF(J${totalRow}>=49,"HTT",IF(J${totalRow}>=35,"HT","KHT")))'></td>
          <td colspan="4"></td>
          <td class="center bold" x:fmla='=IF(O${totalRow}>=63,"HTXS",IF(O${totalRow}>=49,"HTT",IF(O${totalRow}>=35,"HT","KHT")))'></td>
        </tr>
      </table>
    `;
    downloadExcelHtml(`BM03_KPI_${qKey}_${staffObj.name.replace(/\s+/g, '_')}.xls`, `BM03_${qKey}`, html);
  };

  const exportQuarterlyOrgSummaryExcel = (deptId, qKey) => {
    if (!canExportOrgForms(deptId)) {
      showToast('Chỉ Tổ trưởng và Lãnh đạo phụ trách Tổ mới có thẩm quyền xuất bảng này.', 'error');
      return;
    }
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const members = allStaffArray.filter((s) => s.dept === deptObj.id && !s.isPrincipal);
    const qNum = qKey.replace('Q', '');
    const startRow = 5;
    const endRow = startRow + members.length - 1;

    const rows = members
      .map((m, idx) => {
        const r = startRow + idx;
        const q = m.quarters?.[qKey] || { tasks: [] };
        const assigned = round2((q.tasks || []).reduce((s, t) => s + (Number(t.assignedPoints) || 0), 0));
        const selfPts = calcQuarterTotal(q.tasks, 'self');
        const evalPts = calcQuarterTotal(q.tasks, 'eval');
        return `
        <tr>
          <td class="center">${idx + 1}</td>
          <td class="bold">${m.name}</td>
          <td>${m.role}</td>
          <td class="center">${m.group === 4 ? 'HĐ' : `N${m.group}`}</td>
          <td class="num">${assigned}</td>
          <td class="num">${selfPts}</td>
          <td class="num bold">${evalPts}</td>
          <td class="pct" x:fmla="=IF(E${r}>0,ROUND(IF(G${r}>0,G${r},F${r})*100/E${r},2),0)"></td>
          <td class="center bold" x:fmla='=IF(IF(G${r}>0,G${r},F${r})>=63,"HTXS",IF(IF(G${r}>0,G${r},F${r})>=49,"HTT",IF(IF(G${r}>0,G${r},F${r})>=35,"HT","KHT")))'></td>
        </tr>`;
      })
      .join('');

    const html = `
      <table>
        <tr class="no-border"><td colspan="9" class="center bold" style="font-size:13pt;">BẢNG TỔNG HỢP KẾT QUẢ KPI QUÝ ${qNum} — ${deptObj.name.toUpperCase()}</td></tr>
        <tr class="no-border"><td colspan="9" class="center">Năm học 2026 - 2027 (Tự động tính tỷ lệ KPI% và xếp loại quý bằng công thức Excel)</td></tr>
        <tr class="no-border"><td colspan="9"></td></tr>
        <tr>
          <th>TT</th>
          <th>Họ và tên</th>
          <th>Chức vụ / Vị trí việc làm</th>
          <th>Nhóm</th>
          <th>Điểm giao</th>
          <th>Tự chấm</th>
          <th>Người ĐG chấm</th>
          <th>KPI (%)</th>
          <th>Xếp loại Quý</th>
        </tr>
        ${rows}
        <tr>
          <td colspan="4" class="right bold">ĐIỂM TRUNG BÌNH TOÀN TỔ</td>
          <td class="num bold" x:fmla="=AVERAGE(E${startRow}:E${endRow})"></td>
          <td class="num bold" x:fmla="=AVERAGE(F${startRow}:F${endRow})"></td>
          <td class="num bold" x:fmla="=AVERAGE(G${startRow}:G${endRow})"></td>
          <td class="pct bold" x:fmla="=AVERAGE(H${startRow}:H${endRow})"></td>
          <td></td>
        </tr>
      </table>
    `;
    downloadExcelHtml(`Tong_hop_KPI_Quy_${qNum}_${deptObj.id}.xls`, `TongHop_${qKey}`, html);
  };

  const exportBM07Excel = (staffObj) => {
    if (!canExportPersonalForm(staffObj)) {
      showToast('Bạn không có thẩm quyền xuất Biểu mẫu 07 của cá nhân này.', 'error');
      return;
    }
    const deptName = DEPARTMENTS.find((d) => d.id === staffObj.dept)?.name || '';
    const startRow = 6;
    const endRow = startRow + GENERAL_CRITERIA_30.length - 1;
    const rows = GENERAL_CRITERIA_30.map((g, idx) => {
      const val = staffObj.generalScores?.[g.id] || { self: 0, eval: 0 };
      return `
        <tr>
          <td class="center bold">${g.id}</td>
          <td>${g.name}</td>
          <td class="num bold">${g.max}</td>
          <td class="center">${val.self > 0 ? 'Đạt' : ''}</td>
          <td class="num">${Number(val.self) || 0}</td>
          <td class="center">${val.eval > 0 ? 'Đạt' : ''}</td>
          <td class="num bold">${Number(val.eval) || 0}</td>
        </tr>`;
    }).join('');

    const html = `
      <table>
        <tr class="no-border"><td colspan="7" class="center bold" style="font-size:13pt;">BẢNG CHẤM CHI TIẾT TIÊU CHÍ CHUNG (BIỂU MẪU 07 — 30 ĐIỂM)</td></tr>
        <tr class="no-border"><td colspan="7" class="center">Họ và tên: <b>${staffObj.name}</b> — Vị trí: <b>${staffObj.role}</b> — Tổ: <b>${deptName}</b></td></tr>
        <tr class="no-border"><td colspan="7"></td></tr>
        <tr>
          <th rowspan="2">Mã</th>
          <th rowspan="2">Nội dung tiêu chí chung (Phụ lục 2 Quy chế 243)</th>
          <th rowspan="2">Điểm tối đa</th>
          <th colspan="2">Viên chức tự chấm</th>
          <th colspan="2">Người đánh giá</th>
        </tr>
        <tr>
          <th>Mức</th>
          <th>Điểm</th>
          <th>Mức</th>
          <th>Điểm</th>
        </tr>
        ${rows}
        <tr>
          <td colspan="2" class="right bold">CỘNG TIÊU CHÍ CHUNG (A)</td>
          <td class="num bold" x:fmla="=SUM(C${startRow}:C${endRow})"></td>
          <td></td>
          <td class="num bold" x:fmla="=SUM(E${startRow}:E${endRow})"></td>
          <td></td>
          <td class="num bold" x:fmla="=SUM(G${startRow}:G${endRow})"></td>
        </tr>
      </table>
    `;
    downloadExcelHtml(`BM07_Tieu_chi_chung_${staffObj.name.replace(/\s+/g, '_')}.xls`, 'BM07', html);
  };

  const exportBM04Excel = (deptId) => {
    if (!canExportOrgForms(deptId)) {
      showToast('Chỉ Tổ trưởng và Lãnh đạo phụ trách Tổ mới có thẩm quyền xuất Biểu mẫu 04.', 'error');
      return;
    }
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const members = annualSummaryList.list.filter((s) => s.dept === deptObj.id && !s.isPrincipal);
    const startRow = 5;

    const rows = members
      .map((m, idx) => {
        const r = startRow + idx;
        return `
        <tr>
          <td class="center">${idx + 1}</td>
          <td class="bold">${m.name}</td>
          <td>${m.role} (${m.code})</td>
          <td class="center">${m.group === 4 ? 'HĐ' : m.group}</td>
          <td class="num">${m.b1}</td>
          <td class="num">${m.b2}</td>
          <td class="num" x:fmla="=ROUND(AVERAGE(E${r}:F${r}),2)"></td>
          <td class="num">${m.b3}</td>
          <td class="num bold" x:fmla="=ROUND(AVERAGE(E${r},F${r},H${r}),2)"></td>
          <td class="num bold">${m.aScore}</td>
          <td class="num bold" x:fmla="=ROUND(I${r}+J${r},2)"></td>
          <td class="center bold" x:fmla='=IF(K${r}>=90,"HTXS (dự kiến)",IF(K${r}>=70,"HTT",IF(K${r}>=50,"HT","KHT")))'></td>
        </tr>`;
      })
      .join('');

    const html = `
      <table>
        <tr class="no-border"><td colspan="12" class="center bold" style="font-size:13pt;">BẢNG THEO DÕI ĐIỂM CÁC KỲ VÀ TỔNG HỢP ĐIỂM NĂM (BIỂU MẪU 04)</td></tr>
        <tr class="no-border"><td colspan="12" class="center">${deptObj.name} — Năm học 2026 - 2027 (Tự động tính B 06 tháng, B năm, Điểm năm)</td></tr>
        <tr class="no-border"><td colspan="12"></td></tr>
        <tr>
          <th>TT</th>
          <th>Họ và tên</th>
          <th>Vị trí việc làm (mã)</th>
          <th>Nhóm</th>
          <th>B Quý I</th>
          <th>B Quý II</th>
          <th>B 06 tháng</th>
          <th>B Quý III</th>
          <th>B năm</th>
          <th>A / 30</th>
          <th>Điểm năm</th>
          <th>Xếp loại dự kiến</th>
        </tr>
        ${rows}
      </table>
    `;
    downloadExcelHtml(`BM04_Tong_hop_diem_nam_${deptObj.id}.xls`, 'BM04', html);
  };

  const exportBM06Excel = () => {
    if (!canExportSchoolSummaryForms) {
      showToast('Bạn không có thẩm quyền xuất Biểu mẫu 06 toàn Trường.', 'error');
      return;
    }
    const list = annualSummaryList.list;
    const startRow = 5;
    const rows = list
      .map((m, i) => {
        const r = startRow + i;
        const dName = DEPARTMENTS.find((d) => d.id === m.dept)?.name || '';
        return `
        <tr>
          <td class="center">${i + 1}</td>
          <td class="bold">${m.name}</td>
          <td>${m.role} (${m.code})</td>
          <td>${dName}</td>
          <td class="center">${m.group === 0 ? 'HT' : m.group === 4 ? 'HĐ' : `Nhóm ${m.group}`}</td>
          <td class="num">${m.bYear}</td>
          <td class="num">${m.aScore}</td>
          <td class="num bold" x:fmla="=ROUND(F${r}+G${r},2)"></td>
          <td class="center">${m.baseRank}</td>
          <td class="center bold">${m.finalRank}</td>
        </tr>`;
      })
      .join('');

    const html = `
      <table>
        <tr class="no-border"><td colspan="10" class="center bold" style="font-size:13pt;">BẢNG TỔNG HỢP KẾT QUẢ XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC TOÀN TRƯỜNG (BIỂU MẪU 06)</td></tr>
        <tr class="no-border"><td colspan="10" class="center">Trường THPT Nam Trực — Năm học 2026 - 2027 (Trần HTXS: ${appData.schoolExcellent25 ? '25% = [N/5]' : '20% = [N/6]'})</td></tr>
        <tr class="no-border"><td colspan="10"></td></tr>
        <tr>
          <th>TT</th>
          <th>Họ và tên</th>
          <th>Chức vụ / Vị trí việc làm</th>
          <th>Tổ</th>
          <th>Nhóm</th>
          <th>B năm (/70)</th>
          <th>A (/30)</th>
          <th>Tổng năm</th>
          <th>Mức đạt điều kiện</th>
          <th>Hiệu trưởng quyết định</th>
        </tr>
        ${rows}
      </table>
    `;
    downloadExcelHtml('BM06_Tong_hop_xep_loai_toan_Truong_2026_2027.xls', 'BM06_ToanTruong', html);
  };

  const exportTC06Excel = (deptId) => {
    if (!canExportOrgForms(deptId)) {
      showToast('Chỉ Tổ trưởng và Lãnh đạo phụ trách Tổ mới có thẩm quyền xuất Mẫu TC-06.', 'error');
      return;
    }
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const orgEval = appData?.orgEvaluations?.[deptObj.id] || createDefaultOrgEval(deptObj);
    const startRow = 6;
    const endRow = startRow + ORG_CRITERIA_25.length - 1;

    const rows = ORG_CRITERIA_25.map((c, idx) => {
      const r = startRow + idx;
      const sc = orgEval.scores?.[c.id] || { selfLevel: 0, evalLevel: 0, evidenceCode: '' };
      return `
        <tr>
          <td class="center bold">${c.id}</td>
          <td>${c.name}</td>
          <td class="num bold">${c.max}</td>
          <td class="center">${Number(sc.selfLevel) || 0}</td>
          <td class="num" x:fmla="=ROUND(C${r}*D${r}/4,2)"></td>
          <td class="center">${Number(sc.evalLevel) || 0}</td>
          <td class="num bold" x:fmla="=ROUND(C${r}*F${r}/4,2)"></td>
          <td class="center">${sc.evidenceCode || ''}</td>
        </tr>`;
    }).join('');

    const html = `
      <table>
        <tr class="no-border"><td colspan="8" class="center bold" style="font-size:13pt;">BẢNG CHẤM CHI TIẾT CÁC TIÊU CHÍ CỦA TỔ (MẪU TC-06 — CÓ CÔNG THỨC)</td></tr>
        <tr class="no-border"><td colspan="8" class="center">Đơn vị: <b>${deptObj.name}</b> — Năm học 2026 - 2027 (Nhập mức 0–4 vào cột D hoặc F, Excel tự quy đổi điểm)</td></tr>
        <tr class="no-border"><td colspan="8"></td></tr>
        <tr>
          <th rowspan="2">Mã</th>
          <th rowspan="2">Tiêu chí đánh giá chất lượng Tổ</th>
          <th rowspan="2">Tối đa</th>
          <th colspan="2">Tổ tự chấm</th>
          <th colspan="2">Thẩm định</th>
          <th rowspan="2">Mã minh chứng</th>
        </tr>
        <tr>
          <th>Mức (0-4)</th>
          <th>Điểm</th>
          <th>Mức (0-4)</th>
          <th>Điểm</th>
        </tr>
        ${rows}
        <tr>
          <td colspan="2" class="right bold">TỔNG ĐIỂM CỦA TỔ (A + B)</td>
          <td class="num bold" x:fmla="=SUM(C${startRow}:C${endRow})"></td>
          <td></td>
          <td class="num bold" x:fmla="=SUM(E${startRow}:E${endRow})"></td>
          <td></td>
          <td class="num bold" x:fmla="=SUM(G${startRow}:G${endRow})"></td>
          <td></td>
        </tr>
      </table>
    `;
    downloadExcelHtml(`TC06_Bang_cham_chi_tiet_${deptObj.id}.xls`, `TC06_${deptObj.id}`, html);
  };

  const loginAccounts = useMemo(() => {
    if (loginDept === 'BGH_ADMIN') {
      return allStaffArray
        .filter((s) => s.isPrincipal || s.isVicePrincipal)
        .sort((a, b) => a.id - b.id);
    }
    if (loginDept === 'ALL') return allStaffArray;
    return allStaffArray.filter((s) => s.dept === loginDept);
  }, [allStaffArray, loginDept]);

  const selectedLoginPreview = useMemo(() => {
    if (loginStaffId === 'ADMIN') {
      return {
        teachingLoad: 'Quản trị kỹ thuật hệ thống, CSDL Cloud & Nhật ký 85 tài khoản',
        specialTask: 'Hỗ trợ cấp lại mật khẩu, sao lưu dữ liệu & vận hành toàn Trường',
      };
    }
    return allStaffArray.find((s) => String(s.id) === String(loginStaffId)) || allStaffArray[0];
  }, [allStaffArray, loginStaffId]);

  const targetStaff =
    visibleStaffArray.find((s) => s.id === selectedStaffId) ||
    visibleStaffArray[0] ||
    allStaffArray[0];

  const activeDeptForQuarter =
    selectedDeptFilter !== 'ALL' ? selectedDeptFilter : targetStaff?.dept || 'TOAN_TIN';

  const deptQuarterReadiness = useMemo(() => {
    const deptObj = DEPARTMENTS.find((d) => d.id === activeDeptForQuarter) || DEPARTMENTS[0];
    const members = allStaffArray.filter(
      (s) => s.dept === deptObj.id && !s.isPrincipal && !s.isVicePrincipal
    );
    const pendingSelf = [];
    const pendingEval = [];
    members.forEach((m) => {
      const q = m.quarters?.[selectedQuarter] || { approvals: {} };
      if (!q.approvals?.step1) pendingSelf.push(m.name);
      if (!q.approvals?.step2) pendingEval.push(m.name);
    });
    const allMembersReady =
      members.length > 0 && pendingSelf.length === 0 && pendingEval.length === 0;
    return {
      deptObj,
      total: members.length,
      selfDone: members.length - pendingSelf.length,
      evalDone: members.length - pendingEval.length,
      pendingSelf,
      pendingEval,
      allMembersReady,
    };
  }, [allStaffArray, activeDeptForQuarter, selectedQuarter]);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginError('');
    if (loginStaffId === 'ADMIN') {
      if (loginPassword !== '123456' && loginPassword !== 'admin2026') {
        setLoginError('Mật khẩu Quản trị viên không chính xác (mặc định: 123456).');
        return;
      }
      setCurrentUserId('ADMIN');
      setSelectedDeptFilter('ALL');
      setSelectedStaffId(1);
      appendLog({ id: 'ADMIN', name: 'Quản trị hệ thống (Admin)', dept: 'TOAN_TRUONG' }, 'Đăng nhập hệ thống');
      return;
    }

    const found = allStaffArray.find((s) => String(s.id) === String(loginStaffId));
    if (!found) {
      setLoginError('Vui lòng chọn đúng Họ và tên CBGVNV.');
      return;
    }
    const expectedPw = found.password || '123456';
    if (loginPassword !== expectedPw) {
      setLoginError('Mật khẩu đăng nhập không chính xác. Nếu quên mật khẩu, vui lòng liên hệ Quản trị viên (Admin) để cấp lại.');
      return;
    }
    setCurrentUserId(found.id);
    setSelectedStaffId(found.id);
    if (found.id === 101) {
      setSelectedDeptFilter('ALL');
    } else if (found.isVicePrincipal) {
      const firstOrg = DEPARTMENTS.find((d) => d.phtId === found.id);
      setSelectedDeptFilter(firstOrg ? firstOrg.id : found.dept);
    } else {
      setSelectedDeptFilter(found.dept);
    }
    appendLog(found, 'Đăng nhập hệ thống');
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
          {/* BANNER ĐĂNG NHẬP: DÒNG 1 SỞ GD&ĐT CAO NHẤT -> DÒNG 2 HỆ THỐNG CỠ LỚN -> DÒNG 3 TRƯỜNG CĂN GIỮA */}
          <div className="bg-[#0e1a35] px-5 sm:px-7 py-6 border-b-4 border-emerald-400">
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
              {/* Logo bên trái */}
              <div className="p-1 rounded-full bg-white shadow-xl ring-2 ring-emerald-400/80 shrink-0">
                <NamTrucSchoolLogo className="w-20 h-20 sm:w-24 sm:h-24" />
              </div>

              {/* Khối 3 dòng tiêu đề căn giữa */}
              <div className="flex-1 flex flex-col items-center text-center">
                {/* Dòng 1: Cao nhất */}
                <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-white/10 border border-amber-300/40 text-amber-300 text-xs sm:text-[13px] font-extrabold tracking-wide uppercase">
                  <ShieldCheck className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>SỞ GD&amp;ĐT NINH BÌNH • NĂM HỌC 2026 – 2027</span>
                </div>

                {/* Dòng 2: Cỡ to hơn */}
                <div className="mt-2.5 text-lg sm:text-xl font-black text-white tracking-wide uppercase leading-snug">
                  HỆ THỐNG TIÊU CHÍ &amp; ĐÁNH GIÁ VIÊN CHỨC
                </div>

                {/* Dòng 3: Căn giữa */}
                <h1 className="mt-1.5 text-2xl sm:text-3xl font-black text-emerald-400 tracking-wider uppercase leading-none text-center w-full">
                  TRƯỜNG THPT NAM TRỰC
                </h1>
                <div className="mt-2.5 w-28 h-1 rounded-full bg-emerald-400 mx-auto" />
              </div>
            </div>
          </div>

          <form onSubmit={handleLoginSubmit} className="p-6 sm:p-7 space-y-4">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                1. Chọn Tổ chuyên môn / Bộ phận công tác
              </label>
              <select
                value={loginDept}
                onChange={(e) => {
                  const val = e.target.value;
                  setLoginDept(val);
                  if (val === 'BGH_ADMIN') {
                    const bghList = allStaffArray
                      .filter((s) => s.isPrincipal || s.isVicePrincipal)
                      .sort((a, b) => a.id - b.id);
                    if (bghList.length > 0) {
                      setLoginStaffId(String(bghList[0].id));
                      setLoginPassword(bghList[0].password ? '' : '123456');
                    } else {
                      setLoginStaffId('ADMIN');
                      setLoginPassword('123456');
                    }
                  } else {
                    const list =
                      val === 'ALL'
                        ? allStaffArray
                        : allStaffArray.filter((s) => s.dept === val);
                    if (list.length > 0) {
                      setLoginStaffId(String(list[0].id));
                      setLoginPassword(list[0].password ? '' : '123456');
                    }
                  }
                }}
                className="w-full p-3 rounded-xl border border-slate-300 bg-slate-50 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none"
              >
                <option value="BGH_ADMIN">★ Ban Giám hiệu &amp; Quản trị viên (04 tài khoản)</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
                <option value="ALL">Tất cả 07 Tổ &amp; Quản trị viên (85 tài khoản)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                2. Chọn Họ và tên CBGVNV / Quản trị viên
              </label>
              <select
                value={loginStaffId}
                onChange={(e) => {
                  const val = e.target.value;
                  setLoginStaffId(val);
                  if (val === 'ADMIN') {
                    setLoginPassword('123456');
                  } else {
                    const st = allStaffArray.find((s) => String(s.id) === val);
                    setLoginPassword(st && !st.password ? '123456' : '');
                  }
                }}
                className="w-full p-3 rounded-xl border-2 border-blue-300 bg-white text-sm font-extrabold text-blue-950 focus:ring-2 focus:ring-blue-600 outline-none"
              >
                {loginAccounts.map((s) => (
                  <option key={s.id} value={String(s.id)}>
                    {s.name} — {s.role} ({DEPARTMENTS.find((d) => d.id === s.dept)?.name})
                  </option>
                ))}
                {(loginDept === 'BGH_ADMIN' || loginDept === 'ALL') && (
                  <option value="ADMIN">★ Quản trị hệ thống (Admin — Toàn Trường)</option>
                )}
              </select>

              {selectedLoginPreview && (
                <div className="mt-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                  <div>
                    <b>Phân công:</b> {selectedLoginPreview.teachingLoad}
                  </div>
                  <div>
                    <b>Nhiệm vụ trọng tâm:</b> {selectedLoginPreview.specialTask}
                  </div>
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-extrabold text-slate-700">
                  3. Mật khẩu đăng nhập
                </label>
                <span className="text-[11px] font-bold text-emerald-700">
                  Mặc định ban đầu: 123456
                </span>
              </div>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Nhập mật khẩu cá nhân..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 text-sm font-bold focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              ĐĂNG NHẬP VÀO HỆ THỐNG
            </button>

            <button
              type="button"
              onClick={exportUserGuideWord}
              className="w-full py-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 font-bold text-xs flex items-center justify-center gap-2 transition"
            >
              <Download className="w-4 h-4 text-emerald-700" />
              Tải Tài liệu Hướng dẫn Sử dụng (.doc)
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // DỮ LIỆU ĐANG THAO TÁC SAU KHI ĐĂNG NHẬP
  // ==========================================================================
  const quarterObj = targetStaff?.quarters?.[selectedQuarter] || {
    tasks: [],
    approvals: { step1: null, step2: null, step3: null, step4: null },
  };

  const isQuarterLocked = Boolean(quarterObj.approvals?.step4);
  const canEditSelf =
    !isQuarterLocked &&
    (currentUser.id === 'ADMIN' || currentUser.id === targetStaff.id);
  const canEditEval =
    !isQuarterLocked &&
    (currentUser.id === 'ADMIN' || canDirectEvaluate(currentUser, targetStaff));

  const filteredStaffForSelect =
    selectedDeptFilter === 'ALL'
      ? visibleStaffArray
      : visibleStaffArray.filter((s) => s.dept === selectedDeptFilter);

  const handleUpdateTaskScore = (taskId, field, rawVal) => {
    const val = Math.max(0, Math.min(100, Number(rawVal) || 0));
    setIsDirty(true);
    setAppData((prev) => {
      const st = prev.staff[targetStaff.id];
      const q = st.quarters[selectedQuarter];
      return {
        ...prev,
        staff: {
          ...prev.staff,
          [targetStaff.id]: {
            ...st,
            quarters: {
              ...st.quarters,
              [selectedQuarter]: {
                ...q,
                tasks: q.tasks.map((t) => (t.id === taskId ? { ...t, [field]: val } : t)),
              },
            },
          },
        },
      };
    });
  };

  const handleUpdateAssignedPoints = (taskId, rawVal) => {
    const val = Math.max(0, Math.min(70, Number(rawVal) || 0));
    setIsDirty(true);
    setAppData((prev) => {
      const st = prev.staff[targetStaff.id];
      const q = st.quarters[selectedQuarter];
      return {
        ...prev,
        staff: {
          ...prev.staff,
          [targetStaff.id]: {
            ...st,
            quarters: {
              ...st.quarters,
              [selectedQuarter]: {
                ...q,
                tasks: q.tasks.map((t) =>
                  t.id === taskId ? { ...t, assignedPoints: round2(val) } : t
                ),
              },
            },
          },
        },
      };
    });
  };

  const handleToggleApproval = (stepKey) => {
    if (!currentUser || !targetStaff) return;
    const isAdmin = currentUser.id === 'ADMIN';
    const isPrincipal = currentUser.id === 101;
    let allowed = false;
    if (stepKey === 'step1') allowed = isAdmin || currentUser.id === targetStaff.id;
    if (stepKey === 'step2') allowed = isAdmin || canDirectEvaluate(currentUser, targetStaff);
    if (stepKey === 'step3') allowed = isAdmin || canApproveStep3(currentUser, targetStaff);
    if (stepKey === 'step4') allowed = isAdmin || isPrincipal;

    if (!allowed) {
      showToast('Bạn không thuộc thẩm quyền xác nhận bước phê duyệt này.', 'error');
      return;
    }

    if (isQuarterLocked && stepKey !== 'step4' && !isAdmin) {
      showToast('Kỳ đánh giá đã được Hiệu trưởng khóa sổ (Bước 4), không thể thay đổi.', 'error');
      return;
    }

    if (stepKey === 'step3' && !quarterObj.approvals?.step3 && !isAdmin) {
      if (!quarterObj.approvals?.step1 || !quarterObj.approvals?.step2) {
        showToast(
          'Chỉ thẩm định Bước 3 khi thành viên đã hoàn tất Tự chấm (Bước 1) và Tổ trưởng đã chấm (Bước 2).',
          'error'
        );
        return;
      }
    }

    const currentVal = quarterObj.approvals?.[stepKey];
    const nextVal = currentVal
      ? null
      : { by: currentUser.name, at: new Date().toLocaleString('vi-VN') };

    setIsDirty(true);
    setAppData((prev) => {
      const st = prev.staff[targetStaff.id];
      const q = st.quarters[selectedQuarter];
      return {
        ...prev,
        staff: {
          ...prev.staff,
          [targetStaff.id]: {
            ...st,
            quarters: {
              ...st.quarters,
              [selectedQuarter]: {
                ...q,
                approvals: { ...q.approvals, [stepKey]: nextVal },
              },
            },
          },
        },
      };
    });
    appendLog(
      currentUser,
      `${nextVal ? 'Xác nhận' : 'Hủy xác nhận'} ${stepKey.toUpperCase()} (${selectedQuarter}) cho ${targetStaff.name}`
    );
    showToast(
      nextVal
        ? `Đã xác nhận ${stepKey.toUpperCase()} cho ${targetStaff.name}!`
        : `Đã mở lại ${stepKey.toUpperCase()} cho ${targetStaff.name}.`
    );
  };

  const handleBulkApproveDeptStep3 = () => {
    const { deptObj, allMembersReady } = deptQuarterReadiness;
    if (currentUser.id !== 'ADMIN' && currentUser.id !== 101 && currentUser.id !== deptObj.phtId) {
      showToast('Chỉ Phó Hiệu trưởng phụ trách tổ hoặc Hiệu trưởng mới có quyền thẩm định cả tổ.', 'error');
      return;
    }
    if (!allMembersReady && currentUser.id !== 'ADMIN') {
      showToast(
        'Chưa thể thẩm định toàn bộ tổ: vẫn còn thành viên chưa hoàn thành Tự đánh giá (Bước 1) hoặc Tổ trưởng chưa chấm (Bước 2).',
        'error'
      );
      return;
    }
    const stamp = { by: currentUser.name, at: new Date().toLocaleString('vi-VN') };
    setAppData((prev) => {
      const updatedStaff = { ...prev.staff };
      Object.keys(updatedStaff).forEach((k) => {
        const st = updatedStaff[k];
        if (st.dept === deptObj.id && !st.isPrincipal && !st.isVicePrincipal) {
          const q = st.quarters[selectedQuarter];
          if (!q.approvals?.step4) {
            updatedStaff[k] = {
              ...st,
              quarters: {
                ...st.quarters,
                [selectedQuarter]: {
                  ...q,
                  approvals: { ...q.approvals, step3: stamp },
                },
              },
            };
          }
        }
      });
      return { ...prev, staff: updatedStaff };
    });
    appendLog(currentUser, `Thẩm định Bước 3 toàn bộ ${deptObj.name} (${selectedQuarter})`);
    showToast(`Đã xác nhận thẩm định Bước 3 cho toàn bộ thành viên ${deptObj.name} (${selectedQuarter})!`);
  };

  // Phân tích dữ liệu nhập ngược từ file Word BM 03 (.docx, .doc HTML, Copy-Paste)
  const parseBM03FromRows = (rows, sourcePref = bm03ImportSource) => {
    const matched = [];
    const preferEval =
      sourcePref === 'eval' || (sourcePref === 'auto' && canEditEval);

    quarterObj.tasks.forEach((t) => {
      const codeUpper = String(t.code).trim().toUpperCase();
      let foundRow = null;
      let codeIdx = -1;

      for (let r = 0; r < rows.length; r++) {
        const row = rows[r];
        const exactIdx = row.findIndex(
          (cell) => String(cell).trim().toUpperCase() === codeUpper
        );
        if (exactIdx !== -1) {
          foundRow = row;
          codeIdx = exactIdx;
          break;
        }
        const looseIdx = row.findIndex((cell) =>
          String(cell).toUpperCase().includes(codeUpper)
        );
        if (looseIdx !== -1) {
          foundRow = row;
          codeIdx = looseIdx;
          break;
        }
      }

      if (!foundRow || codeIdx === -1) return;

      const isValidPct = (n) => n !== null && n >= 0 && n <= 100;

      if (foundRow.length >= codeIdx + 7) {
        const sSL = parseNumVN(foundRow[codeIdx + 4]);
        const sCL = parseNumVN(foundRow[codeIdx + 5]);
        const sTD = parseNumVN(foundRow[codeIdx + 6]);
        const hasSelf = isValidPct(sSL) || isValidPct(sCL) || isValidPct(sTD);

        const eSL = foundRow.length > codeIdx + 8 ? parseNumVN(foundRow[codeIdx + 8]) : null;
        const eCL = foundRow.length > codeIdx + 9 ? parseNumVN(foundRow[codeIdx + 9]) : null;
        const eTD = foundRow.length > codeIdx + 10 ? parseNumVN(foundRow[codeIdx + 10]) : null;
        const hasEval = isValidPct(eSL) || isValidPct(eCL) || isValidPct(eTD);

        let picked = null;
        let pickedFrom = '';
        if (sourcePref === 'self' && hasSelf) {
          picked = [sSL ?? 0, sCL ?? 0, sTD ?? 0];
          pickedFrom = 'Tự chấm';
        } else if (sourcePref === 'eval' && hasEval) {
          picked = [eSL ?? 0, eCL ?? 0, eTD ?? 0];
          pickedFrom = 'Người ĐG';
        } else if (sourcePref === 'auto') {
          if (preferEval && hasEval) {
            picked = [eSL ?? 0, eCL ?? 0, eTD ?? 0];
            pickedFrom = 'Người ĐG';
          } else if (hasSelf) {
            picked = [sSL ?? 0, sCL ?? 0, sTD ?? 0];
            pickedFrom = 'Tự chấm';
          } else if (hasEval) {
            picked = [eSL ?? 0, eCL ?? 0, eTD ?? 0];
            pickedFrom = 'Người ĐG';
          }
        }

        if (picked) {
          const sl = Math.max(0, Math.min(100, picked[0]));
          const cl = Math.max(0, Math.min(100, picked[1]));
          const td = Math.max(0, Math.min(100, picked[2]));
          const kpi = round2(sl * 0.2 + cl * 0.65 + td * 0.15);
          const pts = round2(((Number(t.assignedPoints) || 0) * kpi) / 100);
          matched.push({
            taskId: t.id,
            code: t.code,
            name: t.name,
            sl,
            cl,
            td,
            kpi,
            pts,
            pickedFrom,
          });
          return;
        }
      }

      const joinedAfter = foundRow.slice(codeIdx).join(' ');
      const afterCode = joinedAfter.slice(
        joinedAfter.toUpperCase().indexOf(codeUpper) + codeUpper.length
      );
      const nums = (afterCode.match(/\b\d+(?:[.,]\d+)?\b/g) || [])
        .map((n) => parseNumVN(n))
        .filter((n) => isValidPct(n));
      if (nums.length >= 3) {
        const sl = nums[nums.length - 3];
        const cl = nums[nums.length - 2];
        const td = nums[nums.length - 1];
        const kpi = round2(sl * 0.2 + cl * 0.65 + td * 0.15);
        const pts = round2(((Number(t.assignedPoints) || 0) * kpi) / 100);
        matched.push({
          taskId: t.id,
          code: t.code,
          name: t.name,
          sl,
          cl,
          td,
          kpi,
          pts,
          pickedFrom: 'Văn bản',
        });
      }
    });

    setBm03PreviewRows(matched);
  };

  const parseBM03Text = (rawText, sourcePref = bm03ImportSource) => {
    const rows = /<table|<tr/i.test(String(rawText || ''))
      ? extractRowsFromHtmlString(rawText)
      : extractRowsFromPlainText(rawText);
    setBm03ParsedRows(rows);
    parseBM03FromRows(rows, sourcePref);
  };

  const applyBM03Import = () => {
    if (bm03PreviewRows.length === 0) {
      showToast('Chưa nhận diện được dòng điểm hợp lệ nào từ dữ liệu đã nạp.', 'error');
      return;
    }
    const targetFieldPrefix = canEditEval ? 'eval' : 'self';
    setIsDirty(true);
    setAppData((prev) => {
      const st = prev.staff[targetStaff.id];
      const q = st.quarters[selectedQuarter];
      return {
        ...prev,
        staff: {
          ...prev.staff,
          [targetStaff.id]: {
            ...st,
            quarters: {
              ...st.quarters,
              [selectedQuarter]: {
                ...q,
                tasks: q.tasks.map((t) => {
                  const m = bm03PreviewRows.find((r) => r.taskId === t.id);
                  if (!m) return t;
                  return {
                    ...t,
                    [`${targetFieldPrefix}SL`]: m.sl,
                    [`${targetFieldPrefix}CL`]: m.cl,
                    [`${targetFieldPrefix}TD`]: m.td,
                  };
                }),
              },
            },
          },
        },
      };
    });
    setBm03ImportModal(false);
    setBm03PasteText('');
    setBm03ParsedRows([]);
    setBm03FileName('');
    setBm03ImportError('');
    setBm03PreviewRows([]);
    appendLog(currentUser, `Nhập điểm từ file BM 03 (${selectedQuarter}) cho ${targetStaff.name}`);
    showToast(`Đã nhập thành công ${bm03PreviewRows.length} đầu việc từ Biểu mẫu 03!`);
  };

  // Phân tích dữ liệu nhập ngược từ file Word BM 07 (.docx, .doc HTML, Copy-Paste)
  const parseBM07FromRows = (rows) => {
    const isEvalMode = currentUser.id === 'ADMIN' || canDirectEvaluate(currentUser, targetStaff);
    const matched = [];
    GENERAL_CRITERIA_30.forEach((g) => {
      const codeLower = g.id.toLowerCase();
      const foundRow = rows.find((row) =>
        row.some((cell) => String(cell).trim().toLowerCase() === codeLower)
      );
      if (!foundRow) return;
      const codeIdx = foundRow.findIndex(
        (cell) => String(cell).trim().toLowerCase() === codeLower
      );
      if (foundRow.length >= codeIdx + 5) {
        const selfVal = parseNumVN(foundRow[codeIdx + 4]);
        const evalVal = foundRow.length > codeIdx + 6 ? parseNumVN(foundRow[codeIdx + 6]) : null;
        const okSelf = selfVal !== null && selfVal >= 0 && selfVal <= g.max;
        const okEval = evalVal !== null && evalVal >= 0 && evalVal <= g.max;
        const picked = isEvalMode
          ? okEval
            ? evalVal
            : okSelf
            ? selfVal
            : null
          : okSelf
          ? selfVal
          : okEval
          ? evalVal
          : null;
        if (picked !== null) {
          matched.push({ id: g.id, name: g.name, max: g.max, val: picked });
          return;
        }
      }
      const nums = foundRow
        .slice(codeIdx + 2)
        .map((c) => parseNumVN(c))
        .filter((n) => n !== null && n >= 0 && n <= g.max);
      if (nums.length > 0) {
        matched.push({ id: g.id, name: g.name, max: g.max, val: nums[nums.length - 1] });
      }
    });
    setBm07PreviewRows(matched);
  };

  const parseBM07Text = (rawText) => {
    const rows = /<table|<tr/i.test(String(rawText || ''))
      ? extractRowsFromHtmlString(rawText)
      : extractRowsFromPlainText(rawText);
    parseBM07FromRows(rows);
  };

  const applyBM07Import = () => {
    if (bm07PreviewRows.length === 0) {
      showToast('Chưa nhận diện được dòng điểm hợp lệ nào từ Biểu mẫu 07.', 'error');
      return;
    }
    const isEvalMode = currentUser.id === 'ADMIN' || canDirectEvaluate(currentUser, targetStaff);
    const modeKey = isEvalMode ? 'eval' : 'self';
    setIsDirty(true);
    setAppData((prev) => {
      const st = prev.staff[targetStaff.id];
      const nextG = { ...st.generalScores };
      bm07PreviewRows.forEach((r) => {
        nextG[r.id] = { ...(nextG[r.id] || { self: 0, eval: 0 }), [modeKey]: r.val };
      });
      return {
        ...prev,
        staff: {
          ...prev.staff,
          [targetStaff.id]: { ...st, generalScores: nextG },
        },
      };
    });
    setBm07ImportModal(false);
    setBm07PasteText('');
    setBm07ImportError('');
    setBm07PreviewRows([]);
    appendLog(currentUser, `Nhập điểm từ file BM 07 cho ${targetStaff.name}`);
    showToast(`Đã nhập ${bm07PreviewRows.length} tiêu chí chung từ Biểu mẫu 07!`);
  };

  // Phân tích dữ liệu nhập ngược từ file Word TC-06 (.docx, .doc HTML, Copy-Paste)
  const parseTC06FromRows = (rows) => {
    const deptInfo = DEPARTMENTS.find((d) => d.id === selectedOrgId) || DEPARTMENTS[0];
    const isEvalOrg =
      currentUser.id === 'ADMIN' || currentUser.id === 101 || currentUser.id === deptInfo.phtId;
    const matched = [];
    ORG_CRITERIA_25.forEach((c) => {
      const codeUpper = c.id.toUpperCase();
      const foundRow = rows.find((row) =>
        row.some((cell) => String(cell).trim().toUpperCase() === codeUpper)
      );
      if (!foundRow) return;
      const codeIdx = foundRow.findIndex(
        (cell) => String(cell).trim().toUpperCase() === codeUpper
      );
      if (foundRow.length >= codeIdx + 4) {
        const sLv = parseNumVN(foundRow[codeIdx + 3]);
        const eLv = foundRow.length > codeIdx + 5 ? parseNumVN(foundRow[codeIdx + 5]) : null;
        const okS = sLv !== null && Number.isInteger(sLv) && sLv >= 0 && sLv <= 4;
        const okE = eLv !== null && Number.isInteger(eLv) && eLv >= 0 && eLv <= 4;
        const picked = isEvalOrg
          ? okE
            ? eLv
            : okS
            ? sLv
            : null
          : okS
          ? sLv
          : okE
          ? eLv
          : null;
        if (picked !== null) {
          matched.push({ id: c.id, name: c.name, level: picked });
          return;
        }
      }
      const lvs = foundRow
        .slice(codeIdx + 2)
        .map((v) => parseNumVN(v))
        .filter((n) => n !== null && Number.isInteger(n) && n >= 0 && n <= 4);
      if (lvs.length > 0) {
        matched.push({ id: c.id, name: c.name, level: lvs[lvs.length - 1] });
      }
    });
    setTc06PreviewRows(matched);
  };

  const parseTC06Text = (rawText) => {
    const rows = /<table|<tr/i.test(String(rawText || ''))
      ? extractRowsFromHtmlString(rawText)
      : extractRowsFromPlainText(rawText);
    parseTC06FromRows(rows);
  };

  const applyTC06Import = () => {
    if (tc06PreviewRows.length === 0) {
      showToast('Chưa nhận diện được mức điểm 0–4 hợp lệ nào từ Mẫu TC-06.', 'error');
      return;
    }
    const deptInfo = DEPARTMENTS.find((d) => d.id === selectedOrgId) || DEPARTMENTS[0];
    const isEvalOrg =
      currentUser.id === 'ADMIN' || currentUser.id === 101 || currentUser.id === deptInfo.phtId;
    const fieldKey = isEvalOrg ? 'evalLevel' : 'selfLevel';
    setIsDirty(true);
    setAppData((prev) => {
      const cur = prev?.orgEvaluations?.[selectedOrgId] || createDefaultOrgEval(deptInfo);
      const nextScores = { ...cur.scores };
      tc06PreviewRows.forEach((r) => {
        nextScores[r.id] = { ...(nextScores[r.id] || {}), [fieldKey]: r.level };
      });
      return {
        ...prev,
        orgEvaluations: {
          ...(prev.orgEvaluations || {}),
          [selectedOrgId]: { ...cur, scores: nextScores },
        },
      };
    });
    setTc06ImportModal(false);
    setTc06PasteText('');
    setTc06ImportError('');
    setTc06PreviewRows([]);
    appendLog(currentUser, `Nhập điểm từ file TC-06 cho ${deptInfo.name}`);
    showToast(`Đã nhập ${tc06PreviewRows.length} tiêu chí đánh giá Tổ từ Mẫu TC-06!`);
  };

  const qTotalAssigned = round2(
    quarterObj.tasks.reduce((sum, t) => sum + (Number(t.assignedPoints) || 0), 0)
  );
  const qTotalSelf = calcQuarterTotal(quarterObj.tasks, 'self');
  const qTotalEval = calcQuarterTotal(quarterObj.tasks, 'eval');

  // ==========================================================================
  // GIAO DIỆN CHÍNH SAU KHI ĐĂNG NHẬP
  // ==========================================================================
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 pb-12">
      {/* TOAST THÔNG BÁO */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-2xl shadow-xl border text-xs font-bold flex items-center gap-2 ${
            toast.type === 'error'
              ? 'bg-red-900 text-white border-red-700'
              : toast.type === 'info'
              ? 'bg-blue-900 text-white border-blue-700'
              : 'bg-emerald-900 text-white border-emerald-700'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
          <span>{toast.msg}</span>
        </div>
      )}

      {/* HEADER TRƯỜNG THPT NAM TRỰC */}
      <header className="bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 text-white border-b-2 border-emerald-400 shadow-lg sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-0.5 rounded-full bg-white shadow-md ring-2 ring-emerald-400/70 shrink-0">
              <NamTrucSchoolLogo className="w-11 h-11 sm:w-12 sm:h-12" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="text-[11px] sm:text-xs font-bold text-white/90 uppercase">
                  HỆ THỐNG TIÊU CHÍ &amp; ĐÁNH GIÁ VIÊN CHỨC —
                </span>
                <span className="text-sm sm:text-lg font-black text-emerald-400 tracking-wide uppercase">
                  TRƯỜNG THPT NAM TRỰC
                </span>
              </div>
              <div className="text-[11px] text-slate-300 mt-0.5 truncate">
                Đang đăng nhập: <b className="text-amber-300">{currentUser.name}</b> ({currentUser.role})
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={exportUserGuideWord}
              className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold flex items-center gap-1"
            >
              <HelpCircle className="w-3.5 h-3.5 text-amber-300" />
              Hướng dẫn (.doc)
            </button>
            <button
              onClick={handlePullFromCloud}
              disabled={cloudLoading}
              className="px-2.5 py-1.5 rounded-xl bg-blue-700 hover:bg-blue-600 text-white text-xs font-bold flex items-center gap-1"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${cloudLoading ? 'animate-spin' : ''}`} />
              Tải từ Cloud
            </button>
            <button
              onClick={handlePushToCloud}
              disabled={cloudLoading}
              className="px-2.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1"
            >
              <Cloud className="w-3.5 h-3.5" />
              Đẩy lên Cloud
            </button>
            {currentUser.id !== 'ADMIN' && (
              <button
                onClick={() => {
                  setPwForm({ oldPw: '', newPw: '', confirmPw: '' });
                  setChangePwModal(true);
                }}
                className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-amber-400/40 text-amber-300 text-xs font-bold flex items-center gap-1"
              >
                <KeyRound className="w-3.5 h-3.5" />
                Đổi MK
              </button>
            )}
            <button
              onClick={() => {
                appendLog(currentUser, 'Đăng xuất khỏi hệ thống');
                setCurrentUserId(null);
              }}
              className="px-2.5 py-1.5 rounded-xl bg-red-900/70 hover:bg-red-800 border border-red-400/30 text-red-100 text-xs font-bold flex items-center gap-1"
            >
              <LogOut className="w-3.5 h-3.5" />
              Thoát
            </button>
          </div>
        </div>

        {/* THANH MENU 07 PHÂN HỆ */}
        <div className="bg-slate-900/90 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap gap-1.5">
            {[
              { id: 'overview', label: '1. Tổng quan & Quy chế', icon: BookOpen },
              { id: 'kpi', label: '2. KPI Quý (BM 02 & 03)', icon: ClipboardCheck },
              { id: 'annual', label: '3. Xếp loại Năm (BM 01 & 07)', icon: Award },
              { id: 'orgs', label: '4. Đánh giá 07 Tổ (TC-01..06)', icon: Building2 },
              { id: 'exports', label: '5. Xuất Biểu mẫu Word', icon: FileText },
              { id: 'admin', label: '6. Hồ sơ & Cloud', icon: Users },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                    activeTab === tab.id
                      ? 'bg-emerald-500 text-slate-950 shadow'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}

            {(currentUser.id === 'ADMIN' || currentUser.id === 101) && (
              <button
                onClick={() => setActiveTab('logs')}
                className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                  activeTab === 'logs'
                    ? 'bg-amber-400 text-slate-950 shadow'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-400/40 hover:bg-amber-500/30'
                }`}
              >
                <History className="w-3.5 h-3.5" />
                7. Nhật ký Admin
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-6 space-y-6">
        {/* ================================================================== */}
        {/* PHÂN HỆ 1: TỔNG QUAN & QUY CHẾ ĐÁNH GIÁ TRƯỜNG THPT NAM TRỰC       */}
        {/* ================================================================== */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900 uppercase">
                    TỔNG QUAN HỆ THỐNG ĐÁNH GIÁ VIÊN CHỨC — NĂM HỌC 2026 – 2027
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Áp dụng Quy chế số 243/QĐ-THPTNT ngày 26/11/2026, Nghị định 233/2026/NĐ-CP, Quy định 227-QĐ/TW và Thông tư 99/2026/TT-BGDĐT
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(isGlobalViewer || currentUser.isVicePrincipal || currentUser.isHead) && (
                    <button
                      onClick={exportPositionCatalogsWord}
                      className="px-3.5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                    >
                      <Download className="w-4 h-4" />
                      Tải 17 Danh mục VTVL (.doc)
                    </button>
                  )}
                  <button
                    onClick={() => setActiveTab('kpi')}
                    className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                  >
                    <ClipboardCheck className="w-4 h-4" />
                    Vào chấm điểm KPI Quý →
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200">
                  <div className="text-xs font-bold text-blue-700">Quy mô nhân sự</div>
                  <div className="text-2xl font-black text-blue-950 mt-1">84 CBGVNV</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">07 Tổ • 33 lớp (1.448 HS)</div>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
                  <div className="text-xs font-bold text-emerald-700">Cấu trúc 06 Trục (Mục B)</div>
                  <div className="text-2xl font-black text-emerald-950 mt-1">70,00 điểm</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">12–13 đầu việc/vị trí • 6 Trục</div>
                </div>
                <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200">
                  <div className="text-xs font-bold text-indigo-700">Tiêu chí chung (Mục A)</div>
                  <div className="text-2xl font-black text-indigo-950 mt-1">30,00 điểm</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">03 Nhóm (10đ + 10đ + 10đ = 30đ)</div>
                </div>
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
                  <div className="text-xs font-bold text-amber-800">Công thức KPI công việc</div>
                  <div className="text-sm font-black text-amber-950 mt-1.5">
                    SL×20% + CL×65% + TĐ×15%
                  </div>
                  <div className="text-[11px] text-slate-600 mt-1">Vượt: 100% • Đạt: 90%</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="font-extrabold text-slate-900">1. Danh mục công việc cá nhân hóa</div>
                  <p className="text-slate-600">
                    Đầy đủ 17 vị trí việc làm (12–13 đầu việc/vị trí = 70,00đ), tự động gắn lớp dạy, chủ nhiệm, HSG, IELTS, KHKT, CLB của từng người.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="font-extrabold text-slate-900">2. Thẩm định của Phó Hiệu trưởng</div>
                  <p className="text-slate-600">
                    PHT trực tiếp chấm điểm Tổ trưởng của 03 tổ phụ trách và mở khóa thẩm định toàn bộ Tổ khi 100% thành viên đã đánh giá xong.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="font-extrabold text-slate-900">3. Lưu trữ Biên bản &amp; Tổng hợp</div>
                  <p className="text-slate-600">
                    Hỗ trợ xuất trực tiếp tệp Word (.doc) Biên bản họp &amp; Bảng tổng hợp đánh giá Tổ sau mỗi Quý và cuối Năm học.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* PHÂN HỆ 2: THEO DÕI & CHẤM ĐIỂM KPI QUÝ (BM 02 & BM 03)            */}
        {/* ================================================================== */}
        {activeTab === 'kpi' && (
          <div className="space-y-5">
            {/* Bộ chọn Hồ sơ, Tổ, Quý và nút Xuất/Nhập Word */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                    1. Tổ chuyên môn / Văn phòng
                  </label>
                  <select
                    value={selectedDeptFilter}
                    disabled={visibleDepartments.length <= 1}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSelectedDeptFilter(val);
                      const list =
                        val === 'ALL'
                          ? visibleStaffArray
                          : visibleStaffArray.filter((s) => s.dept === val);
                      if (list.length > 0) setSelectedStaffId(list[0].id);
                    }}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-semibold disabled:opacity-90"
                  >
                    {isGlobalViewer && (
                      <option value="ALL">Toàn Trường (07 Tổ — 84 CBGVNV)</option>
                    )}
                    {visibleDepartments.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                    2. Hồ sơ Viên chức / Người lao động
                  </label>
                  <select
                    value={selectedStaffId}
                    disabled={filteredStaffForSelect.length <= 1}
                    onChange={(e) => setSelectedStaffId(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-sm font-bold text-blue-900 disabled:bg-slate-50"
                  >
                    {filteredStaffForSelect.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} — {s.role}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                    3. Kỳ đánh giá theo Quý
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { id: 'Q1', label: 'Quý I (9–11/26)' },
                      { id: 'Q2', label: 'Quý II (12–2/27)' },
                      { id: 'Q3', label: 'Quý III (3–5/27)' },
                    ].map((q) => (
                      <button
                        key={q.id}
                        onClick={() => setSelectedQuarter(q.id)}
                        className={`py-2 px-2 rounded-xl text-xs font-bold border transition ${
                          selectedQuarter === q.id
                            ? 'bg-blue-700 text-white border-blue-700 shadow'
                            : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        {q.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Thông báo phạm vi quyền hạn cho Phó Hiệu trưởng */}
              {currentUser.isVicePrincipal && !targetStaff.isHead && targetStaff.id !== currentUser.id && (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-950">
                  <b>Lưu ý thẩm quyền Phó Hiệu trưởng:</b> PHT chỉ trực tiếp chấm điểm cá nhân cho <b>Tổ trưởng</b>. Đối với thành viên trong tổ, PHT kiểm tra minh chứng và thực hiện <b>Thẩm định toàn bộ Tổ (Bước 3)</b> sau khi 100% thành viên đã tự đánh giá và Tổ trưởng đã chấm điểm xong.
                </div>
              )}

              {/* Thanh tiến độ thẩm định cả Tổ dành cho Phó Hiệu trưởng / Hiệu trưởng / Tổ trưởng */}
              {(currentUser.isVicePrincipal || currentUser.isHead || isGlobalViewer) && (
                <div className="p-3.5 rounded-xl bg-indigo-50/80 border border-indigo-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="space-y-0.5">
                    <div className="font-extrabold text-indigo-950">
                      Tiến độ đánh giá {deptQuarterReadiness.deptObj.name} ({selectedQuarter}):{' '}
                      <span className="text-blue-700">
                        Tự chấm (B1): {deptQuarterReadiness.selfDone}/{deptQuarterReadiness.total}
                      </span>{' '}
                      •{' '}
                      <span className="text-emerald-700">
                        Tổ trưởng/PHT chấm (B2): {deptQuarterReadiness.evalDone}/{deptQuarterReadiness.total}
                      </span>
                    </div>
                    {!deptQuarterReadiness.allMembersReady ? (
                      <div className="text-[11px] text-amber-800">
                        Chưa hoàn tất đánh giá:{' '}
                        {deptQuarterReadiness.pendingSelf.length > 0 && (
                          <span>
                            Chưa tự chấm ({deptQuarterReadiness.pendingSelf.slice(0, 4).join(', ')}
                            {deptQuarterReadiness.pendingSelf.length > 4 ? '...' : ''});{' '}
                          </span>
                        )}
                        {deptQuarterReadiness.pendingEval.length > 0 && (
                          <span>
                            Chưa chấm B2 ({deptQuarterReadiness.pendingEval.slice(0, 4).join(', ')}
                            {deptQuarterReadiness.pendingEval.length > 4 ? '...' : ''})
                          </span>
                        )}
                      </div>
                    ) : (
                      <div className="text-[11px] text-emerald-800 font-semibold">
                        ✓ 100% thành viên trong tổ đã hoàn thành tự đánh giá &amp; chấm điểm Bước 2 — Đủ điều kiện PHT thẩm định cả tổ!
                      </div>
                    )}
                  </div>

                  {(currentUser.isVicePrincipal || isGlobalViewer) && (
                    <button
                      type="button"
                      onClick={handleBulkApproveDeptStep3}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow transition ${
                        deptQuarterReadiness.allMembersReady || currentUser.id === 'ADMIN'
                          ? 'bg-indigo-700 hover:bg-indigo-800 text-white'
                          : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      <ShieldCheck className="w-4 h-4" />
                      Thẩm định toàn bộ {deptQuarterReadiness.deptObj.name} (Bước 3)
                    </button>
                  )}
                </div>
              )}

              {/* Thông tin phân công & Xuất biểu mẫu cá nhân + Tổng hợp/Biên bản Quý của Tổ */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="space-y-1">
                  <div>
                    <span className="font-bold text-slate-900">{targetStaff.name}</span> •{' '}
                    <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold">
                      {targetStaff.code}
                    </span>{' '}
                    • Danh mục:{' '}
                    <span className="font-bold text-indigo-700">
                      {POSITION_CATALOGS.find((c) => c.id === targetStaff.catalogId)?.title || targetStaff.catalogId} ({quarterObj.tasks.length} đầu việc)
                    </span>
                  </div>
                  <div className="text-slate-600">
                    <b>Phân công:</b> {targetStaff.teachingLoad} — <i>{targetStaff.specialTask}</i>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {canExportPersonalForm(targetStaff) && (
                    <>
                      <button
                        onClick={() => exportBM02Word(targetStaff, selectedQuarter)}
                        className="px-3 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-300 text-indigo-900 font-bold text-xs flex items-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        BM 02 (.doc)
                      </button>
                      <button
                        onClick={() => exportBM03Word(targetStaff, selectedQuarter)}
                        className="px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-300 text-blue-900 font-bold text-xs flex items-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        BM 03 (.doc)
                      </button>
                      <button
                        onClick={() => exportBM03Excel(targetStaff, selectedQuarter)}
                        className="px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 font-bold text-xs flex items-center gap-1.5"
                      >
                        <FileSpreadsheet className="w-3.5 h-3.5" />
                        BM 03 Excel (.xls)
                      </button>
                    </>
                  )}
                  {canExportOrgForms(targetStaff.dept) && (
                    <>
                      <button
                        onClick={() => exportQuarterlyOrgSummaryWord(targetStaff.dept, selectedQuarter)}
                        className="px-3 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-300 text-teal-900 font-bold text-xs flex items-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Tổng hợp Tổ {selectedQuarter} (.doc)
                      </button>
                      <button
                        onClick={() => exportQuarterlyOrgSummaryExcel(targetStaff.dept, selectedQuarter)}
                        className="px-3 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-300 text-teal-900 font-bold text-xs flex items-center gap-1.5"
                      >
                        <FileSpreadsheet className="w-3.5 h-3.5" />
                        Tổng hợp Tổ (.xls)
                      </button>
                      <button
                        onClick={() => exportQuarterlyOrgMinutesWord(targetStaff.dept, selectedQuarter)}
                        className="px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-950 font-bold text-xs flex items-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Biên bản họp Tổ {selectedQuarter} (.doc)
                      </button>
                    </>
                  )}
                  {(canEditSelf || canEditEval) && (
                    <button
                      onClick={() => setBm03ImportModal(true)}
                      className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Nhập từ file BM 03
                    </button>
                  )}
                </div>
              </div>

              {/* Thanh Phê duyệt 4 giai đoạn (Chỉ hiển thị nút thao tác đúng thẩm quyền người đăng nhập) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {[
                  {
                    key: 'step1',
                    title: '1. Viên chức tự chấm',
                    btnLabel: '✓ Xác nhận tự chấm',
                    ownerHint: 'Thẩm quyền: Viên chức tự xác nhận',
                  },
                  {
                    key: 'step2',
                    title: '2. Cấp trên trực tiếp chấm',
                    btnLabel: '✓ Xác nhận chấm điểm',
                    ownerHint: 'Thẩm quyền: Cấp trên trực tiếp',
                  },
                  {
                    key: 'step3',
                    title: '3. Lãnh đạo phụ trách thẩm định',
                    btnLabel: '✓ Xác nhận thẩm định',
                    ownerHint: 'Thẩm quyền: PHT/HT phụ trách',
                  },
                  {
                    key: 'step4',
                    title: '4. Hiệu trưởng duyệt & khóa sổ',
                    btnLabel: '✓ Duyệt & khóa sổ',
                    ownerHint: 'Thẩm quyền: Hiệu trưởng',
                  },
                ].map((st) => {
                  const info = quarterObj.approvals?.[st.key];
                  const isAdmin = currentUser.id === 'ADMIN';
                  const isPrincipal = currentUser.id === 101;
                  const hasStepAuthority =
                    (st.key === 'step1' && (isAdmin || currentUser.id === targetStaff.id)) ||
                    (st.key === 'step2' && (isAdmin || canDirectEvaluate(currentUser, targetStaff))) ||
                    (st.key === 'step3' && (isAdmin || canApproveStep3(currentUser, targetStaff))) ||
                    (st.key === 'step4' && (isAdmin || isPrincipal));

                  const lockedByStep4 = isQuarterLocked && st.key !== 'step4' && !isAdmin;
                  const waitingStep12 =
                    st.key === 'step3' &&
                    !info &&
                    !isAdmin &&
                    (!quarterObj.approvals?.step1 || !quarterObj.approvals?.step2);

                  return (
                    <div
                      key={st.key}
                      className={`p-3 rounded-xl border text-xs flex flex-col justify-between gap-2 ${
                        info
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                          : hasStepAuthority
                          ? 'bg-blue-50/40 border-blue-200 text-slate-800'
                          : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      <div className="font-extrabold">{st.title}</div>
                      {info ? (
                        <div className="text-[11px] text-emerald-800">
                          ✓ <b>{info.by}</b> ({info.at})
                        </div>
                      ) : (
                        <div className="text-[11px] text-slate-400">Chưa xác nhận</div>
                      )}

                      {!hasStepAuthority ? (
                        <div className="w-full py-1.5 px-2 rounded-lg bg-slate-100 border border-slate-200 text-slate-500 text-center text-[11px] font-semibold">
                          {st.ownerHint}
                        </div>
                      ) : lockedByStep4 ? (
                        <div className="w-full py-1.5 px-2 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-center text-[11px] font-bold flex items-center justify-center gap-1">
                          <Lock className="w-3 h-3" /> Đã khóa sổ Bước 4
                        </div>
                      ) : waitingStep12 ? (
                        <div className="w-full py-1.5 px-2 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-center text-[11px] font-semibold">
                          Chờ xong Bước 1 &amp; Bước 2
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleToggleApproval(st.key)}
                          className={`w-full py-1.5 rounded-lg font-bold text-[11px] transition ${
                            info
                              ? 'bg-white border border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                              : 'bg-blue-700 text-white hover:bg-blue-800 shadow-sm'
                          }`}
                        >
                          {info ? 'Hủy xác nhận / Mở lại' : st.btnLabel}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* BẢNG CHẤM ĐIỂM KPI QUÝ (BIỂU MẪU 03) */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-4 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-extrabold uppercase">
                    BẢNG THEO DÕI &amp; TÍNH ĐIỂM KPI {selectedQuarter} — {targetStaff.name}
                  </h3>
                  <div className="text-[11px] text-slate-300">
                    Tổng điểm giao: <b className={qTotalAssigned === 70 ? 'text-emerald-400' : 'text-amber-300'}>{qTotalAssigned.toFixed(2)}/70.00đ</b> ({quarterObj.tasks.length} đầu việc) • Tự chấm: <b className="text-sky-300">{qTotalSelf.toFixed(2)}đ</b> • Người ĐG chấm: <b className="text-emerald-300">{qTotalEval.toFixed(2)}đ</b> ({getQuarterRankFull(qTotalEval > 0 ? qTotalEval : qTotalSelf)})
                  </div>
                </div>
                {isQuarterLocked && (
                  <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400 text-amber-300 text-xs font-bold flex items-center gap-1">
                    <Lock className="w-3.5 h-3.5" /> Đã khóa sổ bởi Hiệu trưởng
                  </span>
                )}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-2.5 text-center w-10">TT</th>
                      <th className="p-2.5 w-20">Trục / Mã</th>
                      <th className="p-2.5 min-w-[230px]">Sản phẩm, công việc giao</th>
                      <th className="p-2.5 text-center w-20">Điểm giao</th>
                      <th className="p-2.5 w-44">Minh chứng trực tuyến</th>
                      <th className="p-2.5 text-center bg-blue-50/70 w-44">Viên chức tự chấm (SL/CL/TĐ %)</th>
                      <th className="p-2.5 text-center bg-emerald-50/70 w-44">Người ĐG chấm (SL/CL/TĐ %)</th>
                      <th className="p-2.5 text-center w-28">Kết quả đạt</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {quarterObj.tasks.map((t, idx) => {
                      const selfRes = calcTaskKPI(t, 'self');
                      const evalRes = calcTaskKPI(t, 'eval');
                      const hasEvidence =
                        Boolean(t.evidenceNote?.trim()) || (t.evidenceFiles || []).length > 0;
                      return (
                        <tr key={t.id} className="hover:bg-slate-50/80 align-top">
                          <td className="p-2.5 text-center font-bold">{idx + 1}</td>
                          <td className="p-2.5">
                            <span className="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 font-extrabold text-[10px]">
                              {t.axis}
                            </span>
                            <div className="font-mono font-bold text-slate-700 mt-1">{t.code}</div>
                          </td>
                          <td className="p-2.5 space-y-1">
                            <div className="font-bold text-slate-900">{t.name}</div>
                            <div className="text-[11px] text-slate-500">
                              <b>SL:</b> {t.quantity} • <b>Hạn:</b> {t.deadline}
                            </div>
                          </td>
                          <td className="p-2.5 text-center">
                            <input
                              type="number"
                              step="0.5"
                              min="0"
                              max="70"
                              disabled={!canEditEval}
                              value={t.assignedPoints}
                              onChange={(e) => handleUpdateAssignedPoints(t.id, e.target.value)}
                              className="w-16 p-1.5 text-center font-extrabold border border-slate-300 rounded-lg bg-white disabled:bg-slate-100"
                            />
                          </td>
                          <td className="p-2.5">
                            <div className="text-[10px] text-slate-500 mb-1 line-clamp-2">
                              {t.evidence}
                            </div>
                            <button
                              type="button"
                              onClick={() => setEvidenceModal({ taskId: t.id })}
                              className={`w-full py-1.5 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 border ${
                                hasEvidence
                                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                                  : 'bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100'
                              }`}
                            >
                              <FileText className="w-3 h-3" />
                              {hasEvidence
                                ? `Đã nộp (${(t.evidenceFiles || []).length} tệp)`
                                : 'Nộp minh chứng'}
                            </button>
                          </td>
                          <td className="p-2.5 bg-blue-50/40">
                            <div className="grid grid-cols-3 gap-1">
                              {['selfSL', 'selfCL', 'selfTD'].map((f) => (
                                <input
                                  key={f}
                                  type="number"
                                  min="0"
                                  max="100"
                                  disabled={!canEditSelf}
                                  value={t[f]}
                                  onChange={(e) => handleUpdateTaskScore(t.id, f, e.target.value)}
                                  className="w-full p-1.5 text-center font-bold border border-blue-300 rounded-lg bg-white disabled:bg-slate-100"
                                />
                              ))}
                            </div>
                          </td>
                          <td className="p-2.5 bg-emerald-50/40">
                            <div className="grid grid-cols-3 gap-1">
                              {['evalSL', 'evalCL', 'evalTD'].map((f) => (
                                <input
                                  key={f}
                                  type="number"
                                  min="0"
                                  max="100"
                                  disabled={!canEditEval}
                                  value={t[f]}
                                  onChange={(e) => handleUpdateTaskScore(t.id, f, e.target.value)}
                                  className="w-full p-1.5 text-center font-bold border border-emerald-300 rounded-lg bg-white disabled:bg-slate-100"
                                />
                              ))}
                            </div>
                          </td>
                          <td className="p-2.5 text-center space-y-0.5">
                            <div className="text-[11px] font-bold text-blue-700">
                              TC: {selfRes.pts.toFixed(2)}đ
                            </div>
                            <div className="text-xs font-extrabold text-emerald-700">
                              ĐG: {evalRes.pts.toFixed(2)}đ
                            </div>
                            <div className="text-[10px] text-slate-500">
                              KPI: {evalRes.kpi.toFixed(1)}%
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* THANH NÚT BẤM LƯU DỮ LIỆU CUỐI BẢNG KPI QUÝ */}
              <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs">
                  {isDirty ? (
                    <span className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 font-bold">
                      ● Có dữ liệu vừa nhập chưa bấm Lưu
                    </span>
                  ) : lastSavedAt ? (
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 font-bold">
                      ✓ Đã lưu dữ liệu lúc {lastSavedAt}
                    </span>
                  ) : (
                    <span className="text-slate-500">
                      Sau khi nhập xong điểm SL% / CL% / TĐ%, bấm nút <b>Lưu dữ liệu</b> để xác nhận lưu.
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleExplicitSave(`KPI ${selectedQuarter} — ${targetStaff.name}`, false)
                    }
                    className="px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 shadow transition"
                  >
                    <Save className="w-4 h-4" />
                    Lưu dữ liệu Quý {selectedQuarter.replace('Q', '')}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleExplicitSave(`KPI ${selectedQuarter} — ${targetStaff.name}`, true)
                    }
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow transition"
                  >
                    <Cloud className="w-4 h-4" />
                    Lưu &amp; Đẩy lên Cloud
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* PHÂN HỆ 3: XẾP LOẠI CUỐI NĂM (BIỂU MẪU 01, 04, 05, 06, 07)         */}
        {/* ================================================================== */}
        {activeTab === 'annual' && (() => {
          const allowSelfA = currentUser.id === 'ADMIN' || currentUser.id === targetStaff.id;
          const allowEvalA = currentUser.id === 'ADMIN' || canDirectEvaluate(currentUser, targetStaff);
          const annualTableList = isGlobalViewer
            ? annualSummaryList.list
            : currentUser.isVicePrincipal
            ? annualSummaryList.list.filter((x) =>
                visibleDepartments.some((d) => d.id === x.dept)
              )
            : annualSummaryList.list.filter((x) => x.dept === currentUser.dept);

          return (
            <div className="space-y-6">
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900">
                      CHẤM TIÊU CHÍ CHUNG CUỐI NĂM (30 ĐIỂM — BIỂU MẪU 07) &amp; TỔNG HỢP XẾP LOẠI
                    </h2>
                    <p className="text-xs text-slate-500">
                      Đang xem hồ sơ: <b>{targetStaff.name}</b> ({targetStaff.role})
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <select
                      value={selectedStaffId}
                      disabled={visibleStaffArray.length <= 1}
                      onChange={(e) => setSelectedStaffId(Number(e.target.value))}
                      className="p-2 rounded-xl border border-slate-300 text-xs font-bold disabled:bg-slate-50"
                    >
                      {visibleStaffArray.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} — {s.role}
                        </option>
                      ))}
                    </select>
                    {canExportPersonalForm(targetStaff) && (
                      <button
                        onClick={() => exportBM07Word(targetStaff)}
                        className="px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-300 text-blue-900 font-bold text-xs flex items-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Xuất BM 07 (.doc)
                      </button>
                    )}
                    {(allowSelfA || allowEvalA) && (
                      <button
                        onClick={() => setBm07ImportModal(true)}
                        className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        Nhập điểm từ file BM 07
                      </button>
                    )}
                    {canExportPersonalForm(targetStaff) && (
                      <button
                        onClick={() => exportBM01Word(targetStaff)}
                        className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 shadow"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Xuất BM 01 (Phiếu xếp loại .doc)
                      </button>
                    )}
                  </div>
                </div>

                <div className="overflow-x-auto max-h-[460px] border border-slate-200 rounded-xl">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-100 font-bold text-slate-700 sticky top-0 border-b border-slate-200">
                      <tr>
                        <th className="p-2.5 text-center w-10">TT</th>
                        <th className="p-2.5">Họ và tên</th>
                        <th className="p-2.5">Tổ công tác</th>
                        <th className="p-2.5 text-center">Nhóm</th>
                        <th className="p-2.5 text-center">B Q.I</th>
                        <th className="p-2.5 text-center">B Q.II</th>
                        <th className="p-2.5 text-center">B Q.III</th>
                        <th className="p-2.5 text-center">B Năm</th>
                        <th className="p-2.5 text-center">A / 30</th>
                        <th className="p-2.5 text-center">Tổng Năm</th>
                        <th className="p-2.5 text-center">Xếp loại</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {annualTableList.map((st, idx) => (
                        <tr key={st.id} className="hover:bg-slate-50">
                          <td className="p-2 text-center">{idx + 1}</td>
                          <td className="p-2 font-bold text-slate-900">{st.name}</td>
                          <td className="p-2 text-slate-600">
                            {DEPARTMENTS.find((d) => d.id === st.dept)?.name}
                          </td>
                          <td className="p-2 text-center font-semibold">
                            {st.group === 0 ? 'HT' : st.group === 4 ? 'HĐLĐ' : `Nhóm ${st.group}`}
                          </td>
                          <td className="p-2 text-center">{st.b1.toFixed(2)}</td>
                          <td className="p-2 text-center">{st.b2.toFixed(2)}</td>
                          <td className="p-2 text-center">{st.b3.toFixed(2)}</td>
                          <td className="p-2 text-center font-bold text-blue-700">{st.bYear.toFixed(2)}</td>
                          <td className="p-2 text-center font-bold text-indigo-700">{st.aScore.toFixed(2)}</td>
                          <td className="p-2 text-center font-extrabold text-slate-900">{st.totalYear.toFixed(2)}</td>
                          <td className="p-2 text-center">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                                st.finalRank === 'Hoàn thành xuất sắc NV'
                                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                                  : st.finalRank === 'Hoàn thành tốt nhiệm vụ'
                                  ? 'bg-emerald-100 text-emerald-900'
                                  : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {st.finalRank}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* BẢNG CHẤM CHI TIẾT TIÊU CHÍ CHUNG 30 ĐIỂM (BIỂU MẪU 07) */}
                <div className="pt-2 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-extrabold text-slate-900">
                      BẢNG CHẤM CHI TIẾT TIÊU CHÍ CHUNG (BIỂU MẪU 07 — TỐI ĐA 30,00 ĐIỂM)
                    </h3>
                    <div className="text-xs font-bold text-indigo-800">
                      Tự chấm: {calcGeneralTotal(targetStaff.generalScores, 'self').toFixed(2)}đ • Người ĐG: {calcGeneralTotal(targetStaff.generalScores, 'eval').toFixed(2)}đ
                    </div>
                  </div>
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-100 font-bold text-slate-700 border-b border-slate-200">
                        <tr>
                          <th className="p-2.5 w-14 text-center">Mã</th>
                          <th className="p-2.5">Nội dung tiêu chí chung (Phụ lục 2 Quy chế 243)</th>
                          <th className="p-2.5 text-center w-20">Tối đa</th>
                          <th className="p-2.5 text-center bg-blue-50 w-28">Tự chấm</th>
                          <th className="p-2.5 text-center bg-emerald-50 w-28">Người ĐG</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {GENERAL_CRITERIA_30.map((g) => {
                          const sc = targetStaff.generalScores?.[g.id] || { self: 0, eval: 0 };
                          const updateGen = (modeKey, rawVal) => {
                            const v = Math.max(0, Math.min(g.max, Number(rawVal) || 0));
                            setIsDirty(true);
                            setAppData((prev) => {
                              const st = prev.staff[targetStaff.id];
                              return {
                                ...prev,
                                staff: {
                                  ...prev.staff,
                                  [targetStaff.id]: {
                                    ...st,
                                    generalScores: {
                                      ...st.generalScores,
                                      [g.id]: { ...(st.generalScores?.[g.id] || { self: 0, eval: 0 }), [modeKey]: round2(v) },
                                    },
                                  },
                                },
                              };
                            });
                          };
                          return (
                            <tr key={g.id} className="hover:bg-slate-50">
                              <td className="p-2 text-center font-mono font-bold">{g.id}</td>
                              <td className="p-2">
                                <div className="text-[10px] text-indigo-600 font-bold">{g.group}</div>
                                <div className="text-slate-800">{g.name}</div>
                              </td>
                              <td className="p-2 text-center font-bold">{g.max.toFixed(2)}</td>
                              <td className="p-2 text-center bg-blue-50/40">
                                <input
                                  type="number"
                                  step="0.25"
                                  min="0"
                                  max={g.max}
                                  disabled={!allowSelfA}
                                  value={sc.self}
                                  onChange={(e) => updateGen('self', e.target.value)}
                                  className="w-20 p-1.5 text-center font-bold border border-blue-300 rounded-lg bg-white disabled:bg-slate-100"
                                />
                              </td>
                              <td className="p-2 text-center bg-emerald-50/40">
                                <input
                                  type="number"
                                  step="0.25"
                                  min="0"
                                  max={g.max}
                                  disabled={!allowEvalA}
                                  value={sc.eval}
                                  onChange={(e) => updateGen('eval', e.target.value)}
                                  className="w-20 p-1.5 text-center font-bold border border-emerald-300 rounded-lg bg-white disabled:bg-slate-100"
                                />
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* THANH LƯU DỮ LIỆU & XUẤT BIỂU MẪU TỔNG HỢP CUỐI NĂM */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {isGlobalViewer && (
                      <div className="text-xs font-bold text-indigo-800 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-200">
                        Trần HTXS ({appData.schoolExcellent25 ? '25%' : '20%'}): Nhóm 1 = {annualSummaryList.quotas[1]} • Nhóm 2 = {annualSummaryList.quotas[2]} • Nhóm 3 = {annualSummaryList.quotas[3]}
                      </div>
                    )}
                    {canExportOrgForms(targetStaff.dept) && (
                      <>
                        <button
                          onClick={() => exportBM04Word(targetStaff.dept)}
                          className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-300 text-blue-900 font-bold text-xs flex items-center gap-1"
                        >
                          <Download className="w-3.5 h-3.5" />
                          BM 04 Tổng hợp Tổ (.doc)
                        </button>
                        <button
                          onClick={() => exportBM05Word(targetStaff.dept)}
                          className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-300 text-indigo-900 font-bold text-xs flex items-center gap-1"
                        >
                          <Download className="w-3.5 h-3.5" />
                          BM 05 Biên bản họp Tổ (.doc)
                        </button>
                      </>
                    )}
                    {canExportSchoolSummaryForms && (
                      <button
                        onClick={exportBM06Word}
                        className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center gap-1 shadow"
                      >
                        <Download className="w-3.5 h-3.5" />
                        BM 06 Toàn Trường (.doc)
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleExplicitSave(`Xếp loại Năm & BM 07 — ${targetStaff.name}`, false)}
                      className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                    >
                      <Save className="w-4 h-4" />
                      Lưu dữ liệu Năm
                    </button>
                    <button
                      type="button"
                      onClick={() => handleExplicitSave(`Xếp loại Năm & BM 07 — ${targetStaff.name}`, true)}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                    >
                      <Cloud className="w-4 h-4" />
                      Lưu &amp; Đẩy lên Cloud
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* ================================================================== */}
        {/* PHÂN HỆ 4: ĐÁNH GIÁ 07 TỔ CHUYÊN MÔN & VĂN PHÒNG (TC-01..06)       */}
        {/* ================================================================== */}
        {activeTab === 'orgs' && (() => {
          const deptInfo = DEPARTMENTS.find((d) => d.id === selectedOrgId) || DEPARTMENTS[0];
          const orgEval = appData?.orgEvaluations?.[selectedOrgId] || createDefaultOrgEval(deptInfo);
          const headObj = allStaffArray.find((s) => s.id === deptInfo.headId);
          const phtObj = allStaffArray.find((s) => s.id === deptInfo.phtId);
          const orgStats = calcOrgStats(selectedOrgId);

          const orgMembers = allStaffArray.filter(
            (s) => s.dept === deptInfo.id && !s.isPrincipal && !s.isVicePrincipal
          );
          const pendingOrgMembers = orgMembers.filter((m) => {
            const q1Done = Boolean(m.quarters?.Q1?.approvals?.step1);
            const gSelfDone = calcGeneralTotal(m.generalScores, 'self') > 0;
            return !q1Done && !gSelfDone;
          });
          const pendingHeadEvalMembers = orgMembers.filter((m) => {
            const q1Eval = Boolean(m.quarters?.Q1?.approvals?.step2);
            const gEvalDone = calcGeneralTotal(m.generalScores, 'eval') > 0;
            return !q1Eval && !gEvalDone;
          });
          const allOrgMembersEvaluated =
            orgMembers.length > 0 &&
            pendingOrgMembers.length === 0 &&
            pendingHeadEvalMembers.length === 0;

          const allowOrgSelf =
            currentUser.id === 'ADMIN' || currentUser.id === deptInfo.headId;
          const isPhtOrHtForOrg =
            currentUser.id === 'ADMIN' ||
            currentUser.id === 101 ||
            currentUser.id === deptInfo.phtId;
          const allowOrgEval =
            currentUser.id === 'ADMIN' || (isPhtOrHtForOrg && allOrgMembersEvaluated);

          const updateOrgField = (patch) => {
            setIsDirty(true);
            setAppData((prev) => {
              const cur = prev?.orgEvaluations?.[selectedOrgId] || createDefaultOrgEval(deptInfo);
              return {
                ...prev,
                orgEvaluations: {
                  ...(prev.orgEvaluations || {}),
                  [selectedOrgId]: { ...cur, ...patch },
                },
              };
            });
          };

          const orgTasksList = deptInfo.id === 'VAN_PHONG' ? ORG_TASKS_VP : ORG_TASKS_CM;

          return (
            <div className="space-y-5">
              {/* Khung tiêu đề, chọn Tổ & Xuất/Nhập Word */}
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900">
                      4. ĐÁNH GIÁ, XẾP LOẠI CHẤT LƯỢNG TỔ CHUYÊN MÔN &amp; TỔ VĂN PHÒNG (PHỤ LỤC 5)
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Tổ trưởng: <b>{headObj?.name}</b> • Lãnh đạo phụ trách thẩm định: <b>{phtObj?.name}</b> • Tổng điểm Tổ: <b>{orgStats.evalTotal > 0 ? orgStats.evalTotal.toFixed(2) : orgStats.selfTotal.toFixed(2)}/100đ</b> ({orgStats.rank})
                    </p>
                  </div>
                  <select
                    value={selectedOrgId}
                    disabled={visibleDepartments.length <= 1}
                    onChange={(e) => setSelectedOrgId(e.target.value)}
                    className="p-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-bold text-blue-900 disabled:opacity-90"
                  >
                    {visibleDepartments.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Cảnh báo điều kiện thẩm định Tổ của Phó Hiệu trưởng */}
                {isPhtOrHtForOrg && !allOrgMembersEvaluated && (
                  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-950 space-y-1">
                    <div className="font-extrabold">
                      ⏳ Cột Thẩm định của Phó Hiệu trưởng đang tạm khóa (chờ thành viên trong tổ hoàn tất đánh giá):
                    </div>
                    <div>
                      • Thành viên đã tự đánh giá: <b>{orgMembers.length - pendingOrgMembers.length}/{orgMembers.length}</b> người
                      {pendingOrgMembers.length > 0 && (
                        <span> (Chưa tự chấm: {pendingOrgMembers.map((m) => m.name).join(', ')})</span>
                      )}
                    </div>
                    <div>
                      • Tổ trưởng đã chấm điểm: <b>{orgMembers.length - pendingHeadEvalMembers.length}/{orgMembers.length}</b> người
                      {pendingHeadEvalMembers.length > 0 && (
                        <span> (Chưa chấm: {pendingHeadEvalMembers.map((m) => m.name).join(', ')})</span>
                      )}
                    </div>
                  </div>
                )}

                {/* Cụm nút Xuất Word & Nhập ngược từ file Word TC-06 (Chỉ hiển thị theo thẩm quyền cấp Tổ / Lãnh đạo) */}
                {(canExportOrgForms(selectedOrgId) || canExportSchoolSummaryForms) ? (
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-xs font-extrabold text-slate-700 mr-1">Biểu mẫu &amp; Biên bản lưu trữ Tổ:</span>
                      {canExportOrgForms(selectedOrgId) && (
                        <>
                          <button onClick={() => exportTC01Word(selectedOrgId)} className="px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-300 text-blue-900 text-xs font-bold flex items-center gap-1"><Download className="w-3.5 h-3.5" />TC-01</button>
                          <button onClick={() => exportTC03Word(selectedOrgId)} className="px-2.5 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 border border-sky-300 text-sky-900 text-xs font-bold flex items-center gap-1"><Download className="w-3.5 h-3.5" />TC-03</button>
                          <button onClick={() => exportTC04Word(selectedOrgId)} className="px-2.5 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 border border-teal-300 text-teal-900 text-xs font-bold flex items-center gap-1"><Download className="w-3.5 h-3.5" />TC-04</button>
                          <button onClick={() => exportTC06Word(selectedOrgId)} className="px-2.5 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-300 text-indigo-900 text-xs font-bold flex items-center gap-1"><Download className="w-3.5 h-3.5" />TC-06 (.doc)</button>
                          <button onClick={() => exportTC02Word(selectedOrgId)} className="px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center gap-1"><Download className="w-3.5 h-3.5" />TC-02</button>
                          <button onClick={() => exportBM04Word(selectedOrgId)} className="px-2.5 py-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 border border-purple-300 text-purple-900 text-xs font-bold flex items-center gap-1"><Download className="w-3.5 h-3.5" />BM 04 Tổ</button>
                          <button onClick={() => exportBM05Word(selectedOrgId)} className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-300 text-rose-900 text-xs font-bold flex items-center gap-1"><Download className="w-3.5 h-3.5" />BM 05 Biên bản</button>
                        </>
                      )}
                      {canExportSchoolSummaryForms && (
                        <button onClick={exportTC05Word} className="px-2.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-1"><Download className="w-3.5 h-3.5" />TC-05 (07 Tổ)</button>
                      )}
                    </div>
                    {(allowOrgSelf || allowOrgEval) && (
                      <button
                        onClick={() => setTc06ImportModal(true)}
                        className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        Nhập điểm từ file TC-06
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
                    <b>Chế độ xem tiến độ Tổ:</b> Thẩm quyền xuất hồ sơ &amp; biên bản đánh giá Tổ (<code>TC-01</code> đến <code>TC-06</code>, <code>BM 04</code>, <code>BM 05</code>) thuộc <b>Tổ trưởng</b> và <b>Lãnh đạo phụ trách Tổ</b> theo Điều 6 Quy chế 243/QĐ-THPTNT.
                  </div>
                )}

                {/* Chuyển đổi 2 bảng trực tuyến của Tổ */}
                <div className="flex gap-2">
                  <button
                    onClick={() => setOrgSubTab('TC06')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border ${
                      orgSubTab === 'TC06'
                        ? 'bg-blue-700 text-white border-blue-700'
                        : 'bg-slate-50 text-slate-700 border-slate-300'
                    }`}
                  >
                    Bảng 1: Chấm 25 tiêu chí Tổ (Mẫu TC-06 — 100 điểm)
                  </button>
                  <button
                    onClick={() => setOrgSubTab('TC03')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border ${
                      orgSubTab === 'TC03'
                        ? 'bg-blue-700 text-white border-blue-700'
                        : 'bg-slate-50 text-slate-700 border-slate-300'
                    }`}
                  >
                    Bảng 2: Sổ theo dõi 12 nhiệm vụ kế hoạch Tổ (Mẫu TC-03)
                  </button>
                </div>
              </div>

              {/* BẢNG 1: MẪU TC-06 CHẤM 25 TIÊU CHÍ TỔ */}
              {orgSubTab === 'TC06' && (
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-100 font-bold text-slate-700 border-b border-slate-200">
                        <tr>
                          <th className="p-2.5 w-16 text-center">Mã</th>
                          <th className="p-2.5">Tiêu chí đánh giá chất lượng Tổ</th>
                          <th className="p-2.5 text-center w-20">Tối đa</th>
                          <th className="p-2.5 text-center bg-blue-50 w-28">Tổ tự chấm (0-4)</th>
                          <th className="p-2.5 text-center bg-blue-50 w-20">Điểm TC</th>
                          <th className="p-2.5 text-center bg-emerald-50 w-28">Thẩm định (0-4)</th>
                          <th className="p-2.5 text-center bg-emerald-50 w-20">Điểm TĐ</th>
                          <th className="p-2.5 w-32">Mã MC (TC-04)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {ORG_CRITERIA_25.map((c) => {
                          const sc = orgEval.scores?.[c.id] || { selfLevel: 0, evalLevel: 0, evidenceCode: '' };
                          const sPts = round2((c.max * (Number(sc.selfLevel) || 0)) / 4);
                          const ePts = round2((c.max * (Number(sc.evalLevel) || 0)) / 4);
                          return (
                            <tr key={c.id} className="hover:bg-slate-50">
                              <td className="p-2 text-center font-mono font-bold">{c.id}</td>
                              <td className="p-2">
                                <div className="text-[10px] text-indigo-600 font-bold">{c.group}</div>
                                <div className="text-slate-800">{c.name}</div>
                              </td>
                              <td className="p-2 text-center font-bold">{c.max.toFixed(1)}</td>
                              <td className="p-2 text-center bg-blue-50/40">
                                <select
                                  disabled={!allowOrgSelf}
                                  value={sc.selfLevel || 0}
                                  onChange={(e) => {
                                    const lv = Number(e.target.value);
                                    updateOrgField({
                                      scores: {
                                        ...orgEval.scores,
                                        [c.id]: { ...sc, selfLevel: lv },
                                      },
                                    });
                                  }}
                                  className="p-1 rounded border border-blue-300 font-bold bg-white disabled:bg-slate-100"
                                >
                                  {[0, 1, 2, 3, 4].map((v) => (
                                    <option key={v} value={v}>Mức {v}</option>
                                  ))}
                                </select>
                              </td>
                              <td className="p-2 text-center font-bold text-blue-700 bg-blue-50/40">
                                {sPts.toFixed(2)}
                              </td>
                              <td className="p-2 text-center bg-emerald-50/40">
                                <select
                                  disabled={!allowOrgEval}
                                  value={sc.evalLevel || 0}
                                  onChange={(e) => {
                                    const lv = Number(e.target.value);
                                    updateOrgField({
                                      scores: {
                                        ...orgEval.scores,
                                        [c.id]: { ...sc, evalLevel: lv },
                                      },
                                    });
                                  }}
                                  className="p-1 rounded border border-emerald-300 font-bold bg-white disabled:bg-slate-100"
                                >
                                  {[0, 1, 2, 3, 4].map((v) => (
                                    <option key={v} value={v}>Mức {v}</option>
                                  ))}
                                </select>
                              </td>
                              <td className="p-2 text-center font-bold text-emerald-700 bg-emerald-50/40">
                                {ePts.toFixed(2)}
                              </td>
                              <td className="p-2">
                                <input
                                  type="text"
                                  disabled={!allowOrgSelf && !allowOrgEval}
                                  value={sc.evidenceCode || ''}
                                  onChange={(e) =>
                                    updateOrgField({
                                      scores: {
                                        ...orgEval.scores,
                                        [c.id]: { ...sc, evidenceCode: e.target.value },
                                      },
                                    })
                                  }
                                  placeholder="VD: CM-A1.1-01"
                                  className="w-full p-1 text-xs border border-slate-300 rounded bg-white disabled:bg-slate-100"
                                />
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Điều kiện HTXS của Tổ & Nhận xét thẩm định của PHT */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="text-xs font-extrabold text-slate-800 uppercase">
                      Xác nhận điều kiện xếp loại Hoàn thành xuất sắc nhiệm vụ của Tổ (Điều 10 Quy chế):
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs">
                      <label className="flex items-center gap-2 font-semibold">
                        <input
                          type="checkbox"
                          disabled={!allowOrgSelf && !allowOrgEval}
                          checked={Boolean(orgEval.condAllOnTime)}
                          onChange={(e) => updateOrgField({ condAllOnTime: e.target.checked })}
                        />
                        100% nhiệm vụ hoàn thành đúng hạn
                      </label>
                      <label className="flex items-center gap-2 font-semibold">
                        <input
                          type="checkbox"
                          disabled={!allowOrgSelf && !allowOrgEval}
                          checked={Boolean(orgEval.cond30Exceeded)}
                          onChange={(e) => updateOrgField({ cond30Exceeded: e.target.checked })}
                        />
                        Có từ 30% số nhiệm vụ trở lên hoàn thành vượt mức
                      </label>
                      <label className="flex items-center gap-2 font-semibold">
                        <input
                          type="checkbox"
                          disabled={!allowOrgSelf && !allowOrgEval}
                          checked={Boolean(orgEval.condFixedIssues)}
                          onChange={(e) => updateOrgField({ condFixedIssues: e.target.checked })}
                        />
                        Đã khắc phục hết hạn chế, tồn tại trong năm
                      </label>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <textarea
                        rows={2}
                        disabled={!allowOrgSelf && !allowOrgEval}
                        value={orgEval.strengths || ''}
                        onChange={(e) => updateOrgField({ strengths: e.target.value })}
                        placeholder="Ưu điểm nổi bật của Tổ..."
                        className="w-full p-2 rounded-lg border border-slate-300 text-xs bg-white disabled:bg-slate-100"
                      />
                      <textarea
                        rows={2}
                        disabled={!allowOrgSelf && !allowOrgEval}
                        value={orgEval.weaknesses || ''}
                        onChange={(e) => updateOrgField({ weaknesses: e.target.value })}
                        placeholder="Hạn chế, nguyên nhân & biện pháp khắc phục..."
                        className="w-full p-2 rounded-lg border border-slate-300 text-xs bg-white disabled:bg-slate-100"
                      />
                      <textarea
                        rows={2}
                        disabled={!allowOrgEval}
                        value={orgEval.phtComment || ''}
                        onChange={(e) => updateOrgField({ phtComment: e.target.value })}
                        placeholder="Ý kiến thẩm định của Phó Hiệu trưởng phụ trách Tổ..."
                        className="w-full p-2 rounded-lg border border-emerald-300 text-xs bg-white disabled:bg-slate-100"
                      />
                    </div>
                  </div>

                  {/* THANH NÚT BẤM LƯU DỮ LIỆU ĐÁNH GIÁ TỔ */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs">
                      {isDirty ? (
                        <span className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 font-bold">
                          ● Có dữ liệu đánh giá Tổ chưa bấm Lưu
                        </span>
                      ) : lastSavedAt ? (
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 font-bold">
                          ✓ Đã lưu dữ liệu lúc {lastSavedAt}
                        </span>
                      ) : (
                        <span className="text-slate-500">
                          Bấm <b>Lưu đánh giá Tổ</b> sau khi hoàn tất chấm điểm và nhận xét.
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleExplicitSave(`Đánh giá Tổ — ${deptInfo.name}`, false)}
                        className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                      >
                        <Save className="w-4 h-4" />
                        Lưu đánh giá Tổ
                      </button>
                      <button
                        type="button"
                        onClick={() => handleExplicitSave(`Đánh giá Tổ — ${deptInfo.name}`, true)}
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                      >
                        <Cloud className="w-4 h-4" />
                        Lưu &amp; Đẩy lên Cloud
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* BẢNG 2: MẪU TC-03 SỔ THEO DÕI KẾT QUẢ THỰC HIỆN NHIỆM VỤ CỦA TỔ */}
              {orgSubTab === 'TC03' && (
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-100 font-bold text-slate-700 border-b border-slate-200">
                        <tr>
                          <th className="p-2.5 w-16 text-center">Mã</th>
                          <th className="p-2.5 min-w-[220px]">Nhiệm vụ theo kế hoạch của Tổ</th>
                          <th className="p-2.5 min-w-[180px]">Kết quả lũy kế</th>
                          <th className="p-2.5 text-center w-20">Tỷ lệ %</th>
                          <th className="p-2.5 text-center w-24">Tiến độ</th>
                          <th className="p-2.5 text-center w-16">Vượt mức</th>
                          <th className="p-2.5 w-28">Mã minh chứng</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {orgTasksList.map((t) => {
                          const tr = orgEval.taskTrack?.[t.code] || {
                            resultText: '',
                            completionPct: 0,
                            onTime: true,
                            exceeded: false,
                            evidenceCode: '',
                          };
                          const patchRow = (p) =>
                            updateOrgField({
                              taskTrack: {
                                ...orgEval.taskTrack,
                                [t.code]: { ...tr, ...p },
                              },
                            });
                          return (
                            <tr key={t.code} className="hover:bg-slate-50">
                              <td className="p-2 text-center font-mono font-bold">{t.code}</td>
                              <td className="p-2">
                                <div className="font-bold text-slate-900">{t.name}</div>
                                <div className="text-[11px] text-slate-500">{t.product}</div>
                              </td>
                              <td className="p-2">
                                <input
                                  type="text"
                                  disabled={!allowOrgSelf && !allowOrgEval}
                                  value={tr.resultText || ''}
                                  onChange={(e) => patchRow({ resultText: e.target.value })}
                                  placeholder="Nhập kết quả lũy kế..."
                                  className="w-full p-1.5 border border-slate-300 rounded bg-white disabled:bg-slate-100"
                                />
                              </td>
                              <td className="p-2 text-center">
                                <input
                                  type="number"
                                  min="0"
                                  max="150"
                                  disabled={!allowOrgSelf && !allowOrgEval}
                                  value={tr.completionPct || 0}
                                  onChange={(e) =>
                                    patchRow({ completionPct: Number(e.target.value) || 0 })
                                  }
                                  className="w-16 p-1.5 text-center font-bold border border-slate-300 rounded bg-white disabled:bg-slate-100"
                                />
                              </td>
                              <td className="p-2 text-center">
                                <select
                                  disabled={!allowOrgSelf && !allowOrgEval}
                                  value={tr.onTime !== false ? '1' : '0'}
                                  onChange={(e) => patchRow({ onTime: e.target.value === '1' })}
                                  className="p-1.5 border border-slate-300 rounded bg-white disabled:bg-slate-100"
                                >
                                  <option value="1">Đúng hạn</option>
                                  <option value="0">Chậm</option>
                                </select>
                              </td>
                              <td className="p-2 text-center">
                                <input
                                  type="checkbox"
                                  disabled={!allowOrgSelf && !allowOrgEval}
                                  checked={Boolean(tr.exceeded)}
                                  onChange={(e) => patchRow({ exceeded: e.target.checked })}
                                />
                              </td>
                              <td className="p-2">
                                <input
                                  type="text"
                                  disabled={!allowOrgSelf && !allowOrgEval}
                                  value={tr.evidenceCode || ''}
                                  onChange={(e) => patchRow({ evidenceCode: e.target.value })}
                                  placeholder="Mã MC"
                                  className="w-full p-1.5 border border-slate-300 rounded bg-white disabled:bg-slate-100"
                                />
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* THANH NÚT BẤM LƯU DỮ LIỆU SỔ THEO DÕI TC-03 */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs">
                      {isDirty ? (
                        <span className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 font-bold">
                          ● Có dữ liệu Sổ theo dõi Tổ chưa bấm Lưu
                        </span>
                      ) : lastSavedAt ? (
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 font-bold">
                          ✓ Đã lưu dữ liệu lúc {lastSavedAt}
                        </span>
                      ) : (
                        <span className="text-slate-500">
                          Bấm <b>Lưu Sổ theo dõi Tổ</b> sau khi cập nhật tiến độ nhiệm vụ.
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleExplicitSave(`Sổ theo dõi TC-03 — ${deptInfo.name}`, false)}
                        className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                      >
                        <Save className="w-4 h-4" />
                        Lưu Sổ theo dõi Tổ
                      </button>
                      <button
                        type="button"
                        onClick={() => handleExplicitSave(`Sổ theo dõi TC-03 — ${deptInfo.name}`, true)}
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                      >
                        <Cloud className="w-4 h-4" />
                        Lưu &amp; Đẩy lên Cloud
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })()}

        {/* ================================================================== */}
        {/* PHÂN HỆ 5: TRUNG TÂM XUẤT BIỂU MẪU WORD CHUẨN PHỤ LỤC 5 & PHỤ LỤC 6 */}
        {/* ================================================================== */}
        {activeTab === 'exports' && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="border-b border-slate-200 pb-4">
                <h2 className="text-base font-extrabold text-slate-900">
                  TRUNG TÂM XUẤT BIỂU MẪU &amp; BIÊN BẢN MICROSOFT WORD (.DOC) THEO QUÝ VÀ NĂM
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Đầy đủ biểu mẫu cá nhân (BM 01–07), biểu mẫu tập thể Tổ (TC-01–06) cùng Biên bản &amp; Bảng tổng hợp đánh giá Tổ sau mỗi Quý và cuối Năm
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    1. Tổ chuyên môn / Văn phòng
                  </label>
                  <select
                    value={selectedOrgId}
                    disabled={visibleDepartments.length <= 1}
                    onChange={(e) => {
                      const dId = e.target.value;
                      setSelectedOrgId(dId);
                      const firstInDept = visibleStaffArray.find((s) => s.dept === dId);
                      if (firstInDept) setSelectedStaffId(firstInDept.id);
                    }}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs font-bold text-slate-900 disabled:opacity-90"
                  >
                    {visibleDepartments.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    2. Viên chức cá nhân (cho BM 01, 02, 03, 07)
                  </label>
                  <select
                    value={selectedStaffId}
                    disabled={visibleStaffArray.length <= 1}
                    onChange={(e) => setSelectedStaffId(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-xs font-bold text-blue-900 disabled:bg-slate-50"
                  >
                    {visibleStaffArray.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} — {s.role}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    3. Kỳ đánh giá Quý
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {['Q1', 'Q2', 'Q3'].map((q) => (
                      <button
                        key={q}
                        onClick={() => setSelectedQuarter(q)}
                        className={`py-2 rounded-xl text-xs font-bold border transition ${
                          selectedQuarter === q
                            ? 'bg-blue-700 text-white border-blue-700 shadow'
                            : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        Quý {q.replace('Q', '')}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* KHỐI A: BIỂU MẪU CÁ NHÂN & LƯU TRỮ QUÝ / NĂM (PHỤ LỤC 6) */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-blue-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[11px] font-extrabold uppercase">
                    Phụ lục 6 — Biểu mẫu theo thẩm quyền ({currentUser.role})
                  </span>
                  <h3 className="text-sm font-extrabold text-slate-900 mt-1">
                    BỘ BIỂU MẪU THEO DÕI, ĐÁNH GIÁ, XẾP LOẠI VIÊN CHỨC (SẮP XẾP THEO 04 GIAI ĐOẠN)
                  </h3>
                </div>
                <span className="text-[11px] font-semibold text-slate-500">
                  Hệ thống tự động chỉ hiển thị biểu mẫu thuộc phạm vi thẩm quyền của tài khoản đang đăng nhập
                </span>
              </div>

              <div className={`grid grid-cols-1 md:grid-cols-2 ${canExportSchoolSummaryForms ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-4`}>
                <div className="p-4 rounded-2xl border border-blue-200 bg-blue-50/40 flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-xs font-extrabold text-blue-900 uppercase">Giai đoạn 1: Giao nhiệm vụ</div>
                    <p className="text-[11px] text-slate-600 mt-1">Đầu năm học / Đầu mỗi Quý</p>
                  </div>
                  {canExportPersonalForm(targetStaff) ? (
                    <button
                      onClick={() => exportBM02Word(targetStaff, selectedQuarter)}
                      className="w-full py-2.5 px-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center justify-between gap-2"
                    >
                      <span className="text-left">Biểu mẫu 02<br /><span className="font-normal text-[10px] text-blue-100">Phiếu giao NV Quý {selectedQuarter.replace('Q', '')} (A4 ngang)</span></span>
                      <Download className="w-4 h-4 shrink-0" />
                    </button>
                  ) : (
                    <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-[11px] text-slate-500">
                      Không thuộc thẩm quyền xuất biểu mẫu của nhân sự này.
                    </div>
                  )}
                </div>

                <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/40 flex flex-col justify-between gap-2.5">
                  <div>
                    <div className="text-xs font-extrabold text-emerald-900 uppercase">Giai đoạn 2: Chấm &amp; Lưu trữ Quý</div>
                    <p className="text-[11px] text-slate-600 mt-1">Cuối Quý I (25/12), Quý II (19/3), Quý III (08/6)</p>
                  </div>
                  <div className="space-y-2">
                    {canExportPersonalForm(targetStaff) && (
                      <button
                        onClick={() => exportBM03Word(targetStaff, selectedQuarter)}
                        className="w-full py-2 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center justify-between gap-2"
                      >
                        <span className="text-left">Biểu mẫu 03 <span className="font-normal text-[10px] text-emerald-100">(Cá nhân Quý {selectedQuarter.replace('Q', '')})</span></span>
                        <Download className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    )}
                    {canExportOrgForms(selectedOrgId) && (
                      <>
                        <button
                          onClick={() => exportQuarterlyOrgSummaryWord(selectedOrgId, selectedQuarter)}
                          className="w-full py-2 px-3 rounded-xl bg-white hover:bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center justify-between gap-2"
                        >
                          <span className="text-left">Bảng Tổng hợp Tổ Quý {selectedQuarter.replace('Q', '')} <span className="font-normal text-[10px] text-slate-500">(A4 ngang)</span></span>
                          <Download className="w-3.5 h-3.5 shrink-0" />
                        </button>
                        <button
                          onClick={() => exportQuarterlyOrgMinutesWord(selectedOrgId, selectedQuarter)}
                          className="w-full py-2 px-3 rounded-xl bg-white hover:bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center justify-between gap-2"
                        >
                          <span className="text-left">Biên bản họp Tổ Quý {selectedQuarter.replace('Q', '')} <span className="font-normal text-[10px] text-slate-500">(A4 dọc)</span></span>
                          <Download className="w-3.5 h-3.5 shrink-0" />
                        </button>
                      </>
                    )}
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-indigo-200 bg-indigo-50/40 flex flex-col justify-between gap-2.5">
                  <div>
                    <div className="text-xs font-extrabold text-indigo-900 uppercase">Giai đoạn 3: Đánh giá &amp; Họp tổ Năm</div>
                    <p className="text-[11px] text-slate-600 mt-1">Cuối năm học (12/6 – 16/6/2027)</p>
                  </div>
                  <div className="space-y-2">
                    {canExportPersonalForm(targetStaff) && (
                      <>
                        <button
                          onClick={() => exportBM07Word(targetStaff)}
                          className="w-full py-2 px-3 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold flex items-center justify-between gap-2"
                        >
                          <span>Biểu mẫu 07 (Tiêu chí chung .doc)</span>
                          <Download className="w-3.5 h-3.5 shrink-0" />
                        </button>
                        <button
                          onClick={() => exportBM01Word(targetStaff)}
                          className="w-full py-2 px-3 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-indigo-900 text-xs font-bold flex items-center justify-between gap-2"
                        >
                          <span>Biểu mẫu 01 (Phiếu xếp loại .doc)</span>
                          <Download className="w-3.5 h-3.5 shrink-0" />
                        </button>
                      </>
                    )}
                    {canExportOrgForms(selectedOrgId) && (
                      <>
                        <button
                          onClick={() => exportBM04Word(selectedOrgId)}
                          className="w-full py-2 px-3 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-indigo-900 text-xs font-bold flex items-center justify-between gap-2"
                        >
                          <span>Biểu mẫu 04 (Tổng hợp Năm Tổ)</span>
                          <Download className="w-3.5 h-3.5 shrink-0" />
                        </button>
                        <button
                          onClick={() => exportBM05Word(selectedOrgId)}
                          className="w-full py-2 px-3 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-indigo-900 text-xs font-bold flex items-center justify-between gap-2"
                        >
                          <span>Biểu mẫu 05 (Biên bản họp Tổ)</span>
                          <Download className="w-3.5 h-3.5 shrink-0" />
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {canExportSchoolSummaryForms && (
                  <div className="p-4 rounded-2xl border border-amber-200 bg-amber-50/40 flex flex-col justify-between gap-2.5">
                    <div>
                      <div className="text-xs font-extrabold text-amber-900 uppercase">Giai đoạn 4: Tổng hợp toàn Trường</div>
                      <p className="text-[11px] text-slate-600 mt-1">Hiệu trưởng quyết định (25/6/2027)</p>
                    </div>
                    <div className="space-y-2">
                      <button
                        onClick={exportBM06Word}
                        className="w-full py-2 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center justify-between gap-2"
                      >
                        <span>Biểu mẫu 06 (Word A4 ngang)</span>
                        <Download className="w-3.5 h-3.5 shrink-0" />
                      </button>
                      <button
                        onClick={exportBM06Excel}
                        className="w-full py-2 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center justify-between gap-2"
                      >
                        <span>Biểu mẫu 06 Excel (.xls)</span>
                        <FileSpreadsheet className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* KHỐI B: BIỂU MẪU ĐÁNH GIÁ TẬP THỂ 07 TỔ (PHỤ LỤC 5) & EXCEL CÔNG THỨC */}
            {(canExportOrgForms(selectedOrgId) || canExportSchoolSummaryForms) ? (
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-emerald-200 space-y-4">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold uppercase">
                    Phụ lục 5 — Tập thể 06 Tổ chuyên môn &amp; Tổ Văn phòng
                  </span>
                  <h3 className="text-sm font-extrabold text-slate-900 mt-1">
                    BỘ BIỂU MẪU ĐÁNH GIÁ, XẾP LOẠI CHẤT LƯỢNG TỔ (TC-01 ĐẾN TC-06) &amp; BẢNG TÍNH EXCEL CÓ CÔNG THỨC
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {canExportOrgForms(selectedOrgId) && (
                    <>
                      <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                        <div className="text-xs font-extrabold text-slate-900 uppercase">1. Giao nhiệm vụ &amp; Minh chứng Tổ</div>
                        <button
                          onClick={() => exportTC01Word(selectedOrgId)}
                          className="w-full py-2 px-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center justify-between gap-2"
                        >
                          <span>Mẫu TC-01 (Danh mục NV giao Tổ)</span>
                          <Download className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => exportTC04Word(selectedOrgId)}
                          className="w-full py-2 px-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 text-xs font-bold flex items-center justify-between gap-2"
                        >
                          <span>Mẫu TC-04 (Danh mục minh chứng Tổ)</span>
                          <Download className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                        <div className="text-xs font-extrabold text-slate-900 uppercase">2. Theo dõi &amp; Chấm chi tiết Tổ</div>
                        <button
                          onClick={() => exportTC03Word(selectedOrgId)}
                          className="w-full py-2 px-3 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold flex items-center justify-between gap-2"
                        >
                          <span>Mẫu TC-03 (Sổ theo dõi NV của Tổ)</span>
                          <Download className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => exportTC06Word(selectedOrgId)}
                          className="w-full py-2 px-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 text-xs font-bold flex items-center justify-between gap-2"
                        >
                          <span>Mẫu TC-06 (Word A4 dọc)</span>
                          <Download className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => exportTC06Excel(selectedOrgId)}
                          className="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-between gap-2"
                        >
                          <span>Mẫu TC-06 Excel (Có công thức .xls)</span>
                          <FileSpreadsheet className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </>
                  )}

                  <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                    <div className="text-xs font-extrabold text-slate-900 uppercase">3. Đề xuất &amp; Công nhận xếp loại Tổ</div>
                    {canExportOrgForms(selectedOrgId) && (
                      <button
                        onClick={() => exportTC02Word(selectedOrgId)}
                        className="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-between gap-2"
                      >
                        <span className="text-left">Mẫu TC-02 <span className="font-normal text-[10px] text-emerald-100">(Bản tự đánh giá A4 dọc)</span></span>
                        <Download className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    )}
                    {canExportSchoolSummaryForms && (
                      <button
                        onClick={exportTC05Word}
                        className="w-full py-2 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center justify-between gap-2"
                      >
                        <span className="text-left">Mẫu TC-05 <span className="font-normal text-[10px] text-amber-100">(Tổng hợp 07 Tổ A4 ngang)</span></span>
                        <Download className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    )}
                  </div>
                </div>

                {/* KHỐI C: BẢNG TÍNH EXCEL CÓ CÔNG THỨC TỰ ĐỘNG */}
                <div className="pt-3 border-t border-emerald-200">
                  <div className="text-xs font-extrabold text-emerald-900 uppercase mb-2 flex items-center gap-1.5">
                    <FileSpreadsheet className="w-4 h-4 text-emerald-700" />
                    Bảng tính Excel (.xls) có sẵn công thức tự động (KPI%, Điểm đạt, Trung bình năm, Trần 20%/25%):
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {canExportPersonalForm(targetStaff) && (
                      <>
                        <button
                          onClick={() => exportBM03Excel(targetStaff, selectedQuarter)}
                          className="px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center gap-1.5"
                        >
                          <FileSpreadsheet className="w-3.5 h-3.5" />
                          BM 03 Quý {selectedQuarter.replace('Q', '')} (.xls)
                        </button>
                        <button
                          onClick={() => exportBM07Excel(targetStaff)}
                          className="px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center gap-1.5"
                        >
                          <FileSpreadsheet className="w-3.5 h-3.5" />
                          BM 07 Tiêu chí chung (.xls)
                        </button>
                      </>
                    )}
                    {canExportOrgForms(selectedOrgId) && (
                      <>
                        <button
                          onClick={() => exportQuarterlyOrgSummaryExcel(selectedOrgId, selectedQuarter)}
                          className="px-3 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-300 text-teal-900 text-xs font-bold flex items-center gap-1.5"
                        >
                          <FileSpreadsheet className="w-3.5 h-3.5" />
                          Tổng hợp Tổ Quý {selectedQuarter.replace('Q', '')} (.xls)
                        </button>
                        <button
                          onClick={() => exportBM04Excel(selectedOrgId)}
                          className="px-3 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-300 text-teal-900 text-xs font-bold flex items-center gap-1.5"
                        >
                          <FileSpreadsheet className="w-3.5 h-3.5" />
                          BM 04 Tổng hợp Năm Tổ (.xls)
                        </button>
                      </>
                    )}
                    {canExportSchoolSummaryForms && (
                      <button
                        onClick={exportBM06Excel}
                        className="px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-950 text-xs font-bold flex items-center gap-1.5"
                      >
                        <FileSpreadsheet className="w-3.5 h-3.5" />
                        BM 06 Toàn Trường (.xls)
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 space-y-2 text-xs text-slate-600">
                <div>
                  <b>Lưu ý phân quyền biểu mẫu:</b> Tài khoản cá nhân của bạn được cấp quyền xuất đầy đủ <b>04 biểu mẫu cá nhân (<code>BM 01</code>, <code>BM 02</code>, <code>BM 03</code>, <code>BM 07</code>)</b> ở Khối A phía trên. Các biểu mẫu tổng hợp cấp Tổ và toàn Trường chỉ hiển thị cho Tổ trưởng, Ban Giám hiệu và Quản trị viên.
                </div>
                {canExportPersonalForm(targetStaff) && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      onClick={() => exportBM03Excel(targetStaff, selectedQuarter)}
                      className="px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center gap-1.5"
                    >
                      <FileSpreadsheet className="w-3.5 h-3.5" />
                      Xuất BM 03 Excel có công thức (.xls)
                    </button>
                    <button
                      onClick={() => exportBM07Excel(targetStaff)}
                      className="px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center gap-1.5"
                    >
                      <FileSpreadsheet className="w-3.5 h-3.5" />
                      Xuất BM 07 Excel có công thức (.xls)
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ================================================================== */}
        {/* PHÂN HỆ 6: DANH SÁCH HỒ SƠ & QUẢN TRỊ CLOUD / CẤP LẠI MẬT KHẨU    */}
        {/* ================================================================== */}
        {activeTab === 'admin' && (
          <div className="space-y-6">
            {/* Công cụ Quản trị kỹ thuật dành riêng cho Admin */}
            {currentUser.id === 'ADMIN' && (
              <div className="bg-white p-5 rounded-2xl shadow-sm border-2 border-amber-300 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-200 pb-3">
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900">
                      CÔNG CỤ QUẢN TRỊ HỆ THỐNG, CẤP LẠI MẬT KHẨU TỪNG TÀI KHOẢN &amp; CLOUD
                    </h2>
                    <p className="text-xs text-slate-500">
                      Hỗ trợ cấp lại / reset mật khẩu cho riêng tài khoản bị quên mà không làm ảnh hưởng mật khẩu của 83 CBGVNV khác
                    </p>
                  </div>
                  <label className="flex items-center gap-2 text-xs font-bold bg-amber-50 px-3 py-2 rounded-xl border border-amber-300">
                    <input
                      type="checkbox"
                      checked={Boolean(appData.schoolExcellent25)}
                      onChange={(e) => {
                        setAppData((prev) => ({ ...prev, schoolExcellent25: e.target.checked }));
                        appendLog(currentUser, `Đổi cấu hình trần HTXS sang ${e.target.checked ? '25%' : '20%'}`);
                      }}
                    />
                    Trường đạt HTXSNV (Áp dụng trần 25% = [N ÷ 5])
                  </label>
                </div>

                {/* KHUNG CẤP LẠI / RESET MẬT KHẨU CHO TỪNG TÀI KHOẢN BỊ QUÊN */}
                <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-300 space-y-3">
                  <div className="text-xs font-extrabold text-amber-950 uppercase flex items-center gap-1.5">
                    <KeyRound className="w-4 h-4 text-amber-700" />
                    Cấp lại / Reset mật khẩu cho 01 tài khoản bị quên mật khẩu
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">Lọc theo Tổ</label>
                      <select
                        value={resetTargetDept}
                        onChange={(e) => {
                          const dVal = e.target.value;
                          setResetTargetDept(dVal);
                          const list = dVal === 'ALL' ? allStaffArray : allStaffArray.filter((s) => s.dept === dVal);
                          if (list.length > 0) setResetTargetStaffId(list[0].id);
                        }}
                        className="w-full p-2 rounded-xl border border-slate-300 bg-white text-xs font-bold"
                      >
                        <option value="ALL">Tất cả 07 Tổ (84 người)</option>
                        {DEPARTMENTS.map((d) => (
                          <option key={d.id} value={d.id}>{d.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">Chọn CBGVNV bị quên mật khẩu</label>
                      <select
                        value={resetTargetStaffId}
                        onChange={(e) => setResetTargetStaffId(Number(e.target.value))}
                        className="w-full p-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-blue-900"
                      >
                        {(resetTargetDept === 'ALL'
                          ? allStaffArray
                          : allStaffArray.filter((s) => s.dept === resetTargetDept)
                        ).map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name} ({s.password ? 'Đã đổi MK riêng' : 'Đang dùng 123456'})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        Mật khẩu cấp mới (để trống = 123456)
                      </label>
                      <input
                        type="text"
                        value={resetCustomPw}
                        onChange={(e) => setResetCustomPw(e.target.value)}
                        placeholder="Mặc định: 123456"
                        className="w-full p-2 rounded-xl border border-slate-300 bg-white text-xs font-bold"
                      />
                    </div>
                    <div className="flex items-end">
                      <button
                        type="button"
                        onClick={() => {
                          const st = allStaffArray.find((x) => x.id === Number(resetTargetStaffId));
                          if (!st) return;
                          const trimmed = resetCustomPw.trim();
                          const nextPw = trimmed.length >= 4 ? trimmed : '';
                          setAppData((prev) => ({
                            ...prev,
                            staff: {
                              ...prev.staff,
                              [st.id]: { ...prev.staff[st.id], password: nextPw },
                            },
                          }));
                          setResetCustomPw('');
                          appendLog(
                            currentUser,
                            `Cấp lại mật khẩu cho ${st.name} (${nextPw ? 'mật khẩu tạm mới' : 'về mặc định 123456'})`
                          );
                          showToast(
                            `Đã cấp lại mật khẩu cho đ/c ${st.name} (${nextPw ? `MK mới: ${nextPw}` : 'về mặc định 123456'})!`
                          );
                        }}
                        className="w-full py-2 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow"
                      >
                        ✓ Cấp lại mật khẩu tài khoản này
                      </button>
                    </div>
                  </div>
                </div>

                {/* Cấu hình URL Google Apps Script, ID thư mục Drive Trường & Nút bảo trì */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Đường dẫn Web App Google Apps Script (Đồng bộ Cloud)
                    </label>
                    <input
                      type="text"
                      value={appData.cloudUrl || ''}
                      onChange={(e) => setAppData((prev) => ({ ...prev, cloudUrl: e.target.value }))}
                      className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      ID Thư mục gốc Drive Trường (thpt-namtruc@namdinh.edu.vn)
                    </label>
                    <input
                      type="text"
                      value={appData.driveRootFolderId || ''}
                      onChange={(e) =>
                        setAppData((prev) => ({ ...prev, driveRootFolderId: e.target.value.trim() }))
                      }
                      placeholder="Dán ID sau /folders/ (để trống = tự tạo thư mục gốc)"
                      className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-mono"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setAppData((prev) => {
                          const nextStaff = { ...prev.staff };
                          Object.keys(nextStaff).forEach((k) => {
                            const s = nextStaff[k];
                            const gReset = {};
                            GENERAL_CRITERIA_30.forEach((g) => (gReset[g.id] = { self: 0, eval: 0 }));
                            nextStaff[k] = {
                              ...s,
                              generalScores: gReset,
                              quarters: {
                                Q1: { tasks: buildDefaultTasksForStaff(s), approvals: { step1: null, step2: null, step3: null, step4: null } },
                                Q2: { tasks: buildDefaultTasksForStaff(s), approvals: { step1: null, step2: null, step3: null, step4: null } },
                                Q3: { tasks: buildDefaultTasksForStaff(s), approvals: { step1: null, step2: null, step3: null, step4: null } },
                              },
                            };
                          });
                          return { ...prev, staff: nextStaff };
                        });
                        appendLog(currentUser, 'Đặt lại toàn bộ điểm về 0% (giữ nguyên mật khẩu)');
                        showToast('Đã đặt lại toàn bộ điểm về 0% (giữ nguyên mật khẩu cá nhân)!');
                      }}
                      className="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold"
                    >
                      Đặt lại toàn bộ điểm về 0%
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const fresh = createInitialData();
                        setAppData(fresh);
                        showToast('Đã khôi phục dữ liệu gốc 84 CBGVNV & 17 Danh mục VTVL chi tiết mới nhất!');
                      }}
                      className="px-3 py-2.5 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-bold"
                    >
                      Khôi phục dữ liệu gốc 84 CBGVNV
                    </button>
                  </div>
                </div>

                {/* KHUNG SAO LƯU & PHỤC HỒI DỮ LIỆU SAU MỖI QUÝ (Q1, Q2, Q3) VÀ CUỐI NĂM */}
                <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-300 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs font-extrabold text-indigo-950 uppercase flex items-center gap-1.5">
                      <Archive className="w-4 h-4 text-indigo-700" />
                      Sao lưu &amp; Phục hồi dữ liệu chốt theo từng Quý (Quý I, Quý II, Quý III) và Tổng kết Năm
                    </div>
                    <label className="px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-indigo-900 text-[11px] font-bold cursor-pointer flex items-center gap-1.5 shadow-sm">
                      <Upload className="w-3.5 h-3.5" />
                      Nạp tệp sao lưu từ máy (.json)
                      <input
                        type="file"
                        accept=".json"
                        className="hidden"
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          e.target.value = '';
                          if (!f) return;
                          try {
                            const txt = await f.text();
                            const parsed = JSON.parse(txt);
                            if (!parsed || !parsed.staff) {
                              showToast('Tệp JSON không phải là bản sao lưu dữ liệu KPI hợp lệ.', 'error');
                              return;
                            }
                            const pKey = ['Q1', 'Q2', 'Q3', 'YEAR'].includes(parsed.periodKey)
                              ? parsed.periodKey
                              : 'YEAR';
                            const normalizedSnap = {
                              ...parsed,
                              periodKey: pKey,
                              periodLabel:
                                parsed.periodLabel ||
                                BACKUP_PERIODS.find((x) => x.key === pKey)?.label ||
                                'Bản sao lưu từ tệp',
                              createdAt: parsed.createdAt || new Date().toLocaleString('vi-VN'),
                            };
                            setAppData((prev) => ({
                              ...prev,
                              backups: {
                                ...(prev.backups || { Q1: null, Q2: null, Q3: null, YEAR: null }),
                                [pKey]: normalizedSnap,
                              },
                            }));
                            setConfirmRestoreModal(normalizedSnap);
                          } catch {
                            showToast('Không thể đọc tệp sao lưu JSON.', 'error');
                          }
                        }}
                      />
                    </label>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={backupNoteInput}
                      onChange={(e) => setBackupNoteInput(e.target.value)}
                      placeholder="Nhập ghi chú đợt sao lưu (VD: Chốt điểm Quý I sau khi Hiệu trưởng duyệt khóa sổ ngày 25/12/2026)..."
                      className="flex-1 p-2 rounded-xl border border-indigo-200 bg-white text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                    {BACKUP_PERIODS.map((bp) => {
                      const snap = appData.backups?.[bp.key];
                      return (
                        <div
                          key={bp.key}
                          className={`p-3.5 rounded-xl border text-xs flex flex-col justify-between gap-2.5 ${
                            snap
                              ? 'bg-white border-emerald-300 shadow-sm'
                              : 'bg-white/70 border-slate-200'
                          }`}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-extrabold text-slate-900">{bp.label}</span>
                              {snap ? (
                                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                                  Đã sao lưu
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 text-[10px] font-semibold">
                                  Chưa chốt
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-slate-500">{bp.sub}</div>

                            {snap ? (
                              <div className="pt-1.5 mt-1.5 border-t border-slate-100 text-[11px] text-slate-700 space-y-0.5">
                                <div>
                                  <b>Thời điểm:</b> {snap.createdAt}
                                </div>
                                <div>
                                  <b>Hồ sơ có điểm:</b> {snap.stats?.evaluatedCount || 0}/84 •{' '}
                                  <b>Khóa sổ:</b> {snap.stats?.lockedCount || 0}
                                </div>
                                <div className="text-[10px] text-slate-500 italic line-clamp-2">
                                  {snap.note}
                                </div>
                              </div>
                            ) : (
                              <div className="pt-1.5 mt-1.5 border-t border-slate-100 text-[11px] text-slate-400 italic">
                                Chưa có bản sao lưu chốt kỳ này.
                              </div>
                            )}
                          </div>

                          <div className="space-y-1.5 pt-1">
                            <div className="grid grid-cols-2 gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleCreatePeriodBackup(bp.key, false)}
                                className="py-1.5 px-2 rounded-lg bg-indigo-700 hover:bg-indigo-800 text-white font-bold text-[11px] flex items-center justify-center gap-1"
                              >
                                <Archive className="w-3 h-3" />
                                Sao lưu
                              </button>
                              <button
                                type="button"
                                onClick={() => handleCreatePeriodBackup(bp.key, true)}
                                className="py-1.5 px-2 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 font-bold text-[11px] flex items-center justify-center gap-1"
                                title="Sao lưu và tải tệp .json về máy"
                              >
                                <Download className="w-3 h-3" />
                                Tải .JSON
                              </button>
                            </div>

                            {snap && (
                              <button
                                type="button"
                                onClick={() => setConfirmRestoreModal(snap)}
                                className="w-full py-1.5 px-2 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-950 font-bold text-[11px] flex items-center justify-center gap-1"
                              >
                                <RotateCcw className="w-3 h-3 text-amber-700" />
                                Phục hồi dữ liệu mốc này
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* DANH SÁCH CBGVNV THEO PHẠM VI QUYỀN HẠN */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-sm font-extrabold text-slate-900 uppercase">
                  {isGlobalViewer
                    ? 'Danh sách 84 CBGVNV Trường THPT Nam Trực (Sắp xếp: Tổ trưởng → Tổ phó → ABC Tên)'
                    : `Danh sách thành viên ${
                        DEPARTMENTS.find((d) => d.id === currentUser.dept)?.name || 'Tổ'
                      }`}
                </h3>
                <div className="flex flex-wrap gap-2">
                  <select
                    value={staffFilterDept}
                    disabled={visibleDepartments.length <= 1}
                    onChange={(e) => setStaffFilterDept(e.target.value)}
                    className="p-2 rounded-xl border border-slate-300 text-xs font-bold disabled:opacity-90"
                  >
                    {isGlobalViewer && <option value="ALL">Tất cả 07 Tổ (84 người)</option>}
                    {visibleDepartments.map((d) => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                  </select>
                  <select
                    value={staffFilterGroup}
                    onChange={(e) => setStaffFilterGroup(e.target.value)}
                    className="p-2 rounded-xl border border-slate-300 text-xs font-bold"
                  >
                    <option value="ALL">Tất cả Nhóm</option>
                    <option value="1">Nhóm 1 (CBQL Tổ/PHT)</option>
                    <option value="2">Nhóm 2 (Giáo viên)</option>
                    <option value="3">Nhóm 3 (NV Hỗ trợ)</option>
                    <option value="4">HĐLĐ (Bảo vệ/Phục vụ)</option>
                  </select>
                  <select
                    value={staffFilterParty}
                    onChange={(e) => setStaffFilterParty(e.target.value)}
                    className="p-2 rounded-xl border border-slate-300 text-xs font-bold"
                  >
                    <option value="ALL">Đảng viên &amp; Quần chúng</option>
                    <option value="PARTY">Đảng viên</option>
                    <option value="NON_PARTY">Quần chúng</option>
                  </select>
                  {currentUser.id === 'ADMIN' && (
                    <select
                      value={staffFilterPw}
                      onChange={(e) => setStaffFilterPw(e.target.value)}
                      className="p-2 rounded-xl border border-slate-300 text-xs font-bold"
                    >
                      <option value="ALL">Tất cả trạng thái MK</option>
                      <option value="CUSTOM">Đã đổi MK riêng</option>
                      <option value="DEFAULT">Đang dùng MK 123456</option>
                    </select>
                  )}
                  <input
                    type="text"
                    value={staffSearch}
                    onChange={(e) => setStaffSearch(e.target.value)}
                    placeholder="Tìm tên, lớp CN, nhiệm vụ..."
                    className="p-2 rounded-xl border border-slate-300 text-xs w-48"
                  />
                </div>
              </div>

              <div className="overflow-x-auto max-h-[520px] border border-slate-200 rounded-xl">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 font-bold text-slate-700 sticky top-0 border-b border-slate-200">
                    <tr>
                      <th className="p-2.5 text-center w-10">TT</th>
                      <th className="p-2.5">Họ và tên</th>
                      <th className="p-2.5">Chức vụ / Vị trí</th>
                      <th className="p-2.5">Tổ công tác</th>
                      <th className="p-2.5">Phân công chuyên môn &amp; Nhiệm vụ</th>
                      <th className="p-2.5 text-center w-20">Đảng viên</th>
                      {currentUser.id === 'ADMIN' && (
                        <th className="p-2.5 text-center w-32">Mật khẩu</th>
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {visibleStaffArray
                      .filter((s) => {
                        if (staffFilterDept !== 'ALL' && s.dept !== staffFilterDept) return false;
                        if (staffFilterGroup !== 'ALL' && String(s.group) !== staffFilterGroup)
                          return false;
                        if (staffFilterParty === 'PARTY' && !s.isParty) return false;
                        if (staffFilterParty === 'NON_PARTY' && s.isParty) return false;
                        if (staffFilterPw === 'CUSTOM' && !s.password) return false;
                        if (staffFilterPw === 'DEFAULT' && s.password) return false;
                        if (
                          staffSearch &&
                          !`${s.name} ${s.role} ${s.homeroom || ''} ${s.teachingLoad} ${s.specialTask}`
                            .toLowerCase()
                            .includes(staffSearch.toLowerCase())
                        )
                          return false;
                        return true;
                      })
                      .map((s, idx) => (
                        <tr key={s.id} className="hover:bg-slate-50">
                          <td className="p-2 text-center text-slate-500">{idx + 1}</td>
                          <td className="p-2 font-bold text-slate-900">{s.name}</td>
                          <td className="p-2 text-slate-700">
                            <div>{s.role}</div>
                            <div className="text-[10px] text-slate-400 font-mono">{s.code}</div>
                          </td>
                          <td className="p-2 text-slate-600">
                            {DEPARTMENTS.find((d) => d.id === s.dept)?.name}
                          </td>
                          <td className="p-2 text-[11px] text-slate-600">
                            <div>{s.teachingLoad}</div>
                            <div className="text-slate-400 italic">{s.specialTask}</div>
                          </td>
                          <td className="p-2 text-center">
                            {isGlobalViewer ? (
                              <button
                                type="button"
                                title="Bấm để chuyển đổi trạng thái Đảng viên / Quần chúng"
                                onClick={() => {
                                  const nextParty = !s.isParty;
                                  setIsDirty(true);
                                  setAppData((prev) => ({
                                    ...prev,
                                    staff: {
                                      ...prev.staff,
                                      [s.id]: { ...prev.staff[s.id], isParty: nextParty },
                                    },
                                  }));
                                  appendLog(
                                    currentUser,
                                    `Cập nhật trạng thái Đảng viên của ${s.name}: ${
                                      nextParty ? 'Đảng viên' : 'Quần chúng'
                                    }`
                                  );
                                  showToast(
                                    `Đã chuyển đ/c ${s.name} sang ${
                                      nextParty ? 'Đảng viên' : 'Quần chúng'
                                    }!`
                                  );
                                }}
                                className={`px-2 py-0.5 rounded-full font-bold text-[10px] border transition ${
                                  s.isParty
                                    ? 'bg-red-50 border-red-200 text-red-700 hover:bg-red-100'
                                    : 'bg-slate-100 border-slate-200 text-slate-500 hover:bg-slate-200'
                                }`}
                              >
                                {s.isParty ? 'Đảng viên' : 'Quần chúng'}
                              </button>
                            ) : s.isParty ? (
                              <span className="px-2 py-0.5 rounded-full bg-red-50 text-red-700 font-bold text-[10px]">
                                Đảng viên
                              </span>
                            ) : (
                              <span className="text-slate-400 text-[10px]">Quần chúng</span>
                            )}
                          </td>
                          {currentUser.id === 'ADMIN' && (
                            <td className="p-2 text-center">
                              <button
                                type="button"
                                onClick={() => {
                                  setAppData((prev) => ({
                                    ...prev,
                                    staff: {
                                      ...prev.staff,
                                      [s.id]: { ...prev.staff[s.id], password: '' },
                                    },
                                  }));
                                  appendLog(currentUser, `Đặt lại mật khẩu về 123456 cho ${s.name}`);
                                  showToast(`Đã đặt lại mật khẩu của ${s.name} về 123456!`);
                                }}
                                className={`px-2 py-1 rounded-lg text-[10px] font-bold border ${
                                  s.password
                                    ? 'bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100'
                                    : 'bg-slate-100 border-slate-200 text-slate-500'
                                }`}
                              >
                                {s.password ? 'Reset 123456' : 'Mặc định'}
                              </button>
                            </td>
                          )}
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>

              {/* HƯỚNG DẪN & MÃ NGUỒN GOOGLE APPS SCRIPT LƯU MINH CHỨNG LÊN GOOGLE DRIVE TRƯỜNG */}
              {currentUser.id === 'ADMIN' && (
                <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 space-y-2.5 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-extrabold text-blue-950 flex items-center gap-1.5">
                      <FolderOpen className="w-4 h-4 text-blue-700" />
                      Cấu hình Google Apps Script (Đồng bộ Google Sheets + Tự động lưu Minh chứng vào Google Drive Trường)
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (navigator.clipboard && navigator.clipboard.writeText) {
                          navigator.clipboard.writeText(GOOGLE_APPS_SCRIPT_TEMPLATE);
                        } else {
                          const ta = document.createElement('textarea');
                          ta.value = GOOGLE_APPS_SCRIPT_TEMPLATE;
                          document.body.appendChild(ta);
                          ta.select();
                          document.execCommand('copy');
                          document.body.removeChild(ta);
                        }
                        showToast('Đã sao chép mã Google Apps Script vào bộ nhớ tạm!');
                      }}
                      className="px-3 py-1.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold flex items-center gap-1 shadow-sm"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      Sao chép mã Apps Script
                    </button>
                  </div>
                  <p className="text-slate-600">
                    Mở Google Sheets của Trường &rarr; <b>Tiện ích mở rộng &rarr; Apps Script</b> &rarr; Dán đoạn mã này vào &rarr; Bấm <b>Triển khai &rarr; Tùy chọn triển khai mới (Ứng dụng web, quyền truy cập: Bất kỳ ai)</b> và dán URL vào ô phía trên. Khi giáo viên tải tệp minh chứng lên, hệ thống tự tạo thư mục <code>Minh_Chung_THPT_Nam_Truc_2026_2027 / Tổ / Họ_Tên / Quý</code> trên Google Drive của Trường.
                  </p>
                  <pre className="p-3 rounded-xl bg-slate-900 text-emerald-300 font-mono text-[10.5px] max-h-36 overflow-auto">
                    {GOOGLE_APPS_SCRIPT_TEMPLATE}
                  </pre>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* PHÂN HỆ 7: NHẬT KÝ NGƯỜI DÙNG CHI TIẾT ĐẾN TỪNG GIÂY (ADMIN)       */}
        {/* ================================================================== */}
        {activeTab === 'logs' && (currentUser.id === 'ADMIN' || currentUser.id === 101) && (
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-amber-300 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  7. NHẬT KÝ HOẠT ĐỘNG NGƯỜI DÙNG (85 TÀI KHOẢN TOÀN TRƯỜNG)
                </h2>
                <p className="text-xs text-slate-500">
                  Ghi nhận tự động đến từng giây mọi thao tác đăng nhập, chấm điểm, nhập file Word, lưu dữ liệu và phê duyệt
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const rows = (appData.auditLogs || [])
                      .map(
                        (l, i) =>
                          `<tr><td class="center">${i + 1}</td><td class="center">${l.time}</td><td class="bold">${l.userName}</td><td>${l.action}</td></tr>`
                      )
                      .join('');
                    downloadWordHtml(
                      'Nhat_ky_nguoi_dung_KPI_THPT_Nam_Truc.doc',
                      'Nhật ký hệ thống',
                      `${getHeaderWordHtml()}<h2>NHẬT KÝ HOẠT ĐỘNG HỆ THỐNG ĐÁNH GIÁ VIÊN CHỨC</h2><table><thead><tr><th>TT</th><th>Thời gian</th><th>Người thực hiện</th><th>Nội dung thao tác</th></tr></thead><tbody>${rows}</tbody></table>`,
                      false
                    );
                  }}
                  className="px-3 py-2 rounded-xl bg-blue-700 text-white text-xs font-bold flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  Xuất Nhật ký (.doc)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAppData((prev) => ({
                      ...prev,
                      auditLogs: (prev.auditLogs || []).slice(0, 50),
                    }));
                    showToast('Đã dọn bớt nhật ký cũ (giữ lại 50 bản ghi mới nhất).');
                  }}
                  className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-xs font-bold"
                >
                  Dọn nhật ký cũ
                </button>
              </div>
            </div>

            {/* 05 Bộ lọc tra cứu Nhật ký */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              <select
                value={logDeptFilter}
                onChange={(e) => setLogDeptFilter(e.target.value)}
                className="p-2 rounded-xl border border-slate-300 text-xs font-bold bg-slate-50"
              >
                <option value="ALL">Tất cả 07 Tổ &amp; Admin</option>
                <option value="TOAN_TRUONG">Quản trị hệ thống (Admin)</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>

              <select
                value={logUserFilter}
                onChange={(e) => setLogUserFilter(e.target.value)}
                className="p-2 rounded-xl border border-slate-300 text-xs font-bold bg-white"
              >
                <option value="ALL">Tất cả 85 tài khoản</option>
                <option value="ADMIN">Quản trị hệ thống (Admin)</option>
                {allStaffArray.map((s) => (
                  <option key={s.id} value={String(s.id)}>
                    {s.name} ({DEPARTMENTS.find((d) => d.id === s.dept)?.name})
                  </option>
                ))}
              </select>

              <input
                type="date"
                value={logDateFrom}
                onChange={(e) => setLogDateFrom(e.target.value)}
                title="Từ ngày"
                className="p-2 rounded-xl border border-slate-300 text-xs font-semibold"
              />

              <input
                type="date"
                value={logDateTo}
                onChange={(e) => setLogDateTo(e.target.value)}
                title="Đến ngày"
                className="p-2 rounded-xl border border-slate-300 text-xs font-semibold"
              />

              <input
                type="text"
                value={logKeyword}
                onChange={(e) => setLogKeyword(e.target.value)}
                placeholder="Tìm từ khóa thao tác..."
                className="p-2 rounded-xl border border-slate-300 text-xs"
              />
            </div>

            {/* Bảng danh sách Nhật ký người dùng */}
            <div className="overflow-x-auto max-h-[520px] border border-slate-200 rounded-xl">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-100 font-bold text-slate-700 sticky top-0 border-b border-slate-200">
                  <tr>
                    <th className="p-2.5 text-center w-12">TT</th>
                    <th className="p-2.5 w-40">Thời gian (giây)</th>
                    <th className="p-2.5 w-52">Người thực hiện</th>
                    <th className="p-2.5 w-44">Đơn vị / Tổ</th>
                    <th className="p-2.5">Nội dung thao tác chi tiết</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {(appData.auditLogs || [])
                    .filter((log) => {
                      if (logDeptFilter !== 'ALL' && log.dept !== logDeptFilter) return false;
                      if (logUserFilter !== 'ALL' && String(log.userId) !== String(logUserFilter))
                        return false;
                      if (logDateFrom && log.isoDate && log.isoDate < logDateFrom) return false;
                      if (logDateTo && log.isoDate && log.isoDate > logDateTo) return false;
                      if (
                        logKeyword &&
                        !`${log.userName} ${log.action}`
                          .toLowerCase()
                          .includes(logKeyword.toLowerCase())
                      )
                        return false;
                      return true;
                    })
                    .map((log, idx) => (
                      <tr key={log.id} className="hover:bg-slate-50">
                        <td className="p-2 text-center text-slate-500">{idx + 1}</td>
                        <td className="p-2 font-mono text-[11px] text-slate-700">{log.time}</td>
                        <td className="p-2 font-bold text-slate-900">{log.userName}</td>
                        <td className="p-2 text-slate-600">
                          {log.dept === 'TOAN_TRUONG'
                            ? 'Toàn Trường (Admin)'
                            : DEPARTMENTS.find((d) => d.id === log.dept)?.name || log.dept}
                        </td>
                        <td className="p-2 text-slate-800">{log.action}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* ==================================================================== */}
      {/* MODAL 1: CẬP NHẬT MINH CHỨNG TRỰC TUYẾN (TẢI LÊN GOOGLE DRIVE TRƯỜNG) */}
      {/* ==================================================================== */}
      {evidenceModal && (() => {
        const taskObj = quarterObj.tasks.find((t) => t.id === evidenceModal.taskId);
        if (!taskObj) return null;

        const fileToBase64 = (file) =>
          new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
              const res = String(reader.result || '');
              const idx = res.indexOf(',');
              resolve(idx !== -1 ? res.slice(idx + 1) : res);
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
          });

        const handleFileUpload = async (e) => {
          const files = Array.from(e.target.files || []);
          e.target.value = '';
          if (files.length === 0) return;

          const validFiles = files.filter((f) => f.size <= 3.5 * 1024 * 1024);
          if (validFiles.length < files.length) {
            showToast('Một số tệp vượt quá giới hạn 3 MB/tệp đã được bỏ qua để tiết kiệm dung lượng Drive.', 'error');
          }
          if (validFiles.length === 0) return;

          const hasRealCloud =
            Boolean(appData.cloudUrl) && !appData.cloudUrl.includes('Placeholder');
          const deptName = DEPARTMENTS.find((d) => d.id === targetStaff.dept)?.name || 'To_CM';
          const qLabel = `Quy_${selectedQuarter.replace('Q', '')}`;

          setUploadingDrive(true);
          const addedMeta = [];
          try {
            for (const f of validFiles) {
              let driveUrl = '';
              if (hasRealCloud) {
                try {
                  const base64Data = await fileToBase64(f);
                  const resp = await fetch(appData.cloudUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    body: JSON.stringify({
                      action: 'uploadEvidence',
                      rootFolderId: (appData.driveRootFolderId || '').trim(),
                      deptName,
                      staffName: targetStaff.name,
                      quarter: qLabel,
                      taskCode: taskObj.code,
                      fileName: `${taskObj.code}_${f.name}`,
                      mimeType: f.type || 'application/octet-stream',
                      base64Data,
                    }),
                  });
                  const json = await resp.json();
                  if (json && json.ok && json.driveUrl) {
                    driveUrl = json.driveUrl;
                  }
                } catch {
                  // Fallback lưu thông tin tệp nếu mạng/CORS chưa phản hồi JSON
                }
              }

              addedMeta.push({
                name: f.name,
                sizeKB: Math.max(1, Math.round(f.size / 1024)),
                uploadedAt: new Date().toLocaleString('vi-VN'),
                driveUrl,
                storageType: driveUrl ? 'Google Drive Trường' : 'Hồ sơ hệ thống',
              });
            }

            setIsDirty(true);
            setAppData((prev) => {
              const st = prev.staff[targetStaff.id];
              const q = st.quarters[selectedQuarter];
              return {
                ...prev,
                staff: {
                  ...prev.staff,
                  [targetStaff.id]: {
                    ...st,
                    quarters: {
                      ...st.quarters,
                      [selectedQuarter]: {
                        ...q,
                        tasks: q.tasks.map((t) =>
                          t.id === taskObj.id
                            ? { ...t, evidenceFiles: [...(t.evidenceFiles || []), ...addedMeta] }
                            : t
                        ),
                      },
                    },
                  },
                },
              };
            });
            appendLog(
              currentUser,
              `Tải lên ${addedMeta.length} tệp minh chứng cho mã ${taskObj.code} (${targetStaff.name})`
            );
            const driveCount = addedMeta.filter((x) => x.driveUrl).length;
            showToast(
              driveCount > 0
                ? `Đã tải ${driveCount} tệp lên Google Drive Trường THPT Nam Trực!`
                : `Đã đính kèm ${addedMeta.length} tệp minh chứng vào hồ sơ!`
            );
          } finally {
            setUploadingDrive(false);
          }
        };

        return (
          <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden">
              <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
                <div className="text-xs font-extrabold uppercase">
                  Hồ sơ Minh chứng trực tuyến — [{taskObj.code}]
                </div>
                <button
                  type="button"
                  onClick={() => setEvidenceModal(null)}
                  className="p-1 rounded-lg hover:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-5 space-y-4 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="font-bold text-slate-900">{taskObj.name}</div>
                  <div className="text-slate-500 mt-1">
                    <b>Minh chứng yêu cầu:</b> {taskObj.evidence}
                  </div>
                </div>

                {canEditSelf && (
                  <div className="space-y-1.5">
                    <label className="block font-bold text-slate-700">
                      1. Tải tệp minh chứng lên Google Drive của Trường (Ảnh, PDF, Word, Excel ≤ 3 MB/tệp)
                    </label>
                    <input
                      type="file"
                      multiple
                      disabled={uploadingDrive}
                      onChange={handleFileUpload}
                      className="w-full p-2 rounded-xl border border-dashed border-blue-400 bg-blue-50/40 text-xs disabled:opacity-60"
                    />
                    {uploadingDrive && (
                      <div className="text-[11px] font-bold text-blue-700 flex items-center gap-1.5">
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        Đang tải tệp lên Google Drive Trường THPT Nam Trực...
                      </div>
                    )}
                    <div className="text-[10.5px] text-slate-500">
                      Thư mục lưu tự động: <code>Minh_Chung_THPT_Nam_Truc_2026_2027 / {DEPARTMENTS.find((d) => d.id === targetStaff.dept)?.name} / {targetStaff.name} / Quý {selectedQuarter.replace('Q', '')}</code>
                    </div>
                  </div>
                )}

                <div>
                  <div className="font-bold text-slate-700 mb-1">
                    Danh sách tệp đã nộp ({(taskObj.evidenceFiles || []).length} tệp):
                  </div>
                  {(taskObj.evidenceFiles || []).length === 0 ? (
                    <div className="text-slate-400 italic">Chưa có tệp đính kèm nào.</div>
                  ) : (
                    <ul className="space-y-1.5 max-h-36 overflow-y-auto">
                      {(taskObj.evidenceFiles || []).map((f, i) => (
                        <li
                          key={i}
                          className="flex items-center justify-between gap-2 p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900"
                        >
                          <div className="min-w-0">
                            <div className="truncate font-semibold">
                              • {f.name} ({f.sizeKB} KB)
                            </div>
                            <div className="text-[10px] text-emerald-700">
                              {f.storageType || 'Hồ sơ hệ thống'} • {f.uploadedAt}
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            {f.driveUrl && (
                              <a
                                href={f.driveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="px-2 py-0.5 rounded bg-blue-700 text-white text-[10px] font-bold flex items-center gap-1"
                              >
                                <ExternalLink className="w-3 h-3" />
                                Mở Drive
                              </a>
                            )}
                            {canEditSelf && (
                              <button
                                type="button"
                                onClick={() => {
                                  setIsDirty(true);
                                  setAppData((prev) => {
                                    const st = prev.staff[targetStaff.id];
                                    const q = st.quarters[selectedQuarter];
                                    return {
                                      ...prev,
                                      staff: {
                                        ...prev.staff,
                                        [targetStaff.id]: {
                                          ...st,
                                          quarters: {
                                            ...st.quarters,
                                            [selectedQuarter]: {
                                              ...q,
                                              tasks: q.tasks.map((t) =>
                                                t.id === taskObj.id
                                                  ? {
                                                      ...t,
                                                      evidenceFiles: (t.evidenceFiles || []).filter(
                                                        (_, idx) => idx !== i
                                                      ),
                                                    }
                                                  : t
                                              ),
                                            },
                                          },
                                        },
                                      },
                                    };
                                  });
                                }}
                                className="text-red-600 hover:underline font-bold"
                              >
                                Xóa
                              </button>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    2. Mô tả sản phẩm / Đường dẫn minh chứng điện tử (vnEdu, iOffice, Drive):
                  </label>
                  <textarea
                    rows={3}
                    disabled={!canEditSelf}
                    value={taskObj.evidenceNote || ''}
                    onChange={(e) => {
                      const noteVal = e.target.value;
                      setIsDirty(true);
                      setAppData((prev) => {
                        const st = prev.staff[targetStaff.id];
                        const q = st.quarters[selectedQuarter];
                        return {
                          ...prev,
                          staff: {
                            ...prev.staff,
                            [targetStaff.id]: {
                              ...st,
                              quarters: {
                                ...st.quarters,
                                [selectedQuarter]: {
                                  ...q,
                                  tasks: q.tasks.map((t) =>
                                    t.id === taskObj.id ? { ...t, evidenceNote: noteVal } : t
                                  ),
                                },
                              },
                            },
                          },
                        };
                      });
                    }}
                    placeholder="Nhập số hiệu văn bản, link Google Drive, hoặc mô tả kết quả thực hiện..."
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs disabled:bg-slate-100"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={() => {
                      setEvidenceModal(null);
                      showToast('Đã cập nhật minh chứng trực tuyến!');
                    }}
                    className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold"
                  >
                    Xong &amp; Đóng
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ==================================================================== */}
      {/* MODAL 2: NHẬP NGƯỢC ĐIỂM TỪ FILE WORD BIỂU MẪU 03                    */}
      {/* ==================================================================== */}
      {bm03ImportModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden">
            <div className="p-4 bg-emerald-900 text-white flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase">
                Nhập ngược điểm KPI Quý từ Biểu mẫu 03 (.docx / .doc / Copy-Paste từ Word)
              </div>
              <button
                type="button"
                onClick={() => {
                  setBm03ImportModal(false);
                  setBm03ImportError('');
                }}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Cách 1: Chọn tệp BM 03 (.docx, .doc, .html, .txt)
                  </label>
                  <input
                    type="file"
                    accept=".docx,.doc,.html,.htm,.txt"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      e.target.value = '';
                      if (!file) return;
                      setBm03ImportError('');
                      setBm03FileName(file.name);
                      try {
                        const { rows, previewText } = await extractTableRowsFromFile(file);
                        setBm03PasteText(previewText);
                        setBm03ParsedRows(rows);
                        parseBM03FromRows(rows, bm03ImportSource);
                      } catch (err) {
                        setBm03ParsedRows([]);
                        setBm03PreviewRows([]);
                        setBm03ImportError(err?.message || 'Không thể đọc tệp đã chọn.');
                      }
                    }}
                    className="w-full p-2 rounded-xl border border-slate-300 bg-slate-50"
                  />
                  {bm03FileName && (
                    <div className="text-[11px] text-emerald-700 font-semibold mt-1 truncate">
                      Tệp đã chọn: {bm03FileName}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Đọc điểm từ cột trong tệp Biểu mẫu 03
                  </label>
                  <select
                    value={bm03ImportSource}
                    onChange={(e) => {
                      const nextSrc = e.target.value;
                      setBm03ImportSource(nextSrc);
                      if (bm03ParsedRows.length > 0) {
                        parseBM03FromRows(bm03ParsedRows, nextSrc);
                      } else if (bm03PasteText) {
                        parseBM03Text(bm03PasteText, nextSrc);
                      }
                    }}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-white font-bold text-slate-800"
                  >
                    <option value="auto">
                      Tự động ({canEditEval ? 'Ưu tiên cột Người ĐG chấm' : 'Ưu tiên cột Tự chấm'})
                    </option>
                    <option value="self">Đọc từ cột Viên chức tự chấm (SL / CL / TĐ)</option>
                    <option value="eval">Đọc từ cột Người đánh giá chấm (SL / CL / TĐ)</option>
                  </select>
                </div>
              </div>

              {bm03ImportError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 font-bold">
                  ⚠ {bm03ImportError}
                </div>
              )}

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Cách 2: Hoặc bôi đen bảng trong Word (Ctrl+C) rồi dán trực tiếp (Ctrl+V) vào đây
                </label>
                <textarea
                  rows={4}
                  value={bm03PasteText}
                  onChange={(e) => {
                    setBm03ImportError('');
                    setBm03PasteText(e.target.value);
                    parseBM03Text(e.target.value, bm03ImportSource);
                  }}
                  placeholder="Dán nội dung bảng Biểu mẫu 03 có chứa Mã SP (VD: GV1.01, TT1.01...) và các cột SL% CL% TĐ%..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-mono text-[11px]"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 max-h-44 overflow-y-auto">
                <div className="font-bold text-slate-800 mb-1.5 flex items-center justify-between">
                  <span>
                    Kết quả nhận diện tự động ({bm03PreviewRows.length}/{quarterObj.tasks.length} đầu việc):
                  </span>
                  {bm03PreviewRows.length > 0 && (
                    <span className="text-emerald-700">
                      Tổng điểm dự kiến:{' '}
                      {round2(bm03PreviewRows.reduce((s, r) => s + r.pts, 0)).toFixed(2)}đ
                    </span>
                  )}
                </div>
                {bm03PreviewRows.length === 0 ? (
                  <div className="text-slate-500">
                    Chưa nhận diện được dòng điểm nào. Hãy kiểm tra tệp BM 03 có đúng mã đầu việc của{' '}
                    <b>{targetStaff.name}</b> và đã điền số vào các cột SL% / CL% / TĐ% chưa.
                  </div>
                ) : (
                  <div className="space-y-1">
                    {bm03PreviewRows.map((r) => (
                      <div
                        key={r.taskId}
                        className="flex items-center justify-between text-[11px] bg-white px-2.5 py-1 rounded-lg border border-slate-200"
                      >
                        <span className="font-bold text-blue-900">
                          {r.code}{' '}
                          <span className="text-[10px] font-normal text-slate-500">
                            ({r.pickedFrom})
                          </span>
                        </span>
                        <span>
                          SL: <b>{r.sl}%</b> • CL: <b>{r.cl}%</b> • TĐ: <b>{r.td}%</b> →{' '}
                          <b className="text-emerald-700">{r.pts.toFixed(2)}đ</b>
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    setBm03ImportModal(false);
                    setBm03ImportError('');
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={applyBM03Import}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                >
                  Xác nhận nhập điểm ({bm03PreviewRows.length} đầu việc)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 3: NHẬP NGƯỢC ĐIỂM TỪ FILE WORD BIỂU MẪU 07 (30 ĐIỂM)          */}
      {/* ==================================================================== */}
      {bm07ImportModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden">
            <div className="p-4 bg-indigo-900 text-white flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase">
                Nhập ngược điểm Tiêu chí chung (30đ) từ Biểu mẫu 07 (.docx / .doc)
              </div>
              <button
                type="button"
                onClick={() => {
                  setBm07ImportModal(false);
                  setBm07ImportError('');
                }}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Chọn tệp Biểu mẫu 07 (.docx, .doc, .html, .txt) hoặc dán bảng từ Word
                </label>
                <input
                  type="file"
                  accept=".docx,.doc,.html,.htm,.txt"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    e.target.value = '';
                    if (!file) return;
                    setBm07ImportError('');
                    try {
                      const { rows, previewText } = await extractTableRowsFromFile(file);
                      setBm07PasteText(previewText);
                      parseBM07FromRows(rows);
                    } catch (err) {
                      setBm07PreviewRows([]);
                      setBm07ImportError(err?.message || 'Không thể đọc tệp Biểu mẫu 07.');
                    }
                  }}
                  className="w-full p-2 rounded-xl border border-slate-300 bg-slate-50 mb-2"
                />
                {bm07ImportError && (
                  <div className="p-2.5 mb-2 rounded-xl bg-red-50 border border-red-200 text-red-800 font-bold">
                    ⚠ {bm07ImportError}
                  </div>
                )}
                <textarea
                  rows={5}
                  value={bm07PasteText}
                  onChange={(e) => {
                    setBm07ImportError('');
                    setBm07PasteText(e.target.value);
                    parseBM07Text(e.target.value);
                  }}
                  placeholder="Dán nội dung bảng Biểu mẫu 07 (gồm các mã 1.a -> 3.c và điểm đạt)..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-mono text-[11px]"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 max-h-40 overflow-y-auto">
                <div className="font-bold text-slate-800 mb-1">
                  Nhận diện tự động ({bm07PreviewRows.length}/{GENERAL_CRITERIA_30.length} tiêu chí):
                </div>
                {bm07PreviewRows.map((r) => (
                  <div key={r.id} className="flex justify-between text-[11px]">
                    <span className="font-bold text-indigo-900">Tiêu chí {r.id}</span>
                    <span>
                      Điểm: <b>{r.val}</b> / {r.max}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    setBm07ImportModal(false);
                    setBm07ImportError('');
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={applyBM07Import}
                  className="px-4 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white font-bold"
                >
                  Xác nhận nhập điểm BM 07
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 4: NHẬP NGƯỢC ĐIỂM TỪ FILE WORD MẪU TC-06 (ĐÁNH GIÁ TỔ)        */}
      {/* ==================================================================== */}
      {tc06ImportModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden">
            <div className="p-4 bg-blue-900 text-white flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase">
                Nhập ngược mức chấm 0–4 của Tổ từ Mẫu TC-06 (.docx / .doc / Word)
              </div>
              <button
                type="button"
                onClick={() => {
                  setTc06ImportModal(false);
                  setTc06ImportError('');
                }}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Chọn tệp Mẫu TC-06 (.docx, .doc, .html, .txt) hoặc dán bảng từ Word
                </label>
                <input
                  type="file"
                  accept=".docx,.doc,.html,.htm,.txt"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    e.target.value = '';
                    if (!file) return;
                    setTc06ImportError('');
                    try {
                      const { rows, previewText } = await extractTableRowsFromFile(file);
                      setTc06PasteText(previewText);
                      parseTC06FromRows(rows);
                    } catch (err) {
                      setTc06PreviewRows([]);
                      setTc06ImportError(err?.message || 'Không thể đọc tệp Mẫu TC-06.');
                    }
                  }}
                  className="w-full p-2 rounded-xl border border-slate-300 bg-slate-50 mb-2"
                />
                {tc06ImportError && (
                  <div className="p-2.5 mb-2 rounded-xl bg-red-50 border border-red-200 text-red-800 font-bold">
                    ⚠ {tc06ImportError}
                  </div>
                )}
                <textarea
                  rows={5}
                  value={tc06PasteText}
                  onChange={(e) => {
                    setTc06ImportError('');
                    setTc06PasteText(e.target.value);
                    parseTC06Text(e.target.value);
                  }}
                  placeholder="Dán nội dung bảng Mẫu TC-06 (gồm các mã A1.1 -> B4.3 và mức chấm 0–4)..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-mono text-[11px]"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 max-h-40 overflow-y-auto">
                <div className="font-bold text-slate-800 mb-1">
                  Nhận diện tự động ({tc06PreviewRows.length}/{ORG_CRITERIA_25.length} tiêu chí Tổ):
                </div>
                {tc06PreviewRows.map((r) => (
                  <div key={r.id} className="flex justify-between text-[11px]">
                    <span className="font-bold text-blue-900">Tiêu chí {r.id}</span>
                    <span>
                      Mức chấm: <b>Mức {r.level}</b> ({r.level * 25}%)
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    setTc06ImportModal(false);
                    setTc06ImportError('');
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={applyTC06Import}
                  className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold"
                >
                  Xác nhận nhập điểm TC-06
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 5: ĐỔI MẬT KHẨU CÁ NHÂN                                        */}
      {/* ==================================================================== */}
      {changePwModal && currentUser && currentUser.id !== 'ADMIN' && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full overflow-hidden">
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase flex items-center gap-1.5">
                <KeyRound className="w-4 h-4 text-amber-300" />
                Đổi mật khẩu cá nhân — {currentUser.name}
              </div>
              <button
                type="button"
                onClick={() => setChangePwModal(false)}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Mật khẩu hiện tại</label>
                <input
                  type="password"
                  value={pwForm.oldPw}
                  onChange={(e) => setPwForm((p) => ({ ...p, oldPw: e.target.value }))}
                  placeholder="Mặc định ban đầu: 123456"
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Mật khẩu mới (tối thiểu 4 ký tự)
                </label>
                <input
                  type="password"
                  value={pwForm.newPw}
                  onChange={(e) => setPwForm((p) => ({ ...p, newPw: e.target.value }))}
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Xác nhận mật khẩu mới</label>
                <input
                  type="password"
                  value={pwForm.confirmPw}
                  onChange={(e) => setPwForm((p) => ({ ...p, confirmPw: e.target.value }))}
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setChangePwModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const expected = currentUser.password || '123456';
                    if (pwForm.oldPw !== expected) {
                      showToast('Mật khẩu hiện tại không chính xác!', 'error');
                      return;
                    }
                    if (pwForm.newPw.trim().length < 4) {
                      showToast('Mật khẩu mới phải có ít nhất 4 ký tự!', 'error');
                      return;
                    }
                    if (pwForm.newPw !== pwForm.confirmPw) {
                      showToast('Xác nhận mật khẩu mới chưa khớp!', 'error');
                      return;
                    }
                    setAppData((prev) => ({
                      ...prev,
                      staff: {
                        ...prev.staff,
                        [currentUser.id]: {
                          ...prev.staff[currentUser.id],
                          password: pwForm.newPw.trim(),
                        },
                      },
                    }));
                    setChangePwModal(false);
                    appendLog(currentUser, 'Đổi mật khẩu đăng nhập cá nhân');
                    showToast('Đã đổi mật khẩu thành công! Hãy bấm Đẩy lên Cloud để đồng bộ.');
                  }}
                  className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold"
                >
                  Lưu mật khẩu mới
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 6: XÁC NHẬN PHỤC HỒI DỮ LIỆU TỪ BẢN SAO LƯU KỲ ĐÁNH GIÁ       */}
      {/* ==================================================================== */}
      {confirmRestoreModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden">
            <div className="p-4 bg-amber-700 text-white flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase flex items-center gap-1.5">
                <RotateCcw className="w-4 h-4" />
                Xác nhận Phục hồi dữ liệu — {confirmRestoreModal.periodLabel}
              </div>
              <button
                type="button"
                onClick={() => setConfirmRestoreModal(null)}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4 text-xs">
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 space-y-1 text-slate-800">
                <div>
                  <b>Mốc sao lưu:</b> {confirmRestoreModal.periodLabel}
                </div>
                <div>
                  <b>Thời điểm tạo bản sao lưu:</b> {confirmRestoreModal.createdAt} (bởi{' '}
                  {confirmRestoreModal.createdBy || 'Admin'})
                </div>
                <div>
                  <b>Thống kê trong bản sao lưu:</b>{' '}
                  {confirmRestoreModal.stats?.evaluatedCount || 0}/84 hồ sơ đã chấm điểm •{' '}
                  {confirmRestoreModal.stats?.lockedCount || 0} hồ sơ đã khóa sổ
                </div>
                {confirmRestoreModal.note && (
                  <div className="text-slate-600 italic">
                    <b>Ghi chú:</b> {confirmRestoreModal.note}
                  </div>
                )}
              </div>

              <p className="text-slate-600">
                Hệ thống giữ nguyên mật khẩu đăng nhập cá nhân của 84 CBGVNV. Vui lòng chọn phạm vi dữ liệu muốn phục hồi:
              </p>

              <div className="space-y-2">
                {['Q1', 'Q2', 'Q3'].includes(confirmRestoreModal.periodKey) && (
                  <button
                    type="button"
                    onClick={() => handleRestorePeriodBackup(confirmRestoreModal, 'PERIOD_ONLY')}
                    className="w-full p-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-left flex items-center justify-between gap-2 shadow"
                  >
                    <div>
                      <div>
                        1. Chỉ phục hồi dữ liệu riêng {confirmRestoreModal.periodLabel} (Khuyên dùng)
                      </div>
                      <div className="text-[10.5px] font-normal text-blue-100">
                        Khôi phục điểm, minh chứng &amp; trạng thái duyệt của riêng{' '}
                        {confirmRestoreModal.periodKey}, không làm ảnh hưởng các quý khác
                      </div>
                    </div>
                    <RotateCcw className="w-4 h-4 shrink-0" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleRestorePeriodBackup(confirmRestoreModal, 'FULL')}
                  className="w-full p-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-left flex items-center justify-between gap-2 shadow"
                >
                  <div>
                    <div>
                      {['Q1', 'Q2', 'Q3'].includes(confirmRestoreModal.periodKey)
                        ? '2. Phục hồi toàn bộ dữ liệu hệ thống về đúng thời điểm này'
                        : 'Phục hồi toàn bộ dữ liệu Tổng kết Năm học (Quý I–III, BM 07 & 07 Tổ)'}
                    </div>
                    <div className="text-[10.5px] font-normal text-amber-100">
                      Khôi phục toàn bộ điểm các quý, Tiêu chí chung 30đ và đánh giá 07 Tổ tại thời điểm chốt
                    </div>
                  </div>
                  <RotateCcw className="w-4 h-4 shrink-0" />
                </button>
              </div>

              <div className="flex justify-end pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setConfirmRestoreModal(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                >
                  Hủy bỏ
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppErrorBoundary>
      <MainApp />
    </AppErrorBoundary>
  );
}
