import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  ShieldCheck,
  Users,
  ClipboardCheck,
  Award,
  Building2,
  FileText,
  Cloud,
  Download,
  Upload,
  CheckCircle2,
  AlertTriangle,
  Lock,
  Unlock,
  Plus,
  Trash2,
  Search,
  KeyRound,
  LogOut,
  FileSpreadsheet,
  FolderOpen,
  History,
  X,
  RefreshCw,
  Info,
  BookOpen,
} from 'lucide-react';

// ============================================================================
// 1. CẤU HÌNH HỆ THỐNG & ĐƯỜNG DẪN CLOUD CỐ ĐỊNH CỦA TRƯỜNG THPT NAM TRỰC
// ============================================================================
const DEFAULT_CLOUD_API_URL =
  'https://script.google.com/macros/s/AKfycbxfBqD0ki3X19YJO4lzpy8_oYMtxsYijbyYD0Dl6PwQYeBWMsGX64ZAA6ukKkub1MPV/exec';
const STORAGE_KEY = 'thpt_nam_truc_kpi_2026_2027_v16';
const SESSION_USER_KEY = 'thpt_nam_truc_current_user_id_v16';

const round2 = (num) => Math.round((Number(num) + Number.EPSILON) * 100) / 100;

const calcTaskKPI = (sl, cl, td) =>
  round2(Number(sl || 0) * 0.2 + Number(cl || 0) * 0.65 + Number(td || 0) * 0.15);

const calcTaskPoints = (assignedPoints, kpi) =>
  round2((Number(assignedPoints || 0) * Number(kpi || 0)) / 100);

const getQuarterRating = (scoreB) => {
  const s = Number(scoreB || 0);
  if (s >= 63) {
    return {
      code: 'HTXS',
      label: 'Hoàn thành xuất sắc nhiệm vụ',
      badge: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    };
  }
  if (s >= 49) {
    return {
      code: 'HTT',
      label: 'Hoàn thành tốt nhiệm vụ',
      badge: 'bg-blue-100 text-blue-800 border-blue-300',
    };
  }
  if (s >= 35) {
    return {
      code: 'HT',
      label: 'Hoàn thành nhiệm vụ',
      badge: 'bg-amber-100 text-amber-800 border-amber-300',
    };
  }
  return {
    code: 'KHT',
    label: 'Không hoàn thành nhiệm vụ',
    badge: 'bg-rose-100 text-rose-800 border-rose-300',
  };
};

// ============================================================================
// 2. DANH MỤC 07 TỔ CHUYÊN MÔN & TỔ VĂN PHÒNG (QĐ 158/QĐ-THPT NT)
// ============================================================================
const DEPARTMENTS = [
  {
    id: 'TOAN_TIN',
    name: 'Tổ Toán - Tin',
    shortName: 'Toán - Tin',
    type: 'CM',
    headId: 3, // Đỗ Hải Thu
    phtId: 49, // PHT Nguyễn Văn Nam
    phtInCharge: 'PHT Nguyễn Văn Nam',
    hasSupportStaff: false,
  },
  {
    id: 'NGU_VAN',
    name: 'Tổ Ngữ văn',
    shortName: 'Ngữ văn',
    type: 'CM',
    headId: 18, // Trần Thị Thìn
    phtId: 14, // PHT Nguyễn Thị Nhàn
    phtInCharge: 'PHT Nguyễn Thị Nhàn',
    hasSupportStaff: false,
  },
  {
    id: 'TIENG_ANH',
    name: 'Tổ Tiếng Anh',
    shortName: 'Tiếng Anh',
    type: 'CM',
    headId: 27, // Trần Thị Hạnh
    phtId: 14, // PHT Nguyễn Thị Nhàn
    phtInCharge: 'PHT Nguyễn Thị Nhàn',
    hasSupportStaff: false,
  },
  {
    id: 'VAT_LY_CN',
    name: 'Tổ Vật lý - CN',
    shortName: 'Vật lý - CN',
    type: 'CM',
    headId: 36, // Đoàn Văn Doanh
    phtId: 35, // HT Đào Văn Duẩn trực tiếp phụ trách
    phtInCharge: 'HT Đào Văn Duẩn',
    hasSupportStaff: false,
  },
  {
    id: 'HOA_SINH',
    name: 'Tổ Hóa - Sinh',
    shortName: 'Hóa - Sinh',
    type: 'CM',
    headId: 55, // Trần Thị Dừa
    phtId: 49, // PHT Nguyễn Văn Nam
    phtInCharge: 'PHT Nguyễn Văn Nam',
    hasSupportStaff: false,
  },
  {
    id: 'SU_DIA_GDCD_TD',
    name: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN',
    shortName: 'Sử - Địa - KTPL - TD - QPAN',
    type: 'CM',
    headId: 67, // Nguyễn Thị Thu Hương
    phtId: 49, // PHT Nguyễn Văn Nam
    phtInCharge: 'PHT Nguyễn Văn Nam',
    hasSupportStaff: false,
  },
  {
    id: 'VAN_PHONG',
    name: 'Tổ Văn phòng',
    shortName: 'Văn phòng',
    type: 'VP',
    headId: 79, // Lê Thị Thịnh
    phtId: 14, // PHT Nguyễn Thị Nhàn
    phtInCharge: 'PHT Nguyễn Thị Nhàn',
    hasSupportStaff: true, // Gồm cả Thư viện (Vũ Thị Minh Nguyệt) & Thiết bị TN (Bùi Thu Hà)
  },
];

// ============================================================================
// 3. DANH SÁCH ĐẦY ĐỦ 84 CBGVNV TRƯỜNG THPT NAM TRỰC
//    (SẮP XẾP TỪNG TỔ: TỔ TRƯỞNG -> TỔ PHÓ -> THỨ TỰ ABC TÊN GV/NV;
//     THƯ VIỆN & THIẾT BỊ TN THUỘC TỔ VĂN PHÒNG; KHÔNG PHÂN BIỆT BẬC 3/4)
// ============================================================================
const RAW_STAFF_DATA = [
  // --- 1. TỔ TOÁN - TIN (13 NGƯỜI: 01 TTCM, 02 TPCM, 10 GV) ---
  { id: 3, name: 'Đỗ Hải Thu', dept: 'TOAN_TIN', role: 'Tổ trưởng CM (Toán)', code: 'VCQL 03/GD-THPT', group: 1, catalogId: 'VT03', isHead: true, isParty: true, homeroom: '', teachingLoad: 'Toán 11A1, 12A2, 12A8 (12t + TTCM 3t = 15t chuẩn TT 99)', specialTask: 'Tổ trưởng CM Toán - Tin, điều hành chuyên môn tổ, giảng dạy Toán 11A1, 12A2, 12A8' },
  { id: 8, name: 'Bùi Thị Thủy', dept: 'TOAN_TIN', role: 'Phó Tổ trưởng CM (Toán)', code: 'VCQL 04/GD-THPT', group: 1, catalogId: 'VT05', isViceHead: true, isParty: true, homeroom: '10A1', teachingLoad: 'Toán 10A1, 10A4, 11A2 (12t) + GVCN 10A1 (4t) + TPCM (1t) = 17t', specialTask: 'Phó Tổ trưởng CM Toán - Tin (1t), GVCN lớp 10A1 (4t), dạy Toán 10A1, 10A4, 11A2' },
  { id: 10, name: 'Hoàng Quốc Việt', dept: 'TOAN_TIN', role: 'Phó Tổ trưởng CM (Tin học & CNTT)', code: 'VCQL 04/GD-THPT', group: 1, catalogId: 'VT05', isViceHead: true, isParty: true, homeroom: '', teachingLoad: 'Tin 10A1, 11A1, 12A1, 12A2 (8t) + Bồi dưỡng HSG (2t) + TPCM & CNTT = 15t', specialTask: 'Phó TTCM Toán - Tin, Bồi dưỡng HSG Tin học cấp Tỉnh (2t), kiêm nhiệm CNTT & Chuyển đổi số' },
  { id: 12, name: 'Đặng Quang Bốn', dept: 'TOAN_TIN', role: 'GV Tin học kiêm Giáo vụ', code: 'CMNV 01/GD-THPT (Giáo vụ)', group: 2, catalogId: 'VT_GVU', isParty: true, homeroom: '', teachingLoad: 'Tin 10A3, 10A4, 11A3, 12A3, 12A5 (10t) + Giáo vụ (4t) = 14t', specialTask: 'Kiêm nhiệm Giáo vụ toàn Trường (4t: tuyển sinh, chuyển trường, hồ sơ thi, dữ liệu vnEdu) & dạy Tin học (10t)' },
  { id: 1, name: 'Vũ Đức Đoàn', dept: 'TOAN_TIN', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Toán 10A8, 10A9, 11A4, 11A7 (16t)', specialTask: 'Giảng dạy Toán 10A8, 10A9, 11A4, 11A7 và phụ đạo học sinh chưa đạt' },
  { id: 4, name: 'Đoàn Thị Hậu', dept: 'TOAN_TIN', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Toán 11A3, 11A9, 12A4, 12A5 (16t)', specialTask: 'Giảng dạy Toán 11A3, 11A9, 12A4, 12A5 và ôn thi tốt nghiệp THPT K12' },
  { id: 5, name: 'Tô Thị Huệ', dept: 'TOAN_TIN', role: 'Giáo viên Toán (GVCN 12A2)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A2', teachingLoad: 'Toán 10A2, 12A2, 12A8 (12t + GVCN 12A2 4t = 16t)', specialTask: 'GVCN lớp 12A2 (4t), giảng dạy Toán 10A2, 12A2, 12A8 và ôn thi TN K12' },
  { id: 6, name: 'Trần Thị Minh Ngọc', dept: 'TOAN_TIN', role: 'Giáo viên Toán (Bồi dưỡng HSG)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Toán 11A10, 12A1, 12A3 (12t) + Bồi dưỡng HSG (2t) = 14t', specialTask: 'Bồi dưỡng Đội tuyển HSG Toán cấp Tỉnh (2t), giảng dạy Toán 11A10, 12A1, 12A3' },
  { id: 11, name: 'Nguyễn Thị Ngọc', dept: 'TOAN_TIN', role: 'Giáo viên Tin học (CLB & CNTT)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT_CNTT', isParty: false, homeroom: '', teachingLoad: 'Tin 10A5, 10A11, 11A11, 12A10 (8t) + CLB (1t) + Hồ sơ (0.5t) + HĐTN (3t) + Con nhỏ (3t) = 15.5t', specialTask: 'Kiêm nhiệm CNTT, phụ trách CLB Tin học (1t), Hồ sơ chuyên môn (0.5t), dạy HĐTN 1 lớp (3t)' },
  { id: 7, name: 'Cao Thị Thắm', dept: 'TOAN_TIN', role: 'Giáo viên Toán (Hồ sơ CM)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT_GVU', isParty: false, homeroom: '', teachingLoad: 'Toán 11A1, 11A6, 12A6, 12A11 (15t) + Rà soát Hồ sơ CM (0.5t) = 15.5t', specialTask: 'Rà soát Hồ sơ chuyên môn tổ (0.5t), giảng dạy Toán 11A1, 11A6, 12A6, 12A11' },
  { id: 13, name: 'Nguyễn Thị Thanh', dept: 'TOAN_TIN', role: 'Giáo viên Tin học (CNTT)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT_CNTT', isParty: true, homeroom: '', teachingLoad: 'Tin 10A2, 10A6, 11A4, 12A7, 12A11 (10t) + HĐTN 2 lớp (6t) + GDĐP 6 lớp (1t) = 17t', specialTask: 'Kiêm nhiệm CNTT & CĐS, giảng dạy Tin học (10t), HĐTN-HN 2 lớp (6t), GDĐP 6 lớp (1t)' },
  { id: 2, name: 'Trần Thanh Tùng', dept: 'TOAN_TIN', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Toán 10A3, 10A5, 10A7, 12A9 (16t)', specialTask: 'Giảng dạy Toán 10A3, 10A5, 10A7, 12A9 và ôn thi tốt nghiệp THPT K12' },
  { id: 9, name: 'Đàm Thuý Vinh', dept: 'TOAN_TIN', role: 'Giáo viên Tin học (STEM & CNTT)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A10', teachingLoad: 'Tin 10A10, 11A2, 12A4, 12A6 (8t) + GVCN 10A10 (4t) + HĐTN (3t) + GDĐP (1t) = 16t', specialTask: 'GVCN 10A10; Hướng dẫn Dự án STEM cấp Tỉnh QĐ 238 (Web quản lý nề nếp AI); ứng dụng CNTT/AI' },

  // --- 2. TỔ NGỮ VĂN (12 NGƯỜI: 01 TTCM, 01 PHT, 10 GV) ---
  { id: 18, name: 'Trần Thị Thìn', dept: 'NGU_VAN', role: 'Tổ trưởng CM (Ngữ văn)', code: 'VCQL 03/GD-THPT', group: 1, catalogId: 'VT03', isHead: true, isParty: true, homeroom: '12A6', teachingLoad: 'Ngữ văn 11A7, 12A2, 12A6 (9t) + TTCM (3t) + GVCN 12A6 (4t) + KHKT (2t) + GDĐP (0.2t) = 18.2t', specialTask: 'Tổ trưởng CM Ngữ văn (3t), GVCN 12A6 (4t); Hướng dẫn Dự án KHKT cấp Tỉnh QĐ 238 (Lạm dụng chatbot AI - 2t)' },
  { id: 15, name: 'Mai Thu Đông', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Ngữ văn 11A5, 11A8, 11A9 (9t) + HĐTN-HN 10A4, 10A5 (6t) = 15t', specialTask: 'Giảng dạy Ngữ văn (9t) và HĐTN-HN 2 lớp 10A4, 10A5 (6t)' },
  { id: 25, name: 'Vũ Thị Hiền', dept: 'NGU_VAN', role: 'GV Ngữ văn kiêm Tư vấn học sinh', code: 'CMNV 01/GD-THPT (Tư vấn HS)', group: 2, catalogId: 'VT_TVHS', isParty: false, homeroom: '10A11', teachingLoad: 'Ngữ văn 10A11, 12A3, 12A9 (10t) + GVCN 10A11 (4t) + Tư vấn học sinh (2t) + GDĐP (0.5t) = 16.5t', specialTask: 'Kiêm nhiệm Tư vấn học sinh toàn Trường (2t), GVCN lớp 10A11 (4t), GDĐP 2 lớp (0.5t)' },
  { id: 24, name: 'Nguyễn Thị Hoa', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn (GVCN 11A10)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A10', teachingLoad: 'Ngữ văn 11A2, 11A10, 12A4 (9t) + GVCN 11A10 (4t) + HĐTN 10A2 (3t) + HSCM (0.5t) = 16.5t', specialTask: 'GVCN lớp 11A10 (4t), HĐTN lớp 10A2 (3t), Hồ sơ chuyên môn (0.5t)' },
  { id: 19, name: 'Vũ Thị Hoài', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn (GVCN 10A9)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A9', teachingLoad: 'Ngữ văn 10A9, 12A8, 12A10 (10t) + GVCN 10A9 (4t) + GDĐP 6 lớp (1.5t) = 15.5t', specialTask: 'GVCN lớp 10A9 (4t), giảng dạy Ngữ văn (10t) và GDĐP 6 lớp (1.5t)' },
  { id: 21, name: 'Lê Kiêm Huyền', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn (GVCN 11A11)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '11A11', teachingLoad: 'Ngữ văn 11A4, 11A6, 11A11 (10t) + GVCN 11A11 (4t) + HSTS (1t) + GDĐP 3 lớp (0.8t) = 15.8t', specialTask: 'GVCN lớp 11A11 (4t), Hồ sơ tuyển sinh (1t), GDĐP 3 lớp (0.8t)' },
  { id: 23, name: 'Trần Thị Khánh Linh', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn (GVCN 11A3)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '11A3', teachingLoad: 'Ngữ văn 10A2, 10A10, 11A3 (9t) + GVCN 11A3 (4t) + GDĐP 6 lớp (1.5t) = 14.5t', specialTask: 'GVCN lớp 11A3 (4t), giảng dạy Ngữ văn (9t) và GDĐP 6 lớp (1.5t)' },
  { id: 14, name: 'Nguyễn Thị Nhàn', dept: 'NGU_VAN', role: 'Phó Hiệu trưởng (CSVC, HS, HĐGD & Văn thư)', code: 'VCQL 02/GD-THPT', group: 1, catalogId: 'VT02_CS', isVicePrincipal: true, isParty: true, homeroom: '', teachingLoad: 'HĐTN-HN Khối 11 (01 lớp, 3t) + Tư vấn tâm lý (2t) + Quản lý (13t) = 18t', specialTask: 'Phó Hiệu trưởng phụ trách CSVC, Thư viện, đạo đức HS, HĐTN-HN, Tư vấn tâm lý & Văn thư - Lưu trữ; phụ trách Tổ Văn, Anh, VP' },
  { id: 16, name: 'Trần Thị Xuân Nhiệm', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn (GVCN 12A7)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A7', teachingLoad: 'Ngữ văn 10A1, 10A8, 12A7 (9t) + GVCN 12A7 (4t) + CLB (1t) + GDĐP 7 lớp (1.8t) = 15.8t', specialTask: 'GVCN lớp 12A7 (4t), Chủ nhiệm CLB Văn học (1t), dạy GDĐP 7 lớp (1.8t)' },
  { id: 22, name: 'Lương Thị Phương', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn (Hồ sơ CM & TS)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT_GVU', isParty: true, homeroom: '', teachingLoad: 'Ngữ văn 10A3, 10A5, 11A1 (9t) + HĐTN 10A1, 10A3 (6t) + HSTS (1t) + HSCM (0.5t) = 16.5t', specialTask: 'Hồ sơ tuyển sinh (1t), Hồ sơ chuyên môn tổ (0.5t), dạy HĐTN 10A1, 10A3 (6t)' },
  { id: 17, name: 'Lê Thị Ánh Tuyết', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn (GVCN 10A7)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A7', teachingLoad: 'Ngữ văn 10A4, 10A7, 12A5 (9t) + GVCN 10A7 (4t) + GDĐP 8 lớp (2t) = 15t', specialTask: 'GVCN lớp 10A7 (4t), giảng dạy Ngữ văn (9t) và GDĐP 8 lớp (2t)' },
  { id: 20, name: 'Nguyễn Thị Vân', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn (Bồi dưỡng HSG)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A11', teachingLoad: 'Ngữ văn 10A6, 12A1, 12A11 (10t) + GVCN 12A11 (4t) + Bồi dưỡng HSG (2t) = 16t', specialTask: 'GVCN lớp 12A11 (4t), Bồi dưỡng Đội tuyển HSG Ngữ văn cấp Tỉnh (2t)' },

  // --- 3. TỔ TIẾNG ANH (8 NGƯỜI: 01 TTCM, 07 GV) ---
  { id: 27, name: 'Trần Thị Hạnh', dept: 'TIENG_ANH', role: 'Tổ trưởng CM (Tiếng Anh)', code: 'VCQL 03/GD-THPT', group: 1, catalogId: 'VT03', isHead: true, isParty: true, homeroom: '', teachingLoad: 'Tiếng Anh 10A3, 10A10, 12A6, 12A11 (12t) + TTCM (3t) + Đội tuyển HSG (2t) = 17t', specialTask: 'Tổ trưởng CM Tiếng Anh (3t), Bồi dưỡng Đội tuyển HSG Tiếng Anh cấp Tỉnh (2t)' },
  { id: 30, name: 'Nguyễn Ngọc Hà', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh (Đội tuyển IELTS)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '', teachingLoad: 'Tiếng Anh 12A3, 12A7, 12A8 & HĐTN 12A9 (12t) + Đội tuyển IELTS (1t) = 13t', specialTask: 'Bồi dưỡng Đội tuyển IELTS cấp Tỉnh (1t), dạy Tiếng Anh 12 & HĐTN 12A9' },
  { id: 32, name: 'Trần Thị Hải Ly', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh (Hồ sơ CM & TS)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT_GVU', isParty: true, homeroom: '', teachingLoad: 'Tiếng Anh 11A3, 11A9, 12A1, 12A3 (12t) + Hồ sơ CM & Tuyển sinh (1t) = 13t', specialTask: 'Phụ trách Hồ sơ chuyên môn tổ & Tuyển sinh (1t), giảng dạy Tiếng Anh (12t)' },
  { id: 28, name: 'Trần Thanh Mai', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh (Đội tuyển IELTS)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Tiếng Anh 10A4, 10A6, 11A4, 11A7, 11A8 (15t) + Đội tuyển IELTS (1t) = 16t', specialTask: 'Bồi dưỡng Đội tuyển IELTS cấp Tỉnh (1t), giảng dạy Tiếng Anh (15t)' },
  { id: 33, name: 'Trần Thị Nhung', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh (GVCN 11A6)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '11A6', teachingLoad: 'Tiếng Anh 11A1, 11A6, 12A7, 12A9 (12t) + GVCN 11A6 (4t) = 16t', specialTask: 'GVCN lớp 11A6 (4t), giảng dạy Tiếng Anh 11A1, 11A6, 12A7, 12A9 (12t)' },
  { id: 29, name: 'Nguyễn Thị Mai Thu', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Tiếng Anh 10A1, 10A9, 10A11, 12A4, 12A5, 12A10 (18t chuẩn TT 99)', specialTask: 'Giảng dạy Tiếng Anh 6 lớp khối 10 và 12 (18t), ôn thi tốt nghiệp THPT' },
  { id: 34, name: 'Nguyễn Thị Thư', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '', teachingLoad: 'Tiếng Anh 10A2, 10A8, 11A2, 11A5, 11A10, 11A11 (18t chuẩn TT 99)', specialTask: 'Giảng dạy Tiếng Anh 6 lớp khối 10 và 11 (18t)' },
  { id: 31, name: 'Vũ Thị Thuý', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh (GVCN 12A8)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A8', teachingLoad: 'Tiếng Anh 10A5, 10A7, 12A2, 12A8 (12t) + GVCN 12A8 (4t) = 16t', specialTask: 'GVCN lớp 12A8 (4t), giảng dạy Tiếng Anh 10A5, 10A7, 12A2, 12A8 (12t)' },

  // --- 4. TỔ VẬT LÝ - CN (13 NGƯỜI: 01 TTCM, 01 HT, 11 GV) ---
  { id: 36, name: 'Đoàn Văn Doanh', dept: 'VAT_LY_CN', role: 'Tổ trưởng CM (Vật lý)', code: 'VCQL 03/GD-THPT', group: 1, catalogId: 'VT03', isHead: true, isParty: true, homeroom: '10A6', teachingLoad: 'Vật lý 10A6, 11A2, 12A2 + TTCM (3t) + GVCN 10A6 (4t)', specialTask: 'Tổ trưởng CM Vật lý - CN (3t), GVCN lớp 10A6 (4t), phụ trách CLB Khoa học' },
  { id: 41, name: 'Nguyễn Thị Bích', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý (GVCN 11A4 & HSCM)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A4', teachingLoad: 'Vật lý 10A4, 10A9, 11A4 (9t) + GVCN 11A4 (4t) + Hồ sơ CM & TS (1.5t) + CLB (1t) = 15.5t', specialTask: 'GVCN lớp 11A4 (4t), Hồ sơ chuyên môn & Tuyển sinh (1.5t), Chủ nhiệm CLB (1t)' },
  { id: 35, name: 'Đào Văn Duẩn', dept: 'VAT_LY_CN', role: 'Hiệu trưởng Trường THPT', code: 'VCQL 01/GD-THPT', group: 1, catalogId: 'VT01', isPrincipal: true, isParty: true, homeroom: '', teachingLoad: 'HĐTN-HN 01 lớp Khối 11 (3t/tuần) + Quản trị (15t/tuần) = 18t', specialTask: 'Hiệu trưởng Trường THPT Nam Trực, lãnh đạo toàn diện 33 lớp (1.448 HS), trực tiếp phụ trách Tổ Vật lý - CN' },
  { id: 40, name: 'Vũ Hữu Ích', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý (GVCN 12A5 & HSCM)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A5', teachingLoad: 'Vật lý 11A2, 12A5, 12A7 (8t) + GVCN 12A5 (4t) + Hồ sơ CM & TS (1.5t) + HĐTN (3t) = 16.5t', specialTask: 'GVCN lớp 12A5 (4t), Hồ sơ chuyên môn & Tuyển sinh (1.5t), HĐTN 1 lớp (3t)' },
  { id: 43, name: 'Đoàn Thị Mơ', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Vật lý 10A7, 10A10, 11A10, 11A11 (10t) + HĐTN 2 lớp (6t) + GDĐP 3 lớp (0.5t) = 16.5t', specialTask: 'Giảng dạy Vật lý (10t), HĐTN-HN 2 lớp (6t) và GDĐP 3 lớp (0.5t)' },
  { id: 38, name: 'Trần Thị Ngân', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý (GVCN 11A9)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A9', teachingLoad: 'Vật lý 10A2, 11A7, 11A9 (9t) + GVCN 11A9 (4t) + HĐTN 1 lớp (3t) + GDĐP (0.2t) = 16.2t', specialTask: 'GVCN lớp 11A9 (4t), giảng dạy Vật lý (9t), HĐTN (3t) & GDĐP (0.2t)' },
  { id: 37, name: 'Vũ Thị Minh Ngọc', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý (GVCN 10A5)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A5', teachingLoad: 'Vật lý 10A5, 11A5, 11A8 (9t) + GVCN 10A5 (4t) + HĐTN 11 (3t) + GDĐP (0.2t) = 16.2t', specialTask: 'GVCN lớp 10A5 (4t), giảng dạy Vật lý (9t), HĐTN 11 (3t) & GDĐP (0.2t)' },
  { id: 46, name: 'Đoàn Văn Ngư', dept: 'VAT_LY_CN', role: 'GV Công nghệ kiêm Bí thư Đoàn trường', code: 'CMNV 01/GD-THPT (Bí thư Đoàn)', group: 2, catalogId: 'VT_BT', isParty: true, homeroom: '', teachingLoad: 'Công nghệ KTCN + Bí thư Đoàn TNCS Hồ Chí Minh Trường THPT Nam Trực (16t)', specialTask: 'Chủ trì toàn diện công tác Đoàn & phong trào thanh niên, quy chế thi đua 33 lớp, hệ thống CLB học sinh' },
  { id: 47, name: 'Đoàn Thị Phương', dept: 'VAT_LY_CN', role: 'GV Công nghệ (KTCN)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '', teachingLoad: 'Công nghệ 10A7, 10A8, 10A9, 10A10, 11A9, 11A10, 11A11, 12A8 (16t)', specialTask: 'Giảng dạy Công nghệ 8 lớp khối 10, 11, 12 (16t)' },
  { id: 42, name: 'Nguyễn Thị Phượng', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý (GVCN 12A9)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '12A9', teachingLoad: 'Vật lý 11A3, 12A9, 12A10 (8t) + GVCN 12A9 (4t) + HĐTN 11 (3t) + GDĐP 11 (0.2t) = 15.2t', specialTask: 'GVCN lớp 12A9 (4t), giảng dạy Vật lý (8t), HĐTN 11 (3t) & GDĐP 11 (0.2t)' },
  { id: 44, name: 'Nguyễn Lệ Thủy', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý (GVCN 11A1)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A1', teachingLoad: 'Vật lý 11A1, 12A3, 12A6 (9t) + GVCN 11A1 (4t) + HĐTN 1 lớp (3t) + GDĐP (0.2t) = 16.2t', specialTask: 'GVCN lớp 11A1 (4t), giảng dạy Vật lý (9t), HĐTN 1 lớp (3t) & GDĐP (0.2t)' },
  { id: 39, name: 'Trần Văn Toan', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý (Bồi dưỡng HSG)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A1', teachingLoad: 'Vật lý 10A3, 12A1, 12A8 (9t) + Bồi dưỡng HSG (2t) + GVCN 12A1 (4t) = 15t', specialTask: 'GVCN lớp 12A1 (4t), Bồi dưỡng Đội tuyển HSG Vật lý cấp Tỉnh (2t)' },
  { id: 45, name: 'Trần Thị Xuyến', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý (GVCN 12A2)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A2', teachingLoad: 'Vật lý 10A1, 12A2, 12A4 (9t) + GVCN 12A2 (4t) + HĐTN 1 lớp (3t) + GDĐP (0.2t) = 16.2t', specialTask: 'GVCN lớp 12A2 (4t), giảng dạy Vật lý (9t), HĐTN 1 lớp (3t) & GDĐP (0.2t)' },

  // --- 5. TỔ HÓA - SINH (13 NGƯỜI: 01 TTCM, 01 TPCM, 01 PHT, 10 GV) ---
  { id: 55, name: 'Trần Thị Dừa', dept: 'HOA_SINH', role: 'Tổ trưởng CM (Hóa học)', code: 'VCQL 03/GD-THPT', group: 1, catalogId: 'VT03', isHead: true, isParty: true, homeroom: '', teachingLoad: 'Hóa học 10A7, 11A6, 12A8 + TTCM (3t) = 15t chuẩn TT 99', specialTask: 'Tổ trưởng CM Hóa - Sinh (3t), điều hành hoạt động chuyên môn tổ' },
  { id: 57, name: 'Trần Văn Chiêm', dept: 'HOA_SINH', role: 'Phó Tổ trưởng CM (Sinh học)', code: 'VCQL 04/GD-THPT', group: 1, catalogId: 'VT05', isViceHead: true, isParty: true, homeroom: '', teachingLoad: 'Sinh học 10A1, 11A1, 12A1, 12A3 (14t) + TPCM (1t)', specialTask: 'Phó Tổ trưởng CM Hóa - Sinh (1t), giảng dạy Sinh học (14t)' },
  { id: 53, name: 'Vũ Ngọc Ánh', dept: 'HOA_SINH', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '', teachingLoad: 'Hóa học 11A2, 11A7, 12A4, 12A8 (12t) + HĐTN-HN 10A10 (3t) = 15t', specialTask: 'Giảng dạy Hóa học (12t) và HĐTN-HN lớp 10A10 (3t)' },
  { id: 50, name: 'Hoàng Văn Đoàn', dept: 'HOA_SINH', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Hóa học 10A5, 10A6, 11A4, 11A6 (12t) + HĐTN-HN 10A9 (3t) = 15t', specialTask: 'Giảng dạy Hóa học (12t) và HĐTN-HN lớp 10A9 (3t)' },
  { id: 56, name: 'Trần Thị Dung', dept: 'HOA_SINH', role: 'Giáo viên Hóa học (GVCN 12A3)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A3', teachingLoad: 'Hóa học 10A1, 10A9, 12A3, 12A6 (12t) + GVCN 12A3 (4t) = 16t', specialTask: 'GVCN lớp 12A3 (4t), giảng dạy Hóa học 10A1, 10A9, 12A3, 12A6 (12t)' },
  { id: 51, name: 'Triệu Thị Hảo', dept: 'HOA_SINH', role: 'Giáo viên Hóa học (GVCN 11A8)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A8', teachingLoad: 'Hóa học 10A3, 10A11, 11A8, 11A10 (11t) + GVCN 11A8 (4t) = 15t', specialTask: 'GVCN lớp 11A8 (4t), giảng dạy Hóa học 10A3, 10A11, 11A8, 11A10 (11t)' },
  { id: 59, name: 'Đặng Thị Huệ', dept: 'HOA_SINH', role: 'Giáo viên Sinh học (GVCN 10A4)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A4', teachingLoad: 'Sinh học 10A4, 10A6, 12A3, 12A4, 12A6 (10t) + GVCN 10A4 (4t) + Hồ sơ CM (0.5t) = 14.5t', specialTask: 'GVCN lớp 10A4 (4t), Phụ trách Hồ sơ chuyên môn tổ (0.5t), giảng dạy Sinh học (10t)' },
  { id: 49, name: 'Nguyễn Văn Nam', dept: 'HOA_SINH', role: 'Phó Hiệu trưởng (Chuyên môn & Khảo thí)', code: 'VCQL 02/GD-THPT', group: 1, catalogId: 'VT02_CM', isVicePrincipal: true, isParty: true, homeroom: '', teachingLoad: 'Hóa học 12A2 (3t/tuần) + Quản lý (13t/tuần) = 16t', specialTask: 'Phó Hiệu trưởng phụ trách Chuyên môn, ôn thi TN K12 (500 HS), GDĐP, HS khuyết tật 11A9, Thể thao/HKPĐ/GDQPAN; phụ trách Tổ Toán-Tin, Hóa-Sinh, Sử-Địa-KTPL-TD-QPAN' },
  { id: 54, name: 'Trương Thị Nga', dept: 'HOA_SINH', role: 'Giáo viên Hóa học (GVCN 11A5 & Khởi nghiệp)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A5', teachingLoad: 'Hóa học 11A1, 11A5, 12A5, 12A9 (12t) + GVCN 11A5 (4t) + Khởi nghiệp (2t) = 18t', specialTask: 'GVCN lớp 11A5 (4t), Hướng dẫn dự án Khởi nghiệp học sinh (2t), giảng dạy Hóa học (12t)' },
  { id: 52, name: 'Trần Văn Ngọc', dept: 'HOA_SINH', role: 'Giáo viên Hóa học (Bồi dưỡng HSG)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Hóa học 10A4, 10A7, 12A1, 12A7, 12A11 (14t) + Bồi dưỡng HSG (2t) = 16t', specialTask: 'Bồi dưỡng Đội tuyển HSG Hóa học cấp Tỉnh (2t), giảng dạy Hóa học (14t)' },
  { id: 61, name: 'Vũ Thị Nhàn', dept: 'HOA_SINH', role: 'Giáo viên Sinh học (Hồ sơ CM)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT_GVU', isParty: true, homeroom: '', teachingLoad: 'Sinh học 11A5, 11A7, 11A8 (6t) + HĐTN 2 lớp (6t) + GDĐP 10 lớp (1.5t) + Hồ sơ CM (0.5t) = 14t', specialTask: 'Phụ trách Hồ sơ chuyên môn (0.5t), dạy Sinh học (6t), HĐTN 2 lớp (6t) & GDĐP 10 lớp (1.5t)' },
  { id: 60, name: 'Nguyễn Như Quỳnh', dept: 'HOA_SINH', role: 'GV Sinh học kiêm Tư vấn học sinh', code: 'CMNV 01/GD-THPT (Tư vấn HS)', group: 2, catalogId: 'VT_TVHS', isParty: false, homeroom: '10A2', teachingLoad: 'Sinh học 10A2, 10A3, 11A1, 11A3 (8t) + GVCN 10A2 (4t) + TVHS (2t) + HSTS (1t) + KHKT (2t) = 17t', specialTask: 'Kiêm nhiệm Tư vấn học sinh (2t), GVCN lớp 10A2 (4t), Hồ sơ tuyển sinh (1t), hướng dẫn KHKT (2t)' },
  { id: 58, name: 'Trần Thị Tho', dept: 'HOA_SINH', role: 'Giáo viên Sinh học (Bồi dưỡng HSG)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A2', teachingLoad: 'Sinh học 11A2, 11A4, 12A1, 12A7 (9t) + GVCN 11A2 (4t) + Bồi dưỡng HSG (2t) = 15t', specialTask: 'GVCN lớp 11A2 (4t), Bồi dưỡng Đội tuyển HSG Sinh học cấp Tỉnh (2t)' },

  // --- 6. TỔ SỬ - ĐỊA - GDKT&PL - TD - QPAN (17 NGƯỜI: 01 TTCM, 02 TPCM, 14 GV) ---
  { id: 67, name: 'Nguyễn Thị Thu Hương', dept: 'SU_DIA_GDCD_TD', role: 'Tổ trưởng CM (Lịch sử)', code: 'VCQL 03/GD-THPT', group: 1, catalogId: 'VT03', isHead: true, isParty: true, homeroom: '', teachingLoad: 'Lịch sử 11A11, 12A4, 12A11 (5.5t) + TTCM (3t) + HĐTN 12 (3t) + HSG (2t) + GDĐP (1.3t) + CLB (1t) = 15.8t', specialTask: 'Tổ trưởng CM (3t), Bồi dưỡng HSG Lịch sử cấp Tỉnh (2t), Chủ nhiệm CLB (1t), HĐTN 12 & GDĐP' },
  { id: 75, name: 'Trần Công Đắc', dept: 'SU_DIA_GDCD_TD', role: 'Phó Tổ trưởng CM (GDTC)', code: 'VCQL 04/GD-THPT', group: 1, catalogId: 'VT05', isViceHead: true, isParty: true, homeroom: '', teachingLoad: 'GDTC - GDQPAN khối 11, 12 (14t + TPCM 1t)', specialTask: 'Phó Tổ trưởng CM phụ trách GDTC - GDQPAN, giảng dạy GDTC - GDQPAN' },
  { id: 64, name: 'Trần Quang Phụng', dept: 'SU_DIA_GDCD_TD', role: 'Phó Tổ trưởng CM (Địa lý)', code: 'VCQL 04/GD-THPT', group: 1, catalogId: 'VT05', isViceHead: true, isParty: true, homeroom: '12A10', teachingLoad: 'Địa lý 11A8, 12A10 (5t) + TPCM (1t) + GVCN 12A10 (4t) + HĐTN (3t) + HSG (2t) + GDĐP (0.5t) = 15.5t', specialTask: 'Phó TTCM (1t), GVCN lớp 12A10 (4t), Bồi dưỡng HSG Địa lý cấp Tỉnh (2t), HĐTN (3t)' },
  { id: 70, name: 'Vũ Thị Hồng Gấm', dept: 'SU_DIA_GDCD_TD', role: 'Giáo viên GDKT&PL (Hồ sơ CM)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT_GVU', isParty: true, homeroom: '', teachingLoad: 'GDKT&PL 10A7, 10A9, 10A11, 11A5, 11A6, 12A11 (12t) + GDĐP 17 lớp (2t) + Hồ sơ CM (1t) = 15t', specialTask: 'Phụ trách Hồ sơ chuyên môn (1t), giảng dạy GDKT&PL 6 lớp (12t) & GDĐP 17 lớp (2t)' },
  { id: 73, name: 'Đoàn Văn Hiện', dept: 'SU_DIA_GDCD_TD', role: 'GV GDTC - GDQPAN (Bồi dưỡng HSG)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'GDTC 11A1, 11A3, 11A5, 11A7, 11A9, 12A6, 12A9 (14t) + Bồi dưỡng HSG (2t) = 16t', specialTask: 'Bồi dưỡng Đội tuyển HSG TDTT cấp Tỉnh (2t), giảng dạy GDTC 7 lớp (14t)' },
  { id: 78, name: 'Đoàn Thị Hoa', dept: 'SU_DIA_GDCD_TD', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '', teachingLoad: 'GDTC Khối 10 (11 lớp) + 12A2, 12A5, 12A6, 12A7, 12A8 (16t)', specialTask: 'Giảng dạy GDTC - GDQPAN toàn khối 10 và 5 lớp khối 12 (16t)' },
  { id: 71, name: 'Phạm Thị Loan', dept: 'SU_DIA_GDCD_TD', role: 'Giáo viên GDKT&PL (GVCN 10A8)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A8', teachingLoad: 'GDKT&PL 10A8, 11A9, 11A10, 12A8, 12A9 (10t) + GVCN 10A8 (4t) + GDĐP 16 lớp (2t) + HSCM (0.5t) = 16.5t', specialTask: 'GVCN lớp 10A8 (4t), Hồ sơ chuyên môn (0.5t), giảng dạy GDKT&PL (10t) & GDĐP 16 lớp (2t)' },
  { id: 68, name: 'Lê Thị Mây', dept: 'SU_DIA_GDCD_TD', role: 'Giáo viên Lịch sử', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '', teachingLoad: 'Lịch sử 11A2, 11A4, 11A8, 11A9, 11A10, 12A2, 12A8, 12A10 (12t) + GDĐP Sử 15 lớp (3.7t) = 15.7t', specialTask: 'Giảng dạy Lịch sử 8 lớp (12t) và GDĐP Lịch sử 15 lớp (3.7t)' },
  { id: 63, name: 'Lưu Thị Nga', dept: 'SU_DIA_GDCD_TD', role: 'Giáo viên Địa lý', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '', teachingLoad: 'Địa lý 10A10, 10A11, 11A6 (8t) + HĐTN 10A7 (3t) + GDĐP Địa 16 lớp (3.4t) = 14.4t', specialTask: 'Giảng dạy Địa lý (8t), HĐTN lớp 10A7 (3t) và GDĐP Địa 16 lớp (3.4t)' },
  { id: 72, name: 'Đỗ Văn Ngợi', dept: 'SU_DIA_GDCD_TD', role: 'GV GDTC - GDQPAN (Bồi dưỡng HSG)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'GDTC 10A2, 10A4, 10A6, 10A8, 10A10, 12A5, 12A10 (14t) + Bồi dưỡng HSG (2t) = 16t', specialTask: 'Bồi dưỡng Đội tuyển HSG TDTT cấp Tỉnh (2t), giảng dạy GDTC 7 lớp (14t)' },
  { id: 74, name: 'Mai Thị Thanh', dept: 'SU_DIA_GDCD_TD', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'GDTC 10A1, 10A3, 10A5, 10A7, 10A9, 10A11, 12A3, 12A11 (16t)', specialTask: 'Giảng dạy GDTC - GDQPAN 8 lớp khối 10 và 12 (16t)' },
  { id: 69, name: 'Trần Thị Phương Thảo', dept: 'SU_DIA_GDCD_TD', role: 'Giáo viên Lịch sử (Hồ sơ CM)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT_GVU', isParty: false, homeroom: '', teachingLoad: 'Lịch sử 10A1, 10A2, 10A5, 10A8, 10A10, 10A11, 12A5, 12A7 (13t) + GDĐP 7 lớp (2.1t) + Rà soát HS (0.5t) = 15.6t', specialTask: 'Rà soát Hồ sơ chuyên môn tổ (0.5t), giảng dạy Lịch sử 8 lớp (13t) & GDĐP 7 lớp (2.1t)' },
  { id: 66, name: 'Lê Thị Xuân Thu', dept: 'SU_DIA_GDCD_TD', role: 'Giáo viên Lịch sử (GVCN 10A3)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A3', teachingLoad: 'Lịch sử 10A3, 10A4, 10A6, 10A7, 10A9, 12A3, 12A9 (10.5t) + GVCN 10A3 (4t) + GDĐP Sử 3 lớp (0.7t) = 15.2t', specialTask: 'GVCN lớp 10A3 (4t), giảng dạy Lịch sử 7 lớp (10.5t) và GDĐP Sử 3 lớp (0.7t)' },
  { id: 77, name: 'Trần Thị Thanh Thúy', dept: 'SU_DIA_GDCD_TD', role: 'GV GDTC kiêm Phó Bí thư Đoàn trường', code: 'CMNV 01/GD-THPT (Phó Bí thư Đoàn)', group: 2, catalogId: 'VT_PBT', isParty: true, homeroom: '', teachingLoad: 'GDTC khối 10, 11 + Phó Bí thư Đoàn trường THPT Nam Trực (16t)', specialTask: 'Phó Bí thư Đoàn trường, điều hành đội cờ đỏ, tổng hợp thi đua 33 lớp, theo dõi CLB & hồ sơ đoàn vụ' },
  { id: 76, name: 'Lê Xuân Tiến', dept: 'SU_DIA_GDCD_TD', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'GDTC Khối 11 (11 lớp) + 12A1, 12A3, 12A4, 12A9, 12A10, 12A11 (17t)', specialTask: 'Giảng dạy GDTC - GDQPAN toàn khối 11 và 6 lớp khối 12 (17t)' },
  { id: 62, name: 'Nguyễn Thị Trang', dept: 'SU_DIA_GDCD_TD', role: 'Giáo viên Địa lý', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Địa lý 11A7, 11A11, 12A11 (8t) + HĐTN 10A8 (3t) + GDĐP Địa 15 lớp (3.1t) = 14.1t', specialTask: 'Giảng dạy Địa lý (8t), HĐTN lớp 10A8 (3t) và GDĐP Địa 15 lớp (3.1t)' },
  { id: 65, name: 'Đỗ Thị Yến', dept: 'SU_DIA_GDCD_TD', role: 'Giáo viên Lịch sử (GVCN 11A7)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A7', teachingLoad: 'Lịch sử 11A1, 11A3, 11A5, 11A6, 11A7, 12A1, 12A6 (10.5t) + GVCN 11A7 (4t) + GDĐP Sử 3 lớp (0.7t) = 15.2t', specialTask: 'GVCN lớp 11A7 (4t), giảng dạy Lịch sử 7 lớp (10.5t) và GDĐP Sử 3 lớp (0.7t)' },

  // --- 7. TỔ VĂN PHÒNG (8 NGƯỜI: 01 TỔ TRƯỞNG + 04 VC HỖ TRỢ [THIẾT BỊ, VĂN THƯ, THƯ VIỆN, Y TẾ] + 03 HĐLĐ NĐ 235) ---
  { id: 79, name: 'Lê Thị Thịnh', dept: 'VAN_PHONG', role: 'Tổ trưởng Tổ Văn phòng / Kế toán', code: 'VCQL 03 / VCHT12', group: 1, catalogId: 'VT04', isHead: true, isParty: true, homeroom: '', teachingLoad: 'Chuyên trách Quản lý Tổ VP & Kế toán (40 giờ/tuần theo Điều 4 TT 99)', specialTask: 'Tổ trưởng Tổ Văn phòng điều hành VP01–VP12, Kế toán, quản lý đánh giá Thư viện & Thiết bị TN' },
  { id: 48, name: 'Bùi Thu Hà', dept: 'VAN_PHONG', role: 'Nhân viên Thiết bị, thí nghiệm', code: 'VCHT04/GD-THPT', group: 3, catalogId: 'VT_TBT', isParty: true, homeroom: '', teachingLoad: 'Chuyên trách Phòng thí nghiệm & Thiết bị (40 giờ/tuần • Tổ Văn phòng)', specialTask: 'Quản lý 09 phòng học bộ môn, chuẩn bị thiết bị thực hành, hỗ trợ KHKT & STEM' },
  { id: 81, name: 'Nguyễn Thị Mai', dept: 'VAN_PHONG', role: 'Nhân viên Văn thư - Thủ quỹ', code: 'VCHT14/GD-THPT', group: 3, catalogId: 'VT_VT', isParty: true, homeroom: '', teachingLoad: 'Chuyên trách Văn thư - Thủ quỹ (40 giờ/tuần)', specialTask: 'Quản lý văn bản đi/đến iOffice, con dấu, ký số, lưu trữ hồ sơ & thủ quỹ' },
  { id: 82, name: 'Trần Văn Năm', dept: 'VAN_PHONG', role: 'Bảo vệ (Hợp đồng NĐ 235)', code: 'HĐLĐ NĐ 235', group: 'HD', catalogId: 'VT_BV', isParty: false, homeroom: '', teachingLoad: 'Trực bảo vệ theo ca 24/24h', specialTask: 'Trực bảo vệ an ninh trật tự, an toàn tài sản nhà trường' },
  { id: 26, name: 'Vũ Thị Minh Nguyệt', dept: 'VAN_PHONG', role: 'Nhân viên Thư viện', code: 'VCHT07/GD-THPT', group: 3, catalogId: 'VT_TV', isParty: true, homeroom: '', teachingLoad: 'Chuyên trách Thư viện trường học (40 giờ/tuần • Tổ Văn phòng)', specialTask: 'Quản lý Thư viện đạt chuẩn mức độ 1, phục vụ SGK/sách tham khảo, nhập đăng ký cá biệt, thư viện số' },
  { id: 80, name: 'Vũ Thị Phượng', dept: 'VAN_PHONG', role: 'Nhân viên Y tế trường học', code: 'VCHT06/GD-THPT', group: 3, catalogId: 'VT_YT', isParty: true, homeroom: '', teachingLoad: 'Chuyên trách Y tế trường học (40 giờ/tuần)', specialTask: 'Chăm sóc sức khỏe ban đầu 1.448 HS, phòng chống dịch bệnh, BHYT học sinh' },
  { id: 84, name: 'Đặng Tất Thắng', dept: 'VAN_PHONG', role: 'Phục vụ (Hợp đồng NĐ 235)', code: 'HĐLĐ NĐ 235', group: 'HD', catalogId: 'VT_PV', isParty: false, homeroom: '', teachingLoad: 'Chuyên trách Phục vụ & Vệ sinh', specialTask: 'Vệ sinh cảnh quan, phục vụ hội họp và cơ sở vật chất 33 phòng học' },
  { id: 83, name: 'Lê Anh Vũ', dept: 'VAN_PHONG', role: 'Bảo vệ (Hợp đồng NĐ 235)', code: 'HĐLĐ NĐ 235', group: 'HD', catalogId: 'VT_BV', isParty: false, homeroom: '', teachingLoad: 'Trực bảo vệ theo ca 24/24h', specialTask: 'Trực bảo vệ cổng trường, điều tiết nề nếp ra vào' },
];

// Hàm sắp xếp chuẩn trong từng Tổ: Tổ trưởng -> Tổ phó -> Thứ tự ABC của Tên (tiếng Việt)
const getVietnameseGivenName = (fullName) => {
  const parts = String(fullName || '').trim().split(/\s+/);
  return parts.length > 0 ? parts[parts.length - 1] : '';
};

const sortStaffByRoleAndGivenName = (list) => {
  return [...list].sort((a, b) => {
    const rankA = a.isHead ? 1 : a.isViceHead ? 2 : 3;
    const rankB = b.isHead ? 1 : b.isViceHead ? 2 : 3;
    if (rankA !== rankB) return rankA - rankB;
    const givenA = getVietnameseGivenName(a.name);
    const givenB = getVietnameseGivenName(b.name);
    const cmpGiven = givenA.localeCompare(givenB, 'vi');
    if (cmpGiven !== 0) return cmpGiven;
    return a.name.localeCompare(b.name, 'vi');
  });
};

const STAFF_DATA = DEPARTMENTS.flatMap((d) =>
  sortStaffByRoleAndGivenName(RAW_STAFF_DATA.filter((s) => s.dept === d.id))
);

const ADMIN_ACCOUNT = {
  id: 0,
  name: 'Quản trị hệ thống (Admin)',
  dept: 'ADMIN',
  role: 'Quản trị kỹ thuật toàn hệ thống',
  code: 'SYS-ADMIN',
  group: 'ADMIN',
  catalogId: 'VT01',
  isAdmin: true,
  isParty: false,
  homeroom: '',
  teachingLoad: 'Quản trị hệ thống phần mềm & CSDL',
  specialTask: 'Quản trị hệ thống, cấu hình Cloud, nhật ký người dùng, đặt lại mật khẩu',
};

const LOGIN_ACCOUNTS = [ADMIN_ACCOUNT, ...STAFF_DATA];

// ============================================================================
// 4. TRỌN BỘ 19 DANH MỤC SẢN PHẨM, CÔNG VIỆC CHUẨN HÓA THEO VỊ TRÍ VIỆC LÀM
//    (ĐỒNG BỘ 100% VỚI 04 FILE WORD: BGH, TT-TP, GV BẬC 3-4, GV KIÊM NHIỆM,
//     GIÁO VỤ VÀ NHÂN VIÊN HỖ TRỢ — CHUẨN 6 TRỤC = 70,00 ĐIỂM)
// ============================================================================
const POSITION_CATALOGS = [
  {
    id: 'VT01',
    code: 'VCQL 01/GD-THPT',
    title: 'Bảng 1.1. Hiệu trưởng Trường THPT — Đào Văn Duẩn (QL1.01-HT – QL6.03-HT)',
    groupLabel: 'Ban Giám hiệu (Sở GD&ĐT đánh giá • HĐTN-HN 1 lớp K11: 3t)',
    tasks: [
      { axis: 'T1', code: 'QL1.01-HT', name: 'Xây dựng chiến lược phát triển và Kế hoạch giáo dục nhà trường năm học 2026 - 2027 (KH 229/KH-THPTNT cho 33 lớp, 1.448 HS)', qtyReq: '01 Chiến lược; 01 KHGD 229', qualReq: 'Bám sát CT GDPT 2018, bảo đảm khả thi cho 33 lớp (1.448 HS), được Sở GD&ĐT phê duyệt', deadline: 'Trước 15/9', evidenceHint: 'QD ban hành KHGD 229/KH-THPTNT; Văn bản phê duyệt Sở GD&ĐT', points: 8.5 },
      { axis: 'T1', code: 'QL1.02-HT', name: 'Ban hành hệ thống quy chế, quy định quản trị nội bộ nhà trường (Quy chế 243/QĐ-THPTNT, chi tiêu nội bộ, làm việc, dân chủ)', qtyReq: '04 Bộ Quy chế nội bộ', qualReq: 'Đúng pháp luật, dân chủ, công khai, 100% CBGVNV đồng thuận', deadline: 'Trước 30/11/2026', evidenceHint: 'Bộ Quy chế nội bộ ký số và đóng dấu pháp lý (Lưu VT, TCCB)', points: 8.5 },
      { axis: 'T1', code: 'QL1.03-HT', name: 'Bố trí, sắp xếp đội ngũ 84 CBGVNV theo Đề án VTVL QĐ 5464 và trực tiếp giảng dạy HĐTN-HN 01 lớp Khối 11 (03 tiết/tuần)', qtyReq: '84 CBGVNV; 105 tiết HĐTN K11', qualReq: 'Phân công đúng năng lực chuyên môn; thực hiện đầy đủ giáo án số và sổ đầu bài', deadline: 'Tháng 8 & 35 tuần', evidenceHint: 'QD phân công Phụ lục VII; Sổ đầu bài điện tử VnEdu K11; Giáo án số', points: 8.0 },
      { axis: 'T2', code: 'QL2.01-HT', name: 'Phê duyệt Kế hoạch giáo dục 06 Tổ chuyên môn, 01 Tổ Văn phòng và kế hoạch dạy học 35 tuần', qtyReq: '06 KH Tổ CM & 01 KH Tổ VP', qualReq: '100% tổ có kế hoạch hoàn chỉnh, bám sát kế hoạch nhà trường', deadline: 'Tháng 9 & Tháng 1', evidenceHint: 'Kế hoạch giáo dục 07 tổ đã ký phê duyệt trên iOffice', points: 3.5 },
      { axis: 'T2', code: 'QL2.02-HT', name: 'Chỉ đạo công tác tuyển sinh lớp 10 (11 lớp - 484 HS), quản lý hồ sơ học vụ, sổ đăng bộ, học bạ số 33 lớp (1.448 HS)', qtyReq: '484 HS K10; 1.448 học bạ số', qualReq: 'Nghiêm túc quy chế thi Bộ GD&ĐT; dữ liệu học sinh chính xác 100%', deadline: 'Đợt tuyển sinh / HK', evidenceHint: 'Hồ sơ trúng tuyển 10; Sổ đăng bộ; Báo cáo tuyển sinh gửi Sở', points: 3.5 },
      { axis: 'T2', code: 'QL2.03-HT', name: 'Chỉ đạo công tác tự đánh giá và Kiểm định chất lượng giáo dục nhà trường, trường chuẩn Quốc gia', qtyReq: '01 KH & 01 Báo cáo TĐG KĐCLGD', qualReq: 'Đầy đủ dữ liệu, minh chứng theo tiêu chuẩn KĐCLGD và trường chuẩn Quốc gia', deadline: 'Quý IV / Cuối năm', evidenceHint: 'Báo cáo tự đánh giá KĐCLGD; Hệ thống hộp minh chứng KĐCLGD', points: 3.0 },
      { axis: 'T3', code: 'QL3.01-HT', name: 'Điều hành hoạt động các Hội đồng tư vấn, Hội đồng thi đua - khen thưởng và kỷ luật', qtyReq: '100% phiên họp Hội đồng', qualReq: 'Dân chủ, công khai, khách quan; quyết định đúng thẩm quyền', deadline: 'Định kỳ HK, năm', evidenceHint: 'Biên bản họp Hội đồng; Quyết định khen thưởng/kỷ luật', points: 3.5 },
      { axis: 'T3', code: 'QL3.02-HT', name: 'Đánh giá, xếp loại chất lượng viên chức và 07 tổ hằng quý, năm học; đồng bộ CSDL quốc gia chậm nhất 05 ngày', qtyReq: '07 Tổ & 84 CBGVNV', qualReq: 'Đúng thẩm quyền, thực chất, chuẩn tỷ lệ khống chế xuất sắc (≤ 20%/25%)', deadline: 'Quý I, II, III & Năm', evidenceHint: 'QD công nhận xếp loại chất lượng; Dữ liệu đồng bộ CSDL quốc gia', points: 3.5 },
      { axis: 'T3', code: 'QL3.03-HT', name: 'Xây dựng khối đoàn kết nội bộ, chăm lo đời sống và thực hiện chế độ chính sách lương, thu nhập tăng thêm cho người lao động', qtyReq: '100% CBGVNV được chi trả đủ', qualReq: 'Nội bộ đoàn kết, không có đơn thư khiếu nại vượt cấp', deadline: 'Hằng tháng / Quý', evidenceHint: 'Hồ sơ thanh toán lương, thưởng; Báo cáo thanh tra nhân dân', points: 3.0 },
      { axis: 'T4', code: 'QL4.01-HT', name: 'Quản lý tài chính, ngân sách và các nguồn tài trợ hợp pháp theo đúng Thông tư 09/2024/TT-BGDĐT', qtyReq: '100% dự toán, quyết toán', qualReq: 'Thu - chi đúng Luật Ngân sách, công khai 100% các khoản thu', deadline: 'Quý / Năm tài chính', evidenceHint: 'Báo cáo quyết toán tài chính; Bảng niêm yết công khai tài chính', points: 3.5 },
      { axis: 'T4', code: 'QL4.02-HT', name: 'Quản trị tài sản công, quy hoạch khuôn viên và đầu tư tăng cường cơ sở vật chất 33 phòng học', qtyReq: '02 biên bản kiểm kê tài sản/năm', qualReq: 'Không để mất mát, thất thoát; tối ưu công năng phòng học, phòng chức năng', deadline: 'Tháng 12/26 & 5/27', evidenceHint: 'Biên bản kiểm kê tài sản định kỳ; Sổ theo dõi tài sản công', points: 3.5 },
      { axis: 'T4', code: 'QL4.03-HT', name: 'Bảo đảm an toàn tuyệt đối trường học, an ninh trật tự, PCCC & CNCH và mô hình Cổng trường ATGT', qtyReq: '100% kế hoạch an toàn', qualReq: 'Không xảy ra cháy nổ, ngộ độc thực phẩm hay tai nạn thương tích nghiêm trọng', deadline: 'Cả năm học', evidenceHint: 'Hồ sơ quản lý PCCC; Biên bản kiểm tra an toàn của Công an', points: 3.0 },
      { axis: 'T5', code: 'QL5.01-HT', name: 'Ban hành và chỉ đạo triển khai Kế hoạch chuyển đổi số toàn diện (iOffice, VnEdu, CSDL ngành, 100% văn bản ký số & học bạ số)', qtyReq: '100% văn bản ký số & học bạ số', qualReq: 'Khai thác triệt để nền tảng số, không dùng sổ giấy với sổ đã số hóa', deadline: 'Đầu năm & hằng quý', evidenceHint: 'Kế hoạch chuyển đổi số; Thống kê tỷ lệ ký số trên iOffice/VnEdu', points: 4.0 },
      { axis: 'T5', code: 'QL5.02-HT', name: 'Nghiên cứu, chỉ đạo áp dụng giải pháp đổi mới công tác quản lý giáo dục (SKKN/Đề tài cấp ngành/tỉnh)', qtyReq: '≥ 01 sáng kiến/đề tài quản trị', qualReq: 'Có tính mới, tính khả thi cao, mang lại giá trị định lượng rõ nét', deadline: 'Trước 20/5/2027', evidenceHint: 'Bản thuyết minh SKKN; Quyết định công nhận của Hội đồng thẩm định', points: 4.0 },
      { axis: 'T6', code: 'QL6.01-HT', name: 'Trực tiếp chỉ đạo và điều hành công tác Kiểm tra nội bộ (KTNB) nhà trường', qtyReq: '100% kế hoạch KTNB', qualReq: 'Kiểm tra đúng tiến độ, khách quan; 100% kiến nghị được khắc phục triệt để', deadline: 'Hằng tháng', evidenceHint: 'Sổ theo dõi KTNB; Hồ sơ các cuộc kiểm tra chuyên đề, đột xuất', points: 2.5 },
      { axis: 'T6', code: 'QL6.02-HT', name: 'Phối hợp công tác với Đảng ủy, Hội đồng trường, Công đoàn, Đoàn Thanh niên và Ban đại diện CMHS', qtyReq: '100% hội nghị giao ban liên tịch', qualReq: 'Tạo đồng thuận cao, huy động tốt nguồn lực xã hội hóa giáo dục', deadline: 'Hằng tháng / Quý', evidenceHint: 'Nghị quyết liên tịch; Biên bản họp Hội đồng trường & Ban ĐDCMHS', points: 2.5 },
      { axis: 'T6', code: 'QL6.03-HT', name: 'Thực hiện chế độ thông tin, báo cáo định kỳ, đột xuất và thực hiện nhiệm vụ Sở GD&ĐT giao', qtyReq: '100% báo cáo gửi Sở GD&ĐT', qualReq: 'Số liệu chính xác, đồng bộ CSDL ngành, nộp đúng thời hạn quy định', deadline: 'Tháng, quý, học kỳ', evidenceHint: 'Hệ thống văn bản đi iOffice; Báo cáo định kỳ gửi Sở GD&ĐT', points: 2.0 },
    ],
  },
  {
    id: 'VT02_CM',
    code: 'VCQL 02/GD-THPT (CM)',
    title: 'Bảng 1.2. Phó Hiệu trưởng Chuyên môn — Nguyễn Văn Nam (PHT1.01-CM – PHT6.03-CM)',
    groupLabel: 'Nhóm 1 — Phó Hiệu trưởng (Hóa 12A2: 3t • Phụ trách Toán-Tin, Hóa-Sinh, Sử-Địa-KTPL-TD-QPAN)',
    tasks: [
      { axis: 'T1', code: 'PHT1.01-CM', name: 'Chủ trì xây dựng Kế hoạch chuyên môn và các phụ lục thời gian, lịch kiểm tra, phân công nhiệm vụ (Phụ lục I, III, VII, VIII)', qtyReq: '01 KHCM & các Phụ lục', qualReq: 'Khớp khung thời gian 35 tuần của UBND tỉnh và Sở GD&ĐT, khoa học, không chồng chéo', deadline: 'Trước 30/8', evidenceHint: 'Kế hoạch chuyên môn trường; QD phân công chuyên môn 2026-2027', points: 8.5 },
      { axis: 'T1', code: 'PHT1.02-CM', name: 'Quản trị và điều hành Thời khóa biểu Buổi 1, Buổi 2; kiểm soát nền nếp dạy học 35 tuần, duyệt dạy bù, dạy thay', qtyReq: '35 tuần thực học', qualReq: 'Đúng tiến độ PPCT, 100% tiết trống do GV nghỉ được bố trí dạy thay kịp thời', deadline: 'Hằng tuần', evidenceHint: 'Bảng TKB; Sổ theo dõi dạy thay, dạy bù; Sổ báo giảng điện tử', points: 8.5 },
      { axis: 'T1', code: 'PHT1.03-CM', name: 'Trực tiếp giảng dạy bộ môn Hóa học lớp 12A2 (03 tiết/tuần) bảo đảm định mức và chất lượng đầu ra', qtyReq: '105 tiết thực dạy/năm lớp 12A2', qualReq: 'Kế hoạch bài dạy số hóa 4 hoạt động; phổ điểm kiểm tra định kỳ đạt chỉ tiêu', deadline: '35 tuần thực dạy', evidenceHint: 'Sổ đầu bài điện tử 12A2; Giáo án số hóa VnEdu; Bảng điểm 12A2', points: 8.0 },
      { axis: 'T2', code: 'PHT2.01-CM', name: 'Thẩm định Kế hoạch dạy học 06 Tổ CM; chỉ đạo chương trình Giáo dục địa phương (35 tiết/khối); kiểm duyệt giáo án số 75 GV', qtyReq: '06 KH Tổ CM; KH GDĐP K10-12', qualReq: '100% giáo án ký số đúng tiến độ; phân phối GD địa phương khớp lịch trường', deadline: 'Tháng 9 & hằng tháng', evidenceHint: 'Kế hoạch dạy học 06 tổ; Kế hoạch GD địa phương đã duyệt; VnEdu', points: 3.5 },
      { axis: 'T2', code: 'PHT2.02-CM', name: 'Chỉ đạo ngân hàng ma trận, đặc tả đề kiểm tra định kỳ; chỉ đạo giáo dục học sinh khuyết tật hòa nhập (lớp 11A9)', qtyReq: '04 đợt KTĐK; KHGD cá nhân 11A9', qualReq: 'Bảo mật tuyệt đối đề thi; khảo thí phù hợp dạng tật cho HS khuyết tật 11A9', deadline: 'Giữa kỳ & Cuối kỳ', evidenceHint: 'Hồ sơ kỳ kiểm tra chung; KHGD cá nhân HS khuyết tật 11A9', points: 3.5 },
      { axis: 'T2', code: 'PHT2.03-CM', name: 'Quản lý công tác Bồi dưỡng thường xuyên (BDTX) và đánh giá chuẩn nghề nghiệp giáo viên trên hệ thống TEMIS', qtyReq: '100% GV hoàn thành TEMIS', qualReq: '100% giáo viên đạt Chuẩn nghề nghiệp từ mức Đạt trở lên', deadline: 'Cuối HK / Năm học', evidenceHint: 'Hệ thống TEMIS ngành GD&ĐT; Biên bản đánh giá chuẩn nghề nghiệp', points: 3.0 },
      { axis: 'T3', code: 'PHT3.01-CM', name: 'Chỉ đạo bồi dưỡng 09 đội tuyển HSG K12, thi KHKT/STEM; chỉ đạo các giải Thể thao HS, HKPĐ trường, giải tỉnh và Hội thao GDQPAN', qtyReq: '09 đội tuyển HSG; HKPĐ; GDQPAN', qualReq: 'Đạt chỉ tiêu giải HSG tỉnh; tổ chức thành công HKPĐ trường; đạt giải cao thể thao', deadline: 'Tháng 8/26 – 4/27', evidenceHint: 'QD đội tuyển HSG, HKPĐ, GDQPAN; Giấy chứng nhận giải cấp tỉnh', points: 4.0 },
      { axis: 'T3', code: 'PHT3.02-CM', name: 'Quản lý và chỉ đạo công tác ôn thi tốt nghiệp THPT năm 2027 cho 500 học sinh Khối 12 phân hóa theo 3 nhóm đối tượng', qtyReq: '500 HS K12; 04 đợt thi thử TN', qualReq: '100% HS K12 xếp lớp theo năng lực; tỷ lệ đỗ tốt nghiệp duy trì 100%', deadline: 'Tháng 10/26 – 6/27', evidenceHint: 'Bảng điểm thi thử tốt nghiệp THPT 4 đợt; Báo cáo phân hóa K12', points: 3.0 },
      { axis: 'T3', code: 'PHT3.03-CM', name: 'Chỉ đạo sinh hoạt 06 tổ CM theo nghiên cứu bài học (≥ 02 chuyên đề/HK), hỗ trợ GV trẻ và trực tiếp đánh giá 03 Tổ trưởng phụ trách', qtyReq: '06 tổ CM; 03 Tổ trưởng phụ trách', qualReq: 'Không sinh hoạt hình thức; đánh giá công tâm, đúng tiến độ Quy chế 243', deadline: 'Hằng tháng / Học kỳ', evidenceHint: 'Biên bản SHCM 06 tổ; Phiếu đánh giá BM 02 & BM 03 Tổ trưởng', points: 3.0 },
      { axis: 'T4', code: 'PHT4.01-CM', name: 'Phụ trách Tiêu chuẩn 1 và Tiêu chuẩn 2 trong kiểm định chất lượng giáo dục và trường chuẩn Quốc gia', qtyReq: '100% tiêu chí Tiêu chuẩn 1 & 2', qualReq: 'Hệ thống minh chứng khớp nối đúng mã hóa theo quy định Bộ GD&ĐT', deadline: 'Quý I & Quý IV', evidenceHint: 'Hồ sơ tự đánh giá Tiêu chuẩn 1 và 2; Hộp minh chứng kiểm định', points: 3.5 },
      { axis: 'T4', code: 'PHT4.02-CM', name: 'Chỉ đạo khai thác, sử dụng thiết bị dạy học và quản lý hoạt động 09 phòng học bộ môn KHTN, Tin học, Ngoại ngữ', qtyReq: '09 phòng học bộ môn; 35 tuần', qualReq: 'Đạt 100% tiết thực hành theo chương trình; an toàn tuyệt đối hóa chất', deadline: 'Hằng tuần', evidenceHint: 'Sổ sử dụng phòng học bộ môn; Thống kê mượn trả TBDH', points: 3.5 },
      { axis: 'T4', code: 'PHT4.03-CM', name: 'Tham mưu bồi dưỡng, quy hoạch và phát triển đội ngũ giáo viên cốt cán các bộ môn văn hóa', qtyReq: '100% GV cốt cán tập huấn', qualReq: 'Triển khai nhân rộng hiệu quả sau tập huấn của Sở GD&ĐT', deadline: 'Định kỳ HK, năm', evidenceHint: 'QD cử cán bộ tập huấn; Báo cáo kết quả bồi dưỡng sau tập huấn', points: 3.0 },
      { axis: 'T5', code: 'PHT5.01-CM', name: 'Chỉ đạo ứng dụng công nghệ số, trí tuệ nhân tạo (AI) và phần mềm kiểm tra đánh giá trực tuyến', qtyReq: 'Ngân hàng đề số & phần mềm chấm', qualReq: 'Rút ngắn thời gian xử lý điểm thi; biểu đồ phân tích năng lực HS trực quan', deadline: 'Hằng quý / Đợt thi', evidenceHint: 'Dữ liệu phần mềm khảo thí; Báo cáo ứng dụng AI trong dạy học', points: 4.0 },
      { axis: 'T5', code: 'PHT5.02-CM', name: 'Chủ trì hoặc tham gia nghiên cứu đề tài, sáng kiến cải tiến nâng cao chất lượng chuyên môn dạy học', qtyReq: '01 SKKN / đề tài cấp cơ sở', qualReq: 'Được Hội đồng khoa học ngành xếp loại Đạt trở lên, áp dụng thực tế hiệu quả', deadline: 'Tháng 4/2027', evidenceHint: 'Bản thuyết minh SKKN; Quyết định công nhận SKKN cấp ngành', points: 4.0 },
      { axis: 'T6', code: 'PHT6.01-CM', name: 'Trực tiếp thực hiện kiểm tra chuyên môn, kiểm tra xác suất minh chứng Điều 35 và thẩm định 03 Tổ phụ trách (Mẫu TC-05/06)', qtyReq: '≥ 01 lần/quý/tổ; 03 Tổ phụ trách', qualReq: 'Phát hiện, chấn chỉnh kịp thời sai lệch; thẩm định công tâm, đúng chuẩn', deadline: 'Hằng tháng / Quý', evidenceHint: 'Hồ sơ kiểm tra chuyên môn; Biên bản kiểm tra Điều 35; Mẫu TC-06', points: 2.5 },
      { axis: 'T6', code: 'PHT6.02-CM', name: 'Tổng hợp, xử lý số liệu và báo cáo định kỳ về công tác chuyên môn, chất lượng học tập gửi Sở GD&ĐT', qtyReq: '100% báo cáo chuyên môn', qualReq: 'Số liệu chính xác tuyệt đối, đồng bộ CSDL ngành, nộp đúng hạn Sở GD&ĐT', deadline: 'Đúng lịch Sở GD&ĐT', evidenceHint: 'Văn bản báo cáo gửi Sở GD&ĐT; Dữ liệu CSDL ngành', points: 2.5 },
      { axis: 'T6', code: 'PHT6.03-CM', name: 'Thực hiện các nhiệm vụ đột xuất khác do Hiệu trưởng và Sở GD&ĐT giao', qtyReq: '100% nhiệm vụ phát sinh', qualReq: 'Đáp ứng yêu cầu tiến độ, bảo đảm an toàn, thông suốt hoạt động giáo dục', deadline: 'Đột xuất theo vụ việc', evidenceHint: 'Phiếu giao việc; Báo cáo kết quả công việc phát sinh', points: 2.0 },
    ],
  },
  {
    id: 'VT02_CS',
    code: 'VCQL 02/GD-THPT (CSVC-HS-VT)',
    title: 'Bảng 1.3. Phó Hiệu trưởng CSVC, HS, HĐGD & Văn thư — Nguyễn Thị Nhàn (PHT1.01-CS – PHT6.03-CS)',
    groupLabel: 'Nhóm 1 — Phó Hiệu trưởng (HĐTN K11: 3t + TVTL: 2t • Phụ trách Ngữ văn, Tiếng Anh, Văn phòng)',
    tasks: [
      { axis: 'T1', code: 'PHT1.01-CS', name: 'Xây dựng và điều hành Kế hoạch quản trị CSVC (33 phòng học, 09 phòng bộ môn, Thư viện chuẩn) và kế hoạch công tác học sinh', qtyReq: '01 KH CSVC & 01 KH công tác HS', qualReq: 'Khai thác hiệu quả 33 phòng học, 09 phòng bộ môn, Thư viện chuẩn mức độ 1', deadline: 'Trước 15/9', evidenceHint: 'Kế hoạch CSVC; Kế hoạch công tác học sinh được Hiệu trưởng duyệt', points: 8.5 },
      { axis: 'T1', code: 'PHT1.02-CS', name: 'Quản trị nền nếp kỷ cương học đường, xây dựng trường học an toàn và duy trì mô hình Cổng trường ATGT cho 1.448 HS', qtyReq: '100% (1.448 HS) ký cam kết', qualReq: 'Không để xảy ra bạo lực học đường, TNGT nghiêm trọng; trật tự an toàn tuyệt đối', deadline: 'Hằng ngày / 35 tuần', evidenceHint: 'Bản cam kết 1.448 HS; Nhật ký phối hợp Công an xã Nam Trực', points: 8.5 },
      { axis: 'T1', code: 'PHT1.03-CS', name: 'Trực tiếp giảng dạy HĐTN-HN Khối 11 (01 lớp, 03 tiết/tuần) và phụ trách công tác Tư vấn tâm lý học sinh (02 tiết/tuần)', qtyReq: '105 tiết HĐTN K11; hồ sơ TVTL', qualReq: 'Tiết học sinh động; hồ sơ tư vấn bảo mật tuyệt đối thông tin riêng tư của HS', deadline: '35 tuần / Thường xuyên', evidenceHint: 'Sổ đầu bài lớp 11; Giáo án HĐTN-HN số hóa; Sổ nhật ký phòng TVTL', points: 8.0 },
      { axis: 'T2', code: 'PHT2.01-CS', name: 'Chỉ đạo thực hiện chương trình Hoạt động trải nghiệm, hướng nghiệp (105 tiết/năm/khối) và tổ chức chuyên đề trải nghiệm toàn trường', qtyReq: '33 lớp học đủ 105 tiết/năm', qualReq: '100% các lớp học đủ số tiết; chuyên đề ý nghĩa; đánh giá HS khách quan', deadline: 'Tháng 9 & hằng tuần', evidenceHint: 'Kế hoạch tổ chức HĐTN-HN; Bảng điểm đánh giá HĐTN-HN trên VnEdu', points: 3.5 },
      { axis: 'T2', code: 'PHT2.02-CS', name: 'Quản lý hồ sơ rèn luyện học sinh 33 lớp; trực tiếp chỉ đạo công tác Văn thư - Lưu trữ, quản lý con dấu, chứng thư số (NĐ 30/2020)', qtyReq: '100% văn bản đi/đến & hồ sơ HS', qualReq: 'Xử lý kịp thời đúng NĐ 30/2020/NĐ-CP; quản lý con dấu chặt chẽ; số hóa lưu trữ', deadline: 'Thường xuyên / HK', evidenceHint: 'Sổ rèn luyện HS; Phần mềm iOffice; Sổ văn bản đi/đến; Biên bản KT văn thư', points: 3.5 },
      { axis: 'T2', code: 'PHT2.03-CS', name: 'Chỉ đạo công tác Y tế trường học, quản lý hồ sơ theo dõi sức khỏe và Bảo hiểm y tế (BHYT) đạt 100% (1.448 HS)', qtyReq: '100% (1.448 HS) tham gia BHYT', qualReq: '100% học sinh chăm sóc sức khỏe ban đầu; xử lý sơ cấp cứu kịp thời', deadline: 'Hằng tháng / Học kỳ', evidenceHint: 'Danh sách cấp thẻ BHYT học sinh; Sổ theo dõi khám sức khỏe định kỳ', points: 3.0 },
      { axis: 'T3', code: 'PHT3.01-CS', name: 'Điều hành hoạt động 09 Câu lạc bộ sở thích, hội thi văn nghệ (Giai điệu Tuổi hồng/20-11), diễn đàn học đường và công tác Đoàn TN', qtyReq: '09 CLB; thu hút > 85% HS', qualReq: 'Tạo sân chơi lành mạnh, rèn luyện kỹ năng mềm, lan tỏa năng lượng tích cực', deadline: 'Định kỳ tháng / Sự kiện', evidenceHint: 'QD thành lập 09 CLB; Kế hoạch hội thi văn nghệ; Video/Hình ảnh sự kiện', points: 4.0 },
      { axis: 'T3', code: 'PHT3.02-CS', name: 'Chỉ đạo phong trào thi đua xây dựng trường học Xanh - Sạch - Đẹp - An toàn - Hạnh phúc giữa 33 lớp', qtyReq: '33 phòng học & khu vệ sinh sạch', qualReq: '100% phòng học và khu vệ sinh sạch sẽ, không mùi hôi; khuôn viên phong quang', deadline: 'Hằng tuần / Học kỳ', evidenceHint: 'Bảng xếp loại thi đua tuần của Đoàn trường; Biên bản kiểm tra VSMT', points: 3.0 },
      { axis: 'T3', code: 'PHT3.03-CS', name: 'Chỉ đạo công tác chủ nhiệm 33 lớp, tổ chức Hội thi GVCN giỏi và trực tiếp giao việc, đánh giá 03 Tổ trưởng phụ trách (Văn, Anh, VP)', qtyReq: '33 GVCN; 03 Tổ trưởng phụ trách', qualReq: 'Giao ban GVCN hằng tháng; đánh giá 03 Tổ trưởng công tâm, đúng tiến độ', deadline: 'Hằng tháng / HK II', evidenceHint: 'Biên bản giao ban GVCN; QD GVCN giỏi; Phiếu đánh giá BM 02 & BM 03', points: 3.0 },
      { axis: 'T4', code: 'PHT4.01-CS', name: 'Quản lý bảo dưỡng định kỳ hệ thống điện, nước, máy tính và cơ sở vật chất 33 phòng học (khắc phục hư hỏng trong 24 giờ)', qtyReq: '33 phòng học; xử lý ≤ 24h', qualReq: 'Khắc phục hư hỏng điện nước trong vòng 24 giờ; bảo đảm an toàn điện tuyệt đối', deadline: 'Trước khai giảng & kỳ', evidenceHint: 'Phiếu đề xuất sửa chữa; Biên bản nghiệm thu sửa chữa CSVC', points: 4.0 },
      { axis: 'T4', code: 'PHT4.02-CS', name: 'Quản trị và phát triển hoạt động Thư viện trường học đạt chuẩn mức độ 1, phát triển văn hóa đọc cho học sinh', qtyReq: 'Thư viện chuẩn mức độ 1', qualReq: 'Bổ sung xuất bản phẩm tham khảo mới, phục vụ kịp thời GV và HS', deadline: 'Hằng tuần', evidenceHint: 'Sổ theo dõi bạn đọc; Sổ mượn trả sách; Biên bản kiểm kê thư viện', points: 3.0 },
      { axis: 'T4', code: 'PHT4.03-CS', name: 'Tham mưu bồi dưỡng nâng cao chất lượng phục vụ cho nhân viên văn phòng, y tế, thư viện, bảo vệ, tạp vụ', qtyReq: '100% nhân sự hỗ trợ phục vụ', qualReq: 'Thực hiện nghiêm ngày công, giờ công, thái độ phục vụ tận tình, chuẩn mực', deadline: 'Hằng quý / Năm học', evidenceHint: 'Phiếu đánh giá nhân viên phục vụ định kỳ; Biên bản họp Tổ Văn phòng', points: 3.0 },
      { axis: 'T5', code: 'PHT5.01-CS', name: 'Ứng dụng công nghệ số trong quản lý nền nếp học sinh và kết nối trực tuyến với cha mẹ học sinh (VnEdu, Cổng TTĐT, Fanpage)', qtyReq: '100% phụ huynh nhận thông tin', qualReq: 'Cập nhật kịp thời chuyên cần, rèn luyện học sinh trong ngày qua hệ thống số', deadline: 'Hằng ngày / Tuần', evidenceHint: 'Báo cáo tương tác trên VnEdu; Lịch sử thông báo Cổng TTĐT/Fanpage', points: 4.0 },
      { axis: 'T5', code: 'PHT5.02-CS', name: 'Nghiên cứu giải pháp đổi mới công tác giáo dục kỹ năng sống, phòng ngừa bạo lực học đường (Chuyên đề / SKKN)', qtyReq: '01 Chuyên đề / SKKN kỹ năng sống', qualReq: 'Được Hội đồng trường nghiệm thu, tác động tích cực chuyển biến HS chưa ngoan', deadline: 'Trước 20/5/2027', evidenceHint: 'Báo cáo chuyên đề Kỹ năng sống; Bản thuyết minh SKKN', points: 4.0 },
      { axis: 'T6', code: 'PHT6.01-CS', name: 'Trực tiếp kiểm tra vệ sinh môi trường, an toàn trường học, PCCC, kiểm tra xác suất minh chứng Điều 35 và thẩm định 03 Tổ phụ trách', qtyReq: '≥ 01 lần/quý/tổ; 03 Tổ phụ trách', qualReq: 'Xử lý kịp thời nguy cơ mất an toàn; thẩm định Mẫu TC-05/06 công tâm, đúng chuẩn', deadline: 'Hằng tuần / Quý', evidenceHint: 'Sổ trực tuần BGH; Biên bản kiểm tra Điều 35; Mẫu TC-06 (Văn, Anh, VP)', points: 2.5 },
      { axis: 'T6', code: 'PHT6.02-CS', name: 'Tổng hợp báo cáo công tác học sinh, an ninh trật tự, y tế học đường và công tác văn thư lưu trữ gửi Sở GD&ĐT', qtyReq: '100% báo cáo định kỳ & đột xuất', qualReq: 'Báo cáo trung thực, đầy đủ; báo cáo đột xuất kịp thời trong vòng 02 giờ', deadline: 'Hằng tháng / Quý', evidenceHint: 'Văn bản báo cáo gửi Sở GD&ĐT và Công an xã Nam Trực', points: 2.5 },
      { axis: 'T6', code: 'PHT6.03-CS', name: 'Thực hiện các nhiệm vụ đột xuất khác do Hiệu trưởng và cấp có thẩm quyền giao', qtyReq: '100% nhiệm vụ phát sinh', qualReq: 'Bảo đảm an toàn tuyệt đối cho học sinh và uy tín của nhà trường', deadline: 'Đột xuất theo vụ việc', evidenceHint: 'Phiếu giao việc; Báo cáo kết quả thực hiện nhiệm vụ', points: 2.0 },
    ],
  },
  {
    id: 'VT03',
    code: 'VCQL 03/GD-THPT (TTCM)',
    title: 'Bảng 2.1. Tổ trưởng Tổ chuyên môn — Chuẩn Thông tư 99/2026 (TT1.01-CM – TT6.03-CM)',
    groupLabel: 'Nhóm 1 — Viên chức quản lý cấp tổ (06 TTCM • Định mức chuẩn 15 tiết/tuần)',
    tasks: [
      { axis: 'T1', code: 'TT1.01-CM', name: 'Trực tiếp giảng dạy bộ môn theo định mức đã giảm trừ nhiệm vụ quản lý tổ theo Thông tư 99/2026/TT-BGDĐT (chuẩn 15 tiết/tuần = 525 tiết/năm)', qtyReq: '100% tiết dạy theo PPCT (15t/tuần)', qualReq: 'Giảng dạy đúng tiến độ, đổi mới phương pháp; phổ điểm đạt chỉ tiêu trường giao', deadline: '35 tuần thực học', evidenceHint: 'Sổ đầu bài điện tử VnEdu; Kế hoạch bài dạy ký số; Bảng điểm', points: 10.0 },
      { axis: 'T1', code: 'TT1.02-CM', name: 'Xây dựng Kế hoạch bài dạy (giáo án) số hóa của cá nhân theo tiến trình 4 hoạt động', qtyReq: '100% KHBD ký số trước 01 tuần', qualReq: 'Đạt yêu cầu chuyên môn Bộ GD&ĐT; tích hợp công cụ số và học liệu trực quan', deadline: 'Trước 01 tuần lên lớp', evidenceHint: 'Kế hoạch bài dạy ký số trên hệ thống VnEdu / OneDrive', points: 8.0 },
      { axis: 'T1', code: 'TT1.03-CM', name: 'Kiểm tra, đánh giá thường xuyên, định kỳ và quản lý học sinh các lớp giảng dạy (và nhiệm vụ kiêm nhiệm GVCN/HSG/KHKT nếu có)', qtyReq: '100% đầu điểm cập nhật đúng hạn', qualReq: 'Chấm bài khách quan, sửa lỗi chi tiết; khớp đúng số liệu trên VnEdu', deadline: 'Hằng tuần / Đợt KTĐK', evidenceHint: 'Sổ theo dõi đánh giá HS; Dữ liệu điểm VnEdu; Sổ chủ nhiệm', points: 7.0 },
      { axis: 'T2', code: 'TT2.01-CM', name: 'Xây dựng Kế hoạch giáo dục của tổ chuyên môn và kế hoạch dạy học môn học 35 tuần', qtyReq: '01 KHGD tổ & KH dạy học các khối', qualReq: 'Bám sát CT GDPT 2018 và KHGD 229/KH-THPTNT; được BGH ký phê duyệt', deadline: 'Trước 15/9 hằng năm', evidenceHint: 'Kế hoạch giáo dục tổ chuyên môn đã ký số phê duyệt', points: 2.5 },
      { axis: 'T2', code: 'TT2.02-CM', name: 'Tham mưu phương án phân công chuyên môn, giảng dạy, kiêm nhiệm và TKB của tổ', qtyReq: '100% giáo viên trong tổ', qualReq: 'Công bằng, hợp lý, đúng định mức giờ dạy Thông tư 99 và năng lực sở trường', deadline: 'Tháng 8 & đầu HK II', evidenceHint: 'Bảng phân công nhiệm vụ tổ; Ý kiến thẩm định của PHT CM', points: 2.5 },
      { axis: 'T2', code: 'TT2.03-CM', name: 'Theo dõi, kiểm soát tiến độ thực hiện chương trình 35 tuần; điều hành dạy bù, dạy thay trong tổ', qtyReq: '100% tiết trống bố trí dạy thay', qualReq: 'Không để cắt xén chương trình; 100% dạy thay, dạy bù được phê duyệt', deadline: 'Hằng tuần / Tháng', evidenceHint: 'Sổ báo giảng điện tử; Sổ theo dõi dạy thay, dạy bù của tổ', points: 2.5 },
      { axis: 'T2', code: 'TT2.04-CM', name: 'Đề xuất danh mục xuất bản phẩm tham khảo, học liệu số và thiết bị dạy học bộ môn', qtyReq: 'Danh mục đề xuất của tổ', qualReq: 'Đúng nhu cầu thực tế của GV và HS; khai thác an toàn, hiệu quả CSVC', deadline: 'Đầu năm / Học kỳ', evidenceHint: 'Tờ trình đề xuất thiết bị, học liệu của tổ có xác nhận BGH', points: 2.5 },
      { axis: 'T3', code: 'TT3.01-CM', name: 'Thẩm định, kiểm duyệt Kế hoạch bài dạy (giáo án) của giáo viên trong tổ định kỳ 2 tuần/lần', qtyReq: '100% giáo án thành viên tổ', qualReq: 'Nhận xét cụ thể, chỉ rõ ưu điểm và tồn tại; bảo đảm pháp lý trước khi dạy', deadline: '2 tuần / lần', evidenceHint: 'Lịch sử ký duyệt giáo án số trên hệ thống VnEdu của Trường', points: 2.5 },
      { axis: 'T3', code: 'TT3.02-CM', name: 'Chủ trì xây dựng ma trận, đặc tả và ngân hàng đề kiểm tra định kỳ chung của trường', qtyReq: 'Bộ ma trận, đặc tả & đề GK, CK', qualReq: 'Đề ra đúng ma trận đặc tả, phân hóa cao, bảo mật tuyệt đối', deadline: 'Giữa & Cuối mỗi HK', evidenceHint: 'Bộ đề thi gốc, bản đặc tả có chữ ký Tổ trưởng và PHT CM', points: 2.5 },
      { axis: 'T3', code: 'TT3.03-CM', name: 'Chủ trì chấm chéo tập trung, phân tích kết quả phổ điểm và đề xuất giải pháp cải thiện chất lượng', qtyReq: 'Báo cáo phân tích phổ điểm', qualReq: 'Phân tích rõ nguyên nhân điểm thấp; xác định danh sách HS cần phụ đạo', deadline: 'Sau mỗi đợt KTĐK', evidenceHint: 'Báo cáo phân tích phổ điểm của tổ; Biên bản họp rút kinh nghiệm', points: 2.5 },
      { axis: 'T3', code: 'TT3.04-CM', name: 'Chỉ đạo kế hoạch phụ đạo học sinh chưa đạt và kế hoạch ôn thi tốt nghiệp THPT Khối 12', qtyReq: 'KH phụ đạo & ôn tập 3 đối tượng K12', qualReq: 'Học sinh yếu có tiến bộ; kết quả thi thử TN THPT đạt mục tiêu trường giao', deadline: 'Hằng tháng / Học kỳ', evidenceHint: 'Kế hoạch phụ đạo; Danh sách lớp ôn Buổi 2; Bảng điểm thi thử', points: 2.5 },
      { axis: 'T4', code: 'TT4.01-CM', name: 'Điều hành sinh hoạt tổ chuyên môn định kỳ (ít nhất 2 tuần/lần; tối thiểu 18 buổi/năm)', qtyReq: '≥ 18 buổi SHCM/năm', qualReq: 'Sinh hoạt đúng lịch, trọng tâm học thuật; 100% thành viên tham dự đầy đủ', deadline: '2 tuần / lần', evidenceHint: 'Sổ nghị quyết tổ chuyên môn; Biên bản các buổi họp tổ định kỳ', points: 3.0 },
      { axis: 'T4', code: 'TT4.02-CM', name: 'Tổ chức dự giờ, hội giảng và hỗ trợ bồi dưỡng nâng cao năng lực sư phạm cho tổ viên', qtyReq: 'Mỗi GV dự giờ ≥ 2 tiết/HK', qualReq: 'Đánh giá giờ dạy công tâm, chỉ ra biện pháp đổi mới sáng tạo', deadline: 'Thường xuyên trong kỳ', evidenceHint: 'Phiếu đánh giá giờ dạy; Biên bản nhận xét tiết dạy của tổ', points: 2.5 },
      { axis: 'T4', code: 'TT4.03-CM', name: 'Đôn đốc hoàn thành Bồi dưỡng thường xuyên (BDTX) và đánh giá chuẩn nghề nghiệp giáo viên trên TEMIS', qtyReq: '100% GV hoàn thành BDTX', qualReq: 'Đánh giá đúng thực chất, khách quan, có minh chứng xác thực trên TEMIS', deadline: 'Cuối HK / Năm học', evidenceHint: 'Biên bản họp tổ đánh giá chuẩn nghề nghiệp; Dữ liệu TEMIS', points: 2.5 },
      { axis: 'T4', code: 'TT4.04-CM', name: 'Quản lý việc khai thác, sử dụng thiết bị dạy học và an toàn tại các phòng học bộ môn', qtyReq: '100% tiết thực hành đúng lịch', qualReq: 'Thiết bị sử dụng an toàn, không để thất thoát, hư hỏng', deadline: 'Hằng tuần / Tháng', evidenceHint: 'Sổ mượn thiết bị dạy học; Sổ theo dõi sử dụng phòng bộ môn', points: 2.0 },
      { axis: 'T5', code: 'TT5.01-CM', name: 'Chủ trì tổ chức sinh hoạt chuyên môn theo Nghiên cứu bài học (NCBH) (≥ 02 chuyên đề/kỳ; 04 chuyên đề/năm)', qtyReq: '04 chuyên đề NCBH/năm', qualReq: 'Đúng quy trình 4 bước của Bộ GD&ĐT; giải quyết bài toán khó về PPDH', deadline: 'Học kỳ I & Học kỳ II', evidenceHint: 'Hồ sơ chuyên đề NCBH; Kế hoạch bài dạy minh họa', points: 3.0 },
      { axis: 'T5', code: 'TT5.02-CM', name: 'Xây dựng kho học liệu số dùng chung của tổ và chỉ đạo ứng dụng công nghệ/AI trong dạy học', qtyReq: 'Kho học liệu số & sản phẩm AI', qualReq: 'Học liệu chuẩn xác, phân loại theo chủ đề; 100% GV tích cực khai thác', deadline: 'Hằng quý / Năm học', evidenceHint: 'Kho học liệu số của tổ trên OneDrive; Link chia sẻ học liệu', points: 2.5 },
      { axis: 'T5', code: 'TT5.03-CM', name: 'Nghiên cứu, tổ chức đánh giá sáng kiến kinh nghiệm (SKKN) và hướng dẫn thi KHKT/STEM', qtyReq: '01 SKKN cơ sở & dự án KHKT/STEM', qualReq: 'Sáng kiến ứng dụng thực tiễn cao; dự án STEM/KHKT hoàn thành đúng tiến độ', deadline: 'Tháng 4/2027', evidenceHint: 'Báo cáo SKKN; Hồ sơ thẩm định SKKN cấp tổ; Dự án STEM', points: 2.5 },
      { axis: 'T6', code: 'TT6.01-CM', name: 'Trực tiếp thực hiện công tác kiểm tra chuyên môn nội bộ theo kế hoạch của nhà trường', qtyReq: '≥ 02 đợt kiểm tra nội bộ/năm', qualReq: 'Đánh giá chính xác, khách quan; đôn đốc GV khắc phục triệt để hạn chế', deadline: 'Theo kế hoạch KTNB', evidenceHint: 'Biên bản kiểm tra hồ sơ chuyên môn; Sổ theo dõi KTNB của tổ', points: 2.0 },
      { axis: 'T6', code: 'TT6.02-CM', name: 'Thực hiện chế độ thông tin, báo cáo định kỳ của tổ gửi BGH và phục vụ công tác khảo thí', qtyReq: '100% báo cáo tháng, kỳ, năm', qualReq: 'Số liệu báo cáo chính xác tuyệt đối, nộp đúng thời hạn quy định', deadline: 'Tháng, Quý, Học kỳ', evidenceHint: 'Văn bản báo cáo của tổ; Xác nhận nộp báo cáo trên iOffice', points: 2.5 },
      { axis: 'T6', code: 'TT6.03-CM', name: 'Thực hiện theo dõi, chấm điểm KPI quý cho tổ viên (kể cả NV Thư viện/Thiết bị thuộc tổ), tự đánh giá tổ (TC-06) và nhiệm vụ đột xuất', qtyReq: 'Bảng điểm KPI Q1, Q2, Q3 & TC-06', qualReq: 'Chấm điểm công tâm, bám sát minh chứng trực tuyến; không có khiếu nại', deadline: '25/12, 19/3, 08/6', evidenceHint: 'Bảng chấm điểm KPI quý BM 03; Mẫu TC-06; Phiếu giao việc đột xuất', points: 2.5 },
    ],
  },
  {
    id: 'VT04',
    code: 'VCQL 03 / VCHT12 (TTVP)',
    title: 'Bảng 2.3. Tổ trưởng Tổ Văn phòng — Lê Thị Thịnh (TTVP1.01 – TTVP6.03)',
    groupLabel: 'Nhóm 1 — Viên chức quản lý Tổ Văn phòng (40 giờ/tuần theo Điều 4 TT 99)',
    tasks: [
      { axis: 'T1', code: 'TTVP1.01', name: 'Trực tiếp thực thi nhiệm vụ chuyên môn nghiệp vụ Kế toán trưởng / phụ trách kế toán trường học', qtyReq: '100% chứng từ, sổ sách kế toán', qualReq: 'Số liệu khớp đúng tuyệt đối; tuân thủ nghiêm Luật Ngân sách, Luật Kế toán', deadline: 'Hằng ngày / Tháng', evidenceHint: 'Hệ thống sổ sách kế toán; Báo cáo tài chính; Chứng từ thanh quyết toán', points: 10.0 },
      { axis: 'T1', code: 'TTVP1.02', name: 'Quản trị, điều hành thông suốt các hoạt động hành chính, phục vụ và hỗ trợ giáo dục cho 33 lớp', qtyReq: '100% điều kiện điện, nước, vệ sinh', qualReq: 'Không gián đoạn dạy học; xử lý sự cố cơ sở vật chất trong vòng 24 giờ', deadline: 'Hằng ngày / Tuần', evidenceHint: 'Nhật ký vận hành công sở; Phiếu tiếp nhận xử lý yêu cầu phục vụ', points: 8.0 },
      { axis: 'T1', code: 'TTVP1.03', name: 'Quản lý, kiểm soát tính pháp lý và độ chính xác của các hồ sơ trình Hiệu trưởng ký ban hành', qtyReq: '100% văn bản, tờ trình, hợp đồng', qualReq: 'Thể thức văn bản chuẩn theo NĐ 30/2020/NĐ-CP; nội dung chặt chẽ pháp lý', deadline: 'Thường xuyên', evidenceHint: 'Văn bản đi phát hành; Phiếu trình giải quyết công việc có chữ ký kiểm soát', points: 7.0 },
      { axis: 'T2', code: 'TTVP2.01', name: 'Xây dựng Kế hoạch hoạt động của Tổ Văn phòng năm học 2026 - 2027 và lịch công tác tuần/tháng (VP01 – VP12)', qtyReq: '01 KH năm học; 02 KH học kỳ', qualReq: 'Xác định rõ tiến độ 12 đầu việc VP01–VP12; phân công cụ thể từng nhân viên', deadline: 'Trước 15/9', evidenceHint: 'Kế hoạch hoạt động Tổ Văn phòng được Hiệu trưởng phê duyệt', points: 2.5 },
      { axis: 'T2', code: 'TTVP2.02', name: 'Tham mưu phương án phân công nhiệm vụ, ca trực, ngày công, giờ công cho nhân viên tổ (24/24h, lễ tết)', qtyReq: '100% ca trực bảo vệ, phục vụ', qualReq: 'Bố trí nhân lực hợp lý, đúng vị trí việc làm; bảo đảm trực gác an toàn', deadline: 'Tháng 8 & đầu các kỳ', evidenceHint: 'Bảng phân công nhiệm vụ Tổ Văn phòng; Lịch trực bảo vệ, phục vụ', points: 2.5 },
      { axis: 'T2', code: 'TTVP2.03', name: 'Đôn đốc, kiểm tra công tác quản lý hồ sơ học bạ, sổ đăng bộ, hồ sơ tuyển sinh 33 lớp (1.448 HS)', qtyReq: '100% sổ đăng bộ & học bạ số', qualReq: 'Dữ liệu học sinh khớp đúng 100% giữa hồ sơ gốc và CSDL ngành', deadline: 'Hằng tháng / Học kỳ', evidenceHint: 'Sổ đăng bộ; Sổ cấp phát bằng TN; Hồ sơ lưu trữ Giáo vụ', points: 2.5 },
      { axis: 'T2', code: 'TTVP2.04', name: 'Chỉ đạo công tác kiểm kê tài sản, cơ sở vật chất, thiết bị dạy học định kỳ (2 lần/năm: tháng 12/2026 & 5/2027)', qtyReq: '02 Biên bản kiểm kê tài sản/năm', qualReq: 'Số liệu kiểm kê khớp đúng giữa thực tế và sổ sách kế toán', deadline: 'Tháng 12/26 & 5/27', evidenceHint: 'Biên bản kiểm kê tài sản toàn trường; Báo cáo hiện trạng CSVC', points: 2.5 },
      { axis: 'T3', code: 'TTVP3.01', name: 'Đôn đốc, kiểm tra công tác Văn thư - Lưu trữ, bảo quản an toàn con dấu và chứng thư số', qtyReq: '100% văn bản chuyển giao trong ngày', qualReq: 'Đóng dấu đúng thẩm quyền; không lộ lọt thông tin mật; quản lý ký số chặt chẽ', deadline: 'Hằng ngày', evidenceHint: 'Sổ đăng ký văn bản đi/đến; Sổ theo dõi sử dụng con dấu', points: 2.5 },
      { axis: 'T3', code: 'TTVP3.02', name: 'Điều hành công tác phục vụ hậu cần cho các kỳ thi tuyển sinh lớp 10, tốt nghiệp THPT và hội nghị', qtyReq: '100% kỳ thi & hội nghị', qualReq: 'Hoàn thành trước ngày thi tối thiểu 01 ngày; không thiếu sót CSVC, điện nước', deadline: 'Theo các đợt thi', evidenceHint: 'Biên bản bàn giao CSVC phục vụ hội đồng thi; Quyết định phân công', points: 2.5 },
      { axis: 'T3', code: 'TTVP3.03', name: 'Giám sát công tác vệ sinh môi trường, an toàn trường học, PCCC và trật tự cổng trường', qtyReq: '33 phòng học & khuôn viên sạch', qualReq: 'Không để xảy ra cháy nổ, ngộ độc thực phẩm hay mất cắp tài sản', deadline: 'Hằng ngày / Tuần', evidenceHint: 'Nhật ký kiểm tra vệ sinh môi trường; Biên bản kiểm tra PCCC', points: 2.5 },
      { axis: 'T3', code: 'TTVP3.04', name: 'Phối hợp giám sát công tác Y tế trường học, chăm sóc sức khỏe học sinh (1.448 HS) và công tác học đường', qtyReq: '100% HS theo dõi sức khỏe ban đầu', qualReq: 'Tủ thuốc đủ cơ số thuốc sơ cấp cứu; xử lý kịp thời các ca ốm đau, chấn thương', deadline: 'Thường xuyên', evidenceHint: 'Sổ theo dõi khám sức khỏe học sinh; Nhật ký phòng Y tế', points: 2.5 },
      { axis: 'T4', code: 'TTVP4.01', name: 'Tổ chức sinh hoạt Tổ Văn phòng định kỳ (ít nhất 01 lần/tháng; tối thiểu 10 buổi/năm)', qtyReq: '≥ 10 buổi sinh hoạt Tổ VP/năm', qualReq: 'Đánh giá thẳng thắn kết quả từng vị trí; xây dựng khối đoàn kết trong tổ', deadline: 'Hằng tháng', evidenceHint: 'Sổ biên bản họp Tổ Văn phòng; Lịch công tác tháng của tổ', points: 3.5 },
      { axis: 'T4', code: 'TTVP4.02', name: 'Đôn đốc nhân viên tổ tự học, bồi dưỡng chuyên môn nghiệp vụ và văn hóa công sở', qtyReq: '100% nhân viên hoàn thành BDTX', qualReq: 'Thái độ phục vụ giáo viên, học sinh, phụ huynh tận tình, lịch sự, văn minh', deadline: 'Thường xuyên', evidenceHint: 'Chứng nhận tập huấn nghiệp vụ; Phiếu phản hồi sự hài lòng', points: 3.5 },
      { axis: 'T4', code: 'TTVP4.03', name: 'Giám sát việc thực hiện ngày công, giờ công và kỷ luật lao động của viên chức, nhân viên hợp đồng', qtyReq: '100% bảng chấm công hằng tháng', qualReq: 'Chấm công chính xác, trung thực; đôn đốc nhân viên làm việc đúng vị trí', deadline: 'Hằng tháng', evidenceHint: 'Bảng chấm công lao động hằng tháng của tổ (Lưu VP, Kế toán)', points: 3.0 },
      { axis: 'T5', code: 'TTVP5.01', name: 'Chủ trì chuẩn hóa hệ thống biểu mẫu hành chính, đơn từ và quy trình nghiệp vụ nội bộ của trường', qtyReq: 'Bộ biểu mẫu hành chính điện tử', qualReq: 'Rút ngắn thời gian xử lý thủ tục cho GV, HS; giảm sai sót hồ sơ', deadline: 'Trước 30/11', evidenceHint: 'Bộ biểu mẫu chuẩn được ban hành; Cổng thông tin điện tử trường', points: 3.0 },
      { axis: 'T5', code: 'TTVP5.02', name: 'Đôn đốc số hóa hồ sơ lưu trữ và vận hành hiệu quả các phần mềm quản lý hành chính, MISA, CSDL ngành', qtyReq: '100% hồ sơ lưu trữ số hóa', qualReq: 'Tra cứu tài liệu nhanh chóng; dữ liệu CSDL ngành, VnEdu cập nhật đúng hạn', deadline: 'Hằng ngày', evidenceHint: 'Kho lưu trữ số hóa; Dữ liệu đồng bộ trên CSDL ngành & MISA', points: 2.5 },
      { axis: 'T5', code: 'TTVP5.03', name: 'Nghiên cứu, đề xuất sáng kiến cải tiến công tác quản trị văn phòng hoặc quy trình công tác công sở', qtyReq: '01 SKKN / giải pháp hành chính', qualReq: 'Đem lại hiệu quả định lượng rõ rệt: tiết kiệm thời gian, VPP hoặc chi phí', deadline: 'Tháng 4/2027', evidenceHint: 'Báo cáo sáng kiến kinh nghiệm; Quyết định công nhận SKKN cấp trường', points: 2.5 },
      { axis: 'T6', code: 'TTVP6.01', name: 'Chủ trì theo dõi, chấm điểm KPI quý cho nhân viên thuộc Tổ Văn phòng (Biểu mẫu 03)', qtyReq: '100% VC & HĐLĐ Tổ Văn phòng', qualReq: 'Đánh giá công tâm, khách quan, bám sát sản phẩm đầu ra và minh chứng', deadline: '25/12, 19/3, 08/6', evidenceHint: 'Bảng tính điểm KPI quý của các nhân viên Tổ VP', points: 2.5 },
      { axis: 'T6', code: 'TTVP6.02', name: 'Tổng hợp, hoàn thiện hồ sơ tự đánh giá của Tổ Văn phòng (Mẫu TC-02, TC-03, TC-04, TC-06) và nộp báo cáo định kỳ cho BGH', qtyReq: 'Bộ hồ sơ tự đánh giá Tổ VP', qualReq: 'Đầy đủ minh chứng kiểm chứng; báo cáo số liệu chính xác, kịp thời', deadline: 'Chậm nhất 05/6/2027', evidenceHint: 'Bộ hồ sơ tự đánh giá Tổ Văn phòng; Báo cáo tổng kết năm học', points: 2.5 },
      { axis: 'T6', code: 'TTVP6.03', name: 'Giúp Hiệu trưởng tổng hợp hồ sơ xếp loại toàn trường (Mẫu TC-05, Biểu mẫu 06) và thực hiện nhiệm vụ đột xuất', qtyReq: 'Bảng tổng hợp 07 Tổ & 84 CBGVNV', qualReq: 'Tổng hợp số liệu chính xác, đối chiếu chuẩn tỷ lệ khống chế xuất sắc', deadline: 'Tháng 6/2027 & Đột xuất', evidenceHint: 'Bảng tổng hợp kết quả xếp loại; Biên bản họp tập thể lãnh đạo', points: 2.0 },
    ],
  },
  {
    id: 'VT05',
    code: 'VCQL 04/GD-THPT (TPCM)',
    title: 'Bảng 2.2. Phó Tổ trưởng chuyên môn — Chuẩn Thông tư 99/2026 (TP1.01-CM – TP6.03-CM)',
    groupLabel: 'Nhóm 1 — Phó Tổ trưởng chuyên môn (05 TPCM • Định mức chuẩn 17 tiết/tuần)',
    tasks: [
      { axis: 'T1', code: 'TP1.01-CM', name: 'Trực tiếp giảng dạy bộ môn theo định mức đã giảm trừ nhiệm vụ quản lý tổ phó theo Thông tư 99/2026/TT-BGDĐT (chuẩn 17 tiết/tuần = 595 tiết/năm)', qtyReq: '100% tiết dạy theo PPCT (17t/tuần)', qualReq: 'Dạy đủ số tiết, đúng phân phối chương trình; học sinh đạt chuẩn cần đạt', deadline: '35 tuần thực học', evidenceHint: 'Sổ đầu bài điện tử VnEdu; Lịch báo giảng; Kế hoạch bài dạy ký số', points: 11.0 },
      { axis: 'T1', code: 'TP1.02-CM', name: 'Xây dựng Kế hoạch bài dạy (giáo án) số hóa cá nhân theo tiến trình 4 hoạt động (và nhiệm vụ kiêm nhiệm GVCN/HSG/CNTT nếu có)', qtyReq: '100% KHBD ký số trước 01 tuần', qualReq: 'Đúng định hướng đổi mới phương pháp; có hệ thống câu hỏi, phiếu học tập phân hóa', deadline: 'Trước 01 tuần lên lớp', evidenceHint: 'Kế hoạch bài dạy ký số duyệt trên VnEdu; Hồ sơ kiêm nhiệm', points: 7.5 },
      { axis: 'T1', code: 'TP1.03-CM', name: 'Kiểm tra, đánh giá học sinh; vào điểm số VnEdu các lớp giảng dạy đúng quy chế', qtyReq: '100% điểm TX, GK, CK đúng hạn', qualReq: 'Chấm bài khách quan, trả bài đúng lịch; không sai lệch điểm trên VnEdu', deadline: 'Hằng tuần / Đợt thi', evidenceHint: 'Sổ theo dõi đánh giá học sinh; Dữ liệu điểm trên VnEdu', points: 6.5 },
      { axis: 'T2', code: 'TP2.01-CM', name: 'Giúp Tổ trưởng xây dựng kế hoạch dạy học nhóm phân môn/chuyên đề được phân công phụ trách', qtyReq: 'Bản KH dạy học nhóm môn', qualReq: 'Khớp khung thời gian năm học; phối hợp chặt chẽ giáo viên nhóm môn', deadline: 'Trước 15/9', evidenceHint: 'Bản Kế hoạch nhóm môn đã duyệt; Hồ sơ tổ chuyên môn', points: 3.5 },
      { axis: 'T2', code: 'TP2.02-CM', name: 'Theo dõi nền nếp chuyên môn, đôn đốc việc thực hiện tiến độ chương trình của nhóm môn', qtyReq: '100% tiết dạy nhóm môn', qualReq: 'Nắm chắc tình hình dạy học hằng tuần; báo cáo kịp thời trường hợp chậm tiến độ', deadline: 'Hằng tuần / Tháng', evidenceHint: 'Sổ theo dõi nền nếp của tổ; Biên bản họp nhóm chuyên môn', points: 3.5 },
      { axis: 'T2', code: 'TP2.03-CM', name: 'Phối hợp rà soát, đề xuất trang thiết bị dạy học và bảo quản học liệu nhóm phân môn', qtyReq: 'Danh mục đề xuất thiết bị nhóm môn', qualReq: 'Thiết bị đề xuất sát nội dung bài học; hỗ trợ giáo viên chuẩn bị thực hành', deadline: 'Đầu năm / Học kỳ', evidenceHint: 'Phiếu đề xuất thiết bị của nhóm môn (Lưu Tổ Thiết bị, Tổ CM)', points: 3.0 },
      { axis: 'T3', code: 'TP3.01-CM', name: 'Giúp Tổ trưởng kiểm tra Kế hoạch bài dạy (giáo án) của giáo viên trong nhóm môn phụ trách (2 tuần/lần)', qtyReq: '100% giáo án số nhóm môn', qualReq: 'Nhận xét chi tiết, nhắc nhở kịp thời giáo viên chưa ký số đúng hạn', deadline: '2 tuần / lần', evidenceHint: 'Nhật ký kiểm tra giáo án của tổ phó; Xác nhận trên VnEdu', points: 2.5 },
      { axis: 'T3', code: 'TP3.02-CM', name: 'Tham gia rà soát ma trận, đặc tả và thẩm định đề kiểm tra định kỳ của nhóm môn', qtyReq: '100% đề kiểm tra GK, CK nhóm môn', qualReq: 'Đề thi bám sát chuẩn kiến thức, không sai sót khoa học, bảo mật tuyệt đối', deadline: 'Trước mỗi đợt kiểm tra', evidenceHint: 'Biên bản rà soát đề thi nhóm môn; Bản đặc tả đề kiểm tra', points: 2.5 },
      { axis: 'T3', code: 'TP3.03-CM', name: 'Trực tiếp tham gia phụ đạo học sinh yếu hoặc bồi dưỡng học sinh giỏi/ôn thi tốt nghiệp THPT', qtyReq: '100% lịch phụ đạo / HSG / ôn thi', qualReq: 'Giúp học sinh yếu nắm kiến thức căn bản; nâng cao tỷ lệ điểm khá, giỏi', deadline: 'Hằng tuần / Học kỳ', evidenceHint: 'Sổ theo dõi học sinh phụ đạo/ôn thi/HSG; Danh sách điểm thi thử', points: 2.5 },
      { axis: 'T3', code: 'TP3.04-CM', name: 'Kiểm tra việc khai thác thiết bị và an toàn phòng học bộ môn thuộc nhóm phân môn', qtyReq: '100% tiết thực hành có mượn TBDH', qualReq: 'Học sinh tuân thủ nội quy an toàn phòng thí nghiệm', deadline: 'Định kỳ hằng tháng', evidenceHint: 'Sổ mượn thiết bị nhóm môn; Sổ nhật ký phòng học bộ môn', points: 2.5 },
      { axis: 'T4', code: 'TP4.01-CM', name: 'Tham gia tổ chức và duy trì nền nếp các buổi sinh hoạt tổ chuyên môn định kỳ (2 tuần/lần)', qtyReq: '100% buổi SHCM tổ', qualReq: 'Chuẩn bị nội dung SHCM cho nhóm phân môn; điều hành thảo luận khi ủy quyền', deadline: '2 tuần / lần', evidenceHint: 'Biên bản họp tổ chuyên môn; Sổ tay công tác của tổ phó', points: 3.5 },
      { axis: 'T4', code: 'TP4.02-CM', name: 'Thực hiện dự giờ đồng nghiệp (≥ 10 tiết/năm), hỗ trợ giáo viên mới và tham gia BDTX trên TEMIS đầy đủ', qtyReq: '≥ 10 tiết dự giờ/năm & 100% TEMIS', qualReq: 'Góp ý chân thành, mang tính xây dựng cao; cập nhật đầy đủ minh chứng BDTX', deadline: 'Hằng tháng / Học kỳ', evidenceHint: 'Sổ dự giờ cá nhân; Chứng nhận hoàn thành BDTX trên TEMIS', points: 3.5 },
      { axis: 'T4', code: 'TP4.03-CM', name: 'Theo dõi ngày công, giờ công và phối hợp điều hành lịch dạy thay trong nhóm môn', qtyReq: '100% lịch dạy thay nhóm môn', qualReq: 'Kịp thời thông báo lịch dạy thay; không để lớp học bị trống tiết', deadline: 'Hằng tuần', evidenceHint: 'Bảng theo dõi nề nếp chuyên môn; Giấy xin nghỉ và lịch dạy thay', points: 3.0 },
      { axis: 'T5', code: 'TP5.01-CM', name: 'Chủ trì hoặc trực tiếp dạy thể nghiệm ít nhất 01 chuyên đề Nghiên cứu bài học/năm', qtyReq: '01 KHBD thể nghiệm NCBH/năm', qualReq: 'Tiết dạy thể nghiệm áp dụng thành công phương pháp mới, học sinh chủ động', deadline: 'Trong năm học', evidenceHint: 'Kế hoạch bài dạy thể nghiệm; Biên bản sinh hoạt NCBH của tổ', points: 3.0 },
      { axis: 'T5', code: 'TP5.02-CM', name: 'Tham gia xây dựng học liệu số, ngân hàng câu hỏi trắc nghiệm trực tuyến cho tổ (≥ 50 câu hỏi hoặc 02 bài giảng số)', qtyReq: '≥ 50 câu trắc nghiệm / 02 bài số', qualReq: 'Câu hỏi có giải thích chi tiết, bám sát ma trận đề minh họa Bộ GD&ĐT', deadline: 'Hằng quý / Học kỳ', evidenceHint: 'Dữ liệu đóng góp trên kho học liệu số / OneDrive tổ', points: 2.5 },
      { axis: 'T5', code: 'TP5.03-CM', name: 'Nghiên cứu, áp dụng sáng kiến kinh nghiệm hoặc hướng dẫn học sinh nghiên cứu KHKT/STEM', qtyReq: '01 SKKN hoặc 01 dự án KHKT/STEM', qualReq: 'Được Hội đồng trường thẩm định đánh giá đạt yêu cầu trở lên', deadline: 'Tháng 4/2027', evidenceHint: 'Báo cáo thuyết minh SKKN; Quyết định phân công hướng dẫn KHKT', points: 2.5 },
      { axis: 'T6', code: 'TP6.01-CM', name: 'Giúp Tổ trưởng kiểm tra minh chứng trực tuyến, rà soát kết quả thực hiện nhiệm vụ của thành viên nhóm môn', qtyReq: '100% thành viên nhóm môn', qualReq: 'Đối chiếu minh chứng trung thực, chính xác phục vụ chấm KPI quý', deadline: 'Cuối mỗi Quý', evidenceHint: 'Bảng tổng hợp minh chứng nhóm môn; Phiếu chấm sơ bộ', points: 2.0 },
      { axis: 'T6', code: 'TP6.02-CM', name: 'Tham gia công tác coi thi, chấm thi các kỳ thi tuyển sinh 10, tốt nghiệp THPT, khảo sát', qtyReq: '100% lượt điều động làm thi', qualReq: 'Chấp hành nghiêm quy chế thi; bảo đảm an toàn, bảo mật và công bằng', deadline: 'Theo các đợt thi', evidenceHint: 'Quyết định điều động coi/chấm thi; Biên bản bàn giao bài thi', points: 2.5 },
      { axis: 'T6', code: 'TP6.03-CM', name: 'Báo cáo tiến độ chuyên môn nhóm phụ trách và thực hiện nhiệm vụ phát sinh BGH giao', qtyReq: '100% báo cáo & nhiệm vụ giao', qualReq: 'Nộp báo cáo cho Tổ trưởng đúng hẹn; tinh thần trách nhiệm cao', deadline: 'Tháng / Đột xuất', evidenceHint: 'Báo cáo nhóm môn; Phiếu giao việc và xác nhận hoàn thành', points: 2.5 },
    ],
  },
  {
    id: 'VT_BT',
    code: 'CMNV 01/GD-THPT (Bí thư Đoàn)',
    title: 'Vị trí KN 1. Giáo viên kiêm Bí thư Đoàn trường — Đoàn Văn Ngư (BT1.01 – BT6.04)',
    groupLabel: 'Nhóm 2 — GV kiêm Bí thư Đoàn TNCS Hồ Chí Minh (QĐ 5464 & QĐ 173)',
    tasks: [
      { axis: 'T1', code: 'BT1.01', name: 'Thực hiện nhiệm vụ giảng dạy bộ môn Công nghệ KTCN theo định mức tiết dạy (đã giảm trừ kiêm nhiệm theo TT 05/2025); xây dựng KHBD, kiểm tra đánh giá và cập nhật học bạ điện tử', qtyReq: '100% tiết dạy & học bạ VnEdu', qualReq: 'Đúng CT GDPT 2018; cập nhật điểm số, học bạ điện tử chính xác 100%, đúng hạn', deadline: 'Tuần / Học kỳ / Năm', evidenceHint: 'Thời khóa biểu, giáo án, sổ điểm/học bạ điện tử VnEdu', points: 8.5 },
      { axis: 'T1', code: 'BT1.02', name: 'Xây dựng chương trình, kế hoạch công tác Đoàn và phong trào thanh niên năm học trình Hiệu trưởng phê duyệt; chủ trì chỉ đạo toàn diện hoạt động của Đoàn TNCS Hồ Chí Minh nhà trường', qtyReq: '01 KH Đoàn năm học & Nghị quyết BCH', qualReq: 'Kế hoạch sát nhiệm vụ năm học, hướng dẫn Đoàn cấp trên; hoàn thành 100% chỉ tiêu', deadline: 'Năm học / Tháng', evidenceHint: 'Kế hoạch năm học được Hiệu trưởng duyệt, nghị quyết/biên bản họp BCH', points: 8.5 },
      { axis: 'T1', code: 'BT1.03', name: 'Chủ trì xây dựng quy chế thi đua các lớp, tiêu chuẩn tập thể tiên tiến; phối hợp quản lý nề nếp 33 lớp, thẩm định kết quả thi đua định kỳ trình PHT phụ trách duyệt', qtyReq: 'Quy chế thi đua & Bảng thi đua 33 lớp', qualReq: 'Tiêu chí công bằng, minh bạch; tổng hợp chính xác, xử lý dứt điểm phản ánh', deadline: 'Tuần / Tháng / HK', evidenceHint: 'Quy chế thi đua, bảng tổng hợp thi đua tuần/tháng/kỳ', points: 8.0 },
      { axis: 'T2', code: 'BT2.01', name: 'Phát động, duy trì các phong trào thi đua của học sinh; chỉ đạo tổ chức các ngày kỷ niệm, tháng hành động, hoạt động ngoại khóa và ngoài giờ lên lớp', qtyReq: '100% ngày lễ lớn & tháng hành động', qualReq: 'Tổ chức trang trọng, sáng tạo, an toàn, đúng định hướng giáo dục chính trị – tư tưởng', deadline: 'Đợt / Tháng', evidenceHint: 'Kế hoạch, kịch bản, báo cáo kết quả và hình ảnh hoạt động', points: 5.0 },
      { axis: 'T2', code: 'BT2.02', name: 'Quản lý, chỉ đạo định hướng hoạt động của toàn bộ 09 câu lạc bộ (CLB) học sinh; tổ chức Đại hội Đoàn trường và bình xét danh hiệu học sinh tiêu biểu', qtyReq: '09 CLB; Đại hội Đoàn & khen thưởng', qualReq: 'Các CLB hoạt động đúng tôn chỉ, đều đặn, an toàn; Đại hội đúng điều lệ', deadline: 'Học kỳ / Năm', evidenceHint: 'Kế hoạch và báo cáo CLB, hồ sơ Đại hội Đoàn, quyết định khen thưởng', points: 5.0 },
      { axis: 'T3', code: 'BT3.01', name: 'Chỉ đạo công tác phát triển đoàn viên, bồi dưỡng cảm tình Đoàn, đánh giá phân loại đoàn viên, bồi dưỡng đoàn viên ưu tú giới thiệu nguồn phát triển Đảng', qtyReq: '100% chi đoàn xếp loại & ĐV ưu tú', qualReq: 'Đúng Điều lệ Đoàn, đúng quy trình và tiêu chuẩn; nâng cao chất lượng đoàn viên', deadline: 'Đợt / Năm', evidenceHint: 'Sổ đoàn viên, nghị quyết kết nạp, hồ sơ giới thiệu đoàn viên ưu tú', points: 3.5 },
      { axis: 'T3', code: 'BT3.02', name: 'Điều hành, tập huấn nghiệp vụ cho BCH Đoàn trường, Bí thư 33 chi đoàn; phối hợp chặt chẽ với GVCN, tổ chuyên môn và phụ huynh giáo dục đạo đức học sinh', qtyReq: 'Tập huấn BCH & 33 Bí thư chi đoàn', qualReq: 'Đội ngũ cán bộ Đoàn năng động; phối hợp thông suốt với GVCN xử lý tình huống', deadline: 'Quý / Học kỳ', evidenceHint: 'Kế hoạch/biên bản tập huấn cán bộ Đoàn, biên bản họp phối hợp', points: 3.5 },
      { axis: 'T3', code: 'BT3.03', name: 'Tham gia sinh hoạt tổ chuyên môn Vật lý - CN, bồi dưỡng nâng cao trình độ chuyên môn dạy học (Bậc 3/Bậc 4) và tập huấn công tác Đoàn cấp trên', qtyReq: '100% chương trình bồi dưỡng', qualReq: 'Gương mẫu phẩm chất nhà giáo, tinh thần phục vụ và đoàn kết nội bộ', deadline: 'Năm học / Đợt', evidenceHint: 'Sổ sinh hoạt chuyên môn, giấy chứng nhận bồi dưỡng', points: 3.0 },
      { axis: 'T4', code: 'BT4.01', name: 'Tham gia theo dõi, chứng kiến việc thực hiện các quy định về công khai trong nhà trường và tham gia các Hội đồng (thi đua, khen thưởng, kỷ luật HS...)', qtyReq: '100% phiên họp Hội đồng & công khai', qualReq: 'Đúng chức trách đại diện tổ chức Đoàn; khách quan, bảo vệ quyền lợi chính đáng HS', deadline: 'Quý / Đợt / Năm', evidenceHint: 'Biên bản niêm yết/chứng kiến công khai, biên bản họp Hội đồng', points: 3.5 },
      { axis: 'T4', code: 'BT4.02', name: 'Quản lý, lưu trữ hệ thống hồ sơ, sổ sách Đoàn trường, con dấu Đoàn, đoàn phí và tài sản/trang thiết bị phục vụ hoạt động phong trào', qtyReq: '100% hồ sơ Đoàn & sổ quỹ đoàn phí', qualReq: 'Hồ sơ khoa học; thu – chi đoàn phí công khai, minh bạch; không thất thoát tài sản', deadline: 'Học kỳ / Năm', evidenceHint: 'Tủ hồ sơ Đoàn, sổ quỹ đoàn phí, biên bản bàn giao thiết bị', points: 3.5 },
      { axis: 'T4', code: 'BT4.03', name: 'Tham mưu và tổ chức biện pháp bảo đảm an toàn, an ninh học đường, phòng chống bạo lực học đường, tệ nạn xã hội, ATGT, PCCC trong hoạt động tập thể', qtyReq: '100% hoạt động tập thể an toàn', qualReq: 'Nhận diện sớm nguy cơ; 100% hoạt động ngoại khóa diễn ra an toàn tuyệt đối', deadline: 'Đợt / Học kỳ', evidenceHint: 'Phương án tổ chức hoạt động, biên bản tuyên truyền, nhật ký an toàn', points: 3.0 },
      { axis: 'T5', code: 'BT5.01', name: 'Ứng dụng CNTT và chuyển đổi số trong quản lý đoàn viên (phần mềm Quản lý đoàn viên), điều hành BCH, chấm điểm thi đua và giảng dạy bộ môn', qtyReq: '100% đoàn viên chuẩn hóa phần mềm', qualReq: 'Cập nhật 100% đoàn viên đúng hạn; số hóa quy trình chấm điểm thi đua minh bạch', deadline: 'Tháng / Học kỳ', evidenceHint: 'Dữ liệu phần mềm Quản lý đoàn viên, bảng tổng hợp thi đua số', points: 4.0 },
      { axis: 'T5', code: 'BT5.02', name: 'Đổi mới phương thức truyền thông Đoàn trường trên nền tảng số; nghiên cứu sáng kiến kinh nghiệm/giải pháp đổi mới trong dạy học hoặc công tác giáo dục HS', qtyReq: '01 SKKN / giải pháp & kênh truyền thông', qualReq: 'Truyền thông kịp thời, lan tỏa hình ảnh nhà trường; có SKKN xếp loại Đạt trở lên', deadline: 'Năm học', evidenceHint: 'Kênh truyền thông chính thức của trường/Đoàn, hồ sơ sáng kiến', points: 4.0 },
      { axis: 'T6', code: 'BT6.01', name: 'Kiểm tra, giám sát hoạt động 33 chi đoàn, 09 CLB và phối hợp kiểm tra nội bộ về nề nếp, công tác Đoàn; hoàn thiện hồ sơ minh chứng kiểm định chất lượng', qtyReq: 'Biên bản KT chi đoàn/CLB & minh chứng', qualReq: 'Kiểm tra thực chất, khắc phục kịp thời tồn tại; hồ sơ minh chứng đầy đủ, tin cậy', deadline: 'Quý / Năm', evidenceHint: 'Biên bản kiểm tra chi đoàn, tập hồ sơ minh chứng kiểm định', points: 2.0 },
      { axis: 'T6', code: 'BT6.02', name: 'Phối hợp với Đoàn cấp trên, chính quyền địa phương, Công an xã Nam Trực và các tổ chức xã hội tổ chức hoạt động giáo dục pháp luật, tình nguyện, an sinh', qtyReq: '100% chương trình phối hợp', qualReq: 'Phối hợp đúng thẩm quyền, mang lại hiệu quả giáo dục thiết thực', deadline: 'Đợt / Quý', evidenceHint: 'Văn bản/biên bản phối hợp, báo cáo kết quả hoạt động xã hội', points: 2.0 },
      { axis: 'T6', code: 'BT6.03', name: 'Thực hiện đầy đủ, đúng hạn chế độ báo cáo định kỳ, đột xuất về công tác Đoàn và phong trào thanh niên gửi Ban Giám hiệu và Đoàn cấp trên', qtyReq: '100% báo cáo tháng, HK, năm', qualReq: 'Số liệu chính xác, thống nhất, nộp đúng thời hạn quy định', deadline: 'Tháng / HK / Đột xuất', evidenceHint: 'Các bản báo cáo đã gửi Ban Giám hiệu và Đoàn cấp trên', points: 1.5 },
      { axis: 'T6', code: 'BT6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác do Hiệu trưởng và Phó Hiệu trưởng phụ trách phân công', qtyReq: '100% nhiệm vụ giao đột xuất', qualReq: 'Hoàn thành đúng mục tiêu, tiến độ và chất lượng theo yêu cầu', deadline: 'Nhiệm vụ', evidenceHint: 'Văn bản/phiếu giao việc, xác nhận kết quả của Lãnh đạo', points: 1.5 },
    ],
  },
  {
    id: 'VT_PBT',
    code: 'CMNV 01/GD-THPT (Phó Bí thư Đoàn)',
    title: 'Vị trí KN 2. Giáo viên kiêm Phó Bí thư Đoàn trường — Trần Thị Thanh Thúy (PBT1.01 – PBT6.04)',
    groupLabel: 'Nhóm 2 — GV kiêm Phó Bí thư Đoàn TNCS Hồ Chí Minh (QĐ 5464 & QĐ 173)',
    tasks: [
      { axis: 'T1', code: 'PBT1.01', name: 'Thực hiện nhiệm vụ giảng dạy bộ môn GDTC theo định mức tiết dạy (đã giảm trừ kiêm nhiệm theo TT 05/2025); xây dựng KHBD, kiểm tra đánh giá và cập nhật học bạ điện tử', qtyReq: '100% tiết dạy & học bạ VnEdu', qualReq: 'Đúng CT GDPT 2018; cập nhật điểm số, học bạ điện tử chính xác 100%, đúng hạn', deadline: 'Tuần / Học kỳ / Năm', evidenceHint: 'Thời khóa biểu, giáo án, sổ điểm/học bạ điện tử VnEdu', points: 8.5 },
      { axis: 'T1', code: 'PBT1.02', name: 'Trực tiếp tổ chức điều hành đội cờ đỏ/đội thanh niên xung kích kiểm tra nề nếp, nội quy học sinh 33 lớp hàng ngày; tổng hợp, đối chiếu điểm thi đua tuần, tháng, HK', qtyReq: '33 lớp hàng ngày / tuần / tháng', qualReq: 'Kiểm tra khách quan, công bằng; hoàn thành tổng hợp thi đua đúng lịch chào cờ thứ Hai', deadline: 'Hàng ngày / Tuần', evidenceHint: 'Sổ theo dõi nề nếp, bảng điểm thi đua tuần/tháng/học kỳ', points: 8.5 },
      { axis: 'T1', code: 'PBT1.03', name: 'Tham mưu, giúp việc Bí thư Đoàn xây dựng và trực tiếp tổ chức triển khai các hoạt động phong trào, văn hóa – văn nghệ, TDTT, ngày kỷ niệm, tháng hành động', qtyReq: '100% sự kiện, phong trào giao', qualReq: 'Tổ chức chu đáo, sôi nổi, tiết kiệm và an toàn; chủ động điều hành khi ủy quyền', deadline: 'Đợt / Tháng', evidenceHint: 'Kế hoạch/kịch bản chương trình, báo cáo và hình ảnh thực hiện', points: 8.0 },
      { axis: 'T2', code: 'PBT2.01', name: 'Trực tiếp theo dõi, đôn đốc lịch sinh hoạt, nội dung hoạt động và hiệu quả sản phẩm của 09 câu lạc bộ học sinh trong nhà trường', qtyReq: '09 CLB học sinh định kỳ', qualReq: 'Đảm bảo các CLB sinh hoạt đều đặn, đúng kế hoạch, kịp thời tháo gỡ khó khăn', deadline: 'Tháng / Học kỳ', evidenceHint: 'Sổ theo dõi CLB, báo cáo định kỳ của các Chủ nhiệm CLB', points: 5.0 },
      { axis: 'T2', code: 'PBT2.02', name: 'Trực tiếp triển khai các hoạt động ngoại khóa, ngoài giờ lên lớp, trải nghiệm hướng nghiệp tập thể và các cuộc thi ngoài chuyên môn dành cho học sinh', qtyReq: '100% cuộc thi & hoạt động NGLL', qualReq: 'Triển khai kịp thời cấp trường/tỉnh; đôn đốc chất lượng bài dự thi và tỷ lệ HS tham gia', deadline: 'Đợt / Học kỳ', evidenceHint: 'Danh sách tham gia, biên bản chấm giải, kết quả cuộc thi', points: 5.0 },
      { axis: 'T3', code: 'PBT3.01', name: 'Trực tiếp phụ trách hồ sơ công tác đoàn vụ: tổ chức lớp cảm tình Đoàn, hoàn thiện hồ sơ kết nạp đoàn viên, cấp phát/chuyển sinh hoạt sổ đoàn viên 33 chi đoàn', qtyReq: '100% hồ sơ kết nạp & sổ đoàn', qualReq: 'Đúng quy trình, đủ chữ ký, không sai sót thông tin cá nhân, không thất lạc sổ đoàn', deadline: 'Đợt / Học kỳ', evidenceHint: 'Danh sách kết nạp, sổ quản lý đoàn viên, sổ chuyển sinh hoạt Đoàn', points: 3.5 },
      { axis: 'T3', code: 'PBT3.02', name: 'Phối hợp chặt chẽ với GVCN, nhân viên y tế, bảo vệ và Ban cán sự 33 lớp trong nhắc nhở, uốn nắn học sinh vi phạm nội quy, vệ sinh và an toàn giao thông', qtyReq: '100% trường hợp vi phạm xử lý', qualReq: 'Phản ánh kịp thời, trung thực, ứng xử sư phạm chuẩn mực; giảm rõ tỷ lệ vi phạm', deadline: 'Tuần / Tháng', evidenceHint: 'Sổ theo dõi nề nếp, biên bản làm việc với học sinh/GVCN', points: 3.5 },
      { axis: 'T3', code: 'PBT3.03', name: 'Tham gia sinh hoạt tổ chuyên môn Sử - Địa - KTPL - TD - QPAN, bồi dưỡng nâng cao năng lực giảng dạy (Bậc 3/Bậc 4) và tập huấn nghiệp vụ công tác Đoàn', qtyReq: '100% chương trình bồi dưỡng', qualReq: 'Vận dụng hiệu quả kỹ năng tổ chức sự kiện và phương pháp giáo dục tích cực', deadline: 'Năm học / Đợt', evidenceHint: 'Sổ sinh hoạt chuyên môn, chứng nhận tập huấn/bồi dưỡng', points: 3.0 },
      { axis: 'T4', code: 'PBT4.01', name: 'Tham gia theo dõi, chứng kiến công tác công khai trong nhà trường khi được phân công; phối hợp đối chiếu số liệu thi đua, khen thưởng, kỷ luật học sinh', qtyReq: '100% đợt đối chiếu & công khai', qualReq: 'Khách quan, chính xác, bảo đảm công khai, minh bạch theo quy định nhà trường', deadline: 'Quý / Đợt', evidenceHint: 'Biên bản chứng kiến công khai, bảng đối chiếu số liệu', points: 3.5 },
      { axis: 'T4', code: 'PBT4.02', name: 'Quản lý, ghi chép đầy đủ sổ biên bản họp BCH, sổ trực tuần, hồ sơ các phong trào và theo dõi bảo quản trang thiết bị âm thanh, khánh tiết, dụng cụ Đoàn', qtyReq: '100% sổ biên bản & thiết bị Đoàn', qualReq: 'Ghi chép đầy đủ, lưu trữ khoa học; bàn giao, thu hồi đầy đủ dụng cụ sau hoạt động', deadline: 'Tháng / Năm', evidenceHint: 'Sổ biên bản, tủ hồ sơ phong trào, sổ mượn – trả dụng cụ', points: 3.5 },
      { axis: 'T4', code: 'PBT4.03', name: 'Giám sát an toàn cho học sinh trong các buổi tập luyện văn nghệ, thi đấu TDTT, hoạt động ngoại khóa và trực cổng kiểm tra ATGT đầu/cuối buổi học', qtyReq: '100% buổi tập & trực cổng ATGT', qualReq: 'Phân công trực rõ người, rõ giờ; nhắc nhở đội mũ bảo hiểm, phòng ngừa tai nạn', deadline: 'Tuần / Đợt', evidenceHint: 'Lịch trực ATGT, báo cáo giám sát hoạt động ngoại khóa', points: 3.0 },
      { axis: 'T5', code: 'PBT5.01', name: 'Vận hành công cụ số hóa chấm điểm thi đua lớp, tổng hợp kết quả nề nếp trực tuyến, cập nhật dữ liệu đoàn viên số và ứng dụng CNTT trong giảng dạy', qtyReq: 'Hệ thống chấm thi đua số 33 lớp', qualReq: 'Rút ngắn thời gian tổng hợp thi đua, hạn chế sai sót; công khai nhanh cho GVCN', deadline: 'Tuần / Tháng', evidenceHint: 'File/hệ thống chấm điểm thi đua số, ảnh trích xuất dữ liệu', points: 4.0 },
      { axis: 'T5', code: 'PBT5.02', name: 'Triển khai truyền thông trực quan (ảnh, tin bài, poster, video) cho các hoạt động CLB, ngoại khóa; tham gia sáng kiến kinh nghiệm hoặc giải pháp cải tiến giáo dục', qtyReq: 'Tin bài truyền thông & 01 SKKN', qualReq: 'Nội dung lành mạnh, kịp thời; có sáng kiến/giải pháp xếp loại Đạt trở lên', deadline: 'Quý / Năm học', evidenceHint: 'Tin bài/ấn phẩm trên kênh nhà trường, hồ sơ sáng kiến', points: 4.0 },
      { axis: 'T6', code: 'PBT6.01', name: 'Phối hợp Bí thư Đoàn kiểm tra việc thực hiện nề nếp, sinh hoạt 33 chi đoàn và chuẩn bị hồ sơ minh chứng công tác Đoàn phục vụ kiểm tra nội bộ, kiểm định', qtyReq: 'Biên bản KT chi đoàn & minh chứng', qualReq: 'Kiểm tra nghiêm túc, đôn đốc khắc phục kịp thời; hồ sơ minh chứng đúng chuẩn', deadline: 'Quý / Năm', evidenceHint: 'Biên bản kiểm tra, tập minh chứng kiểm định', points: 2.0 },
      { axis: 'T6', code: 'PBT6.02', name: 'Phối hợp tổ chức các hoạt động tình nguyện, vệ sinh môi trường, đền ơn đáp nghĩa, giao lưu thanh niên cùng tổ chức Đoàn địa phương và các đơn vị bạn', qtyReq: '100% hoạt động tình nguyện', qualReq: 'Tổ chức nền nếp, an toàn, đúng mục đích, phát huy tinh thần xung kích của HS', deadline: 'Đợt / Học kỳ', evidenceHint: 'Kế hoạch, danh sách tham gia, biên bản/ảnh hoạt động', points: 2.0 },
      { axis: 'T6', code: 'PBT6.03', name: 'Tổng hợp số liệu, hỗ trợ Bí thư Đoàn lập các báo cáo định kỳ, báo cáo chuyên đề và báo cáo đột xuất về nề nếp, phong trào, CLB gửi BGH và Đoàn cấp trên', qtyReq: '100% bảng số liệu & dự thảo BC', qualReq: 'Số liệu trung thực, khớp đúng sổ sách theo dõi, hoàn thành trước hạn', deadline: 'Tháng / HK / Đột xuất', evidenceHint: 'Bảng tổng hợp số liệu, dự thảo và bản báo cáo chính thức', points: 1.5 },
      { axis: 'T6', code: 'PBT6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo sự phân công của Ban Giám hiệu và Bí thư Đoàn trường', qtyReq: '100% nhiệm vụ giao đột xuất', qualReq: 'Sẵn sàng tiếp nhận, hoàn thành đúng tiến độ và chất lượng yêu cầu', deadline: 'Nhiệm vụ', evidenceHint: 'Văn bản/phiếu giao việc, xác nhận của Lãnh đạo/Bí thư Đoàn', points: 1.5 },
    ],
  },
  {
    id: 'VT_CNTT',
    code: 'CMNV 01/GD-THPT (CNTT & CĐS)',
    title: 'Vị trí KN 3. Giáo viên kiêm nhiệm Công nghệ thông tin & Chuyển đổi số (CNTT1.01 – CNTT6.04)',
    groupLabel: 'Nhóm 2 — GV kiêm VTVL Ứng dụng CNTT & Chuyển đổi số (Phụ lục 2.3 QĐ 5464 & QĐ 173)',
    tasks: [
      { axis: 'T1', code: 'CNTT1.01', name: 'Thực hiện nhiệm vụ giảng dạy bộ môn Tin học theo định mức tiết dạy (đã giảm trừ kiêm nhiệm); xây dựng KHBD, kiểm tra đánh giá và cập nhật học bạ điện tử', qtyReq: '100% tiết dạy & học bạ VnEdu', qualReq: 'Đúng CT GDPT 2018; cập nhật điểm số, học bạ điện tử chính xác 100%, đúng hạn', deadline: 'Tuần / Học kỳ / Năm', evidenceHint: 'Thời khóa biểu, giáo án, sổ điểm/học bạ điện tử VnEdu', points: 8.5 },
      { axis: 'T1', code: 'CNTT1.02', name: 'Quản lý, vận hành ổn định hạ tầng kỹ thuật CNTT, hệ thống mạng, Website trường, email chung và các phần mềm dùng chung (VnEdu, CSDL ngành, quản lý thi, học bạ số...)', qtyReq: '100% hệ thống mạng & phần mềm', qualReq: 'Duy trì hoạt động ổn định, xử lý kịp thời sự cố kỹ thuật, không gián đoạn quản lý', deadline: 'Hàng ngày / Tháng', evidenceHint: 'Nhật ký vận hành hệ thống, Website trường, dữ liệu VnEdu/CSDL ngành', points: 8.5 },
      { axis: 'T1', code: 'CNTT1.03', name: 'Tham mưu xây dựng và tổ chức thực hiện kế hoạch chuyển đổi số, ứng dụng CNTT năm học; cập nhật, rà soát đồng bộ hồ sơ 84 CBGVNV, 1.448 HS trên CSDL toàn ngành', qtyReq: '01 KH CĐS & dữ liệu 84 CB, 1.448 HS', qualReq: 'Dữ liệu trường học, CBGVNV, học sinh đầy đủ, chính xác, khớp giữa các hệ thống', deadline: 'Học kỳ / Năm', evidenceHint: 'Kế hoạch được duyệt, báo cáo đối soát CSDL ngành và VnEdu', points: 8.0 },
      { axis: 'T2', code: 'CNTT2.01', name: 'Hỗ trợ kỹ thuật các kỳ thi, kiểm tra định kỳ, tuyển sinh lớp 10, thi tốt nghiệp THPT; tổ chức xuất dữ liệu, in ấn học bạ, sổ điểm, sổ đăng bộ từ phần mềm VnEdu', qtyReq: '100% kỳ thi & bộ học bạ/sổ điểm', qualReq: 'Dữ liệu thi cử và hồ sơ học vụ chính xác tuyệt đối, bảo mật, đúng biểu mẫu', deadline: 'Đợt / Học kỳ / Năm', evidenceHint: 'Hồ sơ dữ liệu thi, biên bản bàn giao học bạ/sổ điểm/sổ đăng bộ', points: 5.0 },
      { axis: 'T2', code: 'CNTT2.02', name: 'Hỗ trợ giáo viên và học sinh ứng dụng CNTT, học liệu số, trí tuệ nhân tạo (AI) trong dạy học, thiết kế bài giảng điện tử và tham gia các cuộc thi CNTT, STEM, KHKT', qtyReq: 'Tài liệu HD & hỗ trợ GV/HS dự thi', qualReq: 'Hỗ trợ kịp thời, dễ áp dụng thực tế; nâng cao chất lượng bài giảng số và giải thi', deadline: 'Học kỳ / Đợt', evidenceHint: 'Tài liệu hướng dẫn, danh sách/sản phẩm dự thi được hỗ trợ', points: 5.0 },
      { axis: 'T3', code: 'CNTT3.01', name: 'Tham gia xây dựng quy chế, quy trình, tài liệu hướng dẫn kỹ thuật; tổ chức tập huấn, bồi dưỡng kỹ năng số, khai thác phần mềm quản lý và DVC trực tuyến cho CBGVNV, HS', qtyReq: 'Quy trình KT & buổi tập huấn số', qualReq: 'CBGVNV nắm vững thao tác ký số, nhập điểm, học bạ số và hỗ trợ phụ huynh DVC', deadline: 'Học kỳ / Năm', evidenceHint: 'Tài liệu hướng dẫn, biên bản/danh sách tham dự tập huấn CNTT', points: 3.5 },
      { axis: 'T3', code: 'CNTT3.02', name: 'Phối hợp chặt chẽ với PHT phụ trách CNTT (bà Nguyễn Thị Nhàn), các tổ chuyên môn, văn thư, kế toán và thiết bị trong đồng bộ dữ liệu, vận hành các kênh truyền thông số', qtyReq: '100% yêu cầu phối hợp liên bộ phận', qualReq: 'Giao tiếp chuẩn mực, hỗ trợ tận tình, xử lý nhanh yêu cầu kỹ thuật của đồng nghiệp', deadline: 'Tuần / Tháng', evidenceHint: 'Nhật ký hỗ trợ kỹ thuật, xác nhận của PHT phụ trách và các bộ phận', points: 3.5 },
      { axis: 'T3', code: 'CNTT3.03', name: 'Tham gia sinh hoạt tổ chuyên môn Toán - Tin; chủ động tập huấn, tự bồi dưỡng nâng cao trình độ giảng dạy (Bậc 3/Bậc 4) và cập nhật công nghệ, an toàn thông tin mới', qtyReq: '100% kế hoạch bồi dưỡng CNTT', qualReq: 'Làm chủ kịp thời các phần mềm, tính năng mới do Bộ GD&ĐT và Sở GD&ĐT triển khai', deadline: 'Năm học / Đợt', evidenceHint: 'Sổ sinh hoạt chuyên môn, chứng nhận tập huấn CNTT/CĐS', points: 3.0 },
      { axis: 'T4', code: 'CNTT4.01', name: 'Kiểm tra, kiểm định, đánh giá tính tuân thủ quy định về CNTT và an toàn thông tin; quản trị phân quyền tài khoản, sao lưu định kỳ dữ liệu chuyên ngành của nhà trường', qtyReq: 'Sao lưu định kỳ & bảng phân quyền', qualReq: 'Dữ liệu sao lưu an toàn, phân quyền chặt chẽ, không để mất hoặc lộ lọt thông tin', deadline: 'Tháng / Quý', evidenceHint: 'Nhật ký sao lưu dữ liệu, bảng phân quyền, biên bản kiểm tra ATTT', points: 4.0 },
      { axis: 'T4', code: 'CNTT4.02', name: 'Theo dõi hiện trạng thiết bị CNTT (máy chủ, thiết bị mạng, phòng máy tính, máy chiếu/tivi thông minh...); kịp thời tham mưu phương án bảo trì, sửa chữa, nâng cấp', qtyReq: 'Báo cáo hiện trạng thiết bị CNTT', qualReq: 'Nắm sát tình trạng thiết bị, đề xuất sửa chữa kịp thời, tiết kiệm, tránh gián đoạn', deadline: 'Quý / Năm', evidenceHint: 'Sổ theo dõi thiết bị CNTT, phiếu đề xuất sửa chữa gửi CSVC', points: 3.0 },
      { axis: 'T4', code: 'CNTT4.03', name: 'Quản lý, lưu trữ bảo mật hồ sơ kỹ thuật hệ thống, thông tin tên miền/tài khoản quản trị, chữ ký số tập trung và nhật ký xử lý sự cố CNTT', qtyReq: '100% hồ sơ kỹ thuật bảo mật', qualReq: 'Đầy đủ, khoa học, sẵn sàng bàn giao; tuân thủ tuyệt đối quy định bảo mật tài khoản', deadline: 'Quý / Năm', evidenceHint: 'Hồ sơ kỹ thuật hệ thống, sổ bàn giao/quản lý tài khoản', points: 3.0 },
      { axis: 'T5', code: 'CNTT5.01', name: 'Nghiên cứu, đề xuất và triển khai ứng dụng các giải pháp số, công cụ tự động hóa, bảng theo dõi số phục vụ điều hành, quản trị dữ liệu và dạy học trong nhà trường', qtyReq: 'Công cụ/ứng dụng số thực tế', qualReq: 'Giải pháp thiết thực, dễ dùng, giảm thao tác lặp lại cho lãnh đạo và giáo viên', deadline: 'Học kỳ / Năm', evidenceHint: 'Sản phẩm/công cụ số đã đưa vào sử dụng, báo cáo tổng kết', points: 4.0 },
      { axis: 'T5', code: 'CNTT5.02', name: 'Thực hiện sáng kiến kinh nghiệm hoặc đề tài/chuyên đề ứng dụng CNTT, chuyển đổi số trong dạy học và quản lý giáo dục', qtyReq: '01 SKKN / chuyên đề CNTT & CĐS', qualReq: 'Có tính mới, khả năng nhân rộng trong nhà trường; được hội đồng xếp loại Đạt trở lên', deadline: 'Năm học', evidenceHint: 'Hồ sơ sáng kiến/chuyên đề, biên bản nghiệm thu hoặc QD công nhận', points: 4.0 },
      { axis: 'T6', code: 'CNTT6.01', name: 'Phối hợp kiểm tra nội bộ mảng CNTT – chuyển đổi số và chuẩn bị đầy đủ hồ sơ minh chứng tiêu chuẩn ứng dụng CNTT phục vụ tự đánh giá, kiểm định chất lượng', qtyReq: 'Bộ minh chứng chuyển đổi số', qualReq: 'Minh chứng rõ ràng, số liệu khớp hệ thống; khắc phục kịp thời điểm chưa đạt', deadline: 'Học kỳ / Năm', evidenceHint: 'Biên bản kiểm tra nội bộ, bộ minh chứng tự đánh giá/kiểm định', points: 2.0 },
      { axis: 'T6', code: 'CNTT6.02', name: 'Tham gia thực hiện nhiệm vụ phối hợp về an ninh mạng theo quy định; bảo đảm kỹ thuật cho các hội nghị, tập huấn trực tuyến của trường', qtyReq: '100% hội nghị trực tuyến thông suốt', qualReq: 'Phối hợp kịp thời cảnh báo an ninh mạng; đường truyền, âm thanh, hình ảnh ổn định', deadline: 'Đợt / Quý', evidenceHint: 'Văn bản phối hợp an ninh mạng, lịch và nhật ký trực kỹ thuật', points: 2.0 },
      { axis: 'T6', code: 'CNTT6.03', name: 'Thực hiện chế độ báo cáo định kỳ, đột xuất về ứng dụng CNTT, mức độ chuyển đổi số và thống kê dữ liệu trên hệ thống của Sở GD&ĐT', qtyReq: '100% báo cáo CĐS gửi Sở GD&ĐT', qualReq: 'Số liệu chính xác, đầy đủ minh chứng, nộp đúng thời hạn quy định', deadline: 'Quý / HK / Đột xuất', evidenceHint: 'Văn bản báo cáo, xác nhận hoàn thành trên hệ thống báo cáo ngành', points: 1.5 },
      { axis: 'T6', code: 'CNTT6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng và Phó Hiệu trưởng phụ trách', qtyReq: '100% nhiệm vụ giao đột xuất', qualReq: 'Hoàn thành đúng tiến độ, bảo đảm chất lượng kỹ thuật và trách nhiệm cao', deadline: 'Nhiệm vụ', evidenceHint: 'Văn bản/phiếu giao việc, xác nhận kết quả thực hiện', points: 1.5 },
    ],
  },
  {
    id: 'VT_TVHS',
    code: 'CMNV 01/GD-THPT (Tư vấn HS)',
    title: 'Vị trí KN 4. Giáo viên kiêm nhiệm công tác Tư vấn học sinh — Vũ Thị Hiền, Nguyễn Như Quỳnh (TVHS1.01 – TVHS6.04)',
    groupLabel: 'Nhóm 2 — GV kiêm VTVL Tư vấn học sinh (Phụ lục 2.3 QĐ 5464 & Điều 10 TT 99)',
    tasks: [
      { axis: 'T1', code: 'TVHS1.01', name: 'Thực hiện nhiệm vụ giảng dạy bộ môn (Ngữ văn / Sinh học) theo định mức tiết dạy (đã giảm trừ kiêm nhiệm); xây dựng KHBD, kiểm tra đánh giá và cập nhật học bạ điện tử', qtyReq: '100% tiết dạy & học bạ VnEdu', qualReq: 'Đúng CT GDPT 2018; cập nhật điểm số, học bạ điện tử chính xác 100%, đúng hạn', deadline: 'Tuần / Học kỳ / Năm', evidenceHint: 'Thời khóa biểu, giáo án, sổ điểm/học bạ điện tử VnEdu', points: 8.5 },
      { axis: 'T1', code: 'TVHS1.02', name: 'Lập kế hoạch công tác tư vấn học sinh và công tác xã hội trường học hàng năm trình cấp có thẩm quyền phê duyệt; tổ chức triển khai theo đúng lộ trình', qtyReq: '01 KH Tư vấn HS & lịch trực phòng', qualReq: 'Kế hoạch sát thực tiễn tâm lý học sinh THPT; hoàn thành 100% nội dung đúng tiến độ', deadline: 'Năm học / Học kỳ', evidenceHint: 'Kế hoạch năm học được Hiệu trưởng phê duyệt, lịch trực tư vấn', points: 8.5 },
      { axis: 'T1', code: 'TVHS1.03', name: 'Tổ chức thực hiện hoạt động tư vấn học sinh toàn diện (bao gồm tư vấn chủ động theo chuyên đề và tư vấn cá nhân/nhóm theo nhu cầu của học sinh, phụ huynh)', qtyReq: '100% ca tư vấn & chuyên đề', qualReq: 'Đáp ứng kịp thời 100% đề nghị tư vấn; phương pháp tôn trọng, thấu cảm, hiệu quả', deadline: 'Hàng tuần / Đợt', evidenceHint: 'Sổ trực phòng tư vấn, phiếu/hồ sơ tư vấn, biên bản chuyên đề', points: 8.0 },
      { axis: 'T2', code: 'TVHS2.01', name: 'Phối hợp với giáo viên, Đoàn trường tổ chức tọa đàm, chuyên đề tư vấn tâm lý lứa tuổi, kỹ năng sống, chọn tổ hợp môn, hướng nghiệp, phòng ngừa bạo lực học đường và xâm hại', qtyReq: 'Các chuyên đề cho khối 10–11–12', qualReq: 'Nội dung thiết thực, phù hợp từng khối lớp; góp phần xây dựng trường học hạnh phúc', deadline: 'Học kỳ / Đợt', evidenceHint: 'Kế hoạch, tài liệu chuyên đề, biên bản và hình ảnh hoạt động', points: 5.0 },
      { axis: 'T2', code: 'TVHS2.02', name: 'Thực hiện sàng lọc, phát hiện sớm và tổ chức hỗ trợ kịp thời học sinh gặp khó khăn tâm lý, áp lực học tập, hoàn cảnh đặc biệt hoặc có nguy cơ vi phạm nội quy, bỏ học', qtyReq: 'Danh sách sàng lọc & KH đồng hành', qualReq: 'Phát hiện sớm, tiếp cận khéo léo, giảm thiểu rõ rệt khủng hoảng tâm lý, bỏ học', deadline: 'Học kỳ / Thường xuyên', evidenceHint: 'Phiếu khảo sát sàng lọc, hồ sơ theo dõi hỗ trợ (bảo mật)', points: 5.0 },
      { axis: 'T3', code: 'TVHS3.01', name: 'Phối hợp chặt chẽ với GVCN 33 lớp, giáo viên bộ môn, cha mẹ học sinh và Ban Giám hiệu trong theo dõi, thống nhất biện pháp đồng hành hỗ trợ học sinh', qtyReq: '100% ca phối hợp GVCN – PHHS', qualReq: 'Giao tiếp chuẩn mực, khách quan, thân thiện; tạo sự phối hợp đồng bộ nhà trường – gia đình', deadline: 'Tháng / Khi phát sinh', evidenceHint: 'Sổ phối hợp GVCN – phụ huynh, biên bản làm việc', points: 3.5 },
      { axis: 'T3', code: 'TVHS3.02', name: 'Xây dựng tài liệu, chương trình bồi dưỡng/chia sẻ chuyên môn ngắn cho GVCN và lực lượng hỗ trợ về kỹ năng lắng nghe, nhận diện và hỗ trợ tâm lý học sinh', qtyReq: 'Tài liệu hướng dẫn cho 33 GVCN', qualReq: 'Tài liệu ngắn gọn, dễ vận dụng thực tiễn công tác chủ nhiệm', deadline: 'Học kỳ / Năm', evidenceHint: 'Tài liệu tập huấn/chia sẻ, biên bản sinh hoạt chuyên đề GVCN', points: 3.5 },
      { axis: 'T3', code: 'TVHS3.03', name: 'Tham gia sinh hoạt tổ chuyên môn; hoàn thành các chương trình bồi dưỡng, tự học, tự bồi dưỡng nâng cao năng lực giảng dạy và nghiệp vụ tư vấn học sinh', qtyReq: '100% kế hoạch đào tạo, bồi dưỡng', qualReq: 'Cập nhật thường xuyên kiến thức tâm lý học đường, công tác xã hội và quy định ngành', deadline: 'Năm học / Đợt', evidenceHint: 'Giấy chứng nhận bồi dưỡng, sổ tự bồi dưỡng chuyên môn', points: 3.0 },
      { axis: 'T4', code: 'TVHS4.01', name: 'Quản lý, theo dõi đầy đủ hệ thống hồ sơ, sổ sách liên quan đến công tác tư vấn học sinh và công tác xã hội trường học theo quy định', qtyReq: '100% danh mục hồ sơ tư vấn', qualReq: 'Đủ danh mục hồ sơ Bộ GD&ĐT; ghi chép trung thực, rõ diễn tiến từng trường hợp', deadline: 'Tháng / Học kỳ', evidenceHint: 'Sổ trực tư vấn, sổ theo dõi ca, danh mục hồ sơ lưu trữ', points: 3.5 },
      { axis: 'T4', code: 'TVHS4.02', name: 'Tuân thủ tuyệt đối quy định bảo mật thông tin cá nhân, đời tư, hồ sơ tâm lý của học sinh và phụ huynh; bảo quản cơ sở vật chất phòng tư vấn thân thiện, riêng tư', qtyReq: '100% hồ sơ cá nhân bảo mật tuyệt đối', qualReq: 'Không để lộ lọt thông tin gây ảnh hưởng tâm lý, danh dự học sinh', deadline: 'Thường xuyên', evidenceHint: 'Tủ hồ sơ có khóa, nội quy phòng tư vấn, kết quả kiểm tra nội bộ', points: 3.5 },
      { axis: 'T4', code: 'TVHS4.03', name: 'Tham mưu phương án ứng phó, phòng ngừa rủi ro khủng hoảng tâm lý, bạo lực học đường, an toàn không gian mạng; kịp thời đề xuất kết nối chuyển gửi chuyên gia khi vượt thẩm quyền', qtyReq: 'Quy trình ứng phó & danh bạ chuyên gia', qualReq: 'Nhận diện đúng giới hạn chuyên môn, không tự ý xử lý ca bệnh lý nặng', deadline: 'Năm học / Khi phát sinh', evidenceHint: 'Quy trình ứng phó tình huống, biên bản tham mưu chuyển gửi', points: 3.0 },
      { axis: 'T5', code: 'TVHS5.01', name: 'Xây dựng và duy trì kênh tiếp nhận nhu cầu, đặt lịch và tư vấn trực tuyến an toàn, bảo mật (hòm thư số, biểu mẫu trực tuyến, góc tư vấn số) hỗ trợ học sinh, phụ huynh', qtyReq: 'Kênh tư vấn số & kho tài liệu kỹ năng', qualReq: 'Thân thiện, dễ truy cập, bảo mật danh tính người gửi; phản hồi kịp thời yêu cầu', deadline: 'Tháng / Học kỳ', evidenceHint: 'Link biểu mẫu/hòm thư số, thống kê lượt tiếp nhận và phản hồi', points: 4.0 },
      { axis: 'T5', code: 'TVHS5.02', name: 'Ứng dụng CNTT trong khảo sát nhu cầu tâm lý – hướng nghiệp học sinh, phân tích dữ liệu khảo sát; thực hiện sáng kiến kinh nghiệm/giải pháp cải tiến trong giảng dạy hoặc tư vấn', qtyReq: 'Báo cáo khảo sát & 01 SKKN', qualReq: 'Phân tích dữ liệu sát thực tế phục vụ chuyên đề trúng nhu cầu; SKKN đạt trở lên', deadline: 'Năm học', evidenceHint: 'Báo cáo khảo sát trực tuyến, hồ sơ sáng kiến kinh nghiệm', points: 4.0 },
      { axis: 'T6', code: 'TVHS6.01', name: 'Phối hợp kiểm tra nội bộ công tác tư vấn – công tác xã hội trường học và hoàn thiện bộ hồ sơ minh chứng phục vụ tự đánh giá, kiểm định chất lượng', qtyReq: 'Bộ minh chứng tư vấn/CTXH', qualReq: 'Hồ sơ đầy đủ, khoa học, sẵn sàng kiểm tra; khắc phục kịp thời tồn tại', deadline: 'Học kỳ / Năm', evidenceHint: 'Biên bản kiểm tra nội bộ, bộ minh chứng kiểm định', points: 2.0 },
      { axis: 'T6', code: 'TVHS6.02', name: 'Phối hợp với các tổ chức, cơ quan địa phương (Công an xã, Trạm Y tế, Hội Phụ nữ, cơ sở tư vấn chuyên môn) trong công tác bảo vệ trẻ em, phòng ngừa tệ nạn và công tác xã hội', qtyReq: '100% hoạt động phối hợp địa phương', qualReq: 'Huy động được nguồn lực chuyên môn và xã hội hỗ trợ kịp thời học sinh khó khăn', deadline: 'Đợt / Năm', evidenceHint: 'Văn bản/biên bản phối hợp, báo cáo kết quả hỗ trợ', points: 2.0 },
      { axis: 'T6', code: 'TVHS6.03', name: 'Thực hiện đầy đủ, đúng hạn chế độ báo cáo định kỳ, thường xuyên và đột xuất về công tác tư vấn học sinh gửi PHT phụ trách (bà Nguyễn Thị Nhàn), Hiệu trưởng và Sở GD&ĐT', qtyReq: '100% báo cáo học kỳ, năm, đột xuất', qualReq: 'Số liệu chính xác (đảm bảo nguyên tắc ẩn danh thông tin nhạy cảm), đúng thời hạn', deadline: 'HK / Năm / Đột xuất', evidenceHint: 'Các bản báo cáo định kỳ, đột xuất đã nộp', points: 1.5 },
      { axis: 'T6', code: 'TVHS6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng và Phó Hiệu trưởng phụ trách', qtyReq: '100% nhiệm vụ giao đột xuất', qualReq: 'Hoàn thành 100% đúng tiến độ, bảo đảm chất lượng theo yêu cầu từng việc', deadline: 'Nhiệm vụ', evidenceHint: 'Văn bản/phiếu giao việc, xác nhận kết quả thực hiện', points: 1.5 },
    ],
  },
  {
    id: 'VT_GVU',
    code: 'CMNV 01/GD-THPT (Giáo vụ / HSCM)',
    title: 'Vị trí KN 5. Giáo viên kiêm Giáo vụ / Hồ sơ chuyên môn & Tuyển sinh — Đặng Quang Bốn & Tổ CM (GVU1.01 – GVU6.02)',
    groupLabel: 'Nhóm 2 — GV giảng dạy kiêm Giáo vụ / Hồ sơ chuyên môn & Tuyển sinh',
    tasks: [
      { axis: 'T1', code: 'GVU1.01', name: 'Giảng dạy bộ môn theo phân công chuyên môn (đã giảm trừ tiết kiêm nhiệm Giáo vụ / Hồ sơ CM) bảo đảm đủ số tiết và chất lượng dạy học', qtyReq: '100% tiết dạy theo TKB', qualReq: 'Đúng CT GDPT 2018, chuẩn kiến thức kỹ năng, cập nhật sổ đầu bài VnEdu', deadline: 'Hằng tuần / Quý', evidenceHint: 'Sổ đầu bài điện tử VnEdu; Lịch báo giảng', points: 14.0 },
      { axis: 'T1', code: 'GVU1.02', name: 'Thực hiện công tác Giáo vụ / Hồ sơ chuyên môn: quản lý hồ sơ học vụ 33 lớp (1.448 HS), theo dõi tiến độ chương trình, phân công TKB', qtyReq: '100% hồ sơ học vụ / chuyên môn', qualReq: 'Khoa học, chính xác, cập nhật kịp thời theo quy định Bộ GD&ĐT', deadline: 'Hằng ngày / Tuần', evidenceHint: 'Sổ theo dõi Giáo vụ; Hồ sơ chuyên môn tổ/trường', points: 8.0 },
      { axis: 'T1', code: 'GVU1.03', name: 'Rà soát, đối chiếu hồ sơ tuyển sinh lớp 10 (484 HS), hồ sơ chuyển trường, bảo lưu, học lại và cấp giấy xác nhận học tập', qtyReq: '100% hồ sơ tuyển sinh & chuyển trường', qualReq: 'Đúng quy chế tuyển sinh và chuyển trường của Bộ GD&ĐT, không sai sót', deadline: 'Thường xuyên', evidenceHint: 'Hồ sơ tuyển sinh 10; Sổ theo dõi chuyển trường, cấp giấy xác nhận', points: 3.0 },
      { axis: 'T2', code: 'GVU2.01', name: 'Xây dựng kế hoạch bài dạy (giáo án) số hóa, ra đề, chấm bài giảng dạy cá nhân theo quy định', qtyReq: '100% bài dạy & bài chấm cá nhân', qualReq: 'Đúng cấu trúc CV 5512, ma trận đặc tả, ký số đúng tiến độ', deadline: 'Theo lịch chuyên môn', evidenceHint: 'Giáo án điện tử ký số; Ma trận đề kiểm tra', points: 4.0 },
      { axis: 'T2', code: 'GVU2.02', name: 'Kiểm tra, đối chiếu dữ liệu sổ điểm điện tử VnEdu, học bạ số, danh sách học sinh toàn Trường / Tổ (33 lớp)', qtyReq: '100% dữ liệu học sinh 33 lớp', qualReq: 'Chính xác tuyệt đối, không để sai lệch thông tin, điểm số, học bạ số', deadline: 'Hằng tháng / Quý', evidenceHint: 'Biên bản rà soát VnEdu & Học bạ số; Sổ đăng bộ', points: 4.0 },
      { axis: 'T2', code: 'GVU2.03', name: 'Cập nhật điểm kiểm tra, nhận xét môn học giảng dạy cá nhân lên VnEdu và học bạ số đúng hạn', qtyReq: '100% cột điểm cá nhân', qualReq: 'Đúng tiến độ chuyên môn nhà trường', deadline: 'Theo lịch chuyên môn', evidenceHint: 'Sổ điểm VnEdu cá nhân', points: 2.0 },
      { axis: 'T3', code: 'GVU3.01', name: 'Phối hợp tổ chức các kỳ kiểm tra tập trung, khảo sát chất lượng K12, thi tốt nghiệp THPT (lập danh sách phòng thi, phách, nhập điểm)', qtyReq: '100% kỳ thi & khảo sát', qualReq: 'Đúng quy chế thi, bảo mật thông tin, chính xác tuyệt đối', deadline: 'Theo lịch trường', evidenceHint: 'Danh sách phòng thi; Bảng điểm thi khảo sát / tốt nghiệp', points: 6.0 },
      { axis: 'T3', code: 'GVU3.02', name: 'Thực hiện phụ đạo học sinh chưa đạt, ôn tập lớp 12 và hỗ trợ học sinh giải quyết thủ tục học vụ', qtyReq: '100% lượt giải quyết học vụ', qualReq: 'Kịp thời, đúng thủ tục, thái độ phục vụ tận tình', deadline: 'Thường xuyên', evidenceHint: 'Sổ cấp giấy xác nhận; Kế hoạch phụ đạo / ôn thi', points: 4.0 },
      { axis: 'T4', code: 'GVU4.01', name: 'Tham gia đầy đủ và ghi chép biên bản sinh hoạt chuyên môn tổ/nhóm (≥ 2 tuần/lần), dự giờ đồng nghiệp', qtyReq: '≥ 02 buổi/tháng', qualReq: 'Biên bản đầy đủ, phản ánh đúng nội dung sinh hoạt chuyên môn', deadline: 'Định kỳ 2 tuần', evidenceHint: 'Sổ biên bản SHCM; Phiếu dự giờ đồng nghiệp', points: 6.0 },
      { axis: 'T4', code: 'GVU4.02', name: 'Tự học BDTX trên TEMIS, tập huấn nghiệp vụ giáo vụ, quản trị dữ liệu ngành và khai thác học liệu số', qtyReq: '100% lớp tập huấn & TEMIS', qualReq: 'Vận dụng thành thạo phần mềm quản lý nhà trường', deadline: 'Cuối quý', evidenceHint: 'Chứng nhận tập huấn; Hoàn thành TEMIS', points: 4.0 },
      { axis: 'T5', code: 'GVU5.01', name: 'Ứng dụng CNTT, trí tuệ nhân tạo (AI), số hóa kho hồ sơ học vụ, ngân hàng đề kiểm tra và bài giảng số', qtyReq: '≥ 02 kho/sản phẩm số', qualReq: 'Dễ tra cứu, bảo mật dữ liệu, sử dụng hiệu quả', deadline: 'Cuối quý', evidenceHint: 'Kho đề số; Dữ liệu hồ sơ học vụ số hóa', points: 5.0 },
      { axis: 'T5', code: 'GVU5.02', name: 'Đề xuất cải tiến quy trình rà soát hồ sơ chuyên môn, biểu mẫu thống kê điểm và dữ liệu tuyển sinh', qtyReq: '≥ 01 cải tiến / SKKN', qualReq: 'Giảm thời gian xử lý số liệu, hạn chế sai sót', deadline: 'Cuối quý', evidenceHint: 'Quy trình rà soát hồ sơ cải tiến; SKKN', points: 3.0 },
      { axis: 'T6', code: 'GVU6.01', name: 'Tổng hợp số liệu thống kê chuyên môn, báo cáo định kỳ/đột xuất cho Ban Giám hiệu và Sở GD&ĐT', qtyReq: '100% báo cáo thống kê', qualReq: 'Số liệu chính xác, nộp đúng thời hạn quy định', deadline: 'Theo lịch trường', evidenceHint: 'Báo cáo thống kê chuyên môn gửi BGH / Sở GD&ĐT', points: 4.0 },
      { axis: 'T6', code: 'GVU6.02', name: 'Chấp hành kỷ luật lao động, trực tuần, coi chấm thi và thực hiện các nhiệm vụ chung của Trường', qtyReq: '100% lịch phân công', qualReq: 'Đúng giờ, nghiêm túc, đúng quy chế thi và nội quy', deadline: 'Theo lịch trường', evidenceHint: 'Bảng theo dõi ngày công; Quyết định coi/chấm thi', points: 3.0 },
    ],
  },
  {
    id: 'VT06_GV',
    code: 'CMNV 01/GD-THPT (Giáo viên THPT)',
    title: 'Bảng 3. Giáo viên THPT (Chung, chưa phân bậc) — Chuẩn Thông tư 99/2026 (GV1.01 – GV6.02)',
    groupLabel: 'Nhóm 2 — Giáo viên THPT (Định mức 18t/tuần; GVCN 14t/tuần; Tự cân bằng GVCN / Phụ đạo / HSG)',
    tasks: [
      { axis: 'T1', code: 'GV1.01', name: 'Xây dựng Kế hoạch dạy học bộ môn bám sát chương trình GDPT 2018 và phân phối chương trình 35 tuần của tổ', qtyReq: '01 KHGD môn học chi tiết 35 tuần', qualReq: 'Phù hợp đặc điểm học sinh các lớp; đúng khung thời gian năm học; Tổ trưởng duyệt', deadline: 'Trước 15/9 hằng năm', evidenceHint: 'Kế hoạch dạy học môn học đã ký duyệt trên iOffice / VnEdu', points: 5.0 },
      { axis: 'T1', code: 'GV1.02', name: 'Biên soạn Kế hoạch bài dạy (giáo án) số hóa đầy đủ theo tiến trình 4 hoạt động và chuẩn bị thiết bị/học liệu trước khi dạy', qtyReq: '100% tiết dạy có giáo án ký số', qualReq: 'Đáp ứng chuẩn kiến thức, phát triển năng lực; ứng dụng CNTT/AI hiệu quả; ký số đúng hạn', deadline: 'Trước 01 tuần lên lớp', evidenceHint: 'Giáo án điện tử ký duyệt trên VnEdu; Sổ mượn thiết bị dạy học', points: 6.0 },
      { axis: 'T1', code: 'GV1.03', name: 'Trực tiếp giảng dạy chính khóa theo định mức chuẩn Thông tư 99 (18t/tuần; GVCN 14t/tuần) và quản lý nền nếp học sinh trên lớp', qtyReq: '100% tiết dạy (630t hoặc 490t/năm)', qualReq: 'Dạy đúng TKB, không bỏ giờ; quản lý lớp học nền nếp; tỷ lệ đạt chuẩn >= 95%', deadline: '35 tuần thực học', evidenceHint: 'Sổ đầu bài điện tử VnEdu; Lịch báo giảng; Bảng điểm ĐGTX', points: 11.0 },
      { axis: 'T1', code: 'GV1.04', name: 'Thực hiện giảng dạy Hoạt động trải nghiệm, hướng nghiệp (HĐTN-HN), Giáo dục địa phương (GDĐP) hoặc chuyên đề theo phân công', qtyReq: '100% tiết HĐTN-HN / GDĐP / CĐ', qualReq: 'Thiết kế hoạt động sinh động, thu hút trên 90% học sinh tham gia tích cực', deadline: 'Theo lịch phân công', evidenceHint: 'Sổ đầu bài điện tử các lớp; Kế hoạch bài dạy HĐTN-HN / GDĐP', points: 3.0 },
      { axis: 'T2', code: 'GV2.01', name: 'Xây dựng công cụ kiểm tra, đánh giá thường xuyên và định kỳ (ma trận, bản đặc tả, ngân hàng đề kiểm tra và thang điểm)', qtyReq: 'Bộ câu hỏi ĐGTX & ma trận, đề GK, CK', qualReq: 'Đúng ma trận đặc tả Bộ GD&ĐT; bám sát các mức độ nhận thức; bảo mật tuyệt đối', deadline: 'Trước mỗi đợt KTĐK', evidenceHint: 'Đề kiểm tra; Bản đặc tả, ma trận có xác nhận của Tổ trưởng', points: 2.0 },
      { axis: 'T2', code: 'GV2.02', name: 'Tổ chức kiểm tra thường xuyên và kiểm tra định kỳ nghiêm túc theo đúng kế hoạch khảo thí của nhà trường', qtyReq: 'Đủ cột điểm ĐGTX & 04 đợt KTĐK', qualReq: 'Tổ chức kiểm tra công bằng, nghiêm túc, đúng quy chế; đa dạng hình thức đánh giá', deadline: 'Hằng tuần / Đợt thi', evidenceHint: 'Lịch kiểm tra; Bài kiểm tra học sinh; Biên bản coi thi tập trung', points: 2.0 },
      { axis: 'T2', code: 'GV2.03', name: 'Chấm bài kiểm tra, trả bài, nhận xét cụ thể và cập nhật điểm số, học bạ số lên VnEdu đúng quy định (chậm nhất 07 ngày sau thi)', qtyReq: '100% bài kiểm tra & học bạ số', qualReq: 'Chấm bài khách quan, chữa bài chi tiết; số liệu khớp đúng 100% trên VnEdu', deadline: 'Chậm nhất 07 ngày sau thi', evidenceHint: 'Bài kiểm tra lưu trữ; Sổ điểm điện tử VnEdu; Học bạ số', points: 2.0 },
      { axis: 'T2', code: 'GV2.04', name: 'Thống kê, phân tích phổ điểm các lớp dạy và đề xuất giải pháp điều chỉnh phương pháp dạy học cải thiện chất lượng', qtyReq: '04 Bảng phân tích phổ điểm', qualReq: 'Chỉ rõ nguyên nhân điểm thấp, xác định chính xác danh sách HS cần phụ đạo', deadline: 'Sau mỗi đợt KTĐK', evidenceHint: 'Báo cáo phân tích phổ điểm của giáo viên gửi Tổ trưởng', points: 2.0 },
      { axis: 'T2', code: 'GV2.05', name: 'Tham gia rà soát, phản biện độc lập đề kiểm tra dùng chung của tổ và ngân hàng đề của trường', qtyReq: 'Phiếu góp ý / biên bản rà soát đề', qualReq: 'Phát hiện sớm lỗi diễn đạt, sai sót khoa học; nâng cao chất lượng ngân hàng đề', deadline: 'Trước các đợt thi', evidenceHint: 'Phiếu góp ý phản biện đề thi; Biên bản sinh hoạt nhóm CM', points: 2.0 },
      { axis: 'T3', code: 'GV3.01', name: 'Thực hiện công tác giáo viên chủ nhiệm lớp, quản lý toàn diện học sinh, phối hợp cha mẹ học sinh và duy trì sĩ số lớp học 100%', qtyReq: 'Sổ CN điện tử; 03 họp CMHS/năm', qualReq: 'Duy trì sĩ số 100%; tỷ lệ rèn luyện Tốt >= 90%; ngăn chặn kịp thời bạo lực học đường', deadline: 'Hằng ngày / Học kỳ', evidenceHint: 'Sổ chủ nhiệm VnEdu; Biên bản họp CMHS; Báo cáo thi đua tuần', points: 3.0 },
      { axis: 'T3', code: 'GV3.02', name: 'Tổ chức phụ đạo học sinh chưa đạt yêu cầu cần đạt và tham gia giảng dạy ôn thi tốt nghiệp THPT Khối 12 phân hóa', qtyReq: '100% buổi phụ đạo & ôn thi TN K12', qualReq: 'Học sinh yếu có tiến bộ; kết quả thi thử tốt nghiệp THPT đạt mục tiêu trường giao', deadline: 'Thường xuyên / Đợt ôn', evidenceHint: 'Kế hoạch phụ đạo; Sổ điểm theo dõi HS yếu; Bảng điểm thi thử K12', points: 2.5 },
      { axis: 'T3', code: 'GV3.03', name: 'Tư vấn học tập, định hướng nghề nghiệp, hỗ trợ tâm lý học đường và hỗ trợ học sinh có hoàn cảnh đặc biệt, học hòa nhập (11A9)', qtyReq: 'Nhật ký tư vấn & hồ sơ hỗ trợ HS', qualReq: 'Tư vấn tận tâm, đúng sở trường; bảo mật thông tin; tạo điều kiện HS hòa nhập', deadline: 'Thường xuyên trong năm', evidenceHint: 'Sổ nhật ký tư vấn học sinh; KHGD cá nhân HS khuyết tật', points: 1.5 },
      { axis: 'T3', code: 'GV3.04', name: 'Bồi dưỡng đội tuyển HSG / IELTS / hướng dẫn dự án KHKT, STEM, Khởi nghiệp cấp Tỉnh hoặc hỗ trợ câu lạc bộ học sinh', qtyReq: 'Hồ sơ bồi dưỡng HSG / KHKT / CLB', qualReq: 'Nhiệt tình, chuyên sâu; đạt chỉ tiêu giải Sở GD&ĐT giao hoặc sân chơi học thuật hiệu quả', deadline: 'Theo đợt / Học kỳ', evidenceHint: 'Kế hoạch bồi dưỡng HSG/KHKT; Biên bản sinh hoạt CLB', points: 3.0 },
      { axis: 'T4', code: 'GV4.01', name: 'Tham gia đầy đủ sinh hoạt tổ chuyên môn (>= 2 tuần/lần), tích cực dự giờ đồng nghiệp theo định mức (>= 10 tiết/năm)', qtyReq: '100% họp tổ & ≥ 10 tiết dự giờ/năm', qualReq: 'Tham gia thảo luận chuyên môn trách nhiệm; phiếu dự giờ ghi chép chi tiết', deadline: '2 tuần/lần & năm học', evidenceHint: 'Sổ nghị quyết họp tổ chuyên môn; Sổ dự giờ cá nhân', points: 3.5 },
      { axis: 'T4', code: 'GV4.02', name: 'Tự học, tự bồi dưỡng thường xuyên (BDTX) nâng cao năng lực nghề nghiệp theo chuẩn chức danh trên TEMIS và hỗ trợ đồng nghiệp', qtyReq: '100% mô-đun BDTX trên TEMIS', qualReq: 'Hoàn thành đúng hạn bài kiểm tra trắc nghiệm, tự luận BDTX; minh chứng đầy đủ', deadline: 'Theo tiến độ Sở GD&ĐT', evidenceHint: 'Chứng nhận hoàn thành các mô-đun BDTX trên hệ thống TEMIS', points: 3.5 },
      { axis: 'T4', code: 'GV4.03', name: 'Tích cực khai thác, sử dụng trang thiết bị dạy học hiện có và xây dựng học liệu điện tử đóng góp vào kho tài nguyên số của tổ', qtyReq: '100% tiết thực hành & đóng góp học liệu', qualReq: 'Sử dụng thiết bị an toàn, đúng quy trình; chia sẻ học liệu chuẩn xác cho đồng nghiệp', deadline: 'Hằng tuần / Tháng', evidenceHint: 'Sổ mượn thiết bị dạy học; Kho học liệu số trên OneDrive tổ', points: 3.0 },
      { axis: 'T5', code: 'GV5.01', name: 'Áp dụng phương pháp dạy học tích cực, đổi mới kiểm tra đánh giá phát triển năng lực và chủ trì/tham gia chuyên đề Nghiên cứu bài học', qtyReq: 'KHBD đổi mới & chuyên đề NCBH', qualReq: 'Giờ dạy sinh động, cuốn hút; học sinh chủ động chiếm lĩnh kiến thức', deadline: 'Thường xuyên trong năm', evidenceHint: 'Kế hoạch bài dạy; Biên bản sinh hoạt NCBH của tổ', points: 3.0 },
      { axis: 'T5', code: 'GV5.02', name: 'Viết sáng kiến kinh nghiệm (SKKN), đề tài NCKHSPƯD, làm đồ dùng dạy học tự làm hoặc hướng dẫn học sinh thi KHKT/STEM', qtyReq: '01 SKKN cấp trường / sản phẩm KHKT', qualReq: 'Sáng kiến xuất phát từ thực tiễn giảng dạy, có khả năng nhân rộng và hiệu quả rõ nét', deadline: 'Tháng 4/2027', evidenceHint: 'Bản thuyết minh SKKN / Đồ dùng dạy học; Biên bản nghiệm thu', points: 2.5 },
      { axis: 'T5', code: 'GV5.03', name: 'Ứng dụng công nghệ thông tin, trí tuệ nhân tạo (AI), khai thác phần mềm dạy học và chia sẻ học liệu số trong nhóm bộ môn', qtyReq: '100% tiết dạy bài giảng số & AI', qualReq: 'Sử dụng thành thạo phần mềm trình chiếu, giao bài trực tuyến và kho học liệu chung', deadline: 'Hằng quý / Năm học', evidenceHint: 'Bài giảng điện tử tương tác; Kho học liệu số trên OneDrive tổ', points: 2.5 },
      { axis: 'T6', code: 'GV6.01', name: 'Tham gia nghiêm túc công tác coi thi, chấm thi các kỳ thi tuyển sinh 10, tốt nghiệp THPT, khảo sát chất lượng', qtyReq: '100% lượt điều động làm thi', qualReq: 'Có mặt đúng giờ; thực hiện nghiêm quy chế thi, bảo mật bài thi tuyệt đối', deadline: 'Theo các đợt thi', evidenceHint: 'Quyết định điều động làm thi; Biên bản bàn giao bài thi', points: 3.0 },
      { axis: 'T6', code: 'GV6.02', name: 'Thực hiện nghiêm túc quy chế chuyên môn, ngày công, giờ công, báo cáo định kỳ và nhiệm vụ đột xuất BGH giao', qtyReq: '100% báo cáo, ngày công & nộp KPI', qualReq: 'Chấp hành nghiêm kỷ luật lao động; nộp minh chứng KPI quý đúng hạn', deadline: 'Tháng / Quý / Đột xuất', evidenceHint: 'Bảng chấm công; Bảng minh chứng KPI quý; Phiếu xác nhận Tổ trưởng', points: 4.0 },
    ],
  },
  {
    id: 'VT_TV',
    code: 'VCHT07/GD-THPT (Thư viện)',
    title: 'Vị trí Hỗ trợ 1. Nhân viên Thư viện (Tổ Văn phòng) — Vũ Thị Minh Nguyệt (TV1.01 – TV6.02)',
    groupLabel: 'Nhóm 3 — Viên chức hỗ trợ, phục vụ (Tổ Văn phòng quản lý & đánh giá)',
    tasks: [
      { axis: 'T1', code: 'PT4.101', name: 'Xây dựng Kế hoạch dạy học bộ môn và kế hoạch chuyên đề phân hóa theo khối lớp phụ trách (35 tuần)', qtyReq: '01 KHGD môn học & PPCT 35 tuần', qualReq: 'Đúng định hướng CT GDPT 2018; phân hóa năng lực HS; được Tổ trưởng và PHT duyệt', deadline: 'Trước 15/9 hằng năm', evidenceHint: 'Kế hoạch giáo dục môn học ký duyệt trên iOffice / VnEdu', points: 5.0 },
      { axis: 'T1', code: 'PT4.102', name: 'Biên soạn Kế hoạch bài dạy (giáo án) số hóa mẫu mực theo tiến trình 4 hoạt động và tích hợp học liệu số', qtyReq: '100% tiết dạy có giáo án ký số', qualReq: 'Đáp ứng chuẩn kiến thức, phát triển năng lực; ứng dụng CNTT/AI hiệu quả', deadline: 'Trước 01 tuần lên lớp', evidenceHint: 'Hồ sơ giáo án điện tử đã ký duyệt trên VnEdu / OneDrive', points: 6.0 },
      { axis: 'T1', code: 'PT4.103', name: 'Trực tiếp giảng dạy chính khóa theo định mức chuẩn Thông tư 99 (18t/tuần; GVCN 14t/tuần) và quản lý nền nếp học sinh trên lớp', qtyReq: '100% tiết dạy (630t hoặc 490t/năm)', qualReq: 'Dạy đúng TKB, không bỏ giờ; tỷ lệ học sinh đạt chuẩn môn học >= 95%', deadline: '35 tuần thực học', evidenceHint: 'Sổ đầu bài điện tử VnEdu; Lịch báo giảng tuần 1–35', points: 11.0 },
      { axis: 'T1', code: 'PT4.104', name: 'Tổ chức hoạt động giáo dục, trải nghiệm - hướng nghiệp (HĐTN-HN), Giáo dục địa phương (GDĐP) hoặc dạy chuyên đề theo phân công', qtyReq: '100% tiết HĐTN-HN / GDĐP / CĐ', qualReq: 'Thiết kế hoạt động sinh động, thu hút trên 90% học sinh tham gia tích cực', deadline: 'Theo kế hoạch tuần', evidenceHint: 'Sổ đầu bài lớp dạy HĐTN-HN / GDĐP; Kế hoạch tổ chức', points: 3.0 },
      { axis: 'T2', code: 'PT4.201', name: 'Xây dựng công cụ kiểm tra, đánh giá định kỳ (ma trận, bản đặc tả, ngân hàng đề kiểm tra và thang điểm)', qtyReq: 'Bộ ma trận, đặc tả & đề GK, CK', qualReq: 'Đúng ma trận đặc tả Bộ GD&ĐT; độ phân hóa cao; bảo mật tuyệt đối', deadline: 'Trước mỗi đợt KTĐK', evidenceHint: 'Bản đặc tả, ma trận và đề kiểm tra gốc có xác nhận Tổ trưởng', points: 2.0 },
      { axis: 'T2', code: 'PT4.202', name: 'Tổ chức kiểm tra thường xuyên và kiểm tra định kỳ nghiêm túc theo đúng kế hoạch khảo thí của trường', qtyReq: 'Đủ cột điểm ĐGTX & 04 đợt KTĐK', qualReq: 'Tổ chức kiểm tra công bằng, nghiêm túc, đa dạng hình thức đánh giá', deadline: 'Hằng tuần / Đợt thi', evidenceHint: 'Lịch kiểm tra; Bài kiểm tra học sinh; Biên bản coi thi', points: 2.0 },
      { axis: 'T2', code: 'PT4.203', name: 'Chấm bài kiểm tra, trả bài, nhận xét cụ thể và cập nhật điểm số, học bạ số lên VnEdu đúng quy định (chậm nhất 07 ngày sau thi)', qtyReq: '100% bài kiểm tra & học bạ số', qualReq: 'Chấm bài khách quan; số liệu khớp đúng 100% với học bạ số trên VnEdu', deadline: 'Chậm nhất 07 ngày sau thi', evidenceHint: 'Bài kiểm tra lưu trữ; Sổ điểm điện tử VnEdu; Học bạ số', points: 2.0 },
      { axis: 'T2', code: 'PT4.204', name: 'Thống kê, phân tích phổ điểm các lớp dạy và đề xuất giải pháp điều chỉnh phương pháp dạy học', qtyReq: '04 Bảng phân tích phổ điểm', qualReq: 'Chỉ rõ nguyên nhân điểm thấp, xác định chính xác danh sách HS cần phụ đạo', deadline: 'Sau mỗi đợt KTĐK', evidenceHint: 'Báo cáo phân tích phổ điểm của giáo viên gửi Tổ trưởng', points: 2.0 },
      { axis: 'T2', code: 'PT4.205', name: 'Tham gia rà soát, phản biện độc lập đề kiểm tra dùng chung của tổ và ngân hàng đề của trường', qtyReq: 'Biên bản rà soát, phản biện đề thi', qualReq: 'Phát hiện sớm lỗi diễn đạt, sai sót khoa học; nâng cao chất lượng ngân hàng đề', deadline: 'Trước các đợt thi', evidenceHint: 'Phiếu góp ý phản biện đề thi; Biên bản sinh hoạt nhóm CM', points: 2.0 },
      { axis: 'T3', code: 'PT4.301', name: 'Thực hiện công tác giáo viên chủ nhiệm lớp, quản lý toàn diện học sinh và phối hợp chặt chẽ với cha mẹ học sinh (03 biên bản họp CMHS/năm)', qtyReq: 'Sổ CN điện tử; 100% sĩ số', qualReq: 'Duy trì sĩ số 100%; tỷ lệ rèn luyện Tốt >= 90%; ngăn chặn kịp thời bạo lực học đường', deadline: 'Hằng ngày / Học kỳ', evidenceHint: 'Sổ chủ nhiệm VnEdu; Biên bản họp CMHS; Báo cáo thi đua tuần', points: 2.5 },
      { axis: 'T3', code: 'PT4.302', name: 'Tổ chức phụ đạo học sinh chưa đạt yêu cầu cần đạt và tham gia ôn thi tốt nghiệp THPT Khối 12 phân hóa', qtyReq: '100% buổi phụ đạo & ôn thi TN K12', qualReq: 'Học sinh yếu có tiến bộ; kết quả thi thử tốt nghiệp THPT đạt mục tiêu trường giao', deadline: 'Thường xuyên / Đợt ôn', evidenceHint: 'Kế hoạch phụ đạo; Sổ điểm theo dõi HS yếu; Bảng điểm thi thử K12', points: 2.0 },
      { axis: 'T3', code: 'PT4.303', name: 'Tư vấn học tập, định hướng nghề nghiệp, hỗ trợ tâm lý học đường và hỗ trợ học sinh học hòa nhập (lớp 11A9 nếu dạy)', qtyReq: 'Hồ sơ tư vấn & KHGD cá nhân', qualReq: 'Tư vấn tận tâm, đúng sở trường; bảo mật thông tin học sinh', deadline: 'Thường xuyên trong năm', evidenceHint: 'Sổ nhật ký tư vấn học sinh; KHGD cá nhân HS khuyết tật', points: 1.5 },
      { axis: 'T3', code: 'PT4.304', name: 'Trực tiếp phụ trách bồi dưỡng đội tuyển học sinh giỏi (HSG) lớp 12 / đội tuyển IELTS / hướng dẫn dự án KHKT, STEM cấp Tỉnh', qtyReq: 'Đủ 4 giai đoạn bồi dưỡng / dự án', qualReq: 'Giáo án bồi dưỡng chuyên sâu; đạt chỉ tiêu giải Sở GD&ĐT giao', deadline: 'Tháng 8 đến tháng 1', evidenceHint: 'Kế hoạch và hồ sơ bồi dưỡng HSG; Quyết định công nhận giải cấp tỉnh', points: 4.0 },
      { axis: 'T4', code: 'PT4.401', name: 'Tham gia đầy đủ sinh hoạt tổ chuyên môn (>= 2 tuần/lần), thực hiện dự giờ (>= 12 tiết/năm) và bồi dưỡng thường xuyên TEMIS', qtyReq: '≥ 12 tiết dự giờ/năm & 100% TEMIS', qualReq: 'Tham gia thảo luận học thuật sôi nổi; cập nhật minh chứng BDTX đầy đủ', deadline: '2 tuần/lần & năm học', evidenceHint: 'Sổ dự giờ cá nhân; Chứng nhận hoàn thành BDTX trên TEMIS', points: 3.0 },
      { axis: 'T4', code: 'PT4.402', name: 'Chủ trì ít nhất 01 chuyên đề đổi mới PPDH/KTĐG cấp trường hoặc dạy thể nghiệm nghiên cứu bài học', qtyReq: '01 Chuyên đề cấp trường / tiết NCBH', qualReq: 'Chuyên đề có hàm lượng khoa học cao, được đồng nghiệp đánh giá xếp loại Tốt', deadline: 'Trong năm học', evidenceHint: 'Hồ sơ chuyên đề cấp trường; Biên bản sinh hoạt NCBH của tổ', points: 3.0 },
      { axis: 'T4', code: 'PT4.403', name: 'Xây dựng học liệu điện tử mẫu, ngân hàng câu hỏi phân hóa đóng góp vào kho tài nguyên số của tổ (≥ 60 câu trắc nghiệm hoặc 02 bài giảng số)', qtyReq: '≥ 60 câu hỏi số / 02 bài giảng mẫu', qualReq: 'Câu hỏi bám sát định dạng đề thi mới của Bộ GD&ĐT; đúng bản quyền', deadline: 'Hằng quý / Năm học', evidenceHint: 'Kho học liệu số của trường / OneDrive của tổ chuyên môn', points: 2.5 },
      { axis: 'T4', code: 'PT4.404', name: 'Hướng dẫn đồng nghiệp trẻ nâng cao tay nghề hoặc hướng dẫn sinh viên thực tập sư phạm đạt kết quả Tốt', qtyReq: 'Hồ sơ hỗ trợ đồng nghiệp / SV thực tập', qualReq: 'Kèm cặp tận tình, giúp giáo viên mới tiến bộ rõ rệt về kỹ năng sư phạm', deadline: 'Theo đợt phân công', evidenceHint: 'Biên bản dự giờ giúp đỡ đồng nghiệp; Hồ sơ thực tập sư phạm', points: 1.5 },
      { axis: 'T5', code: 'PT4.501', name: 'Thực hiện đề tài nghiên cứu khoa học sư phạm ứng dụng trong giảng dạy hoặc quản lý giáo dục', qtyReq: '01 Báo cáo đề tài NCKHSPƯD', qualReq: 'Phương pháp nghiên cứu chuẩn mực; số liệu thực nghiệm đối chứng tin cậy', deadline: 'Trước 20/5', evidenceHint: 'Báo cáo đề tài NCKHSPƯD nộp Hội đồng khoa học nhà trường', points: 3.0 },
      { axis: 'T5', code: 'PT4.502', name: 'Viết sáng kiến kinh nghiệm (SKKN) cấp cơ sở hoặc hướng dẫn học sinh đoạt giải nghiên cứu KHKT/STEM cấp tỉnh', qtyReq: '01 SKKN đạt trở lên / dự án tỉnh', qualReq: 'Sáng kiến có tính mới, tính thực tiễn cao, có khả năng nhân rộng toàn ngành', deadline: 'Tháng 4/2027', evidenceHint: 'Bản mô tả SKKN; Quyết định công nhận SKKN của Sở GD&ĐT / Trường', points: 3.0 },
      { axis: 'T5', code: 'PT4.503', name: 'Ứng dụng trí tuệ nhân tạo (AI), phần mềm chuyển đổi số trong soạn bài, giảng dạy và kiểm tra đánh giá', qtyReq: '100% tiết dạy bài giảng số & AI', qualReq: 'Khai thác hiệu quả phần mềm kiểm tra trực tuyến; tạo hứng thú cho người học', deadline: 'Hằng ngày / Học kỳ', evidenceHint: 'Kế hoạch bài dạy có minh chứng ứng dụng AI/CNTT', points: 2.0 },
      { axis: 'T6', code: 'PT4.601', name: 'Tham gia công tác coi thi, chấm thi tốt nghiệp THPT, tuyển sinh lớp 10 và các kỳ thi khảo sát chất lượng', qtyReq: '100% lượt điều động làm thi', qualReq: 'Chấp hành nghiêm quy chế thi; bảo mật bài thi; không để xảy ra vi phạm', deadline: 'Theo các đợt thi', evidenceHint: 'Quyết định điều động của Sở GD&ĐT và Trường; Biên bản bàn giao bài thi', points: 3.0 },
      { axis: 'T6', code: 'PT4.602', name: 'Tham gia công tác kiểm tra nội bộ, ban giám khảo hội thi, hội đồng chấm SKKN hoặc tư vấn chuyên môn', qtyReq: '100% đoàn kiểm tra / BGK phân công', qualReq: 'Làm việc công tâm, khách quan; lập biên bản kiểm tra chính xác', deadline: 'Theo kế hoạch KTNB', evidenceHint: 'Quyết định thành lập ban kiểm tra/giám khảo; Biên bản kiểm tra', points: 2.0 },
      { axis: 'T6', code: 'PT4.603', name: 'Thực hiện nghiêm túc chế độ thông tin, báo cáo, kỷ luật lao động và các nhiệm vụ đột xuất BGH giao', qtyReq: '100% họp hội đồng, tổ & nộp KPI', qualReq: 'Chấp hành tuyệt đối phân công của BGH; nộp báo cáo đúng tiến độ', deadline: 'Tháng / Quý / Đột xuất', evidenceHint: 'Sổ điểm danh họp; Bảng minh chứng KPI quý; Phiếu giao việc đột xuất', points: 2.0 },
    ],
  },
  {
    id: 'VT07_B3',
    code: 'CMNV 02/GD-THPT (Bậc 3 - Hạng II/III)',
    title: 'Bảng 3.2. Giáo viên THPT Bậc 3 — Chuẩn Thông tư 99/2026 (PT3.101 – PT3.602)',
    groupLabel: 'Nhóm 2 — Giáo viên THPT Hạng II, III / Bậc 3 (Định mức 18t/tuần; GVCN 14t/tuần)',
    tasks: [
      { axis: 'T1', code: 'PT3.101', name: 'Xây dựng Kế hoạch dạy học bộ môn bám sát chương trình GDPT 2018 và phân phối chương trình 35 tuần của tổ', qtyReq: '01 KHGD môn học chi tiết 35 tuần', qualReq: 'Phù hợp đặc điểm học sinh các lớp; đúng khung thời gian năm học; Tổ trưởng duyệt', deadline: 'Trước 15/9 hằng năm', evidenceHint: 'Kế hoạch dạy học môn học đã ký duyệt trên iOffice / VnEdu', points: 5.0 },
      { axis: 'T1', code: 'PT3.102', name: 'Soạn Kế hoạch bài dạy (giáo án) đầy đủ theo tiến trình 4 hoạt động và chuẩn bị thiết bị dạy học trước khi dạy', qtyReq: '100% bài dạy có giáo án ký số', qualReq: 'Giáo án đúng yêu cầu cần đạt, rèn kỹ năng tự học cho HS; ký số đúng tiến độ', deadline: 'Trước 01 tuần lên lớp', evidenceHint: 'Giáo án điện tử ký duyệt trên VnEdu; Sổ mượn thiết bị dạy học', points: 6.0 },
      { axis: 'T1', code: 'PT3.103', name: 'Trực tiếp giảng dạy chính khóa theo định mức chuẩn Thông tư 99 (18t/tuần; GVCN 14t/tuần) và quản lý chặt chẽ học sinh trên lớp', qtyReq: '100% tiết dạy (630t hoặc 490t/năm)', qualReq: 'Dạy đúng tiến độ PPCT, không cắt xén giờ dạy; quản lý lớp học nền nếp', deadline: '35 tuần thực học', evidenceHint: 'Sổ đầu bài điện tử VnEdu; Lịch báo giảng; Bảng điểm ĐGTX', points: 11.0 },
      { axis: 'T1', code: 'PT3.104', name: 'Thực hiện giảng dạy Hoạt động trải nghiệm, hướng nghiệp (HĐTN-HN), Giáo dục địa phương (GDĐP) hoặc hoạt động giáo dục theo phân công', qtyReq: '100% tiết HĐTN-HN / GDĐP / CĐ', qualReq: 'Thực hiện đầy đủ quy trình tổ chức hoạt động trải nghiệm; đánh giá khách quan', deadline: 'Theo lịch phân công', evidenceHint: 'Sổ đầu bài điện tử các lớp; Kế hoạch bài dạy HĐTN-HN / GDĐP', points: 3.0 },
      { axis: 'T2', code: 'PT3.201', name: 'Xây dựng câu hỏi, đề kiểm tra thường xuyên và tham gia đóng góp câu hỏi cho đề kiểm tra định kỳ của nhóm môn', qtyReq: 'Bộ câu hỏi ĐGTX & ma trận KTĐK', qualReq: 'Câu hỏi đúng chuẩn kiến thức kỹ năng; bám sát 4 mức độ nhận thức', deadline: 'Theo từng đợt kiểm tra', evidenceHint: 'Đề kiểm tra thường xuyên; Bản phân công ra đề của nhóm chuyên môn', points: 2.0 },
      { axis: 'T2', code: 'PT3.202', name: 'Tổ chức kiểm tra thường xuyên và tham gia tổ chức kiểm tra định kỳ nghiêm túc theo quy chế chuyên môn', qtyReq: 'Đủ đầu điểm ĐGTX & GK, CK', qualReq: 'Tổ chức kiểm tra nghiêm túc, khách quan, đúng lịch; hướng dẫn HS trung thực', deadline: 'Hằng tuần / Định kỳ', evidenceHint: 'Bài kiểm tra thường xuyên của học sinh; Lịch kiểm tra định kỳ', points: 2.0 },
      { axis: 'T2', code: 'PT3.203', name: 'Chấm bài kiểm tra, chữa bài chi tiết và cập nhật điểm số, nhận xét học bạ điện tử trên VnEdu đúng thời hạn', qtyReq: '100% bài kiểm tra & điểm VnEdu', qualReq: 'Chấm đúng đáp án, thang điểm; chữa bài chi tiết; khớp đúng số liệu VnEdu', deadline: 'Đợt thi / Cuối kỳ', evidenceHint: 'Bài kiểm tra học sinh; Sổ theo dõi đánh giá; Dữ liệu VnEdu', points: 2.0 },
      { axis: 'T2', code: 'PT3.204', name: 'Theo dõi kết quả học tập bộ môn của học sinh và phối hợp đề xuất giải pháp cải thiện chất lượng học tập', qtyReq: 'Bảng tổng hợp điểm sau mỗi đợt KT', qualReq: 'Nắm chắc sự tiến bộ hoặc sa sút của HS; báo cáo kịp thời với GVCN', deadline: 'Sau mỗi đợt KTĐK', evidenceHint: 'Báo cáo chất lượng bộ môn nộp Tổ trưởng; Sổ theo dõi HS', points: 2.0 },
      { axis: 'T2', code: 'PT3.205', name: 'Thực hiện rà soát, góp ý về ma trận và đề kiểm tra định kỳ trong các buổi sinh hoạt chuyên môn nhóm', qtyReq: 'Phiếu góp ý ma trận & đề KTĐK', qualReq: 'Đóng góp ý kiến trách nhiệm, phát hiện kịp thời điểm chưa phù hợp', deadline: 'Trước các đợt thi', evidenceHint: 'Biên bản họp nhóm chuyên môn rà soát đề kiểm tra định kỳ', points: 2.0 },
      { axis: 'T3', code: 'PT3.301', name: 'Thực hiện công tác giáo viên chủ nhiệm lớp, phối hợp giáo dục học sinh và duy trì sĩ số lớp học 100%', qtyReq: 'Sổ CN; đủ các buổi họp CMHS', qualReq: 'Bao quát nề nếp lớp học; liên hệ chặt chẽ PHHS; giải quyết kịp thời mâu thuẫn', deadline: 'Hằng tuần / Học kỳ', evidenceHint: 'Sổ chủ nhiệm; Bảng tổng hợp thi đua lớp; Biên bản họp CMHS', points: 3.5 },
      { axis: 'T3', code: 'PT3.302', name: 'Tham gia phụ đạo học sinh chưa đạt chuẩn và tham gia giảng dạy ôn thi tốt nghiệp THPT Khối 12', qtyReq: '100% buổi phụ đạo & ôn thi TN K12', qualReq: 'Học sinh yếu nắm kiến thức cơ bản; cải thiện điểm kiểm tra và thi tốt nghiệp', deadline: 'Thường xuyên / HK II', evidenceHint: 'Kế hoạch phụ đạo; Danh sách HS phụ đạo/ôn thi; Sổ theo dõi buổi dạy', points: 3.0 },
      { axis: 'T3', code: 'PT3.303', name: 'Thực hiện công tác tư vấn học tập, hỗ trợ tâm lý học sinh và giúp đỡ học sinh có hoàn cảnh đặc biệt, học hòa nhập', qtyReq: 'Nhật ký tư vấn & hồ sơ hỗ trợ HS', qualReq: 'Lắng nghe, tôn trọng học sinh; tư vấn đúng mực, bảo mật thông tin', deadline: 'Thường xuyên trong kỳ', evidenceHint: 'Sổ nhật ký tư vấn học sinh; Phiếu phối hợp phòng Tư vấn tâm lý', points: 2.0 },
      { axis: 'T3', code: 'PT3.304', name: 'Phối hợp bồi dưỡng học sinh giỏi hoặc hỗ trợ tổ chức các hoạt động câu lạc bộ, phong trào học sinh', qtyReq: 'Tài liệu nâng cao / sinh hoạt CLB', qualReq: 'Nhiệt tình, trách nhiệm; tạo sân chơi học tập hào hứng, lành mạnh cho HS', deadline: 'Theo đợt / Học kỳ', evidenceHint: 'Kế hoạch hoạt động CLB môn học; Biên bản sinh hoạt CLB', points: 1.5 },
      { axis: 'T4', code: 'PT3.401', name: 'Tham gia đầy đủ sinh hoạt tổ chuyên môn (>= 2 tuần/lần), tích cực dự giờ đồng nghiệp theo định mức (>= 10 tiết/năm)', qtyReq: '100% họp tổ & ≥ 10 tiết dự giờ/năm', qualReq: 'Tham gia thảo luận chuyên môn trách nhiệm; phiếu dự giờ ghi chép chi tiết', deadline: '2 tuần/lần & năm học', evidenceHint: 'Sổ nghị quyết họp tổ chuyên môn; Sổ dự giờ cá nhân', points: 3.5 },
      { axis: 'T4', code: 'PT3.402', name: 'Tự học, tự bồi dưỡng thường xuyên (BDTX) nâng cao năng lực nghề nghiệp theo chuẩn chức danh trên TEMIS', qtyReq: '100% mô-đun BDTX trên TEMIS', qualReq: 'Hoàn thành đúng hạn bài kiểm tra trắc nghiệm, tự luận BDTX; minh chứng đầy đủ', deadline: 'Theo tiến độ Sở GD&ĐT', evidenceHint: 'Chứng nhận hoàn thành các mô-đun BDTX trên hệ thống TEMIS', points: 3.5 },
      { axis: 'T4', code: 'PT3.403', name: 'Tích cực khai thác, sử dụng trang thiết bị dạy học hiện có và tham gia đóng góp học liệu chuyên môn', qtyReq: '100% tiết thực hành mượn TBDH', qualReq: 'Sử dụng thiết bị an toàn, đúng quy trình kỹ thuật; chia sẻ học liệu cho đồng nghiệp', deadline: 'Hằng tuần / Tháng', evidenceHint: 'Sổ mượn thiết bị dạy học; Sổ theo dõi sử dụng phòng bộ môn', points: 3.0 },
      { axis: 'T5', code: 'PT3.501', name: 'Áp dụng phương pháp dạy học tích cực, đổi mới kiểm tra đánh giá phát triển năng lực học sinh', qtyReq: 'KHBD tổ chức hoạt động nhóm/dự án', qualReq: 'Giờ dạy sinh động, cuốn hút; học sinh chủ động chiếm lĩnh kiến thức', deadline: 'Thường xuyên trong năm', evidenceHint: 'Kế hoạch bài dạy; Phiếu đánh giá tiết dạy của Tổ trưởng / đồng nghiệp', points: 3.0 },
      { axis: 'T5', code: 'PT3.502', name: 'Viết sáng kiến kinh nghiệm (SKKN), làm đồ dùng dạy học tự làm hoặc hỗ trợ hướng dẫn học sinh thi STEM', qtyReq: '01 SKKN cấp trường / đồ dùng dạy học', qualReq: 'Sáng kiến xuất phát từ thực tiễn giảng dạy, nâng cao chất lượng học tập bộ môn', deadline: 'Tháng 4/2027', evidenceHint: 'Bản thuyết minh SKKN / Đồ dùng dạy học; Biên bản nghiệm thu', points: 2.5 },
      { axis: 'T5', code: 'PT3.503', name: 'Ứng dụng công nghệ thông tin, khai thác phần mềm dạy học và chia sẻ học liệu số trong nhóm bộ môn', qtyReq: '100% tiết dạy ứng dụng CNTT trực quan', qualReq: 'Sử dụng thành thạo phần mềm trình chiếu, giao bài trực tuyến và kho học liệu chung', deadline: 'Hằng quý / Năm học', evidenceHint: 'Bài giảng điện tử tương tác; Kho học liệu số trên OneDrive tổ', points: 2.5 },
      { axis: 'T6', code: 'PT3.601', name: 'Tham gia nghiêm túc công tác coi thi, chấm thi các kỳ thi tuyển sinh 10, tốt nghiệp THPT, khảo sát', qtyReq: '100% lượt điều động làm thi', qualReq: 'Có mặt đúng giờ; thực hiện nghiêm quy chế thi, bảo mật bài thi tuyệt đối', deadline: 'Theo các đợt thi', evidenceHint: 'Quyết định điều động làm thi; Biên bản bàn giao bài thi', points: 3.0 },
      { axis: 'T6', code: 'PT3.602', name: 'Thực hiện nghiêm túc quy chế chuyên môn, ngày công, giờ công, báo cáo định kỳ và nhiệm vụ đột xuất BGH giao', qtyReq: '100% báo cáo, ngày công & nộp KPI', qualReq: 'Chấp hành nghiêm kỷ luật lao động; nộp minh chứng KPI quý đúng hạn', deadline: 'Tháng / Quý / Đột xuất', evidenceHint: 'Bảng chấm công; Bảng minh chứng KPI quý; Phiếu xác nhận Tổ trưởng', points: 4.0 },
    ],
  },
  {
    id: 'VT_TV',
    code: 'VCHT07/GD-THPT (Thư viện)',
    title: 'Vị trí Hỗ trợ 1. Nhân viên Thư viện (Tổ Ngữ văn) — Vũ Thị Minh Nguyệt (TV1.01 – TV6.02)',
    groupLabel: 'Nhóm 3 — Viên chức hỗ trợ, phục vụ (Sinh hoạt Tổ Ngữ văn • QĐ 158 & Quy chế 243)',
    tasks: [
      { axis: 'T1', code: 'TV1.01', name: 'Tổ chức phục vụ bạn đọc (84 CBGVNV, 1.448 HS) mượn trả sách giáo khoa, sách tham khảo, báo chí và khai thác phòng đọc thư viện chuẩn mức độ 1', qtyReq: '100% ngày làm việc', qualReq: 'Phục vụ kịp thời, chu đáo, đúng nội quy thư viện trường học', deadline: 'Hằng ngày / Quý', evidenceHint: 'Sổ mượn trả sách; Nhật ký phục vụ Thư viện', points: 11.0 },
      { axis: 'T1', code: 'TV1.02', name: 'Quản lý, phân loại, sắp xếp kho sách theo chuẩn nghiệp vụ; bảo quản chống mối mọt, hư hỏng, thất thoát tài sản thư viện', qtyReq: '100% đầu sách thư viện', qualReq: 'Khoa học, dễ tra cứu, bảo đảm an toàn phòng chống cháy nổ', deadline: 'Thường xuyên', evidenceHint: 'Sổ kiểm kê sách; Sơ đồ kho sách thư viện', points: 8.0 },
      { axis: 'T1', code: 'TV1.03', name: 'Tham mưu kế hoạch bổ sung sách giáo khoa, sách nghiệp vụ, tài liệu tham khảo hằng năm và cấp phát đầy đủ cho giáo viên, học sinh', qtyReq: '100% nhu cầu đăng ký', qualReq: 'Đúng danh mục Bộ GD&ĐT phê duyệt, kịp thời đầu năm học / học kỳ', deadline: 'Đầu / Cuối quý', evidenceHint: 'Danh mục đề xuất sách; Biên bản bàn giao sách', points: 6.0 },
      { axis: 'T2', code: 'TV2.01', name: 'Xây dựng kế hoạch hoạt động thư viện theo quý/năm học; cập nhật đầy đủ, chính xác sổ đăng ký cá biệt, sổ tổng quát', qtyReq: '100% hồ sơ thư viện', qualReq: 'Đúng chuẩn nghiệp vụ thư viện trường phổ thông mức độ 1, 2', deadline: 'Đầu & Cuối quý', evidenceHint: 'Kế hoạch Thư viện; Sổ đăng ký cá biệt, sổ tổng quát', points: 5.0 },
      { axis: 'T2', code: 'TV2.02', name: 'Phân loại, biên mục, dán nhãn sách mới nhập và quản lý hồ sơ thẻ bạn đọc của giáo viên, học sinh toàn Trường', qtyReq: '100% sách mới & thẻ bạn đọc', qualReq: 'Chính xác, đầy đủ thông tin, đúng quy trình nghiệp vụ', deadline: 'Theo đợt nhập sách', evidenceHint: 'Sổ biên mục; Danh sách thẻ bạn đọc 33 lớp', points: 5.0 },
      { axis: 'T3', code: 'TV3.01', name: 'Phối hợp với Tổ Ngữ văn và Đoàn trường tổ chức Ngày hội đọc sách, giới thiệu sách mới theo chủ điểm và phát triển văn hóa đọc', qtyReq: '≥ 01 hoạt động / quý', qualReq: 'Thu hút đông đảo học sinh tham gia, hiệu quả thiết thực', deadline: 'Cuối quý', evidenceHint: 'Kế hoạch giới thiệu sách; Hình ảnh Ngày hội đọc sách', points: 6.0 },
      { axis: 'T3', code: 'TV3.02', name: 'Hỗ trợ học sinh lớp 12 (500 HS) và 09 đội tuyển HSG khai thác tài liệu ôn thi, tài liệu tham khảo chuyên sâu', qtyReq: '100% lượt yêu cầu tài liệu', qualReq: 'Tận tình, hướng dẫn tra cứu nhanh chóng, hiệu quả', deadline: 'Thường xuyên', evidenceHint: 'Sổ theo dõi phục vụ ôn thi K12 & đội tuyển HSG', points: 4.0 },
      { axis: 'T4', code: 'TV4.01', name: 'Tham gia sinh hoạt Tổ Văn phòng đầy đủ (≥ 01 lần/tháng) và phối hợp các tổ chuyên môn cập nhật học liệu dạy học', qtyReq: '100% buổi sinh hoạt Tổ Văn phòng', qualReq: 'Nắm bắt kịp thời nhu cầu tài liệu dạy học của giáo viên 06 tổ CM', deadline: 'Hằng tháng', evidenceHint: 'Biên bản họp Tổ Văn phòng', points: 6.0 },
      { axis: 'T4', code: 'TV4.02', name: 'Tự học, tham gia tập huấn bồi dưỡng nâng cao nghiệp vụ thư viện trường học và chuyển đổi số thư viện', qtyReq: '100% lớp tập huấn & BDTX', qualReq: 'Nắm vững tiêu chuẩn thư viện trường phổ thông mức độ 1, 2', deadline: 'Cuối quý', evidenceHint: 'Chứng nhận tập huấn; Hồ sơ BDTX', points: 4.0 },
      { axis: 'T5', code: 'TV5.01', name: 'Ứng dụng phần mềm quản lý thư viện, số hóa danh mục sách, xây dựng kho học liệu điện tử phục vụ dạy và học trực tuyến', qtyReq: '100% đầu sách số hóa', qualReq: 'Tra cứu nhanh chóng, đồng bộ dữ liệu thư viện số', deadline: 'Thường xuyên', evidenceHint: 'Dữ liệu phần mềm Thư viện; Kho học liệu thư viện số', points: 5.0 },
      { axis: 'T5', code: 'TV5.02', name: 'Đề xuất cải tiến không gian đọc, góc thư viện mở và hình thức tuyên truyền giới thiệu sách qua kênh số của Trường', qtyReq: '≥ 01 cải tiến / bài giới thiệu số', qualReq: 'Tăng lượt bạn đọc đến thư viện so với kỳ trước', deadline: 'Cuối quý', evidenceHint: 'Báo cáo lượt bạn đọc; Bài giới thiệu sách trên Cổng TTĐT', points: 3.0 },
      { axis: 'T6', code: 'TV6.01', name: 'Thực hiện báo cáo thống kê hoạt động thư viện định kỳ và kiểm kê tài sản sách cuối kỳ/năm chính xác', qtyReq: '100% báo cáo & kiểm kê sách', qualReq: 'Số liệu chính xác, nộp đúng thời hạn quy định', deadline: 'Cuối quý', evidenceHint: 'Báo cáo thống kê Thư viện; Biên bản kiểm kê sách', points: 4.0 },
      { axis: 'T6', code: 'TV6.02', name: 'Chấp hành kỷ luật lao động, giờ giấc làm việc và thực hiện các nhiệm vụ chung của Trường', qtyReq: '100% ngày công & phân công', qualReq: 'Đúng giờ, nghiêm túc, thái độ phục vụ chuẩn mực', deadline: 'Theo lịch trường', evidenceHint: 'Bảng theo dõi ngày công Tổ Văn phòng', points: 3.0 },
    ],
  },
  {
    id: 'VT_TBT',
    code: 'VCHT04/GD-THPT (Thiết bị TN)',
    title: 'Vị trí Hỗ trợ 2. Nhân viên Thiết bị, thí nghiệm (Tổ Văn phòng) — Bùi Thu Hà (TBT1.01 – TBT6.02)',
    groupLabel: 'Nhóm 3 — Viên chức hỗ trợ, phục vụ (Tổ Văn phòng quản lý & đánh giá)',
    tasks: [
      { axis: 'T1', code: 'TBT1.01', name: 'Chuẩn bị, bàn giao và thu hồi thiết bị dạy học, hóa chất, dụng cụ thí nghiệm thực hành cho các giờ học bộ môn tại 09 phòng bộ môn', qtyReq: '100% tiết thực hành đăng ký', qualReq: 'Đầy đủ, chính xác, an toàn tuyệt đối trước giờ lên lớp', deadline: 'Hằng ngày / Quý', evidenceHint: 'Sổ mượn trả thiết bị; Lịch thực hành 09 phòng bộ môn', points: 13.0 },
      { axis: 'T1', code: 'TBT1.02', name: 'Quản lý, bảo dưỡng, vệ sinh 09 phòng học bộ môn, phòng thí nghiệm và sắp xếp thiết bị khoa học, ngăn nắp', qtyReq: '100% (09 phòng bộ môn & TBDH)', qualReq: 'An toàn phòng chống cháy nổ, hóa chất, không để hư hỏng', deadline: 'Hằng tuần / Quý', evidenceHint: 'Sổ theo dõi phòng bộ môn; Biên bản kiểm tra an toàn hóa chất', points: 7.0 },
      { axis: 'T1', code: 'TBT1.03', name: 'Rà soát danh mục thiết bị dạy học tối thiểu, đề xuất mua sắm bổ sung, sửa chữa thiết bị hư hỏng kịp thời', qtyReq: '100% nhu cầu các tổ CM', qualReq: 'Đúng danh mục Bộ GD&ĐT ban hành, tiết kiệm hiệu quả', deadline: 'Đầu / Cuối quý', evidenceHint: 'Đề xuất mua sắm TBDH; Biên bản sửa chữa thiết bị', points: 5.0 },
      { axis: 'T2', code: 'TBT2.01', name: 'Xây dựng kế hoạch hoạt động thiết bị thí nghiệm theo quý/năm học; cập nhật đầy đủ sổ theo dõi thiết bị dạy học', qtyReq: '100% hồ sơ thiết bị thí nghiệm', qualReq: 'Đúng quy định quản lý tài sản công và quy chế chuyên môn', deadline: 'Đầu & Cuối quý', evidenceHint: 'Kế hoạch TBDH; Sổ theo dõi tài sản thiết bị', points: 5.0 },
      { axis: 'T2', code: 'TBT2.02', name: 'Kiểm kê định kỳ thiết bị, hóa chất, tài sản các phòng học bộ môn và đối chiếu số liệu với Kế toán', qtyReq: '100% kỳ kiểm kê tài sản', qualReq: 'Số liệu khớp 100%, ghi rõ tình trạng sử dụng từng thiết bị', deadline: 'Cuối học kỳ / Quý', evidenceHint: 'Biên bản kiểm kê TBDH; Bảng đối chiếu với Kế toán', points: 5.0 },
      { axis: 'T3', code: 'TBT3.01', name: 'Phối hợp với Tổ Vật lý - CN, Tổ Hóa - Sinh hỗ trợ học sinh thực hành, nghiên cứu KHKT, STEM cấp Tỉnh', qtyReq: '100% lượt đăng ký nghiên cứu', qualReq: 'Hỗ trợ kỹ thuật kịp thời, bảo đảm an toàn thí nghiệm', deadline: 'Theo lịch trường', evidenceHint: 'Xác nhận phối hợp Tổ CM; Hồ sơ hỗ trợ dự án STEM/KHKT', points: 6.0 },
      { axis: 'T3', code: 'TBT3.02', name: 'Chuẩn bị thiết bị, điều kiện kỹ thuật phục vụ các kỳ thi thực hành, hội giảng và sinh hoạt chuyên đề của giáo viên', qtyReq: '100% sự kiện chuyên môn', qualReq: 'Chu đáo, chính xác, không để xảy ra sự cố kỹ thuật', deadline: 'Theo lịch trường', evidenceHint: 'Sổ phục vụ hội giảng, kỳ thi thực hành', points: 4.0 },
      { axis: 'T4', code: 'TBT4.01', name: 'Tham gia sinh hoạt Tổ Văn phòng đầy đủ (≥ 01 lần/tháng) và phối hợp các tổ chuyên môn KHTN sử dụng thiết bị', qtyReq: '100% buổi sinh hoạt Tổ Văn phòng', qualReq: 'Nắm bắt lịch thực hành của giáo viên các tổ KHTN', deadline: 'Hằng tháng', evidenceHint: 'Biên bản họp Tổ Văn phòng', points: 6.0 },
      { axis: 'T4', code: 'TBT4.02', name: 'Tự học BDTX và tham gia tập huấn nghiệp vụ quản lý thiết bị thí nghiệm, an toàn hóa chất trường học', qtyReq: '100% lớp tập huấn & BDTX', qualReq: 'Cập nhật danh mục thiết bị dạy học tối thiểu mới', deadline: 'Cuối quý', evidenceHint: 'Chứng nhận tập huấn; Hồ sơ BDTX', points: 4.0 },
      { axis: 'T5', code: 'TBT5.01', name: 'Ứng dụng CNTT, phần mềm quản lý thiết bị dạy học và số hóa danh mục thiết bị, lịch đăng ký mượn trực tuyến', qtyReq: '100% dữ liệu thiết bị cập nhật', qualReq: 'Đồng bộ với CSDL ngành, giáo viên đăng ký thuận tiện', deadline: 'Thường xuyên', evidenceHint: 'Phần mềm quản lý thiết bị; Dữ liệu CSDL ngành', points: 5.0 },
      { axis: 'T5', code: 'TBT5.02', name: 'Cải tiến cách bảo quản dụng cụ thí nghiệm, hóa chất hoặc tự làm/sửa chữa đồ dùng dạy học tiết kiệm kinh phí', qtyReq: '≥ 01 cải tiến / đồ dùng tự làm', qualReq: 'Thiết thực, nâng cao tuổi thọ thiết bị thí nghiệm', deadline: 'Cuối quý', evidenceHint: 'Ghi nhận biên bản tổ; Sản phẩm cải tiến / sửa chữa', points: 3.0 },
      { axis: 'T6', code: 'TBT6.01', name: 'Thực hiện báo cáo tình hình sử dụng thiết bị dạy học định kỳ, đột xuất cho Ban Giám hiệu và Sở GD&ĐT', qtyReq: '100% báo cáo quý', qualReq: 'Số liệu chính xác, nộp đúng thời hạn quy định', deadline: 'Cuối quý', evidenceHint: 'Báo cáo sử dụng TBDH định kỳ', points: 4.0 },
      { axis: 'T6', code: 'TBT6.02', name: 'Chấp hành kỷ luật lao động, giờ giấc làm việc và thực hiện các nhiệm vụ chung của Trường', qtyReq: '100% ngày công & phân công', qualReq: 'Đúng giờ, nghiêm túc, đúng nội quy cơ quan', deadline: 'Theo lịch trường', evidenceHint: 'Bảng theo dõi ngày công Tổ Văn phòng', points: 3.0 },
    ],
  },
  {
    id: 'VT_YT',
    code: 'VCHT06/GD-THPT (Y tế)',
    title: 'Vị trí Hỗ trợ 3. Nhân viên Y tế trường học — Vũ Thị Phượng (YT1.01 – YT6.02)',
    groupLabel: 'Nhóm 3 — Viên chức hỗ trợ, phục vụ (Tổ Văn phòng)',
    tasks: [
      { axis: 'T1', code: 'YT1.01', name: 'Trực phòng y tế, chăm sóc sức khỏe ban đầu, sơ cấp cứu kịp thời cho 1.448 học sinh và 84 CBGVNV trong thời gian học tập tại Trường', qtyReq: '100% ngày học', qualReq: 'Xử lý đúng phác đồ sơ cấp cứu, không để xảy ra biến chứng', deadline: 'Hằng ngày / Quý', evidenceHint: 'Sổ theo dõi sức khỏe; Nhật ký phòng Y tế', points: 13.0 },
      { axis: 'T1', code: 'YT1.02', name: 'Quản lý tủ thuốc, vật tư y tế thiết yếu bảo đảm đầy đủ danh mục theo quy định của Bộ Y tế', qtyReq: '100% danh mục thuốc thiết yếu', qualReq: 'Thuốc còn hạn sử dụng, bảo quản đúng quy chuẩn y tế', deadline: 'Hằng tuần / Quý', evidenceHint: 'Sổ nhập xuất thuốc; Biên bản kiểm kê tủ thuốc', points: 6.0 },
      { axis: 'T1', code: 'YT1.03', name: 'Theo dõi, kiểm tra vệ sinh môi trường, nước uống học đường, an toàn thực phẩm và phòng chống dịch bệnh', qtyReq: '100% tuần học', qualReq: 'Không để xảy ra ngộ độc thực phẩm hay dịch bệnh lây lan trong trường', deadline: 'Hằng tuần / Quý', evidenceHint: 'Biên bản kiểm tra VSATTP & phòng chống dịch bệnh', points: 6.0 },
      { axis: 'T2', code: 'YT2.01', name: 'Xây dựng kế hoạch công tác y tế học đường theo quý/năm học; lập và quản lý hồ sơ theo dõi sức khỏe 1.448 học sinh', qtyReq: '100% (1.448 hồ sơ sức khỏe HS)', qualReq: 'Đầy đủ, khoa học, cập nhật kịp thời tình trạng sức khỏe từng học sinh', deadline: 'Đầu & Cuối quý', evidenceHint: 'Kế hoạch Y tế học đường; Hồ sơ sức khỏe 33 lớp', points: 5.0 },
      { axis: 'T2', code: 'YT2.02', name: 'Lập danh sách, đối chiếu hồ sơ Bảo hiểm y tế (BHYT) học sinh đạt 100% (1.448 HS) và bảo hiểm thân thể đúng quy định', qtyReq: '100% (1.448 HS) tham gia BHYT', qualReq: 'Đạt tỷ lệ 100% học sinh tham gia BHYT, không sai sót dữ liệu', deadline: 'Theo đợt thu BHYT', evidenceHint: 'Danh sách BHYT 33 lớp; Biên bản đối chiếu BHXH', points: 5.0 },
      { axis: 'T3', code: 'YT3.01', name: 'Phối hợp tổ chức khám sức khỏe định kỳ cho học sinh và tuyên truyền phòng chống dịch bệnh, tai nạn thương tích', qtyReq: '100% đợt khám & tuyên truyền', qualReq: 'Chu đáo, an toàn, phối hợp chặt chẽ với Trạm Y tế xã Nam Trực', deadline: 'Theo lịch trường', evidenceHint: 'Hồ sơ khám sức khỏe định kỳ; Bài tuyên truyền y tế', points: 6.0 },
      { axis: 'T3', code: 'YT3.02', name: 'Trực y tế phục vụ các kỳ thi, hội thao HKPĐ, hoạt động ngoại khóa và hội nghị của nhà trường', qtyReq: '100% kỳ thi & sự kiện', qualReq: 'Sẵn sàng cơ số thuốc, xử lý kịp thời các tình huống phát sinh', deadline: 'Theo lịch trường', evidenceHint: 'Lịch trực y tế kỳ thi, HKPĐ, ngoại khóa', points: 4.0 },
      { axis: 'T4', code: 'YT4.01', name: 'Tham gia sinh hoạt Tổ Văn phòng (≥ 01 lần/tháng) và phối hợp GVCN theo dõi học sinh có bệnh nền/khuyết tật (11A9)', qtyReq: '100% buổi họp Tổ VP', qualReq: 'Phối hợp chặt chẽ, bảo đảm an toàn sức khỏe cho học sinh', deadline: 'Hằng tháng', evidenceHint: 'Biên bản họp Tổ Văn phòng', points: 6.0 },
      { axis: 'T4', code: 'YT4.02', name: 'Tham gia tập huấn chuyên môn nghiệp vụ y tế trường học, phòng chống dịch bệnh do Ngành Y tế/GD&ĐT tổ chức', qtyReq: '100% lớp tập huấn y tế', qualReq: 'Cập nhật kịp thời hướng dẫn phòng chống dịch mới', deadline: 'Cuối quý', evidenceHint: 'Chứng nhận tập huấn Y tế học đường', points: 4.0 },
      { axis: 'T5', code: 'YT5.01', name: 'Ứng dụng CNTT, phần mềm quản lý sức khỏe học sinh, kê khai BHYT điện tử và cập nhật CSDL ngành', qtyReq: '100% dữ liệu BHYT & sức khỏe số', qualReq: 'Đồng bộ chính xác dữ liệu BHYT và sức khỏe 1.448 học sinh', deadline: 'Thường xuyên', evidenceHint: 'Dữ liệu BHYT điện tử; CSDL ngành', points: 5.0 },
      { axis: 'T5', code: 'YT5.02', name: 'Xây dựng ấn phẩm/bài truyền thông giáo dục sức khỏe số (phòng chống thuốc lá điện tử, sức khỏe vị thành niên)', qtyReq: '≥ 01 sản phẩm truyền thông / quý', qualReq: 'Nội dung thiết thực, phù hợp lứa tuổi học sinh THPT', deadline: 'Cuối quý', evidenceHint: 'Bài truyền thông số / Infographic sức khỏe', points: 3.0 },
      { axis: 'T6', code: 'YT6.01', name: 'Thực hiện báo cáo công tác y tế học đường, thống kê tai nạn thương tích/dịch bệnh định kỳ và đột xuất', qtyReq: '100% báo cáo y tế quý', qualReq: 'Chính xác, nộp đúng thời hạn quy định', deadline: 'Cuối quý', evidenceHint: 'Báo cáo Y tế học đường định kỳ', points: 4.0 },
      { axis: 'T6', code: 'YT6.02', name: 'Chấp hành kỷ luật lao động, giờ giấc làm việc và thực hiện các nhiệm vụ chung của Trường', qtyReq: '100% ngày công & phân công', qualReq: 'Đúng giờ, nghiêm túc, tận tâm phục vụ', deadline: 'Theo lịch trường', evidenceHint: 'Bảng theo dõi ngày công Tổ Văn phòng', points: 3.0 },
    ],
  },
  {
    id: 'VT_VT',
    code: 'VCHT14/GD-THPT (Văn thư - Thủ quỹ)',
    title: 'Vị trí Hỗ trợ 4. Nhân viên Văn thư - Thủ quỹ — Nguyễn Thị Mai (VT1.01 – VT6.02)',
    groupLabel: 'Nhóm 3 — Viên chức hỗ trợ, phục vụ (Tổ Văn phòng)',
    tasks: [
      { axis: 'T1', code: 'VT1.01', name: 'Tiếp nhận, đăng ký, trình duyệt, chuyển giao văn bản đến; kiểm tra thể thức và ban hành văn bản đi đúng Nghị định 30/2020/NĐ-CP', qtyReq: '100% văn bản đi / đến', qualReq: 'Đúng thể thức NĐ 30/2020/NĐ-CP, chuyển xử lý ngay trong ngày', deadline: 'Hằng ngày / Quý', evidenceHint: 'Sổ văn bản đi/đến; Hệ thống điều hành iOffice', points: 11.0 },
      { axis: 'T1', code: 'VT1.02', name: 'Quản lý, sử dụng con dấu của Trường và thiết bị ký số cơ quan bảo đảm an toàn, đúng thẩm quyền', qtyReq: '100% văn bản đóng dấu / ký số', qualReq: 'Tuyệt đối an toàn, không đóng dấu khống chỉ hoặc sai thẩm quyền', deadline: 'Hằng ngày', evidenceHint: 'Sổ quản lý con dấu; Nhật ký sử dụng chứng thư số', points: 5.0 },
      { axis: 'T1', code: 'VT1.03', name: 'Thực hiện nghiệp vụ Thủ quỹ: thu, chi tiền mặt đúng phiếu thu/chi hợp lệ, quản lý két quỹ an toàn và đối chiếu Kế toán', qtyReq: '100% giao dịch quỹ tiền mặt', qualReq: 'Chính xác tuyệt đối, không để chênh lệch tồn quỹ', deadline: 'Hằng ngày / Tháng', evidenceHint: 'Sổ quỹ tiền mặt; Biên bản kiểm kê quỹ hằng tháng', points: 9.0 },
      { axis: 'T2', code: 'VT2.01', name: 'Lập danh mục hồ sơ, thu nhận, chỉnh lý, bảo quản hồ sơ lưu trữ cơ quan ngăn nắp, an toàn phòng chống cháy nổ', qtyReq: '100% hồ sơ lưu trữ cơ quan', qualReq: 'Khoa học, dễ tra cứu, đúng quy định Luật Lưu trữ', deadline: 'Cuối quý', evidenceHint: 'Danh mục hồ sơ lưu trữ; Kho lưu trữ cơ quan', points: 5.0 },
      { axis: 'T2', code: 'VT2.02', name: 'Quản lý, bảo quản và thực hiện thủ tục cấp phát bằng tốt nghiệp THPT, học bạ, giấy chứng nhận của học sinh', qtyReq: '100% hồ sơ văn bằng / học bạ', qualReq: 'Chính xác, đầy đủ chữ ký nhận, không để thất lạc', deadline: 'Thường xuyên', evidenceHint: 'Sổ cấp phát bằng tốt nghiệp; Sổ quản lý học bạ', points: 5.0 },
      { axis: 'T3', code: 'VT3.01', name: 'Phối hợp phục vụ công tác tuyển sinh lớp 10 (484 HS), thi tốt nghiệp THPT (500 HS), in sao tài liệu hội nghị và kiểm tra định kỳ', qtyReq: '100% kỳ thi & hội nghị', qualReq: 'Bảo mật tuyệt đối đề thi, phục vụ kịp thời, chu đáo', deadline: 'Theo lịch trường', evidenceHint: 'Hồ sơ tuyển sinh; Nhật ký phục vụ sao in kỳ thi', points: 6.0 },
      { axis: 'T3', code: 'VT3.02', name: 'Tiếp nhận và giải quyết thủ tục hành chính (chuyển trường, xác nhận học sinh, sao y bản chính) cho học sinh và phụ huynh', qtyReq: '100% lượt giải quyết thủ tục', qualReq: 'Đúng quy trình, thái độ phục vụ tận tình, văn minh lịch sự', deadline: 'Hằng ngày', evidenceHint: 'Sổ theo dõi chuyển trường, cấp giấy xác nhận, sao y', points: 4.0 },
      { axis: 'T4', code: 'VT4.01', name: 'Tham gia sinh hoạt Tổ Văn phòng (≥ 01 lần/tháng) và phối hợp chặt chẽ với 06 tổ chuyên môn', qtyReq: '100% buổi họp Tổ VP', qualReq: 'Thông tin văn bản chỉ đạo kịp thời đến các tổ', deadline: 'Hằng tháng', evidenceHint: 'Biên bản họp Tổ Văn phòng', points: 6.0 },
      { axis: 'T4', code: 'VT4.02', name: 'Tự học BDTX và tham gia tập huấn nghiệp vụ văn thư điện tử, lưu trữ số và quản lý quỹ', qtyReq: '100% lớp tập huấn & BDTX', qualReq: 'Nắm vững quy định mới về văn thư - lưu trữ số', deadline: 'Cuối quý', evidenceHint: 'Chứng nhận tập huấn; Hồ sơ BDTX', points: 4.0 },
      { axis: 'T5', code: 'VT5.01', name: 'Vận hành hệ thống quản lý văn bản và điều hành điện tử (iOffice), thực hiện ký số và gửi nhận văn bản liên thông', qtyReq: '100% văn bản điện tử liên thông', qualReq: 'Gửi nhận thông suốt, đúng thời hạn xử lý trên trục liên thông', deadline: 'Hằng ngày', evidenceHint: 'Dữ liệu văn bản điện tử trên iOffice', points: 5.0 },
      { axis: 'T5', code: 'VT5.02', name: 'Số hóa hồ sơ lưu trữ, sổ đăng bộ, sổ cấp phát văn bằng và cải tiến quy trình tiếp nhận thủ tục hành chính', qtyReq: '≥ 01 kho số / cải tiến hành chính', qualReq: 'Tra cứu nhanh chóng, giảm thời gian chờ đợi của người dân', deadline: 'Cuối quý', evidenceHint: 'Kho dữ liệu số hóa; Quy trình cải tiến hành chính', points: 3.0 },
      { axis: 'T6', code: 'VT6.01', name: 'Thực hiện báo cáo thống kê công tác văn thư - lưu trữ định kỳ, đột xuất và báo cáo kiểm kê quỹ', qtyReq: '100% báo cáo quý', qualReq: 'Chính xác, nộp đúng thời hạn quy định', deadline: 'Cuối quý', evidenceHint: 'Báo cáo công tác văn thư lưu trữ & kiểm kê quỹ', points: 4.0 },
      { axis: 'T6', code: 'VT6.02', name: 'Chấp hành kỷ luật lao động, giờ giấc làm việc và thực hiện các nhiệm vụ chung của Trường', qtyReq: '100% ngày công & phân công', qualReq: 'Đúng giờ, nghiêm túc, bảo mật thông tin cơ quan', deadline: 'Theo lịch trường', evidenceHint: 'Bảng theo dõi ngày công Tổ Văn phòng', points: 3.0 },
    ],
  },
  {
    id: 'VT_BV',
    code: 'HĐLĐ NĐ 235 (Bảo vệ)',
    title: 'Vị trí HĐLĐ 1. Nhân viên Bảo vệ trường học — Trần Văn Năm, Lê Anh Vũ (BV1.01 – BV6.02)',
    groupLabel: 'Người lao động hợp đồng NĐ 235 (Tổ Văn phòng • Tổng hợp riêng)',
    tasks: [
      { axis: 'T1', code: 'BV1.01', name: 'Trực bảo vệ cổng trường và tuần tra canh gác bảo đảm an ninh trật tự, an toàn cho người và tài sản nhà trường 24/24 giờ', qtyReq: '100% ca trực phân công 24/24h', qualReq: 'Không để xảy ra mất cắp tài sản, gây rối an ninh trật tự', deadline: 'Hằng ngày', evidenceHint: 'Sổ trực bảo vệ; Lịch phân công ca trực', points: 14.0 },
      { axis: 'T1', code: 'BV1.02', name: 'Kiểm tra đóng mở cửa 33 phòng học, 09 phòng chức năng; kiểm soát hệ thống điện, nước sau giờ học', qtyReq: '100% ca trực đóng/mở cửa', qualReq: 'Không để thất thoát điện nước, phát hiện kịp thời hư hỏng', deadline: 'Hằng ngày', evidenceHint: 'Sổ bàn giao ca trực; Nhật ký kiểm tra phòng học', points: 6.0 },
      { axis: 'T1', code: 'BV1.03', name: 'Kiểm tra phương tiện phòng cháy chữa cháy (PCCC) và đánh trống/chuông báo giờ ra vào lớp đúng quy định', qtyReq: '100% buổi học & kiểm tra PCCC', qualReq: 'Báo giờ chính xác tuyệt đối, bảo đảm an toàn PCCC', deadline: 'Hằng ngày', evidenceHint: 'Biên bản kiểm tra PCCC; Lịch báo giờ học', points: 5.0 },
      { axis: 'T2', code: 'BV2.01', name: 'Ghi chép đầy đủ sổ trực bảo vệ, ký bàn giao ca trực rõ ràng giữa các kíp trực', qtyReq: '100% ca trực bàn giao', qualReq: 'Trung thực, rõ ràng, phản ánh đúng tình hình trong ca', deadline: 'Hằng ngày', evidenceHint: 'Sổ bàn giao ca trực bảo vệ', points: 5.0 },
      { axis: 'T2', code: 'BV2.02', name: 'Kiểm soát và ghi chép sổ theo dõi khách đến liên hệ công tác, phụ huynh ra vào cổng trường đúng nội quy', qtyReq: '100% lượt khách đến trường', qualReq: 'Hướng dẫn lịch sự, không để người lạ tự ý vào khu lớp học', deadline: 'Hằng ngày', evidenceHint: 'Sổ theo dõi khách ra vào cổng trường', points: 5.0 },
      { axis: 'T3', code: 'BV3.01', name: 'Phối hợp Đoàn trường và Ban nề nếp điều tiết giao thông trước cổng trường (Cổng trường ATGT), giữ gìn nền nếp học sinh ra vào cổng', qtyReq: '100% buổi học đầu/cuối giờ', qualReq: 'Bảo đảm an toàn giao thông cổng trường, không ùn tắc', deadline: 'Hằng ngày', evidenceHint: 'Xác nhận Tổ Văn phòng & Đoàn trường', points: 6.0 },
      { axis: 'T3', code: 'BV3.02', name: 'Thực hiện nhiệm vụ bảo vệ an toàn tuyệt đối cho các kỳ kiểm tra, tuyển sinh lớp 10, thi tốt nghiệp THPT và hội nghị', qtyReq: '100% kỳ thi & sự kiện', qualReq: 'Nghiêm túc, đúng quy chế thi và phân công của Hội đồng', deadline: 'Theo lịch trường', evidenceHint: 'Phân công bảo vệ kỳ thi; Xác nhận Hội đồng thi', points: 4.0 },
      { axis: 'T4', code: 'BV4.01', name: 'Tham gia họp Tổ Văn phòng đầy đủ (≥ 01 lần/tháng) và chấp hành nghiêm kỷ luật lao động, giờ giấc ca trực', qtyReq: '100% buổi họp & ca trực', qualReq: 'Không bỏ vị trí trực, mặc trang phục bảo vệ đúng quy định', deadline: 'Hằng tháng', evidenceHint: 'Biên bản họp Tổ Văn phòng; Bảng chấm công', points: 6.0 },
      { axis: 'T4', code: 'BV4.02', name: 'Tham gia tập huấn nghiệp vụ bảo vệ, phòng cháy chữa cháy và cứu nạn cứu hộ (PCCC & CNCH)', qtyReq: '100% đợt tập huấn PCCC', qualReq: 'Sử dụng thành thạo phương tiện chữa cháy tại chỗ', deadline: 'Theo lịch trường', evidenceHint: 'Chứng nhận tập huấn PCCC & CNCH', points: 4.0 },
      { axis: 'T5', code: 'BV5.01', name: 'Theo dõi hệ thống camera an ninh, chuông báo giờ tự động để giám sát an toàn khuôn viên trường học', qtyReq: '100% ca trực giám sát camera', qualReq: 'Phát hiện sớm các nguy cơ mất an toàn để xử lý kịp thời', deadline: 'Hằng ngày', evidenceHint: 'Nhật ký theo dõi hệ thống camera an ninh', points: 5.0 },
      { axis: 'T5', code: 'BV5.02', name: 'Đề xuất giải pháp tăng cường an ninh trật tự, tiết kiệm điện nước và bảo vệ tài sản nhà trường', qtyReq: '≥ 01 đề xuất / quý', qualReq: 'Thiết thực, phù hợp điều kiện thực tế của Trường', deadline: 'Cuối quý', evidenceHint: 'Ghi nhận biên bản họp Tổ Văn phòng', points: 3.0 },
      { axis: 'T6', code: 'BV6.01', name: 'Báo cáo kịp thời các tình huống phát sinh về an ninh, trật tự, hư hỏng cơ sở vật chất cho Tổ trưởng Tổ VP và BGH', qtyReq: '100% sự việc phát sinh', qualReq: 'Kịp thời, trung thực, chính xác', deadline: 'Thường xuyên', evidenceHint: 'Sổ ghi nhận sự việc; Báo cáo nhanh BGH', points: 4.0 },
      { axis: 'T6', code: 'BV6.02', name: 'Thực hiện các nhiệm vụ đột xuất khác do Tổ trưởng Tổ Văn phòng và Ban Giám hiệu phân công', qtyReq: '100% nhiệm vụ giao đột xuất', qualReq: 'Nhiệt tình, trách nhiệm, hoàn thành đúng yêu cầu', deadline: 'Theo phân công', evidenceHint: 'Xác nhận của Tổ trưởng Tổ Văn phòng', points: 3.0 },
    ],
  },
  {
    id: 'VT_PV',
    code: 'HĐLĐ NĐ 235 (Phục vụ)',
    title: 'Vị trí HĐLĐ 2. Nhân viên Phục vụ trường học — Đặng Tất Thắng (PV1.01 – PV6.02)',
    groupLabel: 'Người lao động hợp đồng NĐ 235 (Tổ Văn phòng • Tổng hợp riêng)',
    tasks: [
      { axis: 'T1', code: 'PV1.01', name: 'Thực hiện vệ sinh khu vực hiệu bộ, phòng hội đồng, phòng họp, phòng làm việc, hành lang và cầu thang', qtyReq: '100% khu vực phân công', qualReq: 'Sạch sẽ, gọn gàng, không bụi bẩn trước giờ làm việc', deadline: 'Hằng ngày', evidenceHint: 'Lịch phân công phục vụ; Kiểm tra vệ sinh hằng ngày', points: 12.0 },
      { axis: 'T1', code: 'PV1.02', name: 'Vệ sinh khu vệ sinh chung, thu gom rác thải và giữ gìn cảnh quan sân trường Xanh - Sạch - Đẹp', qtyReq: '100% khu vệ sinh & sân trường', qualReq: 'Khử mùi, sạch sẽ, không để tồn đọng rác thải', deadline: 'Hằng ngày', evidenceHint: 'Bảng kiểm tra vệ sinh; Xác nhận Tổ Văn phòng', points: 7.0 },
      { axis: 'T1', code: 'PV1.03', name: 'Chuẩn bị nước uống, hậu cần phục vụ các cuộc họp Hội đồng, tiếp khách, hội nghị tại Trường', qtyReq: '100% cuộc họp & tiếp khách', qualReq: 'Chu đáo, sạch sẽ, kịp thời, văn minh lịch sự', deadline: 'Hằng ngày / Tuần', evidenceHint: 'Lịch hội họp; Xác nhận Tổ Văn phòng', points: 6.0 },
      { axis: 'T2', code: 'PV2.01', name: 'Quản lý, sử dụng tiết kiệm vật tư vệ sinh, dụng cụ phục vụ được cấp phát và đề xuất bổ sung kịp thời', qtyReq: '100% vật tư vệ sinh được giao', qualReq: 'Không để thất thoát, hư hỏng dụng cụ phục vụ', deadline: 'Cuối quý', evidenceHint: 'Sổ theo dõi vật tư phục vụ', points: 5.0 },
      { axis: 'T2', code: 'PV2.02', name: 'Theo dõi hiện trạng bàn ghế, quạt điện, bóng đèn, thiết bị vệ sinh tại khu vực phụ trách để báo sửa chữa', qtyReq: '100% khu vực phụ trách', qualReq: 'Kiểm tra thường xuyên, ghi nhận đầy đủ tình trạng', deadline: 'Hằng tuần', evidenceHint: 'Sổ ghi nhận sửa chữa CSVC', points: 5.0 },
      { axis: 'T3', code: 'PV3.01', name: 'Phối hợp với Tổ Văn phòng chuẩn bị khánh tiết, bàn ghế, hậu cần cho các kỳ thi, tuyển sinh 10 và kiểm tra tập trung', qtyReq: '100% kỳ thi & tuyển sinh', qualReq: 'Nhiệt tình, trách nhiệm, hoàn thành đúng thời gian quy định', deadline: 'Theo lịch trường', evidenceHint: 'Xác nhận Tổ Văn phòng & Ban Tổ chức thi', points: 6.0 },
      { axis: 'T3', code: 'PV3.02', name: 'Hỗ trợ chuẩn bị cơ sở vật chất, trang trí cho lễ khai giảng, lễ kỷ niệm, đại hội và hoạt động ngoại khóa', qtyReq: '100% sự kiện trường', qualReq: 'Chu đáo, phối hợp nhịp nhàng với các bộ phận', deadline: 'Theo lịch trường', evidenceHint: 'Xác nhận Tổ Văn phòng & Đoàn trường', points: 4.0 },
      { axis: 'T4', code: 'PV4.01', name: 'Tham gia họp Tổ Văn phòng đầy đủ (≥ 01 lần/tháng) và chấp hành nghiêm kỷ luật lao động, giờ giấc', qtyReq: '100% buổi họp & ngày công', qualReq: 'Đúng giờ, trang phục gọn gàng, quy tắc ứng xử chuẩn mực', deadline: 'Hằng tháng', evidenceHint: 'Biên bản họp Tổ Văn phòng; Bảng chấm công', points: 6.0 },
      { axis: 'T4', code: 'PV4.02', name: 'Tham gia tập huấn về vệ sinh môi trường, an toàn lao động và phòng chống cháy nổ (PCCC) tại cơ quan', qtyReq: '100% đợt tập huấn', qualReq: 'Thực hiện đúng quy trình sử dụng hóa chất tẩy rửa an toàn', deadline: 'Theo lịch trường', evidenceHint: 'Chứng nhận tập huấn; Xác nhận Tổ Văn phòng', points: 4.0 },
      { axis: 'T5', code: 'PV5.01', name: 'Thực hiện phân loại rác thải tại nguồn và chăm sóc bồn hoa, cây cảnh khu vực hiệu bộ', qtyReq: '100% khu vực được giao', qualReq: 'Góp phần xây dựng cảnh quan trường học xanh - sạch - đẹp', deadline: 'Hằng tuần', evidenceHint: 'Hình ảnh cảnh quan; Xác nhận Tổ Văn phòng', points: 5.0 },
      { axis: 'T5', code: 'PV5.02', name: 'Đề xuất cải tiến quy trình làm vệ sinh, tiết kiệm vật tư, điện nước và bảo quản tài sản khu vực phụ trách', qtyReq: '≥ 01 đề xuất / quý', qualReq: 'Thiết thực, tiết kiệm chi phí cho nhà trường', deadline: 'Cuối quý', evidenceHint: 'Ghi nhận biên bản sinh hoạt Tổ Văn phòng', points: 3.0 },
      { axis: 'T6', code: 'PV6.01', name: 'Báo cáo kịp thời các hư hỏng thiết bị vệ sinh, điện nước khu vực phụ trách cho Tổ trưởng Tổ Văn phòng', qtyReq: '100% sự cố phát hiện', qualReq: 'Kịp thời, chính xác để sửa chữa ngay', deadline: 'Thường xuyên', evidenceHint: 'Sổ ghi nhận sửa chữa CSVC', points: 4.0 },
      { axis: 'T6', code: 'PV6.02', name: 'Thực hiện các nhiệm vụ đột xuất khác do Tổ trưởng Tổ Văn phòng và Ban Giám hiệu phân công', qtyReq: '100% nhiệm vụ giao đột xuất', qualReq: 'Nhiệt tình, trách nhiệm, hoàn thành tốt công việc', deadline: 'Theo phân công', evidenceHint: 'Xác nhận của Tổ trưởng Tổ Văn phòng', points: 3.0 },
    ],
  },
];

// ============================================================================
// 5. DANH MỤC TIÊU CHÍ CHUNG (BIỂU MẪU 07 - 30 ĐIỂM) & TIÊU CHÍ TỔ (TC-06)
// ============================================================================
const GENERAL_CRITERIA_ITEMS = [
  { id: '1a', group: 1, label: '1.a. Chấp hành đường lối, chủ trương của Đảng, chính sách, pháp luật của Nhà nước và quy định của cơ quan', max: 1 },
  { id: '1b', group: 1, label: '1.b. Có lập trường chính trị vững vàng; giữ gìn phẩm chất đạo đức, lối sống lành mạnh; không suy thoái', max: 1 },
  { id: '1c', group: 1, label: '1.c. Thực hiện đúng chuẩn mực đạo đức nhà giáo, đạo đức nghề nghiệp; trung thực, khách quan, công bằng', max: 1 },
  { id: '1d', group: 1, label: '1.d. Không tham nhũng, tiêu cực, lãng phí; không lợi dụng vị trí công tác để vụ lợi (kể cả dạy thêm trái quy định)', max: 1 },
  { id: '1đ', group: 1, label: '1.đ. Có tinh thần đoàn kết, hợp tác trong công tác', max: 1 },
  { id: '1e', group: 1, label: '1.e. Có tinh thần tự phê bình và phê bình; chủ động nhận diện hạn chế và khắc phục', max: 1 },
  { id: '1g', group: 1, label: '1.g. Chấp hành sự phân công của tổ chức; thực hiện đầy đủ chức trách, nhiệm vụ', max: 1 },
  { id: '1h', group: 1, label: '1.h. Thực hiện các quy định, quy chế, nội quy của Trường (giờ giấc, hồ sơ, quy tắc ứng xử)', max: 1 },
  { id: '1i', group: 1, label: '1.i. Thực hiện kê khai và công khai tài sản, thu nhập theo quy định (hoặc đối tượng không phải kê khai)', max: 1 },
  { id: '1k', group: 1, label: '1.k. Báo cáo đầy đủ, trung thực, chính xác với cấp trên khi được yêu cầu', max: 1 },
  { id: '2a', group: 2, label: '2.a. Năng lực chuyên môn, nghiệp vụ theo yêu cầu của vị trí việc làm, chuẩn nghề nghiệp', max: 3 },
  { id: '2b', group: 2, label: '2.b. Khả năng đáp ứng nhiệm vụ thường xuyên và đột xuất', max: 2 },
  { id: '2c', group: 2, label: '2.c. Tinh thần trách nhiệm trong thực hiện nhiệm vụ', max: 3 },
  { id: '2d', group: 2, label: '2.d. Thái độ phục vụ học sinh, cha mẹ học sinh, người học và khả năng phối hợp với đồng nghiệp', max: 2 },
  { id: '3a', group: 3, label: '3.a. Có sản phẩm, giải pháp đột phá, sáng tạo mang lại giá trị, hiệu quả thiết thực (Bảng 2.3)', max: 4, isInnovation: true },
  { id: '3b', group: 3, label: '3.b. Chịu trách nhiệm trước kết quả công việc; chủ động nhận trách nhiệm khi có sai sót', max: 3 },
  { id: '3c', group: 3, label: '3.c. Chủ động đề xuất, quyết định trong phạm vi nhiệm vụ được giao; tiên phong thực hiện nhiệm vụ mới, khó', max: 3 },
];

const DEPT_CRITERIA_ITEMS = [
  { id: 'A1.1', section: 'A', label: 'A1.1. Chấp hành chủ trương, pháp luật, quy định chuyên ngành; nội quy, quy chế của Trường', max: 2 },
  { id: 'A1.2', section: 'A', label: 'A1.2. Thực hiện chỉ đạo, điều hành của Hiệu trưởng, cấp trên', max: 2 },
  { id: 'A1.3', section: 'A', label: 'A1.3. Tham gia xây dựng kế hoạch phát triển; lập kế hoạch của tổ đúng hạn', max: 2 },
  { id: 'A1.4', section: 'A', label: 'A1.4. Tổ chức thực hiện, kiểm tra, điều chỉnh kế hoạch của tổ', max: 2 },
  { id: 'A1.5', section: 'A', label: 'A1.5. Nhận diện yêu cầu mới, chủ động thích ứng (chương trình, thi, tuyển sinh, chuyển đổi số)', max: 2 },
  { id: 'A2.1', section: 'A', label: 'A2.1. Tham mưu phân công nhiệm vụ hợp lý; tham gia đánh giá viên chức đúng quy trình', max: 2 },
  { id: 'A2.2', section: 'A', label: 'A2.2. Xây dựng môi trường làm việc chuyên nghiệp, minh bạch, công khai trong tổ', max: 2 },
  { id: 'A2.3', section: 'A', label: 'A2.3. Bồi dưỡng, hỗ trợ chuyên môn cho thành viên', max: 2 },
  { id: 'A2.4', section: 'A', label: 'A2.4. Phối hợp với các tổ, bộ phận; đoàn kết nội bộ', max: 2 },
  { id: 'A2.5', section: 'A', label: 'A2.5. Kỷ luật, kỷ cương; chế độ sinh hoạt tổ (tổ CM ít nhất 01 lần/02 tuần; Tổ VP ít nhất 01 lần/tháng)', max: 2 },
  { id: 'A3.1', section: 'A', label: 'A3.1. Giải quyết công việc, phục vụ học sinh, cha mẹ học sinh đúng quy trình, thời hạn', max: 2 },
  { id: 'A3.2', section: 'A', label: 'A3.2. Ứng dụng CNTT, quản lý dữ liệu (sổ điểm, học bạ, hồ sơ điện tử)', max: 2 },
  { id: 'A3.3', section: 'A', label: 'A3.3. Rà soát, kiến nghị cải tiến quy chế, quy trình nội bộ', max: 2 },
  { id: 'A3.4', section: 'A', label: 'A3.4. Xác định biện pháp khắc phục hạn chế đã được chỉ ra', max: 2 },
  { id: 'A3.5', section: 'A', label: 'A3.5. Thực hiện, kiểm tra kết quả khắc phục', max: 2 },
  { id: 'B1.1', section: 'B', label: 'B1.1. Kết quả thực hiện nhiệm vụ theo kế hoạch (CM01–CM12 hoặc VP01–VP12)', max: 30 },
  { id: 'B2.1', section: 'B', label: 'B2.1. Sản phẩm, kết quả đáp ứng yêu cầu chất lượng (kết quả học tập, rèn luyện; hồ sơ)', max: 12 },
  { id: 'B2.2', section: 'B', label: 'B2.2. Phản hồi về dạy học, hỗ trợ người học, công việc phục vụ (tra Bảng 1.5)', max: 4 },
  { id: 'B2.3', section: 'B', label: 'B2.3. Cải thiện chất lượng so với kỳ trước, so với mục tiêu', max: 4 },
  { id: 'B3.1', section: 'B', label: 'B3.1. Sử dụng hiệu quả học liệu, thiết bị, phòng học bộ môn, điều kiện làm việc', max: 5 },
  { id: 'B3.2', section: 'B', label: 'B3.2. Phối hợp, hỗ trợ, vận dụng kết quả bồi dưỡng', max: 5 },
  { id: 'B4.1', section: 'B', label: 'B4.1. Điều chỉnh, cải tiến cách thực hiện công việc', max: 3 },
  { id: 'B4.2', section: 'B', label: 'B4.2. Ứng dụng công nghệ, dữ liệu vào công việc', max: 3 },
  { id: 'B4.3', section: 'B', label: 'B4.3. Giải pháp, sáng kiến đã áp dụng có hiệu quả', max: 4 },
];

// ============================================================================
// 6. KHỞI TẠO DANH MỤC CÔNG VIỆC CÁ NHÂN HÓA TỪ 16 VỊ TRÍ + KIÊM NHIỆM RIÊNG
// ============================================================================
const buildDefaultTasksForStaff = (staff) => {
  const defaultGvCat =
    POSITION_CATALOGS.find((c) => c.id === 'VT06_GV') || POSITION_CATALOGS[0];
  const catalog =
    POSITION_CATALOGS.find((c) => c.id === staff.catalogId) || defaultGvCat;

  const baseTasks = catalog.tasks.map((item, idx) => {
    let customName = item.name;
    if (item.code === 'GV3.01' && staff.homeroom) {
      customName = `Thực hiện công tác Giáo viên chủ nhiệm lớp ${staff.homeroom}, quản lý toàn diện học sinh, phối hợp cha mẹ học sinh và duy trì sĩ số 100%`;
    } else if (
      (item.code === 'GV1.03' || item.code === 'GVU1.01') &&
      staff.teachingLoad
    ) {
      customName = `Trực tiếp giảng dạy chính khóa theo phân công chuyên môn (${staff.teachingLoad}) bảo đảm đủ số tiết và chất lượng dạy học`;
    } else if (
      (item.code === 'GV3.04' || item.code === 'GVU1.02') &&
      staff.specialTask
    ) {
      customName = `${item.name} — Cụ thể: ${staff.specialTask}`;
    }

    return {
      id: `t_${staff.id}_${idx + 1}`,
      axis: item.axis,
      code: item.code,
      name: customName,
      qtyReq: item.qtyReq,
      qualReq: item.qualReq,
      deadline: item.deadline,
      evidenceHint: item.evidenceHint,
      assignedPoints: item.points,
      selfSL: 0,
      selfCL: 0,
      selfTD: 0,
      evalSL: 0,
      evalCL: 0,
      evalTD: 0,
      evidenceNote: '',
      evidenceFiles: [],
      evalNote: '',
    };
  });

  // 1. Điều chỉnh Trục T3 cho Giáo viên THPT chung theo đúng quy tắc trong Tài liệu:
  // Nếu không làm GVCN hoặc không bồi dưỡng HSG/KHKT/IELTS/CLB, chuyển điểm sang Phụ đạo & ôn thi TN K12 (giữ tròn 10,00đ Trục T3)
  if (staff.catalogId === 'VT06_GV') {
    const stLower = (staff.specialTask || '').toLowerCase();
    const hasTopTalent =
      stLower.includes('hsg') ||
      stLower.includes('ielts') ||
      stLower.includes('khkt') ||
      stLower.includes('stem') ||
      stLower.includes('khởi nghiệp') ||
      stLower.includes('clb');

    let redistributedPts = 0;
    baseTasks.forEach((t) => {
      if (t.code === 'GV3.01' && !staff.homeroom) {
        redistributedPts = round2(redistributedPts + t.assignedPoints);
        t.assignedPoints = 0;
        t.name = 'Phối hợp quản lý nề nếp, giáo dục đạo đức và theo dõi chuyên cần học sinh các lớp giảng dạy';
      }
      if (t.code === 'GV3.04' && !hasTopTalent) {
        redistributedPts = round2(redistributedPts + t.assignedPoints);
        t.assignedPoints = 0;
        t.name = 'Bồi dưỡng nâng cao năng lực học sinh khá giỏi bộ môn và hỗ trợ các câu lạc bộ học thuật';
      }
    });

    if (redistributedPts > 0) {
      const pdTask = baseTasks.find((t) => t.code === 'GV3.02');
      if (pdTask) {
        pdTask.assignedPoints = round2(pdTask.assignedPoints + redistributedPts);
      }
    }
  }

  // 2. Bổ sung đầu việc kiêm nhiệm CNTT & CĐS cho Tổ phó Hoàng Quốc Việt hoặc GV kiêm CNTT (giữ chuẩn 70,00đ)
  if (staff.id === 10 || staff.id === 9) {
    const cnttExtra = {
      id: `t_${staff.id}_cntt_1`,
      axis: 'T1',
      code: 'CNTT1.02',
      name: `Kiêm nhiệm Công nghệ thông tin & Chuyển đổi số: Quản lý hạ tầng CNTT, Website, VnEdu, CSDL ngành & tập huấn kỹ năng số (${staff.specialTask})`,
      qtyReq: '100% hệ thống CNTT & dữ liệu ngành',
      qualReq: 'Vận hành thông suốt, dữ liệu đồng bộ chính xác 100%',
      deadline: 'Hằng ngày / Quý',
      evidenceHint: 'Nhật ký vận hành CNTT; Báo cáo đối soát CSDL ngành & VnEdu',
      assignedPoints: 3.0,
      selfSL: 0,
      selfCL: 0,
      selfTD: 0,
      evalSL: 0,
      evalCL: 0,
      evalTD: 0,
      evidenceNote: '',
      evidenceFiles: [],
      evalNote: '',
    };
    if (baseTasks.length > 0 && baseTasks[0].assignedPoints > 6) {
      baseTasks[0].assignedPoints = round2(baseTasks[0].assignedPoints - 3.0);
      baseTasks.splice(1, 0, cnttExtra);
    }
  }

  return baseTasks;
};

const createDefaultGeneralCriteria = () => {
  const self = {};
  const evalObj = {};
  GENERAL_CRITERIA_ITEMS.forEach((item) => {
    self[item.id] = item.isInnovation ? 2 : item.max;
    evalObj[item.id] = item.isInnovation ? 2 : item.max;
  });
  return {
    self,
    eval: evalObj,
    innovationNote: '',
    selfProposedRank: 'HTT',
    evalProposedRank: 'HTT',
    principalDecisionRank: '',
    comment: '',
  };
};

const createDefaultQuarterApprovals = () => ({
  1: { self: null, direct: null, pht: null, principal: null },
  2: { self: null, direct: null, pht: null, principal: null },
  3: { self: null, direct: null, pht: null, principal: null },
});

const createDefaultAnnualApprovals = () => ({
  self: null,
  direct: null,
  pht: null,
  principal: null,
});

const createDefaultDeptRecord = () => {
  const scores = {};
  DEPT_CRITERIA_ITEMS.forEach((it) => {
    scores[it.id] = { selfLevel: 0, evalLevel: 0, evidenceCode: '' };
  });
  return {
    scores,
    onTimeRate: 100,
    exceedRate: 0,
    defectsFixed: true,
    selfProposedRank: 'HTT',
    principalRank: '',
    approvals: { head: null, pht: null, principal: null },
  };
};

const createInitialAppData = () => {
  const staffRecords = {};
  STAFF_DATA.forEach((s) => {
    staffRecords[s.id] = {
      quarters: {
        1: buildDefaultTasksForStaff(s),
        2: buildDefaultTasksForStaff(s),
        3: buildDefaultTasksForStaff(s),
      },
      quarterApprovals: createDefaultQuarterApprovals(),
      general: createDefaultGeneralCriteria(),
      annualApprovals: createDefaultAnnualApprovals(),
    };
  });

  const deptRecords = {};
  DEPARTMENTS.forEach((d) => {
    deptRecords[d.id] = createDefaultDeptRecord();
  });

  return {
    schoolHTXS: false,
    pins: {},
    staffRecords,
    deptRecords,
    auditLogs: [],
  };
};

const normalizeAppData = (raw) => {
  const base = createInitialAppData();
  if (!raw || typeof raw !== 'object') return base;

  const normalizedStaffRecords = { ...base.staffRecords };
  if (raw.staffRecords && typeof raw.staffRecords === 'object') {
    STAFF_DATA.forEach((s) => {
      const existing = raw.staffRecords[s.id] || raw.staffRecords[String(s.id)];
      if (existing && typeof existing === 'object') {
        const baseRec = base.staffRecords[s.id];
        const qObj = { ...baseRec.quarters };
        [1, 2, 3].forEach((q) => {
          const rawQ = existing.quarters?.[q] || existing.quarters?.[String(q)];
          if (Array.isArray(rawQ) && rawQ.length > 0) {
            qObj[q] = rawQ.map((t, idx) => ({
              id: t.id || `t_${q}_${idx + 1}`,
              axis: t.axis || 'T1',
              code: t.code || `CV${idx + 1}`,
              name: t.name || 'Nhiệm vụ được giao',
              qtyReq: t.qtyReq || '',
              qualReq: t.qualReq || '',
              deadline: t.deadline || '',
              evidenceHint: t.evidenceHint || '',
              assignedPoints: Number(t.assignedPoints ?? 0),
              selfSL: Number(t.selfSL ?? 0),
              selfCL: Number(t.selfCL ?? 0),
              selfTD: Number(t.selfTD ?? 0),
              evalSL: Number(t.evalSL ?? 0),
              evalCL: Number(t.evalCL ?? 0),
              evalTD: Number(t.evalTD ?? 0),
              evidenceNote: t.evidenceNote || '',
              evidenceFiles: Array.isArray(t.evidenceFiles) ? t.evidenceFiles : [],
              evalNote: t.evalNote || '',
            }));
          }
        });

        const rawQA = existing.quarterApprovals || {};
        const normQA = createDefaultQuarterApprovals();
        [1, 2, 3].forEach((q) => {
          const item = rawQA[q] || rawQA[String(q)];
          if (item && typeof item === 'object') {
            normQA[q] = {
              self: item.self || null,
              direct: item.direct || null,
              pht: item.pht || null,
              principal: item.principal || null,
            };
          }
        });

        normalizedStaffRecords[s.id] = {
          quarters: qObj,
          quarterApprovals: normQA,
          general: {
            ...baseRec.general,
            ...(existing.general && typeof existing.general === 'object' ? existing.general : {}),
            self: {
              ...baseRec.general.self,
              ...(existing.general?.self || {}),
            },
            eval: {
              ...baseRec.general.eval,
              ...(existing.general?.eval || {}),
            },
          },
          annualApprovals: {
            ...createDefaultAnnualApprovals(),
            ...(existing.annualApprovals && typeof existing.annualApprovals === 'object' ? existing.annualApprovals : {}),
          },
        };
      }
    });
  }

  const normalizedDeptRecords = { ...base.deptRecords };
  if (raw.deptRecords && typeof raw.deptRecords === 'object') {
    DEPARTMENTS.forEach((d) => {
      const existingD = raw.deptRecords[d.id];
      if (existingD && typeof existingD === 'object') {
        const baseD = base.deptRecords[d.id];
        const mergedScores = { ...baseD.scores };
        if (existingD.scores && typeof existingD.scores === 'object') {
          Object.keys(mergedScores).forEach((k) => {
            if (existingD.scores[k]) {
              mergedScores[k] = {
                ...mergedScores[k],
                ...existingD.scores[k],
              };
            }
          });
        }
        normalizedDeptRecords[d.id] = {
          ...baseD,
          ...existingD,
          scores: mergedScores,
          approvals: {
            ...baseD.approvals,
            ...(existingD.approvals && typeof existingD.approvals === 'object' ? existingD.approvals : {}),
          },
        };
      }
    });
  }

  return {
    schoolHTXS: Boolean(raw.schoolHTXS),
    pins: raw.pins && typeof raw.pins === 'object' ? raw.pins : {},
    staffRecords: normalizedStaffRecords,
    deptRecords: normalizedDeptRecords,
    auditLogs: Array.isArray(raw.auditLogs) ? raw.auditLogs : [],
  };
};

// ============================================================================
// 7. BỘ PHÂN TÍCH NHẬP DỮ LIỆU NGƯỢC TỪ BIỂU MẪU 03 (WORD .DOC / .DOCX / BẢNG)
// ============================================================================
const normalizeViMatchText = (str) =>
  String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const parsePercentCell = (raw) => {
  if (raw === null || raw === undefined) return null;
  const cleaned = String(raw).replace(/%/g, '').replace(/,/g, '.').trim();
  if (!cleaned || cleaned === '-' || cleaned === '—' || cleaned === '_') return null;
  const match = cleaned.match(/-?\d+(\.\d+)?/);
  if (!match) return null;
  const num = Number(match[0]);
  if (Number.isNaN(num)) return null;
  return Math.max(0, Math.min(100, round2(num)));
};

const extractRowsFromDocxBuffer = async (arrayBuffer) => {
  const bytes = new Uint8Array(arrayBuffer);
  const view = new DataView(arrayBuffer);

  let eocdOffset = -1;
  for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65558); i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) {
    throw new Error('Không đọc được cấu trúc nén của tệp .docx');
  }

  const cdOffset = view.getUint32(eocdOffset + 16, true);
  const cdEntries = view.getUint16(eocdOffset + 10, true);
  const decoder = new TextDecoder('utf-8');
  let ptr = cdOffset;

  for (let idx = 0; idx < cdEntries && ptr + 46 <= bytes.length; idx++) {
    if (view.getUint32(ptr, true) !== 0x02014b50) break;
    const method = view.getUint16(ptr + 10, true);
    const compSize = view.getUint32(ptr + 20, true);
    const fnLen = view.getUint16(ptr + 28, true);
    const exLen = view.getUint16(ptr + 30, true);
    const commentLen = view.getUint16(ptr + 32, true);
    const localHeaderOffset = view.getUint32(ptr + 42, true);
    const fileName = decoder.decode(bytes.subarray(ptr + 46, ptr + 46 + fnLen));

    if (fileName === 'word/document.xml') {
      const localFnLen = view.getUint16(localHeaderOffset + 26, true);
      const localExLen = view.getUint16(localHeaderOffset + 28, true);
      const dataStart = localHeaderOffset + 30 + localFnLen + localExLen;
      const compData = bytes.subarray(dataStart, dataStart + compSize);

      let xmlText = '';
      if (method === 0) {
        xmlText = decoder.decode(compData);
      } else if (method === 8 && typeof DecompressionStream !== 'undefined') {
        const ds = new DecompressionStream('deflate-raw');
        const stream = new Blob([compData]).stream().pipeThrough(ds);
        xmlText = await new Response(stream).text();
      } else {
        throw new Error('Trình duyệt không hỗ trợ giải nén .docx. Hãy copy bảng trong Word và dán (Ctrl+V) vào ô Cách 2!');
      }

      const xmlDoc = new DOMParser().parseFromString(xmlText, 'application/xml');
      const trList = Array.from(xmlDoc.getElementsByTagNameNS('*', 'tr'));
      return trList.map((tr) => {
        const tcList = Array.from(tr.getElementsByTagNameNS('*', 'tc'));
        return tcList.map((tc) => {
          const pList = Array.from(tc.getElementsByTagNameNS('*', 'p'));
          if (pList.length > 0) {
            return pList
              .map((p) =>
                Array.from(p.getElementsByTagNameNS('*', 't'))
                  .map((t) => t.textContent || '')
                  .join('')
              )
              .join(' ')
              .replace(/\s+/g, ' ')
              .trim();
          }
          const texts = Array.from(tc.getElementsByTagNameNS('*', 't')).map((t) => t.textContent || '');
          return texts.join('').replace(/\s+/g, ' ').trim();
        });
      });
    }
    ptr += 46 + fnLen + exLen + commentLen;
  }
  throw new Error('Không tìm thấy bảng biểu trong tệp .docx');
};

const extractRowsFromHtmlOrText = (rawText) => {
  const trimmed = String(rawText || '').trim();
  if (!trimmed) return [];

  if (/<table|<tr|<td|<th/i.test(trimmed)) {
    const doc = new DOMParser().parseFromString(trimmed, 'text/html');
    const allTables = Array.from(doc.querySelectorAll('table'));
    let targetRows = [];
    allTables.forEach((tbl) => {
      const rows = Array.from(tbl.querySelectorAll('tr')).map((tr) =>
        Array.from(tr.querySelectorAll('th, td')).map((cell) =>
          (cell.textContent || '').replace(/\s+/g, ' ').trim()
        )
      );
      if (rows.length > targetRows.length) {
        targetRows = rows;
      }
    });
    if (targetRows.length > 0) return targetRows;
  }

  return trimmed
    .split(/\r?\n/)
    .map((line) => line.split('\t').map((c) => c.trim()))
    .filter((cells) => cells.length >= 4);
};

const parseBM03TablesToScoreUpdates = (rows, currentTasks) => {
  if (!Array.isArray(rows) || rows.length === 0 || !Array.isArray(currentTasks)) return [];

  let explicitSelfCols = null;
  let explicitEvalCols = null;

  rows.slice(0, 10).forEach((r) => {
    if (r.length < 12) return;
    const slIdx = [];
    const clIdx = [];
    const tdIdx = [];
    r.forEach((cell, idx) => {
      if (idx < 3) return;
      const norm = normalizeViMatchText(cell);
      if ((norm === 'sl' || norm.startsWith('sl ') || norm === 'so luong') && !slIdx.includes(idx)) {
        slIdx.push(idx);
      }
      if ((norm === 'cl' || norm.startsWith('cl ') || norm === 'chat luong') && !clIdx.includes(idx)) {
        clIdx.push(idx);
      }
      if ((norm === 'td' || norm.startsWith('td ') || norm === 'tien do') && !tdIdx.includes(idx)) {
        tdIdx.push(idx);
      }
    });
    if (slIdx.length >= 1 && clIdx.length >= 1 && tdIdx.length >= 1) {
      explicitSelfCols = [slIdx[0], clIdx[0], tdIdx[0]];
    }
    if (slIdx.length >= 2 && clIdx.length >= 2 && tdIdx.length >= 2) {
      explicitEvalCols = [slIdx[1], clIdx[1], tdIdx[1]];
    }
  });

  const matchedByTaskId = new Map();

  rows.forEach((r) => {
    if (!r || r.length < 6) return;
    const col0 = String(r[0] || '').trim();
    const col1 = String(r[1] || '').trim();
    const col2 = String(r[2] || '').trim();
    const rowHeaderCheck = normalizeViMatchText(`${col0} ${col1} ${col2}`);
    if (
      !rowHeaderCheck ||
      rowHeaderCheck.includes('tong cong') ||
      rowHeaderCheck.includes('san pham cong viec') ||
      rowHeaderCheck.includes('noi dung cong viec') ||
      rowHeaderCheck.startsWith('truc ')
    ) {
      return;
    }

    let nameColIdx = 2;
    if (col2.length < 5 && col1.length >= 8 && parsePercentCell(r[2]) !== null) {
      nameColIdx = 1;
    }
    const taskNameCandidate = String(r[nameColIdx] || '').trim();

    const firstColsUpper = `${col0} ${col1} ${col2}`.toUpperCase();
    let matchedTask = currentTasks.find(
      (t) => t.code && firstColsUpper.includes(String(t.code).toUpperCase())
    );

    if (!matchedTask && taskNameCandidate.length >= 5) {
      const normCandidate = normalizeViMatchText(taskNameCandidate);
      matchedTask = currentTasks.find((t) => {
        const normTask = normalizeViMatchText(t.name);
        return (
          normTask === normCandidate ||
          (normCandidate.length >= 10 && normTask.includes(normCandidate)) ||
          (normTask.length >= 10 && normCandidate.includes(normTask))
        );
      });
    }

    if (!matchedTask && /^\d+$/.test(col0)) {
      const idx = Number(col0) - 1;
      if (idx >= 0 && idx < currentTasks.length) {
        matchedTask = currentTasks[idx];
      }
    }

    if (!matchedTask) return;

    const selfCols = explicitSelfCols || [nameColIdx + 2, nameColIdx + 3, nameColIdx + 4];
    const evalCols = explicitEvalCols || [nameColIdx + 7, nameColIdx + 8, nameColIdx + 9];

    const sSL = parsePercentCell(r[selfCols[0]]);
    const sCL = parsePercentCell(r[selfCols[1]]);
    const sTD = parsePercentCell(r[selfCols[2]]);
    const eSL = parsePercentCell(r[evalCols[0]]);
    const eCL = parsePercentCell(r[evalCols[1]]);
    const eTD = parsePercentCell(r[evalCols[2]]);

    if ([sSL, sCL, sTD, eSL, eCL, eTD].every((v) => v === null)) return;

    matchedByTaskId.set(matchedTask.id, {
      taskId: matchedTask.id,
      code: matchedTask.code,
      name: matchedTask.name,
      axis: matchedTask.axis,
      assignedPoints: matchedTask.assignedPoints,
      oldSelf: { sl: matchedTask.selfSL, cl: matchedTask.selfCL, td: matchedTask.selfTD },
      newSelf: {
        sl: sSL !== null ? sSL : matchedTask.selfSL,
        cl: sCL !== null ? sCL : matchedTask.selfCL,
        td: sTD !== null ? sTD : matchedTask.selfTD,
      },
      oldEval: { sl: matchedTask.evalSL, cl: matchedTask.evalCL, td: matchedTask.evalTD },
      newEval: {
        sl: eSL !== null ? eSL : matchedTask.evalSL,
        cl: eCL !== null ? eCL : matchedTask.evalCL,
        td: eTD !== null ? eTD : matchedTask.evalTD,
      },
      hasOnlineEvidence:
        (Array.isArray(matchedTask.evidenceFiles) && matchedTask.evidenceFiles.length > 0) ||
        Boolean(matchedTask.evidenceNote && matchedTask.evidenceNote.trim()),
      onlineEvidenceCount: Array.isArray(matchedTask.evidenceFiles) ? matchedTask.evidenceFiles.length : 0,
    });
  });

  return currentTasks
    .filter((t) => matchedByTaskId.has(t.id))
    .map((t) => matchedByTaskId.get(t.id));
};

// ============================================================================
// 8. LỚP BẢO VỆ LỖI GIAO DIỆN (ERROR BOUNDARY CHỐNG TRẮNG TRANG)
// ============================================================================
class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error?.message || 'Lỗi hiển thị giao diện' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
          <div className="bg-white border border-rose-200 rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4 text-center">
            <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h2 className="text-base font-extrabold text-slate-900 uppercase">
              Khôi phục phiên làm việc an toàn
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Phát hiện dữ liệu đệm trên trình duyệt chưa đồng bộ ({this.state.errorMessage}). Bấm nút dưới đây để làm mới giao diện ngay lập tức.
            </p>
            <button
              type="button"
              onClick={() => {
                try {
                  localStorage.removeItem(SESSION_USER_KEY);
                } catch (_) {}
                window.location.reload();
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-extrabold"
            >
              Tải lại hệ thống
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ============================================================================
// 9. COMPONENT CHÍNH CỦA ỨNG DỤNG
// ============================================================================
function MainApp() {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return normalizeAppData(JSON.parse(saved));
    } catch (_) {}
    return createInitialAppData();
  });

  const [currentUserId, setCurrentUserId] = useState(() => {
    try {
      const saved = localStorage.getItem(SESSION_USER_KEY);
      if (saved !== null && saved !== '') {
        const num = Number(saved);
        if (LOGIN_ACCOUNTS.some((u) => u.id === num)) return num;
      }
    } catch (_) {}
    return null;
  });

  // Trạng thái màn hình đăng nhập (tự điền 123456 nếu tài khoản chưa đổi mật khẩu)
  const [loginDeptFilter, setLoginDeptFilter] = useState('ALL');
  const [loginSelectedId, setLoginSelectedId] = useState(35);
  const [loginPinInput, setLoginPinInput] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : {};
      return parsed?.pins?.[35] ? '' : '123456';
    } catch (_) {
      return '123456';
    }
  });
  const [loginError, setLoginError] = useState('');

  // Điều hướng 7 phân hệ
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedQuarter, setSelectedQuarter] = useState(1);
  const [selectedDeptId, setSelectedDeptId] = useState('ALL');
  const [selectedStaffId, setSelectedStaffId] = useState(3);
  const [selectedTargetDeptId, setSelectedTargetDeptId] = useState('TOAN_TIN');
  const [selectedCatalogId, setSelectedCatalogId] = useState('VT06_GV');

  // Bộ lọc ở Phân hệ 3 & Phân hệ 6
  const [searchStaffText, setSearchStaffText] = useState('');
  const [partyFilter, setPartyFilter] = useState('ALL');
  const [mgmtDeptFilter, setMgmtDeptFilter] = useState('ALL');

  // Bộ lọc riêng cho Nhật ký người dùng (Admin — đầy đủ 85 tài khoản)
  const [logDeptFilter, setLogDeptFilter] = useState('ALL');
  const [logUserFilter, setLogUserFilter] = useState('ALL');
  const [logDateFrom, setLogDateFrom] = useState('');
  const [logDateTo, setLogDateTo] = useState('');
  const [logSearchText, setLogSearchText] = useState('');

  // Đồng bộ Cloud & Thông báo Toast
  const [syncStatus, setSyncStatus] = useState('Sẵn sàng kết nối Google Sheets Trường THPT Nam Trực');
  const [isSyncing, setIsSyncing] = useState(false);
  const [toast, setToast] = useState(null);

  // Modals
  const [showPinModal, setShowPinModal] = useState(false);
  const [oldPin, setOldPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');

  const [evidenceModalTask, setEvidenceModalTask] = useState(null);
  const [evidenceNoteDraft, setEvidenceNoteDraft] = useState('');
  const evidenceFileInputRef = useRef(null);

  const [showImportBM03Modal, setShowImportBM03Modal] = useState(false);
  const [bm03ImportFileName, setBm03ImportFileName] = useState('');
  const [bm03ImportPreview, setBm03ImportPreview] = useState([]);
  const [bm03PasteRaw, setBm03PasteRaw] = useState('');
  const bm03FileInputRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (_) {}
  }, [data]);

  useEffect(() => {
    const customPin = data.pins?.[loginSelectedId];
    setLoginPinInput(customPin ? '' : '123456');
    setLoginError('');
  }, [loginSelectedId, data.pins]);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => {
      setToast((prev) => (prev?.msg === msg ? null : prev));
    }, 4200);
  };

  const currentUser = useMemo(
    () => (currentUserId !== null ? LOGIN_ACCOUNTS.find((u) => u.id === currentUserId) || null : null),
    [currentUserId]
  );

  const isAdmin = Boolean(currentUser?.isAdmin);
  const isPrincipal = Boolean(currentUser?.isPrincipal);
  const isVicePrincipal = Boolean(currentUser?.isVicePrincipal);
  const isHead = Boolean(currentUser?.isHead);

  const isVicePrincipalStaff = (st) => Boolean(st?.isVicePrincipal);
  const isDeptHeadStaff = (st) => Boolean(st?.isHead);

  // ============================================================================
  // TOÀN BỘ USEMEMO ĐƯỢC ĐẶT PHÍA TRÊN MÀN HÌNH ĐĂNG NHẬP (CỐ ĐỊNH THỨ TỰ HOOKS)
  // ============================================================================
  const visibleStaffList = useMemo(() => {
    if (!currentUser) return [];
    let list = [...STAFF_DATA];
    if (isAdmin || isPrincipal) {
      if (selectedDeptId !== 'ALL') {
        list = list.filter((s) => s.dept === selectedDeptId);
      }
      return list;
    }
    if (isVicePrincipal) {
      const overseenDepts = DEPARTMENTS.filter((d) => d.phtId === currentUser.id).map((d) => d.id);
      list = list.filter((s) => overseenDepts.includes(s.dept));
      if (selectedDeptId !== 'ALL' && overseenDepts.includes(selectedDeptId)) {
        list = list.filter((s) => s.dept === selectedDeptId);
      }
      return list;
    }
    if (isHead) {
      return list.filter((s) => s.dept === currentUser.dept && !s.isPrincipal && !s.isVicePrincipal);
    }
    return list.filter((s) => s.id === currentUser.id);
  }, [currentUser, isAdmin, isPrincipal, isVicePrincipal, isHead, selectedDeptId]);

  const activeStaff = useMemo(() => {
    if (visibleStaffList.some((s) => s.id === selectedStaffId)) {
      return visibleStaffList.find((s) => s.id === selectedStaffId);
    }
    if (currentUser && !currentUser.isAdmin) {
      return STAFF_DATA.find((s) => s.id === currentUser.id) || STAFF_DATA[0];
    }
    return visibleStaffList[0] || STAFF_DATA[0];
  }, [visibleStaffList, selectedStaffId, currentUser]);

  const annualStaffAnalysis = useMemo(() => {
    const rawList = STAFF_DATA.map((st) => {
      const rec = data.staffRecords[st.id] || {
        quarters: { 1: [], 2: [], 3: [] },
        general: createDefaultGeneralCriteria(),
      };
      const qScores = [1, 2, 3].map((q) => {
        const tasks = rec.quarters?.[q] || [];
        const sum = tasks.reduce((acc, t) => {
          const kpi = calcTaskKPI(t.evalSL, t.evalCL, t.evalTD);
          return acc + calcTaskPoints(t.assignedPoints, kpi);
        }, 0);
        return round2(sum);
      });

      const bYear = round2((qScores[0] + qScores[1] + qScores[2]) / 3);
      const aYear = round2(
        GENERAL_CRITERIA_ITEMS.reduce((acc, item) => acc + Number(rec.general?.eval?.[item.id] ?? 0), 0)
      );
      const totalYear = round2(aYear + bYear);

      const allTasksYear = [...(rec.quarters?.[1] || []), ...(rec.quarters?.[2] || []), ...(rec.quarters?.[3] || [])];
      const condA =
        aYear >= 27 &&
        GENERAL_CRITERIA_ITEMS.every((item) => {
          const val = Number(rec.general?.eval?.[item.id] ?? 0);
          return val > item.max * 0.5;
        });
      const t1Tasks = allTasksYear.filter((t) => t.axis === 'T1');
      const condT1 =
        t1Tasks.length > 0 &&
        t1Tasks.every((t) => calcTaskKPI(t.evalSL, t.evalCL, t.evalTD) >= 90) &&
        allTasksYear.every((t) => calcTaskKPI(t.evalSL, t.evalCL, t.evalTD) > 0);
      const exceedTasks = allTasksYear.filter((t) => Number(t.evalCL) === 100 || Number(t.evalTD) === 100);
      const exceedRatio = allTasksYear.length > 0 ? round2((exceedTasks.length / allTasksYear.length) * 100) : 0;
      const condExceed = exceedRatio >= 30;
      const condNoKHTQuarter = qScores.every((qs) => qs >= 35);

      const eligibleHTXS = !st.isPrincipal && totalYear >= 90 && condA && condT1 && condExceed && condNoKHTQuarter;

      return {
        staff: st,
        qScores,
        bHalfYear: round2((qScores[0] + qScores[1]) / 2),
        bYear,
        aYear,
        totalYear,
        exceedTasksCount: exceedTasks.length,
        totalTasksCount: allTasksYear.length,
        exceedRatio,
        eligibleHTXS,
        finalRank: 'HTT',
      };
    });

    const groups = [1, 2, 3];
    const groupQuotas = {};
    groups.forEach((g) => {
      const members = rawList.filter((item) => item.staff.group === g && !item.staff.isPrincipal);
      const nCount = members.filter((m) => m.totalYear >= 70).length;
      const maxSlots = Math.floor(nCount / (data.schoolHTXS ? 5 : 6));
      const candidates = members
        .filter((m) => m.eligibleHTXS)
        .sort((a, b) => {
          if (b.totalYear !== a.totalYear) return b.totalYear - a.totalYear;
          if (b.bYear !== a.bYear) return b.bYear - a.bYear;
          return b.exceedTasksCount - a.exceedTasksCount;
        });

      const winners = new Set(candidates.slice(0, maxSlots).map((c) => c.staff.id));
      groupQuotas[g] = { total: members.length, nCount, maxSlots, eligibleCount: candidates.length, awarded: winners.size };

      members.forEach((m) => {
        if (winners.has(m.staff.id)) m.finalRank = 'HTXS';
        else if (m.totalYear >= 70) m.finalRank = 'HTT';
        else if (m.totalYear >= 50) m.finalRank = 'HT';
        else m.finalRank = 'KHT';
      });
    });

    rawList.forEach((m) => {
      if (m.staff.isPrincipal) {
        m.finalRank = 'Sở GD&ĐT xếp loại';
      } else if (m.staff.group === 'HD') {
        if (m.totalYear >= 90 && m.eligibleHTXS) m.finalRank = 'HTXS';
        else if (m.totalYear >= 70) m.finalRank = 'HTT';
        else if (m.totalYear >= 50) m.finalRank = 'HT';
        else m.finalRank = 'KHT';
      }
    });

    return { list: rawList, groupQuotas };
  }, [data.staffRecords, data.schoolHTXS]);

  const deptSummaries = useMemo(() => {
    return DEPARTMENTS.map((dept) => {
      const rec = data.deptRecords[dept.id] || createDefaultDeptRecord();
      let scoreA = 0;
      let scoreB = 0;
      DEPT_CRITERIA_ITEMS.forEach((item) => {
        const lv = Number(rec.scores?.[item.id]?.evalLevel ?? 0);
        const pts = round2((item.max * lv) / 4);
        if (item.section === 'A') scoreA += pts;
        else scoreB += pts;
      });
      scoreA = round2(scoreA);
      scoreB = round2(scoreB);
      const total = round2(scoreA + scoreB);
      const eligibleHTXS =
        total >= 90 &&
        Number(rec.onTimeRate ?? 100) === 100 &&
        Number(rec.exceedRate ?? 0) >= 30 &&
        Boolean(rec.defectsFixed);
      const staffCount = STAFF_DATA.filter((s) => s.dept === dept.id && !s.isPrincipal).length;
      return {
        dept,
        rec,
        scoreA,
        scoreB,
        total,
        eligibleHTXS,
        staffCount,
      };
    });
  }, [data.deptRecords]);

  const auditLogs = Array.isArray(data.auditLogs) ? data.auditLogs : [];

  const filteredAuditLogs = useMemo(() => {
    return auditLogs.filter((log) => {
      if (logDeptFilter !== 'ALL') {
        const actorAcc = LOGIN_ACCOUNTS.find((u) => String(u.id) === String(log.actorId));
        if (logDeptFilter === 'ADMIN') {
          if (!actorAcc?.isAdmin && String(log.actorId) !== '0') return false;
        } else if (actorAcc?.dept !== logDeptFilter) {
          return false;
        }
      }
      if (logUserFilter !== 'ALL' && String(log.actorId) !== String(logUserFilter)) return false;
      if (logDateFrom && log.isoDate < logDateFrom) return false;
      if (logDateTo && log.isoDate > logDateTo) return false;
      if (logSearchText.trim()) {
        const kw = logSearchText.toLowerCase();
        const hay = `${log.actorName} ${log.targetName} ${log.action} ${log.detail} ${log.module}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
  }, [auditLogs, logDeptFilter, logUserFilter, logDateFrom, logDateTo, logSearchText]);

  // ============================================================================
  // HÀM GHI NHẬT KÝ NGƯỜI DÙNG CHI TIẾT ĐẾN TỪNG GIÂY
  // ============================================================================
  const appendAuditLog = (moduleName, action, targetName, detail, customActor = null) => {
    const actor = customActor || currentUser || ADMIN_ACCOUNT;
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const timestamp = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())} ${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}`;
    const isoDate = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

    const entry = {
      id: `${now.getTime()}_${Math.random().toString(36).slice(2, 7)}`,
      timestamp,
      isoDate,
      actorId: actor.id,
      actorName: actor.name,
      module: moduleName,
      action,
      targetName,
      detail,
    };

    setData((prev) => ({
      ...prev,
      auditLogs: [entry, ...(Array.isArray(prev.auditLogs) ? prev.auditLogs : [])].slice(0, 1500),
    }));
  };

  // ============================================================================
  // HÀM KIỂM TRA PHÂN QUYỀN ĐÁNH GIÁ & PHÊ DUYỆT THEO QUY CHẾ
  // ============================================================================
  const canSelfScore = (st, q) => {
    if (!currentUser || !st) return false;
    const locked = Boolean(data.staffRecords[st.id]?.quarterApprovals?.[q]?.principal);
    if (locked && !isAdmin) return false;
    if (isAdmin) return true;
    return currentUser.id === st.id;
  };

  const canEvaluateStaff = (st, q) => {
    if (!currentUser || !st) return false;
    const locked = Boolean(data.staffRecords[st.id]?.quarterApprovals?.[q]?.principal);
    if (locked && !isAdmin) return false;
    if (isAdmin) return true;
    if (st.isPrincipal) return false;

    if (isPrincipal) {
      return isVicePrincipalStaff(st) || isDeptHeadStaff(st);
    }
    if (isVicePrincipal) {
      const dept = DEPARTMENTS.find((d) => d.id === st.dept);
      return isDeptHeadStaff(st) && dept?.phtId === currentUser.id;
    }
    if (isHead) {
      return st.dept === currentUser.dept && !st.isPrincipal && !st.isVicePrincipal && st.id !== currentUser.id;
    }
    return false;
  };

  const canPhtReviewDept = (deptId) => {
    if (!currentUser) return false;
    if (isAdmin || isPrincipal) return true;
    const dept = DEPARTMENTS.find((d) => d.id === deptId);
    return isVicePrincipal && dept?.phtId === currentUser.id;
  };

  // ============================================================================
  // XUẤT TÀI LIỆU HƯỚNG DẪN SỬ DỤNG (.DOC) & TRỌN BỘ 16 DANH MỤC (.DOC)
  // ============================================================================
  const exportWordDoc = (filename, title, htmlBody) => {
    const fullHtml = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head><meta charset='utf-8'><title>${title}</title>
      <style>
        body { font-family: "Times New Roman", serif; font-size: 12pt; line-height: 1.35; }
        table { border-collapse: collapse; width: 100%; margin-top: 8px; }
        th, td { border: 1px solid #000; padding: 5px 6px; vertical-align: middle; }
        th { background-color: #f1f5f9; font-weight: bold; text-align: center; }
        .no-border td, .no-border th { border: none !important; }
        .center { text-align: center; }
        .right { text-align: right; }
        .bold { font-weight: bold; }
      </style></head>
      <body>${htmlBody}</body></html>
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
    appendAuditLog('Xuất biểu mẫu Word', `Xuất tệp ${filename}`, title, 'Tải xuống tệp Microsoft Word (.doc)');
    showToast(`Đã xuất tệp "${filename}" thành công!`);
  };

  const handleExportUserGuideWord = () => {
    const html = `
      <table class="no-border">
        <tr>
          <td class="center bold" style="width:45%">SỞ GIÁO DỤC VÀ ĐÀO TẠO NINH BÌNH<br/>TRƯỜNG THPT NAM TRỰC<br/>Số: …… /HD-THPTNT</td>
          <td class="center bold" style="width:55%">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM<br/>Độc lập - Tự do - Hạnh phúc<br/><i>Nam Trực, ngày …… tháng …… năm 2026</i></td>
        </tr>
      </table>
      <h2 class="center">TÀI LIỆU HƯỚNG DẪN SỬ DỤNG<br/>HỆ THỐNG TIÊU CHÍ VÀ ĐÁNH GIÁ VIÊN CHỨC TRƯỜNG THPT NAM TRỰC</h2>
      <p class="center"><i>(Năm học 2026 – 2027 • Ban hành kèm theo Quy chế ngày 26/11/2026)</i></p>
      <h3>I. THÔNG TIN TRUY CẬP & QUY TẮC VẬN HÀNH</h3>
      <p><b>1. Địa chỉ truy cập:</b> https://kpi-thpt-nam-truc.vercel.app (hoạt động trên máy tính và điện thoại, không cần cài đặt).</p>
      <p><b>2. Quy mô dữ liệu:</b> 84 CBGVNV + 01 Admin (85 tài khoản), 07 Tổ (sắp xếp Tổ trưởng/Tổ phó rồi thứ tự ABC tên), 33 lớp chủ nhiệm (10A1–12A11), 15 Danh mục vị trí việc làm & kiêm nhiệm (chưa phân bậc GV THPT).</p>
      <p><b>3. Mật khẩu đăng nhập:</b> Tự động điền mặc định <b>123456</b> cho tới khi người dùng bấm nút <b>Đổi MK</b> để đặt mật khẩu riêng.</p>
      <p><b>4. Quy tắc Cloud (Google Sheets):</b> Đầu phiên bấm <b>Tải từ Cloud</b> &rarr; Nhập liệu/Chấm điểm &rarr; Cuối phiên bấm <b>Đẩy lên Cloud</b>.</p>
      <h3>II. PHÂN QUYỀN & HƯỚNG DẪN TỪNG ĐỐI TƯỢNG SỬ DỤNG</h3>
      <table>
        <thead>
          <tr><th>Đối tượng sử dụng</th><th>Các bước thực hiện chính trên phần mềm</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><b>1. Giáo viên, Nhân viên, HĐLĐ</b><br/>(62 GV, 04 VC hỗ trợ, 03 HĐLĐ)</td>
            <td>
              • <b>Bước 1:</b> Vào mục <b>2. KPI Quý</b>, chọn Quý I/II/III, kiểm tra 70 điểm giao (10–12 đầu việc chi tiết theo vị trí & kiêm nhiệm).<br/>
              • <b>Bước 2:</b> Bấm <b>Nộp minh chứng trực tuyến</b> ở từng đầu việc để tải tệp hoặc dán link.<br/>
              • <b>Bước 3:</b> Nhập tự chấm <b>SL% / CL% / TĐ%</b> trực tiếp hoặc qua nút <b>Nhập điểm từ file BM 03</b>.<br/>
              • <b>Bước 4:</b> Bấm <b>✓ Xác nhận duyệt (Bước 1)</b> và bấm <b>Đẩy lên Cloud</b>. Cuối năm chấm <b>BM 07</b> ở Mục 3.
            </td>
          </tr>
          <tr>
            <td><b>2. Tổ trưởng, Phó Tổ trưởng</b><br/>(07 Tổ trưởng & 05 Tổ phó CM)</td>
            <td>
              • Tự chấm bản thân như Nhóm 1.<br/>
              • <b>Tổ trưởng:</b> Chọn từng thành viên trong tổ ở Mục 2, kiểm tra minh chứng trực tuyến, chấm điểm cột <b>Người đánh giá chấm</b> và ký <b>Bước 2</b> (Tổ trưởng Ngữ văn & Hóa-Sinh không chấm 02 PHT).<br/>
              • Vào Mục 4 chấm tự đánh giá Tổ (<b>Mẫu TC-06</b>). Cuối năm chấm <b>BM 07</b> cho thành viên tổ.
            </td>
          </tr>
          <tr>
            <td><b>3. Phó Hiệu trưởng phụ trách</b><br/>(PHT Nguyễn Thị Nhàn, PHT Nguyễn Văn Nam)</td>
            <td>
              • Trực tiếp giao việc và chấm điểm <b>03 Tổ trưởng phụ trách</b> tại Mục 2 & Mục 3 (ký Bước 2 & Bước 3).<br/>
              • Với GV/NV khác: Không chấm riêng lẻ từng người, mà kiểm tra xác suất minh chứng (ký Bước 3) và chấm thẩm định chung cả tổ tại Mục 4 (<b>Mẫu TC-05, TC-06</b>).
            </td>
          </tr>
          <tr>
            <td><b>4. Hiệu trưởng</b><br/>(Đ/c Đào Văn Duẩn)</td>
            <td>
              • Trực tiếp chấm điểm <b>02 Phó Hiệu trưởng</b> và <b>07 Tổ trưởng</b> tại Mục 2 & Mục 3.<br/>
              • Bấm duyệt <b>Bước 4</b> khóa sổ điểm quý; thẩm định 07 Tổ (chọn tối đa 01 Tổ HTXS); cấu hình trần HTXS (20% hoặc 25%) ở Mục 6 và xuất <b>BM 06, Mẫu TC-05</b> ở Mục 5.
            </td>
          </tr>
          <tr>
            <td><b>5. Quản trị kỹ thuật (Admin)</b></td>
            <td>
              • Quản lý đủ 84 CBGVNV ở Mục 6; đặt lại mật khẩu gốc (123456), khôi phục 16 danh mục gốc.<br/>
              • Tra cứu lịch sử thao tác chi tiết đến từng giây của 85 tài khoản tại Mục 7 (<b>Nhật ký người dùng</b>).
            </td>
          </tr>
        </tbody>
      </table>
    `;
    exportWordDoc(
      `Danh_muc_Cong_viec_Day_Du_Chuan_Hoa_THPT_Nam_Truc_2026_2027.doc`,
      'Danh mục Công việc Chuẩn hóa 19 Vị trí việc làm THPT Nam Trực',
      html
    );
  };

  const handleExportAll16CatalogsWord = () => {
    const sectionsHtml = POSITION_CATALOGS.map((cat) => {
      const rows = cat.tasks
        .map(
          (t, i) => `
          <tr>
            <td class="center">${i + 1}</td>
            <td class="center bold">${t.code}</td>
            <td class="center">${t.axis}</td>
            <td>${t.name}</td>
            <td class="center bold">${Number(t.points).toFixed(1).replace('.', ',')}</td>
            <td>${t.evidenceHint}</td>
          </tr>`
        )
        .join('');
      return `
        <h4>${cat.title} — [${cat.code}] (${cat.groupLabel})</h4>
        <table>
          <thead>
            <tr>
              <th style="width:6%">TT</th>
              <th style="width:12%">Mã SP</th>
              <th style="width:8%">Trục</th>
              <th style="width:42%">Tên sản phẩm, công việc giao</th>
              <th style="width:8%">Điểm</th>
              <th style="width:24%">Minh chứng chủ yếu</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
            <tr class="bold">
              <td colspan="4" class="center">CỘNG ĐIỂM GIAO QUÝ</td>
              <td class="center">70,0</td>
              <td>Đủ 06 trục (T1: 25đ; T2: 10đ; T3: 10đ; T4: 10đ; T5: 8đ; T6: 7đ)</td>
            </tr>
          </tbody>
        </table>
      `;
    }).join('');

    const html = `
      <table class="no-border">
        <tr>
          <td class="center bold" style="width:45%">SỞ GIÁO DỤC VÀ ĐÀO TẠO NINH BÌNH<br/>TRƯỜNG THPT NAM TRỰC</td>
          <td class="center bold" style="width:55%">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM<br/>Độc lập - Tự do - Hạnh phúc</td>
        </tr>
      </table>
      <h3 class="center">DANH MỤC SẢN PHẨM, CÔNG VIỆC CHI TIẾT THEO VỊ TRÍ VIỆC LÀM<br/>VÀ KHUNG ĐIỂM ĐỊNH ĐÁNH GIÁ VIÊN CHỨC NĂM HỌC 2026 - 2027</h3>
      <p class="center"><i>(Trọn bộ Danh mục Vị trí việc làm & Kiêm nhiệm — Ban hành kèm theo Quy chế của Trường THPT Nam Trực)</i></p>
      <p><b>Phân nhóm xét trần 20% (hoặc 25% khi Trường đạt HTXSNV):</b> Nhóm 1 (14 CBQL: 02 Phó HT, 07 Tổ trưởng, 05 Tổ phó CM); Nhóm 2 (62 Giáo viên giảng dạy); Nhóm 3 (04 Viên chức hỗ trợ thuộc Tổ Văn phòng: Thiết bị TN, Y tế, Văn thư, Thư viện); HĐLĐ (03 người tổng hợp riêng); Hiệu trưởng (Sở GD&ĐT đánh giá).</p>
      ${sectionsHtml}
    `;
    exportWordDoc(
      'Danh_muc_Cong_viec_Day_Du_Vi_Tri_THPT_Nam_Truc_2026_2027.doc',
      'Danh mục Công việc các Vị trí việc làm THPT Nam Trực',
      html
    );
  };

  // ============================================================================
  // HÀM XUẤT ĐẦY ĐỦ CÁC BIỂU MẪU WORD (.DOC) THEO TỪNG GIAI ĐOẠN (BM 01..07, TC-01..06)
  // ============================================================================
  const handleExportBM02Word = () => {
    const st = activeStaff;
    const tasks = data.staffRecords[st.id]?.quarters?.[selectedQuarter] || [];
    const deptName = DEPARTMENTS.find((d) => d.id === st.dept)?.name || '';
    const sumAssigned = round2(tasks.reduce((a, t) => a + Number(t.assignedPoints || 0), 0));
    const app = data.staffRecords[st.id]?.quarterApprovals?.[selectedQuarter] || {};

    const rowsHtml = tasks
      .map(
        (t, i) => `
        <tr>
          <td class="center">${i + 1}</td>
          <td class="center bold">${t.axis} - ${t.code}</td>
          <td>${t.name}</td>
          <td class="center">${t.qtyReq}</td>
          <td>${t.qualReq}</td>
          <td class="center">${t.deadline}</td>
          <td>${t.evidenceHint}</td>
          <td class="center bold">${Number(t.assignedPoints).toFixed(2)}</td>
        </tr>`
      )
      .join('');

    const html = `
      <table class="no-border">
        <tr>
          <td class="center bold" style="width:45%">SỞ GD&ĐT TỈNH NINH BÌNH<br/>TRƯỜNG THPT NAM TRỰC</td>
          <td class="center bold" style="width:55%">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM<br/>Độc lập - Tự do - Hạnh phúc</td>
        </tr>
      </table>
      <p class="right"><i>Biểu mẫu 02 (Kèm theo Quy chế ngày 26/11/2026)</i></p>
      <h3 class="center">PHIẾU GIAO NHIỆM VỤ QUÝ ${selectedQuarter} — NĂM HỌC 2026 - 2027</h3>
      <p><b>Họ và tên viên chức:</b> ${st.name} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Vị trí việc làm:</b> ${st.role} (${st.code}) &nbsp;&nbsp;|&nbsp;&nbsp; <b>Đơn vị:</b> ${deptName}</p>
      <p><b>Phân công chuyên môn / kiêm nhiệm:</b> ${st.teachingLoad}</p>
      <table>
        <thead>
          <tr>
            <th style="width:5%">TT</th>
            <th style="width:11%">Trục / Mã</th>
            <th style="width:28%">Sản phẩm, công việc giao</th>
            <th style="width:12%">Chỉ tiêu SL</th>
            <th style="width:16%">Yêu cầu chất lượng</th>
            <th style="width:10%">Thời hạn</th>
            <th style="width:11%">Minh chứng</th>
            <th style="width:7%">Điểm giao</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
          <tr class="bold">
            <td colspan="7" class="center">TỔNG ĐIỂM GIAO QUÝ ${selectedQuarter} (ĐỦ 06 TRỤC T1 – T6)</td>
            <td class="center">${sumAssigned.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
      <br/>
      <table class="no-border">
        <tr>
          <td class="center"><b>VIÊN CHỨC NHẬN NHIỆM VỤ</b><br/><i>${app.self || '(Ký, ghi rõ họ tên)'}</i></td>
          <td class="center"><b>NGƯỜI GIAO NHIỆM VỤ</b><br/><i>${app.direct || '(Ký, ghi rõ họ tên)'}</i></td>
          <td class="center"><b>HIỆU TRƯỞNG PHÊ DUYỆT</b><br/><i>${app.principal || '(Ký, đóng dấu)'}</i></td>
        </tr>
      </table>
    `;
    exportWordDoc(`BM02_PhieuGiaoNhiemVu_Quy${selectedQuarter}_${st.name.replace(/\s+/g, '_')}.doc`, `Biểu mẫu 02 - ${st.name}`, html);
  };

  const handleExportBM01Word = () => {
    const st = activeStaff;
    const deptName = DEPARTMENTS.find((d) => d.id === st.dept)?.name || '';
    const recGen = data.staffRecords[st.id]?.general || createDefaultGeneralCriteria();
    const summary = activeStaffAnnual;
    const rankLabel = (code) =>
      code === 'HTXS'
        ? 'Hoàn thành xuất sắc nhiệm vụ'
        : code === 'HTT'
        ? 'Hoàn thành tốt nhiệm vụ'
        : code === 'HT'
        ? 'Hoàn thành nhiệm vụ'
        : code === 'KHT'
        ? 'Không hoàn thành nhiệm vụ'
        : code;

    const html = `
      <table class="no-border">
        <tr>
          <td class="center bold" style="width:45%">SỞ GD&ĐT TỈNH NINH BÌNH<br/>TRƯỜNG THPT NAM TRỰC</td>
          <td class="center bold" style="width:55%">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM<br/>Độc lập - Tự do - Hạnh phúc</td>
        </tr>
      </table>
      <p class="right"><i>Biểu mẫu 01 (Theo Phụ lục II Nghị định số 233/2026/NĐ-CP)</i></p>
      <h3 class="center">PHIẾU ĐÁNH GIÁ, XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC<br/>NĂM HỌC 2026 - 2027</h3>
      <p><b>Họ và tên:</b> ${st.name} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Chức vụ / Vị trí việc làm:</b> ${st.role} (${st.code})</p>
      <p><b>Đơn vị công tác:</b> ${deptName} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Nhóm xét tỷ lệ:</b> Nhóm ${st.group}</p>
      <h4>I. TỰ ĐÁNH GIÁ KẾT QUẢ THỰC HIỆN CHỨC TRÁCH, NHIỆM VỤ</h4>
      <p>1. Nhiệm vụ được phân công: ${st.teachingLoad}. ${st.specialTask}.</p>
      <p>2. Kết quả điểm theo dõi các quý (Mục B): Quý I: <b>${summary.qScores[0].toFixed(2)}đ</b>; Quý II: <b>${summary.qScores[1].toFixed(2)}đ</b>; Quý III: <b>${summary.qScores[2].toFixed(2)}đ</b> &rarr; Điểm B cả năm: <b>${summary.bYear.toFixed(2)} / 70,00 điểm</b>.</p>
      <p>3. Kết quả chấm Tiêu chí chung (Mục A - Biểu mẫu 07): <b>${summary.aYear.toFixed(2)} / 30,00 điểm</b>.</p>
      <p>4. Tổng điểm đánh giá cả năm học: <b>${summary.totalYear.toFixed(2)} / 100,00 điểm</b>.</p>
      <p>5. Sản phẩm, giải pháp đổi mới sáng tạo (Mục 3.a): ${recGen.innovationNote || 'Thực hiện đổi mới phương pháp dạy học, ứng dụng CNTT/AI và hoàn thành tốt nhiệm vụ chuyên môn.'}</p>
      <h4>II. TỰ NHẬN XÉT, XẾP LOẠI CHẤT LƯỢNG</h4>
      <p>Viên chức tự đề xuất mức xếp loại chất lượng năm học 2026 - 2027: <b>${rankLabel(recGen.selfProposedRank || summary.finalRank)}</b>.</p>
      <h4>III. Ý KIẾN NHẬN XÉT, ĐÁNH GIÁ CỦA CẤP TRÊN TRỰC TIẾP & QUYẾT ĐỊNH CỦA HIỆU TRƯỞNG</h4>
      <p>1. Nhận xét của người trực tiếp theo dõi, đánh giá: ${recGen.comment || 'Hoàn thành đầy đủ nhiệm vụ theo kế hoạch, chấp hành tốt quy chế chuyên môn và nội quy nhà trường.'}</p>
      <p>2. Cấp trên trực tiếp đề xuất mức xếp loại: <b>${rankLabel(recGen.evalProposedRank || summary.finalRank)}</b>.</p>
      <p>3. Hiệu trưởng quyết định xếp loại chất lượng năm học 2026 - 2027: <b>${rankLabel(recGen.principalDecisionRank || summary.finalRank)}</b>.</p>
      <br/>
      <table class="no-border">
        <tr>
          <td class="center"><b>VIÊN CHỨC TỰ ĐÁNH GIÁ</b><br/><i>(Ký, ghi rõ họ tên)</i></td>
          <td class="center"><b>TỔ TRƯỞNG / CẤP TRÊN TRỰC TIẾP</b><br/><i>(Ký, ghi rõ họ tên)</i></td>
          <td class="center"><b>HIỆU TRƯỞNG</b><br/><i>(Ký, đóng dấu)</i></td>
        </tr>
      </table>
    `;
    exportWordDoc(`BM01_PhieuXepLoai_${st.name.replace(/\s+/g, '_')}.doc`, `Biểu mẫu 01 - ${st.name}`, html);
  };

  const handleExportBM07Word = () => {
    const st = activeStaff;
    const deptName = DEPARTMENTS.find((d) => d.id === st.dept)?.name || '';
    const recGen = data.staffRecords[st.id]?.general || createDefaultGeneralCriteria();
    const sumSelf = round2(GENERAL_CRITERIA_ITEMS.reduce((a, it) => a + Number(recGen.self?.[it.id] ?? 0), 0));
    const sumEval = round2(GENERAL_CRITERIA_ITEMS.reduce((a, it) => a + Number(recGen.eval?.[it.id] ?? 0), 0));

    const rowsHtml = GENERAL_CRITERIA_ITEMS.map(
      (it) => `
      <tr>
        <td class="center">${it.id}</td>
        <td>${it.label}</td>
        <td class="center">${it.max.toFixed(2)}</td>
        <td class="center">${Number(recGen.self?.[it.id] ?? 0).toFixed(2)}</td>
        <td class="center bold">${Number(recGen.eval?.[it.id] ?? 0).toFixed(2)}</td>
      </tr>`
    ).join('');

    const html = `
      <table class="no-border">
        <tr>
          <td class="center bold" style="width:45%">SỞ GD&ĐT TỈNH NINH BÌNH<br/>TRƯỜNG THPT NAM TRỰC</td>
          <td class="center bold" style="width:55%">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM<br/>Độc lập - Tự do - Hạnh phúc</td>
        </tr>
      </table>
      <p class="right"><i>Biểu mẫu 07 (Kèm theo Quy chế ngày 26/11/2026)</i></p>
      <h3 class="center">BẢNG CHẤM CHI TIẾT TIÊU CHÍ CHUNG CỦA VIÊN CHỨC — NĂM HỌC 2026 - 2027</h3>
      <p><b>Họ và tên:</b> ${st.name} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Vị trí việc làm:</b> ${st.role} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Tổ:</b> ${deptName}</p>
      <table>
        <thead>
          <tr>
            <th style="width:8%">Mã</th>
            <th style="width:58%">Nội dung tiêu chí chung (Phụ lục 2)</th>
            <th style="width:10%">Điểm tối đa</th>
            <th style="width:12%">Viên chức tự chấm</th>
            <th style="width:12%">Người đánh giá</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
          <tr class="bold">
            <td colspan="2" class="center">CỘNG TIÊU CHÍ CHUNG (MỤC A)</td>
            <td class="center">30,00</td>
            <td class="center">${sumSelf.toFixed(2)}</td>
            <td class="center">${sumEval.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
    `;
    exportWordDoc(`BM07_TieuChiChung_${st.name.replace(/\s+/g, '_')}.doc`, `Biểu mẫu 07 - ${st.name}`, html);
  };

  const handleExportBM04DeptWord = (deptIdToExport) => {
    const dept = DEPARTMENTS.find((d) => d.id === deptIdToExport) || DEPARTMENTS[0];
    const members = annualStaffAnalysis.list.filter((m) => m.staff.dept === dept.id && !m.staff.isPrincipal);
    const rowsHtml = members
      .map(
        (m, i) => `
        <tr>
          <td class="center">${i + 1}</td>
          <td>${m.staff.name}</td>
          <td>${m.staff.role} (${m.staff.code})</td>
          <td class="center">${m.staff.group === 'HD' ? 'HĐ' : m.staff.group}</td>
          <td class="center">${m.qScores[0].toFixed(2)}</td>
          <td class="center">${m.qScores[1].toFixed(2)}</td>
          <td class="center">${m.bHalfYear.toFixed(2)}</td>
          <td class="center">${m.qScores[2].toFixed(2)}</td>
          <td class="center bold">${m.bYear.toFixed(2)}</td>
          <td class="center">${m.aYear.toFixed(2)}</td>
          <td class="center bold">${m.totalYear.toFixed(2)}</td>
          <td class="center">${getQuarterRating(m.qScores[0]).code}/${getQuarterRating(m.qScores[1]).code}/${getQuarterRating(m.qScores[2]).code}</td>
        </tr>`
      )
      .join('');

    const html = `
      <table class="no-border">
        <tr>
          <td class="center bold" style="width:45%">SỞ GD&ĐT TỈNH NINH BÌNH<br/>TRƯỜNG THPT NAM TRỰC</td>
          <td class="center bold" style="width:55%">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM<br/>Độc lập - Tự do - Hạnh phúc</td>
        </tr>
      </table>
      <p class="right"><i>Biểu mẫu 04 (Kèm theo Quy chế ngày 26/11/2026)</i></p>
      <h3 class="center">BẢNG THEO DÕI ĐIỂM CÁC KỲ VÀ TỔNG HỢP ĐIỂM NĂM<br/>${dept.name.toUpperCase()} — NĂM HỌC 2026 - 2027</h3>
      <table>
        <thead>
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
            <th>Mức các quý (I/II/III)</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      <br/>
      <table class="no-border">
        <tr>
          <td style="width:60%"></td>
          <td class="center"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>TỔ TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i></td>
        </tr>
      </table>
    `;
    exportWordDoc(`BM04_TongHopDiemNam_${dept.shortName.replace(/\s+/g, '_')}.doc`, `Biểu mẫu 04 - ${dept.name}`, html);
  };

  const handleExportDeptFormsWord = (formCode, deptIdToExport) => {
    const summary = deptSummaries.find((s) => s.dept.id === deptIdToExport) || deptSummaries[0];
    const dept = summary.dept;
    const isVP = dept.type === 'VP';

    if (formCode === 'TC-01') {
      const items = isVP
        ? [
            ['VP01', 'Kế hoạch hành chính, văn thư, lưu trữ, quản lý con dấu, chứng thư số', '3'],
            ['VP02', 'Hồ sơ học sinh, học bạ, sổ đăng bộ, tuyển sinh, chuyển trường, thi cử', '3'],
            ['VP03', 'Tài chính, kế toán, lương, chế độ chính sách, tài sản công', '4'],
            ['VP04', 'Cơ sở vật chất, sửa chữa, điện nước, thiết bị dùng chung, an toàn trường học', '4'],
            ['VP05', 'Thư viện, thiết bị dạy học, phòng học bộ môn', '3'],
            ['VP06', 'Y tế trường học, phòng chống dịch, bảo hiểm y tế học sinh', '3'],
            ['VP07', 'Bảo vệ an ninh trật tự, phòng cháy chữa cháy, kiểm soát ra vào', '3'],
            ['VP08', 'Vệ sinh môi trường, cảnh quan, phục vụ hội họp, sự kiện', '2'],
            ['VP09', 'CNTT, cổng thông tin, dữ liệu ngành, hỗ trợ vận hành phần mềm', '2'],
            ['VP10', 'Phối hợp công tác với các tổ chuyên môn, đoàn thể, cha mẹ học sinh', '1'],
            ['VP11', 'Theo dõi, đánh giá viên chức, người lao động; tổng hợp thi đua', '1'],
            ['VP12', 'Thông tin, báo cáo định kỳ, đột xuất; lưu trữ hồ sơ đánh giá', '1'],
          ]
        : [
            ['CM01', 'Xây dựng kế hoạch giáo dục của tổ; đề xuất phân công chuyên môn', '2'],
            ['CM02', 'Dạy học môn học, chuyên đề học tập và hoạt động giáo dục theo phân công', '8'],
            ['CM03', 'Kiểm tra, đánh giá; cập nhật, phân tích kết quả môn học', '4'],
            ['CM04', 'Hỗ trợ học sinh chưa đáp ứng yêu cầu cần đạt', '3'],
            ['CM05', 'Ôn tập lớp 12 theo kế hoạch được giao', '3'],
            ['CM06', 'Bồi dưỡng học sinh giỏi; hướng dẫn nghiên cứu KHKT, STEM', '2'],
            ['CM07', 'Sinh hoạt chuyên môn, nghiên cứu bài học (ít nhất 01 lần/02 tuần)', '2'],
            ['CM08', 'Bồi dưỡng, hỗ trợ đồng nghiệp; vận dụng kết quả bồi dưỡng', '1'],
            ['CM09', 'Đề xuất, khai thác học liệu, thiết bị dạy học, học liệu số', '1'],
            ['CM10', 'Phối hợp giáo dục học sinh, hoạt động trải nghiệm, hướng nghiệp', '1'],
            ['CM11', 'Tham gia đánh giá giáo viên theo chuẩn nghề nghiệp; theo dõi KPI tổ', '1'],
            ['CM12', 'Tư vấn học sinh / Nhiệm vụ chuyên môn đặc thù tổ', '2'],
          ];
      const rows = items
        .map(
          ([code, name, pts], i) => `
          <tr>
            <td class="center">${i + 1}</td>
            <td class="center bold">${code}</td>
            <td>${name}</td>
            <td>100% chỉ tiêu kế hoạch năm học 2026 - 2027</td>
            <td class="center">Theo KH năm</td>
            <td>Sổ sách, hồ sơ tổ & dữ liệu VnEdu/iOffice</td>
            <td class="center bold">${pts}</td>
          </tr>`
        )
        .join('');
      const html = `
        <h3 class="center">MẪU TC-01 — DANH MỤC NHIỆM VỤ, SẢN PHẨM GIAO CHO ${dept.name.toUpperCase()}<br/>NĂM HỌC 2026 - 2027</h3>
        <table>
          <thead><tr><th>TT</th><th>Mã</th><th>Nhiệm vụ</th><th>Chỉ tiêu cụ thể</th><th>Thời hạn</th><th>Minh chứng</th><th>Điểm tối đa</th></tr></thead>
          <tbody>${rows}<tr class="bold"><td colspan="6" class="center">CỘNG ĐIỂM B1</td><td class="center">30</td></tr></tbody>
        </table>
      `;
      exportWordDoc(`Mau_TC01_GiaoNhiemVu_${dept.shortName.replace(/\s+/g, '_')}.doc`, `Mẫu TC-01 - ${dept.name}`, html);
      return;
    }

    if (formCode === 'TC-02' || formCode === 'TC-03' || formCode === 'TC-04') {
      const rankText = summary.eligibleHTXS
        ? 'Hoàn thành xuất sắc nhiệm vụ'
        : summary.total >= 70
        ? 'Hoàn thành tốt nhiệm vụ'
        : 'Hoàn thành nhiệm vụ';
      const html = `
        <h3 class="center">MẪU ${formCode} — HỒ SƠ ĐÁNH GIÁ CUỐI NĂM CỦA ${dept.name.toUpperCase()}<br/>NĂM HỌC 2026 - 2027</h3>
        <p><b>Đơn vị:</b> ${dept.name} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Lãnh đạo phụ trách:</b> ${dept.phtInCharge} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Sĩ số:</b> ${summary.staffCount} người</p>
        <p><b>Kết quả chấm điểm:</b> Tiêu chí A: <b>${summary.scoreA.toFixed(2)}/30đ</b>; Tiêu chí B: <b>${summary.scoreB.toFixed(2)}/70đ</b>; Tổng điểm: <b>${summary.total.toFixed(2)}/100đ</b>.</p>
        <p><b>Đề xuất xếp loại chất lượng tổ:</b> <b>${rankText}</b>.</p>
      `;
      exportWordDoc(`Mau_${formCode}_${dept.shortName.replace(/\s+/g, '_')}.doc`, `Mẫu ${formCode} - ${dept.name}`, html);
      return;
    }

    // TC-06: Bảng chấm chi tiết các tiêu chí của tổ
    const rowsHtml = DEPT_CRITERIA_ITEMS.map((it) => {
      const cell = summary.rec.scores?.[it.id] || { selfLevel: 0, evalLevel: 0 };
      const selfPts = round2((it.max * Number(cell.selfLevel || 0)) / 4);
      const evalPts = round2((it.max * Number(cell.evalLevel || 0)) / 4);
      return `
        <tr>
          <td class="center bold">${it.id}</td>
          <td>${it.label}</td>
          <td class="center">${it.max}</td>
          <td class="center">Mức ${cell.selfLevel}</td>
          <td class="center">${selfPts.toFixed(2)}</td>
          <td class="center">Mức ${cell.evalLevel}</td>
          <td class="center bold">${evalPts.toFixed(2)}</td>
        </tr>`;
    }).join('');

    const html = `
      <h3 class="center">MẪU TC-06 — BẢNG CHẤM CHI TIẾT CÁC TIÊU CHÍ CỦA ${dept.name.toUpperCase()}<br/>NĂM HỌC 2026 - 2027</h3>
      <table>
        <thead>
          <tr>
            <th rowspan="2">Mã</th>
            <th rowspan="2">Tiêu chí</th>
            <th rowspan="2">Điểm tối đa</th>
            <th colspan="2">Tổ tự chấm</th>
            <th colspan="2">Thẩm định</th>
          </tr>
          <tr><th>Mức (0-4)</th><th>Điểm</th><th>Mức (0-4)</th><th>Điểm</th></tr>
        </thead>
        <tbody>
          ${rowsHtml}
          <tr class="bold">
            <td colspan="2" class="center">TỔNG ĐIỂM (A + B)</td>
            <td class="center">100</td>
            <td colspan="2"></td>
            <td colspan="2" class="center">${summary.total.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
    `;
    exportWordDoc(`Mau_TC06_ChamChiTiet_${dept.shortName.replace(/\s+/g, '_')}.doc`, `Mẫu TC-06 - ${dept.name}`, html);
  };

  // ============================================================================
  // XỬ LÝ ĐĂNG NHẬP / ĐĂNG XUẤT / ĐỔI MẬT KHẨU
  // ============================================================================
  const handleLogin = (e) => {
    e.preventDefault();
    const acc = LOGIN_ACCOUNTS.find((u) => u.id === Number(loginSelectedId));
    if (!acc) {
      setLoginError('Vui lòng chọn tài khoản đăng nhập.');
      return;
    }
    const expectedPin = data.pins?.[acc.id] || '123456';
    if (loginPinInput.trim() !== expectedPin) {
      setLoginError('Mật khẩu chưa chính xác! (Mật khẩu mặc định ban đầu là 123456)');
      return;
    }

    try {
      localStorage.setItem(SESSION_USER_KEY, String(acc.id));
    } catch (_) {}

    if (acc.isAdmin || acc.isPrincipal) {
      setSelectedDeptId('ALL');
      setSelectedStaffId(35);
    } else if (acc.isVicePrincipal) {
      const firstDept = DEPARTMENTS.find((d) => d.phtId === acc.id);
      setSelectedDeptId('ALL');
      setSelectedStaffId(firstDept?.headId || acc.id);
    } else {
      setSelectedDeptId(acc.dept);
      setSelectedStaffId(acc.id);
    }

    setCurrentUserId(acc.id);
    setLoginError('');
    appendAuditLog('Hệ thống', 'Đăng nhập hệ thống', acc.name, `Đăng nhập thành công (${acc.role})`, acc);
  };

  const handleLogout = () => {
    if (currentUser) {
      appendAuditLog('Hệ thống', 'Đăng xuất hệ thống', currentUser.name, 'Kết thúc phiên làm việc', currentUser);
    }
    try {
      localStorage.removeItem(SESSION_USER_KEY);
    } catch (_) {}
    setCurrentUserId(null);
    setActiveTab('overview');
  };

  const handleChangePin = (e) => {
    e.preventDefault();
    if (!currentUser) return;
    const currentExpected = data.pins?.[currentUser.id] || '123456';
    if (oldPin.trim() !== currentExpected) {
      showToast('Mật khẩu hiện tại không đúng!', 'error');
      return;
    }
    if (newPin.trim().length < 4) {
      showToast('Mật khẩu mới phải có ít nhất 4 ký tự!', 'error');
      return;
    }
    if (newPin.trim() !== confirmPin.trim()) {
      showToast('Xác nhận mật khẩu mới không khớp!', 'error');
      return;
    }
    setData((prev) => ({
      ...prev,
      pins: {
        ...prev.pins,
        [currentUser.id]: newPin.trim(),
      },
    }));
    appendAuditLog('Bảo mật', 'Đổi mật khẩu đăng nhập', currentUser.name, 'Người dùng cập nhật mật khẩu cá nhân mới');
    setOldPin('');
    setNewPin('');
    setConfirmPin('');
    setShowPinModal(false);
    showToast('Đã cập nhật mật khẩu cá nhân mới! Lần đăng nhập sau hệ thống sẽ yêu cầu mật khẩu mới này.');
  };

  // ============================================================================
  // CÁC HÀM THAO TÁC CHẤM ĐIỂM, MINH CHỨNG & PHÊ DUYỆT
  // ============================================================================
  const handleTaskFieldChange = (taskId, field, rawValue) => {
    const st = activeStaff;
    const isSelfField = field.startsWith('self');
    const isEvalField = field.startsWith('eval');
    if (isSelfField && !canSelfScore(st, selectedQuarter)) return;
    if (isEvalField && !canEvaluateStaff(st, selectedQuarter)) return;
    if (field === 'assignedPoints' && !canEvaluateStaff(st, selectedQuarter)) return;

    const numVal =
      field === 'evalNote'
        ? rawValue
        : field === 'assignedPoints'
        ? Math.max(0, Math.min(70, round2(Number(rawValue || 0))))
        : Math.max(0, Math.min(100, round2(Number(rawValue || 0))));

    const oldTask = (data.staffRecords[st.id]?.quarters?.[selectedQuarter] || []).find((t) => t.id === taskId);
    if (!oldTask) return;

    setData((prev) => {
      const rec = prev.staffRecords[st.id];
      const list = rec.quarters[selectedQuarter].map((t) =>
        t.id === taskId ? { ...t, [field]: numVal } : t
      );
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [st.id]: {
            ...rec,
            quarters: {
              ...rec.quarters,
              [selectedQuarter]: list,
            },
          },
        },
      };
    });

    if (String(oldTask[field]) !== String(numVal)) {
      appendAuditLog(
        `KPI Quý ${selectedQuarter}`,
        `Cập nhật ${field}`,
        `${st.name} — [${oldTask.code}]`,
        `${field}: ${oldTask[field]} → ${numVal}`
      );
    }
  };

  const handleAddTask = () => {
    const st = activeStaff;
    if (!canEvaluateStaff(st, selectedQuarter)) {
      showToast('Chỉ người giao nhiệm vụ mới được thêm đầu việc phát sinh!', 'error');
      return;
    }
    const newId = `task_${Date.now()}`;
    const newTask = {
      id: newId,
      axis: 'T6',
      code: 'PS.01',
      name: 'Nhiệm vụ phát sinh được giao trong quý',
      qtyReq: '100% yêu cầu',
      qualReq: 'Bảo đảm chất lượng, hiệu quả',
      deadline: 'Cuối quý',
      evidenceHint: 'Văn bản giao việc, sản phẩm hoàn thành',
      assignedPoints: 0,
      selfSL: 0,
      selfCL: 0,
      selfTD: 0,
      evalSL: 0,
      evalCL: 0,
      evalTD: 0,
      evidenceNote: '',
      evidenceFiles: [],
      evalNote: '',
    };

    setData((prev) => {
      const rec = prev.staffRecords[st.id];
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [st.id]: {
            ...rec,
            quarters: {
              ...rec.quarters,
              [selectedQuarter]: [...rec.quarters[selectedQuarter], newTask],
            },
          },
        },
      };
    });
    appendAuditLog(`KPI Quý ${selectedQuarter}`, 'Thêm nhiệm vụ phát sinh', st.name, 'Bổ sung đầu việc mới trên BM 02');
    showToast('Đã thêm nhiệm vụ phát sinh vào Phiếu giao nhiệm vụ quý.');
  };

  const handleDeleteTask = (taskId) => {
    const st = activeStaff;
    if (!canEvaluateStaff(st, selectedQuarter)) return;
    const target = (data.staffRecords[st.id]?.quarters?.[selectedQuarter] || []).find((t) => t.id === taskId);
    setData((prev) => {
      const rec = prev.staffRecords[st.id];
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [st.id]: {
            ...rec,
            quarters: {
              ...rec.quarters,
              [selectedQuarter]: rec.quarters[selectedQuarter].filter((t) => t.id !== taskId),
            },
          },
        },
      };
    });
    if (target) {
      appendAuditLog(`KPI Quý ${selectedQuarter}`, 'Xóa đầu việc', st.name, `Xóa đầu việc [${target.code}] ${target.name}`);
    }
  };

  const openEvidenceModal = (task) => {
    setEvidenceModalTask(task);
    setEvidenceNoteDraft(task.evidenceNote || '');
  };

  const handleUploadEvidenceFile = (e) => {
    const file = e.target.files?.[0];
    if (!file || !evidenceModalTask) return;
    const st = activeStaff;
    if (!canSelfScore(st, selectedQuarter)) {
      showToast('Bạn không có quyền tải minh chứng cho hồ sơ này!', 'error');
      return;
    }

    const fileMeta = {
      id: `ev_${Date.now()}`,
      name: file.name,
      sizeKB: Math.max(1, Math.round(file.size / 1024)),
      uploadedAt: new Date().toLocaleString('vi-VN'),
    };

    setData((prev) => {
      const rec = prev.staffRecords[st.id];
      const updated = rec.quarters[selectedQuarter].map((t) =>
        t.id === evidenceModalTask.id
          ? { ...t, evidenceFiles: [...(t.evidenceFiles || []), fileMeta] }
          : t
      );
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [st.id]: {
            ...rec,
            quarters: { ...rec.quarters, [selectedQuarter]: updated },
          },
        },
      };
    });

    setEvidenceModalTask((prev) =>
      prev ? { ...prev, evidenceFiles: [...(prev.evidenceFiles || []), fileMeta] } : null
    );
    appendAuditLog(
      `Minh chứng Q${selectedQuarter}`,
      'Tải lên tệp minh chứng trực tuyến',
      `${st.name} — [${evidenceModalTask.code}]`,
      `Tệp: ${file.name} (${fileMeta.sizeKB} KB)`
    );
    showToast(`Đã tải lên minh chứng "${file.name}" trực tuyến!`);
    e.target.value = '';
  };

  const handleSaveEvidenceNote = () => {
    if (!evidenceModalTask) return;
    const st = activeStaff;
    if (!canSelfScore(st, selectedQuarter)) {
      setEvidenceModalTask(null);
      return;
    }
    setData((prev) => {
      const rec = prev.staffRecords[st.id];
      const updated = rec.quarters[selectedQuarter].map((t) =>
        t.id === evidenceModalTask.id ? { ...t, evidenceNote: evidenceNoteDraft } : t
      );
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [st.id]: {
            ...rec,
            quarters: { ...rec.quarters, [selectedQuarter]: updated },
          },
        },
      };
    });
    appendAuditLog(
      `Minh chứng Q${selectedQuarter}`,
      'Cập nhật ghi chú/đường dẫn minh chứng',
      `${st.name} — [${evidenceModalTask.code}]`,
      evidenceNoteDraft || '(Xóa ghi chú)'
    );
    setEvidenceModalTask(null);
    showToast('Đã lưu thông tin minh chứng trực tuyến.');
  };

  const handleRemoveEvidenceFile = (fileId) => {
    if (!evidenceModalTask) return;
    const st = activeStaff;
    if (!canSelfScore(st, selectedQuarter)) return;
    setData((prev) => {
      const rec = prev.staffRecords[st.id];
      const updated = rec.quarters[selectedQuarter].map((t) =>
        t.id === evidenceModalTask.id
          ? { ...t, evidenceFiles: (t.evidenceFiles || []).filter((f) => f.id !== fileId) }
          : t
      );
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [st.id]: {
            ...rec,
            quarters: { ...rec.quarters, [selectedQuarter]: updated },
          },
        },
      };
    });
    setEvidenceModalTask((prev) =>
      prev ? { ...prev, evidenceFiles: (prev.evidenceFiles || []).filter((f) => f.id !== fileId) } : null
    );
  };

  const handleToggleQuarterApproval = (stepKey) => {
    const st = activeStaff;
    const currentApp = data.staffRecords[st.id]?.quarterApprovals?.[selectedQuarter] || {};
    const existing = currentApp[stepKey];

    if (stepKey === 'self' && !canSelfScore(st, selectedQuarter) && !isAdmin) return;
    if (stepKey === 'direct' && !canEvaluateStaff(st, selectedQuarter) && !isAdmin) return;
    if (stepKey === 'pht' && !canPhtReviewDept(st.dept) && !isAdmin) return;
    if (stepKey === 'principal' && !isPrincipal && !isAdmin) return;

    const stamp = existing
      ? null
      : `${currentUser.name} — ${new Date().toLocaleTimeString('vi-VN')} ${new Date().toLocaleDateString('vi-VN')}`;

    setData((prev) => {
      const rec = prev.staffRecords[st.id];
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [st.id]: {
            ...rec,
            quarterApprovals: {
              ...rec.quarterApprovals,
              [selectedQuarter]: {
                ...rec.quarterApprovals[selectedQuarter],
                [stepKey]: stamp,
              },
            },
          },
        },
      };
    });

    const stepLabels = {
      self: 'Bước 1: Viên chức tự chấm',
      direct: 'Bước 2: Cấp trên trực tiếp chấm',
      pht: 'Bước 3: Lãnh đạo phụ trách thẩm định',
      principal: 'Bước 4: Hiệu trưởng phê duyệt & khóa sổ',
    };
    appendAuditLog(
      `Phê duyệt Q${selectedQuarter}`,
      existing ? `Hủy xác nhận ${stepLabels[stepKey]}` : `Xác nhận ${stepLabels[stepKey]}`,
      st.name,
      stamp || 'Mở khóa điều chỉnh'
    );
    showToast(existing ? `Đã mở lại ${stepLabels[stepKey]}.` : `Đã lưu xác nhận điện tử: ${stepLabels[stepKey]}.`);
  };

  // ============================================================================
  // NHẬP DỮ LIỆU NGƯỢC TỪ FILE BM 03 (.DOC / .DOCX / BẢNG WORD)
  // ============================================================================
  const handleOpenBM03ImportModal = () => {
    const st = activeStaff;
    if (!canSelfScore(st, selectedQuarter) && !canEvaluateStaff(st, selectedQuarter)) {
      showToast('Bạn không có quyền nhập điểm BM 03 cho hồ sơ hoặc quý đã khóa này!', 'error');
      return;
    }
    setBm03ImportFileName('');
    setBm03ImportPreview([]);
    setBm03PasteRaw('');
    setShowImportBM03Modal(true);
  };

  const handleBM03FileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const st = activeStaff;
    const currentTasks = data.staffRecords[st.id]?.quarters?.[selectedQuarter] || [];
    setBm03ImportFileName(file.name);

    try {
      let rows = [];
      const buf = await file.arrayBuffer();
      const headerBytes = new Uint8Array(buf.slice(0, 8));

      const isZipDocx =
        headerBytes[0] === 0x50 &&
        headerBytes[1] === 0x4b &&
        headerBytes[2] === 0x03 &&
        headerBytes[3] === 0x04;

      const isBinaryDoc =
        headerBytes[0] === 0xd0 &&
        headerBytes[1] === 0xcf &&
        headerBytes[2] === 0x11 &&
        headerBytes[3] === 0xe0;

      if (isZipDocx || file.name.toLowerCase().endsWith('.docx')) {
        rows = await extractRowsFromDocxBuffer(buf);
      } else if (isBinaryDoc) {
        throw new Error(
          'Tệp này ở định dạng Word nhị phân cũ (.doc). Bạn hãy mở tệp trên Word -> bôi đen bảng -> bấm Ctrl+C và dán (Ctrl+V) vào ô Cách 2 bên phải, hoặc lưu lại dưới dạng .docx!'
        );
      } else {
        const text = new TextDecoder('utf-8').decode(buf);
        rows = extractRowsFromHtmlOrText(text);
      }

      const preview = parseBM03TablesToScoreUpdates(rows, currentTasks);
      setBm03ImportPreview(preview);
      if (preview.length === 0) {
        showToast('Không nhận diện được dòng điểm hợp lệ trong tệp BM 03. Bạn có thể copy bảng từ Word và dán vào ô Cách 2!', 'error');
      } else {
        showToast(`Đã đọc thành công ${preview.length} đầu việc từ tệp "${file.name}".`);
      }
    } catch (err) {
      showToast(err?.message || 'Không đọc được tệp BM 03. Hãy thử copy bảng từ Word và dán trực tiếp!', 'error');
    } finally {
      e.target.value = '';
    }
  };

  const handleBM03PasteAnalyze = (rawVal, htmlClipboard = '') => {
    setBm03PasteRaw(rawVal);
    const st = activeStaff;
    const currentTasks = data.staffRecords[st.id]?.quarters?.[selectedQuarter] || [];
    const sourceToParse = htmlClipboard && /<table|<tr|<td/i.test(htmlClipboard) ? htmlClipboard : rawVal;
    const rows = extractRowsFromHtmlOrText(sourceToParse);
    const preview = parseBM03TablesToScoreUpdates(rows, currentTasks);
    setBm03ImportPreview(preview);
    if (htmlClipboard && preview.length > 0) {
      showToast(`Đã nhận diện tự động ${preview.length} đầu việc từ bảng Word vừa dán!`);
    }
  };

  const handleConfirmBM03Import = () => {
    const st = activeStaff;
    const allowSelf = canSelfScore(st, selectedQuarter);
    const allowEval = canEvaluateStaff(st, selectedQuarter);

    if (!allowSelf && !allowEval) {
      showToast('Bạn không có quyền ghi điểm vào quý này!', 'error');
      return;
    }
    if (bm03ImportPreview.length === 0) {
      showToast('Chưa có dữ liệu điểm hợp lệ từ BM 03 để nhập!', 'error');
      return;
    }

    const previewMap = new Map(bm03ImportPreview.map((item) => [item.taskId, item]));
    let missingEvidenceCount = 0;

    setData((prev) => {
      const rec = prev.staffRecords[st.id];
      const oldTasks = rec?.quarters?.[selectedQuarter] || [];
      const updatedTasks = oldTasks.map((t) => {
        const matched = previewMap.get(t.id);
        if (!matched) return t;
        const nextTask = { ...t };
        if (allowSelf) {
          nextTask.selfSL = matched.newSelf.sl;
          nextTask.selfCL = matched.newSelf.cl;
          nextTask.selfTD = matched.newSelf.td;
        }
        if (allowEval) {
          nextTask.evalSL = matched.newEval.sl;
          nextTask.evalCL = matched.newEval.cl;
          nextTask.evalTD = matched.newEval.td;
        }
        const hasOnlineEv =
          (Array.isArray(nextTask.evidenceFiles) && nextTask.evidenceFiles.length > 0) ||
          Boolean(nextTask.evidenceNote && nextTask.evidenceNote.trim());
        const hasScore =
          nextTask.selfSL > 0 || nextTask.selfCL > 0 || nextTask.selfTD > 0 ||
          nextTask.evalSL > 0 || nextTask.evalCL > 0 || nextTask.evalTD > 0;
        if (hasScore && !hasOnlineEv) {
          missingEvidenceCount += 1;
        }
        return nextTask;
      });

      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [st.id]: {
            ...rec,
            quarters: {
              ...rec.quarters,
              [selectedQuarter]: updatedTasks,
            },
          },
        },
      };
    });

    const scopeLabel =
      allowSelf && allowEval
        ? 'Tự chấm & Người đánh giá'
        : allowSelf
        ? 'Viên chức tự chấm (SL/CL/TĐ)'
        : 'Người đánh giá chấm (SL/CL/TĐ)';

    appendAuditLog(
      'KPI Quý (BM 03)',
      'Nhập điểm ngược từ tệp BM 03',
      `${st.name} (Quý ${selectedQuarter})`,
      `Nhập ${bm03ImportPreview.length} đầu việc (${scopeLabel}) từ ${bm03ImportFileName || 'bảng Word dán trực tiếp'} — Minh chứng giữ nguyên chế độ nhập trực tuyến`
    );

    setShowImportBM03Modal(false);
    if (missingEvidenceCount > 0) {
      showToast(
        `Đã nhập điểm ${bm03ImportPreview.length} đầu việc từ BM 03! Lưu ý: Còn ${missingEvidenceCount} đầu việc chưa có minh chứng, vui lòng tải minh chứng trực tuyến.`
      );
    } else {
      showToast(`Đã nhập thành công điểm ${bm03ImportPreview.length} đầu việc từ tệp BM 03!`);
    }
  };

  // ============================================================================
  // ĐỒNG BỘ GOOGLE SHEETS CLOUD & XUẤT BM 03
  // ============================================================================
  const handlePushToCloud = async () => {
    setIsSyncing(true);
    setSyncStatus('Đang đẩy toàn bộ 84 hồ sơ và nhật ký lên Google Sheets...');
    try {
      await fetch(DEFAULT_CLOUD_API_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'SAVE_ALL',
          updatedAt: new Date().toISOString(),
          payload: data,
        }),
      });
      const timeStr = new Date().toLocaleTimeString('vi-VN');
      setSyncStatus(`Đã đồng bộ lên Cloud lúc ${timeStr}`);
      appendAuditLog('Đồng bộ Cloud', 'Đẩy dữ liệu lên Google Sheets', '84 hồ sơ toàn Trường', `Hoàn tất lúc ${timeStr}`);
      showToast(`Đã đẩy dữ liệu 84 CBGVNV lên Google Sheets thành công (${timeStr})!`);
    } catch (err) {
      setSyncStatus('Lỗi kết nối Cloud');
      showToast('Không thể kết nối tới Google Apps Script. Vui lòng kiểm tra mạng!', 'error');
    } finally {
      setIsSyncing(false);
    }
  };

  const handlePullFromCloud = async () => {
    setIsSyncing(true);
    setSyncStatus('Đang tải dữ liệu từ Google Sheets về máy...');
    try {
      const res = await fetch(`${DEFAULT_CLOUD_API_URL}?action=GET_ALL&t=${Date.now()}`);
      const json = await res.json();
      const payload = json?.payload || json?.data || json;
      if (payload && typeof payload === 'object' && payload.staffRecords) {
        const normalized = normalizeAppData(payload);
        setData(normalized);
        const timeStr = new Date().toLocaleTimeString('vi-VN');
        setSyncStatus(`Đã tải dữ liệu từ Cloud lúc ${timeStr}`);
        appendAuditLog('Đồng bộ Cloud', 'Tải dữ liệu từ Google Sheets về máy', '84 hồ sơ toàn Trường', `Hoàn tất lúc ${timeStr}`);
        showToast('Đã đồng bộ dữ liệu mới nhất từ Google Sheets về máy!');
      } else {
        throw new Error('Dữ liệu trên Cloud chưa khởi tạo');
      }
    } catch (err) {
      setSyncStatus('Chưa có dữ liệu trên Cloud hoặc lỗi mạng');
      showToast('Chưa tải được dữ liệu từ Cloud. Hãy bấm "Đẩy lên Cloud" trước nếu đây là lần đầu!', 'error');
    } finally {
      setIsSyncing(false);
    }
  };

  const handleExportBM03Word = () => {
    const st = activeStaff;
    const tasks = data.staffRecords[st.id]?.quarters?.[selectedQuarter] || [];
    const deptName = DEPARTMENTS.find((d) => d.id === st.dept)?.name || '';
    const sumAssigned = round2(tasks.reduce((a, t) => a + Number(t.assignedPoints || 0), 0));
    const sumSelf = round2(
      tasks.reduce((a, t) => a + calcTaskPoints(t.assignedPoints, calcTaskKPI(t.selfSL, t.selfCL, t.selfTD)), 0)
    );
    const sumEval = round2(
      tasks.reduce((a, t) => a + calcTaskPoints(t.assignedPoints, calcTaskKPI(t.evalSL, t.evalCL, t.evalTD)), 0)
    );
    const qRating = getQuarterRating(sumEval);
    const app = data.staffRecords[st.id]?.quarterApprovals?.[selectedQuarter] || {};

    const rowsHtml = tasks
      .map((t, i) => {
        const sKpi = calcTaskKPI(t.selfSL, t.selfCL, t.selfTD);
        const sPts = calcTaskPoints(t.assignedPoints, sKpi);
        const eKpi = calcTaskKPI(t.evalSL, t.evalCL, t.evalTD);
        const ePts = calcTaskPoints(t.assignedPoints, eKpi);
        const evText = [
          ...(t.evidenceFiles || []).map((f) => f.name),
          t.evidenceNote || '',
        ]
          .filter(Boolean)
          .join('; ');
        return `
          <tr>
            <td class="center">${i + 1}</td>
            <td class="center bold">${t.axis} - ${t.code}</td>
            <td>${t.name}</td>
            <td class="center">${Number(t.assignedPoints).toFixed(2)}</td>
            <td>${evText || 'Chưa cập nhật minh chứng trực tuyến'}</td>
            <td class="center">${t.selfSL}%</td>
            <td class="center">${t.selfCL}%</td>
            <td class="center">${t.selfTD}%</td>
            <td class="center bold">${sPts.toFixed(2)}</td>
            <td class="center">${t.evalSL}%</td>
            <td class="center">${t.evalCL}%</td>
            <td class="center">${t.evalTD}%</td>
            <td class="center bold">${eKpi.toFixed(2)}%</td>
            <td class="center bold">${ePts.toFixed(2)}</td>
          </tr>
        `;
      })
      .join('');

    const html = `
      <table class="no-border">
        <tr>
          <td class="center bold" style="width:45%">SỞ GD&ĐT TỈNH NINH BÌNH<br/>TRƯỜNG THPT NAM TRỰC</td>
          <td class="center bold" style="width:55%">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM<br/>Độc lập - Tự do - Hạnh phúc</td>
        </tr>
      </table>
      <p class="right"><i>Biểu mẫu 03 (Kèm theo Quy chế ngày 26/11/2026)</i></p>
      <h3 class="center">BẢNG THEO DÕI VÀ TÍNH ĐIỂM QUÝ ${selectedQuarter} — NĂM HỌC 2026 - 2027</h3>
      <p><b>Họ và tên:</b> ${st.name} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Vị trí việc làm:</b> ${st.role} (${st.code}) &nbsp;&nbsp;|&nbsp;&nbsp; <b>Đơn vị:</b> ${deptName}</p>
      <table>
        <thead>
          <tr>
            <th rowspan="2">TT</th>
            <th rowspan="2">Trục / Mã</th>
            <th rowspan="2">Sản phẩm, công việc</th>
            <th rowspan="2">Điểm giao</th>
            <th rowspan="2">Kết quả thực hiện, minh chứng trực tuyến</th>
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
        </thead>
        <tbody>
          ${rowsHtml}
          <tr class="bold">
            <td colspan="3" class="center">CỘNG (ĐIỂM B CỦA QUÝ ${selectedQuarter})</td>
            <td class="center">${sumAssigned.toFixed(2)}</td>
            <td>Mức đánh giá quý (Điều 24): <b>${qRating.label}</b></td>
            <td colspan="3"></td>
            <td class="center">${sumSelf.toFixed(2)}</td>
            <td colspan="3"></td>
            <td class="center">-</td>
            <td class="center">${sumEval.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
      <br/>
      <table class="no-border">
        <tr>
          <td class="center"><b>VIÊN CHỨC</b><br/><i>${app.self || '(Ký, ghi rõ họ tên)'}</i></td>
          <td class="center"><b>NGƯỜI ĐÁNH GIÁ</b><br/><i>${app.direct || '(Ký, ghi rõ họ tên)'}</i></td>
          <td class="center"><b>THẨM ĐỊNH</b><br/><i>${app.pht || '(Ký, ghi rõ họ tên)'}</i></td>
          <td class="center"><b>HIỆU TRƯỞNG PHÊ DUYỆT</b><br/><i>${app.principal || '(Ký, ghi rõ họ tên)'}</i></td>
        </tr>
      </table>
    `;
    exportWordDoc(`BM03_Quy${selectedQuarter}_${st.name.replace(/\s+/g, '_')}.doc`, `Biểu mẫu 03 - ${st.name}`, html);
  };

  // ============================================================================
  // GIAO DIỆN MÀN HÌNH ĐĂNG NHẬP (TỰ ĐỘNG ĐIỀN 123456 + NÚT TẢI HƯỚNG DẪN .DOC)
  // ============================================================================
  if (!currentUser) {
    const filteredAccounts = LOGIN_ACCOUNTS.filter((u) => {
      if (loginDeptFilter === 'ALL') return true;
      if (loginDeptFilter === 'ADMIN') return Boolean(u.isAdmin);
      return !u.isAdmin && u.dept === loginDeptFilter;
    });
    const chosenAccount = LOGIN_ACCOUNTS.find((u) => u.id === Number(loginSelectedId));
    const hasCustomPin = Boolean(data.pins?.[loginSelectedId]);

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-blue-200">
          <div className="bg-blue-950 text-white p-6 text-center space-y-2 border-b-4 border-amber-400">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-[11px] font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              Sở GD&ĐT Ninh Bình • Năm học 2026 – 2027
            </div>
            <h1 className="text-lg sm:text-xl font-extrabold uppercase tracking-tight">
              Hệ thống Tiêu chí & Đánh giá Viên chức
            </h1>
            <p className="text-xs text-blue-200 font-semibold">
              Trường THPT Nam Trực — Theo Quy chế ban hành ngày 26/11/2026
            </p>
          </div>

          <form onSubmit={handleLogin} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                1. Chọn Tổ chuyên môn / Bộ phận công tác
              </label>
              <select
                value={loginDeptFilter}
                onChange={(e) => {
                  const val = e.target.value;
                  setLoginDeptFilter(val);
                  const nextList = LOGIN_ACCOUNTS.filter((u) => {
                    if (val === 'ALL') return true;
                    if (val === 'ADMIN') return Boolean(u.isAdmin);
                    return !u.isAdmin && u.dept === val;
                  });
                  if (nextList.length > 0) setLoginSelectedId(nextList[0].id);
                }}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-700"
              >
                <option value="ALL">Tất cả 07 Tổ & Quản trị viên (85 tài khoản)</option>
                <option value="ADMIN">Quản trị kỹ thuật hệ thống (Admin)</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({STAFF_DATA.filter((s) => s.dept === d.id).length} CBGVNV)
                  </option>
                ))}
              </select>

              {loginDeptFilter === 'VAN_PHONG' && (
                <div className="mt-2 p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-950">
                  <strong>Tổ Văn phòng (08 nhân sự):</strong> Gồm Tổ trưởng <strong>Lê Thị Thịnh</strong>, 04 Viên chức hỗ trợ (<strong>Bùi Thu Hà</strong> – Thiết bị TN, <strong>Nguyễn Thị Mai</strong> – Văn thư, <strong>Vũ Thị Minh Nguyệt</strong> – Thư viện, <strong>Vũ Thị Phượng</strong> – Y tế) và 03 HĐLĐ.
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                2. Chọn Họ và tên CBGVNV / Quản trị viên
              </label>
              <select
                value={loginSelectedId}
                onChange={(e) => setLoginSelectedId(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-blue-300 bg-blue-50/50 text-xs font-extrabold text-blue-950 focus:outline-none focus:ring-2 focus:ring-blue-700"
              >
                {filteredAccounts.map((u) => {
                  const deptLabel = u.isAdmin
                    ? 'Quản trị hệ thống'
                    : DEPARTMENTS.find((d) => d.id === u.dept)?.shortName || u.dept;
                  return (
                    <option key={u.id} value={u.id}>
                      {u.name} — {u.role} ({deptLabel})
                    </option>
                  );
                })}
              </select>
              {chosenAccount && (
                <div className="mt-1.5 text-[11px] text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 space-y-0.5">
                  <div>
                    <strong>Phân công:</strong> {chosenAccount.teachingLoad}
                  </div>
                  <div>
                    <strong>Nhiệm vụ trọng tâm:</strong> {chosenAccount.specialTask}
                  </div>
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-extrabold text-slate-700">
                  3. Mật khẩu đăng nhập
                </label>
                <span className={`text-[11px] font-bold ${hasCustomPin ? 'text-amber-700' : 'text-emerald-700'}`}>
                  {hasCustomPin ? 'Đã đổi mật khẩu cá nhân' : 'Tự động điền mặc định: 123456'}
                </span>
              </div>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  value={loginPinInput}
                  onChange={(e) => setLoginPinInput(e.target.value)}
                  placeholder="Nhập mật khẩu đăng nhập..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold tracking-widest focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>
            </div>

            {loginError && (
              <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                {loginError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg transition flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              Đăng nhập vào hệ thống
            </button>

            <button
              type="button"
              onClick={handleExportUserGuideWord}
              className="w-full py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 font-extrabold text-xs flex items-center justify-center gap-2 transition"
            >
              <Download className="w-4 h-4 text-emerald-700" />
              Tải Tài liệu Hướng dẫn Sử dụng (.doc)
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ============================================================================
  // DỮ LIỆU TÍNH TOÁN CHO HỒ SƠ ĐANG CHỌN Ở PHÂN HỆ 2 & 3
  // ============================================================================
  const activeQuarterTasks = data.staffRecords[activeStaff.id]?.quarters?.[selectedQuarter] || [];
  const activeQuarterApprovals = data.staffRecords[activeStaff.id]?.quarterApprovals?.[selectedQuarter] || {};
  const activeStaffAnnual =
    annualStaffAnalysis.list.find((item) => item.staff.id === activeStaff.id) || annualStaffAnalysis.list[0];
  const activeCatalog =
    POSITION_CATALOGS.find((c) => c.id === activeStaff.catalogId) || POSITION_CATALOGS[0];

  const sumAssignedQ = round2(activeQuarterTasks.reduce((acc, t) => acc + Number(t.assignedPoints || 0), 0));
  const sumSelfQ = round2(
    activeQuarterTasks.reduce(
      (acc, t) => acc + calcTaskPoints(t.assignedPoints, calcTaskKPI(t.selfSL, t.selfCL, t.selfTD)),
      0
    )
  );
  const sumEvalQ = round2(
    activeQuarterTasks.reduce(
      (acc, t) => acc + calcTaskPoints(t.assignedPoints, calcTaskKPI(t.evalSL, t.evalCL, t.evalTD)),
      0
    )
  );
  const evalQuarterRating = getQuarterRating(sumEvalQ);

  const mgmtFilteredStaff = visibleStaffList.filter((st) => {
    if (mgmtDeptFilter !== 'ALL' && st.dept !== mgmtDeptFilter) return false;
    if (partyFilter === 'PARTY' && !st.isParty) return false;
    if (partyFilter === 'NON_PARTY' && st.isParty) return false;
    if (searchStaffText.trim()) {
      const kw = searchStaffText.toLowerCase();
      const hay = `${st.name} ${st.role} ${st.specialTask} ${st.teachingLoad} ${st.homeroom}`.toLowerCase();
      if (!hay.includes(kw)) return false;
    }
    return true;
  });

  const selectedCatalogObj =
    POSITION_CATALOGS.find((c) => c.id === selectedCatalogId) || POSITION_CATALOGS[0];

  // ============================================================================
  // GIAO DIỆN CHÍNH SAU KHI ĐĂNG NHẬP
  // ============================================================================
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 pb-12">
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 max-w-md px-4 py-3 rounded-2xl shadow-2xl border text-xs font-bold flex items-center gap-2.5 ${
            toast.type === 'error'
              ? 'bg-rose-950 text-white border-rose-700'
              : 'bg-emerald-950 text-white border-emerald-600'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
          )}
          <span>{toast.msg}</span>
        </div>
      )}

      {/* Thanh Header Hệ thống */}
      <header className="bg-blue-950 text-white border-b-4 border-amber-400 shadow-md">
        <div className="max-w-[1440px] mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400/20 border border-amber-300/40 flex items-center justify-center text-amber-300 shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-blue-800 text-[10px] font-bold uppercase tracking-wider">
                  Sở GD&ĐT Ninh Bình
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-700 text-[10px] font-bold uppercase tracking-wider">
                  Năm học 2026 – 2027
                </span>
              </div>
              <h1 className="text-sm sm:text-base font-extrabold uppercase tracking-tight mt-0.5">
                Hệ thống Tiêu chí & Đánh giá Viên chức — Trường THPT Nam Trực
              </h1>
              <p className="text-[11px] text-blue-200">
                Đang đăng nhập: <strong className="text-amber-300">{currentUser.name}</strong> ({currentUser.role})
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportUserGuideWord}
              className="px-3 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-300/40 text-amber-200 text-xs font-bold flex items-center gap-1.5 transition"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Hướng dẫn (.doc)
            </button>
            <button
              type="button"
              disabled={isSyncing}
              onClick={handlePullFromCloud}
              className="px-3 py-2 rounded-xl bg-blue-800 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 transition"
            >
              <Cloud className="w-3.5 h-3.5 text-sky-300" />
              Tải từ Cloud
            </button>
            <button
              type="button"
              disabled={isSyncing}
              onClick={handlePushToCloud}
              className="px-3 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1.5 transition"
            >
              <Upload className="w-3.5 h-3.5" />
              Đẩy lên Cloud
            </button>
            <button
              type="button"
              onClick={() => setShowPinModal(true)}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-amber-200 text-xs font-bold flex items-center gap-1.5 transition"
            >
              <KeyRound className="w-3.5 h-3.5" />
              Đổi MK
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="px-3 py-2 rounded-xl bg-rose-700 hover:bg-rose-600 text-white text-xs font-bold flex items-center gap-1.5 transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              Thoát
            </button>
          </div>
        </div>

        <nav className="bg-blue-900/90 border-t border-blue-800 overflow-x-auto">
          <div className="max-w-[1440px] mx-auto px-4 flex items-center gap-1.5 py-2 whitespace-nowrap">
            {[
              { id: 'overview', label: '1. Tổng quan & 16 Danh mục', icon: ShieldCheck },
              { id: 'quarterly', label: '2. KPI Quý (BM 02 & BM 03)', icon: ClipboardCheck },
              { id: 'annual', label: '3. Xếp loại Năm (BM 01 & 07)', icon: Award },
              { id: 'dept', label: '4. Đánh giá 07 Tổ (TC-01..06)', icon: Building2 },
              { id: 'export', label: '5. Xuất Biểu mẫu Word (.doc)', icon: FileText },
              { id: 'cloud', label: '6. Hồ sơ & Quản trị Cloud', icon: Users },
              ...(isAdmin ? [{ id: 'logs', label: '7. Nhật ký người dùng (Admin)', icon: History }] : []),
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition ${
                    active
                      ? 'bg-white text-blue-950 shadow'
                      : 'text-blue-100 hover:bg-blue-800/70'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      <div className="max-w-[1440px] mx-auto px-4 pt-5 space-y-5">
        {/* ==================================================================== */}
        {/* PHÂN HỆ 1: TỔNG QUAN, QUY CHẾ & TRA CỨU TRỌN BỘ 16 DANH MỤC VỊ TRÍ   */}
        {/* ==================================================================== */}
        {activeTab === 'overview' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <div className="text-[11px] font-bold text-slate-500 uppercase">Tổng nhân sự Trường</div>
                <div className="text-2xl font-extrabold text-blue-950 mt-1">84 CBGVNV</div>
                <div className="text-[11px] text-slate-600 mt-1">14 Nhóm 1 • 62 Nhóm 2 • 04 Nhóm 3 • 03 HĐLĐ • 01 HT</div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <div className="text-[11px] font-bold text-slate-500 uppercase">Cơ cấu Tổ & Lớp học</div>
                <div className="text-2xl font-extrabold text-emerald-700 mt-1">07 Tổ • 33 Lớp</div>
                <div className="text-[11px] text-slate-600 mt-1">06 Tổ CM (05 TPCM) + 01 Tổ Văn phòng</div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <div className="text-[11px] font-bold text-slate-500 uppercase">Thang điểm & Danh mục</div>
                <div className="text-2xl font-extrabold text-amber-600 mt-1">16 Vị trí • 100đ</div>
                <div className="text-[11px] text-slate-600 mt-1">30A + 70B • KPI = SL×20% + CL×65% + TĐ×15%</div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <div className="text-[11px] font-bold text-slate-500 uppercase">Trần HTXS (Điều 26)</div>
                <div className="text-2xl font-extrabold text-indigo-700 mt-1">
                  {data.schoolHTXS ? 'Tối đa 25% [N÷5]' : 'Tối đa 20% [N÷6]'}
                </div>
                <div className="text-[11px] text-slate-600 mt-1">Nhóm 1 (14), Nhóm 2 (62), Nhóm 3 (04)</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-3">
                <h2 className="text-sm font-extrabold text-blue-950 uppercase flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-700" />
                  Phân định thẩm quyền đánh giá theo Quy chế (26/11/2026)
                </h2>
                <ul className="text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>
                    • <strong>Hiệu trưởng Đào Văn Duẩn (Tổ Vật lý - CN):</strong> Trực tiếp giao việc, theo dõi và đánh giá <strong>07 Tổ trưởng</strong> & <strong>02 Phó Hiệu trưởng</strong>; phê duyệt và quyết định xếp loại cuối cùng toàn Trường.
                  </li>
                  <li>
                    • <strong>Phó Hiệu trưởng Nguyễn Thị Nhàn (Tổ Ngữ văn):</strong> Phụ trách <strong>03 Tổ (Ngữ văn, Tiếng Anh, Văn phòng)</strong> — trực tiếp đánh giá 03 Tổ trưởng phụ trách và thẩm định kết quả cả tổ.
                  </li>
                  <li>
                    • <strong>Phó Hiệu trưởng Nguyễn Văn Nam (Tổ Hóa - Sinh):</strong> Phụ trách <strong>03 Tổ (Toán - Tin, Hóa - Sinh, Sử - Địa - GDKT&PL - TD - QPAN)</strong> — trực tiếp đánh giá 03 Tổ trưởng phụ trách và thẩm định kết quả cả tổ.
                  </li>
                  <li>
                    • <strong>Tổ trưởng chuyên môn & Tổ trưởng Văn phòng:</strong> Trực tiếp giao việc và chấm điểm từng Phó Tổ trưởng (05 TPCM), Giáo viên, Nhân viên và HĐLĐ thuộc tổ (không chấm Hiệu trưởng và 02 Phó Hiệu trưởng).
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-3">
                <h2 className="text-sm font-extrabold text-blue-950 uppercase flex items-center gap-2">
                  <Info className="w-4 h-4 text-emerald-700" />
                  Điều kiện xếp loại Hoàn thành xuất sắc nhiệm vụ (Điều 25)
                </h2>
                <ul className="text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>1. Tổng điểm năm từ <strong>90,00 điểm trở lên</strong> và nằm trong giới hạn tỷ lệ 20% (hoặc 25% khi Trường đạt HTXSNV) của từng nhóm tương đồng.</li>
                  <li>2. Tiêu chí chung (A) đạt từ <strong>27,00 điểm trở lên</strong> và không có nội dung nào ở mức <em>Đạt</em> hoặc <em>Chưa đạt</em>.</li>
                  <li>3. Hoàn thành <strong>100% sản phẩm thuộc Trục T1</strong> và không có sản phẩm nào có KPI = 0.</li>
                  <li>4. Có ít nhất <strong>30% số sản phẩm, công việc</strong> được giao trong năm vượt yêu cầu về chất lượng hoặc tiến độ (CL = 100% hoặc TĐ = 100%).</li>
                  <li>5. Không có quý nào ở mức <em>Không hoàn thành nhiệm vụ</em> (dưới 35,00 điểm); mức của Tổ trưởng không cao hơn mức của Tổ.</li>
                </ul>
              </div>
            </div>

            {/* Khung Tra cứu Trọn bộ 19 Danh mục Công việc chuẩn hóa theo Vị trí việc làm */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div>
                  <h2 className="text-sm font-extrabold text-blue-950 uppercase">
                    Tra cứu trọn bộ 19 Danh mục Công việc chuẩn hóa theo Vị trí việc làm & Kiêm nhiệm
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Đồng bộ QĐ 5464/QĐ-SGDĐT, Thông tư 99/2026/TT-BGDĐT, Thông tư 05/2025/TT-BGDĐT & Quy chế 243/QĐ-THPTNT (Tổng = 70,00 điểm/quý)
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={selectedCatalogId}
                    onChange={(e) => setSelectedCatalogId(e.target.value)}
                    className="px-3.5 py-2 rounded-xl border border-blue-300 bg-blue-50 text-blue-950 text-xs font-extrabold max-w-md"
                  >
                    {POSITION_CATALOGS.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.title} ({cat.tasks.length} đầu việc)
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={handleExportAll16CatalogsWord}
                    className="px-3.5 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-extrabold flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Tải trọn bộ Danh mục (.doc)
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-xs border-collapse">
                  <thead className="bg-slate-900 text-white">
                    <tr>
                      <th className="p-2.5 text-center w-12">TT</th>
                      <th className="p-2.5 text-center w-24">Mã SP</th>
                      <th className="p-2.5 text-center w-16">Trục</th>
                      <th className="p-2.5 text-left">Tên sản phẩm, công việc giao</th>
                      <th className="p-2.5 text-center w-20">Điểm</th>
                      <th className="p-2.5 text-left w-64">Minh chứng chủ yếu</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedCatalogObj.tasks.map((t, idx) => (
                      <tr key={`${selectedCatalogObj.id}_${idx}`} className="border-b border-slate-200 hover:bg-slate-50">
                        <td className="p-2.5 text-center font-bold text-slate-500">{idx + 1}</td>
                        <td className="p-2.5 text-center font-mono font-extrabold text-blue-900">{t.code}</td>
                        <td className="p-2.5 text-center font-bold text-slate-700">{t.axis}</td>
                        <td className="p-2.5 font-semibold text-slate-900">{t.name}</td>
                        <td className="p-2.5 text-center font-extrabold text-emerald-700">{Number(t.points).toFixed(1)}</td>
                        <td className="p-2.5 font-mono text-[11px] text-slate-600">{t.evidenceHint}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* PHÂN HỆ 2: KPI QUÝ (BIỂU MẪU 02 & BIỂU MẪU 03)                       */}
        {/* ==================================================================== */}
        {activeTab === 'quarterly' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                {(isAdmin || isPrincipal || isVicePrincipal) && (
                  <div className="md:col-span-3">
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Tổ chuyên môn / Văn phòng</label>
                    <select
                      value={selectedDeptId}
                      onChange={(e) => {
                        const dId = e.target.value;
                        setSelectedDeptId(dId);
                        const nextStaff =
                          dId === 'ALL'
                            ? STAFF_DATA[0]
                            : STAFF_DATA.find((s) => s.dept === dId) || STAFF_DATA[0];
                        if (nextStaff) setSelectedStaffId(nextStaff.id);
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-slate-50"
                    >
                      {(isAdmin || isPrincipal) && <option value="ALL">Tất cả 07 Tổ (84 CBGVNV)</option>}
                      {DEPARTMENTS.filter((d) =>
                        isVicePrincipal ? d.phtId === currentUser.id : true
                      ).map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className={isAdmin || isPrincipal || isVicePrincipal ? 'md:col-span-5' : 'md:col-span-7'}>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Hồ sơ Viên chức / Người lao động ({visibleStaffList.length})
                  </label>
                  <select
                    value={activeStaff.id}
                    onChange={(e) => setSelectedStaffId(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-blue-300 bg-blue-50/60 text-blue-950 text-xs font-extrabold"
                  >
                    {visibleStaffList.map((st) => {
                      const dShort = DEPARTMENTS.find((d) => d.id === st.dept)?.shortName || '';
                      return (
                        <option key={st.id} value={st.id}>
                          {st.name} — {st.role} ({dShort})
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div className={isAdmin || isPrincipal || isVicePrincipal ? 'md:col-span-4' : 'md:col-span-5'}>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Chọn Quý năm học 2026 – 2027</label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { q: 1, label: 'Quý I (9–11/26)' },
                      { q: 2, label: 'Quý II (12/26–2/27)' },
                      { q: 3, label: 'Quý III (3–5/27)' },
                    ].map((item) => (
                      <button
                        key={item.q}
                        type="button"
                        onClick={() => setSelectedQuarter(item.q)}
                        className={`py-2 px-2 rounded-xl text-[11px] font-extrabold border transition ${
                          selectedQuarter === item.q
                            ? 'bg-blue-900 text-white border-blue-900 shadow-sm'
                            : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Thông tin phân công giảng dạy, danh mục vị trí & trạng thái phân quyền chấm */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="space-y-0.5">
                  <div>
                    <span className="font-extrabold text-blue-950">{activeStaff.name}</span> •{' '}
                    <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-900 font-bold text-[11px]">
                      {activeCatalog.title} ({activeQuarterTasks.length} đầu việc)
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-600">
                    <strong>Phân công:</strong> {activeStaff.teachingLoad} • <strong>Nhiệm vụ:</strong> {activeStaff.specialTask}
                  </div>
                </div>
                <span className="flex items-center gap-1.5 font-semibold text-slate-700">
                  {canEvaluateStaff(activeStaff, selectedQuarter) ? (
                    <Unlock className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-rose-600" />
                  )}
                  Người đánh giá chấm:{' '}
                  <strong>
                    {canEvaluateStaff(activeStaff, selectedQuarter)
                      ? 'Được phép chấm'
                      : isVicePrincipalStaff(activeStaff)
                      ? 'Khóa (Chỉ Hiệu trưởng đánh giá Phó Hiệu trưởng)'
                      : isDeptHeadStaff(activeStaff)
                      ? `Khóa (Do Hiệu trưởng hoặc ${DEPARTMENTS.find((d) => d.id === activeStaff.dept)?.phtInCharge} trực tiếp đánh giá)`
                      : isPrincipal || isVicePrincipal
                      ? 'Khóa (Tổ trưởng chấm từng thành viên; HT/PHT chấm thẩm định cả tổ tại Phân hệ 4)'
                      : 'Khóa (Tổ trưởng trực tiếp chấm)'}
                  </strong>
                </span>
              </div>

              {/* Thanh công cụ Đồng bộ 2 chiều BM 03 (.doc/.docx) — Minh chứng bắt buộc nhập trực tuyến */}
              <div className="bg-blue-50/80 border border-blue-200 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="text-xs font-extrabold text-blue-950 flex items-center gap-1.5">
                    <FileSpreadsheet className="w-4 h-4 text-blue-700" />
                    Đồng bộ 2 chiều Biểu mẫu 03 (BM 03 — Quý {selectedQuarter})
                  </div>
                  <p className="text-[11px] text-slate-600">
                    Sau khi xuất BM 03 ra Word để nhập điểm SL% / CL% / TĐ%, bạn có thể <strong>nhập dữ liệu điểm ngược lại</strong> từ file Word.{' '}
                    <span className="text-rose-700 font-bold">
                      Riêng minh chứng bắt buộc phải tải lên / nhập trực tuyến trên phần mềm.
                    </span>
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleExportBM02Word}
                    className="px-3 py-2 rounded-xl bg-indigo-800 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Xuất BM 02 (Giao việc .doc)
                  </button>
                  <button
                    type="button"
                    onClick={handleExportBM03Word}
                    className="px-3 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Xuất BM 03 (Chấm quý .doc)
                  </button>
                  {(canSelfScore(activeStaff, selectedQuarter) || canEvaluateStaff(activeStaff, selectedQuarter)) && (
                    <button
                      type="button"
                      onClick={handleOpenBM03ImportModal}
                      className="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-sm flex items-center gap-1.5 transition"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Nhập điểm từ file BM 03 (.doc/.docx)
                    </button>
                  )}
                </div>
              </div>

              {/* Thanh quy trình Phê duyệt 4 giai đoạn có lưu vết xác nhận điện tử */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1">
                {[
                  {
                    key: 'self',
                    title: '1. Viên chức tự chấm',
                    allowed: canSelfScore(activeStaff, selectedQuarter) || isAdmin,
                  },
                  {
                    key: 'direct',
                    title: '2. Cấp trên trực tiếp chấm',
                    allowed: canEvaluateStaff(activeStaff, selectedQuarter) || isAdmin,
                  },
                  {
                    key: 'pht',
                    title: '3. Lãnh đạo phụ trách thẩm định',
                    allowed: canPhtReviewDept(activeStaff.dept) || isAdmin,
                  },
                  {
                    key: 'principal',
                    title: '4. Hiệu trưởng duyệt & khóa sổ',
                    allowed: isPrincipal || isAdmin,
                  },
                ].map((step) => {
                  const signed = activeQuarterApprovals[step.key];
                  return (
                    <div
                      key={step.key}
                      className={`p-2.5 rounded-xl border text-xs flex flex-col justify-between gap-2 ${
                        signed ? 'bg-emerald-50 border-emerald-300' : 'bg-white border-slate-200'
                      }`}
                    >
                      <div>
                        <div className="font-extrabold text-slate-800">{step.title}</div>
                        <div className="text-[11px] text-slate-600 mt-0.5">
                          {signed ? `✓ ${signed}` : 'Chưa xác nhận'}
                        </div>
                      </div>
                      {step.allowed && (
                        <button
                          type="button"
                          onClick={() => handleToggleQuarterApproval(step.key)}
                          className={`w-full py-1.5 px-2.5 rounded-lg text-[11px] font-extrabold transition ${
                            signed
                              ? 'bg-slate-200 hover:bg-slate-300 text-slate-800'
                              : 'bg-blue-900 hover:bg-blue-800 text-white'
                          }`}
                        >
                          {signed ? 'Hủy xác nhận / Mở lại' : '✓ Xác nhận duyệt'}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bảng theo dõi và tính điểm KPI Quý (Biểu mẫu 03) */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-extrabold uppercase">
                    Biểu mẫu 03 — Bảng theo dõi & tính điểm Quý {selectedQuarter} ({activeQuarterTasks.length} đầu việc)
                  </h3>
                  <p className="text-[11px] text-slate-300">
                    Mặc định 0% để tránh bỏ sót tự đánh giá • KPI = SL×20% + CL×65% + TĐ×15%
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <div className="px-3 py-1.5 rounded-xl bg-white/10">
                    Tổng điểm giao:{' '}
                    <strong className={sumAssignedQ === 70 ? 'text-emerald-300' : 'text-amber-300'}>
                      {sumAssignedQ.toFixed(2)} / 70,00
                    </strong>
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-blue-800">
                    Tự chấm: <strong>{sumSelfQ.toFixed(2)}đ</strong>
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-emerald-700">
                    Đánh giá: <strong>{sumEvalQ.toFixed(2)}đ</strong> ({evalQuarterRating.code})
                  </div>
                  {canEvaluateStaff(activeStaff, selectedQuarter) && (
                    <button
                      type="button"
                      onClick={handleAddTask}
                      className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Thêm đầu việc
                    </button>
                  )}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-slate-800 border-b border-slate-300">
                      <th className="p-2.5 text-center w-10">TT</th>
                      <th className="p-2.5 text-left w-24">Trục / Mã</th>
                      <th className="p-2.5 text-left min-w-[240px]">Sản phẩm, công việc được giao</th>
                      <th className="p-2.5 text-center w-20">Điểm giao</th>
                      <th className="p-2.5 text-left min-w-[200px]">Minh chứng trực tuyến</th>
                      <th className="p-2.5 text-center min-w-[205px] bg-blue-50 text-blue-950">
                        Viên chức tự chấm (SL% / CL% / TĐ%)
                      </th>
                      <th className="p-2.5 text-center min-w-[205px] bg-emerald-50 text-emerald-950">
                        Người đánh giá chấm (SL% / CL% / TĐ%)
                      </th>
                      <th className="p-2.5 text-center w-28">KPI / Điểm đạt</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeQuarterTasks.map((task, idx) => {
                      const selfKpi = calcTaskKPI(task.selfSL, task.selfCL, task.selfTD);
                      const selfPts = calcTaskPoints(task.assignedPoints, selfKpi);
                      const evalKpi = calcTaskKPI(task.evalSL, task.evalCL, task.evalTD);
                      const evalPts = calcTaskPoints(task.assignedPoints, evalKpi);
                      const allowSelf = canSelfScore(activeStaff, selectedQuarter);
                      const allowEval = canEvaluateStaff(activeStaff, selectedQuarter);
                      const fileCount = (task.evidenceFiles || []).length;

                      return (
                        <tr key={task.id} className="border-b border-slate-200 hover:bg-slate-50/80 align-top">
                          <td className="p-2.5 text-center font-bold text-slate-500">{idx + 1}</td>
                          <td className="p-2.5">
                            <span className="inline-block px-2 py-0.5 rounded bg-blue-100 text-blue-900 font-extrabold text-[11px]">
                              {task.axis}
                            </span>
                            <div className="font-mono font-bold text-slate-700 text-[11px] mt-1">{task.code}</div>
                          </td>
                          <td className="p-2.5 space-y-1">
                            <div className="font-bold text-slate-900 leading-snug">{task.name}</div>
                            <div className="text-[11px] text-slate-500">
                              <strong>Chỉ tiêu:</strong> {task.qtyReq} • <strong>Hạn:</strong> {task.deadline}
                            </div>
                            {task.code === 'PS.01' && allowEval && (
                              <button
                                type="button"
                                onClick={() => handleDeleteTask(task.id)}
                                className="text-[11px] text-rose-600 hover:underline font-bold inline-flex items-center gap-1"
                              >
                                <Trash2 className="w-3 h-3" /> Xóa đầu việc phát sinh
                              </button>
                            )}
                          </td>
                          <td className="p-2.5 text-center">
                            {allowEval ? (
                              <input
                                type="number"
                                step="0.5"
                                min="0"
                                max="70"
                                value={task.assignedPoints}
                                onChange={(e) => handleTaskFieldChange(task.id, 'assignedPoints', e.target.value)}
                                className="w-16 px-2 py-1.5 rounded-lg border border-slate-300 text-center font-extrabold text-slate-900 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                              />
                            ) : (
                              <span className="font-extrabold text-slate-900">{Number(task.assignedPoints).toFixed(2)}</span>
                            )}
                          </td>
                          <td className="p-2.5 space-y-1.5">
                            <div className="text-[11px] text-slate-500 italic">
                              Gợi ý: {task.evidenceHint}
                            </div>
                            <button
                              type="button"
                              onClick={() => openEvidenceModal(task)}
                              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1.5 border transition ${
                                fileCount > 0 || task.evidenceNote
                                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                  : 'bg-amber-50 text-amber-800 border-amber-300'
                              }`}
                            >
                              <FolderOpen className="w-3.5 h-3.5 shrink-0" />
                              {fileCount > 0
                                ? `Đã nộp ${fileCount} tệp trực tuyến`
                                : task.evidenceNote
                                ? 'Đã ghi chú minh chứng'
                                : 'Nộp minh chứng trực tuyến'}
                            </button>
                          </td>

                          <td className="p-2.5 bg-blue-50/40">
                            <div className="grid grid-cols-3 gap-1.5 min-w-[196px]">
                              {[
                                { key: 'selfSL', label: 'SL' },
                                { key: 'selfCL', label: 'CL' },
                                { key: 'selfTD', label: 'TĐ' },
                              ].map((f) => (
                                <div key={f.key} className="text-center">
                                  <div className="text-[10px] font-bold text-blue-800 mb-0.5">{f.label}</div>
                                  <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    disabled={!allowSelf}
                                    value={task[f.key]}
                                    onChange={(e) => handleTaskFieldChange(task.id, f.key, e.target.value)}
                                    className="w-full min-w-[54px] px-1.5 py-1.5 rounded-lg border border-blue-200 bg-white disabled:bg-slate-100 text-center font-extrabold text-blue-950 text-xs [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                  />
                                </div>
                              ))}
                            </div>
                          </td>

                          <td className="p-2.5 bg-emerald-50/40">
                            <div className="grid grid-cols-3 gap-1.5 min-w-[196px]">
                              {[
                                { key: 'evalSL', label: 'SL' },
                                { key: 'evalCL', label: 'CL' },
                                { key: 'evalTD', label: 'TĐ' },
                              ].map((f) => (
                                <div key={f.key} className="text-center">
                                  <div className="text-[10px] font-bold text-emerald-800 mb-0.5">{f.label}</div>
                                  <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    disabled={!allowEval}
                                    value={task[f.key]}
                                    onChange={(e) => handleTaskFieldChange(task.id, f.key, e.target.value)}
                                    className="w-full min-w-[54px] px-1.5 py-1.5 rounded-lg border border-emerald-200 bg-white disabled:bg-slate-100 text-center font-extrabold text-emerald-950 text-xs [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                  />
                                </div>
                              ))}
                            </div>
                          </td>

                          <td className="p-2.5 text-center whitespace-nowrap">
                            <div className="text-[11px] text-blue-800 font-bold">
                              TC: {selfPts.toFixed(2)}đ
                            </div>
                            <div className="text-xs font-extrabold text-emerald-800 mt-0.5">
                              ĐG: {evalPts.toFixed(2)}đ
                            </div>
                            <div className="text-[10px] text-slate-500">({evalKpi.toFixed(1)}%)</div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* PHÂN HỆ 3: XẾP LOẠI NĂM (BIỂU MẪU 01, 04, 06, 07)                    */}
        {/* ==================================================================== */}
        {activeTab === 'annual' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-extrabold text-blue-950 uppercase">
                  Tổng hợp trần Hoàn thành xuất sắc nhiệm vụ theo 3 nhóm tương đồng (Điều 26)
                </h2>
                <span className="px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-900 text-xs font-bold">
                  Đang áp dụng tỷ lệ: {data.schoolHTXS ? '25% ([N ÷ 5])' : '20% ([N ÷ 6])'}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {[
                  { g: 1, name: 'Nhóm 1: Phó Hiệu trưởng, Tổ trưởng, Tổ phó (14 CBQL)' },
                  { g: 2, name: 'Nhóm 2: Giáo viên giảng dạy không giữ chức vụ QL (62 GV)' },
                  { g: 3, name: 'Nhóm 3: Viên chức hỗ trợ, phục vụ (04 VC: TV, TBT, YT, VT)' },
                ].map((grp) => {
                  const q = annualStaffAnalysis.groupQuotas[grp.g];
                  return (
                    <div key={grp.g} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                      <div className="font-extrabold text-slate-900">{grp.name}</div>
                      <div className="text-slate-600">
                        Sĩ số: <strong>{q.total}</strong> • Đạt ≥ 70đ (N): <strong>{q.nCount}</strong>
                      </div>
                      <div className="text-emerald-800 font-bold">
                        Trần HTXS tối đa: <strong>{q.maxSlots} suất</strong> (Đủ ĐK: {q.eligibleCount} • Đã xếp: {q.awarded})
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div>
                  <h3 className="text-sm font-extrabold text-blue-950 uppercase">
                    Biểu mẫu 07 — Chấm Tiêu chí chung cuối năm (30 điểm): {activeStaff.name}
                  </h3>
                  <p className="text-xs text-slate-600">
                    Điểm A: <strong>{activeStaffAnnual.aYear.toFixed(2)}/30</strong> • Điểm B năm:{' '}
                    <strong>{activeStaffAnnual.bYear.toFixed(2)}/70</strong> • Tổng điểm năm:{' '}
                    <strong className="text-blue-900 text-sm">{activeStaffAnnual.totalYear.toFixed(2)}/100</strong> • Xếp loại đề xuất:{' '}
                    <strong className="text-emerald-700">{activeStaffAnnual.finalRank}</strong>
                  </p>
                </div>
                <select
                  value={activeStaff.id}
                  onChange={(e) => setSelectedStaffId(Number(e.target.value))}
                  className="px-3 py-2 rounded-xl border border-blue-300 bg-blue-50 text-xs font-extrabold text-blue-950"
                >
                  {visibleStaffList.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.name} ({DEPARTMENTS.find((d) => d.id === st.dept)?.shortName})
                    </option>
                  ))}
                </select>
              </div>

              {/* Thanh xuất nhanh các biểu mẫu Word giai đoạn xếp loại cuối năm */}
              <div className="flex flex-wrap items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl p-2.5">
                <span className="text-[11px] font-extrabold text-slate-700 mr-1">Xuất hồ sơ cuối năm (.doc):</span>
                <button
                  type="button"
                  onClick={handleExportBM01Word}
                  className="px-3 py-1.5 rounded-lg bg-blue-900 hover:bg-blue-800 text-white text-[11px] font-bold flex items-center gap-1"
                >
                  <Download className="w-3 h-3" />
                  BM 01 (Phiếu xếp loại cá nhân)
                </button>
                <button
                  type="button"
                  onClick={handleExportBM07Word}
                  className="px-3 py-1.5 rounded-lg bg-indigo-800 hover:bg-indigo-700 text-white text-[11px] font-bold flex items-center gap-1"
                >
                  <Download className="w-3 h-3" />
                  BM 07 (Tiêu chí chung 30đ)
                </button>
                <button
                  type="button"
                  onClick={() => handleExportBM04DeptWord(activeStaff.dept)}
                  className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-bold flex items-center gap-1"
                >
                  <Download className="w-3 h-3" />
                  BM 04 (Tổng hợp năm của Tổ)
                </button>
              </div>

              <div className="overflow-x-auto max-h-[380px] border border-slate-200 rounded-xl">
                <table className="w-full text-xs border-collapse">
                  <thead className="sticky top-0 bg-slate-900 text-white">
                    <tr>
                      <th className="p-2 text-left">Nội dung Tiêu chí chung (Phụ lục 2)</th>
                      <th className="p-2 text-center w-20">Tối đa</th>
                      <th className="p-2 text-center w-28">Tự chấm</th>
                      <th className="p-2 text-center w-28">Người ĐG</th>
                    </tr>
                  </thead>
                  <tbody>
                    {GENERAL_CRITERIA_ITEMS.map((item) => {
                      const recGen = data.staffRecords[activeStaff.id]?.general || createDefaultGeneralCriteria();
                      const allowSelf = currentUser.id === activeStaff.id || isAdmin;
                      const allowEval = canEvaluateStaff(activeStaff, 3) || isAdmin;
                      return (
                        <tr key={item.id} className="border-b border-slate-200">
                          <td className="p-2 font-medium text-slate-800">{item.label}</td>
                          <td className="p-2 text-center font-bold">{item.max.toFixed(2)}</td>
                          <td className="p-2 text-center">
                            <input
                              type="number"
                              step="0.25"
                              min="0"
                              max={item.max}
                              disabled={!allowSelf}
                              value={recGen.self?.[item.id] ?? 0}
                              onChange={(e) => {
                                const val = Math.max(0, Math.min(item.max, round2(Number(e.target.value || 0))));
                                setData((prev) => ({
                                  ...prev,
                                  staffRecords: {
                                    ...prev.staffRecords,
                                    [activeStaff.id]: {
                                      ...prev.staffRecords[activeStaff.id],
                                      general: {
                                        ...recGen,
                                        self: { ...recGen.self, [item.id]: val },
                                      },
                                    },
                                  },
                                }));
                              }}
                              className="w-20 px-2 py-1 rounded border border-blue-200 text-center font-bold text-blue-950"
                            />
                          </td>
                          <td className="p-2 text-center">
                            <input
                              type="number"
                              step="0.25"
                              min="0"
                              max={item.max}
                              disabled={!allowEval}
                              value={recGen.eval?.[item.id] ?? 0}
                              onChange={(e) => {
                                const val = Math.max(0, Math.min(item.max, round2(Number(e.target.value || 0))));
                                setData((prev) => ({
                                  ...prev,
                                  staffRecords: {
                                    ...prev.staffRecords,
                                    [activeStaff.id]: {
                                      ...prev.staffRecords[activeStaff.id],
                                      general: {
                                        ...recGen,
                                        eval: { ...recGen.eval, [item.id]: val },
                                      },
                                    },
                                  },
                                }));
                                appendAuditLog('Xếp loại Năm (BM 07)', `Sửa điểm tiêu chí ${item.id}`, activeStaff.name, `Điểm mới: ${val}`);
                              }}
                              className="w-20 px-2 py-1 rounded border border-emerald-200 text-center font-bold text-emerald-950"
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* PHÂN HỆ 4: ĐÁNH GIÁ 07 TỔ (TC-01 ĐẾN TC-06)                          */}
        {/* ==================================================================== */}
        {activeTab === 'dept' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-extrabold text-blue-950 uppercase">
                    Tổng hợp & Thẩm định chất lượng 07 Tổ chuyên môn, Tổ Văn phòng (Mẫu TC-05)
                  </h2>
                  <p className="text-xs text-slate-600">
                    Hiệu trưởng & Phó Hiệu trưởng phụ trách chấm thẩm định chung cả tổ tại đây (tối đa 01 Tổ HTXS/năm theo Điều 11).
                  </p>
                </div>
                <select
                  value={selectedTargetDeptId}
                  onChange={(e) => setSelectedTargetDeptId(e.target.value)}
                  className="px-3.5 py-2 rounded-xl border border-blue-300 bg-blue-50 text-xs font-extrabold text-blue-950"
                >
                  {DEPARTMENTS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({d.phtInCharge})
                    </option>
                  ))}
                </select>
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-xs border-collapse">
                  <thead className="bg-slate-900 text-white">
                    <tr>
                      <th className="p-2.5 text-center w-10">TT</th>
                      <th className="p-2.5 text-left">Tổ chuyên môn / Tổ Văn phòng</th>
                      <th className="p-2.5 text-left">Lãnh đạo phụ trách</th>
                      <th className="p-2.5 text-center">Sĩ số</th>
                      <th className="p-2.5 text-center">Tiêu chí A /30</th>
                      <th className="p-2.5 text-center">Tiêu chí B /70</th>
                      <th className="p-2.5 text-center">Tổng /100</th>
                      <th className="p-2.5 text-center">Đủ ĐK HTXS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {deptSummaries.map((item, idx) => (
                      <tr
                        key={item.dept.id}
                        onClick={() => setSelectedTargetDeptId(item.dept.id)}
                        className={`border-b border-slate-200 cursor-pointer ${
                          selectedTargetDeptId === item.dept.id ? 'bg-blue-50/80' : 'hover:bg-slate-50'
                        }`}
                      >
                        <td className="p-2 text-center font-bold">{idx + 1}</td>
                        <td className="p-2 font-extrabold text-blue-950">{item.dept.name}</td>
                        <td className="p-2 text-slate-600">{item.dept.phtInCharge}</td>
                        <td className="p-2 text-center font-bold">{item.staffCount}</td>
                        <td className="p-2 text-center font-bold">{item.scoreA.toFixed(2)}</td>
                        <td className="p-2 text-center font-bold">{item.scoreB.toFixed(2)}</td>
                        <td className="p-2 text-center font-extrabold text-emerald-800">{item.total.toFixed(2)}</td>
                        <td className="p-2 text-center">
                          <span
                            className={`px-2 py-0.5 rounded font-bold text-[11px] ${
                              item.eligibleHTXS ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {item.eligibleHTXS ? 'Đủ ĐK' : 'Chưa đủ'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {(() => {
              const targetSummary =
                deptSummaries.find((s) => s.dept.id === selectedTargetDeptId) || deptSummaries[0];
              const allowDeptSelf =
                isAdmin || (isHead && currentUser.dept === targetSummary.dept.id);
              const allowDeptReview = canPhtReviewDept(targetSummary.dept.id);

              return (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-extrabold text-blue-950 uppercase">
                      Mẫu TC-06 — Chấm chi tiết tiêu chí: {targetSummary.dept.name} (Tổng: {targetSummary.total.toFixed(2)}/100đ)
                    </h3>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {['TC-01', 'TC-02', 'TC-03', 'TC-04', 'TC-06'].map((code) => (
                        <button
                          key={code}
                          type="button"
                          onClick={() => handleExportDeptFormsWord(code, targetSummary.dept.id)}
                          className="px-2.5 py-1.5 rounded-lg bg-blue-900 hover:bg-blue-800 text-white text-[11px] font-bold flex items-center gap-1"
                        >
                          <Download className="w-3 h-3" />
                          Xuất {code}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="overflow-x-auto max-h-[420px] border border-slate-200 rounded-xl">
                    <table className="w-full text-xs border-collapse">
                      <thead className="sticky top-0 bg-slate-900 text-white">
                        <tr>
                          <th className="p-2 text-left">Tiêu chí đánh giá tổ (Phụ lục 1)</th>
                          <th className="p-2 text-center w-20">Tối đa</th>
                          <th className="p-2 text-center w-36">Tổ tự chấm (0–4)</th>
                          <th className="p-2 text-center w-36">HT/PHT Thẩm định (0–4)</th>
                          <th className="p-2 text-center w-24">Điểm đạt</th>
                        </tr>
                      </thead>
                      <tbody>
                        {DEPT_CRITERIA_ITEMS.map((item) => {
                          const cell = targetSummary.rec.scores?.[item.id] || { selfLevel: 0, evalLevel: 0 };
                          const pts = round2((item.max * Number(cell.evalLevel || 0)) / 4);
                          return (
                            <tr key={item.id} className="border-b border-slate-200">
                              <td className="p-2 font-medium text-slate-800">{item.label}</td>
                              <td className="p-2 text-center font-bold">{item.max}</td>
                              <td className="p-2 text-center">
                                <select
                                  disabled={!allowDeptSelf}
                                  value={cell.selfLevel}
                                  onChange={(e) => {
                                    const lv = Number(e.target.value);
                                    setData((prev) => ({
                                      ...prev,
                                      deptRecords: {
                                        ...prev.deptRecords,
                                        [targetSummary.dept.id]: {
                                          ...targetSummary.rec,
                                          scores: {
                                            ...targetSummary.rec.scores,
                                            [item.id]: { ...cell, selfLevel: lv },
                                          },
                                        },
                                      },
                                    }));
                                  }}
                                  className="px-2 py-1 rounded border border-blue-200 font-bold text-xs"
                                >
                                  {[0, 1, 2, 3, 4].map((v) => (
                                    <option key={v} value={v}>
                                      Mức {v} ({v * 25}%)
                                    </option>
                                  ))}
                                </select>
                              </td>
                              <td className="p-2 text-center">
                                <select
                                  disabled={!allowDeptReview}
                                  value={cell.evalLevel}
                                  onChange={(e) => {
                                    const lv = Number(e.target.value);
                                    setData((prev) => ({
                                      ...prev,
                                      deptRecords: {
                                        ...prev.deptRecords,
                                        [targetSummary.dept.id]: {
                                          ...targetSummary.rec,
                                          scores: {
                                            ...targetSummary.rec.scores,
                                            [item.id]: { ...cell, evalLevel: lv },
                                          },
                                        },
                                      },
                                    }));
                                    appendAuditLog(
                                      'Đánh giá Tổ (TC-06)',
                                      `Thẩm định tiêu chí ${item.id}`,
                                      targetSummary.dept.name,
                                      `Mức ${lv} (${pts} điểm)`
                                    );
                                  }}
                                  className="px-2 py-1 rounded border border-emerald-200 font-bold text-xs"
                                >
                                  {[0, 1, 2, 3, 4].map((v) => (
                                    <option key={v} value={v}>
                                      Mức {v} ({v * 25}%)
                                    </option>
                                  ))}
                                </select>
                              </td>
                              <td className="p-2 text-center font-extrabold text-emerald-800">{pts.toFixed(2)}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* ==================================================================== */}
        {/* PHÂN HỆ 5: XUẤT BIỂU MẪU WORD (.DOC) ĐẦY ĐỦ CÁC GIAI ĐOẠN            */}
        {/* ==================================================================== */}
        {activeTab === 'export' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-extrabold text-blue-950 uppercase">
                  Trung tâm Xuất Biểu mẫu Word (.doc) đầy đủ các giai đoạn trong năm học
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Đang chọn xuất cho: <strong>{activeStaff.name}</strong> ({DEPARTMENTS.find((d) => d.id === activeStaff.dept)?.name}) •{' '}
                  <strong>Quý {selectedQuarter}</strong> • Tổ chọn xuất mẫu TC: <strong>{DEPARTMENTS.find((d) => d.id === selectedTargetDeptId)?.name}</strong>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={activeStaff.id}
                  onChange={(e) => setSelectedStaffId(Number(e.target.value))}
                  className="px-3 py-1.5 rounded-xl border border-blue-300 bg-blue-50 text-xs font-bold text-blue-950"
                >
                  {visibleStaffList.map((st) => (
                    <option key={st.id} value={st.id}>
                      Cá nhân: {st.name}
                    </option>
                  ))}
                </select>
                <select
                  value={selectedTargetDeptId}
                  onChange={(e) => setSelectedTargetDeptId(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-indigo-300 bg-indigo-50 text-xs font-bold text-indigo-950"
                >
                  {DEPARTMENTS.map((d) => (
                    <option key={d.id} value={d.id}>
                      Tổ: {d.shortName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Giai đoạn 1: Giao nhiệm vụ đầu năm / đầu quý */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-900 text-[10px] font-extrabold uppercase">
                    Giai đoạn 1: Giao việc đầu năm & quý
                  </span>
                  <h3 className="text-sm font-extrabold text-blue-950">Biểu mẫu 02 — Phiếu giao nhiệm vụ Quý {selectedQuarter}</h3>
                  <p className="text-xs text-slate-600">
                    Xuất Phiếu giao nhiệm vụ quý (mã công việc, chỉ tiêu SL/CL, thời hạn, minh chứng, điểm giao 70đ) của <strong>{activeStaff.name}</strong>.
                  </p>
                </div>
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={handleExportBM02Word}
                    className="w-full py-2 px-3 rounded-xl bg-indigo-800 hover:bg-indigo-700 text-white text-xs font-extrabold flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Tải Biểu mẫu 02 Quý {selectedQuarter} (.doc)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleExportDeptFormsWord('TC-01', selectedTargetDeptId)}
                    className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Tải Mẫu TC-01 Giao việc Tổ (.doc)
                  </button>
                </div>
              </div>

              {/* Giai đoạn 2: Theo dõi & chấm điểm Quý */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-900 text-[10px] font-extrabold uppercase">
                    Giai đoạn 2: Theo dõi & chấm Quý
                  </span>
                  <h3 className="text-sm font-extrabold text-blue-950">Biểu mẫu 03 & Sổ theo dõi Tổ (TC-03, TC-04)</h3>
                  <p className="text-xs text-slate-600">
                    Xuất Bảng tính điểm Quý {selectedQuarter} (<strong>BM 03</strong>) của <strong>{activeStaff.name}</strong> và Sổ theo dõi / Danh mục minh chứng của Tổ.
                  </p>
                </div>
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={handleExportBM03Word}
                    className="w-full py-2 px-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-extrabold flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Tải Biểu mẫu 03 Quý {selectedQuarter} (.doc)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleExportDeptFormsWord('TC-03', selectedTargetDeptId)}
                    className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Tải Mẫu TC-03 Theo dõi Tổ (.doc)
                  </button>
                </div>
              </div>

              {/* Giai đoạn 3: Đánh giá xếp loại cuối năm cá nhân */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 text-[10px] font-extrabold uppercase">
                    Giai đoạn 3: Xếp loại Cá nhân cuối năm
                  </span>
                  <h3 className="text-sm font-extrabold text-blue-950">Biểu mẫu 01, Biểu mẫu 07 & Biểu mẫu 04</h3>
                  <p className="text-xs text-slate-600">
                    Xuất Phiếu xếp loại viên chức (<strong>BM 01</strong>), Bảng chấm Tiêu chí chung (<strong>BM 07</strong>) và Bảng tổng hợp năm của Tổ (<strong>BM 04</strong>).
                  </p>
                </div>
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={handleExportBM01Word}
                    className="w-full py-2 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Tải BM 01 & BM 07 Cá nhân (.doc)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleExportBM04DeptWord(selectedTargetDeptId)}
                    className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Tải BM 04 Tổng hợp Tổ (.doc)
                  </button>
                </div>
              </div>

              {/* Giai đoạn 4: Tổng hợp toàn Trường & Danh mục gốc */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 text-[10px] font-extrabold uppercase">
                    Giai đoạn 4: Tổng hợp toàn Trường
                  </span>
                  <h3 className="text-sm font-extrabold text-blue-950">Biểu mẫu 06, Mẫu TC-05/06 & Danh mục</h3>
                  <p className="text-xs text-slate-600">
                    Xuất Bảng tổng hợp xếp loại 84 CBGVNV (<strong>BM 06</strong>), Tổng hợp 07 Tổ (<strong>TC-05, TC-06</strong>) và Trọn bộ Danh mục vị trí việc làm.
                  </p>
                </div>
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => {
                      const rows = annualStaffAnalysis.list
                        .map(
                          (m, i) => `
                          <tr>
                            <td class="center">${i + 1}</td>
                            <td>${m.staff.name}</td>
                            <td>${m.staff.role}</td>
                            <td>${DEPARTMENTS.find((d) => d.id === m.staff.dept)?.shortName || ''}</td>
                            <td class="center">${m.staff.group === 'HD' ? 'HĐ' : `Nhóm ${m.staff.group}`}</td>
                            <td class="center bold">${m.totalYear.toFixed(2)}</td>
                            <td class="center bold">${m.finalRank}</td>
                          </tr>`
                        )
                        .join('');
                      const html = `
                        <h3 class="center">BIỂU MẪU 06 — BẢNG TỔNG HỢP KẾT QUẢ XẾP LOẠI VIÊN CHỨC NĂM HỌC 2026 - 2027</h3>
                        <table>
                          <thead>
                            <tr><th>TT</th><th>Họ và tên</th><th>Chức vụ / Vị trí</th><th>Tổ</th><th>Nhóm</th><th>Điểm năm</th><th>Xếp loại</th></tr>
                          </thead>
                          <tbody>${rows}</tbody>
                        </table>
                      `;
                      exportWordDoc('BM06_TongHop_XepLoai_THPT_NamTruc.doc', 'Biểu mẫu 06 toàn Trường', html);
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Tải BM 06 Toàn Trường (.doc)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const rows = deptSummaries
                        .map(
                          (d, i) => `
                          <tr>
                            <td class="center">${i + 1}</td>
                            <td>${d.dept.name}</td>
                            <td class="center">${d.scoreA.toFixed(2)}</td>
                            <td class="center">${d.scoreB.toFixed(2)}</td>
                            <td class="center bold">${d.total.toFixed(2)}</td>
                            <td class="center">${d.eligibleHTXS ? 'Đủ ĐK HTXS' : 'Hoàn thành tốt'}</td>
                          </tr>`
                        )
                        .join('');
                      const html = `
                        <h3 class="center">MẪU TC-05 — BẢNG TỔNG HỢP KẾT QUẢ ĐÁNH GIÁ 07 TỔ NĂM HỌC 2026 - 2027</h3>
                        <table>
                          <thead>
                            <tr><th>TT</th><th>Tổ</th><th>Điểm A /30</th><th>Điểm B /70</th><th>Tổng /100</th><th>Đề xuất xếp loại</th></tr>
                          </thead>
                          <tbody>${rows}</tbody>
                        </table>
                      `;
                      exportWordDoc('Mau_TC05_TongHop_07_To.doc', 'Mẫu TC-05 Tổng hợp 07 Tổ', html);
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Tải Mẫu TC-05 (07 Tổ) (.doc)
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* PHÂN HỆ 6: HỒ SƠ & QUẢN TRỊ CLOUD (ĐỦ 84 CBGVNV + KHÔI PHỤC DM)      */}
        {/* ==================================================================== */}
        {activeTab === 'cloud' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-extrabold text-blue-950 uppercase flex items-center gap-2">
                    <Cloud className="w-4 h-4 text-blue-700" />
                    Kết nối Cơ sở dữ liệu tập trung (Google Sheets Apps Script)
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Trạng thái đồng bộ: <strong className="text-emerald-700">{syncStatus}</strong>
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={isSyncing}
                    onClick={handlePullFromCloud}
                    className="px-3.5 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Tải dữ liệu từ Cloud về máy
                  </button>
                  <button
                    type="button"
                    disabled={isSyncing}
                    onClick={handlePushToCloud}
                    className="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Đẩy 84 hồ sơ lên Cloud
                  </button>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-[11px] font-mono text-slate-700 break-all">
                {DEFAULT_CLOUD_API_URL}
              </div>

              {(isPrincipal || isAdmin) && (
                <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={Boolean(data.schoolHTXS)}
                    onChange={(e) => {
                      const val = e.target.checked;
                      setData((prev) => ({ ...prev, schoolHTXS: val }));
                      appendAuditLog('Cấu hình Trường', 'Cập nhật trần HTXS 25%', 'Toàn Trường', val ? 'Bật trần 25%' : 'Áp dụng trần 20%');
                    }}
                    className="w-4 h-4 rounded text-blue-900"
                  />
                  Trường được công nhận Hoàn thành xuất sắc nhiệm vụ (Áp dụng trần 25% = [N ÷ 5])
                </label>
              )}

              {isAdmin && (
                <div className="bg-amber-50 border border-amber-300 rounded-xl p-3.5 space-y-2">
                  <div className="text-xs font-extrabold text-amber-950 uppercase">
                    Công cụ quản trị kỹ thuật hệ thống (Chỉ hiển thị với tài khoản Admin)
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setData((prev) => {
                          const nextStaff = { ...prev.staffRecords };
                          STAFF_DATA.forEach((s) => {
                            [1, 2, 3].forEach((q) => {
                              nextStaff[s.id].quarters[q] = nextStaff[s.id].quarters[q].map((t) => ({
                                ...t,
                                selfSL: 0,
                                selfCL: 0,
                                selfTD: 0,
                                evalSL: 0,
                                evalCL: 0,
                                evalTD: 0,
                              }));
                            });
                          });
                          return { ...prev, staffRecords: nextStaff };
                        });
                        appendAuditLog('Quản trị Admin', 'Đặt lại toàn bộ điểm về 0%', '84 CBGVNV', 'Reset điểm SL/CL/TĐ cả 3 quý về 0%');
                        showToast('Đã đặt lại toàn bộ điểm chấm của 84 CBGVNV về 0%!');
                      }}
                      className="px-3.5 py-2 rounded-xl bg-white hover:bg-amber-100 border border-amber-400 text-amber-950 text-xs font-extrabold"
                    >
                      Đặt lại toàn bộ điểm về 0%
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setData((prev) => ({ ...prev, pins: {} }));
                        appendAuditLog('Quản trị Admin', 'Đặt lại toàn bộ mật khẩu về 123456', '85 tài khoản', 'Reset PIN toàn bộ người dùng');
                        showToast('Đã đặt lại mật khẩu toàn bộ tài khoản về mặc định 123456!');
                      }}
                      className="px-3.5 py-2 rounded-xl bg-white hover:bg-amber-100 border border-amber-400 text-amber-950 text-xs font-extrabold"
                    >
                      Đặt lại mật khẩu gốc (123456)
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const fresh = createInitialAppData();
                        fresh.auditLogs = data.auditLogs;
                        setData(fresh);
                        appendAuditLog('Quản trị Admin', 'Khôi phục dữ liệu gốc chuẩn hóa', '84 CBGVNV & 19 Danh mục Vị trí/Kiêm nhiệm', 'Khôi phục trọn bộ danh mục công việc chuẩn Thông tư 99/2026 & QĐ 243');
                        showToast('Đã khôi phục dữ liệu gốc trọn bộ 19 danh mục công việc chuẩn hóa & 84 CBGVNV!');
                      }}
                      className="px-3.5 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-extrabold flex items-center gap-1.5 shadow"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Khôi phục dữ liệu gốc 19 danh mục
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Bảng danh sách CBGVNV trong phạm vi quản lý */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-extrabold text-blue-950 uppercase">
                    Danh sách CBGVNV trong phạm vi quản lý ({mgmtFilteredStaff.length} / {visibleStaffList.length})
                  </h3>
                  {mgmtDeptFilter !== 'ALL' && (
                    <button
                      type="button"
                      onClick={() => setMgmtDeptFilter('ALL')}
                      className="px-2.5 py-1 rounded-lg bg-blue-100 text-blue-900 text-[11px] font-bold"
                    >
                      Hiện cả {visibleStaffList.length} CBGVNV
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {(isAdmin || isPrincipal || isVicePrincipal) && (
                    <select
                      value={mgmtDeptFilter}
                      onChange={(e) => setMgmtDeptFilter(e.target.value)}
                      className="px-3 py-1.5 rounded-xl border border-blue-300 bg-blue-50/70 text-blue-950 text-xs font-bold"
                    >
                      <option value="ALL">Tất cả Tổ ({visibleStaffList.length} CBGVNV)</option>
                      {DEPARTMENTS.filter((d) =>
                        isVicePrincipal ? d.phtId === currentUser.id : true
                      ).map((d) => {
                        const cnt = visibleStaffList.filter((s) => s.dept === d.id).length;
                        return (
                          <option key={d.id} value={d.id}>
                            {d.name} ({cnt})
                          </option>
                        );
                      })}
                    </select>
                  )}

                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={searchStaffText}
                      onChange={(e) => setSearchStaffText(e.target.value)}
                      placeholder="Tìm họ tên, môn, lớp..."
                      className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-300 text-xs font-semibold"
                    />
                  </div>

                  <select
                    value={partyFilter}
                    onChange={(e) => setPartyFilter(e.target.value)}
                    className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold"
                  >
                    <option value="ALL">Tất cả CBGVNV</option>
                    <option value="PARTY">Đảng viên</option>
                    <option value="NON_PARTY">Quần chúng</option>
                  </select>
                </div>
              </div>

              {mgmtDeptFilter === 'VAN_PHONG' && (
                <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950">
                  <strong>Tổ Văn phòng (08 nhân sự):</strong> Tổ trưởng <strong>Lê Thị Thịnh</strong> trực tiếp quản lý và chấm điểm cả 04 Viên chức hỗ trợ (<strong>Bùi Thu Hà</strong> – Thiết bị TN, <strong>Nguyễn Thị Mai</strong> – Văn thư, <strong>Vũ Thị Minh Nguyệt</strong> – Thư viện, <strong>Vũ Thị Phượng</strong> – Y tế) cùng 03 HĐLĐ.
                </div>
              )}

              <div className="overflow-x-auto max-h-[540px] border border-slate-200 rounded-xl">
                <table className="w-full text-xs border-collapse">
                  <thead className="sticky top-0 bg-slate-900 text-white">
                    <tr>
                      <th className="p-2.5 text-center w-12">TT</th>
                      <th className="p-2.5 text-left">Họ và tên</th>
                      <th className="p-2.5 text-left">Tổ công tác</th>
                      <th className="p-2.5 text-left">Chức vụ / Phân công lớp & Kiêm nhiệm</th>
                      <th className="p-2.5 text-center">QI</th>
                      <th className="p-2.5 text-center">QII</th>
                      <th className="p-2.5 text-center">QIII</th>
                      <th className="p-2.5 text-center">Điểm năm</th>
                      <th className="p-2.5 text-center">Xếp loại</th>
                      <th className="p-2.5 text-center w-28">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mgmtFilteredStaff.map((st, idx) => {
                      const summary =
                        annualStaffAnalysis.list.find((a) => a.staff.id === st.id) || annualStaffAnalysis.list[0];
                      const dShort = DEPARTMENTS.find((d) => d.id === st.dept)?.shortName || '';
                      return (
                        <tr key={st.id} className="border-b border-slate-200 hover:bg-blue-50/40">
                          <td className="p-2 text-center font-bold text-slate-500">{idx + 1}</td>
                          <td className="p-2 font-extrabold text-blue-950">
                            {st.name}
                            {st.homeroom && (
                              <span className="ml-1.5 px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 text-[10px] font-bold">
                                CN {st.homeroom}
                              </span>
                            )}
                          </td>
                          <td className="p-2 text-slate-700 font-semibold">{dShort}</td>
                          <td className="p-2 text-slate-600">
                            <div className="font-bold text-slate-800">{st.role}</div>
                            <div className="text-[11px] text-slate-500">{st.teachingLoad}</div>
                          </td>
                          <td className="p-2 text-center font-bold">{summary.qScores[0].toFixed(2)}</td>
                          <td className="p-2 text-center font-bold">{summary.qScores[1].toFixed(2)}</td>
                          <td className="p-2 text-center font-bold">{summary.qScores[2].toFixed(2)}</td>
                          <td className="p-2 text-center font-extrabold text-emerald-700">{summary.totalYear.toFixed(2)}</td>
                          <td className="p-2 text-center font-bold text-slate-800">{summary.finalRank}</td>
                          <td className="p-2 text-center">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedDeptId(st.dept);
                                setSelectedStaffId(st.id);
                                setActiveTab('quarterly');
                              }}
                              className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 font-bold text-[11px]"
                            >
                              Mở hồ sơ
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* PHÂN HỆ 7: NHẬT KÝ NGƯỜI DÙNG CHI TIẾT ĐẾN TỪNG GIÂY (CHỈ ADMIN)      */}
        {/* ==================================================================== */}
        {activeTab === 'logs' && isAdmin && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div>
                  <h2 className="text-base font-extrabold text-blue-950 uppercase flex items-center gap-2">
                    <History className="w-5 h-5 text-blue-800" />
                    Nhật ký hoạt động & lịch sử thay đổi dữ liệu toàn Trường (85 tài khoản)
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Ghi nhận tự động đến từng giây mọi thao tác đăng nhập, sửa điểm, nhập BM 03, nộp minh chứng và phê duyệt của toàn bộ 84 CBGVNV & Admin
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-950 text-xs font-extrabold">
                    Hiển thị: {filteredAuditLogs.length} / {auditLogs.length} bản ghi
                  </span>
                  {(logDeptFilter !== 'ALL' || logUserFilter !== 'ALL' || logDateFrom || logDateTo || logSearchText) && (
                    <button
                      type="button"
                      onClick={() => {
                        setLogDeptFilter('ALL');
                        setLogUserFilter('ALL');
                        setLogDateFrom('');
                        setLogDateTo('');
                        setLogSearchText('');
                      }}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                    >
                      Xóa bộ lọc
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">1. Lọc theo Tổ công tác</label>
                  <select
                    value={logDeptFilter}
                    onChange={(e) => {
                      setLogDeptFilter(e.target.value);
                      setLogUserFilter('ALL');
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-blue-300 bg-blue-50/60 text-blue-950 text-xs font-bold"
                  >
                    <option value="ALL">Tất cả 07 Tổ & Admin ({LOGIN_ACCOUNTS.length} tài khoản)</option>
                    <option value="ADMIN">Quản trị kỹ thuật (Admin)</option>
                    {DEPARTMENTS.map((d) => {
                      const cnt = LOGIN_ACCOUNTS.filter((u) => !u.isAdmin && u.dept === d.id).length;
                      return (
                        <option key={d.id} value={d.id}>
                          {d.name} ({cnt})
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">2. Người thực hiện (85 tài khoản)</label>
                  <select
                    value={logUserFilter}
                    onChange={(e) => setLogUserFilter(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold"
                  >
                    <option value="ALL">
                      Tất cả người dùng (
                      {
                        LOGIN_ACCOUNTS.filter((u) => {
                          if (logDeptFilter === 'ALL') return true;
                          if (logDeptFilter === 'ADMIN') return u.isAdmin;
                          return !u.isAdmin && u.dept === logDeptFilter;
                        }).length
                      }
                      )
                    </option>
                    {LOGIN_ACCOUNTS.filter((u) => {
                      if (logDeptFilter === 'ALL') return true;
                      if (logDeptFilter === 'ADMIN') return u.isAdmin;
                      return !u.isAdmin && u.dept === logDeptFilter;
                    }).map((u) => {
                      const deptShort = u.isAdmin
                        ? 'Admin'
                        : DEPARTMENTS.find((d) => d.id === u.dept)?.shortName || u.dept;
                      return (
                        <option key={u.id} value={u.id}>
                          {u.name} — {deptShort}
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">3. Từ ngày</label>
                  <input
                    type="date"
                    value={logDateFrom}
                    onChange={(e) => setLogDateFrom(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">4. Đến ngày</label>
                  <input
                    type="date"
                    value={logDateTo}
                    onChange={(e) => setLogDateTo(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">5. Tìm theo nội dung / đối tượng</label>
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={logSearchText}
                      onChange={(e) => setLogSearchText(e.target.value)}
                      placeholder="Nhập tên, thao tác, chi tiết..."
                      className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
                    />
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto max-h-[560px] border border-slate-200 rounded-xl">
                <table className="w-full text-xs border-collapse">
                  <thead className="sticky top-0 z-10 bg-slate-900 text-white">
                    <tr>
                      <th className="p-2.5 text-center w-12">TT</th>
                      <th className="p-2.5 text-left w-40">Thời gian (Giây)</th>
                      <th className="p-2.5 text-left">Người thực hiện</th>
                      <th className="p-2.5 text-left">Phân hệ</th>
                      <th className="p-2.5 text-left">Thao tác</th>
                      <th className="p-2.5 text-left">Đối tượng tác động</th>
                      <th className="p-2.5 text-left">Chi tiết thay đổi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAuditLogs.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-slate-500 font-semibold">
                          Chưa có bản ghi nhật ký nào khớp với điều kiện lọc hiện tại.
                        </td>
                      </tr>
                    ) : (
                      filteredAuditLogs.map((log, idx) => {
                        const actorAcc = LOGIN_ACCOUNTS.find((u) => String(u.id) === String(log.actorId));
                        const deptShort = actorAcc?.isAdmin
                          ? 'Hệ thống'
                          : DEPARTMENTS.find((d) => d.id === actorAcc?.dept)?.shortName || '';
                        return (
                          <tr key={log.id || idx} className="border-b border-slate-200 hover:bg-blue-50/40">
                            <td className="p-2 text-center font-bold text-slate-500">{idx + 1}</td>
                            <td className="p-2 font-mono font-bold text-blue-950 whitespace-nowrap">{log.timestamp}</td>
                            <td className="p-2">
                              <div className="font-bold text-slate-900">{log.actorName}</div>
                              {deptShort && <div className="text-[10px] text-slate-500">{deptShort}</div>}
                            </td>
                            <td className="p-2">
                              <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-bold text-[11px]">
                                {log.module}
                              </span>
                            </td>
                            <td className="p-2 font-bold text-emerald-800">{log.action}</td>
                            <td className="p-2 font-semibold text-slate-800">{log.targetName}</td>
                            <td className="p-2 text-slate-600">{log.detail}</td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ==================================================================== */}
      {/* MODAL NỘP MINH CHỨNG TRỰC TUYẾN                                      */}
      {/* ==================================================================== */}
      {evidenceModalTask && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-blue-950 text-white px-5 py-3.5 flex items-center justify-between">
              <div>
                <h3 className="text-xs font-extrabold uppercase">
                  Hồ sơ minh chứng trực tuyến — [{evidenceModalTask.code}]
                </h3>
                <p className="text-[11px] text-blue-200 truncate max-w-md">{evidenceModalTask.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setEvidenceModalTask(null)}
                className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-blue-950">
                <strong>Gợi ý minh chứng theo Danh mục:</strong> {evidenceModalTask.evidenceHint}
              </div>

              {canSelfScore(activeStaff, selectedQuarter) && (
                <div>
                  <input
                    ref={evidenceFileInputRef}
                    type="file"
                    onChange={handleUploadEvidenceFile}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => evidenceFileInputRef.current?.click()}
                    className="w-full py-3 rounded-xl border-2 border-dashed border-emerald-400 bg-emerald-50/50 hover:bg-emerald-50 text-emerald-900 font-extrabold flex items-center justify-center gap-2"
                  >
                    <Upload className="w-4 h-4" />
                    Tải lên tệp minh chứng từ máy tính (PDF, Word, Excel, Ảnh...)
                  </button>
                </div>
              )}

              <div className="space-y-1.5">
                <div className="font-bold text-slate-700">Danh sách tệp minh chứng đã nộp trực tuyến:</div>
                {(evidenceModalTask.evidenceFiles || []).length === 0 ? (
                  <div className="text-[11px] text-slate-500 italic p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                    Chưa có tệp minh chứng nào được tải lên.
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {(evidenceModalTask.evidenceFiles || []).map((f) => (
                      <div
                        key={f.id}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50 border border-emerald-200"
                      >
                        <div>
                          <div className="font-bold text-emerald-950">{f.name}</div>
                          <div className="text-[10px] text-emerald-700">
                            Dung lượng: {f.sizeKB} KB • Cập nhật: {f.uploadedAt}
                          </div>
                        </div>
                        {canSelfScore(activeStaff, selectedQuarter) && (
                          <button
                            type="button"
                            onClick={() => handleRemoveEvidenceFile(f.id)}
                            className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-100"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Mô tả sản phẩm / Đường dẫn minh chứng điện tử (vnEdu, Google Drive, Số hiệu văn bản):
                </label>
                <textarea
                  rows={3}
                  disabled={!canSelfScore(activeStaff, selectedQuarter)}
                  value={evidenceNoteDraft}
                  onChange={(e) => setEvidenceNoteDraft(e.target.value)}
                  placeholder="Nhập số hiệu quyết định, đường dẫn tài liệu hoặc mô tả kết quả thực tế..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
                />
              </div>
            </div>

            <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEvidenceModalTask(null)}
                className="px-4 py-2 rounded-xl bg-slate-200 text-slate-800 text-xs font-bold"
              >
                Đóng
              </button>
              {canSelfScore(activeStaff, selectedQuarter) && (
                <button
                  type="button"
                  onClick={handleSaveEvidenceNote}
                  className="px-4 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-extrabold"
                >
                  Lưu minh chứng trực tuyến
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL NHẬP DỮ LIỆU NGƯỢC TỪ BIỂU MẪU 03 (.DOC / .DOCX / BẢNG WORD)   */}
      {/* ==================================================================== */}
      {showImportBM03Modal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-blue-950 text-white px-5 py-4 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-extrabold uppercase flex items-center gap-2">
                  <Upload className="w-4 h-4 text-emerald-300" />
                  Nhập dữ liệu điểm ngược từ Biểu mẫu 03 (BM 03 — Quý {selectedQuarter})
                </h3>
                <p className="text-[11px] text-blue-200 mt-0.5">
                  Hồ sơ: <strong>{activeStaff.name}</strong> ({DEPARTMENTS.find((d) => d.id === activeStaff.dept)?.shortName})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowImportBM03Modal(false)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4 text-xs">
              <div className="bg-amber-50 border border-amber-300 rounded-xl p-3 text-amber-950 space-y-1">
                <div className="font-extrabold flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  Quy định bắt buộc về Minh chứng trực tuyến:
                </div>
                <p className="text-[11px] leading-relaxed">
                  1. Hệ thống chỉ nhập các chỉ số chấm điểm <strong>SL% (Số lượng), CL% (Chất lượng), TĐ% (Tiến độ)</strong> theo đúng thẩm quyền của tài khoản đang đăng nhập (
                  <strong>
                    {canSelfScore(activeStaff, selectedQuarter) && canEvaluateStaff(activeStaff, selectedQuarter)
                      ? 'Tự chấm & Người đánh giá'
                      : canSelfScore(activeStaff, selectedQuarter)
                      ? 'Viên chức tự chấm'
                      : 'Người đánh giá chấm'}
                  </strong>
                  ).
                  <br />
                  2. <strong>Riêng minh chứng bắt buộc phải tải lên / nhập trực tuyến</strong> trực tiếp tại cột Minh chứng trên phần mềm (tuyệt đối không lấy minh chứng từ file Word).
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="border-2 border-dashed border-blue-300 rounded-xl p-4 bg-blue-50/40 flex flex-col justify-between gap-2">
                  <div>
                    <div className="font-extrabold text-blue-950">Cách 1: Tải lên tệp Word BM 03 (.doc, .docx, .html)</div>
                    <p className="text-[11px] text-slate-600 mt-1">
                      Chọn tệp Biểu mẫu 03 đã xuất từ hệ thống và điền điểm trên Microsoft Word.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      ref={bm03FileInputRef}
                      type="file"
                      accept=".doc,.docx,.html,.htm"
                      onChange={handleBM03FileUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => bm03FileInputRef.current?.click()}
                      className="px-3.5 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs flex items-center gap-1.5"
                    >
                      <FolderOpen className="w-3.5 h-3.5" />
                      Chọn tệp BM 03 từ máy tính
                    </button>
                    {bm03ImportFileName && (
                      <span className="text-[11px] font-bold text-emerald-700 truncate max-w-[180px]">
                        {bm03ImportFileName}
                      </span>
                    )}
                  </div>
                </div>

                <div className="border border-slate-300 rounded-xl p-3 bg-slate-50 flex flex-col gap-1.5">
                  <div className="font-extrabold text-slate-800">Cách 2: Copy bảng trong Word & dán trực tiếp</div>
                  <textarea
                    rows={3}
                    value={bm03PasteRaw}
                    onPaste={(e) => {
                      const htmlClip = e.clipboardData?.getData('text/html') || '';
                      const textClip = e.clipboardData?.getData('text/plain') || '';
                      if (htmlClip) {
                        e.preventDefault();
                        handleBM03PasteAnalyze(textClip || '[Đã dán bảng từ Microsoft Word]', htmlClip);
                      }
                    }}
                    onChange={(e) => handleBM03PasteAnalyze(e.target.value)}
                    placeholder="Mở file BM 03 trên Word -> Bôi đen bảng nhiệm vụ -> Bấm Ctrl+C -> Dán (Ctrl+V) vào đây..."
                    className="w-full p-2 rounded-lg border border-slate-300 bg-white text-[11px] font-mono focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-extrabold text-slate-900 uppercase text-xs">
                  Bảng đối chiếu điểm trước khi cập nhật ({bm03ImportPreview.length} đầu việc khớp)
                </h4>
                <div className="overflow-x-auto max-h-64 border border-slate-200 rounded-xl">
                  <table className="w-full text-[11px] border-collapse">
                    <thead className="sticky top-0 bg-slate-900 text-white">
                      <tr>
                        <th className="p-2 text-left">Mã</th>
                        <th className="p-2 text-left">Sản phẩm, công việc</th>
                        <th className="p-2 text-center">Tự chấm (Cũ → Mới)</th>
                        <th className="p-2 text-center">Người ĐG (Cũ → Mới)</th>
                        <th className="p-2 text-left">Trạng thái Minh chứng trực tuyến</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bm03ImportPreview.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="p-6 text-center text-slate-500 font-semibold">
                            Chưa có dữ liệu đối chiếu. Hãy chọn tệp BM 03 (.doc/.docx) hoặc dán bảng từ Word ở phía trên.
                          </td>
                        </tr>
                      ) : (
                        bm03ImportPreview.map((item) => (
                          <tr key={item.taskId} className="border-b border-slate-200">
                            <td className="p-2 font-bold text-blue-900 whitespace-nowrap">{item.code}</td>
                            <td className="p-2 font-semibold text-slate-800">{item.name}</td>
                            <td className="p-2 text-center whitespace-nowrap">
                              <span className="text-slate-400">
                                {item.oldSelf.sl}/{item.oldSelf.cl}/{item.oldSelf.td}
                              </span>
                              {' → '}
                              <span
                                className={`font-extrabold ${
                                  canSelfScore(activeStaff, selectedQuarter)
                                    ? 'text-blue-700'
                                    : 'text-slate-400 line-through'
                                }`}
                              >
                                {item.newSelf.sl}/{item.newSelf.cl}/{item.newSelf.td}
                              </span>
                            </td>
                            <td className="p-2 text-center whitespace-nowrap">
                              <span className="text-slate-400">
                                {item.oldEval.sl}/{item.oldEval.cl}/{item.oldEval.td}
                              </span>
                              {' → '}
                              <span
                                className={`font-extrabold ${
                                  canEvaluateStaff(activeStaff, selectedQuarter)
                                    ? 'text-emerald-700'
                                    : 'text-slate-400 line-through'
                                }`}
                              >
                                {item.newEval.sl}/{item.newEval.cl}/{item.newEval.td}
                              </span>
                            </td>
                            <td className="p-2">
                              {item.hasOnlineEvidence ? (
                                <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                                  Đã có minh chứng trực tuyến (
                                  {item.onlineEvidenceCount > 0 ? `${item.onlineEvidenceCount} tệp` : 'Ghi chú'})
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-bold">
                                  Bắt buộc tải minh chứng trực tuyến
                                </span>
                              )}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowImportBM03Modal(false)}
                className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold"
              >
                Đóng
              </button>
              <button
                type="button"
                disabled={bm03ImportPreview.length === 0}
                onClick={handleConfirmBM03Import}
                className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 text-white text-xs font-extrabold flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                Xác nhận nhập điểm từ BM 03
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL ĐỔI MẬT KHẨU ĐĂNG NHẬP CÁ NHÂN                                 */}
      {/* ==================================================================== */}
      {showPinModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleChangePin}
            className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden"
          >
            <div className="bg-blue-950 text-white px-5 py-3.5 flex items-center justify-between">
              <h3 className="text-xs font-extrabold uppercase flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-amber-300" />
                Đổi mật khẩu đăng nhập — {currentUser.name}
              </h3>
              <button
                type="button"
                onClick={() => setShowPinModal(false)}
                className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Mật khẩu hiện tại (mặc định: 123456)</label>
                <input
                  type="password"
                  value={oldPin}
                  onChange={(e) => setOldPin(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Mật khẩu mới (tối thiểu 4 ký tự)</label>
                <input
                  type="password"
                  value={newPin}
                  onChange={(e) => setNewPin(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Xác nhận mật khẩu mới</label>
                <input
                  type="password"
                  value={confirmPin}
                  onChange={(e) => setConfirmPin(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"
                />
              </div>
            </div>

            <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowPinModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-200 text-slate-800 text-xs font-bold"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-extrabold"
              >
                Lưu mật khẩu mới
              </button>
            </div>
          </form>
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
