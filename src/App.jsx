import React, { useState, useEffect, useMemo, useId, useRef } from 'react';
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
// Chức năng: (1) Đồng bộ CSDL JSON vào Google Sheets (KPI_Database & Data_JSON) + (2) Lưu Minh chứng vào Google Drive
// ============================================================================
const ROOT_DRIVE_FOLDER = 'Minh_Chung_THPT_Nam_Truc_2026_2027';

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
  return ContentService.createTextOutput(JSON.stringify({ ok: true, records: records }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const body = JSON.parse(e.postData.contents);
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
  { id: 101, name: 'Đào Văn Duẩn', birthYearExp: '1974/29', gender: 'Nam', role: 'Hiệu trưởng', code: 'VCQL 01/GD-THPT', dept: 'VAT_LY_CN', group: 0, catalogId: 'VT01_HT', isPrincipal: true, isParty: true, eduLevel: 'Đại học Vật lý', subject: 'Vật lí', teachingClasses: '', teachingPeriods: 0, extraPeriods: '15+3', totalPeriods: 18, contractType: 'Biên chế', teachingLoad: 'Quản lý toàn Trường (15t) + Dạy HĐTN-HN Khối 11 (01 lớp - 3t) = 18t', specialTask: 'Hiệu trưởng (15 tiết quy đổi); Dạy HĐTN-HN Khối 11 (01 lớp); phụ trách Tổ Vật lý - CN' },
  { id: 60, name: 'Nguyễn Văn Nam', birthYearExp: '1981/21', gender: 'Nam', role: 'Phó Hiệu trưởng', code: 'VCQL 02/GD-THPT', dept: 'HOA_SINH', group: 1, catalogId: 'VT02_PHT_CM', isVicePrincipal: true, isParty: true, eduLevel: 'Đại học Hóa học', subject: 'Hóa học', teachingClasses: '12A2', teachingPeriods: 3, extraPeriods: '13', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Hóa học 12A2 (3t) + Phó Hiệu trưởng (13t) = 16t', specialTask: 'Phó Hiệu trưởng (13 tiết quy đổi); phụ trách Tổ Toán - Tin, Hóa - Sinh, Tổ hợp' },
  { id: 21, name: 'Nguyễn Thị Nhàn', birthYearExp: '1977/26', gender: 'Nữ', role: 'Phó Hiệu trưởng', code: 'VCQL 02/GD-THPT', dept: 'NGU_VAN', group: 1, catalogId: 'VT02_PHT_CS', isVicePrincipal: true, isParty: true, eduLevel: 'Đại học Ngữ Văn', subject: 'Ngữ văn', teachingClasses: '', teachingPeriods: 0, extraPeriods: '13+2+3', totalPeriods: 18, contractType: 'Biên chế', teachingLoad: 'Phó Hiệu trưởng (13t) + Tư vấn TL (2t) + Dạy HĐTN-HN Khối 11 (01 lớp - 3t) = 18t', specialTask: 'Phó Hiệu trưởng (13 tiết), Tư vấn TL (2 tiết), Dạy HĐTN-HN Khối 11 (01 lớp); phụ trách Ngữ văn, Tiếng Anh, Văn phòng' },

  // II. TỔ CHUYÊN MÔN TOÁN - TIN (14)
  { id: 1, name: 'Đỗ Hải Thu', birthYearExp: '1980/23', gender: 'Nữ', role: 'TTCM', code: 'VCQL 03/GD-THPT', dept: 'TOAN_TIN', group: 1, catalogId: 'VT03_TTCM', isHead: true, isParty: true, eduLevel: 'Đại học Toán học', subject: 'Toán', teachingClasses: '10A6, 12A7, 12A10; 11A5 (HKI)', teachingPeriods: 14, extraPeriods: '3', totalPeriods: 17, contractType: 'Biên chế', teachingLoad: 'Toán 10A6, 12A7, 12A10; 11A5 (HKI) (14t) + TTCM (3t) = 17t', specialTask: 'TTCM Toán - Tin (3 tiết)' },
  { id: 14, name: 'GV mới (Tổ Toán - Tin)', birthYearExp: '', gender: '', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Toán học', subject: 'Toán', teachingClasses: '10A10, 10A11, 11A8, 11A11', teachingPeriods: 15, extraPeriods: '0', totalPeriods: 15, contractType: 'Biên chế', teachingLoad: 'Toán 10A10, 10A11, 11A8, 11A11 (15t)', specialTask: 'Giảng dạy Toán khối 10, 11' },
  { id: 5, name: 'Vũ Đức Đoàn', birthYearExp: '1982/22', gender: 'Nam', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: true, eduLevel: 'Đại học Toán học', subject: 'Toán', teachingClasses: '10A8, 10A9, 11A4, 11A7', teachingPeriods: 16, extraPeriods: '0', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Toán 10A8, 10A9, 11A4, 11A7 (16t)', specialTask: 'Giảng dạy Toán khối 10, 11' },
  { id: 6, name: 'Đoàn Thị Hậu', birthYearExp: '1983/20', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Toán học', subject: 'Toán', teachingClasses: '11A3, 11A9, 12A4, 12A5', teachingPeriods: 16, extraPeriods: '0', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Toán 11A3, 11A9, 12A4, 12A5 (16t)', specialTask: 'Giảng dạy Toán & Ôn thi tốt nghiệp 12A4, 12A5' },
  { id: 7, name: 'Tô Thị Huệ', birthYearExp: '1985/19', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A2', eduLevel: 'Đại học Toán học', subject: 'Toán', teachingClasses: '10A2, 12A2, 12A8', teachingPeriods: 12, extraPeriods: '4', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Toán 10A2, 12A2, 12A8 (12t) + GVCN 12A2 (4t) = 16t', specialTask: 'GVCN 12A2 (4t)' },
  { id: 9, name: 'Trần Thị Minh Ngọc', birthYearExp: '1985/19', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: true, eduLevel: 'Đại học Toán học', subject: 'Toán', teachingClasses: '11A10, 12A1, 12A3', teachingPeriods: 12, extraPeriods: '2', totalPeriods: 14, contractType: 'Biên chế', teachingLoad: 'Toán 11A10, 12A1, 12A3 (12t) + Bồi dưỡng HSG (2t) = 14t', specialTask: 'Bồi dưỡng HSG Toán (2t)' },
  { id: 10, name: 'Cao Thị Thắm', birthYearExp: '1988/16', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Toán học', subject: 'Toán', teachingClasses: '11A1, 11A6, 12A6, 12A11', teachingPeriods: 15, extraPeriods: '0.5', totalPeriods: 15.5, contractType: 'Biên chế', teachingLoad: 'Toán 11A1, 11A6, 12A6, 12A11 (15t) + Rà soát Hồ sơ CM (0.5t) = 15.5t', specialTask: 'Rà soát Hồ sơ CM (0.5t)' },
  { id: 2, name: 'Bùi Thị Thủy', birthYearExp: '1988/16', gender: 'Nữ', role: 'Tổ phó CM', code: 'VCQL 04/GD-THPT', dept: 'TOAN_TIN', group: 1, catalogId: 'VT05_TPCM', isDeputy: true, isParty: true, homeroom: '10A1', eduLevel: 'Đại học Toán học', subject: 'Toán', teachingClasses: '10A1, 10A4, 11A2', teachingPeriods: 12, extraPeriods: '4+1', totalPeriods: 17, contractType: 'Biên chế', teachingLoad: 'Toán 10A1, 10A4, 11A2 (12t) + GVCN 10A1 (4t) + TPCM (1t) = 17t', specialTask: 'GVCN 10A1, TPCM (4+1t)' },
  { id: 12, name: 'Trần Thanh Tùng', birthYearExp: '1989/13', gender: 'Nam', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: true, eduLevel: 'Đại học Toán học', subject: 'Toán', teachingClasses: '10A3, 10A5, 10A7, 12A9', teachingPeriods: 16, extraPeriods: '0', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Toán 10A3, 10A5, 10A7, 12A9 (16t)', specialTask: 'Giảng dạy Toán & Ôn thi tốt nghiệp 12A9' },
  { id: 4, name: 'Đặng Quang Bốn', birthYearExp: '1988/16', gender: 'Nam', role: 'Giáo viên (kiêm Giáo vụ)', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT11_GIAO_VU', isParty: false, eduLevel: 'Đại học Tin học', subject: 'Tin học', teachingClasses: 'Tin học: 10A3, 10A4, 11A3, 12A3, 12A5 (10t) | AI: Từ 12A2 đến 12A5 (4t)', teachingPeriods: 14, extraPeriods: '4', totalPeriods: 18, contractType: 'Biên chế', teachingLoad: 'Tin học 10A3, 10A4, 11A3, 12A3, 12A5 (10t) + Giáo dục AI từ 12A2 đến 12A5 (4t) + Giáo vụ (4t) = 18t (Thực dạy: 14t/tuần)', specialTask: 'Giáo vụ (4 tiết/tuần); Giáo dục AI từ 12A2 đến 12A5 (4 tiết)' },
  { id: 11, name: 'Nguyễn Thị Ngọc', birthYearExp: '1987/17', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Tin học', subject: 'Tin học', teachingClasses: 'Tin học: 10A5, 10A11, 11A11, 12A10 (8t) | AI: 11A2, 12A6, 12A11 (3t) | Tr.N: 10A10 (3t)', teachingPeriods: 14, extraPeriods: '3+1+0.5', totalPeriods: 18.5, contractType: 'Biên chế', teachingLoad: 'Tin học 10A5, 10A11, 11A11, 12A10 (8t) + AI 11A2, 12A6, 12A11 (3t) + Tr.N 10A10 (3t) + Con nhỏ (3t) + CLB (1t) + Hồ sơ CM, KTNT (0.5t) = 18.5t (Thực dạy: 14t/tuần)', specialTask: 'Tr.N 10A10 (3t), Con nhỏ (3t/tuần), CLB (1t/tuần), Hồ sơ CM, KTNT (0.5t/tuần)' },
  { id: 13, name: 'Nguyễn Thị Thanh', birthYearExp: '1990/13', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Tin học', subject: 'Tin học', teachingClasses: 'Tin học: 10A2, 10A6, 11A4, 12A7, 12A11 (10t) | AI: Cả khối 10 (11t) | Tr.N: 12A1 (3t)', teachingPeriods: 22, extraPeriods: '0', totalPeriods: 24, contractType: 'Biên chế', teachingLoad: 'Tin học 10A2, 10A6, 11A4, 12A7, 12A11 (10t) + Giáo dục AI cả khối 10 (11t) + Tr.N 12A1 (3t) = 24t (Thực dạy: 22t/tuần)', specialTask: 'Giáo dục AI cả khối 10 (11 lớp), Tr.N 12A1 (3t)' },
  { id: 3, name: 'Hoàng Quốc Việt', birthYearExp: '1985/18', gender: 'Nam', role: 'Tổ phó CM', code: 'VCQL 04/GD-THPT', dept: 'TOAN_TIN', group: 1, catalogId: 'VT09_CNTT', isDeputy: true, isParty: true, eduLevel: 'Đại học Tin học', subject: 'Tin học', teachingClasses: 'Tin học: 10A1, 11A1, 12A1, 12A2 (8t) | AI: 11A1, 12A1, 12A7 đến 12A10 (6t)', teachingPeriods: 16, extraPeriods: '3+1+2', totalPeriods: 20, contractType: 'Biên chế', teachingLoad: 'Tin học 10A1, 11A1, 12A1, 12A2 (8t) + AI 11A1, 12A1, 12A7 đến 12A10 (6t) + CNTT (3t) + TPCM (1t) + HSG (2t) = 20t (Thực dạy: 16t/tuần)', specialTask: 'CNTT (3t/tuần), TPCM (1t/tuần), HSG (2t/tuần), Giáo dục AI 6 lớp' },
  { id: 8, name: 'Đàm Thuý Vinh', birthYearExp: '1983/19', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TOAN_TIN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A10', eduLevel: 'Đại học Tin học', subject: 'Tin học', teachingClasses: 'Tin học: 10A10, 11A2, 12A4, 12A6 (8t) | AI: Khối 11 - Trừ 11A1 (9t)', teachingPeriods: 17, extraPeriods: '4', totalPeriods: 21, contractType: 'Biên chế', teachingLoad: 'Tin học 10A10, 11A2, 12A4, 12A6 (8t) + AI Khối 11 trừ 11A1 (9t) + GVCN 10A10 (4t) = 21t (Thực dạy: 17t/tuần)', specialTask: 'GVCN 10A10 (4 tiết/tuần); Giáo dục AI Khối 11 trừ 11A1 (9 lớp)' },

  // III. TỔ CHUYÊN MÔN VẬT LÝ - CÔNG NGHỆ (12)
  { id: 40, name: 'Đoàn Văn Doanh', birthYearExp: '1981/22', gender: 'Nam', role: 'TTCM', code: 'VCQL 03/GD-THPT', dept: 'VAT_LY_CN', group: 1, catalogId: 'VT03_TTCM', isHead: true, isParty: true, homeroom: '10A6', eduLevel: 'Đại học Vật lý', subject: 'Vật lí', teachingClasses: '10A6, 10A8, 11A6', teachingPeriods: 9, extraPeriods: '3+1+4', totalPeriods: 17, contractType: 'Biên chế', teachingLoad: 'Vật lí 10A6, 10A8, 11A6 (9t) + TTCM (3t) + CLB Vật lí (1t) + GVCN 10A6 (4t) = 17t', specialTask: 'TTCM (3), CLB Vật lí (1), GVCN 10A6 (4)' },
  { id: 46, name: 'Vũ Thị Minh Ngọc', birthYearExp: '1977/27', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '10A5', eduLevel: 'Đại học Vật lý', subject: 'Vật lí', teachingClasses: '10A5, 11A5, 11A8', teachingPeriods: 9, extraPeriods: '4+3+0.2', totalPeriods: 16.2, contractType: 'Biên chế', teachingLoad: 'Vật lí 10A5, 11A5, 11A8 (9t) + GVCN 10A5 (4t) + HĐTN 11 (3t) + GDĐP (0.2t) = 16.2t', specialTask: 'GVCN 10A5 (4), HĐTN 11 (3), GDĐP (0.2)' },
  { id: 41, name: 'Trần Văn Toan', birthYearExp: '1981/21', gender: 'Nam', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A1', eduLevel: 'Đại học Vật lý', subject: 'Vật lí', teachingClasses: '10A3, 12A1, 12A8', teachingPeriods: 9, extraPeriods: '2+4', totalPeriods: 15, contractType: 'Biên chế', teachingLoad: 'Vật lí 10A3, 12A1, 12A8 (9t) + Bồi dưỡng HSG (2t) + GVCN 12A1 (4t) = 15t', specialTask: 'Bồi dưỡng HSG (2), GVCN 12A1 (4)' },
  { id: 43, name: 'Vũ Hữu Ích', birthYearExp: '1982/19', gender: 'Nam', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A5', eduLevel: 'Đại học Vật lý', subject: 'Vật lí', teachingClasses: '11A2, 12A5, 12A7', teachingPeriods: 8, extraPeriods: '4+1.5+3', totalPeriods: 16.5, contractType: 'Biên chế', teachingLoad: 'Vật lí 11A2, 12A5, 12A7 (8t) + GVCN 12A5 (4t) + Hồ sơ CM & TS (1.5t) + HĐTN 01 lớp (3t) = 16.5t', specialTask: 'GVCN 12A5 (4), Hồ sơ CM & TS (1.5), HĐTN 01 lớp (3)' },
  { id: 42, name: 'Nguyễn Thị Bích', birthYearExp: '1986/18', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '11A4', eduLevel: 'Đại học Vật lý', subject: 'Vật lí', teachingClasses: '10A4, 10A9, 11A4', teachingPeriods: 9, extraPeriods: '4+1.5+1', totalPeriods: 15.5, contractType: 'Biên chế', teachingLoad: 'Vật lí 10A4, 10A9, 11A4 (9t) + GVCN 11A4 (4t) + Hồ sơ CM, TS (1.5t) + CLB (1t) = 15.5t', specialTask: 'GVCN 11A4 (4), Hồ sơ CM, TS (1.5), CLB (1)' },
  { id: 49, name: 'Nguyễn Thị Phượng', birthYearExp: '1986/18', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A9', eduLevel: 'Đại học Vật lý', subject: 'Vật lí', teachingClasses: '11A3, 12A9, 12A10', teachingPeriods: 8, extraPeriods: '4+3+0.2', totalPeriods: 15.2, contractType: 'Biên chế', teachingLoad: 'Vật lí 11A3, 12A9, 12A10 (8t) + GVCN 12A9 (4t) + HĐTN 11 (3t) + GDĐP 11 (0.2t) = 15.2t', specialTask: 'GVCN 12A9 (4), HĐTN 11 (3), GDĐP 11 (0.2)' },
  { id: 44, name: 'Đoàn Thị Mơ', birthYearExp: '1989/15', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Vật lý', subject: 'Vật lí', teachingClasses: '10A7, 10A10, 11A10, 11A11', teachingPeriods: 10, extraPeriods: '6+0.5', totalPeriods: 16.5, contractType: 'Biên chế', teachingLoad: 'Vật lí 10A7, 10A10, 11A10, 11A11 (10t) + HĐTN 02 lớp (6t) + GDĐP 03 lớp (0.5t) = 16.5t', specialTask: 'HĐTN 02 lớp (6), GDĐP 03 lớp (0.5)' },
  { id: 50, name: 'Nguyễn Lệ Thủy', birthYearExp: '1989/15', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A1', eduLevel: 'Đại học Vật lý', subject: 'Vật lí', teachingClasses: '11A1, 12A3, 12A6', teachingPeriods: 9, extraPeriods: '4+3+0.2', totalPeriods: 16.2, contractType: 'Biên chế', teachingLoad: 'Vật lí 11A1, 12A3, 12A6 (9t) + GVCN 11A1 (4t) + HĐTN 01 lớp (3t) + GDĐP (0.2t) = 16.2t', specialTask: 'GVCN 11A1 (4), HĐTN 01 lớp (3), GDĐP (0.2)' },
  { id: 45, name: 'Trần Thị Ngân', birthYearExp: '1989/15', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A9', eduLevel: 'Đại học Vật lý', subject: 'Vật lí', teachingClasses: '10A2, 11A7, 11A9', teachingPeriods: 9, extraPeriods: '4+3+0.2', totalPeriods: 16.2, contractType: 'Biên chế', teachingLoad: 'Vật lí 10A2, 11A7, 11A9 (9t) + GVCN 11A9 (4t) + HĐTN 01 lớp (3t) + GDĐP (0.2t) = 16.2t', specialTask: 'GVCN 11A9 (4), HĐTN 01 lớp (3), GDĐP (0.2)' },
  { id: 51, name: 'Trần Thị Xuyến', birthYearExp: '1990/14', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '12A2', eduLevel: 'Đại học Vật lý', subject: 'Vật lí', teachingClasses: '10A1, 12A2, 12A4', teachingPeriods: 9, extraPeriods: '4+3+0.2', totalPeriods: 16.2, contractType: 'Biên chế', teachingLoad: 'Vật lí 10A1, 12A2, 12A4 (9t) + GVCN 12A2 (4t) + HĐTN 01 lớp (3t) + GDĐP (0.2t) = 16.2t', specialTask: 'GVCN 12A2 (4), HĐTN 01 lớp (3), GDĐP (0.2)' },
  { id: 47, name: 'Đoàn Văn Ngư', birthYearExp: '1984/18', gender: 'Nam', role: 'Giáo viên (Bí thư Đoàn)', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT07_BI_THU', isParty: true, eduLevel: 'Đại học Kỹ thuật CN', subject: 'Công nghệ', teachingClasses: '12A9, 12A10', teachingPeriods: 4, extraPeriods: '14.5', totalPeriods: 18.5, contractType: 'Biên chế', teachingLoad: 'Công nghệ 12A9, 12A10 (4t) + Bí thư Đoàn trường (14.5t) = 18.5t', specialTask: 'Bí thư Đoàn trường (14.5 tiết)' },
  { id: 48, name: 'Đoàn Thị Phương', birthYearExp: '1990/14', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'VAT_LY_CN', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Kỹ thuật CN', subject: 'Công nghệ', teachingClasses: '10A7,8,9,10; 11A9,10,11; 12A8', teachingPeriods: 16, extraPeriods: '0', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Công nghệ 10A7,8,9,10; 11A9,10,11; 12A8 (16t)', specialTask: 'Giảng dạy Công nghệ KTCN khối 10, 11, 12' },

  // IV. TỔ CHUYÊN MÔN HÓA - SINH (12)
  { id: 52, name: 'Trần Thị Dừa', birthYearExp: '1988/16', gender: 'Nữ', role: 'TTCM', code: 'VCQL 03/GD-THPT', dept: 'HOA_SINH', group: 1, catalogId: 'VT03_TTCM', isHead: true, isParty: true, eduLevel: 'Đại học Hóa học', subject: 'Hóa học', teachingClasses: '10A2, 10A8, 11A3, 11A9', teachingPeriods: 12, extraPeriods: '3+2', totalPeriods: 17, contractType: 'Biên chế', teachingLoad: 'Hóa học 10A2, 10A8, 11A3, 11A9 (12t) + TTCM (3t) + Tư vấn tâm lý (2t) = 17t', specialTask: 'TTCM (3), Tư vấn tâm lý (2)' },
  { id: 57, name: 'Triệu Thị Hảo', birthYearExp: '1988/16', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '11A8', eduLevel: 'Đại học Hóa học', subject: 'Hóa học', teachingClasses: '10A3, 10A11, 11A8, 11A10', teachingPeriods: 11, extraPeriods: '4', totalPeriods: 15, contractType: 'Biên chế', teachingLoad: 'Hóa học 10A3, 10A11, 11A8, 11A10 (11t) + GVCN 11A8 (4t) = 15t', specialTask: 'GVCN 11A8 (4)' },
  { id: 56, name: 'Trần Thị Dung', birthYearExp: '1987/14', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A3', eduLevel: 'Đại học Hóa học', subject: 'Hóa học', teachingClasses: '10A1, 10A9, 12A3, 12A6', teachingPeriods: 12, extraPeriods: '4', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Hóa học 10A1, 10A9, 12A3, 12A6 (12t) + GVCN 12A3 (4t) = 16t', specialTask: 'GVCN 12A3 (4)' },
  { id: 59, name: 'Trương Thị Nga', birthYearExp: '1990/13', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '11A5', eduLevel: 'Đại học Hóa học', subject: 'Hóa học', teachingClasses: '11A1, 11A5, 12A5, 12A9', teachingPeriods: 12, extraPeriods: '4+2', totalPeriods: 18, contractType: 'Biên chế', teachingLoad: 'Hóa học 11A1, 11A5, 12A5, 12A9 (12t) + GVCN 11A5 (4t) + Khởi nghiệp (2t) = 18t', specialTask: 'GVCN 11A5 (4), Khởi nghiệp (2)' },
  { id: 61, name: 'Trần Văn Ngọc', birthYearExp: '1987/17', gender: 'Nam', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: true, eduLevel: 'Đại học Hóa học', subject: 'Hóa học', teachingClasses: '10A4, 10A7, 12A1, 12A7, 12A11', teachingPeriods: 14, extraPeriods: '2', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Hóa học 10A4, 10A7, 12A1, 12A7, 12A11 (14t) + Bồi dưỡng HSG (2t) = 16t', specialTask: 'Bồi dưỡng HSG Hóa học (2)' },
  { id: 54, name: 'Vũ Ngọc Ánh', birthYearExp: '1985/19', gender: 'Nam', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Hóa học', subject: 'Hóa học', teachingClasses: '11A2, 11A7, 12A4, 12A8', teachingPeriods: 12, extraPeriods: '3', totalPeriods: 15, contractType: 'Biên chế', teachingLoad: 'Hóa học 11A2, 11A7, 12A4, 12A8 (12t) + Dạy HĐTN-HN 10A10 (3t) = 15t', specialTask: 'Dạy HĐTN-HN 10A10 (3)' },
  { id: 55, name: 'Hoàng Văn Đoàn', birthYearExp: '1984/18', gender: 'Nam', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: true, eduLevel: 'Đại học Hóa học', subject: 'Hóa học', teachingClasses: '10A5, 10A6, 11A4, 11A6', teachingPeriods: 12, extraPeriods: '3', totalPeriods: 15, contractType: 'Biên chế', teachingLoad: 'Hóa học 10A5, 10A6, 11A4, 11A6 (12t) + Dạy HĐTN-HN 10A9 (3t) = 15t', specialTask: 'Dạy HĐTN-HN 10A9 (3)' },
  { id: 53, name: 'Trần Văn Chiêm', birthYearExp: '1977/25', gender: 'Nam', role: 'Tổ phó CM', code: 'VCQL 04/GD-THPT', dept: 'HOA_SINH', group: 1, catalogId: 'VT05_TPCM', isDeputy: true, isParty: true, eduLevel: 'Đại học Sinh học', subject: 'Sinh học', teachingClasses: '10A1, 10A5, 12A2, 12A5', teachingPeriods: 8, extraPeriods: '1+6+0.4', totalPeriods: 15.4, contractType: 'Biên chế', teachingLoad: 'Sinh học 10A1, 10A5, 12A2, 12A5 (8t) + Tổ phó CM (1t) + HĐTN 02 lớp (6t) + GDĐP 12 (0.4t) = 15.4t', specialTask: 'Tổ phó CM (1), HĐTN 02 lớp (6), GDĐP 12 (0.4)' },
  { id: 64, name: 'Trần Thị Tho', birthYearExp: '1982/22', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A2', eduLevel: 'Đại học Sinh học', subject: 'Sinh học', teachingClasses: '11A2, 11A4, 12A1, 12A7', teachingPeriods: 9, extraPeriods: '4+2', totalPeriods: 15, contractType: 'Biên chế', teachingLoad: 'Sinh học 11A2, 11A4, 12A1, 12A7 (9t) + GVCN 11A2 (4t) + Bồi dưỡng HSG (2t) = 15t', specialTask: 'GVCN 11A2 (4), Bồi dưỡng HSG (2)' },
  { id: 58, name: 'Đặng Thị Huệ', birthYearExp: '1983/21', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A4', eduLevel: 'Đại học Sinh học', subject: 'Sinh học', teachingClasses: '10A4, 10A6, 12A3, 12A4, 12A6', teachingPeriods: 10, extraPeriods: '4+0.5', totalPeriods: 14.5, contractType: 'Biên chế', teachingLoad: 'Sinh học 10A4, 10A6, 12A3, 12A4, 12A6 (10t) + GVCN 10A4 (4t) + Hồ sơ CM (0.5t) = 14.5t', specialTask: 'GVCN 10A4 (4), Hồ sơ CM (0.5)' },
  { id: 63, name: 'Nguyễn Như Quỳnh', birthYearExp: '1983/20', gender: 'Nữ', role: 'Giáo viên (kiêm Tư vấn HS)', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT10_TU_VAN_HS', isParty: false, homeroom: '10A2', eduLevel: 'Đại học Sinh học', subject: 'Sinh học', teachingClasses: '10A2, 10A3, 11A1, 11A3', teachingPeriods: 8, extraPeriods: '4+2+1+2', totalPeriods: 17, contractType: 'Biên chế', teachingLoad: 'Sinh học 10A2, 10A3, 11A1, 11A3 (8t) + GVCN 10A2 (4t) + TVTL (2t) + HSTS (1t) + KHKT (2t) = 17t', specialTask: 'GVCN 10A2 (4), TVTL (2), HSTS (1), KHKT (2)' },
  { id: 62, name: 'Vũ Thị Nhàn', birthYearExp: '1984/5', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'HOA_SINH', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Sinh học', subject: 'Sinh học', teachingClasses: '11A5, 11A7, 11A8', teachingPeriods: 6, extraPeriods: '6+1.5+0.5', totalPeriods: 14, contractType: 'Biên chế', teachingLoad: 'Sinh học 11A5, 11A7, 11A8 (6t) + HĐTN 02 lớp (6t) + GDĐP 10 lớp (1.5t) + Hồ sơ CM (0.5t) = 14t', specialTask: 'HĐTN 02 lớp (6), GDĐP 10 lớp (1.5), Hồ sơ CM (0.5)' },

  // V. TỔ CHUYÊN MÔN NGỮ VĂN (11)
  { id: 20, name: 'Trần Thị Thìn', birthYearExp: '1978/26', gender: 'Nữ', role: 'TTCM', code: 'VCQL 03/GD-THPT', dept: 'NGU_VAN', group: 1, catalogId: 'VT03_TTCM', isHead: true, isParty: true, homeroom: '12A6', eduLevel: 'Đại học Ngữ Văn', subject: 'Ngữ văn', teachingClasses: '11A7, 12A2, 12A6', teachingPeriods: 9, extraPeriods: '3+4+2+0.2', totalPeriods: 18.2, contractType: 'Biên chế', teachingLoad: 'Ngữ văn 11A7, 12A2, 12A6 (9t) + TTCM (3t) + GVCN 12A6 (4t) + KHKT (2t) + GDĐP (0.2t) = 18.2t', specialTask: 'TTCM (3), GVCN 12A6 (4), KHKT (2), GDĐP (0.2)' },
  { id: 22, name: 'Mai Thu Đông', birthYearExp: '1971/28', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: true, eduLevel: 'Đại học Ngữ Văn', subject: 'Ngữ văn', teachingClasses: '11A5, 11A8, 11A9', teachingPeriods: 9, extraPeriods: '6', totalPeriods: 15, contractType: 'Biên chế', teachingLoad: 'Ngữ văn 11A5, 11A8, 11A9 (9t) + Dạy HĐTN-HN (10A4, 10A5) (6t) = 15t', specialTask: 'Dạy HĐTN-HN (10A4, 10A5) (6t)' },
  { id: 30, name: 'Lê Thị Ánh Tuyết', birthYearExp: '1977/27', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A7', eduLevel: 'Đại học Ngữ Văn', subject: 'Ngữ văn', teachingClasses: '10A4, 10A7, 12A5', teachingPeriods: 9, extraPeriods: '4+2', totalPeriods: 15, contractType: 'Biên chế', teachingLoad: 'Ngữ văn 10A4, 10A7, 12A5 (9t) + GVCN 10A7 (4t) + GDĐP 08 lớp (2t) = 15t', specialTask: 'GVCN 10A7 (4), GDĐP 08 lớp (2)' },
  { id: 28, name: 'Trần Thị Xuân Nhiệm', birthYearExp: '1977/27', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A7', eduLevel: 'Đại học Ngữ Văn', subject: 'Ngữ văn', teachingClasses: '10A1, 10A8, 12A7', teachingPeriods: 9, extraPeriods: '4+1+1.8', totalPeriods: 15.8, contractType: 'Biên chế', teachingLoad: 'Ngữ văn 10A1, 10A8, 12A7 (9t) + GVCN 12A7 (4t) + CLB (1t) + GDĐP 07 lớp (1.8t) = 15.8t', specialTask: 'GVCN 12A7 (4), CLB (1), GDĐP 07 lớp (1.8)' },
  { id: 25, name: 'Vũ Thị Hoài', birthYearExp: '1978/24', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A9', eduLevel: 'Đại học Ngữ Văn', subject: 'Ngữ văn', teachingClasses: '10A9, 12A8, 12A10', teachingPeriods: 10, extraPeriods: '4+1.5', totalPeriods: 15.5, contractType: 'Biên chế', teachingLoad: 'Ngữ văn 10A9, 12A8, 12A10 (10t) + GVCN 10A9 (4t) + GDĐP 06 lớp (1.5t) = 15.5t', specialTask: 'GVCN 10A9 (4), GDĐP 06 lớp (1.5)' },
  { id: 31, name: 'Nguyễn Thị Vân', birthYearExp: '1979/24', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A11', eduLevel: 'Đại học Ngữ Văn', subject: 'Ngữ văn', teachingClasses: '10A6, 12A1, 12A11', teachingPeriods: 10, extraPeriods: '4+2', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Ngữ văn 10A6, 12A1, 12A11 (10t) + GVCN 12A11 (4t) + Bồi dưỡng HSG (2t) = 16t', specialTask: 'GVCN 12A11 (4), Bồi dưỡng HSG (2)' },
  { id: 29, name: 'Lương Thị Phương', birthYearExp: '1981/20', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Ngữ Văn', subject: 'Ngữ văn', teachingClasses: '10A3, 10A5, 11A1', teachingPeriods: 9, extraPeriods: '6+1+0.5', totalPeriods: 16.5, contractType: 'Biên chế', teachingLoad: 'Ngữ văn 10A3, 10A5, 11A1 (9t) + HĐTN (10A1, 10A3) (6t) + HSTS (1t) + Hồ sơ CM (0.5t) = 16.5t', specialTask: 'HĐTN (10A1, 10A3) (6), HSTS (1), Hồ sơ CM (0.5)' },
  { id: 27, name: 'Trần Thị Khánh Linh', birthYearExp: '1981/19', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '11A3', eduLevel: 'Đại học Ngữ Văn', subject: 'Ngữ văn', teachingClasses: '10A2, 10A10, 11A3', teachingPeriods: 9, extraPeriods: '4+1.5', totalPeriods: 14.5, contractType: 'Biên chế', teachingLoad: 'Ngữ văn 10A2, 10A10, 11A3 (9t) + GVCN 11A3 (4t) + GDĐP 06 lớp (1.5t) = 14.5t', specialTask: 'GVCN 11A3 (4), GDĐP 06 lớp (1.5)' },
  { id: 24, name: 'Nguyễn Thị Hoa', birthYearExp: '1986/18', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A10', eduLevel: 'Đại học Ngữ Văn', subject: 'Ngữ văn', teachingClasses: '11A2, 11A10, 12A4', teachingPeriods: 9, extraPeriods: '4+3+0.5', totalPeriods: 16.5, contractType: 'Biên chế', teachingLoad: 'Ngữ văn 11A2, 11A10, 12A4 (9t) + GVCN 11A10 (4t) + HĐTN (10A2) (3t) + Hồ sơ CM (0.5t) = 16.5t', specialTask: 'GVCN 11A10 (4), HĐTN (10A2) (3), Hồ sơ CM (0.5)' },
  { id: 26, name: 'Lê Kiêm Huyền', birthYearExp: '1989/14', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '11A11', eduLevel: 'Đại học Ngữ Văn', subject: 'Ngữ văn', teachingClasses: '11A4, 11A6, 11A11', teachingPeriods: 10, extraPeriods: '4+1+0.8', totalPeriods: 15.8, contractType: 'Biên chế', teachingLoad: 'Ngữ văn 11A4, 11A6, 11A11 (10t) + GVCN 11A11 (4t) + HSTS (1t) + GDĐP 03 lớp (0.8t) = 15.8t', specialTask: 'GVCN 11A11 (4), HSTS (1), GDĐP 03 lớp (0.8)' },
  { id: 23, name: 'Vũ Thị Hiền', birthYearExp: '1992/12', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'NGU_VAN', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '10A11', eduLevel: 'Đại học Ngữ văn', subject: 'Ngữ văn', teachingClasses: '10A11, 12A3, 12A9', teachingPeriods: 10, extraPeriods: '4+2+0.5', totalPeriods: 16.5, contractType: 'Biên chế', teachingLoad: 'Ngữ văn 10A11, 12A3, 12A9 (10t) + GVCN 10A11 (4t) + Tư vấn tâm lý (2t) + GDĐP 02 lớp (0.5t) = 16.5t', specialTask: 'GVCN 10A11 (4), Tư vấn tâm lý (2), GDĐP 02 lớp (0.5)' },

  // VI. TỔ CHUYÊN MÔN TIẾNG ANH (8)
  { id: 32, name: 'Trần Thị Hạnh', birthYearExp: '1978/25', gender: 'Nữ', role: 'TTCM', code: 'VCQL 03/GD-THPT', dept: 'TIENG_ANH', group: 1, catalogId: 'VT03_TTCM', isHead: true, isParty: true, eduLevel: 'Đại học Tiếng Anh', subject: 'Tiếng Anh', teachingClasses: '10A3, 10A10, 12A6, 12A11', teachingPeriods: 12, extraPeriods: '3+2', totalPeriods: 17, contractType: 'Biên chế', teachingLoad: 'Tiếng Anh 10A3, 10A10, 12A6, 12A11 (12t) + TTCM (3t) + Đội tuyển HSG (2t) = 17t', specialTask: 'TTCM (3), Đội tuyển HSG (2)' },
  { id: 35, name: 'Trần Thanh Mai', birthYearExp: '1981/22', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TIENG_ANH', group: 2, catalogId: 'VT06_GV', isParty: true, eduLevel: 'Đại học Tiếng Anh', subject: 'Tiếng Anh', teachingClasses: '10A4, 10A6, 11A4, 11A7, 11A8', teachingPeriods: 15, extraPeriods: '1', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Tiếng Anh 10A4, 10A6, 11A4, 11A7, 11A8 (15t) + Đội tuyển IELTS (1t) = 16t', specialTask: 'Đội tuyển IELTS (1)' },
  { id: 33, name: 'Nguyễn Ngọc Hà', birthYearExp: '1977/22', gender: 'Nam', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TIENG_ANH', group: 2, catalogId: 'VT06_GV', isParty: true, eduLevel: 'Đại học Tiếng Anh', subject: 'HĐTN', teachingClasses: '12A3, 12A7, 12A8, 12A9 (HĐTN)', teachingPeriods: 12, extraPeriods: '1', totalPeriods: 13, contractType: 'Biên chế', teachingLoad: 'HĐTN-HN 04 lớp K12: 12A3, 12A7, 12A8, 12A9 (12t) + Đội tuyển IELTS (1t) = 13t', specialTask: 'Dạy HĐTN-HN 04 lớp K12 (12t), Đội tuyển IELTS (1t)' },
  { id: 36, name: 'Trần Thị Nhung', birthYearExp: '1984/20', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TIENG_ANH', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '11A6', eduLevel: 'Đại học Tiếng Anh', subject: 'Tiếng Anh', teachingClasses: '11A1, 11A6, 12A7, 12A9', teachingPeriods: 12, extraPeriods: '4', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Tiếng Anh 11A1, 11A6, 12A7, 12A9 (12t) + GVCN 11A6 (4t) = 16t', specialTask: 'GVCN 11A6 (4)' },
  { id: 39, name: 'Vũ Thị Thúy', birthYearExp: '1983/20', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TIENG_ANH', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A8', eduLevel: 'Đại học Tiếng Anh', subject: 'Tiếng Anh', teachingClasses: '10A5, 10A7, 12A2, 12A8', teachingPeriods: 12, extraPeriods: '4', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'Tiếng Anh 10A5, 10A7, 12A2, 12A8 (12t) + GVCN 12A8 (4t) = 16t', specialTask: 'GVCN 12A8 (4)' },
  { id: 38, name: 'Nguyễn Thị Thư', birthYearExp: '1986/18', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TIENG_ANH', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Tiếng Anh', subject: 'Tiếng Anh', teachingClasses: '10A2, 10A8, 11A2, 11A5, 11A10, 11A11', teachingPeriods: 18, extraPeriods: '0', totalPeriods: 18, contractType: 'Biên chế', teachingLoad: 'Tiếng Anh 10A2, 10A8, 11A2, 11A5, 11A10, 11A11 (18t)', specialTask: 'Dạy thừa giờ (định mức chuẩn)' },
  { id: 34, name: 'Trần Thị Hải Ly', birthYearExp: '1990/14', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TIENG_ANH', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Tiếng Anh', subject: 'Tiếng Anh', teachingClasses: '11A3, 11A9, 12A1, 12A3', teachingPeriods: 12, extraPeriods: '1', totalPeriods: 13, contractType: 'Biên chế', teachingLoad: 'Tiếng Anh 11A3, 11A9, 12A1, 12A3 (12t) + Hồ sơ CM & TS (1t) = 13t', specialTask: 'Hồ sơ CM & TS (1)' },
  { id: 37, name: 'Nguyễn Thị Mai Thu', birthYearExp: '1992/12', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TIENG_ANH', group: 2, catalogId: 'VT06_GV', isParty: true, eduLevel: 'Đại học Tiếng Anh', subject: 'Tiếng Anh', teachingClasses: '10A1, 10A9, 10A11, 12A4, 12A5, 12A10', teachingPeriods: 18, extraPeriods: '0', totalPeriods: 18, contractType: 'Biên chế', teachingLoad: 'Tiếng Anh 10A1, 10A9, 10A11, 12A4, 12A5, 12A10 (18t)', specialTask: 'Dạy thừa giờ (định mức chuẩn)' },

  // VII. TỔ CHUYÊN MÔN SỬ - ĐỊA - KTPL - GDTC - QPAN (17)
  { id: 65, name: 'Nguyễn Thị Thu Hương', birthYearExp: '1985/19', gender: 'Nữ', role: 'TTCM', code: 'VCQL 03/GD-THPT', dept: 'TO_HOP', group: 1, catalogId: 'VT03_TTCM', isHead: true, isParty: true, eduLevel: 'Đại học Lịch sử', subject: 'Lịch sử', teachingClasses: '11A11, 12A4, 12A11', teachingPeriods: 5.5, extraPeriods: '3+3+2+1.3+1', totalPeriods: 15.8, contractType: 'Biên chế', teachingLoad: 'Lịch sử 11A11, 12A4, 12A11 (5.5t) + TTCM (3t) + HĐTN 12 (3t) + HSG (2t) + GDĐP (1.3t) + CLB (1t) = 15.8t', specialTask: 'TTCM (3), HĐTN 12 (3), HSG (2), GDĐP (1.3), CLB (1)' },
  { id: 81, name: 'Đỗ Thị Yến', birthYearExp: '1977/27', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A7', eduLevel: 'Đại học Lịch sử', subject: 'Lịch sử', teachingClasses: '11A1, 11A3, 11A5, 11A6, 11A7, 12A1, 12A6', teachingPeriods: 10.5, extraPeriods: '4+0.7', totalPeriods: 15.2, contractType: 'Biên chế', teachingLoad: 'Lịch sử 11A1, 11A3, 11A5, 11A6, 11A7, 12A1, 12A6 (10.5t) + GVCN 11A7 (4t) + GDĐP Sử 03 lớp (0.7t) = 15.2t', specialTask: 'GVCN 11A7 (4), GDĐP Sử 03 lớp (0.7)' },
  { id: 77, name: 'Lê Thị Xuân Thu', birthYearExp: '1980/23', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A3', eduLevel: 'Đại học Lịch sử', subject: 'Lịch sử', teachingClasses: '10A3, 10A4, 10A6, 10A7, 10A9, 12A3, 12A9', teachingPeriods: 10.5, extraPeriods: '4+0.7', totalPeriods: 15.2, contractType: 'Biên chế', teachingLoad: 'Lịch sử 10A3, 10A4, 10A6, 10A7, 10A9, 12A3, 12A9 (10.5t) + GVCN 10A3 (4t) + GDĐP Sử 03 lớp (0.7t) = 15.2t', specialTask: 'GVCN 10A3 (4), GDĐP Sử 03 lớp (0.7)' },
  { id: 72, name: 'Lê Thị Mây', birthYearExp: '1985/18', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Lịch sử', subject: 'Lịch sử', teachingClasses: '11A2, 11A4, 11A8, 11A9, 11A10, 12A2, 12A8, 12A10', teachingPeriods: 12, extraPeriods: '3.7', totalPeriods: 15.7, contractType: 'Biên chế', teachingLoad: 'Lịch sử 11A2, 11A4, 11A8, 11A9, 11A10, 12A2, 12A8, 12A10 (12t) + GDĐP Sử 15 lớp (3.7t) = 15.7t', specialTask: 'GDĐP Sử (15 lớp) (3.7)' },
  { id: 76, name: 'Trần Thị Phương Thảo', birthYearExp: '1991/13', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Lịch sử', subject: 'Lịch sử', teachingClasses: '10A1, 10A2, 10A5, 10A8, 10A10, 10A11, 12A5, 12A7', teachingPeriods: 13, extraPeriods: '2.1+0.5', totalPeriods: 15.6, contractType: 'Biên chế', teachingLoad: 'Lịch sử 10A1, 10A2, 10A5, 10A8, 10A10, 10A11, 12A5, 12A7 (13t) + GDĐP Sử 07 lớp (2.1t) + Rà soát hồ sơ (0.5t) = 15.6t', specialTask: 'GDĐP Sử 07 lớp (2.1), Rà soát hồ sơ (0.5)' },
  { id: 67, name: 'Trần Quang Phụng', birthYearExp: '1980/18', gender: 'Nam', role: 'Tổ phó CM', code: 'VCQL 04/GD-THPT', dept: 'TO_HOP', group: 1, catalogId: 'VT05_TPCM', isDeputy: true, isParty: true, homeroom: '12A10', eduLevel: 'Đại học Địa lý', subject: 'Địa lí', teachingClasses: '11A8, 12A10', teachingPeriods: 5, extraPeriods: '1+4+3+2+0.5', totalPeriods: 15.5, contractType: 'Biên chế', teachingLoad: 'Địa lí 11A8, 12A10 (5t) + Tổ phó CM (1t) + GVCN 12A10 (4t) + HĐTN (3t) + HSG (2t) + GDĐP (0.5t) = 15.5t', specialTask: 'Tổ phó CM (1), GVCN 12A10 (4), HĐTN (3), HSG (2), GDĐP (0.5)' },
  { id: 80, name: 'Nguyễn Thị Trang', birthYearExp: '1983/19', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học Địa lý', subject: 'Địa lí', teachingClasses: '11A7, 11A11, 12A11', teachingPeriods: 8, extraPeriods: '3+3.1', totalPeriods: 14.1, contractType: 'Biên chế', teachingLoad: 'Địa lí 11A7, 11A11, 12A11 (8t) + HĐTN 10A8 (3t) + GDĐP Địa 15 lớp (3.1t) = 14.1t', specialTask: 'HĐTN 10A8 (3), GDĐP Địa 15 lớp (3.1)' },
  { id: 73, name: 'Lưu Thị Nga', birthYearExp: '1985/19', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: true, eduLevel: 'Đại học Địa lý', subject: 'Địa lí', teachingClasses: '10A10, 10A11, 11A6', teachingPeriods: 8, extraPeriods: '3+3.4', totalPeriods: 14.4, contractType: 'Biên chế', teachingLoad: 'Địa lí 10A10, 10A11, 11A6 (8t) + HĐTN 10A7 (3t) + GDĐP Địa 16 lớp (3.4t) = 14.4t', specialTask: 'HĐTN 10A7 (3), GDĐP Địa 16 lớp (3.4)' },
  { id: 71, name: 'Phạm Thị Loan', birthYearExp: '1981/21', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A8', eduLevel: 'Đại học GD công dân', subject: 'GDKT&PL', teachingClasses: '10A8, 11A9, 11A10, 12A8, 12A9', teachingPeriods: 10, extraPeriods: '4+2+0.5', totalPeriods: 16.5, contractType: 'Biên chế', teachingLoad: 'GDKT&PL 10A8, 11A9, 11A10, 12A8, 12A9 (10t) + GVCN 10A8 (4t) + GDĐP 16 lớp (2t) + Hồ sơ CM (0.5t) = 16.5t', specialTask: 'GVCN 10A8 (4), GDĐP 16 lớp (2), Hồ sơ CM (0.5)' },
  { id: 68, name: 'Vũ Thị Hồng Gấm', birthYearExp: '1979/25', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: true, eduLevel: 'Đại học GD công dân', subject: 'GDKT&PL', teachingClasses: '10A7, 10A9, 10A11, 11A5, 11A6, 12A11', teachingPeriods: 12, extraPeriods: '2+1', totalPeriods: 15, contractType: 'Biên chế', teachingLoad: 'GDKT&PL 10A7, 10A9, 10A11, 11A5, 11A6, 12A11 (12t) + GDĐP 17 lớp (2t) + Hồ sơ CM (1t) = 15t', specialTask: 'GDĐP 17 lớp (2), Hồ sơ CM (1)' },
  { id: 66, name: 'Trần Công Đắc', birthYearExp: '1986/16', gender: 'Nam', role: 'Tổ phó CM', code: 'VCQL 04/GD-THPT', dept: 'TO_HOP', group: 1, catalogId: 'VT05_TPCM', isDeputy: true, isParty: true, eduLevel: 'Đại học GD Thể chất', subject: 'GDTC', teachingClasses: '11A2, 11A4, 11A6, 11A8, 11A11, 12A2, 12A4, 12A8', teachingPeriods: 16, extraPeriods: '1', totalPeriods: 17, contractType: 'Biên chế', teachingLoad: 'GDTC 11A2, 11A4, 11A6, 11A8, 11A11, 12A2, 12A4, 12A8 (16t) + Tổ phó CM (1t) = 17t', specialTask: 'Tổ phó CM (1)' },
  { id: 69, name: 'Đoàn Văn Hiện', birthYearExp: '1987/17', gender: 'Nam', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học GD Thể chất', subject: 'GDTC', teachingClasses: '11A1, 11A3, 11A5, 11A7, 11A9, 12A6, 12A9', teachingPeriods: 14, extraPeriods: '2', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'GDTC 11A1, 11A3, 11A5, 11A7, 11A9, 12A6, 12A9 (14t) + Bồi dưỡng HSG (2t) = 16t', specialTask: 'Bồi dưỡng HSG (2)' },
  { id: 75, name: 'Mai Thị Thanh', birthYearExp: '1986/17', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học GD Thể chất', subject: 'GDTC', teachingClasses: '10A1, 10A3, 10A5, 10A7, 10A9, 10A11, 12A3, 12A11', teachingPeriods: 16, extraPeriods: '0', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'GDTC 10A1, 10A3, 10A5, 10A7, 10A9, 10A11, 12A3, 12A11 (16t)', specialTask: 'Giảng dạy GDTC' },
  { id: 74, name: 'Đỗ Văn Ngợi', birthYearExp: '1979/24', gender: 'Nam', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: true, eduLevel: 'Đại học GD Thể chất', subject: 'GDTC', teachingClasses: '10A2, 10A4, 10A6, 10A8, 10A10, 12A5, 12A10', teachingPeriods: 14, extraPeriods: '2', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'GDTC 10A2, 10A4, 10A6, 10A8, 10A10, 12A5, 12A10 (14t) + Bồi dưỡng HSG (2t) = 16t', specialTask: 'Bồi dưỡng HSG (2)' },
  { id: 78, name: 'Trần Thị Thanh Thúy', birthYearExp: '1991/13', gender: 'Nữ', role: 'Giáo viên (Phó BT Đoàn)', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT08_PBT_DOAN', isParty: true, eduLevel: 'Đại học GD Thể chất', subject: 'GDTC', teachingClasses: '11A10, 12A1, 12A7', teachingPeriods: 6, extraPeriods: '8.5+1.01', totalPeriods: 15.51, contractType: 'Biên chế', teachingLoad: 'GDTC 11A10, 12A1, 12A7 (6t) + Phó BT Đoàn trường (8.5t) + Phụ trách CLB (1.01t) = 15.51t', specialTask: 'Phó BT Đoàn trường (8.5), Phụ trách CLB (1.01)' },
  { id: 79, name: 'Lê Xuân Tiến', birthYearExp: '1986/15', gender: 'Nam', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học GDQP&AN', subject: 'GDQP&AN', teachingClasses: 'Khối 11 (11 lớp); 12A1, 12A3, 12A4, 12A9, 12A10, 12A11', teachingPeriods: 17, extraPeriods: '0', totalPeriods: 17, contractType: 'Biên chế', teachingLoad: 'GDQP&AN Khối 11 (11 lớp); 12A1, 12A3, 12A4, 12A9, 12A10, 12A11 (17t)', specialTask: 'Giảng dạy GDQP&AN' },
  { id: 70, name: 'Đoàn Thị Hoa', birthYearExp: '1990/13', gender: 'Nữ', role: 'Giáo viên', code: 'CMNV 01/GD-THPT', dept: 'TO_HOP', group: 2, catalogId: 'VT06_GV', isParty: false, eduLevel: 'Đại học GDQP&AN', subject: 'GDQP&AN', teachingClasses: 'Khối 10 (11 lớp); 12A2, 12A5, 12A6, 12A7, 12A8', teachingPeriods: 16, extraPeriods: '0', totalPeriods: 16, contractType: 'Biên chế', teachingLoad: 'GDQP&AN Khối 10 (11 lớp); 12A2, 12A5, 12A6, 12A7, 12A8 (16t)', specialTask: 'Giảng dạy GDQP&AN' },

  // VIII. TỔ VĂN PHÒNG (CÁN BỘ, NHÂN VIÊN HÀNH CHÍNH) (8)
  { id: 92, name: 'Lê Thị Thịnh', birthYearExp: '1980/18', gender: 'Nữ', role: 'Tổ trưởng Tổ VP (Kế toán viên)', code: 'VCQL 03/GD-THPT', dept: 'VAN_PHONG', group: 1, catalogId: 'VT04_TTVP', isHead: true, isParty: true, eduLevel: 'Đại học Kế toán', subject: 'Không', teachingClasses: 'Không', teachingPeriods: 0, extraPeriods: '0', totalPeriods: 0, contractType: 'Biên chế (40h/tuần)', teachingLoad: 'Làm việc 40h/tuần — Kế toán, quản lý tài chính, ngân sách và chế độ chính sách', specialTask: 'Tổ trưởng Tổ VP; Kế toán, quản lý tài chính, ngân sách và chế độ chính sách' },
  { id: 93, name: 'Bùi Thu Hà', birthYearExp: '1982/22', gender: 'Nữ', role: 'Nhân viên Thiết bị thí nghiệm', code: 'VCHT04/GD-THPT', dept: 'VAN_PHONG', group: 3, catalogId: 'VT13_THIET_BI', isParty: false, eduLevel: 'Cao đẳng Thiết bị thí nghiệm', subject: 'Không', teachingClasses: 'Không', teachingPeriods: 0, extraPeriods: '0', totalPeriods: 0, contractType: 'Biên chế (40h/tuần)', teachingLoad: 'Làm việc 40h/tuần — Phụ trách thiết bị dạy học', specialTask: 'Phụ trách thiết bị dạy học' },
  { id: 94, name: 'Nguyễn Thị Mai', birthYearExp: '1973/25', gender: 'Nữ', role: 'Văn thư - Thủ quỹ', code: 'VCHT14/GD-THPT', dept: 'VAN_PHONG', group: 3, catalogId: 'VT15_VAN_THU', isParty: true, eduLevel: 'Hành chính văn thư', subject: 'Không', teachingClasses: 'Không', teachingPeriods: 0, extraPeriods: '0', totalPeriods: 0, contractType: 'Biên chế (40h/tuần)', teachingLoad: 'Làm việc 40h/tuần — Quản lý công văn, lưu trữ hồ sơ, quản lý con dấu, thủ quỹ, giáo vụ', specialTask: 'Quản lý công văn, lưu trữ hồ sơ, quản lý con dấu, thủ quỹ. Công tác giáo vụ, quản lý hồ sơ học sinh, sổ điểm' },
  { id: 96, name: 'Vũ Thị Phượng', birthYearExp: '1990/15', gender: 'Nữ', role: 'Nhân viên Y tế', code: 'VCHT06/GD-THPT', dept: 'VAN_PHONG', group: 3, catalogId: 'VT14_Y_TE', isParty: false, eduLevel: 'Trung cấp Y tế học đường', subject: 'Không', teachingClasses: 'Không', teachingPeriods: 0, extraPeriods: '0', totalPeriods: 0, contractType: 'Hợp đồng (40h/tuần)', teachingLoad: 'Làm việc 40h/tuần — Chăm sóc sức khỏe học sinh, phòng chống dịch bệnh, BHYT', specialTask: 'Chăm sóc sức khỏe học sinh, phòng chống dịch bệnh, BHYT' },
  { id: 95, name: 'Vũ Thị Minh Nguyệt', birthYearExp: '1984/17', gender: 'Nữ', role: 'Nhân viên Thư viện', code: 'VCHT07/GD-THPT', dept: 'VAN_PHONG', group: 3, catalogId: 'VT12_THU_VIEN', isParty: false, eduLevel: 'Trung cấp Thư viện', subject: 'Không', teachingClasses: 'Không', teachingPeriods: 0, extraPeriods: '0', totalPeriods: 0, contractType: 'Hợp đồng (40h/tuần)', teachingLoad: 'Làm việc 40h/tuần — Công tác thư viện, sổ đầu bài', specialTask: 'Công tác thư viện, sổ đầu bài' },
  { id: 98, name: 'Đặng Tất Thắng', birthYearExp: '1970/27', gender: 'Nam', role: 'Phục vụ', code: 'HĐLĐ', dept: 'VAN_PHONG', group: 4, catalogId: 'VT16_HDLD', isParty: false, eduLevel: 'Cao đẳng', subject: 'Không', teachingClasses: 'Không', teachingPeriods: 0, extraPeriods: '0', totalPeriods: 0, contractType: 'Hợp đồng (40h/tuần)', teachingLoad: 'Làm việc 40h/tuần — Phục vụ, tạp vụ, vệ sinh môi trường', specialTask: 'Phục vụ, tạp vụ, vệ sinh môi trường' },
  { id: 99, name: 'Lê Anh Vũ', birthYearExp: '1974/19', gender: 'Nam', role: 'Nhân viên Bảo vệ', code: 'HĐLĐ', dept: 'VAN_PHONG', group: 4, catalogId: 'VT16_HDLD', isParty: false, eduLevel: '', subject: 'Không', teachingClasses: 'Không', teachingPeriods: 0, extraPeriods: '0', totalPeriods: 0, contractType: 'Hợp đồng (40h/tuần)', teachingLoad: 'Làm việc 40h/tuần — Bảo vệ', specialTask: 'Bảo vệ' },
  { id: 97, name: 'Trần Văn Năm', birthYearExp: '1983/2', gender: 'Nam', role: 'Nhân viên Bảo vệ', code: 'HĐLĐ', dept: 'VAN_PHONG', group: 4, catalogId: 'VT16_HDLD', isParty: false, eduLevel: '', subject: 'Không', teachingClasses: 'Không', teachingPeriods: 0, extraPeriods: '0', totalPeriods: 0, contractType: 'Hợp đồng (40h/tuần)', teachingLoad: 'Làm việc 40h/tuần — Bảo vệ', specialTask: 'Bảo vệ' },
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
  const teachPart = load.split('+')[0].trim() || load;

  if (staff.catalogId === 'VT06_GV') {
    if (task.code === 'GV1.01') {
      return `Giảng dạy môn học chính khóa theo phân công: ${teachPart}`;
    }
    if (task.code === 'GV1.02') {
      if (/HĐTN|GDĐP|Giáo dục AI/i.test(load)) {
        const extra = load
          .split('+')
          .slice(1)
          .map((s) => s.trim())
          .filter((s) => /HĐTN|GDĐP|Giáo dục AI/i.test(s))
          .join(', ');
        return `Giảng dạy chương trình ${extra || 'HĐTN-HN / Giáo dục địa phương / Giáo dục AI'} và chuyên đề học tập theo phân công`;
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
const buildDefaultTasksForStaff = (staff, catalogsList = POSITION_CATALOGS) => {
  // Bảo đảm tuyệt đối cô Vũ Thị Minh Nguyệt dùng danh mục Thư viện & đ/c Hoàng Quốc Việt dùng CNTT
  let catalogId = staff.catalogId;
  if (staff.id === 95) catalogId = 'VT12_THU_VIEN';
  if (staff.id === 93) catalogId = 'VT13_THIET_BI';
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

  const catalogs =
    Array.isArray(raw.catalogs) && raw.catalogs.length > 0
      ? raw.catalogs
      : base.catalogs;

  const mergedStaff = {};
  const rawStaffKeys =
    raw.staff && typeof raw.staff === 'object' ? Object.keys(raw.staff) : [];

  const needPartyRegistryMigration =
    Number(raw.partyRegistryVersion || 0) < PARTY_REGISTRY_VERSION;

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

      const needUpgradeTasks = (qTasks) => {
        if (!Array.isArray(qTasks) || qTasks.length === 0) return true;
        if (baseMatch && qTasks.length < 16) return true;
        if (baseMatch && staffBase.catalogId === 'VT06_GV' && qTasks.length < 21) return true;
        if (staffBase.id === 95 && qTasks.some((t) => String(t.code).startsWith('GV1'))) return true;
        if (staffBase.id === 93 && qTasks.some((t) => String(t.code).startsWith('GV1'))) return true;
        if ([8, 11, 13].includes(staffBase.id) && qTasks.some((t) => String(t.code).startsWith('CNTT')))
          return true;
        return false;
      };

      const mergeQuarterTasks = (qTasks) => {
        const freshTasks = buildDefaultTasksForStaff(staffBase, catalogs);
        if (!needUpgradeTasks(qTasks)) return qTasks;
        if (!Array.isArray(qTasks) || qTasks.length === 0) return freshTasks;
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
        password: typeof saved.password === 'string' ? saved.password : '',
        signatureDataUrl:
          typeof saved.signatureDataUrl === 'string' ? saved.signatureDataUrl : '',
        signatureUpdatedAt: saved.signatureUpdatedAt || '',
        annualApprovals: {
          selfSigned: saved.annualApprovals?.selfSigned || null,
          evalSigned: saved.annualApprovals?.evalSigned || null,
          principalSigned: saved.annualApprovals?.principalSigned || null,
        },
        generalScores,
        quarters,
      };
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

const getHeaderWordHtml = (cfg = DEFAULT_SCHOOL_CONFIG) => `
  <table class="no-border" style="margin-bottom:4pt;">
    <tr>
      <td class="center" style="width:45%; vertical-align:top;">
        ${cfg.deptEducation || DEFAULT_SCHOOL_CONFIG.deptEducation}<br/>
        <b><u>${cfg.schoolName || DEFAULT_SCHOOL_CONFIG.schoolName}</u></b>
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

  // State cho Mô-đun Khai báo Năm học, Đơn vị, Tổ, VTVL & Nạp CBGVNV (Admin)
  const [adminSetupSubTab, setAdminSetupSubTab] = useState('YEAR_SCHOOL');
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
      if (!rawName || /họ và tên|bảng phân công/i.test(rawName)) return;
      const found = allStaffArray.find((s) => s.name.trim().toLowerCase() === rawName.toLowerCase());
      if (!found) return;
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
      const teachingLoad = String(row[7] || found.teachingLoad || '').trim();
      const specialTask = String(row[8] ?? found.specialTask ?? '').trim();

      matched.push({
        id: found.id,
        name: found.name,
        role,
        code,
        dept,
        catalogId,
        homeroom,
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
          role: item.role,
          code: item.code,
          dept: item.dept,
          catalogId: item.catalogId,
          homeroom: item.homeroom,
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

  const reassembleCloudData = (json) => {
    if (!json || !json.ok) return { found: false, data: null };
    if (json.data && typeof json.data === 'object') {
      return { found: true, data: json.data };
    }
    if (json.records && typeof json.records === 'object') {
      const manifest = json.records.v40_manifest;
      if (manifest && Number(manifest.chunkCount) > 0) {
        let joined = '';
        for (let i = 0; i < Number(manifest.chunkCount); i++) {
          const part = json.records[`v40_chunk_${i}`];
          if (typeof part !== 'string') {
            throw new Error(`Thiếu mảnh dữ liệu Cloud v40_chunk_${i}`);
          }
          joined += part;
        }
        return { found: true, data: JSON.parse(joined) };
      }
      return { found: false, legacySheetReady: true, recordCount: Object.keys(json.records).length };
    }
    return { found: false, data: null };
  };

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
          message: `Kết nối tốt — Đã có dữ liệu KPI đồng bộ trên Google Sheets (kiểm tra lúc ${nowTime})`,
          checkedAt: nowTime,
        });
        showToast('Kết nối Google Sheets thành công! Trên bảng tính đã có dữ liệu KPI đồng bộ.');
      } else if (parsed.legacySheetReady || json?.ok) {
        setCloudStatus({
          ok: true,
          message: `Kết nối Google Sheets thông suốt (chưa có bản đẩy v40 — hãy bấm "Đẩy lên Cloud" để khởi tạo)`,
          checkedAt: nowTime,
        });
        showToast('Kết nối Google Sheets thông suốt! Hãy bấm "Đẩy lên Cloud" lần đầu để lưu bộ dữ liệu hiện tại lên bảng tính.');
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
    const url = String(appData.cloudUrl || '').trim();
    if (!isValidCloudUrl(url)) {
      showToast('Chưa cấu hình URL Google Apps Script hợp lệ (cần dạng https://script.google.com/macros/s/.../exec).', 'info');
      return;
    }
    setCloudLoading(true);
    try {
      const sep = url.includes('?') ? '&' : '?';
      const res = await fetch(`${url}${sep}action=load&t=${Date.now()}`, {
        method: 'GET',
        redirect: 'follow',
      });
      const json = await res.json();
      const nowTime = new Date().toLocaleTimeString('vi-VN');
      const parsed = reassembleCloudData(json);
      if (parsed.found && parsed.data) {
        setAppData(normalizeAppData({ ...parsed.data, cloudUrl: url }));
        setIsDirty(false);
        setLastSavedAt(nowTime);
        setCloudStatus({
          ok: true,
          message: `Đã tải từ Google Sheets lúc ${nowTime}`,
          checkedAt: nowTime,
        });
        appendLog(currentUser, 'Tải dữ liệu đồng bộ từ Google Sheets Cloud về máy');
        showToast('Đã tải dữ liệu mới nhất từ Google Sheets Cloud thành công!');
      } else if (parsed.legacySheetReady || json?.ok) {
        setCloudStatus({
          ok: true,
          message: `Kết nối Google Sheets tốt (chờ bấm "Đẩy lên Cloud" lần đầu)`,
          checkedAt: nowTime,
        });
        showToast('Kết nối Google Sheets đã sẵn sàng! Trên bảng tính chưa có bản lưu v40 — hãy bấm "Đẩy lên Cloud" để khởi tạo.', 'info');
      } else {
        showToast('Trên Cloud chưa có dữ liệu lưu trữ hoặc phản hồi trống.', 'info');
      }
    } catch {
      setCloudStatus({
        ok: false,
        message: 'Lỗi kết nối khi tải từ Google Sheets Cloud',
        checkedAt: new Date().toLocaleTimeString('vi-VN'),
      });
      showToast('Không thể kết nối tới Google Apps Script Cloud.', 'error');
    } finally {
      setCloudLoading(false);
    }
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
    try {
      // Đóng gói dữ liệu hoạt động (tách backups dung lượng lớn để đồng bộ nhanh & không vượt giới hạn ô Google Sheets)
      const syncPayload = {
        ...appData,
        cloudUrl: url,
        backups: { Q1: null, Q2: null, Q3: null, YEAR: null },
        auditLogs: (appData.auditLogs || []).slice(0, 250),
      };
      const rawJson = JSON.stringify(syncPayload);
      const chunkSize = 35000;
      const chunkRecords = {};
      let chunkCount = 0;
      for (let i = 0; i < rawJson.length; i += chunkSize) {
        chunkRecords[`v40_chunk_${chunkCount}`] = rawJson.slice(i, i + chunkSize);
        chunkCount++;
      }
      chunkRecords.v40_manifest = {
        version: 40,
        chunkCount,
        totalChars: rawJson.length,
        updatedAt: new Date().toLocaleString('vi-VN'),
        updatedBy: currentUser?.name || 'Admin',
        activeYear: appData.schoolConfig?.activeYear || '2026 - 2027',
      };

      const res = await fetch(url, {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'saveBatch',
          updated_by: currentUser?.name || 'Admin',
          records: chunkRecords,
          payload: syncPayload,
        }),
      });
      const json = await res.json();
      if (!json || !json.ok) {
        throw new Error(json?.error || 'Apps Script từ chối lưu dữ liệu');
      }
      const nowTime = new Date().toLocaleTimeString('vi-VN');
      setIsDirty(false);
      setLastSavedAt(nowTime);
      setCloudStatus({
        ok: true,
        message: `Đã đồng bộ lên Google Sheets lúc ${nowTime} (${chunkCount} gói dữ liệu)`,
        checkedAt: nowTime,
      });
      appendLog(currentUser, `Đẩy dữ liệu 84 CBGVNV & 07 Tổ lên Google Sheets Cloud (${chunkCount} gói)`);
      showToast(`Đã lưu & đồng bộ dữ liệu lên Google Sheets thành công lúc ${nowTime}!`);
    } catch (err) {
      setCloudStatus({
        ok: false,
        message: `Lỗi đẩy dữ liệu lên Cloud: ${err?.message || 'Không phản hồi'}`,
        checkedAt: new Date().toLocaleTimeString('vi-VN'),
      });
      showToast(`Lỗi khi đẩy dữ liệu lên Google Sheets Cloud (${err?.message || 'Kiểm tra kết nối mạng'}).`, 'error');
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
        },
      },
    }));
    appendLog(currentUser, `Cập nhật chữ ký ảnh cá nhân cho ${st.name}`);
    showToast(`Đã lưu chữ ký cá nhân của ${st.name}! Chữ ký sẽ tự động chèn vào biểu mẫu khi ký chốt.`);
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
        },
      },
    }));
    setSigDraftDataUrl('');
    setSigRawImageSrc('');
    appendLog(currentUser, `Xóa chữ ký ảnh cá nhân của ${st.name}`);
    showToast(`Đã xóa chữ ký ảnh mẫu của ${st.name}.`, 'info');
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
    const evaluator = getDirectEvaluatorForStaff(targetStaff);
    let allowed = false;
    let defaultSigner = currentUser;

    if (roleKey === 'selfSigned') {
      allowed = isAdmin || currentUser.id === targetStaff.id;
      defaultSigner = targetStaff;
    } else if (roleKey === 'evalSigned') {
      allowed = isAdmin || canDirectEvaluate(currentUser, targetStaff);
      defaultSigner = isAdmin ? evaluator || currentUser : currentUser;
    } else if (roleKey === 'principalSigned') {
      allowed = isAdmin || currentUser.id === 101;
      defaultSigner = principalUser || currentUser;
    }

    if (!allowed) {
      showToast('Bạn không thuộc thẩm quyền ký chốt mục xếp loại năm này.', 'error');
      return;
    }

    const curAp = targetStaff.annualApprovals || {};
    const existing = curAp[roleKey];
    const nextStamp = existing
      ? null
      : {
          by: defaultSigner?.name || currentUser.name,
          signerId: defaultSigner?.id !== 'ADMIN' ? defaultSigner?.id : null,
          at: new Date().toLocaleString('vi-VN'),
        };

    setIsDirty(true);
    setAppData((prev) => ({
      ...prev,
      staff: {
        ...prev.staff,
        [targetStaff.id]: {
          ...prev.staff[targetStaff.id],
          annualApprovals: {
            ...(prev.staff[targetStaff.id].annualApprovals || {}),
            [roleKey]: nextStamp,
          },
        },
      },
    }));
    const labelMap = {
      selfSigned: 'Ký nộp Tự đánh giá Năm (BM 01 & BM 07)',
      evalSigned: 'Người đánh giá ký nhận xét Năm (BM 07)',
      principalSigned: 'Hiệu trưởng ký chốt Xếp loại Năm (BM 01)',
    };
    appendLog(currentUser, `${nextStamp ? 'Xác nhận' : 'Mở lại'} ${labelMap[roleKey]} cho ${targetStaff.name}`);
    showToast(
      nextStamp
        ? `Đã ký chốt ${labelMap[roleKey]} cho ${targetStaff.name} (chữ ký ảnh tự động chèn vào biểu mẫu)!`
        : `Đã mở lại ${labelMap[roleKey]} của ${targetStaff.name}.`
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
    showToast(
      alreadyAssigned
        ? `Đã mở lại trạng thái giao việc ${selectedQuarter} của ${targetStaff.name} để điều chỉnh đầu việc.`
        : `Đã ký giao nhiệm vụ ${selectedQuarter} cho ${targetStaff.name} (${nowStr})!`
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
    showToast(
      alreadyReceived
        ? `Đã hủy xác nhận nhận việc ${selectedQuarter} của ${targetStaff.name}.`
        : `Đã ký nhận việc ${selectedQuarter} (${stamp.at}) — Đã mở khóa cột Tự chấm KPI!`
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
    showToast(
      `Đã ký giao nhiệm vụ ${selectedQuarter} cho ${count} hồ sơ đúng thẩm quyền${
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
    showToast(
      alreadyApproved
        ? `Đã mở lại phê duyệt BM 02 của ${targetStaff.name}.`
        : `Hiệu trưởng đã phê duyệt Phiếu giao nhiệm vụ BM 02 (${selectedQuarter}) cho ${targetStaff.name}!`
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
    showToast(
      `Hiệu trưởng đã phê duyệt Phiếu giao việc BM 02 cho ${updated} hồ sơ hoàn tất giao/nhận (${selectedQuarter})!`
    );
  };

  const exportUserGuideWord = () => {
    const html = `
      ${getHeaderWordHtml()}
      <h2>TÀI LIỆU HƯỚNG DẪN SỬ DỤNG PHẦN MỀM</h2>
      <div class="center bold" style="font-size:13pt; margin-bottom:2pt;">HỆ THỐNG TIÊU CHÍ &amp; ĐÁNH GIÁ, XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC, TỔ CHUYÊN MÔN, TỔ VĂN PHÒNG</div>
      <div class="center bold" style="margin-bottom:10pt;">TRƯỜNG THPT NAM TRỰC — NĂM HỌC 2026 – 2027 (QUY CHẾ SỐ 243/QĐ-THPTNT)</div>

      <h3>PHẦN I. SƠ ĐỒ TỔNG QUAN LUỒNG THÔNG TIN &amp; QUY TRÌNH VẬN HÀNH HỆ THỐNG</h3>
      <p>Phần mềm quản lý tập trung toàn bộ quy trình giao/nhận việc điện tử, theo dõi, chấm điểm KPI hằng quý, đánh giá 07 Tổ và xếp loại cuối năm cho <b>84 CBGVNV + 01 Quản trị viên (85 tài khoản)</b> của Trường THPT Nam Trực, kết nối đồng bộ với <b>Google Sheets</b> và kho lưu trữ minh chứng <b>Google Drive của Trường</b>.</p>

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
            <td class="center bold" style="background:#eff6ff;">GIAI ĐOẠN 1<br/>Giao &amp; Nhận việc</td>
            <td><b>Hiệu trưởng</b> (Đào Văn Duẩn)<br/><b>02 PHT</b> &amp; <b>07 Tổ trưởng</b><br/><b>84 CBGVNV</b></td>
            <td>• Rà soát danh mục 6 Trục (70,00đ/quý) cá nhân hóa theo Phụ lục VII.<br/>• Ký giao việc 1 lần theo thẩm quyền; viên chức bấm <b>✓ Ký Nhận việc (BM 02)</b> (ghi dấu thời gian điện tử) để mở khóa tự đánh giá; Hiệu trưởng xác nhận phê duyệt toàn Trường.</td>
            <td>• <b>Biểu mẫu 02</b> (Có dấu xác nhận điện tử)<br/>• <b>Mẫu TC-01</b> (07 Tổ)</td>
          </tr>
          <tr>
            <td class="center bold" style="background:#ecfdf5;">GIAI ĐOẠN 2<br/>Thực hiện &amp; Tự chấm (Bước 1)</td>
            <td><b>84 CBGVNV</b> (Giáo viên, Tổ trưởng, Tổ phó, NV hỗ trợ, HĐLĐ)</td>
            <td>• Hằng tháng/Cuối quý: Tải tệp minh chứng (≤ 3MB) hoặc dán link vnEdu/iOffice &rarr; Hệ thống tự đẩy lên <b>Google Drive Trường</b>.<br/>• Nhập tỷ lệ <b>SL% / CL% / TĐ%</b> (hoặc nhập từ Excel/Word BM 03) &rarr; Bấm <b>Lưu dữ liệu</b> &rarr; Ký xác nhận <b>Bước 1</b>.</td>
            <td>• <b>Biểu mẫu 03</b> (Word &amp; Excel có công thức)<br/>• Thư mục minh chứng Drive</td>
          </tr>
          <tr>
            <td class="center bold" style="background:#fefce8;">GIAI ĐOẠN 3<br/>Cấp trên chấm điểm (Bước 2)</td>
            <td>• <b>07 Tổ trưởng</b> chấm thành viên tổ<br/>• <b>02 PHT</b> chấm Tổ trưởng phụ trách<br/>• <b>Hiệu trưởng</b> chấm 02 PHT &amp; TT Tổ VL-CN</td>
            <td>• Kiểm tra minh chứng trực tuyến và tiến độ tại menu <b>Quản lý Tổ</b>.<br/>• Nhập điểm đánh giá <b>SL% / CL% / TĐ%</b> (hoặc nạp ngược từ file BM 03) &rarr; Bấm <b>Lưu dữ liệu</b> &rarr; Xác nhận <b>Bước 2</b>.<br/>• Họp tổ nhận xét, xuất Biên bản &amp; Bảng tổng hợp Quý của Tổ.</td>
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
      <code>Google Drive Trường &rarr; Minh_Chung_THPT_Nam_Truc_2026_2027 / [Tên_Tổ] / [Họ_và_Tên] / [Quý_I_II_III] / [Tên_tệp_minh_chứng]</code><br/>
      <b>Link tra cứu Quy chế Đánh giá:</b> ${REGULATION_DRIVE_URL}<br/>
      <b>Link Kho Minh chứng Drive Trường:</b> ${EVIDENCE_DRIVE_URL}</p>

      <h3>PHẦN II. HƯỚNG DẪN ĐĂNG NHẬP &amp; QUY TẮC LƯU DỮ LIỆU</h3>
      <p>1. <b>Đăng nhập nhanh:</b> Tại màn hình Đăng nhập, mục <b>1. Chọn Tổ chuyên môn / Bộ phận công tác</b> mặc định hiển thị nhóm <i>Ban Giám hiệu &amp; Quản trị viên</i>; giáo viên chọn đúng Tổ của mình (ví dụ: <i>Tổ Toán - Tin</i>, <i>Tổ Ngữ văn</i>, <i>Tổ Văn phòng</i>...) để lọc ngay danh sách tổ. Mật khẩu mặc định ban đầu là <b>123456</b> (khuyến nghị bấm nút <b>Đổi MK</b> trên thanh tiêu đề để đặt mật khẩu riêng; nếu quên mật khẩu thì liên hệ <b>Tổ trưởng</b> hoặc <b>Admin</b> để cấp lại).</p>
      <p>2. <b>Quy tắc Lưu &amp; Đồng bộ Cloud:</b> Đầu phiên bấm <b>Tải từ Cloud</b>; sau khi nhập điểm xong bấm nút <b>Lưu dữ liệu</b> (hoặc <b>Lưu &amp; Đẩy lên Cloud</b>) ở cuối bảng để ghi nhận dữ liệu lên máy chủ Google Sheets của Trường.</p>

      <h3>PHẦN III. HƯỚNG DẪN TỪNG BƯỚC CHO TỪNG NHÓM NGƯỜI DÙNG</h3>

      <p><b>1. Đối với Giáo viên, Viên chức hỗ trợ (Thư viện, Thiết bị, Y tế, Văn thư) &amp; Người lao động hợp đồng (Bảo vệ, Phục vụ):</b></p>
      <p>• <b>Bước 1 (Ký nhận việc đầu quý):</b> Vào <b>Phân hệ 2 (KPI Quý)</b>, chọn đúng kỳ đánh giá (<i>Quý I, Quý II, Quý III</i>), kiểm tra danh mục công việc cá nhân đã được giao (đủ 6 Trục = 70,00 điểm) và bấm <b>✓ Ký Nhận việc (BM 02)</b> để mở khóa tự đánh giá.</p>
      <p>• <b>Bước 2:</b> Tại từng dòng công việc, bấm nút <b>Nộp minh chứng</b> &rarr; chọn tệp từ máy tính (ảnh, PDF, Word, Excel ≤ 3MB) để hệ thống tự tải lên <b>Google Drive của Trường</b> hoặc dán đường dẫn vnEdu/iOffice/Drive, bấm <b>Xong &amp; Đóng</b>.</p>
      <p>• <b>Bước 3:</b> Nhập tỷ lệ <b>SL% / CL% / TĐ%</b> vào cột màu xanh dương <i>Viên chức tự chấm</i> (mức Đạt: 90%, Vượt yêu cầu: 100%) hoặc bấm <b>Xuất BM 03 (.doc/.xls)</b> về điền điểm rồi bấm <b>Nhập điểm từ file BM 03</b>.</p>
      <p>• <b>Bước 4:</b> Bấm <b>Lưu dữ liệu Quý</b> ở cuối bảng, sau đó bấm <b>✓ Xác nhận tự chấm (Bước 1)</b> trên thanh phê duyệt và bấm <b>Đẩy lên Cloud</b>.</p>
      <p>• <b>Bước 5 (Cuối năm):</b> Vào <b>Phân hệ 3 (Xếp loại Năm)</b> để tự chấm Tiêu chí chung 30 điểm (<b>Biểu mẫu 07</b>), bấm <b>Lưu dữ liệu Năm</b> và xuất lưu <b>Biểu mẫu 01, 02, 03, 07</b> của cá nhân.</p>

      <p><b>2. Đối với Tổ trưởng chuyên môn (06 Tổ) &amp; Tổ trưởng Tổ Văn phòng (Đ/c Lê Thị Thịnh):</b></p>
      <p>• <b>Bước 1 (Ký giao việc &amp; Quản lý Tổ):</b> Bấm <b>Ký Giao việc 1 lần cho toàn bộ tổ viên</b> tại Phân hệ 2; sử dụng menu <b>Quản lý Tổ</b> để theo dõi tiến độ giao/nhận việc, tự chấm, minh chứng của từng tổ viên và cấp lại mật khẩu mặc định (<b>123456</b>) cho tổ viên bị quên.</p>
      <p>• <b>Bước 2 (Chấm điểm thành viên trong tổ):</b> Vào <b>Phân hệ 2 (KPI Quý)</b>, chọn lần lượt từng thành viên trong tổ (hệ thống tự khóa quyền chấm đối với Phó Hiệu trưởng sinh hoạt tại tổ theo đúng Điều 6 Quy chế). Kiểm tra minh chứng trực tuyến, nhập tỷ lệ <b>SL% / CL% / TĐ%</b> vào cột màu xanh lá <i>Người ĐG chấm</i> (hoặc nhập ngược từ file BM 03), bấm <b>Lưu dữ liệu</b> và bấm <b>✓ Xác nhận chấm điểm (Bước 2)</b>.</p>
      <p>• <b>Bước 3 (Xuất biên bản &amp; tổng hợp họp tổ):</b> Sau khi chấm xong cả tổ, bấm <b>Bảng Tổng hợp Tổ (.doc/.xls)</b> và <b>Biên bản họp Tổ (.doc)</b> để tổ chức họp tổ nhận xét và lưu hồ sơ.</p>
      <p>• <b>Bước 4 (Tự đánh giá Tổ cuối năm):</b> Vào <b>Phân hệ 4 (Đánh giá 07 Tổ)</b>, chấm trực tuyến 25 tiêu chí (<b>Mẫu TC-06</b>) và cập nhật 12 nhiệm vụ kế hoạch (<b>Mẫu TC-03</b>) hoặc nhập ngược từ file <b>TC-06</b>, tích chọn điều kiện xếp loại xuất sắc của tổ và bấm <b>Lưu đánh giá Tổ &amp; Đẩy Cloud</b>.</p>
      <p>• <i>Riêng Tổ trưởng Tổ Văn phòng (Đ/c Lê Thị Thịnh):</i> Có thêm quyền xuất <b>Biểu mẫu 06</b> (Tổng hợp xếp loại 84 CBGVNV toàn Trường) và <b>Mẫu TC-05</b> (Tổng hợp xếp loại 07 Tổ) để tham mưu Hiệu trưởng.</p>

      <p><b>3. Đối với Phó Tổ trưởng chuyên môn (bao gồm Đ/c Hoàng Quốc Việt kiêm nhiệm CNTT &amp; CĐS):</b></p>
      <p>• Tự chấm điểm, nộp minh chứng trực tuyến hồ sơ cá nhân tại <b>Phân hệ 2</b> và <b>Phân hệ 3</b> (do Tổ trưởng trực tiếp chấm điểm); phối hợp với Tổ trưởng rà soát tiến độ chuyên môn của nhóm bộ môn được phân công. Riêng Đ/c Hoàng Quốc Việt thực hiện danh mục kiêm nhiệm CNTT &amp; Chuyển đổi số toàn Trường (19 đầu việc = 70,00đ).</p>

      <p><b>4. Đối với Phó Hiệu trưởng phụ trách Tổ (Đ/c Nguyễn Văn Nam &amp; Đ/c Nguyễn Thị Nhàn):</b></p>
      <p>• <b>Bước 1:</b> Ký nhận việc, tự chấm điểm và nộp minh chứng hồ sơ cá nhân tại <b>Phân hệ 2</b> và <b>Phân hệ 3</b> (do Hiệu trưởng Đào Văn Duẩn trực tiếp chấm điểm).</p>
      <p>• <b>Bước 2 (Giao việc &amp; Chấm điểm Tổ trưởng phụ trách):</b> Ký giao việc và chấm điểm cho <b>03 Tổ trưởng</b> thuộc phạm vi phụ trách (PHT Nam: <i>Toán - Tin, Hóa - Sinh, Tổ hợp</i>; PHT Nhàn: <i>Ngữ văn, Tiếng Anh, Văn phòng</i>).</p>
      <p>• <b>Bước 3 (Thẩm định toàn bộ Tổ):</b> Theo dõi thanh tiến độ ngay đầu Phân hệ 2 hoặc menu <b>Quản lý Tổ</b>; khi <b>100% thành viên trong tổ</b> hoàn tất Bước 1 &amp; Bước 2, bấm nút <b>Thẩm định toàn bộ Tổ (Bước 3)</b>.</p>
      <p>• <b>Bước 4 (Thẩm định đánh giá Tổ cuối năm):</b> Vào <b>Phân hệ 4 (Đánh giá 07 Tổ)</b>, chấm cột <i>Thẩm định (0–4)</i> trên <b>Mẫu TC-06</b> và nhập ý kiến thẩm định của PHT vào <b>Mẫu TC-02</b>.</p>

      <p><b>5. Đối với Hiệu trưởng Trường THPT Nam Trực (Đ/c Đào Văn Duẩn):</b></p>
      <p>• Ký giao &amp; phê duyệt 1 lần cho <b>02 Phó Hiệu trưởng</b> và <b>Tổ trưởng Tổ Vật lý - CN</b>; bấm <b>✓ HT Ký xác nhận toàn Trường</b> cho các phiếu BM 02; trực tiếp chấm điểm 02 PHT và thẩm định Tổ Vật lý - CN.</p>
      <p>• Bấm <b>✓ Duyệt &amp; khóa sổ (Bước 4)</b> cuối mỗi quý; cấu hình trần HTXS (<b>20%</b> hoặc <b>25%</b>) tại Phân hệ 6 và xuất <b>Biểu mẫu 06</b>, <b>Mẫu TC-05</b> ban hành Quyết định công nhận xếp loại toàn Trường.</p>

      <p><b>6. Đối với Quản trị viên kỹ thuật hệ thống (Tài khoản Admin):</b></p>
      <p>• Vào <b>Phân hệ 6 (Hồ sơ &amp; Cloud)</b> để quản trị <b>05 mô-đun khai báo &amp; vận hành hệ thống</b>: (1) Khai báo Đa Năm học &amp; Thông tin Đơn vị; (2) Nhập PCCM &amp; Kiêm nhiệm tự động gán đầu việc; (3) Quản lý Tổ, Danh mục 17 Vị trí việc làm &amp; Nạp danh sách CBGVNV từ vnEdu; (4) Sao lưu &amp; Phục hồi mốc Quý/Năm (.JSON); (5) Cấp lại mật khẩu, cấu hình URL Google Apps Script &amp; ID thư mục gốc Google Drive.</p>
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
          <td class="center" style="width:33%"><b>VIÊN CHỨC</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(q.approvals?.step1, resolveSignerStaff(q.approvals?.step1, staffObj), false)}<b>${staffObj.name}</b></td>
          <td class="center" style="width:33%"><b>NGƯỜI ĐÁNH GIÁ</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(q.approvals?.step2, resolveSignerStaff(q.approvals?.step2, getDirectEvaluatorForStaff(staffObj)), false)}<b>${getDirectEvaluatorForStaff(staffObj)?.name || ''}</b></td>
          <td class="center" style="width:34%"><i>Nam Trực, ngày ..... tháng ..... năm 20....</i><br/><b>HIỆU TRƯỞNG (phê duyệt)</b><br/><i>(Ký, ghi rõ họ tên)</i><br/>${formatElectronicStamp(q.approvals?.step4, resolveSignerStaff(q.approvals?.step4, principalUser), false)}<b>Đào Văn Duẩn</b></td>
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
                <div className="mt-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {selectedLoginPreview.subject && selectedLoginPreview.subject !== 'Không' && (
                      <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-900 font-bold text-[11px]">
                        Môn: {selectedLoginPreview.subject}
                      </span>
                    )}
                    {selectedLoginPreview.homeroom && (
                      <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-950 font-bold text-[11px]">
                        GVCN: {selectedLoginPreview.homeroom} (4t)
                      </span>
                    )}
                    {selectedLoginPreview.totalPeriods > 0 && (
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 font-extrabold text-[11px]">
                        Tổng quy đổi: {selectedLoginPreview.totalPeriods} tiết/tuần
                      </span>
                    )}
                  </div>
                  {selectedLoginPreview.teachingClasses && selectedLoginPreview.teachingClasses !== 'Không' && (
                    <div>
                      <b>Lớp giảng dạy:</b> <span className="text-blue-950 font-semibold">{selectedLoginPreview.teachingClasses}</span>
                    </div>
                  )}
                  <div>
                    <b>Chi tiết phân công &amp; quy tiết:</b> {selectedLoginPreview.teachingLoad}
                  </div>
                  <div>
                    <b>Kiêm nhiệm &amp; Giảm trừ:</b> {selectedLoginPreview.specialTask || 'Không'}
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
  const isTargetPrincipal = Boolean(targetStaff?.isPrincipal || targetStaff?.id === 101);
  const hasReceivedTask =
    isTargetPrincipal || Boolean(quarterObj.approvals?.receiveSigned);
  const canEditSelf =
    !isQuarterLocked &&
    hasReceivedTask &&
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
      showToast('Kỳ đánh giá đã được Hiệu trưởng khóa sổ (Giai đoạn 4), không thể thay đổi.', 'error');
      return;
    }

    if (stepKey === 'step1' && !quarterObj.approvals?.step1 && !isAdmin) {
      if (!hasReceivedTask) {
        showToast(
          'Vui lòng bấm "✓ Ký nhận" ở mục Giao & Nhận nhiệm vụ (BM 02) phía trên trước khi ký nộp Tự chấm (Giai đoạn 1).',
          'error'
        );
        return;
      }
    }

    if (stepKey === 'step2' && !quarterObj.approvals?.step2 && !isAdmin) {
      if (!quarterObj.approvals?.step1) {
        showToast(
          'Viên chức chưa ký nộp Tự chấm (Giai đoạn 1). Vui lòng chờ viên chức hoàn tất Giai đoạn 1 trước khi ký chấm điểm.',
          'error'
        );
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

    const currentVal = quarterObj.approvals?.[stepKey];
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

      <main className="max-w-7xl mx-auto px-4 pt-6 space-y-6">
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
                    BM 03 (.xls công thức)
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
                    : `👉 Đang ở Giai đoạn 4 (Hiệu trưởng khóa sổ): Hiệu trưởng Đào Văn Duẩn duyệt kết quả cuối quý và bấm "✓ Duyệt & Khóa sổ".`;

                const stageItems = [
                  {
                    key: 'step1',
                    num: 1,
                    title: 'Viên chức tự chấm',
                    actorLabel: targetStaff.name,
                    roleStaff: targetStaff,
                    actionBtnLabel: '✓ Ký nộp Tự chấm',
                    canAct:
                      !isQuarterLocked &&
                      (currentUser.id === 'ADMIN' || currentUser.id === targetStaff.id),
                    prereqReady: hasReceivedTask || currentUser.id === 'ADMIN',
                    waitingHint: hasReceivedTask ? 'Đang chờ tự chấm & ký nộp' : 'Chờ ký nhận BM 02 trước',
                    tooltipWho: `${targetStaff.name} (${targetStaff.role})`,
                    tooltipTodo:
                      '1) Đã ký nhận việc BM 02 phía trên. 2) Đính kèm tệp/link minh chứng tại từng đầu việc. 3) Điền tỷ lệ Tự chấm SL%, CL%, TĐ% ở bảng dưới rồi bấm nút này để chốt nộp.',
                    tooltipEffect:
                      'Ghi dấu thời gian nộp & tự động chèn ảnh chữ ký của viên chức vào cột "Viên chức" trên Biểu mẫu 03.',
                  },
                  {
                    key: 'step2',
                    num: 2,
                    title: 'Cấp trực tiếp chấm',
                    actorLabel: evaluatorObj?.name || 'Cấp quản lý trực tiếp',
                    roleStaff: evaluatorObj,
                    actionBtnLabel: '✓ Ký chấm điểm',
                    canAct:
                      !isQuarterLocked &&
                      (currentUser.id === 'ADMIN' || canDirectEvaluate(currentUser, targetStaff)),
                    prereqReady: Boolean(ap1) || currentUser.id === 'ADMIN',
                    waitingHint: ap1 ? 'Đã nộp B1 — chờ chấm điểm' : 'Chờ Giai đoạn 1 hoàn tất',
                    tooltipWho: evaluatorObj
                      ? `${evaluatorObj.name} (${evaluatorObj.role})`
                      : 'Cấp trên trực tiếp quản lý',
                    tooltipTodo:
                      '1) Mở kiểm tra minh chứng viên chức đã nộp. 2) Điền cột xanh lá "Người đánh giá chấm (SL/CL/TĐ)" ở bảng dưới. 3) Bấm nút này để ký xác nhận kết quả chấm.',
                    tooltipEffect:
                      'Chốt điểm đánh giá quý & tự động chèn ảnh chữ ký của Người đánh giá vào Biểu mẫu 03, Biên bản họp Tổ.',
                  },
                  {
                    key: 'step3',
                    num: 3,
                    title: 'Lãnh đạo thẩm định',
                    actorLabel: reviewerObj?.name || 'Phó Hiệu trưởng phụ trách',
                    roleStaff: reviewerObj,
                    actionBtnLabel: '✓ Ký Thẩm định',
                    canAct:
                      !isQuarterLocked &&
                      (currentUser.id === 'ADMIN' || canApproveStep3(currentUser, targetStaff)),
                    prereqReady: (Boolean(ap1) && Boolean(ap2)) || currentUser.id === 'ADMIN',
                    waitingHint: ap1 && ap2 ? 'Sẵn sàng thẩm định' : 'Chờ xong Giai đoạn 1 & 2',
                    tooltipWho: reviewerObj
                      ? `${reviewerObj.name} (${reviewerObj.role})`
                      : 'Lãnh đạo BGH phụ trách Tổ',
                    tooltipTodo:
                      'Khi viên chức đã tự chấm (GĐ 1) và Tổ trưởng đã chấm xong (GĐ 2), Lãnh đạo phụ trách Tổ kiểm tra tính khách quan, minh chứng và bấm ký thẩm định (hoặc thẩm định 1 lần cả Tổ).',
                    tooltipEffect:
                      'Xác nhận hồ sơ đủ điều kiện trình Hiệu trưởng phê duyệt & chèn chữ ký thẩm định vào Bảng tổng hợp Quý của Tổ.',
                  },
                  {
                    key: 'step4',
                    num: 4,
                    title: 'Hiệu trưởng khóa sổ',
                    actorLabel: principalUser?.name || 'Đào Văn Duẩn',
                    roleStaff: principalUser,
                    actionBtnLabel: '✓ Duyệt & Khóa sổ',
                    canAct: currentUser.id === 'ADMIN' || currentUser.id === 101,
                    prereqReady: Boolean(ap2) || currentUser.id === 'ADMIN' || currentUser.id === 101,
                    waitingHint: ap3 ? 'Sẵn sàng duyệt khóa sổ' : 'Chờ thẩm định Giai đoạn 3',
                    tooltipWho: `${principalUser?.name || 'Đào Văn Duẩn'} (Hiệu trưởng)`,
                    tooltipTodo:
                      'Cuối quý, sau khi các tổ hoàn tất chấm điểm và Lãnh đạo phụ trách đã thẩm định, Hiệu trưởng bấm duyệt để chốt và khóa sổ điểm KPI Quý.',
                    tooltipEffect:
                      'Khóa bảo vệ dữ liệu điểm của Quý (không thể sửa nhầm) & tự động chèn chữ ký Hiệu trưởng phê duyệt vào Biểu mẫu 03.',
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
                                <div className="text-[10.5px] italic text-slate-500 pt-0.5">
                                  {stItem.waitingHint}
                                </div>
                              )}
                            </div>

                            <div className="pt-1">
                              {info ? (
                                stItem.canAct ? (
                                  <button
                                    type="button"
                                    onClick={() => handleToggleApproval(stItem.key)}
                                    className="w-full py-1.5 px-2.5 rounded-lg bg-white hover:bg-red-50 border border-emerald-400 hover:border-red-300 text-emerald-800 hover:text-red-700 text-[11px] font-bold transition"
                                  >
                                    Mở lại giai đoạn này
                                  </button>
                                ) : (
                                  <div className="w-full py-1.5 px-2.5 rounded-lg bg-emerald-100/80 text-emerald-900 text-center text-[10.5px] font-bold">
                                    ✓ Đã ký xác nhận
                                  </div>
                                )
                              ) : stItem.canAct ? (
                                <button
                                  type="button"
                                  onClick={() => handleToggleApproval(stItem.key)}
                                  className={`w-full py-1.5 px-2.5 rounded-lg text-[11px] font-bold transition ${
                                    isCurrent && stItem.prereqReady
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
                      <th rowSpan={2} className="p-2 border border-slate-700 min-w-[170px]">
                        Minh chứng trực tuyến
                      </th>
                      <th colSpan={3} className="p-1.5 text-center border border-slate-700 bg-blue-900">
                        Viên chức tự chấm (%)
                      </th>
                      <th colSpan={3} className="p-1.5 text-center border border-slate-700 bg-emerald-900">
                        Người đánh giá chấm (%)
                      </th>
                      <th rowSpan={2} className="p-2 text-center border border-slate-700 w-24">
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
                      const hasEvidence =
                        Boolean(t.evidenceNote?.trim()) ||
                        (Array.isArray(t.evidenceFiles) && t.evidenceFiles.length > 0);
                      return (
                        <tr key={t.id} className="hover:bg-slate-50">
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
                          <td className="p-2 border-r border-slate-200">
                            <button
                              type="button"
                              onClick={() => setEvidenceModal({ taskId: t.id })}
                              className={`w-full px-2 py-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 border transition ${
                                hasEvidence
                                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                                  : 'bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100'
                              }`}
                            >
                              <FolderOpen className="w-3.5 h-3.5 shrink-0" />
                              {hasEvidence
                                ? `Đã nộp (${(t.evidenceFiles || []).length} tệp)`
                                : 'Nộp minh chứng'}
                            </button>
                            {t.evidenceNote && (
                              <div className="text-[10px] text-slate-500 mt-1 line-clamp-1" title={t.evidenceNote}>
                                {t.evidenceNote}
                              </div>
                            )}
                          </td>

                          {/* 3 ô Tự chấm */}
                          {['selfSL', 'selfCL', 'selfTD'].map((fKey) => (
                            <td key={fKey} className="p-1 text-center bg-blue-50/40 border-r border-slate-200">
                              <input
                                type="number"
                                min="0"
                                max="100"
                                disabled={!canEditSelf}
                                value={t[fKey] || ''}
                                placeholder="0"
                                onChange={(e) => handleUpdateTaskScore(t.id, fKey, e.target.value)}
                                className="w-12 p-1 text-center rounded border border-blue-200 bg-white font-bold text-blue-950 disabled:bg-slate-100 disabled:text-slate-500"
                              />
                            </td>
                          ))}

                          {/* 3 ô Người đánh giá chấm */}
                          {['evalSL', 'evalCL', 'evalTD'].map((fKey) => (
                            <td key={fKey} className="p-1 text-center bg-emerald-50/40 border-r border-slate-200">
                              <input
                                type="number"
                                min="0"
                                max="100"
                                disabled={!canEditEval}
                                value={t[fKey] || ''}
                                placeholder="0"
                                onChange={(e) => handleUpdateTaskScore(t.id, fKey, e.target.value)}
                                className="w-12 p-1 text-center rounded border border-emerald-200 bg-white font-bold text-emerald-950 disabled:bg-slate-100 disabled:text-slate-500"
                              />
                            </td>
                          ))}

                          <td className="p-2 text-right font-mono text-[11px]">
                            <div className="text-blue-800 font-bold">TC: {fmtVN(selfCalc.pts)}đ</div>
                            <div className="text-emerald-800 font-extrabold">ĐG: {fmtVN(evalCalc.pts)}đ</div>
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
                    onClick={() => handleExplicitSave(`KPI ${selectedQuarter} - ${targetStaff.name}`, false)}
                    className="px-4 py-2 rounded-xl bg-blue-800 hover:bg-blue-900 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                  >
                    <Save className="w-4 h-4" />
                    Lưu dữ liệu Quý
                  </button>
                  <button
                    type="button"
                    onClick={() => handleExplicitSave(`KPI ${selectedQuarter} - ${targetStaff.name}`, true)}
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
                      const canSelfG = currentUser.id === 'ADMIN' || currentUser.id === targetStaff.id;
                      const canEvalG = currentUser.id === 'ADMIN' || canDirectEvaluate(currentUser, targetStaff);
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
                  {(currentUser.id === 'ADMIN' || currentUser.id === targetStaff.id) && (
                    <button
                      type="button"
                      onClick={() => handleToggleAnnualSign('selfSigned')}
                      className="px-3 py-1.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold"
                    >
                      {targetStaff.annualApprovals?.selfSigned ? 'Mở lại chữ ký VC' : '✓ Viên chức ký nộp Năm'}
                    </button>
                  )}
                  {(currentUser.id === 'ADMIN' || canDirectEvaluate(currentUser, targetStaff)) && (
                    <button
                      type="button"
                      onClick={() => handleToggleAnnualSign('evalSigned')}
                      className="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold"
                    >
                      {targetStaff.annualApprovals?.evalSigned ? 'Mở lại chữ ký ĐG' : '✓ Người ĐG ký Năm'}
                    </button>
                  )}
                  {(currentUser.id === 'ADMIN' || currentUser.id === 101) && (
                    <button
                      type="button"
                      onClick={() => handleToggleAnnualSign('principalSigned')}
                      className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold"
                    >
                      {targetStaff.annualApprovals?.principalSigned ? 'Mở lại chữ ký HT' : '✓ HT ký xếp loại BM 01'}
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
        {/* PHÂN HỆ 5: TRUNG TÂM XUẤT BIỂU MẪU WORD (.DOC) & EXCEL (.XLS)      */}
        {/* ================================================================== */}
        {activeTab === 'exports' && targetStaff && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-5">
              <div className="border-b border-slate-200 pb-3">
                <h2 className="text-base font-extrabold text-slate-900 uppercase">
                  5. TRUNG TÂM XUẤT BIỂU MẪU HÀNH CHÍNH WORD (.DOC) &amp; BẢNG TÍNH EXCEL (.XLS)
                </h2>
                <p className="text-xs text-slate-500">
                  Xuất đúng chuẩn Phụ lục 5 &amp; Phụ lục 6 {schoolConfig.regulationRef} — Năm học {activeYear}
                </p>
              </div>

              {/* Khối A: Biểu mẫu cá nhân */}
              <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200 space-y-3">
                <div className="text-xs font-extrabold text-blue-950 uppercase">
                  A. Biểu mẫu Cá nhân (Đang chọn: {targetStaff.name} — Kỳ {selectedQuarter})
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                  <button
                    type="button"
                    onClick={() => exportBM02Word(targetStaff, selectedQuarter)}
                    className="p-3 rounded-xl bg-white hover:bg-blue-100 border border-blue-300 text-left text-xs font-bold flex items-center gap-2"
                  >
                    <Download className="w-4 h-4 text-blue-700 shrink-0" />
                    <div>
                      <div>Biểu mẫu 02 (.doc)</div>
                      <div className="text-[10px] font-normal text-slate-500">Phiếu giao nhiệm vụ quý</div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => exportBM03Word(targetStaff, selectedQuarter)}
                    className="p-3 rounded-xl bg-white hover:bg-blue-100 border border-blue-300 text-left text-xs font-bold flex items-center gap-2"
                  >
                    <Download className="w-4 h-4 text-blue-700 shrink-0" />
                    <div>
                      <div>Biểu mẫu 03 (.doc)</div>
                      <div className="text-[10px] font-normal text-slate-500">Bảng tính điểm KPI quý</div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => exportBM03Excel(targetStaff, selectedQuarter)}
                    className="p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-left text-xs font-bold flex items-center gap-2"
                  >
                    <FileSpreadsheet className="w-4 h-4 text-emerald-700 shrink-0" />
                    <div>
                      <div>Biểu mẫu 03 (.xls)</div>
                      <div className="text-[10px] font-normal text-emerald-700">Excel có sẵn công thức</div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => exportBM01Word(targetStaff)}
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
                    onClick={() => exportBM07Word(targetStaff)}
                    className="p-3 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-left text-xs font-bold flex items-center gap-2"
                  >
                    <Download className="w-4 h-4 text-indigo-700 shrink-0" />
                    <div>
                      <div>Biểu mẫu 07 (.doc)</div>
                      <div className="text-[10px] font-normal text-slate-500">Bảng chấm Tiêu chí chung 30đ</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Khối B: Biểu mẫu Tổ */}
              {canExportOrgForms(selectedOrgId) && (
                <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-200 space-y-3">
                  <div className="text-xs font-extrabold text-indigo-950 uppercase">
                    B. Biểu mẫu Tập thể Tổ ({activeDepartments.find((d) => d.id === selectedOrgId)?.name})
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    <button
                      type="button"
                      onClick={() => exportQuarterlyOrgSummaryWord(selectedOrgId, selectedQuarter)}
                      className="p-3 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-left text-xs font-bold"
                    >
                      Tổng hợp KPI Quý (.doc)
                    </button>
                    <button
                      type="button"
                      onClick={() => exportQuarterlyOrgSummaryExcel(selectedOrgId, selectedQuarter)}
                      className="p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-left text-xs font-bold text-emerald-900"
                    >
                      Tổng hợp KPI Quý (.xls)
                    </button>
                    <button
                      type="button"
                      onClick={() => exportQuarterlyOrgMinutesWord(selectedOrgId, selectedQuarter)}
                      className="p-3 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-left text-xs font-bold"
                    >
                      Biên bản họp Quý (.doc)
                    </button>
                    <button
                      type="button"
                      onClick={() => exportBM04Word(selectedOrgId)}
                      className="p-3 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-left text-xs font-bold"
                    >
                      Biểu mẫu 04 Năm (.doc)
                    </button>
                    <button
                      type="button"
                      onClick={() => exportBM04Excel(selectedOrgId)}
                      className="p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-left text-xs font-bold text-emerald-900"
                    >
                      Biểu mẫu 04 Năm (.xls)
                    </button>
                    <button
                      type="button"
                      onClick={() => exportBM05Word(selectedOrgId)}
                      className="p-3 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-left text-xs font-bold"
                    >
                      Biểu mẫu 05 Biên bản năm (.doc)
                    </button>
                    <button
                      type="button"
                      onClick={() => exportTC04Word(selectedOrgId)}
                      className="p-3 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-left text-xs font-bold"
                    >
                      Mẫu TC-04 Minh chứng Tổ (.doc)
                    </button>
                    <button
                      type="button"
                      onClick={() => exportTC06Word(selectedOrgId)}
                      className="p-3 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-left text-xs font-bold"
                    >
                      Mẫu TC-06 Chấm điểm Tổ (.doc)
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
                      Biểu mẫu 06 Toàn Trường (.xls)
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
                      Danh mục 17 Vị trí việc làm (.doc)
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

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
                    { id: 'BACKUP_RESTORE', label: '4. Sao lưu & Phục hồi Quý/Năm', icon: Archive },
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

                {/* MÔ-ĐUN CON 4: SAO LƯU & PHỤC HỒI DỮ LIỆU SAU MỖI QUÝ / NĂM */}
                {adminSetupSubTab === 'BACKUP_RESTORE' && (
                  <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-300 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-xs font-extrabold text-indigo-950 uppercase flex items-center gap-1.5">
                        <Archive className="w-4 h-4 text-indigo-700" />
                        Sao lưu &amp; Phục hồi dữ liệu chốt theo từng Quý (Quý I, Quý II, Quý III) và Tổng kết Năm ({activeYear})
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
                              const nextPw = trimmed.length >= 4 ? trimmed : '';
                              setIsDirty(true);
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
                                        [m.id]: { ...prev.staff[m.id], password: '' },
                                      },
                                    }));
                                    appendLog(currentUser, `Tổ trưởng cấp lại mật khẩu mặc định (123456) cho tổ viên ${m.name}`);
                                    showToast(`Đã cấp lại mật khẩu cho đ/c ${m.name} về mặc định 123456!`);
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
                    accept=".xls,.xlsx,.docx,.doc,.html,.htm,.txt"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      e.target.value = '';
                      if (!f) return;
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
                        try {
                          const base64Data = await new Promise((resolve, reject) => {
                            const reader = new FileReader();
                            reader.onload = () => resolve(String(reader.result || '').split(',')[1] || '');
                            reader.onerror = reject;
                            reader.readAsDataURL(file);
                          });

                          let driveUrl = '';
                          if (isValidCloudUrl(appData.cloudUrl)) {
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
      {/* MODAL 2: NHẬP ĐIỂM TỪ FILE BIỂU MẪU 03 (.DOCX / .XLS / COPY-PASTE)  */}
      {/* ==================================================================== */}
      {bm03ImportModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden">
            <div className="p-4 bg-emerald-900 text-white flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase">
                Nhập điểm KPI {selectedQuarter} từ file Biểu mẫu 03 — {targetStaff.name}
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
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-slate-700">Nguồn cột điểm cần lấy:</span>
                <select
                  value={bm03ImportSource}
                  onChange={(e) => {
                    setBm03ImportSource(e.target.value);
                    if (bm03ParsedRows.length > 0) parseBM03FromRows(bm03ParsedRows, e.target.value);
                  }}
                  className="p-1.5 rounded-lg border border-slate-300 font-bold"
                >
                  <option value="auto">Tự động nhận diện theo quyền người đăng nhập</option>
                  <option value="self">Lấy cột Viên chức tự chấm (SL/CL/TĐ)</option>
                  <option value="eval">Lấy cột Người đánh giá chấm (SL/CL/TĐ)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Cách 1: Chọn tệp Biểu mẫu 03 (.docx, .xls dạng HTML, .txt)
                </label>
                <input
                  type="file"
                  accept=".docx,.doc,.xls,.html,.htm,.txt"
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    e.target.value = '';
                    if (!f) return;
                    setBm03ImportError('');
                    setBm03FileName(f.name);
                    try {
                      const { rows, previewText } = await extractTableRowsFromFile(f);
                      setBm03PasteText(previewText);
                      setBm03ParsedRows(rows);
                      parseBM03FromRows(rows, bm03ImportSource);
                    } catch (err) {
                      setBm03ImportError(err?.message || 'Không đọc được tệp.');
                    }
                  }}
                  className="w-full p-2 rounded-xl border border-slate-300 bg-slate-50"
                />
                {bm03FileName && <div className="text-[11px] text-emerald-700 mt-1">Đã chọn: {bm03FileName}</div>}
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Cách 2: Dán bảng từ Word / Excel (Ctrl+C &rarr; Ctrl+V)
                </label>
                <textarea
                  rows={4}
                  value={bm03PasteText}
                  onChange={(e) => {
                    setBm03PasteText(e.target.value);
                    parseBM03Text(e.target.value, bm03ImportSource);
                  }}
                  placeholder="Dán nội dung bảng Biểu mẫu 03 vào đây..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-mono text-[11px]"
                />
              </div>

              {bm03ImportError && (
                <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 font-bold">
                  {bm03ImportError}
                </div>
              )}

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 max-h-40 overflow-y-auto">
                <div className="font-bold text-slate-800 mb-1">
                  Xem trước đầu việc nhận diện được ({bm03PreviewRows.length}/{quarterObj.tasks.length} đầu việc):
                </div>
                {bm03PreviewRows.map((r) => (
                  <div key={r.taskId} className="text-[11px] py-0.5 border-b border-slate-100 flex justify-between">
                    <span><b>{r.code}</b>: SL {r.sl}% • CL {r.cl}% • TĐ {r.td}%</span>
                    <span className="font-bold text-emerald-800">KPI {fmtVN(r.kpi)}% ({fmtVN(r.pts)}đ)</span>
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
                  ✓ Áp dụng điểm vào bảng ({bm03PreviewRows.length} dòng)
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
                accept=".docx,.doc,.xls,.html,.htm,.txt"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  e.target.value = '';
                  if (!f) return;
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
                accept=".docx,.doc,.xls,.html,.htm,.txt"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  e.target.value = '';
                  if (!f) return;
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
              <div>
                <label className="block font-bold text-slate-700 mb-1">Mật khẩu hiện tại (mặc định: 123456)</label>
                <input
                  type="password"
                  value={pwForm.oldPw}
                  onChange={(e) => setPwForm((p) => ({ ...p, oldPw: e.target.value }))}
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Mật khẩu mới (tối thiểu 4 ký tự)</label>
                <input
                  type="password"
                  value={pwForm.newPw}
                  onChange={(e) => setPwForm((p) => ({ ...p, newPw: e.target.value }))}
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Nhập lại mật khẩu mới</label>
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
                  className="px-4 py-2 rounded-xl bg-slate-100 font-bold"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const curPw = currentUser.password || '123456';
                    if (pwForm.oldPw !== curPw) {
                      showToast('Mật khẩu hiện tại không đúng.', 'error');
                      return;
                    }
                    if (pwForm.newPw.trim().length < 4) {
                      showToast('Mật khẩu mới phải có ít nhất 4 ký tự.', 'error');
                      return;
                    }
                    if (pwForm.newPw !== pwForm.confirmPw) {
                      showToast('Mật khẩu xác nhận không trùng khớp.', 'error');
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
                    showToast('Đã đổi mật khẩu cá nhân thành công!');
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
                accept=".xls,.xlsx,.docx,.html,.txt"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  e.target.value = '';
                  if (!f) return;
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
                accept=".xls,.xlsx,.docx,.html,.txt"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  e.target.value = '';
                  if (!f) return;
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
                accept=".xls,.xlsx,.docx,.html,.txt"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  e.target.value = '';
                  if (!f) return;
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
                placeholder="Hoặc dán bảng 9 cột từ file Bang_PCCM_Kiem_nhiem.xls vào đây..."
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
