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
  ChevronRight,
  Eye,
  CheckSquare,
  Info,
} from 'lucide-react';

// ============================================================================
// 1. CẤU HÌNH HỆ THỐNG & ĐƯỜNG DẪN CLOUD CỐ ĐỊNH CỦA TRƯỜNG THPT NAM TRỰC
// ============================================================================
const DEFAULT_CLOUD_API_URL =
  'https://script.google.com/macros/s/AKfycbxfBqD0ki3X19YJO4lzpy8_oYMtxsYijbyYD0Dl6PwQYeBWMsGX64ZAA6ukKkub1MPV/exec';
const STORAGE_KEY = 'thpt_nam_truc_kpi_2026_2027_v6';
const SESSION_USER_KEY = 'thpt_nam_truc_current_user_id_v6';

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
    hasSupportStaff: true, // Nhân viên thư viện Vũ Thị Minh Nguyệt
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
    hasSupportStaff: true, // Nhân viên thiết bị Bùi Thu Hà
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
    hasSupportStaff: true,
  },
];

// ============================================================================
// 3. DANH SÁCH ĐẦY ĐỦ 84 CBGVNV TRƯỜNG THPT NAM TRỰC (NĂM HỌC 2026 - 2027)
// ============================================================================
const STAFF_DATA = [
  // --- 1. TỔ TOÁN - TIN (13 NGƯỜI) ---
  { id: 1, name: 'Vũ Đức Đoàn', dept: 'TOAN_TIN', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Toán 10A2, 10A5, 11A8, 12A3' },
  { id: 2, name: 'Trần Thanh Tùng', dept: 'TOAN_TIN', role: 'Phó Tổ trưởng CM (Toán)', code: 'VCQL 04/GD-THPT', group: 1, isViceHead: true, isParty: true, homeroom: '', specialTask: 'Phó TTCM Toán - Tin, giảng dạy Toán THPT' },
  { id: 3, name: 'Đỗ Hải Thu', dept: 'TOAN_TIN', role: 'Tổ trưởng CM (Toán)', code: 'VCQL 03/GD-THPT', group: 1, isHead: true, isParty: true, homeroom: '', specialTask: 'Tổ trưởng CM Tổ Toán - Tin, điều hành hoạt động chuyên môn tổ' },
  { id: 4, name: 'Đoàn Thị Hậu', dept: 'TOAN_TIN', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Toán và ôn thi tốt nghiệp THPT' },
  { id: 5, name: 'Tô Thị Huệ', dept: 'TOAN_TIN', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '12A2', specialTask: 'GVCN lớp 12A2, giảng dạy Toán khối 12' },
  { id: 6, name: 'Trần Thị Minh Ngọc', dept: 'TOAN_TIN', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Bồi dưỡng đội tuyển HSG Toán, giảng dạy Toán 11A10, 12A1, 12A3' },
  { id: 7, name: 'Cao Thị Thắm', dept: 'TOAN_TIN', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', specialTask: 'Giảng dạy Toán và hỗ trợ học sinh chưa đạt yêu cầu' },
  { id: 8, name: 'Bùi Thị Thủy', dept: 'TOAN_TIN', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '10A1', specialTask: 'GVCN lớp 10A1, giảng dạy Toán' },
  { id: 9, name: 'Đàm Thuý Vinh', dept: 'TOAN_TIN', role: 'Giáo viên Tin học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '10A10', specialTask: 'GVCN 10A10; Hướng dẫn Dự án STEM cấp Tỉnh QĐ 238/QĐ-THPTNT (Ứng dụng web quản lý nề nếp với AI); Chuyên đề AI' },
  { id: 10, name: 'Hoàng Quốc Việt', dept: 'TOAN_TIN', role: 'Phó Tổ trưởng CM (Tin học)', code: 'VCQL 04/GD-THPT', group: 1, isViceHead: true, isParty: true, homeroom: '', specialTask: 'Phó TTCM, Bồi dưỡng HSG Tin học, phụ trách CNTT & Chuyên đề AI' },
  { id: 11, name: 'Nguyễn Thị Ngọc', dept: 'TOAN_TIN', role: 'Giáo viên Tin học', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', specialTask: 'Phụ trách CLB Tin học, giảng dạy Tin học & Chuyên đề AI' },
  { id: 12, name: 'Đặng Quang Bốn', dept: 'TOAN_TIN', role: 'Giáo viên Tin học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Tin học & triển khai Chuyên đề AI' },
  { id: 13, name: 'Nguyễn Thị Thanh', dept: 'TOAN_TIN', role: 'Giáo viên Tin học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Tin học & triển khai Chuyên đề AI' },

  // --- 2. TỔ NGỮ VĂN (13 NGƯỜI — GỒM PHT NGUYỄN THỊ NHÀN & NV THƯ VIỆN) ---
  { id: 14, name: 'Nguyễn Thị Nhàn', dept: 'NGU_VAN', role: 'Phó Hiệu trưởng (Ngữ văn)', code: 'VCQL 02/GD-THPT', group: 1, isVicePrincipal: true, isParty: true, homeroom: '', specialTask: 'Phó Hiệu trưởng phụ trách Tổ Ngữ văn, Tổ Tiếng Anh, Tổ Văn phòng' },
  { id: 15, name: 'Mai Thu Đông', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Ngữ văn và ôn thi tốt nghiệp THPT' },
  { id: 16, name: 'Trần Thị Xuân Nhiệm', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Phụ trách CLB Văn học, giảng dạy Ngữ văn' },
  { id: 17, name: 'Lê Thị Ánh Tuyết', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '10A7', specialTask: 'GVCN lớp 10A7, giảng dạy Ngữ văn' },
  { id: 18, name: 'Trần Thị Thìn', dept: 'NGU_VAN', role: 'Tổ trưởng CM (Ngữ văn)', code: 'VCQL 03/GD-THPT', group: 1, isHead: true, isParty: true, homeroom: '12A6', specialTask: 'Tổ trưởng CM Ngữ văn, GVCN 12A6; Hướng dẫn Dự án KHKT cấp Tỉnh QĐ 238/QĐ-THPTNT (Lạm dụng chatbot AI)' },
  { id: 19, name: 'Vũ Thị Hoài', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '10A9', specialTask: 'GVCN lớp 10A9, giảng dạy Ngữ văn' },
  { id: 20, name: 'Nguyễn Thị Vân', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '12A11', specialTask: 'GVCN lớp 12A11, Bồi dưỡng đội tuyển HSG Ngữ văn' },
  { id: 21, name: 'Lê Kiêm Huyền', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '11A11', specialTask: 'GVCN lớp 11A11, giảng dạy Ngữ văn' },
  { id: 22, name: 'Lương Thị Phương', dept: 'NGU_VAN', role: 'Phó Tổ trưởng CM (Ngữ văn)', code: 'VCQL 04/GD-THPT', group: 1, isViceHead: true, isParty: true, homeroom: '', specialTask: 'Phó TTCM Ngữ văn, giảng dạy Ngữ văn' },
  { id: 23, name: 'Trần Thị Khánh Linh', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '11A3', specialTask: 'GVCN lớp 11A3, giảng dạy Ngữ văn' },
  { id: 24, name: 'Nguyễn Thị Hoa', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A10', specialTask: 'GVCN lớp 11A10, giảng dạy Ngữ văn' },
  { id: 25, name: 'Vũ Thị Hiền', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '10A11', specialTask: 'GVCN lớp 10A11, giảng dạy Ngữ văn' },
  { id: 26, name: 'Vũ Thị Minh Nguyệt', dept: 'NGU_VAN', role: 'Nhân viên Thư viện', code: 'VCHT07/GD-THPT', group: 3, isParty: true, homeroom: '', specialTask: 'Quản lý Thư viện, phục vụ sách giáo khoa, học liệu số (sinh hoạt tại Tổ Ngữ văn)' },

  // --- 3. TỔ TIẾNG ANH (8 NGƯỜI) ---
  { id: 27, name: 'Trần Thị Hạnh', dept: 'TIENG_ANH', role: 'Tổ trưởng CM (Tiếng Anh)', code: 'VCQL 03/GD-THPT', group: 1, isHead: true, isParty: true, homeroom: '', specialTask: 'Tổ trưởng CM Tiếng Anh, phụ trách Đội tuyển HSG Tiếng Anh' },
  { id: 28, name: 'Trần Thanh Mai', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Bồi dưỡng Đội tuyển IELTS, giảng dạy Tiếng Anh' },
  { id: 29, name: 'Nguyễn Thị Mai Thu', dept: 'TIENG_ANH', role: 'Phó Tổ trưởng CM (Tiếng Anh)', code: 'VCQL 04/GD-THPT', group: 1, isViceHead: true, isParty: true, homeroom: '', specialTask: 'Phó TTCM Tiếng Anh, giảng dạy Tiếng Anh' },
  { id: 30, name: 'Nguyễn Ngọc Hà', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', specialTask: 'Bồi dưỡng Đội tuyển IELTS, dạy HĐTN-HN khối 12' },
  { id: 31, name: 'Vũ Thị Thuý', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Tiếng Anh và ôn thi tốt nghiệp THPT' },
  { id: 32, name: 'Trần Thị Hải Ly', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Tiếng Anh' },
  { id: 33, name: 'Trần Thị Nhung', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '11A6', specialTask: 'GVCN lớp 11A6, giảng dạy Tiếng Anh' },
  { id: 34, name: 'Nguyễn Thị Thư', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', specialTask: 'Giảng dạy Tiếng Anh' },

  // --- 4. TỔ VẬT LÝ - CN (14 NGƯỜI — GỒM HT ĐÀO VĂN DUẨN & NV THIẾT BỊ) ---
  { id: 35, name: 'Đào Văn Duẩn', dept: 'VAT_LY_CN', role: 'Hiệu trưởng (Vật lý)', code: 'VCQL 01/GD-THPT', group: 1, isPrincipal: true, isParty: true, homeroom: '', specialTask: 'Hiệu trưởng Trường THPT Nam Trực, trực tiếp phụ trách Tổ Vật lý - CN (Sở GD&ĐT đánh giá)' },
  { id: 36, name: 'Đoàn Văn Doanh', dept: 'VAT_LY_CN', role: 'Tổ trưởng CM (Vật lý)', code: 'VCQL 03/GD-THPT', group: 1, isHead: true, isParty: true, homeroom: '10A6', specialTask: 'Tổ trưởng CM Vật lý - CN, GVCN 10A6, phụ trách CLB Vật lý' },
  { id: 37, name: 'Vũ Thị Minh Ngọc', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '10A5', specialTask: 'GVCN lớp 10A5, giảng dạy Vật lý' },
  { id: 38, name: 'Trần Thị Ngân', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A9', specialTask: 'GVCN lớp 11A9, giảng dạy Vật lý' },
  { id: 39, name: 'Trần Văn Toan', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '12A1', specialTask: 'GVCN lớp 12A1, Bồi dưỡng đội tuyển HSG Vật lý' },
  { id: 40, name: 'Vũ Hữu Ích', dept: 'VAT_LY_CN', role: 'Phó Tổ trưởng CM (Vật lý)', code: 'VCQL 04/GD-THPT', group: 1, isViceHead: true, isParty: true, homeroom: '', specialTask: 'Phó TTCM Vật lý - CN, giảng dạy Vật lý' },
  { id: 41, name: 'Nguyễn Thị Bích', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A4', specialTask: 'GVCN lớp 11A4, phụ trách CLB khoa học' },
  { id: 42, name: 'Nguyễn Thị Phượng', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', specialTask: 'Giảng dạy Vật lý' },
  { id: 43, name: 'Đoàn Thị Mơ', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Vật lý' },
  { id: 44, name: 'Nguyễn Lệ Thủy', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A1', specialTask: 'GVCN lớp 11A1, giảng dạy Vật lý' },
  { id: 45, name: 'Trần Thị Xuyến', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '12A4', specialTask: 'GVCN lớp 12A4, giảng dạy Vật lý' },
  { id: 46, name: 'Đoàn Văn Ngư', dept: 'VAT_LY_CN', role: 'GV Công nghệ (KTCN)', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Công nghệ công nghiệp' },
  { id: 47, name: 'Đoàn Thị Phương', dept: 'VAT_LY_CN', role: 'GV Công nghệ (KTCN)', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', specialTask: 'Giảng dạy Công nghệ' },
  { id: 48, name: 'Bùi Thu Hà', dept: 'VAT_LY_CN', role: 'Nhân viên Thiết bị, thí nghiệm', code: 'VCHT04/GD-THPT', group: 3, isParty: true, homeroom: '', specialTask: 'Quản lý phòng thí nghiệm, thiết bị dạy học, hỗ trợ KHKT & STEM (sinh hoạt tại Tổ Vật lý - CN)' },

  // --- 5. TỔ HÓA - SINH (13 NGƯỜI — GỒM PHT NGUYỄN VĂN NAM) ---
  { id: 49, name: 'Nguyễn Văn Nam', dept: 'HOA_SINH', role: 'Phó Hiệu trưởng (Hóa học)', code: 'VCQL 02/GD-THPT', group: 1, isVicePrincipal: true, isParty: true, homeroom: '', specialTask: 'Phó Hiệu trưởng phụ trách Tổ Toán - Tin, Tổ Hóa - Sinh, Tổ Sử - Địa - GDKT&PL - TD - QPAN' },
  { id: 50, name: 'Hoàng Văn Đoàn', dept: 'HOA_SINH', role: 'Phó Tổ trưởng CM (Hóa học)', code: 'VCQL 04/GD-THPT', group: 1, isViceHead: true, isParty: true, homeroom: '', specialTask: 'Phó TTCM Hóa - Sinh, giảng dạy Hóa học' },
  { id: 51, name: 'Triệu Thị Hảo', dept: 'HOA_SINH', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A8', specialTask: 'GVCN lớp 11A8, giảng dạy Hóa học' },
  { id: 52, name: 'Trần Văn Ngọc', dept: 'HOA_SINH', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Bồi dưỡng đội tuyển HSG Hóa học, giảng dạy Hóa học' },
  { id: 53, name: 'Vũ Ngọc Ánh', dept: 'HOA_SINH', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', specialTask: 'Giảng dạy Hóa học' },
  { id: 54, name: 'Trương Thị Nga', dept: 'HOA_SINH', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A5', specialTask: 'GVCN lớp 11A5, Hướng dẫn dự án Khởi nghiệp học sinh' },
  { id: 55, name: 'Trần Thị Dừa', dept: 'HOA_SINH', role: 'Tổ trưởng CM (Hóa học)', code: 'VCQL 03/GD-THPT', group: 1, isHead: true, isParty: true, homeroom: '', specialTask: 'Tổ trưởng CM Hóa - Sinh, điều hành hoạt động chuyên môn tổ' },
  { id: 56, name: 'Trần Thị Dung', dept: 'HOA_SINH', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Hóa học' },
  { id: 57, name: 'Trần Văn Chiêm', dept: 'HOA_SINH', role: 'Giáo viên Sinh học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Sinh học' },
  { id: 58, name: 'Trần Thị Tho', dept: 'HOA_SINH', role: 'Giáo viên Sinh học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A2', specialTask: 'GVCN lớp 11A2, Bồi dưỡng đội tuyển HSG Sinh học' },
  { id: 59, name: 'Đặng Thị Huệ', dept: 'HOA_SINH', role: 'Giáo viên Sinh học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '10A4', specialTask: 'GVCN lớp 10A4, giảng dạy Sinh học' },
  { id: 60, name: 'Nguyễn Như Quỳnh', dept: 'HOA_SINH', role: 'Giáo viên Sinh học', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '10A2', specialTask: 'GVCN 10A2, Hướng dẫn nghiên cứu KHKT, Tư vấn tâm lý học đường' },
  { id: 61, name: 'Vũ Thị Nhàn', dept: 'HOA_SINH', role: 'Giáo viên Sinh học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Sinh học' },

  // --- 6. TỔ SỬ - ĐỊA - GDKT&PL - TD - QPAN (17 NGƯỜI) ---
  { id: 62, name: 'Nguyễn Thị Trang', dept: 'SU_DIA_GDCD_TD', role: 'Giáo viên Địa lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Địa lý' },
  { id: 63, name: 'Lưu Thị Nga', dept: 'SU_DIA_GDCD_TD', role: 'Giáo viên Địa lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', specialTask: 'Giảng dạy Địa lý' },
  { id: 64, name: 'Trần Quang Phụng', dept: 'SU_DIA_GDCD_TD', role: 'Phó Tổ trưởng CM (Địa lý)', code: 'VCQL 04/GD-THPT', group: 1, isViceHead: true, isParty: true, homeroom: '12A10', specialTask: 'Phó TTCM, GVCN lớp 12A10, Bồi dưỡng HSG Địa lý' },
  { id: 65, name: 'Đỗ Thị Yến', dept: 'SU_DIA_GDCD_TD', role: 'Giáo viên Lịch sử', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A7', specialTask: 'GVCN lớp 11A7, giảng dạy Lịch sử' },
  { id: 66, name: 'Lê Thị Xuân Thu', dept: 'SU_DIA_GDCD_TD', role: 'Giáo viên Lịch sử', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '10A3', specialTask: 'GVCN lớp 10A3, giảng dạy Lịch sử' },
  { id: 67, name: 'Nguyễn Thị Thu Hương', dept: 'SU_DIA_GDCD_TD', role: 'Tổ trưởng CM (Lịch sử)', code: 'VCQL 03/GD-THPT', group: 1, isHead: true, isParty: true, homeroom: '', specialTask: 'Tổ trưởng CM, Bồi dưỡng HSG Lịch sử, phụ trách CLB' },
  { id: 68, name: 'Lê Thị Mây', dept: 'SU_DIA_GDCD_TD', role: 'Giáo viên Lịch sử', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', specialTask: 'Giảng dạy Lịch sử' },
  { id: 69, name: 'Trần Thị Phương Thảo', dept: 'SU_DIA_GDCD_TD', role: 'Giáo viên Lịch sử', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', specialTask: 'Giảng dạy Lịch sử' },
  { id: 70, name: 'Vũ Thị Hồng Gấm', dept: 'SU_DIA_GDCD_TD', role: 'Giáo viên GDKT&PL', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Giáo dục Kinh tế và Pháp luật' },
  { id: 71, name: 'Phạm Thị Loan', dept: 'SU_DIA_GDCD_TD', role: 'Giáo viên GDKT&PL', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '10A8', specialTask: 'GVCN lớp 10A8, giảng dạy GDKT&PL' },
  { id: 72, name: 'Đỗ Văn Ngợi', dept: 'SU_DIA_GDCD_TD', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Bồi dưỡng đội tuyển HSG TDTT, giảng dạy GDTC' },
  { id: 73, name: 'Đoàn Văn Hiện', dept: 'SU_DIA_GDCD_TD', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Bồi dưỡng đội tuyển HSG TDTT, giảng dạy GDTC' },
  { id: 74, name: 'Mai Thị Thanh', dept: 'SU_DIA_GDCD_TD', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy GDTC - GDQPAN' },
  { id: 75, name: 'Trần Công Đắc', dept: 'SU_DIA_GDCD_TD', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy GDTC - GDQPAN' },
  { id: 76, name: 'Lê Xuân Tiến', dept: 'SU_DIA_GDCD_TD', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy GDTC - GDQPAN' },
  { id: 77, name: 'Trần Thị Thanh Thúy', dept: 'SU_DIA_GDCD_TD', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Phó Bí thư Đoàn trường, phụ trách CLB, giảng dạy GDTC' },
  { id: 78, name: 'Đoàn Thị Hoa', dept: 'SU_DIA_GDCD_TD', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', specialTask: 'Giảng dạy GDTC - GDQPAN' },

  // --- 7. TỔ VĂN PHÒNG (6 NGƯỜI: 3 VIÊN CHỨC + 3 HĐLĐ NĐ 235) ---
  { id: 79, name: 'Lê Thị Thịnh', dept: 'VAN_PHONG', role: 'Tổ trưởng Tổ Văn phòng / Kế toán', code: 'VCQL 03 / VCHT12', group: 1, isHead: true, isParty: true, homeroom: '', specialTask: 'Tổ trưởng Tổ Văn phòng, phụ trách Kế toán, tổng hợp thi đua & đánh giá' },
  { id: 80, name: 'Vũ Thị Phượng', dept: 'VAN_PHONG', role: 'Y tế trường học', code: 'VCHT06/GD-THPT', group: 3, isParty: true, homeroom: '', specialTask: 'Chăm sóc sức khỏe ban đầu, phòng chống dịch bệnh, BHYT học sinh' },
  { id: 81, name: 'Nguyễn Thị Mai', dept: 'VAN_PHONG', role: 'Văn thư', code: 'VCHT14/GD-THPT', group: 3, isParty: true, homeroom: '', specialTask: 'Quản lý văn bản đi/đến, con dấu, ký số, lưu trữ hồ sơ' },
  { id: 82, name: 'Trần Văn Năm', dept: 'VAN_PHONG', role: 'Bảo vệ (Hợp đồng NĐ 235)', code: 'HĐLĐ NĐ 235', group: 'HD', isParty: false, homeroom: '', specialTask: 'Trực bảo vệ an ninh trật tự, an toàn tài sản nhà trường' },
  { id: 83, name: 'Lê Anh Vũ', dept: 'VAN_PHONG', role: 'Bảo vệ (Hợp đồng NĐ 235)', code: 'HĐLĐ NĐ 235', group: 'HD', isParty: false, homeroom: '', specialTask: 'Trực bảo vệ cổng trường, điều tiết nề nếp ra vào' },
  { id: 84, name: 'Đặng Tất Thắng', dept: 'VAN_PHONG', role: 'Phục vụ (Hợp đồng NĐ 235)', code: 'HĐLĐ NĐ 235', group: 'HD', isParty: false, homeroom: '', specialTask: 'Vệ sinh cảnh quan, phục vụ hội họp và cơ sở vật chất' },
];

const ADMIN_ACCOUNT = {
  id: 0,
  name: 'Quản trị hệ thống (Admin)',
  dept: 'ADMIN',
  role: 'Quản trị kỹ thuật toàn hệ thống',
  code: 'SYS-ADMIN',
  group: 'ADMIN',
  isAdmin: true,
  isParty: false,
  homeroom: '',
  specialTask: 'Quản trị hệ thống, cấu hình Cloud, nhật ký người dùng, đặt lại mật khẩu',
};

const LOGIN_ACCOUNTS = [ADMIN_ACCOUNT, ...STAFF_DATA];

// ============================================================================
// 4. DANH MỤC TIÊU CHÍ CHUNG (BIỂU MẪU 07 - 30 ĐIỂM) & TIÊU CHÍ TỔ (TC-06)
// ============================================================================
const GENERAL_CRITERIA_ITEMS = [
  // Nhóm 1 (10đ)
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
  // Nhóm 2 (10đ)
  { id: '2a', group: 2, label: '2.a. Năng lực chuyên môn, nghiệp vụ theo yêu cầu của vị trí việc làm, chuẩn nghề nghiệp', max: 3 },
  { id: '2b', group: 2, label: '2.b. Khả năng đáp ứng nhiệm vụ thường xuyên và đột xuất', max: 2 },
  { id: '2c', group: 2, label: '2.c. Tinh thần trách nhiệm trong thực hiện nhiệm vụ', max: 3 },
  { id: '2d', group: 2, label: '2.d. Thái độ phục vụ học sinh, cha mẹ học sinh, người học và khả năng phối hợp với đồng nghiệp', max: 2 },
  // Nhóm 3 (10đ)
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
// 5. KHỞI TẠO DANH MỤC CÔNG VIỆC THEO VỊ TRÍ VIỆC LÀM (TỔNG = 70 ĐIỂM / QUÝ)
//    MẶC ĐỊNH TẤT CẢ CÁC CHỈ SỐ CHẤM = 0% ĐỂ TRÁNH BỎ SÓT TỰ ĐÁNH GIÁ
// ============================================================================
const buildDefaultTasksForStaff = (staff) => {
  const mk = (id, axis, code, name, qtyReq, qualReq, deadline, evidenceHint, assignedPoints) => ({
    id,
    axis,
    code,
    name,
    qtyReq,
    qualReq,
    deadline,
    evidenceHint,
    assignedPoints,
    selfSL: 0,
    selfCL: 0,
    selfTD: 0,
    evalSL: 0,
    evalCL: 0,
    evalTD: 0,
    evidenceNote: '',
    evidenceFiles: [],
    evalNote: '',
  });

  // 1. Hiệu trưởng
  if (staff.isPrincipal) {
    return [
      mk('t1', 'T1', 'QL1.01', 'Chỉ đạo xây dựng và tổ chức thực hiện Kế hoạch giáo dục nhà trường, quy chế dân chủ và quy chế chuyên môn', '100% kế hoạch quý', 'Đúng chủ trương, quy định của Ngành và Sở GD&ĐT', 'Cuối quý', 'Kế hoạch năm học, Nghị quyết hội đồng, Văn bản chỉ đạo', 15),
      mk('t2', 'T1', 'QL1.02', 'Quản lý tổ chức bộ máy, phân công chuyên môn, theo dõi đánh giá Phó Hiệu trưởng và Tổ trưởng', 'Đủ 07 tổ & 02 PHT', 'Công khai, công bằng, đúng quy trình Quy chế', 'Theo lịch quý', 'Quyết định phân công, Phiếu giao & duyệt KPI quý', 10),
      mk('t3', 'T2', 'QL2.01', 'Chỉ đạo công tác kiểm tra, đánh giá chất lượng giáo dục, khảo sát và ôn thi tốt nghiệp THPT', '100% kỳ kiểm tra', 'Khách quan, thực chất, nâng cao chất lượng mũi nhọn & đại trà', 'Theo lịch thi', 'Kế hoạch khảo sát, báo cáo phân tích phổ điểm', 10),
      mk('t4', 'T3', 'QL3.01', 'Quản lý tài chính, tài sản công, cơ sở vật chất và công tác xã hội hóa giáo dục', '100% dự toán quý', 'Công khai, minh bạch, đúng luật ngân sách', 'Cuối quý', 'Báo cáo tài chính, chứng từ thu chi công khai', 10),
      mk('t5', 'T4', 'QL4.01', 'Chỉ đạo bồi dưỡng đội ngũ nhà giáo, phát triển chuyên môn và xây dựng văn hóa học đường', '100% kế hoạch', 'Nâng cao năng lực sư phạm và đoàn kết nội bộ', 'Cuối quý', 'Kế hoạch bồi dưỡng, biên bản sinh hoạt hội đồng', 10),
      mk('t6', 'T5', 'QL5.01', 'Chỉ đạo chuyển đổi số, quản trị trường học trên nền tảng số và nghiên cứu khoa học', '100% hệ thống số', 'Vận hành thông suốt CSDL ngành, học bạ số, đánh giá số', 'Cuối quý', 'Dữ liệu trên hệ thống quản lý và CSDL ngành', 8),
      mk('t7', 'T6', 'QL6.01', 'Thực hiện chế độ báo cáo, tiếp công dân, giải quyết kiến nghị và phối hợp cấp ủy, đoàn thể', '100% văn bản', 'Đúng thời hạn, không để tồn đọng đơn thư', 'Theo quy định', 'Sổ tiếp công dân, báo cáo gửi Sở GD&ĐT', 7),
    ];
  }

  // 2. Phó Hiệu trưởng
  if (staff.isVicePrincipal) {
    return [
      mk('t1', 'T1', 'QL1.01', `Chỉ đạo, điều hành hoạt động chuyên môn và kế hoạch giáo dục các tổ phụ trách (${staff.specialTask})`, '100% kế hoạch quý', 'Đúng tiến độ chương trình, quy chế chuyên môn', 'Cuối quý', 'Kế hoạch chuyên môn quý, sổ theo dõi điều hành', 15),
      mk('t2', 'T1', 'QL1.02', 'Thẩm định, theo dõi và đánh giá Tổ trưởng các tổ thuộc phạm vi được phân công phụ trách', '100% tổ phụ trách', 'Khách quan, đúng thẩm quyền Khoản 2 Điều 6', 'Theo lịch quý', 'Phiếu thẩm định BM 02, BM 03, Mẫu TC-02/TC-06', 10),
      mk('t3', 'T2', 'QL2.01', 'Chỉ đạo xây dựng đề kiểm tra, tổ chức coi chấm thi, khảo sát chất lượng và rà soát hồ sơ chuyên môn', '100% kỳ kiểm tra', 'Đúng ma trận, đặc tả của Bộ GD&ĐT', 'Theo lịch kiểm tra', 'Đề kiểm tra, biên bản thẩm định, báo cáo chất lượng', 10),
      mk('t4', 'T3', 'QL3.01', 'Chỉ đạo bồi dưỡng HSG, phụ đạo học sinh chưa đạt và hoạt động giáo dục ngoài giờ lên lớp', '100% đội tuyển/lớp', 'Nâng cao tỷ lệ đạt giải và chất lượng đại trà', 'Cuối quý', 'Kế hoạch bồi dưỡng HSG, danh sách phụ đạo', 10),
      mk('t5', 'T4', 'QL4.01', 'Kiểm tra xác suất hồ sơ, minh chứng của các tổ, viên chức thuộc lĩnh vực phụ trách (ít nhất 01 lần/quý)', '≥ 01 lần/quý/tổ', 'Phát hiện và chấn chỉnh kịp thời sai sót', 'Cuối quý', 'Biên bản kiểm tra xác suất (Khoản 3 Điều 35)', 10),
      mk('t6', 'T5', 'QL5.01', 'Thúc đẩy ứng dụng CNTT, AI, học liệu số và đổi mới phương pháp dạy học trong các tổ phụ trách', '100% tổ phụ trách', 'Có sản phẩm số và chuyên đề đổi mới áp dụng thực tế', 'Cuối quý', 'Báo cáo chuyên đề, dữ liệu sổ điểm/học bạ số', 8),
      mk('t7', 'T6', 'QL6.01', 'Tổng hợp báo cáo sơ kết, tổng kết lĩnh vực phụ trách và thực hiện nhiệm vụ Hiệu trưởng phân công', '100% báo cáo', 'Số liệu chính xác, nộp đúng hạn', 'Theo quy định', 'Báo cáo giao ban, báo cáo chuyên đề gửi BGH', 7),
    ];
  }

  // 3. Tổ trưởng / Phó Tổ trưởng chuyên môn
  if ((staff.isHead || staff.isViceHead) && staff.dept !== 'VAN_PHONG') {
    const isHead = Boolean(staff.isHead);
    return [
      mk('t1', 'T1', isHead ? 'TC1.01' : 'BP1.01', `${isHead ? 'Quản lý, điều hành hoạt động của Tổ chuyên môn' : 'Phối hợp điều hành công tác chuyên môn Tổ'} và giảng dạy bộ môn theo phân công`, '100% tiết dạy & kế hoạch tổ', 'Đúng phân phối chương trình, quy chế chuyên môn', 'Hằng tuần/quý', 'Kế hoạch giáo dục tổ, sổ đầu bài, lịch báo giảng', 16),
      mk('t2', 'T1', isHead ? 'TC1.02' : 'BP1.02', staff.homeroom ? `Công tác chủ nhiệm lớp ${staff.homeroom} và nhiệm vụ trọng tâm (${staff.specialTask})` : `Thực hiện nhiệm vụ trọng tâm được phân công (${staff.specialTask})`, '100% nhiệm vụ giao', 'Duy trì nền nếp, sĩ số, chất lượng giáo dục', 'Hằng tuần/quý', staff.homeroom ? `Sổ chủ nhiệm lớp ${staff.homeroom}, minh chứng nhiệm vụ` : 'Hồ sơ chuyên môn, minh chứng nhiệm vụ được giao', 9),
      mk('t3', 'T2', 'TC2.01', 'Xây dựng ma trận, đề kiểm tra; kiểm tra hồ sơ giáo án, sổ điểm điện tử và giao/chấm điểm KPI quý', '100% hồ sơ & kỳ KT', 'Đúng quy định chuyên môn, khách quan, minh bạch', 'Theo lịch quý', 'Đề kiểm tra, biên bản kiểm tra hồ sơ, BM 02 & BM 03', 10),
      mk('t4', 'T3', 'TC3.01', `Tổ chức phụ đạo học sinh chưa đạt, ôn thi lớp 12 và nhiệm vụ mũi nhọn (${staff.specialTask})`, '100% kế hoạch tổ', 'Nâng cao chất lượng đại trà và mũi nhọn', 'Cuối quý', 'Kế hoạch ôn tập, sổ theo dõi bồi dưỡng/phụ đạo', 10),
      mk('t5', 'T4', 'TC4.01', 'Tổ chức sinh hoạt chuyên môn nghiên cứu bài học (ít nhất 01 lần/02 tuần) và bồi dưỡng đồng nghiệp', '≥ 02 buổi/tháng', 'Biên bản ghi rõ giải pháp nâng cao chất lượng bài học', 'Định kỳ 2 tuần', 'Sổ nghị quyết/biên bản SHCM tổ, phiếu dự giờ', 10),
      mk('t6', 'T5', 'TC5.01', 'Triển khai ứng dụng CNTT, AI, học liệu số và sáng kiến cải tiến trong tổ chuyên môn', '100% thành viên áp dụng', 'Hiệu quả, tiết kiệm thời gian, nâng cao hứng thú học tập', 'Cuối quý', 'Kho học liệu số của tổ, sản phẩm CNTT/AI', 8),
      mk('t7', 'T6', 'TC6.01', 'Cập nhật Mẫu TC-03, TC-04 hằng tháng; báo cáo số liệu chuyên môn và thực hiện công tác chung của Trường', '100% báo cáo', 'Chính xác, đúng thời hạn quy định', 'Cuối tháng/quý', 'Mẫu TC-03, TC-04 và báo cáo gửi BGH', 7),
    ];
  }

  // 4. Tổ trưởng Tổ Văn phòng
  if (staff.dept === 'VAN_PHONG' && staff.isHead) {
    return [
      mk('t1', 'T1', 'TC1.01', 'Quản lý, điều hành hoạt động Tổ Văn phòng và trực tiếp thực hiện nghiệp vụ Kế toán trường học', '100% chứng từ, sổ sách', 'Đúng Luật Kế toán, Luật Ngân sách, công khai minh bạch', 'Hằng tháng/quý', 'Kế hoạch Tổ VP, sổ sách kế toán, báo cáo tài chính', 16),
      mk('t2', 'T1', 'TC1.02', 'Tham mưu dự toán, thanh quyết toán, chi trả chế độ lương, phụ cấp và thu nhập cho CBGVNV', '100% kỳ chi trả', 'Chính xác, kịp thời, đúng chế độ chính sách', 'Hằng tháng', 'Bảng lương, chứng từ kho bạc, hồ sơ quyết toán', 9),
      mk('t3', 'T2', 'TC2.01', 'Lập kế hoạch hoạt động Tổ Văn phòng; giao nhiệm vụ (BM 02) và theo dõi chấm điểm viên chức, HĐLĐ trong tổ', '100% thành viên tổ', 'Đúng quy trình Quy chế, hồ sơ đầy đủ', 'Theo lịch quý', 'Kế hoạch Tổ VP, BM 02 & BM 03 các thành viên', 10),
      mk('t4', 'T3', 'TC3.01', 'Phối hợp bảo đảm cơ sở vật chất, trang thiết bị, y tế, an ninh phục vụ dạy học và các kỳ thi', '100% hoạt động trường', 'Chu đáo, an toàn, không để xảy ra sự cố', 'Thường xuyên', 'Biên bản bàn giao CSVC, hồ sơ phục vụ kỳ thi', 10),
      mk('t5', 'T4', 'TC4.01', 'Tổ chức sinh hoạt Tổ Văn phòng (ít nhất 01 lần/tháng) và bồi dưỡng nghiệp vụ hành chính, tài chính', '≥ 01 lần/tháng', 'Nâng cao chất lượng phục vụ và kỷ luật hành chính', 'Hằng tháng', 'Biên bản sinh hoạt Tổ VP, chứng nhận bồi dưỡng', 10),
      mk('t6', 'T5', 'TC5.01', 'Ứng dụng phần mềm kế toán MISA, dịch vụ công trực tuyến Kho bạc và số hóa hồ sơ tổ chức', '100% giao dịch điện tử', 'Nhanh gọn, chính xác, bảo mật dữ liệu', 'Thường xuyên', 'Dữ liệu phần mềm kế toán, cổng DVC Kho bạc', 8),
      mk('t7', 'T6', 'TC6.01', 'Tổng hợp kết quả đánh giá 07 Tổ (Mẫu TC-05) và 84 CBGVNV (BM 04, BM 06); cập nhật CSDL ngành', '100% biểu mẫu', 'Đúng thời hạn Phụ lục 4, số liệu khớp 100%', 'Cuối quý/năm', 'Mẫu TC-05, BM 04, BM 06, báo cáo Sở GD&ĐT', 7),
    ];
  }

  // 5. Viên chức hỗ trợ & Nhân viên (Thư viện, Thiết bị TN, Y tế, Văn thư)
  if (staff.group === 3) {
    const prefix = staff.code.includes('VCHT07')
      ? 'TV'
      : staff.code.includes('VCHT04')
      ? 'TBT'
      : staff.code.includes('VCHT06')
      ? 'YT'
      : 'VT';
    return [
      mk('t1', 'T1', `${prefix}1.01`, `Thực hiện nhiệm vụ chuyên môn chính theo vị trí việc làm (${staff.role}: ${staff.specialTask})`, '100% kế hoạch quý', 'Đúng quy trình nghiệp vụ, phục vụ kịp thời GV & HS', 'Hằng ngày/quý', 'Sổ nghiệp vụ, nhật ký công việc chuyên môn', 16),
      mk('t2', 'T1', `${prefix}1.02`, 'Quản lý, bảo quản, kiểm kê tài sản, hồ sơ, trang thiết bị thuộc phạm vi phụ trách', '100% danh mục quản lý', 'An toàn, ngăn nắp, không để thất thoát hư hỏng', 'Cuối quý', 'Sổ kiểm kê tài sản/sách/thuốc/văn bản', 9),
      mk('t3', 'T2', `${prefix}2.01`, 'Xây dựng kế hoạch hoạt động quý, cập nhật đầy đủ sổ sách, hồ sơ theo dõi theo quy định', '100% hồ sơ quý', 'Đầy đủ, khoa học, tra cứu nhanh chóng', 'Đầu & cuối quý', 'Kế hoạch quý, hệ thống sổ sách theo dõi', 10),
      mk('t4', 'T3', `${prefix}3.01`, 'Phối hợp với các tổ chuyên môn phục vụ hoạt động giáo dục, thí nghiệm, cuộc thi KHKT/STEM, kỳ thi', '100% lượt đăng ký', 'Chuẩn bị đầy đủ, chính xác, đúng thời gian', 'Theo lịch trường', 'Sổ đăng ký phục vụ, xác nhận phối hợp của tổ CM', 10),
      mk('t5', 'T4', `${prefix}4.01`, 'Tham gia sinh hoạt tổ đầy đủ và bồi dưỡng nâng cao nghiệp vụ chuyên môn', '100% buổi sinh hoạt', 'Nắm vững quy định mới của ngành giáo dục', 'Định kỳ', 'Biên bản họp tổ, tài liệu bồi dưỡng nghiệp vụ', 10),
      mk('t6', 'T5', `${prefix}5.01`, 'Ứng dụng CNTT, phần mềm quản lý thư viện/thiết bị/văn bản điện tử/CSDL ngành và cải tiến quy trình', '100% dữ liệu cập nhật', 'Đồng bộ dữ liệu số, giảm thủ tục giấy tờ', 'Thường xuyên', 'Dữ liệu trên phần mềm quản lý chuyên ngành', 8),
      mk('t7', 'T6', `${prefix}6.01`, 'Thực hiện báo cáo thống kê định kỳ, đột xuất và nhiệm vụ chung của nhà trường', '100% báo cáo', 'Chính xác, nộp đúng thời hạn', 'Cuối quý', 'Báo cáo thống kê gửi Tổ trưởng và BGH', 7),
    ];
  }

  // 6. Người lao động hợp đồng NĐ 235 (Bảo vệ, Phục vụ)
  if (staff.group === 'HD') {
    return [
      mk('t1', 'T1', 'HD1.01', `Thực hiện nhiệm vụ trọng tâm theo hợp đồng lao động (${staff.role}: ${staff.specialTask})`, '100% ca trực/nhiệm vụ', 'Bảo đảm an toàn, sạch đẹp, đúng nội quy Trường', 'Hằng ngày', 'Sổ trực bảo vệ / Lịch phân công phục vụ', 18),
      mk('t2', 'T1', 'HD1.02', 'Kiểm tra, bảo vệ cơ sở vật chất, phòng học, hệ thống điện nước và phòng chống cháy nổ', '100% ca trực', 'Phát hiện và xử lý kịp thời sự cố, không để mất mát', 'Hằng ngày', 'Sổ bàn giao ca trực, biên bản kiểm tra CSVC', 7),
      mk('t3', 'T2', 'HD2.01', 'Ghi chép sổ trực, sổ theo dõi khách ra vào và bàn giao ca trực đầy đủ, rõ ràng', '100% ngày làm việc', 'Trung thực, rõ ràng, đúng biểu mẫu', 'Hằng ngày', 'Sổ trực cổng, sổ theo dõi khách', 10),
      mk('t4', 'T3', 'HD3.01', 'Phối hợp giữ gìn nền nếp học sinh ra vào cổng trường, phục vụ hội nghị, lễ kỷ niệm và các kỳ thi', '100% sự kiện/kỳ thi', 'Nhiệt tình, trách nhiệm, đúng giờ', 'Theo lịch trường', 'Xác nhận của Tổ trưởng Văn phòng & Đoàn trường', 10),
      mk('t5', 'T4', 'HD4.01', 'Tham gia họp Tổ Văn phòng, tập huấn PCCC, an ninh trường học và chấp hành kỷ luật lao động', '100% buổi họp', 'Chấp hành nghiêm giờ giấc và quy tắc ứng xử', 'Hằng tháng', 'Biên bản họp Tổ VP, sổ theo dõi ngày công', 10),
      mk('t6', 'T5', 'HD5.01', 'Đề xuất cải tiến công tác bảo quản tài sản, tiết kiệm điện nước, vệ sinh môi trường xanh - sạch - đẹp', '≥ 01 đề xuất/quý', 'Thiết thực, tiết kiệm cho nhà trường', 'Cuối quý', 'Ghi nhận tại biên bản sinh hoạt Tổ Văn phòng', 8),
      mk('t7', 'T6', 'HD6.01', 'Báo cáo kịp thời các tình huống phát sinh cho Tổ trưởng Tổ Văn phòng và Ban Giám hiệu', '100% sự việc', 'Kịp thời, chính xác', 'Thường xuyên', 'Báo cáo nhanh/sổ ghi nhận sự việc', 7),
    ];
  }

  // 7. Giáo viên bộ môn (Nhóm 2 — có GVCN hoặc không GVCN, có bồi dưỡng HSG/KHKT/STEM/CLB)
  const hasHomeroom = Boolean(staff.homeroom);
  return [
    mk(
      't1',
      'T1',
      'GV1.01',
      `Giảng dạy bộ môn theo phân công chuyên môn (${staff.role}) bảo đảm đủ số tiết và chất lượng dạy học`,
      '100% tiết theo TKB',
      'Đúng phân phối chương trình, chuẩn kiến thức kỹ năng, đổi mới phương pháp',
      'Hằng tuần/quý',
      'Sổ đầu bài điện tử, lịch báo giảng, kết quả kiểm tra',
      hasHomeroom ? 17 : 25
    ),
    ...(hasHomeroom
      ? [
          mk(
            't2',
            'T1',
            'GVCN1.02',
            `Công tác Giáo viên chủ nhiệm lớp ${staff.homeroom}: quản lý nề nếp, rèn luyện đạo đức và phối hợp cha mẹ học sinh`,
            `Lớp ${staff.homeroom} (100% tuần học)`,
            'Duy trì sĩ số, giảm vi phạm nội quy, phối hợp chặt chẽ PHHS & Đoàn trường',
            'Hằng tuần/quý',
            `Sổ chủ nhiệm lớp ${staff.homeroom}, biên bản họp PHHS`,
            8
          ),
        ]
      : []),
    mk(
      't3',
      'T2',
      'GV2.01',
      'Xây dựng kế hoạch bài dạy (giáo án), ra đề, chấm bài và cập nhật điểm lên sổ điểm điện tử vnEdu đúng hạn',
      '100% bài dạy & cột điểm',
      'Đúng cấu trúc, ma trận đặc tả, chấm trả bài đúng quy chế',
      'Theo lịch chuyên môn',
      'Giáo án điện tử, đề kiểm tra, sổ điểm điện tử vnEdu',
      10
    ),
    mk(
      't4',
      'T3',
      'GV3.01',
      `Thực hiện nhiệm vụ nâng cao chất lượng & kiêm nhiệm được giao (${staff.specialTask})`,
      '100% kế hoạch được giao',
      'Có sản phẩm, hồ sơ theo dõi tiến bộ của học sinh / đội tuyển / dự án',
      'Cuối quý',
      'Kế hoạch bồi dưỡng/phụ đạo/dự án, danh sách học sinh, kết quả khảo sát',
      10
    ),
    mk(
      't5',
      'T4',
      'GV4.01',
      'Tham gia sinh hoạt chuyên môn tổ/nhóm (ít nhất 01 lần/02 tuần), dự giờ thao giảng và bồi dưỡng thường xuyên',
      '≥ 02 buổi/tháng & đủ tiết dự giờ',
      'Đóng góp ý kiến chuyên môn thiết thực, hoàn thành mô-đun BDTX',
      'Định kỳ 2 tuần',
      'Biên bản sinh hoạt tổ/nhóm chuyên môn, phiếu dự giờ',
      10
    ),
    mk(
      't6',
      'T5',
      'GV5.01',
      'Ứng dụng CNTT, trí tuệ nhân tạo (AI), xây dựng học liệu số và đổi mới phương pháp dạy học, kiểm tra đánh giá',
      '≥ 02 học liệu/sản phẩm số',
      'Hiệu quả, phù hợp đặc thù bộ môn, chia sẻ trong tổ chuyên môn',
      'Cuối quý',
      'Bài giảng điện tử, học liệu số, sản phẩm ứng dụng CNTT/AI',
      8
    ),
    mk(
      't7',
      'T6',
      'GV6.01',
      'Chấp hành kỷ luật lao động, trực tuần, coi chấm thi và thực hiện các nhiệm vụ chung của Trường',
      '100% lịch phân công',
      'Đúng giờ, nghiêm túc, đúng quy chế thi và nội quy cơ quan',
      'Theo lịch trường',
      'Bảng theo dõi ngày công, phân công coi/chấm thi',
      7
    ),
  ];
};

// ============================================================================
// 6. KHỞI TẠO DỮ LIỆU GỐC & HÀM CHUẨN HÓA DỮ LIỆU (CHỐNG LỖI TRẮNG TRANG)
// ============================================================================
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

// Hàm chuẩn hóa bắt buộc mọi dữ liệu từ localStorage hoặc Google Sheets Cloud
// Đảm bảo auditLogs luôn là mảng, staffRecords có đủ 84 hồ sơ và đầy đủ cấu trúc approvals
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

// Đối chiếu bảng BM 03 với danh sách nhiệm vụ quý (TUYỆT ĐỐI KHÔNG NHẬP MINH CHỨNG TỪ FILE)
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
  const [loginSelectedId, setLoginSelectedId] = useState(35); // Mặc định chọn Hiệu trưởng Đào Văn Duẩn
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
  const [selectedStaffId, setSelectedStaffId] = useState(1);
  const [selectedTargetDeptId, setSelectedTargetDeptId] = useState('TOAN_TIN');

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

  // Lưu tự động vào localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (_) {}
  }, [data]);

  // Tự động điền 123456 khi đổi tài khoản trên màn hình đăng nhập nếu chưa đổi mật khẩu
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

  // Xác định tài khoản đang đăng nhập & vai trò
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

  // Tính tổng hợp điểm năm và xếp loại 3 nhóm tương đồng + HĐLĐ (Điều 25, Điều 26)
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

      // Kiểm tra 4 điều kiện cứng mức HTXS theo Khoản 1 Điều 25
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

    // Áp dụng trần 20% ([N / 6]) hoặc 25% ([N / 5]) cho 3 nhóm tương đồng (không tính Hiệu trưởng & HĐLĐ)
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

  // Tính tổng hợp đánh giá 07 Tổ (Mẫu TC-05 & TC-06)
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

  // Lọc Nhật ký người dùng chi tiết đến từng giây (Admin — đủ 85 tài khoản)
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

  // Phân quyền chấm điểm cá nhân:
  // - Hiệu trưởng trực tiếp đánh giá 07 Tổ trưởng & 02 Phó Hiệu trưởng
  // - Phó Hiệu trưởng trực tiếp đánh giá Tổ trưởng của các tổ thuộc phạm vi phụ trách
  // - Tổ trưởng trực tiếp đánh giá Tổ phó, Giáo viên, Nhân viên, HĐLĐ trong tổ (KHÔNG đánh giá HT/PHT)
  // - Đối với GV/NV thường: HT và PHT KHÔNG chấm riêng rẽ từng người mà chấm thẩm định chung cả tổ tại Phân hệ 4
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

  // Quyền thẩm định tổ (PHT phụ trách tổ hoặc HT đối với Tổ Vật lý - CN)
  const canPhtReviewDept = (deptId) => {
    if (!currentUser) return false;
    if (isAdmin || isPrincipal) return true;
    const dept = DEPARTMENTS.find((d) => d.id === deptId);
    return isVicePrincipal && dept?.phtId === currentUser.id;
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
    } else if (acc.isHead) {
      setSelectedDeptId(acc.dept);
      setSelectedStaffId(acc.id);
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

  // Quản lý Minh chứng trực tuyến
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

  // Ký xác nhận quy trình phê duyệt 4 giai đoạn (KPI Quý)
  const handleToggleQuarterApproval = (stepKey) => {
    const st = activeStaff;
    const currentApp = data.staffRecords[st.id]?.quarterApprovals?.[selectedQuarter] || {};
    const existing = currentApp[stepKey];

    // Kiểm tra thẩm quyền từng bước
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
  // NHẬP DỮ LIỆU NGƯỢC TỪ FILE BM 03 (.DOC / .DOCX / BẢNG WORD) — MINH CHỨNG TRỰC TUYẾN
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
  // ĐỒNG BỘ GOOGLE SHEETS CLOUD & CÔNG CỤ ADMIN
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

  // Xuất biểu mẫu Word (.doc) chuẩn hành chính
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
  // GIAO DIỆN MÀN HÌNH ĐĂNG NHẬP (TỰ ĐỘNG ĐIỀN 123456 NẾU CHƯA ĐỔI MẬT KHẨU)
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
                <div className="mt-1.5 text-[11px] text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5">
                  <strong>Nhiệm vụ:</strong> {chosenAccount.specialTask}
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

  // Danh sách lọc ở Phân hệ 6 (Quản trị & Hồ sơ)
  const mgmtFilteredStaff = visibleStaffList.filter((st) => {
    if (mgmtDeptFilter !== 'ALL' && st.dept !== mgmtDeptFilter) return false;
    if (partyFilter === 'PARTY' && !st.isParty) return false;
    if (partyFilter === 'NON_PARTY' && st.isParty) return false;
    if (searchStaffText.trim()) {
      const kw = searchStaffText.toLowerCase();
      const hay = `${st.name} ${st.role} ${st.specialTask} ${st.homeroom}`.toLowerCase();
      if (!hay.includes(kw)) return false;
    }
    return true;
  });

  // ============================================================================
  // GIAO DIỆN CHÍNH SAU KHI ĐĂNG NHẬP
  // ============================================================================
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 pb-12">
      {/* Thông báo Toast nổi */}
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

        {/* Thanh điều hướng 7 phân hệ */}
        <nav className="bg-blue-900/90 border-t border-blue-800 overflow-x-auto">
          <div className="max-w-[1440px] mx-auto px-4 flex items-center gap-1.5 py-2 whitespace-nowrap">
            {[
              { id: 'overview', label: '1. Tổng quan & Quy chế', icon: ShieldCheck },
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

      {/* Nội dung chính */}
      <div className="max-w-[1440px] mx-auto px-4 pt-5 space-y-5">
        {/* ==================================================================== */}
        {/* PHÂN HỆ 1: TỔNG QUAN & QUY CHẾ ĐÁNH GIÁ                              */}
        {/* ==================================================================== */}
        {activeTab === 'overview' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <div className="text-[11px] font-bold text-slate-500 uppercase">Tổng nhân sự Trường</div>
                <div className="text-2xl font-extrabold text-blue-950 mt-1">84 CBGVNV</div>
                <div className="text-[11px] text-slate-600 mt-1">01 HT, 02 PHT, 75 GV, 03 VC hỗ trợ, 03 HĐLĐ</div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <div className="text-[11px] font-bold text-slate-500 uppercase">Cơ cấu Tổ & Lớp học</div>
                <div className="text-2xl font-extrabold text-emerald-700 mt-1">07 Tổ • 33 Lớp</div>
                <div className="text-[11px] text-slate-600 mt-1">06 Tổ CM + 01 Tổ Văn phòng (10A1–12A11)</div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <div className="text-[11px] font-bold text-slate-500 uppercase">Thang điểm đánh giá</div>
                <div className="text-2xl font-extrabold text-amber-600 mt-1">30A + 70B = 100đ</div>
                <div className="text-[11px] text-slate-600 mt-1">KPI = SL×20% + CL×65% + TĐ×15%</div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <div className="text-[11px] font-bold text-slate-500 uppercase">Trần HTXS (Điều 26)</div>
                <div className="text-2xl font-extrabold text-indigo-700 mt-1">
                  {data.schoolHTXS ? 'Tối đa 25% [N÷5]' : 'Tối đa 20% [N÷6]'}
                </div>
                <div className="text-[11px] text-slate-600 mt-1">Chia theo 3 nhóm tương đồng + tổng hợp riêng HĐLĐ</div>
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
                    • <strong>Phó Hiệu trưởng Nguyễn Thị Nhàn (sinh hoạt Tổ Ngữ văn):</strong> Phụ trách <strong>03 Tổ (Ngữ văn, Tiếng Anh, Văn phòng)</strong> — trực tiếp đánh giá 03 Tổ trưởng phụ trách và thẩm định kết quả cả tổ.
                  </li>
                  <li>
                    • <strong>Phó Hiệu trưởng Nguyễn Văn Nam (sinh hoạt Tổ Hóa - Sinh):</strong> Phụ trách <strong>03 Tổ (Toán - Tin, Hóa - Sinh, Sử - Địa - GDKT&PL - TD - QPAN)</strong> — trực tiếp đánh giá 03 Tổ trưởng phụ trách và thẩm định kết quả cả tổ.
                  </li>
                  <li>
                    • <strong>Tổ trưởng chuyên môn & Tổ trưởng Văn phòng:</strong> Trực tiếp giao việc và chấm điểm từng Phó Tổ trưởng, Giáo viên, Nhân viên và HĐLĐ thuộc tổ (không chấm Hiệu trưởng và Phó Hiệu trưởng sinh hoạt tại tổ).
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
          </div>
        )}

        {/* ==================================================================== */}
        {/* PHÂN HỆ 2: KPI QUÝ (BIỂU MẪU 02 & BIỂU MẪU 03)                       */}
        {/* ==================================================================== */}
        {activeTab === 'quarterly' && (
          <div className="space-y-4">
            {/* Thanh chọn Tổ, Nhân sự và Quý đánh giá */}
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

              {/* Thông tin nhiệm vụ & trạng thái phân quyền chấm */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <span className="font-extrabold text-blue-950">{activeStaff.name}</span> •{' '}
                  <span className="text-slate-600">{activeStaff.specialTask}</span>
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
                    onClick={handleExportBM03Word}
                    className="px-3 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Xuất BM 03 (.doc)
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
                    Biểu mẫu 03 — Bảng theo dõi & tính điểm Quý {selectedQuarter}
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

                          {/* Cột Viên chức tự chấm (Rộng rõ 3 chữ số 100) */}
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

                          {/* Cột Người đánh giá chấm (Rộng rõ 3 chữ số 100) */}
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

                          {/* Cột KPI & Điểm đạt */}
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
            {/* Bảng thống kê 3 nhóm tương đồng & giới hạn trần 20% - 25% */}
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
                  { g: 1, name: 'Nhóm 1: Phó Hiệu trưởng, Tổ trưởng, Tổ phó' },
                  { g: 2, name: 'Nhóm 2: Giáo viên không giữ chức vụ quản lý' },
                  { g: 3, name: 'Nhóm 3: Viên chức hỗ trợ, phục vụ (không quản lý)' },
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

            {/* Chấm Tiêu chí chung (Biểu mẫu 07 - 30 điểm) cho hồ sơ đang chọn */}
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

            {/* Bảng chấm chi tiết Mẫu TC-06 của tổ đang chọn */}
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
        {/* PHÂN HỆ 5: XUẤT BIỂU MẪU WORD (.DOC) CHUẨN HÀNH CHÍNH                */}
        {/* ==================================================================== */}
        {activeTab === 'export' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between gap-3">
              <div>
                <h3 className="text-sm font-extrabold text-blue-950">Biểu mẫu 03 — Bảng tính điểm Quý {selectedQuarter}</h3>
                <p className="text-xs text-slate-600 mt-1">
                  Xuất bảng theo dõi và tính điểm quý của <strong>{activeStaff.name}</strong> ra tệp Microsoft Word (.doc) để lưu hồ sơ hoặc điền điểm rồi nhập ngược lại hệ thống.
                </p>
              </div>
              <button
                type="button"
                onClick={handleExportBM03Word}
                className="w-full py-2.5 px-4 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-extrabold flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Tải Biểu mẫu 03 (.doc)
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between gap-3">
              <div>
                <h3 className="text-sm font-extrabold text-blue-950">Biểu mẫu 06 — Tổng hợp xếp loại 84 CBGVNV</h3>
                <p className="text-xs text-slate-600 mt-1">
                  Xuất bảng tổng hợp kết quả xếp loại chất lượng viên chức toàn Trường phân chia theo 03 nhóm nhiệm vụ tương đồng & HĐLĐ (Điều 26).
                </p>
              </div>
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
                        <td class="center">Nhóm ${m.staff.group}</td>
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
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Tải Biểu mẫu 06 toàn Trường (.doc)
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between gap-3">
              <div>
                <h3 className="text-sm font-extrabold text-blue-950">Mẫu TC-05 — Tổng hợp xếp loại 07 Tổ</h3>
                <p className="text-xs text-slate-600 mt-1">
                  Xuất bảng tổng hợp kết quả đánh giá, công nhận xếp loại chất lượng 06 Tổ chuyên môn và 01 Tổ Văn phòng năm học 2026 – 2027.
                </p>
              </div>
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
                className="w-full py-2.5 px-4 rounded-xl bg-indigo-800 hover:bg-indigo-700 text-white text-xs font-extrabold flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Tải Mẫu TC-05 (.doc)
              </button>
            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* PHÂN HỆ 6: HỒ SƠ & QUẢN TRỊ CLOUD (ĐẦY ĐỦ 84 CBGVNV + LỌC THEO TỔ)  */}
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
                        appendAuditLog('Quản trị Admin', 'Khôi phục dữ liệu gốc 84 CBGVNV', 'Toàn hệ thống', 'Khởi tạo lại danh mục chuẩn 2026-2027');
                        showToast('Đã khôi phục dữ liệu gốc chuẩn 84 CBGVNV & 33 lớp học!');
                      }}
                      className="px-3.5 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-extrabold flex items-center gap-1.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Khôi phục dữ liệu gốc 84 CBGVNV
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Bảng danh sách CBGVNV trong phạm vi quản lý (Đủ 84 người cho Admin/HT + bộ lọc theo Tổ) */}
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

              <div className="overflow-x-auto max-h-[540px] border border-slate-200 rounded-xl">
                <table className="w-full text-xs border-collapse">
                  <thead className="sticky top-0 bg-slate-900 text-white">
                    <tr>
                      <th className="p-2.5 text-center w-12">TT</th>
                      <th className="p-2.5 text-left">Họ và tên</th>
                      <th className="p-2.5 text-left">Tổ công tác</th>
                      <th className="p-2.5 text-left">Chức vụ / Môn</th>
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
                          <td className="p-2 text-slate-600">{st.role}</td>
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
}mport React, { useState, useMemo, useEffect, useRef } from 'react';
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
  ChevronRight,
  Eye,
  CheckSquare,
  Info,
} from 'lucide-react';

// ============================================================================
// 1. CẤU HÌNH HỆ THỐNG & ĐƯỜNG DẪN CLOUD CỐ ĐỊNH CỦA TRƯỜNG THPT NAM TRỰC
// ============================================================================
const DEFAULT_CLOUD_API_URL =
  'https://script.google.com/macros/s/AKfycbxfBqD0ki3X19YJO4lzpy8_oYMtxsYijbyYD0Dl6PwQYeBWMsGX64ZAA6ukKkub1MPV/exec';
const STORAGE_KEY = 'thpt_nam_truc_kpi_2026_2027_v6';
const SESSION_USER_KEY = 'thpt_nam_truc_current_user_id_v6';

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
    hasSupportStaff: true, // Nhân viên thư viện Vũ Thị Minh Nguyệt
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
    hasSupportStaff: true, // Nhân viên thiết bị Bùi Thu Hà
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
    hasSupportStaff: true,
  },
];

// ============================================================================
// 3. DANH SÁCH ĐẦY ĐỦ 84 CBGVNV TRƯỜNG THPT NAM TRỰC (NĂM HỌC 2026 - 2027)
// ============================================================================
const STAFF_DATA = [
  // --- 1. TỔ TOÁN - TIN (13 NGƯỜI) ---
  { id: 1, name: 'Vũ Đức Đoàn', dept: 'TOAN_TIN', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Toán 10A2, 10A5, 11A8, 12A3' },
  { id: 2, name: 'Trần Thanh Tùng', dept: 'TOAN_TIN', role: 'Phó Tổ trưởng CM (Toán)', code: 'VCQL 04/GD-THPT', group: 1, isViceHead: true, isParty: true, homeroom: '', specialTask: 'Phó TTCM Toán - Tin, giảng dạy Toán THPT' },
  { id: 3, name: 'Đỗ Hải Thu', dept: 'TOAN_TIN', role: 'Tổ trưởng CM (Toán)', code: 'VCQL 03/GD-THPT', group: 1, isHead: true, isParty: true, homeroom: '', specialTask: 'Tổ trưởng CM Tổ Toán - Tin, điều hành hoạt động chuyên môn tổ' },
  { id: 4, name: 'Đoàn Thị Hậu', dept: 'TOAN_TIN', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Toán và ôn thi tốt nghiệp THPT' },
  { id: 5, name: 'Tô Thị Huệ', dept: 'TOAN_TIN', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '12A2', specialTask: 'GVCN lớp 12A2, giảng dạy Toán khối 12' },
  { id: 6, name: 'Trần Thị Minh Ngọc', dept: 'TOAN_TIN', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Bồi dưỡng đội tuyển HSG Toán, giảng dạy Toán 11A10, 12A1, 12A3' },
  { id: 7, name: 'Cao Thị Thắm', dept: 'TOAN_TIN', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', specialTask: 'Giảng dạy Toán và hỗ trợ học sinh chưa đạt yêu cầu' },
  { id: 8, name: 'Bùi Thị Thủy', dept: 'TOAN_TIN', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '10A1', specialTask: 'GVCN lớp 10A1, giảng dạy Toán' },
  { id: 9, name: 'Đàm Thuý Vinh', dept: 'TOAN_TIN', role: 'Giáo viên Tin học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '10A10', specialTask: 'GVCN 10A10; Hướng dẫn Dự án STEM cấp Tỉnh QĐ 238/QĐ-THPTNT (Ứng dụng web quản lý nề nếp với AI); Chuyên đề AI' },
  { id: 10, name: 'Hoàng Quốc Việt', dept: 'TOAN_TIN', role: 'Phó Tổ trưởng CM (Tin học)', code: 'VCQL 04/GD-THPT', group: 1, isViceHead: true, isParty: true, homeroom: '', specialTask: 'Phó TTCM, Bồi dưỡng HSG Tin học, phụ trách CNTT & Chuyên đề AI' },
  { id: 11, name: 'Nguyễn Thị Ngọc', dept: 'TOAN_TIN', role: 'Giáo viên Tin học', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', specialTask: 'Phụ trách CLB Tin học, giảng dạy Tin học & Chuyên đề AI' },
  { id: 12, name: 'Đặng Quang Bốn', dept: 'TOAN_TIN', role: 'Giáo viên Tin học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Tin học & triển khai Chuyên đề AI' },
  { id: 13, name: 'Nguyễn Thị Thanh', dept: 'TOAN_TIN', role: 'Giáo viên Tin học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Tin học & triển khai Chuyên đề AI' },

  // --- 2. TỔ NGỮ VĂN (13 NGƯỜI — GỒM PHT NGUYỄN THỊ NHÀN & NV THƯ VIỆN) ---
  { id: 14, name: 'Nguyễn Thị Nhàn', dept: 'NGU_VAN', role: 'Phó Hiệu trưởng (Ngữ văn)', code: 'VCQL 02/GD-THPT', group: 1, isVicePrincipal: true, isParty: true, homeroom: '', specialTask: 'Phó Hiệu trưởng phụ trách Tổ Ngữ văn, Tổ Tiếng Anh, Tổ Văn phòng' },
  { id: 15, name: 'Mai Thu Đông', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Ngữ văn và ôn thi tốt nghiệp THPT' },
  { id: 16, name: 'Trần Thị Xuân Nhiệm', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Phụ trách CLB Văn học, giảng dạy Ngữ văn' },
  { id: 17, name: 'Lê Thị Ánh Tuyết', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '10A7', specialTask: 'GVCN lớp 10A7, giảng dạy Ngữ văn' },
  { id: 18, name: 'Trần Thị Thìn', dept: 'NGU_VAN', role: 'Tổ trưởng CM (Ngữ văn)', code: 'VCQL 03/GD-THPT', group: 1, isHead: true, isParty: true, homeroom: '12A6', specialTask: 'Tổ trưởng CM Ngữ văn, GVCN 12A6; Hướng dẫn Dự án KHKT cấp Tỉnh QĐ 238/QĐ-THPTNT (Lạm dụng chatbot AI)' },
  { id: 19, name: 'Vũ Thị Hoài', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '10A9', specialTask: 'GVCN lớp 10A9, giảng dạy Ngữ văn' },
  { id: 20, name: 'Nguyễn Thị Vân', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '12A11', specialTask: 'GVCN lớp 12A11, Bồi dưỡng đội tuyển HSG Ngữ văn' },
  { id: 21, name: 'Lê Kiêm Huyền', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '11A11', specialTask: 'GVCN lớp 11A11, giảng dạy Ngữ văn' },
  { id: 22, name: 'Lương Thị Phương', dept: 'NGU_VAN', role: 'Phó Tổ trưởng CM (Ngữ văn)', code: 'VCQL 04/GD-THPT', group: 1, isViceHead: true, isParty: true, homeroom: '', specialTask: 'Phó TTCM Ngữ văn, giảng dạy Ngữ văn' },
  { id: 23, name: 'Trần Thị Khánh Linh', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '11A3', specialTask: 'GVCN lớp 11A3, giảng dạy Ngữ văn' },
  { id: 24, name: 'Nguyễn Thị Hoa', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A10', specialTask: 'GVCN lớp 11A10, giảng dạy Ngữ văn' },
  { id: 25, name: 'Vũ Thị Hiền', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '10A11', specialTask: 'GVCN lớp 10A11, giảng dạy Ngữ văn' },
  { id: 26, name: 'Vũ Thị Minh Nguyệt', dept: 'NGU_VAN', role: 'Nhân viên Thư viện', code: 'VCHT07/GD-THPT', group: 3, isParty: true, homeroom: '', specialTask: 'Quản lý Thư viện, phục vụ sách giáo khoa, học liệu số (sinh hoạt tại Tổ Ngữ văn)' },

  // --- 3. TỔ TIẾNG ANH (8 NGƯỜI) ---
  { id: 27, name: 'Trần Thị Hạnh', dept: 'TIENG_ANH', role: 'Tổ trưởng CM (Tiếng Anh)', code: 'VCQL 03/GD-THPT', group: 1, isHead: true, isParty: true, homeroom: '', specialTask: 'Tổ trưởng CM Tiếng Anh, phụ trách Đội tuyển HSG Tiếng Anh' },
  { id: 28, name: 'Trần Thanh Mai', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Bồi dưỡng Đội tuyển IELTS, giảng dạy Tiếng Anh' },
  { id: 29, name: 'Nguyễn Thị Mai Thu', dept: 'TIENG_ANH', role: 'Phó Tổ trưởng CM (Tiếng Anh)', code: 'VCQL 04/GD-THPT', group: 1, isViceHead: true, isParty: true, homeroom: '', specialTask: 'Phó TTCM Tiếng Anh, giảng dạy Tiếng Anh' },
  { id: 30, name: 'Nguyễn Ngọc Hà', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', specialTask: 'Bồi dưỡng Đội tuyển IELTS, dạy HĐTN-HN khối 12' },
  { id: 31, name: 'Vũ Thị Thuý', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Tiếng Anh và ôn thi tốt nghiệp THPT' },
  { id: 32, name: 'Trần Thị Hải Ly', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Tiếng Anh' },
  { id: 33, name: 'Trần Thị Nhung', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '11A6', specialTask: 'GVCN lớp 11A6, giảng dạy Tiếng Anh' },
  { id: 34, name: 'Nguyễn Thị Thư', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', specialTask: 'Giảng dạy Tiếng Anh' },

  // --- 4. TỔ VẬT LÝ - CN (14 NGƯỜI — GỒM HT ĐÀO VĂN DUẨN & NV THIẾT BỊ) ---
  { id: 35, name: 'Đào Văn Duẩn', dept: 'VAT_LY_CN', role: 'Hiệu trưởng (Vật lý)', code: 'VCQL 01/GD-THPT', group: 1, isPrincipal: true, isParty: true, homeroom: '', specialTask: 'Hiệu trưởng Trường THPT Nam Trực, trực tiếp phụ trách Tổ Vật lý - CN (Sở GD&ĐT đánh giá)' },
  { id: 36, name: 'Đoàn Văn Doanh', dept: 'VAT_LY_CN', role: 'Tổ trưởng CM (Vật lý)', code: 'VCQL 03/GD-THPT', group: 1, isHead: true, isParty: true, homeroom: '10A6', specialTask: 'Tổ trưởng CM Vật lý - CN, GVCN 10A6, phụ trách CLB Vật lý' },
  { id: 37, name: 'Vũ Thị Minh Ngọc', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '10A5', specialTask: 'GVCN lớp 10A5, giảng dạy Vật lý' },
  { id: 38, name: 'Trần Thị Ngân', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A9', specialTask: 'GVCN lớp 11A9, giảng dạy Vật lý' },
  { id: 39, name: 'Trần Văn Toan', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '12A1', specialTask: 'GVCN lớp 12A1, Bồi dưỡng đội tuyển HSG Vật lý' },
  { id: 40, name: 'Vũ Hữu Ích', dept: 'VAT_LY_CN', role: 'Phó Tổ trưởng CM (Vật lý)', code: 'VCQL 04/GD-THPT', group: 1, isViceHead: true, isParty: true, homeroom: '', specialTask: 'Phó TTCM Vật lý - CN, giảng dạy Vật lý' },
  { id: 41, name: 'Nguyễn Thị Bích', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A4', specialTask: 'GVCN lớp 11A4, phụ trách CLB khoa học' },
  { id: 42, name: 'Nguyễn Thị Phượng', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', specialTask: 'Giảng dạy Vật lý' },
  { id: 43, name: 'Đoàn Thị Mơ', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Vật lý' },
  { id: 44, name: 'Nguyễn Lệ Thủy', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A1', specialTask: 'GVCN lớp 11A1, giảng dạy Vật lý' },
  { id: 45, name: 'Trần Thị Xuyến', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '12A4', specialTask: 'GVCN lớp 12A4, giảng dạy Vật lý' },
  { id: 46, name: 'Đoàn Văn Ngư', dept: 'VAT_LY_CN', role: 'GV Công nghệ (KTCN)', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Công nghệ công nghiệp' },
  { id: 47, name: 'Đoàn Thị Phương', dept: 'VAT_LY_CN', role: 'GV Công nghệ (KTCN)', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', specialTask: 'Giảng dạy Công nghệ' },
  { id: 48, name: 'Bùi Thu Hà', dept: 'VAT_LY_CN', role: 'Nhân viên Thiết bị, thí nghiệm', code: 'VCHT04/GD-THPT', group: 3, isParty: true, homeroom: '', specialTask: 'Quản lý phòng thí nghiệm, thiết bị dạy học, hỗ trợ KHKT & STEM (sinh hoạt tại Tổ Vật lý - CN)' },

  // --- 5. TỔ HÓA - SINH (13 NGƯỜI — GỒM PHT NGUYỄN VĂN NAM) ---
  { id: 49, name: 'Nguyễn Văn Nam', dept: 'HOA_SINH', role: 'Phó Hiệu trưởng (Hóa học)', code: 'VCQL 02/GD-THPT', group: 1, isVicePrincipal: true, isParty: true, homeroom: '', specialTask: 'Phó Hiệu trưởng phụ trách Tổ Toán - Tin, Tổ Hóa - Sinh, Tổ Sử - Địa - GDKT&PL - TD - QPAN' },
  { id: 50, name: 'Hoàng Văn Đoàn', dept: 'HOA_SINH', role: 'Phó Tổ trưởng CM (Hóa học)', code: 'VCQL 04/GD-THPT', group: 1, isViceHead: true, isParty: true, homeroom: '', specialTask: 'Phó TTCM Hóa - Sinh, giảng dạy Hóa học' },
  { id: 51, name: 'Triệu Thị Hảo', dept: 'HOA_SINH', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A8', specialTask: 'GVCN lớp 11A8, giảng dạy Hóa học' },
  { id: 52, name: 'Trần Văn Ngọc', dept: 'HOA_SINH', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Bồi dưỡng đội tuyển HSG Hóa học, giảng dạy Hóa học' },
  { id: 53, name: 'Vũ Ngọc Ánh', dept: 'HOA_SINH', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', specialTask: 'Giảng dạy Hóa học' },
  { id: 54, name: 'Trương Thị Nga', dept: 'HOA_SINH', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A5', specialTask: 'GVCN lớp 11A5, Hướng dẫn dự án Khởi nghiệp học sinh' },
  { id: 55, name: 'Trần Thị Dừa', dept: 'HOA_SINH', role: 'Tổ trưởng CM (Hóa học)', code: 'VCQL 03/GD-THPT', group: 1, isHead: true, isParty: true, homeroom: '', specialTask: 'Tổ trưởng CM Hóa - Sinh, điều hành hoạt động chuyên môn tổ' },
  { id: 56, name: 'Trần Thị Dung', dept: 'HOA_SINH', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Hóa học' },
  { id: 57, name: 'Trần Văn Chiêm', dept: 'HOA_SINH', role: 'Giáo viên Sinh học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Sinh học' },
  { id: 58, name: 'Trần Thị Tho', dept: 'HOA_SINH', role: 'Giáo viên Sinh học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A2', specialTask: 'GVCN lớp 11A2, Bồi dưỡng đội tuyển HSG Sinh học' },
  { id: 59, name: 'Đặng Thị Huệ', dept: 'HOA_SINH', role: 'Giáo viên Sinh học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '10A4', specialTask: 'GVCN lớp 10A4, giảng dạy Sinh học' },
  { id: 60, name: 'Nguyễn Như Quỳnh', dept: 'HOA_SINH', role: 'Giáo viên Sinh học', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '10A2', specialTask: 'GVCN 10A2, Hướng dẫn nghiên cứu KHKT, Tư vấn tâm lý học đường' },
  { id: 61, name: 'Vũ Thị Nhàn', dept: 'HOA_SINH', role: 'Giáo viên Sinh học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Sinh học' },

  // --- 6. TỔ SỬ - ĐỊA - GDKT&PL - TD - QPAN (17 NGƯỜI) ---
  { id: 62, name: 'Nguyễn Thị Trang', dept: 'SU_DIA_GDCD_TD', role: 'Giáo viên Địa lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Địa lý' },
  { id: 63, name: 'Lưu Thị Nga', dept: 'SU_DIA_GDCD_TD', role: 'Giáo viên Địa lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', specialTask: 'Giảng dạy Địa lý' },
  { id: 64, name: 'Trần Quang Phụng', dept: 'SU_DIA_GDCD_TD', role: 'Phó Tổ trưởng CM (Địa lý)', code: 'VCQL 04/GD-THPT', group: 1, isViceHead: true, isParty: true, homeroom: '12A10', specialTask: 'Phó TTCM, GVCN lớp 12A10, Bồi dưỡng HSG Địa lý' },
  { id: 65, name: 'Đỗ Thị Yến', dept: 'SU_DIA_GDCD_TD', role: 'Giáo viên Lịch sử', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A7', specialTask: 'GVCN lớp 11A7, giảng dạy Lịch sử' },
  { id: 66, name: 'Lê Thị Xuân Thu', dept: 'SU_DIA_GDCD_TD', role: 'Giáo viên Lịch sử', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '10A3', specialTask: 'GVCN lớp 10A3, giảng dạy Lịch sử' },
  { id: 67, name: 'Nguyễn Thị Thu Hương', dept: 'SU_DIA_GDCD_TD', role: 'Tổ trưởng CM (Lịch sử)', code: 'VCQL 03/GD-THPT', group: 1, isHead: true, isParty: true, homeroom: '', specialTask: 'Tổ trưởng CM, Bồi dưỡng HSG Lịch sử, phụ trách CLB' },
  { id: 68, name: 'Lê Thị Mây', dept: 'SU_DIA_GDCD_TD', role: 'Giáo viên Lịch sử', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', specialTask: 'Giảng dạy Lịch sử' },
  { id: 69, name: 'Trần Thị Phương Thảo', dept: 'SU_DIA_GDCD_TD', role: 'Giáo viên Lịch sử', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', specialTask: 'Giảng dạy Lịch sử' },
  { id: 70, name: 'Vũ Thị Hồng Gấm', dept: 'SU_DIA_GDCD_TD', role: 'Giáo viên GDKT&PL', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy Giáo dục Kinh tế và Pháp luật' },
  { id: 71, name: 'Phạm Thị Loan', dept: 'SU_DIA_GDCD_TD', role: 'Giáo viên GDKT&PL', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '10A8', specialTask: 'GVCN lớp 10A8, giảng dạy GDKT&PL' },
  { id: 72, name: 'Đỗ Văn Ngợi', dept: 'SU_DIA_GDCD_TD', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Bồi dưỡng đội tuyển HSG TDTT, giảng dạy GDTC' },
  { id: 73, name: 'Đoàn Văn Hiện', dept: 'SU_DIA_GDCD_TD', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Bồi dưỡng đội tuyển HSG TDTT, giảng dạy GDTC' },
  { id: 74, name: 'Mai Thị Thanh', dept: 'SU_DIA_GDCD_TD', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy GDTC - GDQPAN' },
  { id: 75, name: 'Trần Công Đắc', dept: 'SU_DIA_GDCD_TD', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy GDTC - GDQPAN' },
  { id: 76, name: 'Lê Xuân Tiến', dept: 'SU_DIA_GDCD_TD', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Giảng dạy GDTC - GDQPAN' },
  { id: 77, name: 'Trần Thị Thanh Thúy', dept: 'SU_DIA_GDCD_TD', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', specialTask: 'Phó Bí thư Đoàn trường, phụ trách CLB, giảng dạy GDTC' },
  { id: 78, name: 'Đoàn Thị Hoa', dept: 'SU_DIA_GDCD_TD', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', specialTask: 'Giảng dạy GDTC - GDQPAN' },

  // --- 7. TỔ VĂN PHÒNG (6 NGƯỜI: 3 VIÊN CHỨC + 3 HĐLĐ NĐ 235) ---
  { id: 79, name: 'Lê Thị Thịnh', dept: 'VAN_PHONG', role: 'Tổ trưởng Tổ Văn phòng / Kế toán', code: 'VCQL 03 / VCHT12', group: 1, isHead: true, isParty: true, homeroom: '', specialTask: 'Tổ trưởng Tổ Văn phòng, phụ trách Kế toán, tổng hợp thi đua & đánh giá' },
  { id: 80, name: 'Vũ Thị Phượng', dept: 'VAN_PHONG', role: 'Y tế trường học', code: 'VCHT06/GD-THPT', group: 3, isParty: true, homeroom: '', specialTask: 'Chăm sóc sức khỏe ban đầu, phòng chống dịch bệnh, BHYT học sinh' },
  { id: 81, name: 'Nguyễn Thị Mai', dept: 'VAN_PHONG', role: 'Văn thư', code: 'VCHT14/GD-THPT', group: 3, isParty: true, homeroom: '', specialTask: 'Quản lý văn bản đi/đến, con dấu, ký số, lưu trữ hồ sơ' },
  { id: 82, name: 'Trần Văn Năm', dept: 'VAN_PHONG', role: 'Bảo vệ (Hợp đồng NĐ 235)', code: 'HĐLĐ NĐ 235', group: 'HD', isParty: false, homeroom: '', specialTask: 'Trực bảo vệ an ninh trật tự, an toàn tài sản nhà trường' },
  { id: 83, name: 'Lê Anh Vũ', dept: 'VAN_PHONG', role: 'Bảo vệ (Hợp đồng NĐ 235)', code: 'HĐLĐ NĐ 235', group: 'HD', isParty: false, homeroom: '', specialTask: 'Trực bảo vệ cổng trường, điều tiết nề nếp ra vào' },
  { id: 84, name: 'Đặng Tất Thắng', dept: 'VAN_PHONG', role: 'Phục vụ (Hợp đồng NĐ 235)', code: 'HĐLĐ NĐ 235', group: 'HD', isParty: false, homeroom: '', specialTask: 'Vệ sinh cảnh quan, phục vụ hội họp và cơ sở vật chất' },
];

const ADMIN_ACCOUNT = {
  id: 0,
  name: 'Quản trị hệ thống (Admin)',
  dept: 'ADMIN',
  role: 'Quản trị kỹ thuật toàn hệ thống',
  code: 'SYS-ADMIN',
  group: 'ADMIN',
  isAdmin: true,
  isParty: false,
  homeroom: '',
  specialTask: 'Quản trị hệ thống, cấu hình Cloud, nhật ký người dùng, đặt lại mật khẩu',
};

const LOGIN_ACCOUNTS = [ADMIN_ACCOUNT, ...STAFF_DATA];

// ============================================================================
// 4. DANH MỤC TIÊU CHÍ CHUNG (BIỂU MẪU 07 - 30 ĐIỂM) & TIÊU CHÍ TỔ (TC-06)
// ============================================================================
const GENERAL_CRITERIA_ITEMS = [
  // Nhóm 1 (10đ)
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
  // Nhóm 2 (10đ)
  { id: '2a', group: 2, label: '2.a. Năng lực chuyên môn, nghiệp vụ theo yêu cầu của vị trí việc làm, chuẩn nghề nghiệp', max: 3 },
  { id: '2b', group: 2, label: '2.b. Khả năng đáp ứng nhiệm vụ thường xuyên và đột xuất', max: 2 },
  { id: '2c', group: 2, label: '2.c. Tinh thần trách nhiệm trong thực hiện nhiệm vụ', max: 3 },
  { id: '2d', group: 2, label: '2.d. Thái độ phục vụ học sinh, cha mẹ học sinh, người học và khả năng phối hợp với đồng nghiệp', max: 2 },
  // Nhóm 3 (10đ)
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
// 5. KHỞI TẠO DANH MỤC CÔNG VIỆC THEO VỊ TRÍ VIỆC LÀM (TỔNG = 70 ĐIỂM / QUÝ)
//    MẶC ĐỊNH TẤT CẢ CÁC CHỈ SỐ CHẤM = 0% ĐỂ TRÁNH BỎ SÓT TỰ ĐÁNH GIÁ
// ============================================================================
const buildDefaultTasksForStaff = (staff) => {
  const mk = (id, axis, code, name, qtyReq, qualReq, deadline, evidenceHint, assignedPoints) => ({
    id,
    axis,
    code,
    name,
    qtyReq,
    qualReq,
    deadline,
    evidenceHint,
    assignedPoints,
    selfSL: 0,
    selfCL: 0,
    selfTD: 0,
    evalSL: 0,
    evalCL: 0,
    evalTD: 0,
    evidenceNote: '',
    evidenceFiles: [],
    evalNote: '',
  });

  // 1. Hiệu trưởng
  if (staff.isPrincipal) {
    return [
      mk('t1', 'T1', 'QL1.01', 'Chỉ đạo xây dựng và tổ chức thực hiện Kế hoạch giáo dục nhà trường, quy chế dân chủ và quy chế chuyên môn', '100% kế hoạch quý', 'Đúng chủ trương, quy định của Ngành và Sở GD&ĐT', 'Cuối quý', 'Kế hoạch năm học, Nghị quyết hội đồng, Văn bản chỉ đạo', 15),
      mk('t2', 'T1', 'QL1.02', 'Quản lý tổ chức bộ máy, phân công chuyên môn, theo dõi đánh giá Phó Hiệu trưởng và Tổ trưởng', 'Đủ 07 tổ & 02 PHT', 'Công khai, công bằng, đúng quy trình Quy chế', 'Theo lịch quý', 'Quyết định phân công, Phiếu giao & duyệt KPI quý', 10),
      mk('t3', 'T2', 'QL2.01', 'Chỉ đạo công tác kiểm tra, đánh giá chất lượng giáo dục, khảo sát và ôn thi tốt nghiệp THPT', '100% kỳ kiểm tra', 'Khách quan, thực chất, nâng cao chất lượng mũi nhọn & đại trà', 'Theo lịch thi', 'Kế hoạch khảo sát, báo cáo phân tích phổ điểm', 10),
      mk('t4', 'T3', 'QL3.01', 'Quản lý tài chính, tài sản công, cơ sở vật chất và công tác xã hội hóa giáo dục', '100% dự toán quý', 'Công khai, minh bạch, đúng luật ngân sách', 'Cuối quý', 'Báo cáo tài chính, chứng từ thu chi công khai', 10),
      mk('t5', 'T4', 'QL4.01', 'Chỉ đạo bồi dưỡng đội ngũ nhà giáo, phát triển chuyên môn và xây dựng văn hóa học đường', '100% kế hoạch', 'Nâng cao năng lực sư phạm và đoàn kết nội bộ', 'Cuối quý', 'Kế hoạch bồi dưỡng, biên bản sinh hoạt hội đồng', 10),
      mk('t6', 'T5', 'QL5.01', 'Chỉ đạo chuyển đổi số, quản trị trường học trên nền tảng số và nghiên cứu khoa học', '100% hệ thống số', 'Vận hành thông suốt CSDL ngành, học bạ số, đánh giá số', 'Cuối quý', 'Dữ liệu trên hệ thống quản lý và CSDL ngành', 8),
      mk('t7', 'T6', 'QL6.01', 'Thực hiện chế độ báo cáo, tiếp công dân, giải quyết kiến nghị và phối hợp cấp ủy, đoàn thể', '100% văn bản', 'Đúng thời hạn, không để tồn đọng đơn thư', 'Theo quy định', 'Sổ tiếp công dân, báo cáo gửi Sở GD&ĐT', 7),
    ];
  }

  // 2. Phó Hiệu trưởng
  if (staff.isVicePrincipal) {
    return [
      mk('t1', 'T1', 'QL1.01', `Chỉ đạo, điều hành hoạt động chuyên môn và kế hoạch giáo dục các tổ phụ trách (${staff.specialTask})`, '100% kế hoạch quý', 'Đúng tiến độ chương trình, quy chế chuyên môn', 'Cuối quý', 'Kế hoạch chuyên môn quý, sổ theo dõi điều hành', 15),
      mk('t2', 'T1', 'QL1.02', 'Thẩm định, theo dõi và đánh giá Tổ trưởng các tổ thuộc phạm vi được phân công phụ trách', '100% tổ phụ trách', 'Khách quan, đúng thẩm quyền Khoản 2 Điều 6', 'Theo lịch quý', 'Phiếu thẩm định BM 02, BM 03, Mẫu TC-02/TC-06', 10),
      mk('t3', 'T2', 'QL2.01', 'Chỉ đạo xây dựng đề kiểm tra, tổ chức coi chấm thi, khảo sát chất lượng và rà soát hồ sơ chuyên môn', '100% kỳ kiểm tra', 'Đúng ma trận, đặc tả của Bộ GD&ĐT', 'Theo lịch kiểm tra', 'Đề kiểm tra, biên bản thẩm định, báo cáo chất lượng', 10),
      mk('t4', 'T3', 'QL3.01', 'Chỉ đạo bồi dưỡng HSG, phụ đạo học sinh chưa đạt và hoạt động giáo dục ngoài giờ lên lớp', '100% đội tuyển/lớp', 'Nâng cao tỷ lệ đạt giải và chất lượng đại trà', 'Cuối quý', 'Kế hoạch bồi dưỡng HSG, danh sách phụ đạo', 10),
      mk('t5', 'T4', 'QL4.01', 'Kiểm tra xác suất hồ sơ, minh chứng của các tổ, viên chức thuộc lĩnh vực phụ trách (ít nhất 01 lần/quý)', '≥ 01 lần/quý/tổ', 'Phát hiện và chấn chỉnh kịp thời sai sót', 'Cuối quý', 'Biên bản kiểm tra xác suất (Khoản 3 Điều 35)', 10),
      mk('t6', 'T5', 'QL5.01', 'Thúc đẩy ứng dụng CNTT, AI, học liệu số và đổi mới phương pháp dạy học trong các tổ phụ trách', '100% tổ phụ trách', 'Có sản phẩm số và chuyên đề đổi mới áp dụng thực tế', 'Cuối quý', 'Báo cáo chuyên đề, dữ liệu sổ điểm/học bạ số', 8),
      mk('t7', 'T6', 'QL6.01', 'Tổng hợp báo cáo sơ kết, tổng kết lĩnh vực phụ trách và thực hiện nhiệm vụ Hiệu trưởng phân công', '100% báo cáo', 'Số liệu chính xác, nộp đúng hạn', 'Theo quy định', 'Báo cáo giao ban, báo cáo chuyên đề gửi BGH', 7),
    ];
  }

  // 3. Tổ trưởng / Phó Tổ trưởng chuyên môn
  if ((staff.isHead || staff.isViceHead) && staff.dept !== 'VAN_PHONG') {
    const isHead = Boolean(staff.isHead);
    return [
      mk('t1', 'T1', isHead ? 'TC1.01' : 'BP1.01', `${isHead ? 'Quản lý, điều hành hoạt động của Tổ chuyên môn' : 'Phối hợp điều hành công tác chuyên môn Tổ'} và giảng dạy bộ môn theo phân công`, '100% tiết dạy & kế hoạch tổ', 'Đúng phân phối chương trình, quy chế chuyên môn', 'Hằng tuần/quý', 'Kế hoạch giáo dục tổ, sổ đầu bài, lịch báo giảng', 16),
      mk('t2', 'T1', isHead ? 'TC1.02' : 'BP1.02', staff.homeroom ? `Công tác chủ nhiệm lớp ${staff.homeroom} và nhiệm vụ trọng tâm (${staff.specialTask})` : `Thực hiện nhiệm vụ trọng tâm được phân công (${staff.specialTask})`, '100% nhiệm vụ giao', 'Duy trì nền nếp, sĩ số, chất lượng giáo dục', 'Hằng tuần/quý', staff.homeroom ? `Sổ chủ nhiệm lớp ${staff.homeroom}, minh chứng nhiệm vụ` : 'Hồ sơ chuyên môn, minh chứng nhiệm vụ được giao', 9),
      mk('t3', 'T2', 'TC2.01', 'Xây dựng ma trận, đề kiểm tra; kiểm tra hồ sơ giáo án, sổ điểm điện tử và giao/chấm điểm KPI quý', '100% hồ sơ & kỳ KT', 'Đúng quy định chuyên môn, khách quan, minh bạch', 'Theo lịch quý', 'Đề kiểm tra, biên bản kiểm tra hồ sơ, BM 02 & BM 03', 10),
      mk('t4', 'T3', 'TC3.01', `Tổ chức phụ đạo học sinh chưa đạt, ôn thi lớp 12 và nhiệm vụ mũi nhọn (${staff.specialTask})`, '100% kế hoạch tổ', 'Nâng cao chất lượng đại trà và mũi nhọn', 'Cuối quý', 'Kế hoạch ôn tập, sổ theo dõi bồi dưỡng/phụ đạo', 10),
      mk('t5', 'T4', 'TC4.01', 'Tổ chức sinh hoạt chuyên môn nghiên cứu bài học (ít nhất 01 lần/02 tuần) và bồi dưỡng đồng nghiệp', '≥ 02 buổi/tháng', 'Biên bản ghi rõ giải pháp nâng cao chất lượng bài học', 'Định kỳ 2 tuần', 'Sổ nghị quyết/biên bản SHCM tổ, phiếu dự giờ', 10),
      mk('t6', 'T5', 'TC5.01', 'Triển khai ứng dụng CNTT, AI, học liệu số và sáng kiến cải tiến trong tổ chuyên môn', '100% thành viên áp dụng', 'Hiệu quả, tiết kiệm thời gian, nâng cao hứng thú học tập', 'Cuối quý', 'Kho học liệu số của tổ, sản phẩm CNTT/AI', 8),
      mk('t7', 'T6', 'TC6.01', 'Cập nhật Mẫu TC-03, TC-04 hằng tháng; báo cáo số liệu chuyên môn và thực hiện công tác chung của Trường', '100% báo cáo', 'Chính xác, đúng thời hạn quy định', 'Cuối tháng/quý', 'Mẫu TC-03, TC-04 và báo cáo gửi BGH', 7),
    ];
  }

  // 4. Tổ trưởng Tổ Văn phòng
  if (staff.dept === 'VAN_PHONG' && staff.isHead) {
    return [
      mk('t1', 'T1', 'TC1.01', 'Quản lý, điều hành hoạt động Tổ Văn phòng và trực tiếp thực hiện nghiệp vụ Kế toán trường học', '100% chứng từ, sổ sách', 'Đúng Luật Kế toán, Luật Ngân sách, công khai minh bạch', 'Hằng tháng/quý', 'Kế hoạch Tổ VP, sổ sách kế toán, báo cáo tài chính', 16),
      mk('t2', 'T1', 'TC1.02', 'Tham mưu dự toán, thanh quyết toán, chi trả chế độ lương, phụ cấp và thu nhập cho CBGVNV', '100% kỳ chi trả', 'Chính xác, kịp thời, đúng chế độ chính sách', 'Hằng tháng', 'Bảng lương, chứng từ kho bạc, hồ sơ quyết toán', 9),
      mk('t3', 'T2', 'TC2.01', 'Lập kế hoạch hoạt động Tổ Văn phòng; giao nhiệm vụ (BM 02) và theo dõi chấm điểm viên chức, HĐLĐ trong tổ', '100% thành viên tổ', 'Đúng quy trình Quy chế, hồ sơ đầy đủ', 'Theo lịch quý', 'Kế hoạch Tổ VP, BM 02 & BM 03 các thành viên', 10),
      mk('t4', 'T3', 'TC3.01', 'Phối hợp bảo đảm cơ sở vật chất, trang thiết bị, y tế, an ninh phục vụ dạy học và các kỳ thi', '100% hoạt động trường', 'Chu đáo, an toàn, không để xảy ra sự cố', 'Thường xuyên', 'Biên bản bàn giao CSVC, hồ sơ phục vụ kỳ thi', 10),
      mk('t5', 'T4', 'TC4.01', 'Tổ chức sinh hoạt Tổ Văn phòng (ít nhất 01 lần/tháng) và bồi dưỡng nghiệp vụ hành chính, tài chính', '≥ 01 lần/tháng', 'Nâng cao chất lượng phục vụ và kỷ luật hành chính', 'Hằng tháng', 'Biên bản sinh hoạt Tổ VP, chứng nhận bồi dưỡng', 10),
      mk('t6', 'T5', 'TC5.01', 'Ứng dụng phần mềm kế toán MISA, dịch vụ công trực tuyến Kho bạc và số hóa hồ sơ tổ chức', '100% giao dịch điện tử', 'Nhanh gọn, chính xác, bảo mật dữ liệu', 'Thường xuyên', 'Dữ liệu phần mềm kế toán, cổng DVC Kho bạc', 8),
      mk('t7', 'T6', 'TC6.01', 'Tổng hợp kết quả đánh giá 07 Tổ (Mẫu TC-05) và 84 CBGVNV (BM 04, BM 06); cập nhật CSDL ngành', '100% biểu mẫu', 'Đúng thời hạn Phụ lục 4, số liệu khớp 100%', 'Cuối quý/năm', 'Mẫu TC-05, BM 04, BM 06, báo cáo Sở GD&ĐT', 7),
    ];
  }

  // 5. Viên chức hỗ trợ & Nhân viên (Thư viện, Thiết bị TN, Y tế, Văn thư)
  if (staff.group === 3) {
    const prefix = staff.code.includes('VCHT07')
      ? 'TV'
      : staff.code.includes('VCHT04')
      ? 'TBT'
      : staff.code.includes('VCHT06')
      ? 'YT'
      : 'VT';
    return [
      mk('t1', 'T1', `${prefix}1.01`, `Thực hiện nhiệm vụ chuyên môn chính theo vị trí việc làm (${staff.role}: ${staff.specialTask})`, '100% kế hoạch quý', 'Đúng quy trình nghiệp vụ, phục vụ kịp thời GV & HS', 'Hằng ngày/quý', 'Sổ nghiệp vụ, nhật ký công việc chuyên môn', 16),
      mk('t2', 'T1', `${prefix}1.02`, 'Quản lý, bảo quản, kiểm kê tài sản, hồ sơ, trang thiết bị thuộc phạm vi phụ trách', '100% danh mục quản lý', 'An toàn, ngăn nắp, không để thất thoát hư hỏng', 'Cuối quý', 'Sổ kiểm kê tài sản/sách/thuốc/văn bản', 9),
      mk('t3', 'T2', `${prefix}2.01`, 'Xây dựng kế hoạch hoạt động quý, cập nhật đầy đủ sổ sách, hồ sơ theo dõi theo quy định', '100% hồ sơ quý', 'Đầy đủ, khoa học, tra cứu nhanh chóng', 'Đầu & cuối quý', 'Kế hoạch quý, hệ thống sổ sách theo dõi', 10),
      mk('t4', 'T3', `${prefix}3.01`, 'Phối hợp với các tổ chuyên môn phục vụ hoạt động giáo dục, thí nghiệm, cuộc thi KHKT/STEM, kỳ thi', '100% lượt đăng ký', 'Chuẩn bị đầy đủ, chính xác, đúng thời gian', 'Theo lịch trường', 'Sổ đăng ký phục vụ, xác nhận phối hợp của tổ CM', 10),
      mk('t5', 'T4', `${prefix}4.01`, 'Tham gia sinh hoạt tổ đầy đủ và bồi dưỡng nâng cao nghiệp vụ chuyên môn', '100% buổi sinh hoạt', 'Nắm vững quy định mới của ngành giáo dục', 'Định kỳ', 'Biên bản họp tổ, tài liệu bồi dưỡng nghiệp vụ', 10),
      mk('t6', 'T5', `${prefix}5.01`, 'Ứng dụng CNTT, phần mềm quản lý thư viện/thiết bị/văn bản điện tử/CSDL ngành và cải tiến quy trình', '100% dữ liệu cập nhật', 'Đồng bộ dữ liệu số, giảm thủ tục giấy tờ', 'Thường xuyên', 'Dữ liệu trên phần mềm quản lý chuyên ngành', 8),
      mk('t7', 'T6', `${prefix}6.01`, 'Thực hiện báo cáo thống kê định kỳ, đột xuất và nhiệm vụ chung của nhà trường', '100% báo cáo', 'Chính xác, nộp đúng thời hạn', 'Cuối quý', 'Báo cáo thống kê gửi Tổ trưởng và BGH', 7),
    ];
  }

  // 6. Người lao động hợp đồng NĐ 235 (Bảo vệ, Phục vụ)
  if (staff.group === 'HD') {
    return [
      mk('t1', 'T1', 'HD1.01', `Thực hiện nhiệm vụ trọng tâm theo hợp đồng lao động (${staff.role}: ${staff.specialTask})`, '100% ca trực/nhiệm vụ', 'Bảo đảm an toàn, sạch đẹp, đúng nội quy Trường', 'Hằng ngày', 'Sổ trực bảo vệ / Lịch phân công phục vụ', 18),
      mk('t2', 'T1', 'HD1.02', 'Kiểm tra, bảo vệ cơ sở vật chất, phòng học, hệ thống điện nước và phòng chống cháy nổ', '100% ca trực', 'Phát hiện và xử lý kịp thời sự cố, không để mất mát', 'Hằng ngày', 'Sổ bàn giao ca trực, biên bản kiểm tra CSVC', 7),
      mk('t3', 'T2', 'HD2.01', 'Ghi chép sổ trực, sổ theo dõi khách ra vào và bàn giao ca trực đầy đủ, rõ ràng', '100% ngày làm việc', 'Trung thực, rõ ràng, đúng biểu mẫu', 'Hằng ngày', 'Sổ trực cổng, sổ theo dõi khách', 10),
      mk('t4', 'T3', 'HD3.01', 'Phối hợp giữ gìn nền nếp học sinh ra vào cổng trường, phục vụ hội nghị, lễ kỷ niệm và các kỳ thi', '100% sự kiện/kỳ thi', 'Nhiệt tình, trách nhiệm, đúng giờ', 'Theo lịch trường', 'Xác nhận của Tổ trưởng Văn phòng & Đoàn trường', 10),
      mk('t5', 'T4', 'HD4.01', 'Tham gia họp Tổ Văn phòng, tập huấn PCCC, an ninh trường học và chấp hành kỷ luật lao động', '100% buổi họp', 'Chấp hành nghiêm giờ giấc và quy tắc ứng xử', 'Hằng tháng', 'Biên bản họp Tổ VP, sổ theo dõi ngày công', 10),
      mk('t6', 'T5', 'HD5.01', 'Đề xuất cải tiến công tác bảo quản tài sản, tiết kiệm điện nước, vệ sinh môi trường xanh - sạch - đẹp', '≥ 01 đề xuất/quý', 'Thiết thực, tiết kiệm cho nhà trường', 'Cuối quý', 'Ghi nhận tại biên bản sinh hoạt Tổ Văn phòng', 8),
      mk('t7', 'T6', 'HD6.01', 'Báo cáo kịp thời các tình huống phát sinh cho Tổ trưởng Tổ Văn phòng và Ban Giám hiệu', '100% sự việc', 'Kịp thời, chính xác', 'Thường xuyên', 'Báo cáo nhanh/sổ ghi nhận sự việc', 7),
    ];
  }

  // 7. Giáo viên bộ môn (Nhóm 2 — có GVCN hoặc không GVCN, có bồi dưỡng HSG/KHKT/STEM/CLB)
  const hasHomeroom = Boolean(staff.homeroom);
  return [
    mk(
      't1',
      'T1',
      'GV1.01',
      `Giảng dạy bộ môn theo phân công chuyên môn (${staff.role}) bảo đảm đủ số tiết và chất lượng dạy học`,
      '100% tiết theo TKB',
      'Đúng phân phối chương trình, chuẩn kiến thức kỹ năng, đổi mới phương pháp',
      'Hằng tuần/quý',
      'Sổ đầu bài điện tử, lịch báo giảng, kết quả kiểm tra',
      hasHomeroom ? 17 : 25
    ),
    ...(hasHomeroom
      ? [
          mk(
            't2',
            'T1',
            'GVCN1.02',
            `Công tác Giáo viên chủ nhiệm lớp ${staff.homeroom}: quản lý nề nếp, rèn luyện đạo đức và phối hợp cha mẹ học sinh`,
            `Lớp ${staff.homeroom} (100% tuần học)`,
            'Duy trì sĩ số, giảm vi phạm nội quy, phối hợp chặt chẽ PHHS & Đoàn trường',
            'Hằng tuần/quý',
            `Sổ chủ nhiệm lớp ${staff.homeroom}, biên bản họp PHHS`,
            8
          ),
        ]
      : []),
    mk(
      't3',
      'T2',
      'GV2.01',
      'Xây dựng kế hoạch bài dạy (giáo án), ra đề, chấm bài và cập nhật điểm lên sổ điểm điện tử vnEdu đúng hạn',
      '100% bài dạy & cột điểm',
      'Đúng cấu trúc, ma trận đặc tả, chấm trả bài đúng quy chế',
      'Theo lịch chuyên môn',
      'Giáo án điện tử, đề kiểm tra, sổ điểm điện tử vnEdu',
      10
    ),
    mk(
      't4',
      'T3',
      'GV3.01',
      `Thực hiện nhiệm vụ nâng cao chất lượng & kiêm nhiệm được giao (${staff.specialTask})`,
      '100% kế hoạch được giao',
      'Có sản phẩm, hồ sơ theo dõi tiến bộ của học sinh / đội tuyển / dự án',
      'Cuối quý',
      'Kế hoạch bồi dưỡng/phụ đạo/dự án, danh sách học sinh, kết quả khảo sát',
      10
    ),
    mk(
      't5',
      'T4',
      'GV4.01',
      'Tham gia sinh hoạt chuyên môn tổ/nhóm (ít nhất 01 lần/02 tuần), dự giờ thao giảng và bồi dưỡng thường xuyên',
      '≥ 02 buổi/tháng & đủ tiết dự giờ',
      'Đóng góp ý kiến chuyên môn thiết thực, hoàn thành mô-đun BDTX',
      'Định kỳ 2 tuần',
      'Biên bản sinh hoạt tổ/nhóm chuyên môn, phiếu dự giờ',
      10
    ),
    mk(
      't6',
      'T5',
      'GV5.01',
      'Ứng dụng CNTT, trí tuệ nhân tạo (AI), xây dựng học liệu số và đổi mới phương pháp dạy học, kiểm tra đánh giá',
      '≥ 02 học liệu/sản phẩm số',
      'Hiệu quả, phù hợp đặc thù bộ môn, chia sẻ trong tổ chuyên môn',
      'Cuối quý',
      'Bài giảng điện tử, học liệu số, sản phẩm ứng dụng CNTT/AI',
      8
    ),
    mk(
      't7',
      'T6',
      'GV6.01',
      'Chấp hành kỷ luật lao động, trực tuần, coi chấm thi và thực hiện các nhiệm vụ chung của Trường',
      '100% lịch phân công',
      'Đúng giờ, nghiêm túc, đúng quy chế thi và nội quy cơ quan',
      'Theo lịch trường',
      'Bảng theo dõi ngày công, phân công coi/chấm thi',
      7
    ),
  ];
};

// ============================================================================
// 6. KHỞI TẠO DỮ LIỆU GỐC & HÀM CHUẨN HÓA DỮ LIỆU (CHỐNG LỖI TRẮNG TRANG)
// ============================================================================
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

// Hàm chuẩn hóa bắt buộc mọi dữ liệu từ localStorage hoặc Google Sheets Cloud
// Đảm bảo auditLogs luôn là mảng, staffRecords có đủ 84 hồ sơ và đầy đủ cấu trúc approvals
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

// Đối chiếu bảng BM 03 với danh sách nhiệm vụ quý (TUYỆT ĐỐI KHÔNG NHẬP MINH CHỨNG TỪ FILE)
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
  const [loginSelectedId, setLoginSelectedId] = useState(35); // Mặc định chọn Hiệu trưởng Đào Văn Duẩn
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
  const [selectedStaffId, setSelectedStaffId] = useState(1);
  const [selectedTargetDeptId, setSelectedTargetDeptId] = useState('TOAN_TIN');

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

  // Lưu tự động vào localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (_) {}
  }, [data]);

  // Tự động điền 123456 khi đổi tài khoản trên màn hình đăng nhập nếu chưa đổi mật khẩu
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

  // Xác định tài khoản đang đăng nhập & vai trò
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

  // Tính tổng hợp điểm năm và xếp loại 3 nhóm tương đồng + HĐLĐ (Điều 25, Điều 26)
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

      // Kiểm tra 4 điều kiện cứng mức HTXS theo Khoản 1 Điều 25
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

    // Áp dụng trần 20% ([N / 6]) hoặc 25% ([N / 5]) cho 3 nhóm tương đồng (không tính Hiệu trưởng & HĐLĐ)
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

  // Tính tổng hợp đánh giá 07 Tổ (Mẫu TC-05 & TC-06)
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

  // Lọc Nhật ký người dùng chi tiết đến từng giây (Admin — đủ 85 tài khoản)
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

  // Phân quyền chấm điểm cá nhân:
  // - Hiệu trưởng trực tiếp đánh giá 07 Tổ trưởng & 02 Phó Hiệu trưởng
  // - Phó Hiệu trưởng trực tiếp đánh giá Tổ trưởng của các tổ thuộc phạm vi phụ trách
  // - Tổ trưởng trực tiếp đánh giá Tổ phó, Giáo viên, Nhân viên, HĐLĐ trong tổ (KHÔNG đánh giá HT/PHT)
  // - Đối với GV/NV thường: HT và PHT KHÔNG chấm riêng rẽ từng người mà chấm thẩm định chung cả tổ tại Phân hệ 4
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

  // Quyền thẩm định tổ (PHT phụ trách tổ hoặc HT đối với Tổ Vật lý - CN)
  const canPhtReviewDept = (deptId) => {
    if (!currentUser) return false;
    if (isAdmin || isPrincipal) return true;
    const dept = DEPARTMENTS.find((d) => d.id === deptId);
    return isVicePrincipal && dept?.phtId === currentUser.id;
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
    } else if (acc.isHead) {
      setSelectedDeptId(acc.dept);
      setSelectedStaffId(acc.id);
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

  // Quản lý Minh chứng trực tuyến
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

  // Ký xác nhận quy trình phê duyệt 4 giai đoạn (KPI Quý)
  const handleToggleQuarterApproval = (stepKey) => {
    const st = activeStaff;
    const currentApp = data.staffRecords[st.id]?.quarterApprovals?.[selectedQuarter] || {};
    const existing = currentApp[stepKey];

    // Kiểm tra thẩm quyền từng bước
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
  // NHẬP DỮ LIỆU NGƯỢC TỪ FILE BM 03 (.DOC / .DOCX / BẢNG WORD) — MINH CHỨNG TRỰC TUYẾN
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
  // ĐỒNG BỘ GOOGLE SHEETS CLOUD & CÔNG CỤ ADMIN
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

  // Xuất biểu mẫu Word (.doc) chuẩn hành chính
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
  // GIAO DIỆN MÀN HÌNH ĐĂNG NHẬP (TỰ ĐỘNG ĐIỀN 123456 NẾU CHƯA ĐỔI MẬT KHẨU)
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
                <div className="mt-1.5 text-[11px] text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5">
                  <strong>Nhiệm vụ:</strong> {chosenAccount.specialTask}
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

  // Danh sách lọc ở Phân hệ 6 (Quản trị & Hồ sơ)
  const mgmtFilteredStaff = visibleStaffList.filter((st) => {
    if (mgmtDeptFilter !== 'ALL' && st.dept !== mgmtDeptFilter) return false;
    if (partyFilter === 'PARTY' && !st.isParty) return false;
    if (partyFilter === 'NON_PARTY' && st.isParty) return false;
    if (searchStaffText.trim()) {
      const kw = searchStaffText.toLowerCase();
      const hay = `${st.name} ${st.role} ${st.specialTask} ${st.homeroom}`.toLowerCase();
      if (!hay.includes(kw)) return false;
    }
    return true;
  });

  // ============================================================================
  // GIAO DIỆN CHÍNH SAU KHI ĐĂNG NHẬP
  // ============================================================================
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 pb-12">
      {/* Thông báo Toast nổi */}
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

        {/* Thanh điều hướng 7 phân hệ */}
        <nav className="bg-blue-900/90 border-t border-blue-800 overflow-x-auto">
          <div className="max-w-[1440px] mx-auto px-4 flex items-center gap-1.5 py-2 whitespace-nowrap">
            {[
              { id: 'overview', label: '1. Tổng quan & Quy chế', icon: ShieldCheck },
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

      {/* Nội dung chính */}
      <div className="max-w-[1440px] mx-auto px-4 pt-5 space-y-5">
        {/* ==================================================================== */}
        {/* PHÂN HỆ 1: TỔNG QUAN & QUY CHẾ ĐÁNH GIÁ                              */}
        {/* ==================================================================== */}
        {activeTab === 'overview' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <div className="text-[11px] font-bold text-slate-500 uppercase">Tổng nhân sự Trường</div>
                <div className="text-2xl font-extrabold text-blue-950 mt-1">84 CBGVNV</div>
                <div className="text-[11px] text-slate-600 mt-1">01 HT, 02 PHT, 75 GV, 03 VC hỗ trợ, 03 HĐLĐ</div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <div className="text-[11px] font-bold text-slate-500 uppercase">Cơ cấu Tổ & Lớp học</div>
                <div className="text-2xl font-extrabold text-emerald-700 mt-1">07 Tổ • 33 Lớp</div>
                <div className="text-[11px] text-slate-600 mt-1">06 Tổ CM + 01 Tổ Văn phòng (10A1–12A11)</div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <div className="text-[11px] font-bold text-slate-500 uppercase">Thang điểm đánh giá</div>
                <div className="text-2xl font-extrabold text-amber-600 mt-1">30A + 70B = 100đ</div>
                <div className="text-[11px] text-slate-600 mt-1">KPI = SL×20% + CL×65% + TĐ×15%</div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <div className="text-[11px] font-bold text-slate-500 uppercase">Trần HTXS (Điều 26)</div>
                <div className="text-2xl font-extrabold text-indigo-700 mt-1">
                  {data.schoolHTXS ? 'Tối đa 25% [N÷5]' : 'Tối đa 20% [N÷6]'}
                </div>
                <div className="text-[11px] text-slate-600 mt-1">Chia theo 3 nhóm tương đồng + tổng hợp riêng HĐLĐ</div>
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
                    • <strong>Phó Hiệu trưởng Nguyễn Thị Nhàn (sinh hoạt Tổ Ngữ văn):</strong> Phụ trách <strong>03 Tổ (Ngữ văn, Tiếng Anh, Văn phòng)</strong> — trực tiếp đánh giá 03 Tổ trưởng phụ trách và thẩm định kết quả cả tổ.
                  </li>
                  <li>
                    • <strong>Phó Hiệu trưởng Nguyễn Văn Nam (sinh hoạt Tổ Hóa - Sinh):</strong> Phụ trách <strong>03 Tổ (Toán - Tin, Hóa - Sinh, Sử - Địa - GDKT&PL - TD - QPAN)</strong> — trực tiếp đánh giá 03 Tổ trưởng phụ trách và thẩm định kết quả cả tổ.
                  </li>
                  <li>
                    • <strong>Tổ trưởng chuyên môn & Tổ trưởng Văn phòng:</strong> Trực tiếp giao việc và chấm điểm từng Phó Tổ trưởng, Giáo viên, Nhân viên và HĐLĐ thuộc tổ (không chấm Hiệu trưởng và Phó Hiệu trưởng sinh hoạt tại tổ).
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
          </div>
        )}

        {/* ==================================================================== */}
        {/* PHÂN HỆ 2: KPI QUÝ (BIỂU MẪU 02 & BIỂU MẪU 03)                       */}
        {/* ==================================================================== */}
        {activeTab === 'quarterly' && (
          <div className="space-y-4">
            {/* Thanh chọn Tổ, Nhân sự và Quý đánh giá */}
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

              {/* Thông tin nhiệm vụ & trạng thái phân quyền chấm */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <span className="font-extrabold text-blue-950">{activeStaff.name}</span> •{' '}
                  <span className="text-slate-600">{activeStaff.specialTask}</span>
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
                    onClick={handleExportBM03Word}
                    className="px-3 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Xuất BM 03 (.doc)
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
                    Biểu mẫu 03 — Bảng theo dõi & tính điểm Quý {selectedQuarter}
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

                          {/* Cột Viên chức tự chấm (Rộng rõ 3 chữ số 100) */}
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

                          {/* Cột Người đánh giá chấm (Rộng rõ 3 chữ số 100) */}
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

                          {/* Cột KPI & Điểm đạt */}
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
            {/* Bảng thống kê 3 nhóm tương đồng & giới hạn trần 20% - 25% */}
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
                  { g: 1, name: 'Nhóm 1: Phó Hiệu trưởng, Tổ trưởng, Tổ phó' },
                  { g: 2, name: 'Nhóm 2: Giáo viên không giữ chức vụ quản lý' },
                  { g: 3, name: 'Nhóm 3: Viên chức hỗ trợ, phục vụ (không quản lý)' },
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

            {/* Chấm Tiêu chí chung (Biểu mẫu 07 - 30 điểm) cho hồ sơ đang chọn */}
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

            {/* Bảng chấm chi tiết Mẫu TC-06 của tổ đang chọn */}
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
        {/* PHÂN HỆ 5: XUẤT BIỂU MẪU WORD (.DOC) CHUẨN HÀNH CHÍNH                */}
        {/* ==================================================================== */}
        {activeTab === 'export' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between gap-3">
              <div>
                <h3 className="text-sm font-extrabold text-blue-950">Biểu mẫu 03 — Bảng tính điểm Quý {selectedQuarter}</h3>
                <p className="text-xs text-slate-600 mt-1">
                  Xuất bảng theo dõi và tính điểm quý của <strong>{activeStaff.name}</strong> ra tệp Microsoft Word (.doc) để lưu hồ sơ hoặc điền điểm rồi nhập ngược lại hệ thống.
                </p>
              </div>
              <button
                type="button"
                onClick={handleExportBM03Word}
                className="w-full py-2.5 px-4 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-extrabold flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Tải Biểu mẫu 03 (.doc)
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between gap-3">
              <div>
                <h3 className="text-sm font-extrabold text-blue-950">Biểu mẫu 06 — Tổng hợp xếp loại 84 CBGVNV</h3>
                <p className="text-xs text-slate-600 mt-1">
                  Xuất bảng tổng hợp kết quả xếp loại chất lượng viên chức toàn Trường phân chia theo 03 nhóm nhiệm vụ tương đồng & HĐLĐ (Điều 26).
                </p>
              </div>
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
                        <td class="center">Nhóm ${m.staff.group}</td>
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
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Tải Biểu mẫu 06 toàn Trường (.doc)
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between gap-3">
              <div>
                <h3 className="text-sm font-extrabold text-blue-950">Mẫu TC-05 — Tổng hợp xếp loại 07 Tổ</h3>
                <p className="text-xs text-slate-600 mt-1">
                  Xuất bảng tổng hợp kết quả đánh giá, công nhận xếp loại chất lượng 06 Tổ chuyên môn và 01 Tổ Văn phòng năm học 2026 – 2027.
                </p>
              </div>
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
                className="w-full py-2.5 px-4 rounded-xl bg-indigo-800 hover:bg-indigo-700 text-white text-xs font-extrabold flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Tải Mẫu TC-05 (.doc)
              </button>
            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* PHÂN HỆ 6: HỒ SƠ & QUẢN TRỊ CLOUD (ĐẦY ĐỦ 84 CBGVNV + LỌC THEO TỔ)  */}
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
                        appendAuditLog('Quản trị Admin', 'Khôi phục dữ liệu gốc 84 CBGVNV', 'Toàn hệ thống', 'Khởi tạo lại danh mục chuẩn 2026-2027');
                        showToast('Đã khôi phục dữ liệu gốc chuẩn 84 CBGVNV & 33 lớp học!');
                      }}
                      className="px-3.5 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-extrabold flex items-center gap-1.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Khôi phục dữ liệu gốc 84 CBGVNV
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Bảng danh sách CBGVNV trong phạm vi quản lý (Đủ 84 người cho Admin/HT + bộ lọc theo Tổ) */}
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

              <div className="overflow-x-auto max-h-[540px] border border-slate-200 rounded-xl">
                <table className="w-full text-xs border-collapse">
                  <thead className="sticky top-0 bg-slate-900 text-white">
                    <tr>
                      <th className="p-2.5 text-center w-12">TT</th>
                      <th className="p-2.5 text-left">Họ và tên</th>
                      <th className="p-2.5 text-left">Tổ công tác</th>
                      <th className="p-2.5 text-left">Chức vụ / Môn</th>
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
                          <td className="p-2 text-slate-600">{st.role}</td>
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
