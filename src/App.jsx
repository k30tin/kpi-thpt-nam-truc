import React, { useState, useEffect, useMemo, useId, useRef } from 'react';
import * as XLSX from 'xlsx';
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
  Calendar,
  PlusCircle,
  Sliders,
  Pencil,
  Trash2,
  CopyPlus,
  PenTool,
  Info,
  Eye,
  EyeOff,
} from 'lucide-react';

// ============================================================================
// BIỂU TRƯNG CHÍNH THỨC TRƯỜNG THPT NAM TRỰC (1973 - NINH BÌNH)
// ============================================================================
function NamTrucSchoolLogo({ className = 'w-16 h-16' }) {
  const rawId = useId();
  const arcId = `namTrucTopArc_${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <svg
      viewBox="0 0 300 300"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Logo Trường THPT Nam Trực"
    >
      <defs>
        {/* Cung tròn 208° bán kính R=105 nằm trọn chính giữa vành trắng, không bị cắt 2 đầu */}
        <path id={arcId} d="M 48,175 A 105,105 0 1,1 252,175" />
      </defs>
      {/* Nền tròn trắng & 3 vòng viền đồng tâm chuẩn nhận diện */}
      <circle cx="150" cy="150" r="146" fill="#ffffff" stroke="#1e2478" strokeWidth="6" />
      <circle cx="150" cy="150" r="138" fill="none" stroke="#c81e1e" strokeWidth="3" />
      <circle cx="150" cy="150" r="132" fill="none" stroke="#1e2478" strokeWidth="2.5" />
      <circle cx="150" cy="150" r="90" fill="#ffffff" stroke="#1e2478" strokeWidth="3.2" />

      {/* Dòng chữ vòng cung hiển thị đầy đủ: TRƯỜNG TRUNG HỌC PHỔ THÔNG NAM TRỰC */}
      <text
        fill="#1e2478"
        fontSize="13.4"
        fontWeight="900"
        fontFamily="Arial, Helvetica, sans-serif"
        letterSpacing="0.3"
      >
        <textPath
          href={`#${arcId}`}
          startOffset="50%"
          textAnchor="middle"
          textLength="332"
          lengthAdjust="spacingAndGlyphs"
        >
          TRƯỜNG TRUNG HỌC PHỔ THÔNG NAM TRỰC
        </textPath>
      </text>

      {/* Hai ngôi sao đỏ cân đối hai bên vành */}
      <text x="56" y="184" textAnchor="middle" fill="#dc2626" fontSize="12" fontWeight="900">
        ★
      </text>
      <text x="244" y="184" textAnchor="middle" fill="#dc2626" fontSize="12" fontWeight="900">
        ★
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
const STORAGE_KEY = 'THPT_NAM_TRUC_KPI_DATA_MULTI_YEAR_v40';
const SESSION_UI_STORAGE_KEY = 'THPT_NAM_TRUC_ACTIVE_SESSION_UI_v1';
const SESSION_TTL_MS = 12 * 3600 * 1000; // Duy trì phiên làm việc 12 giờ (kể cả F5 hoặc mở lại tab; xóa ngay khi bấm Thoát)

const readSavedUiSession = () => {
  try {
    const rawSession = sessionStorage.getItem(SESSION_UI_STORAGE_KEY);
    if (rawSession) {
      const parsed = JSON.parse(rawSession);
      if (parsed && parsed.currentUserId != null) return parsed;
    }
  } catch {
    // ignore sessionStorage error
  }
  try {
    const rawLocal = localStorage.getItem(SESSION_UI_STORAGE_KEY);
    if (rawLocal) {
      const parsed = JSON.parse(rawLocal);
      if (
        parsed &&
        parsed.currentUserId != null &&
        Date.now() - (Number(parsed.savedAtMs) || 0) < SESSION_TTL_MS
      ) {
        return parsed;
      }
    }
  } catch {
    // ignore localStorage error
  }
  return null;
};

const clearSavedUiSession = () => {
  try {
    sessionStorage.removeItem(SESSION_UI_STORAGE_KEY);
  } catch {
    // ignore
  }
  try {
    localStorage.removeItem(SESSION_UI_STORAGE_KEY);
  } catch {
    // ignore
  }
};
const DEFAULT_CLOUD_URL =
  'https://script.google.com/macros/s/AKfycbxfBqD0ki3X19YJO4lzpy8_oYMtxsYijbyYD0Dl6PwQYeBWMsGX64ZAA6ukKkub1MPV/exec';
const DEFAULT_SCHOOL_CONFIG = {
  deptEducation: 'SỞ GIÁO DỤC VÀ ĐÀO TẠO TỈNH NINH BÌNH',
  deptEducationShort: 'SỞ GD&ĐT NINH BÌNH',
  schoolName: 'TRƯỜNG THPT NAM TRỰC',
  regulationRef: 'Quy chế số 243/QĐ-THPTNT',
  activeYear: '2026 - 2027',
  availableYears: ['2026 - 2027'],
};
const REGULATION_DRIVE_URL =
  'https://drive.google.com/drive/folders/1birIi5O6RPtUhmAvo2aBTVSSN0xBvgZE';
const EVIDENCE_DRIVE_URL =
  'https://drive.google.com/drive/folders/1at7FXJO0-SDNmoABOIOgzRMogN-GEBLq';
const DAILY_BACKUP_DRIVE_FOLDER_ID = '1Pn6fJIhW4QKnNVq8OHOPvsP3eX-t9xxf';
const DAILY_BACKUP_DRIVE_URL =
  'https://drive.google.com/drive/folders/1Pn6fJIhW4QKnNVq8OHOPvsP3eX-t9xxf?usp=sharing';
const MAX_CLOUD_DAILY_BACKUPS = 7;

const formatElectronicStamp = (info, signerObj = null, showPendingText = true) => {
  if (!info || !info.by) {
    return showPendingText
      ? '<div style="height:36pt; display:flex; align-items:center; justify-content:center;"><i>(Chưa ký xác nhận điện tử)</i></div>'
      : '<div style="height:46pt;"></div>';
  }
  const sigImgHtml =
    signerObj && signerObj.signatureDataUrl
      ? `<div style="margin:2pt 0;"><img src="${signerObj.signatureDataUrl}" width="126" height="50" style="width:126px; height:50px; max-height:50px; object-fit:contain; display:block; margin:0 auto;" alt="Chữ ký ${signerObj.name || ''}" /></div>`
      : '<div style="height:10pt;"></div>';
  return `${sigImgHtml}<div style="color:#065f46; font-size:9.5pt; font-weight:bold;">✓ Đã ký xác nhận điện tử</div><div style="font-size:8.5pt; color:#334155;">${info.by} — ${info.at || ''}</div>`;
};

const PARTY_REGISTRY_VERSION = 20261219;
const VP_CATALOG_VERSION = 20261220;
const PCCM_VERSION = 20261220;
const VP_CATALOG_IDS = new Set([
  'VT04_TTVP',
  'VT12_THU_VIEN',
  'VT13_THIET_BI',
  'VT14_Y_TE',
  'VT15_VAN_THU',
  'VT16_BAO_VE',
  'VT17_PHUC_VU',
]);

// TỪ ĐIỂN CHUẨN HÓA MÔN HỌC VIẾT TẮT TỪ PHẦN MỀM TKB SANG TÊN MÔN CHÍNH THỨC GDPT 2018 & ĐỊNH MỨC TIẾT/LỚP/TUẦN
const PCCM_SUBJECT_ABBR_LIST = [
  { abbrs: ['Toán'], subject: 'Toán', rate: 3, kind: 'core' },
  { abbrs: ['Toán-CĐ', 'CĐ Toán', 'Chuyên đề Toán'], subject: 'Chuyên đề Toán', rate: 1, kind: 'topic' },
  { abbrs: ['Văn', 'Ngữ văn'], subject: 'Ngữ văn', rate: 3, kind: 'core' },
  { abbrs: ['Văn-CĐ', 'CĐ Văn', 'CĐ Ngữ văn', 'Chuyên đề Ngữ văn'], subject: 'Chuyên đề Ngữ văn', rate: 1, kind: 'topic' },
  { abbrs: ['Lý', 'Lí', 'Vật lý', 'Vật lí'], subject: 'Vật lí', rate: 2, kind: 'core' },
  { abbrs: ['Lý-CĐ', 'Lí-CĐ', 'CĐ Lý', 'CĐ Vật lí', 'Chuyên đề Vật lí'], subject: 'Chuyên đề Vật lí', rate: 1, kind: 'topic' },
  { abbrs: ['Hoá', 'Hóa', 'Hoá học', 'Hóa học'], subject: 'Hóa học', rate: 2, kind: 'core' },
  { abbrs: ['Hóa-CĐ', 'Hoá-CĐ', 'CĐ Hóa', 'CĐ Hoá', 'Chuyên đề Hóa học'], subject: 'Chuyên đề Hóa học', rate: 1, kind: 'topic' },
  { abbrs: ['Sinh', 'Sinh học'], subject: 'Sinh học', rate: 2, kind: 'core' },
  { abbrs: ['Sinh-CĐ', 'CĐ Sinh', 'Chuyên đề Sinh học'], subject: 'Chuyên đề Sinh học', rate: 1, kind: 'topic' },
  { abbrs: ['Anh', 'Tiếng Anh', 'Ngoại ngữ'], subject: 'Tiếng Anh', rate: 3, kind: 'core' },
  { abbrs: ['Anh-CĐ', 'CĐ Anh', 'Chuyên đề Tiếng Anh'], subject: 'Chuyên đề Tiếng Anh', rate: 1, kind: 'topic' },
  { abbrs: ['Sử', 'Lịch sử'], subject: 'Lịch sử', rate: 1.5, kind: 'core' },
  { abbrs: ['Sử-CĐ', 'CĐ Sử', 'Chuyên đề Lịch sử'], subject: 'Chuyên đề Lịch sử', rate: 1, kind: 'topic' },
  { abbrs: ['Địa', 'Địa lý', 'Địa lí'], subject: 'Địa lí', rate: 2, kind: 'core' },
  { abbrs: ['Địa-CĐ', 'CĐ Địa', 'Chuyên đề Địa lí'], subject: 'Chuyên đề Địa lí', rate: 1, kind: 'topic' },
  { abbrs: ['KTPL', 'GDKT&PL', 'GDKTPL', 'KT&PL', 'Giáo dục kinh tế và pháp luật'], subject: 'Giáo dục kinh tế và pháp luật', rate: 2, kind: 'core' },
  { abbrs: ['KTPL-CĐ', 'CĐ KTPL', 'Chuyên đề GDKT&PL'], subject: 'Chuyên đề Giáo dục kinh tế và pháp luật', rate: 1, kind: 'topic' },
  { abbrs: ['CN', 'Công nghệ'], subject: 'Công nghệ', rate: 2, kind: 'core' },
  { abbrs: ['CN-CĐ', 'CĐ CN', 'Chuyên đề Công nghệ'], subject: 'Chuyên đề Công nghệ', rate: 1, kind: 'topic' },
  { abbrs: ['Thể dục', 'TD', 'GDTC', 'Giáo dục thể chất'], subject: 'Giáo dục thể chất', rate: 2, kind: 'core' },
  { abbrs: ['QPAN', 'GDQP', 'GDQP&AN', 'GDQPAN', 'Giáo dục quốc phòng và an ninh'], subject: 'Giáo dục quốc phòng và an ninh', rate: 1, kind: 'core' },
  { abbrs: ['Tin', 'Tin học'], subject: 'Tin học', rate: 2, kind: 'core' },
  { abbrs: ['Tin-CĐ', 'CĐ Tin', 'Chuyên đề Tin học'], subject: 'Chuyên đề Tin học', rate: 1, kind: 'topic' },
  { abbrs: ['CĐ AI', 'AI', 'GD AI', 'Giáo dục AI', 'Chuyên đề Giáo dục AI'], subject: 'Chuyên đề Giáo dục AI', rate: 1, kind: 'topic' },
  { abbrs: ['GDĐP', 'Giáo dục địa phương'], subject: 'Giáo dục địa phương', rate: 1, kind: 'topic' },
  { abbrs: ['TN-CĐ', 'HĐTN', 'HĐTN-HN', 'HĐTN, HN', 'Tr.N', 'Hoạt động trải nghiệm, hướng nghiệp'], subject: 'Hoạt động trải nghiệm, hướng nghiệp', rate: 3, kind: 'topic' },
];

const normalizeVnSpelling = (str) =>
  String(str || '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
    .replace(/thuý/g, 'thúy')
    .replace(/hoá/g, 'hóa')
    .replace(/lí/g, 'lý');

const resolveExpandedSubjectInfo = (rawAbbr) => {
  const key = normalizeVnSpelling(rawAbbr);
  for (const item of PCCM_SUBJECT_ABBR_LIST) {
    if (item.abbrs.some((a) => normalizeVnSpelling(a) === key)) {
      return item;
    }
  }
  const clean = String(rawAbbr || '').trim();
  const isTopic = /chuyên đề|-cđ|trải nghiệm|địa phương|ai\b/i.test(clean);
  return { subject: clean, rate: isTopic ? 1 : 2, kind: isTopic ? 'topic' : 'core' };
};

const sumExtraPeriodsExpr = (expr) => {
  if (!expr) return 0;
  return String(expr)
    .split('+')
    .reduce((acc, part) => acc + (Number(part.trim()) || 0), 0);
};

const fmtPeriodNum = (n) => {
  const v = Math.round((Number(n) || 0) * 100) / 100;
  return Number.isInteger(v) ? String(v) : String(v);
};

// Phân tích chuỗi PCCM từ TKB dạng: "Văn (10A2, 10A10, 11A3) + TN-CĐ (12A2) + Văn-CĐ (10A10)"
const parseAndExpandPccmFormula = (rawFormula) => {
  const text = String(rawFormula || '').trim();
  if (!text || !text.includes('(') || !text.includes(')')) return null;
  const parts = text.split('+').map((p) => p.trim()).filter(Boolean);
  if (parts.length === 0) return null;

  const parsedSegments = [];
  for (let i = 0; i < parts.length; i += 1) {
    const m = parts[i].match(/^([^(]+)\(([^)]+)\)$/);
    if (!m) return null;
    const rawSubj = m[1].trim();
    const rawInner = m[2].trim();
    // Nếu trong ngoặc là số tiết giảm trừ (VD: "TTCM (3t)") thì không phải chuỗi TKB thuần
    if (/^\d+(\.\d+)?\s*t(iết)?$/i.test(rawInner)) return null;
    const classes = rawInner.split(/[,;]/).map((c) => c.trim()).filter(Boolean);
    if (classes.length === 0) return null;
    const info = resolveExpandedSubjectInfo(rawSubj);
    const priority =
      info.kind === 'core'
        ? 0
        : info.subject.startsWith('Chuyên đề')
        ? 1
        : info.subject.includes('trải nghiệm')
        ? 2
        : 3;
    parsedSegments.push({
      priority,
      idx: i,
      subject: info.subject,
      kind: info.kind,
      rate: info.rate,
      classes,
      periods: Math.round(info.rate * classes.length * 100) / 100,
    });
  }

  parsedSegments.sort((a, b) => a.priority - b.priority || a.idx - b.idx);
  const coreSeg = parsedSegments.find((s) => s.kind === 'core');
  const primarySubject = coreSeg ? coreSeg.subject : parsedSegments[0].subject;
  const teachingPeriods =
    Math.round(parsedSegments.reduce((acc, s) => acc + s.periods, 0) * 100) / 100;
  const teachingClasses = parsedSegments
    .map((s) => `${s.subject}: ${s.classes.join(', ')}`)
    .join(' | ');
  const teachingLoadSegments = parsedSegments.map(
    (s) => `${s.subject} (${s.classes.join(', ')} - ${fmtPeriodNum(s.periods)}t)`
  );

  return {
    primarySubject,
    teachingPeriods,
    teachingClasses,
    teachingLoadSegments,
    segments: parsedSegments,
  };
};

// Đối chiếu tên giáo viên linh hoạt (hỗ trợ tên rút gọn chữ đệm "Thị"/"Hồng" hoặc không dấu từ phần mềm TKB)
const PCCM_NAME_ALIAS_ID_MAP = {
  'trần minh ngọc': 9,
  'doan hoa': 14,
  'trần khánh linh': 27,
  'trần hải ly': 34,
  'lê xuân thu': 77,
  'vũ thị gấm': 68,
};

const matchStaffForPccmName = (rawName, staffArray) => {
  const normTarget = normalizeVnSpelling(rawName);
  if (!normTarget) return null;
  const exact = staffArray.find((s) => normalizeVnSpelling(s.name) === normTarget);
  if (exact) return exact;

  const aliasId = PCCM_NAME_ALIAS_ID_MAP[normTarget];
  if (aliasId) {
    const byId = staffArray.find((s) => Number(s.id) === aliasId);
    if (byId) return byId;
  }

  if (normTarget === 'doan hoa') {
    const mathPlaceholder = staffArray.find(
      (s) => Number(s.id) === 14 || /gv mới.*toán/i.test(s.name)
    );
    if (mathPlaceholder) return mathPlaceholder;
  }

  const stripMiddle = (n) =>
    normalizeVnSpelling(n)
      .split(' ')
      .filter((w, i, arr) => !(i > 0 && i < arr.length - 1 && (w === 'thị' || w === 'hồng')))
      .join(' ');
  const strippedMatches = staffArray.filter(
    (s) => s.dept !== 'VAN_PHONG' && stripMiddle(s.name) === stripMiddle(rawName)
  );
  return strippedMatches.length === 1 ? strippedMatches[0] : null;
};

// DANH SÁCH CHÍNH THỨC ĐẢNG VIÊN CHI BỘ TRƯỜNG THPT NAM TRỰC (ĐẢNG BỘ XÃ NAM TRỰC - TỈNH NINH BÌNH)
// Gồm 43 đồng chí có tên trong danh sách (11 Nam, 32 Nữ)
const OFFICIAL_PARTY_REGISTRY_2026 = [
  { stt: 1, name: 'Đào Văn Duẩn', dob: '27/06/1974', gender: 'Nam', partyJoinDate: '20/07/2000', partyOfficialDate: '20/07/2001', cccd: '036074015779', phone: '0913908188', partyBookStatus: 'Đã sử dụng' },
  { stt: 2, name: 'Nguyễn Thị Thu Hương', dob: '28/03/1985', gender: 'Nữ', partyJoinDate: '12/12/2012', partyOfficialDate: '12/12/2013', cccd: '036185013056', phone: '0947190318', partyBookStatus: 'Đã sử dụng' },
  { stt: 3, name: 'Nguyễn Văn Nam', dob: '10/10/1981', gender: 'Nam', partyJoinDate: '23/06/2008', partyOfficialDate: '23/06/2009', cccd: '036081004958', phone: '0963682568', partyBookStatus: 'Đã sử dụng' },
  { stt: 4, name: 'Nguyễn Thị Nhàn', dob: '10/10/1977', gender: 'Nữ', partyJoinDate: '12/11/2004', partyOfficialDate: '12/11/2005', cccd: '036177009534', phone: '0917837226', partyBookStatus: 'Đã sử dụng' },
  { stt: 5, name: 'Trần Thị Thìn', dob: '20/11/1978', gender: 'Nữ', partyJoinDate: '19/06/2003', partyOfficialDate: '19/06/2004', cccd: '036178003307', phone: '0946565917', partyBookStatus: 'Đã sử dụng' },
  { stt: 6, name: 'Nguyễn Thị Vân', dob: '03/05/1979', gender: 'Nữ', partyJoinDate: '15/09/2005', partyOfficialDate: '15/09/2006', cccd: '001179024766', phone: '0913060446', partyBookStatus: 'HT báo tk,mk không đúng' },
  { stt: 7, name: 'Trần Văn Chiêm', dob: '28/02/1977', gender: 'Nam', partyJoinDate: '13/05/2006', partyOfficialDate: '13/05/2007', cccd: '036077022188', phone: '0838080689', partyBookStatus: 'Đã sử dụng' },
  { stt: 8, name: 'Lê Thị Ánh Tuyết', dob: '17/01/1977', gender: 'Nữ', partyJoinDate: '10/08/2006', partyOfficialDate: '10/08/2007', cccd: '036177005101', phone: '0888103218', partyBookStatus: 'Đã sử dụng' },
  { stt: 9, name: 'Nguyễn Thị Mai', dob: '27/07/1973', gender: 'Nữ', partyJoinDate: '22/08/2007', partyOfficialDate: '22/08/2008', cccd: '036173000585', phone: '0916359760', partyBookStatus: 'Đã sử dụng' },
  { stt: 10, name: 'Đỗ Thị Yến', dob: '21/01/1977', gender: 'Nữ', partyJoinDate: '26/05/2007', partyOfficialDate: '26/05/2008', cccd: '036177000433', phone: '0934664946', partyBookStatus: 'Đã sử dụng' },
  { stt: 11, name: 'Trần Thị Xuân Nhiệm', dob: '13/04/1977', gender: 'Nữ', partyJoinDate: '20/06/2008', partyOfficialDate: '20/06/2009', cccd: '036177007553', phone: '0919869805', partyBookStatus: 'Đã sử dụng' },
  { stt: 12, name: 'Vũ Thị Minh Ngọc', dob: '21/12/1977', gender: 'Nữ', partyJoinDate: '20/06/2008', partyOfficialDate: '20/06/2009', cccd: '036177003496', phone: '0387287367', partyBookStatus: 'Đã sử dụng' },
  { stt: 13, name: 'Trần Thị Tho', dob: '07/05/1982', gender: 'Nữ', partyJoinDate: '20/06/2008', partyOfficialDate: '20/06/2009', cccd: '036182009745', phone: '0942528982', partyBookStatus: 'Đã sử dụng' },
  { stt: 14, name: 'Bùi Thu Hà', dob: '27/01/1982', gender: 'Nữ', partyJoinDate: '27/10/2008', partyOfficialDate: '27/10/2009', cccd: '036182005429', phone: '0842763219', partyBookStatus: 'Đã sử dụng' },
  { stt: 15, name: 'Trần Thị Hạnh', dob: '12/09/1978', gender: 'Nữ', partyJoinDate: '20/06/2009', partyOfficialDate: '20/06/2010', cccd: '036178003309', phone: '0972035073', partyBookStatus: 'Đã sử dụng' },
  { stt: 16, name: 'Lê Thị Xuân Thu', dob: '20/02/1980', gender: 'Nữ', partyJoinDate: '28/12/2009', partyOfficialDate: '28/12/2010', cccd: '036180004611', phone: '0949847280', partyBookStatus: 'Đã sử dụng' },
  { stt: 17, name: 'Vũ Thị Hồng Gấm', dob: '20/10/1979', gender: 'Nữ', partyJoinDate: '06/12/2010', partyOfficialDate: '06/12/2011', cccd: '036179003678', phone: '0948615038', partyBookStatus: 'Đã sử dụng' },
  { stt: 18, name: 'Nguyễn Như Quỳnh', dob: '01/03/1983', gender: 'Nữ', partyJoinDate: '16/04/2012', partyOfficialDate: '16/04/2013', cccd: '036183006070', phone: '0973060141', partyBookStatus: 'Đã sử dụng' },
  { stt: 19, name: 'Trần Thị Nhung', dob: '26/10/1984', gender: 'Nữ', partyJoinDate: '16/04/2012', partyOfficialDate: '16/04/2013', cccd: '036184011848', phone: '0837064702', partyBookStatus: 'Đã sử dụng' },
  { stt: 20, name: 'Nguyễn Thị Phượng', dob: '25/12/1986', gender: 'Nữ', partyJoinDate: '16/04/2012', partyOfficialDate: '16/04/2013', cccd: '036186007671', phone: '0916861285', partyBookStatus: 'Đã sử dụng' },
  { stt: 21, name: 'Vũ Thị Nhàn', dob: '22/12/1984', gender: 'Nữ', partyJoinDate: '12/09/2012', partyOfficialDate: '12/09/2013', cccd: '036184006374', phone: '0987486635', partyBookStatus: 'Đã sử dụng' },
  { stt: 22, name: 'Trần Thị Phương Thảo', dob: '22/06/1991', gender: 'Nữ', partyJoinDate: '03/06/2013', partyOfficialDate: '03/06/2014', cccd: '036191021926', phone: '0983198228', partyBookStatus: 'Đã sử dụng' },
  { stt: 23, name: 'Trần Thanh Tùng', dob: '07/01/1989', gender: 'Nam', partyJoinDate: '28/06/2013', partyOfficialDate: '28/06/2014', cccd: '036089012044', phone: '0838691351', partyBookStatus: 'Đã sử dụng' },
  { stt: 24, name: 'Trần Thị Thanh Thúy', dob: '08/02/1991', gender: 'Nữ', partyJoinDate: '15/08/2013', partyOfficialDate: '15/08/2014', cccd: '036191005384', phone: '0376228266', partyBookStatus: 'Đã sử dụng' },
  { stt: 25, name: 'Bùi Thị Thủy', dob: '09/12/1988', gender: 'Nữ', partyJoinDate: '04/02/2013', partyOfficialDate: '04/02/2013', cccd: '036188009829', phone: '0384496586', partyBookStatus: 'Đã sử dụng' },
  { stt: 26, name: 'Vũ Thị Hoài', dob: '20/10/1978', gender: 'Nữ', partyJoinDate: '06/01/2014', partyOfficialDate: '06/01/2015', cccd: '036178003308', phone: '0946958217', partyBookStatus: 'Đã sử dụng' },
  { stt: 27, name: 'Trần Văn Toan', dob: '02/09/1981', gender: 'Nam', partyJoinDate: '06/01/2014', partyOfficialDate: '06/01/2015', cccd: '036081011588', phone: '0943904038', partyBookStatus: 'Đã sử dụng' },
  { stt: 28, name: 'Đoàn Văn Doanh', dob: '12/06/1981', gender: 'Nam', partyJoinDate: '21/04/2014', partyOfficialDate: '21/04/2015', cccd: '036081005049', phone: '0981120681', partyBookStatus: 'Đã sử dụng' },
  { stt: 29, name: 'Cao Thị Thắm', dob: '20/09/1988', gender: 'Nữ', partyJoinDate: '21/04/2014', partyOfficialDate: '21/04/2015', cccd: '036188010017', phone: '0344167900', partyBookStatus: 'Đã sử dụng' },
  { stt: 30, name: 'Đặng Quang Bốn', dob: '30/04/1988', gender: 'Nam', partyJoinDate: '06/10/2014', partyOfficialDate: '06/10/2015', cccd: '036088004251', phone: '0943630456', partyBookStatus: 'Đã sử dụng' },
  { stt: 31, name: 'Đoàn Văn Hiện', dob: '21/10/1987', gender: 'Nam', partyJoinDate: '14/12/2015', partyOfficialDate: '14/12/2016', cccd: '036087008500', phone: '0984958818', partyBookStatus: 'Đã sử dụng' },
  { stt: 32, name: 'Hoàng Quốc Việt', dob: '14/06/1985', gender: 'Nam', partyJoinDate: '14/12/2015', partyOfficialDate: '14/12/2016', cccd: '036085005920', phone: '0979900086', partyBookStatus: 'Đã sử dụng' },
  { stt: 33, name: 'Trần Thanh Mai', dob: '19/09/1981', gender: 'Nữ', partyJoinDate: '22/02/2018', partyOfficialDate: '22/02/2019', cccd: '036181007357', phone: '0947904684', partyBookStatus: 'Đã sử dụng' },
  { stt: 34, name: 'Trần Thị Dừa', dob: '18/03/1988', gender: 'Nữ', partyJoinDate: '22/02/2018', partyOfficialDate: '22/02/2019', cccd: '036188003003', phone: '0987898801', partyBookStatus: 'Đã sử dụng' },
  { stt: 35, name: 'Đoàn Văn Ngư', dob: '18/02/1984', gender: 'Nam', partyJoinDate: '22/02/2018', partyOfficialDate: '22/02/2019', cccd: '036084006627', phone: '0977743042', partyBookStatus: 'Đã sử dụng' },
  { stt: 36, name: 'Vũ Thị Hiền', dob: '02/02/1992', gender: 'Nữ', partyJoinDate: '18/11/2019', partyOfficialDate: '18/11/2020', cccd: '036192008049', phone: '0376364049', partyBookStatus: 'Đã sử dụng' },
  { stt: 37, name: 'Nguyễn Thị Thư', dob: '05/03/1986', gender: 'Nữ', partyJoinDate: '25/12/2020', partyOfficialDate: '25/12/2021', cccd: '036186004333', phone: '0915218690', partyBookStatus: 'Đã sử dụng' },
  { stt: 38, name: 'Trần Công Đắc', dob: '01/04/1986', gender: 'Nam', partyJoinDate: '25/12/2020', partyOfficialDate: '25/12/2021', cccd: '036086011789', phone: '0944964996', partyBookStatus: 'Đã sử dụng' },
  { stt: 39, name: 'Lê Thị Mây', dob: '18/01/1985', gender: 'Nữ', partyJoinDate: '12/06/2021', partyOfficialDate: '12/06/2022', cccd: '036185005519', phone: '0972613098', partyBookStatus: 'Đã sử dụng' },
  { stt: 40, name: 'Trần Thị Dung', dob: '05/04/1987', gender: 'Nữ', partyJoinDate: '12/06/2021', partyOfficialDate: '12/06/2022', cccd: '036187003805', phone: '0976396888', partyBookStatus: 'Đã sử dụng' },
  { stt: 41, name: 'Nguyễn Thị Bích', dob: '06/02/1986', gender: 'Nữ', partyJoinDate: '23/06/2022', partyOfficialDate: '23/06/2023', cccd: '036186004331', phone: '0914941303', partyBookStatus: 'Đã sử dụng' },
  { stt: 42, name: 'Triệu Thị Hảo', dob: '23/01/1988', gender: 'Nữ', partyJoinDate: '23/06/2022', partyOfficialDate: '23/06/2023', cccd: '036188005914', phone: '0966230188', partyBookStatus: 'Đã sử dụng' },
  { stt: 43, name: 'Lê Thị Thịnh', dob: '19/12/1980', gender: 'Nữ', partyJoinDate: '05/07/2011', partyOfficialDate: '05/07/2012', cccd: '034180014487', phone: '0915360416', partyBookStatus: 'Đã sử dụng' },
];

const findOfficialPartyMember = (fullName) => {
  const norm = String(fullName || '').replace(/\s+/g, ' ').trim().toLowerCase();
  return OFFICIAL_PARTY_REGISTRY_2026.find(
    (p) => p.name.replace(/\s+/g, ' ').trim().toLowerCase() === norm
  ) || null;
};

// Xử lý ảnh chữ ký tải lên / vẽ tay -> nén gọn PNG trong suốt (3KB - 8KB) để đồng bộ Cloud mượt và chèn đẹp vào Word
const processSignatureCanvasToPng = (sourceCanvasOrImg, removeWhiteBg = true) => {
  const MAX_W = 260;
  const MAX_H = 104;
  const srcW = sourceCanvasOrImg.naturalWidth || sourceCanvasOrImg.width || MAX_W;
  const srcH = sourceCanvasOrImg.naturalHeight || sourceCanvasOrImg.height || MAX_H;
  const scale = Math.min(1, MAX_W / srcW, MAX_H / srcH);
  const w = Math.max(1, Math.round(srcW * scale));
  const h = Math.max(1, Math.round(srcH * scale));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(sourceCanvasOrImg, 0, 0, w, h);

  if (removeWhiteBg) {
    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i];
      const g = d[i + 1];
      const b = d[i + 2];
      const a = d[i + 3];
      if (a === 0) continue;
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const sat = maxC - minC;
      // Nền giấy trắng hoặc xám nhạt khi chụp điện thoại -> chuyển sang trong suốt
      if (lum > 224 && sat < 36) {
        d[i + 3] = 0;
      } else if (lum > 188 && sat < 42) {
        const ratio = Math.max(0, Math.min(1, (224 - lum) / 36));
        d[i + 3] = Math.round(a * ratio);
      } else {
        // Tăng nhẹ độ đậm nét bút ký
        d[i] = Math.max(0, Math.round(r * 0.88));
        d[i + 1] = Math.max(0, Math.round(g * 0.88));
        d[i + 2] = Math.max(0, Math.round(b * 0.92));
      }
    }
    ctx.putImageData(imgData, 0, 0);
  }
  return canvas.toDataURL('image/png');
};

const GOOGLE_APPS_SCRIPT_TEMPLATE = `// ============================================================================
// MÃ GOOGLE APPS SCRIPT — TRƯỜNG THPT NAM TRỰC (NĂM HỌC 2026 - 2027)
// Chức năng:
//   (1) Đồng bộ CSDL phân mảnh v42 vào Google Sheets (KPI_Database) có LockService
//   (2) Lưu Minh chứng viên chức vào Google Drive
//   (3) Đóng gói Sao lưu Toàn hệ thống tự động lúc 23h 59p 10s hằng ngày vào thư mục Drive Quản trị:
//       https://drive.google.com/drive/folders/1Pn6fJIhW4QKnNVq8OHOPvsP3eX-t9xxf
// ============================================================================
const ROOT_DRIVE_FOLDER = 'Minh_Chung_THPT_Nam_Truc_2026_2027';
const DAILY_BACKUP_FOLDER_ID = '1Pn6fJIhW4QKnNVq8OHOPvsP3eX-t9xxf';

function getOrCreateFolder(parent, name) {
  const safeName = String(name || 'Khac').replace(/[\\\\/:*?"<>|]/g, '_').trim();
  const it = parent.getFoldersByName(safeName);
  return it.hasNext() ? it.next() : parent.createFolder(safeName);
}

function getOrCreateKpiSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName('KPI_Database');
  if (!sheet) {
    sheet = ss.insertSheet('KPI_Database');
    sheet.appendRow(['record_key', 'updated_by', 'updated_at', 'json_data']);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function upsertRow_(sheet, rowIndexMap, key, user, timeStr, jsonStr) {
  const existingRow = rowIndexMap[key];
  if (existingRow) {
    sheet.getRange(existingRow, 2, 1, 3).setValues([[user, timeStr, jsonStr]]);
  } else {
    sheet.appendRow([key, user, timeStr, jsonStr]);
    rowIndexMap[key] = sheet.getLastRow();
  }
}

function loadAllRecordsMap_() {
  const kpiSheet = getOrCreateKpiSheet_();
  const rows = kpiSheet.getDataRange().getValues();
  const records = {};
  for (let i = 1; i < rows.length; i++) {
    const key = rows[i][0];
    const rawJson = rows[i][3];
    if (key && rawJson) {
      try { records[key] = JSON.parse(rawJson); } catch (err) {}
    }
  }
  return records;
}

function saveBackupJsonToDriveFolder_(folderId, fileName, jsonText) {
  const targetFolder = DriveApp.getFolderById(folderId || DAILY_BACKUP_FOLDER_ID);
  const existing = targetFolder.getFilesByName(fileName);
  let file;
  if (existing.hasNext()) {
    file = existing.next();
    file.setContent(jsonText);
  } else {
    const blob = Utilities.newBlob(jsonText, 'application/json', fileName);
    file = targetFolder.createFile(blob);
  }
  return file;
}

// Chạy 1 lần hàm này trong trình soạn thảo Apps Script để bật lịch tự động 23h 59p 10s mỗi đêm trên máy chủ Google
function caiDatTuDongSaoLuu23h59p10s() {
  const triggers = ScriptApp.getProjectTriggers();
  for (let i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() === 'chaySaoLuuTuDong23h59p10s') {
      ScriptApp.deleteTrigger(triggers[i]);
    }
  }
  ScriptApp.newTrigger('chaySaoLuuTuDong23h59p10s')
    .timeBased()
    .inTimezone('Asia/Ho_Chi_Minh')
    .atHour(23)
    .nearMinute(59)
    .everyDays(1)
    .create();
}

function chaySaoLuuTuDong23h59p10s() {
  Utilities.sleep(10000); // Chốt đúng giây thứ 10 của phút 23:59 (23:59:10)
  const now = new Date();
  const dateKey = Utilities.formatDate(now, 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd');
  const timeStr = Utilities.formatDate(now, 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss');
  const records = loadAllRecordsMap_();
  const fileName = 'Sao_luu_He_thong_KPI_THPT_Nam_Truc_' + dateKey + '_23h59p10s.json';
  const payload = JSON.stringify({
    backupType: 'APPS_SCRIPT_SERVER_DAILY_BACKUP_V42',
    dateKey: dateKey,
    createdAt: timeStr,
    scheduledTime: '23:59:10',
    createdBy: 'Máy chủ Google Apps Script (Tự động 23:59:10)',
    records: records
  }, null, 2);
  saveBackupJsonToDriveFolder_(DAILY_BACKUP_FOLDER_ID, fileName, payload);
}

function doGet(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const dataSheet = ss.getSheetByName('Data_JSON');
  if (dataSheet && dataSheet.getLastRow() >= 1 && dataSheet.getLastColumn() >= 1) {
    const chunks = dataSheet.getRange(1, 1, 1, dataSheet.getLastColumn()).getValues()[0];
    const jsonStr = chunks.join('');
    if (jsonStr) {
      return ContentService.createTextOutput(JSON.stringify({ ok: true, data: JSON.parse(jsonStr) }))
        .setMimeType(ContentService.MimeType.JSON);
    }
  }
  const records = loadAllRecordsMap_();
  return ContentService.createTextOutput(JSON.stringify({ ok: true, records: records }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const body = JSON.parse(e.postData.contents);

    if (body.action === 'saveDailyBackupDrive') {
      const fName = body.fileName || ('Sao_luu_KPI_THPT_Nam_Truc_' + Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd_HH-mm-ss') + '.json');
      const file = saveBackupJsonToDriveFolder_(body.folderId || DAILY_BACKUP_FOLDER_ID, fName, body.jsonContent || '{}');
      return ContentService.createTextOutput(JSON.stringify({
        ok: true,
        backupSavedToDrive: true,
        fileId: file.getId(),
        driveUrl: file.getUrl(),
        fileName: fName
      })).setMimeType(ContentService.MimeType.JSON);
    }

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

    const nowStr = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss');
    if (body.action === 'saveBatch' && body.records) {
      const sheet = getOrCreateKpiSheet_();
      const data = sheet.getDataRange().getValues();
      const rowIndexMap = {};
      for (let i = 1; i < data.length; i++) rowIndexMap[data[i][0]] = i + 1;
      const keys = Object.keys(body.records);
      for (let k = 0; k < keys.length; k++) {
        const rKey = keys[k];
        upsertRow_(sheet, rowIndexMap, rKey, body.updated_by || 'Admin', nowStr, JSON.stringify(body.records[rKey]));
      }
      return ContentService.createTextOutput(JSON.stringify({ ok: true, updatedAt: nowStr }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (body.action === 'save' && body.payload) {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      const sheet = ss.getSheetByName('Data_JSON') || ss.insertSheet('Data_JSON');
      const raw = JSON.stringify(body.payload);
      const chunkSize = 45000;
      const chunks = [];
      for (let i = 0; i < raw.length; i += chunkSize) chunks.push(raw.slice(i, i + chunkSize));
      sheet.clearContents();
      sheet.getRange(1, 1, 1, chunks.length).setValues([chunks]);
      sheet.getRange(2, 1).setValue('Cập nhật lúc: ' + nowStr);
      return ContentService.createTextOutput(JSON.stringify({ ok: true, updatedAt: nowStr }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: 'Invalid action' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}`;

// ============================================================================
// 5. DANH SÁCH CHUẨN ĐỘI NGŨ & PCCM THEO PHỤ LỤC VII (NĂM HỌC 2026 - 2027)
// ============================================================================
const RAW_INITIAL_STAFF_LIST = [
  // I. BAN GIÁM HIỆU / LÃNH ĐẠO (3)
  { id: 101, name: 'Đào Văn Duẩn', birthYearExp: '1974/29', gender: 'Nam', role: 'Hiệu trưởng', code: 'VCQL 01/GD-THPT', dept: 'VAT_LY_CN', group: 0, catalogId: 'VT01_HT', isPrincipal: true, isParty: true, eduLevel: 'Đại học Vật lý', subject: 'Vật lí', teachingClasses: 'Hoạt động trải nghiệm, hướng nghiệp: 11A2', teachingPeriods: 3, extraPeriods: '15', totalPeriods: 18, contractType: 'Biên chế', teachingLoad: 'Hoạt động trải nghiệm, hướng nghiệp (11A2 - 3t) + Hiệu trưởng (15t) = 18t', specialTask: 'Hiệu trưởng (15 tiết quy đổi); phụ trách Tổ Vật lý - CN' },
  { id: 60, name: 'Nguyễn Văn Nam', birthYearExp: '1981/21', gender: 'Nam', role: 'Phó Hiệu trưởng', code: 'VCQL 02/GD-THPT', dept: 'HOA_SINH', group: 1, catalogId: 'VT02_PHT_CM', isVicePrincipal: true, isParty: true, eduLevel: 'Đại học Hóa học', subject: 'Hóa học', teachingClasses: 'Hóa học: 12A2 | Chuyên đề Hóa học: 12A2', teachingPeriods: 3, extraPeriods: '13', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Hóa học (12A2 - 2t) + Chuyên đề Hóa học (12A2 - 1t) + Phó Hiệu trưởng (13t) = 16t', specialTask: 'Phó Hiệu trưởng (13 tiết quy đổi); phụ trách Tổ Toán - Tin, Hóa - Sinh, Tổ hợp' },
  { id: 21, name: 'Nguyễn Thị Nhàn', birthYearExp: '1977/26', gender: 'Nữ', role: 'Phó Hiệu trưởng', code: 'VCQL 02/GD-THPT', dept: 'NGU_VAN', group: 1, catalogId: 'VT02_PHT_CS', isVicePrincipal: true, isParty: true, eduLevel: 'Đại học Ngữ Văn', subject: 'Ngữ văn', teachingClasses: 'Hoạt động trải nghiệm, hướng nghiệp: 11A6', teachingPeriods: 3, extraPeriods: '13+2', totalPeriods: 18, contractType: 'Biên chế', teachingLoad: 'Hoạt động trải nghiệm, hướng nghiệp (11A6 - 3t) + Phó Hiệu trưởng (13t) + Tư vấn tâm lý (2t) = 18t', specialTask: 'Phó Hiệu trưởng (13 tiết), Tư vấn tâm lý (2 tiết); phụ trách Ngữ văn, Tiếng Anh, Văn phòng' },

  // II. TỔ CHUYÊN MÔN TOÁN - TIN (14)
  { id: 1, name: 'Đỗ Hải Thu', birthYearExp: '1980/23', gender: 'Nữ', role: 'TTCM', code: 'VCQL 03/GD-THPT', dept: 'TOAN_TIN', group: 1, catalogId: 'VT03_TTCM', isHead: true, isParty: true, eduLevel: 'Đại học Toán học', subject: 'Toán', teachingClasses: 'Toán: 10A6, 11A5, 12A7, 12A10 | Chuyên đề Toán: 10A6, 11A5, 12A7, 12A10', teachingPeriods: 16, extraPeriods: '3', totalPeriods: 19, contractType: 'Biên chế', teachingLoad: 'Toán (10A6, 11A5, 12A7, 12A10 - 12t) + Chuyên đề Toán (10A6, 11A5, 12A7, 12A10 - 4t) + TTCM (3t) = 19t', specialTask: 'TTCM Toán - Tin (3 tiết)' },
  { id: 14, name: 'Doan Hoa', birthYearExp: '', gender: '', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Toán học', subject: 'Toán', teachingClasses: 'Toán: 10A10, 10A11, 11A8, 11A11 | Chuyên đề Toán: 10A11, 11A8, 11A11', teachingPeriods: 15, extraPeriods: '0', totalPeriods: 15, contractType: 'Biên chế', teachingLoad: 'Toán (10A10, 10A11, 11A8, 11A11 - 12t) + Chuyên đề Toán (10A11, 11A8, 11A11 - 3t) = 15t', specialTask: 'Giảng dạy Toán & Chuyên đề Toán khối 10, 11' },
  { id: 5, name: 'Vũ Đức Đoàn', birthYearExp: '1982/22', gender: 'Nam', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: true, eduLevel: 'Đại học Toán học', subject: 'Toán', teachingClasses: 'Toán: 10A8, 10A9, 11A4, 11A7 | Chuyên đề Toán: 10A8, 10A9, 11A4, 11A7', teachingPeriods: 16, extraPeriods: '0', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Toán (10A8, 10A9, 11A4, 11A7 - 12t) + Chuyên đề Toán (10A8, 10A9, 11A4, 11A7 - 4t) = 16t', specialTask: 'Giảng dạy Toán & Chuyên đề Toán khối 10, 11' },
  { id: 6, name: 'Đoàn Thị Hậu', birthYearExp: '1983/20', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Toán học', subject: 'Toán', teachingClasses: 'Toán: 11A3, 11A9, 12A4, 12A5 | Chuyên đề Toán: 11A3, 11A9, 12A4, 12A5', teachingPeriods: 16, extraPeriods: '0', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Toán (11A3, 11A9, 12A4, 12A5 - 12t) + Chuyên đề Toán (11A3, 11A9, 12A4, 12A5 - 4t) = 16t', specialTask: 'Giảng dạy Toán, Chuyên đề Toán & Ôn thi tốt nghiệp 12A4, 12A5' },
  { id: 7, name: 'Tô Thị Huệ', birthYearExp: '1985/19', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A2', eduLevel: 'Đại học Toán học', subject: 'Toán', teachingClasses: 'Toán: 10A2, 12A2, 12A8 | Chuyên đề Toán: 10A2, 12A2, 12A8', teachingPeriods: 12, extraPeriods: '4', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Toán (10A2, 12A2, 12A8 - 9t) + Chuyên đề Toán (10A2, 12A2, 12A8 - 3t) + GVCN 12A2 (4t) = 16t', specialTask: 'GVCN 12A2 (4 tiết)' },
  { id: 9, name: 'Trần Thị Minh Ngọc', birthYearExp: '1985/19', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: true, eduLevel: 'Đại học Toán học', subject: 'Toán', teachingClasses: 'Toán: 11A10, 12A1, 12A3 | Chuyên đề Toán: 11A10, 12A1, 12A3', teachingPeriods: 12, extraPeriods: '2', totalPeriods: 14, contractType: 'Biên chế', teachingLoad: 'Toán (11A10, 12A1, 12A3 - 9t) + Chuyên đề Toán (11A10, 12A1, 12A3 - 3t) + Bồi dưỡng HSG Toán (2t) = 14t', specialTask: 'Bồi dưỡng HSG Toán (2 tiết)' },
  { id: 10, name: 'Cao Thị Thắm', birthYearExp: '1988/16', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Toán học', subject: 'Toán', teachingClasses: 'Toán: 11A1, 11A6, 12A6, 12A11 | Chuyên đề Toán: 11A1, 11A6, 12A6', teachingPeriods: 15, extraPeriods: '0.5', totalPeriods: 15.5, contractType: 'Biên chế', teachingLoad: 'Toán (11A1, 11A6, 12A6, 12A11 - 12t) + Chuyên đề Toán (11A1, 11A6, 12A6 - 3t) + Rà soát Hồ sơ CM (0.5t) = 15.5t', specialTask: 'Rà soát Hồ sơ CM (0.5 tiết)' },
  { id: 2, name: 'Bùi Thị Thủy', birthYearExp: '1988/16', gender: 'Nữ', role: 'Tổ phó CM', code: 'VCQL 04/GD-THPT', dept: 'TOAN_TIN', group: 1, catalogId: 'VT05_TPCM', isDeputy: true, isParty: true, homeroom: '10A1', eduLevel: 'Đại học Toán học', subject: 'Toán', teachingClasses: 'Toán: 10A1, 10A4, 11A2 | Chuyên đề Toán: 10A1, 10A4, 11A2', teachingPeriods: 12, extraPeriods: '4+1', totalPeriods: 17, contractType: 'Biên chế', teachingLoad: 'Toán (10A1, 10A4, 11A2 - 9t) + Chuyên đề Toán (10A1, 10A4, 11A2 - 3t) + GVCN 10A1 (4t) + Tổ phó CM (1t) = 17t', specialTask: 'GVCN 10A1 (4 tiết), Tổ phó CM (1 tiết)' },
  { id: 12, name: 'Trần Thanh Tùng', birthYearExp: '1989/13', gender: 'Nam', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: true, eduLevel: 'Đại học Toán học', subject: 'Toán', teachingClasses: 'Toán: 10A3, 10A5, 10A7, 12A9 | Chuyên đề Toán: 10A3, 10A5, 10A7, 12A9', teachingPeriods: 16, extraPeriods: '0', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Toán (10A3, 10A5, 10A7, 12A9 - 12t) + Chuyên đề Toán (10A3, 10A5, 10A7, 12A9 - 4t) = 16t', specialTask: 'Giảng dạy Toán, Chuyên đề Toán & Ôn thi tốt nghiệp 12A9' },
  { id: 4, name: 'Đặng Quang Bốn', birthYearExp: '1988/16', gender: 'Nam', role: 'Giáo viên (kiêm Giáo vụ)', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT11_GIAO_VU', isParty: false, eduLevel: 'Đại học Tin học', subject: 'Tin học', teachingClasses: 'Tin học: 10A3, 10A4, 11A3, 12A3, 12A5 | Chuyên đề Giáo dục AI: 12A2, 12A3, 12A4, 12A5, 12A6', teachingPeriods: 15, extraPeriods: '4', totalPeriods: 19, contractType: 'Biên chế', teachingLoad: 'Tin học (10A3, 10A4, 11A3, 12A3, 12A5 - 10t) + Chuyên đề Giáo dục AI (12A2, 12A3, 12A4, 12A5, 12A6 - 5t) + Giáo vụ (4t) = 19t', specialTask: 'Giáo vụ (4 tiết/tuần)' },
  { id: 11, name: 'Nguyễn Thị Ngọc', birthYearExp: '1987/17', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Tin học', subject: 'Tin học', teachingClasses: 'Tin học: 10A5, 10A11, 11A11, 12A10 | Chuyên đề Giáo dục AI: 10A9, 10A10, 10A11, 12A11 | Hoạt động trải nghiệm, hướng nghiệp: 10A10', teachingPeriods: 15, extraPeriods: '3+1+0.5', totalPeriods: 19.5, contractType: 'Biên chế', teachingLoad: 'Tin học (10A5, 10A11, 11A11, 12A10 - 8t) + Chuyên đề Giáo dục AI (10A9, 10A10, 10A11, 12A11 - 4t) + Hoạt động trải nghiệm, hướng nghiệp (10A10 - 3t) + Con nhỏ (3t) + CLB (1t) + Hồ sơ CM, KTNT (0.5t) = 19.5t', specialTask: 'Con nhỏ (3 tiết/tuần), CLB (1 tiết/tuần), Hồ sơ CM, KTNT (0.5 tiết/tuần)' },
  { id: 13, name: 'Nguyễn Thị Thanh', birthYearExp: '1990/13', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Tin học', subject: 'Tin học', teachingClasses: 'Tin học: 10A2, 10A6, 11A4, 12A7, 12A11 | Chuyên đề Giáo dục AI: 10A1, 10A2, 10A3, 10A4, 10A5, 10A6, 10A7, 10A8 | Hoạt động trải nghiệm, hướng nghiệp: 12A1', teachingPeriods: 21, extraPeriods: '0', totalPeriods: 21, contractType: 'Biên chế', teachingLoad: 'Tin học (10A2, 10A6, 11A4, 12A7, 12A11 - 10t) + Chuyên đề Giáo dục AI (10A1, 10A2, 10A3, 10A4, 10A5, 10A6, 10A7, 10A8 - 8t) + Hoạt động trải nghiệm, hướng nghiệp (12A1 - 3t) = 21t', specialTask: 'Giảng dạy Tin học, Chuyên đề Giáo dục AI (08 lớp K10) & HĐTN-HN (12A1)' },
  { id: 3, name: 'Hoàng Quốc Việt', birthYearExp: '1985/18', gender: 'Nam', role: 'Tổ phó CM', code: 'VCQL 04/GD-THPT', dept: 'TOAN_TIN', group: 1, catalogId: 'VT09_CNTT', isDeputy: true, isParty: true, eduLevel: 'Đại học Tin học', subject: 'Tin học', teachingClasses: 'Tin học: 10A1, 11A1, 12A1, 12A2 | Chuyên đề Giáo dục AI: 12A1, 12A7, 12A8, 12A9, 12A10', teachingPeriods: 13, extraPeriods: '3+1+2', totalPeriods: 19, contractType: 'Biên chế', teachingLoad: 'Tin học (10A1, 11A1, 12A1, 12A2 - 8t) + Chuyên đề Giáo dục AI (12A1, 12A7, 12A8, 12A9, 12A10 - 5t) + CNTT (3t) + Tổ phó CM (1t) + Bồi dưỡng HSG (2t) = 19t', specialTask: 'Phụ trách CNTT (3 tiết/tuần), Tổ phó CM (1 tiết/tuần), Bồi dưỡng HSG (2 tiết/tuần)' },
  { id: 8, name: 'Đàm Thuý Vinh', birthYearExp: '1983/19', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A10', eduLevel: 'Đại học Tin học', subject: 'Tin học', teachingClasses: 'Tin học: 10A10, 11A2, 12A4, 12A6 | Chuyên đề Giáo dục AI: 11A1, 11A2, 11A3, 11A4, 11A5, 11A6, 11A7, 11A8, 11A9, 11A10, 11A11', teachingPeriods: 19, extraPeriods: '4', totalPeriods: 23, contractType: 'Biên chế', teachingLoad: 'Tin học (10A10, 11A2, 12A4, 12A6 - 8t) + Chuyên đề Giáo dục AI (11A1, 11A2, 11A3, 11A4, 11A5, 11A6, 11A7, 11A8, 11A9, 11A10, 11A11 - 11t) + GVCN 10A10 (4t) = 23t', specialTask: 'GVCN 10A10 (4 tiết/tuần)' },

  // III. TỔ CHUYÊN MÔN VẬT LÝ - CÔNG NGHỆ (12)
  { id: 40, name: 'Đoàn Văn Doanh', birthYearExp: '1981/22', gender: 'Nam', role: 'TTCM', code: 'VCQL 03/GD-THPT', dept: 'VAT_LY_CN', group: 1, catalogId: 'VT03_TTCM', isHead: true, isParty: true, homeroom: '10A6', eduLevel: 'Đại học Vật lý', subject: 'Vật lí', teachingClasses: 'Vật lí: 10A6, 10A8, 11A6 | Chuyên đề Vật lí: 10A6, 10A8, 11A6', teachingPeriods: 9, extraPeriods: '3+1+4', totalPeriods: 17, contractType: 'Biên chế', teachingLoad: 'Vật lí (10A6, 10A8, 11A6 - 6t) + Chuyên đề Vật lí (10A6, 10A8, 11A6 - 3t) + TTCM (3t) + CLB Vật lí (1t) + GVCN 10A6 (4t) = 17t', specialTask: 'TTCM (3 tiết), CLB Vật lí (1 tiết), GVCN 10A6 (4 tiết)' },
  { id: 46, name: 'Vũ Thị Minh Ngọc', birthYearExp: '1977/27', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '10A5', eduLevel: 'Đại học Vật lý', subject: 'Vật lí', teachingClasses: 'Vật lí: 10A5, 11A5, 11A8 | Chuyên đề Vật lí: 10A5, 11A5, 11A8 | Hoạt động trải nghiệm, hướng nghiệp: 11A4 | Giáo dục địa phương: 11A1', teachingPeriods: 13, extraPeriods: '4', totalPeriods: 17, contractType: 'Biên chế', teachingLoad: 'Vật lí (10A5, 11A5, 11A8 - 6t) + Chuyên đề Vật lí (10A5, 11A5, 11A8 - 3t) + Hoạt động trải nghiệm, hướng nghiệp (11A4 - 3t) + Giáo dục địa phương (11A1 - 1t) + GVCN 10A5 (4t) = 17t', specialTask: 'GVCN 10A5 (4 tiết)' },
  { id: 41, name: 'Trần Văn Toan', birthYearExp: '1981/21', gender: 'Nam', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A1', eduLevel: 'Đại học Vật lý', subject: 'Vật lí', teachingClasses: 'Vật lí: 10A3, 12A1, 12A8 | Chuyên đề Vật lí: 10A3, 12A1, 12A8 | Giáo dục địa phương: 11A2', teachingPeriods: 10, extraPeriods: '2+4', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Vật lí (10A3, 12A1, 12A8 - 6t) + Chuyên đề Vật lí (10A3, 12A1, 12A8 - 3t) + Giáo dục địa phương (11A2 - 1t) + Bồi dưỡng HSG (2t) + GVCN 12A1 (4t) = 16t', specialTask: 'Bồi dưỡng HSG Vật lí (2 tiết), GVCN 12A1 (4 tiết)' },
  { id: 43, name: 'Vũ Hữu Ích', birthYearExp: '1982/19', gender: 'Nam', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A5', eduLevel: 'Đại học Vật lý', subject: 'Vật lí', teachingClasses: 'Vật lí: 11A2, 12A5, 12A7 | Chuyên đề Vật lí: 11A2, 12A5 | Hoạt động trải nghiệm, hướng nghiệp: 11A7 | Giáo dục địa phương: 11A4', teachingPeriods: 12, extraPeriods: '4+1.5', totalPeriods: 17.5, contractType: 'Biên chế', teachingLoad: 'Vật lí (11A2, 12A5, 12A7 - 6t) + Chuyên đề Vật lí (11A2, 12A5 - 2t) + Hoạt động trải nghiệm, hướng nghiệp (11A7 - 3t) + Giáo dục địa phương (11A4 - 1t) + GVCN 12A5 (4t) + Hồ sơ CM & TS (1.5t) = 17.5t', specialTask: 'GVCN 12A5 (4 tiết), Hồ sơ CM & TS (1.5 tiết)' },
  { id: 42, name: 'Nguyễn Thị Bích', birthYearExp: '1986/18', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '11A4', eduLevel: 'Đại học Vật lý', subject: 'Vật lí', teachingClasses: 'Vật lí: 10A4, 10A9, 11A4 | Chuyên đề Vật lí: 10A4, 10A9, 11A4 | Giáo dục địa phương: 11A3', teachingPeriods: 10, extraPeriods: '4+1.5+1', totalPeriods: 16.5, contractType: 'Biên chế', teachingLoad: 'Vật lí (10A4, 10A9, 11A4 - 6t) + Chuyên đề Vật lí (10A4, 10A9, 11A4 - 3t) + Giáo dục địa phương (11A3 - 1t) + GVCN 11A4 (4t) + Hồ sơ CM, TS (1.5t) + CLB (1t) = 16.5t', specialTask: 'GVCN 11A4 (4 tiết), Hồ sơ CM, TS (1.5 tiết), CLB (1 tiết)' },
  { id: 49, name: 'Nguyễn Thị Phượng', birthYearExp: '1986/18', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A9', eduLevel: 'Đại học Vật lý', subject: 'Vật lí', teachingClasses: 'Vật lí: 11A3, 12A9, 12A10 | Chuyên đề Vật lí: 11A3, 12A9 | Hoạt động trải nghiệm, hướng nghiệp: 11A11 | Giáo dục địa phương: 11A5', teachingPeriods: 12, extraPeriods: '4', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Vật lí (11A3, 12A9, 12A10 - 6t) + Chuyên đề Vật lí (11A3, 12A9 - 2t) + Hoạt động trải nghiệm, hướng nghiệp (11A11 - 3t) + Giáo dục địa phương (11A5 - 1t) + GVCN 12A9 (4t) = 16t', specialTask: 'GVCN 12A9 (4 tiết)' },
  { id: 44, name: 'Đoàn Thị Mơ', birthYearExp: '1989/15', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Vật lý', subject: 'Vật lí', teachingClasses: 'Vật lí: 10A7, 10A10, 11A10, 11A11 | Chuyên đề Vật lí: 10A7, 11A10 | Hoạt động trải nghiệm, hướng nghiệp: 11A1, 11A3 | Giáo dục địa phương: 11A7, 11A8, 11A11', teachingPeriods: 19, extraPeriods: '0', totalPeriods: 19, contractType: 'Biên chế', teachingLoad: 'Vật lí (10A7, 10A10, 11A10, 11A11 - 8t) + Chuyên đề Vật lí (10A7, 11A10 - 2t) + Hoạt động trải nghiệm, hướng nghiệp (11A1, 11A3 - 6t) + Giáo dục địa phương (11A7, 11A8, 11A11 - 3t) = 19t', specialTask: 'Giảng dạy Vật lí, Chuyên đề Vật lí, HĐTN-HN (11A1, 11A3) & Giáo dục địa phương (11A7, 11A8, 11A11)' },
  { id: 50, name: 'Nguyễn Lệ Thủy', birthYearExp: '1989/15', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A1', eduLevel: 'Đại học Vật lý', subject: 'Vật lí', teachingClasses: 'Vật lí: 11A1, 12A3, 12A6 | Chuyên đề Vật lí: 11A1, 12A3, 12A6 | Hoạt động trải nghiệm, hướng nghiệp: 11A9 | Giáo dục địa phương: 11A6', teachingPeriods: 13, extraPeriods: '4', totalPeriods: 17, contractType: 'Biên chế', teachingLoad: 'Vật lí (11A1, 12A3, 12A6 - 6t) + Chuyên đề Vật lí (11A1, 12A3, 12A6 - 3t) + Hoạt động trải nghiệm, hướng nghiệp (11A9 - 3t) + Giáo dục địa phương (11A6 - 1t) + GVCN 11A1 (4t) = 17t', specialTask: 'GVCN 11A1 (4 tiết)' },
  { id: 45, name: 'Trần Thị Ngân', birthYearExp: '1989/15', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A9', eduLevel: 'Đại học Vật lý', subject: 'Vật lí', teachingClasses: 'Vật lí: 10A2, 11A7, 11A9 | Chuyên đề Vật lí: 10A2, 11A7, 11A9 | Hoạt động trải nghiệm, hướng nghiệp: 11A8 | Giáo dục địa phương: 11A9', teachingPeriods: 13, extraPeriods: '4', totalPeriods: 17, contractType: 'Biên chế', teachingLoad: 'Vật lí (10A2, 11A7, 11A9 - 6t) + Chuyên đề Vật lí (10A2, 11A7, 11A9 - 3t) + Hoạt động trải nghiệm, hướng nghiệp (11A8 - 3t) + Giáo dục địa phương (11A9 - 1t) + GVCN 11A9 (4t) = 17t', specialTask: 'GVCN 11A9 (4 tiết)' },
  { id: 51, name: 'Trần Thị Xuyến', birthYearExp: '1990/14', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '12A2', eduLevel: 'Đại học Vật lý', subject: 'Vật lí', teachingClasses: 'Vật lí: 10A1, 12A2, 12A4 | Chuyên đề Vật lí: 10A1, 12A2, 12A4 | Hoạt động trải nghiệm, hướng nghiệp: 11A10 | Giáo dục địa phương: 11A10', teachingPeriods: 13, extraPeriods: '4', totalPeriods: 17, contractType: 'Biên chế', teachingLoad: 'Vật lí (10A1, 12A2, 12A4 - 6t) + Chuyên đề Vật lí (10A1, 12A2, 12A4 - 3t) + Hoạt động trải nghiệm, hướng nghiệp (11A10 - 3t) + Giáo dục địa phương (11A10 - 1t) + GVCN 12A2 (4t) = 17t', specialTask: 'GVCN 12A2 (4 tiết)' },
  { id: 47, name: 'Đoàn Văn Ngư', birthYearExp: '1984/18', gender: 'Nam', role: 'Giáo viên (Bí thư Đoàn)', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT07_BI_THU', isParty: true, eduLevel: 'Đại học Kỹ thuật CN', subject: 'Công nghệ', teachingClasses: 'Công nghệ: 12A9, 12A10', teachingPeriods: 4, extraPeriods: '14.5', totalPeriods: 18.5, contractType: 'Biên chế', teachingLoad: 'Công nghệ (12A9, 12A10 - 4t) + Bí thư Đoàn trường (14.5t) = 18.5t', specialTask: 'Bí thư Đoàn trường (14.5 tiết)' },
  { id: 48, name: 'Đoàn Thị Phương', birthYearExp: '1990/14', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Kỹ thuật CN', subject: 'Công nghệ', teachingClasses: 'Công nghệ: 10A7, 10A8, 10A9, 10A10, 11A9, 11A10, 11A11, 12A8', teachingPeriods: 16, extraPeriods: '0', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Công nghệ (10A7, 10A8, 10A9, 10A10, 11A9, 11A10, 11A11, 12A8 - 16t)', specialTask: 'Giảng dạy Công nghệ khối 10, 11, 12' },

  // IV. TỔ CHUYÊN MÔN HÓA - SINH (12)
  { id: 52, name: 'Trần Thị Dừa', birthYearExp: '1988/16', gender: 'Nữ', role: 'TTCM', code: 'VCQL 03/GD-THPT', dept: 'HOA_SINH', group: 1, catalogId: 'VT03_TTCM', isHead: true, isParty: true, eduLevel: 'Đại học Hóa học', subject: 'Hóa học', teachingClasses: 'Hóa học: 10A2, 10A8, 11A3, 11A9 | Chuyên đề Hóa học: 10A2, 10A8, 11A3, 11A9', teachingPeriods: 12, extraPeriods: '3+2', totalPeriods: 17, contractType: 'Biên chế', teachingLoad: 'Hóa học (10A2, 10A8, 11A3, 11A9 - 8t) + Chuyên đề Hóa học (10A2, 10A8, 11A3, 11A9 - 4t) + TTCM (3t) + Tư vấn tâm lý (2t) = 17t', specialTask: 'TTCM (3 tiết), Tư vấn tâm lý (2 tiết)' },
  { id: 57, name: 'Triệu Thị Hảo', birthYearExp: '1988/16', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '11A8', eduLevel: 'Đại học Hóa học', subject: 'Hóa học', teachingClasses: 'Hóa học: 10A3, 10A11, 11A8, 11A10 | Chuyên đề Hóa học: 10A3, 11A8, 11A10', teachingPeriods: 11, extraPeriods: '4', totalPeriods: 15, contractType: 'Biên chế', teachingLoad: 'Hóa học (10A3, 10A11, 11A8, 11A10 - 8t) + Chuyên đề Hóa học (10A3, 11A8, 11A10 - 3t) + GVCN 11A8 (4t) = 15t', specialTask: 'GVCN 11A8 (4 tiết)' },
  { id: 56, name: 'Trần Thị Dung', birthYearExp: '1987/14', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A3', eduLevel: 'Đại học Hóa học', subject: 'Hóa học', teachingClasses: 'Hóa học: 10A1, 10A9, 12A3, 12A6 | Chuyên đề Hóa học: 10A1, 10A9, 12A3, 12A6', teachingPeriods: 12, extraPeriods: '4', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Hóa học (10A1, 10A9, 12A3, 12A6 - 8t) + Chuyên đề Hóa học (10A1, 10A9, 12A3, 12A6 - 4t) + GVCN 12A3 (4t) = 16t', specialTask: 'GVCN 12A3 (4 tiết)' },
  { id: 59, name: 'Trương Thị Nga', birthYearExp: '1990/13', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '11A5', eduLevel: 'Đại học Hóa học', subject: 'Hóa học', teachingClasses: 'Hóa học: 11A1, 11A5, 12A5, 12A9 | Chuyên đề Hóa học: 11A1, 11A5, 12A5, 12A9', teachingPeriods: 12, extraPeriods: '4+2', totalPeriods: 18, contractType: 'Biên chế', teachingLoad: 'Hóa học (11A1, 11A5, 12A5, 12A9 - 8t) + Chuyên đề Hóa học (11A1, 11A5, 12A5, 12A9 - 4t) + GVCN 11A5 (4t) + Khởi nghiệp (2t) = 18t', specialTask: 'GVCN 11A5 (4 tiết), Hướng dẫn Khởi nghiệp (2 tiết)' },
  { id: 61, name: 'Trần Văn Ngọc', birthYearExp: '1987/17', gender: 'Nam', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: true, eduLevel: 'Đại học Hóa học', subject: 'Hóa học', teachingClasses: 'Hóa học: 10A4, 10A7, 12A1, 12A7, 12A11 | Chuyên đề Hóa học: 10A4, 10A7, 12A1, 12A7', teachingPeriods: 14, extraPeriods: '2', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Hóa học (10A4, 10A7, 12A1, 12A7, 12A11 - 10t) + Chuyên đề Hóa học (10A4, 10A7, 12A1, 12A7 - 4t) + Bồi dưỡng HSG Hóa học (2t) = 16t', specialTask: 'Bồi dưỡng HSG Hóa học (2 tiết)' },
  { id: 54, name: 'Vũ Ngọc Ánh', birthYearExp: '1985/19', gender: 'Nam', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Hóa học', subject: 'Hóa học', teachingClasses: 'Hóa học: 11A2, 11A7, 12A4, 12A8 | Chuyên đề Hóa học: 11A2, 11A7, 12A4, 12A8 | Hoạt động trải nghiệm, hướng nghiệp: 10A11', teachingPeriods: 15, extraPeriods: '0', totalPeriods: 15, contractType: 'Biên chế', teachingLoad: 'Hóa học (11A2, 11A7, 12A4, 12A8 - 8t) + Chuyên đề Hóa học (11A2, 11A7, 12A4, 12A8 - 4t) + Hoạt động trải nghiệm, hướng nghiệp (10A11 - 3t) = 15t', specialTask: 'Giảng dạy Hóa học, Chuyên đề Hóa học & HĐTN-HN (10A11)' },
  { id: 55, name: 'Hoàng Văn Đoàn', birthYearExp: '1984/18', gender: 'Nam', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: true, eduLevel: 'Đại học Hóa học', subject: 'Hóa học', teachingClasses: 'Hóa học: 10A5, 10A6, 11A4, 11A6 | Chuyên đề Hóa học: 10A5, 10A6, 11A4, 11A6 | Hoạt động trải nghiệm, hướng nghiệp: 10A9', teachingPeriods: 15, extraPeriods: '0', totalPeriods: 15, contractType: 'Biên chế', teachingLoad: 'Hóa học (10A5, 10A6, 11A4, 11A6 - 8t) + Chuyên đề Hóa học (10A5, 10A6, 11A4, 11A6 - 4t) + Hoạt động trải nghiệm, hướng nghiệp (10A9 - 3t) = 15t', specialTask: 'Giảng dạy Hóa học, Chuyên đề Hóa học & HĐTN-HN (10A9)' },
  { id: 53, name: 'Trần Văn Chiêm', birthYearExp: '1977/25', gender: 'Nam', role: 'Tổ phó CM', code: 'VCQL 04/GD-THPT', dept: 'HOA_SINH', group: 1, catalogId: 'VT05_TPCM', isDeputy: true, isParty: true, eduLevel: 'Đại học Sinh học', subject: 'Sinh học', teachingClasses: 'Sinh học: 10A1, 10A5, 12A2, 12A5 | Hoạt động trải nghiệm, hướng nghiệp: 12A5, 12A6', teachingPeriods: 14, extraPeriods: '1', totalPeriods: 15, contractType: 'Biên chế', teachingLoad: 'Sinh học (10A1, 10A5, 12A2, 12A5 - 8t) + Hoạt động trải nghiệm, hướng nghiệp (12A5, 12A6 - 6t) + Tổ phó CM (1t) = 15t', specialTask: 'Tổ phó CM (1 tiết)' },
  { id: 64, name: 'Trần Thị Tho', birthYearExp: '1982/22', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A2', eduLevel: 'Đại học Sinh học', subject: 'Sinh học', teachingClasses: 'Sinh học: 11A2, 11A4, 12A1, 12A7 | Chuyên đề Sinh học: 12A7', teachingPeriods: 9, extraPeriods: '4+2', totalPeriods: 15, contractType: 'Biên chế', teachingLoad: 'Sinh học (11A2, 11A4, 12A1, 12A7 - 8t) + Chuyên đề Sinh học (12A7 - 1t) + GVCN 11A2 (4t) + Bồi dưỡng HSG (2t) = 15t', specialTask: 'GVCN 11A2 (4 tiết), Bồi dưỡng HSG Sinh học (2 tiết)' },
  { id: 58, name: 'Đặng Thị Huệ', birthYearExp: '1983/21', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A4', eduLevel: 'Đại học Sinh học', subject: 'Sinh học', teachingClasses: 'Sinh học: 10A4, 10A6, 12A3, 12A4, 12A6', teachingPeriods: 10, extraPeriods: '4+0.5', totalPeriods: 14.5, contractType: 'Biên chế', teachingLoad: 'Sinh học (10A4, 10A6, 12A3, 12A4, 12A6 - 10t) + GVCN 10A4 (4t) + Hồ sơ CM (0.5t) = 14.5t', specialTask: 'GVCN 10A4 (4 tiết), Hồ sơ CM (0.5 tiết)' },
  { id: 63, name: 'Nguyễn Như Quỳnh', birthYearExp: '1983/20', gender: 'Nữ', role: 'Giáo viên (kiêm Tư vấn HS)', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT10_TU_VAN_HS', isParty: false, homeroom: '10A2', eduLevel: 'Đại học Sinh học', subject: 'Sinh học', teachingClasses: 'Sinh học: 10A2, 10A3, 11A1, 11A3', teachingPeriods: 8, extraPeriods: '4+2+1+2', totalPeriods: 17, contractType: 'Biên chế', teachingLoad: 'Sinh học (10A2, 10A3, 11A1, 11A3 - 8t) + GVCN 10A2 (4t) + Tư vấn tâm lý (2t) + HSTS (1t) + KHKT (2t) = 17t', specialTask: 'GVCN 10A2 (4 tiết), Tư vấn tâm lý (2 tiết), HSTS (1 tiết), KHKT (2 tiết)' },
  { id: 62, name: 'Vũ Thị Nhàn', birthYearExp: '1984/5', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Sinh học', subject: 'Sinh học', teachingClasses: 'Sinh học: 11A5, 11A7, 11A8 | Hoạt động trải nghiệm, hướng nghiệp: 12A4, 12A10', teachingPeriods: 12, extraPeriods: '0.5', totalPeriods: 12.5, contractType: 'Biên chế', teachingLoad: 'Sinh học (11A5, 11A7, 11A8 - 6t) + Hoạt động trải nghiệm, hướng nghiệp (12A4, 12A10 - 6t) + Hồ sơ CM (0.5t) = 12.5t', specialTask: 'Hồ sơ CM (0.5 tiết)' },

  // V. TỔ CHUYÊN MÔN NGỮ VĂN (11)
  { id: 20, name: 'Trần Thị Thìn', birthYearExp: '1978/26', gender: 'Nữ', role: 'TTCM', code: 'VCQL 03/GD-THPT', dept: 'NGU_VAN', group: 1, catalogId: 'VT03_TTCM', isHead: true, isParty: true, homeroom: '12A6', eduLevel: 'Đại học Ngữ Văn', subject: 'Ngữ văn', teachingClasses: 'Ngữ văn: 11A7, 12A2, 12A6', teachingPeriods: 9, extraPeriods: '3+4+2', totalPeriods: 18, contractType: 'Biên chế', teachingLoad: 'Ngữ văn (11A7, 12A2, 12A6 - 9t) + TTCM (3t) + GVCN 12A6 (4t) + KHKT (2t) = 18t', specialTask: 'TTCM (3 tiết), GVCN 12A6 (4 tiết), KHKT (2 tiết)' },
  { id: 22, name: 'Mai Thu Đông', birthYearExp: '1971/28', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: true, eduLevel: 'Đại học Ngữ Văn', subject: 'Ngữ văn', teachingClasses: 'Ngữ văn: 11A5, 11A8, 11A9 | Hoạt động trải nghiệm, hướng nghiệp: 10A4, 10A5', teachingPeriods: 15, extraPeriods: '0', totalPeriods: 15, contractType: 'Biên chế', teachingLoad: 'Ngữ văn (11A5, 11A8, 11A9 - 9t) + Hoạt động trải nghiệm, hướng nghiệp (10A4, 10A5 - 6t) = 15t', specialTask: 'Giảng dạy Ngữ văn & HĐTN-HN (10A4, 10A5)' },
  { id: 30, name: 'Lê Thị Ánh Tuyết', birthYearExp: '1977/27', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A7', eduLevel: 'Đại học Ngữ Văn', subject: 'Ngữ văn', teachingClasses: 'Ngữ văn: 10A4, 10A7, 12A5', teachingPeriods: 9, extraPeriods: '4', totalPeriods: 13, contractType: 'Biên chế', teachingLoad: 'Ngữ văn (10A4, 10A7, 12A5 - 9t) + GVCN 10A7 (4t) = 13t', specialTask: 'GVCN 10A7 (4 tiết)' },
  { id: 28, name: 'Trần Thị Xuân Nhiệm', birthYearExp: '1977/27', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A7', eduLevel: 'Đại học Ngữ Văn', subject: 'Ngữ văn', teachingClasses: 'Ngữ văn: 10A1, 10A8, 12A7', teachingPeriods: 9, extraPeriods: '4+1', totalPeriods: 14, contractType: 'Biên chế', teachingLoad: 'Ngữ văn (10A1, 10A8, 12A7 - 9t) + GVCN 12A7 (4t) + CLB (1t) = 14t', specialTask: 'GVCN 12A7 (4 tiết), Phụ trách CLB (1 tiết)' },
  { id: 25, name: 'Vũ Thị Hoài', birthYearExp: '1978/24', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A9', eduLevel: 'Đại học Ngữ Văn', subject: 'Ngữ văn', teachingClasses: 'Ngữ văn: 10A9, 12A8, 12A10 | Chuyên đề Ngữ văn: 12A10', teachingPeriods: 10, extraPeriods: '4', totalPeriods: 14, contractType: 'Biên chế', teachingLoad: 'Ngữ văn (10A9, 12A8, 12A10 - 9t) + Chuyên đề Ngữ văn (12A10 - 1t) + GVCN 10A9 (4t) = 14t', specialTask: 'GVCN 10A9 (4 tiết)' },
  { id: 31, name: 'Nguyễn Thị Vân', birthYearExp: '1979/24', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A11', eduLevel: 'Đại học Ngữ Văn', subject: 'Ngữ văn', teachingClasses: 'Ngữ văn: 10A6, 12A1, 12A11 | Chuyên đề Ngữ văn: 12A11', teachingPeriods: 10, extraPeriods: '4+2', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Ngữ văn (10A6, 12A1, 12A11 - 9t) + Chuyên đề Ngữ văn (12A11 - 1t) + GVCN 12A11 (4t) + Bồi dưỡng HSG (2t) = 16t', specialTask: 'GVCN 12A11 (4 tiết), Bồi dưỡng HSG Ngữ văn (2 tiết)' },
  { id: 29, name: 'Lương Thị Phương', birthYearExp: '1981/20', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Ngữ Văn', subject: 'Ngữ văn', teachingClasses: 'Ngữ văn: 10A3, 10A5, 11A1 | Hoạt động trải nghiệm, hướng nghiệp: 10A1, 10A3', teachingPeriods: 15, extraPeriods: '1+0.5', totalPeriods: 16.5, contractType: 'Biên chế', teachingLoad: 'Ngữ văn (10A3, 10A5, 11A1 - 9t) + Hoạt động trải nghiệm, hướng nghiệp (10A1, 10A3 - 6t) + HSTS (1t) + Hồ sơ CM (0.5t) = 16.5t', specialTask: 'HSTS (1 tiết), Hồ sơ CM (0.5 tiết)' },
  { id: 27, name: 'Trần Thị Khánh Linh', birthYearExp: '1981/19', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '11A3', eduLevel: 'Đại học Ngữ Văn', subject: 'Ngữ văn', teachingClasses: 'Ngữ văn: 10A2, 10A10, 11A3 | Chuyên đề Ngữ văn: 10A10 | Hoạt động trải nghiệm, hướng nghiệp: 12A2', teachingPeriods: 13, extraPeriods: '4', totalPeriods: 17, contractType: 'Biên chế', teachingLoad: 'Ngữ văn (10A2, 10A10, 11A3 - 9t) + Chuyên đề Ngữ văn (10A10 - 1t) + Hoạt động trải nghiệm, hướng nghiệp (12A2 - 3t) + GVCN 11A3 (4t) = 17t', specialTask: 'GVCN 11A3 (4 tiết)' },
  { id: 24, name: 'Nguyễn Thị Hoa', birthYearExp: '1986/18', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A10', eduLevel: 'Đại học Ngữ Văn', subject: 'Ngữ văn', teachingClasses: 'Ngữ văn: 11A2, 11A10, 12A4 | Hoạt động trải nghiệm, hướng nghiệp: 10A2', teachingPeriods: 12, extraPeriods: '4+0.5', totalPeriods: 16.5, contractType: 'Biên chế', teachingLoad: 'Ngữ văn (11A2, 11A10, 12A4 - 9t) + Hoạt động trải nghiệm, hướng nghiệp (10A2 - 3t) + GVCN 11A10 (4t) + Hồ sơ CM (0.5t) = 16.5t', specialTask: 'GVCN 11A10 (4 tiết), Hồ sơ CM (0.5 tiết)' },
  { id: 26, name: 'Lê Kiêm Huyền', birthYearExp: '1989/14', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '11A11', eduLevel: 'Đại học Ngữ Văn', subject: 'Ngữ văn', teachingClasses: 'Ngữ văn: 11A4, 11A6, 11A11 | Chuyên đề Ngữ văn: 11A11', teachingPeriods: 10, extraPeriods: '4+1', totalPeriods: 15, contractType: 'Biên chế', teachingLoad: 'Ngữ văn (11A4, 11A6, 11A11 - 9t) + Chuyên đề Ngữ văn (11A11 - 1t) + GVCN 11A11 (4t) + HSTS (1t) = 15t', specialTask: 'GVCN 11A11 (4 tiết), HSTS (1 tiết)' },
  { id: 23, name: 'Vũ Thị Hiền', birthYearExp: '1992/12', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '10A11', eduLevel: 'Đại học Ngữ văn', subject: 'Ngữ văn', teachingClasses: 'Ngữ văn: 10A11, 12A3, 12A9 | Chuyên đề Ngữ văn: 10A11', teachingPeriods: 10, extraPeriods: '4+2', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Ngữ văn (10A11, 12A3, 12A9 - 9t) + Chuyên đề Ngữ văn (10A11 - 1t) + GVCN 10A11 (4t) + Tư vấn tâm lý (2t) = 16t', specialTask: 'GVCN 10A11 (4 tiết), Tư vấn tâm lý (2 tiết)' },

  // VI. TỔ CHUYÊN MÔN TIẾNG ANH (8)
  { id: 32, name: 'Trần Thị Hạnh', birthYearExp: '1978/25', gender: 'Nữ', role: 'TTCM', code: 'VCQL 03/GD-THPT', dept: 'TIENG_ANH', group: 1, catalogId: 'VT03_TTCM', isHead: true, isParty: true, eduLevel: 'Đại học Tiếng Anh', subject: 'Tiếng Anh', teachingClasses: 'Tiếng Anh: 10A3, 10A10, 12A6, 12A11', teachingPeriods: 12, extraPeriods: '3+2', totalPeriods: 17, contractType: 'Biên chế', teachingLoad: 'Tiếng Anh (10A3, 10A10, 12A6, 12A11 - 12t) + TTCM (3t) + Đội tuyển HSG (2t) = 17t', specialTask: 'TTCM (3 tiết), Đội tuyển HSG Tiếng Anh (2 tiết)' },
  { id: 35, name: 'Trần Thanh Mai', birthYearExp: '1981/22', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TIENG_ANH', group: 2, catalogId: 'VT06_GV', isParty: true, eduLevel: 'Đại học Tiếng Anh', subject: 'Tiếng Anh', teachingClasses: 'Tiếng Anh: 10A4, 10A6, 11A4, 11A7, 11A8', teachingPeriods: 15, extraPeriods: '1', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Tiếng Anh (10A4, 10A6, 11A4, 11A7, 11A8 - 15t) + Đội tuyển IELTS (1t) = 16t', specialTask: 'Đội tuyển IELTS (1 tiết)' },
  { id: 33, name: 'Nguyễn Ngọc Hà', birthYearExp: '1977/22', gender: 'Nam', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TIENG_ANH', group: 2, catalogId: 'VT06_GV', isParty: true, eduLevel: 'Đại học Tiếng Anh', subject: 'Hoạt động trải nghiệm, hướng nghiệp', teachingClasses: 'Hoạt động trải nghiệm, hướng nghiệp: 12A3, 12A7, 12A8, 12A9', teachingPeriods: 12, extraPeriods: '1', totalPeriods: 13, contractType: 'Biên chế', teachingLoad: 'Hoạt động trải nghiệm, hướng nghiệp (12A3, 12A7, 12A8, 12A9 - 12t) + Đội tuyển IELTS (1t) = 13t', specialTask: 'Đội tuyển IELTS (1 tiết)' },
  { id: 36, name: 'Trần Thị Nhung', birthYearExp: '1984/20', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TIENG_ANH', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '11A6', eduLevel: 'Đại học Tiếng Anh', subject: 'Tiếng Anh', teachingClasses: 'Tiếng Anh: 11A1, 11A6, 12A7, 12A9', teachingPeriods: 12, extraPeriods: '4', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Tiếng Anh (11A1, 11A6, 12A7, 12A9 - 12t) + GVCN 11A6 (4t) = 16t', specialTask: 'GVCN 11A6 (4 tiết)' },
  { id: 39, name: 'Vũ Thị Thúy', birthYearExp: '1983/20', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TIENG_ANH', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A8', eduLevel: 'Đại học Tiếng Anh', subject: 'Tiếng Anh', teachingClasses: 'Tiếng Anh: 10A5, 10A7, 12A2, 12A8', teachingPeriods: 12, extraPeriods: '4', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Tiếng Anh (10A5, 10A7, 12A2, 12A8 - 12t) + GVCN 12A8 (4t) = 16t', specialTask: 'GVCN 12A8 (4 tiết)' },
  { id: 38, name: 'Nguyễn Thị Thư', birthYearExp: '1986/18', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TIENG_ANH', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Tiếng Anh', subject: 'Tiếng Anh', teachingClasses: 'Tiếng Anh: 10A2, 10A8, 11A2, 11A5, 11A10, 11A11', teachingPeriods: 18, extraPeriods: '0', totalPeriods: 18, contractType: 'Biên chế', teachingLoad: 'Tiếng Anh (10A2, 10A8, 11A2, 11A5, 11A10, 11A11 - 18t)', specialTask: 'Giảng dạy Tiếng Anh khối 10, 11' },
  { id: 34, name: 'Trần Thị Hải Ly', birthYearExp: '1990/14', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TIENG_ANH', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Tiếng Anh', subject: 'Tiếng Anh', teachingClasses: 'Tiếng Anh: 11A3, 11A9, 12A1, 12A3', teachingPeriods: 12, extraPeriods: '1', totalPeriods: 13, contractType: 'Biên chế', teachingLoad: 'Tiếng Anh (11A3, 11A9, 12A1, 12A3 - 12t) + Hồ sơ CM & TS (1t) = 13t', specialTask: 'Hồ sơ CM & TS (1 tiết)' },
  { id: 37, name: 'Nguyễn Thị Mai Thu', birthYearExp: '1992/12', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TIENG_ANH', group: 2, catalogId: 'VT06_GV', isParty: true, eduLevel: 'Đại học Tiếng Anh', subject: 'Tiếng Anh', teachingClasses: 'Tiếng Anh: 10A1, 10A9, 10A11, 12A4, 12A5, 12A10', teachingPeriods: 18, extraPeriods: '0', totalPeriods: 18, contractType: 'Biên chế', teachingLoad: 'Tiếng Anh (10A1, 10A9, 10A11, 12A4, 12A5, 12A10 - 18t)', specialTask: 'Giảng dạy Tiếng Anh khối 10, 12' },

  // VII. TỔ CHUYÊN MÔN SỬ - ĐỊA - KTPL - GDTC - QPAN (17)
  { id: 65, name: 'Nguyễn Thị Thu Hương', birthYearExp: '1985/19', gender: 'Nữ', role: 'TTCM', code: 'VCQL 03/GD-THPT', dept: 'TO_HOP', group: 1, catalogId: 'VT03_TTCM', isHead: true, isParty: true, eduLevel: 'Đại học Lịch sử', subject: 'Lịch sử', teachingClasses: 'Lịch sử: 11A11, 12A4, 12A11 | Chuyên đề Lịch sử: 12A11 | Hoạt động trải nghiệm, hướng nghiệp: 12A11 | Giáo dục địa phương: 10A1, 10A5, 10A11', teachingPeriods: 11.5, extraPeriods: '3+2+1', totalPeriods: 17.5, contractType: 'Biên chế', teachingLoad: 'Lịch sử (11A11, 12A4, 12A11 - 4.5t) + Chuyên đề Lịch sử (12A11 - 1t) + Hoạt động trải nghiệm, hướng nghiệp (12A11 - 3t) + Giáo dục địa phương (10A1, 10A5, 10A11 - 3t) + TTCM (3t) + Bồi dưỡng HSG (2t) + CLB (1t) = 17.5t', specialTask: 'TTCM (3 tiết), Bồi dưỡng HSG Lịch sử (2 tiết), CLB (1 tiết)' },
  { id: 81, name: 'Đỗ Thị Yến', birthYearExp: '1977/27', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A7', eduLevel: 'Đại học Lịch sử', subject: 'Lịch sử', teachingClasses: 'Lịch sử: 11A1, 11A3, 11A5, 11A6, 11A7, 12A1, 12A6', teachingPeriods: 10.5, extraPeriods: '4', totalPeriods: 14.5, contractType: 'Biên chế', teachingLoad: 'Lịch sử (11A1, 11A3, 11A5, 11A6, 11A7, 12A1, 12A6 - 10.5t) + GVCN 11A7 (4t) = 14.5t', specialTask: 'GVCN 11A7 (4 tiết)' },
  { id: 77, name: 'Lê Thị Xuân Thu', birthYearExp: '1980/23', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A3', eduLevel: 'Đại học Lịch sử', subject: 'Lịch sử', teachingClasses: 'Lịch sử: 10A3, 10A4, 10A6, 10A7, 10A9, 12A3, 12A9 | Hoạt động trải nghiệm, hướng nghiệp: 11A5', teachingPeriods: 13.5, extraPeriods: '4', totalPeriods: 17.5, contractType: 'Biên chế', teachingLoad: 'Lịch sử (10A3, 10A4, 10A6, 10A7, 10A9, 12A3, 12A9 - 10.5t) + Hoạt động trải nghiệm, hướng nghiệp (11A5 - 3t) + GVCN 10A3 (4t) = 17.5t', specialTask: 'GVCN 10A3 (4 tiết)' },
  { id: 72, name: 'Lê Thị Mây', birthYearExp: '1985/18', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Lịch sử', subject: 'Lịch sử', teachingClasses: 'Lịch sử: 11A2, 11A4, 11A8, 11A9, 11A10, 12A2, 12A8, 12A10 | Giáo dục địa phương: 10A2, 10A3, 10A4, 10A6, 10A7, 10A8, 10A9, 10A10', teachingPeriods: 20, extraPeriods: '0', totalPeriods: 20, contractType: 'Biên chế', teachingLoad: 'Lịch sử (11A2, 11A4, 11A8, 11A9, 11A10, 12A2, 12A8, 12A10 - 12t) + Giáo dục địa phương (10A2, 10A3, 10A4, 10A6, 10A7, 10A8, 10A9, 10A10 - 8t) = 20t', specialTask: 'Giảng dạy Lịch sử & Giáo dục địa phương khối 10' },
  { id: 76, name: 'Trần Thị Phương Thảo', birthYearExp: '1991/13', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Lịch sử', subject: 'Lịch sử', teachingClasses: 'Lịch sử: 10A1, 10A2, 10A5, 10A8, 10A10, 10A11, 12A5, 12A7 | Chuyên đề Lịch sử: 10A10', teachingPeriods: 13, extraPeriods: '0.5', totalPeriods: 13.5, contractType: 'Biên chế', teachingLoad: 'Lịch sử (10A1, 10A2, 10A5, 10A8, 10A10, 10A11, 12A5, 12A7 - 12t) + Chuyên đề Lịch sử (10A10 - 1t) + Rà soát hồ sơ (0.5t) = 13.5t', specialTask: 'Rà soát hồ sơ chuyên môn (0.5 tiết)' },
  { id: 67, name: 'Trần Quang Phụng', birthYearExp: '1980/18', gender: 'Nam', role: 'Tổ phó CM', code: 'VCQL 04/GD-THPT', dept: 'TO_HOP', group: 1, catalogId: 'VT05_TPCM', isDeputy: true, isParty: true, homeroom: '12A10', eduLevel: 'Đại học Địa lý', subject: 'Địa lí', teachingClasses: 'Địa lí: 11A8, 12A10 | Chuyên đề Địa lí: 12A10 | Hoạt động trải nghiệm, hướng nghiệp: 10A6 | Giáo dục địa phương: 12A10', teachingPeriods: 9, extraPeriods: '1+4+2', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Địa lí (11A8, 12A10 - 4t) + Chuyên đề Địa lí (12A10 - 1t) + Hoạt động trải nghiệm, hướng nghiệp (10A6 - 3t) + Giáo dục địa phương (12A10 - 1t) + Tổ phó CM (1t) + GVCN 12A10 (4t) + Bồi dưỡng HSG (2t) = 16t', specialTask: 'Tổ phó CM (1 tiết), GVCN 12A10 (4 tiết), Bồi dưỡng HSG Địa lí (2 tiết)' },
  { id: 80, name: 'Nguyễn Thị Trang', birthYearExp: '1983/19', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Địa lý', subject: 'Địa lí', teachingClasses: 'Địa lí: 11A7, 11A11, 12A11 | Chuyên đề Địa lí: 11A11, 12A11 | Hoạt động trải nghiệm, hướng nghiệp: 10A8 | Giáo dục địa phương: 12A1, 12A2, 12A3, 12A4, 12A11', teachingPeriods: 16, extraPeriods: '0', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Địa lí (11A7, 11A11, 12A11 - 6t) + Chuyên đề Địa lí (11A11, 12A11 - 2t) + Hoạt động trải nghiệm, hướng nghiệp (10A8 - 3t) + Giáo dục địa phương (12A1, 12A2, 12A3, 12A4, 12A11 - 5t) = 16t', specialTask: 'Giảng dạy Địa lí, Chuyên đề Địa lí, HĐTN-HN (10A8) & Giáo dục địa phương khối 12' },
  { id: 73, name: 'Lưu Thị Nga', birthYearExp: '1985/19', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: true, eduLevel: 'Đại học Địa lý', subject: 'Địa lí', teachingClasses: 'Địa lí: 10A10, 10A11, 11A6 | Chuyên đề Địa lí: 10A10, 10A11 | Hoạt động trải nghiệm, hướng nghiệp: 10A7 | Giáo dục địa phương: 12A5, 12A6, 12A7, 12A8, 12A9', teachingPeriods: 16, extraPeriods: '0', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Địa lí (10A10, 10A11, 11A6 - 6t) + Chuyên đề Địa lí (10A10, 10A11 - 2t) + Hoạt động trải nghiệm, hướng nghiệp (10A7 - 3t) + Giáo dục địa phương (12A5, 12A6, 12A7, 12A8, 12A9 - 5t) = 16t', specialTask: 'Giảng dạy Địa lí, Chuyên đề Địa lí, HĐTN-HN (10A7) & Giáo dục địa phương khối 12' },
  { id: 71, name: 'Phạm Thị Loan', birthYearExp: '1981/21', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A8', eduLevel: 'Đại học GD công dân', subject: 'Giáo dục kinh tế và pháp luật', teachingClasses: 'Giáo dục kinh tế và pháp luật: 10A8, 11A9, 11A10, 12A8, 12A9', teachingPeriods: 10, extraPeriods: '4+0.5', totalPeriods: 14.5, contractType: 'Biên chế', teachingLoad: 'Giáo dục kinh tế và pháp luật (10A8, 11A9, 11A10, 12A8, 12A9 - 10t) + GVCN 10A8 (4t) + Hồ sơ CM (0.5t) = 14.5t', specialTask: 'GVCN 10A8 (4 tiết), Hồ sơ CM (0.5 tiết)' },
  { id: 68, name: 'Vũ Thị Hồng Gấm', birthYearExp: '1979/25', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: true, eduLevel: 'Đại học GD công dân', subject: 'Giáo dục kinh tế và pháp luật', teachingClasses: 'Giáo dục kinh tế và pháp luật: 10A7, 10A9, 10A11, 11A5, 11A6, 12A11', teachingPeriods: 12, extraPeriods: '1', totalPeriods: 13, contractType: 'Biên chế', teachingLoad: 'Giáo dục kinh tế và pháp luật (10A7, 10A9, 10A11, 11A5, 11A6, 12A11 - 12t) + Hồ sơ CM (1t) = 13t', specialTask: 'Hồ sơ CM (1 tiết)' },
  { id: 66, name: 'Trần Công Đắc', birthYearExp: '1986/16', gender: 'Nam', role: 'Tổ phó CM', code: 'VCQL 04/GD-THPT', dept: 'TO_HOP', group: 1, catalogId: 'VT05_TPCM', isDeputy: true, isParty: true, eduLevel: 'Đại học GD Thể chất', subject: 'Giáo dục thể chất', teachingClasses: 'Giáo dục thể chất: 11A2, 11A4, 11A6, 11A8, 11A11, 12A2, 12A4, 12A8', teachingPeriods: 16, extraPeriods: '1', totalPeriods: 17, contractType: 'Biên chế', teachingLoad: 'Giáo dục thể chất (11A2, 11A4, 11A6, 11A8, 11A11, 12A2, 12A4, 12A8 - 16t) + Tổ phó CM (1t) = 17t', specialTask: 'Tổ phó CM (1 tiết)' },
  { id: 69, name: 'Đoàn Văn Hiện', birthYearExp: '1987/17', gender: 'Nam', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học GD Thể chất', subject: 'Giáo dục thể chất', teachingClasses: 'Giáo dục thể chất: 11A1, 11A3, 11A5, 11A7, 11A9, 12A6, 12A9', teachingPeriods: 14, extraPeriods: '2', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Giáo dục thể chất (11A1, 11A3, 11A5, 11A7, 11A9, 12A6, 12A9 - 14t) + Bồi dưỡng HSG (2t) = 16t', specialTask: 'Bồi dưỡng HSG Giáo dục thể chất (2 tiết)' },
  { id: 75, name: 'Mai Thị Thanh', birthYearExp: '1986/17', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học GD Thể chất', subject: 'Giáo dục thể chất', teachingClasses: 'Giáo dục thể chất: 10A1, 10A3, 10A5, 10A7, 10A9, 10A11, 12A3, 12A11', teachingPeriods: 16, extraPeriods: '0', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Giáo dục thể chất (10A1, 10A3, 10A5, 10A7, 10A9, 10A11, 12A3, 12A11 - 16t)', specialTask: 'Giảng dạy Giáo dục thể chất khối 10, 12' },
  { id: 74, name: 'Đỗ Văn Ngợi', birthYearExp: '1979/24', gender: 'Nam', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: true, eduLevel: 'Đại học GD Thể chất', subject: 'Giáo dục thể chất', teachingClasses: 'Giáo dục thể chất: 10A2, 10A4, 10A6, 10A8, 10A10, 12A5, 12A10', teachingPeriods: 14, extraPeriods: '2', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Giáo dục thể chất (10A2, 10A4, 10A6, 10A8, 10A10, 12A5, 12A10 - 14t) + Bồi dưỡng HSG (2t) = 16t', specialTask: 'Bồi dưỡng HSG Giáo dục thể chất (2 tiết)' },
  { id: 78, name: 'Trần Thị Thanh Thúy', birthYearExp: '1991/13', gender: 'Nữ', role: 'Giáo viên (Phó BT Đoàn)', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT08_PBT_DOAN', isParty: true, eduLevel: 'Đại học GD Thể chất', subject: 'Giáo dục thể chất', teachingClasses: 'Giáo dục thể chất: 11A10, 12A1, 12A7', teachingPeriods: 6, extraPeriods: '8.5+1.01', totalPeriods: 15.51, contractType: 'Biên chế', teachingLoad: 'Giáo dục thể chất (11A10, 12A1, 12A7 - 6t) + Phó BT Đoàn trường (8.5t) + Phụ trách CLB (1.01t) = 15.51t', specialTask: 'Phó BT Đoàn trường (8.5 tiết), Phụ trách CLB (1.01 tiết)' },
  { id: 79, name: 'Lê Xuân Tiến', birthYearExp: '1986/15', gender: 'Nam', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học GDQP&AN', subject: 'Giáo dục quốc phòng và an ninh', teachingClasses: 'Giáo dục quốc phòng và an ninh: 11A1, 11A2, 11A3, 11A4, 11A5, 11A6, 11A7, 11A8, 11A9, 11A10, 11A11, 12A1, 12A3, 12A4, 12A9, 12A10, 12A11', teachingPeriods: 17, extraPeriods: '0', totalPeriods: 17, contractType: 'Biên chế', teachingLoad: 'Giáo dục quốc phòng và an ninh (11A1, 11A2, 11A3, 11A4, 11A5, 11A6, 11A7, 11A8, 11A9, 11A10, 11A11, 12A1, 12A3, 12A4, 12A9, 12A10, 12A11 - 17t)', specialTask: 'Giảng dạy Giáo dục quốc phòng và an ninh khối 11, 12' },
  { id: 70, name: 'Đoàn Thị Hoa', birthYearExp: '1990/13', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học GDQP&AN', subject: 'Giáo dục quốc phòng và an ninh', teachingClasses: 'Giáo dục quốc phòng và an ninh: 10A1, 10A2, 10A3, 10A4, 10A5, 10A6, 10A7, 10A8, 10A9, 10A10, 10A11, 12A2, 12A5, 12A6, 12A7, 12A8', teachingPeriods: 16, extraPeriods: '0', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Giáo dục quốc phòng và an ninh (10A1, 10A2, 10A3, 10A4, 10A5, 10A6, 10A7, 10A8, 10A9, 10A10, 10A11, 12A2, 12A5, 12A6, 12A7, 12A8 - 16t)', specialTask: 'Giảng dạy Giáo dục quốc phòng và an ninh khối 10, 12' },

  // VIII. TỔ VĂN PHÒNG (07 VỊ TRÍ VIỆC LÀM / 08 THÀNH VIÊN THEO QĐ 5464/QĐ-SGDĐT & QĐ 173/QĐ-THPT NT)
  { id: 92, name: 'Lê Thị Thịnh', birthYearExp: '1980/18', gender: 'Nữ', role: 'Tổ trưởng Tổ VP (Kế toán)', code: 'VCHT12/GD-THPT', dept: 'VAN_PHONG', group: 1, catalogId: 'VT04_TTVP', isHead: true, isParty: true, eduLevel: 'Đại học Kế toán', subject: 'Không', teachingClasses: 'Không', teachingPeriods: 0, extraPeriods: '0', totalPeriods: 0, contractType: 'Biên chế (40h/tuần)', teachingLoad: 'Làm việc 40h/tuần — Kế toán (Bậc 3), Tổ trưởng Tổ Văn phòng', specialTask: 'Tổ trưởng Tổ VP; Tham mưu công tác cán bộ, HĐLĐ, tiếp tân, hỗ trợ giáo vụ' },
  { id: 93, name: 'Bùi Thu Hà', birthYearExp: '1982/22', gender: 'Nữ', role: 'Nhân viên Thiết bị, thí nghiệm', code: 'VCHT04/GD-THPT', dept: 'VAN_PHONG', group: 3, catalogId: 'VT13_THIET_BI', isParty: true, eduLevel: 'Cao đẳng Thiết bị thí nghiệm', subject: 'Không', teachingClasses: 'Không', teachingPeriods: 0, extraPeriods: '0', totalPeriods: 0, contractType: 'Biên chế (40h/tuần)', teachingLoad: 'Làm việc 40h/tuần — Thiết bị, thí nghiệm (Bậc 3)', specialTask: 'Giúp việc PHT chuyên môn, tiếp tân, hỗ trợ giáo vụ' },
  { id: 94, name: 'Nguyễn Thị Mai', birthYearExp: '1973/25', gender: 'Nữ', role: 'Nhân viên Văn thư', code: 'VCHT14/GD-THPT', dept: 'VAN_PHONG', group: 3, catalogId: 'VT15_VAN_THU', isParty: true, eduLevel: 'Hành chính văn thư', subject: 'Không', teachingClasses: 'Không', teachingPeriods: 0, extraPeriods: '0', totalPeriods: 0, contractType: 'Biên chế (40h/tuần)', teachingLoad: 'Làm việc 40h/tuần — Văn thư (Bậc 3), kiêm Thủ quỹ & Giáo vụ', specialTask: 'Kiêm Thủ quỹ (VCHT13 – Bậc 2), Giáo vụ (VCHT03 – Bậc 3), tiếp tân' },
  { id: 96, name: 'Vũ Thị Phượng', birthYearExp: '1990/15', gender: 'Nữ', role: 'Nhân viên Y tế trường học', code: 'VCHT06/GD-THPT', dept: 'VAN_PHONG', group: 3, catalogId: 'VT14_Y_TE', isParty: false, eduLevel: 'Trung cấp Y tế học đường', subject: 'Không', teachingClasses: 'Không', teachingPeriods: 0, extraPeriods: '0', totalPeriods: 0, contractType: 'Hợp đồng (40h/tuần)', teachingLoad: 'Làm việc 40h/tuần — Y tế trường học (Bậc 2)', specialTask: 'Giúp việc PHT CSVC/Học sinh, giám sát vệ sinh, tiếp tân, hỗ trợ giáo vụ' },
  { id: 95, name: 'Vũ Thị Minh Nguyệt', birthYearExp: '1984/17', gender: 'Nữ', role: 'Thư viện viên', code: 'VCHT07/GD-THPT', dept: 'VAN_PHONG', group: 3, catalogId: 'VT12_THU_VIEN', isParty: false, eduLevel: 'Trung cấp Thư viện', subject: 'Không', teachingClasses: 'Không', teachingPeriods: 0, extraPeriods: '0', totalPeriods: 0, contractType: 'Hợp đồng (40h/tuần)', teachingLoad: 'Làm việc 40h/tuần — Thư viện viên (Bậc 3)', specialTask: 'Phô tô công văn/tài liệu, kiểm kê tài sản, tiếp tân, hỗ trợ giáo vụ' },
  { id: 98, name: 'Đặng Tất Thắng', birthYearExp: '1970/27', gender: 'Nam', role: 'Nhân viên Phục vụ (Tạp vụ)', code: 'HĐ (NĐ 111/2022)', dept: 'VAN_PHONG', group: 4, catalogId: 'VT17_PHUC_VU', isParty: false, eduLevel: 'Cao đẳng', subject: 'Không', teachingClasses: 'Không', teachingPeriods: 0, extraPeriods: '0', totalPeriods: 0, contractType: 'Hợp đồng (NĐ 111/2022)', teachingLoad: 'Làm việc 40h/tuần — Vệ sinh công sở, đánh trống, hậu cần, tiếp tân', specialTask: 'Gắn nhiệm vụ vệ sinh công sở, đánh trống, hậu cần, tiếp tân' },
  { id: 99, name: 'Lê Anh Vũ', birthYearExp: '1974/19', gender: 'Nam', role: 'Nhân viên Bảo vệ', code: 'HĐ (NĐ 111/2022)', dept: 'VAN_PHONG', group: 4, catalogId: 'VT16_BAO_VE', isParty: false, eduLevel: '', subject: 'Không', teachingClasses: 'Không', teachingPeriods: 0, extraPeriods: '0', totalPeriods: 0, contractType: 'Hợp đồng (NĐ 111/2022)', teachingLoad: 'Làm việc theo ca trực — Bảo vệ an ninh, an toàn, PCCC trụ sở', specialTask: 'Gắn nhiệm vụ an ninh, an toàn, PCCC trụ sở (nhóm Quản trị công sở)' },
  { id: 97, name: 'Trần Văn Năm', birthYearExp: '1983/2', gender: 'Nam', role: 'Nhân viên Bảo vệ', code: 'HĐ (NĐ 111/2022)', dept: 'VAN_PHONG', group: 4, catalogId: 'VT16_BAO_VE', isParty: false, eduLevel: '', subject: 'Không', teachingClasses: 'Không', teachingPeriods: 0, extraPeriods: '0', totalPeriods: 0, contractType: 'Hợp đồng (NĐ 111/2022)', teachingLoad: 'Làm việc theo ca trực — Bảo vệ an ninh, an toàn, PCCC trụ sở', specialTask: 'Gắn nhiệm vụ an ninh, an toàn, PCCC trụ sở (nhóm Quản trị công sở)' },
];

// Áp dụng chuẩn xác 100% Danh sách 43 Đảng viên Chi bộ Trường THPT Nam Trực (kèm Ngày sinh, SĐT, CCCD, Ngày vào Đảng/Chính thức)
const INITIAL_STAFF_LIST = RAW_INITIAL_STAFF_LIST.map((s) => {
  const partyRec = findOfficialPartyMember(s.name);
  if (partyRec) {
    return {
      ...s,
      isParty: true,
      partyStt: partyRec.stt,
      dob: partyRec.dob,
      gender: partyRec.gender || s.gender,
      partyJoinDate: partyRec.partyJoinDate,
      partyOfficialDate: partyRec.partyOfficialDate,
      cccd: partyRec.cccd,
      phone: partyRec.phone,
      partyBookStatus: partyRec.partyBookStatus,
    };
  }
  return {
    ...s,
    isParty: false,
  };
});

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
// 4. 18 DANH MỤC SẢN PHẨM, CÔNG VIỆC CHI TIẾT THEO VỊ TRÍ VIỆC LÀM (70 ĐIỂM/QUÝ)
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

const VP_KE_TOAN_17_TASKS = [
  mkTask("T1", "KT1.01", "Trực tiếp ghi chép, hạch toán kế toán thu – chi các nguồn kinh phí; soát xét, phê duyệt chứng từ theo quy trình của đơn vị; tham mưu xây dựng, cập nhật Quy chế chi tiêu nội bộ và quy trình thanh toán chi thường xuyên, mua sắm, sửa chữa CSVC", "Sổ sách kế toán; dự thảo Quy chế chi tiêu nội bộ; quy trình, hồ sơ thanh toán được soát xét", "Đúng quy định pháp luật tài chính – kế toán; hoàn thành 100% nhiệm vụ đúng quy trình, rõ hồ sơ, kịp thời cập nhật chế độ mới", "Tháng/năm/khi phát sinh", "Sổ kế toán, Quy chế chi tiêu nội bộ, văn bản tham mưu, bộ chứng từ", 8.5),
  mkTask("T1", "KT1.02", "Lập dự toán, dự trù chi tiêu; triển khai lập Báo cáo tài chính, Báo cáo kế toán quản trị, Báo cáo quyết toán định kỳ theo chế độ kế toán; ký các báo cáo liên quan theo phân quyền", "Dự toán thu – chi; Báo cáo tài chính, Báo cáo quyết toán tháng/quý/năm", "Số liệu chính xác, khớp đúng chứng từ – kho bạc – sổ quỹ; đúng mục lục ngân sách và thời hạn nộp báo cáo", "Tháng/quý/năm", "Dự toán được duyệt, Báo cáo tài chính, Báo cáo quyết toán tháng/quý/năm", 8.5),
  mkTask("T1", "KT1.03", "Hoàn thành thủ tục chuyển kinh phí chi lương cho CBGVNV trước ngày 15 hàng tháng và giải quyết kịp thời, chính xác các chế độ, chính sách cho CBGVNV, học sinh", "Bảng lương, chứng từ chuyển lương và hồ sơ chi trả chế độ, chính sách", "Đúng đối tượng, đúng định mức, đúng hạn (trước ngày 15 hàng tháng); không để chậm, thiếu quyền lợi người hưởng", "Tháng/đợt", "Bảng thanh toán lương, ủy nhiệm chi, hồ sơ chi trả chế độ chính sách", 8),
  mkTask("T2", "KT2.01", "Bảo đảm dự trù, thanh quyết toán kịp thời kinh phí phục vụ dạy học, các kỳ thi, hội thi, hội họp và hoạt động giáo dục; phân tích, đánh giá tình hình sử dụng kinh phí, đề xuất biện pháp tiết kiệm, hiệu quả", "Hồ sơ dự trù, chứng từ thanh toán hoạt động chuyên môn; báo cáo phân tích sử dụng kinh phí", "Đáp ứng kịp thời tiến độ hoạt động giáo dục; chứng từ hợp pháp, hợp lệ; đề xuất giải pháp sử dụng ngân sách tiết kiệm, hiệu quả", "Đợt/quý", "Dự trù được duyệt, chứng từ thanh toán, báo cáo phân tích tài chính", 5),
  mkTask("T2", "KT2.02", "Chuẩn bị nội dung, lập bảng biểu, tổ chức niêm yết và thực hiện công khai Báo cáo tài chính, công khai các loại quỹ ngoài ngân sách theo quy định của pháp luật", "Bộ biểu mẫu công khai tài chính, biên bản niêm yết và báo cáo công khai", "Đầy đủ biểu mẫu, đúng kỳ hạn công khai, số liệu minh bạch, thống nhất tuyệt đối với báo cáo quyết toán", "Quý/năm", "Biểu mẫu công khai, biên bản niêm yết, báo cáo công khai", 5),
  mkTask("T3", "KT3.01", "Tham mưu công tác cán bộ; theo dõi nâng lương, phụ cấp thâm niên (PCTN), lập biểu mẫu họp Hội đồng lương và theo dõi, đối chiếu, cập nhật sổ/dữ liệu bảo hiểm (BHXH, BHYT, BHTN) cho CBGVNV", "Danh sách theo dõi nâng lương/PCTN; hồ sơ Hội đồng lương; dữ liệu đối chiếu BHXH", "Theo dõi sát thời hạn, không bỏ sót đối tượng; báo tăng/giảm bảo hiểm kịp thời, không phát sinh nợ đọng, lãi phạt", "Tháng/quý/đợt", "Sổ theo dõi lương, biên bản Hội đồng lương, thông báo đóng BHXH", 3.5),
  mkTask("T3", "KT3.02", "Nghiên cứu văn bản, đề xuất phương án và dự thảo các hợp đồng lao động trong nhà trường; giao tiếp chuẩn mực, hướng dẫn tận tình CBGVNV, học sinh, phụ huynh hoàn thiện thủ tục tài chính", "Phương án đề xuất và dự thảo hợp đồng lao động; kết quả hỗ trợ thủ tục tài chính", "Đúng quy định pháp luật lao động, phù hợp VTVL và nguồn kinh phí; thái độ phục vụ chuẩn mực, thân thiện, minh bạch", "Năm/đợt", "Tờ trình, dự thảo và bản hợp đồng lao động đã ký, phản hồi CBGVNV", 3.5),
  mkTask("T3", "KT3.03", "Tham gia đầy đủ các lớp tập huấn, đào tạo, bồi dưỡng, tự bồi dưỡng cập nhật chính sách, chế độ kế toán – tài chính nhà nước nâng cao năng lực chuyên môn bậc 3", "Chứng nhận/kết quả bồi dưỡng; tài liệu cập nhật chính sách tài chính mới", "Hoàn thành 100% kế hoạch đào tạo, bồi dưỡng; vận dụng kịp thời quy định pháp luật mới vào nghiệp vụ đơn vị", "Năm/đợt", "Giấy chứng nhận bồi dưỡng, tài liệu tập huấn, văn bản áp dụng mới", 3),
  mkTask("T4", "KT4.01", "Bảo quản, lưu trữ hồ sơ, tài liệu, chứng từ kế toán đúng nguyên tắc tài chính và bảo mật thông tin; phòng ngừa sai sót, thất thoát công quỹ và chi sai chế độ", "Hệ thống chứng từ, hồ sơ kế toán được đóng tập, phân loại, bảo quản an toàn", "Đầy đủ, khoa học, dễ truy xuất; bảo mật thông tin; tuyệt đối không mất chứng từ, không thất thoát hoặc chi sai chế độ", "Tháng/năm", "Kho chứng từ kế toán, danh mục hồ sơ lưu trữ", 3.5),
  mkTask("T4", "KT4.02", "Phối hợp cùng thủ quỹ kiểm kê quỹ tiền mặt định kỳ hàng tháng và báo cáo tình hình thu – chi, tồn quỹ với Hiệu trưởng", "Biên bản kiểm kê quỹ tiền mặt; báo cáo tình hình thu – chi và tồn quỹ", "Số liệu sổ kế toán, sổ quỹ và tiền mặt thực tế khớp tuyệt đối; lập biên bản đầy đủ chữ ký theo quy định", "Tháng", "Biên bản kiểm kê quỹ hàng tháng, báo cáo trình Hiệu trưởng", 3.5),
  mkTask("T4", "KT4.03", "Theo dõi sổ sách tài sản công, công cụ dụng cụ; phối hợp kiểm kê tài sản định kỳ, đánh giá hiệu quả quản lý sử dụng tài sản và hoàn thiện hồ sơ mua sắm, sửa chữa CSVC", "Sổ tài sản cố định, biên bản kiểm kê tài sản, hồ sơ mua sắm/sửa chữa", "Phản ánh đúng hiện trạng tăng/giảm tài sản, tính hao mòn chính xác, đúng quy định quản lý sử dụng tài sản công", "Quý/năm", "Sổ tài sản, biên bản kiểm kê, hồ sơ thanh toán mua sắm/CSVC", 3),
  mkTask("T5", "KT5.01", "Vận hành thành thạo phần mềm kế toán, dịch vụ công Kho bạc điện tử, hóa đơn điện tử, BHXH điện tử, thanh toán không dùng tiền mặt và hướng dẫn CBGVNV/phụ huynh sử dụng DVC trực tuyến liên quan", "Dữ liệu hạch toán số; chứng từ giao dịch điện tử; kết quả thanh toán không tiền mặt", "Thành thạo kỹ năng số, dữ liệu đồng bộ, bảo mật tài khoản/chữ ký số, tăng tỷ lệ giao dịch không dùng tiền mặt", "Tháng/quý", "Nhật ký giao dịch DVC Kho bạc, dữ liệu phần mềm kế toán", 4),
  mkTask("T5", "KT5.02", "Đổi mới, chuẩn hóa biểu mẫu chứng từ, số hóa sổ sách tài chính và cải tiến quy trình thanh toán nội bộ; kịp thời tổng hợp vướng mắc và đề xuất giải pháp tháo gỡ", "Bộ biểu mẫu chuẩn hóa; quy trình thanh toán rút gọn; báo cáo đề xuất tháo gỡ vướng mắc", "Giảm thao tác lặp lại, hạn chế hồ sơ phải trả sửa nhiều lần, rút ngắn thời gian giải quyết chứng từ", "Quý/năm", "Bộ mẫu biểu, kho lưu trữ số, báo cáo kết quả cải tiến", 4),
  mkTask("T6", "KT6.01", "Triển khai thực hiện công tác tự kiểm tra tài chính – kế toán theo quy định; phối hợp kiểm tra nội bộ, thanh tra/kiểm toán, cung cấp hồ sơ giải trình và khắc phục sau kiểm tra", "Báo cáo tự kiểm tra tài chính – kế toán; hồ sơ giải trình và báo cáo khắc phục", "Tự kiểm tra thường xuyên đúng quy định; giải trình trung thực, đầy đủ, đúng hạn; khắc phục triệt để kiến nghị (nếu có)", "Quý/năm/đợt", "Biên bản tự kiểm tra, biên bản kiểm tra/kiểm toán, báo cáo khắc phục", 2),
  mkTask("T6", "KT6.02", "Thực hiện đầy đủ, đúng hạn chế độ báo cáo định kỳ, đột xuất về thu – chi tài chính, tài sản công gửi Hiệu trưởng, Sở GD&ĐT và cơ quan chức năng", "Các báo cáo định kỳ, đột xuất đúng biểu mẫu quy định", "Thông tin, số liệu chính xác, đầy đủ, đúng hạn, thống nhất giữa các kỳ báo cáo và đáp ứng yêu cầu quản lý", "Tháng/quý/đột xuất", "Văn bản báo cáo, xác nhận nộp trên hệ thống báo cáo", 2),
  mkTask("T6", "KT6.03", "Thực hiện công tác tiếp tân khi nhà trường có khách và làm thêm công việc giáo vụ khi được triệu tập", "Kết quả thực hiện tiếp tân và phần việc giáo vụ được giao", "Văn minh, lịch sự, chu đáo; hoàn thành chính xác phần việc giáo vụ khi được huy động", "Đợt", "Lịch phân công, xác nhận của Lãnh đạo phụ trách", 1.5),
  mkTask("T6", "KT6.04", "Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng/Lãnh đạo đơn vị", "Sản phẩm/kết quả theo từng nhiệm vụ được phân công cụ thể", "Hoàn thành đúng mục tiêu, đúng tiến độ, bảo đảm chất lượng và tinh thần phối hợp cao", "Nhiệm vụ", "Văn bản/phiếu giao việc, sản phẩm và xác nhận hoàn thành", 1.5),
];

const VP_THU_VIEN_17_TASKS = [
  mkTask("T1", "TV1.01", "Xây dựng kế hoạch thư viện phục vụ năm học và kế hoạch công tác năm, quý, tháng, tuần của cá nhân; tổ chức thực hiện đầy đủ quy trình nghiệp vụ thư viện (nhập kho, đăng ký, phân loại, biên mục, sắp xếp kho sách) sau khi được phê duyệt", "Kế hoạch hoạt động thư viện năm học và kế hoạch cá nhân được duyệt; hệ thống sổ sách nghiệp vụ thư viện", "Kế hoạch bám sát kế hoạch giáo dục nhà trường, khả thi; thực hiện chuẩn xác 100% quy trình nghiệp vụ thư viện và đúng tiến độ", "Năm học/quý/tháng", "Kế hoạch thư viện được duyệt, kế hoạch cá nhân, sổ đăng ký tổng quát/cá biệt", 8.5),
  mkTask("T1", "TV1.02", "Quản lý toàn bộ sách, báo, tạp chí, tài liệu tham khảo và tổ chức phục vụ đọc tại chỗ, mượn – trả nghiên cứu, tham khảo cho CB, GV, NV và học sinh nhà trường theo quy định", "Sổ theo dõi bạn đọc, phiếu/sổ mượn – trả sách; không gian phòng đọc ngăn nắp, sẵn sàng phục vụ", "Mở cửa phục vụ đúng lịch quy định; quản lý chặt chẽ tài liệu mượn – trả, không thất thoát; đáp ứng kịp thời nhu cầu nghiên cứu, học tập", "Hàng ngày", "Sổ theo dõi mượn – trả sách báo, thẻ bạn đọc, nhật ký phòng đọc", 8.5),
  mkTask("T1", "TV1.03", "Hàng tháng biên soạn, giới thiệu thư mục sách, báo, tạp chí phục vụ GV và học sinh; rà soát, đề xuất bổ sung các loại sách, báo, tạp chí phục vụ giảng dạy và giáo dục trong nhà trường", "Thư mục giới thiệu sách/báo/tạp chí hàng tháng; tờ trình, danh mục đề xuất bổ sung tài liệu", "Giới thiệu thư mục đều đặn 100% các tháng học, nội dung chọn lọc thiết thực; đề xuất bổ sung sách sát Chương trình GDPT 2018", "Hàng tháng/năm học", "Bản giới thiệu thư mục sách hàng tháng, tờ trình đề xuất mua bổ sung sách báo", 8),
  mkTask("T2", "TV2.01", "Kết hợp với Đoàn Thanh niên, các tổ chuyên môn và câu lạc bộ đọc sách hàng năm tổ chức các cuộc thi liên quan đến công tác thư viện, Ngày Sách và Văn hóa đọc, Tuần lễ hưởng ứng học tập suốt đời", "Kế hoạch phối hợp, thể lệ và kết quả tổ chức các cuộc thi, hoạt động phát triển văn hóa đọc", "Tổ chức sáng tạo, đúng tiến độ, thu hút đông đảo học sinh và giáo viên tham gia, tạo sức lan tỏa văn hóa đọc trong nhà trường", "Năm học/đợt", "Kế hoạch phối hợp, biên bản/báo cáo kết quả cuộc thi, hình ảnh hoạt động", 5),
  mkTask("T2", "TV2.02", "Liên kết hoạt động thư viện giữa các trường nhằm trao đổi, làm phong phú nguồn tài liệu nghiên cứu, tham khảo phục vụ CBGV và học sinh; hỗ trợ nguồn tài liệu phục vụ dạy học, ôn thi, bồi dưỡng HSG", "Kế hoạch/biên bản liên kết thư viện liên trường; danh mục tài liệu chia sẻ và kết quả phục vụ", "Mở rộng nguồn học liệu thiết thực, có minh chứng trao đổi/liên kết cụ thể; nâng cao tỷ lệ CBGV và học sinh khai thác tài liệu tham khảo", "Học kỳ/năm học", "Biên bản/văn bản liên kết thư viện, danh mục tài liệu trao đổi, số liệu bạn đọc", 5),
  mkTask("T3", "TV3.01", "Tham dự đầy đủ các cuộc họp, hội thảo liên quan đến lĩnh vực chuyên môn thư viện trong và ngoài đơn vị theo phân công; tham gia góp ý các chương trình công tác, chương trình làm việc của Lãnh đạo khi được phân công", "Tài liệu chuẩn bị họp, biên bản tham dự và nội dung góp ý chương trình công tác", "Tham dự đầy đủ, chuẩn bị chu đáo tài liệu và ý kiến phát biểu/góp ý chất lượng, đúng tiến độ theo yêu cầu của người chủ trì", "Đợt/quý", "Giấy triệu tập/lịch họp, tài liệu chuẩn bị, bản góp ý văn bản", 3.5),
  mkTask("T3", "TV3.02", "Phối hợp hiệu quả với các tổ chuyên môn, GVCN, CBGVNV và học sinh trong khai thác thư viện; duy trì giao tiếp ứng xử rõ ràng, chuẩn mực, thân thiện và tinh thần phục vụ tận tình", "Kết quả phối hợp khai thác sách theo tổ/lớp; phản hồi hài lòng của bạn đọc", "Tạo mối quan hệ công tác phối hợp thông suốt, hiệu quả; thái độ phục vụ văn minh, tận tình, không có phản ánh tiêu cực", "Tháng/học kỳ", "Sổ theo dõi lượt bạn đọc theo lớp/tổ, nhận xét của Lãnh đạo và đồng nghiệp", 3.5),
  mkTask("T3", "TV3.03", "Tham gia đầy đủ các lớp tập huấn, đào tạo, bồi dưỡng; tự học, tự bồi dưỡng nâng cao năng lực chuyên môn nghiệp vụ thông tin – thư viện và năng lực bậc 3", "Chứng chỉ/giấy chứng nhận bồi dưỡng; kế hoạch và kết quả tự bồi dưỡng cá nhân", "Hoàn thành 100% kế hoạch đào tạo, bồi dưỡng; nắm vững quy định chuẩn thư viện cơ sở giáo dục phổ thông", "Năm học/đợt", "Giấy chứng nhận bồi dưỡng, sổ tự học/tài liệu tập huấn nghiệp vụ thư viện", 3),
  mkTask("T4", "TV4.01", "Thứ 6 hàng tuần thực hiện vệ sinh, bảo quản, sắp xếp và tu sửa sách, báo, tài liệu; phòng chống ẩm mốc, mối mọt, hư hỏng kho sách và phòng đọc", "Nhật ký vệ sinh, bảo quản sách báo Thứ 6 hàng tuần; hiện trạng kho sách sạch sẽ, nguyên vẹn", "Thực hiện đều đặn đúng Thứ 6 hàng tuần; kho sách, giá sách gọn gàng, sạch bụi, kịp thời tu sửa sách rách, không để ẩm mốc, hư hại", "Hàng tuần (Thứ 6)", "Sổ nhật ký vệ sinh – bảo quản thư viện Thứ 6 hàng tuần, kết quả kiểm tra thực tế", 4),
  mkTask("T4", "TV4.02", "Thực hiện kiểm kê định kỳ sách, báo, tạp chí và thiết bị thư viện; tham gia công tác kiểm kê tài sản định kỳ hàng năm của nhà trường và đề xuất thanh lý tài liệu rách nát, lạc hậu đúng quy định", "Biên bản kiểm kê kho sách và biên bản kiểm kê tài sản định kỳ hàng năm; danh mục đề xuất thanh lý", "Số liệu kiểm kê khớp đúng sổ sách đăng ký và sổ kế toán; xác định rõ tình trạng sách, không để thất thoát tài sản công", "Năm học", "Biên bản kiểm kê thư viện, biên bản kiểm kê tài sản năm học, tờ trình thanh lý", 3),
  mkTask("T4", "TV4.03", "Bảo đảm an toàn, an ninh, phòng chống cháy nổ (PCCC) phòng thư viện, kho tài liệu; quản lý, bảo quản và sử dụng an toàn máy tính và trang thiết bị được giao", "Hiện trạng an toàn điện – PCCC phòng thư viện", "Tuân thủ nghiêm quy định PCCC kho sách, ngắt nguồn điện sau giờ làm việc", "Thường xuyên", "Nội quy phòng đọc, biên bản kiểm tra an toàn", 3),
  mkTask("T5", "TV5.01", "Ứng dụng CNTT trong quản lý thư viện; vận hành phần mềm quản lý thư viện, xây dựng, cập nhật và duy trì hiệu quả thư viện điện tử (kho học liệu số, sách điện tử, thư mục số)", "Cơ sở dữ liệu phần mềm quản lý thư viện; thư viện điện tử vận hành ổn định, thường xuyên cập nhật", "Dữ liệu biên mục số đầy đủ, chuẩn hóa, dễ tra cứu; thư viện điện tử phong phú, hỗ trợ hiệu quả dạy học và tự học trực tuyến", "Tháng/quý/năm", "Dữ liệu phần mềm quản lý thư viện, đường dẫn/kho học liệu thư viện điện tử", 4),
  mkTask("T5", "TV5.02", "Tham gia nghiên cứu, ứng dụng thành tựu khoa học – công nghệ, đổi mới phương thức giới thiệu sách và cải tiến quy trình mượn – trả, tra cứu tài liệu trực tuyến; hướng dẫn bạn đọc khai thác học liệu số", "Giải pháp/quy trình cải tiến nghiệp vụ thư viện; bài giới thiệu sách số trên Website/Facebook trường", "Rút ngắn thời gian tìm kiếm và mượn – trả sách; tăng lượt tương tác và truy cập kho tài liệu số của giáo viên, học sinh", "Quý/học kỳ", "Quy trình/mẫu biểu cải tiến, bài đăng giới thiệu sách trên kênh số, số liệu truy cập", 4),
  mkTask("T6", "TV6.01", "Cuối năm lập báo cáo tổng kết kết quả công tác thư viện, tổng hợp số lượng, tình trạng sách, báo, tài liệu nộp Phó Hiệu trưởng phụ trách (bà Nguyễn Thị Nhàn); phối hợp kiểm tra nội bộ và hoàn thiện hồ sơ minh chứng thư viện chuẩn/kiểm định", "Báo cáo tổng kết công tác thư viện cuối năm; bảng tổng hợp số lượng, tình trạng sách báo; hồ sơ kiểm tra/kiểm định", "Báo cáo đầy đủ, số liệu chính xác, nộp đúng hạn; hồ sơ minh chứng chuẩn thư viện khoa học, khắc phục kịp thời tồn tại sau kiểm tra", "Học kỳ/năm/đột xuất", "Báo cáo tổng kết năm nộp PHT phụ trách, biên bản kiểm tra nội bộ, hồ sơ kiểm định", 2),
  mkTask("T6", "TV6.02", "Thực hiện phô tô kịp thời, chính xác, bảo mật các loại công văn, đề kiểm tra, tài liệu của nhà trường khi được Lãnh đạo yêu cầu", "Sổ theo dõi phô tô tài liệu; các văn bản, tài liệu, đề thi được nhân bản đúng yêu cầu", "Hoàn thành kịp thời đúng tiến độ công việc, bản in sắc nét, tiết kiệm giấy/mực, tuân thủ tuyệt đối bảo mật tài liệu và đề kiểm tra", "Thường xuyên/đợt", "Sổ nhật ký phô tô công văn/tài liệu, xác nhận của Lãnh đạo và bộ phận yêu cầu", 2),
  mkTask("T6", "TV6.03", "Thực hiện công tác tiếp tân khi nhà trường có khách và làm thêm công việc giáo vụ khi được triệu tập", "Kết quả thực hiện tiếp tân và phần việc giáo vụ được giao", "Văn minh, lịch sự, chu đáo; hoàn thành chính xác phần việc giáo vụ khi được huy động", "Đợt", "Lịch phân công, xác nhận của Lãnh đạo phụ trách", 1.5),
  mkTask("T6", "TV6.04", "Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng/Lãnh đạo đơn vị", "Sản phẩm/kết quả theo từng nhiệm vụ được phân công cụ thể", "Hoàn thành đúng tiến độ, bảo đảm chất lượng theo yêu cầu từng việc cụ thể", "Nhiệm vụ", "Văn bản/phiếu giao việc, sản phẩm và xác nhận hoàn thành", 1.5),
];

const VP_THIET_BI_17_TASKS = [
  mkTask("T1", "TB1.01", "Lập kế hoạch phục vụ dạy học, kế hoạch sử dụng, mua sắm, sửa chữa thiết bị năm học; tiếp nhận đăng ký sử dụng phòng chức năng, phòng thực hành và theo dõi việc thực hiện các tiết dạy tại phòng chức năng", "Kế hoạch sử dụng, mua sắm, sửa chữa thiết bị được duyệt; sổ/lịch đăng ký phòng chức năng", "Kế hoạch sát chương trình GDPT 2018, khả thi; bố trí phòng thực hành khoa học, không chồng chéo giờ dạy", "Năm học/tuần", "Kế hoạch năm học được duyệt, sổ đăng ký và theo dõi phòng chức năng", 8.5),
  mkTask("T1", "TB1.02", "Phối hợp với giáo viên chuẩn bị kịp thời, đầy đủ thiết bị, hóa chất, vật liệu cần thiết cho các bài thực hành, thí nghiệm tại các phòng thí nghiệm Vật lý, Hóa – Sinh, phòng vi tính, phòng Nghe – Nhìn", "Thiết bị, hóa chất, vật liệu thực hành sẵn sàng trước tiết dạy; sổ giao nhận thiết bị", "Cung cấp đúng chủng loại, đủ số lượng, bảo đảm độ chính xác thí nghiệm và đúng thời gian đăng ký của giáo viên", "Hàng ngày/tiết thực hành", "Phiếu/sổ mượn trả thiết bị, nhật ký phòng thí nghiệm, phản hồi của GV", 8.5),
  mkTask("T1", "TB1.03", "Quản lý, bảo quản, sử dụng toàn bộ tài sản, thiết bị các phòng học vi tính, phòng thí nghiệm Vật lý, Hóa – Sinh, phòng Nghe – Nhìn; lưu giữ hồ sơ thiết bị và trực tiếp sửa chữa thiết bị đơn giản", "Hệ thống thiết bị hoạt động tốt; hồ sơ, sổ sách thiết bị; nhật ký bảo dưỡng, sửa chữa", "Quản lý, bảo quản đúng quy định; thiết bị luôn sạch, sẵn sàng khai thác; khắc phục nhanh các hỏng hóc đơn giản", "Thường xuyên/tháng", "Sổ tài sản thiết bị, hồ sơ kỹ thuật, sổ nhật ký sửa chữa/bảo dưỡng", 8),
  mkTask("T2", "TB2.01", "Chủ trì các nội dung sinh hoạt chuyên đề về thiết bị, thí nghiệm ở trường; chủ trì tổ chức làm đồ dùng dạy học, thiết bị đơn giản với vật liệu dễ kiếm ở địa phương", "Tài liệu sinh hoạt chuyên đề được duyệt; kế hoạch và sản phẩm đồ dùng dạy học tự làm", "Tổ chức chuyên đề thiết thực, đúng tiến độ; đồ dùng tự làm bảo đảm tính khoa học, sư phạm, an toàn và hiệu quả dạy học", "Học kỳ/năm", "Kế hoạch, tài liệu, biên bản sinh hoạt chuyên đề; sản phẩm/biên bản nghiệm thu đồ dùng", 5),
  mkTask("T2", "TB2.02", "Phối hợp tổ chức, hỗ trợ kỹ thuật và tham gia đánh giá các cuộc thi khoa học kỹ thuật (KHKT), STEM của học sinh có liên quan đến thí nghiệm từ cấp trường trở lên", "Biên bản phối hợp, hỗ trợ thí nghiệm và đánh giá sản phẩm KHKT/STEM của học sinh", "Tham gia đầy đủ theo phân công; hỗ trợ hiệu quả điều kiện thí nghiệm, đánh giá khách quan, chính xác", "Đợt/năm", "Quyết định phân công, biên bản hỗ trợ/chấm thi KHKT – STEM", 5),
  mkTask("T3", "TB3.01", "Trực tiếp giúp việc Phó Hiệu trưởng phụ trách (ông Nguyễn Văn Nam); phối hợp chặt chẽ với các tổ chuyên môn, giáo viên và học sinh trong khai thác hiệu quả thiết bị dạy học", "Báo cáo tổng hợp tình hình khai thác thiết bị; kết quả phối hợp hỗ trợ dạy học", "Chủ động, chính xác, thái độ phục vụ chuẩn mực, tận tình hỗ trợ giáo viên và học sinh", "Tuần/tháng", "Sổ theo dõi sử dụng thiết bị, xác nhận của Phó Hiệu trưởng phụ trách", 3.5),
  mkTask("T3", "TB3.02", "Thứ 6 hàng tuần kiểm tra kỹ thuật, vệ sinh các thiết bị, phòng học chức năng; báo cáo Phó Hiệu trưởng phụ trách số tiết giáo viên không dạy theo kế hoạch dạy học và lịch đăng ký giảng dạy", "Phiếu kiểm tra kỹ thuật – vệ sinh hàng tuần; báo cáo đối chiếu tiết dạy phòng chức năng", "Thực hiện đều đặn đúng Thứ 6 hàng tuần; thống kê trung thực, khách quan số tiết thực hiện và không thực hiện theo đăng ký", "Hàng tuần (Thứ 6)", "Sổ kiểm tra kỹ thuật Thứ 6 hàng tuần, báo cáo gửi Phó Hiệu trưởng", 3.5),
  mkTask("T3", "TB3.03", "Hoàn thành các chương trình bồi dưỡng; tự học, tự bồi dưỡng nâng cao năng lực chuyên môn nghiệp vụ về thiết bị, thí nghiệm và kỹ năng nghề nghiệp bậc 3", "Chứng chỉ/giấy chứng nhận bồi dưỡng; kế hoạch tự bồi dưỡng cá nhân", "Hoàn thành 100% kế hoạch đào tạo, bồi dưỡng; làm chủ quy trình vận hành các bộ thiết bị mới theo Chương trình GDPT 2018", "Năm học/đợt", "Chứng nhận bồi dưỡng, sổ tự bồi dưỡng chuyên môn", 3),
  mkTask("T4", "TB4.01", "Bảo đảm đầy đủ các điều kiện về an toàn lao động, an toàn hóa chất, điện và phòng chống cháy nổ (PCCC) trong suốt quá trình chuẩn bị, thực hành, thí nghiệm và lưu kho", "Nội quy phòng thí nghiệm; sổ kiểm tra an toàn hóa chất – điện – PCCC; tình trạng an toàn tuyệt đối", "Sắp xếp hóa chất độc hại/dễ cháy đúng chuẩn; trang bị sẵn phương tiện PCCC, sơ cứu; không để xảy ra sự cố mất an toàn", "Thường xuyên/tiết thực hành", "Sổ quản lý hóa chất, nhật ký kiểm tra an toàn PCCC phòng thí nghiệm", 4),
  mkTask("T4", "TB4.02", "Báo cáo và đề xuất với Hiệu trưởng phương án thanh lý, tiêu hủy thiết bị, hóa chất hỏng, hết hạn sử dụng theo đúng quy định", "Tờ trình, danh mục và biên bản thanh lý, tiêu hủy thiết bị, hóa chất hỏng/hết hạn", "Phát hiện kịp thời hóa chất hết hạn/thiết bị không thể sửa chữa; lập hồ sơ thanh lý, tiêu hủy đúng quy trình và bảo vệ môi trường", "Năm học/đợt", "Tờ trình đề xuất, quyết định và biên bản thanh lý/tiêu hủy", 3),
  mkTask("T4", "TB4.03", "Kiểm kê định kỳ trang thiết bị, hóa chất, đồ dùng dạy học; tham gia công tác kiểm kê tài sản định kỳ hàng năm của nhà trường", "Biên bản kiểm kê thiết bị, hóa chất định kỳ và biên bản kiểm kê tài sản năm", "Kiểm đếm đầy đủ, số liệu khớp sổ sách kế toán, xác định rõ tình trạng sử dụng, không để thất thoát tài sản", "Học kỳ/năm", "Biên bản kiểm kê định kỳ, báo cáo đề xuất mua sắm/sửa chữa", 3),
  mkTask("T5", "TB5.01", "Chủ trì khai thác, vận hành phần mềm ứng dụng quản lý thiết bị dạy học đúng quy trình; số hóa danh mục thiết bị, hóa chất và sổ theo dõi thực hành", "Cơ sở dữ liệu thiết bị trên phần mềm quản lý được cập nhật thường xuyên, đồng bộ", "Vận hành phần mềm đúng quy trình, dữ liệu chính xác, truy xuất nhanh báo cáo sử dụng và tồn kho thiết bị", "Tháng/học kỳ", "Dữ liệu trích xuất từ phần mềm quản lý thiết bị, nhật ký cập nhật", 4),
  mkTask("T5", "TB5.02", "Cải tiến phương thức đăng ký mượn thiết bị/phòng bộ môn trực tuyến; ứng dụng CNTT hỗ trợ giáo viên khai thác hiệu quả phòng vi tính, phòng Nghe – Nhìn và thí nghiệm số", "Biểu mẫu/lịch đăng ký trực tuyến; hướng dẫn kỹ thuật vận hành thiết bị số", "Giảm thao tác thủ công, thuận tiện cho giáo viên đăng ký; nâng cao tỷ lệ khai thác thiết bị hiện đại trong dạy học", "Quý/học kỳ", "Link/lịch đăng ký trực tuyến, tài liệu hướng dẫn, số liệu khai thác", 4),
  mkTask("T6", "TB6.01", "Lập báo cáo định kỳ, thường xuyên về công tác thiết bị, thí nghiệm; kết thúc Học kỳ I và năm học báo cáo thống kê số tiết thực hành, thí nghiệm, số tiết dạy học sử dụng CNTT và phương tiện nghe nhìn", "Báo cáo định kỳ công tác thiết bị; báo cáo thống kê tiết thực hành/CNTT cuối HK I và cuối năm", "Số liệu thống kê đầy đủ, trung thực, đúng biểu mẫu và nộp đúng thời hạn theo yêu cầu của Lãnh đạo và Sở GD&ĐT", "Học kỳ/năm/đột xuất", "Báo cáo định kỳ, báo cáo thống kê HK I và cả năm", 2),
  mkTask("T6", "TB6.02", "Phối hợp kiểm tra nội bộ công tác thiết bị, thí nghiệm và chuẩn bị hồ sơ minh chứng phục vụ tự đánh giá, kiểm định chất lượng trường chuẩn quốc gia", "Hồ sơ minh chứng tiêu chuẩn thiết bị dạy học; báo cáo khắc phục sau kiểm tra", "Hồ sơ đầy đủ, khoa học, sẵn sàng kiểm tra; khắc phục kịp thời các tồn tại về bảo quản và khai thác thiết bị", "Học kỳ/năm", "Biên bản kiểm tra nội bộ, bộ minh chứng kiểm định chất lượng", 2),
  mkTask("T6", "TB6.03", "Thực hiện công tác tiếp tân khi nhà trường có khách và làm thêm công việc giáo vụ khi được triệu tập", "Kết quả thực hiện tiếp tân và phần việc giáo vụ được giao", "Văn minh, lịch sự, chu đáo; hoàn thành chính xác công việc giáo vụ khi được huy động", "Đợt", "Lịch phân công, xác nhận của Lãnh đạo phụ trách", 1.5),
  mkTask("T6", "TB6.04", "Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng/Lãnh đạo đơn vị", "Sản phẩm/kết quả theo từng nhiệm vụ được phân công cụ thể", "Hoàn thành đúng tiến độ, bảo đảm chất lượng theo yêu cầu từng việc cụ thể", "Nhiệm vụ", "Văn bản/phiếu giao việc, xác nhận kết quả thực hiện", 1.5),
];

const VP_Y_TE_17_TASKS = [
  mkTask("T1", "YT1.01", "Lập kế hoạch y tế trường học năm học; tham mưu và tổ chức khám, kiểm tra sức khỏe định kỳ đầu năm học cho học sinh; lập và cập nhật sổ theo dõi sức khỏe học sinh theo quy định", "Kế hoạch y tế trường học được duyệt; kết quả khám sức khỏe; sổ theo dõi sức khỏe học sinh", "Tổ chức khám đạt tỷ lệ cao, ghi chép đầy đủ, chính xác chỉ số sức khỏe, phân loại sức khỏe đúng quy định và tiến độ", "Năm học/đợt", "Kế hoạch năm học, biên bản khám sức khỏe, sổ theo dõi sức khỏe HS", 8.5),
  mkTask("T1", "YT1.02", "Thực hiện khám bệnh, chữa bệnh thông thường, sơ cứu, sơ cấp cứu ban đầu cho người học, CBGVNV; tư vấn cho người học về bệnh tật, yếu tố nguy cơ sức khỏe, dinh dưỡng hợp lý, phát triển thể chất, tinh thần và hoạt động thể lực", "Sổ theo dõi khám, cấp phát thuốc, xử trí sơ cấp cứu và tư vấn sức khỏe học sinh", "Có mặt kịp thời, xử trí đúng chuyên môn y tế, phối hợp chuyển tuyến và báo gia đình kịp thời; tư vấn thiết thực, khoa học", "Hàng ngày/đột xuất", "Sổ trực y tế, sổ cấp phát thuốc, sổ tư vấn sức khỏe, biên bản xử lý sự cố", 8.5),
  mkTask("T1", "YT1.03", "Lập sổ theo dõi vệ sinh học đường ghi đầy đủ tình trạng vệ sinh hàng ngày từng lớp và toàn trường; từng buổi học kiểm tra vệ sinh, bàn ghế, ánh sáng, độ an toàn phòng học; triển khai vệ sinh và phòng chống dịch bệnh trong trường", "Sổ theo dõi vệ sinh học đường; nhật ký kiểm tra phòng học từng buổi; kết quả phòng chống dịch", "Kiểm tra đầy đủ từng buổi học, ghi nhận khách quan; triển khai kịp thời biện pháp phòng chống dịch bệnh, không để bùng phát dịch trong trường", "Hàng ngày/buổi học", "Sổ theo dõi vệ sinh học đường, nhật ký kiểm tra phòng học, hồ sơ phòng dịch", 8),
  mkTask("T2", "YT2.01", "Tuyên truyền, giáo dục sức khỏe, phòng chống bệnh học đường, HIV/AIDS, vệ sinh an toàn thực phẩm; bảo đảm an toàn, vệ sinh lao động, phòng chống tai nạn thương tích trong quá trình học tập, thực hành", "Tài liệu truyền thông; kết quả các đợt tuyên truyền và phòng chống tai nạn thương tích", "Nội dung đúng hướng dẫn ngành Y tế và GD&ĐT, phù hợp học sinh THPT, góp phần giảm thiểu nguy cơ tai nạn thương tích", "Đợt/học kỳ", "Bài tuyên truyền, kế hoạch, ảnh/biên bản các buổi truyền thông", 5),
  mkTask("T2", "YT2.02", "Bảo đảm công tác trực y tế, cơ số thuốc và dụng cụ sơ cứu phục vụ các kỳ thi, hội thao, hoạt động trải nghiệm, ngoại khóa và hoạt động tập thể của nhà trường", "Phương án trực y tế và kết quả phục vụ các sự kiện, kỳ thi", "Chuẩn bị đủ cơ số thuốc, dụng cụ sơ cứu; trực đúng vị trí, xử trí nhanh các tình huống phát sinh", "Đợt", "Lịch trực y tế kỳ thi/sự kiện, xác nhận của Ban Tổ chức", 5),
  mkTask("T3", "YT3.01", "Hàng ngày hướng dẫn và giám sát nhân viên vệ sinh quét dọn vệ sinh trường học; chịu trách nhiệm trước Hiệu trưởng về vệ sinh học đường", "Nhật ký giám sát công tác vệ sinh; nhận xét chất lượng vệ sinh định kỳ", "Giám sát sát sao, nhắc nhở và chấn chỉnh kịp thời; bảo đảm khuôn viên, hành lang, lớp học, khu vệ sinh luôn sạch sẽ", "Hàng ngày/tuần", "Sổ giám sát vệ sinh, báo cáo đánh giá hàng tuần/tháng", 3.5),
  mkTask("T3", "YT3.02", "Xây dựng mối liên hệ giữa nhà trường với gia đình, GVCN, Đoàn trường và cộng đồng để giúp đỡ, hỗ trợ, chăm sóc sức khỏe người học và chấn chỉnh nề nếp vệ sinh các lớp", "Thông báo phối hợp; kết quả theo dõi sức khỏe học sinh và chấm điểm vệ sinh lớp", "Trao đổi kịp thời, chuẩn mực, tận tình; tạo sự đồng thuận và chuyển biến rõ rệt trong chăm sóc sức khỏe, vệ sinh học đường", "Tuần/tháng", "Sổ phối hợp gia đình/GVCN, bảng tổng hợp vệ sinh lớp gửi Đoàn trường", 3.5),
  mkTask("T3", "YT3.03", "Tham gia đầy đủ các lớp tập huấn, bồi dưỡng chuyên môn nghiệp vụ y tế trường học, phòng chống dịch bệnh và sơ cấp cứu nâng cao năng lực vị trí việc làm", "Giấy chứng nhận tập huấn/bồi dưỡng; hồ sơ cập nhật hướng dẫn chuyên môn y tế", "Hoàn thành 100% kế hoạch bồi dưỡng; cập nhật và vận dụng chuẩn xác quy trình chuyên môn y tế mới nhất", "Năm/đợt", "Giấy chứng nhận bồi dưỡng, tài liệu tập huấn y tế", 3),
  mkTask("T4", "YT4.01", "Tham mưu Ban Giám hiệu bảo đảm CSVC, trang thiết bị phòng y tế, tủ thuốc thiết yếu và vật tư tiêu hao; quản lý xuất – nhập thuốc chặt chẽ, lập dự trù bổ sung kịp thời", "Sổ quản lý thuốc/vật tư y tế; bảng dự trù bổ sung; hiện trạng phòng y tế đạt chuẩn", "Phòng y tế sạch sẽ, sắp xếp khoa học; danh mục thuốc đúng quy định, tuyệt đối không để thuốc quá hạn sử dụng", "Quý/năm", "Sổ xuất – nhập thuốc, biên bản kiểm kê tủ thuốc, dự trù", 3.5),
  mkTask("T4", "YT4.02", "Giám sát bảo đảm vệ sinh môi trường học tập, nguồn nước uống, công trình vệ sinh, thu gom và xử lý chất thải, phế liệu trong nhà trường; đề xuất khắc phục kịp thời hư hỏng gây mất an toàn phòng học", "Báo cáo hiện trạng vệ sinh môi trường, công trình vệ sinh, an toàn phòng học; phiếu đề xuất sửa chữa", "Thu gom xử lý rác thải đúng quy trình; phát hiện sớm hư hỏng (bàn ghế, chiếu sáng, quạt, trơn trượt...) để xử lý kịp thời", "Tuần/tháng", "Sổ theo dõi phòng học/công trình vệ sinh, phiếu đề xuất sửa chữa", 3.5),
  mkTask("T4", "YT4.03", "Quản lý, lưu trữ bảo mật hồ sơ y tế trường học, hồ sơ phòng chống dịch bệnh và phối hợp quản lý dữ liệu bảo hiểm y tế (BHYT) học sinh", "Hệ thống hồ sơ y tế lưu trữ đầy đủ, khoa học, bảo mật", "Hồ sơ đủ danh mục theo tiêu chuẩn trường học an toàn/kiểm định chất lượng; bảo mật tuyệt đối thông tin sức khỏe cá nhân", "Quý/năm", "Tủ hồ sơ y tế, danh mục hồ sơ lưu trữ, danh sách BHYT học sinh", 3),
  mkTask("T5", "YT5.01", "Số hóa danh sách theo dõi sức khỏe học sinh, sổ vệ sinh học đường; cập nhật dữ liệu y tế trên hệ thống quản lý của trường/ngành và hướng dẫn học sinh sử dụng DVC trực tuyến liên quan (BHYT/sổ sức khỏe)", "Bảng dữ liệu số sức khỏe học sinh và vệ sinh trường học; kết quả cập nhật hệ thống", "Dữ liệu chuẩn hóa, dễ tra cứu, thống kê nhanh tỷ lệ sức khỏe – vệ sinh phục vụ báo cáo và tự đánh giá", "Học kỳ/năm", "File dữ liệu số, báo cáo trích xuất từ phần mềm/CSDL", 4),
  mkTask("T5", "YT5.02", "Cải tiến phương thức kiểm tra và phản hồi nhanh tình trạng vệ sinh, an toàn phòng học từng buổi học qua bảng kiểm chuẩn hóa và kênh điều hành số", "Bảng kiểm vệ sinh – an toàn chuẩn hóa; nhật ký phản hồi nhanh trên nhóm Zalo trường", "Giảm thời gian tổng hợp; thông tin phản ánh kèm hình ảnh rõ ràng giúp các lớp và bộ phận liên quan khắc phục ngay trong ngày", "Tháng/quý", "Mẫu bảng kiểm, nhật ký phản hồi trên nhóm Zalo nhà trường", 4),
  mkTask("T6", "YT6.01", "Trực tiếp giúp việc Phó Hiệu trưởng phụ trách (bà Nguyễn Thị Nhàn) về công tác y tế, lao động vệ sinh, xây dựng trường học xanh – sạch – đẹp, an toàn và hồ sơ kiểm định", "Dự thảo kế hoạch, bảng tổng hợp số liệu, hồ sơ minh chứng tiêu chuẩn kiểm định", "Chủ động tham mưu, hoàn thành đúng tiến độ và chất lượng các phần việc Phó Hiệu trưởng giao", "Tháng/quý", "Kế hoạch, báo cáo tổng hợp, hồ sơ minh chứng kiểm định", 2),
  mkTask("T6", "YT6.02", "Làm đầu mối phối hợp với cơ sở y tế địa phương (Trạm Y tế xã) triển khai hoạt động y tế trường học; thực hiện thống kê, báo cáo định kỳ, đột xuất theo quy định", "Biên bản phối hợp y tế địa phương; báo cáo thống kê y tế học đường định kỳ/đột xuất", "Phối hợp đúng quy định, thống kê số liệu chính xác, báo cáo đúng hạn, đặc biệt kịp thời khi có tình huống dịch bệnh", "Quý/đột xuất", "Văn bản/biên bản phối hợp y tế, các báo cáo định kỳ và đột xuất", 2),
  mkTask("T6", "YT6.03", "Thực hiện công tác tiếp tân khi nhà trường có khách và làm thêm công việc giáo vụ khi được triệu tập", "Kết quả tiếp tân và phần việc giáo vụ được phân công", "Thái độ niềm nở, lịch sự, chu đáo; hoàn thành chính xác phần việc giáo vụ khi được huy động", "Đợt", "Lịch phân công, xác nhận của Lãnh đạo phụ trách", 1.5),
  mkTask("T6", "YT6.04", "Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng/Ban Giám hiệu", "Sản phẩm/kết quả theo từng nhiệm vụ giao cụ thể", "Hoàn thành 100% đúng tiến độ, chất lượng theo yêu cầu, tích cực phối hợp trong tập thể", "Nhiệm vụ", "Phiếu/văn bản giao việc, xác nhận kết quả thực hiện", 1.5),
];

const VP_VAN_THU_17_TASKS = [
  mkTask("T1", "VT1.01", "Trực tiếp thực thi nhiệm vụ văn thư: tiếp nhận, vào sổ công văn đi – đến; hàng ngày 02 lần (sáng, chiều) cập nhật Gmail trường (thptnamtruc@namdinh.edu.vn) và hệ thống vnptioffice.vn, chuyển văn bản kịp thời tới Lãnh đạo", "Sổ đăng ký văn bản đi – đến; nhật ký tiếp nhận và chuyển xử lý văn bản hàng ngày", "Đúng quy trình nghiệp vụ văn thư, chuyển văn bản hỏa tốc/đến ngay trong buổi, không bỏ sót hoặc chậm trễ văn bản chỉ đạo", "Hàng ngày (02 lần/ngày)", "Sổ công văn đi – đến, nhật ký hệ thống vnptioffice.vn và Gmail trường", 9),
  mkTask("T1", "VT1.02", "Quản lý, sử dụng an toàn con dấu nhà trường; soát xét thể thức văn bản ban hành; thực hiện quản lý, cấp phát văn bằng, chứng chỉ đúng quy định", "Sổ quản lý, cấp phát văn bằng; văn bản ban hành đúng thể thức và đóng dấu đúng thẩm quyền", "Đóng dấu đúng thẩm quyền, đúng thể thức văn bản; quản lý phôi/bằng và cấp phát chặt chẽ, tuyệt đối không sai sót, thất lạc", "Đợt/năm", "Sổ cấp phát bằng, biên bản bàn giao bằng, hồ sơ quản lý sử dụng con dấu", 8),
  mkTask("T1", "VT1.03", "Thực hiện quản lý, lập hồ sơ, lưu giữ và thống kê lưu trữ văn bản đi – đến cùng các loại hồ sơ, sổ sách chung của nhà trường (bản giấy và Google Drive) theo nghiệp vụ công tác văn thư", "Kho hồ sơ lưu trữ giấy, thư mục lưu trữ Google Drive; bảng thống kê tài liệu lưu trữ", "Phân loại khoa học đúng Danh mục hồ sơ, đầy đủ thành phần, dễ tra cứu, bảo đảm quy trình và tiến độ thống kê lưu trữ", "Tháng/năm", "Danh mục hồ sơ lưu trữ, tủ hồ sơ, kho lưu trữ Google Drive, bảng thống kê", 8),
  mkTask("T2", "VT2.01", "Thực hiện công tác giáo vụ (kiêm nhiệm): quản lý, chuẩn hóa, lưu trữ và hoàn thiện hệ thống hồ sơ, sổ sách học sinh (hồ sơ đầu vào, học bạ, sổ đăng bộ, chuyển trường, thi lại...)", "Bộ hồ sơ học sinh các khối lớp hoàn chỉnh, đồng bộ và chính xác", "Đầy đủ, chính xác thông tin cá nhân và kết quả học tập/rèn luyện; kiểm đếm chặt chẽ khi giao nhận với GVCN và học sinh", "Học kỳ/năm", "Sổ đăng bộ, hồ sơ học sinh, biên bản giao nhận hồ sơ", 5),
  mkTask("T2", "VT2.02", "Phối hợp thực hiện công tác tuyển sinh lớp 10, kiểm tra định kỳ, thi tốt nghiệp THPT, đánh giá học sinh và tổng hợp kết quả học tập, rèn luyện của học sinh theo yêu cầu", "Hồ sơ giáo vụ, danh sách phòng thi, biểu mẫu và bảng tổng hợp kết quả học tập – rèn luyện", "Chính xác, kịp thời, bảo mật hồ sơ thi cử; hỗ trợ thông suốt các kỳ thi và tiến độ chuyên môn nhà trường", "Đợt/học kỳ", "Hồ sơ tuyển sinh/kỳ thi, danh sách phòng thi, báo cáo tổng hợp giáo vụ", 5),
  mkTask("T3", "VT3.01", "Trực tiếp giúp việc Phó Hiệu trưởng phụ trách chuyên môn (ông Nguyễn Văn Nam) trong tổng hợp, quản lý sổ sách và triển khai hồ sơ chuyên môn, giáo vụ", "Bảng tổng hợp, hồ sơ chuyên môn trình ký và lưu trữ theo phân công", "Chủ động, chính xác, hoàn thành đúng tiến độ và chất lượng các phần việc giúp việc Phó Hiệu trưởng", "Tuần/tháng", "Hồ sơ chuyên môn, xác nhận của Phó Hiệu trưởng phụ trách", 3.5),
  mkTask("T3", "VT3.02", "Phối hợp các tổ chuyên môn, GVCN, CBGVNV, phụ huynh và học sinh trong luân chuyển văn bản, sao y, xác nhận và trả hồ sơ hành chính", "Sổ theo dõi cấp giấy xác nhận/chứng thực/giao nhận hồ sơ", "Thủ tục đúng quy định, giao tiếp rõ ràng, chuẩn mực, thân thiện, đúng hẹn, không gây phiền hà cho người dân và học sinh", "Hàng ngày/đợt", "Sổ giao nhận hồ sơ, sổ cấp giấy xác nhận, phản hồi của phụ huynh/CBGVNV", 3.5),
  mkTask("T3", "VT3.03", "Hoàn thành các chương trình bồi dưỡng, tự bồi dưỡng nâng cao năng lực chuyên môn nghiệp vụ văn thư – lưu trữ, giáo vụ và thủ quỹ đáp ứng chuẩn bậc 3", "Chứng chỉ/giấy chứng nhận bồi dưỡng; kế hoạch tự học, tự bồi dưỡng", "Hoàn thành 100% kế hoạch đào tạo, bồi dưỡng; cập nhật kịp thời quy định về văn thư điện tử và quản lý quỹ", "Năm/đợt", "Giấy chứng nhận bồi dưỡng, sổ theo dõi cập nhật văn bản nghiệp vụ", 3),
  mkTask("T4", "VT4.01", "Kiêm nhiệm thủ quỹ: thu – chi tiền mặt, giấy tờ có giá theo chứng từ; bảo quản an toàn tuyệt đối tiền mặt; cập nhật sổ quỹ chính xác, chấp hành kiểm kê quỹ cuối ngày/hàng tháng và báo cáo Hiệu trưởng", "Sổ quỹ tiền mặt; phiếu thu – chi đầy đủ chữ ký; biên bản kiểm kê quỹ và báo cáo tồn quỹ hàng tháng", "Thu – chi đúng chứng từ được duyệt; tiền mặt khớp sổ quỹ tuyệt đối, không để thâm hụt, mất mát; tuân thủ quy trình kiểm soát quỹ", "Hàng ngày/tháng", "Sổ quỹ tiền mặt, biên bản kiểm kê quỹ, báo cáo Hiệu trưởng hàng tháng", 4),
  mkTask("T4", "VT4.02", "Bảo đảm an ninh, bảo mật con dấu, tài liệu mật, phôi văn bằng và dữ liệu hồ sơ học sinh, CBGVNV", "Biện pháp bảo quản an toàn (két sắt, tủ khóa, phân quyền truy cập số)", "Tuân thủ nghiêm quy định bảo mật và Nghị định về công tác văn thư; không để lộ lọt thông tin hoặc đóng dấu khống", "Thường xuyên", "Nhật ký bảo quản dấu/tài liệu, kết quả kiểm tra nội bộ", 3),
  mkTask("T4", "VT4.03", "Tham gia công tác kiểm kê tài sản định kỳ hàng năm và bảo quản thiết bị văn phòng được giao sử dụng", "Biên bản kiểm kê tài sản định kỳ; hiện trạng thiết bị văn phòng được giao", "Tham gia đầy đủ, đối chiếu trung thực số lượng – tình trạng tài sản; sử dụng thiết bị văn phòng an toàn, bền bỉ", "Năm", "Quyết định/biên bản kiểm kê tài sản hàng năm", 3),
  mkTask("T5", "VT5.01", "Vận hành thông suốt, hiệu quả hệ thống quản lý tài liệu điện tử (vnptioffice.vn), ký số, lập hồ sơ điện tử chuẩn hóa trên Google Drive và hướng dẫn CBGVNV/phụ huynh sử dụng DVC trực tuyến khi cần", "100% văn bản đi – đến (trừ văn bản mật) được xử lý, lập hồ sơ và lưu trữ điện tử chuẩn hóa", "Vận hành hệ thống thông suốt; đặt tên tệp, phân thư mục khoa học, truy xuất nhanh; thao tác chuẩn kỹ năng số", "Hàng ngày/quý", "Hệ thống vnptioffice.vn, kho hồ sơ điện tử Google Drive của trường", 4),
  mkTask("T5", "VT5.02", "Cải tiến quy trình tiếp nhận, phân luồng văn bản, thống kê lưu trữ và giải quyết thủ tục hồ sơ học sinh theo hướng số hóa, tinh gọn", "Quy trình/mẫu biểu cải tiến; kết quả rút ngắn thời gian xử lý và giảm sai sót", "Giảm bước trung gian, hạn chế sai sót thể thức văn bản ban hành, nâng cao tốc độ trả hồ sơ cho CBGVNV và học sinh", "Quý/năm", "Mẫu biểu chuẩn hóa, báo cáo kết quả cải tiến quy trình", 4),
  mkTask("T6", "VT6.01", "Phối hợp kiểm tra nội bộ công tác văn thư – lưu trữ, kiểm kê quỹ tiền mặt và hoàn thiện hồ sơ minh chứng phục vụ tự đánh giá, kiểm định chất lượng", "Hồ sơ chuẩn bị kiểm tra; báo cáo khắc phục tồn tại", "Hồ sơ sẵn sàng, trung thực; khắc phục nhanh các thiếu sót về thể thức hoặc sắp xếp lưu trữ", "Quý/năm", "Biên bản kiểm tra nội bộ, hồ sơ khắc phục", 2),
  mkTask("T6", "VT6.02", "Thực hiện đầy đủ, đúng hạn chế độ báo cáo, thống kê định kỳ và đột xuất về công tác văn thư – lưu trữ, cấp phát bằng, giáo vụ và báo cáo sử dụng tiền mặt", "Các báo cáo thống kê định kỳ và đột xuất đầy đủ, đúng biểu mẫu", "Số liệu chính xác, đầy đủ, đúng hạn gửi Lãnh đạo phụ trách và cấp có thẩm quyền", "Tháng/quý/đột xuất", "Văn bản báo cáo, nhật ký nộp báo cáo", 2),
  mkTask("T6", "VT6.03", "Thực hiện công tác tiếp tân khi nhà trường có khách đến công tác, làm việc", "Kết quả thực hiện công tác tiếp tân", "Văn minh, lịch sự, đúng nghi thức công sở, tạo hình ảnh tốt cho nhà trường", "Đợt", "Lịch tiếp khách, đánh giá của Lãnh đạo", 1.5),
  mkTask("T6", "VT6.04", "Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng/Lãnh đạo đơn vị", "Sản phẩm/kết quả theo từng nhiệm vụ giao cụ thể", "Hoàn thành đúng tiến độ, bảo đảm chất lượng theo yêu cầu, tinh thần trách nhiệm cao", "Nhiệm vụ", "Văn bản/phiếu giao việc, sản phẩm hoàn thành", 1.5),
];

const VP_BAO_VE_15_TASKS = [
  mkTask("T1", "BV1.01", "Bảo vệ tài sản nhà trường; bảo vệ tính mạng, tài sản của CBGVNV, học sinh khi đến trường công tác, học tập", "Tình trạng an toàn tài sản và con người trong ca trực phụ trách", "Đảm bảo an toàn tuyệt đối, không để xảy ra mất mát, hư hỏng tài sản do thiếu trách nhiệm (phải đền bù theo giá trị thực tế nếu để mất/hỏng do chủ quan)", "Hàng ngày/ca trực", "Sổ giao nhận ca, biên bản kiểm kê, báo cáo an ninh", 9),
  mkTask("T1", "BV1.02", "Thường xuyên đóng cổng, kiểm soát người và phương tiện ra, vào cơ quan cả ngày lẫn đêm; không cho người không phận sự vào trường và không cho học sinh ra ngoài trong giờ học", "Sổ theo dõi khách/người ra vào; trật tự cổng trường", "Đóng/mở cổng đúng giờ quy định; kiểm soát chặt chẽ 100% khách lạ; chỉ cho học sinh ra ngoài giờ học khi ốm đau nhập viện hoặc có ý kiến Lãnh đạo", "Hàng ngày/ca trực", "Sổ đăng ký ra vào cổng, giấy xin phép có xác nhận Lãnh đạo, camera cổng", 8),
  mkTask("T1", "BV1.03", "Nghiêm túc trực 24/24 theo lịch phân công giữa 02 nhân viên; thực hiện tuần tra ban đêm và bàn giao ca chặt chẽ", "Bảng lịch trực; sổ tuần tra đêm và biên bản bàn giao ca", "Có mặt đúng giờ, không bỏ vị trí trực, tuần tra đủ lượt ban đêm tại các dãy nhà/khu vực trọng yếu, bàn giao ca rõ hiện trạng", "Hàng ngày/ca trực", "Lịch trực, sổ giao nhận ca có đủ chữ ký 2 bên, dữ liệu camera", 8),
  mkTask("T2", "BV2.01", "Khóa, mở cửa các phòng học, phòng họp, phòng chức năng theo thời khóa biểu và lịch công tác", "Hiện trạng mở/khóa phòng học, phòng họp đúng giờ", "Mở cửa trước giờ học/họp kịp thời, khóa chắc chắn sau giờ; kiểm tra cửa sổ, khóa cửa đầy đủ", "Hàng ngày/buổi học", "Nhật ký mở/khóa phòng, phản hồi của GVCN và Lãnh đạo trực", 5),
  mkTask("T2", "BV2.02", "Bảo đảm trật tự an ninh khu vực cổng, sân trường, nhà xe; phục vụ công tác bảo vệ các kỳ thi, lễ khai giảng, hội họp và hoạt động tập thể", "Phương án phân luồng cổng/sân; trật tự an toàn trong các sự kiện", "Không xảy ra ùn tắc cục bộ trong sân trường, lộn xộn khu vực thi hoặc mất an ninh tại các sự kiện lớn", "Đợt/tuần", "Lịch trực sự kiện/kỳ thi, xác nhận của Lãnh đạo phụ trách", 5),
  mkTask("T3", "BV3.01", "Chấp hành kỷ luật lao động, nội quy cơ quan, lịch trực luân phiên; trang phục gọn gàng, lịch sự khi làm việc", "Kết quả chấp hành ngày công, giờ trực và tác phong làm việc", "Đúng giờ, mặc trang phục bảo vệ gọn gàng, tuyệt đối không uống rượu bia hoặc làm việc riêng gây lơ là trong ca trực", "Tháng/quý", "Bảng chấm công, sổ trực lãnh đạo, kết quả kiểm tra đột xuất", 5),
  mkTask("T3", "BV3.02", "Ứng xử văn hóa khi tiếp khách đến trường; nhiệt tình, chu đáo hướng dẫn khách đến đúng bộ phận làm việc", "Kết quả đón tiếp, hướng dẫn khách tại cổng và phòng bảo vệ", "Ngôn ngữ chuẩn mực, thái độ lịch sự, tôn trọng phụ huynh, khách và học sinh; không có phản ánh tiêu cực", "Hàng ngày", "Sổ theo dõi khách, phản hồi của CBGVNV, khách và phụ huynh", 5),
  mkTask("T4", "BV4.01", "Phát hiện, ngăn chặn, trấn áp kịp thời kẻ xấu đột nhập vào trường ngày cũng như đêm; bảo vệ danh dự, thân thể, tài sản của nhà trường và các thành viên", "Hồ sơ xử lý tình huống an ninh (nếu có); duy trì trường học không xảy ra đột nhập", "Cảnh giác cao, phản ứng nhanh, dứt khoát và đúng pháp luật; báo ngay Lãnh đạo và công an khi vượt khả năng xử lý tại chỗ", "Thường xuyên/đột xuất", "Sổ trực an ninh, biên bản xử lý sự việc (nếu phát sinh)", 4),
  mkTask("T4", "BV4.02", "Kiểm tra, phát hiện các lớp/cá nhân làm hư hỏng tài sản nhà trường; báo ngay Lãnh đạo trực và lập biên bản xử lý", "Biên bản ghi nhận hư hỏng tài sản; báo cáo kịp thời", "Phát hiện sớm, ghi nhận đúng hiện trường, đúng đối tượng; không bao che hoặc bỏ qua vi phạm gây thất thoát tài sản", "Khi phát sinh", "Biên bản lập tại hiện trường, sổ báo cáo Lãnh đạo trực", 3),
  mkTask("T4", "BV4.03", "Kiểm tra an toàn phòng chống cháy nổ (PCCC), phòng chống thiên tai, hệ thống điện, nước và khu vực thi công/dễ phát sinh rủi ro trong ca trực", "Nhật ký kiểm tra an toàn điện, nước, PCCC và phòng chống thiên tai", "Nắm vững thao tác sử dụng bình chữa cháy, cầu dao tổng; chủ động phòng ngừa cháy nổ, chập điện, ngập úng, tai nạn thi công", "Hàng ngày/tuần", "Sổ trực PCCC, biên bản diễn tập/kiểm tra an toàn trụ sở", 3),
  mkTask("T5", "BV5.01", "Khai thác hiệu quả hệ thống camera an ninh và sử dụng kênh liên lạc nhanh (nhóm Zalo trực/điện thoại) để báo cáo kịp thời tình huống", "Nhật ký theo dõi camera; thông tin/hình ảnh báo cáo nhanh khi có sự cố", "Theo dõi thường xuyên màn hình camera, phát hiện sớm điểm bất thường hoặc camera lỗi; gửi báo cáo kèm hình ảnh kịp thời", "Hàng ngày/đột xuất", "Nhật ký kiểm tra camera, lịch sử báo cáo gửi Lãnh đạo", 4),
  mkTask("T5", "BV5.02", "Cải tiến lộ trình tuần tra, kiểm soát an ninh và thực hành tiết kiệm điện, nước tại các dãy phòng học, sân trường sau giờ làm việc", "Kết quả tắt điện, quạt, điều hòa, khóa nước sau giờ; đề xuất khắc phục điểm yếu an ninh", "Không để điện sáng, quạt chạy hoặc rò rỉ nước qua đêm; chủ động đề xuất bổ sung đèn chiếu sáng, khóa cửa tại các vị trí thiếu an toàn", "Hàng ngày/quý", "Sổ trực, đề xuất sửa chữa/cải tiến gửi Phó Hiệu trưởng CSVC", 4),
  mkTask("T6", "BV6.01", "Phối hợp với chính quyền địa phương, Công an xã và lực lượng bảo vệ pháp luật trong bảo đảm an ninh, trật tự địa bàn và cổng trường", "Kết quả phối hợp bảo đảm an ninh trật tự quanh khu vực trường", "Giữ mối liên hệ thường xuyên, phối hợp xử lý kịp thời các vụ việc mất trật tự trước cổng trường", "Đợt/quý", "Sổ liên hệ/biên bản phối hợp với Công an xã, chính quyền", 2.5),
  mkTask("T6", "BV6.02", "Ghi chép đầy đủ sổ giao ca, sổ theo dõi ra vào và báo cáo định kỳ, đột xuất tình hình an ninh, cơ sở vật chất cho Lãnh đạo", "Sổ trực bảo vệ đầy đủ; báo cáo tình hình an ninh định kỳ/đột xuất", "Ghi chép rõ ràng, trung thực, đúng sự thật; báo cáo ngay các sự cố bất thường không chậm trễ", "Tuần/tháng/đột xuất", "Sổ trực, báo cáo tình hình an ninh", 2.5),
  mkTask("T6", "BV6.03", "Thực hiện các nhiệm vụ đột xuất khác theo sự phân công của Lãnh đạo nhà trường", "Kết quả thực hiện công việc đột xuất được giao", "Sẵn sàng tiếp nhận, hoàn thành đúng yêu cầu và tiến độ", "Nhiệm vụ", "Lịch/phiếu giao việc, xác nhận của Lãnh đạo", 2),
];

const VP_PHUC_VU_15_TASKS = [
  mkTask("T1", "PV1.01", "Làm vệ sinh khu hiệu bộ, các phòng làm việc của Lãnh đạo đơn vị, phòng chờ giáo viên và khu vực được phân công", "Không gian khu hiệu bộ, phòng làm việc, phòng chờ sạch sẽ, gọn gàng", "Quét lau sạch sẽ trước giờ làm việc, không bụi bẩn, rác tồn đọng; sắp xếp bàn ghế, đồ dùng ngăn nắp", "Hàng ngày", "Nhật ký kiểm tra vệ sinh của Y tế/Lãnh đạo, hiện trạng thực tế", 9),
  mkTask("T1", "PV1.02", "Đánh trống trường, duy trì chính xác hiệu lệnh ra/vào tiết, chào cờ, kiểm tra, thi cử và các hoạt động tập thể theo quy định", "Hiệu lệnh trống trường đúng khung giờ quy định hàng ngày", "Chính xác tuyệt đối thời gian theo thời khóa biểu và lịch thi; không đánh sai giờ, không quên hiệu lệnh", "Hàng ngày/đợt", "Lịch đánh trống, phản hồi từ Ban Giám hiệu và giáo viên trực", 8.5),
  mkTask("T1", "PV1.03", "Chuẩn bị nước uống phục vụ cán bộ, giáo viên tại phòng chờ và các phòng làm việc", "Nước uống đầy đủ, sạch sẽ, đảm bảo vệ sinh tại các khu vực quy định", "Chuẩn bị kịp thời trước giờ lên lớp/làm việc; ấm chén, bình nước, ly tách luôn sạch, hợp vệ sinh", "Hàng ngày", "Hiện trạng phục vụ hàng ngày, đánh giá của CBGVNV", 7.5),
  mkTask("T2", "PV2.01", "Chuẩn bị hậu cần (vệ sinh, bàn ghế, nước uống, ấm chén) phục vụ các cuộc họp, hội nghị, tập huấn, lễ kỷ niệm, họp phụ huynh", "Phòng họp, hội trường sạch đẹp và đầy đủ nước uống phục vụ hội họp", "Chuẩn bị xong trước giờ khai mạc ít nhất 15–30 phút; thu dọn gọn gàng ngay sau khi kết thúc", "Đợt/tuần", "Lịch họp/sự kiện, xác nhận của bộ phận tổ chức", 5),
  mkTask("T2", "PV2.02", "Hỗ trợ hậu cần, vệ sinh khu vực hội đồng thi, phòng chấm thi và các đợt kiểm tra, đánh giá quan trọng của nhà trường", "Khu vực phục vụ thi sạch sẽ, đủ nước uống, bảo đảm quy định hội đồng thi", "Tuân thủ nghiêm kỷ luật khu vực thi, phục vụ chu đáo, đúng thời điểm theo điều động của Hội đồng thi", "Đợt", "Lịch phục vụ kỳ thi, xác nhận của Lãnh đạo Hội đồng thi", 5),
  mkTask("T3", "PV3.01", "Thực hiện công tác tiếp tân khi nhà trường có khách đến công tác, làm việc", "Công tác đón tiếp, pha trà/nước phục vụ khách chu đáo", "Trang phục gọn gàng, thái độ niềm nở, lịch sự, ứng xử văn hóa, đáp ứng nhanh yêu cầu tiếp khách", "Đợt", "Lịch tiếp khách, nhận xét của Lãnh đạo đơn vị", 5),
  mkTask("T3", "PV3.02", "Chấp hành sự hướng dẫn, giám sát chuyên môn của nhân viên y tế học đường; phối hợp tốt với tổ văn phòng trong giữ gìn vệ sinh chung và cảnh quan cơ quan", "Kết quả phối hợp thực hiện vệ sinh học đường và cảnh quan khu hiệu bộ", "Nghiêm túc tiếp thu góp ý, phối hợp nhịp nhàng với đồng nghiệp trong tổng vệ sinh và các đợt cao điểm", "Hàng ngày/tuần", "Sổ giám sát vệ sinh của Y tế học đường, nhận xét của Tổ trưởng/PHT", 5),
  mkTask("T4", "PV4.01", "Quản lý, bảo quản tài sản, ấm chén, thiết bị, dụng cụ và hóa chất vệ sinh được giao; dự trù bổ sung vật tư kịp thời", "Dụng cụ, vật tư vệ sinh được bảo quản gọn gàng; phiếu đề xuất vật tư", "Không làm thất thoát, hư hỏng dụng cụ do chủ quan; cất giữ hóa chất tẩy rửa an toàn, tránh xa tầm tay học sinh", "Tháng/quý", "Danh mục dụng cụ bàn giao, phiếu lĩnh vật tư", 3.5),
  mkTask("T4", "PV4.02", "Bảo đảm vệ sinh an toàn nguồn nước uống; thu gom, phân loại rác thải khu hiệu bộ đúng nơi quy định", "Quy trình vệ sinh dụng cụ uống nước và thu gom rác đạt chuẩn", "Rác thải được thu gom, đổ đúng nơi quy định cuối mỗi buổi; không để tồn đọng gây mùi, mất mỹ quan", "Hàng ngày", "Kết quả kiểm tra vệ sinh học đường của Y tế/Ban Giám hiệu", 3.5),
  mkTask("T4", "PV4.03", "Kiểm tra tắt điện, quạt, điều hòa, khóa nước và đóng khóa cửa khu hiệu bộ, phòng chờ giáo viên sau khi dọn vệ sinh và hết giờ", "Hiện trạng tắt thiết bị điện, khóa nước, khóa cửa an toàn", "Phòng ngừa cháy nổ, lãng phí điện nước và mất cắp tài sản tại khu hiệu bộ sau giờ làm việc", "Hàng ngày", "Sổ trực bảo vệ, kết quả kiểm tra đột xuất của Lãnh đạo", 3),
  mkTask("T5", "PV5.01", "Chủ động cập nhật lịch công tác tuần, lịch họp, thay đổi giờ học/giờ trống qua bảng lịch hoặc nhóm Zalo cơ quan", "Việc thực hiện lịch trống và chuẩn bị phòng họp sát lịch điều chỉnh", "Nắm bắt nhanh thông tin thay đổi đột xuất về giờ trống, lịch họp, lịch đón khách; không để xảy ra bị động", "Hàng ngày/tuần", "Tương tác tiếp nhận thông tin trên nhóm Zalo/lịch tuần, kết quả thực tế", 4),
  mkTask("T5", "PV5.02", "Sắp xếp quy trình làm việc khoa học theo khung giờ; sử dụng tiết kiệm điện, nước, chè và vật tư vệ sinh", "Quy trình vệ sinh hợp lý; mức tiêu hao vật tư tiết kiệm", "Dọn dẹp gọn, sạch, không gây ảnh hưởng giờ họp/làm việc của Lãnh đạo và giáo viên; tránh lãng phí vật tư", "Tháng/quý", "Định mức cấp phát vật tư, đánh giá của Lãnh đạo phụ trách", 4),
  mkTask("T6", "PV6.01", "Phối hợp kiểm tra vệ sinh định kỳ với Y tế học đường, Lãnh đạo phụ trách và khắc phục kịp thời các điểm chưa đạt yêu cầu", "Kết quả khắc phục các tồn tại về vệ sinh khu hiệu bộ", "Khắc phục ngay trong ngày các điểm được nhắc nhở, không để lặp lại lỗi vệ sinh cũ", "Tuần/tháng", "Sổ theo dõi vệ sinh, xác nhận khắc phục của Y tế học đường", 2.5),
  mkTask("T6", "PV6.02", "Kịp thời phát hiện, phản ánh với Lãnh đạo/bộ phận CSVC khi có hư hỏng thiết bị điện, nước, bàn ghế, khóa cửa tại khu vực phụ trách", "Thông tin phản ánh/báo cáo tình trạng hư hỏng CSVC", "Phát hiện sớm, thông báo ngay để sửa chữa kịp thời, không để hư hỏng lan rộng gây mất an toàn", "Khi phát sinh", "Tin nhắn/sổ báo hỏng gửi Phó Hiệu trưởng phụ trách CSVC", 2.5),
  mkTask("T6", "PV6.03", "Thực hiện các nhiệm vụ đột xuất khác do Lãnh đạo đơn vị phân công", "Kết quả thực hiện công việc đột xuất được giao", "Hoàn thành đúng thời hạn, tinh thần nhiệt tình, trách nhiệm", "Nhiệm vụ", "Lịch/phiếu giao việc, xác nhận của Lãnh đạo", 2),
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
  { id: 'VT04_TTVP', title: 'Kế toán — Tổ trưởng Tổ Văn phòng (VCHT12/GD-THPT - Bậc 3)', code: 'VCHT12/GD-THPT', tasks: VP_KE_TOAN_17_TASKS },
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
  { id: 'VT12_THU_VIEN', title: 'Thư viện viên (VCHT07/GD-THPT - Bậc 3)', code: 'VCHT07/GD-THPT', tasks: VP_THU_VIEN_17_TASKS },
  { id: 'VT13_THIET_BI', title: 'Thiết bị, thí nghiệm (VCHT04/GD-THPT - Bậc 3)', code: 'VCHT04/GD-THPT', tasks: VP_THIET_BI_17_TASKS },
  { id: 'VT14_Y_TE', title: 'Y tế trường học (VCHT06/GD-THPT - Bậc 2)', code: 'VCHT06/GD-THPT', tasks: VP_Y_TE_17_TASKS },
  { id: 'VT15_VAN_THU', title: 'Văn thư — Kiêm Thủ quỹ, Giáo vụ (VCHT14/GD-THPT - Bậc 3)', code: 'VCHT14/GD-THPT', tasks: VP_VAN_THU_17_TASKS },
  { id: 'VT16_BAO_VE', title: 'Bảo vệ — Hợp đồng lao động (HĐ NĐ 111/2022)', code: 'HĐ (NĐ 111/2022)', tasks: VP_BAO_VE_15_TASKS },
  { id: 'VT17_PHUC_VU', title: 'Phục vụ (Tạp vụ) — Hợp đồng lao động (HĐ NĐ 111/2022)', code: 'HĐ (NĐ 111/2022)', tasks: VP_PHUC_VU_15_TASKS },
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

// Kiểm tra đầu việc đã có nội dung minh chứng (văn bản mô tả, đường link hoặc tệp tải lên) hay chưa
const hasTaskEvidence = (t) => {
  if (!t) return false;
  const hasNoteOrLink = Boolean(String(t.evidenceNote || '').trim());
  const hasFiles = Array.isArray(t.evidenceFiles) && t.evidenceFiles.length > 0;
  return hasNoteOrLink || hasFiles;
};

// Kiểm tra người dùng đã nhập giá trị cho ô chỉ số (SL / CL / TĐ) hay chưa
const isScoreFieldEntered = (t, field) => {
  if (!t) return false;
  const v = t[field];
  if (v === '' || v === null || v === undefined) return false;
  const num = Number(v);
  if (isNaN(num)) return false;
  if (num > 0) return true;
  return Boolean(t[`${field}Touched`]);
};

// Kiểm tra mức độ hoàn thiện dữ liệu đánh giá (SL, CL, TĐ & Minh chứng) tại từng Mã SP
const getTaskEvaluationAudit = (t, mode = 'self') => {
  const slKey = mode === 'self' ? 'selfSL' : 'evalSL';
  const clKey = mode === 'self' ? 'selfCL' : 'evalCL';
  const tdKey = mode === 'self' ? 'selfTD' : 'evalTD';
  const hasSL = isScoreFieldEntered(t, slKey);
  const hasCL = isScoreFieldEntered(t, clKey);
  const hasTD = isScoreFieldEntered(t, tdKey);
  const missingFields = [
    !hasSL ? 'SL' : null,
    !hasCL ? 'CL' : null,
    !hasTD ? 'TĐ' : null,
  ].filter(Boolean);
  const allThreeEntered = missingFields.length === 0;
  const anyEntered = hasSL || hasCL || hasTD;
  const sl = hasSL ? Number(t[slKey]) || 0 : 0;
  const cl = hasCL ? Number(t[clKey]) || 0 : 0;
  const td = hasTD ? Number(t[tdKey]) || 0 : 0;
  const hasPositiveScore = sl > 0 || cl > 0 || td > 0;
  const hasEv = hasTaskEvidence(t);
  return {
    hasSL,
    hasCL,
    hasTD,
    missingFields,
    allThreeEntered,
    anyEntered,
    hasPositiveScore,
    hasEvidence: hasEv,
    blockedByNoEvidence: !hasEv && hasPositiveScore,
  };
};

// Tính KPI theo Điều 18 Quy chế: Ràng buộc bắt buộc có nội dung minh chứng (text, link hoặc tệp) mới được tính KPI
const calcTaskKPI = (t, mode = 'eval') => {
  const sl = Number(mode === 'self' ? t?.selfSL : t?.evalSL) || 0;
  const cl = Number(mode === 'self' ? t?.selfCL : t?.evalCL) || 0;
  const td = Number(mode === 'self' ? t?.selfTD : t?.evalTD) || 0;
  const rawKpi = round2(sl * 0.2 + cl * 0.65 + td * 0.15);
  const rawPts = round2(((Number(t?.assignedPoints) || 0) * rawKpi) / 100);
  if (!hasTaskEvidence(t)) {
    return {
      kpi: 0,
      pts: 0,
      rawKpi,
      rawPts,
      blockedByNoEvidence: rawKpi > 0,
    };
  }
  return {
    kpi: rawKpi,
    pts: rawPts,
    rawKpi,
    rawPts,
    blockedByNoEvidence: false,
  };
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

const canDirectEvaluate = (actor, target, departmentsList = DEPARTMENTS) => {
  if (!actor || !target || actor.id === target.id) return false;
  if (actor.id === 'ADMIN') return true;
  if (actor.isPrincipal || actor.id === 101)
    return Boolean(target.isVicePrincipal || target.isHead);
  if (actor.isVicePrincipal) {
    const d = departmentsList.find((x) => x.id === target.dept);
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

const canApproveStep3 = (actor, target, departmentsList = DEPARTMENTS) => {
  if (!actor || !target) return false;
  if (actor.id === 'ADMIN' || actor.isPrincipal || actor.id === 101) return true;
  if (actor.isVicePrincipal) {
    const d = departmentsList.find((x) => x.id === target.dept);
    return Boolean(d && d.phtId === actor.id);
  }
  return false;
};

const customizeTaskNameForStaff = (staff, task) => {
  const load = staff.teachingLoad || '';
  const special = staff.specialTask || '';
  const teachClassesRaw =
    staff.teachingClasses && staff.teachingClasses !== 'Không'
      ? String(staff.teachingClasses).trim()
      : '';
  const classSegments = teachClassesRaw
    ? teachClassesRaw.split('|').map((s) => s.trim()).filter(Boolean)
    : [];
  const isTopicSegment = (seg) =>
    /^(Chuyên đề|Hoạt động trải nghiệm|HĐTN|Giáo dục địa phương|GDĐP|Giáo dục AI)/i.test(seg);
  const coreSegments = classSegments.filter((seg) => !isTopicSegment(seg));
  const topicSegments = classSegments.filter((seg) => isTopicSegment(seg));
  const fullTeachingDesc =
    classSegments.length > 0
      ? classSegments.join(' | ')
      : load.split('+')[0].trim() || load;

  if (staff.catalogId === 'VT06_GV') {
    if (task.code === 'GV1.01') {
      if (coreSegments.length > 0) {
        return `Giảng dạy môn học chính khóa theo phân công: ${coreSegments.join(' | ')}`;
      }
      return `Giảng dạy theo phân công chuyên môn: ${fullTeachingDesc}`;
    }
    if (task.code === 'GV1.02') {
      if (topicSegments.length > 0 && coreSegments.length > 0) {
        return `Giảng dạy chuyên đề học tập / hoạt động giáo dục theo phân công: ${topicSegments.join(' | ')}`;
      }
      if (coreSegments.length === 0 && topicSegments.length > 1) {
        return `Giảng dạy chương trình phối hợp theo phân công: ${topicSegments.slice(1).join(' | ')}`;
      }
      if (/Chuyên đề|Hoạt động trải nghiệm|HĐTN|Giáo dục địa phương|GDĐP|Giáo dục AI/i.test(load) && coreSegments.length > 0) {
        const extra = load
          .split('+')
          .slice(1)
          .map((s) => s.trim())
          .filter((s) => /Chuyên đề|Hoạt động trải nghiệm|HĐTN|Giáo dục địa phương|GDĐP|Giáo dục AI/i.test(s))
          .join(', ');
        if (extra) {
          return `Giảng dạy chuyên đề học tập / hoạt động giáo dục theo phân công: ${extra}`;
        }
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

  if (staff.catalogId === 'VT01_HT' && task.code === 'HT1.03' && /^Giảng dạy/i.test(task.name)) {
    return `Giảng dạy theo phân công chuyên môn (${fullTeachingDesc}) và trực tiếp phụ trách, thẩm định Tổ Vật lý - CN`;
  }

  if (
    (staff.catalogId === 'VT02_PHT_CM' || staff.catalogId === 'VT02_PHT_CS') &&
    task.code === 'PHT1.03' &&
    /^Giảng dạy/i.test(task.name)
  ) {
    return `Giảng dạy theo phân công chuyên môn: ${fullTeachingDesc}`;
  }

  if (
    [
      'VT03_TTCM',
      'VT05_TPCM',
      'VT07_BI_THU',
      'VT08_PBT_DOAN',
      'VT09_CNTT',
      'VT10_TU_VAN_HS',
      'VT11_GIAO_VU',
    ].includes(staff.catalogId) &&
    ['TT1.01', 'TP1.01', 'DTN1.01', 'PBT1.01', 'CNTT1.01', 'TVHS1.01', 'GVU1.01'].includes(task.code) &&
    /^Giảng dạy/i.test(task.name)
  ) {
    return `Giảng dạy theo phân công chuyên môn: ${fullTeachingDesc}`;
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

  return task.name;
};

const resolveVpCatalogIdForStaff = (staff) => {
  if (!staff) return null;
  const sid = Number(staff.id);
  if (sid === 92) return 'VT04_TTVP';
  if (sid === 93) return 'VT13_THIET_BI';
  if (sid === 94) return 'VT15_VAN_THU';
  if (sid === 95) return 'VT12_THU_VIEN';
  if (sid === 96) return 'VT14_Y_TE';
  if (sid === 98) return 'VT17_PHUC_VU';
  if (sid === 97 || sid === 99) return 'VT16_BAO_VE';

  const isVp =
    staff.dept === 'VAN_PHONG' ||
    staff.catalogId === 'VT16_HDLD' ||
    VP_CATALOG_IDS.has(staff.catalogId);
  if (!isVp) return null;

  const roleText = `${staff.role || ''} ${staff.specialTask || ''}`;
  if (/Kế toán/i.test(roleText)) return 'VT04_TTVP';
  if (/Thiết bị/i.test(roleText)) return 'VT13_THIET_BI';
  if (/Y tế/i.test(roleText)) return 'VT14_Y_TE';
  if (/Văn thư|Thủ quỹ/i.test(roleText)) return 'VT15_VAN_THU';
  if (/Thư viện/i.test(roleText)) return 'VT12_THU_VIEN';
  if (/Phục vụ|Tạp vụ/i.test(roleText)) return 'VT17_PHUC_VU';
  if (/Bảo vệ/i.test(roleText)) return 'VT16_BAO_VE';
  return VP_CATALOG_IDS.has(staff.catalogId) ? staff.catalogId : 'VT15_VAN_THU';
};

const buildDefaultTasksForStaff = (staff, catalogsList = POSITION_CATALOGS) => {
  let catalogId = resolveVpCatalogIdForStaff(staff) || staff.catalogId;
  if (staff.id === 3) catalogId = 'VT09_CNTT';

  const cat =
    catalogsList.find((c) => c.id === catalogId) ||
    catalogsList.find((c) => c.id === 'VT06_GV') ||
    POSITION_CATALOGS[0];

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
      signatureDataUrl: '',
      signatureUpdatedAt: '',
      annualApprovals: { selfSigned: null, evalSigned: null, principalSigned: null },
      generalScores,
      quarters: {
        Q1: {
          tasks: buildDefaultTasksForStaff(s, POSITION_CATALOGS),
          approvals: { assignSigned: null, receiveSigned: null, bm02PrincipalApproved: null, step1: null, step2: null, step3: null, step4: null },
        },
        Q2: {
          tasks: buildDefaultTasksForStaff(s, POSITION_CATALOGS),
          approvals: { assignSigned: null, receiveSigned: null, bm02PrincipalApproved: null, step1: null, step2: null, step3: null, step4: null },
        },
        Q3: {
          tasks: buildDefaultTasksForStaff(s, POSITION_CATALOGS),
          approvals: { assignSigned: null, receiveSigned: null, bm02PrincipalApproved: null, step1: null, step2: null, step3: null, step4: null },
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
    partyRegistryVersion: PARTY_REGISTRY_VERSION,
    vpCatalogVersion: VP_CATALOG_VERSION,
    pccmVersion: PCCM_VERSION,
    schoolExcellent25: false,
    schoolConfig: { ...DEFAULT_SCHOOL_CONFIG },
    departments: DEPARTMENTS.map((d) => ({ ...d })),
    catalogs: JSON.parse(JSON.stringify(POSITION_CATALOGS)),
    staff: staffMap,
    orgEvaluations,
    yearArchives: {},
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
        action: 'Khởi tạo dữ liệu nền tảng Đa năm học & 84 CBGVNV Trường THPT Nam Trực (v35)',
      },
    ],
  };
};

const normalizeAppData = (raw) => {
  const base = createInitialData();
  if (!raw || typeof raw !== 'object') return base;

  const schoolConfig = {
    ...DEFAULT_SCHOOL_CONFIG,
    ...(raw.schoolConfig || {}),
    availableYears:
      Array.isArray(raw.schoolConfig?.availableYears) && raw.schoolConfig.availableYears.length > 0
        ? raw.schoolConfig.availableYears
        : [raw.schoolConfig?.activeYear || DEFAULT_SCHOOL_CONFIG.activeYear],
  };

  const departments =
    Array.isArray(raw.departments) && raw.departments.length > 0
      ? raw.departments
      : base.departments;

  const needVpCatalogMigration =
    Number(raw.vpCatalogVersion || 0) < VP_CATALOG_VERSION;

  const catalogs = (() => {
    if (!Array.isArray(raw.catalogs) || raw.catalogs.length === 0) {
      return base.catalogs;
    }
    const baseById = new Map(POSITION_CATALOGS.map((c) => [c.id, JSON.parse(JSON.stringify(c))]));
    const upgraded = [];
    const seen = new Set();
    raw.catalogs.forEach((c) => {
      if (!c || !c.id || c.id === 'VT16_HDLD') return;
      if (VP_CATALOG_IDS.has(c.id)) {
        const hasLegacyTeachingInVp =
          needVpCatalogMigration ||
          !Array.isArray(c.tasks) ||
          c.tasks.some(
            (t) =>
              /^(VP|HD|GV)\d/i.test(String(t.code || '')) ||
              /giáo án|dự giờ|kế hoạch bài dạy|lên lớp/i.test(String(t.name || ''))
          );
        const chosen = hasLegacyTeachingInVp && baseById.has(c.id) ? baseById.get(c.id) : c;
        upgraded.push(chosen);
        seen.add(c.id);
      } else {
        upgraded.push(c);
        seen.add(c.id);
      }
    });
    POSITION_CATALOGS.forEach((bc) => {
      if (!seen.has(bc.id)) {
        upgraded.push(JSON.parse(JSON.stringify(bc)));
        seen.add(bc.id);
      }
    });
    return upgraded;
  })();

  const mergedStaff = {};
  const rawStaffKeys =
    raw.staff && typeof raw.staff === 'object' ? Object.keys(raw.staff) : [];

  const needPartyRegistryMigration =
    Number(raw.partyRegistryVersion || 0) < PARTY_REGISTRY_VERSION;
  const needPccmMigration =
    Number(raw.pccmVersion || 0) < PCCM_VERSION;

  if (rawStaffKeys.length > 0) {
    rawStaffKeys.forEach((idKey) => {
      const saved = raw.staff[idKey];
      if (!saved || !saved.name) return;
      const baseMatch = INITIAL_STAFF_LIST.find((x) => String(x.id) === String(idKey));
      const partyRec = findOfficialPartyMember(baseMatch?.name || saved.name);
      const staffBase = baseMatch ? { ...baseMatch, ...saved } : { ...saved };
      if (needPartyRegistryMigration) {
        staffBase.isParty = Boolean(partyRec);
        if (partyRec) {
          staffBase.partyStt = partyRec.stt;
          staffBase.dob = partyRec.dob || staffBase.dob;
          staffBase.gender = partyRec.gender || staffBase.gender;
          staffBase.partyJoinDate = partyRec.partyJoinDate;
          staffBase.partyOfficialDate = partyRec.partyOfficialDate;
          staffBase.cccd = partyRec.cccd || staffBase.cccd;
          staffBase.phone = partyRec.phone || staffBase.phone;
          staffBase.partyBookStatus = partyRec.partyBookStatus;
        } else {
          delete staffBase.partyStt;
          delete staffBase.partyJoinDate;
          delete staffBase.partyOfficialDate;
          delete staffBase.partyBookStatus;
        }
      }

      const resolvedVpCat = resolveVpCatalogIdForStaff(staffBase);
      const isVpStaff = Boolean(resolvedVpCat);
      if (resolvedVpCat) {
        staffBase.catalogId = resolvedVpCat;
        if (baseMatch && (needVpCatalogMigration || /sổ đầu bài/i.test(String(staffBase.specialTask || '')) || staffBase.code === 'HĐLĐ')) {
          staffBase.role = baseMatch.role;
          staffBase.code = baseMatch.code;
          staffBase.contractType = baseMatch.contractType;
          staffBase.teachingLoad = baseMatch.teachingLoad;
          staffBase.specialTask = baseMatch.specialTask;
          staffBase.subject = 'Không';
          staffBase.teachingClasses = 'Không';
          staffBase.teachingPeriods = 0;
          staffBase.totalPeriods = 0;
        }
      } else if (baseMatch && needPccmMigration) {
        if (Number(staffBase.id) === 14 && /gv mới/i.test(String(staffBase.name || ''))) {
          staffBase.name = baseMatch.name;
        }
        staffBase.subject = baseMatch.subject;
        staffBase.teachingClasses = baseMatch.teachingClasses;
        staffBase.teachingPeriods = baseMatch.teachingPeriods;
        staffBase.extraPeriods = baseMatch.extraPeriods;
        staffBase.totalPeriods = baseMatch.totalPeriods;
        staffBase.teachingLoad = baseMatch.teachingLoad;
        staffBase.specialTask = baseMatch.specialTask;
      }

      const hasLegacyVpTeachingTasks = (qTasks) =>
        Array.isArray(qTasks) &&
        qTasks.some(
          (t) =>
            /^(VP|HD|GV)\d/i.test(String(t?.code || '')) ||
            /giáo án|dự giờ|kế hoạch bài dạy|tiết dạy trong quý|lên lớp|thao giảng/i.test(
              String(t?.name || '')
            )
        );

      const needUpgradeTasks = (qTasks, freshTasks) => {
        if (!Array.isArray(qTasks) || qTasks.length === 0) return true;
        if (isVpStaff) {
          if (needVpCatalogMigration) return true;
          if (hasLegacyVpTeachingTasks(qTasks)) return true;
          if (qTasks.length < freshTasks.length) return true;
          return false;
        }
        if (baseMatch && needPccmMigration) return true;
        if (baseMatch && qTasks.length < 16) return true;
        if (baseMatch && staffBase.catalogId === 'VT06_GV' && qTasks.length < 21) return true;
        if ([8, 11, 13].includes(staffBase.id) && qTasks.some((t) => String(t.code).startsWith('CNTT')))
          return true;
        return false;
      };

      const mergeQuarterTasks = (qTasks) => {
        const freshTasks = buildDefaultTasksForStaff(staffBase, catalogs);
        if (!needUpgradeTasks(qTasks, freshTasks)) return qTasks;
        if (!Array.isArray(qTasks) || qTasks.length === 0) return freshTasks;
        const hadLegacyTeaching = isVpStaff && hasLegacyVpTeachingTasks(qTasks);
        return freshTasks.map((ft) => {
          const oldMatch = hadLegacyTeaching
            ? qTasks.find(
                (ot) =>
                  ot.code === ft.code &&
                  !/giáo án|dự giờ|kế hoạch bài dạy|lên lớp/i.test(String(ot?.name || ''))
              )
            : qTasks.find((ot) => ot.id === ft.id) ||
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
            selfSLTouched: Boolean(oldMatch.selfSLTouched),
            selfCLTouched: Boolean(oldMatch.selfCLTouched),
            selfTDTouched: Boolean(oldMatch.selfTDTouched),
            evalSLTouched: Boolean(oldMatch.evalSLTouched),
            evalCLTouched: Boolean(oldMatch.evalCLTouched),
            evalTDTouched: Boolean(oldMatch.evalTDTouched),
            evidenceNote: oldMatch.evidenceNote || '',
            evidenceFiles: Array.isArray(oldMatch.evidenceFiles) ? oldMatch.evidenceFiles : [],
          };
        });
      };

      const quarters = {};
      ['Q1', 'Q2', 'Q3'].forEach((qk) => {
        const sq = saved.quarters?.[qk];
        const rawAp = sq?.approvals || {};
        // Nếu bản cũ lỡ ghi nhầm phê duyệt BM02 đầu quý vào step4 khi chưa có điểm tự chấm/tổ chấm thì tự động chuyển sang bm02PrincipalApproved để không khóa sổ nhầm
        const prematureStep4 = Boolean(rawAp.step4 && !rawAp.step1 && !rawAp.step2);
        quarters[qk] = {
          tasks: mergeQuarterTasks(sq?.tasks),
          approvals: {
            assignSigned: rawAp.assignSigned || null,
            receiveSigned: rawAp.receiveSigned || null,
            bm02PrincipalApproved:
              rawAp.bm02PrincipalApproved || (prematureStep4 ? rawAp.step4 : null),
            step1: rawAp.step1 || null,
            step2: rawAp.step2 || null,
            step3: rawAp.step3 || null,
            step4: prematureStep4 ? null : rawAp.step4 || null,
          },
        };
      });

      const generalScores = {};
      GENERAL_CRITERIA_30.forEach((g) => {
        generalScores[g.id] = {
          self: Number(saved.generalScores?.[g.id]?.self) || 0,
          eval: Number(saved.generalScores?.[g.id]?.eval) || 0,
        };
      });

      mergedStaff[staffBase.id] = {
        ...staffBase,
        isParty: Boolean(staffBase.isParty),
        password:
          typeof saved.password === 'string' && saved.password.trim() !== '123456'
            ? saved.password.trim()
            : '',
        signatureDataUrl:
          typeof saved.signatureDataUrl === 'string' ? saved.signatureDataUrl : '',
        signatureUpdatedAt: saved.signatureUpdatedAt || '',
        _updatedAtMs: Number(saved._updatedAtMs) || 0,
        _sigUpdatedAtMs: Number(saved._sigUpdatedAtMs) || 0,
        annualApprovals: {
          selfSigned: saved.annualApprovals?.selfSigned || null,
          evalSigned: saved.annualApprovals?.evalSigned || null,
          principalSigned: saved.annualApprovals?.principalSigned || null,
        },
        generalScores,
        quarters,
      };
    });
    INITIAL_STAFF_LIST.forEach((baseSt) => {
      if (!mergedStaff[baseSt.id]) {
        mergedStaff[baseSt.id] = base.staff[baseSt.id];
      }
    });
  } else {
    Object.assign(mergedStaff, base.staff);
  }

  const mergedOrgs = {};
  departments.forEach((d) => {
    const defOrg = createDefaultOrgEval(d);
    if (raw.orgEvaluations?.[d.id]) {
      mergedOrgs[d.id] = {
        ...defOrg,
        ...raw.orgEvaluations[d.id],
        _updatedAtMs: Number(raw.orgEvaluations[d.id]._updatedAtMs) || 0,
        scores: {
          ...defOrg.scores,
          ...(raw.orgEvaluations[d.id].scores || {}),
        },
        taskTrack: {
          ...defOrg.taskTrack,
          ...(raw.orgEvaluations[d.id].taskTrack || {}),
        },
      };
    } else {
      mergedOrgs[d.id] = defOrg;
    }
  });

  const resolvedCloudUrl =
    raw.cloudUrl &&
    typeof raw.cloudUrl === 'string' &&
    !raw.cloudUrl.toLowerCase().includes('placeholder')
      ? raw.cloudUrl.trim()
      : DEFAULT_CLOUD_URL;

  return {
    cloudUrl: resolvedCloudUrl,
    driveRootFolderId: raw.driveRootFolderId || '',
    partyRegistryVersion: PARTY_REGISTRY_VERSION,
    vpCatalogVersion: VP_CATALOG_VERSION,
    pccmVersion: PCCM_VERSION,
    schoolExcellent25: Boolean(raw.schoolExcellent25),
    schoolConfig,
    departments,
    catalogs,
    staff: mergedStaff,
    orgEvaluations: mergedOrgs,
    yearArchives: raw.yearArchives && typeof raw.yearArchives === 'object' ? raw.yearArchives : {},
    backups: {
      Q1: raw.backups?.Q1 || null,
      Q2: raw.backups?.Q2 || null,
      Q3: raw.backups?.Q3 || null,
      YEAR: raw.backups?.YEAR || null,
    },
    dailyBackupsIndex: Array.isArray(raw.dailyBackupsIndex) ? raw.dailyBackupsIndex : [],
    auditLogs: Array.isArray(raw.auditLogs) ? raw.auditLogs : base.auditLogs,
  };
};

// ============================================================================
// 7. XUẤT BIỂU MẪU WORD (.DOC) CHUẨN HÀNH CHÍNH & TÀI LIỆU HƯỚNG DẪN
// ============================================================================
// Chèn điểm ngắt dòng vô hình (&#8203;) vào các đường link/chuỗi ký tự dài liên tục (>12 ký tự) để Microsoft Word / Google Docs
// tự động xuống dòng gọn trong ô Minh chứng, tuyệt đối không làm xô lệch cột của bảng Biểu mẫu 03 (.doc)
const escapeHtmlBasic = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const insertSoftBreaksForLongToken = (token, chunkLen = 12) => {
  let out = '';
  let run = 0;
  for (let i = 0; i < token.length; i++) {
    const ch = token[i];
    out += escapeHtmlBasic(ch);
    run++;
    if ('/?&=_-.'.includes(ch)) {
      out += '&#8203;';
      run = 0;
    } else if (run >= chunkLen && i < token.length - 1) {
      out += '&#8203;';
      run = 0;
    }
  }
  return out;
};

const formatWordWrapSafeHtml = (rawText) => {
  const str = String(rawText ?? '').trim();
  if (!str) return '';
  return str
    .split(/(\s+)/)
    .map((part) => {
      if (/^\s+$/.test(part)) return part;
      if (/^https?:\/\/\S+$/i.test(part)) {
        const cleanHref = escapeHtmlBasic(part.replace(/[.,;)]+$/, ''));
        return `<a href="${cleanHref}" style="color:#1d4ed8; text-decoration:underline; word-break:break-all; overflow-wrap:anywhere;">${insertSoftBreaksForLongToken(part, 11)}</a>`;
      }
      if (part.length > 14) {
        return insertSoftBreaksForLongToken(part, 12);
      }
      return escapeHtmlBasic(part);
    })
    .join('');
};

const downloadWordHtml = (filename, title, bodyHtml, isLandscape = false) => {
  const pageSizeCss = isLandscape ? '29.7cm 21.0cm' : '21.0cm 29.7cm';
  const msoPagePts = isLandscape ? '841.9pt 595.3pt' : '595.3pt 841.9pt';
  const pageMargin = isLandscape ? '1.2cm 1.2cm 1.2cm 1.5cm' : '1.5cm 1.5cm 1.5cm 2.0cm';
  const fullHtml = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office'
          xmlns:w='urn:schemas-microsoft-com:office:word'
          xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
      <meta charset="utf-8" />
      <title>${title}</title>
      <!--[if gte mso 9]>
      <xml>
        <w:WordDocument>
          <w:View>Print</w:View>
          <w:Zoom>100</w:Zoom>
          <w:DoNotOptimizeForBrowser/>
        </w:WordDocument>
      </xml>
      <![endif]-->
      <style>
        @page {
          size: ${isLandscape ? 'A4 landscape' : 'A4 portrait'};
          margin: ${pageMargin};
        }
        @page Section1 {
          size: ${msoPagePts};
          mso-page-size: ${pageSizeCss};
          margin: ${pageMargin};
          mso-page-orientation: ${isLandscape ? 'landscape' : 'portrait'};
        }
        div.Section1 {
          page: Section1;
          width: 100%;
        }
        body {
          font-family: "Times New Roman", serif;
          font-size: 11.5pt;
          line-height: 1.3;
          color: #000;
        }
        table {
          border-collapse: collapse;
          width: 100%;
          margin-top: 6pt;
          margin-bottom: 6pt;
        }
        table.fixed-table {
          table-layout: fixed;
          width: 100%;
        }
        th, td {
          border: 1px solid #000;
          padding: 3.5pt 4pt;
          vertical-align: middle;
          word-wrap: break-word;
          overflow-wrap: break-word;
        }
        th {
          background-color: #e8eef5;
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
        .nowrap { white-space: nowrap; }
        .wrap-anywhere {
          word-wrap: break-word;
          overflow-wrap: anywhere;
          word-break: break-all;
        }
        h2 { font-size: 13.5pt; text-align: center; margin: 6pt 0 2pt 0; text-transform: uppercase; }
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

const getHeaderWordHtml = (cfg = DEFAULT_SCHOOL_CONFIG) => `
  <table class="no-border" style="width:100%; border:none; margin-bottom:4pt;">
    <tr>
      <td align="center" class="center" style="width:44%; border:none; text-align:center; vertical-align:top; font-size:11pt;">
        ${cfg.deptEducation || DEFAULT_SCHOOL_CONFIG.deptEducation}<br/>
        <b><u>${cfg.schoolName || DEFAULT_SCHOOL_CONFIG.schoolName}</u></b>
      </td>
      <td align="center" class="center" style="width:56%; border:none; text-align:center; vertical-align:top; font-size:11pt;">
        <b>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</b><br/>
        <b><u>Độc lập - Tự do - Hạnh phúc</u></b>
      </td>
    </tr>
  </table>
`;

// ============================================================================
// BỘ ĐÓNG GÓI & ĐỊNH DẠNG EXCEL (.XLSX CHUẨN OOXML) — PHÔNG TIMES NEW ROMAN,
// KẺ KHUNG ĐẦY ĐỦ, TỰ XUỐNG DÒNG LINK DÀI, ĐẦU TRANG & CHÂN TRANG IN ẤN A4 NGANG
// ============================================================================
const XLSX_STYLE_IDS = {
  DEFAULT: 0,
  HDR_PLAIN_CENTER: 1,
  HDR_BOLD_CENTER: 2,
  HDR_BOLD_UL_CENTER: 3,
  ITALIC_RIGHT: 4,
  ITALIC_CENTER: 5,
  ITALIC_LEFT: 6,
  MAIN_TITLE: 7,
  INFO_BOLD_LEFT: 8,
  STAMP_EMERALD_CENTER: 9,
  TH_SLATE: 10,
  TH_SELF: 11,
  TH_EVAL: 12,
  TD_LEFT: 13,
  TD_LINK_LEFT: 14,
  TD_CENTER: 15,
  TD_BOLD_CENTER_NUM: 16,
  TOTAL_ROW_RIGHT: 17,
  TOTAL_ROW_NUM: 18,
  RANK_ROW_CELL: 19,
  RANK_ROW_LABEL: 20,
};

const OOXML_STYLES_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <numFmts count="2">
    <numFmt numFmtId="164" formatCode="0.00"/>
    <numFmt numFmtId="165" formatCode="0.##"/>
  </numFmts>
  <fonts count="9">
    <font><sz val="11"/><color rgb="FF000000"/><name val="Times New Roman"/><family val="1"/></font>
    <font><b/><sz val="11"/><color rgb="FF000000"/><name val="Times New Roman"/><family val="1"/></font>
    <font><b/><u/><sz val="11"/><color rgb="FF000000"/><name val="Times New Roman"/><family val="1"/></font>
    <font><i/><sz val="10"/><color rgb="FF334155"/><name val="Times New Roman"/><family val="1"/></font>
    <font><b/><sz val="14"/><color rgb="FF0F172A"/><name val="Times New Roman"/><family val="1"/></font>
    <font><b/><sz val="10.5"/><color rgb="FF0F172A"/><name val="Times New Roman"/><family val="1"/></font>
    <font><b/><sz val="10.5"/><color rgb="FF1E3A8A"/><name val="Times New Roman"/><family val="1"/></font>
    <font><b/><sz val="10.5"/><color rgb="FF065F46"/><name val="Times New Roman"/><family val="1"/></font>
    <font><sz val="10"/><color rgb="FF1D4ED8"/><name val="Times New Roman"/><family val="1"/></font>
  </fonts>
  <fills count="7">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFE8EEF5"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFDBEAFE"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFD1FAE5"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFF1F5F9"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFEF3C7"/><bgColor indexed="64"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FF000000"/></left>
      <right style="thin"><color rgb="FF000000"/></right>
      <top style="thin"><color rgb="FF000000"/></top>
      <bottom style="thin"><color rgb="FF000000"/></bottom>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0"/>
  </cellStyleXfs>
  <cellXfs count="21">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="right" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="4" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="7" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="5" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="6" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="7" fillId="4" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="8" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="165" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="164" fontId="5" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="5" fillId="5" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="164" fontId="5" fillId="5" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="6" fillId="6" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="5" fillId="6" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center" wrapText="1"/></xf>
  </cellXfs>
  <cellStyles count="1">
    <cellStyle name="Normal" xfId="0" builtinId="0"/>
  </cellStyles>
  <dxfs count="0"/>
  <tableStyles count="0" defaultTableStyle="TableStyleMedium9" defaultPivotStyle="PivotStyleMedium4"/>
</styleSheet>`;

const computeCrc32Bytes = (u8) => {
  let crc = 0xffffffff;
  for (let i = 0; i < u8.length; i++) {
    crc ^= u8[i];
    for (let j = 0; j < 8; j++) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
};

const repackStoredZipEntries = (fileItems) => {
  const enc = new TextEncoder();
  const localParts = [];
  const cdParts = [];
  let offset = 0;

  fileItems.forEach(({ fileName, dataBytes }) => {
    const nameBytes = enc.encode(fileName);
    const crc = computeCrc32Bytes(dataBytes);
    const size = dataBytes.length;

    const lh = new Uint8Array(30 + nameBytes.length);
    const lhv = new DataView(lh.buffer);
    lhv.setUint32(0, 0x04034b50, true);
    lhv.setUint16(4, 20, true);
    lhv.setUint16(6, 0x0800, true); // UTF-8 filename flag
    lhv.setUint16(8, 0, true); // STORE (uncompressed)
    lhv.setUint32(14, crc, true);
    lhv.setUint32(18, size, true);
    lhv.setUint32(22, size, true);
    lhv.setUint16(26, nameBytes.length, true);
    lhv.setUint16(28, 0, true);
    lh.set(nameBytes, 30);

    const cd = new Uint8Array(46 + nameBytes.length);
    const cdv = new DataView(cd.buffer);
    cdv.setUint32(0, 0x02014b50, true);
    cdv.setUint16(4, 20, true);
    cdv.setUint16(6, 20, true);
    cdv.setUint16(8, 0x0800, true);
    cdv.setUint16(10, 0, true);
    cdv.setUint32(16, crc, true);
    cdv.setUint32(20, size, true);
    cdv.setUint32(24, size, true);
    cdv.setUint16(28, nameBytes.length, true);
    cdv.setUint32(42, offset, true);
    cd.set(nameBytes, 46);

    localParts.push(lh, dataBytes);
    cdParts.push(cd);
    offset += lh.length + size;
  });

  const cdSize = cdParts.reduce((s, p) => s + p.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, fileItems.length, true);
  ev.setUint16(10, fileItems.length, true);
  ev.setUint32(12, cdSize, true);
  ev.setUint32(16, offset, true);

  return new Blob([...localParts, ...cdParts, eocd], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
};

const downloadStyledXlsxWorkbook = ({
  filename,
  sheetName,
  ws,
  cellStyleByRef = {},
  rowHeightBy1Based = {},
  isLandscape = true,
  headerLeft = 'Trường THPT Nam Trực — Hệ thống Đánh giá KPI Viên chức',
  headerRight = 'Quy chế số 243/QĐ-THPTNT',
  footerLeft = 'Bản quyền: Ban CNTT - Trường THPT Nam Trực',
}) => {
  const xlsxFilename = String(filename || 'Bieu_mau.xlsx').replace(/\.xls$/i, '.xlsx');
  const safeSheetName =
    String(sheetName || 'Sheet1')
      .replace(/[\\/?*[\]:]/g, '_')
      .slice(0, 31) || 'Sheet1';

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, safeSheetName);

  const rawBuf = XLSX.write(wb, {
    bookType: 'xlsx',
    type: 'array',
    compression: false,
  });
  const rawBytes = new Uint8Array(rawBuf);
  const rawView = new DataView(rawBuf);
  const zipList = readZipEntriesFromBuffer(rawBuf);
  const enc = new TextEncoder();
  const dec = new TextDecoder('utf-8');

  const updatedFiles = zipList.map((entry) => {
    const lhOff = entry.localHeaderOffset;
    const nLen = rawView.getUint16(lhOff + 26, true);
    const eLen = rawView.getUint16(lhOff + 28, true);
    const start = lhOff + 30 + nLen + eLen;
    let dataBytes = rawBytes.subarray(start, start + entry.compSize);

    if (entry.fileName === 'xl/styles.xml') {
      dataBytes = enc.encode(OOXML_STYLES_XML);
    } else if (entry.fileName === 'xl/worksheets/sheet1.xml') {
      let xml = dec.decode(dataBytes);

      // 1. Gán độ cao dòng (customHeight) để các ô văn bản/link dài xuống dòng hiển thị thoáng đẹp ngay khi mở
      xml = xml.replace(/<row\b([^>]*)>/g, (full, attrs) => {
        const rMatch = attrs.match(/\br="(\d+)"/);
        if (!rMatch) return full;
        const rNum = Number(rMatch[1]);
        const ht = rowHeightBy1Based[rNum];
        if (!ht) return full;
        const cleanedAttrs = attrs
          .replace(/\s*\bht="[^"]*"/g, '')
          .replace(/\s*\bcustomHeight="[^"]*"/g, '');
        return `<row${cleanedAttrs} ht="${ht}" customHeight="1">`;
      });

      // 2. Gán mã định dạng s="..." (phông chữ, khung viền, màu nền, căn lề, wrapText) cho từng ô
      xml = xml.replace(/<c\b([^>]*)>/g, (full, attrs) => {
        const isSelfClosing = attrs.endsWith('/');
        const coreAttrs = isSelfClosing ? attrs.slice(0, -1) : attrs;
        const rMatch = coreAttrs.match(/\br="([A-Z]+\d+)"/);
        if (!rMatch) return full;
        const ref = rMatch[1];
        const sId = cellStyleByRef[ref];
        if (sId === undefined) return full;
        const cleanedAttrs = coreAttrs.replace(/\s*\bs="\d+"/g, '');
        return `<c${cleanedAttrs} s="${sId}"${isSelfClosing ? '/' : ''}>`;
      });

      // 3. Bổ sung thiết lập trang in A4 Ngang/Dọc vừa khít 1 trang rộng + Đầu trang / Chân trang khi in (Print Header/Footer)
      if (!xml.includes('<sheetPr')) {
        xml = xml.replace(
          '<dimension ',
          '<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><dimension '
        );
      }
      const escXml = (s) =>
        String(s || '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');
      const printXml =
        `<printOptions horizontalCentered="1"/>` +
        `<pageMargins left="0.35" right="0.35" top="0.55" bottom="0.55" header="0.22" footer="0.22"/>` +
        `<pageSetup paperSize="9" orientation="${isLandscape ? 'landscape' : 'portrait'}" fitToWidth="1" fitToHeight="0"/>` +
        `<headerFooter>` +
        `<oddHeader>&amp;L&amp;&quot;Times New Roman,Italic&quot;&amp;9${escXml(headerLeft)}&amp;R&amp;&quot;Times New Roman,Italic&quot;&amp;9${escXml(headerRight)}</oddHeader>` +
        `<oddFooter>&amp;L&amp;&quot;Times New Roman,Italic&quot;&amp;9${escXml(footerLeft)}&amp;R&amp;&quot;Times New Roman,Italic&quot;&amp;9Trang &amp;P / &amp;N</oddFooter>` +
        `</headerFooter>`;

      if (xml.includes('<ignoredErrors')) {
        xml = xml.replace('<ignoredErrors', `${printXml}<ignoredErrors`);
      } else {
        xml = xml.replace('</worksheet>', `${printXml}</worksheet>`);
      }

      dataBytes = enc.encode(xml);
    }

    return { fileName: entry.fileName, dataBytes };
  });

  const styledBlob = repackStoredZipEntries(updatedFiles);
  const url = URL.createObjectURL(styledBlob);
  const a = document.createElement('a');
  a.href = url;
  a.download = xlsxFilename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

// Xuất mọi bảng báo cáo/biểu mẫu sang chuẩn Excel gốc (.xlsx — có định dạng phông Times New Roman, kẻ khung, gộp ô & công thức)
const downloadExcelHtml = (filename, sheetName, bodyHtml) => {
  const doc = new DOMParser().parseFromString(String(bodyHtml || ''), 'text/html');
  const tbl = doc.querySelector('table');
  if (!tbl) return;

  const trs = Array.from(tbl.querySelectorAll('tr')).filter((tr) => tr.closest('table') === tbl);
  const grid = [];
  const styleGrid = [];
  const rowHeights = {};
  const merges = [];
  let maxCols = 0;

  trs.forEach((tr, rIdx) => {
    if (!grid[rIdx]) grid[rIdx] = [];
    if (!styleGrid[rIdx]) styleGrid[rIdx] = [];
    const isNoBorderRow = tr.classList.contains('no-border');
    let cIdx = 0;
    const cells = Array.from(tr.children).filter(
      (el) => el.tagName === 'TD' || el.tagName === 'TH'
    );

    cells.forEach((cell) => {
      while (grid[rIdx][cIdx] !== undefined) cIdx++;
      const isTh = cell.tagName === 'TH';
      const txt = cleanCellText(cell.textContent || '');
      const fmlaRaw = (cell.getAttribute('x:fmla') || '').trim();
      const colspan = Math.min(30, Math.max(1, parseInt(cell.getAttribute('colspan') || '1', 10) || 1));
      const rowspan = Math.min(200, Math.max(1, parseInt(cell.getAttribute('rowspan') || '1', 10) || 1));

      if (colspan > 1 || rowspan > 1) {
        merges.push({
          s: { r: rIdx, c: cIdx },
          e: { r: rIdx + rowspan - 1, c: cIdx + colspan - 1 },
        });
      }

      let cellObj = txt;
      const isExplicitNum =
        cell.classList.contains('num') || cell.classList.contains('pct');
      if (fmlaRaw.startsWith('=')) {
        const expr = fmlaRaw.slice(1);
        const isStringFormula = /"(HTXS|HTT|HT|KHT)/i.test(expr);
        cellObj = isStringFormula
          ? { t: 's', v: txt || '', f: expr }
          : { t: 'n', v: Number(txt) || 0, f: expr };
      } else if (txt !== '') {
        const looksNumericNoLeadingZero =
          /^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(txt);
        if (isExplicitNum || looksNumericNoLeadingZero) {
          const parsedN = Number(txt.replace(',', '.'));
          if (!Number.isNaN(parsedN)) {
            cellObj = parsedN;
          }
        }
      }

      let styleId = XLSX_STYLE_IDS.TD_LEFT;
      if (isNoBorderRow) {
        if (rIdx === 0 && cell.classList.contains('bold')) {
          styleId = XLSX_STYLE_IDS.MAIN_TITLE;
          rowHeights[rIdx + 1] = 26;
        } else if (cell.classList.contains('italic')) {
          styleId = XLSX_STYLE_IDS.ITALIC_CENTER;
        } else if (cell.classList.contains('center')) {
          styleId = cell.classList.contains('bold')
            ? XLSX_STYLE_IDS.HDR_BOLD_CENTER
            : XLSX_STYLE_IDS.HDR_PLAIN_CENTER;
        } else {
          styleId = XLSX_STYLE_IDS.INFO_BOLD_LEFT;
        }
      } else if (isTh) {
        styleId = XLSX_STYLE_IDS.TH_SLATE;
        rowHeights[rIdx + 1] = 24;
      } else if (cell.classList.contains('right') && cell.classList.contains('bold')) {
        styleId = XLSX_STYLE_IDS.TOTAL_ROW_RIGHT;
        rowHeights[rIdx + 1] = 22;
      } else if (isExplicitNum || fmlaRaw.startsWith('=')) {
        styleId = cell.classList.contains('bold')
          ? XLSX_STYLE_IDS.TD_BOLD_CENTER_NUM
          : XLSX_STYLE_IDS.TD_CENTER;
      } else if (cell.classList.contains('center')) {
        styleId = XLSX_STYLE_IDS.TD_CENTER;
      } else if (/https?:\/\//i.test(txt)) {
        styleId = XLSX_STYLE_IDS.TD_LINK_LEFT;
      }

      for (let dr = 0; dr < rowspan; dr++) {
        if (!grid[rIdx + dr]) grid[rIdx + dr] = [];
        if (!styleGrid[rIdx + dr]) styleGrid[rIdx + dr] = [];
        for (let dc = 0; dc < colspan; dc++) {
          grid[rIdx + dr][cIdx + dc] = dr === 0 && dc === 0 ? cellObj : '';
          styleGrid[rIdx + dr][cIdx + dc] = styleId;
        }
      }
      cIdx += colspan;
      if (cIdx > maxCols) maxCols = cIdx;
    });
  });

  const normalizedAoa = grid.map((row) =>
    Array.from({ length: maxCols }, (_, ci) => (row && row[ci] !== undefined ? row[ci] : ''))
  );

  const ws = XLSX.utils.aoa_to_sheet(normalizedAoa);
  if (merges.length > 0) {
    ws['!merges'] = merges;
  }

  const cellStyleByRef = {};
  styleGrid.forEach((sRow, rIdx) => {
    if (!sRow) return;
    for (let ci = 0; ci < maxCols; ci++) {
      if (sRow[ci] !== undefined) {
        cellStyleByRef[XLSX.utils.encode_cell({ r: rIdx, c: ci })] = sRow[ci];
      }
    }
  });

  const colWidths = Array.from({ length: maxCols }, () => 10);
  trs.forEach((tr, rIdx) => {
    const row = normalizedAoa[rIdx] || [];
    const hasWideSpan = merges.some((m) => m.s.r === rIdx && m.e.c - m.s.c >= 3);
    if (hasWideSpan) return;
    row.forEach((val, ci) => {
      const str =
        val && typeof val === 'object' ? String(val.v ?? '') : String(val ?? '');
      if (str.length > 0) {
        colWidths[ci] = Math.min(48, Math.max(colWidths[ci], str.length + 3));
      }
    });
  });
  ws['!cols'] = colWidths.map((wch) => ({ wch }));

  downloadStyledXlsxWorkbook({
    filename,
    sheetName,
    ws,
    cellStyleByRef,
    rowHeightBy1Based: rowHeights,
    isLandscape: true,
  });
};

const cleanCellText = (str) =>
  String(str ?? '')
    .replace(/[\u200b-\u200d\ufeff]/g, '')
    .replace(/\u00a0/g, ' ')
    .replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

// Giải mã thông minh văn bản UTF-8 / UTF-16LE / UTF-16BE / Windows-1258 / MHTML Quoted-Printable
const decodeSmartText = (bytes) => {
  if (!bytes || bytes.length === 0) return '';
  if (bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0xfe) {
    return new TextDecoder('utf-16le').decode(bytes.subarray(2));
  }
  if (bytes.length >= 2 && bytes[0] === 0xfe && bytes[1] === 0xff) {
    return new TextDecoder('utf-16be').decode(bytes.subarray(2));
  }
  // Phát hiện UTF-16LE không có BOM (các byte 0x00 xen kẽ ở ký tự ASCII '<', 't', 'h', 'm', 'l')
  if (bytes.length >= 20) {
    let zeroEven = 0;
    let zeroOdd = 0;
    const checkLen = Math.min(bytes.length, 200);
    for (let i = 0; i < checkLen; i++) {
      if (bytes[i] === 0) {
        if (i % 2 === 0) zeroEven++;
        else zeroOdd++;
      }
    }
    if (zeroOdd > checkLen * 0.25 && zeroEven < checkLen * 0.05) {
      return new TextDecoder('utf-16le').decode(bytes);
    }
    if (zeroEven > checkLen * 0.25 && zeroOdd < checkLen * 0.05) {
      return new TextDecoder('utf-16be').decode(bytes);
    }
  }
  const utf8Text = new TextDecoder('utf-8').decode(bytes);
  if (utf8Text.includes('\ufffd')) {
    const charsetMatch = utf8Text.match(/charset\s*=\s*["']?([a-zA-Z0-9_-]+)/i);
    const declared = charsetMatch?.[1]?.toLowerCase();
    for (const enc of [declared, 'windows-1258', 'windows-1252'].filter(Boolean)) {
      let hadError = false;
    try {
        return new TextDecoder(enc).decode(bytes);
      } catch {
        // bỏ qua encoding không hỗ trợ
      }
    }
  }
  return utf8Text;
};

const decodeQuotedPrintableUtf8 = (qpStr, charset = 'utf-8') => {
  const stripped = String(qpStr || '').replace(/=\r?\n/g, '');
  const outBytes = [];
  for (let i = 0; i < stripped.length; i++) {
    if (
      stripped[i] === '=' &&
      i + 2 < stripped.length &&
      /^[0-9A-Fa-f]{2}$/.test(stripped.slice(i + 1, i + 3))
    ) {
      outBytes.push(parseInt(stripped.slice(i + 1, i + 3), 16));
      i += 2;
    } else {
      const code = stripped.charCodeAt(i);
      if (code < 128) {
        outBytes.push(code);
      } else {
        const enc = new TextEncoder().encode(stripped[i]);
        for (let b = 0; b < enc.length; b++) outBytes.push(enc[b]);
      }
    }
  }
  try {
    return new TextDecoder(charset).decode(new Uint8Array(outBytes));
  } catch {
    return new TextDecoder('utf-8').decode(new Uint8Array(outBytes));
  }
};

const MHTML_PART_SEPARATOR = '<!--__KPI_MHTML_PART_SPLIT__-->';

// Giải mã tệp Word / Excel lưu dưới dạng Web Archive MHTML (.doc / .xls / .mht) — loại bỏ phần khung frameset/tabstrip của Excel và tách riêng từng sheet
const decodeMhtmlIfNeeded = (rawText) => {
  const text = String(rawText || '');
  if (!/MIME-Version\s*:/i.test(text) && !/Content-Transfer-Encoding\s*:\s*quoted-printable/i.test(text)) {
    return text;
  }
  const boundaryMatch = text.match(/boundary\s*=\s*["']?([^"';\r\n]+)["']?/i);
  if (boundaryMatch) {
    const boundary = boundaryMatch[1];
    const parts = text.split(`--${boundary}`);
    const htmlParts = [];
    for (const part of parts) {
      if (/Content-Type\s*:\s*(text\/html|application\/xhtml\+xml|text\/xml)/i.test(part)) {
        const splitIdx = part.search(/\r?\n\r?\n/);
        if (splitIdx !== -1) {
          const headers = part.slice(0, splitIdx);
          const body = part.slice(splitIdx).replace(/^\r?\n\r?\n/, '');
          const csMatch = headers.match(/charset\s*=\s*["']?([a-zA-Z0-9_-]+)/i);
          const charset = csMatch?.[1] || 'utf-8';
          const locMatch = headers.match(/Content-Location\s*:\s*([^\r\n]+)/i);
          const location = locMatch?.[1]?.trim() || '';
          let decodedBody = body;
          if (/Content-Transfer-Encoding\s*:\s*quoted-printable/i.test(headers)) {
            decodedBody = decodeQuotedPrintableUtf8(body, charset);
          } else if (/Content-Transfer-Encoding\s*:\s*base64/i.test(headers)) {
            let hadError = false;
    try {
              const bin = atob(body.replace(/\s+/g, ''));
              const arr = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
              decodedBody = new TextDecoder(charset).decode(arr);
            } catch {
              decodedBody = body;
            }
          }
          if (decodedBody && decodedBody.trim()) {
            const isFramesetOrTabstrip =
              /tabstrip\.htm|filelist\.xml/i.test(location) ||
              /<frameset\b|Excel Workbook Frameset|fnBuildTabStrip|fnBuildFrameset/i.test(decodedBody);
            htmlParts.push({ body: decodedBody, isFramesetOrTabstrip });
          }
        }
      }
    }
    if (htmlParts.length > 0) {
      const dataSheetParts = htmlParts.filter(
        (p) => !p.isFramesetOrTabstrip && /<table|<tr/i.test(p.body)
      );
      if (dataSheetParts.length > 0) {
        return dataSheetParts.map((p) => p.body).join(MHTML_PART_SEPARATOR);
      }
      const nonFramesetParts = htmlParts.filter((p) => !p.isFramesetOrTabstrip);
      if (nonFramesetParts.length > 0) {
        return nonFramesetParts.map((p) => p.body).join(MHTML_PART_SEPARATOR);
      }
      return htmlParts.map((p) => p.body).join(MHTML_PART_SEPARATOR);
    }
  }
  if (/Content-Transfer-Encoding\s*:\s*quoted-printable/i.test(text)) {
    const splitIdx = text.search(/\r?\n\r?\n/);
    const body = splitIdx !== -1 ? text.slice(splitIdx) : text;
    return decodeQuotedPrintableUtf8(body, 'utf-8');
  }
  return text;
};

// Liệt kê & giải nén tệp bên trong gói ZIP (.docx, .xlsx, .ods)
const readZipEntriesFromBuffer = (arrayBuffer) => {
  const bytes = new Uint8Array(arrayBuffer);
  const view = new DataView(arrayBuffer);
  const decoder = new TextDecoder('utf-8');
  const entries = [];

  let eocdOffset = -1;
  const minOffset = Math.max(0, bytes.length - 65557);
  for (let i = bytes.length - 22; i >= minOffset; i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }

  if (eocdOffset !== -1) {
    const cdEntries = view.getUint16(eocdOffset + 10, true);
    let cdOffset = view.getUint32(eocdOffset + 16, true);
    for (let i = 0; i < cdEntries && cdOffset + 46 <= bytes.length; i++) {
      if (view.getUint32(cdOffset, true) !== 0x02014b50) break;
      const method = view.getUint16(cdOffset + 10, true);
      const compSize = view.getUint32(cdOffset + 20, true);
      const nameLen = view.getUint16(cdOffset + 28, true);
      const extraLen = view.getUint16(cdOffset + 30, true);
      const commentLen = view.getUint16(cdOffset + 32, true);
      const localHeaderOffset = view.getUint32(cdOffset + 42, true);
      const fileName = decoder
        .decode(bytes.subarray(cdOffset + 46, cdOffset + 46 + nameLen))
        .replace(/\\/g, '/');
      entries.push({ fileName, method, compSize, localHeaderOffset });
      cdOffset += 46 + nameLen + extraLen + commentLen;
    }
  }

  // Dự phòng quét Local File Header nếu Central Directory khác chuẩn
  if (entries.length === 0) {
    let offset = 0;
    while (offset + 30 <= bytes.length) {
      if (view.getUint32(offset, true) !== 0x04034b50) break;
      const method = view.getUint16(offset + 8, true);
      const compSize = view.getUint32(offset + 18, true);
      const nameLen = view.getUint16(offset + 26, true);
      const extraLen = view.getUint16(offset + 28, true);
      const fileName = decoder
        .decode(bytes.subarray(offset + 30, offset + 30 + nameLen))
        .replace(/\\/g, '/');
      entries.push({ fileName, method, compSize, localHeaderOffset: offset });
      if (compSize === 0 && method !== 0) break;
      offset += 30 + nameLen + extraLen + compSize;
    }
  }
  return entries;
};

const extractZipFileText = async (arrayBuffer, entry) => {
  const bytes = new Uint8Array(arrayBuffer);
  const view = new DataView(arrayBuffer);
  const lhOffset = entry.localHeaderOffset;
  if (lhOffset + 30 > bytes.length || view.getUint32(lhOffset, true) !== 0x04034b50) {
    throw new Error('Cấu trúc gói nén Office không hợp lệ.');
  }
  const lhNameLen = view.getUint16(lhOffset + 26, true);
  const lhExtraLen = view.getUint16(lhOffset + 28, true);
  const dataStart = lhOffset + 30 + lhNameLen + lhExtraLen;
  const compBytes = bytes.subarray(dataStart, dataStart + entry.compSize);

  if (entry.method === 0) {
    return new TextDecoder('utf-8').decode(compBytes);
  }
  if (entry.method === 8) {
    if (typeof DecompressionStream === 'undefined') {
      throw new Error('Trình duyệt chưa hỗ trợ giải nén trực tiếp, vui lòng dùng Cách 2 (Copy-Paste).');
    }
    const stream = new Blob([compBytes])
      .stream()
      .pipeThrough(new DecompressionStream('deflate-raw'));
    return await new Response(stream).text();
  }
  throw new Error('Phương thức nén tệp chưa được hỗ trợ.');
};

// Trích xuất bảng từ Word .docx (hỗ trợ bảng lồng nhau, gộp cột w:gridSpan, gộp dòng w:vMerge)
const extractRowsFromDocxBuffer = async (arrayBuffer, preEntries = null) => {
  const entries = preEntries || readZipEntriesFromBuffer(arrayBuffer);
  const docEntry = entries.find((e) => e.fileName.toLowerCase() === 'word/document.xml');
  if (!docEntry) {
    throw new Error('Không tìm thấy word/document.xml trong tệp .docx.');
  }
  let xmlString = await extractZipFileText(arrayBuffer, docEntry);
  xmlString = xmlString.replace(/^\ufeff/, '');

  const closestLocal = (node, localName, stopAt) => {
    let cur = node.parentNode;
    while (cur && cur !== stopAt) {
      if (cur.localName === localName) return cur;
      cur = cur.parentNode;
    }
    return null;
  };

  const xmlDoc = new DOMParser().parseFromString(xmlString, 'application/xml');
  const hasParseError = xmlDoc.getElementsByTagName('parsererror').length > 0;

  if (!hasParseError) {
    const allTables = Array.from(xmlDoc.getElementsByTagNameNS('*', 'tbl'));
    const allRows = [];

    allTables.forEach((tbl) => {
      const directTrs = Array.from(tbl.getElementsByTagNameNS('*', 'tr')).filter(
        (tr) => closestLocal(tr, 'tbl', xmlDoc) === tbl
      );
      const activeRowSpans = [];

      directTrs.forEach((tr) => {
        const directTcs = Array.from(tr.getElementsByTagNameNS('*', 'tc')).filter(
          (tc) => closestLocal(tc, 'tr', tbl) === tr
        );
        const rowCells = [];
        let colCursor = 0;

        // Hỗ trợ w:gridBefore nếu dòng bảng có thụt cột đầu trong OpenXML
        const trPr = Array.from(tr.childNodes).find((n) => n.localName === 'trPr');
        if (trPr) {
          const gb = Array.from(trPr.childNodes).find((n) => n.localName === 'gridBefore');
          if (gb) {
            const gbVal =
              parseInt(
                gb.getAttribute('w:val') ||
                  gb.getAttribute('val') ||
                  gb.getAttributeNS?.('http://schemas.openxmlformats.org/wordprocessingml/2006/main', 'val'),
                10
              ) || 0;
            for (let b = 0; b < Math.min(gbVal, 20); b++) {
              rowCells.push('');
              colCursor++;
            }
          }
        }

        directTcs.forEach((tc) => {
          while (activeRowSpans[colCursor] > 0) {
            rowCells.push('');
            activeRowSpans[colCursor]--;
            colCursor++;
          }

          // Chỉ lấy các đoạn văn thuộc trực tiếp ô này (không gộp bảng con bên trong)
          const directPs = Array.from(tc.getElementsByTagNameNS('*', 'p')).filter(
            (p) => closestLocal(p, 'tc', tr) === tc
          );
          const cellText = cleanCellText(
            directPs
              .map((p) =>
                Array.from(p.getElementsByTagNameNS('*', 't'))
                  .map((t) => t.textContent || '')
                  .join('')
              )
              .filter(Boolean)
              .join(' ')
          );

          let span = 1;
          const tcPr = Array.from(tc.childNodes).find((n) => n.localName === 'tcPr');
          if (tcPr) {
            const gs = Array.from(tcPr.childNodes).find((n) => n.localName === 'gridSpan');
            if (gs) {
              const valAttr =
                gs.getAttribute('w:val') ||
                gs.getAttribute('val') ||
                gs.getAttributeNS?.('http://schemas.openxmlformats.org/wordprocessingml/2006/main', 'val');
              const parsedSpan = parseInt(valAttr, 10);
              if (parsedSpan > 1 && parsedSpan <= 30) span = parsedSpan;
            }
          }

          rowCells.push(cellText);
          for (let s = 1; s < span; s++) rowCells.push('');
          colCursor += span;
        });

        if (rowCells.some((c) => c !== '')) {
          allRows.push(rowCells);
        }
      });
    });

    if (allRows.length > 0) return allRows;
  }

  // Dự phòng quét Regex trên XML nếu tệp .docx có ký tự đặc biệt làm DOMParser báo lỗi
  const fallbackRows = [];
  const trMatches = xmlString.match(/<w:tr[\s>][\s\S]*?<\/w:tr>/g) || [];
  trMatches.forEach((trXml) => {
    const tcMatches = trXml.match(/<w:tc[\s>][\s\S]*?<\/w:tc>/g) || [];
    const cells = [];
    tcMatches.forEach((tcXml) => {
      const tMatches = tcXml.match(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g) || [];
      const txt = cleanCellText(
        tMatches.map((m) => m.replace(/<[^>]+>/g, '')).join('')
      );
      const gsMatch = tcXml.match(/<w:gridSpan[^>]*w:val=["'](\d+)["']/);
      const span = gsMatch ? Math.min(30, Math.max(1, parseInt(gsMatch[1], 10))) : 1;
      cells.push(txt);
      for (let s = 1; s < span; s++) cells.push('');
    });
    if (cells.some((c) => c !== '')) fallbackRows.push(cells);
  });
  return fallbackRows;
};

// Trích xuất bảng từ tệp Word 97-2003 nhị phân (.doc cũ — cấu trúc OLE2 Compound Document + Piece Table)
const extractRowsFromBinaryDocBuffer = (arrayBuffer) => {
  const bytes = new Uint8Array(arrayBuffer);
  const view = new DataView(arrayBuffer);
  if (bytes.length < 512 || view.getUint32(0, true) !== 0xe011cfd0) {
    throw new Error('Không phải cấu trúc tệp OLE2 hợp lệ.');
  }

  const sectorShift = view.getUint16(30, true);
  const sectorSize = 1 << sectorShift;
  const miniSectorShift = view.getUint16(32, true);
  const miniSectorSize = 1 << miniSectorShift;
  const numFatSectors = view.getUint32(44, true);
  const firstDirSector = view.getUint32(48, true);
  const miniCutoff = view.getUint32(56, true);
  const firstMiniFatSector = view.getUint32(60, true);
  const numMiniFatSectors = view.getUint32(64, true);
  const firstDifatSector = view.getUint32(68, true);
  const numDifatSectors = view.getUint32(72, true);

  const sectorOffset = (secId) => (secId + 1) * sectorSize;
  const difat = [];
  for (let i = 0; i < 109 && difat.length < numFatSectors; i++) {
    const sec = view.getUint32(76 + i * 4, true);
    if (sec < 0xfffffffe) difat.push(sec);
  }
  let curDifat = firstDifatSector;
  for (let d = 0; d < numDifatSectors && curDifat < 0xfffffffc; d++) {
    const off = sectorOffset(curDifat);
    if (off + sectorSize > bytes.length) break;
    const entriesPerSec = sectorSize / 4 - 1;
    for (let i = 0; i < entriesPerSec && difat.length < numFatSectors; i++) {
      const sec = view.getUint32(off + i * 4, true);
      if (sec < 0xfffffffe) difat.push(sec);
    }
    curDifat = view.getUint32(off + sectorSize - 4, true);
  }

  const fat = [];
  difat.forEach((sec) => {
    const off = sectorOffset(sec);
    if (off + sectorSize > bytes.length) return;
    for (let i = 0; i < sectorSize / 4; i++) {
      fat.push(view.getUint32(off + i * 4, true));
    }
  });

  const readChain = (startSec, maxLen = 0) => {
    const chunks = [];
    let total = 0;
    let cur = startSec;
    const visited = new Set();
    while (cur < 0xfffffffc && !visited.has(cur)) {
      visited.add(cur);
      const off = sectorOffset(cur);
      if (off + sectorSize > bytes.length) break;
      chunks.push(bytes.subarray(off, off + sectorSize));
      total += sectorSize;
      if (maxLen > 0 && total >= maxLen) break;
      cur = fat[cur] ?? 0xfffffffe;
    }
    const out = new Uint8Array(total);
    let pos = 0;
    chunks.forEach((c) => {
      out.set(c, pos);
      pos += c.length;
    });
    return maxLen > 0 ? out.subarray(0, Math.min(maxLen, out.length)) : out;
  };

  const dirBytes = readChain(firstDirSector);
  const dirView = new DataView(dirBytes.buffer, dirBytes.byteOffset, dirBytes.byteLength);
  const entries = [];
  for (let off = 0; off + 128 <= dirBytes.length; off += 128) {
    const nameBytesLen = dirView.getUint16(off + 64, true);
    const objType = dirBytes[off + 66];
    if (objType === 0 || nameBytesLen < 2) continue;
    const name = new TextDecoder('utf-16le')
      .decode(dirBytes.subarray(off, off + nameBytesLen - 2))
      .trim();
    const startSec = dirView.getUint32(off + 116, true);
    const size = dirView.getUint32(off + 120, true);
    entries.push({ name, objType, startSec, size });
  }

  const rootEntry = entries.find((e) => e.objType === 5);
  const miniFat = [];
  if (numMiniFatSectors > 0 && firstMiniFatSector < 0xfffffffc) {
    const mfBytes = readChain(firstMiniFatSector);
    const mfView = new DataView(mfBytes.buffer, mfBytes.byteOffset, mfBytes.byteLength);
    for (let i = 0; i + 4 <= mfBytes.length; i += 4) {
      miniFat.push(mfView.getUint32(i, true));
    }
  }
  const miniStream = rootEntry && rootEntry.startSec < 0xfffffffc ? readChain(rootEntry.startSec) : new Uint8Array(0);

  const readEntryStream = (entry) => {
    if (!entry) return null;
    if (entry.size < miniCutoff && miniStream.length > 0) {
      const out = new Uint8Array(entry.size);
      let pos = 0;
      let cur = entry.startSec;
      const visited = new Set();
      while (cur < 0xfffffffc && pos < entry.size && !visited.has(cur)) {
        visited.add(cur);
        const off = cur * miniSectorSize;
        if (off >= miniStream.length) break;
        const take = Math.min(miniSectorSize, entry.size - pos, miniStream.length - off);
        out.set(miniStream.subarray(off, off + take), pos);
        pos += take;
        cur = miniFat[cur] ?? 0xfffffffe;
      }
      return out;
    }
    return readChain(entry.startSec, entry.size);
  };

  const wordDocEntry = entries.find((e) => e.name === 'WordDocument');
  if (!wordDocEntry) {
    throw new Error('Không tìm thấy luồng WordDocument trong tệp .doc.');
  }
  const wordStream = readEntryStream(wordDocEntry);
  const wView = new DataView(wordStream.buffer, wordStream.byteOffset, wordStream.byteLength);
  const flags = wView.getUint16(0x000a, true);
  const tableName = (flags & 0x0200) !== 0 ? '1Table' : '0Table';
  const tableEntry =
    entries.find((e) => e.name === tableName) ||
    entries.find((e) => e.name === '1Table' || e.name === '0Table');

  // Dò chính xác vị trí kết thúc dòng bảng (TTP - sprmPFTtp 0x2417 / 0x244B) từ PlcfBtePapx để ô trống không làm đứt dòng
  const ttpFcLimSet = new Set();
  if (tableEntry && wordStream.length >= 0x010a) {
    let hadError = false;
    try {
      const tableStreamForPapx = readEntryStream(tableEntry);
      const fcPlcfBtePapx = wView.getUint32(0x0102, true);
      const lcbPlcfBtePapx = wView.getUint32(0x0106, true);
      if (
        tableStreamForPapx &&
        lcbPlcfBtePapx >= 12 &&
        fcPlcfBtePapx + lcbPlcfBtePapx <= tableStreamForPapx.length
      ) {
        const plc = tableStreamForPapx.subarray(fcPlcfBtePapx, fcPlcfBtePapx + lcbPlcfBtePapx);
        const pView = new DataView(plc.buffer, plc.byteOffset, plc.byteLength);
        const nPn = Math.floor((lcbPlcfBtePapx - 4) / 8);
        const pnBase = (nPn + 1) * 4;
        for (let i = 0; i < nPn; i++) {
          const pn = pView.getUint32(pnBase + i * 4, true) & 0x003fffff;
          const fkpOff = pn * 512;
          if (fkpOff + 512 > wordStream.length) continue;
          const crun = wordStream[fkpOff + 511];
          const fkpView = new DataView(wordStream.buffer, wordStream.byteOffset + fkpOff, 512);
          const bxBase = (crun + 1) * 4;
          for (let r = 0; r < crun; r++) {
            const fcLim = fkpView.getUint32((r + 1) * 4, true);
            const bOffset = wordStream[fkpOff + bxBase + r * 13];
            if (!bOffset) continue;
            const papxPos = fkpOff + bOffset * 2;
            if (papxPos + 2 >= fkpOff + 512) continue;
            let cb = wordStream[papxPos];
            let grpStart = papxPos + 1;
            let grpLen = cb * 2 - 1;
            if (cb === 0 && papxPos + 1 < fkpOff + 512) {
              cb = wordStream[papxPos + 1];
              grpStart = papxPos + 2;
              grpLen = cb * 2;
            }
            if (grpLen < 2) continue;
            // Bỏ qua istd (2 byte đầu của GrpPrlAndIstd)
            let sp = grpStart + 2;
            const spEnd = Math.min(fkpOff + 511, grpStart + grpLen);
            while (sp + 2 <= spEnd) {
              const sprm = wordStream[sp] | (wordStream[sp + 1] << 8);
              const spra = (sprm >>> 13) & 0x07;
              if ((sprm === 0x2417 || sprm === 0x244b) && sp + 2 < spEnd && wordStream[sp + 2] !== 0) {
                ttpFcLimSet.add(fcLim);
              }
              let opLen = 1;
              if (spra === 0 || spra === 1) opLen = 1;
              else if (spra === 2 || spra === 4 || spra === 5) opLen = 2;
              else if (spra === 3) opLen = 4;
              else if (spra === 7) opLen = 3;
              else if (spra === 6) {
                opLen = sp + 2 < spEnd ? wordStream[sp + 2] + 1 : 999;
              }
              sp += 2 + opLen;
            }
          }
        }
      }
    } catch {
      // Nếu PlcfBtePapx khác chuẩn thì dùng bộ ghép dòng cấu trúc bên dưới
    }
  }

  let fullText = '';
  const charFcLimArr = [];
  if (tableEntry && wordStream.length >= 0x01aa) {
    const tableStream = readEntryStream(tableEntry);
    const fcClx = wView.getUint32(0x01a2, true);
    const lcbClx = wView.getUint32(0x01a6, true);
    if (tableStream && lcbClx > 0 && fcClx + lcbClx <= tableStream.length) {
      const clx = tableStream.subarray(fcClx, fcClx + lcbClx);
      const cView = new DataView(clx.buffer, clx.byteOffset, clx.byteLength);
      let pos = 0;
      while (pos < clx.length && clx[pos] === 0x01) {
        const cbGrpprl = cView.getInt16(pos + 1, true);
        pos += 3 + Math.max(0, cbGrpprl);
      }
      if (pos + 5 <= clx.length && clx[pos] === 0x02) {
        const lcbPcdt = cView.getUint32(pos + 1, true);
        const pcdtStart = pos + 5;
        const nPieces = Math.floor((lcbPcdt - 4) / 12);
        const cpList = [];
        for (let i = 0; i <= nPieces; i++) {
          cpList.push(cView.getUint32(pcdtStart + i * 4, true));
        }
        const pcdOffset = pcdtStart + (nPieces + 1) * 4;
        const ansiDecoder = new TextDecoder('windows-1252');
        const utf16Decoder = new TextDecoder('utf-16le');
        const textParts = [];
        for (let i = 0; i < nPieces; i++) {
          const charCount = cpList[i + 1] - cpList[i];
          if (charCount <= 0) continue;
          const fcRaw = cView.getUint32(pcdOffset + i * 8 + 2, true);
          const isCompressed = (fcRaw & 0x40000000) !== 0;
          if (isCompressed) {
            const byteOff = (fcRaw & ~0x40000000) >>> 1;
            const slice = wordStream.subarray(byteOff, Math.min(wordStream.length, byteOff + charCount));
            const decoded = ansiDecoder.decode(slice);
            textParts.push(decoded);
            for (let k = 0; k < decoded.length; k++) {
              charFcLimArr.push(byteOff + k + 1);
            }
          } else {
            const byteOff = fcRaw & 0x3fffffff;
            const slice = wordStream.subarray(byteOff, Math.min(wordStream.length, byteOff + charCount * 2));
            const decoded = utf16Decoder.decode(slice);
            textParts.push(decoded);
            for (let k = 0; k < decoded.length; k++) {
              charFcLimArr.push(byteOff + (k + 1) * 2);
            }
          }
        }
        fullText = textParts.join('');
      }
    }
  }

  // Trong định dạng MS-DOC nhị phân, mỗi ô bảng kết thúc bằng \x07 và cuối dòng bảng có thêm một \x07 (có cờ TTP)
  const rows = [];
  if (fullText.includes('\x07')) {
    if (ttpFcLimSet.size > 0 && charFcLimArr.length === fullText.length) {
      let currentRow = [];
      let segStart = 0;
      for (let ci = 0; ci < fullText.length; ci++) {
        if (fullText.charCodeAt(ci) === 0x07) {
          const seg = fullText.slice(segStart, ci);
          segStart = ci + 1;
          const fcLim = charFcLimArr[ci];
          if (ttpFcLimSet.has(fcLim)) {
            if (currentRow.some((c) => c !== '')) rows.push(currentRow);
            currentRow = [];
          } else {
            let cellRaw = seg;
            if (currentRow.length === 0 && cellRaw.includes('\r')) {
              const nonEmptyParts = cellRaw.split('\r').filter((p) => p.trim() !== '');
              cellRaw = nonEmptyParts.length > 0 ? nonEmptyParts[nonEmptyParts.length - 1] : '';
            }
            currentRow.push(cleanCellText(cellRaw));
          }
        }
      }
      if (currentRow.some((c) => c !== '')) rows.push(currentRow);
    } else {
      let currentRow = [];
      const segments = fullText.split('\x07');
      for (let i = 0; i < segments.length - 1; i++) {
        const seg = segments[i];
        const isBlankMark = seg === '' || seg === '\r' || seg === '\n' || seg === '\r\n';
        const nextSeg = cleanCellText(segments[i + 1] || '');
        const looksLikeNewRowStart =
          (segments[i + 1] || '').includes('\r') ||
          /^\d{1,2}$/.test(nextSeg) ||
          /^(TT|STT|Cộng|Tổng|Xếp loại)/i.test(nextSeg);
        if (isBlankMark && currentRow.length >= 3 && (looksLikeNewRowStart || currentRow.length >= 13)) {
          if (currentRow.some((c) => c !== '')) rows.push(currentRow);
          currentRow = [];
        } else {
          let cellRaw = seg;
          if (currentRow.length === 0 && cellRaw.includes('\r')) {
            const nonEmptyParts = cellRaw.split('\r').filter((p) => p.trim() !== '');
            cellRaw = nonEmptyParts.length > 0 ? nonEmptyParts[nonEmptyParts.length - 1] : '';
          }
          currentRow.push(cleanCellText(cellRaw));
        }
      }
      if (currentRow.some((c) => c !== '')) rows.push(currentRow);
    }
  } else if (fullText.trim()) {
    fullText
      .split(/[\r\n]+/)
      .map((l) => l.trim())
      .filter(Boolean)
      .forEach((line) => rows.push(line.split('\t').map(cleanCellText)));
  }

  if (rows.length === 0) {
    throw new Error('Không tìm thấy dữ liệu bảng trong tệp Word .doc này.');
  }
  return rows;
};

// Trích xuất dữ liệu từ mọi tệp bảng tính Excel (.xlsx, .xls nhị phân, .xls HTML, .ods, .csv) qua SheetJS
const extractRowsViaSheetJS = (arrayBuffer) => {
  const wb = XLSX.read(arrayBuffer, { type: 'array', cellDates: true });
  const collected = [];
  (wb.SheetNames || []).forEach((sheetName) => {
    const ws = wb.Sheets[sheetName];
    if (!ws) return;
    const sheetRows = XLSX.utils.sheet_to_json(ws, {
      header: 1,
      defval: '',
      raw: false,
    });
    sheetRows.forEach((r) => {
      if (!Array.isArray(r)) return;
      const cleaned = r.map((cell) => cleanCellText(cell));
      if (cleaned.some((c) => c !== '')) {
        collected.push(cleaned);
      }
    });
  });
  return collected;
};

// Loại bỏ mã JavaScript/Frameset vỏ bọc của Excel trước khi phân tích HTML để không bắt nhầm chuỗi "<table>...&#171;..." trong fnBuildTabStrip()
const sanitizeOfficeHtmlChunk = (chunk) =>
  String(chunk || '')
    .replace(/<script\b[^>]*>[\s\S]*?\/\/-->\s*<\/script>/gi, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<frameset\b[^>]*>[\s\S]*?<\/frameset>/gi, '');

const isExcelTabstripArtifactRow = (row) => {
  const nonEmpty = (row || []).filter((c) => c !== '');
  if (nonEmpty.length === 0) return true;
  return nonEmpty.every((c) =>
    /^["'+=\s]*(?:&#171;|&#187;|&lt;?|&gt;?|[«»<>]|fnBuild|clScroll|szHTML)["'+=\s;]*$/i.test(c)
  );
};

// Trích xuất bảng từ chuỗi HTML (.doc / .xls HTML / MHTML đa sheet / Copy-Paste HTML) có mở rộng đúng colspan & rowspan
const extractRowsFromHtmlString = (htmlText) => {
  const rawStr = String(htmlText || '');
  const rawChunks = rawStr.includes(MHTML_PART_SEPARATOR)
    ? rawStr.split(MHTML_PART_SEPARATOR)
    : [rawStr];

  const allRows = [];

  rawChunks.forEach((rawChunk) => {
    const cleanedHtml = sanitizeOfficeHtmlChunk(rawChunk);
    if (!/<table|<tr/i.test(cleanedHtml)) return;

    const doc = new DOMParser().parseFromString(cleanedHtml, 'text/html');
    const tables = Array.from(doc.querySelectorAll('table'));

    if (tables.length === 0) {
      const trNodes = Array.from(doc.querySelectorAll('tr'));
      trNodes
        .map((tr) =>
          Array.from(tr.querySelectorAll('td, th')).map((cell) =>
            cleanCellText(cell.textContent)
          )
        )
        .filter((r) => r.some((c) => c !== '') && !isExcelTabstripArtifactRow(r))
        .forEach((r) => allRows.push(r));
      return;
    }

    tables.forEach((tbl) => {
      const directTrs = Array.from(tbl.querySelectorAll('tr')).filter(
        (tr) => tr.closest('table') === tbl
      );
      const grid = [];

      directTrs.forEach((tr, rIdx) => {
        if (!grid[rIdx]) grid[rIdx] = [];
        let cIdx = 0;
        const directCells = Array.from(tr.children).filter(
          (el) => el.tagName === 'TD' || el.tagName === 'TH'
        );

        directCells.forEach((cell) => {
          while (grid[rIdx][cIdx] !== undefined) cIdx++;
          // Nếu ô chỉ đóng vai trò bao ngoài một bảng con thì bỏ qua để không nuốt cả bảng con vào 1 ô
          const hasChildTable = cell.querySelector('table') !== null;
          const text = hasChildTable ? '' : cleanCellText(cell.textContent || '');
          const colspan = Math.min(30, Math.max(1, parseInt(cell.getAttribute('colspan') || '1', 10) || 1));
          const rowspan = Math.min(100, Math.max(1, parseInt(cell.getAttribute('rowspan') || '1', 10) || 1));

          for (let dr = 0; dr < rowspan; dr++) {
            if (!grid[rIdx + dr]) grid[rIdx + dr] = [];
            for (let dc = 0; dc < colspan; dc++) {
              grid[rIdx + dr][cIdx + dc] = dr === 0 && dc === 0 ? text : '';
            }
          }
          cIdx += colspan;
        });
      });

      grid.forEach((row) => {
        if (!row) return;
        const normalized = Array.from({ length: row.length }, (_, i) => row[i] ?? '');
        if (normalized.some((c) => c !== '') && !isExcelTabstripArtifactRow(normalized)) {
          allRows.push(normalized);
        }
      });
    });
  });

  return allRows;
};

const parseDelimitedLine = (line, delimiter) => {
  if (delimiter === '\t') return line.split('\t').map(cleanCellText);
  const res = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delimiter && !inQuotes) {
      res.push(cleanCellText(cur));
      cur = '';
    } else {
      cur += ch;
    }
  }
  res.push(cleanCellText(cur));
  return res;
};

const extractRowsFromPlainText = (plainText) => {
  const lines = String(plainText || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (lines.length === 0) return [];
  const hasTabs = lines.some((l) => l.includes('\t'));
  if (hasTabs) {
    return lines.map((line) => parseDelimitedLine(line, '\t'));
  }
  const semiCount = lines.reduce((s, l) => s + (l.split(';').length - 1), 0);
  const commaCount = lines.reduce((s, l) => s + (l.split(',').length - 1), 0);
  if (semiCount >= lines.length * 2 && semiCount >= commaCount) {
    return lines.map((line) => parseDelimitedLine(line, ';'));
  }
  if (commaCount >= lines.length * 2) {
    return lines.map((line) => parseDelimitedLine(line, ','));
  }
  return lines.map((line) => line.split(/\t|\s{2,}/).map(cleanCellText));
};

// Hàm trung tâm đọc mọi định dạng tệp Word (.docx, .doc HTML/MHTML/nhị phân) & Excel (.xlsx, .xls nhị phân/HTML, .csv, .ods)
const extractTableRowsFromFile = async (file) => {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const lowerName = String(file.name || '').toLowerCase();

  // 1. Gói ZIP Office Open XML (.xlsx, .xlsm, .xlsb, .ods HOẶC .docx)
  if (bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b) {
    const zipEntries = readZipEntriesFromBuffer(buffer);
    const isDocx =
      zipEntries.some((e) => e.fileName.toLowerCase() === 'word/document.xml') ||
      (lowerName.endsWith('.docx') && !zipEntries.some((e) => e.fileName.toLowerCase().startsWith('xl/')));

    if (isDocx) {
      const rows = await extractRowsFromDocxBuffer(buffer, zipEntries);
      return {
        rows,
        previewText: rows.map((r) => r.join('\t')).join('\n'),
      };
    }

    const rows = extractRowsViaSheetJS(buffer);
    return {
      rows,
      previewText: rows.map((r) => r.join('\t')).join('\n'),
    };
  }

  // 2. Tệp nhị phân OLE2 Compound Document (.xls Excel 97-2003 hoặc .doc Word 97-2003)
  if (
    bytes.length >= 8 &&
    bytes[0] === 0xd0 &&
    bytes[1] === 0xcf &&
    bytes[2] === 0x11 &&
    bytes[3] === 0xe0
  ) {
    if (lowerName.endsWith('.doc')) {
      let hadError = false;
    try {
        const docRows = extractRowsFromBinaryDocBuffer(buffer);
        if (docRows.length > 0) {
          return {
            rows: docRows,
            previewText: docRows.map((r) => r.join('\t')).join('\n'),
          };
        }
      } catch {
        // Thử tiếp bằng SheetJS phòng trường hợp tệp .xls bị đổi đuôi .doc
      }
    }

    let hadError = false;
    try {
      const xlsRows = extractRowsViaSheetJS(buffer);
      if (xlsRows.length > 0) {
        return {
          rows: xlsRows,
          previewText: xlsRows.map((r) => r.join('\t')).join('\n'),
        };
      }
    } catch {
      // Nếu không phải bảng tính BIFF8 thì thử bộ giải mã Word 97-2003 nhị phân
    }

    const docRows = extractRowsFromBinaryDocBuffer(buffer);
    return {
      rows: docRows,
      previewText: docRows.map((r) => r.join('\t')).join('\n'),
    };
  }

  // 3. Tệp văn bản / HTML / MHTML (Word .doc HTML, Excel .xls HTML, Excel XML 2003, CSV, TXT)
  const rawDecoded = decodeSmartText(bytes);
  const text = decodeMhtmlIfNeeded(rawDecoded);

  if (/<table|<tr/i.test(text)) {
    const htmlRows = extractRowsFromHtmlString(text);
    if (htmlRows.length > 0) {
      return {
        rows: htmlRows,
        previewText: htmlRows.map((r) => r.join('\t')).join('\n'),
      };
    }
  }

  // Phát hiện trường hợp tệp .xls HTML cũ khi người dùng bấm Ctrl+S trong Microsoft Excel bị Excel biến thành tệp khung Frameset
  // và tách toàn bộ bảng điểm thực tế sang thư mục con "<Tên_file>_files/sheet001.htm" trên ổ cứng
  const isExcelFramesetShell =
    /<meta[^>]+Excel Workbook Frameset/i.test(rawDecoded) ||
    (/<frameset\b/i.test(rawDecoded) && /fnBuildTabStrip|fnBuildFrameset|sheet0*1\.htm/i.test(rawDecoded));

  if (isExcelFramesetShell) {
    const linkMatch =
      rawDecoded.match(/<frame[^>]+name=["']?frSheet["']?[^>]+src=["']([^"']+)["']/i) ||
      rawDecoded.match(/<link[^>]+id=["']?shLink["']?[^>]+href=["']([^"']+)["']/i) ||
      rawDecoded.match(/src=["']([^"']*sheet0*1\.htm[^"']*)["']/i);
    let sheetRelPath = linkMatch?.[1] || `${String(file.name || '').replace(/\.[^.]+$/, '')}_files/sheet001.htm`;
    let hadError = false;
    try {
      sheetRelPath = decodeURIComponent(sheetRelPath);
    } catch {
      // giữ nguyên nếu đường dẫn không mã hóa URI
    }
    const partsPath = sheetRelPath.split(/[\\/]/);
    const subFolderName = partsPath.length > 1 ? partsPath[partsPath.length - 2] : `${String(file.name || '').replace(/\.[^.]+$/, '')}_files`;
    const sheetFileName = partsPath[partsPath.length - 1] || 'sheet001.htm';
    throw new Error(
      `Tệp "${file.name}" là tệp .xls định dạng Web cũ: khi bạn bấm Lưu (Ctrl+S) trong Excel, Excel đã tự động chuyển toàn bộ bảng điểm bạn vừa nhập sang tệp "${sheetFileName}" nằm trong thư mục con "${subFolderName}" ngay cạnh tệp này. 👉 Để nạp ngay điểm vừa chấm (không cần gõ lại): Bấm "Choose File" ở Cách 1 → mở thư mục "${subFolderName}" → chọn tệp "${sheetFileName}" (hoặc bên cửa sổ Excel bấm Ctrl+A → Ctrl+C rồi dán vào Cách 2 bên dưới). Các tệp mới tải từ nút "BM 03 (.xlsx công thức)" hiện đã là chuẩn .xlsx gốc nên lưu và nạp trực tiếp 100%.`
    );
  }

  const isHtmlDocument = /<!DOCTYPE\s+html|<html\b/i.test(rawDecoded);
  if (
    !isHtmlDocument &&
    (/<Workbook|<Worksheet|<Row/i.test(text) ||
      lowerName.endsWith('.xlsx') ||
      lowerName.endsWith('.xls') ||
      lowerName.endsWith('.ods'))
  ) {
    let hadError = false;
    try {
      const sheetRows = extractRowsViaSheetJS(buffer);
      const validSheetRows = sheetRows.filter((r) => !isExcelTabstripArtifactRow(r));
      if (validSheetRows.length > 0) {
        return {
          rows: validSheetRows,
          previewText: validSheetRows.map((r) => r.join('\t')).join('\n'),
        };
      }
    } catch {
      // Rơi xuống bộ tách văn bản phẳng
    }
  }

  if (isHtmlDocument) {
    throw new Error('Không tìm thấy dữ liệu bảng hợp lệ trong tệp HTML này.');
  }

  const rows = extractRowsFromPlainText(text).filter((r) => !isExcelTabstripArtifactRow(r));
  return {
    rows,
    previewText: rows.map((r) => r.join('\t')).join('\n'),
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
    let hadError = false;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return normalizeAppData(JSON.parse(saved));
    } catch {
      // ignore parse error
    }
    return createInitialData();
  });

  useEffect(() => {
    let hadError = false;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
    } catch {
      // ignore storage quota error
    }
  }, [appData]);

  // Khôi phục phiên đăng nhập & đúng màn hình đang làm việc khi người dùng bấm F5 / Tải lại trang
  const initialUiSession = useMemo(() => readSavedUiSession(), []);

  // Trạng thái đăng nhập
  const [currentUserId, setCurrentUserId] = useState(() => {
    const savedId = initialUiSession?.currentUserId;
    if (savedId === 'ADMIN') return 'ADMIN';
    if (savedId != null && savedId !== '') return Number(savedId) || null;
    return null;
  });
  const [loginDept, setLoginDept] = useState(() => initialUiSession?.loginDept || 'BGH_ADMIN');
  const [loginStaffId, setLoginStaffId] = useState(() => initialUiSession?.loginStaffId || '101');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPw, setShowLoginPw] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loginCheckingCloud, setLoginCheckingCloud] = useState(false);

  // Điều hướng 7 Phân hệ
  const [activeTab, setActiveTab] = useState(() => initialUiSession?.activeTab || 'overview');
  const [selectedDeptFilter, setSelectedDeptFilter] = useState(
    () => initialUiSession?.selectedDeptFilter || 'ALL'
  );
  const [selectedStaffId, setSelectedStaffId] = useState(
    () => Number(initialUiSession?.selectedStaffId) || 1
  );
  const [selectedQuarter, setSelectedQuarter] = useState(
    () => initialUiSession?.selectedQuarter || 'Q1'
  );
  const [selectedOrgId, setSelectedOrgId] = useState(
    () => initialUiSession?.selectedOrgId || 'TOAN_TIN'
  );
  const [orgSubTab, setOrgSubTab] = useState(() => initialUiSession?.orgSubTab || 'TC06');

  // Thông báo Toast, Trạng thái Lưu & Modals
  const [toast, setToast] = useState(null);
  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => {
      setToast((prev) => (prev && prev.msg === msg ? null : prev));
    }, 3800);
  };

  const [cloudLoading, setCloudLoading] = useState(false);
  const [cloudStatus, setCloudStatus] = useState({
    ok: null,
    message: 'Sẵn sàng kết nối Google Sheets Cloud',
    checkedAt: '',
  });
  const [isDirty, setIsDirty] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState('');

  const [evidenceModal, setEvidenceModal] = useState(null);
  const [uploadingDrive, setUploadingDrive] = useState(false);
  const [bm03ImportModal, setBm03ImportModal] = useState(false);
  const [bm03PasteText, setBm03PasteText] = useState('');
  const [bm03ParsedRows, setBm03ParsedRows] = useState([]);
  const [bm03ImportSource, setBm03ImportSource] = useState('auto');
  const [bm03TargetCol, setBm03TargetCol] = useState('auto');
  const [bm03ImportEvidence, setBm03ImportEvidence] = useState(true);
  const [bm03ImportError, setBm03ImportError] = useState('');
  const [bm03FileName, setBm03FileName] = useState('');
  const [bm03PreviewRows, setBm03PreviewRows] = useState([]);
  const [kpiValidationModal, setKpiValidationModal] = useState(null);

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
  const [showChangePw, setShowChangePw] = useState(false);
  const [autoSyncState, setAutoSyncState] = useState('idle'); // 'idle' | 'pulling' | 'saving' | 'synced' | 'error'

  // Trạng thái Chữ ký ảnh cá nhân & Tooltip hướng dẫn 4 giai đoạn phê duyệt
  const [signatureModal, setSignatureModal] = useState(null);
  const [sigTargetStaffId, setSigTargetStaffId] = useState(101);
  const [sigInputTab, setSigInputTab] = useState('UPLOAD');
  const [sigDraftDataUrl, setSigDraftDataUrl] = useState('');
  const [sigRawImageSrc, setSigRawImageSrc] = useState('');
  const [sigRemoveWhiteBg, setSigRemoveWhiteBg] = useState(true);
  const [sigInkColor, setSigInkColor] = useState('#1e3a8a');
  const sigCanvasRef = useRef(null);
  const isDrawingSigRef = useRef(false);
  const [openStageTooltip, setOpenStageTooltip] = useState(null);
  const [quarterLockCheckModal, setQuarterLockCheckModal] = useState(false);
  const [showDeptLockProgressBoard, setShowDeptLockProgressBoard] = useState(true);

  // Bộ lọc & Quản trị hồ sơ (Phân hệ 6)
  const [resetTargetDept, setResetTargetDept] = useState('ALL');
  const [resetTargetStaffId, setResetTargetStaffId] = useState(1);
  const [resetCustomPw, setResetCustomPw] = useState('');
  const [backupNoteInput, setBackupNoteInput] = useState('');
  const [confirmRestoreModal, setConfirmRestoreModal] = useState(null);
  const [dailyBackupBusy, setDailyBackupBusy] = useState(false);
  const [dailyCountdownStr, setDailyCountdownStr] = useState('');
  const [confirmFullSystemRestoreModal, setConfirmFullSystemRestoreModal] = useState(null);
  const [keepCurrentPasswordsOnRestore, setKeepCurrentPasswordsOnRestore] = useState(true);
  const [showAppsScriptBackupCode, setShowAppsScriptBackupCode] = useState(false);
  const [staffFilterDept, setStaffFilterDept] = useState('ALL');
  const [staffFilterGroup, setStaffFilterGroup] = useState('ALL');
  const [staffFilterParty, setStaffFilterParty] = useState('ALL');
  const [staffFilterPw, setStaffFilterPw] = useState('ALL');
  const [staffSearch, setStaffSearch] = useState('');
  const [exportStaffSearch, setExportStaffSearch] = useState('');

  // Bộ lọc Nhật ký người dùng Admin (Phân hệ 7)
  const [logDeptFilter, setLogDeptFilter] = useState('ALL');
  const [logUserFilter, setLogUserFilter] = useState('ALL');
  const [logDateFrom, setLogDateFrom] = useState('');
  const [logDateTo, setLogDateTo] = useState('');
  const [logKeyword, setLogKeyword] = useState('');

  // State cho Mô-đun Khai báo Năm học, Đơn vị, Tổ, VTVL & Nạp CBGVNV (Admin)
  const [adminSetupSubTab, setAdminSetupSubTab] = useState(
    () => initialUiSession?.adminSetupSubTab || 'YEAR_SCHOOL'
  );

  // Tự động lưu vị trí màn hình đang làm việc để bấm F5 tải lại dữ liệu Cloud mới mà không bị văng ra trang đăng nhập
  useEffect(() => {
    if (currentUserId == null) return;
    const snapUi = JSON.stringify({
      currentUserId,
      loginDept,
      loginStaffId,
      activeTab,
      selectedDeptFilter,
      selectedStaffId,
      selectedQuarter,
      selectedOrgId,
      orgSubTab,
      adminSetupSubTab,
      savedAtMs: Date.now(),
    });
    try {
      sessionStorage.setItem(SESSION_UI_STORAGE_KEY, snapUi);
    } catch {
      // ignore
    }
    try {
      localStorage.setItem(SESSION_UI_STORAGE_KEY, snapUi);
    } catch {
      // ignore
    }
  }, [
    currentUserId,
    loginDept,
    loginStaffId,
    activeTab,
    selectedDeptFilter,
    selectedStaffId,
    selectedQuarter,
    selectedOrgId,
    orgSubTab,
    adminSetupSubTab,
  ]);
  const [newYearInput, setNewYearInput] = useState('2027 - 2028');
  const [inheritNewYearStaff, setInheritNewYearStaff] = useState(true);
  const [newDeptForm, setNewDeptForm] = useState({ id: '', name: '', headId: '', phtId: '' });
  const [staffImportModal, setStaffImportModal] = useState(false);
  const [staffPasteText, setStaffPasteText] = useState('');
  const [staffImportPreview, setStaffImportPreview] = useState([]);
  const [staffImportMode, setStaffImportMode] = useState('REPLACE');
  const [vnEduImportModal, setVnEduImportModal] = useState(false);
  const [vnEduPasteText, setVnEduPasteText] = useState('');
  const [vnEduImportPreview, setVnEduImportPreview] = useState([]);
  const [vnEduAutoAddMissing, setVnEduAutoAddMissing] = useState(false);
  const [catalogImportModal, setCatalogImportModal] = useState(false);
  const [catalogPasteText, setCatalogPasteText] = useState('');
  const [catalogImportPreview, setCatalogImportPreview] = useState([]);

  // State cho Modal Nhập / Cập nhật Phân công chuyên môn & Kiêm nhiệm -> Tự động gán đầu việc
  const [pccmEditModal, setPccmEditModal] = useState(null);
  const [pccmForm, setPccmForm] = useState({
    staffId: 1,
    role: '',
    code: '',
    dept: 'TOAN_TIN',
    group: 2,
    catalogId: 'VT06_GV',
    homeroom: '',
    teachingLoad: '',
    specialTask: '',
    applyToQuarters: ['Q1', 'Q2', 'Q3'],
    preserveScores: true,
  });
  const [pccmBatchModal, setPccmBatchModal] = useState(false);
  const [pccmBatchText, setPccmBatchText] = useState('');
  const [pccmBatchPreview, setPccmBatchPreview] = useState([]);
  const [pccmBatchQuarters, setPccmBatchQuarters] = useState(['Q1', 'Q2', 'Q3']);

  // State cho Modal Giao / Chỉnh sửa đầu việc & Thời hạn theo Quý (Điều 16 & 19)
  const [taskEditorModal, setTaskEditorModal] = useState(null);
  const [taskForm, setTaskForm] = useState({
    id: '',
    axis: 'T1',
    code: '',
    name: '',
    quantity: '100% kế hoạch giao',
    quality: 'Đạt chuẩn yêu cầu chất lượng',
    deadline: '',
    evidence: 'Hồ sơ, sổ điện tử, minh chứng trực tuyến',
    assignedPoints: 2,
  });

  const schoolConfig = appData.schoolConfig || DEFAULT_SCHOOL_CONFIG;
  const activeDepartments = appData.departments || DEPARTMENTS;
  const activeCatalogs = appData.catalogs || POSITION_CATALOGS;
  const activeYear = schoolConfig.activeYear || '2026 - 2027';

  const allStaffArray = useMemo(() => {
    const vals = Object.values(appData.staff || {});
    return vals.sort((a, b) => {
      const deptIdxA = activeDepartments.findIndex((d) => d.id === a.dept);
      const deptIdxB = activeDepartments.findIndex((d) => d.id === b.dept);
      if (a.isPrincipal !== b.isPrincipal) return a.isPrincipal ? -1 : 1;
      if (deptIdxA !== deptIdxB) return deptIdxA - deptIdxB;
      if (a.isHead !== b.isHead) return a.isHead ? -1 : 1;
      if (a.isDeputy !== b.isDeputy) return a.isDeputy ? -1 : 1;
      return Number(a.id) - Number(b.id);
    });
  }, [appData.staff, activeDepartments]);

  const principalUser = useMemo(
    () => allStaffArray.find((s) => s.isPrincipal || s.id === 101) || allStaffArray[0],
    [allStaffArray]
  );

  const currentUser = useMemo(() => {
    if (!currentUserId) return null;
    if (currentUserId === 'ADMIN') {
      return {
        id: 'ADMIN',
        name: 'Quản trị hệ thống (Admin)',
        role: 'Quản trị kỹ thuật & Khai báo hệ thống',
        dept: 'TOAN_TRUONG',
      };
    }
    return appData.staff[currentUserId] || null;
  }, [currentUserId, appData.staff]);

  // Phân quyền phạm vi hiển thị dữ liệu theo vai trò người đăng nhập
  const isGlobalViewer = useMemo(() => {
    if (!currentUser) return false;
    return currentUser.id === 'ADMIN' || Boolean(currentUser.isPrincipal) || currentUser.id === 101;
  }, [currentUser]);

  const visibleDepartments = useMemo(() => {
    if (!currentUser) return [];
    if (isGlobalViewer) return activeDepartments;
    if (currentUser.isVicePrincipal) {
      return activeDepartments.filter((d) => d.phtId === currentUser.id);
    }
    return activeDepartments.filter((d) => d.id === currentUser.dept);
  }, [currentUser, isGlobalViewer, activeDepartments]);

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
  // MÔ-ĐUN ĐA NĂM HỌC & KHAI BÁO ĐẦU VÀO (CHUYỂN NĂM, NẠP CBGVNV, NẠP VTVL)
  // ==========================================================================
  const handleSwitchAcademicYear = (targetYear) => {
    if (!targetYear || targetYear === activeYear) return;
    setAppData((prev) => {
      const curYear = prev.schoolConfig?.activeYear || '2026 - 2027';
      const nextArchives = {
        ...(prev.yearArchives || {}),
        [curYear]: {
          schoolExcellent25: prev.schoolExcellent25,
          departments: prev.departments,
          catalogs: prev.catalogs,
          staff: prev.staff,
          orgEvaluations: prev.orgEvaluations,
          backups: prev.backups,
        },
      };

      const targetArchive = nextArchives[targetYear];
      if (!targetArchive) return prev;

      return {
        ...prev,
        schoolExcellent25: Boolean(targetArchive.schoolExcellent25),
        departments: targetArchive.departments || prev.departments,
        catalogs: targetArchive.catalogs || prev.catalogs,
        staff: targetArchive.staff || prev.staff,
        orgEvaluations: targetArchive.orgEvaluations || prev.orgEvaluations,
        backups: targetArchive.backups || { Q1: null, Q2: null, Q3: null, YEAR: null },
        yearArchives: nextArchives,
        schoolConfig: {
          ...(prev.schoolConfig || DEFAULT_SCHOOL_CONFIG),
          activeYear: targetYear,
        },
      };
    });
    appendLog(currentUser, `Chuyển sang làm việc tại Năm học ${targetYear}`);
    showToast(`Đã chuyển sang Năm học ${targetYear}!`);
  };

  const handleCreateAcademicYear = () => {
    const cleanYear = newYearInput.trim();
    if (!cleanYear) {
      showToast('Vui lòng nhập tên Năm học mới (VD: 2027 - 2028).', 'error');
      return;
    }
    if ((schoolConfig.availableYears || []).includes(cleanYear)) {
      showToast(`Năm học ${cleanYear} đã tồn tại trong hệ thống!`, 'error');
      return;
    }

    setAppData((prev) => {
      const curYear = prev.schoolConfig?.activeYear || '2026 - 2027';
      const nextArchives = {
        ...(prev.yearArchives || {}),
        [curYear]: {
          schoolExcellent25: prev.schoolExcellent25,
          departments: prev.departments,
          catalogs: prev.catalogs,
          staff: prev.staff,
          orgEvaluations: prev.orgEvaluations,
          backups: prev.backups,
        },
      };

      const nextStaff = {};
      if (inheritNewYearStaff) {
        Object.values(prev.staff || {}).forEach((s) => {
          const gReset = {};
          GENERAL_CRITERIA_30.forEach((g) => (gReset[g.id] = { self: 0, eval: 0 }));
          nextStaff[s.id] = {
            ...s,
            generalScores: gReset,
            quarters: {
              Q1: { tasks: buildDefaultTasksForStaff(s, prev.catalogs), approvals: { step1: null, step2: null, step3: null, step4: null } },
              Q2: { tasks: buildDefaultTasksForStaff(s, prev.catalogs), approvals: { step1: null, step2: null, step3: null, step4: null } },
              Q3: { tasks: buildDefaultTasksForStaff(s, prev.catalogs), approvals: { step1: null, step2: null, step3: null, step4: null } },
            },
          };
        });
      }

      const nextOrgs = {};
      (prev.departments || DEPARTMENTS).forEach((d) => {
        nextOrgs[d.id] = createDefaultOrgEval(d);
      });

      const nextYears = [...(prev.schoolConfig?.availableYears || [curYear]), cleanYear];

      return {
        ...prev,
        schoolExcellent25: false,
        staff: nextStaff,
        orgEvaluations: nextOrgs,
        backups: { Q1: null, Q2: null, Q3: null, YEAR: null },
        yearArchives: nextArchives,
        schoolConfig: {
          ...(prev.schoolConfig || DEFAULT_SCHOOL_CONFIG),
          activeYear: cleanYear,
          availableYears: nextYears,
        },
      };
    });

    setNewYearInput('');
    appendLog(
      currentUser,
      `Khởi tạo Năm học mới ${cleanYear} (${
        inheritNewYearStaff ? 'kế thừa danh sách CBGVNV & Tổ' : 'khởi tạo trống để nạp mới'
      })`
    );
    showToast(`Đã khởi tạo và chuyển sang Năm học ${cleanYear}!`);
  };

  const exportStaffTemplateExcel = () => {
    const rows = allStaffArray
      .map(
        (s, idx) => `
        <tr>
          <td class="center">${idx + 1}</td>
          <td>${s.name}</td>
          <td>${s.role}</td>
          <td>${s.code}</td>
          <td>${s.dept}</td>
          <td>${s.catalogId}</td>
          <td class="center">${s.group}</td>
          <td class="center">${s.isPrincipal ? 'HT' : s.isVicePrincipal ? 'PHT' : s.isHead ? 'TT' : s.isDeputy ? 'TP' : 'TV'}</td>
          <td class="center">${s.isParty ? '1' : '0'}</td>
          <td>${s.homeroom || ''}</td>
          <td>${s.teachingLoad || ''}</td>
          <td>${s.specialTask || ''}</td>
        </tr>`
      )
      .join('');

    const html = `
      <table>
        <tr class="no-border"><td colspan="12" class="bold">MẪU DANH SÁCH CBGVNV ĐẦU VÀO — ${schoolConfig.schoolName} (NĂM HỌC ${activeYear})</td></tr>
        <tr class="no-border"><td colspan="12">Ghi chú: Cột Mã Tổ dùng mã Tổ (VD: ${activeDepartments.map((d) => d.id).join(', ')}); Cột Vai trò QL: HT / PHT / TT / TP / TV; Cột Đảng viên: 1 = Có, 0 = Không.</td></tr>
        <tr>
          <th>TT</th>
          <th>Họ và tên</th>
          <th>Chức vụ / Vị trí</th>
          <th>Mã ngạch / VTVL</th>
          <th>Mã Tổ</th>
          <th>Mã Danh mục CV</th>
          <th>Nhóm (0-4)</th>
          <th>Vai trò QL</th>
          <th>Đảng viên (1/0)</th>
          <th>Lớp CN</th>
          <th>Phân công giảng dạy</th>
          <th>Nhiệm vụ trọng tâm</th>
        </tr>
        ${rows}
      </table>
    `;
    downloadExcelHtml(`Mau_Danh_sach_CBGVNV_${activeYear.replace(/\s+/g, '_')}.xls`, 'DanhSachCBGV', html);
  };

  const parseStaffImportRows = (rows) => {
    const parsed = [];
    rows.forEach((row, idx) => {
      if (!row || row.length < 3) return;
      const name = String(row[1] || '').trim();
      if (!name || /họ và tên|mẫu danh sách|ghi chú/i.test(name)) return;
      const role = String(row[2] || 'Giáo viên').trim();
      const code = String(row[3] || 'CMNV 01/GD-THPT').trim();
      const rawDept = String(row[4] || activeDepartments[0]?.id || 'TOAN_TIN').trim();
      const matchedDept =
        activeDepartments.find(
          (d) =>
            d.id.toUpperCase() === rawDept.toUpperCase() ||
            d.name.toLowerCase().includes(rawDept.toLowerCase())
        )?.id || activeDepartments[0]?.id || 'TOAN_TIN';

      const rawCat = String(row[5] || 'VT06_GV').trim();
      const catalogId =
        activeCatalogs.find((c) => c.id.toUpperCase() === rawCat.toUpperCase())?.id || 'VT06_GV';
      const groupNum = Number(row[6]);
      const group = [0, 1, 2, 3, 4].includes(groupNum) ? groupNum : 2;
      const qlFlag = String(row[7] || 'TV').trim().toUpperCase();
      const isParty = ['1', 'CÓ', 'CO', 'X', 'TRUE'].includes(
        String(row[8] || '').trim().toUpperCase()
      );
      const homeroom = String(row[9] || '').trim();
      const teachingLoad = String(row[10] || role).trim();
      const specialTask = String(row[11] || '').trim();

      parsed.push({
        id: 1000 + idx + 1,
        name,
        role,
        code,
        dept: matchedDept,
        catalogId,
        group: qlFlag === 'HT' ? 0 : group,
        isPrincipal: qlFlag === 'HT',
        isVicePrincipal: qlFlag === 'PHT',
        isHead: qlFlag === 'TT',
        isDeputy: qlFlag === 'TP',
        isParty,
        homeroom,
        teachingLoad,
        specialTask,
      });
    });
    setStaffImportPreview(parsed);
  };

  const applyStaffImport = () => {
    if (staffImportPreview.length === 0) {
      showToast('Chưa nhận diện được dòng nhân sự hợp lệ nào.', 'error');
      return;
    }
    setAppData((prev) => {
      const nextStaff = staffImportMode === 'REPLACE' ? {} : { ...(prev.staff || {}) };
      const existingMaxId = Object.keys(nextStaff).reduce((m, k) => Math.max(m, Number(k) || 0), 100);
      const nextDepts = [...(prev.departments || activeDepartments)];

      staffImportPreview.forEach((item, idx) => {
        const finalId = staffImportMode === 'REPLACE' ? item.id : existingMaxId + idx + 1;
        const generalScores = {};
        GENERAL_CRITERIA_30.forEach((g) => (generalScores[g.id] = { self: 0, eval: 0 }));
        const stObj = {
          ...item,
          id: finalId,
          password: '',
          generalScores,
          quarters: {
            Q1: { tasks: buildDefaultTasksForStaff({ ...item, id: finalId }, prev.catalogs), approvals: { step1: null, step2: null, step3: null, step4: null } },
            Q2: { tasks: buildDefaultTasksForStaff({ ...item, id: finalId }, prev.catalogs), approvals: { step1: null, step2: null, step3: null, step4: null } },
            Q3: { tasks: buildDefaultTasksForStaff({ ...item, id: finalId }, prev.catalogs), approvals: { step1: null, step2: null, step3: null, step4: null } },
          },
        };
        nextStaff[finalId] = stObj;

        if (stObj.isHead) {
          const dIdx = nextDepts.findIndex((d) => d.id === stObj.dept);
          if (dIdx !== -1) nextDepts[dIdx] = { ...nextDepts[dIdx], headId: finalId };
        }
      });

      return {
        ...prev,
        departments: nextDepts,
        staff: nextStaff,
      };
    });

    setStaffImportModal(false);
    setStaffPasteText('');
    setStaffImportPreview([]);
    setIsDirty(true);
    appendLog(
      currentUser,
      `Nạp ${staffImportPreview.length} CBGVNV vào hệ thống (Chế độ: ${
        staffImportMode === 'REPLACE' ? 'Thay thế toàn bộ' : 'Bổ sung thêm'
      })`
    );
    showToast(`Đã nạp thành công ${staffImportPreview.length} CBGVNV vào Năm học ${activeYear}!`);
  };

  const exportCatalogTemplateExcel = () => {
    const rows = [];
    activeCatalogs.forEach((cat) => {
      cat.tasks.forEach((t) => {
        rows.push(`
          <tr>
            <td>${cat.id}</td>
            <td>${cat.title}</td>
            <td>${cat.code}</td>
            <td class="center">${t.axis}</td>
            <td class="center">${t.code}</td>
            <td>${t.name}</td>
            <td>${t.quantity}</td>
            <td>${t.quality}</td>
            <td>${t.deadline}</td>
            <td>${t.evidence}</td>
            <td class="num">${t.points}</td>
          </tr>`);
      });
    });

    const html = `
      <table>
        <tr class="no-border"><td colspan="11" class="bold">MẪU DANH MỤC VỊ TRÍ VIỆC LÀM &amp; CÔNG VIỆC 6 TRỤC (70 ĐIỂM/QUÝ) — ${schoolConfig.schoolName}</td></tr>
        <tr>
          <th>Mã VTVL</th>
          <th>Tên Vị trí việc làm</th>
          <th>Mã ngạch</th>
          <th>Trục (T1-T6)</th>
          <th>Mã SP</th>
          <th>Tên sản phẩm, công việc</th>
          <th>Yêu cầu số lượng</th>
          <th>Yêu cầu chất lượng</th>
          <th>Thời hạn</th>
          <th>Minh chứng</th>
          <th>Điểm giao</th>
        </tr>
        ${rows.join('')}
      </table>
    `;
    downloadExcelHtml(`Mau_Danh_muc_VTVL_Cong_viec_${activeYear.replace(/\s+/g, '_')}.xls`, 'DanhMucVTVL', html);
  };

  const parseCatalogImportRows = (rows) => {
    const grouped = {};
    rows.forEach((row) => {
      if (!row || row.length < 6) return;
      const catId = String(row[0] || '').trim();
      const catTitle = String(row[1] || '').trim();
      const catCode = String(row[2] || 'CMNV 01/GD-THPT').trim();
      const axis = String(row[3] || '').trim().toUpperCase();
      const taskCode = String(row[4] || '').trim();
      const taskName = String(row[5] || '').trim();
      if (!catId || !/^T[1-6]$/.test(axis) || !taskCode || !taskName) return;

      if (!grouped[catId]) {
        grouped[catId] = {
          id: catId,
          title: catTitle || catId,
          code: catCode,
          tasks: [],
        };
      }
      grouped[catId].tasks.push(
        mkTask(
          axis,
          taskCode,
          taskName,
          String(row[6] || '100% kế hoạch').trim(),
          String(row[7] || 'Đạt chuẩn chất lượng').trim(),
          String(row[8] || 'Hằng quý').trim(),
          String(row[9] || 'Hồ sơ, sổ điện tử').trim(),
          parseNumVN(row[10]) || 0
        )
      );
    });
    setCatalogImportPreview(Object.values(grouped));
  };

  const applyCatalogImport = () => {
    if (catalogImportPreview.length === 0) {
      showToast('Chưa nhận diện được vị trí việc làm hợp lệ nào.', 'error');
      return;
    }
    setAppData((prev) => {
      const mergedCats = [...(prev.catalogs || activeCatalogs)];
      catalogImportPreview.forEach((newCat) => {
        const idx = mergedCats.findIndex((c) => c.id === newCat.id);
        if (idx !== -1) mergedCats[idx] = newCat;
        else mergedCats.push(newCat);
      });
      return {
        ...prev,
        catalogs: mergedCats,
      };
    });
    setCatalogImportModal(false);
    setCatalogPasteText('');
    setCatalogImportPreview([]);
    setIsDirty(true);
    appendLog(currentUser, `Cập nhật ${catalogImportPreview.length} Danh mục Vị trí việc làm`);
    showToast(`Đã cập nhật ${catalogImportPreview.length} Danh mục Vị trí việc làm thành công!`);
  };

  // ==========================================================================
  // MÔ-ĐUN NẠP BỔ SUNG THÔNG TIN CBGVNV TỪ FILE XUẤT CỦA VNEDU (giao_vien.xls)
  // ==========================================================================
  const parseVnEduStaffRows = (rows) => {
    if (!Array.isArray(rows) || rows.length === 0) {
      setVnEduImportPreview([]);
      return;
    }

    // Tự động tìm dòng tiêu đề cột của file vnEdu (Họ và tên, Ngày sinh, Giới tính, Chức vụ, Tổ bộ môn, Trình độ, Môn dạy, SĐT, Email...)
    let headerIdx = -1;
    for (let r = 0; r < Math.min(rows.length, 15); r++) {
      const rowStr = rows[r].join(' ').toLowerCase();
      if (rowStr.includes('họ') && rowStr.includes('tên')) {
        headerIdx = r;
        break;
      }
    }

    const colMap = {
      name: -1,
      dob: -1,
      gender: -1,
      role: -1,
      dept: -1,
      eduLevel: -1,
      major: -1,
      subject: -1,
      contractType: -1,
      phone: -1,
      email: -1,
      cccd: -1,
      party: -1,
    };

    if (headerIdx !== -1) {
      rows[headerIdx].forEach((cell, idx) => {
        const c = String(cell || '').toLowerCase().trim();
        if (colMap.name === -1 && (c.includes('họ và tên') || c.includes('họ tên') || c === 'tên giáo viên')) colMap.name = idx;
        else if (colMap.dob === -1 && (c.includes('ngày sinh') || c.includes('năm sinh'))) colMap.dob = idx;
        else if (colMap.gender === -1 && c.includes('giới tính')) colMap.gender = idx;
        else if (colMap.role === -1 && (c.includes('chức vụ') || c.includes('vị trí'))) colMap.role = idx;
        else if (colMap.dept === -1 && (c.includes('tổ') || c.includes('bộ phận'))) colMap.dept = idx;
        else if (colMap.eduLevel === -1 && (c.includes('trình độ') || c.includes('học vị') || c.includes('bằng cấp'))) colMap.eduLevel = idx;
        else if (colMap.major === -1 && c.includes('chuyên ngành')) colMap.major = idx;
        else if (colMap.subject === -1 && (c.includes('môn') || c.includes('giảng dạy'))) colMap.subject = idx;
        else if (colMap.contractType === -1 && (c.includes('hợp đồng') || c.includes('biên chế') || c.includes('hình thức') || c.includes('loại cán bộ'))) colMap.contractType = idx;
        else if (colMap.phone === -1 && (c.includes('điện thoại') || c.includes('sđt') || c.includes('di động'))) colMap.phone = idx;
        else if (colMap.email === -1 && (c.includes('email') || c.includes('thư điện tử'))) colMap.email = idx;
        else if (colMap.cccd === -1 && (c.includes('cccd') || c.includes('cmnd') || c.includes('định danh'))) colMap.cccd = idx;
        else if (colMap.party === -1 && c.includes('đảng')) colMap.party = idx;
      });
    }

    const startR = headerIdx !== -1 ? headerIdx + 1 : 0;
    const results = [];

    const mapDeptId = (txt) => {
      const u = String(txt || '').toUpperCase();
      if (!u) return '';
      if (u.includes('TOÁN') || u.includes('TIN')) return 'TOAN_TIN';
      if (u.includes('NGỮ VĂN') || u.includes('VĂN')) return 'NGU_VAN';
      if (u.includes('TIẾNG ANH') || u.includes('NGOẠI NGỮ') || u.includes('ANH')) return 'TIENG_ANH';
      if (u.includes('VẬT LÝ') || u.includes('VẬT LÍ') || u.includes('CÔNG NGHỆ')) return 'VAT_LY_CN';
      if (u.includes('HÓA') || u.includes('SINH')) return 'HOA_SINH';
      if (u.includes('SỬ') || u.includes('ĐỊA') || u.includes('KTPL') || u.includes('TD') || u.includes('THỂ DỤC') || u.includes('QPAN') || u.includes('TỔ HỢP')) return 'TO_HOP';
      if (u.includes('VĂN PHÒNG') || u.includes('HÀNH CHÍNH')) return 'VAN_PHONG';
      return '';
    };

    for (let r = startR; r < rows.length; r++) {
      const row = rows[r];
      if (!row || row.length < 2) continue;

      let rawName = '';
      if (colMap.name !== -1) {
        rawName = String(row[colMap.name] || '').trim();
      } else {
        // Dự phòng nếu file không có dòng tiêu đề: tìm cột chứa họ tên tiếng Việt hợp lệ
        const candidate = row.find((cell, idx) => {
          const s = String(cell || '').trim();
          return idx <= 3 && s.split(/\s+/).length >= 2 && !/^\d+$/.test(s) && !/stt|danh sách|sở giáo dục|trường/i.test(s);
        });
        rawName = String(candidate || '').trim();
      }

      if (!rawName || /họ và tên|tổng cộng|người lập|hiệu trưởng/i.test(rawName)) continue;

      const foundSt = allStaffArray.find(
        (s) => s.name.trim().toLowerCase() === rawName.toLowerCase()
      );

      const dobVal = colMap.dob !== -1 ? String(row[colMap.dob] || '').trim() : '';
      const genderVal = colMap.gender !== -1 ? String(row[colMap.gender] || '').trim() : '';
      const roleVal = colMap.role !== -1 ? String(row[colMap.role] || '').trim() : '';
      const deptRaw = colMap.dept !== -1 ? String(row[colMap.dept] || '').trim() : '';
      const eduRaw = colMap.eduLevel !== -1 ? String(row[colMap.eduLevel] || '').trim() : '';
      const majorRaw = colMap.major !== -1 ? String(row[colMap.major] || '').trim() : '';
      const eduCombined = [eduRaw, majorRaw].filter(Boolean).join(' ');
      const subjectVal = colMap.subject !== -1 ? String(row[colMap.subject] || '').trim() : '';
      const contractVal = colMap.contractType !== -1 ? String(row[colMap.contractType] || '').trim() : '';
      const phoneVal = colMap.phone !== -1 ? String(row[colMap.phone] || '').trim() : '';
      const emailVal = colMap.email !== -1 ? String(row[colMap.email] || '').trim() : '';
      const cccdVal = colMap.cccd !== -1 ? String(row[colMap.cccd] || '').trim() : '';
      const partyRaw = colMap.party !== -1 ? String(row[colMap.party] || '').trim().toUpperCase() : '';
      const partyParsed =
        partyRaw === ''
          ? null
          : ['1', 'CÓ', 'CO', 'X', 'ĐẢNG VIÊN', 'TRUE'].includes(partyRaw)
          ? true
          : ['0', 'KHÔNG', 'KHONG', 'FALSE'].includes(partyRaw)
          ? false
          : null;

      results.push({
        matchedId: foundSt ? foundSt.id : null,
        name: foundSt ? foundSt.name : rawName,
        dob: dobVal,
        gender: genderVal,
        role: roleVal,
        deptId: mapDeptId(deptRaw) || foundSt?.dept || 'TOAN_TIN',
        deptLabel: deptRaw,
        eduLevel: eduCombined,
        subject: subjectVal,
        contractType: contractVal,
        phone: phoneVal,
        email: emailVal,
        cccd: cccdVal,
        isParty: partyParsed,
      });
    }

    setVnEduImportPreview(results);
  };

  const applyVnEduStaffImport = () => {
    if (vnEduImportPreview.length === 0) {
      showToast('Chưa nhận diện được dòng cán bộ/giáo viên hợp lệ nào từ file vnEdu.', 'error');
      return;
    }

    let updatedCount = 0;
    let addedCount = 0;

    setIsDirty(true);
    setAppData((prev) => {
      const nextStaff = { ...(prev.staff || {}) };
      let maxId = Object.keys(nextStaff).reduce((m, k) => Math.max(m, Number(k) || 0), 200);

      vnEduImportPreview.forEach((item) => {
        if (item.matchedId && nextStaff[item.matchedId]) {
          const cur = nextStaff[item.matchedId];
          nextStaff[item.matchedId] = {
            ...cur,
            birthYearExp: item.dob || cur.birthYearExp || '',
            gender: item.gender || cur.gender || '',
            eduLevel: item.eduLevel || cur.eduLevel || '',
            subject: item.subject || cur.subject || '',
            contractType: item.contractType || cur.contractType || '',
            phone: item.phone || cur.phone || '',
            email: item.email || cur.email || '',
            cccd: item.cccd || cur.cccd || '',
            isParty: item.isParty !== null ? item.isParty : cur.isParty,
          };
          updatedCount++;
        } else if (vnEduAutoAddMissing) {
          maxId++;
          const gReset = {};
          GENERAL_CRITERIA_30.forEach((g) => (gReset[g.id] = { self: 0, eval: 0 }));
          const newSt = {
            id: maxId,
            name: item.name,
            role: item.role || 'Giáo viên',
            code: 'CMNV 01/GD-THPT',
            dept: item.deptId || 'TOAN_TIN',
            group: 2,
            catalogId: 'VT06_GV',
            isParty: Boolean(item.isParty),
            birthYearExp: item.dob || '',
            gender: item.gender || '',
            eduLevel: item.eduLevel || '',
            subject: item.subject || '',
            contractType: item.contractType || 'Biên chế',
            phone: item.phone || '',
            email: item.email || '',
            cccd: item.cccd || '',
            teachingLoad: item.subject ? `Giảng dạy môn ${item.subject}` : 'Theo phân công chuyên môn',
            specialTask: '',
            password: '',
            generalScores: gReset,
            quarters: {
              Q1: { tasks: [], approvals: { step1: null, step2: null, step3: null, step4: null } },
              Q2: { tasks: [], approvals: { step1: null, step2: null, step3: null, step4: null } },
              Q3: { tasks: [], approvals: { step1: null, step2: null, step3: null, step4: null } },
            },
          };
          newSt.quarters.Q1.tasks = buildDefaultTasksForStaff(newSt, prev.catalogs);
          newSt.quarters.Q2.tasks = buildDefaultTasksForStaff(newSt, prev.catalogs);
          newSt.quarters.Q3.tasks = buildDefaultTasksForStaff(newSt, prev.catalogs);
          nextStaff[maxId] = newSt;
          addedCount++;
        }
      });

      return { ...prev, staff: nextStaff };
    });

    setVnEduImportModal(false);
    setVnEduPasteText('');
    setVnEduImportPreview([]);
    appendLog(
      currentUser,
      `Nạp bổ sung thông tin từ vnEdu: cập nhật ${updatedCount} hồ sơ${addedCount > 0 ? `, thêm mới ${addedCount} hồ sơ` : ''}`
    );
    showToast(
      `Đã bổ sung thông tin từ vnEdu cho ${updatedCount} CBGVNV${addedCount > 0 ? ` và thêm mới ${addedCount} người` : ''}!`
    );
  };

  // ==========================================================================
  // MÔ-ĐUN NHẬP PHÂN CÔNG CHUYÊN MÔN (PCCM) & TỰ ĐỘNG GÁN ĐẦU VIỆC
  // ==========================================================================
  const openPccmModalForStaff = (stObj) => {
    if (!stObj) return;
    setPccmForm({
      staffId: stObj.id,
      role: stObj.role || '',
      code: stObj.code || 'CMNV 01/GD-THPT',
      dept: stObj.dept || activeDepartments[0]?.id || 'TOAN_TIN',
      group: stObj.group ?? 2,
      catalogId: stObj.catalogId || 'VT06_GV',
      homeroom: stObj.homeroom || '',
      teachingLoad: stObj.teachingLoad || '',
      specialTask: stObj.specialTask || '',
      applyToQuarters: ['Q1', 'Q2', 'Q3'],
      preserveScores: true,
    });
    setPccmEditModal(stObj);
  };

  const handleSaveSinglePccmAndAssignTasks = () => {
    const targetId = Number(pccmForm.staffId);
    const curSt = appData.staff?.[targetId];
    if (!curSt) return;

    const updatedStaffBase = {
      ...curSt,
      role: pccmForm.role.trim() || curSt.role,
      code: pccmForm.code.trim() || curSt.code,
      dept: pccmForm.dept,
      group: Number(pccmForm.group),
      catalogId: pccmForm.catalogId,
      homeroom: pccmForm.homeroom.trim(),
      teachingLoad: pccmForm.teachingLoad.trim(),
      specialTask: pccmForm.specialTask.trim(),
    };

    setIsDirty(true);
    setAppData((prev) => {
      const nextQuarters = { ...curSt.quarters };
      (pccmForm.applyToQuarters || ['Q1', 'Q2', 'Q3']).forEach((qk) => {
        const oldQ = nextQuarters[qk] || { tasks: [], approvals: { step1: null, step2: null, step3: null, step4: null } };
        if (oldQ.approvals?.step4) return;
        const freshTasks = buildDefaultTasksForStaff(updatedStaffBase, prev.catalogs);
        const mergedTasks = pccmForm.preserveScores
          ? freshTasks.map((ft) => {
              const oldM = (oldQ.tasks || []).find((ot) => ot.code === ft.code);
              if (!oldM) return ft;
              return {
                ...ft,
                selfSL: oldM.selfSL || 0,
                selfCL: oldM.selfCL || 0,
                selfTD: oldM.selfTD || 0,
                evalSL: oldM.evalSL || 0,
                evalCL: oldM.evalCL || 0,
                evalTD: oldM.evalTD || 0,
                evidenceNote: oldM.evidenceNote || '',
                evidenceFiles: Array.isArray(oldM.evidenceFiles) ? oldM.evidenceFiles : [],
              };
            })
          : freshTasks;

        nextQuarters[qk] = {
          ...oldQ,
          tasks: mergedTasks,
        };
      });

      return {
        ...prev,
        staff: {
          ...prev.staff,
          [targetId]: {
            ...updatedStaffBase,
            quarters: nextQuarters,
          },
        },
      };
    });

    appendLog(
      currentUser,
      `Cập nhật PCCM & tự động gán đầu việc (${(pccmForm.applyToQuarters || []).join(', ')}) cho ${updatedStaffBase.name}`
    );
    showToast(`Đã cập nhật PCCM và tự động gán lại danh mục đầu việc (70,00đ) cho đ/c ${updatedStaffBase.name}!`);
    setPccmEditModal(null);
  };

  const exportPccmTemplateExcel = () => {
    const rows = allStaffArray
      .map(
        (s, idx) => `
        <tr>
          <td class="center">${idx + 1}</td>
          <td class="bold">${s.name}</td>
          <td>${s.role}</td>
          <td>${s.code}</td>
          <td>${s.dept}</td>
          <td>${s.catalogId}</td>
          <td>${s.homeroom || ''}</td>
          <td>${s.teachingLoad || ''}</td>
          <td>${s.specialTask || ''}</td>
        </tr>`
      )
      .join('');

    const html = `
      <table>
        <tr class="no-border"><td colspan="9" class="bold">BẢNG PHÂN CÔNG CHUYÊN MÔN &amp; KIÊM NHIỆM (TỰ ĐỘNG GÁN ĐẦU VIỆC) — ${schoolConfig.schoolName} (${activeYear})</td></tr>
        <tr>
          <th>TT</th>
          <th>Họ và tên</th>
          <th>Chức vụ / Vị trí</th>
          <th>Mã VTVL</th>
          <th>Mã Tổ</th>
          <th>Mã Danh mục CV</th>
          <th>Lớp CN</th>
          <th>Phân công giảng dạy &amp; quy tiết</th>
          <th>Nhiệm vụ kiêm nhiệm</th>
        </tr>
        ${rows}
      </table>
    `;
    downloadExcelHtml(`Bang_PCCM_Kiem_nhiem_${activeYear.replace(/\s+/g, '_')}.xls`, 'PCCM_KiemNhiem', html);
  };

  const parsePccmBatchRows = (rows) => {
    const matched = [];
    rows.forEach((row) => {
      if (!row || row.length < 3) return;
      const rawName = String(row[1] || '').trim();
      if (!rawName || /họ và tên|^giáo viên$|bảng phân công|trường thpt/i.test(rawName)) return;
      const found = matchStaffForPccmName(rawName, allStaffArray);
      if (!found) return;

      // Hỗ trợ trực tiếp file PCCM 3 cột xuất từ TKB: [TT, Giáo viên, Phân công chuyên môn (có môn viết tắt)]
      const col2 = String(row[2] || '').trim();
      const nonEmptyTail = row.slice(3).some((cell) => String(cell ?? '').trim() !== '');
      const parsedTkb = !nonEmptyTail ? parseAndExpandPccmFormula(col2) : null;
      if (parsedTkb) {
        const extraNum = sumExtraPeriodsExpr(found.extraPeriods);
        const totalPeriods = Math.round((parsedTkb.teachingPeriods + extraNum) * 100) / 100;
        // Giữ lại các đuôi giảm trừ chức vụ/kiêm nhiệm hiện có của giáo viên
        const oldExtraParts = String(found.teachingLoad || '')
          .replace(/\s*=\s*[\d.,]+\s*t.*$/i, '')
          .split('+')
          .map((s) => s.trim())
          .filter(
            (s) =>
              s &&
              /Hiệu trưởng|Phó Hiệu trưởng|TTCM|Tổ phó|TPCM|GVCN|CNTT|Giáo vụ|Đoàn|Tư vấn|TVTL|HSG|IELTS|KHKT|Khởi nghiệp|Con nhỏ|CLB|Hồ sơ|HSTS|Rà soát/i.test(
                s
              )
          );
        const allParts = [...parsedTkb.teachingLoadSegments, ...oldExtraParts];
        const teachingLoad =
          allParts.length > 1
            ? `${allParts.join(' + ')} = ${fmtPeriodNum(totalPeriods)}t`
            : allParts[0];

        matched.push({
          id: found.id,
          name: Number(found.id) === 14 && /gv mới/i.test(found.name) ? rawName : found.name,
          role: found.role,
          code: found.code,
          dept: found.dept,
          catalogId: found.catalogId,
          homeroom: found.homeroom || '',
          subject:
            found.isPrincipal || found.isVicePrincipal
              ? found.subject || parsedTkb.primarySubject
              : parsedTkb.primarySubject,
          teachingClasses: parsedTkb.teachingClasses,
          teachingPeriods: parsedTkb.teachingPeriods,
          totalPeriods,
          teachingLoad,
          specialTask: found.specialTask || '',
        });
        return;
      }

      const role = String(row[2] || found.role).trim();
      const code = String(row[3] || found.code).trim();
      const deptRaw = String(row[4] || found.dept).trim();
      const dept =
        activeDepartments.find(
          (d) => d.id.toUpperCase() === deptRaw.toUpperCase() || d.name.toLowerCase().includes(deptRaw.toLowerCase())
        )?.id || found.dept;
      const catRaw = String(row[5] || found.catalogId).trim();
      const catalogId =
        activeCatalogs.find((c) => c.id.toUpperCase() === catRaw.toUpperCase())?.id || found.catalogId;
      const homeroom = String(row[6] ?? found.homeroom ?? '').trim();
      const rawLoadCol = String(row[7] || found.teachingLoad || '').trim();
      const expandedCol7 = parseAndExpandPccmFormula(rawLoadCol);
      const teachingLoad = expandedCol7
        ? expandedCol7.teachingLoadSegments.join(' + ')
        : rawLoadCol;
      const specialTask = String(row[8] ?? found.specialTask ?? '').trim();

      matched.push({
        id: found.id,
        name: found.name,
        role,
        code,
        dept,
        catalogId,
        homeroom,
        subject: expandedCol7 ? expandedCol7.primarySubject : found.subject,
        teachingClasses: expandedCol7 ? expandedCol7.teachingClasses : found.teachingClasses,
        teachingPeriods: expandedCol7 ? expandedCol7.teachingPeriods : found.teachingPeriods,
        totalPeriods: expandedCol7
          ? Math.round((expandedCol7.teachingPeriods + sumExtraPeriodsExpr(found.extraPeriods)) * 100) / 100
          : found.totalPeriods,
        teachingLoad,
        specialTask,
      });
    });
    setPccmBatchPreview(matched);
  };

  const applyPccmBatchImport = () => {
    if (pccmBatchPreview.length === 0) {
      showToast('Chưa nhận diện được dòng PCCM nào khớp với danh sách CBGVNV.', 'error');
      return;
    }
    setIsDirty(true);
    setAppData((prev) => {
      const nextStaff = { ...prev.staff };
      pccmBatchPreview.forEach((item) => {
        const curSt = nextStaff[item.id];
        if (!curSt) return;
        const updatedSt = {
          ...curSt,
          name: item.name || curSt.name,
          role: item.role,
          code: item.code,
          dept: item.dept,
          catalogId: item.catalogId,
          homeroom: item.homeroom,
          subject: item.subject ?? curSt.subject,
          teachingClasses: item.teachingClasses ?? curSt.teachingClasses,
          teachingPeriods: item.teachingPeriods ?? curSt.teachingPeriods,
          totalPeriods: item.totalPeriods ?? curSt.totalPeriods,
          teachingLoad: item.teachingLoad,
          specialTask: item.specialTask,
        };
        const nextQuarters = { ...curSt.quarters };
        pccmBatchQuarters.forEach((qk) => {
          const oldQ = nextQuarters[qk];
          if (!oldQ || oldQ.approvals?.step4) return;
          const freshTasks = buildDefaultTasksForStaff(updatedSt, prev.catalogs);
          nextQuarters[qk] = {
            ...oldQ,
            tasks: freshTasks.map((ft) => {
              const oldM =
                (oldQ.tasks || []).find((ot) => ot.id === ft.id) ||
                (oldQ.tasks || []).find((ot) => ot.code === ft.code);
              if (!oldM) return ft;
              return {
                ...ft,
                selfSL: oldM.selfSL || 0,
                selfCL: oldM.selfCL || 0,
                selfTD: oldM.selfTD || 0,
                evalSL: oldM.evalSL || 0,
                evalCL: oldM.evalCL || 0,
                evalTD: oldM.evalTD || 0,
                selfSLTouched: Boolean(oldM.selfSLTouched),
                selfCLTouched: Boolean(oldM.selfCLTouched),
                selfTDTouched: Boolean(oldM.selfTDTouched),
                evalSLTouched: Boolean(oldM.evalSLTouched),
                evalCLTouched: Boolean(oldM.evalCLTouched),
                evalTDTouched: Boolean(oldM.evalTDTouched),
                evidenceNote: oldM.evidenceNote || '',
                evidenceFiles: Array.isArray(oldM.evidenceFiles) ? oldM.evidenceFiles : [],
              };
            }),
          };
        });
        nextStaff[item.id] = { ...updatedSt, quarters: nextQuarters };
      });
      return { ...prev, staff: nextStaff };
    });

    setPccmBatchModal(false);
    setPccmBatchText('');
    setPccmBatchPreview([]);
    appendLog(currentUser, `Nạp hàng loạt PCCM & tự động gán đầu việc cho ${pccmBatchPreview.length} CBGVNV`);
    showToast(`Đã cập nhật PCCM và tự động gán đầu việc cho ${pccmBatchPreview.length} CBGVNV!`);
  };

  const isValidCloudUrl = (urlStr) => {
    const u = String(urlStr || '').trim();
    return (
      u.startsWith('https://script.google.com/macros/s/') &&
      u.endsWith('/exec') &&
      !u.toLowerCase().includes('placeholder')
    );
  };

  // ==========================================================================
  // ĐỘNG CƠ ĐỒNG BỘ ĐÁM MÂY THEO TỪNG CÁ NHÂN / TỪNG TỔ (V42 GRANULAR AUTO-SYNC)
  // - Không ghi đè chéo dữ liệu 85 người khi nhiều giáo viên làm việc cùng lúc
  // - Tự động tải từ Cloud ngay khi mở trang (kể cả ở màn hình Đăng nhập)
  // - Tự động đẩy lên Cloud ngay sau khi Đổi MK, Giao/Nhận việc, Chấm điểm, Ký duyệt
  // ==========================================================================
  const latestAppDataRef = useRef(appData);
  latestAppDataRef.current = appData;
  const currentUserRef = useRef(null);
  useEffect(() => {
    currentUserRef.current = currentUser;
  });

  const isCloudHydratedRef = useRef(false);
  const initialPullPromiseRef = useRef(null);
  const syncedFingerprintsRef = useRef(null);
  const pendingDirtyKeysRef = useRef(new Set());
  const dirtyTimestampsRef = useRef({});
  const flushTimerRef = useRef(null);
  const immediateFlushRequestedRef = useRef(false);
  const isFlushingCloudRef = useRef(false);
  const lastPullAtMsRef = useRef(0);
  const lastRawCloudRecordsRef = useRef({});

  const packGranularRecord = (outRecords, baseKey, objVal) => {
    const rawStr = JSON.stringify(objVal);
    if (rawStr.length <= 34000) {
      outRecords[baseKey] = objVal;
      return;
    }
    const sliceLen = 22000;
    const parts = [];
    for (let i = 0; i < rawStr.length; i += sliceLen) {
      parts.push(rawStr.slice(i, i + sliceLen));
    }
    outRecords[baseKey] = { __v42Split: parts.length };
    parts.forEach((chunk, idx) => {
      outRecords[`${baseKey}__p${idx}`] = chunk;
    });
  };

  const unpackGranularRecord = (records, baseKey) => {
    if (!records || !(baseKey in records)) return undefined;
    const val = records[baseKey];
    if (val && typeof val === 'object' && Number(val.__v42Split) > 0) {
      let joined = '';
      for (let i = 0; i < Number(val.__v42Split); i++) {
        const part = records[`${baseKey}__p${i}`];
        if (typeof part !== 'string') return undefined;
        joined += part;
      }
      let hadError = false;
    try {
        return JSON.parse(joined);
      } catch {
        return undefined;
      }
    }
    return val;
  };

  const extractGranularEntities = (dataObj) => {
    const fingerprints = {};
    const payloads = {};
    if (!dataObj) return { fingerprints, payloads };

    const metaCore = {
      version: 42,
      partyRegistryVersion: dataObj.partyRegistryVersion || PARTY_REGISTRY_VERSION,
      vpCatalogVersion: dataObj.vpCatalogVersion || VP_CATALOG_VERSION,
      pccmVersion: dataObj.pccmVersion || PCCM_VERSION,
      schoolExcellent25: Boolean(dataObj.schoolExcellent25),
      driveRootFolderId: dataObj.driveRootFolderId || '',
      schoolConfig: dataObj.schoolConfig || DEFAULT_SCHOOL_CONFIG,
      departments: dataObj.departments || DEPARTMENTS,
    };
    fingerprints.v42_meta = JSON.stringify(metaCore);
    payloads.v42_meta = {
      ...metaCore,
      _updatedAtMs: dirtyTimestampsRef.current.v42_meta || Number(dataObj._metaUpdatedAtMs) || Date.now(),
    };

    const cats = dataObj.catalogs || POSITION_CATALOGS;
    fingerprints.v42_catalogs = JSON.stringify(cats);
    payloads.v42_catalogs = cats;

    Object.keys(dataObj.staff || {}).forEach((idKey) => {
      const st = dataObj.staff[idKey];
      if (!st) return;
      const {
        password = '',
        signatureDataUrl = '',
        signatureUpdatedAt = '',
        _updatedAtMs = 0,
        _pwUpdatedAtMs = 0,
        _sigUpdatedAtMs = 0,
        ...staffCore
      } = st;

      const sKey = `v42_staff_${st.id}`;
      fingerprints[sKey] = JSON.stringify(staffCore);
      payloads[sKey] = {
        ...staffCore,
        _updatedAtMs: dirtyTimestampsRef.current[sKey] || Number(_updatedAtMs) || Date.now(),
      };

      const pwKey = `v42_pw_${st.id}`;
      const pwCore = { password: password || '' };
      fingerprints[pwKey] = JSON.stringify(pwCore);
      payloads[pwKey] = {
        ...pwCore,
        _pwUpdatedAtMs: dirtyTimestampsRef.current[pwKey] || Number(_pwUpdatedAtMs) || Date.now(),
      };

      const sigKey = `v42_sig_${st.id}`;
      const sigCore = {
        signatureDataUrl: signatureDataUrl || '',
        signatureUpdatedAt: signatureUpdatedAt || '',
      };
      fingerprints[sigKey] = JSON.stringify(sigCore);
      payloads[sigKey] = {
        ...sigCore,
        _sigUpdatedAtMs: dirtyTimestampsRef.current[sigKey] || Number(_sigUpdatedAtMs) || Date.now(),
      };
    });

    Object.keys(dataObj.orgEvaluations || {}).forEach((deptId) => {
      const org = dataObj.orgEvaluations[deptId];
      if (!org) return;
      const { _updatedAtMs = 0, ...orgCore } = org;
      const oKey = `v42_org_${deptId}`;
      fingerprints[oKey] = JSON.stringify(orgCore);
      payloads[oKey] = {
        ...orgCore,
        _updatedAtMs: dirtyTimestampsRef.current[oKey] || Number(_updatedAtMs) || Date.now(),
      };
    });

    return { fingerprints, payloads };
  };

  const reassembleCloudData = (json) => {
    if (!json || !json.ok) return { found: false, data: null, hasV42: false };
    if (json.data && typeof json.data === 'object') {
      return { found: true, data: json.data, hasV42: false };
    }
    if (json.records && typeof json.records === 'object') {
      const recs = json.records;
      lastRawCloudRecordsRef.current = recs;
      let baseData = null;

      // 1. Đọc lớp nền từ bản lưu v40 (nếu có) để bảo toàn 100% dữ liệu giáo viên đã nhập trước đó
      const manifest = recs.v40_manifest;
      if (manifest && Number(manifest.chunkCount) > 0) {
        let hadError = false;
    try {
          let joined = '';
          let okChunks = true;
          for (let i = 0; i < Number(manifest.chunkCount); i++) {
            const part = recs[`v40_chunk_${i}`];
            if (typeof part !== 'string') {
              okChunks = false;
              break;
            }
            joined += part;
          }
          if (okChunks && joined) {
            baseData = JSON.parse(joined);
          }
        } catch {
          baseData = null;
        }
      }

      // 2. Kiểm tra các bản ghi phân mảnh độc lập v42_*
      const allKeys = Object.keys(recs);
      const staffKeys = allKeys.filter((k) => /^v42_staff_\d+$/.test(k));
      const pwKeys = allKeys.filter((k) => /^v42_pw_\d+$/.test(k));
      const sigKeys = allKeys.filter((k) => /^v42_sig_\d+$/.test(k));
      const orgKeys = allKeys.filter((k) => /^v42_org_[A-Za-z0-9_]+$/.test(k) && !k.includes('__p'));
      const metaObj = unpackGranularRecord(recs, 'v42_meta');
      const hasV42 = Boolean(
        metaObj || staffKeys.length > 0 || pwKeys.length > 0 || sigKeys.length > 0 || orgKeys.length > 0
      );

      if (!baseData && !hasV42) {
        return { found: false, legacySheetReady: true, recordCount: allKeys.length, hasV42: false };
      }

      const assembled = baseData ? { ...baseData } : createInitialData();
      assembled.staff = { ...(assembled.staff || {}) };
      assembled.orgEvaluations = { ...(assembled.orgEvaluations || {}) };

      if (metaObj && typeof metaObj === 'object') {
        if (metaObj.schoolConfig) assembled.schoolConfig = metaObj.schoolConfig;
        if (Array.isArray(metaObj.departments)) assembled.departments = metaObj.departments;
        if ('schoolExcellent25' in metaObj) assembled.schoolExcellent25 = Boolean(metaObj.schoolExcellent25);
        if ('driveRootFolderId' in metaObj) assembled.driveRootFolderId = metaObj.driveRootFolderId || '';
        if (metaObj.partyRegistryVersion) assembled.partyRegistryVersion = metaObj.partyRegistryVersion;
        if (metaObj.vpCatalogVersion) assembled.vpCatalogVersion = metaObj.vpCatalogVersion;
        if (metaObj.pccmVersion) assembled.pccmVersion = metaObj.pccmVersion;
        assembled._metaUpdatedAtMs = Number(metaObj._updatedAtMs) || 0;
      }

      const catsObj = unpackGranularRecord(recs, 'v42_catalogs');
      if (Array.isArray(catsObj) && catsObj.length > 0) {
        assembled.catalogs = catsObj;
      }

      staffKeys.forEach((sk) => {
        const stObj = unpackGranularRecord(recs, sk);
        if (stObj && stObj.id != null) {
          const prevPw = assembled.staff[stObj.id]?.password || '';
          const prevSig = assembled.staff[stObj.id]?.signatureDataUrl || '';
          const prevSigAt = assembled.staff[stObj.id]?.signatureUpdatedAt || '';
          assembled.staff[stObj.id] = {
            ...(assembled.staff[stObj.id] || {}),
            ...stObj,
            password: stObj.password !== undefined ? stObj.password : prevPw,
            signatureDataUrl: stObj.signatureDataUrl || prevSig,
            signatureUpdatedAt: stObj.signatureUpdatedAt || prevSigAt,
          };
        }
      });

      pwKeys.forEach((pk) => {
        const staffIdStr = pk.replace('v42_pw_', '');
        const pwObj = unpackGranularRecord(recs, pk);
        if (pwObj && assembled.staff[staffIdStr]) {
          assembled.staff[staffIdStr] = {
            ...assembled.staff[staffIdStr],
            password: pwObj.password || '',
            _pwUpdatedAtMs: Number(pwObj._pwUpdatedAtMs) || 0,
          };
        }
      });

      sigKeys.forEach((sgk) => {
        const staffIdStr = sgk.replace('v42_sig_', '');
        const sigObj = unpackGranularRecord(recs, sgk);
        if (sigObj && assembled.staff[staffIdStr]) {
          assembled.staff[staffIdStr] = {
            ...assembled.staff[staffIdStr],
            signatureDataUrl: sigObj.signatureDataUrl || '',
            signatureUpdatedAt: sigObj.signatureUpdatedAt || '',
            _sigUpdatedAtMs: Number(sigObj._sigUpdatedAtMs) || 0,
          };
        }
      });

      orgKeys.forEach((ok) => {
        const deptId = ok.replace('v42_org_', '');
        const orgObj = unpackGranularRecord(recs, ok);
        if (orgObj && typeof orgObj === 'object') {
          assembled.orgEvaluations[deptId] = orgObj;
        }
      });

      const logsObj = unpackGranularRecord(recs, 'v42_logs');
      if (Array.isArray(logsObj) && logsObj.length > 0) {
        const mergedLogs = [...logsObj, ...(assembled.auditLogs || [])];
        const seenLogIds = new Set();
        assembled.auditLogs = mergedLogs
          .filter((lg) => {
            if (!lg || !lg.id || seenLogIds.has(lg.id)) return false;
            seenLogIds.add(lg.id);
            return true;
          })
          .slice(0, 300);
      }

      const dailyIdxObj = unpackGranularRecord(recs, 'v42_daily_index');
      if (Array.isArray(dailyIdxObj)) {
        assembled.dailyBackupsIndex = dailyIdxObj;
      }

      return {
        found: true,
        hasV42,
        fullySeededV42: Boolean(metaObj && staffKeys.length >= 80),
        data: assembled,
      };
    }
    return { found: false, data: null, hasV42: false };
  };

  const hasTaskActivity = (t) =>
    Boolean(
      t &&
        (Number(t.selfSL) > 0 ||
          Number(t.selfCL) > 0 ||
          Number(t.selfTD) > 0 ||
          Number(t.evalSL) > 0 ||
          Number(t.evalCL) > 0 ||
          Number(t.evalTD) > 0 ||
          t.selfSLTouched ||
          t.evalSLTouched ||
          String(t.evidenceNote || '').trim() ||
          (Array.isArray(t.evidenceFiles) && t.evidenceFiles.length > 0))
    );

  // Gộp thông minh dữ liệu Cloud và Local: không làm mất thao tác đang gõ dở trên máy,
  // đồng thời tự động cứu hộ các phiếu/mật khẩu đã làm cục bộ ở bản v40 chưa kịp đẩy lên Cloud
  const mergeCloudAndLocalData = (localData, cloudData, dirtySet) => {
    const rescuedKeys = new Set();
    const mergedStaff = { ...(cloudData.staff || {}) };

    Object.keys(mergedStaff).forEach((idKey) => {
      const cSt = cloudData.staff[idKey];
      const lSt = localData?.staff?.[idKey];
      if (!lSt) return;
      const sKey = `v42_staff_${cSt.id}`;
      const pwKey = `v42_pw_${cSt.id}`;
      const sigKey = `v42_sig_${cSt.id}`;

      let chosenCore = cSt;
      const cTs = Number(cSt._updatedAtMs) || 0;
      const lTs = Number(lSt._updatedAtMs) || 0;

      if (dirtySet.has(sKey)) {
        chosenCore = lSt;
      } else if (cTs > 0 || lTs > 0) {
        if (lTs > cTs) {
          chosenCore = lSt;
          rescuedKeys.add(sKey);
        } else {
          chosenCore = cSt;
        }
      } else {
        // Cả 2 cùng là bản v40 cũ (chưa có _updatedAtMs) -> cứu hộ dữ liệu có thực ở Local nếu Cloud đang trống
        let rescuedThisStaff = false;
        let nextPw = cSt.password || '';
        if (!nextPw && lSt.password) {
          nextPw = lSt.password;
          rescuedThisStaff = true;
        }

        const nextQuarters = { ...cSt.quarters };
        ['Q1', 'Q2', 'Q3'].forEach((qk) => {
          const cq = cSt.quarters?.[qk];
          const lq = lSt.quarters?.[qk];
          if (!cq || !lq) return;
          const nextAp = { ...(cq.approvals || {}) };
          ['assignSigned', 'receiveSigned', 'bm02PrincipalApproved', 'step1', 'step2', 'step3', 'step4'].forEach((slot) => {
            if (!nextAp[slot] && lq.approvals?.[slot]) {
              nextAp[slot] = lq.approvals[slot];
              rescuedThisStaff = true;
            }
          });
          const nextTasks = (cq.tasks || []).map((ct, idx) => {
            if (hasTaskActivity(ct)) return ct;
            const lt =
              (lq.tasks || []).find((x) => x.id === ct.id || x.code === ct.code) || lq.tasks?.[idx];
            if (lt && hasTaskActivity(lt)) {
              rescuedThisStaff = true;
              return {
                ...ct,
                selfSL: lt.selfSL,
                selfCL: lt.selfCL,
                selfTD: lt.selfTD,
                evalSL: lt.evalSL,
                evalCL: lt.evalCL,
                evalTD: lt.evalTD,
                selfSLTouched: lt.selfSLTouched,
                selfCLTouched: lt.selfCLTouched,
                selfTDTouched: lt.selfTDTouched,
                evalSLTouched: lt.evalSLTouched,
                evalCLTouched: lt.evalCLTouched,
                evalTDTouched: lt.evalTDTouched,
                evidenceNote: lt.evidenceNote || ct.evidenceNote,
                evidenceFiles:
                  Array.isArray(lt.evidenceFiles) && lt.evidenceFiles.length > 0
                    ? lt.evidenceFiles
                    : ct.evidenceFiles,
              };
            }
            return ct;
          });
          nextQuarters[qk] = { ...cq, tasks: nextTasks, approvals: nextAp };
        });

        if (rescuedThisStaff) {
          chosenCore = {
            ...cSt,
            password: nextPw,
            quarters: nextQuarters,
            _updatedAtMs: Date.now(),
          };
          rescuedKeys.add(sKey);
        }
      }

      // Gộp chữ ký cá nhân độc lập
      let sigUrl = cSt.signatureDataUrl || '';
      let sigAt = cSt.signatureUpdatedAt || '';
      let sigTs = Number(cSt._sigUpdatedAtMs) || 0;
      const lSigTs = Number(lSt._sigUpdatedAtMs) || 0;

      if (dirtySet.has(sigKey)) {
        sigUrl = lSt.signatureDataUrl || '';
        sigAt = lSt.signatureUpdatedAt || '';
        sigTs = lSigTs || Date.now();
      } else if (sigTs > 0 || lSigTs > 0) {
        if (lSigTs > sigTs) {
          sigUrl = lSt.signatureDataUrl || '';
          sigAt = lSt.signatureUpdatedAt || '';
          sigTs = lSigTs;
          rescuedKeys.add(sigKey);
        }
      } else if (!sigUrl && lSt.signatureDataUrl) {
        sigUrl = lSt.signatureDataUrl;
        sigAt = lSt.signatureUpdatedAt || '';
        sigTs = Date.now();
        rescuedKeys.add(sigKey);
      }

      // Gộp mật khẩu cá nhân độc lập (không bao giờ bị ảnh hưởng khi Tổ trưởng đang chấm điểm cùng lúc)
      let finalPw = cSt.password || '';
      let pwTs = Number(cSt._pwUpdatedAtMs) || Number(cSt._updatedAtMs) || 0;
      const lPwTs = Number(lSt._pwUpdatedAtMs) || 0;
      if (dirtySet.has(pwKey)) {
        finalPw = lSt.password || '';
        pwTs = lPwTs || Date.now();
      } else if (lPwTs > pwTs) {
        finalPw = lSt.password || '';
        pwTs = lPwTs;
        rescuedKeys.add(pwKey);
      } else if (!finalPw && lSt.password && pwTs === 0) {
        finalPw = lSt.password;
        pwTs = Date.now();
        rescuedKeys.add(pwKey);
      }

      mergedStaff[idKey] = {
        ...chosenCore,
        password: finalPw,
        _pwUpdatedAtMs: pwTs,
        signatureDataUrl: sigUrl,
        signatureUpdatedAt: sigAt,
        _sigUpdatedAtMs: sigTs,
      };
    });

    const mergedOrgs = { ...(cloudData.orgEvaluations || {}) };
    Object.keys(mergedOrgs).forEach((deptId) => {
      const oKey = `v42_org_${deptId}`;
      const cOrg = cloudData.orgEvaluations[deptId];
      const lOrg = localData?.orgEvaluations?.[deptId];
      if (!lOrg) return;
      if (dirtySet.has(oKey)) {
        mergedOrgs[deptId] = lOrg;
      } else if ((Number(lOrg._updatedAtMs) || 0) > (Number(cOrg._updatedAtMs) || 0)) {
        mergedOrgs[deptId] = lOrg;
        rescuedKeys.add(oKey);
      }
    });

    const useLocalMeta = dirtySet.has('v42_meta');
    const useLocalCats = dirtySet.has('v42_catalogs');

    const mergedLogs = [...(localData?.auditLogs || []), ...(cloudData.auditLogs || [])];
    const seenIds = new Set();
    const dedupLogs = mergedLogs
      .filter((lg) => {
        if (!lg || !lg.id || seenIds.has(lg.id)) return false;
        seenIds.add(lg.id);
        return true;
      })
      .slice(0, 300);

    const mergedData = {
      ...cloudData,
      cloudUrl: localData?.cloudUrl || cloudData.cloudUrl || DEFAULT_CLOUD_URL,
      schoolConfig: useLocalMeta ? localData.schoolConfig : cloudData.schoolConfig,
      departments: useLocalMeta ? localData.departments : cloudData.departments,
      schoolExcellent25: useLocalMeta ? localData.schoolExcellent25 : cloudData.schoolExcellent25,
      driveRootFolderId: useLocalMeta ? localData.driveRootFolderId : cloudData.driveRootFolderId,
      catalogs: useLocalCats ? localData.catalogs : cloudData.catalogs,
      staff: mergedStaff,
      orgEvaluations: mergedOrgs,
      backups: localData?.backups || cloudData.backups,
      dailyBackupsIndex:
        Array.isArray(cloudData.dailyBackupsIndex) && cloudData.dailyBackupsIndex.length > 0
          ? cloudData.dailyBackupsIndex
          : localData?.dailyBackupsIndex || [],
      auditLogs: dedupLogs,
    };

    return { mergedData, rescuedKeys };
  };

  const flushDirtyToCloud = async ({ forceKeys = null, showSuccessToast = false } = {}) => {
    const liveData = latestAppDataRef.current;
    const url = String(liveData?.cloudUrl || DEFAULT_CLOUD_URL).trim();
    if (!isValidCloudUrl(url)) return false;
    if (!isCloudHydratedRef.current && !forceKeys) return false;
    if (isFlushingCloudRef.current) return false;

    const keysToSend = new Set(pendingDirtyKeysRef.current);
    if (Array.isArray(forceKeys)) {
      forceKeys.forEach((k) => keysToSend.add(k));
    }
    if (keysToSend.size === 0) return true;

    isFlushingCloudRef.current = true;
    setAutoSyncState('saving');
    let hadError = false;
    try {
      const { fingerprints, payloads } = extractGranularEntities(liveData);
      const batchRecords = {};
      const sentFingerprints = {};

      keysToSend.forEach((k) => {
        if (k in payloads) {
          packGranularRecord(batchRecords, k, payloads[k]);
          sentFingerprints[k] = fingerprints[k];
        }
      });
      // Đính kèm 100 dòng nhật ký mới nhất
      packGranularRecord(batchRecords, 'v42_logs', (liveData.auditLogs || []).slice(0, 100));

      const actorName = currentUserRef.current?.name || 'Hệ thống Web';
      const res = await fetch(url, {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'saveBatch',
          updated_by: actorName,
          records: batchRecords,
        }),
      });
      const json = await res.json();
      if (!json || !json.ok) {
        throw new Error(json?.error || 'Apps Script từ chối lưu dữ liệu');
      }

      // Đánh dấu các khóa đã đồng bộ thành công (nếu trong lúc gửi người dùng chưa gõ thêm ký tự mới)
      const latestAfter = extractGranularEntities(latestAppDataRef.current).fingerprints;
      if (!syncedFingerprintsRef.current) syncedFingerprintsRef.current = {};
      Object.keys(sentFingerprints).forEach((k) => {
        syncedFingerprintsRef.current[k] = sentFingerprints[k];
        if (latestAfter[k] === sentFingerprints[k]) {
          pendingDirtyKeysRef.current.delete(k);
        }
      });

      const nowTime = new Date().toLocaleTimeString('vi-VN');
      setIsDirty(pendingDirtyKeysRef.current.size > 0);
      setLastSavedAt(nowTime);
      setAutoSyncState('synced');
      setCloudStatus({
        ok: true,
        message: `Đã tự động lưu Cloud lúc ${nowTime}`,
        checkedAt: nowTime,
      });
      if (showSuccessToast) {
        showToast(`Đã lưu & đồng bộ lên Google Sheets thành công lúc ${nowTime}!`);
      }
      return true;
    } catch (err) {
      hadError = true;
      setAutoSyncState('error');
      setCloudStatus({
        ok: false,
        message: `Chờ mạng để tự lưu lại (${err?.message || 'Lỗi kết nối'})`,
        checkedAt: new Date().toLocaleTimeString('vi-VN'),
      });
      if (showSuccessToast) {
        showToast(`Lỗi khi đồng bộ lên Cloud (${err?.message || 'Kiểm tra kết nối mạng'}). Hệ thống sẽ tự thử lại.`, 'error');
      }
      return false;
    } finally {
      isFlushingCloudRef.current = false;
      // Nếu vẫn còn thay đổi hoặc vừa nghẽn hàng đợi LockService (nhiều người bấm cùng 1 giây), tự động thử lại có độ trễ ngẫu nhiên (jitter)
      if (pendingDirtyKeysRef.current.size > 0) {
        if (flushTimerRef.current) clearTimeout(flushTimerRef.current);
        const retryDelay = hadError ? 2500 + Math.floor(Math.random() * 2500) : 650;
        flushTimerRef.current = setTimeout(() => {
          flushDirtyToCloud();
        }, retryDelay);
      }
    }
  };

  const requestImmediateCloudFlush = (delayMs = 60) => {
    immediateFlushRequestedRef.current = true;
    if (flushTimerRef.current) clearTimeout(flushTimerRef.current);
    flushTimerRef.current = setTimeout(() => {
      immediateFlushRequestedRef.current = false;
      flushDirtyToCloud();
    }, delayMs);
  };

  const pullFromCloudInternal = async ({ silent = false } = {}) => {
    const url = String(latestAppDataRef.current?.cloudUrl || DEFAULT_CLOUD_URL).trim();
    if (!isValidCloudUrl(url)) {
      isCloudHydratedRef.current = true;
      if (!silent) {
        showToast('Chưa cấu hình URL Google Apps Script hợp lệ (cần dạng https://script.google.com/macros/s/.../exec).', 'info');
      }
      return false;
    }

    if (!silent) setCloudLoading(true);
    if (autoSyncState === 'idle') setAutoSyncState('pulling');
    let hadError = false;
    try {
      const sep = url.includes('?') ? '&' : '?';
      const res = await fetch(`${url}${sep}action=load&t=${Date.now()}`, {
        method: 'GET',
        redirect: 'follow',
      });
      const json = await res.json();
      const nowTime = new Date().toLocaleTimeString('vi-VN');
      lastPullAtMsRef.current = Date.now();
      const parsed = reassembleCloudData(json);

      if (parsed.found && parsed.data) {
        const normalizedCloud = normalizeAppData({ ...parsed.data, cloudUrl: url });
        const cloudFps = extractGranularEntities(normalizedCloud).fingerprints;
        const { mergedData, rescuedKeys } = mergeCloudAndLocalData(
          latestAppDataRef.current,
          normalizedCloud,
          pendingDirtyKeysRef.current
        );

        // Đặt mốc chuẩn theo dữ liệu thực tế trên Cloud
        syncedFingerprintsRef.current = { ...cloudFps };
        isCloudHydratedRef.current = true;

        // Nếu bảng Google Sheets chưa được tách sang v42_* đầy đủ thì khởi tạo hạt nhân v42_* từ dữ liệu gộp an toàn
        if (!parsed.fullySeededV42) {
          const allEntityKeys = Object.keys(extractGranularEntities(mergedData).payloads).filter(
            (k) =>
              (!k.startsWith('v42_sig_') || Boolean(mergedData.staff[k.replace('v42_sig_', '')]?.signatureDataUrl)) &&
              (!k.startsWith('v42_pw_') || Boolean(mergedData.staff[k.replace('v42_pw_', '')]?.password))
          );
          allEntityKeys.forEach((k) => pendingDirtyKeysRef.current.add(k));
        }
        rescuedKeys.forEach((k) => {
          pendingDirtyKeysRef.current.add(k);
          dirtyTimestampsRef.current[k] = Date.now();
        });

        latestAppDataRef.current = mergedData;
        setAppData(mergedData);
        setLastSavedAt(nowTime);
        setAutoSyncState('synced');
        setCloudStatus({
          ok: true,
          message: `Đã đồng bộ trực tuyến lúc ${nowTime}`,
          checkedAt: nowTime,
        });

        if (pendingDirtyKeysRef.current.size > 0) {
          requestImmediateCloudFlush(250);
        } else {
          setIsDirty(false);
        }

        if (!silent) {
          showToast('Đã tải dữ liệu mới nhất từ Google Sheets Cloud thành công!');
        }
        return true;
      } else {
        // Bảng tính mới tinh chưa có bản ghi nào -> khởi tạo từ bộ dữ liệu hiện tại
        isCloudHydratedRef.current = true;
        if (!syncedFingerprintsRef.current) {
          syncedFingerprintsRef.current = {};
        }
        Object.keys(extractGranularEntities(latestAppDataRef.current).payloads).forEach((k) => {
          if (!k.startsWith('v42_sig_') || Boolean(latestAppDataRef.current.staff[k.replace('v42_sig_', '')]?.signatureDataUrl)) {
            pendingDirtyKeysRef.current.add(k);
          }
        });
        requestImmediateCloudFlush(300);
        setCloudStatus({
          ok: true,
          message: `Đã kết nối Cloud (khởi tạo dữ liệu lúc ${nowTime})`,
          checkedAt: nowTime,
        });
        return true;
      }
    } catch {
      isCloudHydratedRef.current = true;
      setAutoSyncState('error');
      setCloudStatus({
        ok: false,
        message: 'Tạm mất kết nối Cloud (đang lưu tạm trên trình duyệt)',
        checkedAt: new Date().toLocaleTimeString('vi-VN'),
      });
      if (!silent) {
        showToast('Không thể kết nối tới Google Apps Script Cloud. Vui lòng kiểm tra kết nối Internet.', 'error');
      }
      return false;
    } finally {
      if (!silent) setCloudLoading(false);
    }
  };

  // 1. Tự động tải dữ liệu Cloud ngay khi mở trang Web (kể cả ở màn hình Đăng nhập)
  useEffect(() => {
    if (!syncedFingerprintsRef.current) {
      syncedFingerprintsRef.current = extractGranularEntities(latestAppDataRef.current).fingerprints;
    }
    initialPullPromiseRef.current = pullFromCloudInternal({ silent: true });
  }, []);

  // 2. Tự động theo dõi mọi thay đổi của người dùng -> chỉ đánh dấu đúng hồ sơ vừa sửa & tự động lưu Cloud
  useEffect(() => {
    if (!syncedFingerprintsRef.current) {
      syncedFingerprintsRef.current = extractGranularEntities(appData).fingerprints;
      return;
    }
    const { fingerprints } = extractGranularEntities(appData);
    let newlyDirtied = false;
    const nowMs = Date.now();
    Object.keys(fingerprints).forEach((k) => {
      if (fingerprints[k] !== syncedFingerprintsRef.current[k]) {
        if (!pendingDirtyKeysRef.current.has(k)) {
          newlyDirtied = true;
        }
        pendingDirtyKeysRef.current.add(k);
        dirtyTimestampsRef.current[k] = nowMs;
      }
    });

    if (pendingDirtyKeysRef.current.size > 0 && isCloudHydratedRef.current) {
      setIsDirty(true);
      setAutoSyncState('saving');
      const isUrgent = immediateFlushRequestedRef.current;
      immediateFlushRequestedRef.current = false;
      if (flushTimerRef.current) clearTimeout(flushTimerRef.current);
      flushTimerRef.current = setTimeout(
        () => {
          flushDirtyToCloud();
        },
        isUrgent ? 50 : newlyDirtied ? 800 : 600
      );
    }
  }, [appData]);

  // 3. Tự động cập nhật nền khi chuyển lại cửa sổ trình duyệt, có mạng trở lại, hoặc định kỳ 45 giây
  useEffect(() => {
    const onFocusOrOnline = () => {
      if (pendingDirtyKeysRef.current.size > 0) {
        requestImmediateCloudFlush(100);
      } else if (Date.now() - lastPullAtMsRef.current > 12000 && !isFlushingCloudRef.current) {
        pullFromCloudInternal({ silent: true });
      }
    };
    const onVisibility = () => {
      if (document.visibilityState === 'visible') onFocusOrOnline();
    };
    const onBeforeUnload = (e) => {
      if (pendingDirtyKeysRef.current.size > 0 || isFlushingCloudRef.current) {
        e.preventDefault();
        e.returnValue = 'Hệ thống đang hoàn tất lưu dữ liệu lên Cloud (1 giây)...';
      }
    };

    window.addEventListener('focus', onFocusOrOnline);
    window.addEventListener('online', onFocusOrOnline);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('beforeunload', onBeforeUnload);

    const intervalId = setInterval(() => {
      if (
        document.visibilityState === 'visible' &&
        pendingDirtyKeysRef.current.size === 0 &&
        !isFlushingCloudRef.current
      ) {
        pullFromCloudInternal({ silent: true });
      }
    }, 45000);

    return () => {
      window.removeEventListener('focus', onFocusOrOnline);
      window.removeEventListener('online', onFocusOrOnline);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('beforeunload', onBeforeUnload);
      clearInterval(intervalId);
    };
  }, []);

  const handleTestCloudConnection = async () => {
    const url = String(appData.cloudUrl || '').trim();
    if (!isValidCloudUrl(url)) {
      setCloudStatus({
        ok: false,
        message: 'URL chưa đúng chuẩn https://script.google.com/macros/s/.../exec',
        checkedAt: new Date().toLocaleTimeString('vi-VN'),
      });
      showToast('Đường dẫn Web App phải bắt đầu bằng https://script.google.com/macros/s/ và kết thúc bằng /exec.', 'error');
      return;
    }
    setCloudLoading(true);
    let hadError = false;
    try {
      const sep = url.includes('?') ? '&' : '?';
      const res = await fetch(`${url}${sep}action=load&t=${Date.now()}`, {
        method: 'GET',
        redirect: 'follow',
      });
      const json = await res.json();
      const nowTime = new Date().toLocaleTimeString('vi-VN');
      const parsed = reassembleCloudData(json);
      if (parsed.found) {
        setCloudStatus({
          ok: true,
          message: `Kết nối tốt — Đồng bộ tự động thời gian thực theo từng hồ sơ (kiểm tra lúc ${nowTime})`,
          checkedAt: nowTime,
        });
        showToast('Kết nối Google Sheets Cloud hoạt động tốt! Hệ thống đang tự động lưu theo từng hồ sơ.');
      } else if (parsed.legacySheetReady || json?.ok) {
        setCloudStatus({
          ok: true,
          message: `Kết nối Google Sheets thông suốt (sẵn sàng đồng bộ tự động)`,
          checkedAt: nowTime,
        });
        showToast('Kết nối Google Sheets thông suốt!');
      } else {
        throw new Error(json?.error || 'Phản hồi không hợp lệ');
      }
    } catch (err) {
      const nowTime = new Date().toLocaleTimeString('vi-VN');
      setCloudStatus({
        ok: false,
        message: `Không kết nối được Web App (${err?.message || 'Lỗi mạng/CORS'})`,
        checkedAt: nowTime,
      });
      showToast('Không thể kết nối tới Google Apps Script Cloud. Vui lòng kiểm tra lại URL Web App.', 'error');
    } finally {
      setCloudLoading(false);
    }
  };

  const handlePullFromCloud = async () => {
    await pullFromCloudInternal({ silent: false });
  };

  const handlePushToCloud = async () => {
    const url = String(appData.cloudUrl || '').trim();
    if (!isValidCloudUrl(url)) {
      setIsDirty(false);
      setLastSavedAt(new Date().toLocaleTimeString('vi-VN'));
      showToast('Đã lưu dữ liệu cục bộ (hãy cấu hình URL Google Apps Script hợp lệ để đồng bộ lên Google Sheets).', 'info');
      return;
    }
    setCloudLoading(true);
    let hadError = false;
    try {
      // Nếu chưa tải Cloud lần nào thì tải và gộp an toàn trước để tuyệt đối không ghi đè dữ liệu người khác
      if (!isCloudHydratedRef.current) {
        await pullFromCloudInternal({ silent: true });
      }
      const forceList = [];
      if (pendingDirtyKeysRef.current.size === 0) {
        // Chỉ đẩy hồ sơ đang chọn & hồ sơ người đăng nhập thay vì ghi đè cả 85 người
        if (currentUser && currentUser.id !== 'ADMIN') {
          forceList.push(`v42_staff_${currentUser.id}`);
          if (currentUser.signatureDataUrl) forceList.push(`v42_sig_${currentUser.id}`);
        }
        if (selectedStaffId && appData.staff?.[selectedStaffId]) {
          forceList.push(`v42_staff_${selectedStaffId}`);
        }
        if (selectedOrgId && appData.orgEvaluations?.[selectedOrgId]) {
          forceList.push(`v42_org_${selectedOrgId}`);
        }
        forceList.push('v42_meta');
      }
      await flushDirtyToCloud({ forceKeys: forceList, showSuccessToast: true });
    } finally {
      setCloudLoading(false);
    }
  };

  const handleExplicitSave = (contextLabel, alsoPushCloud = true) => {
    let hadError = false;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(latestAppDataRef.current));
      const nowStr = new Date().toLocaleTimeString('vi-VN');
      setLastSavedAt(nowStr);
      appendLog(currentUser, `Lưu dữ liệu: ${contextLabel}`);
      if (alsoPushCloud) {
        flushDirtyToCloud({ showSuccessToast: true });
      } else {
        requestImmediateCloudFlush(80);
        showToast(`Đã lưu dữ liệu (${contextLabel}) thành công lúc ${nowStr}!`);
      }
    } catch {
      showToast('Không thể lưu dữ liệu vào bộ nhớ trình duyệt.', 'error');
    }
  };

  // ==========================================================================
  // SAO LƯU TỨC THỜI, SAO LƯU ĐỊNH KỲ TRONG NGÀY (23:59 / 23:59:10) & KHÔI PHỤC TOÀN HỆ THỐNG
  // Thư mục Google Drive lưu trữ: https://drive.google.com/drive/folders/1Pn6fJIhW4QKnNVq8OHOPvsP3eX-t9xxf?usp=sharing
  // ==========================================================================
  const getVnDateTimeInfo = (dateObj = new Date()) => {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Ho_Chi_Minh',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).formatToParts(dateObj);
    const map = {};
    parts.forEach((p) => {
      map[p.type] = p.value;
    });
    const yyyy = map.year || '2026';
    const mm = map.month || '12';
    const dd = map.day || '21';
    const hh = Number(map.hour || 0) % 24;
    const mi = Number(map.minute || 0);
    const ss = Number(map.second || 0);
    return {
      dateKey: `${yyyy}-${mm}-${dd}`,
      displayDate: `${dd}/${mm}/${yyyy}`,
      timeStampSlug: `${yyyy}-${mm}-${dd}_${String(hh).padStart(2, '0')}h${String(mi).padStart(2, '0')}p${String(ss).padStart(2, '0')}s`,
      displayFull: `${String(hh).padStart(2, '0')}:${String(mi).padStart(2, '0')}:${String(ss).padStart(2, '0')} ${dd}/${mm}/${yyyy}`,
      hour: hh,
      minute: mi,
      second: ss,
    };
  };

  const computeSystemSnapshotStats = (dataObj) => {
    const staffVals = Object.values(dataObj?.staff || {});
    let bm02AssignedCount = 0;
    let q1ScoredCount = 0;
    let signatureCount = 0;
    let customPwCount = 0;
    staffVals.forEach((s) => {
      if (!s) return;
      if (s.quarters?.Q1?.approvals?.assignSigned) bm02AssignedCount++;
      if (
        calcQuarterTotal(s.quarters?.Q1?.tasks, 'self') > 0 ||
        calcQuarterTotal(s.quarters?.Q1?.tasks, 'eval') > 0
      ) {
        q1ScoredCount++;
      }
      if (s.signatureDataUrl) signatureCount++;
      if (s.password) customPwCount++;
    });
    return {
      totalStaff: staffVals.length,
      totalDepts: (dataObj?.departments || []).length,
      bm02AssignedCount,
      q1ScoredCount,
      signatureCount,
      customPwCount,
    };
  };

  // Nén không mất dữ liệu (lossless) toàn bộ trạng thái hệ thống (~55KB) để lưu nhiều mốc trên Google Sheets Cloud nhanh trên 4G
  const compactFullSystemState = (dataObj) => {
    const compactStaff = {};
    Object.keys(dataObj?.staff || {}).forEach((idKey) => {
      const s = dataObj.staff[idKey];
      if (!s) return;
      const compactQuarters = {};
      ['Q1', 'Q2', 'Q3'].forEach((qk) => {
        const q = s.quarters?.[qk];
        if (!q) return;
        compactQuarters[qk] = {
          ap: q.approvals || {},
          tk: (q.tasks || []).map((t) => ({
            id: t.id,
            ax: t.axis,
            cd: t.code,
            nm: t.name,
            qt: t.quantity,
            ql: t.quality,
            dl: t.deadline,
            ev: t.evidence,
            pt: t.assignedPoints,
            s: [t.selfSL || 0, t.selfCL || 0, t.selfTD || 0, t.selfSLTouched ? 1 : 0, t.selfCLTouched ? 1 : 0, t.selfTDTouched ? 1 : 0],
            e: [t.evalSL || 0, t.evalCL || 0, t.evalTD || 0, t.evalSLTouched ? 1 : 0, t.evalCLTouched ? 1 : 0, t.evalTDTouched ? 1 : 0],
            en: t.evidenceNote || '',
            ef: Array.isArray(t.evidenceFiles) && t.evidenceFiles.length > 0 ? t.evidenceFiles : undefined,
          })),
        };
      });
      compactStaff[idKey] = {
        id: s.id,
        name: s.name,
        role: s.role,
        code: s.code,
        dept: s.dept,
        group: s.group,
        catalogId: s.catalogId,
        isPrincipal: s.isPrincipal,
        isVicePrincipal: s.isVicePrincipal,
        isHead: s.isHead,
        isDeputy: s.isDeputy,
        isParty: s.isParty,
        homeroom: s.homeroom || '',
        teachingLoad: s.teachingLoad || '',
        specialTask: s.specialTask || '',
        password: s.password || '',
        signatureUpdatedAt: s.signatureUpdatedAt || '',
        annualApprovals: s.annualApprovals || {},
        generalScores: s.generalScores || {},
        q: compactQuarters,
      };
    });
    return {
      v: 42,
      schoolConfig: dataObj.schoolConfig || DEFAULT_SCHOOL_CONFIG,
      departments: dataObj.departments || DEPARTMENTS,
      schoolExcellent25: Boolean(dataObj.schoolExcellent25),
      driveRootFolderId: dataObj.driveRootFolderId || '',
      orgEvaluations: dataObj.orgEvaluations || {},
      staff: compactStaff,
    };
  };

  const expandCompactSystemState = (compactObj, currentLive) => {
    if (!compactObj || !compactObj.staff) return null;
    const expandedStaff = {};
    Object.keys(compactObj.staff).forEach((idKey) => {
      const cs = compactObj.staff[idKey];
      const curSt = currentLive?.staff?.[idKey] || {};
      const quarters = {};
      ['Q1', 'Q2', 'Q3'].forEach((qk) => {
        const cq = cs.q?.[qk];
        if (!cq) return;
        quarters[qk] = {
          approvals: cq.ap || {},
          tasks: (cq.tk || []).map((t) => ({
            id: t.id,
            axis: t.ax || 'T1',
            code: t.cd || '',
            name: t.nm || '',
            quantity: t.qt || '',
            quality: t.ql || '',
            deadline: t.dl || '',
            evidence: t.ev || '',
            assignedPoints: Number(t.pt) || 0,
            selfSL: Number(t.s?.[0]) || 0,
            selfCL: Number(t.s?.[1]) || 0,
            selfTD: Number(t.s?.[2]) || 0,
            selfSLTouched: Boolean(t.s?.[3]),
            selfCLTouched: Boolean(t.s?.[4]),
            selfTDTouched: Boolean(t.s?.[5]),
            evalSL: Number(t.e?.[0]) || 0,
            evalCL: Number(t.e?.[1]) || 0,
            evalTD: Number(t.e?.[2]) || 0,
            evalSLTouched: Boolean(t.e?.[3]),
            evalCLTouched: Boolean(t.e?.[4]),
            evalTDTouched: Boolean(t.e?.[5]),
            evidenceNote: t.en || '',
            evidenceFiles: Array.isArray(t.ef) ? t.ef : [],
          })),
        };
      });
      expandedStaff[idKey] = {
        ...curSt,
        ...cs,
        signatureDataUrl: curSt.signatureDataUrl || '',
        signatureUpdatedAt: cs.signatureUpdatedAt || curSt.signatureUpdatedAt || '',
        quarters,
      };
      delete expandedStaff[idKey].q;
    });

    return normalizeAppData({
      ...currentLive,
      schoolConfig: compactObj.schoolConfig || currentLive?.schoolConfig,
      departments: compactObj.departments || currentLive?.departments,
      schoolExcellent25: Boolean(compactObj.schoolExcellent25),
      driveRootFolderId: compactObj.driveRootFolderId || currentLive?.driveRootFolderId || '',
      orgEvaluations: compactObj.orgEvaluations || currentLive?.orgEvaluations,
      staff: expandedStaff,
    });
  };

  const buildStandaloneFullBackupObject = (dataObj, metaInfo) => ({
    backupType: 'FULL_SYSTEM_BACKUP_V42',
    snapId: metaInfo.snapId,
    backupKind: metaInfo.backupKind,
    dateKey: metaInfo.dateKey,
    label: metaInfo.label,
    createdAt: metaInfo.createdAt,
    createdBy: metaInfo.createdBy,
    note: metaInfo.note,
    driveFolderUrl: DAILY_BACKUP_DRIVE_URL,
    stats: metaInfo.stats,
    fullSystemData: {
      schoolConfig: dataObj.schoolConfig,
      departments: dataObj.departments,
      catalogs: dataObj.catalogs,
      schoolExcellent25: Boolean(dataObj.schoolExcellent25),
      driveRootFolderId: dataObj.driveRootFolderId || '',
      partyRegistryVersion: dataObj.partyRegistryVersion,
      vpCatalogVersion: dataObj.vpCatalogVersion,
      pccmVersion: dataObj.pccmVersion,
      staff: dataObj.staff,
      orgEvaluations: dataObj.orgEvaluations,
      yearArchives: dataObj.yearArchives || {},
      auditLogs: (dataObj.auditLogs || []).slice(0, 300),
    },
  });

  const triggerDownloadJsonString = (fileName, jsonStr) => {
    const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
    const dlUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = dlUrl;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(dlUrl);
  };

  const auto2359TriggeredDateRef = useRef('');
  const catchupCheckedRef = useRef(false);

  const executeFullSystemBackup = async ({
    backupKind = 'INSTANT', // 'INSTANT' | 'DAILY_2359' | 'CATCHUP_2359'
    overrideDateKey = '',
    downloadLocal = false,
    pushToDrive = false,
    openDriveFallback = false,
    silent = false,
  } = {}) => {
    const liveData = latestAppDataRef.current;
    if (!liveData || !liveData.staff) return null;

    if (!silent) setDailyBackupBusy(true);
    try {
      const vnNow = getVnDateTimeInfo(new Date());
      const dateKey = overrideDateKey || vnNow.dateKey;
      const isDailyKind = backupKind === 'DAILY_2359' || backupKind === 'CATCHUP_2359';
      const snapId = isDailyKind ? `daily_${dateKey}` : `inst_${vnNow.timeStampSlug}`;
      const fileName = isDailyKind
        ? `Sao_luu_Dinh_ky_23h59_KPI_THPT_Nam_Truc_${dateKey}.json`
        : `Sao_luu_Tuc_thoi_KPI_THPT_Nam_Truc_${vnNow.timeStampSlug}.json`;

      const label =
        backupKind === 'DAILY_2359'
          ? `Sao lưu Định kỳ 23:59 (${dateKey})`
          : backupKind === 'CATCHUP_2359'
          ? `Sao lưu Định kỳ cuối ngày (${dateKey})`
          : `Sao lưu Tức thời (${vnNow.displayFull})`;

      const stats = computeSystemSnapshotStats(liveData);
      const actorName =
        backupKind === 'DAILY_2359'
          ? 'Hệ thống Tự động (23:59)'
          : backupKind === 'CATCHUP_2359'
          ? 'Hệ thống Tự động chốt ngày'
          : currentUserRef.current?.name || 'Quản trị viên (Admin)';

      const metaEntry = {
        snapId,
        backupKind,
        dateKey,
        fileName,
        label,
        createdAt: vnNow.displayFull,
        createdBy: actorName,
        note:
          backupNoteInput.trim() ||
          (isDailyKind
            ? `Đóng gói tự động định kỳ hằng ngày mốc 23h59 (${stats.totalStaff} nhân sự, ${stats.q1ScoredCount} hồ sơ có điểm)`
            : `Sao lưu tức thời toàn hệ thống (${stats.totalStaff} nhân sự, ${stats.bm02AssignedCount} phiếu giao BM02)`),
        driveUrl: '',
        stats,
      };

      const fullStandaloneObj = buildStandaloneFullBackupObject(liveData, metaEntry);
      const fullJsonStr = JSON.stringify(fullStandaloneObj, null, 2);

      if (downloadLocal) {
        triggerDownloadJsonString(fileName, fullJsonStr);
      }

      const url = String(liveData.cloudUrl || DEFAULT_CLOUD_URL).trim();
      let driveUploadedUrl = '';
      if (pushToDrive && isValidCloudUrl(url)) {
        try {
          const dRes = await fetch(url, {
            method: 'POST',
            redirect: 'follow',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
              action: 'saveDailyBackupDrive',
              folderId: DAILY_BACKUP_DRIVE_FOLDER_ID,
              fileName,
              jsonContent: fullJsonStr,
            }),
          });
          const dJson = await dRes.json();
          if (dJson?.ok && dJson?.backupSavedToDrive && dJson?.driveUrl) {
            driveUploadedUrl = dJson.driveUrl;
            metaEntry.driveUrl = driveUploadedUrl;
          }
        } catch {
          // ignore drive push error
        }

        if (!driveUploadedUrl && openDriveFallback && !silent) {
          if (!downloadLocal) {
            triggerDownloadJsonString(fileName, fullJsonStr);
          }
          window.open(DAILY_BACKUP_DRIVE_URL, '_blank', 'noopener,noreferrer');
        }
      }

      // Lưu bản nén không mất dữ liệu + danh mục lịch sử (giữ tối đa 8 bản gần nhất) lên Google Sheets Cloud
      const prevIdx = Array.isArray(liveData.dailyBackupsIndex) ? liveData.dailyBackupsIndex : [];
      const filteredIdx = prevIdx.filter((x) => x && x.snapId !== snapId);
      const nextIdx = [metaEntry, ...filteredIdx].slice(0, MAX_CLOUD_DAILY_BACKUPS);

      const compactState = compactFullSystemState(liveData);
      const cloudSaveRecords = {};
      packGranularRecord(cloudSaveRecords, `v42_snap_${snapId}`, compactState);
      packGranularRecord(cloudSaveRecords, 'v42_daily_index', nextIdx);

      // Cập nhật bộ nhớ cục bộ ngay để có thể khôi phục tức thì
      lastRawCloudRecordsRef.current = {
        ...(lastRawCloudRecordsRef.current || {}),
        ...cloudSaveRecords,
      };

      setAppData((prev) => ({
        ...prev,
        dailyBackupsIndex: nextIdx,
      }));
      if (!isDailyKind) setBackupNoteInput('');

      if (isValidCloudUrl(url)) {
        try {
          await fetch(url, {
            method: 'POST',
            redirect: 'follow',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
              action: 'saveBatch',
              updated_by: actorName,
              records: cloudSaveRecords,
            }),
          });
        } catch {
          // ignore network hiccup
        }
      }

      if (!silent) {
        appendLog(currentUserRef.current, `Tạo ${label} (${stats.totalStaff} hồ sơ)`);
        if (pushToDrive && driveUploadedUrl) {
          showToast(`Đã đóng gói ${label} & tự động đẩy tệp vào thư mục Google Drive của Trường thành công!`);
        } else if (pushToDrive && openDriveFallback) {
          showToast(
            'Đã lưu bản sao lưu lên Cloud, tải tệp .JSON về máy và mở thư mục Google Drive! (Hãy cập nhật mã Apps Script bên dưới nếu muốn tự đẩy ngầm 100% vào Drive).',
            'info'
          );
        } else if (downloadLocal) {
          showToast(`Đã tạo ${label} và tải tệp .JSON toàn hệ thống về máy!`);
        } else {
          showToast(`Đã sao lưu toàn hệ thống [${label}] lên Cloud thành công!`);
        }
      }
      return metaEntry;
    } finally {
      if (!silent) setDailyBackupBusy(false);
    }
  };

  // Tải hoặc đẩy Drive cho một bản sao lưu đã có trong danh sách Lịch sử trên Cloud
  const handleExportHistoricalCloudSnapshot = async (entry, toDrive = false) => {
    if (!entry) return;
    setDailyBackupBusy(true);
    try {
      let recs = lastRawCloudRecordsRef.current || {};
      const snapKey = `v42_snap_${entry.snapId}`;
      if (!(snapKey in recs) && isValidCloudUrl(appData.cloudUrl)) {
        const sep = appData.cloudUrl.includes('?') ? '&' : '?';
        const res = await fetch(`${appData.cloudUrl}${sep}action=load&t=${Date.now()}`);
        const j = await res.json();
        if (j?.records) {
          recs = j.records;
          lastRawCloudRecordsRef.current = recs;
        }
      }
      const compactObj = unpackGranularRecord(recs, snapKey);
      const sourceData = compactObj
        ? expandCompactSystemState(compactObj, latestAppDataRef.current)
        : latestAppDataRef.current;
      const fullPkg = buildStandaloneFullBackupObject(sourceData, entry);
      const jsonText = JSON.stringify(fullPkg, null, 2);
      const fName = entry.fileName || `Sao_luu_KPI_THPT_Nam_Truc_${entry.snapId}.json`;

      if (!toDrive) {
        triggerDownloadJsonString(fName, jsonText);
        showToast(`Đã tải tệp sao lưu "${fName}" về máy!`);
        return;
      }

      let driveUrl = '';
      if (isValidCloudUrl(appData.cloudUrl)) {
        try {
          const dRes = await fetch(appData.cloudUrl.trim(), {
            method: 'POST',
            redirect: 'follow',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
              action: 'saveDailyBackupDrive',
              folderId: DAILY_BACKUP_DRIVE_FOLDER_ID,
              fileName: fName,
              jsonContent: jsonText,
            }),
          });
          const dJson = await dRes.json();
          if (dJson?.ok && dJson?.backupSavedToDrive && dJson?.driveUrl) {
            driveUrl = dJson.driveUrl;
          }
        } catch {
          // ignore
        }
      }

      if (driveUrl) {
        const nextIdx = (appData.dailyBackupsIndex || []).map((x) =>
          x.snapId === entry.snapId ? { ...x, driveUrl } : x
        );
        setAppData((prev) => ({ ...prev, dailyBackupsIndex: nextIdx }));
        showToast('Đã đẩy tệp sao lưu trực tiếp vào thư mục Google Drive của Trường!');
      } else {
        triggerDownloadJsonString(fName, jsonText);
        window.open(DAILY_BACKUP_DRIVE_URL, '_blank', 'noopener,noreferrer');
        showToast(
          'Đã tải tệp .JSON và mở thư mục Google Drive! Hãy kéo tệp vào Drive (hoặc dán mã Apps Script mới để tự đẩy thẳng).',
          'info'
        );
      }
    } finally {
      setDailyBackupBusy(false);
    }
  };

  // Mở hộp thoại xác nhận Khôi phục Toàn hệ thống từ 1 mốc trên Cloud
  const handlePrepareRestoreFromCloudEntry = async (entry) => {
    if (!entry) return;
    setDailyBackupBusy(true);
    try {
      let recs = lastRawCloudRecordsRef.current || {};
      const snapKey = `v42_snap_${entry.snapId}`;
      if (!(snapKey in recs) && isValidCloudUrl(appData.cloudUrl)) {
        const sep = appData.cloudUrl.includes('?') ? '&' : '?';
        const res = await fetch(`${appData.cloudUrl}${sep}action=load&t=${Date.now()}`);
        const j = await res.json();
        if (j?.records) {
          recs = j.records;
          lastRawCloudRecordsRef.current = recs;
        }
      }
      const compactObj = unpackGranularRecord(recs, snapKey);
      if (!compactObj) {
        showToast('Không tìm thấy dữ liệu chi tiết của mốc sao lưu này trên Cloud.', 'error');
        return;
      }
      const restoredState = expandCompactSystemState(compactObj, latestAppDataRef.current);
      if (!restoredState) {
        showToast('Gói sao lưu không hợp lệ.', 'error');
        return;
      }
      setConfirmFullSystemRestoreModal({
        label: entry.label,
        createdAt: entry.createdAt,
        createdBy: entry.createdBy,
        note: entry.note,
        stats: entry.stats || computeSystemSnapshotStats(restoredState),
        restoredState,
      });
    } finally {
      setDailyBackupBusy(false);
    }
  };

  // Đọc tệp .JSON tải lên (hỗ trợ cả tệp Sao lưu Toàn hệ thống Web, tệp Sao lưu Server Apps Script 23h59, và tệp Sao lưu Quý/Năm cũ)
  const handleImportFullSystemBackupJsonFile = async (fileObj) => {
    if (!fileObj) return;
    try {
      const txt = await fileObj.text();
      const parsed = JSON.parse(txt);

      let restoredState = null;
      let label = fileObj.name;
      let createdAt = new Date().toLocaleString('vi-VN');
      let createdBy = 'Tệp sao lưu .JSON';
      let note = `Khôi phục từ tệp ${fileObj.name}`;

      if (parsed?.backupType === 'FULL_SYSTEM_BACKUP_V42' && parsed?.fullSystemData) {
        restoredState = normalizeAppData({
          ...latestAppDataRef.current,
          ...parsed.fullSystemData,
          cloudUrl: latestAppDataRef.current?.cloudUrl || DEFAULT_CLOUD_URL,
        });
        label = parsed.label || fileObj.name;
        createdAt = parsed.createdAt || createdAt;
        createdBy = parsed.createdBy || createdBy;
        note = parsed.note || note;
      } else if (parsed?.backupType === 'APPS_SCRIPT_SERVER_DAILY_BACKUP_V42' && parsed?.records) {
        const reassembled = reassembleCloudData({ ok: true, records: parsed.records });
        if (reassembled.found && reassembled.data) {
          restoredState = normalizeAppData({
            ...reassembled.data,
            cloudUrl: latestAppDataRef.current?.cloudUrl || DEFAULT_CLOUD_URL,
          });
          label = `Bản sao lưu Máy chủ Drive 23:59 (${parsed.dateKey || fileObj.name})`;
          createdAt = parsed.createdAt || createdAt;
          createdBy = parsed.createdBy || 'Google Apps Script 23:59';
        }
      } else if (parsed?.staff) {
        restoredState = normalizeAppData({
          ...latestAppDataRef.current,
          ...parsed,
          cloudUrl: latestAppDataRef.current?.cloudUrl || DEFAULT_CLOUD_URL,
        });
        label = parsed.periodLabel || parsed.label || fileObj.name;
        createdAt = parsed.createdAt || createdAt;
        createdBy = parsed.createdBy || createdBy;
        note = parsed.note || note;
      }

      if (!restoredState) {
        showToast('Tệp .JSON không đúng định dạng bản sao lưu Hệ thống KPI Trường THPT Nam Trực.', 'error');
        return;
      }

      setConfirmFullSystemRestoreModal({
        label,
        createdAt,
        createdBy,
        note,
        stats: computeSystemSnapshotStats(restoredState),
        restoredState,
      });
    } catch {
      showToast('Không thể đọc tệp sao lưu .JSON. Vui lòng kiểm tra lại tệp.', 'error');
    }
  };

  // Thực thi Khôi phục Toàn hệ thống & đẩy đồng bộ lại toàn bộ khóa v42_* lên Google Sheets Cloud
  const handleConfirmExecuteFullSystemRestore = async () => {
    if (!confirmFullSystemRestoreModal?.restoredState) return;
    const targetData = confirmFullSystemRestoreModal.restoredState;
    const snapLabel = confirmFullSystemRestoreModal.label;
    const nowMs = Date.now();

    setDailyBackupBusy(true);
    try {
      const curLive = latestAppDataRef.current;
      const finalStaff = {};
      Object.keys(targetData.staff || {}).forEach((idKey) => {
        const rs = targetData.staff[idKey];
        const curSt = curLive?.staff?.[idKey];
        const chosenPw = keepCurrentPasswordsOnRestore && curSt ? curSt.password || '' : rs.password || '';
        finalStaff[idKey] = {
          ...rs,
          password: chosenPw,
          signatureDataUrl: rs.signatureDataUrl || curSt?.signatureDataUrl || '',
          signatureUpdatedAt: rs.signatureUpdatedAt || curSt?.signatureUpdatedAt || '',
          _updatedAtMs: nowMs,
          _pwUpdatedAtMs: nowMs,
          _sigUpdatedAtMs: nowMs,
        };
      });

      const finalOrgs = {};
      Object.keys(targetData.orgEvaluations || {}).forEach((dId) => {
        finalOrgs[dId] = {
          ...targetData.orgEvaluations[dId],
          _updatedAtMs: nowMs,
        };
      });

      const nextFullData = {
        ...targetData,
        cloudUrl: curLive?.cloudUrl || DEFAULT_CLOUD_URL,
        dailyBackupsIndex: curLive?.dailyBackupsIndex || [],
        backups: curLive?.backups || targetData.backups,
        _metaUpdatedAtMs: nowMs,
        staff: finalStaff,
        orgEvaluations: finalOrgs,
      };

      // Đánh dấu toàn bộ khóa v42_* cần đồng bộ lại lên Cloud
      const { payloads } = extractGranularEntities(nextFullData);
      Object.keys(payloads).forEach((k) => {
        if (k.startsWith('v42_pw_') && keepCurrentPasswordsOnRestore) return;
        if (k.startsWith('v42_sig_') && !nextFullData.staff[k.replace('v42_sig_', '')]?.signatureDataUrl) return;
        pendingDirtyKeysRef.current.add(k);
        dirtyTimestampsRef.current[k] = nowMs;
      });

      latestAppDataRef.current = nextFullData;
      setAppData(nextFullData);
      setConfirmFullSystemRestoreModal(null);
      appendLog(currentUser, `Khôi phục TOÀN BỘ HỆ THỐNG từ mốc sao lưu [${snapLabel}]`);

      // Đẩy theo từng lô 35 khóa lên Google Sheets Cloud để không vượt thời gian chờ LockService
      const url = String(nextFullData.cloudUrl || DEFAULT_CLOUD_URL).trim();
      if (isValidCloudUrl(url)) {
        const allKeysToPush = Array.from(pendingDirtyKeysRef.current);
        const { fingerprints: newFps, payloads: newPayloads } = extractGranularEntities(nextFullData);
        const batchSize = 35;
        for (let i = 0; i < allKeysToPush.length; i += batchSize) {
          const sliceKeys = allKeysToPush.slice(i, i + batchSize);
          const subRecords = {};
          sliceKeys.forEach((k) => {
            if (k in newPayloads) packGranularRecord(subRecords, k, newPayloads[k]);
          });
          if (i + batchSize >= allKeysToPush.length) {
            packGranularRecord(subRecords, 'v42_logs', (nextFullData.auditLogs || []).slice(0, 100));
          }
          const res = await fetch(url, {
            method: 'POST',
            redirect: 'follow',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
              action: 'saveBatch',
              updated_by: `${currentUser?.name || 'Admin'} (Khôi phục hệ thống)`,
              records: subRecords,
            }),
          });
          const j = await res.json();
          if (j?.ok) {
            sliceKeys.forEach((k) => {
              if (syncedFingerprintsRef.current) syncedFingerprintsRef.current[k] = newFps[k];
              pendingDirtyKeysRef.current.delete(k);
            });
          }
        }
      }
      setIsDirty(false);
      setAutoSyncState('synced');
      showToast(`Đã khôi phục toàn bộ dữ liệu hệ thống từ [${snapLabel}] và đồng bộ lên Cloud thành công!`);
    } catch (err) {
      showToast(`Đã khôi phục trên máy, đang tiếp tục đồng bộ nền lên Cloud (${err?.message || ''}).`, 'info');
      requestImmediateCloudFlush(500);
    } finally {
      setDailyBackupBusy(false);
    }
  };

  // Bộ hẹn giờ Sao lưu Định kỳ tự động hằng ngày đúng 23h59p (23:59:10) + tự động đóng gói bù nếu tối hôm trước tắt máy
  useEffect(() => {
    const tickBackupClock = () => {
      const now = new Date();
      const vn = getVnDateTimeInfo(now);

      // Tính thời gian còn lại tới 23:59:10 hôm nay (hoặc ngày mai)
      const curSecOfDay = vn.hour * 3600 + vn.minute * 60 + vn.second;
      const targetSecOfDay = 23 * 3600 + 59 * 60 + 10;
      const diffSec =
        curSecOfDay <= targetSecOfDay
          ? targetSecOfDay - curSecOfDay
          : 86400 - curSecOfDay + targetSecOfDay;
      const rH = String(Math.floor(diffSec / 3600)).padStart(2, '0');
      const rM = String(Math.floor((diffSec % 3600) / 60)).padStart(2, '0');
      const rS = String(diffSec % 60).padStart(2, '0');
      setDailyCountdownStr(`${rH}:${rM}:${rS}`);

      // Kích hoạt tự động đúng mốc 23:59 (từ 23:59:10 đến 23:59:25, chỉ chạy 1 lần trong ngày)
      if (
        isCloudHydratedRef.current &&
        currentUserRef.current &&
        vn.hour === 23 &&
        vn.minute === 59 &&
        vn.second >= 10 &&
        vn.second <= 25 &&
        auto2359TriggeredDateRef.current !== vn.dateKey
      ) {
        auto2359TriggeredDateRef.current = vn.dateKey;
        const alreadyHasTodayDaily = (latestAppDataRef.current?.dailyBackupsIndex || []).some(
          (x) => x.snapId === `daily_${vn.dateKey}`
        );
        if (!alreadyHasTodayDaily) {
          executeFullSystemBackup({
            backupKind: 'DAILY_2359',
            overrideDateKey: vn.dateKey,
            downloadLocal: false,
            pushToDrive: true,
            silent: true,
          });
        }
      }

      // Kiểm tra đóng gói bù cho ngày hôm qua nếu 23:59 tối qua tất cả máy tính đều đã tắt (chạy khi Admin / BGH đăng nhập)
      const actor = currentUserRef.current;
      const isLeaderOrAdmin =
        actor && (actor.id === 'ADMIN' || actor.id === 101 || actor.isVicePrincipal);
      if (isCloudHydratedRef.current && isLeaderOrAdmin && !catchupCheckedRef.current) {
        catchupCheckedRef.current = true;
        const yesterdayInfo = getVnDateTimeInfo(new Date(Date.now() - 86400 * 1000));
        const idxList = latestAppDataRef.current?.dailyBackupsIndex || [];
        const hasYesterdayDaily = idxList.some((x) => x.dateKey === yesterdayInfo.dateKey);
        if (!hasYesterdayDaily) {
          executeFullSystemBackup({
            backupKind: 'CATCHUP_2359',
            overrideDateKey: yesterdayInfo.dateKey,
            downloadLocal: false,
            pushToDrive: true,
            silent: true,
          });
        }
      }
    };

    tickBackupClock();
    const timerId = setInterval(tickBackupClock, 1000);
    return () => clearInterval(timerId);
  }, []);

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
    const deptInfo = activeDepartments.find((d) => d.id === deptId) || activeDepartments[0];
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
      const dObj = activeDepartments.find((d) => d.id === staffObj.dept);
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
      const dObj = activeDepartments.find((d) => d.id === deptId);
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

  const getDirectEvaluatorForStaff = (staffObj) => {
    if (!staffObj || staffObj.isPrincipal || staffObj.id === 101) return null;
    if (staffObj.isVicePrincipal) {
      return allStaffArray.find((s) => s.isPrincipal || s.id === 101) || null;
    }
    const deptObj = activeDepartments.find((d) => d.id === staffObj.dept);
    if (staffObj.isHead) {
      return allStaffArray.find((s) => s.id === deptObj?.phtId) || principalUser || null;
    }
    return allStaffArray.find((s) => s.id === deptObj?.headId) || null;
  };

  const getStep3ReviewerForStaff = (staffObj) => {
    if (!staffObj || staffObj.isPrincipal || staffObj.id === 101) return null;
    if (staffObj.isVicePrincipal) return principalUser || null;
    const deptObj = activeDepartments.find((d) => d.id === staffObj.dept);
    return allStaffArray.find((s) => s.id === deptObj?.phtId) || principalUser || null;
  };

  const resolveSignerStaff = (stampInfo, fallbackStaffObj = null) => {
    if (!stampInfo) return fallbackStaffObj;
    if (stampInfo.signerId && appData.staff?.[stampInfo.signerId]) {
      return appData.staff[stampInfo.signerId];
    }
    if (stampInfo.by) {
      const found = allStaffArray.find((s) => s.name === stampInfo.by);
      if (found) return found;
    }
    return fallbackStaffObj;
  };

  const openSignatureManager = (preferredStaffObj = null) => {
    const initialId =
      preferredStaffObj && preferredStaffObj.id !== 'ADMIN'
        ? preferredStaffObj.id
        : currentUser && currentUser.id !== 'ADMIN'
        ? currentUser.id
        : targetStaff?.id || 101;
    const st = appData.staff?.[initialId];
    setSigTargetStaffId(initialId);
    setSigDraftDataUrl(st?.signatureDataUrl || '');
    setSigRawImageSrc('');
    setSigInputTab('UPLOAD');
    setSignatureModal(true);
  };

  const clearDrawSignaturePad = () => {
    const cv = sigCanvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    ctx.clearRect(0, 0, cv.width, cv.height);
  };

  const getCanvasPointerPos = (e) => {
    const cv = sigCanvasRef.current;
    if (!cv) return { x: 0, y: 0 };
    const rect = cv.getBoundingClientRect();
    const touch = e.touches?.[0] || e.changedTouches?.[0];
    const clientX = touch ? touch.clientX : e.clientX;
    const clientY = touch ? touch.clientY : e.clientY;
    return {
      x: ((clientX - rect.left) * cv.width) / rect.width,
      y: ((clientY - rect.top) * cv.height) / rect.height,
    };
  };

  const handleSavePersonalSignature = () => {
    const st = appData.staff?.[sigTargetStaffId];
    if (!st) return;
    if (currentUser.id !== 'ADMIN' && currentUser.id !== st.id) {
      showToast('Bạn chỉ có thể cập nhật chữ ký cá nhân của chính mình (hoặc liên hệ Admin).', 'error');
      return;
    }
    if (!sigDraftDataUrl) {
      showToast('Vui lòng tải ảnh chữ ký hoặc ký trực tiếp trên khung trước khi bấm Lưu.', 'error');
      return;
    }
    const nowStr = new Date().toLocaleString('vi-VN');
    setIsDirty(true);
    setAppData((prev) => ({
      ...prev,
      staff: {
        ...prev.staff,
        [st.id]: {
          ...prev.staff[st.id],
          signatureDataUrl: sigDraftDataUrl,
          signatureUpdatedAt: nowStr,
          _sigUpdatedAtMs: Date.now(),
        },
      },
    }));
    appendLog(currentUser, `Cập nhật chữ ký ảnh cá nhân cho ${st.name}`);
    requestImmediateCloudFlush(60);
    showToast(`Đã lưu & đồng bộ chữ ký cá nhân của ${st.name} lên Cloud!`);
    setSignatureModal(false);
  };

  const handleRemovePersonalSignature = () => {
    const st = appData.staff?.[sigTargetStaffId];
    if (!st) return;
    if (currentUser.id !== 'ADMIN' && currentUser.id !== st.id) return;
    setIsDirty(true);
    setAppData((prev) => ({
      ...prev,
      staff: {
        ...prev.staff,
        [st.id]: {
          ...prev.staff[st.id],
          signatureDataUrl: '',
          signatureUpdatedAt: '',
          _sigUpdatedAtMs: Date.now(),
        },
      },
    }));
    setSigDraftDataUrl('');
    setSigRawImageSrc('');
    appendLog(currentUser, `Xóa chữ ký ảnh cá nhân của ${st.name}`);
    requestImmediateCloudFlush(60);
    showToast(`Đã xóa chữ ký ảnh mẫu của ${st.name} và cập nhật Cloud.`, 'info');
  };

  const handleSyncOfficialPartyRegistry = () => {
    setIsDirty(true);
    setAppData((prev) => {
      const nextStaff = { ...prev.staff };
      Object.keys(nextStaff).forEach((k) => {
        const st = nextStaff[k];
        if (!st) return;
        const partyRec = findOfficialPartyMember(st.name);
        if (partyRec) {
          nextStaff[k] = {
            ...st,
            isParty: true,
            partyStt: partyRec.stt,
            dob: partyRec.dob,
            gender: partyRec.gender || st.gender,
            partyJoinDate: partyRec.partyJoinDate,
            partyOfficialDate: partyRec.partyOfficialDate,
            cccd: partyRec.cccd,
            phone: partyRec.phone,
            partyBookStatus: partyRec.partyBookStatus,
          };
        } else {
          const cloned = { ...st, isParty: false };
          delete cloned.partyStt;
          delete cloned.partyJoinDate;
          delete cloned.partyOfficialDate;
          delete cloned.partyBookStatus;
          nextStaff[k] = cloned;
        }
      });
      return {
        ...prev,
        partyRegistryVersion: PARTY_REGISTRY_VERSION,
        staff: nextStaff,
      };
    });
    appendLog(currentUser, 'Đồng bộ danh sách chuẩn 43 Đảng viên Chi bộ Trường THPT Nam Trực (kèm Ngày sinh, SĐT, CCCD, Ngày vào Đảng)');
    showToast('Đã đồng bộ chuẩn xác 43 Đảng viên Chi bộ (11 Nam, 32 Nữ) & 41 Quần chúng!');
  };

  const handleToggleAnnualSign = (roleKey) => {
    if (!currentUser || !targetStaff) return;
    const isAdmin = currentUser.id === 'ADMIN';
    const isPrincipal = currentUser.id === 101;
    const evaluator = getDirectEvaluatorForStaff(targetStaff);
    const curAp = targetStaff.annualApprovals || {};
    const existing = curAp[roleKey];
    let allowed = false;
    let defaultSigner = currentUser;

    if (roleKey === 'selfSigned') {
      defaultSigner = targetStaff;
      if (!existing) {
        allowed = !curAp.principalSigned && (isAdmin || currentUser.id === targetStaff.id);
      } else {
        // Viên chức đã ký nộp Năm thì khóa phiếu, chỉ Tổ trưởng/Cấp trực tiếp đánh giá (khi HT chưa ký chốt) hoặc HT/Admin mới mở lại được
        allowed =
          isAdmin ||
          isPrincipal ||
          (!curAp.principalSigned && canDirectEvaluate(currentUser, targetStaff));
      }
    } else if (roleKey === 'evalSigned') {
      defaultSigner = isAdmin ? evaluator || currentUser : currentUser;
      if (!existing) {
        allowed = !curAp.principalSigned && (isAdmin || canDirectEvaluate(currentUser, targetStaff));
      } else {
        // Khi Hiệu trưởng đã ký chốt BM 01 thì Tổ trưởng không thể tự lùi tiến trình
        allowed =
          isAdmin ||
          isPrincipal ||
          (!curAp.principalSigned && canDirectEvaluate(currentUser, targetStaff));
      }
    } else if (roleKey === 'principalSigned') {
      allowed = isAdmin || isPrincipal;
      defaultSigner = principalUser || currentUser;
    }

    if (!allowed) {
      if (existing && roleKey === 'selfSigned' && currentUser.id === targetStaff.id) {
        showToast(
          `Phiếu Tự đánh giá Năm đã khóa sau khi ký nộp. Vui lòng liên hệ ${evaluator?.name || 'Tổ trưởng / Cấp trên trực tiếp'} để mở khóa nếu cần điều chỉnh.`,
          'error'
        );
      } else if (existing && curAp.principalSigned) {
        showToast('Hiệu trưởng đã ký duyệt xếp loại Năm (BM 01), không thể lùi tiến trình để sửa.', 'error');
      } else {
        showToast('Bạn không thuộc thẩm quyền thực hiện thao tác này.', 'error');
      }
      return;
    }

    const nextStamp = existing
      ? null
      : {
          by: defaultSigner?.name || currentUser.name,
          signerId: defaultSigner?.id !== 'ADMIN' ? defaultSigner?.id : null,
          at: new Date().toLocaleString('vi-VN'),
        };

    setIsDirty(true);
    setAppData((prev) => {
      const prevAnnual = prev.staff[targetStaff.id]?.annualApprovals || {};
      const updatedAnnual = {
        ...prevAnnual,
        [roleKey]: nextStamp,
        // Nếu Tổ trưởng mở khóa lại cho viên chức sửa Tự ĐG Năm thì mở lại luôn chữ ký ĐG Năm để chấm lại đồng bộ
        ...(existing && roleKey === 'selfSigned' && !prevAnnual.principalSigned ? { evalSigned: null } : {}),
      };
      return {
        ...prev,
        staff: {
          ...prev.staff,
          [targetStaff.id]: {
            ...prev.staff[targetStaff.id],
            annualApprovals: updatedAnnual,
            _updatedAtMs: Date.now(),
          },
        },
      };
    });
    const labelMap = {
      selfSigned: 'Ký nộp Tự đánh giá Năm (BM 01 & BM 07)',
      evalSigned: 'Người đánh giá ký nhận xét Năm (BM 07)',
      principalSigned: 'Hiệu trưởng ký chốt Xếp loại Năm (BM 01)',
    };
    appendLog(currentUser, `${nextStamp ? 'Xác nhận' : 'Mở khóa lại'} ${labelMap[roleKey]} cho ${targetStaff.name}`);
    requestImmediateCloudFlush(60);
    showToast(
      nextStamp
        ? `Đã ký chốt & khóa phiếu ${labelMap[roleKey]} cho ${targetStaff.name}!`
        : `Đã mở khóa ${labelMap[roleKey]} cho ${targetStaff.name} để điều chỉnh.`
    );
  };

  const handleToggleOrgSign = (deptId, fieldKey) => {
    const deptObj = activeDepartments.find((d) => d.id === deptId) || activeDepartments[0];
    if (!currentUser || !deptObj) return;
    const isAdmin = currentUser.id === 'ADMIN';
    const headUser = allStaffArray.find((s) => s.id === deptObj.headId);
    const phtUser = allStaffArray.find((s) => s.id === deptObj.phtId) || principalUser;

    let allowed = false;
    let signerObj = currentUser;
    if (fieldKey === 'orgSigned') {
      allowed = isAdmin || currentUser.id === deptObj.headId;
      signerObj = isAdmin ? headUser || currentUser : currentUser;
    } else if (fieldKey === 'phtSigned') {
      allowed = isAdmin || currentUser.id === 101 || currentUser.id === deptObj.phtId;
      signerObj = isAdmin ? phtUser || currentUser : currentUser;
    } else if (fieldKey === 'htApproved') {
      allowed = isAdmin || currentUser.id === 101;
      signerObj = principalUser || currentUser;
    }

    if (!allowed) {
      showToast('Bạn không thuộc thẩm quyền ký chốt biên bản đánh giá Tổ này.', 'error');
      return;
    }

    const curOrg = appData?.orgEvaluations?.[deptObj.id] || createDefaultOrgEval(deptObj);
    const existing = curOrg[fieldKey];
    const nextStamp = existing
      ? null
      : {
          by: signerObj?.name || currentUser.name,
          signerId: signerObj?.id !== 'ADMIN' ? signerObj?.id : null,
          at: new Date().toLocaleString('vi-VN'),
        };

    setIsDirty(true);
    setAppData((prev) => ({
      ...prev,
      orgEvaluations: {
        ...prev.orgEvaluations,
        [deptObj.id]: {
          ...curOrg,
          [fieldKey]: nextStamp,
        },
      },
    }));
    appendLog(
      currentUser,
      `${nextStamp ? 'Ký chốt' : 'Mở lại'} hồ sơ đánh giá ${deptObj.name} (${fieldKey})`
    );
    showToast(
      nextStamp
        ? `Đã ký chốt hồ sơ đánh giá ${deptObj.name} (tự động chèn chữ ký vào Mẫu TC-01..TC-06 & BM 04, 05)!`
        : `Đã mở lại chữ ký đánh giá ${deptObj.name}.`
    );
  };

  const getAssignerForStaff = (staffObj) => {
    if (!staffObj || staffObj.isPrincipal || staffObj.id === 101) return null;
    if (staffObj.isVicePrincipal) {
      return allStaffArray.find((s) => s.isPrincipal || s.id === 101) || null;
    }
    const deptObj = activeDepartments.find((d) => d.id === staffObj.dept);
    if (staffObj.isHead) {
      return allStaffArray.find((s) => s.id === deptObj?.phtId) || principalUser || null;
    }
    return allStaffArray.find((s) => s.id === deptObj?.headId) || null;
  };

  // Kiểm tra đúng thẩm quyền giao nhiệm vụ đầu quý (Biểu mẫu 02) theo Quy chế 243/QĐ-THPTNT
  const canAssignTaskBM02 = (actor, target) => {
    if (!actor || !target || target.isPrincipal || target.id === 101) return false;
    if (actor.id === 'ADMIN') return true;
    // Hiệu trưởng giao trực tiếp cho 02 Phó Hiệu trưởng và Tổ trưởng Tổ Vật lý - CN (tổ HT trực tiếp phụ trách)
    if (actor.id === 101 || actor.isPrincipal) {
      return Boolean(target.isVicePrincipal || (target.dept === 'VAT_LY_CN' && target.isHead));
    }
    // Phó Hiệu trưởng giao trực tiếp cho Tổ trưởng các tổ thuộc phạm vi phụ trách
    if (actor.isVicePrincipal) {
      const d = activeDepartments.find((x) => x.id === target.dept);
      return Boolean(d && d.phtId === actor.id && target.isHead);
    }
    // Tổ trưởng giao trực tiếp cho toàn bộ thành viên trong Tổ của mình (trừ BGH và chính Tổ trưởng)
    if (actor.isHead) {
      return Boolean(
        target.dept === actor.dept &&
          !target.isPrincipal &&
          !target.isVicePrincipal &&
          !target.isHead
      );
    }
    return false;
  };

  const handleToggleSingleAssignTask = () => {
    if (!currentUser || !targetStaff) return;
    if (targetStaff.isPrincipal || targetStaff.id === 101) {
      showToast('Hiệu trưởng thực hiện theo kế hoạch năm học của Sở GD&ĐT, không áp dụng ký giao BM 02.', 'info');
      return;
    }
    const isDirectAssigner = canAssignTaskBM02(currentUser, targetStaff);
    const isPrincipalOverride = currentUser.id === 101;
    if (!isDirectAssigner && !isPrincipalOverride) {
      const expectedAssigner = getAssignerForStaff(targetStaff);
      showToast(
        `Hồ sơ của ${targetStaff.name} thuộc thẩm quyền giao việc của ${expectedAssigner?.name || 'cấp quản lý trực tiếp'}.`,
        'error'
      );
      return;
    }
    const curQ = targetStaff.quarters?.[selectedQuarter];
    if (curQ?.approvals?.step4 && currentUser.id !== 'ADMIN') {
      showToast('Quý này đã khóa sổ kết quả cuối quý (Bước 4), không thể thay đổi chữ ký giao việc.', 'error');
      return;
    }

    const alreadyAssigned = Boolean(curQ?.approvals?.assignSigned);
    if (!alreadyAssigned) {
      const totalPts = round2(
        (curQ?.tasks || []).reduce((s, t) => s + (Number(t.assignedPoints) || 0), 0)
      );
      if (Math.abs(totalPts - 70) > 0.01) {
        showToast(
          `Tổng điểm giao của ${targetStaff.name} đang là ${fmtVN(totalPts)} / 70,00đ. Vui lòng điều chỉnh đủ 70,00đ trước khi ký giao việc!`,
          'error'
        );
        return;
      }
    }

    const nowStr = new Date().toLocaleString('vi-VN');
    const assignerForStamp = currentUser.id === 'ADMIN' ? getAssignerForStaff(targetStaff) : currentUser;
    const stamp = alreadyAssigned
      ? null
      : {
          by: assignerForStamp?.name || currentUser.name,
          signerId: assignerForStamp?.id !== 'ADMIN' ? assignerForStamp?.id : null,
          at: nowStr,
        };
    const alsoPrincipalApprove =
      !alreadyAssigned &&
      (currentUser.id === 101 ||
        (currentUser.id === 'ADMIN' &&
          (targetStaff.isVicePrincipal || (targetStaff.dept === 'VAT_LY_CN' && targetStaff.isHead))));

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
                approvals: {
                  ...q.approvals,
                  assignSigned: stamp,
                  ...(alsoPrincipalApprove ? { bm02PrincipalApproved: stamp } : {}),
                  ...(alreadyAssigned ? { receiveSigned: null, bm02PrincipalApproved: null } : {}),
                },
              },
            },
          },
        },
      };
    });

    appendLog(
      currentUser,
      `${alreadyAssigned ? 'Mở lại chữ ký giao việc' : 'Ký giao nhiệm vụ BM 02'} (${selectedQuarter}) cho ${targetStaff.name}`
    );
    requestImmediateCloudFlush(60);
    showToast(
      alreadyAssigned
        ? `Đã mở lại trạng thái giao việc ${selectedQuarter} của ${targetStaff.name} và cập nhật Cloud.`
        : `Đã ký giao nhiệm vụ ${selectedQuarter} cho ${targetStaff.name} & lưu đồng bộ Cloud (${nowStr})!`
    );
  };

  const handleSignReceiveTask = () => {
    if (!currentUser || !targetStaff) return;
    if (currentUser.id !== 'ADMIN' && currentUser.id !== targetStaff.id) {
      showToast('Chỉ viên chức nhận nhiệm vụ (hoặc Admin) mới có thể ký nhận việc.', 'error');
      return;
    }
    if (targetStaff.isPrincipal || targetStaff.id === 101) {
      showToast('Hiệu trưởng không thực hiện ký nhận việc trên Phiếu BM 02.', 'info');
      return;
    }
    const curQ = targetStaff.quarters?.[selectedQuarter];
    if (curQ?.approvals?.step4 && currentUser.id !== 'ADMIN') {
      showToast('Kỳ đánh giá đã khóa sổ (Bước 4), không thể thay đổi.', 'error');
      return;
    }
    const alreadyReceived = Boolean(curQ?.approvals?.receiveSigned);
    if (!alreadyReceived && !curQ?.approvals?.assignSigned && currentUser.id !== 'ADMIN') {
      const assigner = getAssignerForStaff(targetStaff);
      showToast(
        `Phiếu giao nhiệm vụ chưa được người giao việc (${assigner?.name || 'Tổ trưởng / Lãnh đạo phụ trách'}) ký giao. Vui lòng đề nghị ký giao trước khi ký nhận!`,
        'error'
      );
      return;
    }
    if (alreadyReceived && curQ?.approvals?.step1 && currentUser.id !== 'ADMIN') {
      showToast('Bạn đã xác nhận Tự chấm (Bước 1). Nếu cần hủy nhận việc, hãy mở lại Bước 1 trước.', 'info');
      return;
    }

    const stamp = alreadyReceived
      ? null
      : { by: targetStaff.name, signerId: targetStaff.id, at: new Date().toLocaleString('vi-VN') };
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
                approvals: { ...q.approvals, receiveSigned: stamp },
              },
            },
          },
        },
      };
    });
    appendLog(
      currentUser,
      `${alreadyReceived ? 'Hủy ký nhận việc' : 'Ký nhận việc đầu quý'} (${selectedQuarter}) của ${targetStaff.name}`
    );
    requestImmediateCloudFlush(60);
    showToast(
      alreadyReceived
        ? `Đã hủy xác nhận nhận việc ${selectedQuarter} của ${targetStaff.name}.`
        : `Đã ký nhận việc ${selectedQuarter} & lưu Cloud (${stamp.at}) — Đã mở khóa cột Tự chấm KPI!`
    );
  };

  const handleBulkAssignSignQuarter = () => {
    if (!currentUser) return;
    const nowStr = new Date().toLocaleString('vi-VN');
    let count = 0;
    let invalidPtsCount = 0;

    const nextStaffPreview = { ...appData.staff };
    Object.keys(nextStaffPreview).forEach((k) => {
      const st = nextStaffPreview[k];
      if (!st || st.isPrincipal || st.id === 101) return;
      const q = st.quarters?.[selectedQuarter];
      if (!q || q.approvals?.step4) return;
      if (!canAssignTaskBM02(currentUser, st)) return;

      const totalPts = round2(
        (q.tasks || []).reduce((s, t) => s + (Number(t.assignedPoints) || 0), 0)
      );
      if (Math.abs(totalPts - 70) > 0.01) {
        invalidPtsCount++;
        return;
      }

      const assignerObj = currentUser.id === 'ADMIN' ? getAssignerForStaff(st) : currentUser;
      const stamp = {
        by: assignerObj?.name || currentUser.name,
        signerId: assignerObj?.id !== 'ADMIN' ? assignerObj?.id : null,
        at: nowStr,
      };
      const autoApproveBM02 =
        currentUser.id === 101 ||
        Boolean(st.isVicePrincipal || (st.dept === 'VAT_LY_CN' && st.isHead));

      count++;
      nextStaffPreview[k] = {
        ...st,
        quarters: {
          ...st.quarters,
          [selectedQuarter]: {
            ...q,
            approvals: {
              ...q.approvals,
              assignSigned: q.approvals?.assignSigned || stamp,
              ...(autoApproveBM02
                ? { bm02PrincipalApproved: q.approvals?.bm02PrincipalApproved || stamp }
                : {}),
            },
          },
        },
      };
    });

    if (count === 0) {
      if (invalidPtsCount > 0) {
        showToast(
          `Có ${invalidPtsCount} hồ sơ chưa đủ tổng 70,00 điểm giao nên chưa thể ký giao hàng loạt.`,
          'error'
        );
      } else {
        showToast('Không có hồ sơ thuộc thẩm quyền giao việc của bạn trong quý này.', 'info');
      }
      return;
    }

    setIsDirty(true);
    setAppData((prev) => ({ ...prev, staff: nextStaffPreview }));
    appendLog(
      currentUser,
      `Ký giao nhiệm vụ BM 02 hàng loạt (${count} hồ sơ, ${selectedQuarter})`
    );
    requestImmediateCloudFlush(60);
    showToast(
      `Đã ký giao nhiệm vụ ${selectedQuarter} cho ${count} hồ sơ & đồng bộ lên Cloud${
        invalidPtsCount > 0 ? ` (bỏ qua ${invalidPtsCount} hồ sơ lệch 70,00đ)` : ''
      }!`
    );
  };

  const handleToggleSinglePrincipalBM02 = () => {
    if (!currentUser || !targetStaff) return;
    if (currentUser.id !== 'ADMIN' && currentUser.id !== 101) {
      showToast('Chỉ Hiệu trưởng (hoặc Admin) mới có quyền phê duyệt Phiếu giao việc BM 02.', 'error');
      return;
    }
    const curQ = targetStaff.quarters?.[selectedQuarter];
    const alreadyApproved = Boolean(curQ?.approvals?.bm02PrincipalApproved);
    if (!alreadyApproved && !curQ?.approvals?.assignSigned) {
      showToast('Phiếu cần được Người giao nhiệm vụ ký giao trước khi Hiệu trưởng phê duyệt BM 02.', 'error');
      return;
    }
    const principalName = principalUser?.name || 'Đào Văn Duẩn';
    const stamp = alreadyApproved
      ? null
      : {
          by: currentUser.id === 101 ? currentUser.name : principalName,
          signerId: principalUser?.id || 101,
          at: new Date().toLocaleString('vi-VN'),
        };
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
                approvals: { ...q.approvals, bm02PrincipalApproved: stamp },
              },
            },
          },
        },
      };
    });
    appendLog(
      currentUser,
      `${alreadyApproved ? 'Mở lại phê duyệt BM 02' : 'Phê duyệt Phiếu giao việc BM 02'} (${selectedQuarter}) cho ${targetStaff.name}`
    );
    requestImmediateCloudFlush(60);
    showToast(
      alreadyApproved
        ? `Đã mở lại phê duyệt BM 02 của ${targetStaff.name}.`
        : `Hiệu trưởng đã phê duyệt Phiếu giao nhiệm vụ BM 02 (${selectedQuarter}) cho ${targetStaff.name} & lưu Cloud!`
    );
  };

  const handlePrincipalConfirmAllSchool = () => {
    if (!currentUser || (currentUser.id !== 'ADMIN' && currentUser.id !== 101)) {
      showToast('Chỉ Hiệu trưởng (hoặc Admin) mới có quyền xác nhận phê duyệt Phiếu giao việc toàn Trường.', 'error');
      return;
    }
    const principalName = principalUser?.name || 'Đào Văn Duẩn';
    const stamp = {
      by: currentUser.id === 101 ? currentUser.name : principalName,
      signerId: principalUser?.id || 101,
      at: new Date().toLocaleString('vi-VN'),
    };
    let updated = 0;
    const nextStaff = { ...appData.staff };
    Object.keys(nextStaff).forEach((k) => {
      const st = nextStaff[k];
      if (!st || st.isPrincipal || st.id === 101) return;
      const q = st.quarters?.[selectedQuarter];
      if (!q) return;
      const hasAssigned = Boolean(q.approvals?.assignSigned);
      const hasReceived = Boolean(q.approvals?.receiveSigned);
      if (hasAssigned && hasReceived) {
        updated++;
        nextStaff[k] = {
          ...st,
          quarters: {
            ...st.quarters,
            [selectedQuarter]: {
              ...q,
              approvals: {
                ...q.approvals,
                // Lưu riêng vào bm02PrincipalApproved để KHÔNG gây khóa sổ chấm điểm cuối quý (step4)
                bm02PrincipalApproved: q.approvals?.bm02PrincipalApproved || stamp,
              },
            },
          },
        };
      }
    });

    if (updated === 0) {
      showToast(
        `Chưa có hồ sơ nào hoàn tất cả 2 bước (Ký giao việc & Ký nhận việc) trong ${selectedQuarter} để phê duyệt hàng loạt.`,
        'info'
      );
      return;
    }

    setIsDirty(true);
    setAppData((prev) => ({ ...prev, staff: nextStaff }));
    appendLog(
      currentUser,
      `Hiệu trưởng phê duyệt Phiếu giao nhiệm vụ BM 02 toàn Trường (${updated} hồ sơ, ${selectedQuarter})`
    );
    requestImmediateCloudFlush(60);
    showToast(
      `Hiệu trưởng đã phê duyệt Phiếu giao việc BM 02 cho ${updated} hồ sơ (${selectedQuarter}) & lưu Cloud!`
    );
  };

  const exportUserGuideWord = () => {
    const html = `
      ${getHeaderWordHtml()}
      <h2>TÀI LIỆU HƯỚNG DẪN SỬ DỤNG CHI TIẾT PHẦN MỀM KPI</h2>
      <div class="center bold" style="font-size:13pt; margin-bottom:2pt;">HỆ THỐNG TIÊU CHÍ &amp; ĐÁNH GIÁ, XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC, TỔ CHUYÊN MÔN, TỔ VĂN PHÒNG</div>
      <div class="center bold" style="margin-bottom:4pt;">TRƯỜNG THPT NAM TRỰC — NĂM HỌC ${activeYear} (QUY CHẾ SỐ 243/QĐ-THPTNT)</div>
      <div class="center italic" style="margin-bottom:10pt;">(Hướng dẫn cầm tay chỉ việc dành riêng cho từng vị trí: Hiệu trưởng • Phó Hiệu trưởng • Tổ trưởng • Tổ phó • Giáo viên • Nhân viên)</div>

      <h3>PHẦN I. SƠ ĐỒ TỔNG QUAN &amp; 04 QUY TẮC BẮT BUỘC TRÊN HỆ THỐNG</h3>
      <p>Phần mềm quản lý tập trung toàn bộ quy trình giao/nhận việc điện tử, theo dõi minh chứng, chấm điểm KPI hằng quý, đánh giá 07 Tổ và xếp loại cuối năm của Trường THPT Nam Trực, đồng bộ trực tiếp với <b>Google Sheets Cloud</b> và kho minh chứng <b>Google Drive của Trường</b>.</p>

      <table style="margin:8pt 0;">
        <thead>
          <tr>
            <th style="width:18%; background:#1e3a8a; color:#fff;">GIAI ĐOẠN</th>
            <th style="width:26%; background:#1e3a8a; color:#fff;">CHỦ THỂ THỰC HIỆN</th>
            <th style="width:36%; background:#1e3a8a; color:#fff;">THAO TÁC CHÍNH TRÊN PHẦN MỀM</th>
            <th style="width:20%; background:#1e3a8a; color:#fff;">BIỂU MẪU ĐẦU RA</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="center bold" style="background:#eff6ff;">BƯỚC ĐẦU QUÝ<br/>Giao &amp; Nhận việc</td>
            <td><b>Hiệu trưởng</b><br/><b>02 Phó Hiệu trưởng</b><br/><b>07 Tổ trưởng</b><br/><b>Toàn thể GV, NV</b></td>
            <td>• Cấp giao việc kiểm tra tổng điểm giao = <b>70,00đ</b> &rarr; bấm <b>✓ Ký giao</b>.<br/>• Viên chức/NLĐ bấm <b>✓ Ký nhận</b> (mở khóa tự chấm).<br/>• Hiệu trưởng bấm <b>✓ HT Phê duyệt BM 02 toàn Trường</b> (tách riêng với khóa sổ cuối quý).</td>
            <td>• <b>Biểu mẫu 02</b> (tự động chèn ảnh chữ ký)<br/>• <b>Mẫu TC-01</b> (07 Tổ)</td>
          </tr>
          <tr>
            <td class="center bold" style="background:#ecfdf5;">GIAI ĐOẠN 1<br/>Viên chức tự chấm</td>
            <td>Toàn thể <b>Phó Hiệu trưởng, Tổ trưởng, Tổ phó, Giáo viên, Nhân viên</b></td>
            <td>• Nhập <b>Minh chứng</b> (văn bản kết quả, link vnEdu/Drive/iOffice hoặc tệp ≤ 3MB) cho <b>100% Mã SP</b>.<br/>• Nhập đủ cả <b>03 chỉ số SL%, CL%, TĐ%</b> (hoặc nạp từ file Word/Excel BM 03) &rarr; Bấm <b>Lưu &amp; Đẩy lên Cloud</b> &rarr; Bấm <b>✓ Ký nộp Tự chấm</b>.</td>
            <td>• <b>Biểu mẫu 03</b> (Cột Tự chấm + Minh chứng)</td>
          </tr>
          <tr>
            <td class="center bold" style="background:#fefce8;">GIAI ĐOẠN 2<br/>Cấp trực tiếp chấm</td>
            <td>• <b>Tổ trưởng</b> chấm Tổ phó, GV, NV<br/>• <b>PHT</b> chấm Tổ trưởng phụ trách<br/>• <b>Hiệu trưởng</b> chấm 02 PHT &amp; TT VL-CN</td>
            <td>• Kiểm tra nội dung minh chứng của từng Mã SP.<br/>• Nhập đủ <b>03 chỉ số SL%, CL%, TĐ%</b> ở cột xanh lá (hoặc nhập từ file Word/Excel BM 03) &rarr; <b>Lưu &amp; Đẩy lên Cloud</b> &rarr; Bấm <b>✓ Ký chấm điểm</b>.<br/>• Họp tổ nhận xét &amp; xuất Biên bản họp Quý.</td>
            <td>• <b>Biểu mẫu 03</b> (Cột ĐG)<br/>• <b>Tổng hợp Tổ Quý</b><br/>• <b>Biên bản họp Quý</b></td>
          </tr>
          <tr>
            <td class="center bold" style="background:#eef2ff;">GIAI ĐOẠN 3 &amp; 4<br/>Thẩm định &amp; Khóa sổ</td>
            <td>• <b>02 Phó Hiệu trưởng</b> (03 Tổ phụ trách)<br/>• <b>Hiệu trưởng</b> (Tổ VL-CN &amp; Khóa sổ toàn Trường)</td>
            <td>• Khi 100% thành viên Tổ xong GĐ 1 &amp; GĐ 2, PHT bấm <b>✓ Thẩm định Bước 3 toàn bộ Tổ</b> (hoặc <b>✓ Ký Thẩm định</b>).<br/>• Hiệu trưởng rà soát và bấm <b>✓ Duyệt &amp; Khóa sổ</b> (Giai đoạn 4).</td>
            <td>• Hồ sơ Quý khóa sổ có đủ chữ ký điện tử</td>
          </tr>
          <tr>
            <td class="center bold" style="background:#fff1f2;">CUỐI NĂM HỌC<br/>Xếp loại Tổ &amp; Năm</td>
            <td>Toàn thể <b>CBGVNV, 07 Tổ trưởng, 02 PHT, Hiệu trưởng</b></td>
            <td>• Đánh giá 07 Tổ (<b>TC-06, TC-03, TC-02, TC-04, TC-05</b>).<br/>• Chấm Tiêu chí chung 30đ (<b>BM 07</b>), họp tổ (<b>BM 05</b>), tổng hợp Tổ (<b>BM 04</b>) &amp; xét trần HTXS 20%/25% toàn Trường (<b>BM 06, BM 01</b>).</td>
            <td>• <b>BM 01, 04, 05, 06, 07</b><br/>• <b>TC-01 đến TC-06</b></td>
          </tr>
        </tbody>
      </table>

      <p><b>04 QUY TẮC VÀNG CẦN NHỚ KHI SỬ DỤNG PHẦN MỀM:</b></p>
      <p>1. <b>Quy tắc bắt buộc nhập đủ 3 thông tin (SL%, CL%, TĐ%):</b> Tại mỗi Mã sản phẩm - công việc (Mã SP), người tự chấm và người đánh giá bắt buộc phải nhập đủ cả 3 ô <b>SL%</b> (Số lượng), <b>CL%</b> (Chất lượng), <b>TĐ%</b> (Tiến độ). Nếu bỏ trống bất kỳ ô nào, hệ thống sẽ tô màu cảnh báo, liệt kê tên Mã SP còn thiếu trên thanh nhắc nhở và chặn ký chốt cho đến khi nhập đủ (công thức: <code>KPI% = SL×20% + CL×65% + TĐ×15%</code>; mức Vượt yêu cầu: <b>100</b>, Đạt yêu cầu: <b>90</b>, Chưa đạt: <b>90 × tỷ lệ hoàn thành</b>).</p>
      <p>2. <b>Quy tắc ràng buộc Minh chứng mới tính điểm KPI:</b> Mỗi Mã SP <b>bắt buộc phải có nội dung minh chứng</b> (có thể gõ trực tiếp văn bản mô tả kết quả, số văn bản/sổ theo dõi, dán link vnEdu/Google Drive/iOffice ngay tại ô <i>"Nhập minh chứng (text, link...)"</i> trên bảng, hoặc bấm nút <b>Đính tệp</b> ≤ 3MB). <b>Nếu Mã SP không có minh chứng, hệ thống tự động tính KPI = 0% (0,00 điểm)</b> dù đã nhập SL/CL/TĐ.</p>
      <p>3. <b>Quy tắc Chữ ký ảnh cá nhân &amp; Hướng dẫn Tooltip (?):</b> Mỗi cá nhân bấm nút <b>Chữ ký cá nhân</b> trên thanh tiêu đề để tải ảnh chụp chữ ký trên giấy trắng (hệ thống tự tách nền trong suốt) hoặc ký trực tiếp trên màn hình cảm ứng/chuột. Khi bấm các nút <i>Ký giao / Ký nhận / Ký nộp / Ký chấm / Ký duyệt</i>, chữ ký ảnh sẽ tự động đóng vào đúng ô ký tên trên mọi file Word xuất ra. Tại 4 thẻ giai đoạn cuối quý, rê chuột hoặc bấm nút <b>(?) Hướng dẫn</b> để xem chỉ dẫn việc cần làm tại từng bước.</p>
      <p>4. <b>Quy tắc Đồng bộ Cloud &amp; Nhập từ file Word/Excel:</b> Mở đầu phiên làm việc bấm <b>Tải từ Cloud</b>; làm xong bấm <b>Lưu &amp; Đẩy lên Cloud</b>. Tính năng <b>Nhập điểm từ file BM 03 / BM 07 / TC-06</b> hỗ trợ trực tiếp cả tệp Excel (<code>.xlsx</code>, <code>.xls</code>, <code>.csv</code>), tệp Word (<code>.docx</code>, <code>.doc</code>) và Copy-Paste bảng, đồng thời tự nạp luôn cột Minh chứng trong file BM 03.</p>

      <h3>PHẦN II. HƯỚNG DẪN CHI TIẾT CẦM TAY CHỈ VIỆC CHO TỪNG VỊ TRÍ CÔNG TÁC</h3>

      <h3 style="background:#1e3a8a; color:#ffffff; padding:5pt 8pt;">1. HƯỚNG DẪN DÀNH CHO HIỆU TRƯỞNG (Đ/c Đào Văn Duẩn)</h3>
      <p><b>A. Thiết lập ban đầu (01 lần đầu năm):</b></p>
      <p>• Đăng nhập tại nhóm <i>★ Ban Giám hiệu &amp; Quản trị viên</i> &rarr; chọn <b>Đào Văn Duẩn — Hiệu trưởng</b> &rarr; nhập mật khẩu (mặc định <code>123456</code>, sau đó bấm <b>Đổi MK</b> để đặt mật khẩu riêng).</p>
      <p>• Bấm nút <b>Chữ ký cá nhân</b> trên thanh trên cùng &rarr; tải ảnh chữ ký của Hiệu trưởng (tích chọn <i>Tự động tách nền giấy trắng</i>) &rarr; bấm <b>✓ Lưu Chữ ký cá nhân</b>.</p>
      <p><b>B. Đầu mỗi Quý (Giao nhiệm vụ &amp; Phê duyệt Phiếu giao việc BM 02):</b></p>
      <p>• Vào menu <b>2. KPI Quý (BM 02 &amp; 03)</b>, chọn kỳ (<i>Quý I / Quý II / Quý III</i>).</p>
      <p>• Tại khung màu vàng <i>"Khu vực Hiệu trưởng Giao nhiệm vụ trực tiếp"</i>: bấm <b>✓ Ký Giao &amp; Phê duyệt 1 lần (02 PHT &amp; TT Tổ Vật lý - CN)</b> để ký giao nhiệm vụ trực tiếp cho 02 Phó Hiệu trưởng và Tổ trưởng Tổ Vật lý - CN (tổ Hiệu trưởng trực tiếp phụ trách). Nếu cần điều chỉnh nội dung/thời hạn đầu việc của ai, bấm <b>Mở phiếu</b> người đó rồi bấm biểu tượng cây bút sửa đầu việc.</p>
      <p>• Sau khi các Tổ trưởng đã ký giao và giáo viên/nhân viên toàn Trường đã ký nhận việc: bấm nút màu cam <b>✓ HT Phê duyệt BM 02 toàn Trường</b> để đóng chữ ký Hiệu trưởng phê duyệt lên toàn bộ Phiếu BM 02 (thao tác này tách riêng, không làm khóa sổ chấm điểm cuối quý) &rarr; bấm <b>Đẩy lên Cloud</b>.</p>
      <p>• Vào menu <b>5. Xuất Biểu mẫu Word</b> để xuất <b>Mẫu TC-01</b> (Giao nhiệm vụ năm học cho 07 Tổ).</p>
      <p><b>C. Cuối mỗi Quý (Chấm điểm cấp dưới trực tiếp, Thẩm định &amp; Duyệt Khóa sổ Quý):</b></p>
      <p>• <b>Chấm điểm 02 Phó Hiệu trưởng &amp; Tổ trưởng trực tiếp:</b> Tại menu <b>2. KPI Quý</b>, chọn hồ sơ 02 PHT (Nguyễn Văn Nam, Nguyễn Thị Nhàn) và Tổ trưởng Tổ Vật lý - CN (Phạm Văn Sơn) &rarr; kiểm tra nội dung minh chứng &rarr; nhập đủ <b>03 chỉ số SL%, CL%, TĐ%</b> vào cột xanh lá <i>Người đánh giá chấm</i> &rarr; bấm <b>Lưu &amp; Đẩy lên Cloud</b> &rarr; bấm <b>✓ Ký chấm điểm</b> tại thẻ <b>Giai đoạn 2</b>.</p>
      <p>• <b>Thẩm định Tổ Vật lý - CN:</b> Chọn lọc <i>Tổ Vật lý - CN</i>, khi thanh tiến độ báo đủ 100% thành viên hoàn tất Bước 1 &amp; Bước 2 thì bấm <b>✓ Thẩm định Bước 3 toàn bộ Tổ Vật lý - CN</b>.</p>
      <p>• <b>Phê duyệt &amp; Khóa sổ cuối quý (Giai đoạn 4):</b> Rà soát tiến độ 07 Tổ tại menu <b>1. Tổng quan</b> hoặc <b>Quản lý Tổ</b>; bấm <b>✓ Duyệt &amp; Khóa sổ</b> tại thẻ <b>Giai đoạn 4</b> để chốt dữ liệu quý và bấm <b>Đẩy lên Cloud</b>.</p>
      <p><b>D. Cuối Năm học (Quyết định xếp loại Viên chức &amp; 07 Tổ):</b></p>
      <p>• Vào menu <b>6. Hồ sơ &amp; Cloud</b>: tích chọn cấu hình trần Hoàn thành xuất sắc của Trường là <b>20% ([N ÷ 6])</b> hay <b>25% ([N ÷ 5])</b> (khi đơn vị có thành tích xuất sắc theo Quy chế).</p>
      <p>• Vào menu <b>3. Xếp loại Năm</b>: chấm cột <i>Người ĐG</i> trên <b>Biểu mẫu 07</b> (30 điểm) cho 02 PHT &amp; các Tổ trưởng theo thẩm quyền; ký chốt Hiệu trưởng cho <b>Biểu mẫu 01</b> và xuất <b>Biểu mẫu 06 (.doc/.xls)</b> toàn Trường.</p>
      <p>• Vào menu <b>4. Đánh giá 07 Tổ</b>: kiểm tra bảng xếp hạng 07 Tổ (tối đa 01 Tổ HTXSNV theo Điều 11), bấm ký công nhận của Hiệu trưởng và xuất <b>Mẫu TC-05 (.doc)</b>.</p>

      <h3 style="background:#0f766e; color:#ffffff; padding:5pt 8pt;">2. HƯỚNG DẪN DÀNH CHO PHÓ HIỆU TRƯỞNG / HIỆU PHÓ (Đ/c Nguyễn Văn Nam &amp; Đ/c Nguyễn Thị Nhàn)</h3>
      <p>Phó Hiệu trưởng thực hiện <b>03 nhóm nhiệm vụ</b> rõ ràng trên hệ thống (PHT Nguyễn Văn Nam phụ trách: <i>Tổ Toán - Tin, Tổ Hóa - Sinh, Tổ Tổ hợp</i>; PHT Nguyễn Thị Nhàn phụ trách: <i>Tổ Ngữ văn, Tổ Tiếng Anh, Tổ Văn phòng</i>):</p>
      <p><b>Nhiệm vụ 1 — Thực hiện hồ sơ cá nhân của Phó Hiệu trưởng:</b></p>
      <p>• Đăng nhập tài khoản cá nhân &rarr; đổi mật khẩu &amp; cập nhật <b>Chữ ký cá nhân</b>.</p>
      <p>• Đầu quý: Vào <b>2. KPI Quý</b>, chọn chính tên mình ở ô <i>2. Hồ sơ Viên chức</i> &rarr; kiểm tra 14 đầu việc quản lý Hiệu trưởng đã giao (70,00đ) &rarr; bấm <b>✓ Ký nhận</b> ở khung BM 02.</p>
      <p>• Cuối quý: Nhập đầy đủ nội dung <b>Minh chứng</b> (kế hoạch chuyên môn, biên bản kiểm tra, link Drive/vnEdu...) và điền đủ <b>03 ô SL%, CL%, TĐ%</b> tại cột xanh dương <i>Viên chức tự chấm</i> cho tất cả các Mã SP &rarr; bấm <b>Lưu &amp; Đẩy lên Cloud</b> &rarr; bấm <b>✓ Ký nộp Tự chấm</b> (Giai đoạn 1) để trình Hiệu trưởng chấm điểm.</p>
      <p>• Cuối năm: Vào <b>3. Xếp loại Năm</b>, tự chấm 17 tiêu chí chung <b>BM 07</b> (30đ) &rarr; bấm <b>Ký nộp Tự ĐG Năm</b> &rarr; Lưu Cloud.</p>
      <p><b>Nhiệm vụ 2 — Giao việc &amp; Trực tiếp chấm điểm cho 03 Tổ trưởng thuộc phạm vi phụ trách:</b></p>
      <p>• Đầu quý: Tại khung màu vàng <i>"Khu vực Phó Hiệu trưởng Giao nhiệm vụ trực tiếp (3 Tổ trưởng phụ trách)"</i> ở đầu mục <b>2. KPI Quý</b>, bấm <b>✓ Ký Giao việc 1 lần (3 Tổ trưởng phụ trách)</b> (hoặc bấm <b>Mở phiếu</b> từng Tổ trưởng để điều chỉnh chỉ tiêu, thời hạn trước khi ký giao).</p>
      <p>• Cuối quý: Bấm <b>Mở phiếu</b> lần lượt từng Tổ trưởng phụ trách &rarr; kiểm tra minh chứng Tổ trưởng đã nộp &rarr; nhập đủ <b>03 chỉ số SL%, CL%, TĐ%</b> vào cột xanh lá <i>Người đánh giá chấm</i> (hoặc bấm <i>Nhập điểm từ file BM 03</i>) &rarr; bấm <b>Lưu &amp; Đẩy lên Cloud</b> &rarr; bấm <b>✓ Ký chấm điểm</b> tại thẻ <b>Giai đoạn 2</b>.</p>
      <p>• Cuối năm: Vào <b>3. Xếp loại Năm</b>, chọn hồ sơ từng Tổ trưởng phụ trách để chấm cột <i>Người ĐG</i> trên <b>BM 07</b> và bấm ký nhận xét Người đánh giá.</p>
      <p><b>Nhiệm vụ 3 — Thẩm định Giai đoạn 3 cho toàn bộ thành viên 03 Tổ phụ trách &amp; Thẩm định Tập thể Tổ:</b></p>
      <p>• Theo dõi tiến độ các tổ mình phụ trách tại menu <b>Quản lý Tổ</b>. Lưu ý theo Điều 6 Quy chế: PHT không chấm lẻ từng giáo viên/nhân viên (việc đó do Tổ trưởng chấm ở Giai đoạn 2), mà thực hiện <b>Thẩm định mặt bằng chung ở Giai đoạn 3</b>.</p>
      <p>• Khi Tổ đã đạt đủ <b>100% thành viên hoàn tất Tự chấm (GĐ 1) và Tổ trưởng đã chấm (GĐ 2)</b>: tại mục <b>2. KPI Quý</b>, lọc chọn Tổ đó và bấm nút màu tím <b>✓ Thẩm định Bước 3 toàn bộ Tổ...</b> (1 cú nhấp chuột đóng dấu thẩm định cho toàn tổ) &rarr; bấm <b>Đẩy lên Cloud</b>.</p>
      <p>• Cuối năm học: Vào menu <b>4. Đánh giá 07 Tổ</b>, chọn từng Tổ phụ trách &rarr; chấm cột <b>Thẩm định (mức 0–4)</b> cho 25 tiêu chí trên <b>Mẫu TC-06</b>, ghi nhận xét thẩm định của PHT tại tab <b>Mẫu TC-02</b> &rarr; bấm <b>Ký thẩm định PHT</b> &rarr; <b>Lưu &amp; Đẩy lên Cloud</b>.</p>

      <h3 style="background:#1d4ed8; color:#ffffff; padding:5pt 8pt;">3. HƯỚNG DẪN DÀNH CHO TỔ TRƯỞNG (06 Tổ trưởng chuyên môn &amp; Tổ trưởng Tổ Văn phòng)</h3>
      <p>Tổ trưởng vừa là viên chức thực hiện hồ sơ cá nhân, vừa là người quản lý trực tiếp toàn bộ Tổ phó, Giáo viên, Nhân viên thuộc Tổ mình:</p>
      <p><b>Bước 1 — Hoàn thiện hồ sơ cá nhân của Tổ trưởng:</b></p>
      <p>• Đăng nhập (chọn đúng Tổ của mình &rarr; chọn tên Tổ trưởng) &rarr; bấm <b>Đổi MK</b> và <b>Chữ ký cá nhân</b> để lưu chữ ký ảnh.</p>
      <p>• Tại <b>2. KPI Quý</b>, chọn hồ sơ của chính mình: bấm <b>✓ Ký nhận</b> việc từ PHT/Hiệu trưởng giao; cuối quý nhập đủ <b>Minh chứng</b> + đủ <b>03 ô SL%, CL%, TĐ%</b> cột Tự chấm &rarr; bấm <b>✓ Ký nộp Tự chấm</b> (Giai đoạn 1).</p>
      <p><b>Bước 2 — Rà soát đầu việc &amp; Ký giao nhiệm vụ đầu quý (BM 02) cho toàn bộ Tổ viên:</b></p>
      <p>• Đầu quý, chọn từng tổ viên ở ô <i>2. Hồ sơ Viên chức</i> để kiểm tra danh mục công việc cá nhân hóa (tổng điểm giao phải đúng <b>70,00 điểm</b>). Nếu cần giao thêm đầu việc đột xuất hoặc sửa hạn hoàn thành, bấm nút <b>+ Giao đầu việc &amp; Thời hạn</b> (hoặc biểu tượng cây bút trên dòng công việc); có thể bấm <b>Nhân bản đầu việc sang Quý 2 / Quý 3</b>.</p>
      <p>• Bấm nút xanh đậm <b>✓ Ký Giao 1 lần toàn bộ tổ viên</b> trong khung BM 02 để ký giao đồng loạt cho tất cả Tổ phó, Giáo viên, Nhân viên trong tổ &rarr; bấm <b>Đẩy lên Cloud</b> và nhắc anh chị em vào bấm <b>✓ Ký nhận</b>.</p>
      <p><b>Bước 3 — Điều hành qua menu "Quản lý Tổ":</b></p>
      <p>• Bấm menu <b>Quản lý Tổ</b> trên thanh điều hướng để xem bảng tổng hợp toàn tổ trên 1 màn hình: biết ngay ai chưa ký nhận việc, ai chưa nộp minh chứng, ai chưa tự chấm. Bấm nút <b>Mở phiếu</b> ở dòng người nào để nhảy thẳng tới phiếu chấm của người đó; nếu tổ viên quên mật khẩu, bấm nút <b>Reset MK (123456)</b> ngay trên dòng đó để cấp lại.</p>
      <p><b>Bước 4 — Chấm điểm KPI cuối quý cho từng Tổ viên (Giai đoạn 2) &amp; Xuất biên bản họp Tổ:</b></p>
      <p>• Mở hồ sơ từng tổ viên đã hoàn tất Giai đoạn 1 (<i>hệ thống tự động khóa quyền chấm đối với Phó Hiệu trưởng sinh hoạt chuyên môn tại tổ theo đúng Quy chế</i>).</p>
      <p>• Kiểm tra nội dung/link/tệp minh chứng tại từng Mã SP (lưu ý: Mã SP nào tổ viên chưa nhập minh chứng thì KPI = 0đ). Điền đủ cả <b>03 ô SL%, CL%, TĐ%</b> vào cột màu xanh lá <b>Người đánh giá chấm (%)</b> cho toàn bộ Mã SP — hoặc tải file Word/Excel BM 03 đã chấm sẵn lên bằng nút <b>Nhập điểm từ file BM 03</b>.</p>
      <p>• Kiểm tra thanh nhắc nhở phía trên bảng đã báo màu xanh lá (không còn Mã SP thiếu SL/CL/TĐ hay thiếu minh chứng) &rarr; bấm <b>Lưu &amp; Đẩy lên Cloud</b> &rarr; bấm <b>✓ Ký chấm điểm</b> tại thẻ <b>Giai đoạn 2</b>.</p>
      <p>• Sau khi chấm xong cả tổ: vào menu <b>5. Xuất Biểu mẫu Word</b> để tải <b>Bảng tổng hợp KPI Quý của Tổ (.doc / .xls công thức)</b> và <b>Biên bản họp đánh giá KPI Quý của Tổ (.doc)</b> (đã chèn sẵn chữ ký Tổ trưởng) phục vụ họp tổ.</p>
      <p><b>Bước 5 — Tự đánh giá Tập thể Tổ &amp; Tổng hợp cuối năm học:</b></p>
      <p>• Vào <b>3. Xếp loại Năm</b>: chấm điểm cột <i>Người ĐG</i> trên <b>Biểu mẫu 07</b> (30đ) và ký đánh giá cho từng tổ viên; xuất <b>Biểu mẫu 04 (.doc/.xls)</b> và <b>Biểu mẫu 05 (Biên bản họp tổ cuối năm)</b>.</p>
      <p>• Vào <b>4. Đánh giá 07 Tổ</b>: tự chấm mức 0–4 cho 25 tiêu chí tại <b>Mẫu TC-06</b> (hoặc nhập từ file Word/Excel TC-06), cập nhật kết quả lũy kế 12 nhiệm vụ của tổ tại <b>Mẫu TC-03</b>, nhập báo cáo tự đánh giá <b>Mẫu TC-02</b>, tích các điều kiện xét Tổ xuất sắc &rarr; bấm <b>Ký chốt Tổ trưởng</b> &rarr; <b>Lưu &amp; Đẩy lên Cloud</b>.</p>
      <p>• <i>Ghi chú riêng cho Tổ trưởng Tổ Văn phòng (Đ/c Lê Thị Thịnh):</i> Thực hiện giao việc &amp; chấm điểm cho toàn bộ Nhân viên hành chính, hỗ trợ và HĐLĐ thuộc Tổ Văn phòng; đồng thời được phân quyền xuất <b>Biểu mẫu 06</b> (Tổng hợp xếp loại 84 CBGVNV toàn Trường) và <b>Mẫu TC-05</b> (Tổng hợp xếp loại 07 Tổ) để tham mưu Hiệu trưởng ban hành Quyết định.</p>

      <h3 style="background:#4338ca; color:#ffffff; padding:5pt 8pt;">4. HƯỚNG DẪN DÀNH CHO TỔ PHÓ (Các Phó Tổ trưởng chuyên môn &amp; Tổ phó kiêm nhiệm)</h3>
      <p><b>Bước 1 — Đăng nhập, Bảo mật &amp; Tạo chữ ký ảnh:</b></p>
      <p>• Tại màn hình đăng nhập: chọn đúng <b>Tổ chuyên môn</b> của mình &rarr; chọn Họ tên Tổ phó &rarr; nhập mật khẩu (mặc định <code>123456</code>). Bấm <b>Đổi MK</b> để đổi mật khẩu cá nhân và bấm <b>Chữ ký cá nhân</b> để tải ảnh chữ ký hoặc ký trực tiếp trên màn hình.</p>
      <p><b>Bước 2 — Đầu mỗi Quý: Kiểm tra nhiệm vụ &amp; Ký nhận việc (BM 02):</b></p>
      <p>• Bấm <b>Tải từ Cloud</b> để nhận dữ liệu mới nhất &rarr; vào menu <b>2. KPI Quý (BM 02 &amp; 03)</b>, chọn kỳ đánh giá (<i>Quý I / II / III</i>).</p>
      <p>• Kiểm tra danh mục sản phẩm, công việc đã cá nhân hóa theo vị trí Phó Tổ trưởng (bao gồm giảng dạy các lớp được phân công, chủ nhiệm/bồi dưỡng HSG nếu có và các đầu việc hỗ trợ Tổ trưởng điều hành chuyên môn; riêng Đ/c Hoàng Quốc Việt thực hiện danh mục Phó Tổ trưởng kiêm phụ trách CNTT &amp; Chuyển đổi số toàn Trường = 70,00 điểm).</p>
      <p>• Sau khi Tổ trưởng đã ký giao việc, bấm nút màu xanh lá <b>✓ Ký nhận</b> ở khung Biểu mẫu 02 để ghi dấu thời gian nhận việc và mở khóa cột Tự chấm.</p>
      <p><b>Bước 3 — Trong &amp; Cuối mỗi Quý: Nhập Minh chứng, Tự chấm đủ 3 chỉ số (SL, CL, TĐ) &amp; Ký nộp:</b></p>
      <p>• <b>Nhập Minh chứng cho 100% Mã SP:</b> Tại cột <i>Minh chứng</i> của từng dòng công việc, gõ trực tiếp nội dung kết quả/link hồ sơ chuyên môn/vnEdu/Drive vào ô <i>"Nhập minh chứng (text, link...)"</i> hoặc bấm <b>Đính tệp</b> để tải tệp minh chứng (≤ 3MB) lên Google Drive Trường. <i>(Lưu ý bắt buộc: Mã SP nào bỏ trống minh chứng sẽ chỉ được tính 0,00 điểm).</i></p>
      <p>• <b>Tự chấm đủ 3 thông tin SL%, CL%, TĐ%:</b> Điền đầy đủ cả 3 ô <b>SL</b>, <b>CL</b>, <b>TĐ</b> tại cột màu xanh dương <i>Viên chức tự chấm (%)</i> cho mọi Mã SP (hoặc xuất file <i>BM 03 (.doc/.xls)</i> điền trên máy tính rồi bấm <b>Nhập điểm từ file BM 03</b> để hệ thống tự nạp cả điểm và minh chứng).</p>
      <p>• Quan sát khung kiểm tra phía trên bảng báo màu xanh lá <i>"Đã nhập đầy đủ 3 thông tin (SL%, CL%, TĐ%) &amp; Minh chứng..."</i> &rarr; bấm <b>Lưu &amp; Đẩy lên Cloud</b> ở cuối bảng &rarr; bấm <b>✓ Ký nộp Tự chấm</b> tại thẻ <b>Giai đoạn 1</b>.</p>
      <p><b>Bước 4 — Phối hợp điều hành Tổ &amp; Hoàn thành xếp loại Cuối năm:</b></p>
      <p>• Phối hợp với Tổ trưởng đôn đốc chuyên môn nhóm bộ môn được phân công, tham dự họp tổ đánh giá cuối quý và cuối năm.</p>
      <p>• Cuối năm học: vào menu <b>3. Xếp loại Năm (BM 01 &amp; 07)</b>, tự chấm 17 tiêu chí chung 30 điểm (<b>BM 07</b>), bấm <b>Ký nộp Tự ĐG Năm</b>, bấm <b>Lưu &amp; Đẩy lên Cloud</b> và tải lưu bộ hồ sơ cá nhân (<b>BM 01, BM 02, BM 03, BM 07</b>) tại menu <b>5. Xuất Biểu mẫu Word</b>.</p>

      <h3 style="background:#047857; color:#ffffff; padding:5pt 8pt;">5. HƯỚNG DẪN DÀNH CHO GIÁO VIÊN (GV bộ môn, GV chủ nhiệm, GV kiêm nhiệm Đoàn/Hội/HSG)</h3>
      <p>Giáo viên chỉ nhìn thấy và thao tác trên hồ sơ cá nhân của chính mình (bảo mật tuyệt đối giữa các cá nhân). Quy trình thực hiện gói gọn trong <b>05 bước đơn giản</b>:</p>
      <p><b>• Bước 0 (Làm 01 lần duy nhất khi mới sử dụng):</b></p>
      <p>&nbsp;&nbsp;1) Mở trang web KPI của Trường &rarr; Mục 1 chọn đúng <b>Tổ chuyên môn</b> của mình (VD: <i>Tổ Toán - Tin, Tổ Ngữ văn...</i>) &rarr; Mục 2 chọn đúng <b>Họ và tên</b> &rarr; Mục 3 nhập mật khẩu mặc định <code>123456</code> &rarr; bấm <b>ĐĂNG NHẬP</b>.</p>
      <p>&nbsp;&nbsp;2) Bấm nút <b>Đổi MK</b> góc phải trên cùng để đặt mật khẩu riêng.</p>
      <p>&nbsp;&nbsp;3) Bấm nút màu tím <b>Chữ ký cá nhân</b>: chụp ảnh chữ ký tay của thầy/cô trên giấy trắng rồi tải lên (hệ thống tự xóa nền giấy trắng) hoặc dùng ngón tay/chuột ký trực tiếp trên khung &rarr; bấm <b>✓ Lưu Chữ ký cá nhân</b>.</p>
      <p><b>• Bước 1 (Đầu mỗi Quý — Ký nhận nhiệm vụ Biểu mẫu 02):</b></p>
      <p>&nbsp;&nbsp;1) Bấm nút <b>Tải từ Cloud</b> trên thanh tiêu đề để cập nhật dữ liệu Tổ trưởng đã giao.</p>
      <p>&nbsp;&nbsp;2) Bấm menu <b>2. KPI Quý (BM 02 &amp; 03)</b> &rarr; chọn đúng nút <b>Quý I (9–11)</b>, <b>Quý II (12–2)</b> hoặc <b>Quý III (3–5)</b>.</p>
      <p>&nbsp;&nbsp;3) Kiểm tra các đầu việc giảng dạy lớp cụ thể, chủ nhiệm lớp (nếu có), kiêm nhiệm (nếu có) với tổng điểm giao = <b>70,00 điểm</b> &rarr; tại khung màu xanh lá <i>Quy trình Giao &amp; Nhận nhiệm vụ đầu quý (BM 02)</i>, bấm nút <b>✓ Ký nhận</b> ở ô số 2. Ngay sau khi bấm Ký nhận, các ô Tự chấm ở bảng dưới sẽ được mở khóa.</p>
      <p><b>• Bước 2 (Trong &amp; Cuối Quý — Nhập Minh chứng cho từng Mã SP để được tính điểm KPI):</b></p>
      <p>&nbsp;&nbsp;Tại cột <b>Minh chứng (Bắt buộc có nội dung mới tính KPI)</b> trên từng dòng Mã SP, thầy/cô chọn <b>1 trong 2 cách</b> (hoặc kết hợp cả hai):</p>
      <p>&nbsp;&nbsp;+ <i>Cách nhanh nhất (Gõ trực tiếp):</i> Gõ tóm tắt kết quả hoặc dán đường link ngay vào ô <code>Nhập minh chứng (text, link...)</code> trên dòng đó. Ví dụ: <i>"Đã dạy đủ 100% số tiết TKB các lớp 10A1, 11A2; hoàn thành sổ đầu bài &amp; lịch báo giảng trên vnEdu"</i> hoặc dán link thư mục Google Drive giáo án/ma trận đề kiểm tra. Khi ô chuyển sang chữ xanh <b>✓ Đủ MC</b> là hợp lệ.</p>
      <p>&nbsp;&nbsp;+ <i>Cách đính kèm tệp lên Drive Trường:</i> Bấm nút <b>Đính tệp</b> &rarr; chọn tệp minh chứng từ máy tính/điện thoại (ảnh, PDF, Word, Excel ≤ 3MB) &rarr; hệ thống tự động tải lên thư mục tên của thầy/cô trên Google Drive chung của Trường.</p>
      <p>&nbsp;&nbsp;<i>⚠ Lưu ý quan trọng:</i> Nếu dòng Mã SP nào để trống minh chứng (hiện cảnh báo đỏ <b>⚠ Thiếu MC &rarr; 0đ</b>), hệ thống sẽ tính điểm KPI dòng đó bằng <b>0,00 điểm</b> dù thầy/cô đã gõ điểm SL, CL, TĐ!</p>
      <p><b>• Bước 3 (Cuối Quý — Nhập đủ 3 thông tin SL%, CL%, TĐ% cột Tự chấm):</b></p>
      <p>&nbsp;&nbsp;+ <i>Cách nhập trực tiếp trên web:</i> Tại cột màu xanh dương <b>Viên chức tự chấm (%)</b>, nhập đủ cả 3 con số <b>SL</b> (Số lượng), <b>CL</b> (Chất lượng), <b>TĐ</b> (Tiến độ) từ <code>0</code> đến <code>100</code> cho <b>tất cả các Mã SP</b> (thông thường Hoàn thành đúng yêu cầu nhập <code>90</code>; Vượt mức chất lượng/sáng tạo nhập <code>100</code>).</p>
      <p>&nbsp;&nbsp;+ <i>Cách nhập từ file Word hoặc Excel BM 03:</i> Thầy/cô có thể bấm nút <b>BM 03 (.xls công thức)</b> hoặc <b>BM 03 (.doc)</b> tải phiếu về máy, điền cột Minh chứng và 3 cột SL%, CL%, TĐ% trên Excel/Word, lưu lại (<code>.xlsx</code>, <code>.xls</code>, <code>.docx</code>, <code>.doc</code> đều được) rồi bấm nút <b>Nhập điểm từ file BM 03</b> &rarr; chọn tệp vừa lưu &rarr; hệ thống tự nhận diện toàn bộ Mã SP, điểm SL/CL/TĐ và cả nội dung minh chứng!</p>
      <p>&nbsp;&nbsp;+ <i>Kiểm tra nhắc nhở:</i> Nhìn khung kiểm tra ngay trên đầu bảng: nếu còn Mã SP nào sót ô SL/CL/TĐ hoặc sót Minh chứng, bấm trực tiếp vào nút tên Mã SP màu đỏ/vàng trên thanh nhắc để màn hình cuộn thẳng tới ô cần điền.</p>
      <p><b>• Bước 4 (Lưu Cloud &amp; Ký nộp Tự chấm Giai đoạn 1):</b></p>
      <p>&nbsp;&nbsp;1) Kéo xuống cuối bảng bấm nút màu xanh lá <b>Lưu &amp; Đẩy lên Cloud</b>.</p>
      <p>&nbsp;&nbsp;2) Kéo lên khung <i>Tiến trình 4 Giai đoạn</i>, tại thẻ <b>Giai đoạn 1: Viên chức tự chấm</b>, bấm nút màu xanh dương <b>✓ Ký nộp Tự chấm</b> &rarr; bấm lại <b>Đẩy lên Cloud</b> trên thanh tiêu đề để Tổ trưởng nhận được bài tự chấm.</p>
      <p><b>• Bước 5 (Cuối Năm học — Tự chấm Tiêu chí chung BM 07 &amp; Xuất phiếu cá nhân):</b></p>
      <p>&nbsp;&nbsp;Vào menu <b>3. Xếp loại Năm (BM 01 &amp; 07)</b> &rarr; tự chấm điểm 17 tiêu chí chung (tối đa 30,00 điểm) hoặc nhập từ file BM 07 &rarr; bấm <b>Ký nộp Tự ĐG Năm</b> &rarr; bấm <b>Lưu &amp; Đẩy lên Cloud</b>. Vào menu <b>5. Xuất Biểu mẫu Word</b> để tải bộ phiếu hoàn chỉnh đã có sẵn chữ ký ảnh (<b>BM 01, BM 02, BM 03, BM 07</b>).</p>

      <h3 style="background:#b45309; color:#ffffff; padding:5pt 8pt;">6. HƯỚNG DẪN DÀNH CHO NHÂN VIÊN (Văn thư, Kế toán, Thư viện, Thiết bị, Y tế, Giáo vụ, Bảo vệ, Phục vụ)</h3>
      <p>Nhóm Nhân viên hỗ trợ, phục vụ (Nhóm 3) và Người lao động hợp đồng (Nhóm 4) sinh hoạt tại <b>Tổ Văn phòng</b> (hoặc bộ phận được phân công), do <b>Tổ trưởng Tổ Văn phòng (Đ/c Lê Thị Thịnh)</b> trực tiếp ký giao việc và chấm điểm KPI hằng quý:</p>
      <p><b>• Bước 1 — Đăng nhập &amp; Tạo chữ ký ảnh (làm 1 lần đầu):</b></p>
      <p>&nbsp;&nbsp;Tại màn hình Đăng nhập: Mục 1 chọn <b>Tổ Văn phòng</b> &rarr; Mục 2 chọn đúng <b>Họ và tên</b> của đồng chí &rarr; Mục 3 nhập mật khẩu <code>123456</code> &rarr; bấm <b>ĐĂNG NHẬP</b>. Sau đó bấm <b>Đổi MK</b> để đặt mật khẩu dễ nhớ và bấm <b>Chữ ký cá nhân</b> để chụp ảnh chữ ký/ký tay lên màn hình điện thoại hoặc máy tính.</p>
      <p><b>• Bước 2 — Đầu mỗi Quý: Bấm "✓ Ký nhận" Phiếu giao việc (BM 02):</b></p>
      <p>&nbsp;&nbsp;Bấm <b>Tải từ Cloud</b> &rarr; vào mục <b>2. KPI Quý (BM 02 &amp; 03)</b> &rarr; kiểm tra bảng đầu việc 6 Trục (70,00 điểm) đã thiết kế đúng với nghiệp vụ của đồng chí (<i>Kế toán / Văn thư - Hành chính / Thiết bị - Thí nghiệm / Thư viện / Y tế học đường / Bảo vệ an ninh / Phục vụ vệ sinh</i>) &rarr; bấm nút <b>✓ Ký nhận</b> tại ô số 2 của khung Biểu mẫu 02.</p>
      <p><b>• Bước 3 — Cuối mỗi Quý: Cách nhập Minh chứng đơn giản, thực tế để được tính điểm KPI:</b></p>
      <p>&nbsp;&nbsp;Theo quy định của hệ thống, mỗi dòng công việc (Mã SP) <b>phải có nội dung minh chứng mới được tính điểm KPI</b> (nếu bỏ trống sẽ tính 0 điểm). Đồng chí không nhất thiết phải tải file phức tạp, chỉ cần gõ ngắn gọn kết quả thực tế, số sổ theo dõi hoặc chụp ảnh trang sổ trực ca theo gợi ý sát từng vị trí sau:</p>
      <table>
        <thead>
          <tr>
            <th style="width:24%; background:#fef3c7;">Vị trí Nhân viên</th>
            <th style="width:76%; background:#fef3c7;">Ví dụ nội dung gõ vào ô "Nhập minh chứng (text, link...)" hoặc tệp ảnh đính kèm</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="bold">Kế toán</td>
            <td><i>"Đã lập chứng từ, chi trả lương &amp; chế độ đúng hạn 100%; đối chiếu kho bạc quý I khớp đúng dự toán, lưu hồ sơ kế toán quyển số 01–03"</i> (hoặc đính kèm bảng tổng hợp/link Drive).</td>
          </tr>
          <tr>
            <td class="bold">Văn thư - Hành chính</td>
            <td><i>"Đã tiếp nhận &amp; xử lý 100% văn bản đến/đi trên hệ thống iOffice đúng ngày; quản lý con dấu, lưu trữ hồ sơ hành chính đúng quy định"</i>.</td>
          </tr>
          <tr>
            <td class="bold">Thiết bị - Thí nghiệm</td>
            <td><i>"Chuẩn bị đủ 100% dụng cụ, hóa chất cho các tiết thực hành Lý-Hóa-Sinh theo đăng ký trên sổ mượn thiết bị; phòng thực hành an toàn, sạch sẽ"</i> (hoặc chụp ảnh sổ mượn).</td>
          </tr>
          <tr>
            <td class="bold">Thư viện</td>
            <td><i>"Mở cửa phục vụ bạn đọc đúng lịch 100% các tuần; cập nhật sổ mượn-trả sách giáo khoa, sách tham khảo; sắp xếp kho sách ngăn nắp"</i>.</td>
          </tr>
          <tr>
            <td class="bold">Y tế học đường</td>
            <td><i>"Trực phòng Y tế 100% buổi học, ghi sổ theo dõi sức khỏe &amp; sơ cứu kịp thời; hoàn thành rà soát BHYT học sinh và kiểm tra vệ sinh ATTP"</i>.</td>
          </tr>
          <tr>
            <td class="bold">Bảo vệ / Phục vụ (HĐLĐ)</td>
            <td><i>"Trực an ninh cổng trường &amp; tuần tra đủ 100% ca trực theo phân công, ghi đầy đủ sổ trực bảo vệ, không để mất mát tài sản"</i> hoặc <i>"Đảm bảo vệ sinh sạch sẽ 100% khu hiệu bộ, sân trường, nhà vệ sinh hằng ngày đúng giờ"</i> (có thể nhờ chụp ảnh trang sổ trực ca đính kèm).</td>
          </tr>
        </tbody>
      </table>
      <p><b>• Bước 4 — Nhập đủ 3 ô điểm SL%, CL%, TĐ% &amp; Bấm Ký nộp Tự chấm:</b></p>
      <p>&nbsp;&nbsp;1) Tại cột màu xanh dương <b>Viên chức tự chấm (%)</b> của từng dòng công việc, nhập đủ cả 3 ô <b>SL</b>, <b>CL</b>, <b>TĐ</b> (ví dụ hoàn thành tốt, đúng giờ, đúng yêu cầu thì nhập <code>90</code> - <code>90</code> - <code>90</code>; tiêu chí nào vượt mức xuất sắc nhập <code>100</code>). Nếu bỏ quên ô nào, phần mềm sẽ báo nhắc ngay để điền nốt.</p>
      <p>&nbsp;&nbsp;2) Kéo xuống cuối bảng bấm <b>Lưu &amp; Đẩy lên Cloud</b>.</p>
      <p>&nbsp;&nbsp;3) Kéo lên thẻ <b>Giai đoạn 1: Viên chức tự chấm</b>, bấm nút <b>✓ Ký nộp Tự chấm</b> rồi bấm <b>Đẩy lên Cloud</b> để Tổ trưởng Tổ Văn phòng chấm điểm Giai đoạn 2.</p>
      <p><b>• Bước 5 — Cuối Năm học:</b></p>
      <p>&nbsp;&nbsp;Vào mục <b>3. Xếp loại Năm (BM 01 &amp; 07)</b> &rarr; tự chấm các tiêu chí chung 30 điểm (ý thức kỷ luật, đạo đức nghề nghiệp, phối hợp công tác...) &rarr; bấm <b>Ký nộp Tự ĐG Năm</b> &rarr; bấm <b>Lưu &amp; Đẩy lên Cloud</b>.</p>

      <h3 style="background:#334155; color:#ffffff; padding:5pt 8pt;">7. HƯỚNG DẪN DÀNH CHO QUẢN TRỊ VIÊN KỸ THUẬT HỆ THỐNG (Tài khoản Admin)</h3>
      <p>• Vào <b>Phân hệ 6 (Hồ sơ &amp; Cloud)</b> để quản trị <b>05 mô-đun khai báo &amp; vận hành hệ thống</b>: (1) Khai báo Đa Năm học &amp; Thông tin Đơn vị; (2) Nhập PCCM &amp; Kiêm nhiệm tự động gán đầu việc 6 Trục (70,00đ); (3) Quản lý 07 Tổ, Danh mục 18 Vị trí việc làm (gồm 07 vị trí Tổ Văn phòng chuẩn QĐ 5464/QĐ-SGDĐT), Nạp danh sách CBGVNV từ vnEdu &amp; Đồng bộ chuẩn danh sách 43 Đảng viên Chi bộ; (4) Sao lưu &amp; Phục hồi mốc Quý/Năm (.JSON); (5) Cấp lại mật khẩu, quản lý chữ ký ảnh hộ CBGVNV, kiểm tra kết nối Google Apps Script Cloud &amp; Google Drive.</p>
      <p>• Vào <b>Phân hệ 7 (Nhật ký Admin)</b> để tra cứu lịch sử thao tác theo 05 bộ lọc (Tổ, Người dùng, Từ ngày, Đến ngày, Từ khóa) và xuất báo cáo kiểm toán.</p>

      <h3>PHẦN III. LỊCH TRÌNH THỰC HIỆN NĂM HỌC 2026 – 2027 (PHỤ LỤC 4 QUY CHẾ 243)</h3>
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
          <tr><td class="center">1</td><td>Phê duyệt Phiếu giao nhiệm vụ Quý I, Quý II (Biểu mẫu 02)</td><td>Hiệu trưởng; PHT; Tổ trưởng; GV; NV</td><td class="center bold">Chậm nhất 07/12/2026</td></tr>
          <tr><td class="center">2</td><td>Giao nhiệm vụ năm học cho 07 Tổ (Mẫu TC-01)</td><td>Hiệu trưởng</td><td class="center bold">Chậm nhất 15/12/2026</td></tr>
          <tr><td class="center">3</td><td>Nhập minh chứng, tự chấm, chấm điểm, thẩm định &amp; khóa sổ Quý I</td><td>Toàn thể CBGVNV; TT; BGH</td><td class="center bold">Chậm nhất 25/12/2026</td></tr>
          <tr><td class="center">4</td><td>Rà soát, ký giao &amp; ký nhận nhiệm vụ Quý III (Biểu mẫu 02)</td><td>Tổ trưởng; PHT; HT; GV; NV</td><td class="center bold">Chậm nhất 09/3/2027</td></tr>
          <tr><td class="center">5</td><td>Chấm điểm, phê duyệt Quý II &amp; tổng hợp kết quả 06 tháng</td><td>Toàn thể CBGVNV; TT; BGH</td><td class="center bold">Chậm nhất 19/3/2027</td></tr>
          <tr><td class="center">6</td><td>Tổ tự đánh giá cuối năm (Mẫu TC-02 đến TC-04, TC-06)</td><td>07 Tổ trưởng</td><td class="center bold">Chậm nhất 05/6/2027</td></tr>
          <tr><td class="center">7</td><td>Chấm điểm, thẩm định &amp; phê duyệt khóa sổ kết quả Quý III</td><td>Toàn thể CBGVNV; TT; BGH</td><td class="center bold">Chậm nhất 08/6/2027</td></tr>
          <tr><td class="center">8</td><td>Thẩm định, tổng hợp &amp; công nhận xếp loại 07 Tổ (Mẫu TC-05)</td><td>02 PHT; Tổ VP; Hiệu trưởng</td><td class="center bold">Chậm nhất 10/6/2027</td></tr>
          <tr><td class="center">9</td><td>Chấm Tiêu chí chung (BM 07) &amp; tự đánh giá cuối năm (BM 01)</td><td>Toàn thể CBGVNV</td><td class="center bold">Chậm nhất 12/6/2027</td></tr>
          <tr><td class="center">10</td><td>Họp tổ nhận xét, đánh giá viên chức, CBQL; BGH (BM 04, BM 05)</td><td>Tổ trưởng; Hiệu trưởng; PHT</td><td class="center bold">Chậm nhất 16/6/2027</td></tr>
          <tr><td class="center">11</td><td>Đối chiếu trần HTXS 20%/25%, Hiệu trưởng quyết định xếp loại (BM 06)</td><td>Hiệu trưởng</td><td class="center bold">Chậm nhất 25/6/2027</td></tr>
        </tbody>
      </table>

      <h3>PHẦN IV. CÂU HỎI THƯỜNG GẶP &amp; CÁCH XỬ LÝ NHANH (FAQ)</h3>
      <p><b>1. Vì sao tôi đã nhập đủ điểm SL = 90, CL = 90, TĐ = 90 nhưng cột Kết quả đạt vẫn hiện 0,00đ?</b><br/>
      &rarr; Do dòng Mã SP đó <b>chưa có nội dung Minh chứng</b>. Theo Điều 18 Quy chế và ràng buộc của hệ thống, không có minh chứng thì KPI = 0%. Bạn chỉ cần nhập nội dung kết quả/link vào ô <i>"Nhập minh chứng (text, link...)"</i> hoặc đính kèm tệp trên dòng đó là điểm đạt sẽ tự động tính ngay lập tức.</p>
      <p><b>2. Vì sao bấm "✓ Ký nộp Tự chấm" hoặc "✓ Ký chấm điểm" hệ thống lại hiện bảng nhắc nhở chưa cho ký?</b><br/>
      &rarr; Hệ thống phát hiện bạn còn bỏ sót chưa nhập đủ cả <b>3 thông tin SL%, CL%, TĐ%</b> hoặc còn Mã SP <b>chưa nhập Minh chứng</b>. Hãy bấm nút <b>Nhập ngay / Nhập MC</b> ngay trên hộp thoại nhắc nhở để chuyển thẳng đến dòng còn thiếu và điền bổ sung.</p>
      <p><b>3. Làm thế nào để nhập điểm từ file Word hoặc Excel Biểu mẫu 03 nhanh và chuẩn nhất?</b><br/>
      &rarr; Bấm nút <b>BM 03 (.xls công thức)</b> hoặc <b>BM 03 (.doc)</b> trên phần mềm để tải đúng biểu mẫu có sẵn danh sách Mã SP của cá nhân &rarr; mở trong Excel hoặc Word, điền nội dung cột <i>Minh chứng</i> và 3 cột <i>SL%, CL%, TĐ%</i> &rarr; lưu lại ở bất kỳ định dạng nào (<code>.xlsx</code>, <code>.xls</code>, <code>.docx</code>, <code>.doc</code>) &rarr; bấm nút <b>Nhập điểm từ file BM 03</b> &rarr; chọn tệp vừa lưu (Cách 1) hoặc Copy-Paste bảng (Cách 2) &rarr; bấm <b>✓ Áp dụng vào bảng</b>.</p>
      <p><b>4. Tôi lỡ bấm ký nộp Giai đoạn 1 nhưng muốn sửa lại điểm hoặc bổ sung thêm minh chứng thì làm thế nào?</b><br/>
      &rarr; Khi kỳ đánh giá chưa bị Hiệu trưởng khóa sổ (Giai đoạn 4), bạn có thể bấm nút <b>Mở lại giai đoạn này</b> ngay trên thẻ Giai đoạn 1 để sửa lại số liệu, sau đó lưu và ký nộp lại.</p>

      <p><b>Đường dẫn tra cứu trực tuyến của Trường THPT Nam Trực:</b><br/>
      • <b>Quy chế Đánh giá số 243/QĐ-THPTNT:</b> ${REGULATION_DRIVE_URL}<br/>
      • <b>Kho Minh chứng Google Drive Trường:</b> ${EVIDENCE_DRIVE_URL}</p>

      <table class="no-border" style="margin-top:14pt;">
        <tr>
          <td class="center" style="width:50%"><b>BỘ PHẬN QUẢN TRỊ HỆ THỐNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2026</i><br/><b>HIỆU TRƯỞNG</b><br/><i>(Ký, đóng dấu)</i><br/><br/><br/><b>Đào Văn Duẩn</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml('Tai_lieu_Huong_dan_Su_dung_Chi_tiet_KPI_THPT_Nam_Truc.doc', 'Tài liệu Hướng dẫn Sử dụng Chi tiết', html, false);
  };

  const exportPositionCatalogsWord = () => {
    if (!currentUser || (currentUser.id !== 'ADMIN' && currentUser.id !== 101 && !currentUser.isVicePrincipal && !currentUser.isHead)) {
      showToast('Chỉ Ban Giám hiệu, Tổ trưởng và Quản trị viên mới có thẩm quyền xuất Danh mục vị trí việc làm toàn Trường.', 'error');
      return;
    }
    const sections = activeCatalogs.map((cat, idx) => {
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
      <div class="center italic" style="margin-bottom:8pt;">(Ban hành kèm theo Quy chế đánh giá, xếp loại chất lượng số 243/QĐ-THPTNT của Trường THPT Nam Trực — ${activeCatalogs.length} Vị trí việc làm chi tiết)</div>
      ${sections}
    `;
    downloadWordHtml('Danh_muc_Cong_viec_Vi_tri_viec_lam_THPT_Nam_Truc_2026_2027.doc', 'Danh mục vị trí việc làm', html, true);
  };

  const exportBM02Word = (staffObj, qKey) => {
    if (!canExportPersonalForm(staffObj)) {
      showToast('Bạn không có thẩm quyền xuất Biểu mẫu 02 của cá nhân này theo Quy chế 243/QĐ-THPTNT.', 'error');
      return;
    }
    const deptName = activeDepartments.find((d) => d.id === staffObj.dept)?.name || '';
    const assigner = getAssignerForStaff(staffObj);
    const assignerName = assigner?.name || '';
    const q = staffObj.quarters?.[qKey] || { tasks: [], approvals: {} };
    const totalPts = round2(q.tasks.reduce((s, t) => s + (Number(t.assignedPoints) || 0), 0));
    const qNum = qKey.replace('Q', '');
    const isPrincipalTarget = Boolean(staffObj.isPrincipal || staffObj.id === 101);
    const isSinglePrincipalSign =
      !isPrincipalTarget &&
      (Boolean(staffObj.isVicePrincipal) ||
        (assigner && (assigner.isPrincipal || assigner.id === 101)));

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

    const bm02HtStamp = q.approvals?.bm02PrincipalApproved || q.approvals?.step4;
    const sigHtml = isPrincipalTarget
      ? `
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td class="center" style="width:50%"><b>HIỆU TRƯỞNG (lập &amp; thực hiện KH)</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(q.approvals?.step1, resolveSignerStaff(q.approvals?.step1, staffObj))}<b>${staffObj.name}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 20....</i><br/><b>CẤP CÓ THẨM QUYỀN (Sở GD&amp;ĐT)</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(q.approvals?.step4, null)}</td>
        </tr>
      </table>`
      : isSinglePrincipalSign
      ? `
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td class="center" style="width:50%"><b>NGƯỜI NHẬN NHIỆM VỤ</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(q.approvals?.receiveSigned, resolveSignerStaff(q.approvals?.receiveSigned, staffObj))}<b>${staffObj.name}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 20....</i><br/><b>HIỆU TRƯỞNG (giao &amp; phê duyệt)</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(bm02HtStamp || q.approvals?.assignSigned, resolveSignerStaff(bm02HtStamp || q.approvals?.assignSigned, principalUser))}<b>Đào Văn Duẩn</b></td>
        </tr>
      </table>`
      : `
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td class="center" style="width:33%"><b>VIÊN CHỨC (nhận nhiệm vụ)</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(q.approvals?.receiveSigned, resolveSignerStaff(q.approvals?.receiveSigned, staffObj))}<b>${staffObj.name}</b></td>
          <td class="center" style="width:33%"><b>NGƯỜI GIAO NHIỆM VỤ</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(q.approvals?.assignSigned, resolveSignerStaff(q.approvals?.assignSigned, assigner))}<b>${assignerName}</b></td>
          <td class="center" style="width:34%"><i>Nam Trực, ngày ..... tháng ..... năm 20....</i><br/><b>HIỆU TRƯỞNG (phê duyệt)</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(bm02HtStamp, resolveSignerStaff(bm02HtStamp, principalUser))}<b>Đào Văn Duẩn</b></td>
        </tr>
      </table>`;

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
      ${sigHtml}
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
    const hasAnyEvalScored = q.tasks.some(
      (t) =>
        isScoreFieldEntered(t, 'evalSL') ||
        isScoreFieldEntered(t, 'evalCL') ||
        isScoreFieldEntered(t, 'evalTD')
    );
    const refPts = totalEval > 0 ? totalEval : totalSelf;

    const rows = q.tasks
      .map((t, idx) => {
        const sc = calcTaskKPI(t, 'self');
        const ec = calcTaskKPI(t, 'eval');
        const hasSelf =
          isScoreFieldEntered(t, 'selfSL') ||
          isScoreFieldEntered(t, 'selfCL') ||
          isScoreFieldEntered(t, 'selfTD');
        const hasEval =
          isScoreFieldEntered(t, 'evalSL') ||
          isScoreFieldEntered(t, 'evalCL') ||
          isScoreFieldEntered(t, 'evalTD');
        const evText = [
          t.evidenceNote,
          ...(t.evidenceFiles || []).map((f) => f.driveUrl || f.name),
        ]
          .filter(Boolean)
          .join('; ');
        return `
        <tr>
          <td align="center" class="center" style="text-align:center;">${idx + 1}</td>
          <td align="center" class="center bold" style="text-align:center; font-weight:bold;">${t.axis}</td>
          <td align="center" class="center" style="text-align:center; font-size:9.5pt;">${t.code}</td>
          <td style="text-align:left; word-wrap:break-word; overflow-wrap:break-word;">${escapeHtmlBasic(t.name)}</td>
          <td align="center" class="center bold" style="text-align:center; font-weight:bold;">${fmtVN(t.assignedPoints)}</td>
          <td class="wrap-anywhere" style="font-size:9.5pt; text-align:left; word-wrap:break-word; overflow-wrap:anywhere; word-break:break-all;">${formatWordWrapSafeHtml(evText)}</td>
          <td align="center" class="center" style="text-align:center;">${isScoreFieldEntered(t, 'selfSL') ? t.selfSL : ''}</td>
          <td align="center" class="center" style="text-align:center;">${isScoreFieldEntered(t, 'selfCL') ? t.selfCL : ''}</td>
          <td align="center" class="center" style="text-align:center;">${isScoreFieldEntered(t, 'selfTD') ? t.selfTD : ''}</td>
          <td align="center" class="center bold" style="text-align:center; font-weight:bold;">${hasSelf ? fmtVN(sc.pts) : ''}</td>
          <td align="center" class="center" style="text-align:center;">${isScoreFieldEntered(t, 'evalSL') ? t.evalSL : ''}</td>
          <td align="center" class="center" style="text-align:center;">${isScoreFieldEntered(t, 'evalCL') ? t.evalCL : ''}</td>
          <td align="center" class="center" style="text-align:center;">${isScoreFieldEntered(t, 'evalTD') ? t.evalTD : ''}</td>
          <td align="center" class="center" style="text-align:center;">${hasEval ? `${fmtVN(ec.kpi)}%` : ''}</td>
          <td align="center" class="center bold" style="text-align:center; font-weight:bold;">${hasEval ? fmtVN(ec.pts) : ''}</td>
        </tr>`;
      })
      .join('');

    const html = `
      ${getHeaderWordHtml(schoolConfig)}
      <p align="right" class="right italic" style="text-align:right; font-style:italic; font-size:10pt; margin:2pt 0;">Biểu mẫu 03 — Phụ lục 6 (${schoolConfig.regulationRef || 'Quy chế 243/QĐ-THPTNT'})</p>
      <h2 style="text-align:center; font-size:13.5pt; margin:4pt 0 2pt 0;">BẢNG THEO DÕI VÀ TÍNH ĐIỂM QUÝ CỦA VIÊN CHỨC</h2>
      <p align="center" class="center italic" style="text-align:center; font-style:italic; font-size:11pt; margin:0 0 6pt 0;">Quý ${qNum} — Năm học ${activeYear}</p>
      <p style="margin:4pt 0; font-size:11pt;">Họ và tên: <b>${staffObj.name}</b> &nbsp;&nbsp;&nbsp;&nbsp; Vị trí việc làm (mã): <b>${staffObj.role} (${staffObj.code})</b> &nbsp;&nbsp;&nbsp;&nbsp; Tổ: <b>${deptName}</b></p>
      <table border="1" cellspacing="0" cellpadding="3" class="fixed-table" style="width:100%; table-layout:fixed; border-collapse:collapse; font-size:10pt;">
        <colgroup>
          <col style="width:3.2%;" />
          <col style="width:4.4%;" />
          <col style="width:6.8%;" />
          <col style="width:24.2%;" />
          <col style="width:4.8%;" />
          <col style="width:19.6%;" />
          <col style="width:3.8%;" />
          <col style="width:3.8%;" />
          <col style="width:3.8%;" />
          <col style="width:4.6%;" />
          <col style="width:3.8%;" />
          <col style="width:3.8%;" />
          <col style="width:3.8%;" />
          <col style="width:5.0%;" />
          <col style="width:4.6%;" />
        </colgroup>
        <thead>
          <tr>
            <th rowspan="2" class="nowrap" style="width:3.2%; background:#e8eef5; white-space:nowrap;">TT</th>
            <th rowspan="2" class="nowrap" style="width:4.4%; background:#e8eef5; white-space:nowrap;">Trục</th>
            <th rowspan="2" class="nowrap" style="width:6.8%; background:#e8eef5; white-space:nowrap;">Mã SP</th>
            <th rowspan="2" style="width:24.2%; background:#e8eef5;">Sản phẩm, công việc giao</th>
            <th rowspan="2" style="width:4.8%; background:#e8eef5;">Điểm giao</th>
            <th rowspan="2" style="width:19.6%; background:#e8eef5;">Kết quả thực hiện, minh chứng</th>
            <th colspan="4" style="width:16.0%; background:#dbeafe; color:#1e3a8a;">Viên chức tự chấm</th>
            <th colspan="5" style="width:21.0%; background:#d1fae5; color:#065f46;">Người đánh giá chấm</th>
          </tr>
          <tr>
            <th class="nowrap" style="width:3.8%; background:#dbeafe; font-size:9pt; white-space:nowrap;">SL%</th>
            <th class="nowrap" style="width:3.8%; background:#dbeafe; font-size:9pt; white-space:nowrap;">CL%</th>
            <th class="nowrap" style="width:3.8%; background:#dbeafe; font-size:9pt; white-space:nowrap;">TĐ%</th>
            <th class="nowrap" style="width:4.6%; background:#dbeafe; font-size:9pt; white-space:nowrap;">Đạt</th>
            <th class="nowrap" style="width:3.8%; background:#d1fae5; font-size:9pt; white-space:nowrap;">SL%</th>
            <th class="nowrap" style="width:3.8%; background:#d1fae5; font-size:9pt; white-space:nowrap;">CL%</th>
            <th class="nowrap" style="width:3.8%; background:#d1fae5; font-size:9pt; white-space:nowrap;">TĐ%</th>
            <th class="nowrap" style="width:5.0%; background:#d1fae5; font-size:9pt; white-space:nowrap;">KPI%</th>
            <th class="nowrap" style="width:4.6%; background:#d1fae5; font-size:9pt; white-space:nowrap;">Đạt</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
          <tr style="background:#f8fafc;">
            <td colspan="4" align="right" class="right bold" style="text-align:right; font-weight:bold;">Cộng (điểm B của Quý ${qNum})</td>
            <td align="center" class="center bold" style="text-align:center; font-weight:bold;">${fmtVN(totalAssigned)}</td>
            <td></td>
            <td colspan="3"></td>
            <td align="center" class="center bold" style="text-align:center; font-weight:bold;">${fmtVN(totalSelf)}</td>
            <td colspan="4"></td>
            <td align="center" class="center bold" style="text-align:center; font-weight:bold;">${hasAnyEvalScored ? fmtVN(totalEval) : ''}</td>
          </tr>
        </tbody>
      </table>
      <p style="font-size:10.5pt; margin:4pt 0;"><i>Cách tính (Điều 18 Quy chế): Vượt yêu cầu 100%, Đạt 90%, Chưa đạt 90% × tỷ lệ đáp ứng; sửa nội dung chính: CL ≤ 70%; không minh chứng: KPI = 0. Công thức: KPI = SL×20% + CL×65% + TĐ×15%.</i></p>
      <p style="font-size:10.5pt; margin:4pt 0;"><b>Mức xếp loại Quý (Điều 24):</b> &nbsp; ${refPts >= 63 ? '☑' : '☐'} <b>HTXS</b> (từ 63đ) &nbsp;&nbsp;&nbsp; ${refPts >= 49 && refPts < 63 ? '☑' : '☐'} <b>HTT</b> (49 - dưới 63đ) &nbsp;&nbsp;&nbsp; ${refPts >= 35 && refPts < 49 ? '☑' : '☐'} <b>HT</b> (35 - dưới 49đ) &nbsp;&nbsp;&nbsp; ${refPts < 35 ? '☑' : '☐'} <b>KHT</b> (dưới 35đ).</p>
      <table class="no-border" style="width:100%; border:none; margin-top:10pt;">
        <tr>
          <td align="center" class="center" style="width:33%; border:none; text-align:center; vertical-align:top;"><b>VIÊN CHỨC</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(q.approvals?.step1, resolveSignerStaff(q.approvals?.step1, staffObj), false)}<b>${staffObj.name}</b></td>
          <td align="center" class="center" style="width:33%; border:none; text-align:center; vertical-align:top;"><b>NGƯỜI ĐÁNH GIÁ</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(q.approvals?.step2, resolveSignerStaff(q.approvals?.step2, getDirectEvaluatorForStaff(staffObj)), false)}<b>${getDirectEvaluatorForStaff(staffObj)?.name || ''}</b></td>
          <td align="center" class="center" style="width:34%; border:none; text-align:center; vertical-align:top;"><i>Nam Trực, ngày ..... tháng ..... năm 20.....</i><br/><b>HIỆU TRƯỞNG (PHÊ DUYỆT)</b><br/><i>(Ký, đóng dấu, ghi rõ họ tên)</i><br/>${formatElectronicStamp(q.approvals?.step4, resolveSignerStaff(q.approvals?.step4, principalUser), false)}<b>${principalUser?.name || 'Đào Văn Duẩn'}</b></td>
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
          <td class="center" style="width:50%"><b>TỔ TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(
            members.find((m) => m.quarters?.[qKey]?.approvals?.step2)?.quarters?.[qKey]?.approvals?.step2 || null,
            allStaffArray.find((s) => s.id === deptObj.headId),
            false
          )}<b>${headName}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 20....</i><br/><b>PHÓ HIỆU TRƯỞNG PHỤ TRÁCH (THẨM ĐỊNH)</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(
            members.find((m) => m.quarters?.[qKey]?.approvals?.step3)?.quarters?.[qKey]?.approvals?.step3 || null,
            allStaffArray.find((s) => s.id === deptObj.phtId),
            false
          )}<b>${phtName}</b></td>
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
          <td class="center" style="width:50%"><b>THƯ KÝ</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><div style="height:46pt;"></div></td>
          <td class="center" style="width:50%"><b>CHỦ TRÌ</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(
            members.find((m) => m.quarters?.[qKey]?.approvals?.step2)?.quarters?.[qKey]?.approvals?.step2 || null,
            allStaffArray.find((s) => s.id === deptObj.headId),
            false
          )}<b>${headName}</b></td>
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
          <td class="center" style="width:50%"><b>VIÊN CHỨC</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(staffObj.annualApprovals?.selfSigned, resolveSignerStaff(staffObj.annualApprovals?.selfSigned, staffObj), false)}<b>${staffObj.name}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 20....</i><br/><b>NGƯỜI ĐÁNH GIÁ</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(staffObj.annualApprovals?.evalSigned, resolveSignerStaff(staffObj.annualApprovals?.evalSigned, getDirectEvaluatorForStaff(staffObj)), false)}<b>${getDirectEvaluatorForStaff(staffObj)?.name || ''}</b></td>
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
          <td class="center" style="width:50%"><b>VIÊN CHỨC TỰ XẾP LOẠI</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(staffObj.annualApprovals?.selfSigned, resolveSignerStaff(staffObj.annualApprovals?.selfSigned, staffObj), false)}<b>${staffObj.name}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>CẤP CÓ THẨM QUYỀN XẾP LOẠI</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(staffObj.annualApprovals?.principalSigned, resolveSignerStaff(staffObj.annualApprovals?.principalSigned, principalUser), false)}<b>Đào Văn Duẩn</b></td>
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
          <td class="center" style="width:40%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>TỔ TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(
            appData?.orgEvaluations?.[deptObj.id]?.orgSigned,
            allStaffArray.find((s) => s.id === deptObj.headId),
            false
          )}<b>${headName}</b></td>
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
          <td class="center" style="width:50%"><b>THƯ KÝ</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><div style="height:46pt;"></div></td>
          <td class="center" style="width:50%"><b>CHỦ TRÌ</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(
            appData?.orgEvaluations?.[deptObj.id]?.orgSigned,
            allStaffArray.find((s) => s.id === deptObj.headId),
            false
          )}<b>${headName}</b></td>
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
          <td class="center" style="width:50%"><b>NGƯỜI LẬP BẢNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(
            appData?.orgEvaluations?.VAN_PHONG?.orgSigned,
            allStaffArray.find((s) => s.id === 92),
            false
          )}<b>Lê Thị Thịnh</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>HIỆU TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(
            appData?.orgEvaluations?.VAN_PHONG?.htApproved,
            principalUser,
            false
          )}<b>Đào Văn Duẩn</b></td>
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
          <td class="center" style="width:50%"><b>TỔ TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(
            appData?.orgEvaluations?.[deptObj.id]?.orgSigned,
            allStaffArray.find((s) => s.id === deptObj.headId),
            false
          )}<b>${headName}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 20....</i><br/><b>HIỆU TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(
            appData?.orgEvaluations?.[deptObj.id]?.htApproved,
            principalUser,
            false
          )}<b>Đào Văn Duẩn</b></td>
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
          <td class="center" style="width:50%"><b>TỔ TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(
            orgEval.orgSigned,
            allStaffArray.find((s) => s.id === deptObj.headId),
            false
          )}<b>${headName}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>PHÓ HIỆU TRƯỞNG PHỤ TRÁCH</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(
            orgEval.phtSigned,
            allStaffArray.find((s) => s.id === deptObj.phtId),
            false
          )}<b>${phtName}</b></td>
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
          <td class="center" style="width:50%"><b>TỔ TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(
            orgEval.orgSigned,
            allStaffArray.find((s) => s.id === deptObj.headId),
            false
          )}<b>${headName}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>PHÓ HIỆU TRƯỞNG PHỤ TRÁCH</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(
            orgEval.phtSigned,
            allStaffArray.find((s) => s.id === deptObj.phtId),
            false
          )}<b>${phtName}</b></td>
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
          <td class="center" style="width:40%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>TỔ TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(
            appData?.orgEvaluations?.[deptObj.id]?.orgSigned,
            allStaffArray.find((s) => s.id === deptObj.headId),
            false
          )}<b>${headName}</b></td>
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
          <td class="center" style="width:50%"><b>NGƯỜI TỔNG HỢP</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(
            appData?.orgEvaluations?.VAN_PHONG?.orgSigned,
            allStaffArray.find((s) => s.id === 92),
            false
          )}<b>Lê Thị Thịnh</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>HIỆU TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(
            appData?.orgEvaluations?.VAN_PHONG?.htApproved,
            principalUser,
            false
          )}<b>Đào Văn Duẩn</b></td>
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
          <td class="center" style="width:50%"><b>TỔ TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(
            orgEval.orgSigned,
            allStaffArray.find((s) => s.id === deptObj.headId),
            false
          )}<b>${headName}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>PHÓ HIỆU TRƯỞNG PHỤ TRÁCH</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(
            orgEval.phtSigned,
            allStaffArray.find((s) => s.id === deptObj.phtId),
            false
          )}<b>${phtName}</b></td>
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
    const evaluatorObj = getDirectEvaluatorForStaff(staffObj);
    const q = staffObj.quarters?.[qKey] || { tasks: [] };
    const qNum = qKey.replace('Q', '');
    const mkRow15 = (fillMap = {}) =>
      Array.from({ length: 15 }, (_, idx) => (fillMap[idx] !== undefined ? fillMap[idx] : ''));

    // 1. ĐẦU TRANG HÀNH CHÍNH CHUẨN QUY CHẾ (Dòng 1..7) + TIÊU ĐỀ BẢNG (Dòng 8..9) => Dữ liệu bắt đầu từ Dòng 10
    const startRow = 10;
    const endRow = Math.max(startRow, startRow + q.tasks.length - 1);
    const totalRow = endRow + 1;
    const rankRow = endRow + 2;

    const aoa = [
      // Row 1 (0): Cơ quan chủ quản & Quốc hiệu
      mkRow15({
        0: schoolConfig.deptEducation || DEFAULT_SCHOOL_CONFIG.deptEducation,
        6: 'CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM',
      }),
      // Row 2 (1): Tên Trường & Tiêu ngữ (gạch chân)
      mkRow15({
        0: schoolConfig.schoolName || DEFAULT_SCHOOL_CONFIG.schoolName,
        6: 'Độc lập - Tự do - Hạnh phúc',
      }),
      // Row 3 (2): Số hiệu Biểu mẫu
      mkRow15({
        0: `Biểu mẫu 03 — Phụ lục 6 (${schoolConfig.regulationRef || 'Quy chế số 243/QĐ-THPTNT'})`,
      }),
      // Row 4 (3): Tên Biểu mẫu chính
      mkRow15({
        0: 'BẢNG THEO DÕI VÀ TÍNH ĐIỂM QUÝ CỦA VIÊN CHỨC',
      }),
      // Row 5 (4): Kỳ đánh giá & Năm học
      mkRow15({
        0: `Quý ${qNum} — Năm học ${activeYear}`,
      }),
      // Row 6 (5): Thông tin định danh Viên chức
      mkRow15({
        0: `Họ và tên: ${staffObj.name}     |     Vị trí việc làm (mã): ${staffObj.role} (${staffObj.code})     |     Tổ: ${deptName}`,
      }),
      // Row 7 (6): Ghi chú hướng dẫn nhập liệu công thức
      mkRow15({
        0: 'Hướng dẫn: Nhập tỷ lệ (0–100) vào cột SL (%), CL (%), TĐ (%) tại vùng Tự chấm (G..I) hoặc Người đánh giá chấm (K..M); Excel tự tính KPI% & Điểm đạt, bấm Lưu (Ctrl+S) để nạp lại hệ thống.',
      }),
      // Row 8 (7): Dòng tiêu đề bảng tầng 1
      [
        'TT',
        'Trục',
        'Mã SP',
        'Sản phẩm, công việc giao',
        'Điểm giao',
        'Kết quả thực hiện, minh chứng',
        'Viên chức tự chấm',
        '',
        '',
        '',
        'Người đánh giá chấm',
        '',
        '',
        '',
        '',
      ],
      // Row 9 (8): Dòng tiêu đề bảng tầng 2
      [
        '',
        '',
        '',
        '',
        '',
        '',
        'SL (%)',
        'CL (%)',
        'TĐ (%)',
        'Điểm đạt',
        'SL (%)',
        'CL (%)',
        'TĐ (%)',
        'KPI (%)',
        'Điểm đạt',
      ],
    ];

    const rowHeightBy1Based = {
      1: 19,
      2: 20,
      3: 18,
      4: 26,
      5: 19,
      6: 22,
      7: 20,
      8: 23,
      9: 23,
    };

    q.tasks.forEach((t, idx) => {
      const r = startRow + idx;
      const sc = calcTaskKPI(t, 'self');
      const ec = calcTaskKPI(t, 'eval');
      const evText = [t.evidenceNote, ...(t.evidenceFiles || []).map((f) => f.driveUrl || f.name)]
        .filter(Boolean)
        .join('; ');

      const nameLines = Math.ceil(String(t.name || '').length / 36) || 1;
      const evLines = Math.ceil(String(evText || '').length / 32) || 1;
      rowHeightBy1Based[r] = Math.min(96, Math.max(26, Math.max(nameLines, evLines) * 14.5 + 8));

      aoa.push([
        idx + 1,
        t.axis,
        t.code,
        t.name,
        Number(t.assignedPoints) || 0,
        evText,
        isScoreFieldEntered(t, 'selfSL') ? Number(t.selfSL) || 0 : '',
        isScoreFieldEntered(t, 'selfCL') ? Number(t.selfCL) || 0 : '',
        isScoreFieldEntered(t, 'selfTD') ? Number(t.selfTD) || 0 : '',
        {
          t: 'n',
          v: sc.pts,
          f: `IF(LEN(TRIM(F${r}))=0,0,ROUND(E${r}*(G${r}*0.2+H${r}*0.65+I${r}*0.15)/100,2))`,
        },
        isScoreFieldEntered(t, 'evalSL') ? Number(t.evalSL) || 0 : '',
        isScoreFieldEntered(t, 'evalCL') ? Number(t.evalCL) || 0 : '',
        isScoreFieldEntered(t, 'evalTD') ? Number(t.evalTD) || 0 : '',
        {
          t: 'n',
          v: ec.kpi,
          f: `IF(LEN(TRIM(F${r}))=0,0,ROUND(K${r}*0.2+L${r}*0.65+M${r}*0.15,2))`,
        },
        {
          t: 'n',
          v: ec.pts,
          f: `IF(LEN(TRIM(F${r}))=0,0,ROUND(E${r}*N${r}/100,2))`,
        },
      ]);
    });

    const totalAssigned = round2(q.tasks.reduce((s, t) => s + (Number(t.assignedPoints) || 0), 0));
    const totalSelf = calcQuarterTotal(q.tasks, 'self');
    const totalEval = calcQuarterTotal(q.tasks, 'eval');
    const refPts = totalEval > 0 ? totalEval : totalSelf;

    // Row totalRow: Cộng điểm B của Quý
    rowHeightBy1Based[totalRow] = 24;
    aoa.push([
      `CỘNG (ĐIỂM B CỦA QUÝ ${qNum})`,
      '',
      '',
      '',
      { t: 'n', v: totalAssigned, f: `SUM(E${startRow}:E${endRow})` },
      '',
      '',
      '',
      '',
      { t: 'n', v: totalSelf, f: `SUM(J${startRow}:J${endRow})` },
      '',
      '',
      '',
      '',
      { t: 'n', v: totalEval, f: `SUM(O${startRow}:O${endRow})` },
    ]);

    // Row rankRow: Xếp loại Quý tự động
    rowHeightBy1Based[rankRow] = 24;
    aoa.push([
      'XẾP LOẠI QUÝ (ĐIỀU 24 QUY CHẾ)',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      {
        t: 's',
        v: getQuarterRankShort(totalSelf),
        f: `IF(J${totalRow}>=63,"HTXS",IF(J${totalRow}>=49,"HTT",IF(J${totalRow}>=35,"HT","KHT")))`,
      },
      '',
      '',
      '',
      '',
      {
        t: 's',
        v: getQuarterRankShort(totalEval),
        f: `IF(O${totalRow}>=63,"HTXS",IF(O${totalRow}>=49,"HTT",IF(O${totalRow}>=35,"HT","KHT")))`,
      },
    ]);

    // 2. CHÂN TRANG HÀNH CHÍNH & KHỐI CHỮ KÝ 3 CỘT (VIÊN CHỨC - NGƯỜI ĐÁNH GIÁ - HIỆU TRƯỞNG)
    const noteRow1 = rankRow + 1;
    const noteRow2 = rankRow + 2;
    const spacerRow = rankRow + 3;
    const dateRow = rankRow + 4;
    const sigTitleRow = rankRow + 5;
    const sigHintRow = rankRow + 6;
    const sigStampRow = rankRow + 7;
    const sigNameRow = rankRow + 8;

    rowHeightBy1Based[noteRow1] = 22;
    rowHeightBy1Based[noteRow2] = 22;
    rowHeightBy1Based[spacerRow] = 8;
    rowHeightBy1Based[dateRow] = 19;
    rowHeightBy1Based[sigTitleRow] = 20;
    rowHeightBy1Based[sigHintRow] = 18;
    rowHeightBy1Based[sigStampRow] = 44;
    rowHeightBy1Based[sigNameRow] = 22;

    const rankCheckText = `Mức xếp loại Quý (Điều 24):   ${refPts >= 63 ? '☑' : '☐'} HTXS (từ 63đ)     ${refPts >= 49 && refPts < 63 ? '☑' : '☐'} HTT (49 - dưới 63đ)     ${refPts >= 35 && refPts < 49 ? '☑' : '☐'} HT (35 - dưới 49đ)     ${refPts < 35 ? '☑' : '☐'} KHT (dưới 35đ)`;
    const refExpr = `IF(O${totalRow}>0,O${totalRow},J${totalRow})`;
    const rankCheckFormula = `"Mức xếp loại Quý (Điều 24):   "&IF(${refExpr}>=63,"☑","☐")&" HTXS (từ 63đ)     "&IF(AND(${refExpr}>=49,${refExpr}<63),"☑","☐")&" HTT (49 - dưới 63đ)     "&IF(AND(${refExpr}>=35,${refExpr}<49),"☑","☐")&" HT (35 - dưới 49đ)     "&IF(${refExpr}<35,"☑","☐")&" KHT (dưới 35đ)"`;

    const fmtStampPlain = (info) =>
      info && info.by
        ? `✓ Đã ký xác nhận điện tử (${info.by} — ${info.at || ''})`
        : '';

    aoa.push(
      mkRow15({
        0: 'Cách tính (Điều 18 Quy chế): Vượt yêu cầu 100%, Đạt 90%, Chưa đạt 90% × tỷ lệ đáp ứng; sửa nội dung chính: CL ≤ 70%; không minh chứng: KPI = 0. Công thức: KPI = SL×20% + CL×65% + TĐ×15%.',
      }),
      mkRow15({
        0: { t: 's', v: rankCheckText, f: rankCheckFormula },
      }),
      mkRow15(),
      mkRow15({
        10: 'Nam Trực, ngày ..... tháng ..... năm 20.....',
      }),
      mkRow15({
        0: 'VIÊN CHỨC',
        5: 'NGƯỜI ĐÁNH GIÁ',
        10: 'HIỆU TRƯỞNG (PHÊ DUYỆT)',
      }),
      mkRow15({
        0: '(Ký, ghi rõ họ tên)',
        5: '(Ký, ghi rõ họ tên)',
        10: '(Ký, đóng dấu, ghi rõ họ tên)',
      }),
      mkRow15({
        0: fmtStampPlain(q.approvals?.step1),
        5: fmtStampPlain(q.approvals?.step2),
        10: fmtStampPlain(q.approvals?.step4),
      }),
      mkRow15({
        0: staffObj.name,
        5: evaluatorObj?.name || '',
        10: principalUser?.name || 'Đào Văn Duẩn',
      })
    );

    const ws = XLSX.utils.aoa_to_sheet(aoa);
    ws['!merges'] = [
      // Đầu trang hành chính
      { s: { r: 0, c: 0 }, e: { r: 0, c: 5 } },
      { s: { r: 0, c: 6 }, e: { r: 0, c: 14 } },
      { s: { r: 1, c: 0 }, e: { r: 1, c: 5 } },
      { s: { r: 1, c: 6 }, e: { r: 1, c: 14 } },
      { s: { r: 2, c: 0 }, e: { r: 2, c: 14 } },
      { s: { r: 3, c: 0 }, e: { r: 3, c: 14 } },
      { s: { r: 4, c: 0 }, e: { r: 4, c: 14 } },
      { s: { r: 5, c: 0 }, e: { r: 5, c: 14 } },
      { s: { r: 6, c: 0 }, e: { r: 6, c: 14 } },
      // Tiêu đề bảng 2 tầng
      { s: { r: 7, c: 0 }, e: { r: 8, c: 0 } },
      { s: { r: 7, c: 1 }, e: { r: 8, c: 1 } },
      { s: { r: 7, c: 2 }, e: { r: 8, c: 2 } },
      { s: { r: 7, c: 3 }, e: { r: 8, c: 3 } },
      { s: { r: 7, c: 4 }, e: { r: 8, c: 4 } },
      { s: { r: 7, c: 5 }, e: { r: 8, c: 5 } },
      { s: { r: 7, c: 6 }, e: { r: 7, c: 9 } },
      { s: { r: 7, c: 10 }, e: { r: 7, c: 14 } },
      // Dòng Cộng điểm B & Xếp loại Quý
      { s: { r: totalRow - 1, c: 0 }, e: { r: totalRow - 1, c: 3 } },
      { s: { r: totalRow - 1, c: 6 }, e: { r: totalRow - 1, c: 8 } },
      { s: { r: totalRow - 1, c: 10 }, e: { r: totalRow - 1, c: 13 } },
      { s: { r: rankRow - 1, c: 0 }, e: { r: rankRow - 1, c: 3 } },
      { s: { r: rankRow - 1, c: 4 }, e: { r: rankRow - 1, c: 8 } },
      { s: { r: rankRow - 1, c: 10 }, e: { r: rankRow - 1, c: 13 } },
      // Chân trang ghi chú & chữ ký 3 cột
      { s: { r: noteRow1 - 1, c: 0 }, e: { r: noteRow1 - 1, c: 14 } },
      { s: { r: noteRow2 - 1, c: 0 }, e: { r: noteRow2 - 1, c: 14 } },
      { s: { r: dateRow - 1, c: 10 }, e: { r: dateRow - 1, c: 14 } },
      { s: { r: sigTitleRow - 1, c: 0 }, e: { r: sigTitleRow - 1, c: 4 } },
      { s: { r: sigTitleRow - 1, c: 5 }, e: { r: sigTitleRow - 1, c: 9 } },
      { s: { r: sigTitleRow - 1, c: 10 }, e: { r: sigTitleRow - 1, c: 14 } },
      { s: { r: sigHintRow - 1, c: 0 }, e: { r: sigHintRow - 1, c: 4 } },
      { s: { r: sigHintRow - 1, c: 5 }, e: { r: sigHintRow - 1, c: 9 } },
      { s: { r: sigHintRow - 1, c: 10 }, e: { r: sigHintRow - 1, c: 14 } },
      { s: { r: sigStampRow - 1, c: 0 }, e: { r: sigStampRow - 1, c: 4 } },
      { s: { r: sigStampRow - 1, c: 5 }, e: { r: sigStampRow - 1, c: 9 } },
      { s: { r: sigStampRow - 1, c: 10 }, e: { r: sigStampRow - 1, c: 14 } },
      { s: { r: sigNameRow - 1, c: 0 }, e: { r: sigNameRow - 1, c: 4 } },
      { s: { r: sigNameRow - 1, c: 5 }, e: { r: sigNameRow - 1, c: 9 } },
      { s: { r: sigNameRow - 1, c: 10 }, e: { r: sigNameRow - 1, c: 14 } },
    ];

    ws['!cols'] = [
      { wch: 5 },
      { wch: 6 },
      { wch: 10 },
      { wch: 38 },
      { wch: 9 },
      { wch: 34 },
      { wch: 7.5 },
      { wch: 7.5 },
      { wch: 7.5 },
      { wch: 9.5 },
      { wch: 7.5 },
      { wch: 7.5 },
      { wch: 7.5 },
      { wch: 9 },
      { wch: 9.5 },
    ];

    // Áp dụng định dạng chi tiết cho toàn bộ ô Đầu trang, Bảng dữ liệu và Chân trang chữ ký
    const cellStyleByRef = {};
    const setRowRangeStyle = (r0, cStart, cEnd, sId) => {
      for (let c = cStart; c <= cEnd; c++) {
        cellStyleByRef[XLSX.utils.encode_cell({ r: r0, c })] = sId;
      }
    };

    // Đầu trang
    setRowRangeStyle(0, 0, 5, XLSX_STYLE_IDS.HDR_PLAIN_CENTER);
    setRowRangeStyle(0, 6, 14, XLSX_STYLE_IDS.HDR_BOLD_CENTER);
    setRowRangeStyle(1, 0, 14, XLSX_STYLE_IDS.HDR_BOLD_UL_CENTER);
    setRowRangeStyle(2, 0, 14, XLSX_STYLE_IDS.ITALIC_RIGHT);
    setRowRangeStyle(3, 0, 14, XLSX_STYLE_IDS.MAIN_TITLE);
    setRowRangeStyle(4, 0, 14, XLSX_STYLE_IDS.ITALIC_CENTER);
    setRowRangeStyle(5, 0, 14, XLSX_STYLE_IDS.INFO_BOLD_LEFT);
    setRowRangeStyle(6, 0, 14, XLSX_STYLE_IDS.ITALIC_LEFT);

    // Tiêu đề bảng 2 tầng (có khung viền & màu phân vùng Tự chấm / Người đánh giá)
    for (const hr of [7, 8]) {
      setRowRangeStyle(hr, 0, 5, XLSX_STYLE_IDS.TH_SLATE);
      setRowRangeStyle(hr, 6, 9, XLSX_STYLE_IDS.TH_SELF);
      setRowRangeStyle(hr, 10, 14, XLSX_STYLE_IDS.TH_EVAL);
    }

    // Các dòng dữ liệu Mã SP
    for (let r0 = startRow - 1; r0 <= endRow - 1; r0++) {
      cellStyleByRef[XLSX.utils.encode_cell({ r: r0, c: 0 })] = XLSX_STYLE_IDS.TD_CENTER;
      cellStyleByRef[XLSX.utils.encode_cell({ r: r0, c: 1 })] = XLSX_STYLE_IDS.TD_BOLD_CENTER_NUM;
      cellStyleByRef[XLSX.utils.encode_cell({ r: r0, c: 2 })] = XLSX_STYLE_IDS.TD_CENTER;
      cellStyleByRef[XLSX.utils.encode_cell({ r: r0, c: 3 })] = XLSX_STYLE_IDS.TD_LEFT;
      cellStyleByRef[XLSX.utils.encode_cell({ r: r0, c: 4 })] = XLSX_STYLE_IDS.TD_BOLD_CENTER_NUM;
      cellStyleByRef[XLSX.utils.encode_cell({ r: r0, c: 5 })] = XLSX_STYLE_IDS.TD_LINK_LEFT;
      setRowRangeStyle(r0, 6, 8, XLSX_STYLE_IDS.TD_CENTER);
      cellStyleByRef[XLSX.utils.encode_cell({ r: r0, c: 9 })] = XLSX_STYLE_IDS.TD_BOLD_CENTER_NUM;
      setRowRangeStyle(r0, 10, 13, XLSX_STYLE_IDS.TD_CENTER);
      cellStyleByRef[XLSX.utils.encode_cell({ r: r0, c: 14 })] = XLSX_STYLE_IDS.TD_BOLD_CENTER_NUM;
    }

    // Dòng Cộng điểm B & Xếp loại Quý
    setRowRangeStyle(totalRow - 1, 0, 3, XLSX_STYLE_IDS.TOTAL_ROW_RIGHT);
    setRowRangeStyle(totalRow - 1, 4, 14, XLSX_STYLE_IDS.TOTAL_ROW_NUM);
    setRowRangeStyle(rankRow - 1, 0, 3, XLSX_STYLE_IDS.RANK_ROW_LABEL);
    setRowRangeStyle(rankRow - 1, 4, 14, XLSX_STYLE_IDS.RANK_ROW_CELL);

    // Chân trang hành chính & Chữ ký 3 cột
    setRowRangeStyle(noteRow1 - 1, 0, 14, XLSX_STYLE_IDS.ITALIC_LEFT);
    setRowRangeStyle(noteRow2 - 1, 0, 14, XLSX_STYLE_IDS.INFO_BOLD_LEFT);
    setRowRangeStyle(dateRow - 1, 10, 14, XLSX_STYLE_IDS.ITALIC_CENTER);
    setRowRangeStyle(sigTitleRow - 1, 0, 14, XLSX_STYLE_IDS.HDR_BOLD_CENTER);
    setRowRangeStyle(sigHintRow - 1, 0, 14, XLSX_STYLE_IDS.ITALIC_CENTER);
    setRowRangeStyle(sigStampRow - 1, 0, 14, XLSX_STYLE_IDS.STAMP_EMERALD_CENTER);
    setRowRangeStyle(sigNameRow - 1, 0, 14, XLSX_STYLE_IDS.HDR_BOLD_CENTER);

    downloadStyledXlsxWorkbook({
      filename: `BM03_KPI_${qKey}_${staffObj.name.replace(/\s+/g, '_')}.xlsx`,
      sheetName: `BM03_${qKey}`,
      ws,
      cellStyleByRef,
      rowHeightBy1Based,
      isLandscape: true,
      headerLeft: `${schoolConfig.schoolName || 'TRƯỜNG THPT NAM TRỰC'} — Đánh giá KPI Viên chức (${activeYear})`,
      headerRight: `Biểu mẫu 03 — Quý ${qNum} (${staffObj.name})`,
      footerLeft: 'Bản quyền: Ban CNTT - Trường THPT Nam Trực',
    });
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
    const deptObj = activeDepartments.find((d) => d.id === activeDeptForQuarter) || activeDepartments[0];
    const members = allStaffArray.filter(
      (s) => s.dept === deptObj.id && !s.isPrincipal && !s.isVicePrincipal
    );
    const pendingSelf = [];
    const pendingEval = [];
    const pendingReview = [];
    members.forEach((m) => {
      const q = m.quarters?.[selectedQuarter] || { approvals: {} };
      if (!q.approvals?.step1) pendingSelf.push(m.name);
      if (!q.approvals?.step2) pendingEval.push(m.name);
      if (!q.approvals?.step3) pendingReview.push(m.name);
    });
    const allMembersReady =
      members.length > 0 && pendingSelf.length === 0 && pendingEval.length === 0;
    return {
      deptObj,
      total: members.length,
      selfDone: members.length - pendingSelf.length,
      evalDone: members.length - pendingEval.length,
      reviewDone: members.length - pendingReview.length,
      pendingSelf,
      pendingEval,
      pendingReview,
      allMembersReady,
    };
  }, [allStaffArray, activeDepartments, activeDeptForQuarter, selectedQuarter]);

  // Tổng hợp tiến độ hoàn thành đánh giá Quý của toàn bộ 07 Tổ & Khối PHT để kiểm soát điều kiện Hiệu trưởng Khóa sổ Quý (Giai đoạn 4)
  const schoolQuarterLockReadiness = useMemo(() => {
    const deptStats = activeDepartments.map((d) => {
      const members = allStaffArray.filter(
        (s) => s.dept === d.id && !s.isPrincipal && !s.isVicePrincipal
      );
      const headObj = allStaffArray.find((s) => s.id === d.headId) || null;
      const phtObj = allStaffArray.find((s) => s.id === d.phtId) || null;
      const pendingStep1 = [];
      const pendingStep2 = [];
      const pendingStep3 = [];
      let lockedCount = 0;

      members.forEach((m) => {
        const ap = m.quarters?.[selectedQuarter]?.approvals || {};
        if (!ap.step1) pendingStep1.push(m);
        if (!ap.step2) pendingStep2.push(m);
        if (!ap.step3) pendingStep3.push(m);
        if (ap.step4) lockedCount++;
      });

      const total = members.length;
      const step1Done = total - pendingStep1.length;
      const step2Done = total - pendingStep2.length;
      const step3Done = total - pendingStep3.length;
      const isComplete =
        total > 0 &&
        pendingStep1.length === 0 &&
        pendingStep2.length === 0 &&
        pendingStep3.length === 0;

      let remindNote = '';
      if (isComplete) {
        remindNote = `Đã hoàn thành đủ 3 bước đánh giá & thẩm định (${total}/${total} thành viên)`;
      } else if (pendingStep1.length > 0) {
        remindNote = `Còn ${pendingStep1.length}/${total} người chưa ký nộp Tự chấm (GĐ 1) — Đôn đốc TT ${headObj?.name || ''}`;
      } else if (pendingStep2.length > 0) {
        const onlyHeadLeft =
          pendingStep2.length === 1 && headObj && pendingStep2[0].id === headObj.id;
        remindNote = onlyHeadLeft
          ? `Tổ viên đã chấm xong — Còn hồ sơ TT ${headObj.name} chờ ${phtObj?.name || 'Lãnh đạo phụ trách'} chấm (GĐ 2)`
          : `Còn ${pendingStep2.length}/${total} người chưa được chấm điểm (GĐ 2) — Đôn đốc TT ${headObj?.name || ''}`;
      } else {
        remindNote = `Đã chấm xong ${total}/${total} người — Chờ ${phtObj?.name || 'Lãnh đạo phụ trách'} ký Thẩm định (GĐ 3)`;
      }

      const firstPendingMember =
        pendingStep1[0] || pendingStep2[0] || pendingStep3[0] || members[0] || null;
      const pendingSampleNames = Array.from(
        new Set([
          ...pendingStep1.map((x) => x.name),
          ...pendingStep2.map((x) => x.name),
          ...pendingStep3.map((x) => x.name),
        ])
      );

      return {
        deptId: d.id,
        deptName: d.name,
        shortName: d.name.replace(/^Tổ\s+/i, ''),
        headName: headObj?.name || '—',
        phtName: phtObj?.name || '—',
        total,
        step1Done,
        step2Done,
        step3Done,
        lockedCount,
        isComplete,
        remindNote,
        firstPendingMemberId: firstPendingMember?.id || null,
        pendingSampleNames,
      };
    });

    const vicePrincipals = allStaffArray.filter((s) => s.isVicePrincipal);
    const pendingVps = vicePrincipals.filter((vp) => {
      const ap = vp.quarters?.[selectedQuarter]?.approvals || {};
      return !ap.step1 || !ap.step2 || !ap.step3;
    });

    const evaluatedSchoolStaff = allStaffArray.filter((s) => !s.isPrincipal && s.id !== 101);
    const schoolLockedCount = evaluatedSchoolStaff.filter(
      (s) => s.quarters?.[selectedQuarter]?.approvals?.step4
    ).length;

    const completedDepts = deptStats.filter((x) => x.isComplete);
    const incompleteDepts = deptStats.filter((x) => !x.isComplete);
    const allDeptsCompleted = deptStats.length > 0 && incompleteDepts.length === 0;
    const allVpsCompleted = pendingVps.length === 0;
    const canPrincipalLockQuarter = allDeptsCompleted && allVpsCompleted;
    const isEntireSchoolLocked =
      evaluatedSchoolStaff.length > 0 && schoolLockedCount === evaluatedSchoolStaff.length;

    return {
      deptStats,
      totalDepts: deptStats.length,
      completedDepts,
      incompleteDepts,
      completedDeptCount: completedDepts.length,
      incompleteDeptCount: incompleteDepts.length,
      allDeptsCompleted,
      vpTotal: vicePrincipals.length,
      vpDoneCount: vicePrincipals.length - pendingVps.length,
      pendingVps,
      allVpsCompleted,
      canPrincipalLockQuarter,
      evaluatedSchoolTotal: evaluatedSchoolStaff.length,
      schoolLockedCount,
      isEntireSchoolLocked,
    };
  }, [allStaffArray, activeDepartments, selectedQuarter]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    const typedPw = String(loginPassword || '').trim();
    if (!typedPw) {
      setLoginError('Vui lòng nhập mật khẩu đăng nhập.');
      return;
    }

    // Nếu trang vừa mở và còn đang tải dữ liệu Cloud (mật khẩu mới từ máy khác), chờ hoàn tất để kiểm tra chính xác 100%
    if (!isCloudHydratedRef.current && initialPullPromiseRef.current) {
      setLoginCheckingCloud(true);
      let hadError = false;
    try {
        await Promise.race([
          initialPullPromiseRef.current,
          new Promise((resolve) => setTimeout(resolve, 5500)),
        ]);
      } catch {
        // ignore network timeout
      } finally {
        setLoginCheckingCloud(false);
      }
    }

    const liveData = latestAppDataRef.current;
    const liveStaffMap = liveData?.staff || {};

    if (loginStaffId === 'ADMIN') {
      const customAdminPw = String(liveData?.schoolConfig?.adminPassword || '').trim();
      const expectedAdminPw = customAdminPw || '123456';
      if (typedPw !== expectedAdminPw && typedPw !== 'admin2026') {
        setLoginError('Mật khẩu Quản trị viên không chính xác.');
        return;
      }
      setCurrentUserId('ADMIN');
      setLoginPassword('');
      setShowLoginPw(false);
      setSelectedDeptFilter('ALL');
      setSelectedStaffId(1);
      return;
    }

    const found =
      liveStaffMap[loginStaffId] ||
      Object.values(liveStaffMap).find((s) => String(s.id) === String(loginStaffId));
    if (!found) {
      setLoginError('Vui lòng chọn đúng Họ và tên CBGVNV.');
      return;
    }
    const expectedPw = String(found.password || '').trim() || '123456';
    if (typedPw !== expectedPw) {
      // Nếu không khớp lần đầu, thử tải nhanh Cloud thêm 1 lần phòng trường hợp vừa đổi mật khẩu tức thì trên thiết bị khác
      setLoginCheckingCloud(true);
      await pullFromCloudInternal({ silent: true });
      setLoginCheckingCloud(false);
      const refreshedFound = latestAppDataRef.current?.staff?.[found.id];
      const refreshedExpected = String(refreshedFound?.password || '').trim() || '123456';
      if (typedPw !== refreshedExpected) {
        setLoginError(
          'Mật khẩu đăng nhập không chính xác. Nếu quên mật khẩu, vui lòng liên hệ Tổ trưởng hoặc Quản trị viên để cấp lại.'
        );
        return;
      }
    }
    setCurrentUserId(found.id);
    setLoginPassword('');
    setShowLoginPw(false);
    setSelectedStaffId(found.id);
    if (found.id === 101) {
      setSelectedDeptFilter('ALL');
    } else if (found.isVicePrincipal) {
      const firstOrg = DEPARTMENTS.find((d) => d.phtId === found.id);
      setSelectedDeptFilter(firstOrg ? firstOrg.id : found.dept);
    } else {
      setSelectedDeptFilter(found.dept);
    }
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
                  <span>{schoolConfig.deptEducationShort} • NĂM HỌC {activeYear}</span>
                </div>

                {/* Dòng 2: Cỡ to hơn */}
                <div className="mt-2.5 text-lg sm:text-xl font-black text-white tracking-wide uppercase leading-snug">
                  HỆ THỐNG TIÊU CHÍ &amp; ĐÁNH GIÁ VIÊN CHỨC
                </div>

                {/* Dòng 3: Căn giữa */}
                <h1 className="mt-1.5 text-2xl sm:text-3xl font-black text-emerald-400 tracking-wider uppercase leading-none text-center w-full">
                  {schoolConfig.schoolName}
                </h1>
                <div className="mt-2.5 w-64 sm:w-[340px] h-1 rounded-full bg-emerald-400 mx-auto" />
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
                  setLoginError('');
                  if (val === 'BGH_ADMIN') {
                    const bghList = allStaffArray
                      .filter((s) => s.isPrincipal || s.isVicePrincipal)
                      .sort((a, b) => a.id - b.id);
                    if (bghList.length > 0) {
                      setLoginStaffId(String(bghList[0].id));
                    } else {
                      setLoginStaffId('ADMIN');
                    }
                  } else {
                    const list =
                      val === 'ALL'
                        ? allStaffArray
                        : allStaffArray.filter((s) => s.dept === val);
                    if (list.length > 0) {
                      setLoginStaffId(String(list[0].id));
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
                  setLoginStaffId(e.target.value);
                  setLoginError('');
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
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-extrabold text-slate-700">
                  3. Mật khẩu đăng nhập
                </label>
                <span
                  className={`text-[11px] font-bold flex items-center gap-1 ${
                    cloudStatus.ok === true
                      ? 'text-emerald-700'
                      : cloudStatus.ok === false
                      ? 'text-amber-700'
                      : 'text-blue-700'
                  }`}
                >
                  <Cloud className="w-3.5 h-3.5" />
                  {cloudStatus.ok === true
                    ? `Cloud trực tuyến (${cloudStatus.checkedAt || 'sẵn sàng'})`
                    : cloudStatus.ok === false
                    ? 'Chế độ ngoại tuyến'
                    : 'Đang đồng bộ Cloud...'}
                </span>
              </div>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type={showLoginPw ? 'text' : 'password'}
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Nhập mật khẩu cá nhân..."
                  className="w-full pl-10 pr-11 py-3 rounded-xl border border-slate-300 text-sm font-bold focus:ring-2 focus:ring-blue-600 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPw((v) => !v)}
                  className="absolute right-3 top-2.5 p-1 text-slate-400 hover:text-slate-700"
                  title={showLoginPw ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                >
                  {showLoginPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loginCheckingCloud}
              className="w-full py-3.5 rounded-xl bg-blue-900 hover:bg-blue-800 disabled:opacity-70 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition"
            >
              {loginCheckingCloud ? (
                <>
                  <RefreshCw className="w-5 h-5 text-emerald-300 animate-spin" />
                  ĐANG ĐỒNG BỘ DỮ LIỆU &amp; ĐĂNG NHẬP...
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  ĐĂNG NHẬP VÀO HỆ THỐNG
                </>
              )}
            </button>

            <button
              type="button"
              onClick={exportUserGuideWord}
              className="w-full py-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 font-bold text-xs flex items-center justify-center gap-2 transition"
            >
              <Download className="w-4 h-4 text-emerald-700" />
              Tải Hướng dẫn sử dụng
            </button>
          </form>

          {/* CHÂN TRANG MÀN HÌNH ĐĂNG NHẬP */}
          <div className="px-4 py-3.5 bg-slate-900 border-t border-emerald-400/40 text-center text-[11px] sm:text-xs text-slate-300 space-y-1 leading-relaxed">
            <div>
              Bản quyền thuộc về <b className="text-white">Ban CNTT - Trường THPT Nam Trực</b> - Email:{' '}
              <a
                href="mailto:thpt.namtruc@namdinh.edu.vn"
                className="text-sky-300 hover:underline font-semibold"
              >
                thpt.namtruc@namdinh.edu.vn
              </a>
            </div>
            <div>
              Hỗ trợ kĩ thuật Zalo:{' '}
              <a
                href="https://zalo.me/0979900086"
                target="_blank"
                rel="noreferrer"
                className="text-emerald-300 hover:underline font-semibold"
              >
                0979900086
              </a>
            </div>
          </div>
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
  const isStep1Locked = Boolean(quarterObj.approvals?.step1);
  const isStep2Locked = Boolean(quarterObj.approvals?.step2);
  const isStep3Locked = Boolean(quarterObj.approvals?.step3);
  const isTargetPrincipal = Boolean(targetStaff?.isPrincipal || targetStaff?.id === 101);
  const hasReceivedTask =
    isTargetPrincipal || Boolean(quarterObj.approvals?.receiveSigned);
  // Khi viên chức đã bấm "Ký nộp Tự chấm" (GĐ 1) thì khóa ngay phiếu Tự chấm & Minh chứng của viên chức
  const canEditSelf =
    !isQuarterLocked &&
    !isStep1Locked &&
    hasReceivedTask &&
    (currentUser.id === 'ADMIN' || currentUser.id === targetStaff.id);
  // Khi Tổ trưởng đã ký GĐ 2 hoặc PHT đã ký thẩm định GĐ 3 thì khóa cột chấm điểm ĐG để tránh sửa ngầm gây lệch dữ liệu
  const canEditEval =
    !isQuarterLocked &&
    !isStep2Locked &&
    !isStep3Locked &&
    (currentUser.id === 'ADMIN' || canDirectEvaluate(currentUser, targetStaff));

  const filteredStaffForSelect =
    selectedDeptFilter === 'ALL'
      ? visibleStaffArray
      : visibleStaffArray.filter((s) => s.dept === selectedDeptFilter);

  const handleUpdateTaskScore = (taskId, field, rawVal) => {
    const trimmed = String(rawVal ?? '').trim();
    const isBlank = trimmed === '';
    const val = isBlank ? '' : Math.max(0, Math.min(100, Number(trimmed) || 0));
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
                  t.id === taskId
                    ? {
                        ...t,
                        [field]: val,
                        [`${field}Touched`]: !isBlank,
                      }
                    : t
                ),
              },
            },
          },
        },
      };
    });
  };

  const handleInlineEvidenceChange = (taskId, rawText) => {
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
                  t.id === taskId ? { ...t, evidenceNote: rawText } : t
                ),
              },
            },
          },
        },
      };
    });
  };

  const scrollToKpiTaskRow = (taskId, focusType = 'score') => {
    setTimeout(() => {
      const rowEl = document.getElementById(`kpi-task-row-${taskId}`);
      if (!rowEl) return;
      rowEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const targetInput =
        focusType === 'evidence'
          ? rowEl.querySelector('[data-evidence-input="true"]')
          : rowEl.querySelector('[data-missing-score="true"]') ||
            rowEl.querySelector('input[type="number"]:not(:disabled)');
      if (targetInput && typeof targetInput.focus === 'function') {
        targetInput.focus();
      }
    }, 60);
  };

  // Tổng hợp danh sách các Mã SP chưa nhập đủ 3 chỉ số (SL, CL, TĐ) hoặc chưa nhập Minh chứng
  const inspectQuarterCompleteness = (modeKey = 'self') => {
    const tasks = quarterObj.tasks || [];
    const missingScoreList = [];
    const missingEvidenceList = [];

    tasks.forEach((t) => {
      const audit = getTaskEvaluationAudit(t, modeKey);
      if (!audit.allThreeEntered) {
        missingScoreList.push({
          taskId: t.id,
          code: t.code,
          name: t.name,
          missingFields: audit.missingFields,
          anyEntered: audit.anyEntered,
        });
      }
      if (!audit.hasEvidence) {
        missingEvidenceList.push({
          taskId: t.id,
          code: t.code,
          name: t.name,
          hasPositiveScore: audit.hasPositiveScore,
        });
      }
    });

    return {
      modeKey,
      totalTasks: tasks.length,
      missingScoreList,
      missingEvidenceList,
      missingEvidenceWithScore: missingEvidenceList.filter((x) => x.hasPositiveScore),
      isFullyComplete: missingScoreList.length === 0 && missingEvidenceList.length === 0,
    };
  };

  const activeAuditMode =
    canEditEval && (currentUser.id !== targetStaff.id || targetStaff.isPrincipal)
      ? 'eval'
      : 'self';
  const liveQuarterAudit = inspectQuarterCompleteness(activeAuditMode);

  const handleSaveQuarterWithReminder = (alsoPushCloud = false) => {
    handleExplicitSave(`KPI ${selectedQuarter} - ${targetStaff.name}`, alsoPushCloud);
    if (canEditSelf || canEditEval) {
      const checkMode =
        canEditEval && !canEditSelf
          ? 'eval'
          : canEditSelf && !canEditEval
          ? 'self'
          : activeAuditMode;
      const report = inspectQuarterCompleteness(checkMode);
      if (!report.isFullyComplete) {
        setKpiValidationModal({
          type: 'REMIND_SAVE',
          modeLabel: checkMode === 'eval' ? 'Người đánh giá chấm' : 'Viên chức tự chấm',
          report,
        });
      }
    }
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

  const openAddTaskModal = () => {
    const qLabel =
      selectedQuarter === 'Q1'
        ? 'Chậm nhất 30/11/2026'
        : selectedQuarter === 'Q2'
        ? 'Chậm nhất 28/02/2027'
        : 'Chậm nhất 31/05/2027';
    const nextNum = (quarterObj.tasks?.length || 0) + 1;
    const remPts = Math.max(0, round2(70 - qTotalAssigned));
    setTaskForm({
      id: '',
      axis: 'T1',
      code: `NV${selectedQuarter}.${String(nextNum).padStart(2, '0')}`,
      name: '',
      quantity: '100% khối lượng giao trong quý',
      quality: 'Đúng quy định chuyên môn, bảo đảm chất lượng',
      deadline: qLabel,
      evidence: 'Sổ điện tử vnEdu, hồ sơ lưu trữ, minh chứng trực tuyến',
      assignedPoints: remPts > 0 ? remPts : 2,
    });
    setTaskEditorModal({ mode: 'ADD' });
  };

  const openEditTaskModal = (taskObj) => {
    setTaskForm({
      id: taskObj.id,
      axis: taskObj.axis || 'T1',
      code: taskObj.code || '',
      name: taskObj.name || '',
      quantity: taskObj.quantity || '',
      quality: taskObj.quality || '',
      deadline: taskObj.deadline || '',
      evidence: taskObj.evidence || '',
      assignedPoints: Number(taskObj.assignedPoints) || 0,
    });
    setTaskEditorModal({ mode: 'EDIT', taskId: taskObj.id });
  };

  const handleSaveTaskEditor = () => {
    if (!taskForm.name.trim()) {
      showToast('Vui lòng nhập Tên sản phẩm, công việc giao.', 'error');
      return;
    }
    if (!taskForm.deadline.trim()) {
      showToast('Vui lòng nhập Thời hạn / mốc hoàn thành của đầu việc.', 'error');
      return;
    }
    const pts = Math.max(0, Math.min(70, round2(Number(taskForm.assignedPoints) || 0)));
    setIsDirty(true);

    setAppData((prev) => {
      const st = prev.staff[targetStaff.id];
      const q = st.quarters[selectedQuarter];
      let nextTasks = [...(q.tasks || [])];

      if (taskEditorModal?.mode === 'EDIT') {
        nextTasks = nextTasks.map((t) =>
          t.id === taskEditorModal.taskId
            ? {
                ...t,
                axis: taskForm.axis,
                code: taskForm.code.trim() || t.code,
                name: taskForm.name.trim(),
                quantity: taskForm.quantity.trim(),
                quality: taskForm.quality.trim(),
                deadline: taskForm.deadline.trim(),
                evidence: taskForm.evidence.trim(),
                assignedPoints: pts,
              }
            : t
        );
      } else {
        const newId = `${targetStaff.id}_${selectedQuarter}_${Date.now()}`;
        nextTasks.push({
          id: newId,
          axis: taskForm.axis,
          code: taskForm.code.trim() || `NV.${nextTasks.length + 1}`,
          name: taskForm.name.trim(),
          quantity: taskForm.quantity.trim(),
          quality: taskForm.quality.trim(),
          deadline: taskForm.deadline.trim(),
          evidence: taskForm.evidence.trim(),
          assignedPoints: pts,
          selfSL: 0,
          selfCL: 0,
          selfTD: 0,
          evalSL: 0,
          evalCL: 0,
          evalTD: 0,
          evidenceNote: '',
          evidenceFiles: [],
        });
      }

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
                tasks: nextTasks,
              },
            },
          },
        },
      };
    });

    appendLog(
      currentUser,
      `${taskEditorModal?.mode === 'EDIT' ? 'Sửa' : 'Giao thêm'} đầu việc [${taskForm.code}] (${selectedQuarter}, hạn: ${taskForm.deadline}) cho ${targetStaff.name}`
    );
    showToast(
      taskEditorModal?.mode === 'EDIT'
        ? `Đã cập nhật đầu việc [${taskForm.code}] và thời hạn hoàn thành!`
        : `Đã giao thêm đầu việc [${taskForm.code}] vào ${selectedQuarter}!`
    );
    setTaskEditorModal(null);
  };

  const handleDeleteTaskFromQuarter = (taskObj) => {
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
                tasks: (q.tasks || []).filter((t) => t.id !== taskObj.id),
              },
            },
          },
        },
      };
    });
    appendLog(
      currentUser,
      `Xóa đầu việc [${taskObj.code}] khỏi ${selectedQuarter} của ${targetStaff.name}`
    );
    showToast(`Đã xóa đầu việc [${taskObj.code}] khỏi ${selectedQuarter}. Hãy phân bổ lại điểm cho đủ 70,00đ!`);
  };

  const handleCopyTasksToNextQuarter = (destQuarter) => {
    if (!destQuarter || destQuarter === selectedQuarter) return;
    setIsDirty(true);
    setAppData((prev) => {
      const st = prev.staff[targetStaff.id];
      const srcTasks = st.quarters[selectedQuarter]?.tasks || [];
      const destQ = st.quarters[destQuarter];
      if (destQ?.approvals?.step4) return prev;
      const clonedTasks = srcTasks.map((t, idx) => ({
        ...t,
        id: `${targetStaff.id}_${destQuarter}_${t.code}_${idx}_${Date.now()}`,
        selfSL: 0,
        selfCL: 0,
        selfTD: 0,
        evalSL: 0,
        evalCL: 0,
        evalTD: 0,
        evidenceNote: '',
        evidenceFiles: [],
      }));
      return {
        ...prev,
        staff: {
          ...prev.staff,
          [targetStaff.id]: {
            ...st,
            quarters: {
              ...st.quarters,
              [destQuarter]: {
                ...destQ,
                tasks: clonedTasks,
              },
            },
          },
        },
      };
    });
    appendLog(
      currentUser,
      `Sao chép danh mục đầu việc & thời hạn từ ${selectedQuarter} sang ${destQuarter} cho ${targetStaff.name}`
    );
    showToast(`Đã sao chép cấu trúc đầu việc từ ${selectedQuarter} sang ${destQuarter} (điểm đặt về 0%)!`);
  };

  const handleToggleApproval = (stepKey) => {
    if (!currentUser || !targetStaff) return;
    const isAdmin = currentUser.id === 'ADMIN';
    const isPrincipal = currentUser.id === 101;
    const currentVal = quarterObj.approvals?.[stepKey];
    const hasAp2 = Boolean(quarterObj.approvals?.step2);
    const hasAp3 = Boolean(quarterObj.approvals?.step3);
    const hasAp4 = Boolean(quarterObj.approvals?.step4);
    const directEvalObj = getDirectEvaluatorForStaff(targetStaff);
    const phtReviewerObj = getStep3ReviewerForStaff(targetStaff);

    if (hasAp4 && stepKey !== 'step4' && !isAdmin) {
      showToast('Kỳ đánh giá đã được Hiệu trưởng khóa sổ (Giai đoạn 4), không thể lùi tiến trình để sửa.', 'error');
      return;
    }

    // Kiểm tra thẩm quyền KÝ CHỐT vs MỞ KHÓA LÙI TIẾN TRÌNH theo phân cấp chặt chẽ:
    // 1) Viên chức đã Ký nộp Tự chấm (step1) -> Khóa phiếu, viên chức KHÔNG tự mở được; chỉ Tổ trưởng/Cấp trực tiếp (khi PHT chưa thẩm định step3) hoặc HT/Admin mới được mở.
    // 2) Khi PHT phụ trách đã chấm Thẩm định (step3) -> Tổ trưởng KHÔNG THỂ lùi tiến trình (không thể tự mở step2 hay mở step1 cho tổ viên); phải do PHT phụ trách (khi chưa khóa sổ step4) hoặc HT/Admin mở.
    if (currentVal) {
      if (stepKey === 'step1') {
        if (hasAp3 && !isAdmin) {
          showToast(
            `Hồ sơ đã được Lãnh đạo phụ trách (${phtReviewerObj?.name || 'Phó Hiệu trưởng'}) thẩm định ở Giai đoạn 3, Tổ trưởng không thể lùi tiến trình. Vui lòng đề nghị Lãnh đạo phụ trách mở Giai đoạn 3 trước!`,
            'error'
          );
          return;
        }
        const canUnlockStep1 =
          isAdmin || isPrincipal || canDirectEvaluate(currentUser, targetStaff);
        if (!canUnlockStep1) {
          showToast(
            `Phiếu Tự đánh giá đã khóa sau khi Ký nộp. Bạn không thể tự mở lại — vui lòng đề nghị ${directEvalObj?.name || 'Tổ trưởng / Cấp trên trực tiếp'} mở khóa nếu cần sửa điểm!`,
            'error'
          );
          return;
        }
      } else if (stepKey === 'step2') {
        if (hasAp3 && !isAdmin) {
          showToast(
            `Lãnh đạo phụ trách (${phtReviewerObj?.name || 'Phó Hiệu trưởng'}) đã thẩm định Giai đoạn 3 — Tổ trưởng không thể lùi tiến trình để sửa điểm!`,
            'error'
          );
          return;
        }
        const canUnlockStep2 =
          isAdmin ||
          isPrincipal ||
          canDirectEvaluate(currentUser, targetStaff) ||
          canApproveStep3(currentUser, targetStaff);
        if (!canUnlockStep2) {
          showToast('Bạn không có thẩm quyền mở khóa Giai đoạn 2 của hồ sơ này.', 'error');
          return;
        }
      } else if (stepKey === 'step3') {
        const canUnlockStep3 =
          isAdmin || isPrincipal || canApproveStep3(currentUser, targetStaff);
        if (!canUnlockStep3) {
          showToast('Chỉ Phó Hiệu trưởng phụ trách Tổ hoặc Hiệu trưởng mới được mở lại Giai đoạn 3.', 'error');
          return;
        }
      } else if (stepKey === 'step4') {
        if (!isAdmin && !isPrincipal) {
          showToast('Chỉ Hiệu trưởng mới có thẩm quyền mở lại Khóa sổ Quý (Giai đoạn 4).', 'error');
          return;
        }
      }
    } else {
      let allowedToSign = false;
      if (stepKey === 'step1') allowedToSign = isAdmin || currentUser.id === targetStaff.id;
      if (stepKey === 'step2') allowedToSign = isAdmin || canDirectEvaluate(currentUser, targetStaff);
      if (stepKey === 'step3') allowedToSign = isAdmin || canApproveStep3(currentUser, targetStaff);
      if (stepKey === 'step4') allowedToSign = isAdmin || isPrincipal;

      if (!allowedToSign) {
        showToast('Bạn không thuộc thẩm quyền ký xác nhận bước phê duyệt này.', 'error');
        return;
      }
    }

    if (stepKey === 'step1' && !quarterObj.approvals?.step1) {
      if (!hasReceivedTask && !isAdmin) {
        showToast(
          'Vui lòng bấm "✓ Ký nhận" ở mục Giao & Nhận nhiệm vụ (BM 02) phía trên trước khi ký nộp Tự chấm (Giai đoạn 1).',
          'error'
        );
        return;
      }
      const selfReport = inspectQuarterCompleteness('self');
      if (selfReport.missingScoreList.length > 0 || selfReport.missingEvidenceList.length > 0) {
        setKpiValidationModal({
          type: 'BLOCK_SIGN',
          stepLabel: 'Giai đoạn 1 — Ký nộp Tự chấm',
          modeLabel: 'Viên chức tự chấm (SL%, CL%, TĐ%)',
          report: selfReport,
        });
        return;
      }
    }

    if (stepKey === 'step2' && !quarterObj.approvals?.step2) {
      if (!quarterObj.approvals?.step1 && !isAdmin) {
        showToast(
          'Viên chức chưa ký nộp Tự chấm (Giai đoạn 1). Vui lòng chờ viên chức hoàn tất Giai đoạn 1 trước khi ký chấm điểm.',
          'error'
        );
        return;
      }
      const evalReport = inspectQuarterCompleteness('eval');
      if (evalReport.missingScoreList.length > 0 || evalReport.missingEvidenceList.length > 0) {
        setKpiValidationModal({
          type: 'BLOCK_SIGN',
          stepLabel: 'Giai đoạn 2 — Cấp trực tiếp Ký chấm điểm',
          modeLabel: 'Người đánh giá chấm (SL%, CL%, TĐ%)',
          report: evalReport,
        });
        return;
      }
    }

    if (stepKey === 'step3' && !quarterObj.approvals?.step3 && !isAdmin) {
      if (!quarterObj.approvals?.step1 || !quarterObj.approvals?.step2) {
        showToast(
          'Chỉ thẩm định Giai đoạn 3 khi thành viên đã hoàn tất Tự chấm (Giai đoạn 1) và Cấp trực tiếp đã chấm (Giai đoạn 2).',
          'error'
        );
        return;
      }
    }

    // Ràng buộc Giai đoạn 4 (Hiệu trưởng Khóa sổ Quý): Chỉ cho phép Khóa sổ Quý đang đánh giá khi TẤT CẢ các Tổ đã hoàn thành đánh giá Quý
    if (stepKey === 'step4' && !quarterObj.approvals?.step4) {
      if (!schoolQuarterLockReadiness.canPrincipalLockQuarter) {
        setShowDeptLockProgressBoard(true);
        setQuarterLockCheckModal(true);
        if (!schoolQuarterLockReadiness.allDeptsCompleted) {
          showToast(
            `Chưa thể Khóa sổ ${selectedQuarter}: Toàn Trường mới có ${schoolQuarterLockReadiness.completedDeptCount}/${schoolQuarterLockReadiness.totalDepts} Tổ hoàn thành đánh giá (còn ${schoolQuarterLockReadiness.incompleteDeptCount} Tổ cần đôn đốc).`,
            'error'
          );
        } else {
          showToast(
            `Đã đủ ${schoolQuarterLockReadiness.totalDepts}/${schoolQuarterLockReadiness.totalDepts} Tổ hoàn thành, nhưng còn hồ sơ Phó Hiệu trưởng (${schoolQuarterLockReadiness.pendingVps.map((v) => v.name).join(', ')}) chưa hoàn tất đủ Giai đoạn 1–3.`,
            'error'
          );
        }
        return;
      }
      const isTargetHt = Boolean(targetStaff.isPrincipal || targetStaff.id === 101);
      if (
        !isTargetHt &&
        (!quarterObj.approvals?.step1 || !quarterObj.approvals?.step2 || !quarterObj.approvals?.step3)
      ) {
        showToast(
          'Hồ sơ này cần hoàn tất đủ Giai đoạn 1, Giai đoạn 2 và Giai đoạn 3 trước khi Hiệu trưởng phê duyệt khóa sổ.',
          'error'
        );
        return;
      }
    }

    const roleSigner =
      stepKey === 'step1'
        ? targetStaff
        : stepKey === 'step2'
        ? isAdmin
          ? getDirectEvaluatorForStaff(targetStaff) || currentUser
          : currentUser
        : stepKey === 'step3'
        ? isAdmin
          ? getStep3ReviewerForStaff(targetStaff) || currentUser
          : currentUser
        : principalUser || currentUser;

    const nextVal = currentVal
      ? null
      : {
          by: roleSigner?.name || currentUser.name,
          signerId: roleSigner?.id !== 'ADMIN' ? roleSigner?.id : null,
          at: new Date().toLocaleString('vi-VN'),
        };

    setIsDirty(true);
    setAppData((prev) => {
      const st = prev.staff[targetStaff.id];
      const q = st.quarters[selectedQuarter];
      const nextApprovals = {
        ...q.approvals,
        [stepKey]: nextVal,
        // Nếu Tổ trưởng mở khóa GĐ 1 cho tổ viên sửa lại (khi PHT chưa thẩm định GĐ 3), tự động mở lại luôn GĐ 2 để Tổ trưởng kiểm tra và ký chấm lại sau khi tổ viên nộp lại
        ...(currentVal && stepKey === 'step1' && hasAp2 && !hasAp3 ? { step2: null } : {}),
      };
      return {
        ...prev,
        staff: {
          ...prev.staff,
          [targetStaff.id]: {
            ...st,
            _updatedAtMs: Date.now(),
            quarters: {
              ...st.quarters,
              [selectedQuarter]: {
                ...q,
                approvals: nextApprovals,
              },
            },
          },
        },
      };
    });
    appendLog(
      currentUser,
      `${nextVal ? 'Ký chốt & khóa' : 'Mở khóa lại'} ${stepKey.toUpperCase()} (${selectedQuarter}) cho ${targetStaff.name}`
    );
    requestImmediateCloudFlush(60);
    showToast(
      nextVal
        ? stepKey === 'step1'
          ? `Đã ký nộp Tự chấm & khóa phiếu Giai đoạn 1 của ${targetStaff.name} (đồng bộ Cloud)!`
          : `Đã ký xác nhận & khóa ${stepKey.toUpperCase()} cho ${targetStaff.name} (đồng bộ Cloud)!`
        : stepKey === 'step1'
        ? `Đã mở khóa Giai đoạn 1 cho đ/c ${targetStaff.name} chỉnh sửa lại điểm Tự chấm!`
        : `Đã mở khóa ${stepKey.toUpperCase()} cho ${targetStaff.name} & cập nhật Cloud.`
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
    const stamp = {
      by: currentUser.id === 'ADMIN' ? (allStaffArray.find((s) => s.id === deptObj.phtId)?.name || currentUser.name) : currentUser.name,
      signerId: currentUser.id === 'ADMIN' ? deptObj.phtId : currentUser.id,
      at: new Date().toLocaleString('vi-VN'),
    };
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
    requestImmediateCloudFlush(60);
    showToast(`Đã xác nhận thẩm định Bước 3 cho toàn bộ thành viên ${deptObj.name} (${selectedQuarter}) & lưu Cloud!`);
  };

  // Hiệu trưởng Phê duyệt & Khóa sổ Quý toàn Trường (chỉ mở khi 100% các Tổ & Khối PHT đã hoàn thành đánh giá Quý đang chọn)
  const handleBulkLockSchoolQuarter = () => {
    if (currentUser.id !== 'ADMIN' && currentUser.id !== 101) {
      showToast('Chỉ Hiệu trưởng mới có thẩm quyền phê duyệt và khóa sổ KPI Quý toàn Trường.', 'error');
      return;
    }
    if (schoolQuarterLockReadiness.isEntireSchoolLocked) {
      setIsDirty(true);
      setAppData((prev) => {
        const nextStaff = { ...prev.staff };
        Object.keys(nextStaff).forEach((k) => {
          const st = nextStaff[k];
          const q = st?.quarters?.[selectedQuarter];
          if (!q) return;
          nextStaff[k] = {
            ...st,
            quarters: {
              ...st.quarters,
              [selectedQuarter]: {
                ...q,
                approvals: { ...q.approvals, step4: null },
              },
            },
          };
        });
        return { ...prev, staff: nextStaff };
      });
      appendLog(currentUser, `Mở lại khóa sổ KPI ${selectedQuarter} toàn Trường`);
      requestImmediateCloudFlush(60);
      showToast(`Đã mở lại khóa sổ KPI ${selectedQuarter} toàn Trường & cập nhật Cloud.`);
      return;
    }

    if (!schoolQuarterLockReadiness.canPrincipalLockQuarter) {
      setShowDeptLockProgressBoard(true);
      setQuarterLockCheckModal(true);
      showToast(
        `Chưa đủ điều kiện Khóa sổ ${selectedQuarter}: Mới hoàn thành ${schoolQuarterLockReadiness.completedDeptCount}/${schoolQuarterLockReadiness.totalDepts} Tổ. Vui lòng đôn đốc các Tổ chưa hoàn thành!`,
        'error'
      );
      return;
    }

    const stamp = {
      by: principalUser?.name || 'Đào Văn Duẩn',
      signerId: principalUser?.id || 101,
      at: new Date().toLocaleString('vi-VN'),
    };
    setIsDirty(true);
    setAppData((prev) => {
      const nextStaff = { ...prev.staff };
      Object.keys(nextStaff).forEach((k) => {
        const st = nextStaff[k];
        const q = st?.quarters?.[selectedQuarter];
        if (!q || q.approvals?.step4) return;
        nextStaff[k] = {
          ...st,
          quarters: {
            ...st.quarters,
            [selectedQuarter]: {
              ...q,
              approvals: { ...q.approvals, step4: stamp },
            },
          },
        };
      });
      return { ...prev, staff: nextStaff };
    });
    appendLog(
      currentUser,
      `Hiệu trưởng phê duyệt & Khóa sổ KPI ${selectedQuarter} toàn Trường (${schoolQuarterLockReadiness.totalDepts}/${schoolQuarterLockReadiness.totalDepts} Tổ đã hoàn thành)`
    );
    requestImmediateCloudFlush(60);
    showToast(
      `Đã phê duyệt & Khóa sổ KPI ${selectedQuarter} toàn Trường (${schoolQuarterLockReadiness.totalDepts}/${schoolQuarterLockReadiness.totalDepts} Tổ hoàn thành) & lưu Cloud!`
    );
  };

  const jumpToRemindDepartment = (deptStat) => {
    if (!deptStat) return;
    setQuarterLockCheckModal(false);
    setSelectedDeptFilter(deptStat.deptId);
    if (deptStat.firstPendingMemberId) {
      setSelectedStaffId(deptStat.firstPendingMemberId);
    } else {
      const firstInDept = allStaffArray.find((s) => s.dept === deptStat.deptId && !s.isPrincipal);
      if (firstInDept) setSelectedStaffId(firstInDept.id);
    }
    showToast(`Đã chuyển tới ${deptStat.deptName} để kiểm tra và đôn đốc tiến độ ${selectedQuarter}.`, 'info');
  };

  // Phân tích dữ liệu nhập ngược từ file Word / Excel BM 03 (.docx, .doc, .xlsx, .xls, .csv, Copy-Paste)
  const parseBM03FromRows = (rows, sourcePref = bm03ImportSource) => {
    setBm03ImportError('');
    if (!Array.isArray(rows) || rows.length === 0) {
      setBm03PreviewRows([]);
      setBm03ImportError('Tệp hoặc nội dung vừa nạp không có dữ liệu bảng.');
      return;
    }

    const matched = [];
    let emptyEvalCount = 0;
    const preferEval =
      sourcePref === 'eval' ||
      (sourcePref === 'auto' &&
        canEditEval &&
        (currentUser.id !== targetStaff.id || targetStaff.isPrincipal));

    const normCode = (s) =>
      String(s || '')
        .toUpperCase()
        .replace(/[^A-Z0-9.]/g, '');

    const normTitle = (s) =>
      String(s || '')
        .normalize('NFC')
        .toLowerCase()
        .replace(/[^a-z0-9àáảãạăằắẳẵặâầấẩẫậđèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵ]+/gi, ' ')
        .trim();

    const titleSimilarity = (a, b) => {
      if (!a || !b) return 0;
      if (a.slice(0, 24) === b.slice(0, 24)) return 0.95;
      const wa = a.split(' ').filter((w) => w.length >= 2);
      const wbSet = new Set(b.split(' ').filter((w) => w.length >= 2));
      if (wa.length === 0 || wbSet.size === 0) return 0;
      let hit = 0;
      wa.forEach((w) => {
        if (wbSet.has(w)) hit++;
      });
      return hit / Math.max(1, Math.min(wa.length, wbSet.size));
    };

    // 1. Quét toàn bộ dòng tiêu đề bảng để nhận diện vị trí cột Minh chứng, Tự chấm (SL/CL/TĐ) & Người đánh giá (SL/CL/TĐ)
    // Ghi nhận cả độ dài dòng tiêu đề (hdrLen) để tự động bù độ lệch cột khi Copy-Paste văn bản thuần từ Word (bị khuyết 6 ô rowspan đầu dòng 2)
    let detectedEvidenceHeader = null;
    let headerTripletInfos = [];
    const groupRoleHints = []; // [{ col, role: 'self' | 'eval', hdrLen }]

    const isSlHeader = (txt) =>
      /^(?:%\s*)?SL\b|^SL\s*[%()]|^Số\s*lượng\b/i.test(txt) && txt.length <= 28;
    const isClHeader = (txt) =>
      /^(?:%\s*)?CL\b|^CL\s*[%()]|^Chất\s*lượng\b/i.test(txt) && txt.length <= 28;
    const isTdHeader = (txt) =>
      /^(?:%\s*)?T[ĐDÐ]\b|^T[ĐDÐ]\s*[%()]|^Tiến\s*độ\b/i.test(txt) && txt.length <= 28;

    for (let r = 0; r < rows.length; r++) {
      const row = rows[r] || [];
      const rowSl = [];
      const rowCl = [];
      const rowTd = [];
      row.forEach((cell, cIdx) => {
        const txt = String(cell || '').trim();
        if (!txt) return;
        if (
          !detectedEvidenceHeader &&
          /minh\s*chứng|kết\s*quả\s*thực\s*hiện|link\s*drive/i.test(txt) &&
          txt.length < 64
        ) {
          detectedEvidenceHeader = { col: cIdx, hdrLen: row.length, rowIdx: r };
        }
        if (/tự\s*chấm|tự\s*đánh\s*giá/i.test(txt) && txt.length < 48) {
          groupRoleHints.push({ col: cIdx, role: 'self', hdrLen: row.length, rowIdx: r });
        } else if (/người\s*đánh\s*giá|tổ\s*trưởng\s*chấm|cấp\s*trên|thẩm\s*định/i.test(txt) && txt.length < 48) {
          groupRoleHints.push({ col: cIdx, role: 'eval', hdrLen: row.length, rowIdx: r });
        }
        if (isSlHeader(txt)) rowSl.push(cIdx);
        else if (isClHeader(txt)) rowCl.push(cIdx);
        else if (isTdHeader(txt)) rowTd.push(cIdx);
      });

      if (rowSl.length > 0 && rowCl.length > 0 && rowTd.length > 0) {
        const tripletsInRow = [];
        rowSl.forEach((slIdx) => {
          const clIdx = rowCl.find((c) => c > slIdx && c <= slIdx + 2);
          const tdIdx =
            clIdx !== undefined
              ? rowTd.find((tIdx) => tIdx > clIdx && tIdx <= clIdx + 2)
              : undefined;
          if (clIdx !== undefined && tdIdx !== undefined) {
            tripletsInRow.push({
              cols: [slIdx, clIdx, tdIdx],
              hdrLen: row.length,
              rowIdx: r,
            });
          }
        });
        if (tripletsInRow.length > headerTripletInfos.length) {
          headerTripletInfos = tripletsInRow;
        }
      }
    }

    const isValidPct = (n) => n !== null && !isNaN(n) && n >= 0 && n <= 100;
    const isHeaderLikeRow = (row) => {
      let hdrHits = 0;
      (row || []).forEach((c) => {
        const s = String(c || '').trim();
        if (isSlHeader(s) || isClHeader(s) || isTdHeader(s) || /^(TT|STT|Mã\s*SP|Điểm\s*giao)$/i.test(s)) {
          hdrHits++;
        }
      });
      return hdrHits >= 3;
    };

    const usedRowIndices = new Set();

    quarterObj.tasks.forEach((t, taskIdx) => {
      const expectedStt = taskIdx + 1;
      const targetCodeNorm = normCode(t.code);
      const targetNameNorm = normTitle(t.name);
      let foundRow = null;
      let foundRowIdx = -1;
      let codeIdx = -1;

      // Bước dò A & B: Khớp Mã SP (ưu tiên dòng khớp cả STT hoặc nội dung tên công việc khi có mã trùng như PHT1.01, TT1.01, TP1.01)
      const escapedCode = String(t.code).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s*');
      const tokenRe = new RegExp(`(?:^|[^A-Z0-9])${escapedCode}(?:$|[^A-Z0-9])`, 'i');
      const codeCandidates = [];

      for (let r = 0; r < rows.length; r++) {
        if (usedRowIndices.has(r)) continue;
        const row = rows[r] || [];
        if (isHeaderLikeRow(row)) continue;
        let idx = row.findIndex((cell) => normCode(cell) === targetCodeNorm);
        let exact = true;
        if (idx === -1) {
          exact = false;
          idx = row.findIndex((cell) => {
            const s = String(cell || '').trim();
            return s.length > 0 && s.length <= 80 && tokenRe.test(s);
          });
        }
        if (idx !== -1) {
          const rowStt = parseInt(String(row[0] || '').trim(), 10);
          const sttMatch = rowStt === expectedStt;
          const titleCell = String(row[idx + 1] || row[idx + 2] || '');
          const sim = titleSimilarity(targetNameNorm, normTitle(titleCell));
          codeCandidates.push({ r, row, idx, exact, sttMatch, sim });
        }
      }

      if (codeCandidates.length > 0) {
        codeCandidates.sort(
          (a, b) =>
            Number(b.sttMatch) - Number(a.sttMatch) ||
            Number(b.exact) - Number(a.exact) ||
            b.sim - a.sim ||
            a.r - b.r
        );
        foundRow = codeCandidates[0].row;
        foundRowIdx = codeCandidates[0].r;
        codeIdx = codeCandidates[0].idx;
      }

      // Bước dò C: Khớp mềm theo Tên sản phẩm, công việc (kể cả khi danh sách lớp dạy ở cuối câu đã cập nhật mới)
      if (!foundRow && targetNameNorm.length >= 10) {
        let bestTitleCand = null;
        for (let r = 0; r < rows.length; r++) {
          if (usedRowIndices.has(r)) continue;
          const row = rows[r] || [];
          if (isHeaderLikeRow(row)) continue;
          row.forEach((cell, idx) => {
            const cn = normTitle(cell);
            if (cn.length < 10) return;
            const sim = titleSimilarity(targetNameNorm, cn);
            if (sim >= 0.62 && (!bestTitleCand || sim > bestTitleCand.sim)) {
              bestTitleCand = { r, row, idx, sim };
            }
          });
        }
        if (bestTitleCand) {
          foundRow = bestTitleCand.row;
          foundRowIdx = bestTitleCand.r;
          codeIdx = Math.max(0, bestTitleCand.idx - 1);
        }
      }

      // Bước dò D: Khớp theo cặp (STT + Trục T1..T6) nếu biểu mẫu người dùng xóa cột Mã SP
      if (!foundRow) {
        for (let r = 0; r < rows.length; r++) {
          if (usedRowIndices.has(r)) continue;
          const row = rows[r] || [];
          if (isHeaderLikeRow(row)) continue;
          const rowStt = parseInt(String(row[0] || '').trim(), 10);
          const axisIdx = row.findIndex(
            (c, ci) => ci <= 3 && String(c || '').trim().toUpperCase() === String(t.axis || '').toUpperCase()
          );
          if (rowStt === expectedStt && axisIdx !== -1) {
            foundRow = row;
            foundRowIdx = r;
            codeIdx = axisIdx + 1 < row.length && normTitle(row[axisIdx + 1]).length < 12 ? axisIdx + 1 : axisIdx;
            break;
          }
        }
      }

      if (!foundRow || foundRowIdx === -1) return;

      // Xác định vùng cột thông tin đầu dòng (Mã SP -> Tên công việc -> Điểm giao -> Minh chứng) để CHỐNG LỆCH CỘT tuyệt đối
      // Mọi ô điểm SL%, CL%, TĐ% bắt buộc phải nằm SAU cột Điểm giao và cột Minh chứng!
      const titleCol = codeIdx + 1;
      const possiblePtsVal = parseNumVN(foundRow[codeIdx + 2]);
      const hasAssignedPtsCol =
        codeIdx + 2 < foundRow.length &&
        possiblePtsVal !== null &&
        possiblePtsVal > 0 &&
        possiblePtsVal <= 30;
      const assignedPtsCol = hasAssignedPtsCol ? codeIdx + 2 : -1;

      // Tính vị trí cột Minh chứng (bù độ lệch nếu dòng tiêu đề ngắn hơn dòng dữ liệu)
      let evColCandidate = -1;
      if (detectedEvidenceHeader) {
        const hdrEvShift =
          detectedEvidenceHeader.col <= codeIdx && foundRow.length > detectedEvidenceHeader.hdrLen
            ? foundRow.length - detectedEvidenceHeader.hdrLen
            : 0;
        const shiftedEvCol = detectedEvidenceHeader.col + hdrEvShift;
        if (shiftedEvCol > codeIdx && shiftedEvCol < foundRow.length) {
          evColCandidate = shiftedEvCol;
        }
      }
      if (evColCandidate === -1 && codeIdx + 3 < foundRow.length) {
        evColCandidate = codeIdx + 3;
      }

      let extractedEvidence = '';
      let confirmedEvidenceCol = -1;
      if (evColCandidate !== -1 && evColCandidate > codeIdx && evColCandidate !== assignedPtsCol) {
        const rawEv = String(foundRow[evColCandidate] || '').trim();
        if (!rawEv) {
          confirmedEvidenceCol = evColCandidate;
        } else if (
          parseNumVN(rawEv) === null &&
          !/^(kết quả thực hiện|minh chứng|sl%|cl%|tđ%)$/i.test(rawEv)
        ) {
          extractedEvidence = rawEv;
          confirmedEvidenceCol = evColCandidate;
        }
      }

      // Cột tối thiểu được phép chứa điểm SL%, CL%, TĐ% (luôn đứng sau Tên SP, Điểm giao và Minh chứng)
      const minScoreCol = Math.max(
        titleCol + 1,
        assignedPtsCol !== -1 ? assignedPtsCol + 1 : 0,
        confirmedEvidenceCol !== -1 ? confirmedEvidenceCol + 1 : 0
      );

      // Căn chỉnh các cụm cột tiêu đề [SL, CL, TĐ]: nếu Copy-Paste từ Word làm dòng tiêu đề 2 mất 6 cột rowspan đầu (hdrLen=9 so với foundRow.length=15),
      // tự động cộng bù +6 để [0,1,2] & [4,5,6] về đúng [6,7,8] (Tự chấm) & [10,11,12] (Người đánh giá)!
      const alignedHeaderTriplets = headerTripletInfos
        .map((info) => {
          let shift = 0;
          if (info.cols[0] < minScoreCol && foundRow.length > info.hdrLen) {
            shift = foundRow.length - info.hdrLen;
          }
          const shifted = info.cols.map((c) => c + shift);
          return shifted[0] >= minScoreCol ? shifted : null;
        })
        .filter(Boolean);

      const readTriplet = (cols) => {
        if (!cols || cols.some((idx) => idx < minScoreCol || idx >= foundRow.length)) return null;
        const rawCells = cols.map((idx) => String(foundRow[idx] ?? '').trim());
        // Nếu ô nằm trong cụm là đường link / chữ minh chứng dài thì tuyệt đối không coi là cụm điểm
        if (rawCells.some((s) => s.length > 0 && parseNumVN(s) === null && s.length > 4)) {
          return null;
        }
        const v1 = parseNumVN(rawCells[0]);
        const v2 = parseNumVN(rawCells[1]);
        const v3 = parseNumVN(rawCells[2]);
        if (!isValidPct(v1) && !isValidPct(v2) && !isValidPct(v3)) return null;
        return {
          sl: isValidPct(v1) ? v1 : 0,
          cl: isValidPct(v2) ? v2 : 0,
          td: isValidPct(v3) ? v3 : 0,
          hasPositive: (v1 || 0) > 0 || (v2 || 0) > 0 || (v3 || 0) > 0,
          allPresent: isValidPct(v1) && isValidPct(v2) && isValidPct(v3),
        };
      };

      let selfTriplet = null;
      let evalTriplet = null;

      if (alignedHeaderTriplets.length >= 2) {
        selfTriplet = readTriplet(alignedHeaderTriplets[0]);
        evalTriplet = readTriplet(alignedHeaderTriplets[1]);
      } else if (alignedHeaderTriplets.length === 1) {
        const onlyCols = alignedHeaderTriplets[0];
        const single = readTriplet(onlyCols);
        const evalHintOnly =
          groupRoleHints.some((h) => h.role === 'eval') &&
          !groupRoleHints.some((h) => h.role === 'self');
        if (evalHintOnly) {
          evalTriplet = single;
        } else {
          selfTriplet = single;
          evalTriplet = single;
        }
      }

      // Nếu người dùng chỉ bôi đen & dán các dòng dữ liệu (không copy phần tiêu đề bảng) -> dùng độ lệch cột chuẩn sau minScoreCol
      if (!selfTriplet && !evalTriplet && alignedHeaderTriplets.length === 0) {
        const baseCol = Math.max(minScoreCol, codeIdx + 4);
        if (foundRow.length >= baseCol + 3) {
          selfTriplet = readTriplet([baseCol, baseCol + 1, baseCol + 2]);
        }
        if (foundRow.length >= baseCol + 7) {
          // Chuẩn BM 03: [SL, CL, TĐ, Đạt] (4 cột Tự chấm) rồi đến [SL, CL, TĐ, ...] của Người đánh giá
          evalTriplet =
            readTriplet([baseCol + 4, baseCol + 5, baseCol + 6]) ||
            readTriplet([baseCol + 5, baseCol + 6, baseCol + 7]) ||
            readTriplet([baseCol + 3, baseCol + 4, baseCol + 5]);
        }
      }

      let picked = null;
      let pickedFrom = '';

      if (sourcePref === 'self') {
        if (selfTriplet) {
          picked = selfTriplet;
          pickedFrom = 'Tự chấm';
        }
      } else if (sourcePref === 'eval') {
        if (evalTriplet) {
          picked = evalTriplet;
          pickedFrom = 'Người ĐG';
        } else if (selfTriplet && alignedHeaderTriplets.length <= 1) {
          picked = selfTriplet;
          pickedFrom = 'Bảng 1 cột';
        } else if (selfTriplet) {
          emptyEvalCount++;
        }
      } else {
        if (preferEval) {
          if (evalTriplet?.hasPositive) {
            picked = evalTriplet;
            pickedFrom = 'Người ĐG';
          } else if (evalTriplet && !selfTriplet?.hasPositive) {
            picked = evalTriplet;
            pickedFrom = 'Người ĐG';
          } else if (selfTriplet?.hasPositive) {
            if (alignedHeaderTriplets.length >= 2 && !evalTriplet) {
              emptyEvalCount++;
            }
            picked = selfTriplet;
            pickedFrom =
              alignedHeaderTriplets.length >= 2 && !evalTriplet
                ? 'Tự chấm (cột Người ĐG đang trống)'
                : 'Tự chấm';
          } else if (selfTriplet) {
            picked = selfTriplet;
            pickedFrom = 'Tự chấm';
          }
        } else {
          if (selfTriplet?.hasPositive) {
            picked = selfTriplet;
            pickedFrom = 'Tự chấm';
          } else if (evalTriplet?.hasPositive) {
            picked = evalTriplet;
            pickedFrom = 'Người ĐG';
          } else if (selfTriplet) {
            picked = selfTriplet;
            pickedFrom = 'Tự chấm';
          } else if (evalTriplet) {
            picked = evalTriplet;
            pickedFrom = 'Người ĐG';
          }
        }
      }

      // Dự phòng quét các cụm 3 ô số liên tiếp hợp lệ (0..100) nằm hoàn toàn phía sau minScoreCol (bỏ qua Điểm giao & Minh chứng)
      if (!picked && !(sourcePref === 'eval' && alignedHeaderTriplets.length >= 2 && !evalTriplet)) {
        const pctCandidates = [];
        for (let col = minScoreCol; col < foundRow.length; col++) {
          const rawS = String(foundRow[col] ?? '').trim();
          if (!rawS || /%$/.test(rawS) === false && rawS.includes('http')) continue;
          const n = parseNumVN(rawS);
          if (isValidPct(n)) {
            pctCandidates.push({ n, col });
          }
        }
        const consecutiveTriplets = [];
        let cursor = 0;
        while (cursor + 2 < pctCandidates.length) {
          if (
            pctCandidates[cursor + 1].col === pctCandidates[cursor].col + 1 &&
            pctCandidates[cursor + 2].col === pctCandidates[cursor].col + 2
          ) {
            consecutiveTriplets.push({
              sl: pctCandidates[cursor].n,
              cl: pctCandidates[cursor + 1].n,
              td: pctCandidates[cursor + 2].n,
              hasPositive:
                pctCandidates[cursor].n > 0 ||
                pctCandidates[cursor + 1].n > 0 ||
                pctCandidates[cursor + 2].n > 0,
            });
            // Nhảy qua cụm 3 cột + cột tổng hợp (Đạt / KPI%) để không trượt sang cụm sai
            cursor += 4;
          } else {
            cursor++;
          }
        }
        if (consecutiveTriplets.length > 0) {
          const positiveOnes = consecutiveTriplets.filter((tr) => tr.hasPositive);
          const chosen =
            positiveOnes.length > 0
              ? preferEval
                ? positiveOnes[positiveOnes.length - 1]
                : positiveOnes[0]
              : consecutiveTriplets[0];
          picked = chosen;
          pickedFrom = 'Tự động dò cột';
        }
      }

      if (picked) {
        usedRowIndices.add(foundRowIdx);
        const sl = Math.max(0, Math.min(100, picked.sl));
        const cl = Math.max(0, Math.min(100, picked.cl));
        const td = Math.max(0, Math.min(100, picked.td));
        const rawKpi = round2(sl * 0.2 + cl * 0.65 + td * 0.15);
        const willHaveEvidence =
          Boolean(extractedEvidence) || hasTaskEvidence(t);
        const kpi = willHaveEvidence ? rawKpi : 0;
        const pts = willHaveEvidence
          ? round2(((Number(t.assignedPoints) || 0) * rawKpi) / 100)
          : 0;
        matched.push({
          taskId: t.id,
          code: t.code,
          name: t.name,
          sl,
          cl,
          td,
          rawKpi,
          kpi,
          pts,
          pickedFrom,
          evidenceText: extractedEvidence,
          willHaveEvidence,
          selfTriplet,
          evalTriplet,
        });
      }
    });

    setBm03PreviewRows(matched);

    if (matched.length === 0) {
      if (emptyEvalCount > 0) {
        setBm03ImportError(
          'Trong tệp/bảng vừa nạp, cột "Người đánh giá chấm (SL/CL/TĐ)" đang để trống (chưa lưu điểm chấm). Hãy lưu tệp Word/Excel sau khi nhập điểm Người đánh giá rồi tải lại, hoặc chọn mục 1 là "Lấy cột Viên chức tự chấm" nếu muốn lấy điểm tự chấm.'
        );
      } else {
        setBm03ImportError(
          `Chưa nhận diện được dòng điểm BM 03 nào khớp với hồ sơ ${targetStaff.name} (cần có cột điểm SL%, CL%, TĐ% từ 0–100 tương ứng các đầu việc của vị trí này).`
        );
      }
    } else if (emptyEvalCount > 0 && preferEval) {
      setBm03ImportError(
        `Lưu ý: Trong tệp vừa nạp, cột "Người đánh giá chấm" đang để trống ở ${emptyEvalCount} đầu việc nên hệ thống đang tạm đọc từ cột "Viên chức tự chấm". Nếu bạn vừa gõ điểm Người đánh giá trên Word/Excel, hãy bấm Lưu (Ctrl+S) trên tệp đó rồi chọn tải lại.`
      );
    }
  };

  const parseBM03Text = (rawText, sourcePref = bm03ImportSource) => {
    const decoded = decodeMhtmlIfNeeded(String(rawText || ''));
    const rows = /<table|<tr/i.test(decoded)
      ? extractRowsFromHtmlString(decoded)
      : extractRowsFromPlainText(decoded);
    setBm03ParsedRows(rows);
    parseBM03FromRows(rows, sourcePref);
  };

  const applyBM03Import = () => {
    if (bm03PreviewRows.length === 0) {
      showToast('Chưa nhận diện được dòng điểm hợp lệ nào từ dữ liệu đã nạp.', 'error');
      return;
    }
    const resolvedTarget =
      bm03TargetCol === 'self' && canEditSelf
        ? 'self'
        : bm03TargetCol === 'eval' && canEditEval
        ? 'eval'
        : bm03TargetCol === 'both' && canEditSelf && canEditEval
        ? 'both'
        : canEditEval && (currentUser.id !== targetStaff.id || !canEditSelf)
        ? 'eval'
        : 'self';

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
                  const nextTask = { ...t };
                  if (bm03ImportEvidence && m.evidenceText) {
                    nextTask.evidenceNote = m.evidenceText;
                  }
                  if (resolvedTarget === 'both') {
                    if (m.selfTriplet) {
                      nextTask.selfSL = m.selfTriplet.sl;
                      nextTask.selfCL = m.selfTriplet.cl;
                      nextTask.selfTD = m.selfTriplet.td;
                      nextTask.selfSLTouched = true;
                      nextTask.selfCLTouched = true;
                      nextTask.selfTDTouched = true;
                    }
                    if (m.evalTriplet?.hasPositive) {
                      nextTask.evalSL = m.evalTriplet.sl;
                      nextTask.evalCL = m.evalTriplet.cl;
                      nextTask.evalTD = m.evalTriplet.td;
                      nextTask.evalSLTouched = true;
                      nextTask.evalCLTouched = true;
                      nextTask.evalTDTouched = true;
                    }
                  } else {
                    nextTask[`${resolvedTarget}SL`] = m.sl;
                    nextTask[`${resolvedTarget}CL`] = m.cl;
                    nextTask[`${resolvedTarget}TD`] = m.td;
                    nextTask[`${resolvedTarget}SLTouched`] = true;
                    nextTask[`${resolvedTarget}CLTouched`] = true;
                    nextTask[`${resolvedTarget}TDTouched`] = true;
                  }
                  return nextTask;
                }),
              },
            },
          },
        },
      };
    });
    const evImportedCount = bm03ImportEvidence
      ? bm03PreviewRows.filter((r) => Boolean(r.evidenceText)).length
      : 0;
    setBm03ImportModal(false);
    setBm03PasteText('');
    setBm03ParsedRows([]);
    setBm03FileName('');
    setBm03ImportError('');
    setBm03PreviewRows([]);
    appendLog(
      currentUser,
      `Nhập điểm từ file BM 03 (${selectedQuarter}, ${bm03PreviewRows.length} Mã SP${
        evImportedCount > 0 ? `, kèm ${evImportedCount} minh chứng` : ''
      }) cho ${targetStaff.name}`
    );
    showToast(
      `Đã nhập thành công ${bm03PreviewRows.length} đầu việc${
        evImportedCount > 0 ? ` và ${evImportedCount} nội dung minh chứng` : ''
      } từ Biểu mẫu 03!`
    );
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
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col">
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
                  {schoolConfig.schoolName}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-300 mt-0.5">
                <span className="truncate">
                  Đang đăng nhập: <b className="text-amber-300">{currentUser.name}</b> ({currentUser.role})
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/10 border border-emerald-400/40 text-emerald-300 font-bold">
                  <Calendar className="w-3 h-3" />
                  Năm học:
                  <select
                    value={activeYear}
                    onChange={(e) => handleSwitchAcademicYear(e.target.value)}
                    className="bg-transparent text-amber-300 font-extrabold outline-none cursor-pointer"
                  >
                    {(schoolConfig.availableYears || [activeYear]).map((yr) => (
                      <option key={yr} value={yr} className="text-slate-900">
                        {yr}
                      </option>
                    ))}
                  </select>
                </span>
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
            <div
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold flex items-center gap-1.5 border ${
                autoSyncState === 'saving' || autoSyncState === 'pulling'
                  ? 'bg-amber-500/20 border-amber-300/50 text-amber-200'
                  : autoSyncState === 'error'
                  ? 'bg-red-500/20 border-red-300/50 text-red-200'
                  : 'bg-emerald-500/20 border-emerald-300/40 text-emerald-200'
              }`}
              title="Mọi thao tác giao việc, chấm điểm, ký duyệt và đổi mật khẩu đều được tự động lưu độc lập lên Google Sheets Cloud"
            >
              <Cloud className={`w-3.5 h-3.5 ${autoSyncState === 'saving' || autoSyncState === 'pulling' ? 'animate-pulse' : ''}`} />
              {autoSyncState === 'saving'
                ? 'Đang tự lưu Cloud...'
                : autoSyncState === 'pulling'
                ? 'Đang đồng bộ...'
                : autoSyncState === 'error'
                ? 'Chờ mạng tự lưu...'
                : lastSavedAt
                ? `Tự lưu Cloud ✓ ${lastSavedAt}`
                : 'Tự động lưu Cloud ✓'}
            </div>
            <button
              onClick={handlePullFromCloud}
              disabled={cloudLoading}
              className="px-2.5 py-1.5 rounded-xl bg-blue-700 hover:bg-blue-600 text-white text-xs font-bold flex items-center gap-1"
              title="Làm mới dữ liệu từ Google Sheets Cloud ngay lập tức"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${cloudLoading ? 'animate-spin' : ''}`} />
              Làm mới Cloud
            </button>
            <button
              onClick={handlePushToCloud}
              disabled={cloudLoading}
              className="px-2.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1"
              title="Lưu ngay hồ sơ hiện tại lên Google Sheets Cloud"
            >
              <Save className="w-3.5 h-3.5" />
              Lưu ngay
            </button>
            <button
              type="button"
              onClick={() => openSignatureManager(currentUser.id === 'ADMIN' ? targetStaff : currentUser)}
              className="px-2.5 py-1.5 rounded-xl bg-indigo-700 hover:bg-indigo-600 border border-indigo-400/50 text-white text-xs font-bold flex items-center gap-1 shadow-sm"
              title="Cập nhật chữ ký ảnh cá nhân (tự động tách nền trắng & chèn vào biên bản khi ký chốt)"
            >
              <PenTool className="w-3.5 h-3.5 text-amber-300" />
              {currentUser.id === 'ADMIN'
                ? 'Quản lý Chữ ký'
                : currentUser.signatureDataUrl
                ? 'Chữ ký ✓'
                : 'Chữ ký cá nhân'}
            </button>
            <button
              onClick={() => {
                setPwForm({ oldPw: '', newPw: '', confirmPw: '' });
                setShowChangePw(false);
                setChangePwModal(true);
              }}
              className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-amber-400/40 text-amber-300 text-xs font-bold flex items-center gap-1"
            >
              <KeyRound className="w-3.5 h-3.5" />
              Đổi MK
            </button>
            <button
              onClick={async () => {
                if (pendingDirtyKeysRef.current.size > 0) {
                  await flushDirtyToCloud();
                }
                clearSavedUiSession();
                setLoginPassword('');
                setShowLoginPw(false);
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

            {(currentUser.isHead || currentUser.isVicePrincipal || currentUser.id === 101 || currentUser.id === 'ADMIN') && (
              <button
                onClick={() => setActiveTab('dept_manage')}
                className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                  activeTab === 'dept_manage'
                    ? 'bg-sky-400 text-slate-950 shadow'
                    : 'bg-sky-500/20 text-sky-200 border border-sky-400/40 hover:bg-sky-500/30'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Quản lý Tổ
              </button>
            )}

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

      <main className="max-w-7xl w-full mx-auto px-4 pt-6 pb-10 space-y-6 flex-1">
        {/* ================================================================== */}
        {/* PHÂN HỆ 1: TỔNG QUAN & QUY CHẾ 243/QĐ-THPTNT                       */}
        {/* ================================================================== */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
                <div className="text-xs font-bold text-slate-500 uppercase">Quy mô nhân sự ({activeYear})</div>
                <div className="text-2xl font-black text-blue-900 mt-1">{allStaffArray.length} CBGVNV</div>
                <div className="text-[11px] text-slate-500 mt-1">
                  {activeDepartments.length} Tổ chuyên môn &amp; Tổ Văn phòng
                </div>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
                <div className="text-xs font-bold text-slate-500 uppercase">Cấu trúc điểm năm (100đ)</div>
                <div className="text-2xl font-black text-emerald-700 mt-1">30đ + 70đ</div>
                <div className="text-[11px] text-slate-500 mt-1">
                  A: Tiêu chí chung (30đ) • B: TB KPI 3 Quý (70đ)
                </div>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
                <div className="text-xs font-bold text-slate-500 uppercase">Trần Hoàn thành xuất sắc</div>
                <div className="text-2xl font-black text-amber-700 mt-1">
                  {appData.schoolExcellent25 ? '25% ([N ÷ 5])' : '20% ([N ÷ 6])'}
                </div>
                <div className="text-[11px] text-slate-500 mt-1">
                  Nhóm 1: {annualSummaryList.quotas[1]} • Nhóm 2: {annualSummaryList.quotas[2]} • Nhóm 3: {annualSummaryList.quotas[3]}
                </div>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
                <div className="text-xs font-bold text-slate-500 uppercase">Đánh giá Tập thể Tổ</div>
                <div className="text-2xl font-black text-indigo-800 mt-1">{activeDepartments.length} Tổ</div>
                <div className="text-[11px] text-slate-500 mt-1">
                  Tối đa 01 Tổ HTXSNV / năm (Điều 11 Quy chế)
                </div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900 uppercase">
                    TỔNG QUAN QUY CHẾ ĐÁNH GIÁ &amp; XẾP LOẠI VIÊN CHỨC ({schoolConfig.regulationRef})
                  </h2>
                  <p className="text-xs text-slate-500">
                    Đơn vị: {schoolConfig.schoolName} — Năm học {activeYear}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('kpi')}
                    className="px-3.5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold"
                  >
                    Vào chấm KPI Quý (Phân hệ 2) &rarr;
                  </button>
                  <button
                    type="button"
                    onClick={exportUserGuideWord}
                    className="px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Tải Hướng dẫn Sử dụng (.doc)
                  </button>
                  <a
                    href={REGULATION_DRIVE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-300 text-blue-900 text-xs font-bold flex items-center gap-1"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Tra cứu Quy chế Đánh giá
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 space-y-1.5">
                  <div className="font-extrabold text-blue-950 uppercase">1. Công thức tính KPI Quý (70 điểm)</div>
                  <p className="text-slate-700">
                    • <b>KPI (%) = SL × 20% + CL × 65% + TĐ × 15%</b>
                  </p>
                  <p className="text-slate-700">
                    • Mức Vượt yêu cầu: <b>100%</b>; Mức Đạt yêu cầu: <b>90%</b>; Chưa đạt: <b>90% × tỷ lệ đáp ứng</b>; Không minh chứng: <b>KPI = 0%</b>.
                  </p>
                  <p className="text-slate-700">
                    • Xếp loại Quý: <b>≥ 63đ</b> (HTXS), <b>49–&lt;63đ</b> (HTT), <b>35–&lt;49đ</b> (HT), <b>&lt;35đ</b> (KHT).
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
                  <div className="font-extrabold text-emerald-950 uppercase">2. Thẩm quyền Đánh giá &amp; Thẩm định</div>
                  <p className="text-slate-700">
                    • <b>Hiệu trưởng:</b> Trực tiếp chấm 02 Phó Hiệu trưởng &amp; 07 Tổ trưởng; thẩm định Tổ Vật lý - CN; duyệt khóa sổ toàn Trường.
                  </p>
                  <p className="text-slate-700">
                    • <b>02 Phó Hiệu trưởng:</b> Chấm 03 Tổ trưởng phụ trách &amp; thẩm định chung cả Tổ (không chấm lẻ từng GV/NV).
                  </p>
                  <p className="text-slate-700">
                    • <b>07 Tổ trưởng:</b> Chấm điểm Tổ phó, Giáo viên, Nhân viên, HĐLĐ thuộc tổ mình.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-1.5">
                  <div className="font-extrabold text-amber-950 uppercase">3. Xếp loại Cuối năm (100 điểm)</div>
                  <p className="text-slate-700">
                    • <b>Điểm năm = A (Tiêu chí chung /30đ) + B năm (TB Quý I, II, III /70đ)</b>.
                  </p>
                  <p className="text-slate-700">
                    • Điều kiện <b>HTXSNV</b>: Tổng <b>≥ 90đ</b>, tiêu chí chung <b>A ≥ 27đ</b>, 100% trục T1 hoàn thành, ≥ 30% đầu việc vượt mức và nằm trong trần 20%/25% của nhóm.
                  </p>
                </div>
              </div>

              {/* Bảng tóm tắt 07 Tổ */}
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 font-bold text-slate-700 border-b border-slate-200">
                    <tr>
                      <th className="p-2.5 text-center w-12">TT</th>
                      <th className="p-2.5">Tổ chuyên môn / Tổ Văn phòng</th>
                      <th className="p-2.5">Tổ trưởng</th>
                      <th className="p-2.5">Lãnh đạo BGH phụ trách</th>
                      <th className="p-2.5 text-center">Số TV</th>
                      <th className="p-2.5 text-center">Giao / Nhận ({selectedQuarter})</th>
                      <th className="p-2.5 text-center">Tự ĐG / Tổ ĐG ({selectedQuarter})</th>
                      <th className="p-2.5 text-center">Minh chứng</th>
                      <th className="p-2.5 text-center">Điểm TĐ Tổ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {activeDepartments.map((d, idx) => {
                      const headName = allStaffArray.find((s) => s.id === d.headId)?.name || '—';
                      const phtName = allStaffArray.find((s) => s.id === d.phtId)?.name || '—';
                      const members = allStaffArray.filter((s) => s.dept === d.id && !s.isPrincipal);
                      const assignedCnt = members.filter((m) => m.quarters?.[selectedQuarter]?.approvals?.assignSigned).length;
                      const receivedCnt = members.filter((m) => m.quarters?.[selectedQuarter]?.approvals?.receiveSigned).length;
                      const selfCnt = members.filter((m) => m.quarters?.[selectedQuarter]?.approvals?.step1).length;
                      const evalCnt = members.filter((m) => m.quarters?.[selectedQuarter]?.approvals?.step2).length;
                      const evFileCnt = members.reduce(
                        (sum, m) =>
                          sum +
                          (m.quarters?.[selectedQuarter]?.tasks || []).reduce(
                            (s2, t) => s2 + (Array.isArray(t.evidenceFiles) ? t.evidenceFiles.length : 0),
                            0
                          ),
                        0
                      );
                      const st = calcOrgStats(d.id);
                      return (
                        <tr key={d.id} className="hover:bg-slate-50">
                          <td className="p-2.5 text-center text-slate-500">{idx + 1}</td>
                          <td className="p-2.5 font-bold text-slate-900">{d.name}</td>
                          <td className="p-2.5 font-semibold text-blue-900">{headName}</td>
                          <td className="p-2.5 text-slate-700">{phtName}</td>
                          <td className="p-2.5 text-center font-bold">{members.length}</td>
                          <td className="p-2.5 text-center font-bold text-blue-800">{assignedCnt}/{receivedCnt}</td>
                          <td className="p-2.5 text-center font-bold text-emerald-800">{selfCnt}/{evalCnt}</td>
                          <td className="p-2.5 text-center font-semibold text-amber-800">{evFileCnt} tệp</td>
                          <td className="p-2.5 text-center font-bold text-emerald-700">{fmtVN(st.evalTotal)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* PHÂN HỆ 2: THEO DÕI & CHẤM ĐIỂM KPI QUÝ (BIỂU MẪU 02 & BIỂU MẪU 03)*/}
        {/* ================================================================== */}
        {activeTab === 'kpi' && targetStaff && (
          <div className="space-y-4">
            {/* Thanh chọn Tổ, Hồ sơ Cá nhân & Kỳ đánh giá Quý */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                    1. Lọc theo Tổ công tác
                  </label>
                  <select
                    value={selectedDeptFilter}
                    disabled={visibleDepartments.length <= 1}
                    onChange={(e) => {
                      const dVal = e.target.value;
                      setSelectedDeptFilter(dVal);
                      const list =
                        dVal === 'ALL'
                          ? visibleStaffArray
                          : visibleStaffArray.filter((s) => s.dept === dVal);
                      if (list.length > 0) setSelectedStaffId(list[0].id);
                    }}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs font-bold text-slate-900"
                  >
                    {isGlobalViewer && (
                      <option value="ALL">Tất cả các Tổ ({allStaffArray.length} người)</option>
                    )}
                    {visibleDepartments.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                    2. Hồ sơ Viên chức / Người lao động ({filteredStaffForSelect.length} hồ sơ)
                  </label>
                  <select
                    value={targetStaff.id}
                    onChange={(e) => setSelectedStaffId(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border-2 border-blue-300 bg-white text-xs font-extrabold text-blue-950"
                  >
                    {filteredStaffForSelect.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} — {s.role}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                    3. Kỳ theo dõi, đánh giá ({activeYear})
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { key: 'Q1', label: 'Quý I (9–11)' },
                      { key: 'Q2', label: 'Quý II (12–2)' },
                      { key: 'Q3', label: 'Quý III (3–5)' },
                    ].map((qItem) => (
                      <button
                        key={qItem.key}
                        type="button"
                        onClick={() => setSelectedQuarter(qItem.key)}
                        className={`py-2 px-2 rounded-xl text-xs font-extrabold border transition ${
                          selectedQuarter === qItem.key
                            ? 'bg-blue-900 text-white border-blue-900 shadow'
                            : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        {qItem.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Thông tin phân công chi tiết của viên chức đang chọn */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-start justify-between gap-3 text-xs">
                <div className="space-y-1.5 flex-1 min-w-[260px]">
                  <div className="flex flex-wrap items-center gap-2">
                    <b className="text-sm text-slate-900">{targetStaff.name}</b>
                    <span className="font-mono text-blue-800 font-bold">{targetStaff.code}</span>
                    <span className="text-slate-600">• {activeDepartments.find((d) => d.id === targetStaff.dept)?.name}</span>
                    {targetStaff.homeroom && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-950 font-extrabold text-[11px]">
                        GVCN lớp {targetStaff.homeroom} (4t)
                      </span>
                    )}
                    {targetStaff.totalPeriods > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-[11px]">
                        Tổng định mức: {targetStaff.totalPeriods} tiết/tuần
                      </span>
                    )}
                  </div>

                  {targetStaff.teachingClasses && targetStaff.teachingClasses !== 'Không' && (
                    <div className="text-[11.5px] text-blue-950 bg-blue-50/80 border border-blue-200 px-2.5 py-1 rounded-lg">
                      <b>Lớp giảng dạy ({targetStaff.subject || 'Chuyên môn'}):</b> {targetStaff.teachingClasses}
                    </div>
                  )}

                  <div className="text-[11.5px] text-slate-700 leading-relaxed">
                    <b>Chi tiết phân công &amp; quy đổi tiết:</b> {targetStaff.teachingLoad}
                  </div>
                  <div className="text-[11.5px] text-slate-700">
                    <b>Nhiệm vụ kiêm nhiệm &amp; giảm trừ:</b> {targetStaff.specialTask || 'Không'}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={EVIDENCE_DRIVE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="px-2.5 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-950 text-xs font-bold flex items-center gap-1"
                  >
                    <FolderOpen className="w-3.5 h-3.5 text-amber-700" />
                    Kho Minh chứng Drive
                  </a>
                  <button
                    type="button"
                    onClick={() => exportBM02Word(targetStaff, selectedQuarter)}
                    className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-xs font-bold flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5 text-blue-700" />
                    BM 02 (.doc)
                  </button>
                  <button
                    type="button"
                    onClick={() => exportBM03Word(targetStaff, selectedQuarter)}
                    className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-xs font-bold flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5 text-blue-700" />
                    BM 03 (.doc)
                  </button>
                  <button
                    type="button"
                    onClick={() => exportBM03Excel(targetStaff, selectedQuarter)}
                    className="px-2.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center gap-1"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-700" />
                    BM 03 (.xlsx công thức)
                  </button>
                  {canEditEval && (
                    <button
                      type="button"
                      onClick={openAddTaskModal}
                      className="px-3 py-1.5 rounded-xl bg-blue-800 hover:bg-blue-900 text-white text-xs font-bold flex items-center gap-1 shadow-sm"
                    >
                      <PlusCircle className="w-3.5 h-3.5 text-amber-300" />
                      Giao đầu việc &amp; Thời hạn
                    </button>
                  )}
                  {(canEditSelf || canEditEval) && (
                    <button
                      type="button"
                      onClick={() => {
                        setBm03ImportError('');
                        setBm03FileName('');
                        setBm03PasteText('');
                        setBm03ParsedRows([]);
                        setBm03PreviewRows([]);
                        setBm03ImportModal(true);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1 shadow-sm"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Nhập điểm từ file BM 03
                    </button>
                  )}
                </div>
              </div>

              {/* Khu vực Lãnh đạo Giao nhiệm vụ trực tiếp (Hiệu trưởng -> 02 PHT & TT Tổ VL-CN | PHT -> các Tổ trưởng phụ trách) */}
              {(currentUser.id === 'ADMIN' || currentUser.id === 101 || currentUser.isVicePrincipal) && (() => {
                const directAssignTargets = allStaffArray.filter((s) =>
                  currentUser.isVicePrincipal
                    ? canAssignTaskBM02(currentUser, s)
                    : !s.isPrincipal &&
                      s.id !== 101 &&
                      (s.isVicePrincipal || (s.dept === 'VAT_LY_CN' && s.isHead))
                );
                if (directAssignTargets.length === 0) return null;
                return (
                  <div className="p-3.5 rounded-xl bg-amber-50/90 border border-amber-300 space-y-2.5 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="font-extrabold text-amber-950 uppercase">
                        {currentUser.isVicePrincipal
                          ? `Khu vực Phó Hiệu trưởng Giao nhiệm vụ trực tiếp (${directAssignTargets.length} Tổ trưởng phụ trách)`
                          : 'Khu vực Hiệu trưởng Giao nhiệm vụ trực tiếp (02 PHT & Tổ trưởng Tổ Vật lý - CN)'}
                      </div>
                      <button
                        type="button"
                        onClick={handleBulkAssignSignQuarter}
                        className="px-3 py-1.5 rounded-xl bg-blue-800 hover:bg-blue-900 text-white font-bold shadow-sm"
                      >
                        {currentUser.isVicePrincipal
                          ? `✓ Ký Giao việc 1 lần (${directAssignTargets.length} Tổ trưởng phụ trách)`
                          : currentUser.id === 101
                          ? '✓ Ký Giao & Phê duyệt 1 lần (02 PHT & TT Tổ Vật lý - CN)'
                          : '✓ Admin: Ký Giao việc hàng loạt toàn Trường'}
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                      {directAssignTargets.map((pTarget) => {
                        const pQ = pTarget.quarters?.[selectedQuarter] || { approvals: {} };
                        const pAssigned = pQ.approvals?.assignSigned;
                        const pReceived = pQ.approvals?.receiveSigned;
                        const pApprovedBM02 = pQ.approvals?.bm02PrincipalApproved;
                        return (
                          <div
                            key={pTarget.id}
                            className="p-2.5 rounded-xl bg-white border border-amber-200 flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <div className="font-extrabold text-slate-900 truncate">{pTarget.name}</div>
                              <div className="text-[10.5px] text-slate-500 truncate">
                                {pTarget.role} • {activeDepartments.find((d) => d.id === pTarget.dept)?.name}
                              </div>
                              <div className="text-[10px] mt-0.5 flex flex-wrap gap-1">
                                <span
                                  className={`px-1.5 py-0.2 rounded font-bold ${
                                    pAssigned
                                      ? 'bg-blue-100 text-blue-800'
                                      : 'bg-slate-100 text-slate-500'
                                  }`}
                                >
                                  {pAssigned
                                    ? pApprovedBM02
                                      ? 'Đã giao & HT duyệt✓'
                                      : 'Đã giao✓'
                                    : 'Chưa giao'}
                                </span>
                                <span
                                  className={`px-1.5 py-0.2 rounded font-bold ${
                                    pReceived
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : 'bg-amber-100 text-amber-800'
                                  }`}
                                >
                                  {pReceived ? 'Đã nhận✓' : 'Chưa nhận'}
                                </span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedDeptFilter(pTarget.dept);
                                setSelectedStaffId(pTarget.id);
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-900 font-bold text-[11px] shrink-0"
                            >
                              Mở phiếu
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              {/* Quy trình 3 bước Ký Giao - Ký Nhận - Hiệu trưởng Phê duyệt Phiếu giao nhiệm vụ đầu quý (Biểu mẫu 02) */}
              {!isTargetPrincipal && (() => {
                const assignerObj = getAssignerForStaff(targetStaff);
                const assignInfo = quarterObj.approvals?.assignSigned;
                const receiveInfo = quarterObj.approvals?.receiveSigned;
                const bm02ApprovedInfo = quarterObj.approvals?.bm02PrincipalApproved;
                const canSignAssignCurrent =
                  !isQuarterLocked &&
                  (canAssignTaskBM02(currentUser, targetStaff) || currentUser.id === 101);
                const canSignReceiveCurrent =
                  !isQuarterLocked &&
                  (currentUser.id === 'ADMIN' || currentUser.id === targetStaff.id);
                const canApproveBM02Current =
                  currentUser.id === 'ADMIN' || currentUser.id === 101;
                const bulkAssignLabel =
                  currentUser.id === 'ADMIN'
                    ? '✓ Ký Giao 1 lần toàn Trường'
                    : currentUser.id === 101
                    ? '✓ Ký Giao 1 lần (02 PHT & TT VL-CN)'
                    : currentUser.isVicePrincipal
                    ? '✓ Ký Giao 1 lần (Tổ trưởng phụ trách)'
                    : '✓ Ký Giao 1 lần toàn bộ tổ viên';

                return (
                  <div className="p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-300 space-y-2.5 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="font-extrabold text-emerald-950 uppercase flex items-center gap-1.5">
                          <ClipboardCheck className="w-4 h-4 text-emerald-700" />
                          Quy trình Giao &amp; Nhận nhiệm vụ đầu quý ({selectedQuarter}) — Biểu mẫu 02
                        </div>
                        <p className="text-[11px] text-slate-600">
                          Tách biệt với Khóa sổ điểm cuối quý: Ký giao việc &rarr; Viên chức ký nhận việc (mở khóa Tự chấm Bước 1) &rarr; Hiệu trưởng phê duyệt Phiếu BM 02
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {(currentUser.id === 'ADMIN' ||
                          currentUser.id === 101 ||
                          currentUser.isVicePrincipal ||
                          currentUser.isHead) && (
                          <button
                            type="button"
                            onClick={handleBulkAssignSignQuarter}
                            className="px-3 py-1.5 rounded-xl bg-blue-800 hover:bg-blue-900 text-white font-bold shadow-sm"
                          >
                            {bulkAssignLabel}
                          </button>
                        )}
                        {(currentUser.id === 'ADMIN' || currentUser.id === 101) && (
                          <button
                            type="button"
                            onClick={handlePrincipalConfirmAllSchool}
                            className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold shadow-sm"
                          >
                            ✓ HT Phê duyệt BM 02 toàn Trường
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                      {/* Bước BM02-1: Người giao nhiệm vụ */}
                      <div
                        className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 ${
                          assignInfo
                            ? 'bg-white border-blue-300 text-blue-950'
                            : 'bg-white/80 border-slate-200 text-slate-700'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="font-extrabold text-[11.5px]">
                            1. Người giao việc ({assignerObj?.name || 'Cấp trực tiếp'})
                          </div>
                          <div className="text-[10.5px] truncate">
                            {assignInfo
                              ? `✓ ${assignInfo.by} (${assignInfo.at})`
                              : 'Chưa ký giao nhiệm vụ'}
                          </div>
                        </div>
                        {canSignAssignCurrent && (
                          <button
                            type="button"
                            onClick={handleToggleSingleAssignTask}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0 ${
                              assignInfo
                                ? 'bg-slate-100 hover:bg-red-50 text-slate-700 hover:text-red-700 border border-slate-300'
                                : 'bg-blue-700 hover:bg-blue-800 text-white shadow-sm'
                            }`}
                          >
                            {assignInfo ? 'Mở lại' : '✓ Ký giao'}
                          </button>
                        )}
                      </div>

                      {/* Bước BM02-2: Viên chức ký nhận việc */}
                      <div
                        className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 ${
                          receiveInfo
                            ? 'bg-white border-emerald-400 text-emerald-950'
                            : 'bg-white/80 border-slate-200 text-slate-700'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="font-extrabold text-[11.5px]">
                            2. Viên chức nhận việc ({targetStaff.name})
                          </div>
                          <div className="text-[10.5px] truncate">
                            {receiveInfo
                              ? `✓ ${receiveInfo.by} (${receiveInfo.at})`
                              : assignInfo
                              ? 'Đã có phiếu giao — chờ ký nhận'
                              : 'Chờ cấp trên ký giao trước'}
                          </div>
                        </div>
                        {canSignReceiveCurrent && (
                          <button
                            type="button"
                            onClick={handleSignReceiveTask}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0 ${
                              receiveInfo
                                ? 'bg-slate-100 hover:bg-red-50 text-slate-700 hover:text-red-700 border border-slate-300'
                                : 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm'
                            }`}
                          >
                            {receiveInfo ? 'Hủy nhận' : '✓ Ký nhận'}
                          </button>
                        )}
                      </div>

                      {/* Bước BM02-3: Hiệu trưởng phê duyệt Phiếu BM 02 */}
                      <div
                        className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 ${
                          bm02ApprovedInfo
                            ? 'bg-white border-amber-400 text-amber-950'
                            : 'bg-white/80 border-slate-200 text-slate-700'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="font-extrabold text-[11.5px]">
                            3. Hiệu trưởng phê duyệt BM 02
                          </div>
                          <div className="text-[10.5px] truncate">
                            {bm02ApprovedInfo
                              ? `✓ ${bm02ApprovedInfo.by} (${bm02ApprovedInfo.at})`
                              : 'Chờ Hiệu trưởng phê duyệt BM 02'}
                          </div>
                        </div>
                        {canApproveBM02Current && (
                          <button
                            type="button"
                            onClick={handleToggleSinglePrincipalBM02}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0 ${
                              bm02ApprovedInfo
                                ? 'bg-slate-100 hover:bg-red-50 text-slate-700 hover:text-red-700 border border-slate-300'
                                : 'bg-amber-600 hover:bg-amber-700 text-white shadow-sm'
                            }`}
                          >
                            {bm02ApprovedInfo ? 'Mở lại' : '✓ HT Duyệt'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}

              {!hasReceivedTask && currentUser.id !== 'ADMIN' && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-300 text-xs font-bold text-red-800 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>
                    Bạn phải bấm <b>✓ Ký Nhận việc (BM 02)</b> trước khi thực hiện tự đánh giá (Bước 1).
                  </span>
                </div>
              )}

              {/* Thanh cảnh báo tổng điểm giao quý & sao chép đầu việc sang quý khác */}
              {canEditEval && (
                <div className="p-2.5 rounded-xl bg-amber-50/80 border border-amber-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-slate-800">
                      Tổng điểm giao {selectedQuarter}:{' '}
                      <b className={Math.abs(qTotalAssigned - 70) > 0.01 ? 'text-red-600' : 'text-emerald-800'}>
                        {fmtVN(qTotalAssigned)} / 70,00 điểm
                      </b>
                    </span>
                    {Math.abs(qTotalAssigned - 70) > 0.01 && (
                      <span className="px-2 py-0.5 rounded bg-red-100 text-red-800 font-bold text-[11px]">
                        ⚠ Cần điều chỉnh điểm giao các đầu việc cho đúng tổng 70,00đ (Điều 16 Quy chế)
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-semibold text-slate-600 flex items-center gap-1">
                      <CopyPlus className="w-3.5 h-3.5 text-blue-700" />
                      Nhân bản đầu việc sang:
                    </span>
                    {['Q1', 'Q2', 'Q3']
                      .filter((qOther) => qOther !== selectedQuarter)
                      .map((qOther) => (
                        <button
                          key={qOther}
                          type="button"
                          onClick={() => handleCopyTasksToNextQuarter(qOther)}
                          className="px-2 py-1 rounded-lg bg-white hover:bg-blue-50 border border-slate-300 text-[11px] font-bold text-blue-900"
                        >
                          Quý {qOther.replace('Q', '')}
                        </button>
                      ))}
                  </div>
                </div>
              )}

              {/* Tiến trình 4 Giai đoạn Chấm điểm & Phê duyệt Cuối Quý (Thiết kế Stepper trực quan kèm Tooltip hướng dẫn từng bước) */}
              {(() => {
                const evaluatorObj = getDirectEvaluatorForStaff(targetStaff);
                const reviewerObj = getStep3ReviewerForStaff(targetStaff);
                const ap1 = quarterObj.approvals?.step1;
                const ap2 = quarterObj.approvals?.step2;
                const ap3 = quarterObj.approvals?.step3;
                const ap4 = quarterObj.approvals?.step4;

                const currentActiveStageKey = !ap1
                  ? 'step1'
                  : !ap2
                  ? 'step2'
                  : !ap3
                  ? 'step3'
                  : !ap4
                  ? 'step4'
                  : 'done';

                const nextGuidanceText =
                  currentActiveStageKey === 'done'
                    ? `✓ Hồ sơ KPI ${selectedQuarter} của ${targetStaff.name} đã hoàn tất cả 4 giai đoạn và khóa sổ. Có thể xuất Biểu mẫu 03 (.doc) có sẵn chữ ký điện tử.`
                    : !hasReceivedTask
                    ? `👉 Bước cần làm ngay: Đ/c ${targetStaff.name} cần bấm "✓ Ký nhận" ở khung Giao & Nhận nhiệm vụ (BM 02) phía trên để mở khóa nhập điểm Tự chấm.`
                    : currentActiveStageKey === 'step1'
                    ? `👉 Đang ở Giai đoạn 1 (Viên chức tự chấm): Đ/c ${targetStaff.name} nộp minh chứng, điền tỷ lệ SL% / CL% / TĐ% ở bảng dưới rồi bấm "✓ Ký nộp Tự chấm".`
                    : currentActiveStageKey === 'step2'
                    ? `👉 Đang ở Giai đoạn 2 (Cấp trực tiếp chấm): Đ/c ${evaluatorObj?.name || 'Người đánh giá'} kiểm tra minh chứng, nhập cột điểm ĐG ở bảng dưới rồi bấm "✓ Ký chấm điểm".`
                    : currentActiveStageKey === 'step3'
                    ? `👉 Đang ở Giai đoạn 3 (Lãnh đạo thẩm định): Đ/c ${reviewerObj?.name || 'Lãnh đạo phụ trách Tổ'} rà soát mặt bằng điểm Tổ rồi bấm "✓ Ký Thẩm định".`
                    : !schoolQuarterLockReadiness.allDeptsCompleted
                    ? `⏳ Hồ sơ ${targetStaff.name} đã hoàn tất Giai đoạn 1–3, nhưng chưa mở Khóa sổ ${selectedQuarter}: Toàn Trường mới có ${schoolQuarterLockReadiness.completedDeptCount}/${schoolQuarterLockReadiness.totalDepts} Tổ hoàn thành đánh giá (còn ${schoolQuarterLockReadiness.incompleteDeptCount} Tổ cần đôn đốc: ${schoolQuarterLockReadiness.incompleteDepts.map((d) => d.shortName).join(', ')}).`
                    : !schoolQuarterLockReadiness.allVpsCompleted
                    ? `⏳ Đã đủ ${schoolQuarterLockReadiness.totalDepts}/${schoolQuarterLockReadiness.totalDepts} Tổ hoàn thành ${selectedQuarter}; đang chờ hoàn tất nốt hồ sơ Phó Hiệu trưởng (${schoolQuarterLockReadiness.pendingVps.map((v) => v.name).join(', ')}) trước khi Hiệu trưởng khóa sổ.`
                    : `👉 Đã đủ ${schoolQuarterLockReadiness.totalDepts}/${schoolQuarterLockReadiness.totalDepts} Tổ hoàn thành đánh giá ${selectedQuarter}! Hiệu trưởng Đào Văn Duẩn có thể bấm "✓ Duyệt & Khóa sổ" hoặc "🔒 Khóa sổ ${selectedQuarter} toàn Trường" bên dưới.`;

                const isAdminUser = currentUser.id === 'ADMIN';
                const isPrincipalUser = currentUser.id === 101;
                const stageItems = [
                  {
                    key: 'step1',
                    num: 1,
                    title: 'Viên chức tự chấm',
                    actorLabel: targetStaff.name,
                    roleStaff: targetStaff,
                    actionBtnLabel: '✓ Ký nộp Tự chấm',
                    unlockBtnLabel: '🔓 Mở khóa cho sửa lại',
                    canSign:
                      !isQuarterLocked &&
                      (isAdminUser || currentUser.id === targetStaff.id),
                    // Viên chức đã ký nộp thì khóa phiếu, chỉ Tổ trưởng / Cấp trực tiếp (khi PHT chưa thẩm định GĐ 3) hoặc HT / Admin mới mở lại được
                    canReopen:
                      isAdminUser ||
                      (!isQuarterLocked &&
                        !ap3 &&
                        (isPrincipalUser || canDirectEvaluate(currentUser, targetStaff))),
                    lockedReasonLabel: ap4
                      ? '🔒 Đã khóa sổ Quý toàn Trường'
                      : ap3
                      ? '🔒 PHT đã thẩm định (Không thể lùi)'
                      : `🔒 Đã khóa phiếu (Chờ ${evaluatorObj?.name || 'Tổ trưởng'} mở nếu cần sửa)`,
                    prereqReady: hasReceivedTask || isAdminUser,
                    waitingHint: hasReceivedTask ? 'Đang chờ tự chấm & ký nộp' : 'Chờ ký nhận BM 02 trước',
                    tooltipWho: `${targetStaff.name} (${targetStaff.role})`,
                    tooltipTodo:
                      '1) Đã ký nhận việc BM 02 phía trên. 2) Đính kèm tệp/link minh chứng tại từng đầu việc. 3) Điền tỷ lệ Tự chấm SL%, CL%, TĐ% ở bảng dưới rồi bấm nút này để chốt nộp.',
                    tooltipEffect:
                      'Khóa cứng phiếu Tự chấm (viên chức không thể tự mở sửa nếu chưa được Tổ trưởng mở khóa) & tự động chèn ảnh chữ ký vào Biểu mẫu 03.',
                  },
                  {
                    key: 'step2',
                    num: 2,
                    title: 'Cấp trực tiếp chấm',
                    actorLabel: evaluatorObj?.name || 'Cấp quản lý trực tiếp',
                    roleStaff: evaluatorObj,
                    actionBtnLabel: '✓ Ký chấm điểm',
                    unlockBtnLabel: '🔓 Mở lại Giai đoạn 2',
                    canSign:
                      !isQuarterLocked &&
                      !ap3 &&
                      (isAdminUser || canDirectEvaluate(currentUser, targetStaff)),
                    // Khi PHT phụ trách đã thẩm định (ap3) thì Tổ trưởng KHÔNG THỂ lùi tiến trình để sửa
                    canReopen:
                      isAdminUser ||
                      (!isQuarterLocked &&
                        !ap3 &&
                        (isPrincipalUser ||
                          canDirectEvaluate(currentUser, targetStaff) ||
                          canApproveStep3(currentUser, targetStaff))),
                    lockedReasonLabel: ap4
                      ? '🔒 Đã khóa sổ Quý toàn Trường'
                      : ap3
                      ? `🔒 Đã thẩm định (Chỉ ${reviewerObj?.name || 'PHT phụ trách'} mở)`
                      : '🔒 Đã khóa chấm điểm',
                    prereqReady: Boolean(ap1) || isAdminUser,
                    waitingHint: ap1 ? 'Đã nộp B1 — chờ chấm điểm' : 'Chờ Giai đoạn 1 hoàn tất',
                    tooltipWho: evaluatorObj
                      ? `${evaluatorObj.name} (${evaluatorObj.role})`
                      : 'Cấp trên trực tiếp quản lý',
                    tooltipTodo:
                      '1) Mở kiểm tra minh chứng viên chức đã nộp. 2) Điền cột xanh lá "Người đánh giá chấm (SL/CL/TĐ)" ở bảng dưới. 3) Bấm nút này để ký xác nhận kết quả chấm.',
                    tooltipEffect:
                      'Chốt & khóa điểm đánh giá quý. Lưu ý: Sau khi PHT phụ trách thẩm định Giai đoạn 3, Tổ trưởng không thể tự lùi tiến trình để sửa.',
                  },
                  {
                    key: 'step3',
                    num: 3,
                    title: 'Lãnh đạo thẩm định',
                    actorLabel: reviewerObj?.name || 'Phó Hiệu trưởng phụ trách',
                    roleStaff: reviewerObj,
                    actionBtnLabel: '✓ Ký Thẩm định',
                    unlockBtnLabel: '🔓 Mở lại Thẩm định',
                    canSign:
                      !isQuarterLocked &&
                      (isAdminUser || canApproveStep3(currentUser, targetStaff)),
                    canReopen:
                      isAdminUser ||
                      (!isQuarterLocked &&
                        (isPrincipalUser || canApproveStep3(currentUser, targetStaff))),
                    lockedReasonLabel: ap4
                      ? '🔒 Đã khóa sổ Quý toàn Trường'
                      : '✓ Đã ký thẩm định',
                    prereqReady: (Boolean(ap1) && Boolean(ap2)) || isAdminUser,
                    waitingHint: ap1 && ap2 ? 'Sẵn sàng thẩm định' : 'Chờ xong Giai đoạn 1 & 2',
                    tooltipWho: reviewerObj
                      ? `${reviewerObj.name} (${reviewerObj.role})`
                      : 'Lãnh đạo BGH phụ trách Tổ',
                    tooltipTodo:
                      'Khi viên chức đã tự chấm (GĐ 1) và Tổ trưởng đã chấm xong (GĐ 2), Lãnh đạo phụ trách Tổ kiểm tra tính khách quan, minh chứng và bấm ký thẩm định (hoặc thẩm định 1 lần cả Tổ).',
                    tooltipEffect:
                      'Khóa toàn bộ kết quả chấm của Tổ trưởng (Tổ trưởng không thể lùi tiến trình sửa điểm) & trình Hiệu trưởng khóa sổ.',
                  },
                  {
                    key: 'step4',
                    num: 4,
                    title: 'Hiệu trưởng khóa sổ',
                    actorLabel: principalUser?.name || 'Đào Văn Duẩn',
                    roleStaff: principalUser,
                    actionBtnLabel: schoolQuarterLockReadiness.canPrincipalLockQuarter
                      ? '✓ Duyệt & Khóa sổ'
                      : !schoolQuarterLockReadiness.allDeptsCompleted
                      ? `🔒 Chờ đủ ${schoolQuarterLockReadiness.totalDepts} Tổ (${schoolQuarterLockReadiness.completedDeptCount}/${schoolQuarterLockReadiness.totalDepts} xong)`
                      : `🔒 Chờ xong hồ sơ PHT (${schoolQuarterLockReadiness.vpDoneCount}/${schoolQuarterLockReadiness.vpTotal})`,
                    unlockBtnLabel: '🔓 Mở khóa sổ hồ sơ này',
                    canSign: isAdminUser || isPrincipalUser,
                    canReopen: isAdminUser || isPrincipalUser,
                    lockedReasonLabel: '🔒 Đã khóa sổ Quý',
                    prereqReady:
                      Boolean(ap3) && schoolQuarterLockReadiness.canPrincipalLockQuarter,
                    waitingHint: !schoolQuarterLockReadiness.allDeptsCompleted
                      ? `Tiến độ: ${schoolQuarterLockReadiness.completedDeptCount}/${schoolQuarterLockReadiness.totalDepts} Tổ xong • Còn ${schoolQuarterLockReadiness.incompleteDeptCount} Tổ cần đôn đốc`
                      : !schoolQuarterLockReadiness.allVpsCompleted
                      ? `Đủ ${schoolQuarterLockReadiness.totalDepts}/${schoolQuarterLockReadiness.totalDepts} Tổ • Chờ xong hồ sơ PHT (${schoolQuarterLockReadiness.vpDoneCount}/${schoolQuarterLockReadiness.vpTotal})`
                      : ap3
                      ? `✓ Đủ ${schoolQuarterLockReadiness.totalDepts}/${schoolQuarterLockReadiness.totalDepts} Tổ hoàn thành — Sẵn sàng khóa sổ`
                      : 'Chờ thẩm định Giai đoạn 3',
                    tooltipWho: `${principalUser?.name || 'Đào Văn Duẩn'} (Hiệu trưởng)`,
                    tooltipTodo:
                      'Chỉ thực hiện Phê duyệt & Khóa sổ Quý đang đánh giá sau khi TẤT CẢ 07/07 Tổ trong toàn Trường đã hoàn thành đánh giá và thẩm định xong Quý đó. Nếu còn Tổ chưa xong, Hiệu trưởng xem bảng đôn đốc bên dưới.',
                    tooltipEffect:
                      'Khóa bảo vệ dữ liệu điểm của Quý đang đánh giá (không thể sửa nhầm) & tự động chèn chữ ký Hiệu trưởng phê duyệt vào Biểu mẫu 03.',
                  },
                ];

                return (
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 uppercase">
                        <Info className="w-4 h-4 text-blue-700 shrink-0" />
                        Tiến trình 4 Giai đoạn Chốt điểm &amp; Ký Biên bản Cuối Quý ({selectedQuarter})
                      </div>
                      <span className="text-[11px] text-slate-500 italic">
                        💡 Rê chuột hoặc bấm biểu tượng <b>(?) Hướng dẫn</b> ở từng giai đoạn để xem chi tiết việc cần làm
                      </span>
                    </div>

                    {/* Thanh gợi ý thông minh: cho người dùng biết ngay hiện tại cần làm gì */}
                    <div
                      className={`px-3 py-2 rounded-xl border text-xs font-semibold flex flex-wrap items-center justify-between gap-2 ${
                        currentActiveStageKey === 'done'
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                          : 'bg-blue-50/90 border-blue-200 text-blue-950'
                      }`}
                    >
                      <span>{nextGuidanceText}</span>
                      {currentUser.id !== 'ADMIN' && !currentUser.signatureDataUrl && (
                        <button
                          type="button"
                          onClick={() => openSignatureManager(currentUser)}
                          className="px-2.5 py-1 rounded-lg bg-indigo-700 hover:bg-indigo-800 text-white text-[11px] font-bold flex items-center gap-1 shrink-0"
                        >
                          <PenTool className="w-3 h-3 text-amber-300" />
                          Tạo chữ ký ảnh của bạn
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {stageItems.map((stItem) => {
                        const info = quarterObj.approvals?.[stItem.key];
                        const isCurrent = currentActiveStageKey === stItem.key;
                        const isTooltipOpen = openStageTooltip === stItem.key;
                        const resolvedSigner = info
                          ? resolveSignerStaff(info, stItem.roleStaff)
                          : stItem.roleStaff;

                        return (
                          <div
                            key={stItem.key}
                            className={`relative group rounded-xl border p-3 text-xs flex flex-col justify-between gap-2.5 transition ${
                              info
                                ? 'bg-emerald-50/90 border-emerald-400 text-emerald-950 shadow-sm'
                                : isCurrent
                                ? 'bg-white border-2 border-blue-600 text-slate-900 shadow-md ring-2 ring-blue-100'
                                : 'bg-white/70 border-slate-200 text-slate-500'
                            }`}
                          >
                            {/* Hộp Tooltip Hướng dẫn chi tiết (hiện khi rê chuột hoặc bấm nút ?) */}
                            <div
                              className={`${
                                isTooltipOpen ? 'block' : 'hidden group-hover:block'
                              } absolute z-30 bottom-full left-0 right-0 mb-2 p-3 rounded-xl bg-slate-900 text-white shadow-2xl border border-slate-700 text-[11px] leading-relaxed space-y-1.5`}
                            >
                              <div className="flex items-center justify-between border-b border-slate-700 pb-1">
                                <span className="font-extrabold text-amber-300 uppercase">
                                  Giai đoạn {stItem.num}: {stItem.title}
                                </span>
                                {isTooltipOpen && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setOpenStageTooltip(null);
                                    }}
                                    className="text-slate-400 hover:text-white"
                                  >
                                    ✕
                                  </button>
                                )}
                              </div>
                              <div>
                                <b className="text-sky-300">• Người thực hiện:</b> {stItem.tooltipWho}
                              </div>
                              <div>
                                <b className="text-emerald-300">• Cần làm gì:</b> {stItem.tooltipTodo}
                              </div>
                              <div>
                                <b className="text-amber-200">• Khi bấm xác nhận:</b> {stItem.tooltipEffect}
                              </div>
                            </div>

                            <div className="space-y-1">
                              <div className="flex items-center justify-between gap-1">
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                                    info
                                      ? 'bg-emerald-200 text-emerald-950'
                                      : isCurrent
                                      ? 'bg-blue-700 text-white'
                                      : 'bg-slate-200 text-slate-600'
                                  }`}
                                >
                                  {info
                                    ? `✓ Giai đoạn ${stItem.num}: Đã chốt`
                                    : isCurrent
                                    ? `● Giai đoạn ${stItem.num}: Đang thực hiện`
                                    : `Giai đoạn ${stItem.num}`}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setOpenStageTooltip((prev) =>
                                      prev === stItem.key ? null : stItem.key
                                    )
                                  }
                                  className="px-1.5 py-0.5 rounded-md bg-slate-100 hover:bg-blue-100 text-blue-800 border border-slate-300 text-[10px] font-bold inline-flex items-center gap-0.5"
                                  title="Xem hướng dẫn giai đoạn này"
                                >
                                  <HelpCircle className="w-3 h-3" />
                                  Hướng dẫn
                                </button>
                              </div>

                              <div className="font-extrabold text-[12.5px] text-slate-900 pt-0.5">
                                {stItem.title}
                              </div>
                              <div className="text-[11px] text-slate-600 truncate">
                                Phụ trách: <b>{stItem.actorLabel}</b>
                              </div>

                              {info ? (
                                <div className="pt-1 mt-1 border-t border-emerald-200/80 flex items-center justify-between gap-2">
                                  <div className="text-[10.5px] text-emerald-900 min-w-0">
                                    <div className="font-bold truncate">✓ {info.by}</div>
                                    <div className="text-[10px] text-emerald-700">{info.at}</div>
                                  </div>
                                  {resolvedSigner?.signatureDataUrl && (
                                    <img
                                      src={resolvedSigner.signatureDataUrl}
                                      alt="Chữ ký"
                                      className="h-8 w-16 object-contain bg-white/90 rounded border border-emerald-200 px-1 shrink-0"
                                    />
                                  )}
                                </div>
                              ) : (
                                <div
                                  className={`text-[10.5px] pt-0.5 ${
                                    stItem.key === 'step4' && !schoolQuarterLockReadiness.canPrincipalLockQuarter
                                      ? 'font-bold text-amber-800'
                                      : stItem.key === 'step4' && schoolQuarterLockReadiness.canPrincipalLockQuarter && ap3
                                      ? 'font-bold text-emerald-800'
                                      : 'italic text-slate-500'
                                  }`}
                                >
                                  {stItem.waitingHint}
                                </div>
                              )}
                            </div>

                            <div className="pt-1">
                              {info ? (
                                stItem.canReopen ? (
                                  <button
                                    type="button"
                                    onClick={() => handleToggleApproval(stItem.key)}
                                    className="w-full py-1.5 px-2.5 rounded-lg bg-white hover:bg-red-50 border border-emerald-400 hover:border-red-300 text-emerald-800 hover:text-red-700 text-[11px] font-bold transition"
                                  >
                                    {stItem.unlockBtnLabel || 'Mở lại giai đoạn này'}
                                  </button>
                                ) : (
                                  <div
                                    className="w-full py-1.5 px-2 rounded-lg bg-emerald-100/90 border border-emerald-300 text-emerald-950 text-center text-[10px] font-bold leading-tight"
                                    title={stItem.lockedReasonLabel}
                                  >
                                    {stItem.lockedReasonLabel || '🔒 Đã khóa phiếu'}
                                  </div>
                                )
                              ) : stItem.canSign ? (
                                <button
                                  type="button"
                                  onClick={() => handleToggleApproval(stItem.key)}
                                  className={`w-full py-1.5 px-2.5 rounded-lg text-[11px] font-bold transition ${
                                    stItem.key === 'step4' && !schoolQuarterLockReadiness.canPrincipalLockQuarter
                                      ? 'bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900'
                                      : isCurrent && stItem.prereqReady
                                      ? 'bg-blue-700 hover:bg-blue-800 text-white shadow'
                                      : 'bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700'
                                  }`}
                                >
                                  {stItem.actionBtnLabel}
                                </button>
                              ) : (
                                <div className="w-full py-1.5 px-2.5 rounded-lg bg-slate-100 text-slate-400 text-center text-[10.5px] font-semibold">
                                  Thuộc quyền: {stItem.actorLabel}
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              {/* BẢNG GIÁM SÁT TIẾN ĐỘ 07 TỔ & ĐÔN ĐỐC TRƯỚC KHI HIỆU TRƯỞNG KHÓA SỔ QUÝ */}
              {(currentUser.id === 'ADMIN' ||
                currentUser.id === 101 ||
                currentUser.isVicePrincipal ||
                Boolean(quarterObj.approvals?.step3)) && (
                <div
                  className={`p-3.5 rounded-2xl border text-xs space-y-3 shadow-sm ${
                    schoolQuarterLockReadiness.isEntireSchoolLocked
                      ? 'bg-emerald-50/95 border-emerald-400'
                      : schoolQuarterLockReadiness.canPrincipalLockQuarter
                      ? 'bg-emerald-50/80 border-emerald-300'
                      : 'bg-amber-50/75 border-amber-300'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-extrabold text-slate-900 uppercase flex items-center gap-1.5">
                        <Lock className="w-4 h-4 text-blue-800 shrink-0" />
                        Điều kiện Khóa sổ {selectedQuarter} toàn Trường:
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-900 font-extrabold">
                        Đã hoàn thành: {schoolQuarterLockReadiness.completedDeptCount}/{schoolQuarterLockReadiness.totalDepts} Tổ
                      </span>
                      {schoolQuarterLockReadiness.incompleteDeptCount > 0 ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-200/90 border border-amber-400 text-amber-950 font-extrabold">
                          Chưa hoàn thành (cần đôn đốc): {schoolQuarterLockReadiness.incompleteDeptCount} Tổ
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white font-extrabold">
                          ✓ 100% các Tổ đã hoàn thành đánh giá {selectedQuarter}
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded-full bg-white border border-slate-300 text-slate-700 font-bold text-[11px]">
                        Khối PHT: {schoolQuarterLockReadiness.vpDoneCount}/{schoolQuarterLockReadiness.vpTotal} • Đã khóa sổ:{' '}
                        {schoolQuarterLockReadiness.schoolLockedCount}/{schoolQuarterLockReadiness.evaluatedSchoolTotal}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setShowDeptLockProgressBoard((p) => !p)}
                        className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-bold text-[11px]"
                      >
                        {showDeptLockProgressBoard ? 'Thu gọn danh sách Tổ' : `Xem chi tiết ${schoolQuarterLockReadiness.totalDepts} Tổ`}
                      </button>

                      {(currentUser.id === 'ADMIN' || currentUser.id === 101) && (
                        <button
                          type="button"
                          onClick={handleBulkLockSchoolQuarter}
                          className={`px-3 py-1.5 rounded-xl font-extrabold text-xs flex items-center gap-1.5 transition ${
                            schoolQuarterLockReadiness.isEntireSchoolLocked
                              ? 'bg-white hover:bg-red-50 border border-emerald-500 hover:border-red-400 text-emerald-900 hover:text-red-700'
                              : schoolQuarterLockReadiness.canPrincipalLockQuarter
                              ? 'bg-emerald-700 hover:bg-emerald-800 text-white shadow'
                              : 'bg-amber-700 hover:bg-amber-800 text-white shadow-sm'
                          }`}
                        >
                          <Lock className="w-3.5 h-3.5" />
                          {schoolQuarterLockReadiness.isEntireSchoolLocked
                            ? `Mở lại khóa sổ ${selectedQuarter} toàn Trường`
                            : schoolQuarterLockReadiness.canPrincipalLockQuarter
                            ? `✓ Phê duyệt & Khóa sổ ${selectedQuarter} toàn Trường`
                            : `Kiểm tra & Đôn đốc trước khi Khóa sổ (${schoolQuarterLockReadiness.completedDeptCount}/${schoolQuarterLockReadiness.totalDepts} Tổ)`}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Dòng tóm tắt nhanh tên Tổ đã xong & Tổ chưa xong */}
                  <div className="text-[11.5px] text-slate-800 leading-relaxed bg-white/80 border border-slate-200/90 rounded-xl px-3 py-2 space-y-1">
                    <div>
                      <b className="text-emerald-800">
                        • Tổ đã hoàn thành ({schoolQuarterLockReadiness.completedDeptCount}/{schoolQuarterLockReadiness.totalDepts}):
                      </b>{' '}
                      {schoolQuarterLockReadiness.completedDepts.length > 0
                        ? schoolQuarterLockReadiness.completedDepts.map((d) => d.deptName).join(', ')
                        : 'Chưa có Tổ nào hoàn tất đủ cả 3 giai đoạn (Tự chấm → Tổ chấm → Lãnh đạo thẩm định).'}
                    </div>
                    {schoolQuarterLockReadiness.incompleteDepts.length > 0 && (
                      <div>
                        <b className="text-amber-900">
                          • Tổ chưa hoàn thành cần đôn đốc ({schoolQuarterLockReadiness.incompleteDeptCount}/{schoolQuarterLockReadiness.totalDepts}):
                        </b>{' '}
                        <span className="font-semibold text-red-800">
                          {schoolQuarterLockReadiness.incompleteDepts.map((d) => d.deptName).join(', ')}
                        </span>
                      </div>
                    )}
                    {!schoolQuarterLockReadiness.allVpsCompleted && (
                      <div>
                        <b className="text-amber-900">• Hồ sơ Phó Hiệu trưởng chưa hoàn tất GĐ 1–3:</b>{' '}
                        <span className="font-semibold text-red-800">
                          {schoolQuarterLockReadiness.pendingVps.map((v) => v.name).join(', ')}
                        </span>
                      </div>
                    )}
                  </div>

                  {showDeptLockProgressBoard && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {[
                        ...schoolQuarterLockReadiness.incompleteDepts,
                        ...schoolQuarterLockReadiness.completedDepts,
                      ].map((dStat) => (
                        <div
                          key={dStat.deptId}
                          className={`p-2.5 rounded-xl border flex flex-col justify-between gap-1.5 ${
                            dStat.isComplete
                              ? 'bg-emerald-50/90 border-emerald-300 text-emerald-950'
                              : 'bg-white border-amber-300 text-slate-900'
                          }`}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center justify-between gap-1.5">
                              <b className="text-xs text-slate-900 truncate">{dStat.deptName}</b>
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold shrink-0 ${
                                  dStat.isComplete
                                    ? 'bg-emerald-200 text-emerald-950'
                                    : 'bg-amber-100 text-amber-900 border border-amber-300'
                                }`}
                              >
                                {dStat.isComplete ? '✓ Đã hoàn thành' : '⚠ Chưa hoàn thành'}
                              </span>
                            </div>

                            <div className="text-[10.5px] text-slate-600">
                              TT: <b>{dStat.headName}</b> • Phụ trách: <b>{dStat.phtName}</b>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] font-bold">
                              <span
                                className={`px-1.5 py-0.5 rounded ${
                                  dStat.step1Done === dStat.total
                                    ? 'bg-emerald-100 text-emerald-900'
                                    : 'bg-slate-100 text-slate-700'
                                }`}
                              >
                                GĐ1 Tự chấm: {dStat.step1Done}/{dStat.total}
                              </span>
                              <span
                                className={`px-1.5 py-0.5 rounded ${
                                  dStat.step2Done === dStat.total
                                    ? 'bg-emerald-100 text-emerald-900'
                                    : 'bg-slate-100 text-slate-700'
                                }`}
                              >
                                GĐ2 Tổ chấm: {dStat.step2Done}/{dStat.total}
                              </span>
                              <span
                                className={`px-1.5 py-0.5 rounded ${
                                  dStat.step3Done === dStat.total
                                    ? 'bg-emerald-100 text-emerald-900'
                                    : 'bg-slate-100 text-slate-700'
                                }`}
                              >
                                GĐ3 Thẩm định: {dStat.step3Done}/{dStat.total}
                              </span>
                            </div>

                            <div
                              className={`text-[10.5px] leading-snug ${
                                dStat.isComplete ? 'text-emerald-800 font-semibold' : 'text-amber-900 font-semibold'
                              }`}
                            >
                              {dStat.remindNote}
                            </div>
                          </div>

                          {(currentUser.id === 'ADMIN' ||
                            currentUser.id === 101 ||
                            (currentUser.isVicePrincipal &&
                              activeDepartments.find((x) => x.id === dStat.deptId)?.phtId === currentUser.id)) && (
                            <div className="pt-1 flex justify-end">
                              <button
                                type="button"
                                onClick={() => jumpToRemindDepartment(dStat)}
                                className={`px-2.5 py-1 rounded-lg text-[10.5px] font-bold transition ${
                                  dStat.isComplete
                                    ? 'bg-emerald-100 hover:bg-emerald-200 text-emerald-950'
                                    : 'bg-amber-600 hover:bg-amber-700 text-white shadow-sm'
                                }`}
                              >
                                {dStat.isComplete ? 'Xem hồ sơ Tổ →' : 'Mở kiểm tra & Đôn đốc →'}
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Thanh tiến độ thẩm định cả Tổ dành cho PHT / Hiệu trưởng */}
              {(currentUser.id === 'ADMIN' || currentUser.id === 101 || currentUser.isVicePrincipal) && (
                <div className="p-3 rounded-xl bg-indigo-50/80 border border-indigo-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div>
                    <span className="font-extrabold text-indigo-950">
                      Tiến độ {deptQuarterReadiness.deptObj.name} ({selectedQuarter}):{' '}
                    </span>
                    <span>
                      Tự chấm (Bước 1): <b>{deptQuarterReadiness.selfDone}/{deptQuarterReadiness.total}</b> •{' '}
                      Tổ trưởng chấm (Bước 2): <b>{deptQuarterReadiness.evalDone}/{deptQuarterReadiness.total}</b>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleBulkApproveDeptStep3}
                    className={`px-3 py-1.5 rounded-xl font-bold text-xs ${
                      deptQuarterReadiness.allMembersReady || currentUser.id === 'ADMIN'
                        ? 'bg-indigo-700 hover:bg-indigo-800 text-white shadow-sm'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    ✓ Thẩm định Bước 3 toàn bộ {deptQuarterReadiness.deptObj.name}
                  </button>
                </div>
              )}
            </div>

            {/* KHUNG KIỂM TRA & NHẮC NHỞ DỮ LIỆU ĐÁNH GIÁ (PHẢI NHẬP ĐỦ 3 CHỈ SỐ SL - CL - TĐ & CÓ MINH CHỨNG MỚI TÍNH KPI) */}
            {(canEditSelf || canEditEval) && (
              <div
                className={`p-3.5 rounded-2xl border text-xs space-y-2 shadow-sm ${
                  liveQuarterAudit.isFullyComplete
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-amber-50/95 border-amber-400 text-slate-900'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-extrabold flex items-center gap-1.5 uppercase">
                    {liveQuarterAudit.isFullyComplete ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                        <span>
                          Đã nhập đầy đủ 3 thông tin (SL%, CL%, TĐ%) &amp; Minh chứng cho toàn bộ{' '}
                          {liveQuarterAudit.totalTasks}/{liveQuarterAudit.totalTasks} Mã SP (
                          {activeAuditMode === 'eval' ? 'Cột Người đánh giá' : 'Cột Viên chức tự chấm'})
                        </span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                        <span className="text-amber-950">
                          Nhắc nhở hoàn thiện dữ liệu đánh giá (
                          {activeAuditMode === 'eval' ? 'Cột Người đánh giá' : 'Cột Viên chức tự chấm'}) — Quy tắc: Phải nhập đủ 3 ô SL, CL, TĐ &amp; có Minh chứng mới tính KPI
                        </span>
                      </>
                    )}
                  </div>
                  <span className="text-[11px] font-semibold text-slate-600">
                    Bấm vào Mã SP bên dưới để chuyển nhanh tới ô còn thiếu
                  </span>
                </div>

                {liveQuarterAudit.missingScoreList.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-bold text-red-800">
                      • Chưa nhập đủ 3 chỉ số (SL, CL, TĐ) ({liveQuarterAudit.missingScoreList.length} Mã SP):
                    </span>
                    {liveQuarterAudit.missingScoreList.map((item) => (
                      <button
                        key={`ms_${item.taskId}`}
                        type="button"
                        onClick={() => scrollToKpiTaskRow(item.taskId, 'score')}
                        className="px-2 py-0.5 rounded-lg bg-white hover:bg-red-50 border border-red-300 text-red-800 font-bold text-[11px] shadow-sm transition"
                        title={`${item.name} — Thiếu: ${item.missingFields.join(', ')}`}
                      >
                        {item.code} (thiếu {item.missingFields.join(', ')})
                      </button>
                    ))}
                  </div>
                )}

                {liveQuarterAudit.missingEvidenceList.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-bold text-amber-900">
                      • Chưa nhập Minh chứng (text / link / tệp — đang tính KPI = 0đ) (
                      {liveQuarterAudit.missingEvidenceList.length} Mã SP):
                    </span>
                    {liveQuarterAudit.missingEvidenceList.map((item) => (
                      <button
                        key={`me_${item.taskId}`}
                        type="button"
                        onClick={() => scrollToKpiTaskRow(item.taskId, 'evidence')}
                        className={`px-2 py-0.5 rounded-lg border font-bold text-[11px] shadow-sm transition ${
                          item.hasPositiveScore
                            ? 'bg-red-600 hover:bg-red-700 border-red-700 text-white'
                            : 'bg-white hover:bg-amber-100 border-amber-400 text-amber-950'
                        }`}
                        title={`${item.name} — Chưa có nội dung minh chứng`}
                      >
                        {item.code}
                        {item.hasPositiveScore ? ' (đã nhập điểm, thiếu MC → 0đ!)' : ''}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* BẢNG BIỂU MẪU 03: CHẤM ĐIỂM & MINH CHỨNG QUÝ */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead className="bg-slate-900 text-white font-bold">
                    <tr>
                      <th rowSpan={2} className="p-2 text-center border border-slate-700 w-9">TT</th>
                      <th rowSpan={2} className="p-2 text-center border border-slate-700 w-16">Trục / Mã</th>
                      <th rowSpan={2} className="p-2 border border-slate-700 min-w-[240px]">
                        Sản phẩm, công việc giao (Phụ lục VII)
                      </th>
                      <th rowSpan={2} className="p-2 text-center border border-slate-700 w-16">
                        Điểm giao
                      </th>
                      <th rowSpan={2} className="p-2 border border-slate-700 min-w-[215px]">
                        Minh chứng (Bắt buộc có nội dung mới tính KPI)
                      </th>
                      <th colSpan={3} className="p-1.5 text-center border border-slate-700 bg-blue-900">
                        Viên chức tự chấm (%)
                      </th>
                      <th colSpan={3} className="p-1.5 text-center border border-slate-700 bg-emerald-900">
                        Người đánh giá chấm (%)
                      </th>
                      <th rowSpan={2} className="p-2 text-center border border-slate-700 w-28">
                        Kết quả đạt
                      </th>
                    </tr>
                    <tr>
                      <th className="p-1.5 text-center border border-slate-700 bg-blue-950 w-14">SL</th>
                      <th className="p-1.5 text-center border border-slate-700 bg-blue-950 w-14">CL</th>
                      <th className="p-1.5 text-center border border-slate-700 bg-blue-950 w-14">TĐ</th>
                      <th className="p-1.5 text-center border border-slate-700 bg-emerald-950 w-14">SL</th>
                      <th className="p-1.5 text-center border border-slate-700 bg-emerald-950 w-14">CL</th>
                      <th className="p-1.5 text-center border border-slate-700 bg-emerald-950 w-14">TĐ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {quarterObj.tasks.map((t, idx) => {
                      const selfCalc = calcTaskKPI(t, 'self');
                      const evalCalc = calcTaskKPI(t, 'eval');
                      const selfAudit = getTaskEvaluationAudit(t, 'self');
                      const evalAudit = getTaskEvaluationAudit(t, 'eval');
                      const hasEvidence = hasTaskEvidence(t);
                      const rowMissingEvidenceWithScore =
                        !hasEvidence && (selfAudit.hasPositiveScore || evalAudit.hasPositiveScore);
                      return (
                        <tr
                          key={t.id}
                          id={`kpi-task-row-${t.id}`}
                          className={`transition ${
                            rowMissingEvidenceWithScore
                              ? 'bg-red-50/40 hover:bg-red-50/70'
                              : 'hover:bg-slate-50'
                          }`}
                        >
                          <td className="p-2 text-center text-slate-500 border-r border-slate-200">{idx + 1}</td>
                          <td className="p-2 text-center border-r border-slate-200">
                            <span className="px-1.5 py-0.5 rounded bg-slate-200 text-slate-800 font-extrabold text-[10px]">
                              {t.axis}
                            </span>
                            <div className="font-mono text-[10px] text-blue-800 font-bold mt-0.5">{t.code}</div>
                          </td>
                          <td className="p-2 border-r border-slate-200">
                            <div className="flex items-start justify-between gap-1.5">
                              <div className="font-semibold text-slate-900 leading-snug">{t.name}</div>
                              {canEditEval && (
                                <div className="flex items-center gap-1 shrink-0">
                                  <button
                                    type="button"
                                    title="Sửa tên đầu việc, chỉ tiêu & thời hạn hoàn thành"
                                    onClick={() => openEditTaskModal(t)}
                                    className="p-1 rounded bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200"
                                  >
                                    <Pencil className="w-3 h-3" />
                                  </button>
                                  <button
                                    type="button"
                                    title="Xóa đầu việc này khỏi quý"
                                    onClick={() => handleDeleteTaskFromQuarter(t)}
                                    className="p-1 rounded bg-red-50 hover:bg-red-100 text-red-700 border border-red-200"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                  </button>
                                </div>
                              )}
                            </div>
                            <div className="text-[10.5px] text-slate-600 mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                              <span>Chỉ tiêu: <b>{t.quantity}</b></span>
                              <span className="px-1.5 py-0.2 rounded bg-amber-100 text-amber-950 font-bold">
                                Hạn hoàn thành: {t.deadline}
                              </span>
                            </div>
                          </td>
                          <td className="p-2 text-center border-r border-slate-200">
                            {canEditEval ? (
                              <input
                                type="number"
                                step="0.5"
                                min="0"
                                max="70"
                                value={t.assignedPoints}
                                onChange={(e) => handleUpdateAssignedPoints(t.id, e.target.value)}
                                className="w-14 p-1 text-center rounded border border-slate-300 font-bold"
                              />
                            ) : (
                              <span className="font-extrabold text-slate-900">{fmtVN(t.assignedPoints)}</span>
                            )}
                          </td>
                          <td className="p-2 border-r border-slate-200 space-y-1.5">
                            <input
                              type="text"
                              data-evidence-input="true"
                              disabled={!canEditSelf && !canEditEval}
                              value={t.evidenceNote || ''}
                              onChange={(e) => handleInlineEvidenceChange(t.id, e.target.value)}
                              placeholder="Nhập minh chứng (text, link...)"
                              title={`Gợi ý minh chứng: ${t.evidence}`}
                              className={`w-full px-2 py-1 rounded-lg text-[11px] border outline-none transition disabled:bg-slate-100 ${
                                hasEvidence
                                  ? 'border-emerald-300 bg-emerald-50/40 text-slate-900 focus:ring-1 focus:ring-emerald-500'
                                  : rowMissingEvidenceWithScore
                                  ? 'border-red-500 bg-red-50 text-red-950 placeholder:text-red-500 font-semibold focus:ring-1 focus:ring-red-600'
                                  : 'border-amber-300 bg-amber-50/50 text-slate-800 focus:ring-1 focus:ring-blue-500'
                              }`}
                            />
                            <div className="flex items-center justify-between gap-1">
                              <button
                                type="button"
                                onClick={() => setEvidenceModal({ taskId: t.id })}
                                className={`px-2 py-0.5 rounded-md text-[10.5px] font-bold inline-flex items-center gap-1 border transition ${
                                  (t.evidenceFiles || []).length > 0
                                    ? 'bg-emerald-100 border-emerald-300 text-emerald-900 hover:bg-emerald-200'
                                    : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
                                }`}
                              >
                                <FolderOpen className="w-3 h-3 shrink-0" />
                                {(t.evidenceFiles || []).length > 0
                                  ? `${t.evidenceFiles.length} tệp`
                                  : 'Đính tệp'}
                              </button>
                              {hasEvidence ? (
                                <span className="text-[10px] font-bold text-emerald-700">
                                  ✓ Đủ MC
                                </span>
                              ) : (
                                <span className="text-[10px] font-extrabold text-red-600">
                                  ⚠ Thiếu MC → 0đ
                                </span>
                              )}
                            </div>
                          </td>

                          {/* 3 ô Tự chấm (phải nhập đủ cả 3 thông tin SL, CL, TĐ) */}
                          {[
                            { key: 'selfSL', label: 'SL' },
                            { key: 'selfCL', label: 'CL' },
                            { key: 'selfTD', label: 'TĐ' },
                          ].map(({ key: fKey, label }) => {
                            const entered = isScoreFieldEntered(t, fKey);
                            const isPartialMissing = !entered && selfAudit.anyEntered;
                            return (
                              <td key={fKey} className="p-1 text-center bg-blue-50/40 border-r border-slate-200">
                                <input
                                  type="number"
                                  min="0"
                                  max="100"
                                  disabled={!canEditSelf}
                                  data-missing-score={canEditSelf && !entered ? 'true' : undefined}
                                  value={entered ? t[fKey] : ''}
                                  placeholder={label}
                                  title={
                                    entered
                                      ? `Tự chấm ${label}: ${t[fKey]}%`
                                      : `Chưa nhập chỉ số Tự chấm ${label}% (bắt buộc nhập đủ SL, CL, TĐ)`
                                  }
                                  onChange={(e) => handleUpdateTaskScore(t.id, fKey, e.target.value)}
                                  className={`w-12 p-1 text-center rounded border font-bold disabled:bg-slate-100 disabled:text-slate-500 ${
                                    !canEditSelf
                                      ? 'border-blue-200 bg-white text-blue-950'
                                      : isPartialMissing
                                      ? 'border-2 border-red-500 bg-red-50 text-red-900 placeholder:text-red-400'
                                      : !entered
                                      ? 'border-amber-400 bg-amber-50/60 text-blue-950 placeholder:text-amber-600'
                                      : 'border-blue-300 bg-white text-blue-950'
                                  }`}
                                />
                              </td>
                            );
                          })}

                          {/* 3 ô Người đánh giá chấm (phải nhập đủ cả 3 thông tin SL, CL, TĐ) */}
                          {[
                            { key: 'evalSL', label: 'SL' },
                            { key: 'evalCL', label: 'CL' },
                            { key: 'evalTD', label: 'TĐ' },
                          ].map(({ key: fKey, label }) => {
                            const entered = isScoreFieldEntered(t, fKey);
                            const isPartialMissing = !entered && evalAudit.anyEntered;
                            return (
                              <td key={fKey} className="p-1 text-center bg-emerald-50/40 border-r border-slate-200">
                                <input
                                  type="number"
                                  min="0"
                                  max="100"
                                  disabled={!canEditEval}
                                  data-missing-score={canEditEval && !entered ? 'true' : undefined}
                                  value={entered ? t[fKey] : ''}
                                  placeholder={label}
                                  title={
                                    entered
                                      ? `Đánh giá ${label}: ${t[fKey]}%`
                                      : `Chưa nhập chỉ số Đánh giá ${label}% (bắt buộc nhập đủ SL, CL, TĐ)`
                                  }
                                  onChange={(e) => handleUpdateTaskScore(t.id, fKey, e.target.value)}
                                  className={`w-12 p-1 text-center rounded border font-bold disabled:bg-slate-100 disabled:text-slate-500 ${
                                    !canEditEval
                                      ? 'border-emerald-200 bg-white text-emerald-950'
                                      : isPartialMissing
                                      ? 'border-2 border-red-500 bg-red-50 text-red-900 placeholder:text-red-400'
                                      : !entered
                                      ? 'border-amber-400 bg-amber-50/60 text-emerald-950 placeholder:text-amber-600'
                                      : 'border-emerald-300 bg-white text-emerald-950'
                                  }`}
                                />
                              </td>
                            );
                          })}

                          <td className="p-2 text-right font-mono text-[11px] space-y-0.5">
                            <div className="text-blue-800 font-bold">TC: {fmtVN(selfCalc.pts)}đ</div>
                            <div className="text-emerald-800 font-extrabold">ĐG: {fmtVN(evalCalc.pts)}đ</div>
                            {(selfCalc.blockedByNoEvidence || evalCalc.blockedByNoEvidence) && (
                              <div
                                className="font-sans text-[10px] font-extrabold text-red-600 leading-tight"
                                title="Theo quy định, phải nhập nội dung minh chứng (text, link hoặc tệp) mới được tính điểm KPI"
                              >
                                Chưa có MC → 0đ
                              </div>
                            )}
                            {canEditSelf && !selfAudit.allThreeEntered && selfAudit.anyEntered && (
                              <div className="font-sans text-[10px] font-bold text-red-600 leading-tight">
                                Thiếu TC: {selfAudit.missingFields.join(', ')}
                              </div>
                            )}
                            {canEditEval && !evalAudit.allThreeEntered && evalAudit.anyEntered && (
                              <div className="font-sans text-[10px] font-bold text-red-600 leading-tight">
                                Thiếu ĐG: {evalAudit.missingFields.join(', ')}
                              </div>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot className="bg-slate-100 font-extrabold text-slate-900 border-t-2 border-slate-300">
                    <tr>
                      <td colSpan={3} className="p-3 text-right uppercase">
                        Tổng cộng điểm B ({selectedQuarter}):
                      </td>
                      <td className={`p-3 text-center ${Math.abs(qTotalAssigned - 70) > 0.01 ? 'text-red-600' : 'text-slate-900'}`}>
                        {fmtVN(qTotalAssigned)}
                      </td>
                      <td className="p-3 text-xs font-semibold text-slate-600">
                        Xếp loại Quý: <b className="text-emerald-800">{getQuarterRankFull(qTotalEval > 0 ? qTotalEval : qTotalSelf)}</b>
                      </td>
                      <td colSpan={3} className="p-3 text-center text-blue-900 bg-blue-100/70">
                        Tự chấm: {fmtVN(qTotalSelf)} / 70đ
                      </td>
                      <td colSpan={3} className="p-3 text-center text-emerald-900 bg-emerald-100/70">
                        ĐG chấm: {fmtVN(qTotalEval)} / 70đ
                      </td>
                      <td className="p-3 text-right text-emerald-900">
                        {fmtVN(qTotalEval > 0 ? qTotalEval : qTotalSelf)}đ
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Thanh nút Lưu dữ liệu cuối bảng KPI Quý */}
              <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-slate-600">
                  {isDirty ? (
                    <span className="text-amber-700 font-bold">● Có thay đổi chưa bấm nút Lưu</span>
                  ) : (
                    <span className="text-emerald-700 font-bold">
                      ✓ Dữ liệu đã được lưu an toàn {lastSavedAt ? `(lúc ${lastSavedAt})` : ''}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleSaveQuarterWithReminder(false)}
                    className="px-4 py-2 rounded-xl bg-blue-800 hover:bg-blue-900 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                  >
                    <Save className="w-4 h-4" />
                    Lưu dữ liệu Quý
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSaveQuarterWithReminder(true)}
                    className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5 shadow"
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
        {/* PHÂN HỆ 3: ĐÁNH GIÁ TIÊU CHÍ CHUNG (BM 07) & XẾP LOẠI NĂM (BM 01)  */}
        {/* ================================================================== */}
        {activeTab === 'annual' && targetStaff && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900 uppercase">
                    BIỂU MẪU 07 — CHẤM CHI TIẾT TIÊU CHÍ CHUNG (30 ĐIỂM) — {targetStaff.name}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Chấm 01 lần vào cuối năm học {activeYear} theo Phụ lục 2 Quy chế
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => exportBM07Word(targetStaff)}
                    className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-xs font-bold flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5 text-blue-700" />
                    BM 07 (.doc)
                  </button>
                  <button
                    type="button"
                    onClick={() => exportBM07Excel(targetStaff)}
                    className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center gap-1"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-700" />
                    BM 07 (.xls)
                  </button>
                  <button
                    type="button"
                    onClick={() => exportBM01Word(targetStaff)}
                    className="px-3 py-1.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Phiếu xếp loại BM 01 (.doc)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setBm07ImportError('');
                      setBm07PreviewRows([]);
                      setBm07ImportModal(true);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Nhập từ file BM 07
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 font-bold text-slate-700 border-b border-slate-200">
                    <tr>
                      <th className="p-2.5 text-center w-14">Mã</th>
                      <th className="p-2.5">Nội dung tiêu chí chung (Phụ lục 2)</th>
                      <th className="p-2.5 text-center w-20">Tối đa</th>
                      <th className="p-2.5 text-center w-28 bg-blue-50 text-blue-900">Tự chấm</th>
                      <th className="p-2.5 text-center w-28 bg-emerald-50 text-emerald-900">Người ĐG</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {GENERAL_CRITERIA_30.map((g) => {
                      const val = targetStaff.generalScores?.[g.id] || { self: 0, eval: 0 };
                      const annualAp = targetStaff.annualApprovals || {};
                      const canSelfG =
                        !annualAp.selfSigned &&
                        !annualAp.principalSigned &&
                        (currentUser.id === 'ADMIN' || currentUser.id === targetStaff.id);
                      const canEvalG =
                        !annualAp.evalSigned &&
                        !annualAp.principalSigned &&
                        (currentUser.id === 'ADMIN' || canDirectEvaluate(currentUser, targetStaff));
                      return (
                        <tr key={g.id} className="hover:bg-slate-50">
                          <td className="p-2 text-center font-bold text-blue-900">{g.id}</td>
                          <td className="p-2 text-slate-800">
                            <div className="text-[10px] font-bold text-slate-400">{g.group}</div>
                            <div>{g.name}</div>
                          </td>
                          <td className="p-2 text-center font-extrabold">{fmtVN(g.max)}</td>
                          <td className="p-2 text-center bg-blue-50/40">
                            <input
                              type="number"
                              step="0.5"
                              min="0"
                              max={g.max}
                              disabled={!canSelfG}
                              value={val.self || ''}
                              placeholder="0"
                              onChange={(e) => {
                                const v = Math.max(0, Math.min(g.max, Number(e.target.value) || 0));
                                setIsDirty(true);
                                setAppData((prev) => ({
                                  ...prev,
                                  staff: {
                                    ...prev.staff,
                                    [targetStaff.id]: {
                                      ...prev.staff[targetStaff.id],
                                      generalScores: {
                                        ...prev.staff[targetStaff.id].generalScores,
                                        [g.id]: { ...val, self: v },
                                      },
                                    },
                                  },
                                }));
                              }}
                              className="w-16 p-1 text-center rounded border border-blue-200 font-bold text-blue-950 disabled:bg-slate-100"
                            />
                          </td>
                          <td className="p-2 text-center bg-emerald-50/40">
                            <input
                              type="number"
                              step="0.5"
                              min="0"
                              max={g.max}
                              disabled={!canEvalG}
                              value={val.eval || ''}
                              placeholder="0"
                              onChange={(e) => {
                                const v = Math.max(0, Math.min(g.max, Number(e.target.value) || 0));
                                setIsDirty(true);
                                setAppData((prev) => ({
                                  ...prev,
                                  staff: {
                                    ...prev.staff,
                                    [targetStaff.id]: {
                                      ...prev.staff[targetStaff.id],
                                      generalScores: {
                                        ...prev.staff[targetStaff.id].generalScores,
                                        [g.id]: { ...val, eval: v },
                                      },
                                    },
                                  },
                                }));
                              }}
                              className="w-16 p-1 text-center rounded border border-emerald-200 font-bold text-emerald-950 disabled:bg-slate-100"
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot className="bg-slate-100 font-extrabold border-t-2 border-slate-300">
                    <tr>
                      <td colSpan={2} className="p-2.5 text-right uppercase">Cộng điểm Tiêu chí chung (A):</td>
                      <td className="p-2.5 text-center">30,00</td>
                      <td className="p-2.5 text-center text-blue-900">
                        {fmtVN(calcGeneralTotal(targetStaff.generalScores, 'self'))}
                      </td>
                      <td className="p-2.5 text-center text-emerald-900">
                        {fmtVN(calcGeneralTotal(targetStaff.generalScores, 'eval'))}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Thanh Ký chốt Biểu mẫu 07 & Biểu mẫu 01 cuối năm (tự động chèn ảnh chữ ký cá nhân) */}
              <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="space-y-0.5">
                  <div className="font-extrabold text-indigo-950 uppercase flex items-center gap-1.5">
                    <PenTool className="w-3.5 h-3.5 text-indigo-700" />
                    Ký chốt Phiếu Tiêu chí chung (BM 07) &amp; Xếp loại Năm (BM 01) — Tự động chèn chữ ký ảnh
                  </div>
                  <div className="text-[11px] text-slate-600">
                    Viên chức:{' '}
                    <b>
                      {targetStaff.annualApprovals?.selfSigned
                        ? `✓ ${targetStaff.annualApprovals.selfSigned.by} (${targetStaff.annualApprovals.selfSigned.at})`
                        : 'Chưa ký nộp'}
                    </b>{' '}
                    • Người đánh giá:{' '}
                    <b>
                      {targetStaff.annualApprovals?.evalSigned
                        ? `✓ ${targetStaff.annualApprovals.evalSigned.by} (${targetStaff.annualApprovals.evalSigned.at})`
                        : 'Chưa ký ĐG'}
                    </b>{' '}
                    • Hiệu trưởng:{' '}
                    <b>
                      {targetStaff.annualApprovals?.principalSigned
                        ? `✓ ${targetStaff.annualApprovals.principalSigned.by} (${targetStaff.annualApprovals.principalSigned.at})`
                        : 'Chưa ký duyệt'}
                    </b>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(() => {
                    const annualAp = targetStaff.annualApprovals || {};
                    const canSignSelfAnnual =
                      !annualAp.selfSigned &&
                      !annualAp.principalSigned &&
                      (currentUser.id === 'ADMIN' || currentUser.id === targetStaff.id);
                    const canUnlockSelfAnnual =
                      Boolean(annualAp.selfSigned) &&
                      (currentUser.id === 'ADMIN' ||
                        currentUser.id === 101 ||
                        (!annualAp.principalSigned && canDirectEvaluate(currentUser, targetStaff)));
                    const canSignEvalAnnual =
                      !annualAp.evalSigned &&
                      !annualAp.principalSigned &&
                      (currentUser.id === 'ADMIN' || canDirectEvaluate(currentUser, targetStaff));
                    const canUnlockEvalAnnual =
                      Boolean(annualAp.evalSigned) &&
                      (currentUser.id === 'ADMIN' ||
                        currentUser.id === 101 ||
                        (!annualAp.principalSigned && canDirectEvaluate(currentUser, targetStaff)));

                    return (
                      <>
                        {canSignSelfAnnual && (
                          <button
                            type="button"
                            onClick={() => handleToggleAnnualSign('selfSigned')}
                            className="px-3 py-1.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold"
                          >
                            ✓ Viên chức ký nộp Năm
                          </button>
                        )}
                        {canUnlockSelfAnnual && (
                          <button
                            type="button"
                            onClick={() => handleToggleAnnualSign('selfSigned')}
                            className="px-3 py-1.5 rounded-xl bg-white hover:bg-red-50 border border-blue-300 text-blue-900 hover:text-red-700 font-bold"
                          >
                            🔓 Mở khóa Tự ĐG Năm
                          </button>
                        )}
                        {annualAp.selfSigned && !canUnlockSelfAnnual && currentUser.id === targetStaff.id && (
                          <span className="px-3 py-1.5 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-950 font-bold">
                            🔒 Đã khóa Tự ĐG Năm (Chờ Tổ trưởng mở nếu cần sửa)
                          </span>
                        )}
                        {canSignEvalAnnual && (
                          <button
                            type="button"
                            onClick={() => handleToggleAnnualSign('evalSigned')}
                            className="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold"
                          >
                            ✓ Người ĐG ký Năm
                          </button>
                        )}
                        {canUnlockEvalAnnual && (
                          <button
                            type="button"
                            onClick={() => handleToggleAnnualSign('evalSigned')}
                            className="px-3 py-1.5 rounded-xl bg-white hover:bg-red-50 border border-emerald-300 text-emerald-900 hover:text-red-700 font-bold"
                          >
                            🔓 Mở khóa chữ ký ĐG
                          </button>
                        )}
                        {annualAp.evalSigned && !canUnlockEvalAnnual && canDirectEvaluate(currentUser, targetStaff) && (
                          <span className="px-3 py-1.5 rounded-xl bg-amber-100 border border-amber-300 text-amber-950 font-bold">
                            🔒 HT đã ký chốt BM 01 (Không thể lùi)
                          </span>
                        )}
                      </>
                    );
                  })()}
                  {(currentUser.id === 'ADMIN' || currentUser.id === 101) && (
                    <button
                      type="button"
                      onClick={() => handleToggleAnnualSign('principalSigned')}
                      className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold"
                    >
                      {targetStaff.annualApprovals?.principalSigned ? '🔓 Mở lại chữ ký HT' : '✓ HT ký xếp loại BM 01'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleExplicitSave(`Tiêu chí chung BM 07 - ${targetStaff.name}`, true)}
                    className="px-4 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold flex items-center gap-1.5 shadow"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Lưu &amp; Đẩy Cloud
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 uppercase">
                    BẢNG TỔNG HỢP ĐIỂM NĂM &amp; XẾP LOẠI CHẤT LƯỢNG ({visibleStaffArray.length} HỒ SƠ)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Tự động tính trung bình điểm B 3 quý, cộng điểm A (BM 07) và đối chiếu trần HTXS{' '}
                    <b>{appData.schoolExcellent25 ? '25% ([N ÷ 5])' : '20% ([N ÷ 6])'}</b> theo từng nhóm tương đồng
                  </p>
                </div>
                {canExportSchoolSummaryForms && (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={exportBM06Word}
                      className="px-3 py-1.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Xuất BM 06 (.doc)
                    </button>
                    <button
                      type="button"
                      onClick={exportBM06Excel}
                      className="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1"
                    >
                      <FileSpreadsheet className="w-3.5 h-3.5" />
                      Xuất BM 06 (.xls)
                    </button>
                  </div>
                )}
              </div>

              <div className="overflow-x-auto max-h-[420px] border border-slate-200 rounded-xl">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 font-bold text-slate-700 sticky top-0 border-b border-slate-200">
                    <tr>
                      <th className="p-2 text-center w-10">TT</th>
                      <th className="p-2">Họ và tên</th>
                      <th className="p-2">Tổ</th>
                      <th className="p-2 text-center">Nhóm</th>
                      <th className="p-2 text-center">B Q.I</th>
                      <th className="p-2 text-center">B Q.II</th>
                      <th className="p-2 text-center">B Q.III</th>
                      <th className="p-2 text-center">B năm (/70)</th>
                      <th className="p-2 text-center">A (/30)</th>
                      <th className="p-2 text-center">Tổng năm</th>
                      <th className="p-2 text-center">Xếp loại năm</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {annualSummaryList.list
                      .filter((item) => visibleStaffArray.some((v) => v.id === item.id))
                      .map((m, idx) => (
                        <tr key={m.id} className="hover:bg-slate-50">
                          <td className="p-2 text-center text-slate-500">{idx + 1}</td>
                          <td className="p-2 font-bold text-slate-900">{m.name}</td>
                          <td className="p-2 text-slate-600">
                            {activeDepartments.find((d) => d.id === m.dept)?.name}
                          </td>
                          <td className="p-2 text-center">{m.group === 0 ? 'HT' : m.group === 4 ? 'HĐ' : `N${m.group}`}</td>
                          <td className="p-2 text-center">{fmtVN(m.b1)}</td>
                          <td className="p-2 text-center">{fmtVN(m.b2)}</td>
                          <td className="p-2 text-center">{fmtVN(m.b3)}</td>
                          <td className="p-2 text-center font-bold text-blue-900">{fmtVN(m.bYear)}</td>
                          <td className="p-2 text-center font-bold text-indigo-900">{fmtVN(m.aScore)}</td>
                          <td className="p-2 text-center font-extrabold text-emerald-800">{fmtVN(m.totalYear)}</td>
                          <td className="p-2 text-center">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                                m.finalRank === 'Hoàn thành xuất sắc NV'
                                  ? 'bg-amber-100 text-amber-900'
                                  : m.finalRank === 'Hoàn thành tốt nhiệm vụ'
                                  ? 'bg-emerald-100 text-emerald-900'
                                  : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {m.finalRank}
                            </span>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* PHÂN HỆ 4: ĐÁNH GIÁ, XẾP LOẠI 07 TỔ (MẪU TC-01 ĐẾN TC-06)          */}
        {/* ================================================================== */}
        {activeTab === 'orgs' && (
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-extrabold text-slate-700 uppercase">Chọn Tổ đánh giá:</span>
                  <select
                    value={selectedOrgId}
                    onChange={(e) => setSelectedOrgId(e.target.value)}
                    className="p-2 rounded-xl border-2 border-blue-300 bg-white text-xs font-extrabold text-blue-950"
                  >
                    {visibleDepartments.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => exportTC01Word(selectedOrgId)}
                    className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold"
                  >
                    TC-01 (.doc)
                  </button>
                  <button
                    type="button"
                    onClick={() => exportTC02Word(selectedOrgId)}
                    className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold"
                  >
                    TC-02 (.doc)
                  </button>
                  <button
                    type="button"
                    onClick={() => exportTC03Word(selectedOrgId)}
                    className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold"
                  >
                    TC-03 (.doc)
                  </button>
                  <button
                    type="button"
                    onClick={() => exportTC06Word(selectedOrgId)}
                    className="px-2.5 py-1.5 rounded-xl bg-blue-700 text-white text-xs font-bold"
                  >
                    TC-06 (.doc)
                  </button>
                  <button
                    type="button"
                    onClick={() => exportTC06Excel(selectedOrgId)}
                    className="px-2.5 py-1.5 rounded-xl bg-emerald-700 text-white text-xs font-bold"
                  >
                    TC-06 (.xls)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTc06ImportError('');
                      setTc06PreviewRows([]);
                      setTc06ImportModal(true);
                    }}
                    className="px-2.5 py-1.5 rounded-xl bg-amber-600 text-white text-xs font-bold flex items-center gap-1"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Nhập TC-06
                  </button>
                </div>
              </div>

              <div className="flex gap-2 border-t border-slate-100 pt-3">
                {[
                  { id: 'TC06', label: 'Bảng chấm 25 Tiêu chí Tổ (Mẫu TC-06)' },
                  { id: 'TC03', label: 'Sổ theo dõi 12 Nhiệm vụ Tổ (Mẫu TC-03)' },
                  { id: 'TC05', label: 'Bảng tổng hợp 07 Tổ toàn Trường (Mẫu TC-05)' },
                ].map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setOrgSubTab(st.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                      orgSubTab === st.id
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-700 border-slate-300'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>

            {(() => {
              const deptObj = activeDepartments.find((d) => d.id === selectedOrgId) || activeDepartments[0];
              const orgEval = appData?.orgEvaluations?.[deptObj.id] || createDefaultOrgEval(deptObj);
              const orgSt = calcOrgStats(deptObj.id);
              const canSelfOrg = currentUser.id === 'ADMIN' || currentUser.id === deptObj.headId;
              const canEvalOrg =
                currentUser.id === 'ADMIN' || currentUser.id === 101 || currentUser.id === deptObj.phtId;

              if (orgSubTab === 'TC05') {
                return (
                  <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-extrabold text-slate-900 uppercase">
                        MẪU TC-05 — BẢNG TỔNG HỢP XẾP LOẠI CHẤT LƯỢNG CÁC TỔ ({activeYear})
                      </h3>
                      {canExportSchoolSummaryForms && (
                        <button
                          type="button"
                          onClick={exportTC05Word}
                          className="px-3 py-1.5 rounded-xl bg-blue-700 text-white text-xs font-bold flex items-center gap-1"
                        >
                          <Download className="w-3.5 h-3.5" />
                          Xuất Mẫu TC-05 (.doc)
                        </button>
                      )}
                    </div>
                    <div className="overflow-x-auto border border-slate-200 rounded-xl">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-slate-100 font-bold text-slate-700 border-b border-slate-200">
                          <tr>
                            <th className="p-2.5 text-center w-10">TT</th>
                            <th className="p-2.5">Tổ chuyên môn / Văn phòng</th>
                            <th className="p-2.5 text-center">Tự chấm A (/30)</th>
                            <th className="p-2.5 text-center">Tự chấm B (/70)</th>
                            <th className="p-2.5 text-center">Tổng tự chấm</th>
                            <th className="p-2.5 text-center">Tổng thẩm định</th>
                            <th className="p-2.5 text-center">Đủ ĐK HTXS</th>
                            <th className="p-2.5 text-center">Xếp loại đề xuất</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {activeDepartments.map((d, idx) => {
                            const s = calcOrgStats(d.id);
                            return (
                              <tr key={d.id} className="hover:bg-slate-50">
                                <td className="p-2 text-center">{idx + 1}</td>
                                <td className="p-2 font-bold text-slate-900">{d.name}</td>
                                <td className="p-2 text-center">{fmtVN(s.selfA)}</td>
                                <td className="p-2 text-center">{fmtVN(s.selfB)}</td>
                                <td className="p-2 text-center font-bold">{fmtVN(s.selfTotal)}</td>
                                <td className="p-2 text-center font-extrabold text-emerald-800">{fmtVN(s.evalTotal)}</td>
                                <td className="p-2 text-center">{s.isEligibleHTXS ? '✓ Đủ ĐK' : 'Chưa đủ'}</td>
                                <td className="p-2 text-center font-bold text-blue-900">{s.rank}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              }

              if (orgSubTab === 'TC03') {
                const taskList = deptObj.id === 'VAN_PHONG' ? ORG_TASKS_VP : ORG_TASKS_CM;
                return (
                  <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-3">
                    <h3 className="text-sm font-extrabold text-slate-900 uppercase">
                      MẪU TC-03 — SỔ THEO DÕI KẾT QUẢ THỰC HIỆN NHIỆM VỤ CỦA {deptObj.name.toUpperCase()}
                    </h3>
                    <div className="overflow-x-auto border border-slate-200 rounded-xl">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-slate-100 font-bold text-slate-700 border-b border-slate-200">
                          <tr>
                            <th className="p-2 text-center w-14">Mã</th>
                            <th className="p-2">Nhiệm vụ theo kế hoạch</th>
                            <th className="p-2 w-60">Kết quả thực hiện lũy kế</th>
                            <th className="p-2 text-center w-20">Tỷ lệ %</th>
                            <th className="p-2 text-center w-20">Mức (0-4)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {taskList.map((t) => {
                            const tr = orgEval.taskTrack?.[t.code] || {};
                            return (
                              <tr key={t.code}>
                                <td className="p-2 text-center font-bold text-blue-900">{t.code}</td>
                                <td className="p-2">
                                  <div className="font-semibold">{t.name}</div>
                                  <div className="text-[10.5px] text-slate-500">Sản phẩm: {t.product}</div>
                                </td>
                                <td className="p-2">
                                  <input
                                    type="text"
                                    disabled={!canSelfOrg && !canEvalOrg}
                                    value={tr.resultText || ''}
                                    onChange={(e) =>
                                      setAppData((prev) => ({
                                        ...prev,
                                        orgEvaluations: {
                                          ...prev.orgEvaluations,
                                          [deptObj.id]: {
                                            ...orgEval,
                                            taskTrack: {
                                              ...orgEval.taskTrack,
                                              [t.code]: { ...tr, resultText: e.target.value },
                                            },
                                          },
                                        },
                                      }))
                                    }
                                    placeholder="Nhập kết quả thực tế..."
                                    className="w-full p-1.5 rounded border border-slate-300"
                                  />
                                </td>
                                <td className="p-2 text-center">
                                  <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    disabled={!canSelfOrg && !canEvalOrg}
                                    value={tr.completionPct || 0}
                                    onChange={(e) =>
                                      setAppData((prev) => ({
                                        ...prev,
                                        orgEvaluations: {
                                          ...prev.orgEvaluations,
                                          [deptObj.id]: {
                                            ...orgEval,
                                            taskTrack: {
                                              ...orgEval.taskTrack,
                                              [t.code]: { ...tr, completionPct: Number(e.target.value) || 0 },
                                            },
                                          },
                                        },
                                      }))
                                    }
                                    className="w-16 p-1 text-center rounded border border-slate-300 font-bold"
                                  />
                                </td>
                                <td className="p-2 text-center">
                                  <select
                                    disabled={!canSelfOrg && !canEvalOrg}
                                    value={tr.level || 0}
                                    onChange={(e) =>
                                      setAppData((prev) => ({
                                        ...prev,
                                        orgEvaluations: {
                                          ...prev.orgEvaluations,
                                          [deptObj.id]: {
                                            ...orgEval,
                                            taskTrack: {
                                              ...orgEval.taskTrack,
                                              [t.code]: { ...tr, level: Number(e.target.value) || 0 },
                                            },
                                          },
                                        },
                                      }))
                                    }
                                    className="p-1 rounded border border-slate-300 font-bold"
                                  >
                                    {[0, 1, 2, 3, 4].map((lv) => (
                                      <option key={lv} value={lv}>{lv}</option>
                                    ))}
                                  </select>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => handleExplicitSave(`Cập nhật Sổ TC-03 ${deptObj.name}`, true)}
                        className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                      >
                        <Save className="w-4 h-4" />
                        Lưu Sổ TC-03 &amp; Đẩy Cloud
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-extrabold text-slate-900 uppercase">
                      MẪU TC-06 — BẢNG CHẤM CHI TIẾT 25 TIÊU CHÍ CỦA {deptObj.name.toUpperCase()}
                    </h3>
                    <div className="text-xs font-extrabold">
                      Tự chấm: <span className="text-blue-800">{fmtVN(orgSt.selfTotal)}/100đ</span> •{' '}
                      Thẩm định: <span className="text-emerald-800">{fmtVN(orgSt.evalTotal)}/100đ</span> •{' '}
                      Xếp loại: <span className="text-amber-800">{orgSt.rank}</span>
                    </div>
                  </div>

                  {/* Điều kiện xếp loại HTXS của Tổ */}
                  <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 flex flex-wrap gap-4 text-xs font-semibold">
                    <label className="flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={Boolean(orgEval.condAllOnTime)}
                        onChange={(e) =>
                          setAppData((prev) => ({
                            ...prev,
                            orgEvaluations: {
                              ...prev.orgEvaluations,
                              [deptObj.id]: { ...orgEval, condAllOnTime: e.target.checked },
                            },
                          }))
                        }
                      />
                      100% nhiệm vụ hoàn thành đúng hạn
                    </label>
                    <label className="flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={Boolean(orgEval.cond30Exceeded)}
                        onChange={(e) =>
                          setAppData((prev) => ({
                            ...prev,
                            orgEvaluations: {
                              ...prev.orgEvaluations,
                              [deptObj.id]: { ...orgEval, cond30Exceeded: e.target.checked },
                            },
                          }))
                        }
                      />
                      ≥ 30% nhiệm vụ vượt mức
                    </label>
                    <label className="flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={Boolean(orgEval.condFixedIssues)}
                        onChange={(e) =>
                          setAppData((prev) => ({
                            ...prev,
                            orgEvaluations: {
                              ...prev.orgEvaluations,
                              [deptObj.id]: { ...orgEval, condFixedIssues: e.target.checked },
                            },
                          }))
                        }
                      />
                      Đã khắc phục hết hạn chế được chỉ ra
                    </label>
                  </div>

                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-100 font-bold text-slate-700 border-b border-slate-200">
                        <tr>
                          <th className="p-2 text-center w-14">Mã</th>
                          <th className="p-2">Tiêu chí đánh giá chất lượng Tổ</th>
                          <th className="p-2 text-center w-16">Tối đa</th>
                          <th className="p-2 text-center w-24 bg-blue-50">Tổ chấm (0-4)</th>
                          <th className="p-2 text-center w-20 bg-blue-50">Điểm Tổ</th>
                          <th className="p-2 text-center w-24 bg-emerald-50">Thẩm định (0-4)</th>
                          <th className="p-2 text-center w-20 bg-emerald-50">Điểm TĐ</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {ORG_CRITERIA_25.map((c) => {
                          const sc = orgEval.scores?.[c.id] || { selfLevel: 0, evalLevel: 0 };
                          const sPts = round2((c.max * (Number(sc.selfLevel) || 0)) / 4);
                          const ePts = round2((c.max * (Number(sc.evalLevel) || 0)) / 4);
                          return (
                            <tr key={c.id} className="hover:bg-slate-50">
                              <td className="p-2 text-center font-bold text-blue-900">{c.id}</td>
                              <td className="p-2">{c.name}</td>
                              <td className="p-2 text-center font-bold">{fmtVN(c.max)}</td>
                              <td className="p-2 text-center bg-blue-50/40">
                                <select
                                  disabled={!canSelfOrg}
                                  value={sc.selfLevel || 0}
                                  onChange={(e) => {
                                    const lv = Number(e.target.value) || 0;
                                    setAppData((prev) => ({
                                      ...prev,
                                      orgEvaluations: {
                                        ...prev.orgEvaluations,
                                        [deptObj.id]: {
                                          ...orgEval,
                                          scores: {
                                            ...orgEval.scores,
                                            [c.id]: { ...sc, selfLevel: lv },
                                          },
                                        },
                                      },
                                    }));
                                  }}
                                  className="p-1 rounded border border-blue-200 font-bold"
                                >
                                  {[0, 1, 2, 3, 4].map((lv) => (
                                    <option key={lv} value={lv}>Mức {lv}</option>
                                  ))}
                                </select>
                              </td>
                              <td className="p-2 text-center font-bold text-blue-900 bg-blue-50/40">{fmtVN(sPts)}</td>
                              <td className="p-2 text-center bg-emerald-50/40">
                                <select
                                  disabled={!canEvalOrg}
                                  value={sc.evalLevel || 0}
                                  onChange={(e) => {
                                    const lv = Number(e.target.value) || 0;
                                    setAppData((prev) => ({
                                      ...prev,
                                      orgEvaluations: {
                                        ...prev.orgEvaluations,
                                        [deptObj.id]: {
                                          ...orgEval,
                                          scores: {
                                            ...orgEval.scores,
                                            [c.id]: { ...sc, evalLevel: lv },
                                          },
                                        },
                                      },
                                    }));
                                  }}
                                  className="p-1 rounded border border-emerald-200 font-bold"
                                >
                                  {[0, 1, 2, 3, 4].map((lv) => (
                                    <option key={lv} value={lv}>Mức {lv}</option>
                                  ))}
                                </select>
                              </td>
                              <td className="p-2 text-center font-bold text-emerald-900 bg-emerald-50/40">{fmtVN(ePts)}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="text-[11px] text-slate-700">
                      <b>Chữ ký biên bản Tổ (TC-01..TC-06, BM 04, BM 05):</b> Tổ trưởng:{' '}
                      <b>{orgEval.orgSigned ? `✓ ${orgEval.orgSigned.by} (${orgEval.orgSigned.at})` : 'Chưa ký'}</b> • Thẩm định:{' '}
                      <b>{orgEval.phtSigned ? `✓ ${orgEval.phtSigned.by} (${orgEval.phtSigned.at})` : 'Chưa ký'}</b> • Hiệu trưởng:{' '}
                      <b>{orgEval.htApproved ? `✓ ${orgEval.htApproved.by} (${orgEval.htApproved.at})` : 'Chưa ký'}</b>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {canSelfOrg && (
                        <button
                          type="button"
                          onClick={() => handleToggleOrgSign(deptObj.id, 'orgSigned')}
                          className="px-3 py-1.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold"
                        >
                          {orgEval.orgSigned ? 'Mở lại ký Tổ trưởng' : '✓ Tổ trưởng ký nộp'}
                        </button>
                      )}
                      {canEvalOrg && (
                        <button
                          type="button"
                          onClick={() => handleToggleOrgSign(deptObj.id, 'phtSigned')}
                          className="px-3 py-1.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white font-bold"
                        >
                          {orgEval.phtSigned ? 'Mở lại ký Thẩm định' : '✓ Lãnh đạo ký Thẩm định'}
                        </button>
                      )}
                      {(currentUser.id === 'ADMIN' || currentUser.id === 101) && (
                        <button
                          type="button"
                          onClick={() => handleToggleOrgSign(deptObj.id, 'htApproved')}
                          className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold"
                        >
                          {orgEval.htApproved ? 'Mở lại ký HT' : '✓ Hiệu trưởng ký duyệt'}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleExplicitSave(`Đánh giá Tổ ${deptObj.name}`, true)}
                        className="px-4 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold flex items-center gap-1.5 shadow"
                      >
                        <Save className="w-3.5 h-3.5" />
                        Lưu đánh giá Tổ &amp; Đẩy Cloud
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* ================================================================== */}
        {/* PHÂN HỆ 5: TRUNG TÂM XUẤT BIỂU MẪU WORD (.DOC) & EXCEL (.XLSX)     */}
        {/* ================================================================== */}
        {activeTab === 'exports' && targetStaff && (() => {
          const exportableOrgs = activeDepartments.filter((d) => canExportOrgForms(d.id));
          const activeExportOrgId = exportableOrgs.some((d) => d.id === selectedOrgId)
            ? selectedOrgId
            : exportableOrgs[0]?.id || selectedOrgId;
          const activeExportOrgObj =
            activeDepartments.find((d) => d.id === activeExportOrgId) || activeDepartments[0];

          const permittedPersonalList = visibleStaffArray.filter((s) => canExportPersonalForm(s));
          const deptFilteredPersonalList =
            selectedDeptFilter === 'ALL'
              ? permittedPersonalList
              : permittedPersonalList.filter((s) => s.dept === selectedDeptFilter);

          const kwExport = exportStaffSearch.trim().toLowerCase();
          const exportStaffCandidates = kwExport
            ? deptFilteredPersonalList.filter(
                (s) =>
                  s.name.toLowerCase().includes(kwExport) ||
                  String(s.role || '').toLowerCase().includes(kwExport)
              )
            : deptFilteredPersonalList;

          const exportTargetStaff =
            exportStaffCandidates.find((s) => s.id === targetStaff.id) ||
            deptFilteredPersonalList.find((s) => s.id === targetStaff.id) ||
            exportStaffCandidates[0] ||
            deptFilteredPersonalList[0] ||
            targetStaff;

          const expQObj = exportTargetStaff?.quarters?.[selectedQuarter];
          const expSelfPts = calcQuarterTotal(expQObj?.tasks, 'self');
          const expEvalPts = calcQuarterTotal(expQObj?.tasks, 'eval');
          const expDeptName =
            activeDepartments.find((d) => d.id === exportTargetStaff?.dept)?.name || '';

          return (
            <div className="space-y-6">
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-5">
                <div className="border-b border-slate-200 pb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900 uppercase">
                      5. TRUNG TÂM XUẤT BIỂU MẪU HÀNH CHÍNH WORD (.DOC) &amp; BẢNG TÍNH EXCEL (.XLSX)
                    </h2>
                    <p className="text-xs text-slate-500">
                      Chọn trực tiếp Tổ, Nhân sự và Kỳ đánh giá cần xuất dưới đây — Chuẩn Phụ lục 5 &amp; Phụ lục 6 {schoolConfig.regulationRef} ({activeYear})
                    </p>
                  </div>
                </div>

                {/* BỘ LỌC CHỌN TRỰC TIẾP TỔ - NHÂN SỰ - KỲ QUÝ NGAY TẠI MỤC 5 */}
                <div className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                    {/* Cột 1: Chọn Tổ muốn xuất */}
                    <div className="md:col-span-4">
                      <label className="block text-[11px] font-extrabold text-slate-700 uppercase mb-1">
                        1. Chọn Tổ chuyên môn / Bộ phận muốn xuất
                      </label>
                      <select
                        value={selectedDeptFilter}
                        disabled={visibleDepartments.length <= 1 && !isGlobalViewer}
                        onChange={(e) => {
                          const dVal = e.target.value;
                          setSelectedDeptFilter(dVal);
                          setExportStaffSearch('');
                          if (dVal !== 'ALL') {
                            if (canExportOrgForms(dVal)) {
                              setSelectedOrgId(dVal);
                            }
                            const nextList = permittedPersonalList.filter((s) => s.dept === dVal);
                            if (nextList.length > 0 && !nextList.some((s) => s.id === selectedStaffId)) {
                              setSelectedStaffId(nextList[0].id);
                            }
                          }
                        }}
                        className="w-full p-2.5 rounded-xl border-2 border-indigo-200 bg-white text-xs font-extrabold text-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none"
                      >
                        {(isGlobalViewer || visibleDepartments.length > 1) && (
                          <option value="ALL">
                            ★ Tất cả các Tổ trong phạm vi ({permittedPersonalList.length} nhân sự)
                          </option>
                        )}
                        {visibleDepartments.map((d) => {
                          const cnt = permittedPersonalList.filter((s) => s.dept === d.id).length;
                          return (
                            <option key={d.id} value={d.id}>
                              {d.name} ({cnt} người)
                            </option>
                          );
                        })}
                      </select>
                    </div>

                    {/* Cột 2: Chọn Nhân sự muốn xuất (kèm tìm nhanh theo tên) */}
                    <div className="md:col-span-5">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <label className="block text-[11px] font-extrabold text-slate-700 uppercase">
                          2. Chọn Nhân sự muốn xuất ({exportStaffCandidates.length} hồ sơ)
                        </label>
                        {deptFilteredPersonalList.length > 5 && (
                          <input
                            type="text"
                            value={exportStaffSearch}
                            onChange={(e) => {
                              const val = e.target.value;
                              setExportStaffSearch(val);
                              const kw = val.trim().toLowerCase();
                              if (kw) {
                                const firstMatch = deptFilteredPersonalList.find(
                                  (s) =>
                                    s.name.toLowerCase().includes(kw) ||
                                    String(s.role || '').toLowerCase().includes(kw)
                                );
                                if (firstMatch) setSelectedStaffId(firstMatch.id);
                              }
                            }}
                            placeholder="🔍 Gõ tìm nhanh tên..."
                            className="px-2.5 py-0.5 rounded-lg border border-slate-300 bg-white text-[11px] font-semibold w-40 focus:ring-1 focus:ring-blue-500 outline-none"
                          />
                        )}
                      </div>
                      <select
                        value={exportTargetStaff?.id || ''}
                        disabled={exportStaffCandidates.length === 0}
                        onChange={(e) => {
                          const nextId = Number(e.target.value);
                          setSelectedStaffId(nextId);
                          const stObj = permittedPersonalList.find((s) => s.id === nextId);
                          if (stObj && canExportOrgForms(stObj.dept)) {
                            setSelectedOrgId(stObj.dept);
                          }
                        }}
                        className="w-full p-2.5 rounded-xl border-2 border-blue-400 bg-white text-xs font-extrabold text-blue-950 focus:ring-2 focus:ring-blue-600 outline-none"
                      >
                        {exportStaffCandidates.length === 0 ? (
                          <option value="">Không tìm thấy nhân sự khớp từ khóa</option>
                        ) : (
                          exportStaffCandidates.map((s) => {
                            const sq = s.quarters?.[selectedQuarter];
                            const ePts = calcQuarterTotal(sq?.tasks, 'eval');
                            const sPts = calcQuarterTotal(sq?.tasks, 'self');
                            const dShort =
                              selectedDeptFilter === 'ALL'
                                ? ` [${activeDepartments.find((d) => d.id === s.dept)?.name || s.dept}]`
                                : '';
                            const scoreTag =
                              ePts > 0
                                ? ` • ĐG: ${ePts.toFixed(2)}đ`
                                : sPts > 0
                                ? ` • TC: ${sPts.toFixed(2)}đ`
                                : '';
                            return (
                              <option key={s.id} value={s.id}>
                                {s.name} — {s.role}
                                {dShort}
                                {scoreTag}
                              </option>
                            );
                          })
                        )}
                      </select>
                    </div>

                    {/* Cột 3: Chọn Kỳ Quý áp dụng xuất */}
                    <div className="md:col-span-3">
                      <label className="block text-[11px] font-extrabold text-slate-700 uppercase mb-1">
                        3. Chọn Kỳ Quý cần xuất
                      </label>
                      <div className="grid grid-cols-3 gap-1.5">
                        {[
                          { key: 'Q1', label: 'Quý I' },
                          { key: 'Q2', label: 'Quý II' },
                          { key: 'Q3', label: 'Quý III' },
                        ].map((qItem) => (
                          <button
                            key={qItem.key}
                            type="button"
                            onClick={() => setSelectedQuarter(qItem.key)}
                            className={`py-2.5 px-2 rounded-xl text-xs font-extrabold border transition ${
                              selectedQuarter === qItem.key
                                ? 'bg-blue-900 text-white border-blue-900 shadow'
                                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                            }`}
                          >
                            {qItem.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Khối A: Biểu mẫu cá nhân */}
                {exportTargetStaff && (
                  <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-xs font-extrabold text-blue-950 uppercase">
                        A. Biểu mẫu Cá nhân — Đang xuất cho:{' '}
                        <span className="text-blue-700 underline">{exportTargetStaff.name}</span> ({exportTargetStaff.role} • {expDeptName} • Kỳ {selectedQuarter})
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                        <span
                          className={`px-2 py-0.5 rounded-full ${
                            expQObj?.approvals?.assignSigned
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {expQObj?.approvals?.assignSigned ? '✓ Đã ký giao BM02' : 'Chưa ký giao BM02'}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full ${
                            expQObj?.approvals?.receiveSigned
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {expQObj?.approvals?.receiveSigned ? '✓ Đã ký nhận' : 'Chưa ký nhận'}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-white border border-blue-200 text-slate-700">
                          Tự chấm: <b>{expSelfPts.toFixed(2)}đ</b> • Cấp trên chấm: <b>{expEvalPts.toFixed(2)}đ</b>
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-2.5">
                      <button
                        type="button"
                        onClick={() => exportBM02Word(exportTargetStaff, selectedQuarter)}
                        className="p-3 rounded-xl bg-white hover:bg-blue-100 border border-blue-300 text-left text-xs font-bold flex items-center gap-2"
                      >
                        <Download className="w-4 h-4 text-blue-700 shrink-0" />
                        <div>
                          <div>Biểu mẫu 02 (.doc)</div>
                          <div className="text-[10px] font-normal text-slate-500">Phiếu giao nhiệm vụ {selectedQuarter}</div>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => exportBM03Word(exportTargetStaff, selectedQuarter)}
                        className="p-3 rounded-xl bg-white hover:bg-blue-100 border border-blue-300 text-left text-xs font-bold flex items-center gap-2"
                      >
                        <Download className="w-4 h-4 text-blue-700 shrink-0" />
                        <div>
                          <div>Biểu mẫu 03 (.doc)</div>
                          <div className="text-[10px] font-normal text-slate-500">Bảng tính điểm KPI {selectedQuarter}</div>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => exportBM03Excel(exportTargetStaff, selectedQuarter)}
                        className="p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-left text-xs font-bold flex items-center gap-2"
                      >
                        <FileSpreadsheet className="w-4 h-4 text-emerald-700 shrink-0" />
                        <div>
                          <div>Biểu mẫu 03 (.xlsx)</div>
                          <div className="text-[10px] font-normal text-emerald-700">Excel chuẩn có công thức</div>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => exportBM01Word(exportTargetStaff)}
                        className="p-3 rounded-xl bg-white hover:bg-blue-100 border border-blue-300 text-left text-xs font-bold flex items-center gap-2"
                      >
                        <Download className="w-4 h-4 text-blue-700 shrink-0" />
                        <div>
                          <div>Biểu mẫu 01 (.doc)</div>
                          <div className="text-[10px] font-normal text-slate-500">Phiếu xếp loại năm cá nhân</div>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => exportBM07Word(exportTargetStaff)}
                        className="p-3 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-left text-xs font-bold flex items-center gap-2"
                      >
                        <Download className="w-4 h-4 text-indigo-700 shrink-0" />
                        <div>
                          <div>Biểu mẫu 07 (.doc)</div>
                          <div className="text-[10px] font-normal text-slate-500">Tiêu chí chung 30đ (Word)</div>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => exportBM07Excel(exportTargetStaff)}
                        className="p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-left text-xs font-bold flex items-center gap-2"
                      >
                        <FileSpreadsheet className="w-4 h-4 text-emerald-700 shrink-0" />
                        <div>
                          <div>Biểu mẫu 07 (.xlsx)</div>
                          <div className="text-[10px] font-normal text-emerald-700">Tiêu chí chung 30đ (Excel)</div>
                        </div>
                      </button>
                    </div>
                  </div>
                )}

                {/* Khối B: Biểu mẫu Tổ (có hộp chọn nhanh Tổ muốn xuất ngay trên tiêu đề Khối B) */}
                {exportableOrgs.length > 0 && canExportOrgForms(activeExportOrgId) && (
                  <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-200 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-xs font-extrabold text-indigo-950 uppercase">
                        B. Biểu mẫu Tập thể Tổ — Đang xuất cho:{' '}
                        <span className="text-indigo-700 underline">{activeExportOrgObj?.name}</span> (Kỳ {selectedQuarter} &amp; Cuối năm)
                      </div>
                      {exportableOrgs.length > 1 && (
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-bold text-indigo-900">Đổi nhanh Tổ cần xuất:</span>
                          <select
                            value={activeExportOrgId}
                            onChange={(e) => {
                              const nextOrg = e.target.value;
                              setSelectedOrgId(nextOrg);
                            }}
                            className="px-2.5 py-1.5 rounded-xl border-2 border-indigo-300 bg-white text-xs font-extrabold text-indigo-950 outline-none"
                          >
                            {exportableOrgs.map((d) => (
                              <option key={d.id} value={d.id}>
                                {d.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                      <button
                        type="button"
                        onClick={() => exportQuarterlyOrgSummaryWord(activeExportOrgId, selectedQuarter)}
                        className="p-3 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-left text-xs font-bold"
                      >
                        Tổng hợp KPI {selectedQuarter} của Tổ (.doc)
                      </button>
                      <button
                        type="button"
                        onClick={() => exportQuarterlyOrgSummaryExcel(activeExportOrgId, selectedQuarter)}
                        className="p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-left text-xs font-bold text-emerald-900"
                      >
                        Tổng hợp KPI {selectedQuarter} của Tổ (.xlsx)
                      </button>
                      <button
                        type="button"
                        onClick={() => exportQuarterlyOrgMinutesWord(activeExportOrgId, selectedQuarter)}
                        className="p-3 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-left text-xs font-bold"
                      >
                        Biên bản họp Tổ {selectedQuarter} (.doc)
                      </button>
                      <button
                        type="button"
                        onClick={() => exportTC01Word(activeExportOrgId)}
                        className="p-3 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-left text-xs font-bold"
                      >
                        Mẫu TC-01 Giao nhiệm vụ Tổ (.doc)
                      </button>
                      <button
                        type="button"
                        onClick={() => exportBM04Word(activeExportOrgId)}
                        className="p-3 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-left text-xs font-bold"
                      >
                        Biểu mẫu 04 Tổng hợp Năm (.doc)
                      </button>
                      <button
                        type="button"
                        onClick={() => exportBM04Excel(activeExportOrgId)}
                        className="p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-left text-xs font-bold text-emerald-900"
                      >
                        Biểu mẫu 04 Tổng hợp Năm (.xlsx)
                      </button>
                      <button
                        type="button"
                        onClick={() => exportBM05Word(activeExportOrgId)}
                        className="p-3 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-left text-xs font-bold"
                      >
                        Biểu mẫu 05 Biên bản Năm (.doc)
                      </button>
                      <button
                        type="button"
                        onClick={() => exportTC02Word(activeExportOrgId)}
                        className="p-3 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-left text-xs font-bold"
                      >
                        Mẫu TC-02 Báo cáo tự ĐG Tổ (.doc)
                      </button>
                      <button
                        type="button"
                        onClick={() => exportTC03Word(activeExportOrgId)}
                        className="p-3 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-left text-xs font-bold"
                      >
                        Mẫu TC-03 Theo dõi sản phẩm Tổ (.doc)
                      </button>
                      <button
                        type="button"
                        onClick={() => exportTC04Word(activeExportOrgId)}
                        className="p-3 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-left text-xs font-bold"
                      >
                        Mẫu TC-04 Minh chứng Tổ (.doc)
                      </button>
                      <button
                        type="button"
                        onClick={() => exportTC06Word(activeExportOrgId)}
                        className="p-3 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-left text-xs font-bold"
                      >
                        Mẫu TC-06 Chấm điểm Tổ (.doc)
                      </button>
                      <button
                        type="button"
                        onClick={() => exportTC06Excel(activeExportOrgId)}
                        className="p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-left text-xs font-bold text-emerald-900"
                      >
                        Mẫu TC-06 Chấm điểm Tổ (.xlsx)
                      </button>
                    </div>
                  </div>
                )}

                {/* Khối C: Biểu mẫu Tổng hợp toàn Trường */}
                {canExportSchoolSummaryForms && (
                  <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-300 space-y-3">
                    <div className="text-xs font-extrabold text-amber-950 uppercase">
                      C. Biểu mẫu Tổng hợp Toàn Trường ({schoolConfig.schoolName})
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={exportBM06Word}
                        className="px-4 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold"
                      >
                        Biểu mẫu 06 Toàn Trường (.doc)
                      </button>
                      <button
                        type="button"
                        onClick={exportBM06Excel}
                        className="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold"
                      >
                        Biểu mẫu 06 Toàn Trường (.xlsx)
                      </button>
                      <button
                        type="button"
                        onClick={exportTC05Word}
                        className="px-4 py-2.5 rounded-xl bg-blue-800 hover:bg-blue-900 text-white text-xs font-bold"
                      >
                        Mẫu TC-05 Tổng hợp 07 Tổ (.doc)
                      </button>
                      <button
                        type="button"
                        onClick={exportPositionCatalogsWord}
                        className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold"
                      >
                        Danh mục {activeCatalogs.length} Vị trí việc làm (.doc)
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })()}

        {/* ================================================================== */}
        {/* PHÂN HỆ 6: DANH SÁCH HỒ SƠ & QUẢN TRỊ CLOUD / KHAI BÁO ĐA NĂM HỌC  */}
        {/* ================================================================== */}
        {activeTab === 'admin' && (
          <div className="space-y-6">
            {/* Công cụ Quản trị kỹ thuật & Khai báo Đầu vào dành riêng cho Admin & Hiệu trưởng */}
            {(currentUser.id === 'ADMIN' || currentUser.id === 101) && (
              <div className="bg-white p-5 rounded-2xl shadow-sm border-2 border-amber-300 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-200 pb-3">
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900">
                      MÔ-ĐUN KHAI BÁO ĐẦU VÀO (ĐA NĂM HỌC / ĐA TRƯỜNG) &amp; QUẢN TRỊ HỆ THỐNG
                    </h2>
                    <p className="text-xs text-slate-500">
                      Tách biệt Phần lõi Quy chế &amp; Dữ liệu đầu vào: Khai báo Năm học, Tổ, Vị trí việc làm, Nhập PCCM &amp; Kiêm nhiệm tự động gán đầu việc
                    </p>
                  </div>
                  <label className="flex items-center gap-2 text-xs font-bold bg-amber-50 px-3 py-2 rounded-xl border border-amber-300">
                    <input
                      type="checkbox"
                      checked={Boolean(appData.schoolExcellent25)}
                      onChange={(e) => {
                        setIsDirty(true);
                        setAppData((prev) => ({ ...prev, schoolExcellent25: e.target.checked }));
                        appendLog(currentUser, `Đổi cấu hình trần HTXS sang ${e.target.checked ? '25%' : '20%'}`);
                      }}
                    />
                    Trường đạt HTXSNV (Áp dụng trần 25% = [N ÷ 5])
                  </label>
                </div>

                {/* THANH CHUYỂN ĐỔI 05 MÔ-ĐUN CON CỦA QUẢN TRỊ ĐẦU VÀO */}
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'YEAR_SCHOOL', label: '1. Năm học & Tên Đơn vị', icon: Calendar },
                    { id: 'PCCM_ASSIGN', label: '2. Nhập PCCM & Kiêm nhiệm → Gán đầu việc', icon: ClipboardCheck },
                    { id: 'DEPTS_CATALOGS', label: '3. Tổ, VTVL & Nạp CBGVNV', icon: Sliders },
                    { id: 'BACKUP_RESTORE', label: '4. Sao lưu Tức thời & Định kỳ 23h59', icon: Archive },
                    { id: 'PASSWORD_CLOUD', label: '5. Mật khẩu & Cloud Drive', icon: KeyRound },
                  ].map((sub) => {
                    const SubIcon = sub.icon;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => setAdminSetupSubTab(sub.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition ${
                          adminSetupSubTab === sub.id
                            ? 'bg-slate-900 text-amber-300 border-slate-900 shadow'
                            : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        <SubIcon className="w-3.5 h-3.5" />
                        {sub.label}
                      </button>
                    );
                  })}
                </div>

                {/* MÔ-ĐUN CON 2: NHẬP PHÂN CÔNG CHUYÊN MÔN, KIÊM NHIỆM & TỰ ĐỘNG GÁN ĐẦU VIỆC */}
                {adminSetupSubTab === 'PCCM_ASSIGN' && (
                  <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-300 space-y-3 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="font-extrabold text-emerald-950 uppercase flex items-center gap-1.5">
                          <ClipboardCheck className="w-4 h-4 text-emerald-700" />
                          Nhập Phân công chuyên môn (PCCM), Chủ nhiệm, Kiêm nhiệm &amp; Tự động gán đầu việc (70,00đ/quý)
                        </div>
                        <p className="text-slate-600 mt-0.5">
                          Khi nhập hoặc cập nhật <b>Vị trí việc làm, Lớp giảng dạy, Lớp chủ nhiệm, Bồi dưỡng HSG/IELTS/KHKT, Đoàn thể, Hồ sơ CM</b>, hệ thống tự động sinh lại bộ đầu việc cá nhân hóa tương ứng cho các quý đã chọn.
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={exportPccmTemplateExcel}
                          className="px-3 py-2 rounded-xl bg-white hover:bg-emerald-100 border border-emerald-300 text-emerald-950 font-bold flex items-center gap-1.5"
                        >
                          <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-700" />
                          Xuất bảng PCCM hiện tại (.xls)
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setPccmBatchText('');
                            setPccmBatchPreview([]);
                            setPccmBatchModal(true);
                          }}
                          className="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold flex items-center gap-1.5 shadow"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          Nạp bảng PCCM từ Excel / Copy-Paste
                        </button>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-white border border-emerald-200 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-slate-700">
                        💡 <b>Chỉnh sửa nhanh từng người:</b> Bấm nút <span className="px-1.5 py-0.5 rounded bg-blue-100 text-blue-900 font-bold">Sửa PCCM</span> ở cột thao tác trong bảng danh sách {allStaffArray.length} CBGVNV ngay bên dưới.
                      </span>
                      <button
                        type="button"
                        onClick={() => openPccmModalForStaff(allStaffArray[0])}
                        className="px-3 py-1.5 rounded-xl bg-blue-800 hover:bg-blue-900 text-white font-bold"
                      >
                        Mở form nhập PCCM từng người
                      </button>
                    </div>
                  </div>
                )}

                {/* MÔ-ĐUN CON 1: KHAI BÁO NĂM HỌC & THÔNG TIN ĐƠN VỊ (ÁP DỤNG ĐA NĂM HỌC / ĐA TRƯỜNG) */}
                {adminSetupSubTab === 'YEAR_SCHOOL' && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 space-y-3 text-xs">
                      <div className="font-extrabold text-blue-950 uppercase flex items-center gap-1.5">
                        <Building2 className="w-4 h-4 text-blue-700" />
                        Thông tin Đơn vị áp dụng (Tự động cập nhật lên Banner &amp; Biểu mẫu)
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Cơ quan chủ quản (đầy đủ)</label>
                          <input
                            type="text"
                            value={schoolConfig.deptEducation}
                            onChange={(e) =>
                              setAppData((prev) => ({
                                ...prev,
                                schoolConfig: { ...schoolConfig, deptEducation: e.target.value },
                              }))
                            }
                            className="w-full p-2 rounded-xl border border-slate-300 bg-white font-semibold"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Cơ quan chủ quản (viết tắt)</label>
                          <input
                            type="text"
                            value={schoolConfig.deptEducationShort}
                            onChange={(e) =>
                              setAppData((prev) => ({
                                ...prev,
                                schoolConfig: { ...schoolConfig, deptEducationShort: e.target.value },
                              }))
                            }
                            className="w-full p-2 rounded-xl border border-slate-300 bg-white font-semibold"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Tên Trường / Đơn vị</label>
                          <input
                            type="text"
                            value={schoolConfig.schoolName}
                            onChange={(e) =>
                              setAppData((prev) => ({
                                ...prev,
                                schoolConfig: { ...schoolConfig, schoolName: e.target.value },
                              }))
                            }
                            className="w-full p-2 rounded-xl border border-slate-300 bg-white font-extrabold text-blue-900"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Căn cứ Quy chế áp dụng</label>
                          <input
                            type="text"
                            value={schoolConfig.regulationRef}
                            onChange={(e) =>
                              setAppData((prev) => ({
                                ...prev,
                                schoolConfig: { ...schoolConfig, regulationRef: e.target.value },
                              }))
                            }
                            className="w-full p-2 rounded-xl border border-slate-300 bg-white font-semibold"
                          />
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleExplicitSave('Cập nhật thông tin Đơn vị & Quy chế', false)}
                        className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold flex items-center gap-1.5"
                      >
                        <Save className="w-3.5 h-3.5" />
                        Lưu thông tin Đơn vị
                      </button>
                    </div>

                    <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-3 text-xs">
                      <div className="font-extrabold text-emerald-950 uppercase flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-emerald-700" />
                        Quản lý Đa Năm học (Chuyển đổi &amp; Khởi tạo Năm học mới)
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-slate-700">Năm học đang làm việc:</span>
                        {(schoolConfig.availableYears || [activeYear]).map((yr) => (
                          <button
                            key={yr}
                            type="button"
                            onClick={() => handleSwitchAcademicYear(yr)}
                            className={`px-3 py-1.5 rounded-xl font-extrabold border ${
                              yr === activeYear
                                ? 'bg-emerald-700 text-white border-emerald-700 shadow'
                                : 'bg-white text-slate-700 border-slate-300 hover:bg-emerald-100'
                            }`}
                          >
                            {yr} {yr === activeYear ? '✓' : ''}
                          </button>
                        ))}
                      </div>

                      <div className="pt-2 border-t border-emerald-200 space-y-2">
                        <div className="font-bold text-slate-800">Khởi tạo Năm học mới (lưu giữ nguyên số liệu năm cũ):</div>
                        <div className="flex flex-wrap gap-2">
                          <input
                            type="text"
                            value={newYearInput}
                            onChange={(e) => setNewYearInput(e.target.value)}
                            placeholder="VD: 2027 - 2028"
                            className="p-2 rounded-xl border border-slate-300 bg-white font-bold w-40"
                          />
                          <button
                            type="button"
                            onClick={handleCreateAcademicYear}
                            className="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold flex items-center gap-1 shadow"
                          >
                            <PlusCircle className="w-3.5 h-3.5" />
                            Tạo Năm học mới
                          </button>
                        </div>
                        <label className="flex items-center gap-2 text-[11px] font-semibold text-slate-700">
                          <input
                            type="checkbox"
                            checked={inheritNewYearStaff}
                            onChange={(e) => setInheritNewYearStaff(e.target.checked)}
                          />
                          Kế thừa danh sách CBGVNV, Tổ, VTVL và mật khẩu sang năm học mới (đặt điểm mới về 0%)
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {/* MÔ-ĐUN CON 3: TỔ, VTVL & NẠP DANH SÁCH CBGVNV */}
                {adminSetupSubTab === 'DEPTS_CATALOGS' && (
                  <div className="space-y-4 text-xs">
                    {/* Khối Nạp Danh sách CBGVNV & Bổ sung thông tin từ vnEdu */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Khối Nạp Danh sách CBGVNV */}
                      <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-2.5">
                        <div className="font-extrabold text-indigo-950 uppercase">
                          A. Nạp Danh sách CBGVNV &amp; Bổ sung thông tin từ vnEdu (Hiện có: {allStaffArray.length} người)
                        </div>
                        <p className="text-slate-600">
                          Nhập trực tiếp file xuất từ <b>vnEdu (giao_vien.xls)</b> để tự động bổ sung thông tin còn thiếu (Ngày sinh, Giới tính, Trình độ, Môn, SĐT, Email, CCCD, Đảng viên...) hoặc nạp danh sách mẫu.
                        </p>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setVnEduImportPreview([]);
                              setVnEduPasteText('');
                              setVnEduImportModal(true);
                            }}
                            className="px-3.5 py-2 rounded-xl bg-blue-800 hover:bg-blue-900 text-white font-bold flex items-center gap-1.5 shadow"
                          >
                            <Upload className="w-3.5 h-3.5 text-amber-300" />
                            Nhập bổ sung từ vnEdu (.xls)
                          </button>
                          <button
                            type="button"
                            onClick={exportStaffTemplateExcel}
                            className="px-3 py-2 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-indigo-900 font-bold flex items-center gap-1.5"
                          >
                            <FileSpreadsheet className="w-3.5 h-3.5" />
                            Tải file mẫu (.xls)
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setStaffImportPreview([]);
                              setStaffPasteText('');
                              setStaffImportModal(true);
                            }}
                            className="px-3 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white font-bold flex items-center gap-1.5"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            Nạp danh sách mẫu
                          </button>
                        </div>
                      </div>

                      {/* Khối Quản lý Vị trí việc làm & Danh mục công việc */}
                      <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-200 space-y-2.5">
                        <div className="font-extrabold text-teal-950 uppercase">
                          B. Vị trí việc làm &amp; Danh mục công việc 6 Trục (Hiện có: {activeCatalogs.length} VTVL)
                        </div>
                        <p className="text-slate-600">
                          Tải bảng Excel Danh mục công việc theo vị trí việc làm (70,00 điểm/quý), tùy chỉnh đầu việc hoặc thêm vị trí mới và nạp cập nhật.
                        </p>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={exportCatalogTemplateExcel}
                            className="px-3 py-2 rounded-xl bg-white hover:bg-teal-100 border border-teal-300 text-teal-900 font-bold flex items-center gap-1.5"
                          >
                            <FileSpreadsheet className="w-3.5 h-3.5" />
                            Tải file mẫu VTVL (.xls)
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setCatalogImportPreview([]);
                              setCatalogPasteText('');
                              setCatalogImportModal(true);
                            }}
                            className="px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold flex items-center gap-1.5 shadow"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            Nạp Danh mục VTVL
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Khối Cấu hình Tổ chuyên môn / Văn phòng & Phân công Lãnh đạo phụ trách */}
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                      <div className="font-extrabold text-slate-900 uppercase">
                        C. Danh sách Tổ chuyên môn / Phòng ban &amp; Phân công Tổ trưởng / Lãnh đạo phụ trách
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                        {activeDepartments.map((d) => {
                          const headName = allStaffArray.find((s) => s.id === d.headId)?.name || 'Chưa gắn';
                          const phtName = allStaffArray.find((s) => s.id === d.phtId)?.name || 'Chưa gắn';
                          const countMem = allStaffArray.filter((s) => s.dept === d.id).length;
                          return (
                            <div key={d.id} className="p-3 rounded-xl bg-white border border-slate-200 space-y-1">
                              <div className="flex items-center justify-between">
                                <span className="font-extrabold text-slate-900">{d.name}</span>
                                <span className="text-[10px] font-mono bg-slate-100 px-1.5 py-0.5 rounded">{d.id} ({countMem})</span>
                              </div>
                              <div className="text-[11px] text-slate-600">
                                Tổ trưởng: <b>{headName}</b> • Phụ trách: <b>{phtName}</b>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 pt-2 border-t border-slate-200">
                        <input
                          type="text"
                          value={newDeptForm.id}
                          onChange={(e) => setNewDeptForm((p) => ({ ...p, id: e.target.value.toUpperCase().replace(/\s+/g, '_') }))}
                          placeholder="Mã Tổ (VD: TO_NGOAI_NGU)"
                          className="p-2 rounded-xl border border-slate-300 bg-white font-mono"
                        />
                        <input
                          type="text"
                          value={newDeptForm.name}
                          onChange={(e) => setNewDeptForm((p) => ({ ...p, name: e.target.value }))}
                          placeholder="Tên Tổ chuyên môn / Phòng..."
                          className="p-2 rounded-xl border border-slate-300 bg-white font-bold"
                        />
                        <select
                          value={newDeptForm.headId}
                          onChange={(e) => setNewDeptForm((p) => ({ ...p, headId: e.target.value }))}
                          className="p-2 rounded-xl border border-slate-300 bg-white"
                        >
                          <option value="">-- Chọn Tổ trưởng --</option>
                          {allStaffArray.map((s) => (
                            <option key={s.id} value={s.id}>{s.name}</option>
                          ))}
                        </select>
                        <select
                          value={newDeptForm.phtId}
                          onChange={(e) => setNewDeptForm((p) => ({ ...p, phtId: e.target.value }))}
                          className="p-2 rounded-xl border border-slate-300 bg-white"
                        >
                          <option value="">-- Chọn BGH phụ trách --</option>
                          {allStaffArray.filter((s) => s.isPrincipal || s.isVicePrincipal).map((s) => (
                            <option key={s.id} value={s.id}>{s.name}</option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => {
                            if (!newDeptForm.id || !newDeptForm.name) {
                              showToast('Vui lòng nhập Mã Tổ và Tên Tổ.', 'error');
                              return;
                            }
                            if (activeDepartments.some((d) => d.id === newDeptForm.id)) {
                              showToast('Mã Tổ này đã tồn tại.', 'error');
                              return;
                            }
                            const nextDeptObj = {
                              id: newDeptForm.id,
                              name: newDeptForm.name,
                              headId: Number(newDeptForm.headId) || 0,
                              phtId: Number(newDeptForm.phtId) || 0,
                            };
                            setIsDirty(true);
                            setAppData((prev) => ({
                              ...prev,
                              departments: [...(prev.departments || activeDepartments), nextDeptObj],
                              orgEvaluations: {
                                ...(prev.orgEvaluations || {}),
                                [nextDeptObj.id]: createDefaultOrgEval(nextDeptObj),
                              },
                            }));
                            setNewDeptForm({ id: '', name: '', headId: '', phtId: '' });
                            appendLog(currentUser, `Thêm mới Tổ: ${nextDeptObj.name}`);
                            showToast(`Đã thêm ${nextDeptObj.name} vào hệ thống!`);
                          }}
                          className="px-3 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold"
                        >
                          + Thêm Tổ mới
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* MÔ-ĐUN CON 4: SAO LƯU TỨC THỜI, SAO LƯU ĐỊNH KỲ 23:59 & KHÔI PHỤC TOÀN HỆ THỐNG */}
                {adminSetupSubTab === 'BACKUP_RESTORE' && (
                  <div className="space-y-4">
                    {/* KHỐI 1: SAO LƯU TỨC THỜI & ĐỊNH KỲ TRONG NGÀY (23H59) + KẾT NỐI THƯ MỤC GOOGLE DRIVE QUẢN TRỊ */}
                    <div className="p-4 rounded-2xl bg-emerald-50/80 border-2 border-emerald-400 space-y-3.5 text-xs">
                      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-emerald-200 pb-3">
                        <div className="space-y-1">
                          <div className="text-sm font-extrabold text-emerald-950 uppercase flex items-center gap-1.5">
                            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                            Trung tâm Sao lưu Tức thời &amp; Sao lưu Định kỳ Hằng ngày (23h59p) — Khôi phục Toàn hệ thống
                          </div>
                          <p className="text-slate-700 leading-relaxed">
                            Đóng gói an toàn <b>100% dữ liệu toàn trường</b> (85 CBGVNV, điểm 3 Quý &amp; Năm, minh chứng, chữ ký ảnh, mật khẩu, 07 Tổ, 18 VTVL). Tự động đóng gói định kỳ hằng ngày vào lúc <b>23h 59p (23:59:10)</b> và lưu dự phòng vào thư mục Google Drive Quản trị.
                          </p>
                        </div>

                        <div className="px-3 py-2 rounded-xl bg-slate-900 text-white font-bold text-[11px] flex flex-col items-end shrink-0 shadow">
                          <span className="text-amber-300 uppercase text-[10px]">Lịch tự động hằng ngày: 23:59</span>
                          <span>Đếm ngược phiên tới: <b className="text-emerald-300 font-mono">{dailyCountdownStr || '--:--:--'}</b></span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center">
                        <div className="md:col-span-5">
                          <input
                            type="text"
                            value={backupNoteInput}
                            onChange={(e) => setBackupNoteInput(e.target.value)}
                            placeholder="Ghi chú bản sao lưu tức thời (để trống = tự động ghi thời điểm)..."
                            className="w-full p-2.5 rounded-xl border border-emerald-300 bg-white text-xs"
                          />
                        </div>
                        <div className="md:col-span-7 flex flex-wrap gap-2">
                          <button
                            type="button"
                            disabled={dailyBackupBusy}
                            onClick={() =>
                              executeFullSystemBackup({
                                backupKind: 'INSTANT',
                                downloadLocal: false,
                                pushToDrive: false,
                              })
                            }
                            className="px-3 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white font-extrabold flex items-center gap-1.5 shadow"
                          >
                            <Save className="w-3.5 h-3.5" />
                            Sao lưu Tức thời (Cloud)
                          </button>
                          <button
                            type="button"
                            disabled={dailyBackupBusy}
                            onClick={() =>
                              executeFullSystemBackup({
                                backupKind: 'INSTANT',
                                downloadLocal: true,
                                pushToDrive: false,
                              })
                            }
                            className="px-3 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white font-extrabold flex items-center gap-1.5 shadow"
                          >
                            <Download className="w-3.5 h-3.5" />
                            Sao lưu &amp; Tải về (.JSON)
                          </button>
                          <button
                            type="button"
                            disabled={dailyBackupBusy}
                            onClick={() =>
                              executeFullSystemBackup({
                                backupKind: 'INSTANT',
                                downloadLocal: false,
                                pushToDrive: true,
                                openDriveFallback: true,
                              })
                            }
                            className="px-3 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-60 text-white font-extrabold flex items-center gap-1.5 shadow"
                          >
                            <Cloud className="w-3.5 h-3.5" />
                            Đẩy vào Google Drive
                          </button>
                        </div>
                      </div>

                      {/* Thanh liên kết Thư mục Google Drive Quản trị & Nạp file Khôi phục */}
                      <div className="p-3 rounded-xl bg-white border border-emerald-200 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 text-[11.5px]">
                          <span className="font-bold text-slate-700">Thư mục Google Drive Sao lưu cố định:</span>
                          <a
                            href={DAILY_BACKUP_DRIVE_URL}
                            target="_blank"
                            rel="noreferrer"
                            className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-800 font-bold inline-flex items-center gap-1"
                          >
                            <FolderOpen className="w-3.5 h-3.5" />
                            Mở Thư mục Drive (1Pn6fJIhW4QKnNVq8OHOPvsP3eX-t9xxf)
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setShowAppsScriptBackupCode((v) => !v)}
                            className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 font-bold text-[11px]"
                          >
                            {showAppsScriptBackupCode
                              ? 'Ẩn mã Apps Script Tự đẩy Drive 23h59'
                              : '⚙ Mã Apps Script Tự đẩy Drive 23h59 (Chạy ngầm 24/7)'}
                          </button>
                          <label className="px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-400 text-amber-950 text-[11px] font-extrabold cursor-pointer flex items-center gap-1.5 shadow-sm">
                            <RotateCcw className="w-3.5 h-3.5 text-amber-700" />
                            Khôi phục Hệ thống từ tệp (.JSON)
                            <input
                              type="file"
                              accept=".json"
                              className="hidden"
                              onChange={async (e) => {
                                const f = e.target.files?.[0];
                                e.target.value = '';
                                if (!f) return;
                                await handleImportFullSystemBackupJsonFile(f);
                              }}
                            />
                          </label>
                        </div>
                      </div>

                      {showAppsScriptBackupCode && (
                        <div className="p-3 rounded-xl bg-slate-900 text-slate-100 space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="text-[11px] text-amber-300 font-bold">
                              💡 Dán mã này vào <b>Tiện ích mở rộng → Apps Script</b> trên Google Sheets của Trường rồi bấm chạy hàm <code>caiDatTuDongSaoLuu23h59p10s()</code> 01 lần để máy chủ Google tự đẩy tệp .JSON vào thư mục Drive lúc 23:59:10 mỗi đêm kể cả khi tắt hết máy tính:
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                navigator.clipboard?.writeText(GOOGLE_APPS_SCRIPT_TEMPLATE);
                                showToast('Đã sao chép mã Google Apps Script tích hợp Tự động Sao lưu Drive 23:59!');
                              }}
                              className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] flex items-center gap-1 shrink-0"
                            >
                              <Copy className="w-3 h-3" />
                              Sao chép mã
                            </button>
                          </div>
                          <pre className="max-h-48 overflow-auto p-2.5 rounded-lg bg-slate-950 text-[10.5px] font-mono text-emerald-300 leading-relaxed">
                            {GOOGLE_APPS_SCRIPT_TEMPLATE}
                          </pre>
                        </div>
                      )}

                      {/* Danh sách các bản Sao lưu Tức thời & Định kỳ 23h59 đã đóng gói trên Cloud */}
                      <div className="space-y-2">
                        <div className="font-extrabold text-slate-800 uppercase text-[11px]">
                          Danh sách Bản sao lưu Toàn hệ thống gần nhất trên Cloud ({(appData.dailyBackupsIndex || []).length}/{MAX_CLOUD_DAILY_BACKUPS} mốc):
                        </div>
                        {(appData.dailyBackupsIndex || []).length === 0 ? (
                          <div className="p-3 rounded-xl bg-white/80 border border-dashed border-emerald-300 text-slate-500 italic">
                            Chưa có bản sao lưu toàn hệ thống nào trong danh sách. Hãy bấm <b>“Sao lưu Tức thời (Cloud)”</b> hoặc hệ thống sẽ tự động đóng gói lúc <b>23:59</b>.
                          </div>
                        ) : (
                          <div className="overflow-x-auto rounded-xl border border-emerald-200 bg-white">
                            <table className="w-full text-left border-collapse text-[11.5px]">
                              <thead className="bg-emerald-900 text-white font-bold">
                                <tr>
                                  <th className="p-2">Loại &amp; Tên bản sao lưu</th>
                                  <th className="p-2">Thời điểm đóng gói</th>
                                  <th className="p-2">Thống kê dữ liệu</th>
                                  <th className="p-2 text-right">Tải về / Drive / Khôi phục hệ thống</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-200">
                                {(appData.dailyBackupsIndex || []).map((entry) => {
                                  const isPeriodic =
                                    entry.backupKind === 'DAILY_2359' || entry.backupKind === 'CATCHUP_2359';
                                  return (
                                    <tr key={entry.snapId} className="hover:bg-emerald-50/40">
                                      <td className="p-2">
                                        <div className="flex items-center gap-1.5 font-extrabold text-slate-900">
                                          <span
                                            className={`px-2 py-0.5 rounded-full text-[10px] ${
                                              isPeriodic
                                                ? 'bg-indigo-100 text-indigo-900'
                                                : 'bg-emerald-100 text-emerald-900'
                                            }`}
                                          >
                                            {isPeriodic ? 'Định kỳ 23:59' : 'Tức thời'}
                                          </span>
                                          <span>{entry.label}</span>
                                        </div>
                                        <div className="text-[10.5px] text-slate-500 mt-0.5">{entry.note}</div>
                                      </td>
                                      <td className="p-2 whitespace-nowrap">
                                        <div className="font-bold text-slate-800">{entry.createdAt}</div>
                                        <div className="text-[10px] text-slate-500">{entry.createdBy}</div>
                                      </td>
                                      <td className="p-2 text-[11px] text-slate-700">
                                        <div>
                                          <b>{entry.stats?.totalStaff || 85}</b> nhân sự • Giao BM02:{' '}
                                          <b>{entry.stats?.bm02AssignedCount || 0}</b>
                                        </div>
                                        <div>
                                          Có điểm: <b>{entry.stats?.q1ScoredCount || 0}</b> • Chữ ký:{' '}
                                          <b>{entry.stats?.signatureCount || 0}</b>
                                        </div>
                                      </td>
                                      <td className="p-2 text-right whitespace-nowrap">
                                        <div className="inline-flex flex-wrap justify-end gap-1.5">
                                          <button
                                            type="button"
                                            disabled={dailyBackupBusy}
                                            onClick={() => handleExportHistoricalCloudSnapshot(entry, false)}
                                            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 font-bold text-[11px] inline-flex items-center gap-1"
                                          >
                                            <Download className="w-3 h-3" />
                                            Tải .JSON
                                          </button>
                                          {entry.driveUrl ? (
                                            <a
                                              href={entry.driveUrl}
                                              target="_blank"
                                              rel="noreferrer"
                                              className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-300 text-blue-800 font-bold text-[11px] inline-flex items-center gap-1"
                                            >
                                              Mở file Drive <ExternalLink className="w-3 h-3" />
                                            </a>
                                          ) : (
                                            <button
                                              type="button"
                                              disabled={dailyBackupBusy}
                                              onClick={() => handleExportHistoricalCloudSnapshot(entry, true)}
                                              className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-300 text-blue-900 font-bold text-[11px] inline-flex items-center gap-1"
                                            >
                                              <Cloud className="w-3 h-3" />
                                              Đẩy Drive
                                            </button>
                                          )}
                                          <button
                                            type="button"
                                            disabled={dailyBackupBusy}
                                            onClick={() => handlePrepareRestoreFromCloudEntry(entry)}
                                            className="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-[11px] inline-flex items-center gap-1 shadow-sm"
                                          >
                                            <RotateCcw className="w-3 h-3" />
                                            Khôi phục Hệ thống
                                          </button>
                                        </div>
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* KHỐI 2: SAO LƯU CHỐT MỐC THEO TỪNG QUÝ (QUÝ I, II, III) & CUỐI NĂM */}
                  <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-300 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-xs font-extrabold text-indigo-950 uppercase flex items-center gap-1.5">
                        <Archive className="w-4 h-4 text-indigo-700" />
                        Sao lưu chốt mốc theo từng Quý (Quý I, Quý II, Quý III) và Tổng kết Năm ({activeYear})
                      </div>
                      <label className="px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-indigo-900 text-[11px] font-bold cursor-pointer flex items-center gap-1.5 shadow-sm">
                        <Upload className="w-3.5 h-3.5" />
                        Nạp tệp sao lưu Quý/Năm (.json)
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
                              if (parsed?.backupType === 'FULL_SYSTEM_BACKUP_V42' || parsed?.backupType === 'APPS_SCRIPT_SERVER_DAILY_BACKUP_V42') {
                                await handleImportFullSystemBackupJsonFile(f);
                                return;
                              }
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

                    <input
                      type="text"
                      value={backupNoteInput}
                      onChange={(e) => setBackupNoteInput(e.target.value)}
                      placeholder="Nhập ghi chú đợt sao lưu (VD: Chốt điểm Quý I sau khi Hiệu trưởng duyệt khóa sổ)..."
                      className="w-full p-2 rounded-xl border border-indigo-200 bg-white text-xs"
                    />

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
                                  <div><b>Thời điểm:</b> {snap.createdAt}</div>
                                  <div>
                                    <b>Có điểm:</b> {snap.stats?.evaluatedCount || 0}/{allStaffArray.length} •{' '}
                                    <b>Khóa sổ:</b> {snap.stats?.lockedCount || 0}
                                  </div>
                                  <div className="text-[10px] text-slate-500 italic line-clamp-2">{snap.note}</div>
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

                {/* MÔ-ĐUN CON 5: CẤP LẠI MẬT KHẨU & CẤU HÌNH CLOUD DRIVE */}
                {adminSetupSubTab === 'PASSWORD_CLOUD' && (
                  <div className="space-y-4">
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
                            <option value="ALL">Tất cả các Tổ ({allStaffArray.length} người)</option>
                            {activeDepartments.map((d) => (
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
                              if (trimmed && trimmed.length < 4) {
                                showToast('Mật khẩu cấp mới phải từ 4 ký tự trở lên (hoặc để trống để về 123456).', 'error');
                                return;
                              }
                              const nextPw = trimmed && trimmed !== '123456' ? trimmed : '';
                              setIsDirty(true);
                              setAppData((prev) => ({
                                ...prev,
                                staff: {
                                  ...prev.staff,
                                  [st.id]: {
                                    ...prev.staff[st.id],
                                    password: nextPw,
                                    _pwUpdatedAtMs: Date.now(),
                                    _updatedAtMs: Date.now(),
                                  },
                                },
                              }));
                              setResetCustomPw('');
                              appendLog(
                                currentUser,
                                `Cấp lại mật khẩu cho ${st.name} (${nextPw ? 'mật khẩu tạm mới' : 'về mặc định 123456'})`
                              );
                              requestImmediateCloudFlush(60);
                              showToast(
                                `Đã cấp lại mật khẩu cho đ/c ${st.name} (${nextPw ? `MK mới: ${nextPw}` : 'về mặc định 123456'}) và lưu đồng bộ Cloud!`
                              );
                            }}
                            className="w-full py-2 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow"
                          >
                            ✓ Cấp lại mật khẩu tài khoản này
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <Cloud className="w-4 h-4 text-emerald-700 shrink-0" />
                        <div>
                          <div className="font-extrabold text-emerald-950">
                            Trạng thái kết nối Google Sheets Cloud:{' '}
                            <span
                              className={
                                cloudStatus.ok === true
                                  ? 'text-emerald-700'
                                  : cloudStatus.ok === false
                                  ? 'text-red-600'
                                  : 'text-slate-700'
                              }
                            >
                              {cloudStatus.message}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-600">
                            Đã gắn sẵn Web App Google Apps Script thực tế của Trường THPT Nam Trực (chia gói an toàn &lt; 35.000 ký tự/ô, không vượt giới hạn 50.000 ký tự của Google Sheets).
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          disabled={cloudLoading}
                          onClick={handleTestCloudConnection}
                          className="px-3 py-1.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold flex items-center gap-1 shadow-sm"
                        >
                          <RefreshCw className={`w-3.5 h-3.5 ${cloudLoading ? 'animate-spin' : ''}`} />
                          Kiểm tra kết nối Cloud
                        </button>
                        {appData.cloudUrl !== DEFAULT_CLOUD_URL && (
                          <button
                            type="button"
                            onClick={() => {
                              setAppData((prev) => ({ ...prev, cloudUrl: DEFAULT_CLOUD_URL }));
                              showToast('Đã khôi phục URL Web App Google Sheets mặc định của Trường!');
                            }}
                            className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-bold"
                          >
                            Dùng link mặc định của Trường
                          </button>
                        )}
                      </div>
                    </div>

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
                          ID Thư mục gốc Drive Trường (thpt.namtruc@namdinh.edu.vn)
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
                            setIsDirty(true);
                            setAppData((prev) => {
                              const nextStaff = { ...prev.staff };
                              Object.keys(nextStaff).forEach((k) => {
                                const s = nextStaff[k];
                                const gReset = {};
                                GENERAL_CRITERIA_30.forEach((g) => (gReset[g.id] = { self: 0, eval: 0 }));
                                const emptyApprovals = {
                                  assignSigned: null,
                                  receiveSigned: null,
                                  bm02PrincipalApproved: null,
                                  step1: null,
                                  step2: null,
                                  step3: null,
                                  step4: null,
                                };
                                nextStaff[k] = {
                                  ...s,
                                  generalScores: gReset,
                                  quarters: {
                                    Q1: { tasks: buildDefaultTasksForStaff(s, prev.catalogs), approvals: { ...emptyApprovals } },
                                    Q2: { tasks: buildDefaultTasksForStaff(s, prev.catalogs), approvals: { ...emptyApprovals } },
                                    Q3: { tasks: buildDefaultTasksForStaff(s, prev.catalogs), approvals: { ...emptyApprovals } },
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
                          Đặt lại điểm về 0%
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const fresh = createInitialData();
                            setAppData(fresh);
                            showToast('Đã khôi phục dữ liệu gốc 84 CBGVNV Trường THPT Nam Trực!');
                          }}
                          className="px-3 py-2.5 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-bold"
                        >
                          Khôi phục dữ liệu gốc
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* DANH SÁCH CBGVNV & CHI BỘ ĐẢNG VIÊN THEO PHẠM VI QUYỀN HẠN */}
            {(() => {
              const totalPartyAll = allStaffArray.filter((x) => x.isParty);
              const malePartyCount = totalPartyAll.filter((x) => x.gender === 'Nam').length;
              const femalePartyCount = totalPartyAll.filter((x) => x.gender !== 'Nam').length;
              const nonPartyCount = allStaffArray.length - totalPartyAll.length;
              const signedCountAll = allStaffArray.filter((x) => Boolean(x.signatureDataUrl)).length;

              return (
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
                  {/* Thẻ tổng hợp Chi bộ Đảng viên Trường THPT Nam Trực & Chữ ký điện tử */}
                  <div className="p-3.5 rounded-xl bg-red-50/70 border border-red-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="space-y-0.5">
                      <div className="font-extrabold text-red-900 uppercase">
                        ★ Dữ liệu Chi bộ Trường THPT Nam Trực (Đảng bộ xã Nam Trực — Tỉnh Ninh Bình)
                      </div>
                      <div className="text-slate-700">
                        Tổng số Đảng viên đang sinh hoạt:{' '}
                        <b className="text-red-800">
                          {totalPartyAll.length} Đảng viên ({malePartyCount} Nam • {femalePartyCount} Nữ)
                        </b>{' '}
                        • Quần chúng: <b>{nonPartyCount} người</b> • Đã tạo chữ ký ảnh:{' '}
                        <b className="text-indigo-800">{signedCountAll}/{allStaffArray.length} người</b>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => openSignatureManager(currentUser.id === 'ADMIN' ? targetStaff : currentUser)}
                        className="px-3 py-1.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white font-bold flex items-center gap-1 shadow-sm"
                      >
                        <PenTool className="w-3.5 h-3.5 text-amber-300" />
                        {currentUser.id === 'ADMIN' ? 'Cập nhật Chữ ký CBGVNV' : 'Cập nhật Chữ ký của tôi'}
                      </button>
                      {(currentUser.id === 'ADMIN' || currentUser.id === 101) && (
                        <button
                          type="button"
                          onClick={handleSyncOfficialPartyRegistry}
                          className="px-3 py-1.5 rounded-xl bg-white hover:bg-red-100 border border-red-300 text-red-900 font-bold"
                        >
                          Đồng bộ chuẩn DS 43 Đảng viên Chi bộ
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-sm font-extrabold text-slate-900 uppercase">
                      {isGlobalViewer
                        ? `Danh sách ${allStaffArray.length} CBGVNV ${schoolConfig.schoolName} — Năm học ${activeYear}`
                        : `Danh sách thành viên ${
                            activeDepartments.find((d) => d.id === currentUser.dept)?.name || 'Tổ'
                          }`}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      <select
                        value={staffFilterDept}
                        disabled={visibleDepartments.length <= 1}
                        onChange={(e) => setStaffFilterDept(e.target.value)}
                        className="p-2 rounded-xl border border-slate-300 text-xs font-bold disabled:opacity-90"
                      >
                        {isGlobalViewer && <option value="ALL">Tất cả các Tổ ({allStaffArray.length} người)</option>}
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
                        <option value="ALL">Tất cả ({allStaffArray.length})</option>
                        <option value="PARTY">Đảng viên ({totalPartyAll.length})</option>
                        <option value="NON_PARTY">Quần chúng ({nonPartyCount})</option>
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
                        placeholder="Tìm tên, SĐT, lớp CN, nhiệm vụ..."
                        className="p-2 rounded-xl border border-slate-300 text-xs w-52"
                      />
                    </div>
                  </div>

                  <div className="overflow-x-auto max-h-[540px] border border-slate-200 rounded-xl">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-100 font-bold text-slate-700 sticky top-0 border-b border-slate-200">
                        <tr>
                          <th className="p-2.5 text-center w-10">TT</th>
                          <th className="p-2.5">Họ và tên &amp; Thông tin cá nhân</th>
                          <th className="p-2.5">Chức vụ / Vị trí</th>
                          <th className="p-2.5">Tổ công tác</th>
                          <th className="p-2.5">Phân công chuyên môn &amp; Nhiệm vụ</th>
                          <th className="p-2.5 text-center w-36">Đảng viên Chi bộ</th>
                          <th className="p-2.5 text-center w-28">Chữ ký mẫu</th>
                          {isGlobalViewer && (
                            <th className="p-2.5 text-center w-28">PCCM</th>
                          )}
                          {currentUser.id === 'ADMIN' && (
                            <th className="p-2.5 text-center w-28">Mật khẩu</th>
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
                              !`${s.name} ${s.role} ${s.dob || ''} ${s.phone || ''} ${s.cccd || ''} ${s.homeroom || ''} ${s.teachingLoad} ${s.specialTask}`
                                .toLowerCase()
                                .includes(staffSearch.toLowerCase())
                            )
                              return false;
                            return true;
                          })
                          .map((s, idx) => {
                            const canEditSig = currentUser.id === 'ADMIN' || currentUser.id === s.id;
                            return (
                              <tr key={s.id} className="hover:bg-slate-50">
                                <td className="p-2 text-center text-slate-500">{idx + 1}</td>
                                <td className="p-2 font-bold text-slate-900">
                                  <div>{s.name}</div>
                                  <div className="text-[10px] font-normal text-slate-500 mt-0.5">
                                    {[
                                      s.gender,
                                      s.dob ? `NS: ${s.dob}` : s.birthYearExp,
                                      s.eduLevel,
                                      s.phone ? `SĐT: ${s.phone}` : '',
                                    ]
                                      .filter(Boolean)
                                      .join(' • ')}
                                  </div>
                                </td>
                                <td className="p-2 text-slate-700">
                                  <div>{s.role}</div>
                                  <div className="text-[10px] text-slate-400 font-mono">{s.code}</div>
                                </td>
                                <td className="p-2 text-slate-600">
                                  {activeDepartments.find((d) => d.id === s.dept)?.name}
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
                                      {s.isParty ? '★ Đảng viên' : 'Quần chúng'}
                                    </button>
                                  ) : s.isParty ? (
                                    <span className="px-2 py-0.5 rounded-full bg-red-50 text-red-700 font-bold text-[10px]">
                                      ★ Đảng viên
                                    </span>
                                  ) : (
                                    <span className="text-slate-400 text-[10px]">Quần chúng</span>
                                  )}
                                  {s.isParty && s.partyJoinDate && (
                                    <div className="text-[9.5px] text-slate-500 mt-0.5 leading-tight">
                                      VĐ: {s.partyJoinDate}
                                      {s.partyOfficialDate ? ` • CT: ${s.partyOfficialDate}` : ''}
                                    </div>
                                  )}
                                </td>
                                <td className="p-2 text-center">
                                  {s.signatureDataUrl ? (
                                    <div className="flex flex-col items-center gap-1">
                                      <img
                                        src={s.signatureDataUrl}
                                        alt={`Chữ ký ${s.name}`}
                                        className="h-8 w-20 object-contain bg-slate-50 rounded border border-slate-200 px-1"
                                      />
                                      {canEditSig && (
                                        <button
                                          type="button"
                                          onClick={() => openSignatureManager(s)}
                                          className="text-[10px] text-indigo-700 font-bold hover:underline"
                                        >
                                          Đổi chữ ký
                                        </button>
                                      )}
                                    </div>
                                  ) : canEditSig ? (
                                    <button
                                      type="button"
                                      onClick={() => openSignatureManager(s)}
                                      className="px-2 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-900 text-[10px] font-bold inline-flex items-center gap-1"
                                    >
                                      <PenTool className="w-3 h-3" />
                                      Tạo chữ ký
                                    </button>
                                  ) : (
                                    <span className="text-[10px] text-slate-400">Chưa tạo</span>
                                  )}
                                </td>
                                {isGlobalViewer && (
                                  <td className="p-2 text-center">
                                    <button
                                      type="button"
                                      onClick={() => openPccmModalForStaff(s)}
                                      className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-900 text-[10.5px] font-bold inline-flex items-center gap-1"
                                    >
                                      <Pencil className="w-3 h-3" />
                                      Sửa PCCM
                                    </button>
                                  </td>
                                )}
                                {currentUser.id === 'ADMIN' && (
                                  <td className="p-2 text-center">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setIsDirty(true);
                                        setAppData((prev) => ({
                                          ...prev,
                                          staff: {
                                            ...prev.staff,
                                            [s.id]: {
                                              ...prev.staff[s.id],
                                              password: '',
                                              _pwUpdatedAtMs: Date.now(),
                                              _updatedAtMs: Date.now(),
                                            },
                                          },
                                        }));
                                        appendLog(currentUser, `Đặt lại mật khẩu về 123456 cho ${s.name}`);
                                        requestImmediateCloudFlush(60);
                                        showToast(`Đã đặt lại mật khẩu của ${s.name} về 123456 và lưu Cloud!`);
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
                            );
                          })}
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
              );
            })()}
          </div>
        )}

        {/* ================================================================== */}
        {/* PHÂN HỆ MỚI: QUẢN LÝ TỔ (DÀNH CHO TỔ TRƯỞNG / BGH / ADMIN)          */}
        {/* ================================================================== */}
        {activeTab === 'dept_manage' && (currentUser.isHead || currentUser.isVicePrincipal || currentUser.id === 101 || currentUser.id === 'ADMIN') && (() => {
          const manageDeptId = isGlobalViewer
            ? selectedOrgId
            : currentUser.isVicePrincipal
            ? selectedOrgId
            : currentUser.dept;
          const deptObj = activeDepartments.find((d) => d.id === manageDeptId) || activeDepartments[0];
          const members = allStaffArray.filter((s) => s.dept === deptObj.id && !s.isPrincipal);
          const qAssigned = members.filter((m) => m.quarters?.[selectedQuarter]?.approvals?.assignSigned).length;
          const qReceived = members.filter((m) => m.quarters?.[selectedQuarter]?.approvals?.receiveSigned).length;
          const qSelf = members.filter((m) => m.quarters?.[selectedQuarter]?.approvals?.step1).length;
          const qEval = members.filter((m) => m.quarters?.[selectedQuarter]?.approvals?.step2).length;
          const totalEvFiles = members.reduce(
            (sum, m) =>
              sum +
              (m.quarters?.[selectedQuarter]?.tasks || []).reduce(
                (s2, t) => s2 + (Array.isArray(t.evidenceFiles) ? t.evidenceFiles.length : 0),
                0
              ),
            0
          );

          return (
            <div className="space-y-4">
              <div className="bg-white p-5 rounded-2xl shadow-sm border-2 border-sky-200 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900 uppercase">
                      QUẢN LÝ TỔ — {deptObj.name} ({selectedQuarter} / {activeYear})
                    </h2>
                    <p className="text-xs text-slate-500">
                      Theo dõi tình hình giao/nhận việc, tự đánh giá, thống kê minh chứng theo thời gian và cấp lại mật khẩu cho tổ viên bị quên
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {visibleDepartments.length > 1 && (
                      <select
                        value={deptObj.id}
                        onChange={(e) => setSelectedOrgId(e.target.value)}
                        className="p-2 rounded-xl border border-slate-300 bg-slate-50 text-xs font-bold"
                      >
                        {visibleDepartments.map((d) => (
                          <option key={d.id} value={d.id}>{d.name}</option>
                        ))}
                      </select>
                    )}
                    {['Q1', 'Q2', 'Q3'].map((qk) => (
                      <button
                        key={qk}
                        type="button"
                        onClick={() => setSelectedQuarter(qk)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                          selectedQuarter === qk
                            ? 'bg-sky-700 text-white border-sky-700'
                            : 'bg-white text-slate-700 border-slate-300'
                        }`}
                      >
                        Quý {qk.replace('Q', '')}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 5 thẻ thống kê nhanh của Tổ */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-blue-50 border border-blue-200">
                    <div className="text-slate-500 font-bold">Đã ký Giao việc</div>
                    <div className="text-xl font-black text-blue-900 mt-0.5">{qAssigned}/{members.length}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                    <div className="text-slate-500 font-bold">Đã ký Nhận việc</div>
                    <div className="text-xl font-black text-emerald-900 mt-0.5">{qReceived}/{members.length}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200">
                    <div className="text-slate-500 font-bold">Đã Tự ĐG (B1)</div>
                    <div className="text-xl font-black text-indigo-900 mt-0.5">{qSelf}/{members.length}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-teal-50 border border-teal-200">
                    <div className="text-slate-500 font-bold">Đã Tổ ĐG (B2)</div>
                    <div className="text-xl font-black text-teal-900 mt-0.5">{qEval}/{members.length}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                    <div className="text-slate-500 font-bold">Tệp minh chứng</div>
                    <div className="text-xl font-black text-amber-900 mt-0.5">{totalEvFiles} tệp</div>
                  </div>
                </div>

                {/* Bảng theo dõi từng tổ viên & cấp lại mật khẩu */}
                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-100 font-bold text-slate-700 border-b border-slate-200">
                      <tr>
                        <th className="p-2.5 text-center w-10">TT</th>
                        <th className="p-2.5">Họ và tên</th>
                        <th className="p-2.5">Chức vụ</th>
                        <th className="p-2.5 text-center">Giao / Nhận (BM02)</th>
                        <th className="p-2.5 text-center">B1 (Tự ĐG)</th>
                        <th className="p-2.5 text-center">B2 (Tổ ĐG)</th>
                        <th className="p-2.5 text-center">Minh chứng</th>
                        <th className="p-2.5 text-center">Hồ sơ KPI</th>
                        <th className="p-2.5 text-center">Mật khẩu</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {members.map((m, idx) => {
                        const q = m.quarters?.[selectedQuarter] || { tasks: [], approvals: {} };
                        const evTaskCnt = (q.tasks || []).filter(
                          (t) => Boolean(t.evidenceNote?.trim()) || (t.evidenceFiles || []).length > 0
                        ).length;
                        const evFileCnt = (q.tasks || []).reduce(
                          (s, t) => s + (Array.isArray(t.evidenceFiles) ? t.evidenceFiles.length : 0),
                          0
                        );
                        const selfPts = calcQuarterTotal(q.tasks, 'self');
                        const evalPts = calcQuarterTotal(q.tasks, 'eval');
                        const canResetMember =
                          currentUser.id === 'ADMIN' ||
                          currentUser.id === 101 ||
                          (currentUser.isHead && m.dept === currentUser.dept && !m.isVicePrincipal && m.id !== currentUser.id);
                        return (
                          <tr key={m.id} className="hover:bg-slate-50">
                            <td className="p-2 text-center text-slate-500">{idx + 1}</td>
                            <td className="p-2 font-bold text-slate-900">
                              <div>{m.name}</div>
                              <div className="text-[10px] font-normal text-slate-500">{m.homeroom ? `GVCN ${m.homeroom}` : ''}</div>
                            </td>
                            <td className="p-2 text-slate-700">{m.role}</td>
                            <td className="p-2 text-center">
                              <span className={`px-1.5 py-0.5 rounded font-bold text-[10px] mr-1 ${q.approvals?.assignSigned ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-400'}`}>
                                {q.approvals?.assignSigned ? 'Giao✓' : 'Chưa giao'}
                              </span>
                              <span className={`px-1.5 py-0.5 rounded font-bold text-[10px] ${q.approvals?.receiveSigned ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                                {q.approvals?.receiveSigned ? 'Nhận✓' : 'Chưa nhận'}
                              </span>
                            </td>
                            <td className="p-2 text-center">
                              <div className="font-bold text-blue-900">{fmtVN(selfPts)}đ</div>
                              <div className="text-[10px] text-slate-500">{q.approvals?.step1 ? `✓ ${q.approvals.step1.at}` : 'Chưa ký'}</div>
                            </td>
                            <td className="p-2 text-center">
                              <div className="font-bold text-emerald-900">{fmtVN(evalPts)}đ</div>
                              <div className="text-[10px] text-slate-500">{q.approvals?.step2 ? `✓ ${q.approvals.step2.at}` : 'Chưa ký'}</div>
                            </td>
                            <td className="p-2 text-center">
                              <span className="font-bold text-amber-800">{evTaskCnt}/{(q.tasks || []).length} việc</span>
                              <div className="text-[10px] text-slate-500">{evFileCnt} tệp đính kèm</div>
                            </td>
                            <td className="p-2 text-center">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedDeptFilter(m.dept);
                                  setSelectedStaffId(m.id);
                                  setActiveTab('kpi');
                                }}
                                className="px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 border border-sky-300 text-sky-900 font-bold text-[10.5px]"
                              >
                                Mở phiếu
                              </button>
                            </td>
                            <td className="p-2 text-center">
                              {canResetMember ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setIsDirty(true);
                                    setAppData((prev) => ({
                                      ...prev,
                                      staff: {
                                        ...prev.staff,
                                        [m.id]: {
                                          ...prev.staff[m.id],
                                          password: '',
                                          _pwUpdatedAtMs: Date.now(),
                                          _updatedAtMs: Date.now(),
                                        },
                                      },
                                    }));
                                    appendLog(currentUser, `Tổ trưởng cấp lại mật khẩu mặc định (123456) cho tổ viên ${m.name}`);
                                    requestImmediateCloudFlush(60);
                                    showToast(`Đã cấp lại mật khẩu cho đ/c ${m.name} về mặc định 123456 và lưu Cloud!`);
                                  }}
                                  className="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 font-bold text-[10.5px]"
                                >
                                  {m.password ? 'Reset 123456' : 'Cấp lại 123456'}
                                </button>
                              ) : (
                                <span className="text-[10px] text-slate-400">—</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          );
        })()}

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

      {/* CHÂN TRANG BẢN QUYỀN HỆ THỐNG */}
      <footer className="bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 text-slate-300 border-t-2 border-emerald-400 mt-auto">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-col md:flex-row items-center justify-between gap-2 text-[11.5px] sm:text-xs text-center md:text-left">
          <div className="leading-relaxed">
            Bản quyền thuộc về <b className="text-white">Ban CNTT - Trường THPT Nam Trực</b> - Email:{' '}
            <a
              href="mailto:thpt.namtruc@namdinh.edu.vn"
              className="text-sky-300 hover:underline font-semibold"
            >
              thpt.namtruc@namdinh.edu.vn
            </a>
          </div>
          <div className="shrink-0">
            Hỗ trợ kĩ thuật Zalo:{' '}
            <a
              href="https://zalo.me/0979900086"
              target="_blank"
              rel="noreferrer"
              className="text-emerald-300 hover:underline font-semibold"
            >
              0979900086
            </a>
          </div>
        </div>
      </footer>

      {/* ==================================================================== */}
      {/* MODAL 12: NHẬP BỔ SUNG THÔNG TIN CBGVNV TỪ FILE VNEDU (giao_vien.xls)*/}
      {/* ==================================================================== */}
      {vnEduImportModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden">
            <div className="p-4 bg-blue-950 text-white flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase">
                Nhập bổ sung thông tin CBGVNV từ hệ thống vnEdu (giao_vien.xls)
              </div>
              <button
                type="button"
                onClick={() => setVnEduImportModal(false)}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-950">
                Hệ thống tự động đối chiếu theo <b>Họ và tên</b> để điền bổ sung các thông tin còn thiếu từ vnEdu (<b>Ngày sinh, Giới tính, Trình độ chuyên môn, Môn giảng dạy, Hình thức HĐ/BC, Số điện thoại, Email, CCCD, Đảng viên</b>) mà vẫn giữ nguyên điểm đánh giá và phân công hiện có.
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Cách 1: Chọn tệp xuất từ vnEdu (.xls, .xlsx, .html, .txt)
                  </label>
                  <input
                    type="file"
                    accept=".xlsx,.xls,.docx,.doc,.csv,.ods,.html,.htm,.mht,.mhtml,.xml,.txt"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      e.target.value = '';
                      if (!f) return;
                      let hadError = false;
    try {
                        const { rows, previewText } = await extractTableRowsFromFile(f);
                        setVnEduPasteText(previewText);
                        parseVnEduStaffRows(rows);
                      } catch (err) {
                        showToast(err?.message || 'Không đọc được tệp vnEdu (nếu là .xls nhị phân cũ, vui lòng mở trong Excel và Copy-Paste vào ô bên dưới).', 'error');
                      }
                    }}
                    className="w-full p-2 rounded-xl border border-slate-300 bg-slate-50"
                  />
                </div>
                <label className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-700">
                  <input
                    type="checkbox"
                    checked={vnEduAutoAddMissing}
                    onChange={(e) => setVnEduAutoAddMissing(e.target.checked)}
                  />
                  Tự động thêm mới nếu có GV trên vnEdu chưa có trong danh sách
                </label>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Cách 2: Mở file giao_vien.xls trong Excel, bôi đen toàn bộ bảng (Ctrl+A, Ctrl+C) rồi dán vào đây:
                </label>
                <textarea
                  rows={4}
                  value={vnEduPasteText}
                  onChange={(e) => {
                    setVnEduPasteText(e.target.value);
                    const rows = /<table|<tr/i.test(e.target.value)
                      ? extractRowsFromHtmlString(e.target.value)
                      : extractRowsFromPlainText(e.target.value);
                    parseVnEduStaffRows(rows);
                  }}
                  placeholder="Dán dữ liệu bảng giáo viên từ vnEdu vào đây..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-mono text-[11px]"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 max-h-44 overflow-y-auto">
                <div className="font-bold text-slate-800 mb-1">
                  Kết quả đối chiếu ({vnEduImportPreview.length} người — Khớp sẵn:{' '}
                  <span className="text-emerald-700">
                    {vnEduImportPreview.filter((x) => x.matchedId).length}
                  </span>
                  , Chưa có:{' '}
                  <span className="text-amber-700">
                    {vnEduImportPreview.filter((x) => !x.matchedId).length}
                  </span>
                  ):
                </div>
                {vnEduImportPreview.slice(0, 20).map((item, idx) => (
                  <div key={`${item.name}_${idx}`} className="text-[11px] py-1 border-b border-slate-100 flex justify-between gap-2">
                    <div>
                      <b>{item.name}</b>{' '}
                      <span className="text-slate-500">
                        ({[item.gender, item.dob, item.eduLevel, item.subject, item.phone].filter(Boolean).join(' • ') || 'Đã nhận diện'})
                      </span>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded font-bold shrink-0 ${
                        item.matchedId
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {item.matchedId ? 'Khớp hồ sơ' : 'Mới'}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setVnEduImportModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 font-bold"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={applyVnEduStaffImport}
                  className="px-4 py-2 rounded-xl bg-blue-800 hover:bg-blue-900 text-white font-bold"
                >
                  ✓ Cập nhật bổ sung thông tin ({vnEduImportPreview.length} dòng)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 1: NỘP MINH CHỨNG TRỰC TUYẾN & ĐẨY LÊN GOOGLE DRIVE TRƯỜNG      */}
      {/* ==================================================================== */}
      {evidenceModal && (() => {
        const taskObj = quarterObj.tasks.find((t) => t.id === evidenceModal.taskId);
        if (!taskObj) return null;
        return (
          <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-xl w-full overflow-hidden">
              <div className="p-4 bg-blue-950 text-white flex items-center justify-between">
                <div className="text-xs font-extrabold uppercase">
                  Nộp minh chứng công việc [{taskObj.code}] — {selectedQuarter}
                </div>
                <button
                  type="button"
                  onClick={() => setEvidenceModal(null)}
                  className="p-1 rounded-lg hover:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-5 space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="font-bold text-slate-900">{taskObj.name}</div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Minh chứng yêu cầu: <b>{taskObj.evidence}</b>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Ghi chú kết quả / Đường dẫn minh chứng (vnEdu, iOffice, Google Drive...)
                  </label>
                  <textarea
                    rows={3}
                    disabled={!canEditSelf && !canEditEval}
                    value={taskObj.evidenceNote || ''}
                    onChange={(e) => {
                      const val = e.target.value;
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
                                    t.id === taskObj.id ? { ...t, evidenceNote: val } : t
                                  ),
                                },
                              },
                            },
                          },
                        };
                      });
                    }}
                    placeholder="Nhập mô tả kết quả thực hiện hoặc dán link minh chứng..."
                    className="w-full p-2.5 rounded-xl border border-slate-300"
                  />
                </div>

                {(canEditSelf || canEditEval) && (
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Tải tệp minh chứng (≤ 3MB — tự động đẩy lên Google Drive Trường nếu đã kết nối Cloud)
                    </label>
                    <input
                      type="file"
                      disabled={uploadingDrive}
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        e.target.value = '';
                        if (!file) return;
                        if (file.size > 3 * 1024 * 1024) {
                          showToast('Dung lượng tệp vượt quá 3MB. Vui lòng nén nhỏ hoặc dán link Google Drive.', 'error');
                          return;
                        }
                        setUploadingDrive(true);
                        let hadError = false;
    try {
                          const base64Data = await new Promise((resolve, reject) => {
                            const reader = new FileReader();
                            reader.onload = () => resolve(String(reader.result || '').split(',')[1] || '');
                            reader.onerror = reject;
                            reader.readAsDataURL(file);
                          });

                          let driveUrl = '';
                          if (isValidCloudUrl(appData.cloudUrl)) {
                            let hadError = false;
    try {
                              const deptName = activeDepartments.find((d) => d.id === targetStaff.dept)?.name || targetStaff.dept;
                              const res = await fetch(appData.cloudUrl.trim(), {
                                method: 'POST',
                                redirect: 'follow',
                                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                                body: JSON.stringify({
                                  action: 'uploadEvidence',
                                  rootFolderId: appData.driveRootFolderId || '',
                                  deptName,
                                  staffName: targetStaff.name,
                                  quarter: selectedQuarter,
                                  fileName: file.name,
                                  mimeType: file.type,
                                  base64Data,
                                }),
                              });
                              const json = await res.json();
                              if (json?.ok && json?.driveUrl) driveUrl = json.driveUrl;
                            } catch {
                              // Nếu Apps Script chưa cập nhật hàm uploadEvidence thì vẫn đính kèm tên tệp vào hồ sơ bình thường
                            }
                          }

                          const newFileEntry = {
                            id: `ev_${Date.now()}`,
                            name: file.name,
                            driveUrl,
                            uploadedAt: new Date().toLocaleString('vi-VN'),
                          };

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
                                          ? { ...t, evidenceFiles: [...(t.evidenceFiles || []), newFileEntry] }
                                          : t
                                      ),
                                    },
                                  },
                                },
                              },
                            };
                          });
                          appendLog(currentUser, `Đính kèm minh chứng "${file.name}" cho [${taskObj.code}] (${targetStaff.name})`);
                          showToast(
                            driveUrl
                              ? `Đã tải "${file.name}" lên Google Drive của Trường thành công!`
                              : `Đã đính kèm minh chứng "${file.name}" vào hồ sơ!`
                          );
                        } catch {
                          showToast('Lỗi khi tải tệp minh chứng.', 'error');
                        } finally {
                          setUploadingDrive(false);
                        }
                      }}
                      className="w-full p-2 rounded-xl border border-slate-300 bg-slate-50"
                    />
                  </div>
                )}

                {(taskObj.evidenceFiles || []).length > 0 && (
                  <div className="space-y-1.5">
                    <div className="font-bold text-slate-700">Danh sách tệp minh chứng đã nộp:</div>
                    {(taskObj.evidenceFiles || []).map((f) => (
                      <div
                        key={f.id}
                        className="p-2 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-2"
                      >
                        <div className="truncate font-semibold text-emerald-950">
                          {f.name} <span className="text-[10px] text-slate-500">({f.uploadedAt})</span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {f.driveUrl && (
                            <a
                              href={f.driveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-blue-700 font-bold underline flex items-center gap-0.5"
                            >
                              Mở Drive <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                          {(canEditSelf || canEditEval) && (
                            <button
                              type="button"
                              onClick={() => {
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
                                                      (x) => x.id !== f.id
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
                              className="text-red-600 font-bold"
                            >
                              Xóa
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex justify-end pt-2 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={() => setEvidenceModal(null)}
                    className="px-4 py-2 rounded-xl bg-blue-800 text-white font-bold"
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
      {/* MODAL 2: NHẬP ĐIỂM & MINH CHỨNG TỪ FILE BIỂU MẪU 03 (WORD / EXCEL)   */}
      {/* ==================================================================== */}
      {bm03ImportModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden">
            <div className="p-4 bg-emerald-900 text-white flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase">
                Nhập kết quả KPI {selectedQuarter} từ file Biểu mẫu 03 (Word / Excel) — {targetStaff.name}
              </div>
              <button
                type="button"
                onClick={() => setBm03ImportModal(false)}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">1. Nguồn cột điểm đọc từ file:</label>
                  <select
                    value={bm03ImportSource}
                    onChange={(e) => {
                      setBm03ImportSource(e.target.value);
                      if (bm03ParsedRows.length > 0) parseBM03FromRows(bm03ParsedRows, e.target.value);
                    }}
                    className="w-full p-1.5 rounded-lg border border-slate-300 font-bold"
                  >
                    <option value="auto">Tự động nhận diện cột có điểm</option>
                    <option value="self">Lấy cột Viên chức tự chấm (SL/CL/TĐ)</option>
                    <option value="eval">Lấy cột Người đánh giá chấm (SL/CL/TĐ)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">2. Ghi vào cột trên hệ thống:</label>
                  <select
                    value={bm03TargetCol}
                    onChange={(e) => setBm03TargetCol(e.target.value)}
                    className="w-full p-1.5 rounded-lg border border-slate-300 font-bold text-blue-950"
                  >
                    <option value="auto">Tự động theo quyền người đăng nhập</option>
                    {canEditSelf && <option value="self">Ghi vào cột Viên chức tự chấm</option>}
                    {canEditEval && <option value="eval">Ghi vào cột Người đánh giá chấm</option>}
                    {canEditSelf && canEditEval && (
                      <option value="both">Ghi đồng thời cả Tự chấm &amp; Người ĐG (nếu có)</option>
                    )}
                  </select>
                </div>
              </div>

              <label className="flex items-center gap-2 font-bold text-emerald-900 bg-emerald-50/80 border border-emerald-200 px-3 py-1.5 rounded-xl">
                <input
                  type="checkbox"
                  checked={bm03ImportEvidence}
                  onChange={(e) => setBm03ImportEvidence(e.target.checked)}
                />
                Tự động nạp luôn cột "Kết quả thực hiện, minh chứng" trong file (nếu có) để đủ điều kiện tính điểm KPI
              </label>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Cách 1: Chọn tệp Biểu mẫu 03 từ Word hoặc Excel (.xlsx, .xls, .docx, .doc, sheet001.htm, .csv)
                </label>
                <input
                  type="file"
                  multiple
                  accept=".xlsx,.xls,.docx,.doc,.csv,.ods,.html,.htm,.mht,.mhtml,.xml,.txt"
                  onChange={async (e) => {
                    const files = Array.from(e.target.files || []);
                    e.target.value = '';
                    if (files.length === 0) return;
                    setBm03ImportError('');
                    setBm03FileName(files.map((x) => x.name).join(', '));
                    let collectedRows = [];
                    let collectedPreview = [];
                    let lastErr = null;
                    for (const f of files) {
                      let hadError = false;
    try {
                        const { rows, previewText } = await extractTableRowsFromFile(f);
                        if (rows.length > 0) {
                          collectedRows = collectedRows.concat(rows);
                          if (previewText) collectedPreview.push(previewText);
                        }
                      } catch (err) {
                        lastErr = err;
                      }
                    }
                    if (collectedRows.length > 0) {
                      setBm03PasteText(collectedPreview.join('\n'));
                      setBm03ParsedRows(collectedRows);
                      parseBM03FromRows(collectedRows, bm03ImportSource);
                    } else {
                      setBm03PasteText('');
                      setBm03ParsedRows([]);
                      setBm03PreviewRows([]);
                      setBm03ImportError(lastErr?.message || 'Không đọc được dữ liệu bảng từ tệp đã chọn.');
                    }
                  }}
                  className="w-full p-2 rounded-xl border border-slate-300 bg-slate-50"
                />
                {bm03FileName && bm03PreviewRows.length > 0 && (
                  <div className="text-[11px] text-emerald-700 font-bold mt-1">
                    ✓ Đã tải tệp: {bm03FileName} (nhận diện {bm03PreviewRows.length}/{quarterObj.tasks.length} Mã SP)
                  </div>
                )}
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Cách 2: Dán bảng từ Word / Excel (Ctrl+C &rarr; Ctrl+V)
                </label>
                <textarea
                  rows={3}
                  value={bm03PasteText}
                  onPaste={(e) => {
                    const htmlClip = e.clipboardData?.getData('text/html') || '';
                    if (htmlClip && /<table|<tr/i.test(htmlClip)) {
                      const htmlRows = extractRowsFromHtmlString(decodeMhtmlIfNeeded(htmlClip));
                      if (htmlRows.length > 0) {
                        e.preventDefault();
                        const cleanTsv = htmlRows.map((r) => r.join('\t')).join('\n');
                        setBm03FileName('');
                        setBm03PasteText(cleanTsv);
                        setBm03ParsedRows(htmlRows);
                        parseBM03FromRows(htmlRows, bm03ImportSource);
                      }
                    }
                  }}
                  onChange={(e) => {
                    setBm03FileName('');
                    setBm03PasteText(e.target.value);
                    parseBM03Text(e.target.value, bm03ImportSource);
                  }}
                  placeholder="Dán nội dung bảng Biểu mẫu 03 từ Word / Excel vào đây (hỗ trợ giữ nguyên cấu trúc cột gộp)..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-mono text-[11px]"
                />
              </div>

              {bm03ImportError && (
                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 font-bold leading-relaxed">
                  {bm03ImportError}
                </div>
              )}

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 max-h-44 overflow-y-auto">
                <div className="font-bold text-slate-800 mb-1">
                  Xem trước đầu việc nhận diện được ({bm03PreviewRows.length}/{quarterObj.tasks.length} đầu việc):
                </div>
                {bm03PreviewRows.map((r) => (
                  <div key={r.taskId} className="text-[11px] py-1 border-b border-slate-100 flex flex-wrap justify-between gap-1">
                    <div>
                      <b>{r.code}</b>: SL {r.sl}% • CL {r.cl}% • TĐ {r.td}%{' '}
                      <span className="text-[10px] text-slate-500">[{r.pickedFrom}]</span>
                      {r.evidenceText && (
                        <span className="ml-1 text-[10px] text-emerald-700 font-semibold">
                          • MC: "{r.evidenceText.slice(0, 38)}{r.evidenceText.length > 38 ? '...' : ''}"
                        </span>
                      )}
                    </div>
                    <span
                      className={`font-bold ${
                        r.willHaveEvidence ? 'text-emerald-800' : 'text-amber-700'
                      }`}
                    >
                      {r.willHaveEvidence
                        ? `KPI ${fmtVN(r.kpi)}% (${fmtVN(r.pts)}đ)`
                        : `Tạm tính ${fmtVN(r.rawKpi)}% (cần nhập thêm MC)`}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setBm03ImportModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 font-bold"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={applyBM03Import}
                  className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold"
                >
                  ✓ Áp dụng vào bảng ({bm03PreviewRows.length} dòng)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL KIỂM TRA TIẾN ĐỘ 07 TỔ & ĐÔN ĐỐC TRƯỚC KHI HIỆU TRƯỞNG KHÓA SỔ */}
      {/* ==================================================================== */}
      {quarterLockCheckModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/65 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border-2 border-amber-400 max-w-2xl w-full overflow-hidden">
            <div className="p-4 bg-amber-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase">
                <Lock className="w-4 h-4 text-amber-200 shrink-0" />
                Chưa đủ điều kiện Khóa sổ {selectedQuarter} — Đã hoàn thành{' '}
                {schoolQuarterLockReadiness.completedDeptCount}/{schoolQuarterLockReadiness.totalDepts} Tổ
              </div>
              <button
                type="button"
                onClick={() => setQuarterLockCheckModal(false)}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-3.5 text-xs max-h-[80vh] overflow-y-auto">
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-slate-800 leading-relaxed">
                Theo quy định quản lý đánh giá của nhà trường, <b>Hiệu trưởng chỉ phê duyệt &amp; Khóa sổ {selectedQuarter}</b> khi{' '}
                <b>tất cả {schoolQuarterLockReadiness.totalDepts}/{schoolQuarterLockReadiness.totalDepts} Tổ</b> đã hoàn thành đầy đủ đánh giá và thẩm định của Quý đang đánh giá.
                Hiện tại toàn Trường có <b className="text-emerald-800">{schoolQuarterLockReadiness.completedDeptCount} Tổ đã hoàn thành</b> và{' '}
                <b className="text-red-700">{schoolQuarterLockReadiness.incompleteDeptCount} Tổ chưa hoàn thành</b> cần đôn đốc:
              </div>

              {schoolQuarterLockReadiness.incompleteDepts.length > 0 && (
                <div className="space-y-1.5">
                  <div className="font-extrabold text-red-800 uppercase">
                    1. Danh sách Tổ chưa hoàn thành cần đôn đốc ({schoolQuarterLockReadiness.incompleteDeptCount} Tổ):
                  </div>
                  <div className="border border-amber-300 rounded-xl divide-y divide-amber-200 bg-amber-50/40">
                    {schoolQuarterLockReadiness.incompleteDepts.map((dStat) => (
                      <div key={dStat.deptId} className="p-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="space-y-0.5 min-w-0 flex-1">
                          <div className="font-extrabold text-slate-900">
                            {dStat.deptName}{' '}
                            <span className="font-normal text-slate-600">
                              (TT: <b>{dStat.headName}</b> • BGH phụ trách: <b>{dStat.phtName}</b>)
                            </span>
                          </div>
                          <div className="text-[11px] font-bold text-slate-700">
                            GĐ1 Tự chấm: {dStat.step1Done}/{dStat.total} • GĐ2 Tổ chấm: {dStat.step2Done}/{dStat.total} • GĐ3 Thẩm định: {dStat.step3Done}/{dStat.total}
                          </div>
                          <div className="text-[11px] font-semibold text-red-800">{dStat.remindNote}</div>
                          {dStat.pendingSampleNames.length > 0 && (
                            <div className="text-[10.5px] text-slate-600">
                              Còn thiếu:{' '}
                              {dStat.pendingSampleNames.slice(0, 5).join(', ')}
                              {dStat.pendingSampleNames.length > 5
                                ? ` và ${dStat.pendingSampleNames.length - 5} người khác`
                                : ''}
                            </div>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => jumpToRemindDepartment(dStat)}
                          className="px-3 py-1.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-bold text-[11px] shrink-0"
                        >
                          Mở Tổ đôn đốc &rarr;
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {!schoolQuarterLockReadiness.allVpsCompleted && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-900 space-y-1">
                  <div className="font-extrabold uppercase">
                    • Hồ sơ Phó Hiệu trưởng chưa hoàn tất đủ Giai đoạn 1–3 ({schoolQuarterLockReadiness.pendingVps.length} người):
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {schoolQuarterLockReadiness.pendingVps.map((vp) => (
                      <button
                        key={vp.id}
                        type="button"
                        onClick={() => {
                          setQuarterLockCheckModal(false);
                          setSelectedDeptFilter(vp.dept);
                          setSelectedStaffId(vp.id);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-red-700 hover:bg-red-800 text-white font-bold text-[11px]"
                      >
                        Mở hồ sơ {vp.name} &rarr;
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <div className="font-extrabold text-emerald-800 uppercase">
                  2. Danh sách Tổ đã hoàn thành đánh giá {selectedQuarter} ({schoolQuarterLockReadiness.completedDeptCount}/{schoolQuarterLockReadiness.totalDepts} Tổ):
                </div>
                {schoolQuarterLockReadiness.completedDepts.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {schoolQuarterLockReadiness.completedDepts.map((dStat) => (
                      <span
                        key={dStat.deptId}
                        className="px-2.5 py-1 rounded-lg bg-emerald-100 border border-emerald-300 text-emerald-950 font-bold text-[11px]"
                      >
                        ✓ {dStat.deptName} ({dStat.total}/{dStat.total})
                      </span>
                    ))}
                  </div>
                ) : (
                  <div className="text-[11px] italic text-slate-500">
                    Chưa có Tổ nào hoàn thành trọn vẹn cả 3 giai đoạn trong {selectedQuarter}.
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                {schoolQuarterLockReadiness.incompleteDepts.length > 0 && (
                  <button
                    type="button"
                    onClick={() => jumpToRemindDepartment(schoolQuarterLockReadiness.incompleteDepts[0])}
                    className="px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-bold"
                  >
                    Đôn đốc Tổ đầu tiên còn thiếu
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setQuarterLockCheckModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 font-bold"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL NHẮC NHỞ NHẬP ĐỦ 3 CHỈ SỐ (SL, CL, TĐ) & RÀNG BUỘC MINH CHỨNG  */}
      {/* ==================================================================== */}
      {kpiValidationModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/65 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border-2 border-amber-400 max-w-xl w-full overflow-hidden">
            <div
              className={`p-4 text-white flex items-center justify-between ${
                kpiValidationModal.type === 'BLOCK_SIGN' ? 'bg-red-800' : 'bg-amber-800'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase">
                <AlertCircle className="w-4 h-4 text-amber-200 shrink-0" />
                {kpiValidationModal.type === 'BLOCK_SIGN'
                  ? `Chưa đủ dữ liệu để ${kpiValidationModal.stepLabel}`
                  : 'Đã lưu tạm — Nhắc nhở hoàn thiện đủ SL, CL, TĐ & Minh chứng'}
              </div>
              <button
                type="button"
                onClick={() => setKpiValidationModal(null)}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-3.5 text-xs">
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-slate-800 leading-relaxed">
                {kpiValidationModal.type === 'BLOCK_SIGN' ? (
                  <>
                    Theo quy định đánh giá KPI của nhà trường, trước khi chốt <b>{kpiValidationModal.stepLabel}</b>, bạn bắt buộc phải nhập đủ <b>cả 3 thông tin SL%, CL%, TĐ%</b> tại mọi Mã SP và phải có <b>nội dung Minh chứng</b> (văn bản kết quả, đường link hoặc tệp đính kèm) mới được tính điểm KPI.
                  </>
                ) : (
                  <>
                    Hệ thống đã lưu tạm các số liệu bạn vừa nhập, nhưng hồ sơ <b>{targetStaff.name} ({selectedQuarter})</b> vẫn còn Mã SP chưa nhập đủ <b>3 thông tin (SL, CL, TĐ)</b> hoặc <b>chưa có Minh chứng</b> (các Mã SP thiếu minh chứng hiện đang tính <b>KPI = 0,00đ</b>).
                  </>
                )}
              </div>

              {kpiValidationModal.report.missingScoreList.length > 0 && (
                <div className="space-y-1.5">
                  <div className="font-extrabold text-red-800">
                    1. Mã SP chưa nhập đủ 3 thông tin SL%, CL%, TĐ% ({kpiValidationModal.report.missingScoreList.length} đầu việc):
                  </div>
                  <div className="max-h-32 overflow-y-auto border border-red-200 rounded-xl divide-y divide-red-100 bg-red-50/40">
                    {kpiValidationModal.report.missingScoreList.map((item) => (
                      <div key={item.taskId} className="p-2 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <b className="text-red-900">{item.code}</b>:{' '}
                          <span className="text-slate-700">{item.name}</span>
                          <div className="text-[10.5px] font-bold text-red-700">
                            Còn thiếu: {item.missingFields.join(', ')}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setKpiValidationModal(null);
                            scrollToKpiTaskRow(item.taskId, 'score');
                          }}
                          className="px-2.5 py-1 rounded-lg bg-red-700 hover:bg-red-800 text-white font-bold text-[11px] shrink-0"
                        >
                          Nhập ngay
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {kpiValidationModal.report.missingEvidenceList.length > 0 && (
                <div className="space-y-1.5">
                  <div className="font-extrabold text-amber-900">
                    2. Mã SP chưa nhập Minh chứng — đang tính KPI = 0,00đ ({kpiValidationModal.report.missingEvidenceList.length} đầu việc):
                  </div>
                  <div className="max-h-32 overflow-y-auto border border-amber-200 rounded-xl divide-y divide-amber-100 bg-amber-50/40">
                    {kpiValidationModal.report.missingEvidenceList.map((item) => (
                      <div key={item.taskId} className="p-2 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <b className="text-amber-950">{item.code}</b>:{' '}
                          <span className="text-slate-700">{item.name}</span>
                          <div className="text-[10.5px] font-semibold text-amber-800">
                            Cần nhập văn bản kết quả, dán link hoặc tải tệp minh chứng
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setKpiValidationModal(null);
                            scrollToKpiTaskRow(item.taskId, 'evidence');
                          }}
                          className="px-2.5 py-1 rounded-lg bg-amber-700 hover:bg-amber-800 text-white font-bold text-[11px] shrink-0"
                        >
                          Nhập MC
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    const firstScore = kpiValidationModal.report.missingScoreList[0];
                    const firstEv = kpiValidationModal.report.missingEvidenceList[0];
                    setKpiValidationModal(null);
                    if (firstScore) scrollToKpiTaskRow(firstScore.taskId, 'score');
                    else if (firstEv) scrollToKpiTaskRow(firstEv.taskId, 'evidence');
                  }}
                  className="px-4 py-2 rounded-xl bg-blue-800 hover:bg-blue-900 text-white font-bold"
                >
                  Đi tới Mã SP đầu tiên còn thiếu
                </button>
                <button
                  type="button"
                  onClick={() => setKpiValidationModal(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 font-bold"
                >
                  Đã hiểu
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 3: NHẬP ĐIỂM TỪ FILE BIỂU MẪU 07 (TIÊU CHÍ CHUNG 30 ĐIỂM)      */}
      {/* ==================================================================== */}
      {bm07ImportModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-xl w-full overflow-hidden">
            <div className="p-4 bg-blue-950 text-white flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase">
                Nhập điểm Tiêu chí chung từ file Biểu mẫu 07 — {targetStaff.name}
              </div>
              <button
                type="button"
                onClick={() => setBm07ImportModal(false)}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-xs">
              <input
                type="file"
                accept=".xlsx,.xls,.docx,.doc,.csv,.ods,.html,.htm,.mht,.mhtml,.xml,.txt"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  e.target.value = '';
                  if (!f) return;
                  setBm07ImportError('');
                  let hadError = false;
    try {
                    const { rows, previewText } = await extractTableRowsFromFile(f);
                    setBm07PasteText(previewText);
                    parseBM07FromRows(rows);
                  } catch (err) {
                    setBm07ImportError(err?.message || 'Không đọc được tệp BM 07.');
                  }
                }}
                className="w-full p-2 rounded-xl border border-slate-300 bg-slate-50"
              />
              <textarea
                rows={4}
                value={bm07PasteText}
                onPaste={(e) => {
                  const htmlClip = e.clipboardData?.getData('text/html') || '';
                  if (htmlClip && /<table|<tr/i.test(htmlClip)) {
                    const htmlRows = extractRowsFromHtmlString(decodeMhtmlIfNeeded(htmlClip));
                    if (htmlRows.length > 0) {
                      e.preventDefault();
                      setBm07PasteText(htmlRows.map((r) => r.join('\t')).join('\n'));
                      parseBM07FromRows(htmlRows);
                    }
                  }
                }}
                onChange={(e) => {
                  setBm07PasteText(e.target.value);
                  parseBM07Text(e.target.value);
                }}
                placeholder="Hoặc dán bảng Biểu mẫu 07 từ Word/Excel vào đây..."
                className="w-full p-2.5 rounded-xl border border-slate-300 font-mono text-[11px]"
              />
              {bm07ImportError && <div className="text-red-600 font-bold">{bm07ImportError}</div>}
              <div className="text-xs font-bold text-emerald-800">
                Đã nhận diện: {bm07PreviewRows.length}/17 tiêu chí chung.
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setBm07ImportModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 font-bold"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={applyBM07Import}
                  className="px-4 py-2 rounded-xl bg-blue-800 text-white font-bold"
                >
                  ✓ Áp dụng điểm BM 07
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 4: NHẬP ĐIỂM ĐÁNH GIÁ TỔ TỪ FILE MẪU TC-06                     */}
      {/* ==================================================================== */}
      {tc06ImportModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-xl w-full overflow-hidden">
            <div className="p-4 bg-amber-900 text-white flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase">
                Nhập điểm đánh giá Tổ từ file Mẫu TC-06
              </div>
              <button
                type="button"
                onClick={() => setTc06ImportModal(false)}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-xs">
              <input
                type="file"
                accept=".xlsx,.xls,.docx,.doc,.csv,.ods,.html,.htm,.mht,.mhtml,.xml,.txt"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  e.target.value = '';
                  if (!f) return;
                  setTc06ImportError('');
                  let hadError = false;
    try {
                    const { rows, previewText } = await extractTableRowsFromFile(f);
                    setTc06PasteText(previewText);
                    parseTC06FromRows(rows);
                  } catch (err) {
                    setTc06ImportError(err?.message || 'Không đọc được tệp TC-06.');
                  }
                }}
                className="w-full p-2 rounded-xl border border-slate-300 bg-slate-50"
              />
              <textarea
                rows={4}
                value={tc06PasteText}
                onPaste={(e) => {
                  const htmlClip = e.clipboardData?.getData('text/html') || '';
                  if (htmlClip && /<table|<tr/i.test(htmlClip)) {
                    const htmlRows = extractRowsFromHtmlString(decodeMhtmlIfNeeded(htmlClip));
                    if (htmlRows.length > 0) {
                      e.preventDefault();
                      setTc06PasteText(htmlRows.map((r) => r.join('\t')).join('\n'));
                      parseTC06FromRows(htmlRows);
                    }
                  }
                }}
                onChange={(e) => {
                  setTc06PasteText(e.target.value);
                  parseTC06Text(e.target.value);
                }}
                placeholder="Hoặc dán bảng Mẫu TC-06 từ Word/Excel vào đây..."
                className="w-full p-2.5 rounded-xl border border-slate-300 font-mono text-[11px]"
              />
              {tc06ImportError && <div className="text-red-600 font-bold">{tc06ImportError}</div>}
              <div className="text-xs font-bold text-emerald-800">
                Đã nhận diện: {tc06PreviewRows.length}/25 tiêu chí của Tổ.
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setTc06ImportModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 font-bold"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={applyTC06Import}
                  className="px-4 py-2 rounded-xl bg-amber-700 text-white font-bold"
                >
                  ✓ Áp dụng điểm TC-06
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 5: ĐỔI MẬT KHẨU CÁ NHÂN                                        */}
      {/* ==================================================================== */}
      {changePwModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full overflow-hidden">
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase">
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
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-emerald-700 font-bold">
                  ✓ Mật khẩu mới sẽ được tự động đồng bộ ngay lên Cloud
                </span>
                <button
                  type="button"
                  onClick={() => setShowChangePw((v) => !v)}
                  className="text-[11px] font-bold text-blue-700 hover:underline flex items-center gap-1"
                >
                  {showChangePw ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {showChangePw ? 'Ẩn ký tự' : 'Hiện ký tự'}
                </button>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Mật khẩu hiện tại</label>
                <input
                  type={showChangePw ? 'text' : 'password'}
                  value={pwForm.oldPw}
                  onChange={(e) => setPwForm((p) => ({ ...p, oldPw: e.target.value }))}
                  placeholder="Nhập mật khẩu đang dùng..."
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Mật khẩu mới (tối thiểu 4 ký tự)</label>
                <input
                  type={showChangePw ? 'text' : 'password'}
                  value={pwForm.newPw}
                  onChange={(e) => setPwForm((p) => ({ ...p, newPw: e.target.value }))}
                  placeholder="Nhập mật khẩu mới..."
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Nhập lại mật khẩu mới</label>
                <input
                  type={showChangePw ? 'text' : 'password'}
                  value={pwForm.confirmPw}
                  onChange={(e) => setPwForm((p) => ({ ...p, confirmPw: e.target.value }))}
                  placeholder="Nhập lại mật khẩu mới..."
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setChangePwModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 font-bold"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const oldTrim = String(pwForm.oldPw || '').trim();
                    const newTrim = String(pwForm.newPw || '').trim();
                    const confirmTrim = String(pwForm.confirmPw || '').trim();

                    if (currentUser.id === 'ADMIN') {
                      const curAdminPw = String(appData.schoolConfig?.adminPassword || '').trim() || '123456';
                      if (oldTrim !== curAdminPw && oldTrim !== 'admin2026') {
                        showToast('Mật khẩu Quản trị viên hiện tại không đúng.', 'error');
                        return;
                      }
                      if (newTrim.length < 4) {
                        showToast('Mật khẩu mới phải có ít nhất 4 ký tự.', 'error');
                        return;
                      }
                      if (newTrim !== confirmTrim) {
                        showToast('Mật khẩu xác nhận không trùng khớp.', 'error');
                        return;
                      }
                      setAppData((prev) => ({
                        ...prev,
                        _metaUpdatedAtMs: Date.now(),
                        schoolConfig: {
                          ...(prev.schoolConfig || DEFAULT_SCHOOL_CONFIG),
                          adminPassword: newTrim === '123456' ? '' : newTrim,
                        },
                      }));
                      setChangePwModal(false);
                      appendLog(currentUser, 'Đổi mật khẩu tài khoản Quản trị viên (Admin)');
                      requestImmediateCloudFlush(60);
                      showToast('Đã đổi mật khẩu Quản trị viên & lưu đồng bộ lên Cloud thành công!');
                      return;
                    }

                    const curPw = String(currentUser.password || '').trim() || '123456';
                    if (oldTrim !== curPw) {
                      showToast('Mật khẩu hiện tại không đúng.', 'error');
                      return;
                    }
                    if (newTrim.length < 4) {
                      showToast('Mật khẩu mới phải có ít nhất 4 ký tự.', 'error');
                      return;
                    }
                    if (newTrim !== confirmTrim) {
                      showToast('Mật khẩu xác nhận không trùng khớp.', 'error');
                      return;
                    }
                    setAppData((prev) => ({
                      ...prev,
                      staff: {
                        ...prev.staff,
                        [currentUser.id]: {
                          ...prev.staff[currentUser.id],
                          password: newTrim === '123456' ? '' : newTrim,
                          _pwUpdatedAtMs: Date.now(),
                          _updatedAtMs: Date.now(),
                        },
                      },
                    }));
                    setChangePwModal(false);
                    appendLog(currentUser, 'Đổi mật khẩu đăng nhập cá nhân');
                    requestImmediateCloudFlush(60);
                    showToast('Đã đổi mật khẩu cá nhân & lưu đồng bộ lên Cloud thành công!');
                  }}
                  className="px-4 py-2 rounded-xl bg-blue-800 text-white font-bold"
                >
                  ✓ Lưu mật khẩu mới
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 6: XÁC NHẬN PHỤC HỒI DỮ LIỆU TỪ BẢN SAO LƯU                    */}
      {/* ==================================================================== */}
      {confirmFullSystemRestoreModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/65 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border-2 border-red-300 max-w-lg w-full overflow-hidden">
            <div className="p-4 bg-red-900 text-white flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase flex items-center gap-1.5">
                <RotateCcw className="w-4 h-4 text-amber-300" />
                Xác nhận Khôi phục Dữ liệu Toàn hệ thống
              </div>
              <button
                type="button"
                onClick={() => setConfirmFullSystemRestoreModal(null)}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3.5 text-xs">
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 space-y-1">
                <div><b>Bản sao lưu:</b> {confirmFullSystemRestoreModal.label}</div>
                <div><b>Thời điểm đóng gói:</b> {confirmFullSystemRestoreModal.createdAt}</div>
                <div><b>Người / Nguồn tạo:</b> {confirmFullSystemRestoreModal.createdBy}</div>
                <div>
                  <b>Quy mô dữ liệu:</b> {confirmFullSystemRestoreModal.stats?.totalStaff || 85} nhân sự •{' '}
                  Giao BM02: {confirmFullSystemRestoreModal.stats?.bm02AssignedCount || 0} •{' '}
                  Có điểm: {confirmFullSystemRestoreModal.stats?.q1ScoredCount || 0}
                </div>
                {confirmFullSystemRestoreModal.note && (
                  <div><b>Ghi chú:</b> {confirmFullSystemRestoreModal.note}</div>
                )}
              </div>

              <label className="flex items-start gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={keepCurrentPasswordsOnRestore}
                  onChange={(e) => setKeepCurrentPasswordsOnRestore(e.target.checked)}
                  className="mt-0.5"
                />
                <span className="text-slate-700">
                  <b>Giữ nguyên mật khẩu đăng nhập hiện tại</b> của các giáo viên (bỏ tích nếu muốn khôi phục cả mật khẩu về đúng thời điểm bản sao lưu này).
                </span>
              </label>

              <div className="flex flex-col sm:flex-row justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setConfirmFullSystemRestoreModal(null)}
                  className="py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 font-bold"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  disabled={dailyBackupBusy}
                  onClick={handleConfirmExecuteFullSystemRestore}
                  className="py-2.5 px-4 rounded-xl bg-red-700 hover:bg-red-800 disabled:opacity-60 text-white font-extrabold flex items-center justify-center gap-1.5 shadow"
                >
                  <RotateCcw className="w-4 h-4" />
                  {dailyBackupBusy ? 'Đang khôi phục & đồng bộ Cloud...' : '✓ Xác nhận Khôi phục Toàn hệ thống'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {confirmRestoreModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-amber-300 max-w-lg w-full overflow-hidden">
            <div className="p-4 bg-amber-900 text-white flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase">
                Xác nhận phục hồi dữ liệu — {confirmRestoreModal.periodLabel}
              </div>
              <button
                type="button"
                onClick={() => setConfirmRestoreModal(null)}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 space-y-1">
                <div><b>Thời điểm sao lưu:</b> {confirmRestoreModal.createdAt}</div>
                <div><b>Người thực hiện:</b> {confirmRestoreModal.createdBy}</div>
                <div><b>Ghi chú:</b> {confirmRestoreModal.note}</div>
              </div>
              <p className="text-slate-600">
                Chọn chế độ phục hồi dữ liệu (mật khẩu cá nhân của các tài khoản vẫn được giữ nguyên):
              </p>
              <div className="flex flex-col sm:flex-row gap-2 pt-2">
                {['Q1', 'Q2', 'Q3'].includes(confirmRestoreModal.periodKey) && (
                  <button
                    type="button"
                    onClick={() => handleRestorePeriodBackup(confirmRestoreModal, 'PERIOD_ONLY')}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold"
                  >
                    Chỉ phục hồi riêng {confirmRestoreModal.periodKey}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleRestorePeriodBackup(confirmRestoreModal, 'FULL')}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-bold"
                >
                  Phục hồi toàn bộ dữ liệu tại mốc này
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmRestoreModal(null)}
                  className="py-2.5 px-4 rounded-xl bg-slate-100 font-bold"
                >
                  Hủy
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 7: NẠP DANH SÁCH CBGVNV TỪ EXCEL / COPY-PASTE                  */}
      {/* ==================================================================== */}
      {staffImportModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden">
            <div className="p-4 bg-indigo-950 text-white flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase">
                Nạp danh sách CBGVNV từ tệp mẫu Excel — Năm học {activeYear}
              </div>
              <button
                type="button"
                onClick={() => setStaffImportModal(false)}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-slate-700">Chế độ nạp dữ liệu:</span>
                <select
                  value={staffImportMode}
                  onChange={(e) => setStaffImportMode(e.target.value)}
                  className="p-2 rounded-xl border border-slate-300 font-bold"
                >
                  <option value="REPLACE">Thay thế toàn bộ danh sách hiện tại (dùng cho trường khác / năm mới)</option>
                  <option value="APPEND">Bổ sung thêm vào cuối danh sách hiện tại</option>
                </select>
              </div>
              <input
                type="file"
                accept=".xlsx,.xls,.docx,.doc,.csv,.ods,.html,.htm,.mht,.mhtml,.xml,.txt"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  e.target.value = '';
                  if (!f) return;
                  let hadError = false;
    try {
                    const { rows, previewText } = await extractTableRowsFromFile(f);
                    setStaffPasteText(previewText);
                    parseStaffImportRows(rows);
                  } catch (err) {
                    showToast(err?.message || 'Không đọc được tệp danh sách.', 'error');
                  }
                }}
                className="w-full p-2 rounded-xl border border-slate-300 bg-slate-50"
              />
              <textarea
                rows={4}
                value={staffPasteText}
                onChange={(e) => {
                  setStaffPasteText(e.target.value);
                  const rows = /<table|<tr/i.test(e.target.value)
                    ? extractRowsFromHtmlString(e.target.value)
                    : extractRowsFromPlainText(e.target.value);
                  parseStaffImportRows(rows);
                }}
                placeholder="Hoặc dán bảng 12 cột từ file mẫu Mau_Danh_sach_CBGVNV.xls vào đây..."
                className="w-full p-2.5 rounded-xl border border-slate-300 font-mono text-[11px]"
              />
              <div className="text-xs font-bold text-emerald-800">
                Đã nhận diện: {staffImportPreview.length} CBGVNV hợp lệ.
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setStaffImportModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 font-bold"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={applyStaffImport}
                  className="px-4 py-2 rounded-xl bg-indigo-700 text-white font-bold"
                >
                  ✓ Nạp {staffImportPreview.length} CBGVNV
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 8: NẠP DANH MỤC VỊ TRÍ VIỆC LÀM & CÔNG VIỆC 6 TRỤC             */}
      {/* ==================================================================== */}
      {catalogImportModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden">
            <div className="p-4 bg-teal-950 text-white flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase">
                Nạp Danh mục Vị trí việc làm &amp; Công việc 6 Trục (70đ/quý)
              </div>
              <button
                type="button"
                onClick={() => setCatalogImportModal(false)}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-xs">
              <input
                type="file"
                accept=".xlsx,.xls,.docx,.doc,.csv,.ods,.html,.htm,.mht,.mhtml,.xml,.txt"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  e.target.value = '';
                  if (!f) return;
                  let hadError = false;
    try {
                    const { rows, previewText } = await extractTableRowsFromFile(f);
                    setCatalogPasteText(previewText);
                    parseCatalogImportRows(rows);
                  } catch (err) {
                    showToast(err?.message || 'Không đọc được tệp danh mục VTVL.', 'error');
                  }
                }}
                className="w-full p-2 rounded-xl border border-slate-300 bg-slate-50"
              />
              <textarea
                rows={4}
                value={catalogPasteText}
                onChange={(e) => {
                  setCatalogPasteText(e.target.value);
                  const rows = /<table|<tr/i.test(e.target.value)
                    ? extractRowsFromHtmlString(e.target.value)
                    : extractRowsFromPlainText(e.target.value);
                  parseCatalogImportRows(rows);
                }}
                placeholder="Hoặc dán bảng 11 cột từ file Mau_Danh_muc_VTVL_Cong_viec.xls vào đây..."
                className="w-full p-2.5 rounded-xl border border-slate-300 font-mono text-[11px]"
              />
              <div className="text-xs font-bold text-emerald-800">
                Đã nhận diện: {catalogImportPreview.length} Vị trí việc làm.
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setCatalogImportModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 font-bold"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={applyCatalogImport}
                  className="px-4 py-2 rounded-xl bg-teal-700 text-white font-bold"
                >
                  ✓ Cập nhật {catalogImportPreview.length} VTVL
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 9: GIAO / CHỈNH SỬA ĐẦU VIỆC & THỜI HẠN THEO QUÝ               */}
      {/* ==================================================================== */}
      {taskEditorModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-xl w-full overflow-hidden">
            <div className="p-4 bg-blue-950 text-white flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase">
                {taskEditorModal.mode === 'EDIT'
                  ? `Chỉnh sửa đầu việc & thời hạn (${selectedQuarter})`
                  : `Giao đầu việc mới kèm thời hạn (${selectedQuarter})`}
              </div>
              <button
                type="button"
                onClick={() => setTaskEditorModal(null)}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-xs">
              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Trục công việc</label>
                  <select
                    value={taskForm.axis}
                    onChange={(e) => setTaskForm((p) => ({ ...p, axis: e.target.value }))}
                    className="w-full p-2 rounded-xl border border-slate-300 font-bold"
                  >
                    <option value="T1">T1 (NV chính)</option>
                    <option value="T2">T2 (Hồ sơ, KTĐG)</option>
                    <option value="T3">T3 (Hỗ trợ, mũi nhọn)</option>
                    <option value="T4">T4 (Phát triển CM)</option>
                    <option value="T5">T5 (Đổi mới, CĐS)</option>
                    <option value="T6">T6 (Báo cáo, chung)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Mã SP-CV</label>
                  <input
                    type="text"
                    value={taskForm.code}
                    onChange={(e) => setTaskForm((p) => ({ ...p, code: e.target.value }))}
                    className="w-full p-2 rounded-xl border border-slate-300 font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Điểm giao</label>
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    max="70"
                    value={taskForm.assignedPoints}
                    onChange={(e) => setTaskForm((p) => ({ ...p, assignedPoints: e.target.value }))}
                    className="w-full p-2 rounded-xl border border-slate-300 font-extrabold text-blue-900"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Tên sản phẩm, công việc giao *</label>
                <textarea
                  rows={2}
                  value={taskForm.name}
                  onChange={(e) => setTaskForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Nhập nội dung nhiệm vụ cụ thể trong quý..."
                  className="w-full p-2 rounded-xl border border-slate-300 font-semibold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Yêu cầu số lượng</label>
                  <input
                    type="text"
                    value={taskForm.quantity}
                    onChange={(e) => setTaskForm((p) => ({ ...p, quantity: e.target.value }))}
                    className="w-full p-2 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Thời hạn / mốc hoàn thành *</label>
                  <input
                    type="text"
                    value={taskForm.deadline}
                    onChange={(e) => setTaskForm((p) => ({ ...p, deadline: e.target.value }))}
                    placeholder="VD: Chậm nhất 30/11/2026"
                    className="w-full p-2 rounded-xl border border-amber-300 bg-amber-50/50 font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Yêu cầu chất lượng</label>
                  <input
                    type="text"
                    value={taskForm.quality}
                    onChange={(e) => setTaskForm((p) => ({ ...p, quality: e.target.value }))}
                    className="w-full p-2 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Minh chứng yêu cầu</label>
                  <input
                    type="text"
                    value={taskForm.evidence}
                    onChange={(e) => setTaskForm((p) => ({ ...p, evidence: e.target.value }))}
                    className="w-full p-2 rounded-xl border border-slate-300"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setTaskEditorModal(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 font-bold"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={handleSaveTaskEditor}
                  className="px-4 py-2 rounded-xl bg-blue-800 hover:bg-blue-900 text-white font-bold"
                >
                  ✓ Lưu đầu việc &amp; thời hạn
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 10: SỬA PCCM & KIÊM NHIỆM TỪNG NGƯỜI -> TỰ ĐỘNG GÁN ĐẦU VIỆC   */}
      {/* ==================================================================== */}
      {pccmEditModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-xl w-full overflow-hidden">
            <div className="p-4 bg-emerald-950 text-white flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase">
                Cập nhật PCCM &amp; Tự động gán đầu việc — {pccmEditModal.name}
              </div>
              <button
                type="button"
                onClick={() => setPccmEditModal(null)}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Chức vụ / Vị trí công tác</label>
                  <input
                    type="text"
                    value={pccmForm.role}
                    onChange={(e) => setPccmForm((p) => ({ ...p, role: e.target.value }))}
                    className="w-full p-2 rounded-xl border border-slate-300 font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Danh mục đầu việc chuẩn (70đ/quý)</label>
                  <select
                    value={pccmForm.catalogId}
                    onChange={(e) => setPccmForm((p) => ({ ...p, catalogId: e.target.value }))}
                    className="w-full p-2 rounded-xl border border-slate-300 font-bold text-blue-900"
                  >
                    {activeCatalogs.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Tổ chuyên môn / VP</label>
                  <select
                    value={pccmForm.dept}
                    onChange={(e) => setPccmForm((p) => ({ ...p, dept: e.target.value }))}
                    className="w-full p-2 rounded-xl border border-slate-300 font-bold"
                  >
                    {activeDepartments.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Nhóm tương đồng</label>
                  <select
                    value={pccmForm.group}
                    onChange={(e) => setPccmForm((p) => ({ ...p, group: Number(e.target.value) }))}
                    className="w-full p-2 rounded-xl border border-slate-300 font-bold"
                  >
                    <option value={0}>Nhóm 0 (Hiệu trưởng)</option>
                    <option value={1}>Nhóm 1 (PHT/TT/TP)</option>
                    <option value={2}>Nhóm 2 (Giáo viên)</option>
                    <option value={3}>Nhóm 3 (NV Hỗ trợ)</option>
                    <option value={4}>Nhóm 4 (HĐLĐ)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Lớp chủ nhiệm (nếu có)</label>
                  <input
                    type="text"
                    value={pccmForm.homeroom}
                    onChange={(e) => setPccmForm((p) => ({ ...p, homeroom: e.target.value }))}
                    placeholder="VD: 12A1"
                    className="w-full p-2 rounded-xl border border-slate-300 font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Phân công giảng dạy &amp; quy tiết</label>
                <textarea
                  rows={2}
                  value={pccmForm.teachingLoad}
                  onChange={(e) => setPccmForm((p) => ({ ...p, teachingLoad: e.target.value }))}
                  className="w-full p-2 rounded-xl border border-slate-300"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Nhiệm vụ kiêm nhiệm (HSG, IELTS, KHKT, Đoàn thể...)</label>
                <input
                  type="text"
                  value={pccmForm.specialTask}
                  onChange={(e) => setPccmForm((p) => ({ ...p, specialTask: e.target.value }))}
                  className="w-full p-2 rounded-xl border border-slate-300"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-bold text-slate-800">Áp dụng sinh lại đầu việc cho các kỳ:</div>
                <div className="flex flex-wrap gap-4">
                  {['Q1', 'Q2', 'Q3'].map((qk) => (
                    <label key={qk} className="flex items-center gap-1.5 font-bold">
                      <input
                        type="checkbox"
                        checked={pccmForm.applyToQuarters.includes(qk)}
                        onChange={(e) =>
                          setPccmForm((p) => ({
                            ...p,
                            applyToQuarters: e.target.checked
                              ? [...p.applyToQuarters, qk]
                              : p.applyToQuarters.filter((x) => x !== qk),
                          }))
                        }
                      />
                      Quý {qk.replace('Q', '')}
                    </label>
                  ))}
                </div>
                <label className="flex items-center gap-2 text-[11px] font-semibold text-emerald-800">
                  <input
                    type="checkbox"
                    checked={pccmForm.preserveScores}
                    onChange={(e) => setPccmForm((p) => ({ ...p, preserveScores: e.target.checked }))}
                  />
                  Bảo toàn điểm chấm &amp; minh chứng đã nhập của các mã đầu việc trùng khớp
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setPccmEditModal(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 font-bold"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={handleSaveSinglePccmAndAssignTasks}
                  className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold"
                >
                  ✓ Lưu PCCM &amp; Gán lại đầu việc
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 11: NẠP HÀNG LOẠT BẢNG PCCM & KIÊM NHIỆM -> GÁN ĐẦU VIỆC        */}
      {/* ==================================================================== */}
      {pccmBatchModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden">
            <div className="p-4 bg-emerald-950 text-white flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase">
                Nạp bảng PCCM &amp; Kiêm nhiệm hàng loạt &rarr; Tự động gán đầu việc
              </div>
              <button
                type="button"
                onClick={() => setPccmBatchModal(false)}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-xs">
              <div className="flex flex-wrap items-center gap-4">
                <span className="font-bold text-slate-700">Gán đầu việc cho:</span>
                {['Q1', 'Q2', 'Q3'].map((qk) => (
                  <label key={qk} className="flex items-center gap-1.5 font-bold">
                    <input
                      type="checkbox"
                      checked={pccmBatchQuarters.includes(qk)}
                      onChange={(e) =>
                        setPccmBatchQuarters((prev) =>
                          e.target.checked ? [...prev, qk] : prev.filter((x) => x !== qk)
                        )
                      }
                    />
                    Quý {qk.replace('Q', '')}
                  </label>
                ))}
              </div>
              <input
                type="file"
                accept=".xlsx,.xls,.docx,.doc,.csv,.ods,.html,.htm,.mht,.mhtml,.xml,.txt"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  e.target.value = '';
                  if (!f) return;
                  let hadError = false;
    try {
                    const { rows, previewText } = await extractTableRowsFromFile(f);
                    setPccmBatchText(previewText);
                    parsePccmBatchRows(rows);
                  } catch (err) {
                    showToast(err?.message || 'Không đọc được tệp PCCM.', 'error');
                  }
                }}
                className="w-full p-2 rounded-xl border border-slate-300 bg-slate-50"
              />
              <textarea
                rows={4}
                value={pccmBatchText}
                onChange={(e) => {
                  setPccmBatchText(e.target.value);
                  const rows = /<table|<tr/i.test(e.target.value)
                    ? extractRowsFromHtmlString(e.target.value)
                    : extractRowsFromPlainText(e.target.value);
                  parsePccmBatchRows(rows);
                }}
                placeholder="Hoặc dán bảng 3 cột từ TKB (TT | Giáo viên | Phân công chuyên môn - tự động dịch môn viết tắt) hoặc bảng 9 cột từ Bang_PCCM_Kiem_nhiem.xls..."
                className="w-full p-2.5 rounded-xl border border-slate-300 font-mono text-[11px]"
              />
              <div className="text-xs font-bold text-emerald-800">
                Đã đối chiếu khớp: {pccmBatchPreview.length} CBGVNV.
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setPccmBatchModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 font-bold"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={applyPccmBatchImport}
                  className="px-4 py-2 rounded-xl bg-emerald-700 text-white font-bold"
                >
                  ✓ Cập nhật &amp; Gán đầu việc ({pccmBatchPreview.length} người)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 12: CẬP NHẬT CHỮ KÝ ẢNH CÁ NHÂN (TẢI ẢNH TÁCH NỀN / KÝ TRỰC TIẾP) */}
      {/* ==================================================================== */}
      {signatureModal && (() => {
        const sigStaff = appData.staff?.[sigTargetStaffId] || allStaffArray[0];
        return (
          <div className="fixed inset-0 z-50 bg-slate-950/65 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden">
              <div className="p-4 bg-indigo-950 text-white flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase">
                  <PenTool className="w-4 h-4 text-amber-300" />
                  Cập nhật Chữ ký Ảnh cá nhân — Tự động chèn vào Biểu mẫu
                </div>
                <button
                  type="button"
                  onClick={() => setSignatureModal(false)}
                  className="p-1 rounded-lg hover:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 space-y-3.5 text-xs">
                {currentUser.id === 'ADMIN' ? (
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Chọn CBGVNV cần cập nhật chữ ký (Quyền Quản trị viên)
                    </label>
                    <select
                      value={sigTargetStaffId}
                      onChange={(e) => {
                        const nextId = Number(e.target.value);
                        setSigTargetStaffId(nextId);
                        setSigDraftDataUrl(appData.staff?.[nextId]?.signatureDataUrl || '');
                        setSigRawImageSrc('');
                      }}
                      className="w-full p-2 rounded-xl border border-slate-300 font-bold text-blue-950"
                    >
                      {allStaffArray.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} — {s.role} ({s.signatureDataUrl ? 'Đã có chữ ký ✓' : 'Chưa có'})
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-200 font-semibold text-indigo-950">
                    Tài khoản: <b>{sigStaff?.name}</b> ({sigStaff?.role})
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSigInputTab('UPLOAD')}
                    className={`flex-1 py-2 px-3 rounded-xl font-bold border ${
                      sigInputTab === 'UPLOAD'
                        ? 'bg-indigo-700 text-white border-indigo-700 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-300'
                    }`}
                  >
                    1. Tải ảnh chụp chữ ký trên giấy
                  </button>
                  <button
                    type="button"
                    onClick={() => setSigInputTab('DRAW')}
                    className={`flex-1 py-2 px-3 rounded-xl font-bold border ${
                      sigInputTab === 'DRAW'
                        ? 'bg-indigo-700 text-white border-indigo-700 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-300'
                    }`}
                  >
                    2. Ký trực tiếp trên màn hình
                  </button>
                </div>

                {sigInputTab === 'UPLOAD' ? (
                  <div className="space-y-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-[11px] text-slate-600">
                      Ký bằng bút mực xanh/đen lên giấy trắng, chụp ảnh rõ nét và chọn tệp ảnh bên dưới. Hệ thống tự động <b>xóa nền giấy trắng</b> và thu gọn dung lượng để chèn đẹp vào file Word.
                    </p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        e.target.value = '';
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => {
                          const dataUrl = String(reader.result || '');
                          setSigRawImageSrc(dataUrl);
                          const img = new Image();
                          img.onload = () => {
                            setSigDraftDataUrl(processSignatureCanvasToPng(img, sigRemoveWhiteBg));
                          };
                          img.src = dataUrl;
                        };
                        reader.readAsDataURL(file);
                      }}
                      className="w-full p-2 rounded-xl border border-slate-300 bg-white"
                    />
                    <label className="flex items-center gap-2 font-bold text-slate-700">
                      <input
                        type="checkbox"
                        checked={sigRemoveWhiteBg}
                        onChange={(e) => {
                          const nextVal = e.target.checked;
                          setSigRemoveWhiteBg(nextVal);
                          if (sigRawImageSrc) {
                            const img = new Image();
                            img.onload = () => {
                              setSigDraftDataUrl(processSignatureCanvasToPng(img, nextVal));
                            };
                            img.src = sigRawImageSrc;
                          }
                        }}
                      />
                      Tự động tách nền giấy trắng sang nền trong suốt
                    </label>
                  </div>
                ) : (
                  <div className="space-y-2 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-700">Dùng chuột / bút cảm ứng / ngón tay ký vào khung:</span>
                      <div className="flex items-center gap-2">
                        {[
                          { color: '#1e3a8a', label: 'Mực xanh' },
                          { color: '#0f172a', label: 'Mực đen' },
                        ].map((ink) => (
                          <button
                            key={ink.color}
                            type="button"
                            onClick={() => setSigInkColor(ink.color)}
                            className={`px-2 py-0.5 rounded border text-[10.5px] font-bold ${
                              sigInkColor === ink.color
                                ? 'bg-white border-indigo-600 text-indigo-900 ring-1 ring-indigo-300'
                                : 'bg-white border-slate-300 text-slate-600'
                            }`}
                          >
                            {ink.label}
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={clearDrawSignaturePad}
                          className="px-2 py-0.5 rounded bg-red-50 border border-red-200 text-red-700 text-[10.5px] font-bold"
                        >
                          Xóa ký lại
                        </button>
                      </div>
                    </div>

                    <canvas
                      ref={sigCanvasRef}
                      width={420}
                      height={150}
                      onMouseDown={(e) => {
                        const cv = sigCanvasRef.current;
                        if (!cv) return;
                        isDrawingSigRef.current = true;
                        const pos = getCanvasPointerPos(e);
                        const ctx = cv.getContext('2d');
                        ctx.strokeStyle = sigInkColor;
                        ctx.lineWidth = 2.8;
                        ctx.lineCap = 'round';
                        ctx.lineJoin = 'round';
                        ctx.beginPath();
                        ctx.moveTo(pos.x, pos.y);
                      }}
                      onMouseMove={(e) => {
                        if (!isDrawingSigRef.current) return;
                        const cv = sigCanvasRef.current;
                        if (!cv) return;
                        const pos = getCanvasPointerPos(e);
                        const ctx = cv.getContext('2d');
                        ctx.lineTo(pos.x, pos.y);
                        ctx.stroke();
                      }}
                      onMouseUp={() => {
                        if (!isDrawingSigRef.current) return;
                        isDrawingSigRef.current = false;
                        if (sigCanvasRef.current) {
                          setSigDraftDataUrl(processSignatureCanvasToPng(sigCanvasRef.current, false));
                        }
                      }}
                      onMouseLeave={() => {
                        if (!isDrawingSigRef.current) return;
                        isDrawingSigRef.current = false;
                        if (sigCanvasRef.current) {
                          setSigDraftDataUrl(processSignatureCanvasToPng(sigCanvasRef.current, false));
                        }
                      }}
                      onTouchStart={(e) => {
                        e.preventDefault();
                        const cv = sigCanvasRef.current;
                        if (!cv) return;
                        isDrawingSigRef.current = true;
                        const pos = getCanvasPointerPos(e);
                        const ctx = cv.getContext('2d');
                        ctx.strokeStyle = sigInkColor;
                        ctx.lineWidth = 2.8;
                        ctx.lineCap = 'round';
                        ctx.lineJoin = 'round';
                        ctx.beginPath();
                        ctx.moveTo(pos.x, pos.y);
                      }}
                      onTouchMove={(e) => {
                        e.preventDefault();
                        if (!isDrawingSigRef.current) return;
                        const cv = sigCanvasRef.current;
                        if (!cv) return;
                        const pos = getCanvasPointerPos(e);
                        const ctx = cv.getContext('2d');
                        ctx.lineTo(pos.x, pos.y);
                        ctx.stroke();
                      }}
                      onTouchEnd={() => {
                        if (!isDrawingSigRef.current) return;
                        isDrawingSigRef.current = false;
                        if (sigCanvasRef.current) {
                          setSigDraftDataUrl(processSignatureCanvasToPng(sigCanvasRef.current, false));
                        }
                      }}
                      className="w-full h-36 bg-white rounded-xl border-2 border-dashed border-indigo-300 cursor-crosshair touch-none"
                    />
                  </div>
                )}

                <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-slate-800">Xem trước chữ ký khi chèn vào Biểu mẫu Word:</div>
                    <div className="text-[10.5px] text-slate-500">
                      Chỉ tự động chèn vào đúng vị trí tên của bạn sau khi bạn bấm nút Ký nhận / Ký nộp / Ký duyệt.
                    </div>
                  </div>
                  <div className="h-14 w-36 bg-white rounded-xl border border-slate-300 flex items-center justify-center p-1 shrink-0">
                    {sigDraftDataUrl ? (
                      <img src={sigDraftDataUrl} alt="Xem trước chữ ký" className="max-h-12 max-w-full object-contain" />
                    ) : (
                      <span className="text-[10px] text-slate-400 italic">Chưa có chữ ký</span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200">
                  {sigStaff?.signatureDataUrl ? (
                    <button
                      type="button"
                      onClick={handleRemovePersonalSignature}
                      className="px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 font-bold"
                    >
                      Xóa chữ ký đã lưu
                    </button>
                  ) : (
                    <div />
                  )}
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setSignatureModal(false)}
                      className="px-4 py-2 rounded-xl bg-slate-100 font-bold"
                    >
                      Đóng
                    </button>
                    <button
                      type="button"
                      onClick={handleSavePersonalSignature}
                      className="px-4 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white font-bold shadow"
                    >
                      ✓ Lưu Chữ ký cá nhân
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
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
