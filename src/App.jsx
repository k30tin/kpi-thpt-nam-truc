import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Users,
  Award,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Printer,
  ShieldCheck,
  Download,
  Lock,
  Unlock,
  Search,
  Plus,
  Trash2,
  RefreshCw,
  LogOut,
  KeyRound,
  UserCheck,
  Cloud,
  CloudUpload,
  CloudDownload,
  CheckCircle,
  AlertTriangle,
  Eye,
  Upload,
  FolderOpen,
  FileSpreadsheet,
  Sliders,
  X,
  Building2,
  History,
  Calendar,
  Filter,
} from 'lucide-react';

// ============================================================================
// CẤU HÌNH KẾT NỐI CƠ SỞ DỮ LIỆU TẬP TRUNG (GOOGLE SHEETS APPS SCRIPT)
// ============================================================================
const STORAGE_KEY_V2 = 'thpt_namtruc_kpi_v11_pht_depthead_auditlog';
const CLOUD_URL_KEY = 'thpt_namtruc_kpi_cloud_url';
const AUTH_SESSION_KEY = 'thpt_namtruc_kpi_auth_session_v3';
const DEFAULT_CLOUD_API_URL = 'https://script.google.com/macros/s/AKfycbxfBqD0ki3X19YJO4lzpy8_oYMtxsYijbyYD0Dl6PwQYeBWMsGX64ZAA6ukKkub1MPV/exec';

// ============================================================================
// 1. DANH MỤC 07 TỔ & PHÂN CÔNG PHỤ TRÁCH CỦA BAN GIÁM HIỆU
// ============================================================================
const DEPARTMENTS = [
  { id: 'TOAN_TIN', name: 'Tổ Toán - Tin', shortName: 'Toán - Tin', hasCM12: false, phtInCharge: 'Nguyễn Văn Nam (PHT)', leaderId: 2 },
  { id: 'NGU_VAN', name: 'Tổ Ngữ văn', shortName: 'Ngữ văn', hasCM12: false, phtInCharge: 'Nguyễn Thị Nhàn (PHT)', leaderId: 3 },
  { id: 'TIENG_ANH', name: 'Tổ Tiếng Anh', shortName: 'Tiếng Anh', hasCM12: false, phtInCharge: 'Nguyễn Thị Nhàn (PHT)', leaderId: 3 },
  { id: 'VAT_LY_CN', name: 'Tổ Vật lý - CN', shortName: 'Vật lý - CN', hasCM12: false, phtInCharge: 'Đào Văn Duẩn (HT)', leaderId: 1 },
  { id: 'HOA_SINH', name: 'Tổ Hóa - Sinh', shortName: 'Hóa - Sinh', hasCM12: false, phtInCharge: 'Nguyễn Văn Nam (PHT)', leaderId: 2 },
  { id: 'SU_DIA_GDCD', name: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', shortName: 'Sử - Địa - GDCD - TD', hasCM12: false, phtInCharge: 'Nguyễn Văn Nam (PHT)', leaderId: 2 },
  { id: 'VAN_PHONG', name: 'Tổ Văn phòng', shortName: 'Văn phòng', hasCM12: false, phtInCharge: 'Nguyễn Thị Nhàn (PHT)', leaderId: 3 },
];

// Phân công phụ trách tổ của Ban Giám hiệu:
// - Hiệu trưởng Đào Văn Duẩn (id: 1): Phụ trách Tổ Vật lý - CN & phê duyệt toàn Trường
// - PHT Nguyễn Văn Nam (id: 2): Phụ trách Tổ Toán - Tin, Tổ Hóa - Sinh, Tổ Sử - Địa - GDKT&PL - TD - QPAN (Tổng hợp)
// - PHT Nguyễn Thị Nhàn (id: 3): Phụ trách Tổ Ngữ văn, Tổ Tiếng Anh, Tổ Văn phòng
const BGH_DEPT_CHARGE = {
  1: ['VAT_LY_CN'],
  2: ['TOAN_TIN', 'HOA_SINH', 'SU_DIA_GDCD'],
  3: ['NGU_VAN', 'TIENG_ANH', 'VAN_PHONG'],
};

const isVicePrincipalStaff = (staff) =>
  Boolean(staff && (staff.role === 'Phó Hiệu trưởng' || staff.id === 2 || staff.id === 3));

const isDeptHeadStaff = (staff) =>
  Boolean(staff && staff.role.includes('Tổ trưởng') && !staff.role.includes('Phó Tổ trưởng'));

// Tài khoản Quản trị kỹ thuật hệ thống độc lập (không tính vào 84 CBGVNV & trần 20%-25%)
const ADMIN_ACCOUNT = {
  id: 0,
  name: 'Quản trị hệ thống (Admin)',
  email: 'admin.thptnamtruc@gmail.com',
  dept: 'VAN_PHONG',
  role: 'Quản trị hệ thống (Admin)',
  vtvlCode: 'ADMIN-SYS',
  group: -1,
  subject: 'Quản trị kỹ thuật & CSDL',
  isPartyMember: false,
  isAdmin: true,
};

// ============================================================================
// 2. DANH SÁCH 84 CÁN BỘ, GIÁO VIÊN, NHÂN VIÊN TRƯỜNG THPT NAM TRỰC (2026-2027)
// ============================================================================
const STAFF_DATA = [
  // I. BAN GIÁM HIỆU (3)
  { id: 1, name: 'Đào Văn Duẩn', email: 'daovanduan.namtruc@gmail.com', dept: 'VAT_LY_CN', role: 'Hiệu trưởng', vtvlCode: 'VCQL 01/GD-THPT', group: 0, subject: 'Vật lí', isPartyMember: true },
  { id: 2, name: 'Nguyễn Văn Nam', email: 'nguyenvannam.namtruc@gmail.com', dept: 'HOA_SINH', role: 'Phó Hiệu trưởng', vtvlCode: 'VCQL 02/GD-THPT', group: 1, subject: 'Hóa học', isPartyMember: true },
  { id: 3, name: 'Nguyễn Thị Nhàn', email: 'nguyenthinhan.namtruc@gmail.com', dept: 'NGU_VAN', role: 'Phó Hiệu trưởng', vtvlCode: 'VCQL 02/GD-THPT', group: 1, subject: 'Ngữ văn', isPartyMember: true },

  // II. TỔ TOÁN - TIN (13)
  { id: 4, name: 'Đỗ Hải Thu', email: 'dohaithu.namtruc@gmail.com', dept: 'TOAN_TIN', role: 'Tổ trưởng CM', vtvlCode: 'VCQL 03/GD-THPT', group: 1, subject: 'Toán', isPartyMember: true },
  { id: 5, name: 'Vũ Đức Đoàn', email: 'vuducdoan.namtruc@gmail.com', dept: 'TOAN_TIN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Toán', isPartyMember: false },
  { id: 6, name: 'Đoàn Thị Hậu', email: 'doanthihau.namtruc@gmail.com', dept: 'TOAN_TIN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Toán', isPartyMember: true },
  { id: 7, name: 'Tô Thị Huệ', email: 'tothihue.namtruc@gmail.com', dept: 'TOAN_TIN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Toán', isPartyMember: true },
  { id: 8, name: 'Trần Thị Minh Ngọc', email: 'tranthiminhngoc.namtruc@gmail.com', dept: 'TOAN_TIN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Toán', isPartyMember: true },
  { id: 9, name: 'Cao Thị Thắm', email: 'caothitham.namtruc@gmail.com', dept: 'TOAN_TIN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Toán', isPartyMember: false },
  { id: 10, name: 'Bùi Thị Thủy', email: 'buithithuy.namtruc@gmail.com', dept: 'TOAN_TIN', role: 'Phó Tổ trưởng CM', vtvlCode: 'VCQL 04/GD-THPT', group: 1, subject: 'Toán', isPartyMember: true },
  { id: 11, name: 'Trần Thanh Tùng', email: 'tranthanhtung.namtruc@gmail.com', dept: 'TOAN_TIN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Toán', isPartyMember: false },
  { id: 12, name: 'Đặng Quang Bốn', email: 'dangquangbon.namtruc@gmail.com', dept: 'TOAN_TIN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Tin học', isPartyMember: true },
  { id: 13, name: 'Nguyễn Thị Ngọc', email: 'nguyenthingoc.namtruc@gmail.com', dept: 'TOAN_TIN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Tin học', isPartyMember: false },
  { id: 14, name: 'Nguyễn Thị Thanh', email: 'nguyenthithanh.namtruc@gmail.com', dept: 'TOAN_TIN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Tin học', isPartyMember: false },
  { id: 15, name: 'Hoàng Quốc Việt', email: 'hoangquocviet.namtruc@gmail.com', dept: 'TOAN_TIN', role: 'Phó Tổ trưởng CM', vtvlCode: 'VCQL 04/GD-THPT', group: 1, subject: 'Tin học', isPartyMember: true },
  { id: 16, name: 'Đàm Thuý Vinh', email: 'damthuyvinh.namtruc@gmail.com', dept: 'TOAN_TIN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Tin học', isPartyMember: true },

  // III. TỔ NGỮ VĂN (11)
  { id: 17, name: 'Trần Thị Thìn', email: 'tranthithin.namtruc@gmail.com', dept: 'NGU_VAN', role: 'Tổ trưởng CM', vtvlCode: 'VCQL 03/GD-THPT', group: 1, subject: 'Ngữ văn', isPartyMember: true },
  { id: 18, name: 'Mai Thu Đông', email: 'maithudong.namtruc@gmail.com', dept: 'NGU_VAN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Ngữ văn', isPartyMember: true },
  { id: 19, name: 'Lê Thị Ánh Tuyết', email: 'lethianhtuyet.namtruc@gmail.com', dept: 'NGU_VAN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Ngữ văn', isPartyMember: true },
  { id: 20, name: 'Trần Thị Xuân Nhiệm', email: 'tranthixuannhiem.namtruc@gmail.com', dept: 'NGU_VAN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Ngữ văn', isPartyMember: false },
  { id: 21, name: 'Vũ Thị Hoài', email: 'vuthihoai.namtruc@gmail.com', dept: 'NGU_VAN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Ngữ văn', isPartyMember: true },
  { id: 22, name: 'Nguyễn Thị Vân', email: 'nguyenthivan.namtruc@gmail.com', dept: 'NGU_VAN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Ngữ văn', isPartyMember: true },
  { id: 23, name: 'Lương Thị Phương', email: 'luongthiphuong.namtruc@gmail.com', dept: 'NGU_VAN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Ngữ văn', isPartyMember: false },
  { id: 24, name: 'Trần Thị Khánh Linh', email: 'tranthikhanhlinh.namtruc@gmail.com', dept: 'NGU_VAN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Ngữ văn', isPartyMember: false },
  { id: 25, name: 'Nguyễn Thị Hoa', email: 'nguyenthihoa.namtruc@gmail.com', dept: 'NGU_VAN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Ngữ văn', isPartyMember: true },
  { id: 26, name: 'Lê Kiêm Huyền', email: 'lekiemhuyen.namtruc@gmail.com', dept: 'NGU_VAN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Ngữ văn', isPartyMember: false },
  { id: 27, name: 'Vũ Thị Hiền', email: 'vuthihien.namtruc@gmail.com', dept: 'NGU_VAN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Ngữ văn', isPartyMember: false },

  // IV. TỔ TIẾNG ANH (8)
  { id: 28, name: 'Trần Thị Hạnh', email: 'tranthihanh.namtruc@gmail.com', dept: 'TIENG_ANH', role: 'Tổ trưởng CM', vtvlCode: 'VCQL 03/GD-THPT', group: 1, subject: 'Tiếng Anh', isPartyMember: true },
  { id: 29, name: 'Trần Thanh Mai', email: 'tranthanhmai.namtruc@gmail.com', dept: 'TIENG_ANH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Tiếng Anh', isPartyMember: true },
  { id: 30, name: 'Nguyễn Ngọc Hà', email: 'nguyenngocha.namtruc@gmail.com', dept: 'TIENG_ANH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Tiếng Anh', isPartyMember: false },
  { id: 31, name: 'Trần Thị Nhung', email: 'tranthinhung.namtruc@gmail.com', dept: 'TIENG_ANH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Tiếng Anh', isPartyMember: false },
  { id: 32, name: 'Vũ Thị Thúy', email: 'vuthithuy.namtruc@gmail.com', dept: 'TIENG_ANH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Tiếng Anh', isPartyMember: true },
  { id: 33, name: 'Nguyễn Thị Thư', email: 'nguyenthithu.namtruc@gmail.com', dept: 'TIENG_ANH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Tiếng Anh', isPartyMember: false },
  { id: 34, name: 'Trần Thị Hải Ly', email: 'tranthihaily.namtruc@gmail.com', dept: 'TIENG_ANH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Tiếng Anh', isPartyMember: false },
  { id: 35, name: 'Nguyễn Thị Mai Thu', email: 'nguyenthimaithu.namtruc@gmail.com', dept: 'TIENG_ANH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Tiếng Anh', isPartyMember: false },

  // V. TỔ VẬT LÝ - CN (12)
  { id: 36, name: 'Đoàn Văn Doanh', email: 'doanvandoanh.namtruc@gmail.com', dept: 'VAT_LY_CN', role: 'Tổ trưởng CM', vtvlCode: 'VCQL 03/GD-THPT', group: 1, subject: 'Vật lí', isPartyMember: true },
  { id: 37, name: 'Vũ Thị Minh Ngọc', email: 'vuthiminhngoc.namtruc@gmail.com', dept: 'VAT_LY_CN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Vật lí', isPartyMember: true },
  { id: 38, name: 'Trần Văn Toan', email: 'tranvantoan.namtruc@gmail.com', dept: 'VAT_LY_CN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Vật lí', isPartyMember: true },
  { id: 39, name: 'Vũ Hữu Ích', email: 'vuhuuich.namtruc@gmail.com', dept: 'VAT_LY_CN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Vật lí', isPartyMember: false },
  { id: 40, name: 'Nguyễn Thị Bích', email: 'nguyenthibich.namtruc@gmail.com', dept: 'VAT_LY_CN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Vật lí', isPartyMember: true },
  { id: 41, name: 'Nguyễn Thị Phượng', email: 'nguyenthiphuong.namtruc@gmail.com', dept: 'VAT_LY_CN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Vật lí', isPartyMember: false },
  { id: 42, name: 'Đoàn Thị Mơ', email: 'doanthimo.namtruc@gmail.com', dept: 'VAT_LY_CN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Vật lí', isPartyMember: false },
  { id: 43, name: 'Nguyễn Lệ Thủy', email: 'nguyenlethuy.namtruc@gmail.com', dept: 'VAT_LY_CN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Vật lí', isPartyMember: true },
  { id: 44, name: 'Trần Thị Ngân', email: 'tranthingan.namtruc@gmail.com', dept: 'VAT_LY_CN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Vật lí', isPartyMember: false },
  { id: 45, name: 'Trần Thị Xuyến', email: 'tranthixuyen.namtruc@gmail.com', dept: 'VAT_LY_CN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Vật lí', isPartyMember: false },
  { id: 46, name: 'Đoàn Văn Ngư', email: 'doanvanngu.namtruc@gmail.com', dept: 'VAT_LY_CN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Công nghệ', isPartyMember: true },
  { id: 47, name: 'Đoàn Thị Phương', email: 'doanthiphuong.namtruc@gmail.com', dept: 'VAT_LY_CN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Công nghệ', isPartyMember: false },

  // VI. TỔ HÓA - SINH (12)
  { id: 48, name: 'Trần Thị Dừa', email: 'tranthidua.namtruc@gmail.com', dept: 'HOA_SINH', role: 'Tổ trưởng CM', vtvlCode: 'VCQL 03/GD-THPT', group: 1, subject: 'Hóa học', isPartyMember: true },
  { id: 49, name: 'Triệu Thị Hảo', email: 'trieuthihao.namtruc@gmail.com', dept: 'HOA_SINH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Hóa học', isPartyMember: false },
  { id: 50, name: 'Trần Thị Dung', email: 'tranthidung.namtruc@gmail.com', dept: 'HOA_SINH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Hóa học', isPartyMember: true },
  { id: 51, name: 'Trương Thị Nga', email: 'truongthinga.namtruc@gmail.com', dept: 'HOA_SINH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Hóa học', isPartyMember: false },
  { id: 52, name: 'Trần Văn Ngọc', email: 'tranvanngoc.namtruc@gmail.com', dept: 'HOA_SINH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Hóa học', isPartyMember: true },
  { id: 53, name: 'Vũ Ngọc Ánh', email: 'vungocanh.namtruc@gmail.com', dept: 'HOA_SINH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Hóa học', isPartyMember: true },
  { id: 54, name: 'Hoàng Văn Đoàn', email: 'hoangvandoan.namtruc@gmail.com', dept: 'HOA_SINH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Hóa học', isPartyMember: false },
  { id: 55, name: 'Trần Văn Chiêm', email: 'tranvanchiem.namtruc@gmail.com', dept: 'HOA_SINH', role: 'Phó Tổ trưởng CM', vtvlCode: 'VCQL 04/GD-THPT', group: 1, subject: 'Sinh học', isPartyMember: true },
  { id: 56, name: 'Trần Thị Tho', email: 'tranthitho.namtruc@gmail.com', dept: 'HOA_SINH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Sinh học', isPartyMember: true },
  { id: 57, name: 'Đặng Thị Huệ', email: 'dangthihue.namtruc@gmail.com', dept: 'HOA_SINH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Sinh học', isPartyMember: false },
  { id: 58, name: 'Nguyễn Như Quỳnh', email: 'nguyennhuquynh.namtruc@gmail.com', dept: 'HOA_SINH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Sinh học', isPartyMember: true },
  { id: 59, name: 'Vũ Thị Nhàn', email: 'vuthinhan.namtruc@gmail.com', dept: 'HOA_SINH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Sinh học', isPartyMember: false },

  // VII. TỔ SỬ - ĐỊA - GDKT&PL - TD - QPAN (17)
  { id: 60, name: 'Nguyễn Thị Thu Hương', email: 'nguyenthithuhuong.namtruc@gmail.com', dept: 'SU_DIA_GDCD', role: 'Tổ trưởng CM', vtvlCode: 'VCQL 03/GD-THPT', group: 1, subject: 'Lịch sử', isPartyMember: true },
  { id: 61, name: 'Đỗ Thị Yến', email: 'dothiyen.namtruc@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Lịch sử', isPartyMember: true },
  { id: 62, name: 'Lê Thị Xuân Thu', email: 'lethixuanthu.namtruc@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Lịch sử', isPartyMember: true },
  { id: 63, name: 'Lê Thị Mây', email: 'lethimay.namtruc@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Lịch sử', isPartyMember: false },
  { id: 64, name: 'Trần Thị Phương Thảo', email: 'tranthiphuongthao.namtruc@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Lịch sử', isPartyMember: false },
  { id: 65, name: 'Trần Quang Phụng', email: 'tranquangphung.namtruc@gmail.com', dept: 'SU_DIA_GDCD', role: 'Phó Tổ trưởng CM', vtvlCode: 'VCQL 04/GD-THPT', group: 1, subject: 'Địa lí', isPartyMember: true },
  { id: 66, name: 'Nguyễn Thị Trang', email: 'nguyenthitrang.namtruc@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Địa lí', isPartyMember: false },
  { id: 67, name: 'Lưu Thị Nga', email: 'luuthinga.namtruc@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Địa lí', isPartyMember: false },
  { id: 68, name: 'Phạm Thị Loan', email: 'phamthiloan.namtruc@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'GDKT&PL', isPartyMember: true },
  { id: 69, name: 'Vũ Thị Hồng Gấm', email: 'vuthihonggam.namtruc@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'GDKT&PL', isPartyMember: true },
  { id: 70, name: 'Trần Công Đắc', email: 'trancongdac.namtruc@gmail.com', dept: 'SU_DIA_GDCD', role: 'Phó Tổ trưởng CM', vtvlCode: 'VCQL 04/GD-THPT', group: 1, subject: 'GDTC', isPartyMember: true },
  { id: 71, name: 'Đoàn Văn Hiện', email: 'doanvanhien.namtruc@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'GDTC', isPartyMember: false },
  { id: 72, name: 'Mai Thị Thanh', email: 'maithithanh.namtruc@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'GDTC', isPartyMember: false },
  { id: 73, name: 'Đỗ Văn Ngợi', email: 'dovanngoi.namtruc@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'GDTC', isPartyMember: true },
  { id: 74, name: 'Trần Thị Thanh Thúy', email: 'tranthithanhthuy.namtruc@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'GDTC', isPartyMember: true },
  { id: 75, name: 'Lê Xuân Tiến', email: 'lexuantien.namtruc@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'GDQP&AN', isPartyMember: true },
  { id: 76, name: 'Đoàn Thị Hoa', email: 'doanthihoa.namtruc@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'GDQP&AN', isPartyMember: false },

  // VIII. TỔ VĂN PHÒNG - ĐỦ 08 VỊ TRÍ THEO QĐ 5464 & QĐ 173 (8)
  { id: 77, name: 'Lê Thị Thịnh', email: 'lethithinh.namtruc@gmail.com', dept: 'VAN_PHONG', role: 'Tổ trưởng Tổ Văn phòng (Kế toán)', vtvlCode: 'VCHT12/GD-THPT', group: 1, subject: 'Kế toán (Bậc 3)', isPartyMember: true },
  { id: 78, name: 'Bùi Thu Hà', email: 'buithuha.namtruc@gmail.com', dept: 'VAN_PHONG', role: 'Nhân viên Thiết bị, thí nghiệm', vtvlCode: 'VCHT04/GD-THPT', group: 3, subject: 'Thiết bị, TN (Bậc 3)', isPartyMember: false },
  { id: 79, name: 'Vũ Thị Phượng', email: 'vuthiphuong.namtruc@gmail.com', dept: 'VAN_PHONG', role: 'Nhân viên Y tế trường học', vtvlCode: 'VCHT06/GD-THPT', group: 3, subject: 'Y tế trường học (Bậc 2)', isPartyMember: false },
  { id: 80, name: 'Nguyễn Thị Mai', email: 'nguyenthimai.namtruc@gmail.com', dept: 'VAN_PHONG', role: 'Nhân viên Văn thư kiêm Thủ quỹ, Giáo vụ', vtvlCode: 'VCHT14/GD-THPT', group: 3, subject: 'Văn thư - Thủ quỹ (Bậc 3)', isPartyMember: true },
  { id: 81, name: 'Trần Văn Năm', email: 'tranvannam.namtruc@gmail.com', dept: 'VAN_PHONG', role: 'Nhân viên Bảo vệ (HĐ)', vtvlCode: 'HĐ (NĐ 111/2022)', group: 4, subject: 'Bảo vệ trụ sở', isPartyMember: false },
  { id: 82, name: 'Lê Anh Vũ', email: 'leanhvu.namtruc@gmail.com', dept: 'VAN_PHONG', role: 'Nhân viên Bảo vệ (HĐ)', vtvlCode: 'HĐ (NĐ 111/2022)', group: 4, subject: 'Bảo vệ trụ sở', isPartyMember: false },
  { id: 83, name: 'Đặng Tất Thắng', email: 'dangtatthang.namtruc@gmail.com', dept: 'VAN_PHONG', role: 'Nhân viên Phục vụ (HĐ)', vtvlCode: 'HĐ (NĐ 111/2022)', group: 4, subject: 'Phục vụ / Tạp vụ', isPartyMember: false },
  { id: 84, name: 'Vũ Thị Minh Nguyệt', email: 'vuthiminhnguyet.namtruc@gmail.com', dept: 'VAN_PHONG', role: 'Nhân viên Thư viện', vtvlCode: 'VCHT07/GD-THPT', group: 3, subject: 'Thư viện viên (Bậc 3)', isPartyMember: false },
];

const LOGIN_ACCOUNTS = [ADMIN_ACCOUNT, ...STAFF_DATA];

// ============================================================================
// 3. DỮ LIỆU PHÂN CÔNG CHUYÊN MÔN, 33 GVCN, CHUYÊN ĐỀ AI & KHKT/STEM (2026-2027)
// ============================================================================
const PCCM_ENTRIES = [
  { id: 1, name: 'Đào Văn Duẩn', subject: 'Vật lí', classes: 'HĐTN-HN Khối 11 (01 lớp)', periods: 3, homeroomClass: '', concurrent: 'Hiệu trưởng (15t quy đổi), Dạy HĐTN-HN K11 (3t)' },
  { id: 2, name: 'Nguyễn Văn Nam', subject: 'Hóa học', classes: '12A2', periods: 3, homeroomClass: '', concurrent: 'Phó Hiệu trưởng (13t quy đổi)' },
  { id: 3, name: 'Nguyễn Thị Nhàn', subject: 'Ngữ văn', classes: 'HĐTN-HN Khối 11 (01 lớp)', periods: 3, homeroomClass: '', concurrent: 'Phó Hiệu trưởng (13t), Tư vấn tâm lý (2t), HĐTN-HN K11 (3t)' },

  // Tổ Toán - Tin (nhóm Tin học đã cập nhật chuyên đề AI HK1)
  { id: 4, name: 'Đỗ Hải Thu', subject: 'Toán', classes: '10A6, 12A7, 12A10; 11A5 (HKI)', periods: 14, homeroomClass: '', concurrent: 'Tổ trưởng CM Toán - Tin (3t)' },
  { id: 5, name: 'Vũ Đức Đoàn', subject: 'Toán', classes: '10A8, 10A9, 11A4, 11A7', periods: 16, homeroomClass: '', concurrent: '' },
  { id: 6, name: 'Đoàn Thị Hậu', subject: 'Toán', classes: '11A3, 11A9, 12A4, 12A5', periods: 16, homeroomClass: '', concurrent: '' },
  { id: 7, name: 'Tô Thị Huệ', subject: 'Toán', classes: '10A2, 12A2, 12A8', periods: 12, homeroomClass: '12A2', concurrent: 'GVCN 12A2 (4t)' },
  { id: 8, name: 'Trần Thị Minh Ngọc', subject: 'Toán', classes: '11A10, 12A1, 12A3', periods: 12, homeroomClass: '', concurrent: 'Bồi dưỡng HSG Toán (2t)' },
  { id: 9, name: 'Cao Thị Thắm', subject: 'Toán', classes: '11A1, 11A6, 12A6, 12A11', periods: 15, homeroomClass: '', concurrent: 'Rà soát Hồ sơ chuyên môn (0.5t)' },
  { id: 10, name: 'Bùi Thị Thủy', subject: 'Toán', classes: '10A1, 10A4, 11A2', periods: 12, homeroomClass: '10A1', concurrent: 'Phó Tổ trưởng CM (1t), GVCN 10A1 (4t)' },
  { id: 11, name: 'Trần Thanh Tùng', subject: 'Toán', classes: '10A3, 10A5, 10A7, 12A9', periods: 16, homeroomClass: '', concurrent: '' },
  { id: 12, name: 'Đặng Quang Bốn', subject: 'Tin học', classes: 'Tin: 10A3, 10A4, 11A3, 12A3, 12A5; Chuyên đề AI: 12A1–12A5 (5 lớp)', periods: 15, homeroomClass: '', concurrent: 'Giáo vụ (4t) & Thư ký Hội đồng' },
  { id: 13, name: 'Nguyễn Thị Ngọc', subject: 'Tin học', classes: 'Tin: 10A5, 10A11, 11A11, 12A10; Chuyên đề AI: 10A9–10A11, 12A6; Tr.N: 10A10', periods: 15, homeroomClass: '', concurrent: 'CLB (1t), Hồ sơ CM & KTNT (0.5t), Con nhỏ (3t)' },
  { id: 14, name: 'Nguyễn Thị Thanh', subject: 'Tin học', classes: 'Tin: 10A2, 10A6, 11A4, 12A7, 12A11; Chuyên đề AI: 10A1–10A8 (8 lớp); Tr.N: 12A1', periods: 19, homeroomClass: '', concurrent: '' },
  { id: 15, name: 'Hoàng Quốc Việt', subject: 'Tin học', classes: 'Tin: 10A1, 11A1, 12A1, 12A2; Chuyên đề AI: 12A7–12A11 (5 lớp)', periods: 15, homeroomClass: '', concurrent: 'Phó TTCM (1t), Phụ trách CNTT (3t), Bồi dưỡng HSG Tin (2t)' },
  { id: 16, name: 'Đàm Thuý Vinh', subject: 'Tin học', classes: 'Tin: 10A10, 11A2, 12A4, 12A6; Chuyên đề AI: 11A1–11A11 (11 lớp)', periods: 19, homeroomClass: '10A10', concurrent: 'GVCN 10A10 (4t); Hướng dẫn Dự án STEM cấp Tỉnh (QĐ 238/QĐ-THPTNT: Web Quản lí nề nếp - thi đua AI)' },

  // Tổ Ngữ văn
  { id: 17, name: 'Trần Thị Thìn', subject: 'Ngữ văn', classes: '11A7, 12A2, 12A6', periods: 9, homeroomClass: '12A6', concurrent: 'TTCM Ngữ văn (3t), GVCN 12A6 (4t), Hướng dẫn Dự án KHKT cấp Tỉnh (QĐ 238/QĐ-THPTNT: Chatbot AI), GDĐP (0.2t)' },
  { id: 18, name: 'Mai Thu Đông', subject: 'Ngữ văn', classes: '11A5, 11A8, 11A9', periods: 9, homeroomClass: '', concurrent: 'Dạy HĐTN-HN 10A4, 10A5 (6t)' },
  { id: 19, name: 'Lê Thị Ánh Tuyết', subject: 'Ngữ văn', classes: '10A4, 10A7, 12A5', periods: 9, homeroomClass: '10A7', concurrent: 'GVCN 10A7 (4t), GDĐP 08 lớp (2t)' },
  { id: 20, name: 'Trần Thị Xuân Nhiệm', subject: 'Ngữ văn', classes: '10A1, 10A8, 12A7', periods: 9, homeroomClass: '12A7', concurrent: 'GVCN 12A7 (4t), CLB (1t), GDĐP 07 lớp (1.8t)' },
  { id: 21, name: 'Vũ Thị Hoài', subject: 'Ngữ văn', classes: '10A9, 12A8, 12A10', periods: 10, homeroomClass: '10A9', concurrent: 'GVCN 10A9 (4t), GDĐP 06 lớp (1.5t)' },
  { id: 22, name: 'Nguyễn Thị Vân', subject: 'Ngữ văn', classes: '10A6, 12A1, 12A11', periods: 10, homeroomClass: '12A11', concurrent: 'GVCN 12A11 (4t), Bồi dưỡng HSG Ngữ văn (2t)' },
  { id: 23, name: 'Lương Thị Phương', subject: 'Ngữ văn', classes: '10A3, 10A5, 11A1', periods: 9, homeroomClass: '', concurrent: 'HĐTN 10A1, 10A3 (6t), HSTS (1t), Hồ sơ CM (0.5t)' },
  { id: 24, name: 'Trần Thị Khánh Linh', subject: 'Ngữ văn', classes: '10A2, 10A10, 11A3', periods: 9, homeroomClass: '11A3', concurrent: 'GVCN 11A3 (4t), GDĐP 06 lớp (1.5t)' },
  { id: 25, name: 'Nguyễn Thị Hoa', subject: 'Ngữ văn', classes: '11A2, 11A10, 12A4', periods: 9, homeroomClass: '11A10', concurrent: 'GVCN 11A10 (4t), HĐTN 10A2 (3t), Hồ sơ CM (0.5t)' },
  { id: 26, name: 'Lê Kiêm Huyền', subject: 'Ngữ văn', classes: '11A4, 11A6, 11A11', periods: 10, homeroomClass: '11A11', concurrent: 'GVCN 11A11 (4t), HSTS (1t), GDĐP 03 lớp (0.8t)' },
  { id: 27, name: 'Vũ Thị Hiền', subject: 'Ngữ văn', classes: '10A11, 12A3, 12A9', periods: 10, homeroomClass: '10A11', concurrent: 'GVCN 10A11 (4t), Tư vấn tâm lý (2t), GDĐP 02 lớp (0.5t)' },

  // Tổ Tiếng Anh
  { id: 28, name: 'Trần Thị Hạnh', subject: 'Tiếng Anh', classes: '10A3, 10A10, 12A6, 12A11', periods: 12, homeroomClass: '', concurrent: 'TTCM Tiếng Anh (3t), Đội tuyển HSG Tiếng Anh (2t)' },
  { id: 29, name: 'Trần Thanh Mai', subject: 'Tiếng Anh', classes: '10A4, 10A6, 11A4, 11A7, 11A8', periods: 15, homeroomClass: '', concurrent: 'Đội tuyển IELTS (1t)' },
  { id: 30, name: 'Nguyễn Ngọc Hà', subject: 'Tiếng Anh', classes: 'HĐTN-HN: 12A3, 12A7, 12A8, 12A9', periods: 12, homeroomClass: '', concurrent: 'Dạy HĐTN-HN 04 lớp K12 (12t), Đội tuyển IELTS (1t)' },
  { id: 31, name: 'Trần Thị Nhung', subject: 'Tiếng Anh', classes: '11A1, 11A6, 12A7, 12A9', periods: 12, homeroomClass: '11A6', concurrent: 'GVCN 11A6 (4t)' },
  { id: 32, name: 'Vũ Thị Thúy', subject: 'Tiếng Anh', classes: '10A5, 10A7, 12A2, 12A8', periods: 12, homeroomClass: '12A8', concurrent: 'GVCN 12A8 (4t)' },
  { id: 33, name: 'Nguyễn Thị Thư', subject: 'Tiếng Anh', classes: '10A2, 10A8, 11A2, 11A5, 11A10, 11A11', periods: 18, homeroomClass: '', concurrent: 'Dạy đủ/vượt định mức chuẩn' },
  { id: 34, name: 'Trần Thị Hải Ly', subject: 'Tiếng Anh', classes: '11A3, 11A9, 12A1, 12A3', periods: 12, homeroomClass: '', concurrent: 'Hồ sơ CM & Tuyển sinh (1t)' },
  { id: 35, name: 'Nguyễn Thị Mai Thu', subject: 'Tiếng Anh', classes: '10A1, 10A9, 10A11, 12A4, 12A5, 12A10', periods: 18, homeroomClass: '', concurrent: 'Dạy đủ/vượt định mức chuẩn' },

  // Tổ Vật lý - CN
  { id: 36, name: 'Đoàn Văn Doanh', subject: 'Vật lí', classes: '10A6, 10A8, 11A6', periods: 9, homeroomClass: '10A6', concurrent: 'TTCM Vật lý - CN (3t), CLB Vật lí (1t), GVCN 10A6 (4t)' },
  { id: 37, name: 'Vũ Thị Minh Ngọc', subject: 'Vật lí', classes: '10A5, 11A5, 11A8', periods: 9, homeroomClass: '10A5', concurrent: 'GVCN 10A5 (4t), HĐTN 11 (3t), GDĐP (0.2t)' },
  { id: 38, name: 'Trần Văn Toan', subject: 'Vật lí', classes: '10A3, 12A1, 12A8', periods: 9, homeroomClass: '12A1', concurrent: 'Bồi dưỡng HSG Vật lí (2t), GVCN 12A1 (4t)' },
  { id: 39, name: 'Vũ Hữu Ích', subject: 'Vật lí', classes: '11A2, 12A5, 12A7', periods: 8, homeroomClass: '12A5', concurrent: 'GVCN 12A5 (4t), Hồ sơ CM & TS (1.5t), HĐTN 01 lớp (3t)' },
  { id: 40, name: 'Nguyễn Thị Bích', subject: 'Vật lí', classes: '10A4, 10A9, 11A4', periods: 9, homeroomClass: '11A4', concurrent: 'GVCN 11A4 (4t), Hồ sơ CM & TS (1.5t), CLB (1t)' },
  { id: 41, name: 'Nguyễn Thị Phượng', subject: 'Vật lí', classes: '11A3, 12A9, 12A10', periods: 8, homeroomClass: '12A9', concurrent: 'GVCN 12A9 (4t), HĐTN 11 (3t), GDĐP 11 (0.2t)' },
  { id: 42, name: 'Đoàn Thị Mơ', subject: 'Vật lí', classes: '10A7, 10A10, 11A10, 11A11', periods: 10, homeroomClass: '', concurrent: 'HĐTN 02 lớp (6t), GDĐP 03 lớp (0.5t)' },
  { id: 43, name: 'Nguyễn Lệ Thủy', subject: 'Vật lí', classes: '11A1, 12A3, 12A6', periods: 9, homeroomClass: '11A1', concurrent: 'GVCN 11A1 (4t), HĐTN 01 lớp (3t), GDĐP (0.2t)' },
  { id: 44, name: 'Trần Thị Ngân', subject: 'Vật lí', classes: '10A2, 11A7, 11A9', periods: 9, homeroomClass: '11A9', concurrent: 'GVCN 11A9 (4t), HĐTN 01 lớp (3t), GDĐP (0.2t)' },
  { id: 45, name: 'Trần Thị Xuyến', subject: 'Vật lí', classes: '10A1, 12A2, 12A4', periods: 9, homeroomClass: '12A4', concurrent: 'GVCN 12A4 (4t), HĐTN 01 lớp (3t), GDĐP (0.2t)' },
  { id: 46, name: 'Đoàn Văn Ngư', subject: 'Công nghệ', classes: '12A9, 12A10', periods: 4, homeroomClass: '', concurrent: 'Bí thư Đoàn trường (14.5t)' },
  { id: 47, name: 'Đoàn Thị Phương', subject: 'Công nghệ', classes: '10A7, 10A8, 10A9, 10A10; 11A9, 11A10, 11A11; 12A8', periods: 16, homeroomClass: '', concurrent: '' },

  // Tổ Hóa - Sinh
  { id: 48, name: 'Trần Thị Dừa', subject: 'Hóa học', classes: '10A2, 10A8, 11A3, 11A9', periods: 12, homeroomClass: '', concurrent: 'TTCM Hóa - Sinh (3t), Tư vấn tâm lý (2t)' },
  { id: 49, name: 'Triệu Thị Hảo', subject: 'Hóa học', classes: '10A3, 10A11, 11A8, 11A10', periods: 11, homeroomClass: '11A8', concurrent: 'GVCN 11A8 (4t)' },
  { id: 50, name: 'Trần Thị Dung', subject: 'Hóa học', classes: '10A1, 10A9, 12A3, 12A6', periods: 12, homeroomClass: '12A3', concurrent: 'GVCN 12A3 (4t)' },
  { id: 51, name: 'Trương Thị Nga', subject: 'Hóa học', classes: '11A1, 11A5, 12A5, 12A9', periods: 12, homeroomClass: '11A5', concurrent: 'GVCN 11A5 (4t), Hướng dẫn Khởi nghiệp (2t)' },
  { id: 52, name: 'Trần Văn Ngọc', subject: 'Hóa học', classes: '10A4, 10A7, 12A1, 12A7, 12A11', periods: 14, homeroomClass: '', concurrent: 'Bồi dưỡng HSG Hóa học (2t)' },
  { id: 53, name: 'Vũ Ngọc Ánh', subject: 'Hóa học', classes: '11A2, 11A7, 12A4, 12A8', periods: 12, homeroomClass: '', concurrent: 'Dạy HĐTN-HN 10A10 (3t)' },
  { id: 54, name: 'Hoàng Văn Đoàn', subject: 'Hóa học', classes: '10A5, 10A6, 11A4, 11A6', periods: 12, homeroomClass: '', concurrent: 'Dạy HĐTN-HN 10A9 (3t)' },
  { id: 55, name: 'Trần Văn Chiêm', subject: 'Sinh học', classes: '10A1, 10A5, 12A2, 12A5', periods: 8, homeroomClass: '', concurrent: 'Phó TTCM (1t), HĐTN 02 lớp (6t), GDĐP 12 (0.4t)' },
  { id: 56, name: 'Trần Thị Tho', subject: 'Sinh học', classes: '11A2, 11A4, 12A1, 12A7', periods: 9, homeroomClass: '11A2', concurrent: 'GVCN 11A2 (4t), Bồi dưỡng HSG Sinh học (2t)' },
  { id: 57, name: 'Đặng Thị Huệ', subject: 'Sinh học', classes: '10A4, 10A6, 12A3, 12A4, 12A6', periods: 10, homeroomClass: '10A4', concurrent: 'GVCN 10A4 (4t), Hồ sơ CM (0.5t)' },
  { id: 58, name: 'Nguyễn Như Quỳnh', subject: 'Sinh học', classes: '10A2, 10A3, 11A1, 11A3', periods: 8, homeroomClass: '10A2', concurrent: 'GVCN 10A2 (4t), Tư vấn tâm lý (2t), HSTS (1t), KHKT (2t)' },
  { id: 59, name: 'Vũ Thị Nhàn', subject: 'Sinh học', classes: '11A5, 11A7, 11A8', periods: 6, homeroomClass: '', concurrent: 'HĐTN 02 lớp (6t), GDĐP 10 lớp (1.5t), Hồ sơ CM (0.5t)' },

  // Tổ Sử - Địa - GDKT&PL - TD - QPAN
  { id: 60, name: 'Nguyễn Thị Thu Hương', subject: 'Lịch sử', classes: '11A11, 12A4, 12A11', periods: 5.5, homeroomClass: '', concurrent: 'TTCM Sử-Địa-GDCD-TD (3t), HĐTN 12 (3t), HSG Sử (2t), GDĐP (1.3t), CLB (1t)' },
  { id: 61, name: 'Đỗ Thị Yến', subject: 'Lịch sử', classes: '11A1, 11A3, 11A5, 11A6, 11A7, 12A1, 12A6', periods: 10.5, homeroomClass: '11A7', concurrent: 'GVCN 11A7 (4t), GDĐP Sử 03 lớp (0.7t)' },
  { id: 62, name: 'Lê Thị Xuân Thu', subject: 'Lịch sử', classes: '10A3, 10A4, 10A6, 10A7, 10A9, 12A3, 12A9', periods: 10.5, homeroomClass: '10A3', concurrent: 'GVCN 10A3 (4t), GDĐP Sử 03 lớp (0.7t)' },
  { id: 63, name: 'Lê Thị Mây', subject: 'Lịch sử', classes: '11A2, 11A4, 11A8, 11A9, 11A10, 12A2, 12A8, 12A10', periods: 12, homeroomClass: '', concurrent: 'GDĐP Sử 15 lớp (3.7t)' },
  { id: 64, name: 'Trần Thị Phương Thảo', subject: 'Lịch sử', classes: '10A1, 10A2, 10A5, 10A8, 10A10, 10A11, 12A5, 12A7', periods: 13, homeroomClass: '', concurrent: 'GDĐP Sử 07 lớp (2.1t), Rà soát hồ sơ (0.5t)' },
  { id: 65, name: 'Trần Quang Phụng', subject: 'Địa lí', classes: '11A8, 12A10', periods: 5, homeroomClass: '12A10', concurrent: 'Phó TTCM (1t), GVCN 12A10 (4t), HĐTN (3t), HSG Địa (2t), GDĐP (0.5t)' },
  { id: 66, name: 'Nguyễn Thị Trang', subject: 'Địa lí', classes: '11A7, 11A11, 12A11', periods: 8, homeroomClass: '', concurrent: 'HĐTN 10A8 (3t), GDĐP Địa 15 lớp (3.1t)' },
  { id: 67, name: 'Lưu Thị Nga', subject: 'Địa lí', classes: '10A10, 10A11, 11A6', periods: 8, homeroomClass: '', concurrent: 'HĐTN 10A7 (3t), GDĐP Địa 16 lớp (3.4t)' },
  { id: 68, name: 'Phạm Thị Loan', subject: 'GDKT&PL', classes: '10A8, 11A9, 11A10, 12A8, 12A9', periods: 10, homeroomClass: '10A8', concurrent: 'GVCN 10A8 (4t), GDĐP 16 lớp (2t), Hồ sơ CM (0.5t)' },
  { id: 69, name: 'Vũ Thị Hồng Gấm', subject: 'GDKT&PL', classes: '10A7, 10A9, 10A11, 11A5, 11A6, 12A11', periods: 12, homeroomClass: '', concurrent: 'GDĐP 17 lớp (2t), Hồ sơ CM (1t)' },
  { id: 70, name: 'Trần Công Đắc', subject: 'GDTC', classes: '11A2, 11A4, 11A6, 11A8, 11A11, 12A2, 12A4, 12A8', periods: 16, homeroomClass: '', concurrent: 'Phó TTCM (1t)' },
  { id: 71, name: 'Đoàn Văn Hiện', subject: 'GDTC', classes: '11A1, 11A3, 11A5, 11A7, 11A9, 12A6, 12A9', periods: 14, homeroomClass: '', concurrent: 'Bồi dưỡng HSG TDTT (2t)' },
  { id: 72, name: 'Mai Thị Thanh', subject: 'GDTC', classes: '10A1, 10A3, 10A5, 10A7, 10A9, 10A11, 12A3, 12A11', periods: 16, homeroomClass: '', concurrent: '' },
  { id: 73, name: 'Đỗ Văn Ngợi', subject: 'GDTC', classes: '10A2, 10A4, 10A6, 10A8, 10A10, 12A5, 12A10', periods: 14, homeroomClass: '', concurrent: 'Bồi dưỡng HSG TDTT (2t)' },
  { id: 74, name: 'Trần Thị Thanh Thúy', subject: 'GDTC', classes: '11A10, 12A1, 12A7', periods: 6, homeroomClass: '', concurrent: 'Phó Bí thư Đoàn trường (8.5t), Phụ trách CLB (1.01t)' },
  { id: 75, name: 'Lê Xuân Tiến', subject: 'GDQP&AN', classes: 'Khối 11 (11 lớp); 12A1, 12A3, 12A4, 12A9, 12A10, 12A11', periods: 17, homeroomClass: '', concurrent: '' },
  { id: 76, name: 'Đoàn Thị Hoa', subject: 'GDQP&AN', classes: 'Khối 10 (11 lớp); 12A2, 12A5, 12A6, 12A7, 12A8', periods: 16, homeroomClass: '', concurrent: '' },

  // Tổ Văn phòng (8 vị trí)
  { id: 77, name: 'Lê Thị Thịnh', subject: 'Kế toán (Bậc 3)', classes: '', periods: 0, homeroomClass: '', concurrent: 'Tổ trưởng Tổ VP, Kế toán viên (VCHT12/GD-THPT), tham mưu cán bộ, HĐLĐ, tiếp tân' },
  { id: 78, name: 'Bùi Thu Hà', subject: 'Thiết bị, TN (Bậc 3)', classes: '', periods: 0, homeroomClass: '', concurrent: 'Nhân viên Thiết bị, thí nghiệm (VCHT04/GD-THPT), giúp việc PHT chuyên môn, tiếp tân' },
  { id: 79, name: 'Vũ Thị Phượng', subject: 'Y tế trường học (Bậc 2)', classes: '', periods: 0, homeroomClass: '', concurrent: 'Nhân viên Y tế trường học (VCHT06/GD-THPT), giám sát vệ sinh học đường, tiếp tân' },
  { id: 80, name: 'Nguyễn Thị Mai', subject: 'Văn thư - Thủ quỹ (Bậc 3)', classes: '', periods: 0, homeroomClass: '', concurrent: 'Văn thư (VCHT14) kiêm Thủ quỹ (VCHT13), Giáo vụ (VCHT03), tiếp tân' },
  { id: 81, name: 'Trần Văn Năm', subject: 'Bảo vệ trụ sở', classes: '', periods: 0, homeroomClass: '', concurrent: 'Nhân viên Bảo vệ (HĐ NĐ 111/2022), trực 24/24, an ninh trật tự, PCCC' },
  { id: 82, name: 'Lê Anh Vũ', subject: 'Bảo vệ trụ sở', classes: '', periods: 0, homeroomClass: '', concurrent: 'Nhân viên Bảo vệ (HĐ NĐ 111/2022), trực 24/24, an ninh trật tự, PCCC' },
  { id: 83, name: 'Đặng Tất Thắng', subject: 'Phục vụ / Tạp vụ', classes: '', periods: 0, homeroomClass: '', concurrent: 'Nhân viên Phục vụ/Tạp vụ (HĐ NĐ 111/2022), vệ sinh khu hiệu bộ, đánh trống, hậu cần' },
  { id: 84, name: 'Vũ Thị Minh Nguyệt', subject: 'Thư viện viên (Bậc 3)', classes: '', periods: 0, homeroomClass: '', concurrent: 'Nhân viên Thư viện (VCHT07/GD-THPT), phô tô công văn/tài liệu, kiểm kê tài sản, tiếp tân' },
];

const APPENDIX_VII_PCCM = PCCM_ENTRIES.reduce((acc, item) => {
  acc[item.id] = item;
  return acc;
}, {});

// ============================================================================
// 4. DANH MỤC 16 BỘ SẢN PHẨM, CÔNG VIỆC THEO VỊ TRÍ VIỆC LÀM (70 ĐIỂM / QUÝ)
// ============================================================================
const JOB_CATALOGS = {
  QL: {
    title: 'Phó Hiệu trưởng (VCQL 02/GD-THPT)',
    items: [
      { axis: 'T1', code: 'QL1.01', name: 'Chỉ đạo, điều hành toàn diện các lĩnh vực công tác và các tổ được Hiệu trưởng phân công phụ trách', assigned: 10.0, evidence: 'Kế hoạch chỉ đạo, thông báo kết luận, biên bản họp tổ/lĩnh vực' },
      { axis: 'T1', code: 'QL1.02', name: 'Thẩm định kế hoạch giáo dục, phân công chuyên môn, thời khóa biểu / công tác CSVC, tài chính, đoàn thể theo mảng phụ trách', assigned: 9.0, evidence: 'Hồ sơ thẩm định, tờ trình phê duyệt kế hoạch năm học/học kỳ' },
      { axis: 'T1', code: 'QL1.03', name: 'Thực hiện nhiệm vụ giảng dạy bộ môn / HĐTN-HN theo định mức tiết dạy quy định cho CBQL', assigned: 6.0, evidence: 'Thời khóa biểu, giáo án, sổ đầu bài / sổ điểm điện tử VnEdu' },
      { axis: 'T2', code: 'QL2.01', name: 'Xây dựng kế hoạch công tác tuần, tháng, học kỳ theo mảng phụ trách; chủ trì tổ chức các kỳ thi, kiểm tra, hội thi cấp trường', assigned: 5.0, evidence: 'Kế hoạch công tác định kỳ, hồ sơ tổ chức kỳ thi/kiểm tra' },
      { axis: 'T2', code: 'QL2.02', name: 'Thẩm định Phiếu giao nhiệm vụ quý (BM 02) và kết quả chấm điểm quý (BM 03) của các tổ thuộc phạm vi phụ trách', assigned: 5.0, evidence: 'Phiếu BM 02, BM 03 đã thẩm định đúng thời hạn quy định' },
      { axis: 'T3', code: 'QL3.01', name: 'Tổ chức bồi dưỡng chuyên môn, sinh hoạt chuyên đề cụm/trường; chỉ đạo công tác bồi dưỡng HSG, ôn thi tốt nghiệp / nề nếp học sinh', assigned: 5.0, evidence: 'Kế hoạch bồi dưỡng, báo cáo chất lượng khảo sát/thi' },
      { axis: 'T3', code: 'QL3.02', name: 'Phối hợp giữa các tổ chuyên môn, Tổ Văn phòng, Công đoàn, Đoàn trường và cha mẹ học sinh', assigned: 5.0, evidence: 'Biên bản phối hợp, kết quả giải quyết công việc liên bộ phận' },
      { axis: 'T4', code: 'QL4.01', name: 'Quản lý hồ sơ chuyên môn/CSVC, kiểm soát việc thực hiện quy chế dân chủ, công khai và kỷ luật lao động trong mảng phụ trách', assigned: 5.0, evidence: 'Sổ kiểm tra hồ sơ, biên bản công khai, báo cáo kỷ cương nề nếp' },
      { axis: 'T4', code: 'QL4.02', name: 'Quản lý, sử dụng hiệu quả thiết bị dạy học, phòng chức năng và cơ sở vật chất thuộc lĩnh vực phụ trách', assigned: 5.0, evidence: 'Sổ theo dõi sử dụng CSVC/thiết bị, đề xuất bảo trì, mua sắm' },
      { axis: 'T5', code: 'QL5.01', name: 'Chỉ đạo ứng dụng CNTT, chuyển đổi số trong quản lý chuyên môn, học bạ số, CSDL ngành và điều hành trực tuyến', assigned: 4.0, evidence: 'Dữ liệu đồng bộ trên VnEdu, CSDL ngành, hệ thống vnptioffice' },
      { axis: 'T5', code: 'QL5.02', name: 'Đề xuất giải pháp, sáng kiến đổi mới quản trị nhà trường, nâng cao chất lượng giáo dục toàn diện', assigned: 4.0, evidence: 'Văn bản đề xuất giải pháp, hồ sơ sáng kiến kinh nghiệm' },
      { axis: 'T6', code: 'QL6.01', name: 'Thực hiện kiểm tra xác suất hồ sơ, minh chứng của các tổ, viên chức thuộc lĩnh vực phụ trách ít nhất 01 lần/quý (Điều 35.3)', assigned: 3.0, evidence: 'Biên bản kiểm tra xác suất hằng quý, nhận xét khắc phục' },
      { axis: 'T6', code: 'QL6.02', name: 'Thực hiện chế độ báo cáo định kỳ, đột xuất gửi Hiệu trưởng và Sở GD&ĐT; tham gia tự đánh giá, kiểm định chất lượng', assigned: 2.0, evidence: 'Các báo cáo định kỳ/đột xuất, hồ sơ minh chứng kiểm định' },
      { axis: 'T6', code: 'QL6.03', name: 'Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng', assigned: 2.0, evidence: 'Văn bản phân công, kết quả hoàn thành nhiệm vụ' },
    ],
  },
  TT: {
    title: 'Tổ trưởng chuyên môn (VCQL 03/GD-THPT)',
    items: [
      { axis: 'T1', code: 'TT1.01', name: 'Thực hiện nhiệm vụ giảng dạy bộ môn theo phân công chuyên môn (đã giảm trừ 03 tiết/tuần chức vụ Tổ trưởng)', assigned: 15.0, evidence: 'Thời khóa biểu, giáo án, sổ đầu bài, sổ điểm điện tử VnEdu' },
      { axis: 'T1', code: 'TT1.02', name: 'Xây dựng và tổ chức thực hiện Kế hoạch giáo dục của tổ; tham mưu phân công chuyên môn, chủ nhiệm, bồi dưỡng hợp lý', assigned: 5.0, evidence: 'Kế hoạch giáo dục của tổ được duyệt, phương án phân công CM' },
      { axis: 'T1', code: 'TT1.03', name: 'Điều hành hoạt động của tổ bảo đảm 100% nhiệm vụ kế hoạch hoàn thành đúng tiến độ, chất lượng (liên thông Mẫu TC-01..TC-06)', assigned: 5.0, evidence: 'Sổ theo dõi nhiệm vụ tổ (Mẫu TC-03), kết quả đánh giá tổ' },
      { axis: 'T2', code: 'TT2.01', name: 'Lập Phiếu giao nhiệm vụ quý (BM 02) cho viên chức trong tổ đúng hạn; quản lý hồ sơ, sổ sách của tổ khoa học', assigned: 5.0, evidence: 'Phiếu BM 02 của các thành viên, hồ sơ lưu trữ tổ chuyên môn' },
      { axis: 'T2', code: 'TT2.02', name: 'Quản lý chất lượng ra đề, chấm kiểm tra, cập nhật điểm số và đánh giá học sinh trong toàn tổ đúng quy chế', assigned: 5.0, evidence: 'Ma trận, đặc tả, đề kiểm tra đã duyệt, thống kê chất lượng bộ môn' },
      { axis: 'T3', code: 'TT3.01', name: 'Tổ chức bồi dưỡng HSG, hướng dẫn NCKH/KHKT, phụ đạo học sinh chưa đạt yêu cầu và ôn tập thi tốt nghiệp THPT trong tổ', assigned: 6.0, evidence: 'Kế hoạch và kết quả bồi dưỡng HSG, KHKT, ôn thi TN THPT' },
      { axis: 'T3', code: 'TT3.02', name: 'Xây dựng tập thể tổ đoàn kết, kỷ cương; phối hợp chặt chẽ với BGH, các tổ chuyên môn và Đoàn trường', assigned: 4.0, evidence: 'Biên bản họp tổ (ít nhất 01 lần/02 tuần), kết quả phối hợp' },
      { axis: 'T4', code: 'TT4.01', name: 'Chủ trì sinh hoạt chuyên môn theo nghiên cứu bài học (ít nhất 01 lần/02 tuần); dự giờ, hỗ trợ đồng nghiệp nâng cao tay nghề', assigned: 6.0, evidence: 'Biên bản sinh hoạt chuyên môn, phiếu dự giờ, chuyên đề tổ' },
      { axis: 'T4', code: 'TT4.02', name: 'Tham gia bồi dưỡng thường xuyên; quản lý khai thác thiết bị dạy học, phòng bộ môn và học liệu của tổ hiệu quả', assigned: 4.0, evidence: 'Chứng nhận BDTX, sổ đăng ký sử dụng thiết bị dạy học' },
      { axis: 'T5', code: 'TT5.01', name: 'Thúc đẩy ứng dụng CNTT, AI, học liệu số và quản lý dữ liệu điện tử (VnEdu, học bạ số) trong toàn tổ', assigned: 4.0, evidence: 'Kho học liệu số của tổ, tỷ lệ nhập điểm/học bạ số đúng hạn' },
      { axis: 'T5', code: 'TT5.02', name: 'Chủ trì sáng kiến kinh nghiệm, giải pháp đổi mới phương pháp dạy học và kiểm tra đánh giá của tổ', assigned: 4.0, evidence: 'Hồ sơ sáng kiến/giải pháp cải tiến được áp dụng tại tổ' },
      { axis: 'T6', code: 'TT6.01', name: 'Theo dõi, kiểm tra minh chứng hằng tháng và chấm điểm quý (BM 03) công bằng, khách quan cho viên chức trong tổ', assigned: 3.0, evidence: 'Bảng chấm điểm BM 03, nhận xét giải trình chênh lệch điểm' },
      { axis: 'T6', code: 'TT6.02', name: 'Thực hiện đầy đủ chế độ báo cáo sơ kết, tổng kết chuyên môn, thống kê chất lượng gửi BGH đúng hạn', assigned: 2.0, evidence: 'Các báo cáo định kỳ, đột xuất của tổ chuyên môn' },
      { axis: 'T6', code: 'TT6.03', name: 'Thực hiện các nhiệm vụ đột xuất khác do Hiệu trưởng và Phó Hiệu trưởng phụ trách phân công', assigned: 2.0, evidence: 'Văn bản/phiếu giao việc, xác nhận kết quả thực hiện' },
    ],
  },
  TP: {
    title: 'Phó Tổ trưởng chuyên môn (VCQL 04/GD-THPT)',
    items: [
      { axis: 'T1', code: 'TP1.01', name: 'Thực hiện nhiệm vụ giảng dạy bộ môn theo phân công chuyên môn (đã giảm trừ 01 tiết/tuần chức vụ Phó Tổ trưởng)', assigned: 18.0, evidence: 'Thời khóa biểu, giáo án, sổ đầu bài, sổ điểm điện tử VnEdu' },
      { axis: 'T1', code: 'TP1.02', name: 'Giúp việc Tổ trưởng điều hành công tác chuyên môn, trực tiếp phụ trách mảng/nhóm môn được phân công hoàn thành đúng tiến độ', assigned: 7.0, evidence: 'Biên bản phân công trong tổ, kết quả mảng chuyên môn phụ trách' },
      { axis: 'T2', code: 'TP2.01', name: 'Xây dựng kế hoạch bài dạy cá nhân; tham gia rà soát hồ sơ chuyên môn, giáo án, sổ điểm của thành viên theo phân công', assigned: 5.0, evidence: 'Kế hoạch bài dạy, biên bản kiểm tra hồ sơ chuyên môn tổ' },
      { axis: 'T2', code: 'TP2.02', name: 'Thực hiện ra đề, chấm kiểm tra, phân tích phổ điểm và hỗ trợ Tổ trưởng quản lý chất lượng kiểm tra đánh giá', assigned: 5.0, evidence: 'Ma trận, đề kiểm tra, bảng phân tích kết quả khảo sát' },
      { axis: 'T3', code: 'TP3.01', name: 'Tham gia bồi dưỡng HSG, ôn tập thi tốt nghiệp THPT hoặc phụ đạo học sinh chưa đạt yêu cầu theo phân công', assigned: 6.0, evidence: 'Kế hoạch, giáo án bồi dưỡng/ôn tập, kết quả khảo sát' },
      { axis: 'T3', code: 'TP3.02', name: 'Phối hợp chặt chẽ với Tổ trưởng, GVCN và đồng nghiệp giữ vững kỷ luật, nề nếp chuyên môn trong tổ', assigned: 4.0, evidence: 'Biên bản sinh hoạt tổ, xác nhận phối hợp công tác' },
      { axis: 'T4', code: 'TP4.01', name: 'Tham gia đầy đủ sinh hoạt chuyên môn, dự giờ đồng nghiệp; chủ trì hoặc báo cáo chuyên đề đổi mới phương pháp', assigned: 6.0, evidence: 'Biên bản SHCM, phiếu dự giờ, tài liệu chuyên đề' },
      { axis: 'T4', code: 'TP4.02', name: 'Hoàn thành bồi dưỡng thường xuyên; khai thác hiệu quả thiết bị dạy học và học liệu phục vụ bộ môn', assigned: 4.0, evidence: 'Chứng nhận BDTX, sổ mượn sử dụng thiết bị' },
      { axis: 'T5', code: 'TP5.01', name: 'Ứng dụng CNTT, học liệu số, phần mềm quản lý giáo dục (VnEdu) trong giảng dạy và hỗ trợ quản lý dữ liệu tổ', assigned: 4.0, evidence: 'Bài giảng điện tử, dữ liệu điểm số cập nhật đúng hạn' },
      { axis: 'T5', code: 'TP5.02', name: 'Có sáng kiến kinh nghiệm hoặc giải pháp cải tiến phương pháp dạy học, kiểm tra đánh giá áp dụng hiệu quả', assigned: 4.0, evidence: 'Hồ sơ sáng kiến/giải pháp cải tiến được tổ ghi nhận' },
      { axis: 'T6', code: 'TP6.01', name: 'Giúp Tổ trưởng theo dõi, đối chiếu minh chứng hằng tháng của các thành viên trong tổ trước kỳ chấm điểm quý', assigned: 3.0, evidence: 'Phiếu đối chiếu minh chứng, biên bản kiểm tra nội bộ tổ' },
      { axis: 'T6', code: 'TP6.02', name: 'Thực hiện nhiệm vụ coi thi, chấm thi, trực ban và chế độ báo cáo thống kê theo phân công', assigned: 2.0, evidence: 'Lịch phân công coi/chấm thi, báo cáo thống kê' },
      { axis: 'T6', code: 'TP6.03', name: 'Thực hiện các nhiệm vụ đột xuất khác do Hiệu trưởng và Tổ trưởng phân công', assigned: 2.0, evidence: 'Phiếu giao việc, xác nhận hoàn thành' },
    ],
  },
  GV: {
    title: 'Giáo viên THPT – Không làm GVCN (CMNV 01/GD-THPT)',
    items: [
      { axis: 'T1', code: 'GV1.01', name: 'Thực hiện giảng dạy bộ môn đủ định mức tiết dạy theo phân công chuyên môn, bảo đảm chuẩn kiến thức kỹ năng GDPT 2018', assigned: 18.0, evidence: 'Thời khóa biểu, sổ đầu bài, lịch báo giảng' },
      { axis: 'T1', code: 'GV1.02', name: 'Bảo đảm chất lượng giảng dạy đại trà, tỷ lệ học sinh đạt yêu cầu trở lên theo chỉ tiêu kế hoạch của tổ', assigned: 7.0, evidence: 'Bảng thống kê điểm kiểm tra định kỳ, học kỳ trên VnEdu' },
      { axis: 'T2', code: 'GV2.01', name: 'Xây dựng kế hoạch dạy học, kế hoạch bài dạy (giáo án) đầy đủ, đúng tiến độ và quy định chuyên môn', assigned: 5.0, evidence: 'Kế hoạch dạy học cá nhân, giáo án được tổ kiểm tra' },
      { axis: 'T2', code: 'GV2.02', name: 'Ra đề, coi, chấm kiểm tra đánh giá đúng quy chế; cập nhật điểm số và học bạ điện tử chính xác, đúng hạn', assigned: 5.0, evidence: 'Ma trận, đề kiểm tra, bài chấm, sổ điểm/học bạ điện tử VnEdu' },
      { axis: 'T3', code: 'GV3.01', name: 'Thực hiện bồi dưỡng HSG / ôn tập thi tốt nghiệp THPT / phụ đạo học sinh chưa đạt yêu cầu hoặc dạy HĐTN-HN, GDĐP theo phân công', assigned: 6.0, evidence: 'Kế hoạch, tài liệu bồi dưỡng/ôn tập, kết quả khảo sát/thi' },
      { axis: 'T3', code: 'GV3.02', name: 'Phối hợp với GVCN, cha mẹ học sinh và Đoàn trường trong quản lý, giáo dục đạo đức, nề nếp học sinh các lớp giảng dạy', assigned: 4.0, evidence: 'Sổ liên lạc, thông tin trao đổi phối hợp với GVCN' },
      { axis: 'T4', code: 'GV4.01', name: 'Tham gia đầy đủ sinh hoạt tổ/nhóm chuyên môn (ít nhất 01 lần/02 tuần), dự giờ đồng nghiệp theo quy định', assigned: 6.0, evidence: 'Biên bản sinh hoạt chuyên môn, sổ dự giờ cá nhân' },
      { axis: 'T4', code: 'GV4.02', name: 'Hoàn thành chương trình bồi dưỡng thường xuyên; khai thác, bảo quản thiết bị dạy học và phòng bộ môn hiệu quả', assigned: 4.0, evidence: 'Chứng nhận BDTX, sổ đăng ký mượn sử dụng thiết bị' },
      { axis: 'T5', code: 'GV5.01', name: 'Ứng dụng CNTT, thiết bị số, trí tuệ nhân tạo (AI) và học liệu số trong thiết kế bài dạy và kiểm tra đánh giá', assigned: 4.0, evidence: 'Bài giảng điện tử, học liệu số chia sẻ trên kho dữ liệu tổ' },
      { axis: 'T5', code: 'GV5.02', name: 'Tham gia nghiên cứu bài học, viết sáng kiến kinh nghiệm hoặc đề xuất cải tiến phương pháp dạy học hiệu quả', assigned: 4.0, evidence: 'Hồ sơ sáng kiến kinh nghiệm hoặc báo cáo cải tiến được tổ ghi nhận' },
      { axis: 'T6', code: 'GV6.01', name: 'Chấp hành nghiêm kỷ luật lao động, quy chế chuyên môn; thực hiện coi thi, chấm thi, tuyển sinh đúng quy chế', assigned: 3.0, evidence: 'Bảng chấm công, quyết định/lịch phân công coi chấm thi' },
      { axis: 'T6', code: 'GV6.02', name: 'Cập nhật minh chứng đánh giá hằng tháng và thực hiện đầy đủ chế độ báo cáo, thống kê bộ môn đúng hạn', assigned: 2.0, evidence: 'Minh chứng trên hệ thống, báo cáo thống kê bộ môn' },
      { axis: 'T6', code: 'GV6.03', name: 'Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng và Tổ trưởng chuyên môn', assigned: 2.0, evidence: 'Lịch/phiếu giao việc, xác nhận hoàn thành' },
    ],
  },
  GVCN: {
    title: 'Giáo viên THPT – Giáo viên Chủ nhiệm lớp (CMNV 01/GD-THPT)',
    items: [
      { axis: 'T1', code: 'GVCN1.01', name: 'Thực hiện giảng dạy bộ môn theo phân công chuyên môn (đã giảm trừ 04 tiết/tuần công tác chủ nhiệm lớp)', assigned: 18.0, evidence: 'Thời khóa biểu, giáo án, sổ đầu bài, sổ điểm điện tử VnEdu' },
      { axis: 'T1', code: 'GVCN1.02', name: 'Thực hiện toàn diện công tác Giáo viên Chủ nhiệm lớp: quản lý sỹ số, nề nếp, hạnh kiểm, rèn luyện và chất lượng học tập của lớp chủ nhiệm', assigned: 7.0, evidence: 'Sổ chủ nhiệm, tổng hợp xếp loại thi đua lớp, kết quả rèn luyện HS' },
      { axis: 'T2', code: 'GVCN2.01', name: 'Xây dựng kế hoạch bài dạy cá nhân và kế hoạch công tác chủ nhiệm lớp năm học, học kỳ, tháng đầy đủ, khả thi', assigned: 5.0, evidence: 'Kế hoạch bài dạy, kế hoạch chủ nhiệm lớp được duyệt' },
      { axis: 'T2', code: 'GVCN2.02', name: 'Hoàn thiện hồ sơ lớp chủ nhiệm (sổ gọi tên ghi điểm, học bạ điện tử, hồ sơ miễn giảm, BHYT...) chính xác, đúng hạn', assigned: 5.0, evidence: 'Học bạ điện tử VnEdu, hồ sơ quản lý lớp chủ nhiệm' },
      { axis: 'T3', code: 'GVCN3.01', name: 'Tổ chức hiệu quả giờ sinh hoạt lớp, HĐTN-HN; hướng dẫn học sinh tham gia phong trào thi đua, văn nghệ, TDTT / NCKH-STEM', assigned: 6.0, evidence: 'Kịch bản/nội dung sinh hoạt lớp, kết quả hoạt động phong trào lớp' },
      { axis: 'T3', code: 'GVCN3.02', name: 'Phối hợp chặt chẽ với cha mẹ học sinh (họp PHHS, trao đổi thường xuyên), giáo viên bộ môn và Đoàn trường hỗ trợ học sinh cá biệt', assigned: 4.0, evidence: 'Biên bản họp phụ huynh, sổ liên lạc điện tử, nhật ký tư vấn HS' },
      { axis: 'T4', code: 'GVCN4.01', name: 'Tham gia đầy đủ sinh hoạt tổ chuyên môn và sinh hoạt cụm/nhóm GVCN; dự giờ đồng nghiệp theo quy định', assigned: 6.0, evidence: 'Biên bản SHCM, biên bản họp GVCN, phiếu dự giờ' },
      { axis: 'T4', code: 'GVCN4.02', name: 'Hoàn thành bồi dưỡng thường xuyên; quản lý, bảo quản cơ sở vật chất phòng học được giao cho lớp chủ nhiệm', assigned: 4.0, evidence: 'Chứng nhận BDTX, biên bản bàn giao CSVC phòng học' },
      { axis: 'T5', code: 'GVCN5.01', name: 'Ứng dụng CNTT trong giảng dạy và quản lý lớp chủ nhiệm (VnEdu, kênh thông tin phụ huynh, quản lý điểm danh/thi đua số)', assigned: 4.0, evidence: 'Dữ liệu học bạ số VnEdu, kênh trao đổi thông tin lớp' },
      { axis: 'T5', code: 'GVCN5.02', name: 'Có sáng kiến kinh nghiệm hoặc giải pháp đổi mới trong giảng dạy bộ môn hoặc công tác giáo dục đạo đức học sinh lớp chủ nhiệm', assigned: 4.0, evidence: 'Hồ sơ sáng kiến/giải pháp cải tiến công tác dạy học hoặc chủ nhiệm' },
      { axis: 'T6', code: 'GVCN6.01', name: 'Chấp hành nghiêm quy chế chuyên môn; thực hiện coi thi, chấm thi, trực tuần và bảo đảm an toàn học đường cho lớp', assigned: 3.0, evidence: 'Bảng chấm công, lịch coi/chấm thi, nhật ký an toàn lớp' },
      { axis: 'T6', code: 'GVCN6.02', name: 'Cập nhật minh chứng hằng tháng và nộp đầy đủ các báo cáo thống kê lớp chủ nhiệm, bộ môn đúng thời hạn', assigned: 2.0, evidence: 'Báo cáo thống kê lớp chủ nhiệm, minh chứng trên hệ thống' },
      { axis: 'T6', code: 'GVCN6.03', name: 'Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng, Phó Hiệu trưởng và Tổ trưởng', assigned: 2.0, evidence: 'Phiếu giao việc, xác nhận kết quả thực hiện' },
    ],
  },
  BT: {
    title: 'GV kiêm Bí thư Đoàn trường (GV THPT + Đoàn TN)',
    items: [
      { axis: 'T1', code: 'BT1.01', name: 'Thực hiện nhiệm vụ giảng dạy bộ môn theo định mức tiết dạy (đã giảm trừ kiêm nhiệm theo TT 05/2025/TT-BGDĐT); cập nhật học bạ điện tử', assigned: 8.5, evidence: 'Thời khóa biểu, giáo án, sổ điểm/học bạ điện tử VnEdu' },
      { axis: 'T1', code: 'BT1.02', name: 'Xây dựng chương trình, kế hoạch công tác Đoàn và phong trào thanh niên năm học trình Hiệu trưởng phê duyệt; chủ trì chỉ đạo toàn diện', assigned: 8.5, evidence: 'Kế hoạch năm học được Hiệu trưởng duyệt, nghị quyết/biên bản họp BCH' },
      { axis: 'T1', code: 'BT1.03', name: 'Chủ trì xây dựng quy chế thi đua các lớp, tiêu chuẩn tập thể tiên tiến; phối hợp quản lý nề nếp học sinh, thẩm định kết quả thi đua định kỳ', assigned: 8.0, evidence: 'Quy chế thi đua, bảng tổng hợp thi đua tuần/tháng/kỳ' },
      { axis: 'T2', code: 'BT2.01', name: 'Phát động, duy trì các phong trào thi đua của học sinh; chỉ đạo tổ chức các ngày kỷ niệm, tháng hành động, hoạt động ngoại khóa', assigned: 5.0, evidence: 'Kế hoạch, kịch bản, báo cáo kết quả và hình ảnh hoạt động' },
      { axis: 'T2', code: 'BT2.02', name: 'Quản lý, chỉ đạo định hướng hoạt động toàn bộ các CLB học sinh trong nhà trường; tổ chức Đại hội Đoàn trường và bình xét khen thưởng', assigned: 5.0, evidence: 'Kế hoạch và báo cáo CLB, hồ sơ Đại hội Đoàn, quyết định khen thưởng' },
      { axis: 'T3', code: 'BT3.01', name: 'Chỉ đạo công tác phát triển đoàn viên, bồi dưỡng cảm tình Đoàn, phân loại đoàn viên, giới thiệu đoàn viên ưu tú nguồn phát triển Đảng', assigned: 3.5, evidence: 'Sổ đoàn viên, nghị quyết kết nạp, hồ sơ giới thiệu đoàn viên ưu tú' },
      { axis: 'T3', code: 'BT3.02', name: 'Điều hành, tập huấn nghiệp vụ cho BCH Đoàn trường, Bí thư chi đoàn; phối hợp chặt chẽ với GVCN, tổ CM và phụ huynh giáo dục đạo đức HS', assigned: 3.5, evidence: 'Kế hoạch/biên bản tập huấn cán bộ Đoàn, biên bản họp phối hợp' },
      { axis: 'T3', code: 'BT3.03', name: 'Tham gia sinh hoạt tổ chuyên môn, bồi dưỡng nâng cao trình độ dạy học và tập huấn công tác Đoàn do Đoàn cấp trên, ngành tổ chức', assigned: 3.0, evidence: 'Sổ sinh hoạt chuyên môn, giấy chứng nhận bồi dưỡng' },
      { axis: 'T4', code: 'BT4.01', name: 'Tham gia theo dõi, chứng kiến thực hiện quy định công khai trong nhà trường và tham gia các Hội đồng (thi đua, khen thưởng, kỷ luật HS)', assigned: 3.5, evidence: 'Biên bản niêm yết/chứng kiến công khai, biên bản họp Hội đồng' },
      { axis: 'T4', code: 'BT4.02', name: 'Quản lý, lưu trữ hệ thống hồ sơ, sổ sách Đoàn trường, đoàn phí và tài sản/trang thiết bị phục vụ hoạt động phong trào đúng quy định', assigned: 3.5, evidence: 'Tủ hồ sơ Đoàn, sổ quỹ đoàn phí, biên bản bàn giao thiết bị' },
      { axis: 'T4', code: 'BT4.03', name: 'Tham mưu và tổ chức biện pháp bảo đảm an toàn, an ninh học đường, phòng chống bạo lực học đường, tệ nạn xã hội, ATGT, PCCC sự kiện', assigned: 3.0, evidence: 'Phương án tổ chức hoạt động, biên bản tuyên truyền, nhật ký an toàn' },
      { axis: 'T5', code: 'BT5.01', name: 'Ứng dụng CNTT và chuyển đổi số trong quản lý đoàn viên (phần mềm Quản lý đoàn viên), điều hành BCH, chấm điểm thi đua và giảng dạy', assigned: 4.0, evidence: 'Dữ liệu phần mềm Quản lý đoàn viên, bảng tổng hợp thi đua số' },
      { axis: 'T5', code: 'BT5.02', name: 'Đổi mới phương thức truyền thông Đoàn trường trên nền tảng số; nghiên cứu sáng kiến kinh nghiệm/giải pháp đổi mới giáo dục học sinh', assigned: 4.0, evidence: 'Kênh truyền thông chính thức của trường/Đoàn, hồ sơ sáng kiến' },
      { axis: 'T6', code: 'BT6.01', name: 'Kiểm tra, giám sát hoạt động các chi đoàn, CLB; hoàn thiện hồ sơ minh chứng phục vụ tự đánh giá, kiểm định chất lượng mảng công tác Đoàn', assigned: 2.0, evidence: 'Biên bản kiểm tra chi đoàn, tập hồ sơ minh chứng kiểm định' },
      { axis: 'T6', code: 'BT6.02', name: 'Phối hợp với Đoàn cấp trên, chính quyền địa phương, Công an xã tổ chức hoạt động giáo dục pháp luật, tình nguyện, an sinh xã hội', assigned: 2.0, evidence: 'Văn bản/biên bản phối hợp, báo cáo kết quả hoạt động xã hội' },
      { axis: 'T6', code: 'BT6.03', name: 'Thực hiện đầy đủ, đúng hạn chế độ báo cáo định kỳ, đột xuất về công tác Đoàn và phong trào thanh niên gửi BGH và Đoàn cấp trên', assigned: 1.5, evidence: 'Các bản báo cáo đã gửi Ban Giám hiệu và Đoàn cấp trên' },
      { axis: 'T6', code: 'BT6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác do Hiệu trưởng và Phó Hiệu trưởng phụ trách phân công', assigned: 1.5, evidence: 'Văn bản/phiếu giao việc, xác nhận kết quả của Lãnh đạo' },
    ],
  },
  PBT: {
    title: 'GV kiêm Phó Bí thư Đoàn trường (GV THPT + Đoàn TN)',
    items: [
      { axis: 'T1', code: 'PBT1.01', name: 'Thực hiện nhiệm vụ giảng dạy bộ môn theo định mức tiết dạy (đã giảm trừ kiêm nhiệm theo TT 05/2025/TT-BGDĐT); cập nhật học bạ điện tử', assigned: 8.5, evidence: 'Thời khóa biểu, giáo án, sổ điểm/học bạ điện tử VnEdu' },
      { axis: 'T1', code: 'PBT1.02', name: 'Trực tiếp điều hành đội cờ đỏ/thanh niên xung kích kiểm tra nề nếp, nội quy học sinh hàng ngày; tổng hợp điểm thi đua các lớp tuần/tháng/kỳ', assigned: 8.5, evidence: 'Sổ theo dõi nề nếp, bảng điểm thi đua tuần/tháng/học kỳ' },
      { axis: 'T1', code: 'PBT1.03', name: 'Tham mưu, giúp việc Bí thư Đoàn xây dựng và trực tiếp tổ chức triển khai các hoạt động phong trào, văn hóa – văn nghệ, TDTT, ngày kỷ niệm', assigned: 8.0, evidence: 'Kế hoạch/kịch bản chương trình, báo cáo và hình ảnh thực hiện' },
      { axis: 'T2', code: 'PBT2.01', name: 'Trực tiếp theo dõi, đôn đốc lịch sinh hoạt, nội dung hoạt động và hiệu quả sản phẩm của các câu lạc bộ học sinh trong nhà trường', assigned: 5.0, evidence: 'Sổ theo dõi CLB, báo cáo định kỳ của các Chủ nhiệm CLB' },
      { axis: 'T2', code: 'PBT2.02', name: 'Trực tiếp triển khai các hoạt động ngoại khóa, ngoài giờ lên lớp, trải nghiệm hướng nghiệp tập thể và các cuộc thi ngoài chuyên môn', assigned: 5.0, evidence: 'Danh sách tham gia, biên bản chấm giải, kết quả cuộc thi' },
      { axis: 'T3', code: 'PBT3.01', name: 'Trực tiếp phụ trách hồ sơ công tác đoàn vụ: tổ chức lớp cảm tình Đoàn, hoàn thiện hồ sơ kết nạp, cấp phát/chuyển sinh hoạt sổ đoàn viên', assigned: 3.5, evidence: 'Danh sách kết nạp, sổ quản lý đoàn viên, sổ chuyển sinh hoạt Đoàn' },
      { axis: 'T3', code: 'PBT3.02', name: 'Phối hợp chặt chẽ với GVCN, nhân viên y tế, bảo vệ và Ban cán sự các lớp nhắc nhở, uốn nắn học sinh vi phạm nội quy, vệ sinh, ATGT', assigned: 3.5, evidence: 'Sổ theo dõi nề nếp, biên bản làm việc với học sinh/GVCN' },
      { axis: 'T3', code: 'PBT3.03', name: 'Tham gia sinh hoạt tổ chuyên môn, bồi dưỡng nâng cao năng lực giảng dạy và tham gia đầy đủ lớp tập huấn nghiệp vụ công tác Đoàn', assigned: 3.0, evidence: 'Sổ sinh hoạt chuyên môn, chứng nhận tập huấn/bồi dưỡng' },
      { axis: 'T4', code: 'PBT4.01', name: 'Tham gia theo dõi, chứng kiến công tác công khai trong nhà trường khi được phân công; phối hợp đối chiếu số liệu thi đua, khen thưởng, kỷ luật', assigned: 3.5, evidence: 'Biên bản chứng kiến công khai, bảng đối chiếu số liệu' },
      { axis: 'T4', code: 'PBT4.02', name: 'Quản lý, ghi chép đầy đủ sổ biên bản họp BCH, sổ trực tuần, hồ sơ các phong trào và theo dõi bảo quản thiết bị âm thanh, khánh tiết Đoàn', assigned: 3.5, evidence: 'Sổ biên bản, tủ hồ sơ phong trào, sổ mượn – trả dụng cụ' },
      { axis: 'T4', code: 'PBT4.03', name: 'Giám sát an toàn cho học sinh trong các buổi tập luyện văn nghệ, thi đấu TDTT, ngoại khóa và trực cổng kiểm tra ATGT đầu/cuối buổi học', assigned: 3.0, evidence: 'Lịch trực ATGT, báo cáo giám sát hoạt động ngoại khóa' },
      { axis: 'T5', code: 'PBT5.01', name: 'Vận hành công cụ số hóa chấm điểm thi đua lớp, tổng hợp kết quả nề nếp trực tuyến, cập nhật dữ liệu đoàn viên số và ứng dụng CNTT giảng dạy', assigned: 4.0, evidence: 'File/hệ thống chấm điểm thi đua số, ảnh trích xuất dữ liệu' },
      { axis: 'T5', code: 'PBT5.02', name: 'Triển khai truyền thông trực quan (ảnh, tin bài, poster, video) cho các hoạt động CLB, ngoại khóa; tham gia sáng kiến/giải pháp cải tiến', assigned: 4.0, evidence: 'Tin bài/ấn phẩm trên kênh nhà trường, hồ sơ sáng kiến' },
      { axis: 'T6', code: 'PBT6.01', name: 'Phối hợp Bí thư Đoàn kiểm tra việc thực hiện nề nếp, sinh hoạt chi đoàn và chuẩn bị hồ sơ minh chứng công tác Đoàn phục vụ kiểm định', assigned: 2.0, evidence: 'Biên bản kiểm tra, tập minh chứng kiểm định' },
      { axis: 'T6', code: 'PBT6.02', name: 'Phối hợp tổ chức các hoạt động tình nguyện, vệ sinh môi trường, đền ơn đáp nghĩa, giao lưu thanh niên cùng tổ chức Đoàn địa phương', assigned: 2.0, evidence: 'Kế hoạch, danh sách tham gia, biên bản/ảnh hoạt động' },
      { axis: 'T6', code: 'PBT6.03', name: 'Tổng hợp số liệu, hỗ trợ Bí thư Đoàn lập các báo cáo định kỳ, chuyên đề và đột xuất về nề nếp, phong trào, CLB gửi BGH và Đoàn cấp trên', assigned: 1.5, evidence: 'Bảng tổng hợp số liệu, dự thảo và bản báo cáo chính thức' },
      { axis: 'T6', code: 'PBT6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo sự phân công của Ban Giám hiệu và Bí thư Đoàn trường', assigned: 1.5, evidence: 'Văn bản/phiếu giao việc, xác nhận của Lãnh đạo/Bí thư Đoàn' },
    ],
  },
  CNTT: {
    title: 'GV kiêm nhiệm Công nghệ thông tin & CĐS (Bậc 3)',
    items: [
      { axis: 'T1', code: 'CNTT1.01', name: 'Thực hiện nhiệm vụ giảng dạy bộ môn theo định mức tiết dạy (đã giảm trừ kiêm nhiệm); xây dựng kế hoạch bài dạy và cập nhật học bạ điện tử', assigned: 8.5, evidence: 'Thời khóa biểu, giáo án, sổ điểm/học bạ điện tử VnEdu' },
      { axis: 'T1', code: 'CNTT1.02', name: 'Quản lý, vận hành ổn định hạ tầng kỹ thuật CNTT, hệ thống mạng, Website trường, email chung và các phần mềm dùng chung (VnEdu, CSDL ngành)', assigned: 8.5, evidence: 'Nhật ký vận hành hệ thống, Website trường, dữ liệu VnEdu/CSDL ngành' },
      { axis: 'T1', code: 'CNTT1.03', name: 'Tham mưu xây dựng và thực hiện kế hoạch chuyển đổi số, ứng dụng CNTT năm học; cập nhật, rà soát đồng bộ hồ sơ CBGVNV, học sinh trên CSDL ngành', assigned: 8.0, evidence: 'Kế hoạch được duyệt, báo cáo đối soát CSDL ngành và VnEdu' },
      { axis: 'T2', code: 'CNTT2.01', name: 'Hỗ trợ kỹ thuật các kỳ thi, kiểm tra định kỳ, tuyển sinh lớp 10, thi tốt nghiệp THPT; tổ chức xuất dữ liệu, in ấn học bạ, sổ điểm, sổ đăng bộ', assigned: 5.0, evidence: 'Hồ sơ dữ liệu thi, biên bản bàn giao học bạ/sổ điểm/sổ đăng bộ' },
      { axis: 'T2', code: 'CNTT2.02', name: 'Hỗ trợ giáo viên và học sinh ứng dụng CNTT, học liệu số, trí tuệ nhân tạo (AI) trong dạy học và tham gia các cuộc thi về CNTT, STEM, KHKT', assigned: 5.0, evidence: 'Tài liệu hướng dẫn, danh sách/sản phẩm dự thi được hỗ trợ' },
      { axis: 'T3', code: 'CNTT3.01', name: 'Tham gia xây dựng quy chế, tài liệu hướng dẫn kỹ thuật; tổ chức tập huấn, bồi dưỡng kỹ năng số, khai thác phần mềm quản lý và DVC trực tuyến', assigned: 3.5, evidence: 'Tài liệu hướng dẫn, biên bản/danh sách tham dự tập huấn CNTT' },
      { axis: 'T3', code: 'CNTT3.02', name: 'Phối hợp chặt chẽ với PHT phụ trách CNTT (bà Nguyễn Thị Nhàn), các tổ chuyên môn, văn thư, kế toán và thiết bị trong đồng bộ dữ liệu, truyền thông số', assigned: 3.5, evidence: 'Nhật ký hỗ trợ kỹ thuật, xác nhận của PHT phụ trách và các bộ phận' },
      { axis: 'T3', code: 'CNTT3.03', name: 'Tham gia sinh hoạt tổ chuyên môn; chủ động tập huấn, tự bồi dưỡng nâng cao trình độ giảng dạy và cập nhật công nghệ, an toàn thông tin mới', assigned: 3.0, evidence: 'Sổ sinh hoạt chuyên môn, chứng nhận tập huấn CNTT/CĐS' },
      { axis: 'T4', code: 'CNTT4.01', name: 'Kiểm tra, đánh giá tính tuân thủ quy định về CNTT và an toàn thông tin; quản trị phân quyền tài khoản, sao lưu định kỳ dữ liệu chuyên ngành', assigned: 4.0, evidence: 'Nhật ký sao lưu dữ liệu, bảng phân quyền, biên bản kiểm tra ATTT' },
      { axis: 'T4', code: 'CNTT4.02', name: 'Theo dõi hiện trạng thiết bị CNTT (máy chủ, thiết bị mạng, phòng máy tính, máy chiếu/tivi thông minh...); tham mưu phương án bảo trì, sửa chữa', assigned: 3.0, evidence: 'Sổ theo dõi thiết bị CNTT, phiếu đề xuất sửa chữa gửi bộ phận CSVC' },
      { axis: 'T4', code: 'CNTT4.03', name: 'Quản lý, lưu trữ bảo mật hồ sơ kỹ thuật hệ thống, thông tin tên miền/tài khoản quản trị, chữ ký số tập trung và nhật ký xử lý sự cố CNTT', assigned: 3.0, evidence: 'Hồ sơ kỹ thuật hệ thống, sổ bàn giao/quản lý tài khoản' },
      { axis: 'T5', code: 'CNTT5.01', name: 'Nghiên cứu, đề xuất và triển khai ứng dụng các giải pháp số, công cụ tự động hóa, bảng theo dõi số phục vụ điều hành, quản trị dữ liệu và dạy học', assigned: 4.0, evidence: 'Sản phẩm/công cụ số đã đưa vào sử dụng, báo cáo tổng kết' },
      { axis: 'T5', code: 'CNTT5.02', name: 'Thực hiện sáng kiến kinh nghiệm hoặc đề tài/chuyên đề ứng dụng CNTT, chuyển đổi số trong dạy học và quản lý giáo dục', assigned: 4.0, evidence: 'Hồ sơ sáng kiến/chuyên đề, biên bản nghiệm thu' },
      { axis: 'T6', code: 'CNTT6.01', name: 'Phối hợp kiểm tra nội bộ mảng CNTT – chuyển đổi số và chuẩn bị đầy đủ hồ sơ minh chứng tiêu chuẩn ứng dụng CNTT phục vụ kiểm định chất lượng', assigned: 2.0, evidence: 'Biên bản kiểm tra nội bộ, bộ minh chứng tự đánh giá/kiểm định' },
      { axis: 'T6', code: 'CNTT6.02', name: 'Tham gia thực hiện nhiệm vụ phối hợp về an ninh mạng theo quy định; bảo đảm kỹ thuật cho các hội nghị, tập huấn trực tuyến của trường', assigned: 2.0, evidence: 'Văn bản phối hợp an ninh mạng, lịch và nhật ký trực kỹ thuật' },
      { axis: 'T6', code: 'CNTT6.03', name: 'Thực hiện chế độ báo cáo định kỳ, đột xuất về ứng dụng CNTT, mức độ chuyển đổi số và thống kê dữ liệu trên hệ thống của Sở GD&ĐT', assigned: 1.5, evidence: 'Văn bản báo cáo, xác nhận hoàn thành trên hệ thống báo cáo ngành' },
      { axis: 'T6', code: 'CNTT6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng và Phó Hiệu trưởng phụ trách', assigned: 1.5, evidence: 'Văn bản/phiếu giao việc, xác nhận kết quả thực hiện' },
    ],
  },
  TVHS: {
    title: 'GV kiêm nhiệm công tác Tư vấn học sinh (Bậc 3)',
    items: [
      { axis: 'T1', code: 'TVHS1.01', name: 'Thực hiện nhiệm vụ giảng dạy bộ môn theo định mức tiết dạy (đã giảm trừ kiêm nhiệm); xây dựng kế hoạch bài dạy và cập nhật học bạ điện tử', assigned: 8.5, evidence: 'Thời khóa biểu, giáo án, sổ điểm/học bạ điện tử VnEdu' },
      { axis: 'T1', code: 'TVHS1.02', name: 'Lập kế hoạch công tác tư vấn học sinh và công tác xã hội trường học hàng năm trình cấp có thẩm quyền phê duyệt; tổ chức triển khai đúng lộ trình', assigned: 8.5, evidence: 'Kế hoạch năm học được Hiệu trưởng phê duyệt, lịch trực tư vấn' },
      { axis: 'T1', code: 'TVHS1.03', name: 'Tổ chức thực hiện hoạt động tư vấn học sinh toàn diện (bao gồm tư vấn chủ động theo chuyên đề và tư vấn cá nhân/nhóm theo nhu cầu HS, phụ huynh)', assigned: 8.0, evidence: 'Sổ trực phòng tư vấn, phiếu/hồ sơ tư vấn, biên bản chuyên đề' },
      { axis: 'T2', code: 'TVHS2.01', name: 'Phối hợp tổ chức tọa đàm, chuyên đề tư vấn tâm lý lứa tuổi, kỹ năng sống, chọn tổ hợp môn, định hướng nghề nghiệp, phòng ngừa bạo lực học đường', assigned: 5.0, evidence: 'Kế hoạch, tài liệu chuyên đề, biên bản và hình ảnh hoạt động' },
      { axis: 'T2', code: 'TVHS2.02', name: 'Thực hiện sàng lọc, phát hiện sớm và tổ chức hỗ trợ kịp thời học sinh gặp khó khăn tâm lý, áp lực học tập, hoàn cảnh đặc biệt hoặc nguy cơ bỏ học', assigned: 5.0, evidence: 'Phiếu khảo sát sàng lọc, hồ sơ theo dõi hỗ trợ (bảo mật)' },
      { axis: 'T3', code: 'TVHS3.01', name: 'Phối hợp chặt chẽ với GVCN, giáo viên bộ môn, cha mẹ học sinh và Ban Giám hiệu trong theo dõi, thống nhất biện pháp đồng hành hỗ trợ học sinh', assigned: 3.5, evidence: 'Sổ phối hợp GVCN – phụ huynh, biên bản làm việc' },
      { axis: 'T3', code: 'TVHS3.02', name: 'Xây dựng tài liệu, chương trình bồi dưỡng/chia sẻ chuyên môn ngắn cho GVCN và lực lượng hỗ trợ về kỹ năng lắng nghe, nhận diện tâm lý học sinh', assigned: 3.5, evidence: 'Tài liệu tập huấn/chia sẻ, biên bản sinh hoạt chuyên đề GVCN' },
      { axis: 'T3', code: 'TVHS3.03', name: 'Tham gia sinh hoạt tổ chuyên môn; hoàn thành các chương trình bồi dưỡng, tự học, tự bồi dưỡng nâng cao năng lực giảng dạy và nghiệp vụ tư vấn HS', assigned: 3.0, evidence: 'Giấy chứng nhận bồi dưỡng, sổ tự bồi dưỡng chuyên môn' },
      { axis: 'T4', code: 'TVHS4.01', name: 'Quản lý, theo dõi đầy đủ hệ thống hồ sơ, sổ sách liên quan đến công tác tư vấn học sinh và công tác xã hội trường học theo quy định', assigned: 3.5, evidence: 'Sổ trực tư vấn, sổ theo dõi ca, danh mục hồ sơ lưu trữ' },
      { axis: 'T4', code: 'TVHS4.02', name: 'Tuân thủ tuyệt đối quy định bảo mật thông tin cá nhân, đời tư, hồ sơ tâm lý của học sinh và phụ huynh; bảo quản cơ sở vật chất phòng tư vấn', assigned: 3.5, evidence: 'Tủ hồ sơ có khóa, nội quy phòng tư vấn, kết quả kiểm tra nội bộ' },
      { axis: 'T4', code: 'TVHS4.03', name: 'Tham mưu phương án ứng phó, phòng ngừa rủi ro khủng hoảng tâm lý, bạo lực học đường, an toàn không gian mạng; đề xuất kết nối chuyển gửi chuyên gia', assigned: 3.0, evidence: 'Quy trình ứng phó tình huống, biên bản tham mưu chuyển gửi' },
      { axis: 'T5', code: 'TVHS5.01', name: 'Xây dựng và duy trì kênh tiếp nhận nhu cầu, đặt lịch và tư vấn trực tuyến an toàn, bảo mật (hòm thư số, biểu mẫu trực tuyến, góc tư vấn số)', assigned: 4.0, evidence: 'Link biểu mẫu/hòm thư số, thống kê lượt tiếp nhận và phản hồi' },
      { axis: 'T5', code: 'TVHS5.02', name: 'Ứng dụng CNTT trong khảo sát nhu cầu tâm lý – hướng nghiệp học sinh, phân tích dữ liệu khảo sát; thực hiện sáng kiến kinh nghiệm/giải pháp cải tiến', assigned: 4.0, evidence: 'Báo cáo khảo sát trực tuyến, hồ sơ sáng kiến kinh nghiệm' },
      { axis: 'T6', code: 'TVHS6.01', name: 'Phối hợp kiểm tra nội bộ công tác tư vấn – công tác xã hội trường học và hoàn thiện bộ hồ sơ minh chứng phục vụ tự đánh giá, kiểm định chất lượng', assigned: 2.0, evidence: 'Biên bản kiểm tra nội bộ, bộ minh chứng kiểm định' },
      { axis: 'T6', code: 'TVHS6.02', name: 'Phối hợp với các tổ chức, cơ quan địa phương (Công an xã, Trạm Y tế, Hội Phụ nữ, cơ sở tư vấn chuyên môn) trong bảo vệ trẻ em, công tác xã hội', assigned: 2.0, evidence: 'Văn bản/biên bản phối hợp, báo cáo kết quả hỗ trợ' },
      { axis: 'T6', code: 'TVHS6.03', name: 'Thực hiện đầy đủ, đúng hạn chế độ báo cáo định kỳ, thường xuyên và đột xuất về công tác tư vấn học sinh gửi PHT phụ trách, Hiệu trưởng và Sở GD&ĐT', assigned: 1.5, evidence: 'Các bản báo cáo định kỳ, đột xuất đã nộp' },
      { axis: 'T6', code: 'TVHS6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng và Phó Hiệu trưởng phụ trách', assigned: 1.5, evidence: 'Văn bản/phiếu giao việc, xác nhận kết quả thực hiện' },
    ],
  },
  KT: {
    title: 'Kế toán – VCHT12/GD-THPT (Bậc 3)',
    items: [
      { axis: 'T1', code: 'KT1.01', name: 'Trực tiếp ghi chép, hạch toán kế toán thu – chi các nguồn kinh phí; soát xét chứng từ; tham mưu xây dựng, cập nhật Quy chế chi tiêu nội bộ', assigned: 8.5, evidence: 'Sổ kế toán, Quy chế chi tiêu nội bộ, văn bản tham mưu, bộ chứng từ' },
      { axis: 'T1', code: 'KT1.02', name: 'Lập dự toán, dự trù chi tiêu; triển khai lập Báo cáo tài chính, Báo cáo kế toán quản trị, Báo cáo quyết toán định kỳ theo chế độ kế toán', assigned: 8.5, evidence: 'Dự toán được duyệt, Báo cáo tài chính, Báo cáo quyết toán tháng/quý/năm' },
      { axis: 'T1', code: 'KT1.03', name: 'Hoàn thành thủ tục chuyển kinh phí chi lương cho CBGVNV trước ngày 15 hàng tháng và giải quyết kịp thời, chính xác các chế độ, chính sách', assigned: 8.0, evidence: 'Bảng thanh toán lương, ủy nhiệm chi, hồ sơ chi trả chế độ chính sách' },
      { axis: 'T2', code: 'KT2.01', name: 'Bảo đảm dự trù, thanh quyết toán kịp thời kinh phí phục vụ dạy học, các kỳ thi, hội thi, hội họp; phân tích, đánh giá tình hình sử dụng kinh phí', assigned: 5.0, evidence: 'Dự trù được duyệt, chứng từ thanh toán, báo cáo phân tích tài chính' },
      { axis: 'T2', code: 'KT2.02', name: 'Chuẩn bị nội dung, lập bảng biểu, tổ chức niêm yết và thực hiện công khai Báo cáo tài chính, công khai các loại quỹ ngoài ngân sách đúng luật', assigned: 5.0, evidence: 'Biểu mẫu công khai, biên bản niêm yết, báo cáo công khai' },
      { axis: 'T3', code: 'KT3.01', name: 'Tham mưu công tác cán bộ; theo dõi nâng lương, phụ cấp thâm niên (PCTN), lập biểu mẫu họp Hội đồng lương và đối chiếu dữ liệu BHXH, BHYT, BHTN', assigned: 3.5, evidence: 'Sổ theo dõi lương, biên bản Hội đồng lương, thông báo đóng BHXH' },
      { axis: 'T3', code: 'KT3.02', name: 'Nghiên cứu văn bản, đề xuất phương án và dự thảo các hợp đồng lao động trong nhà trường; giao tiếp chuẩn mực, hướng dẫn thủ tục tài chính', assigned: 3.5, evidence: 'Tờ trình, dự thảo và bản hợp đồng lao động đã ký, phản hồi CBGVNV' },
      { axis: 'T3', code: 'KT3.03', name: 'Tham gia đầy đủ các lớp tập huấn, đào tạo, bồi dưỡng, tự bồi dưỡng cập nhật chính sách, chế độ kế toán – tài chính nhà nước nâng cao năng lực bậc 3', assigned: 3.0, evidence: 'Giấy chứng nhận bồi dưỡng, tài liệu tập huấn, văn bản áp dụng mới' },
      { axis: 'T4', code: 'KT4.01', name: 'Bảo quản, lưu trữ hồ sơ, tài liệu, chứng từ kế toán đúng nguyên tắc tài chính và bảo mật thông tin; phòng ngừa sai sót, thất thoát công quỹ', assigned: 3.5, evidence: 'Kho chứng từ kế toán, danh mục hồ sơ lưu trữ' },
      { axis: 'T4', code: 'KT4.02', name: 'Phối hợp cùng thủ quỹ kiểm kê quỹ tiền mặt định kỳ hàng tháng và báo cáo tình hình thu – chi, tồn quỹ với Hiệu trưởng', assigned: 3.5, evidence: 'Biên bản kiểm kê quỹ hàng tháng, báo cáo trình Hiệu trưởng' },
      { axis: 'T4', code: 'KT4.03', name: 'Theo dõi sổ sách tài sản công, công cụ dụng cụ; phối hợp kiểm kê tài sản định kỳ, đánh giá hiệu quả quản lý sử dụng tài sản và hồ sơ CSVC', assigned: 3.0, evidence: 'Sổ tài sản, biên bản kiểm kê, hồ sơ thanh toán mua sắm/CSVC' },
      { axis: 'T5', code: 'KT5.01', name: 'Vận hành thành thạo phần mềm kế toán, dịch vụ công Kho bạc điện tử, hóa đơn điện tử, BHXH điện tử, thanh toán không dùng tiền mặt', assigned: 4.0, evidence: 'Nhật ký giao dịch DVC Kho bạc, dữ liệu phần mềm kế toán' },
      { axis: 'T5', code: 'KT5.02', name: 'Đổi mới, chuẩn hóa biểu mẫu chứng từ, số hóa sổ sách tài chính và cải tiến quy trình thanh toán nội bộ; đề xuất giải pháp tháo gỡ vướng mắc', assigned: 4.0, evidence: 'Bộ mẫu biểu, kho lưu trữ số, báo cáo kết quả cải tiến' },
      { axis: 'T6', code: 'KT6.01', name: 'Triển khai thực hiện công tác tự kiểm tra tài chính – kế toán; phối hợp kiểm tra nội bộ, thanh tra/kiểm toán, giải trình và khắc phục sau kiểm tra', assigned: 2.0, evidence: 'Biên bản tự kiểm tra, biên bản kiểm tra/kiểm toán, báo cáo khắc phục' },
      { axis: 'T6', code: 'KT6.02', name: 'Thực hiện đầy đủ, đúng hạn chế độ báo cáo định kỳ, đột xuất về thu – chi tài chính, tài sản công gửi Hiệu trưởng, Sở GD&ĐT và cơ quan chức năng', assigned: 2.0, evidence: 'Văn bản báo cáo, xác nhận nộp trên hệ thống báo cáo' },
      { axis: 'T6', code: 'KT6.03', name: 'Thực hiện công tác tiếp tân khi nhà trường có khách và làm thêm công việc giáo vụ khi được triệu tập', assigned: 1.5, evidence: 'Lịch phân công, xác nhận của Lãnh đạo phụ trách' },
      { axis: 'T6', code: 'KT6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng/Lãnh đạo đơn vị', assigned: 1.5, evidence: 'Văn bản/phiếu giao việc, sản phẩm và xác nhận hoàn thành' },
    ],
  },
  TB: {
    title: 'Thiết bị, thí nghiệm – VCHT04/GD-THPT (Bậc 3)',
    items: [
      { axis: 'T1', code: 'TB1.01', name: 'Lập kế hoạch phục vụ dạy học, kế hoạch sử dụng, mua sắm, sửa chữa thiết bị năm học; tiếp nhận đăng ký và theo dõi tiết dạy tại phòng chức năng', assigned: 8.5, evidence: 'Kế hoạch năm học được duyệt, sổ đăng ký và theo dõi phòng chức năng' },
      { axis: 'T1', code: 'TB1.02', name: 'Phối hợp với giáo viên chuẩn bị kịp thời, đầy đủ thiết bị, hóa chất, vật liệu cần thiết cho các bài thực hành, thí nghiệm Vật lý, Hóa – Sinh, vi tính', assigned: 8.5, evidence: 'Phiếu/sổ mượn trả thiết bị, nhật ký phòng thí nghiệm, phản hồi của GV' },
      { axis: 'T1', code: 'TB1.03', name: 'Quản lý, bảo quản, sử dụng toàn bộ tài sản, thiết bị các phòng vi tính, phòng thí nghiệm Vật lý, Hóa – Sinh, Nghe – Nhìn; trực tiếp sửa chữa đơn giản', assigned: 8.0, evidence: 'Sổ tài sản thiết bị, hồ sơ kỹ thuật, sổ nhật ký sửa chữa/bảo dưỡng' },
      { axis: 'T2', code: 'TB2.01', name: 'Chủ trì các nội dung sinh hoạt chuyên đề về thiết bị, thí nghiệm ở trường; chủ trì tổ chức làm đồ dùng dạy học, thiết bị đơn giản tự làm', assigned: 5.0, evidence: 'Kế hoạch, tài liệu, biên bản sinh hoạt chuyên đề; biên bản nghiệm thu đồ dùng' },
      { axis: 'T2', code: 'TB2.02', name: 'Phối hợp tổ chức, hỗ trợ kỹ thuật và tham gia đánh giá các cuộc thi khoa học kỹ thuật (KHKT), STEM của học sinh từ cấp trường trở lên', assigned: 5.0, evidence: 'Quyết định phân công, biên bản hỗ trợ/chấm thi KHKT – STEM' },
      { axis: 'T3', code: 'TB3.01', name: 'Trực tiếp giúp việc Phó Hiệu trưởng phụ trách (ông Nguyễn Văn Nam); phối hợp chặt chẽ với các tổ chuyên môn, GV và HS trong khai thác thiết bị', assigned: 3.5, evidence: 'Sổ theo dõi sử dụng thiết bị, xác nhận của Phó Hiệu trưởng phụ trách' },
      { axis: 'T3', code: 'TB3.02', name: 'Thứ 6 hàng tuần kiểm tra kỹ thuật, vệ sinh thiết bị, phòng chức năng; báo cáo PHT phụ trách số tiết GV không dạy theo kế hoạch và lịch đăng ký', assigned: 3.5, evidence: 'Sổ kiểm tra kỹ thuật Thứ 6 hàng tuần, báo cáo gửi Phó Hiệu trưởng' },
      { axis: 'T3', code: 'TB3.03', name: 'Hoàn thành các chương trình bồi dưỡng; tự học, tự bồi dưỡng nâng cao năng lực chuyên môn nghiệp vụ về thiết bị, thí nghiệm bậc 3', assigned: 3.0, evidence: 'Chứng nhận bồi dưỡng, sổ tự bồi dưỡng chuyên môn' },
      { axis: 'T4', code: 'TB4.01', name: 'Bảo đảm đầy đủ các điều kiện về an toàn lao động, an toàn hóa chất, điện và phòng chống cháy nổ (PCCC) trong thực hành, thí nghiệm và lưu kho', assigned: 4.0, evidence: 'Sổ quản lý hóa chất, nhật ký kiểm tra an toàn PCCC phòng thí nghiệm' },
      { axis: 'T4', code: 'TB4.02', name: 'Báo cáo và đề xuất với Hiệu trưởng phương án thanh lý, tiêu hủy thiết bị, hóa chất hỏng, hết hạn sử dụng theo đúng quy định', assigned: 3.0, evidence: 'Tờ trình đề xuất, quyết định và biên bản thanh lý/tiêu hủy' },
      { axis: 'T4', code: 'TB4.03', name: 'Kiểm kê định kỳ trang thiết bị, hóa chất, đồ dùng dạy học; tham gia công tác kiểm kê tài sản định kỳ hàng năm của nhà trường', assigned: 3.0, evidence: 'Biên bản kiểm kê định kỳ, báo cáo đề xuất mua sắm/sửa chữa' },
      { axis: 'T5', code: 'TB5.01', name: 'Chủ trì khai thác, vận hành phần mềm ứng dụng quản lý thiết bị dạy học đúng quy trình; số hóa danh mục thiết bị, hóa chất và sổ thực hành', assigned: 4.0, evidence: 'Dữ liệu trích xuất từ phần mềm quản lý thiết bị, nhật ký cập nhật' },
      { axis: 'T5', code: 'TB5.02', name: 'Cải tiến phương thức đăng ký mượn thiết bị/phòng bộ môn trực tuyến; ứng dụng CNTT hỗ trợ GV khai thác hiệu quả phòng vi tính, thí nghiệm số', assigned: 4.0, evidence: 'Link/lịch đăng ký trực tuyến, tài liệu hướng dẫn, số liệu khai thác' },
      { axis: 'T6', code: 'TB6.01', name: 'Lập báo cáo định kỳ công tác thiết bị; kết thúc HK I và năm học báo cáo thống kê số tiết thực hành, thí nghiệm, sử dụng CNTT và nghe nhìn', assigned: 2.0, evidence: 'Báo cáo định kỳ, báo cáo thống kê HK I và cả năm' },
      { axis: 'T6', code: 'TB6.02', name: 'Phối hợp kiểm tra nội bộ công tác thiết bị, thí nghiệm và chuẩn bị hồ sơ minh chứng phục vụ tự đánh giá, kiểm định chất lượng trường chuẩn', assigned: 2.0, evidence: 'Biên bản kiểm tra nội bộ, bộ minh chứng kiểm định chất lượng' },
      { axis: 'T6', code: 'TB6.03', name: 'Thực hiện công tác tiếp tân khi nhà trường có khách và làm thêm công việc giáo vụ khi được triệu tập', assigned: 1.5, evidence: 'Lịch phân công, xác nhận của Lãnh đạo phụ trách' },
      { axis: 'T6', code: 'TB6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng/Lãnh đạo đơn vị', assigned: 1.5, evidence: 'Văn bản/phiếu giao việc, xác nhận kết quả thực hiện' },
    ],
  },
  YT: {
    title: 'Y tế trường học – VCHT06/GD-THPT (Bậc 2)',
    items: [
      { axis: 'T1', code: 'YT1.01', name: 'Lập kế hoạch y tế trường học năm học; tham mưu và tổ chức khám, kiểm tra sức khỏe định kỳ đầu năm cho HS; lập, cập nhật sổ sức khỏe học sinh', assigned: 8.5, evidence: 'Kế hoạch năm học, biên bản khám sức khỏe, sổ theo dõi sức khỏe HS' },
      { axis: 'T1', code: 'YT1.02', name: 'Thực hiện khám chữa bệnh thông thường, sơ cứu, sơ cấp cứu ban đầu cho người học, CBGVNV; tư vấn sức khỏe, dinh dưỡng, phòng chống bệnh tật', assigned: 8.5, evidence: 'Sổ trực y tế, sổ cấp phát thuốc, sổ tư vấn sức khỏe, biên bản xử lý sự cố' },
      { axis: 'T1', code: 'YT1.03', name: 'Lập sổ theo dõi vệ sinh học đường hàng ngày từng lớp và toàn trường; từng buổi học kiểm tra vệ sinh, bàn ghế, ánh sáng, an toàn phòng học, phòng dịch', assigned: 8.0, evidence: 'Sổ theo dõi vệ sinh học đường, nhật ký kiểm tra phòng học, hồ sơ phòng dịch' },
      { axis: 'T2', code: 'YT2.01', name: 'Tuyên truyền, giáo dục sức khỏe, phòng chống bệnh học đường, HIV/AIDS, vệ sinh ATTP; bảo đảm an toàn, vệ sinh lao động, phòng chống tai nạn thương tích', assigned: 5.0, evidence: 'Bài tuyên truyền, kế hoạch, ảnh/biên bản các buổi truyền thông' },
      { axis: 'T2', code: 'YT2.02', name: 'Bảo đảm công tác trực y tế, cơ số thuốc và dụng cụ sơ cứu phục vụ các kỳ thi, hội thao, hoạt động trải nghiệm, ngoại khóa và hoạt động tập thể', assigned: 5.0, evidence: 'Lịch trực y tế kỳ thi/sự kiện, xác nhận của Ban Tổ chức' },
      { axis: 'T3', code: 'YT3.01', name: 'Hàng ngày hướng dẫn và giám sát nhân viên vệ sinh quét dọn vệ sinh trường học; chịu trách nhiệm trước Hiệu trưởng về vệ sinh học đường', assigned: 3.5, evidence: 'Sổ giám sát vệ sinh, báo cáo đánh giá hàng tuần/tháng' },
      { axis: 'T3', code: 'YT3.02', name: 'Xây dựng mối liên hệ giữa nhà trường với gia đình, GVCN, Đoàn trường và cộng đồng chăm sóc sức khỏe người học và chấn chỉnh nề nếp vệ sinh lớp', assigned: 3.5, evidence: 'Sổ phối hợp gia đình/GVCN, bảng tổng hợp vệ sinh lớp gửi Đoàn trường' },
      { axis: 'T3', code: 'YT3.03', name: 'Tham gia đầy đủ các lớp tập huấn, bồi dưỡng chuyên môn nghiệp vụ y tế trường học, phòng chống dịch bệnh và sơ cấp cứu nâng cao năng lực', assigned: 3.0, evidence: 'Giấy chứng nhận bồi dưỡng, tài liệu tập huấn y tế' },
      { axis: 'T4', code: 'YT4.01', name: 'Tham mưu Ban Giám hiệu bảo đảm CSVC, trang thiết bị phòng y tế, tủ thuốc thiết yếu và vật tư tiêu hao; quản lý xuất – nhập thuốc chặt chẽ', assigned: 3.5, evidence: 'Sổ xuất – nhập thuốc, biên bản kiểm kê tủ thuốc, dự trù' },
      { axis: 'YT4.02', name: 'Giám sát bảo đảm vệ sinh môi trường học tập, nguồn nước uống, công trình vệ sinh, thu gom rác thải; đề xuất khắc phục kịp thời hư hỏng phòng học', assigned: 3.5, evidence: 'Sổ theo dõi phòng học/công trình vệ sinh, phiếu đề xuất sửa chữa' },
      { axis: 'YT4.03', name: 'Quản lý, lưu trữ bảo mật hồ sơ y tế trường học, hồ sơ phòng chống dịch bệnh và phối hợp quản lý dữ liệu bảo hiểm y tế (BHYT) học sinh', assigned: 3.0, evidence: 'Tủ hồ sơ y tế, danh mục hồ sơ lưu trữ, danh sách BHYT học sinh' },
      { axis: 'T5', code: 'YT5.01', name: 'Số hóa danh sách theo dõi sức khỏe học sinh, sổ vệ sinh học đường; cập nhật dữ liệu y tế trên hệ thống quản lý và hướng dẫn DVC BHYT trực tuyến', assigned: 4.0, evidence: 'File dữ liệu số, báo cáo trích xuất từ phần mềm/CSDL' },
      { axis: 'T5', code: 'YT5.02', name: 'Cải tiến phương thức kiểm tra và phản hồi nhanh tình trạng vệ sinh, an toàn phòng học từng buổi học qua bảng kiểm chuẩn hóa và kênh điều hành số', assigned: 4.0, evidence: 'Mẫu bảng kiểm, nhật ký phản hồi trên nhóm Zalo nhà trường' },
      { axis: 'T6', code: 'YT6.01', name: 'Trực tiếp giúp việc Phó Hiệu trưởng phụ trách (bà Nguyễn Thị Nhàn) về công tác y tế, lao động vệ sinh, xây dựng trường học xanh – sạch – đẹp, an toàn', assigned: 2.0, evidence: 'Kế hoạch, báo cáo tổng hợp, hồ sơ minh chứng kiểm định' },
      { axis: 'T6', code: 'YT6.02', name: 'Làm đầu mối phối hợp với cơ sở y tế địa phương (Trạm Y tế xã) triển khai hoạt động y tế trường học; thống kê, báo cáo định kỳ, đột xuất', assigned: 2.0, evidence: 'Văn bản/biên bản phối hợp y tế, các báo cáo định kỳ và đột xuất' },
      { axis: 'T6', code: 'YT6.03', name: 'Thực hiện công tác tiếp tân khi nhà trường có khách và làm thêm công việc giáo vụ khi được triệu tập', assigned: 1.5, evidence: 'Lịch phân công, xác nhận của Lãnh đạo phụ trách' },
      { axis: 'T6', code: 'YT6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng/Ban Giám hiệu', assigned: 1.5, evidence: 'Phiếu/văn bản giao việc, xác nhận kết quả thực hiện' },
    ],
  },
  VT: {
    title: 'Văn thư kiêm Thủ quỹ, Giáo vụ – VCHT14/GD-THPT (Bậc 3)',
    items: [
      { axis: 'T1', code: 'VT1.01', name: 'Trực tiếp thực thi nhiệm vụ văn thư: tiếp nhận, vào sổ công văn đi – đến; hàng ngày 02 lần cập nhật Gmail trường và vnptioffice.vn, chuyển văn bản kịp thời', assigned: 9.0, evidence: 'Sổ công văn đi – đến, nhật ký hệ thống vnptioffice.vn và Gmail trường' },
      { axis: 'T1', code: 'VT1.02', name: 'Quản lý, sử dụng an toàn con dấu nhà trường; soát xét thể thức văn bản ban hành; thực hiện quản lý, cấp phát văn bằng, chứng chỉ đúng quy định', assigned: 8.0, evidence: 'Sổ cấp phát bằng, biên bản bàn giao bằng, hồ sơ quản lý sử dụng con dấu' },
      { axis: 'T1', code: 'VT1.03', name: 'Thực hiện quản lý, lập hồ sơ, lưu giữ và thống kê lưu trữ văn bản đi – đến cùng hồ sơ, sổ sách chung (bản giấy và Google Drive) đúng nghiệp vụ', assigned: 8.0, evidence: 'Danh mục hồ sơ lưu trữ, tủ hồ sơ, kho lưu trữ Google Drive, bảng thống kê' },
      { axis: 'T2', code: 'VT2.01', name: 'Thực hiện công tác giáo vụ (kiêm nhiệm): quản lý, chuẩn hóa, lưu trữ và hoàn thiện hệ thống hồ sơ, sổ sách học sinh (học bạ, sổ đăng bộ, chuyển trường)', assigned: 5.0, evidence: 'Sổ đăng bộ, hồ sơ học sinh, biên bản giao nhận hồ sơ' },
      { axis: 'T2', code: 'VT2.02', name: 'Phối hợp thực hiện công tác tuyển sinh lớp 10, kiểm tra định kỳ, thi tốt nghiệp THPT, đánh giá học sinh và tổng hợp kết quả học tập, rèn luyện', assigned: 5.0, evidence: 'Hồ sơ tuyển sinh/kỳ thi, danh sách phòng thi, báo cáo tổng hợp giáo vụ' },
      { axis: 'T3', code: 'VT3.01', name: 'Trực tiếp giúp việc Phó Hiệu trưởng phụ trách chuyên môn (ông Nguyễn Văn Nam) trong tổng hợp, quản lý sổ sách và triển khai hồ sơ giáo vụ', assigned: 3.5, evidence: 'Hồ sơ chuyên môn, xác nhận của Phó Hiệu trưởng phụ trách' },
      { axis: 'T3', code: 'VT3.02', name: 'Phối hợp các tổ chuyên môn, GVCN, CBGVNV, phụ huynh và học sinh trong luân chuyển văn bản, sao y, xác nhận và trả hồ sơ hành chính', assigned: 3.5, evidence: 'Sổ giao nhận hồ sơ, sổ cấp giấy xác nhận, phản hồi của phụ huynh/CBGVNV' },
      { axis: 'T3', code: 'VT3.03', name: 'Hoàn thành các chương trình bồi dưỡng, tự bồi dưỡng nâng cao năng lực chuyên môn nghiệp vụ văn thư – lưu trữ, giáo vụ và thủ quỹ đáp ứng chuẩn bậc 3', assigned: 3.0, evidence: 'Giấy chứng nhận bồi dưỡng, sổ theo dõi cập nhật văn bản nghiệp vụ' },
      { axis: 'T4', code: 'VT4.01', name: 'Kiêm nhiệm thủ quỹ: thu – chi tiền mặt theo chứng từ; bảo quản an toàn tuyệt đối tiền mặt; cập nhật sổ quỹ chính xác, kiểm kê quỹ cuối ngày/tháng', assigned: 4.0, evidence: 'Sổ quỹ tiền mặt, biên bản kiểm kê quỹ, báo cáo Hiệu trưởng hàng tháng' },
      { axis: 'T4', code: 'VT4.02', name: 'Bảo đảm an ninh, bảo mật con dấu, tài liệu mật, phôi văn bằng và dữ liệu hồ sơ học sinh, CBGVNV', assigned: 3.0, evidence: 'Nhật ký bảo quản dấu/tài liệu, kết quả kiểm tra nội bộ' },
      { axis: 'T4', code: 'VT4.03', name: 'Tham gia công tác kiểm kê tài sản định kỳ hàng năm và bảo quản thiết bị văn phòng được giao sử dụng', assigned: 3.0, evidence: 'Quyết định/biên bản kiểm kê tài sản hàng năm' },
      { axis: 'T5', code: 'VT5.01', name: 'Vận hành thông suốt hệ thống quản lý tài liệu điện tử (vnptioffice.vn), ký số, lập hồ sơ điện tử chuẩn hóa trên Google Drive và hướng dẫn DVC trực tuyến', assigned: 4.0, evidence: 'Hệ thống vnptioffice.vn, kho hồ sơ điện tử Google Drive của trường' },
      { axis: 'T5', code: 'VT5.02', name: 'Cải tiến quy trình tiếp nhận, phân luồng văn bản, thống kê lưu trữ và giải quyết thủ tục hồ sơ học sinh theo hướng số hóa, tinh gọn', assigned: 4.0, evidence: 'Mẫu biểu chuẩn hóa, báo cáo kết quả cải tiến quy trình' },
      { axis: 'T6', code: 'VT6.01', name: 'Phối hợp kiểm tra nội bộ công tác văn thư – lưu trữ, kiểm kê quỹ tiền mặt và hoàn thiện hồ sơ minh chứng phục vụ tự đánh giá, kiểm định chất lượng', assigned: 2.0, evidence: 'Biên bản kiểm tra nội bộ, hồ sơ khắc phục' },
      { axis: 'T6', code: 'VT6.02', name: 'Thực hiện đầy đủ, đúng hạn chế độ báo cáo, thống kê định kỳ và đột xuất về văn thư – lưu trữ, cấp phát bằng, giáo vụ và sử dụng tiền mặt', assigned: 2.0, evidence: 'Văn bản báo cáo, nhật ký nộp báo cáo' },
      { axis: 'T6', code: 'VT6.03', name: 'Thực hiện công tác tiếp tân khi nhà trường có khách đến công tác, làm việc', assigned: 1.5, evidence: 'Lịch tiếp khách, đánh giá của Lãnh đạo' },
      { axis: 'T6', code: 'VT6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng/Lãnh đạo đơn vị', assigned: 1.5, evidence: 'Văn bản/phiếu giao việc, sản phẩm hoàn thành' },
    ],
  },
  BV: {
    title: 'Bảo vệ – Hợp đồng lao động (NĐ 111/2022)',
    items: [
      { axis: 'T1', code: 'BV1.01', name: 'Bảo vệ tài sản nhà trường; bảo vệ tính mạng, tài sản của CBGVNV, học sinh khi đến trường công tác, học tập', assigned: 9.0, evidence: 'Sổ giao nhận ca, biên bản kiểm kê, báo cáo an ninh' },
      { axis: 'T1', code: 'BV1.02', name: 'Thường xuyên đóng cổng, kiểm soát người và phương tiện ra, vào cơ quan cả ngày lẫn đêm; không cho học sinh ra ngoài trong giờ học trái quy định', assigned: 8.0, evidence: 'Sổ đăng ký ra vào cổng, giấy xin phép có xác nhận Lãnh đạo, camera cổng' },
      { axis: 'T1', code: 'BV1.03', name: 'Nghiêm túc trực 24/24 theo lịch phân công giữa 02 nhân viên; thực hiện tuần tra ban đêm và bàn giao ca chặt chẽ', assigned: 8.0, evidence: 'Lịch trực, sổ giao nhận ca có đủ chữ ký 2 bên, dữ liệu camera' },
      { axis: 'T2', code: 'BV2.01', name: 'Khóa, mở cửa các phòng học, phòng họp, phòng chức năng theo thời khóa biểu và lịch công tác', assigned: 5.0, evidence: 'Nhật ký mở/khóa phòng, phản hồi của GVCN và Lãnh đạo trực' },
      { axis: 'T2', code: 'BV2.02', name: 'Bảo đảm trật tự an ninh khu vực cổng, sân trường, nhà xe; phục vụ công tác bảo vệ các kỳ thi, lễ khai giảng, hội họp và hoạt động tập thể', assigned: 5.0, evidence: 'Lịch trực sự kiện/kỳ thi, xác nhận của Lãnh đạo phụ trách' },
      { axis: 'T3', code: 'BV3.01', name: 'Chấp hành kỷ luật lao động, nội quy cơ quan, lịch trực luân phiên; trang phục gọn gàng, lịch sự khi làm việc', assigned: 5.0, evidence: 'Bảng chấm công, sổ trực lãnh đạo, kết quả kiểm tra đột xuất' },
      { axis: 'T3', code: 'BV3.02', name: 'Ứng xử văn hóa khi tiếp khách đến trường; nhiệt tình, chu đáo hướng dẫn khách đến đúng bộ phận làm việc', assigned: 5.0, evidence: 'Sổ theo dõi khách, phản hồi của CBGVNV, khách và phụ huynh' },
      { axis: 'T4', code: 'BV4.01', name: 'Phát hiện, ngăn chặn, trấn áp kịp thời kẻ xấu đột nhập vào trường ngày cũng như đêm; bảo vệ danh dự, thân thể, tài sản nhà trường và thành viên', assigned: 4.0, evidence: 'Sổ trực an ninh, biên bản xử lý sự việc (nếu phát sinh)' },
      { axis: 'T4', code: 'BV4.02', name: 'Kiểm tra, phát hiện các lớp/cá nhân làm hư hỏng tài sản nhà trường; báo ngay Lãnh đạo trực và lập biên bản xử lý', assigned: 3.0, evidence: 'Biên bản lập tại hiện trường, sổ báo cáo Lãnh đạo trực' },
      { axis: 'T4', code: 'BV4.03', name: 'Kiểm tra an toàn phòng chống cháy nổ (PCCC), phòng chống thiên tai, hệ thống điện, nước và khu vực thi công/dễ phát sinh rủi ro trong ca trực', assigned: 3.0, evidence: 'Sổ trực PCCC, biên bản diễn tập/kiểm tra an toàn trụ sở' },
      { axis: 'T5', code: 'BV5.01', name: 'Khai thác hiệu quả hệ thống camera an ninh và sử dụng kênh liên lạc nhanh (nhóm Zalo trực/điện thoại) để báo cáo kịp thời tình huống', assigned: 4.0, evidence: 'Nhật ký kiểm tra camera, lịch sử báo cáo gửi Lãnh đạo' },
      { axis: 'T5', code: 'BV5.02', name: 'Cải tiến lộ trình tuần tra, kiểm soát an ninh và thực hành tiết kiệm điện, nước tại các dãy phòng học, sân trường sau giờ làm việc', assigned: 4.0, evidence: 'Sổ trực, đề xuất sửa chữa/cải tiến gửi Phó Hiệu trưởng CSVC' },
      { axis: 'T6', code: 'BV6.01', name: 'Phối hợp với chính quyền địa phương, Công an xã và lực lượng bảo vệ pháp luật trong bảo đảm an ninh, trật tự địa bàn và cổng trường', assigned: 2.5, evidence: 'Sổ liên hệ/biên bản phối hợp với Công an xã, chính quyền' },
      { axis: 'T6', code: 'BV6.02', name: 'Ghi chép đầy đủ sổ giao ca, sổ theo dõi ra vào và báo cáo định kỳ, đột xuất tình hình an ninh, cơ sở vật chất cho Lãnh đạo', assigned: 2.5, evidence: 'Sổ trực, báo cáo tình hình an ninh' },
      { axis: 'T6', code: 'BV6.03', name: 'Thực hiện các nhiệm vụ đột xuất khác theo sự phân công của Lãnh đạo nhà trường', assigned: 2.0, evidence: 'Lịch/phiếu giao việc, xác nhận của Lãnh đạo' },
    ],
  },
  PV: {
    title: 'Phục vụ / Tạp vụ – Hợp đồng lao động (NĐ 111/2022)',
    items: [
      { axis: 'T1', code: 'PV1.01', name: 'Làm vệ sinh khu hiệu bộ, các phòng làm việc của Lãnh đạo đơn vị, phòng chờ giáo viên và khu vực được phân công', assigned: 9.0, evidence: 'Nhật ký kiểm tra vệ sinh của Y tế/Lãnh đạo, hiện trạng thực tế' },
      { axis: 'T1', code: 'PV1.02', name: 'Đánh trống trường, duy trì chính xác hiệu lệnh ra/vào tiết, chào cờ, kiểm tra, thi cử và các hoạt động tập thể theo quy định', assigned: 8.5, evidence: 'Lịch đánh trống, phản hồi từ Ban Giám hiệu và giáo viên trực' },
      { axis: 'T1', code: 'PV1.03', name: 'Chuẩn bị nước uống phục vụ cán bộ, giáo viên tại phòng chờ và các phòng làm việc', assigned: 7.5, evidence: 'Hiện trạng phục vụ hàng ngày, đánh giá của CBGVNV' },
      { axis: 'T2', code: 'PV2.01', name: 'Chuẩn bị hậu cần (vệ sinh, bàn ghế, nước uống, ấm chén) phục vụ các cuộc họp, hội nghị, tập huấn, lễ kỷ niệm, họp phụ huynh', assigned: 5.0, evidence: 'Lịch họp/sự kiện, xác nhận của bộ phận tổ chức' },
      { axis: 'T2', code: 'PV2.02', name: 'Hỗ trợ hậu cần, vệ sinh khu vực hội đồng thi, phòng chấm thi và các đợt kiểm tra, đánh giá quan trọng của nhà trường', assigned: 5.0, evidence: 'Lịch phục vụ kỳ thi, xác nhận của Lãnh đạo Hội đồng thi' },
      { axis: 'T3', code: 'PV3.01', name: 'Thực hiện công tác tiếp tân khi nhà trường có khách đến công tác, làm việc', assigned: 5.0, evidence: 'Lịch tiếp khách, nhận xét của Lãnh đạo đơn vị' },
      { axis: 'T3', code: 'PV3.02', name: 'Chấp hành sự hướng dẫn, giám sát chuyên môn của nhân viên y tế học đường; phối hợp tốt với tổ văn phòng giữ gìn vệ sinh chung và cảnh quan cơ quan', assigned: 5.0, evidence: 'Sổ giám sát vệ sinh của Y tế học đường, nhận xét của Tổ trưởng/PHT' },
      { axis: 'T4', code: 'PV4.01', name: 'Quản lý, bảo quản tài sản, ấm chén, thiết bị, dụng cụ và hóa chất vệ sinh được giao; dự trù bổ sung vật tư kịp thời', assigned: 3.5, evidence: 'Danh mục dụng cụ bàn giao, phiếu lĩnh vật tư' },
      { axis: 'T4', code: 'PV4.02', name: 'Bảo đảm vệ sinh an toàn nguồn nước uống; thu gom, phân loại rác thải khu hiệu bộ đúng nơi quy định', assigned: 3.5, evidence: 'Kết quả kiểm tra vệ sinh học đường của Y tế/Ban Giám hiệu' },
      { axis: 'T4', code: 'PV4.03', name: 'Kiểm tra tắt điện, quạt, điều hòa, khóa nước và đóng khóa cửa khu hiệu bộ, phòng chờ giáo viên sau khi dọn vệ sinh và hết giờ', assigned: 3.0, evidence: 'Sổ trực bảo vệ, kết quả kiểm tra đột xuất của Lãnh đạo' },
      { axis: 'T5', code: 'PV5.01', name: 'Chủ động cập nhật lịch công tác tuần, lịch họp, thay đổi giờ học/giờ trống qua bảng lịch hoặc nhóm Zalo cơ quan', assigned: 4.0, evidence: 'Tương tác tiếp nhận thông tin trên nhóm Zalo/lịch tuần, kết quả thực tế' },
      { axis: 'T5', code: 'PV5.02', name: 'Sắp xếp quy trình làm việc khoa học theo khung giờ; sử dụng tiết kiệm điện, nước, chè và vật tư vệ sinh', assigned: 4.0, evidence: 'Định mức cấp phát vật tư, đánh giá của Lãnh đạo phụ trách' },
      { axis: 'T6', code: 'PV6.01', name: 'Phối hợp kiểm tra vệ sinh định kỳ với Y tế học đường, Lãnh đạo phụ trách và khắc phục kịp thời các điểm chưa đạt yêu cầu', assigned: 2.5, evidence: 'Sổ theo dõi vệ sinh, xác nhận khắc phục của Y tế học đường' },
      { axis: 'T6', code: 'PV6.02', name: 'Kịp thời phát hiện, phản ánh với Lãnh đạo/bộ phận CSVC khi có hư hỏng thiết bị điện, nước, bàn ghế, khóa cửa tại khu vực phụ trách', assigned: 2.5, evidence: 'Tin nhắn/sổ báo hỏng gửi Phó Hiệu trưởng phụ trách CSVC' },
      { axis: 'T6', code: 'PV6.03', name: 'Thực hiện các nhiệm vụ đột xuất khác do Lãnh đạo đơn vị phân công', assigned: 2.0, evidence: 'Lịch/phiếu giao việc, xác nhận của Lãnh đạo' },
    ],
  },
  TV: {
    title: 'Thư viện viên – VCHT07/GD-THPT (Bậc 3)',
    items: [
      { axis: 'T1', code: 'TV1.01', name: 'Xây dựng kế hoạch thư viện năm học và kế hoạch công tác cá nhân; tổ chức thực hiện đầy đủ quy trình nghiệp vụ thư viện (nhập kho, đăng ký, phân loại, biên mục)', assigned: 8.5, evidence: 'Kế hoạch thư viện được duyệt, kế hoạch cá nhân, sổ đăng ký tổng quát/cá biệt' },
      { axis: 'T1', code: 'TV1.02', name: 'Quản lý toàn bộ sách, báo, tạp chí, tài liệu tham khảo và tổ chức phục vụ đọc tại chỗ, mượn – trả nghiên cứu cho CB, GV, NV và học sinh đúng quy định', assigned: 8.5, evidence: 'Sổ theo dõi mượn – trả sách báo, thẻ bạn đọc, nhật ký phòng đọc' },
      { axis: 'T1', code: 'TV1.03', name: 'Hàng tháng biên soạn, giới thiệu thư mục sách, báo, tạp chí phục vụ GV và học sinh; rà soát, đề xuất bổ sung sách báo phục vụ giảng dạy và giáo dục', assigned: 8.0, evidence: 'Bản giới thiệu thư mục sách hàng tháng, tờ trình đề xuất mua bổ sung sách báo' },
      { axis: 'T2', code: 'TV2.01', name: 'Kết hợp với Đoàn Thanh niên, các tổ chuyên môn và CLB đọc sách hàng năm tổ chức các cuộc thi thư viện, Ngày Sách và Văn hóa đọc, Tuần lễ học tập suốt đời', assigned: 5.0, evidence: 'Kế hoạch phối hợp, biên bản/báo cáo kết quả cuộc thi, hình ảnh hoạt động' },
      { axis: 'T2', code: 'TV2.02', name: 'Liên kết hoạt động thư viện giữa các trường nhằm trao đổi, làm phong phú nguồn tài liệu nghiên cứu; hỗ trợ nguồn tài liệu dạy học, ôn thi, bồi dưỡng HSG', assigned: 5.0, evidence: 'Biên bản/văn bản liên kết thư viện, danh mục tài liệu trao đổi, số liệu bạn đọc' },
      { axis: 'T3', code: 'TV3.01', name: 'Tham dự đầy đủ các cuộc họp, hội thảo chuyên môn thư viện theo phân công; tham gia góp ý các chương trình công tác của Lãnh đạo khi được phân công', assigned: 3.5, evidence: 'Giấy triệu tập/lịch họp, tài liệu chuẩn bị, bản góp ý văn bản' },
      { axis: 'T3', code: 'TV3.02', name: 'Phối hợp hiệu quả với các tổ chuyên môn, GVCN, CBGVNV và học sinh trong khai thác thư viện; duy trì giao tiếp ứng xử rõ ràng, chuẩn mực, thân thiện', assigned: 3.5, evidence: 'Sổ theo dõi lượt bạn đọc theo lớp/tổ, nhận xét của Lãnh đạo và đồng nghiệp' },
      { axis: 'T3', code: 'TV3.03', name: 'Tham gia đầy đủ các lớp tập huấn, đào tạo, bồi dưỡng; tự học, tự bồi dưỡng nâng cao năng lực chuyên môn nghiệp vụ thông tin – thư viện bậc 3', assigned: 3.0, evidence: 'Giấy chứng nhận bồi dưỡng, sổ tự học/tài liệu tập huấn nghiệp vụ thư viện' },
      { axis: 'T4', code: 'TV4.01', name: 'Thứ 6 hàng tuần thực hiện vệ sinh, bảo quản, sắp xếp và tu sửa sách, báo, tài liệu; phòng chống ẩm mốc, mối mọt, hư hỏng kho sách và phòng đọc', assigned: 4.0, evidence: 'Sổ nhật ký vệ sinh – bảo quản thư viện Thứ 6 hàng tuần, kết quả kiểm tra thực tế' },
      { axis: 'T4', code: 'TV4.02', name: 'Thực hiện kiểm kê định kỳ sách, báo, tạp chí và thiết bị thư viện; tham gia kiểm kê tài sản định kỳ hàng năm và đề xuất thanh lý tài liệu lạc hậu', assigned: 3.0, evidence: 'Biên bản kiểm kê thư viện, biên bản kiểm kê tài sản năm học, tờ trình thanh lý' },
      { axis: 'T4', code: 'TV4.03', name: 'Bảo đảm an toàn, an ninh, phòng chống cháy nổ (PCCC) phòng thư viện, kho tài liệu; quản lý, bảo quản và sử dụng an toàn máy tính, thiết bị được giao', assigned: 3.0, evidence: 'Nội quy phòng đọc, biên bản kiểm tra an toàn' },
      { axis: 'T5', code: 'TV5.01', name: 'Ứng dụng CNTT trong quản lý thư viện; vận hành phần mềm quản lý thư viện, xây dựng, cập nhật và duy trì hiệu quả thư viện điện tử (kho học liệu số)', assigned: 4.0, evidence: 'Dữ liệu phần mềm quản lý thư viện, đường dẫn/kho học liệu thư viện điện tử' },
      { axis: 'T5', code: 'TV5.02', name: 'Nghiên cứu ứng dụng công nghệ, đổi mới phương thức giới thiệu sách và cải tiến quy trình mượn – trả, tra cứu tài liệu trực tuyến; hướng dẫn khai thác số', assigned: 4.0, evidence: 'Quy trình/mẫu biểu cải tiến, bài đăng giới thiệu sách trên kênh số, số liệu truy cập' },
      { axis: 'T6', code: 'TV6.01', name: 'Cuối năm lập báo cáo tổng kết công tác thư viện nộp Phó Hiệu trưởng phụ trách (bà Nguyễn Thị Nhàn); phối hợp kiểm tra nội bộ và hồ sơ thư viện chuẩn', assigned: 2.0, evidence: 'Báo cáo tổng kết năm nộp PHT phụ trách, biên bản kiểm tra nội bộ, hồ sơ kiểm định' },
      { axis: 'T6', code: 'TV6.02', name: 'Thực hiện phô tô kịp thời, chính xác, bảo mật các loại công văn, đề kiểm tra, tài liệu của nhà trường khi được Lãnh đạo yêu cầu', assigned: 2.0, evidence: 'Sổ nhật ký phô tô công văn/tài liệu, xác nhận của Lãnh đạo và bộ phận yêu cầu' },
      { axis: 'T6', code: 'TV6.03', name: 'Thực hiện công tác tiếp tân khi nhà trường có khách và làm thêm công việc giáo vụ khi được triệu tập', assigned: 1.5, evidence: 'Lịch phân công, xác nhận của Lãnh đạo phụ trách' },
      { axis: 'T6', code: 'TV6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng/Lãnh đạo đơn vị', assigned: 1.5, evidence: 'Văn bản/phiếu giao việc, sản phẩm và xác nhận hoàn thành' },
    ],
  },
};

// ============================================================================
// 5. TIÊU CHÍ CHUNG VIÊN CHỨC (PHỤ LỤC 2 - BIỂU MẪU 07 - 30 ĐIỂM)
// ============================================================================
const CRITERIA_A_ITEMS = [
  // Nhóm 1 (10đ)
  { key: '1a', group: 1, label: '1.a. Chấp hành đường lối, chủ trương của Đảng, chính sách, pháp luật của Nhà nước và quy định của cơ quan, đơn vị', max: 1 },
  { key: '1b', group: 1, label: '1.b. Có lập trường chính trị vững vàng; giữ gìn phẩm chất đạo đức, lối sống lành mạnh; không có biểu hiện suy thoái', max: 1 },
  { key: '1c', group: 1, label: '1.c. Thực hiện đúng chuẩn mực đạo đức nhà giáo, đạo đức nghề nghiệp; trung thực, khách quan, công bằng trong đánh giá HS và thực hiện nhiệm vụ', max: 1 },
  { key: '1d', group: 1, label: '1.d. Không tham nhũng, tiêu cực, lãng phí; không lợi dụng vị trí công tác để vụ lợi (kể cả dạy thêm, thu chi trái quy định)', max: 1 },
  { key: '1đ', group: 1, label: '1.đ. Có tinh thần đoàn kết, hợp tác trong công tác', max: 1 },
  { key: '1e', group: 1, label: '1.e. Có tinh thần tự phê bình và phê bình; chủ động nhận diện hạn chế và khắc phục', max: 1 },
  { key: '1g', group: 1, label: '1.g. Chấp hành sự phân công của tổ chức; thực hiện đầy đủ chức trách, nhiệm vụ', max: 1 },
  { key: '1h', group: 1, label: '1.h. Thực hiện các quy định, quy chế, nội quy của Trường (giờ giấc, hồ sơ, quy tắc ứng xử)', max: 1 },
  { key: '1i', group: 1, label: '1.i. Thực hiện kê khai và công khai tài sản, thu nhập theo quy định (người không có nghĩa vụ kê khai tính điểm tối đa)', max: 1 },
  { key: '1k', group: 1, label: '1.k. Báo cáo đầy đủ, trung thực, chính xác với cấp trên khi được yêu cầu', max: 1 },
  // Nhóm 2 (10đ)
  { key: '2a', group: 2, label: '2.a. Năng lực chuyên môn, nghiệp vụ theo yêu cầu của vị trí việc làm, chuẩn nghề nghiệp', max: 3 },
  { key: '2b', group: 2, label: '2.b. Khả năng đáp ứng nhiệm vụ thường xuyên và đột xuất', max: 2 },
  { key: '2c', group: 2, label: '2.c. Tinh thần trách nhiệm trong thực hiện nhiệm vụ', max: 3 },
  { key: '2d', group: 2, label: '2.d. Thái độ phục vụ học sinh, cha mẹ học sinh, người học và khả năng phối hợp với đồng nghiệp', max: 2 },
  // Nhóm 3 (10đ)
  { key: '3a', group: 3, label: '3.a. Có sản phẩm, giải pháp đột phá, sáng tạo mang lại giá trị, hiệu quả thiết thực cho công việc của tổ, của Trường (Bảng 2.3)', max: 4, isInnovation: true },
  { key: '3b', group: 3, label: '3.b. Chịu trách nhiệm trước kết quả công việc; chủ động nhận trách nhiệm khi có sai sót', max: 3 },
  { key: '3c', group: 3, label: '3.c. Chủ động đề xuất, quyết định trong phạm vi nhiệm vụ được giao; tiên phong thực hiện nhiệm vụ mới, khó', max: 3 },
];

// ============================================================================
// 6. TIÊU CHÍ ĐÁNH GIÁ TỔ CHUYÊN MÔN & TỔ VĂN PHÒNG (PHỤ LỤC 1 - MẪU TC-01..TC-06)
// ============================================================================
const DEPT_CRITERIA_A = [
  { code: 'A1.1', group: 'A1', name: 'Chấp hành chủ trương, pháp luật, quy định chuyên ngành; nội quy, quy chế của Trường', max: 2 },
  { code: 'A1.2', group: 'A1', name: 'Thực hiện chỉ đạo, điều hành của Hiệu trưởng, cấp trên', max: 2 },
  { code: 'A1.3', group: 'A1', name: 'Tham gia xây dựng kế hoạch phát triển; lập kế hoạch của tổ đúng hạn', max: 2 },
  { code: 'A1.4', group: 'A1', name: 'Tổ chức thực hiện, kiểm tra, điều chỉnh kế hoạch của tổ', max: 2 },
  { code: 'A1.5', group: 'A1', name: 'Nhận diện yêu cầu mới, chủ động thích ứng (chương trình, thi, tuyển sinh, chuyển đổi số)', max: 2 },
  { code: 'A2.1', group: 'A2', name: 'Tham mưu phân công nhiệm vụ hợp lý; tham gia đánh giá viên chức đúng quy trình', max: 2 },
  { code: 'A2.2', group: 'A2', name: 'Xây dựng môi trường làm việc chuyên nghiệp, minh bạch, công khai trong tổ', max: 2 },
  { code: 'A2.3', group: 'A2', name: 'Bồi dưỡng, hỗ trợ chuyên môn cho thành viên', max: 2 },
  { code: 'A2.4', group: 'A2', name: 'Phối hợp với các tổ, bộ phận; đoàn kết nội bộ', max: 2 },
  { code: 'A2.5', group: 'A2', name: 'Kỷ luật, kỷ cương; chế độ sinh hoạt tổ (CM >= 01 lần/02 tuần; VP >= 01 lần/tháng)', max: 2 },
  { code: 'A3.1', group: 'A3', name: 'Giải quyết công việc, phục vụ học sinh, cha mẹ học sinh đúng quy trình, thời hạn', max: 2 },
  { code: 'A3.2', group: 'A3', name: 'Ứng dụng công nghệ thông tin, quản lý dữ liệu (sổ điểm, học bạ, hồ sơ điện tử)', max: 2 },
  { code: 'A3.3', group: 'A3', name: 'Rà soát, kiến nghị cải tiến quy chế, quy trình nội bộ', max: 2 },
  { code: 'A3.4', group: 'A3', name: 'Xác định biện pháp khắc phục hạn chế đã được chỉ ra', max: 2 },
  { code: 'A3.5', group: 'A3', name: 'Thực hiện, kiểm tra kết quả khắc phục', max: 2 },
];

const CM_DEPT_TASKS = [
  { code: 'CM01', name: 'Xây dựng kế hoạch giáo dục của tổ; tham gia kế hoạch Trường; đề xuất phân công CM', max25: 2, max30: 2 },
  { code: 'CM02', name: 'Dạy học môn học, chuyên đề học tập và hoạt động giáo dục theo phân công', max25: 6, max30: 8 },
  { code: 'CM03', name: 'Kiểm tra, đánh giá; cập nhật, phân tích kết quả môn học', max25: 3, max30: 4 },
  { code: 'CM04', name: 'Hỗ trợ học sinh chưa đáp ứng yêu cầu cần đạt', max25: 2, max30: 3 },
  { code: 'CM05', name: 'Ôn tập lớp 12 theo kế hoạch được giao', max25: 2, max30: 3 },
  { code: 'CM06', name: 'Bồi dưỡng học sinh giỏi; hướng dẫn nghiên cứu khoa học, kỹ thuật (nếu được giao)', max25: 2, max30: 2 },
  { code: 'CM07', name: 'Sinh hoạt chuyên môn, nghiên cứu bài học (ít nhất 01 lần/02 tuần)', max25: 2, max30: 2 },
  { code: 'CM08', name: 'Bồi dưỡng, hỗ trợ đồng nghiệp; vận dụng kết quả bồi dưỡng', max25: 1, max30: 1 },
  { code: 'CM09', name: 'Đề xuất, khai thác học liệu, thiết bị dạy học, học liệu số', max25: 1, max30: 1 },
  { code: 'CM10', name: 'Phối hợp giáo dục học sinh, hoạt động trải nghiệm, hướng nghiệp theo phân công', max25: 1, max30: 1 },
  { code: 'CM11', name: 'Tham gia đánh giá giáo viên theo chuẩn nghề nghiệp; theo dõi, đánh giá viên chức của tổ', max25: 1, max30: 1 },
  { code: 'CM12', name: 'Thư viện, thiết bị, thí nghiệm, tư vấn học sinh theo phân công (nếu có nhân viên tại tổ)', max25: 2, max30: 2 },
];

const VP_DEPT_TASKS = [
  { code: 'VP01', name: 'Lập kế hoạch hoạt động và tổ chức sinh hoạt tổ (ít nhất 01 lần/tháng)', max25: 2, max30: 2 },
  { code: 'VP02', name: 'Tiếp nhận, đăng ký, chuyển giao, phát hành văn bản; quản lý con dấu, thiết bị ký số', max25: 4, max30: 5 },
  { code: 'VP03', name: 'Lập, thu nhận, giao nộp, bảo quản hồ sơ và lưu trữ', max25: 3, max30: 4 },
  { code: 'VP04', name: 'Giáo vụ; phối hợp tổ chức kiểm tra, thi, tuyển sinh lớp 10', max25: 3, max30: 4 },
  { code: 'VP05', name: 'Nghiệp vụ kế toán; tham mưu hồ sơ tài chính theo phân công', max25: 2, max30: 2 },
  { code: 'VP06', name: 'Nghiệp vụ thủ quỹ', max25: 1, max30: 1 },
  { code: 'VP07', name: 'Tổng hợp thống kê, rà soát dữ liệu; cập nhật cơ sở dữ liệu ngành', max25: 2, max30: 3 },
  { code: 'VP08', name: 'Y tế trường học; tư vấn học sinh, hỗ trợ giáo dục học sinh khuyết tật theo phân công', max25: 2, max30: 2 },
  { code: 'VP09', name: 'Hỗ trợ công nghệ thông tin, chuyển đổi số, xử lý sự cố', max25: 1, max30: 1 },
  { code: 'VP10', name: 'Thư viện; thiết bị, thí nghiệm; phòng học bộ môn; theo dõi tài sản được giao', max25: 2, max30: 3 },
  { code: 'VP11', name: 'Bảo vệ, phục vụ, quản lý học sinh; bảo đảm nền nếp, an toàn', max25: 2, max30: 2 },
  { code: 'VP12', name: 'Bồi dưỡng nghiệp vụ; tham gia đánh giá nhân sự hỗ trợ giáo dục', max25: 1, max30: 1 },
];

// ============================================================================
// 7. HÀM ÁNH XẠ BỘ DANH MỤC CÔNG VIỆC & KHỞI TẠO DỮ LIỆU MẶC ĐỊNH (0%)
// ============================================================================
const getCatalogKeyForStaff = (staff) => {
  if (!staff) return 'GV';
  if (staff.id === 46) return 'BT'; // Đoàn Văn Ngư - Bí thư Đoàn trường
  if (staff.id === 74) return 'PBT'; // Trần Thị Thanh Thúy - Phó Bí thư Đoàn trường
  if (staff.id === 15) return 'CNTT'; // Hoàng Quốc Việt - Kiêm nhiệm CNTT & CĐS
  if (staff.id === 27 || staff.id === 58) return 'TVHS'; // Vũ Thị Hiền, Nguyễn Như Quỳnh - Tư vấn học sinh

  if (staff.dept === 'VAN_PHONG') {
    if (staff.id === 77) return 'KT'; // Lê Thị Thịnh - Kế toán
    if (staff.id === 78) return 'TB'; // Bùi Thu Hà - Thiết bị, TN
    if (staff.id === 79) return 'YT'; // Vũ Thị Phượng - Y tế
    if (staff.id === 80) return 'VT'; // Nguyễn Thị Mai - Văn thư
    if (staff.id === 81 || staff.id === 82) return 'BV'; // Trần Văn Năm, Lê Anh Vũ - Bảo vệ
    if (staff.id === 83) return 'PV'; // Đặng Tất Thắng - Phục vụ
    if (staff.id === 84) return 'TV'; // Vũ Thị Minh Nguyệt - Thư viện viên
  }

  if (staff.group === 0 || staff.role === 'Phó Hiệu trưởng') return 'QL';
  if (staff.role.includes('Tổ trưởng') && !staff.role.includes('Phó Tổ trưởng')) return 'TT';
  if (staff.role.includes('Phó Tổ trưởng')) return 'TP';

  const pccm = APPENDIX_VII_PCCM[staff.id];
  if (pccm && pccm.homeroomClass) return 'GVCN';
  return 'GV';
};

// Khởi tạo danh sách nhiệm vụ quý cho từng CBGVNV:
// Mặc định toàn bộ điểm tự chấm & người đánh giá chấm để 0% (tránh để mặc định 100%)
const buildTasksForStaff = (staff, quarter = 1) => {
  const catKey = getCatalogKeyForStaff(staff);
  const catalog = JOB_CATALOGS[catKey] || JOB_CATALOGS.GV;
  const pccm = APPENDIX_VII_PCCM[staff.id];

  return catalog.items.map((item, idx) => {
    let customName = item.name;
    if (pccm) {
      if (
        idx === 0 &&
        ['GV1.01', 'GVCN1.01', 'TT1.01', 'TP1.01', 'BT1.01', 'PBT1.01', 'CNTT1.01', 'TVHS1.01'].includes(item.code) &&
        pccm.classes
      ) {
        customName = `${item.name} [Lớp dạy: ${pccm.classes} (${pccm.periods} tiết/tuần)]`;
      } else if (item.code === 'GVCN1.02' && pccm.homeroomClass) {
        customName = `${item.name} [Chủ nhiệm lớp ${pccm.homeroomClass}]`;
      } else if (
        ['GV3.01', 'GVCN3.01', 'TT3.01', 'TP3.01'].includes(item.code) &&
        pccm.concurrent &&
        (pccm.concurrent.includes('HSG') ||
          pccm.concurrent.includes('IELTS') ||
          pccm.concurrent.includes('STEM') ||
          pccm.concurrent.includes('KHKT') ||
          pccm.concurrent.includes('Khởi nghiệp') ||
          pccm.concurrent.includes('Giáo vụ'))
      ) {
        customName = `${item.name} — Phân công: ${pccm.concurrent}`;
      }
    }

    return {
      id: `${staff.id}_Q${quarter}_${item.code}_${idx}`,
      axis: item.axis,
      code: item.code,
      name: customName,
      assigned: item.assigned,
      evidenceHint: item.evidence || 'Hồ sơ, sổ sách, dữ liệu điện tử liên quan',
      evidenceFiles: [
        {
          name: `${item.code}_MinhChung_GoiY_Q${quarter}.pdf`,
          size: 'Gợi ý mẫu',
          updatedAt: '01/09/2026',
          isSample: true,
        },
      ],
      selfSL: 0,
      selfCL: 0,
      selfTD: 0,
      evalSL: 0,
      evalCL: 0,
      evalTD: 0,
      note: '',
    };
  });
};

const buildInitialState = () => {
  const staffRecords = {};
  STAFF_DATA.forEach((st) => {
    const criteriaA = {};
    CRITERIA_A_ITEMS.forEach((c) => {
      criteriaA[c.key] = c.isInnovation
        ? { selfPts: 0, evalPts: 0, note: '' }
        : { selfLevel: 'Tốt', evalLevel: 'Tốt', note: '' };
    });

    staffRecords[st.id] = {
      quarters: {
        1: buildTasksForStaff(st, 1),
        2: buildTasksForStaff(st, 2),
        3: buildTasksForStaff(st, 3),
      },
      overrideQ: { 1: null, 2: null, 3: null },
      approvals: {
        1: { selfSubmitted: null, deptEvaluated: null, phtVerified: null, htApproved: null },
        2: { selfSubmitted: null, deptEvaluated: null, phtVerified: null, htApproved: null },
        3: { selfSubmitted: null, deptEvaluated: null, phtVerified: null, htApproved: null },
      },
      annualApproval: { selfSubmitted: null, deptEvaluated: null, phtVerified: null, htApproved: null },
      criteriaA,
      bm01: {
        selfRank: '',
        finalRank: '',
        strengths: 'Chấp hành tốt chủ trương, đường lối, nội quy nhà trường; hoàn thành đúng tiến độ các nhiệm vụ được giao.',
        weaknesses: 'Cần tiếp tục tăng cường ứng dụng công nghệ số và đổi mới phương pháp kiểm tra đánh giá.',
        leadershipComment: 'Thống nhất với kết quả theo dõi, đánh giá 3 quý và đánh giá cuối năm của tổ.',
      },
    };
  });

  const departments = {};
  DEPARTMENTS.forEach((d) => {
    const baseTasks = d.id === 'VAN_PHONG' ? VP_DEPT_TASKS : CM_DEPT_TASKS;
    const taskScores = {};
    baseTasks.forEach((t) => {
      taskScores[t.code] = { selfLevel: 4, evalLevel: 4, exceeded: false, onTime: true, mcCode: `${d.id.slice(0, 2)}-${t.code}-01` };
    });
    const aScores = {};
    DEPT_CRITERIA_A.forEach((a) => {
      aScores[a.code] = { selfLevel: 4, evalLevel: 4, mcCode: `${d.id.slice(0, 2)}-${a.code}-01` };
    });

    departments[d.id] = {
      useCol25: false,
      b12SelfLevel: 4,
      b12EvalLevel: 4,
      b21SelfLevel: 4,
      b21EvalLevel: 4,
      b22SurveyPct: 96,
      b23SelfLevel: 4,
      b23EvalLevel: 4,
      b31SelfLevel: 4,
      b31EvalLevel: 4,
      b32SelfLevel: 4,
      b32EvalLevel: 4,
      b41SelfLevel: 4,
      b41EvalLevel: 4,
      b42SelfLevel: 4,
      b42EvalLevel: 4,
      b43SelfLevel: 3,
      b43EvalLevel: 3,
      hasUnresolvedIssues: false,
      hasDiscipline: false,
      taskScores,
      aScores,
      meetingDate: '04/06/2027',
      totalMembers: STAFF_DATA.filter((s) => s.dept === d.id && s.group !== 0).length,
      attendedMembers: STAFF_DATA.filter((s) => s.dept === d.id && s.group !== 0).length,
      agreedMembers: STAFF_DATA.filter((s) => s.dept === d.id && s.group !== 0).length,
      strengths: 'Tập thể đoàn kết, kỷ cương; triển khai nghiêm túc kế hoạch năm học và các chỉ đạo của Ban Giám hiệu.',
      weaknesses: 'Một số nội dung đổi mới sáng tạo cần được nhân rộng đồng đều hơn giữa các thành viên.',
      proposedRank: '',
      phtComment: 'Thống nhất với hồ sơ tự đánh giá và minh chứng của tổ.',
      finalRank: '',
      deptApproval: { deptSubmitted: null, phtVerified: null, htApproved: null },
    };
  });

  const userPins = { 0: '123456' };
  STAFF_DATA.forEach((s) => {
    userPins[s.id] = '123456';
  });

  return {
    schoolExcellent: false,
    staffRecords,
    departments,
    userPins,
    auditLogs: [],
  };
};

// ============================================================================
// 8. HÀM TÍNH TOÁN KPI QUÝ, ĐIỂM NĂM, ĐIỀU KIỆN 227-QĐ/TW & TRẦN 20% - 25%
// ============================================================================
const round2 = (num) => Math.round((Number(num) + Number.EPSILON) * 100) / 100;

const calcTaskKPI = (task, mode = 'eval') => {
  const sl = mode === 'self' ? Number(task.selfSL || 0) : Number(task.evalSL || 0);
  const cl = mode === 'self' ? Number(task.selfCL || 0) : Number(task.evalCL || 0);
  const td = mode === 'self' ? Number(task.selfTD || 0) : Number(task.evalTD || 0);
  const hasEvidence = (task.evidenceFiles || []).length > 0;
  if (!hasEvidence || (sl === 0 && cl === 0 && td === 0)) {
    return { kpi: 0, achieved: 0, isExceeded: false };
  }
  const kpi = round2(sl * 0.2 + cl * 0.65 + td * 0.15);
  const achieved = round2((Number(task.assigned || 0) * kpi) / 100);
  const isExceeded = cl >= 100 || td >= 100;
  return { kpi, achieved, isExceeded };
};

const getQuarterRankLabel = (pts) => {
  if (pts >= 63.0) return 'Hoàn thành xuất sắc nhiệm vụ';
  if (pts >= 49.0) return 'Hoàn thành tốt nhiệm vụ';
  if (pts >= 35.0) return 'Hoàn thành nhiệm vụ';
  return 'Không hoàn thành nhiệm vụ';
};

const calcQuarterSummary = (tasks = [], mode = 'eval') => {
  let assignedTotal = 0;
  let achievedTotal = 0;
  let t1AllDone = true;
  let hasZeroKpi = false;
  let exceededCount = 0;

  tasks.forEach((t) => {
    assignedTotal += Number(t.assigned || 0);
    const res = calcTaskKPI(t, mode);
    achievedTotal += res.achieved;
    if (t.axis === 'T1' && res.kpi === 0) t1AllDone = false;
    if (res.kpi === 0) hasZeroKpi = true;
    if (res.isExceeded) exceededCount += 1;
  });

  assignedTotal = round2(assignedTotal);
  achievedTotal = round2(achievedTotal);
  const pct = assignedTotal > 0 ? round2((achievedTotal / assignedTotal) * 100) : 0;

  return {
    assignedTotal,
    achievedTotal,
    pct,
    qRank: getQuarterRankLabel(achievedTotal),
    t1AllDone,
    hasZeroKpi,
    exceededCount,
    totalTasks: tasks.length,
  };
};

const getLevelMultiplier = (lvl) => {
  if (lvl === 'Tốt') return 1;
  if (lvl === 'Khá') return 0.75;
  if (lvl === 'Đạt') return 0.5;
  return 0;
};

const calcCriteriaASummary = (criteriaA = {}) => {
  let selfTotal = 0;
  let evalTotal = 0;
  let hasLowEval = false;

  CRITERIA_A_ITEMS.forEach((item) => {
    const entry = criteriaA[item.key] || {};
    if (item.isInnovation) {
      selfTotal += Number(entry.selfPts || 0);
      evalTotal += Number(entry.evalPts || 0);
    } else {
      const sLvl = entry.selfLevel || 'Tốt';
      const eLvl = entry.evalLevel || 'Tốt';
      selfTotal += item.max * getLevelMultiplier(sLvl);
      evalTotal += item.max * getLevelMultiplier(eLvl);
      if (eLvl === 'Đạt' || eLvl === 'Chưa đạt') hasLowEval = true;
    }
  });

  selfTotal = round2(selfTotal);
  evalTotal = round2(evalTotal);
  const isGoodStandard = evalTotal >= 27.0 && !hasLowEval;
  return { selfTotal, evalTotal, hasLowEval, isGoodStandard };
};

const calcDeptSummary = (deptMeta, deptRec) => {
  if (!deptRec) return { aSelf: 0, aEval: 0, bSelf: 0, bEval: 0, totalSelf: 0, totalEval: 0, onTimePct: 100, exceededPct: 0, autoRank: 'Hoàn thành tốt nhiệm vụ' };

  let aSelf = 0;
  let aEval = 0;
  DEPT_CRITERIA_A.forEach((c) => {
    const sc = deptRec.aScores?.[c.code] || { selfLevel: 4, evalLevel: 4 };
    aSelf += (c.max * (sc.selfLevel || 0)) / 4;
    aEval += (c.max * (sc.evalLevel || 0)) / 4;
  });

  const baseTasks = deptMeta.id === 'VAN_PHONG' ? VP_DEPT_TASKS : CM_DEPT_TASKS;
  let b11Self = 0;
  let b11Eval = 0;
  let totalTasks = baseTasks.length;
  let onTimeCount = 0;
  let exceededCount = 0;

  baseTasks.forEach((t) => {
    let maxPts = deptRec.useCol25 ? t.max25 : t.max30;
    if (deptMeta.id !== 'VAN_PHONG' && !deptMeta.hasCM12) {
      if (t.code === 'CM12') maxPts = 0;
      if (t.code === 'CM04' || t.code === 'CM05') maxPts += 1;
    }
    const sc = deptRec.taskScores?.[t.code] || { selfLevel: 4, evalLevel: 4, exceeded: false, onTime: true };
    if (maxPts > 0) {
      b11Self += (maxPts * (sc.selfLevel || 0)) / 4;
      b11Eval += (maxPts * (sc.evalLevel || 0)) / 4;
      if (sc.onTime !== false) onTimeCount += 1;
      if (sc.exceeded) exceededCount += 1;
    } else {
      totalTasks -= 1;
    }
  });

  const b12Max = deptRec.useCol25 ? 5 : 0;
  const b12Self = (b12Max * (deptRec.b12SelfLevel || 0)) / 4;
  const b12Eval = (b12Max * (deptRec.b12EvalLevel || 0)) / 4;

  const surveyPts =
    deptRec.b22SurveyPct >= 95 ? 4 :
    deptRec.b22SurveyPct >= 90 ? 3 :
    deptRec.b22SurveyPct >= 80 ? 2 :
    deptRec.b22SurveyPct >= 70 ? 1 : 0;

  const b2Self = (12 * (deptRec.b21SelfLevel || 0)) / 4 + surveyPts + (4 * (deptRec.b23SelfLevel || 0)) / 4;
  const b2Eval = (12 * (deptRec.b21EvalLevel || 0)) / 4 + surveyPts + (4 * (deptRec.b23EvalLevel || 0)) / 4;

  const b3Self = (5 * (deptRec.b31SelfLevel || 0)) / 4 + (5 * (deptRec.b32SelfLevel || 0)) / 4;
  const b3Eval = (5 * (deptRec.b31EvalLevel || 0)) / 4 + (5 * (deptRec.b32EvalLevel || 0)) / 4;

  const b4Self = (3 * (deptRec.b41SelfLevel || 0)) / 4 + (3 * (deptRec.b42SelfLevel || 0)) / 4 + (4 * (deptRec.b43SelfLevel || 0)) / 4;
  const b4Eval = (3 * (deptRec.b41EvalLevel || 0)) / 4 + (3 * (deptRec.b42EvalLevel || 0)) / 4 + (4 * (deptRec.b43EvalLevel || 0)) / 4;

  const bSelf = round2(b11Self + b12Self + b2Self + b3Self + b4Self);
  const bEval = round2(b11Eval + b12Eval + b2Eval + b3Eval + b4Eval);
  const totalSelf = round2(aSelf + bSelf);
  const totalEval = round2(aEval + bEval);

  const onTimePct = totalTasks > 0 ? round2((onTimeCount / totalTasks) * 100) : 100;
  const exceededPct = totalTasks > 0 ? round2((exceededCount / totalTasks) * 100) : 0;

  let autoRank = 'Hoàn thành tốt nhiệm vụ';
  if (deptRec.hasDiscipline || totalEval < 50) {
    autoRank = 'Không hoàn thành nhiệm vụ';
  } else if (totalEval < 70) {
    autoRank = 'Hoàn thành nhiệm vụ';
  } else if (totalEval >= 90 && onTimePct >= 100 && exceededPct >= 30 && !deptRec.hasUnresolvedIssues) {
    autoRank = 'Hoàn thành xuất sắc nhiệm vụ';
  }

  return {
    aSelf: round2(aSelf),
    aEval: round2(aEval),
    bSelf,
    bEval,
    totalSelf,
    totalEval,
    onTimePct,
    exceededPct,
    autoRank,
    eligibleHTXS: totalEval >= 90 && onTimePct >= 100 && exceededPct >= 30 && !deptRec.hasUnresolvedIssues && !deptRec.hasDiscipline,
  };
};

// ============================================================================
// 9. TIỆN ÍCH XUẤT TỆP WORD (.DOC) CHUẨN THỂ THỨC HÀNH CHÍNH
// ============================================================================
const buildOfficialHeaderHtml = () => `
  <table style="width:100%; border:none; border-collapse:collapse; margin-bottom:10px;">
    <tr>
      <td style="width:45%; text-align:center; vertical-align:top; border:none; font-size:11pt;">
        SỞ GIÁO DỤC VÀ ĐÀO TẠO NINH BÌNH<br/>
        <b><u>TRƯỜNG THPT NAM TRỰC</u></b>
      </td>
      <td style="width:55%; text-align:center; vertical-align:top; border:none; font-size:11pt;">
        <b>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</b><br/>
        <b><u>Độc lập - Tự do - Hạnh phúc</u></b>
      </td>
    </tr>
  </table>
`;

const downloadWordDoc = (filename, bodyHtml, landscape = false) => {
  const fullHtml = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office'
          xmlns:w='urn:schemas-microsoft-com:office:word'
          xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <meta charset='utf-8'/>
      <title>${filename}</title>
      <style>
        @page {
          size: ${landscape ? 'A4 landscape' : 'A4 portrait'};
          margin: 1.5cm 1.5cm 1.5cm 1.8cm;
        }
        body { font-family: "Times New Roman", serif; font-size: 11.5pt; line-height: 1.35; color: #000; }
        h2 { text-align: center; font-size: 13pt; margin: 6px 0; text-transform: uppercase; }
        p { margin: 4px 0; }
        table { width: 100%; border-collapse: collapse; margin: 8px 0; font-size: 10.5pt; }
        th, td { border: 1px solid #000; padding: 4px 6px; vertical-align: middle; }
        th { background-color: #f1f5f9; font-weight: bold; text-align: center; }
        .no-border td { border: none !important; }
        .center { text-align: center; }
        .right { text-align: right; }
        .bold { font-weight: bold; }
        .italic { font-style: italic; }
      </style>
    </head>
    <body>${bodyHtml}</body>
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

// ============================================================================
// 10. COMPONENT CHÍNH CỦA ỨNG DỤNG
// ============================================================================
export default function App() {
  // Khởi tạo dữ liệu hệ thống từ bộ nhớ cục bộ
  const [data, setData] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_V2);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.staffRecords && parsed.departments) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Lỗi đọc localStorage:', e);
    }
    return buildInitialState();
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(data));
    } catch (e) {
      console.error('Lỗi lưu localStorage:', e);
    }
  }, [data]);

  // Kết nối Cloud Google Sheets (cố định DEFAULT_CLOUD_API_URL)
  const [cloudUrl, setCloudUrl] = useState(() => {
    return localStorage.getItem(CLOUD_URL_KEY) || DEFAULT_CLOUD_API_URL;
  });
  const [cloudStatus, setCloudStatus] = useState('Sẵn sàng kết nối');
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    if (cloudUrl) {
      localStorage.setItem(CLOUD_URL_KEY, cloudUrl);
    }
  }, [cloudUrl]);

  // Thông báo Toast (thay thế hoàn toàn alert())
  const [toastMsg, setToastMsg] = useState(null);
  const showToast = (msg, type = 'success') => {
    setToastMsg({ msg, type });
    setTimeout(() => {
      setToastMsg((prev) => (prev && prev.msg === msg ? null : prev));
    }, 3800);
  };

  // Trạng thái đăng nhập & xác thực mã PIN
  const [currentUserId, setCurrentUserId] = useState(() => {
    try {
      const saved = localStorage.getItem(AUTH_SESSION_KEY);
      if (saved !== null) return Number(saved);
    } catch (e) {}
    return null;
  });

  const [loginDeptFilter, setLoginDeptFilter] = useState('ALL');
  const [loginSelectedId, setLoginSelectedId] = useState(1);
  const [loginPinInput, setLoginPinInput] = useState('');
  const [loginError, setLoginError] = useState('');

  // Modal đổi PIN & Modal xác nhận thao tác quản trị (không dùng window.confirm)
  const [showPinModal, setShowPinModal] = useState(false);
  const [oldPin, setOldPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');

  const [confirmDialog, setConfirmDialog] = useState(null);
  const [evidencePreviewModal, setEvidencePreviewModal] = useState(null);
  const [importModalMode, setImportModalMode] = useState(null); // 'PCCM' | 'GVCN' | null
  const [importText, setImportText] = useState('');
  const [importSemester, setImportSemester] = useState(1);
  const fileInputRef = useRef(null);
  const [uploadingTaskTarget, setUploadingTaskTarget] = useState(null);

  const currentUser = useMemo(() => {
    if (currentUserId === null) return null;
    return LOGIN_ACCOUNTS.find((u) => u.id === currentUserId) || null;
  }, [currentUserId]);

  // Tách bạch rõ vai trò: Admin kỹ thuật, Hiệu trưởng, Phó Hiệu trưởng (theo tổ phụ trách), Tổ trưởng, Viên chức
  const isAdmin = useMemo(() => {
    if (!currentUser) return false;
    return Boolean(
      currentUser.isAdmin ||
      currentUser.id === 0 ||
      currentUser.role === 'Quản trị hệ thống (Admin)'
    );
  }, [currentUser]);

  const isHeadmaster = useMemo(() => {
    if (!currentUser || isAdmin) return false;
    return currentUser.group === 0 || currentUser.role === 'Hiệu trưởng' || currentUser.id === 1;
  }, [currentUser, isAdmin]);

  const isVicePrincipal = useMemo(() => {
    if (!currentUser || isAdmin || isHeadmaster) return false;
    return currentUser.role === 'Phó Hiệu trưởng' || [2, 3].includes(currentUser.id);
  }, [currentUser, isAdmin, isHeadmaster]);

  const isPrincipal = isHeadmaster || isVicePrincipal;
  const isLeaderOrAdmin = isAdmin || isPrincipal;

  const isDeptHead = useMemo(() => {
    if (!currentUser || isLeaderOrAdmin) return false;
    return isDeptHeadStaff(currentUser);
  }, [currentUser, isLeaderOrAdmin]);

  // Danh sách các tổ mà PHT/HT đang đăng nhập được phân công phụ trách
  const assignedDeptsForBGH = useMemo(() => {
    if (!currentUser) return [];
    if (isAdmin) return DEPARTMENTS.map((d) => d.id);
    return BGH_DEPT_CHARGE[currentUser.id] || [];
  }, [currentUser, isAdmin]);

  const canViewStaff = (staff) => {
    if (!staff || !currentUser) return false;
    if (isLeaderOrAdmin) return true;
    if (isDeptHead) return staff.dept === currentUser.dept;
    return staff.id === currentUser.id;
  };

  // Quyền lập/sửa Phiếu giao nhiệm vụ (BM 02):
  // - Admin & Hiệu trưởng: toàn Trường (trừ HT tự giao)
  // - PHT phụ trách tổ: giao việc cho Tổ trưởng, Tổ phó, GV/NV thuộc 03 tổ mình phụ trách (không giao cho PHT khác)
  // - Tổ trưởng: giao việc cho thành viên trong tổ (không giao cho PHT sinh hoạt tại tổ & không tự giao cho mình)
  const canEditTaskAssignment = (staff) => {
    if (!staff || !currentUser) return false;
    if (isAdmin) return true;
    if (isHeadmaster) return staff.group !== 0;
    if (isVicePrincipal) {
      return (
        assignedDeptsForBGH.includes(staff.dept) &&
        staff.group !== 0 &&
        !isVicePrincipalStaff(staff)
      );
    }
    if (isDeptHead) {
      return (
        staff.dept === currentUser.dept &&
        staff.id !== currentUser.id &&
        staff.group !== 0 &&
        !isVicePrincipalStaff(staff)
      );
    }
    return false;
  };

  // Quyền tự chấm & tải tệp minh chứng cá nhân
  const canSelfScore = (staff, quarter = null) => {
    if (!staff || !currentUser) return false;
    const rec = data.staffRecords[staff.id];
    if (quarter && rec?.approvals?.[quarter]?.htApproved && !isAdmin && !isHeadmaster) return false;
    if (isAdmin) return true;
    return staff.id === currentUser.id;
  };

  // Quyền chấm cột "Người đánh giá":
  // - Hiệu trưởng: đánh giá 02 PHT, Tổ trưởng Tổ Vật lý - CN (tổ HT phụ trách) và có quyền rà soát toàn Trường
  // - PHT phụ trách tổ: trực tiếp đánh giá Tổ trưởng, Tổ phó, GV/NV của 03 tổ được phân công phụ trách (không đánh giá PHT khác)
  // - Tổ trưởng: đánh giá Tổ phó, GV/NV trong tổ (không đánh giá PHT sinh hoạt tại tổ và không tự đánh giá mình)
  const canEvaluateStaff = (staff, quarter = null) => {
    if (!staff || !currentUser) return false;
    const rec = data.staffRecords[staff.id];
    if (quarter && rec?.approvals?.[quarter]?.htApproved && !isAdmin && !isHeadmaster) return false;
    if (isAdmin) return true;
    if (isHeadmaster) return staff.group !== 0;
    if (isVicePrincipal) {
      return (
        assignedDeptsForBGH.includes(staff.dept) &&
        staff.group !== 0 &&
        !isVicePrincipalStaff(staff)
      );
    }
    if (isDeptHead) {
      return (
        staff.dept === currentUser.dept &&
        staff.id !== currentUser.id &&
        staff.group !== 0 &&
        !isVicePrincipalStaff(staff)
      );
    }
    return false;
  };

  const canVerifyAsBGHInCharge = (deptId) => {
    if (isAdmin || isHeadmaster) return true;
    if (isVicePrincipal) return assignedDeptsForBGH.includes(deptId);
    return false;
  };

  const canEditDept = (deptId) => {
    if (!currentUser) return false;
    if (isAdmin || isHeadmaster) return true;
    if (isVicePrincipal) return assignedDeptsForBGH.includes(deptId);
    if (isDeptHead) return currentUser.dept === deptId;
    return false;
  };

  // Điều hướng các phân hệ
  const [activeTab, setActiveTab] = useState('quarter');
  const [selectedDeptId, setSelectedDeptId] = useState('VAT_LY_CN');
  const [selectedStaffId, setSelectedStaffId] = useState(1);
  const [selectedQuarter, setSelectedQuarter] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [partyFilter, setPartyFilter] = useState('ALL');
  const [activeDeptEvalId, setActiveDeptEvalId] = useState('VAT_LY_CN');

  // Bộ lọc riêng cho Nhật ký người dùng (chỉ Admin)
  const [logUserFilter, setLogUserFilter] = useState('ALL');
  const [logDateFrom, setLogDateFrom] = useState('');
  const [logDateTo, setLogDateTo] = useState('');
  const [logSearchText, setLogSearchText] = useState('');

  useEffect(() => {
    if (!currentUser) return;
    if (isAdmin) {
      setSelectedDeptId('VAT_LY_CN');
      setSelectedStaffId(1);
      setActiveDeptEvalId('VAT_LY_CN');
    } else if (isHeadmaster) {
      setSelectedDeptId('VAT_LY_CN');
      setSelectedStaffId(1);
      setActiveDeptEvalId('VAT_LY_CN');
    } else if (isVicePrincipal) {
      const firstDept = BGH_DEPT_CHARGE[currentUser.id]?.[0] || currentUser.dept;
      setSelectedDeptId(firstDept);
      setSelectedStaffId(currentUser.id);
      setActiveDeptEvalId(firstDept);
    } else {
      setSelectedDeptId(currentUser.dept);
      setSelectedStaffId(currentUser.id);
      setActiveDeptEvalId(currentUser.dept);
    }
  }, [currentUser, isAdmin, isHeadmaster, isVicePrincipal]);

  // ============================================================================
  // HÀM GHI NHẬT KÝ NGƯỜI DÙNG CHI TIẾT ĐẾN TỪNG GIÂY (AUDIT LOG)
  // ============================================================================
  const formatPreciseTimestamp = () => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const mo = String(now.getMonth() + 1).padStart(2, '0');
    const yyyy = now.getFullYear();
    return {
      display: `${hh}:${mm}:${ss} ${dd}/${mo}/${yyyy}`,
      isoDate: `${yyyy}-${mo}-${dd}`,
      epoch: now.getTime(),
    };
  };

  const createAuditEntry = (actor, moduleName, action, targetName, detail) => {
    const ts = formatPreciseTimestamp();
    return {
      id: `LOG_${ts.epoch}_${Math.random().toString(36).slice(2, 7)}`,
      timestamp: ts.display,
      isoDate: ts.isoDate,
      epoch: ts.epoch,
      actorId: actor?.id ?? -1,
      actorName: actor?.name || 'Hệ thống',
      actorRole: actor?.role || '',
      module: moduleName,
      action,
      targetName,
      detail,
    };
  };

  const appendAuditLog = (moduleName, action, targetName, detail, customActor = null) => {
    const actor = customActor || currentUser;
    const entry = createAuditEntry(actor, moduleName, action, targetName, detail);
    setData((prev) => ({
      ...prev,
      auditLogs: [entry, ...(prev.auditLogs || [])].slice(0, 5000),
    }));
  };

  // ============================================================================
  // CÁC HÀM CẬP NHẬT DỮ LIỆU & PHÊ DUYỆT 4 GIAI ĐOẠN
  // ============================================================================
  const handleLogin = (e) => {
    e.preventDefault();
    const acc = LOGIN_ACCOUNTS.find((u) => u.id === Number(loginSelectedId));
    if (!acc) {
      setLoginError('Vui lòng chọn tài khoản đăng nhập.');
      return;
    }
    const expectedPin = data.userPins?.[acc.id] || '123456';
    if (loginPinInput.trim() !== expectedPin) {
      setLoginError('Mã PIN không chính xác (PIN mặc định ban đầu là 123456).');
      return;
    }
    setCurrentUserId(acc.id);
    localStorage.setItem(AUTH_SESSION_KEY, String(acc.id));
    setLoginPinInput('');
    setLoginError('');
    appendAuditLog('Xác thực', 'Đăng nhập hệ thống', acc.name, `Đăng nhập thành công với vai trò ${acc.role}`, acc);
    showToast(`Đăng nhập thành công: ${acc.name} (${acc.role})`);
  };

  const handleLogout = () => {
    if (currentUser) {
      appendAuditLog('Xác thực', 'Đăng xuất hệ thống', currentUser.name, 'Kết thúc phiên làm việc');
    }
    setCurrentUserId(null);
    localStorage.removeItem(AUTH_SESSION_KEY);
  };

  const handleChangePin = (e) => {
    e.preventDefault();
    if (!currentUser) return;
    const curPin = data.userPins?.[currentUser.id] || '123456';
    if (oldPin !== curPin) {
      showToast('Mã PIN hiện tại không đúng!', 'error');
      return;
    }
    if (newPin.length < 4 || newPin !== confirmPin) {
      showToast('Mã PIN mới phải từ 4 ký tự trở lên và khớp xác nhận!', 'error');
      return;
    }
    const entry = createAuditEntry(currentUser, 'Bảo mật', 'Đổi mã PIN cá nhân', currentUser.name, 'Cập nhật mã PIN đăng nhập mới');
    setData((prev) => ({
      ...prev,
      userPins: { ...(prev.userPins || {}), [currentUser.id]: newPin },
      auditLogs: [entry, ...(prev.auditLogs || [])].slice(0, 5000),
    }));
    setOldPin('');
    setNewPin('');
    setConfirmPin('');
    setShowPinModal(false);
    showToast('Đã cập nhật mã PIN bảo mật thành công!');
  };

  const updateTaskField = (staffId, quarter, taskId, field, value) => {
    const targetStaff = STAFF_DATA.find((s) => s.id === staffId);
    const fieldLabels = {
      name: 'Tên nhiệm vụ',
      assigned: 'Điểm giao',
      selfSL: 'Tự chấm SL%',
      selfCL: 'Tự chấm CL%',
      selfTD: 'Tự chấm TĐ%',
      evalSL: 'Người ĐG chấm SL%',
      evalCL: 'Người ĐG chấm CL%',
      evalTD: 'Người ĐG chấm TĐ%',
      note: 'Ghi chú',
    };

    setData((prev) => {
      const rec = prev.staffRecords[staffId];
      if (!rec) return prev;
      const oldTask = (rec.quarters[quarter] || []).find((t) => t.id === taskId);
      const oldVal = oldTask ? oldTask[field] : '';
      if (String(oldVal) === String(value)) return prev;

      const updatedTasks = (rec.quarters[quarter] || []).map((t) =>
        t.id === taskId ? { ...t, [field]: value } : t
      );
      const logEntry = createAuditEntry(
        currentUser,
        `KPI Quý ${quarter}`,
        `Sửa ${fieldLabels[field] || field} [${oldTask?.code || ''}]`,
        targetStaff?.name || `ID ${staffId}`,
        `Quý ${quarter} • Mã ${oldTask?.code || ''}: "${oldVal}" → "${value}"`
      );
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [staffId]: {
            ...rec,
            quarters: { ...rec.quarters, [quarter]: updatedTasks },
          },
        },
        auditLogs: [logEntry, ...(prev.auditLogs || [])].slice(0, 5000),
      };
    });
  };

  const handleAddTask = (staffId, quarter) => {
    const targetStaff = STAFF_DATA.find((s) => s.id === staffId);
    setData((prev) => {
      const rec = prev.staffRecords[staffId];
      if (!rec) return prev;
      const newCode = `PS.${(rec.quarters[quarter]?.length || 0) + 1}`;
      const newTask = {
        id: `${staffId}_Q${quarter}_PS_${Date.now()}`,
        axis: 'T6',
        code: newCode,
        name: 'Nhiệm vụ phát sinh được giao bổ sung trong quý',
        assigned: 0,
        evidenceHint: 'Văn bản giao việc, sản phẩm hoàn thành',
        evidenceFiles: [],
        selfSL: 0,
        selfCL: 0,
        selfTD: 0,
        evalSL: 0,
        evalCL: 0,
        evalTD: 0,
        note: '',
      };
      const logEntry = createAuditEntry(
        currentUser,
        `KPI Quý ${quarter}`,
        `Thêm nhiệm vụ phát sinh [${newCode}]`,
        targetStaff?.name || `ID ${staffId}`,
        `Thêm đầu việc mới ${newCode} vào Phiếu giao nhiệm vụ Quý ${quarter}`
      );
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [staffId]: {
            ...rec,
            quarters: {
              ...rec.quarters,
              [quarter]: [...(rec.quarters[quarter] || []), newTask],
            },
          },
        },
        auditLogs: [logEntry, ...(prev.auditLogs || [])].slice(0, 5000),
      };
    });
    showToast('Đã thêm đầu việc phát sinh mới (mặc định 0%).');
  };

  const handleDeleteTask = (staffId, quarter, taskId) => {
    const targetStaff = STAFF_DATA.find((s) => s.id === staffId);
    setData((prev) => {
      const rec = prev.staffRecords[staffId];
      if (!rec) return prev;
      const oldTask = (rec.quarters[quarter] || []).find((t) => t.id === taskId);
      const logEntry = createAuditEntry(
        currentUser,
        `KPI Quý ${quarter}`,
        `Xóa đầu việc [${oldTask?.code || ''}]`,
        targetStaff?.name || `ID ${staffId}`,
        `Xóa nhiệm vụ "${oldTask?.name || ''}" khỏi Quý ${quarter}`
      );
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [staffId]: {
            ...rec,
            quarters: {
              ...rec.quarters,
              [quarter]: (rec.quarters[quarter] || []).filter((t) => t.id !== taskId),
            },
          },
        },
        auditLogs: [logEntry, ...(prev.auditLogs || [])].slice(0, 5000),
      };
    });
    showToast('Đã xóa đầu việc khỏi phiếu giao nhiệm vụ.');
  };

  // Tải tệp minh chứng thực tế (<= 2 MB)
  const triggerEvidenceUpload = (staffId, quarter, taskId) => {
    setUploadingTaskTarget({ staffId, quarter, taskId });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  };

  const handleEvidenceFileChosen = (e) => {
    const file = e.target.files?.[0];
    if (!file || !uploadingTaskTarget) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast('Tệp minh chứng vượt quá 2 MB. Vui lòng nén nhỏ trước khi tải lên!', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const { staffId, quarter, taskId } = uploadingTaskTarget;
      const targetStaff = STAFF_DATA.find((s) => s.id === staffId);
      const now = new Date();
      const dateStr = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;
      const sizeKb = `${Math.max(1, Math.round(file.size / 1024))} KB`;

      setData((prev) => {
        const rec = prev.staffRecords[staffId];
        if (!rec) return prev;
        let taskCode = '';
        const updatedTasks = (rec.quarters[quarter] || []).map((t) => {
          if (t.id !== taskId) return t;
          taskCode = t.code;
          const realFiles = (t.evidenceFiles || []).filter((f) => !f.isSample);
          return {
            ...t,
            evidenceFiles: [
              ...realFiles,
              {
                name: file.name,
                size: sizeKb,
                updatedAt: dateStr,
                isSample: false,
                dataUrl: reader.result,
                mimeType: file.type,
              },
            ],
          };
        });
        const logEntry = createAuditEntry(
          currentUser,
          `Minh chứng Q${quarter}`,
          `Tải lên tệp minh chứng [${taskCode}]`,
          targetStaff?.name || `ID ${staffId}`,
          `Tải tệp "${file.name}" (${sizeKb}) cho mã ${taskCode} Quý ${quarter}`
        );
        return {
          ...prev,
          staffRecords: {
            ...prev.staffRecords,
            [staffId]: {
              ...rec,
              quarters: { ...rec.quarters, [quarter]: updatedTasks },
            },
          },
          auditLogs: [logEntry, ...(prev.auditLogs || [])].slice(0, 5000),
        };
      });
      showToast(`Đã tải lên minh chứng thật: ${file.name}`);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveEvidenceFile = (staffId, quarter, taskId, fileIdx) => {
    const targetStaff = STAFF_DATA.find((s) => s.id === staffId);
    setData((prev) => {
      const rec = prev.staffRecords[staffId];
      if (!rec) return prev;
      let removedName = '';
      let taskCode = '';
      const updatedTasks = (rec.quarters[quarter] || []).map((t) => {
        if (t.id !== taskId) return t;
        taskCode = t.code;
        removedName = t.evidenceFiles?.[fileIdx]?.name || '';
        return {
          ...t,
          evidenceFiles: (t.evidenceFiles || []).filter((_, i) => i !== fileIdx),
        };
      });
      const logEntry = createAuditEntry(
        currentUser,
        `Minh chứng Q${quarter}`,
        `Gỡ tệp minh chứng [${taskCode}]`,
        targetStaff?.name || `ID ${staffId}`,
        `Gỡ tệp "${removedName}" khỏi mã ${taskCode} Quý ${quarter}`
      );
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [staffId]: {
            ...rec,
            quarters: { ...rec.quarters, [quarter]: updatedTasks },
          },
        },
        auditLogs: [logEntry, ...(prev.auditLogs || [])].slice(0, 5000),
      };
    });
    showToast('Đã gỡ tệp minh chứng.');
  };

  const updateCriteriaA = (staffId, key, field, value) => {
    const targetStaff = STAFF_DATA.find((s) => s.id === staffId);
    setData((prev) => {
      const rec = prev.staffRecords[staffId];
      if (!rec) return prev;
      const oldVal = rec.criteriaA?.[key]?.[field] ?? '';
      if (String(oldVal) === String(value)) return prev;
      const logEntry = createAuditEntry(
        currentUser,
        'Tiêu chí chung (BM07)',
        `Cập nhật mục ${key} (${field})`,
        targetStaff?.name || `ID ${staffId}`,
        `Mục ${key}: "${oldVal}" → "${value}"`
      );
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [staffId]: {
            ...rec,
            criteriaA: {
              ...rec.criteriaA,
              [key]: { ...(rec.criteriaA?.[key] || {}), [field]: value },
            },
          },
        },
        auditLogs: [logEntry, ...(prev.auditLogs || [])].slice(0, 5000),
      };
    });
  };

  const updateBm01 = (staffId, field, value) => {
    const targetStaff = STAFF_DATA.find((s) => s.id === staffId);
    setData((prev) => {
      const rec = prev.staffRecords[staffId];
      if (!rec) return prev;
      const oldVal = rec.bm01?.[field] ?? '';
      if (String(oldVal) === String(value)) return prev;
      const logEntry = createAuditEntry(
        currentUser,
        'Xếp loại năm (BM01)',
        `Cập nhật ${field}`,
        targetStaff?.name || `ID ${staffId}`,
        `Thay đổi trường ${field}: "${String(oldVal).slice(0, 40)}" → "${String(value).slice(0, 40)}"`
      );
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [staffId]: {
            ...rec,
            bm01: { ...(rec.bm01 || {}), [field]: value },
          },
        },
        auditLogs: [logEntry, ...(prev.auditLogs || [])].slice(0, 5000),
      };
    });
  };

  // ============================================================================
  // HÀM XÁC NHẬN PHÊ DUYỆT TỪNG GIAI ĐOẠN (LƯU VẾT NGƯỜI DUYỆT & THỜI GIAN)
  // ============================================================================
  const formatSignOffStamp = () => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const mo = String(now.getMonth() + 1).padStart(2, '0');
    const yyyy = now.getFullYear();
    return {
      by: currentUser.name,
      role: currentUser.role,
      at: `${hh}:${mm}:${ss} ${dd}/${mo}/${yyyy}`,
    };
  };

  const handleQuarterApprovalStep = (staffId, quarter, stepKey, approve = true) => {
    const stamp = approve ? formatSignOffStamp() : null;
    const targetStaff = STAFF_DATA.find((s) => s.id === staffId);
    const labels = {
      selfSubmitted: 'Viên chức xác nhận nộp tự chấm & minh chứng',
      deptEvaluated: 'Cấp trên trực tiếp xác nhận hoàn thành chấm điểm',
      phtVerified: 'Lãnh đạo phụ trách xác nhận thẩm định',
      htApproved: 'Hiệu trưởng ký duyệt & khóa sổ Quý',
    };
    setData((prev) => {
      const rec = prev.staffRecords[staffId];
      if (!rec) return prev;
      const prevQApp = rec.approvals?.[quarter] || {
        selfSubmitted: null,
        deptEvaluated: null,
        phtVerified: null,
        htApproved: null,
      };
      const nextQApp = { ...prevQApp, [stepKey]: stamp };
      if (!approve) {
        if (stepKey === 'selfSubmitted') {
          nextQApp.deptEvaluated = null;
          nextQApp.phtVerified = null;
          nextQApp.htApproved = null;
        } else if (stepKey === 'deptEvaluated') {
          nextQApp.phtVerified = null;
          nextQApp.htApproved = null;
        } else if (stepKey === 'phtVerified') {
          nextQApp.htApproved = null;
        }
      }
      const logEntry = createAuditEntry(
        currentUser,
        `Phê duyệt Quý ${quarter}`,
        approve ? `Xác nhận: ${labels[stepKey]}` : `Hủy xác nhận: ${labels[stepKey]}`,
        targetStaff?.name || `ID ${staffId}`,
        `${approve ? 'Ký xác nhận' : 'Mở lại'} bước ${stepKey} của Quý ${quarter}`
      );
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [staffId]: {
            ...rec,
            approvals: {
              ...(rec.approvals || {}),
              [quarter]: nextQApp,
            },
          },
        },
        auditLogs: [logEntry, ...(prev.auditLogs || [])].slice(0, 5000),
      };
    });
    showToast(
      approve
        ? `✓ Đã lưu xác nhận: ${labels[stepKey]} (${currentUser.name})!`
        : `Đã hủy xác nhận bước "${labels[stepKey]}" để điều chỉnh lại.`
    );
  };

  const handleAnnualApprovalStep = (staffId, stepKey, approve = true) => {
    const stamp = approve ? formatSignOffStamp() : null;
    const targetStaff = STAFF_DATA.find((s) => s.id === staffId);
    setData((prev) => {
      const rec = prev.staffRecords[staffId];
      if (!rec) return prev;
      const prevApp = rec.annualApproval || {
        selfSubmitted: null,
        deptEvaluated: null,
        phtVerified: null,
        htApproved: null,
      };
      const nextApp = { ...prevApp, [stepKey]: stamp };
      if (!approve) {
        if (stepKey === 'selfSubmitted') {
          nextApp.deptEvaluated = null;
          nextApp.phtVerified = null;
          nextApp.htApproved = null;
        } else if (stepKey === 'deptEvaluated') {
          nextApp.phtVerified = null;
          nextApp.htApproved = null;
        } else if (stepKey === 'phtVerified') {
          nextApp.htApproved = null;
        }
      }
      const logEntry = createAuditEntry(
        currentUser,
        'Phê duyệt Năm',
        approve ? `Xác nhận xếp loại năm (${stepKey})` : `Hủy xác nhận xếp loại năm (${stepKey})`,
        targetStaff?.name || `ID ${staffId}`,
        `${approve ? 'Xác nhận' : 'Mở lại'} quy trình xếp loại cuối năm`
      );
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [staffId]: {
            ...rec,
            annualApproval: nextApp,
          },
        },
        auditLogs: [logEntry, ...(prev.auditLogs || [])].slice(0, 5000),
      };
    });
    showToast(approve ? `✓ Đã lưu xác nhận hồ sơ xếp loại năm (${currentUser.name})!` : 'Đã mở lại bước xác nhận xếp loại năm.');
  };

  const handleDeptApprovalStep = (deptId, stepKey, approve = true) => {
    const stamp = approve ? formatSignOffStamp() : null;
    const deptMeta = DEPARTMENTS.find((d) => d.id === deptId);
    setData((prev) => {
      const dRec = prev.departments[deptId];
      if (!dRec) return prev;
      const prevApp = dRec.deptApproval || { deptSubmitted: null, phtVerified: null, htApproved: null };
      const nextApp = { ...prevApp, [stepKey]: stamp };
      if (!approve) {
        if (stepKey === 'deptSubmitted') {
          nextApp.phtVerified = null;
          nextApp.htApproved = null;
        } else if (stepKey === 'phtVerified') {
          nextApp.htApproved = null;
        }
      }
      const logEntry = createAuditEntry(
        currentUser,
        'Đánh giá Tổ',
        approve ? `Xác nhận đánh giá Tổ (${stepKey})` : `Hủy xác nhận Tổ (${stepKey})`,
        deptMeta?.name || deptId,
        `${approve ? 'Xác nhận' : 'Mở lại'} hồ sơ xếp loại ${deptMeta?.name || deptId}`
      );
      return {
        ...prev,
        departments: {
          ...prev.departments,
          [deptId]: { ...dRec, deptApproval: nextApp },
        },
        auditLogs: [logEntry, ...(prev.auditLogs || [])].slice(0, 5000),
      };
    });
    showToast(approve ? `✓ Đã lưu xác nhận đánh giá Tổ (${currentUser.name})!` : 'Đã hủy xác nhận bước đánh giá Tổ.');
  };

  const updateDeptEv = (deptId, updater, logSummary = 'Cập nhật điểm đánh giá Tổ') => {
    const deptMeta = DEPARTMENTS.find((d) => d.id === deptId);
    setData((prev) => {
      const cur = prev.departments[deptId];
      if (!cur) return prev;
      const logEntry = createAuditEntry(
        currentUser,
        'Đánh giá Tổ',
        logSummary,
        deptMeta?.name || deptId,
        `Chỉnh sửa dữ liệu đánh giá của ${deptMeta?.name || deptId}`
      );
      return {
        ...prev,
        departments: {
          ...prev.departments,
          [deptId]: typeof updater === 'function' ? updater(cur) : { ...cur, ...updater },
        },
        auditLogs: [logEntry, ...(prev.auditLogs || [])].slice(0, 5000),
      };
    });
  };

  // ============================================================================
  // ĐỒNG BỘ GOOGLE SHEETS CLOUD & QUẢN TRỊ DỮ LIỆU ADMIN
  // ============================================================================
  const handlePushToCloud = async () => {
    if (!cloudUrl) {
      showToast('Chưa cấu hình URL Google Apps Script!', 'error');
      return;
    }
    setIsSyncing(true);
    setCloudStatus('Đang đẩy 84 hồ sơ lên Cloud...');
    try {
      await fetch(cloudUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'SAVE_FULL_STATE',
          timestamp: new Date().toISOString(),
          updatedBy: currentUser?.name || 'Admin',
          payload: data,
        }),
      });
      const timeStr = new Date().toLocaleTimeString('vi-VN');
      setCloudStatus(`Đã đồng bộ lên Cloud lúc ${timeStr}`);
      showToast('Đã đẩy toàn bộ 84 hồ sơ & 07 tổ lên Google Sheets Cloud!');
    } catch (err) {
      setCloudStatus('Lỗi kết nối Cloud');
      showToast('Không thể kết nối tới Google Apps Script!', 'error');
    } finally {
      setIsSyncing(false);
    }
  };

  const handlePullFromCloud = async () => {
    if (!cloudUrl) {
      showToast('Chưa cấu hình URL Google Apps Script!', 'error');
      return;
    }
    setIsSyncing(true);
    setCloudStatus('Đang tải dữ liệu từ Cloud...');
    try {
      const res = await fetch(`${cloudUrl}?action=GET_FULL_STATE&t=${Date.now()}`);
      const json = await res.json();
      if (json && json.payload && json.payload.staffRecords) {
        setData(json.payload);
        const timeStr = new Date().toLocaleTimeString('vi-VN');
        setCloudStatus(`Đã tải dữ liệu từ Cloud lúc ${timeStr}`);
        showToast('Đã đồng bộ dữ liệu mới nhất từ Google Sheets về máy!');
      } else {
        setCloudStatus('Cloud chưa có bản lưu nào');
        showToast('Google Sheets chưa có dữ liệu. Hãy bấm "Đẩy 84 hồ sơ lên Cloud" trước!', 'error');
      }
    } catch (err) {
      setCloudStatus('Lỗi đọc dữ liệu từ Cloud');
      showToast('Không đọc được dữ liệu từ Google Sheets. Kiểm tra quyền truy cập Web App!', 'error');
    } finally {
      setIsSyncing(false);
    }
  };

  // Nhập tách biệt PCCM (vnEdu) và DS GVCN
  const handleApplyBulkImport = () => {
    const lines = importText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (!lines.length) {
      showToast('Vui lòng dán dữ liệu từ Excel trước khi áp dụng!', 'error');
      return;
    }

    let matchedCount = 0;

    if (importModalMode === 'PCCM') {
      // Định dạng vnEdu: STT | Họ tên GV | Tên đăng nhập | Phân công HK1 | Phân công HK2
      setData((prev) => {
        const nextStaffRecords = { ...prev.staffRecords };
        lines.forEach((line) => {
          const cols = line.split('\t').map((c) => c.trim());
          if (cols.length < 4) return;
          const rawName = cols[1];
          const assignStr = importSemester === 2 && cols[4] ? cols[4] : cols[3];
          if (!rawName || !assignStr || rawName.toLowerCase().includes('họ tên')) return;

          const firstSubject = assignStr.split(':')[0]?.trim().toLowerCase() || '';
          const candidates = STAFF_DATA.filter((s) => s.name.toLowerCase() === rawName.toLowerCase());
          let targetStaff = candidates[0];
          if (candidates.length > 1 && firstSubject) {
            const bySubj = candidates.find((s) => firstSubject.includes(s.subject.toLowerCase().slice(0, 4)));
            if (bySubj) targetStaff = bySubj;
          }

          if (targetStaff && nextStaffRecords[targetStaff.id]) {
            matchedCount += 1;
            const targetQuarters = importSemester === 1 ? [1, 2] : [3];
            const updatedQuarters = { ...nextStaffRecords[targetStaff.id].quarters };
            targetQuarters.forEach((q) => {
              updatedQuarters[q] = (updatedQuarters[q] || []).map((t, idx) => {
                if (idx === 0) {
                  const cleanBase = t.name.replace(/\s*\[Lớp dạy:.*?\]/, '');
                  return { ...t, name: `${cleanBase} [Lớp dạy HK${importSemester}: ${assignStr}]` };
                }
                return t;
              });
            });
            nextStaffRecords[targetStaff.id] = {
              ...nextStaffRecords[targetStaff.id],
              quarters: updatedQuarters,
            };
          }
        });
        return { ...prev, staffRecords: nextStaffRecords };
      });
      showToast(`Đã cập nhật Phân công giảng dạy Học kỳ ${importSemester} cho ${matchedCount} giáo viên!`);
    } else if (importModalMode === 'GVCN') {
      // Định dạng DS GVCN: Lớp | Họ tên GVCN (hoặc Họ tên | Lớp)
      const homeroomByStaffId = {};
      lines.forEach((line) => {
        const cols = line.split('\t').map((c) => c.trim()).filter(Boolean);
        if (cols.length < 2) return;
        let className = '';
        let teacherName = '';
        if (/^(10|11|12)[A-Za-z0-9]+$/.test(cols[0])) {
          className = cols[0].toUpperCase();
          teacherName = cols[1];
        } else {
          teacherName = cols[0];
          className = cols[1].toUpperCase();
        }
        const st = STAFF_DATA.find((s) => s.name.toLowerCase() === teacherName.toLowerCase());
        if (st && className) {
          homeroomByStaffId[st.id] = className;
          matchedCount += 1;
        }
      });

      setData((prev) => {
        const nextStaffRecords = { ...prev.staffRecords };
        STAFF_DATA.forEach((st) => {
          if (st.group !== 2) return;
          if ([46, 74, 15, 27, 58].includes(st.id)) return;
          const hrClass = homeroomByStaffId[st.id] || '';
          const catalog = hrClass ? JOB_CATALOGS.GVCN : JOB_CATALOGS.GV;
          const updatedQuarters = {};
          [1, 2, 3].forEach((q) => {
            updatedQuarters[q] = catalog.items.map((item, idx) => ({
              id: `${st.id}_Q${q}_${item.code}_${idx}`,
              axis: item.axis,
              code: item.code,
              name: item.code === 'GVCN1.02' && hrClass ? `${item.name} [Chủ nhiệm lớp ${hrClass}]` : item.name,
              assigned: item.assigned,
              evidenceHint: item.evidence,
              evidenceFiles: [],
              selfSL: 0,
              selfCL: 0,
              selfTD: 0,
              evalSL: 0,
              evalCL: 0,
              evalTD: 0,
              note: '',
            }));
          });
          nextStaffRecords[st.id] = { ...nextStaffRecords[st.id], quarters: updatedQuarters };
        });
        return { ...prev, staffRecords: nextStaffRecords };
      });
      showToast(`Đã cập nhật danh sách ${matchedCount} Giáo viên Chủ nhiệm lớp!`);
    }

    setImportModalMode(null);
    setImportText('');
  };

  // ============================================================================
  // XUẤT CÁC BIỂU MẪU WORD (.DOC) CHÍNH THỨC
  // ============================================================================
  const handleExportForm = (formCode) => {
    const staff = STAFF_DATA.find((s) => s.id === selectedStaffId) || STAFF_DATA[0];
    const rec = data.staffRecords[staff.id];
    const ann = annualStaffAnalysis.byId[staff.id];

    if (formCode === 'JOB_CATALOG') {
      const sectionsHtml = Object.entries(JOB_CATALOGS)
        .map(
          ([key, cat]) => `
          <h3 style="margin-top:14px; font-size:12pt; text-transform:uppercase;">${cat.title} (Tổng: 70,00 điểm/quý)</h3>
          <table>
            <thead>
              <tr>
                <th style="width:32px;">TT</th>
                <th style="width:45px;">Trục</th>
                <th style="width:72px;">Mã SP</th>
                <th>Nhiệm vụ, sản phẩm đầu ra</th>
                <th style="width:65px;">Điểm</th>
                <th style="width:170px;">Minh chứng chủ yếu</th>
              </tr>
            </thead>
            <tbody>
              ${cat.items
                .map(
                  (it, i) => `
                <tr>
                  <td class="center">${i + 1}</td>
                  <td class="center">${it.axis}</td>
                  <td class="center bold">${it.code}</td>
                  <td>${it.name}</td>
                  <td class="center bold">${Number(it.assigned).toFixed(2).replace('.', ',')}</td>
                  <td>${it.evidence}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>`
        )
        .join('');

      const html = `
        ${buildOfficialHeaderHtml()}
        <h2>DANH MỤC SẢN PHẨM, CÔNG VIỆC THEO VỊ TRÍ VIỆC LÀM (16 VỊ TRÍ)</h2>
        <p class="center italic">(Ban hành kèm theo Quyết định của Hiệu trưởng Trường THPT Nam Trực – Năm học 2026 - 2027)</p>
        ${sectionsHtml}
      `;
      downloadWordDoc('Danh_Muc_Cong_Viec_16_Vi_Tri_THPT_Nam_Truc.doc', html, true);
      showToast('Đã xuất toàn bộ Bảng Danh mục 16 vị trí việc làm ra tệp Word (.doc)!');
      return;
    }

    if (formCode === 'BM02') {
      const tasks = rec.quarters[selectedQuarter] || [];
      const qApp = rec.approvals?.[selectedQuarter] || {};
      const deptObjStaff = DEPARTMENTS.find((d) => d.id === staff.dept);
      const html = `
        ${buildOfficialHeaderHtml()}
        <h2>PHIẾU GIAO NHIỆM VỤ QUÝ ${selectedQuarter} CHO VIÊN CHỨC (BIỂU MẪU 02)</h2>
        <p class="center italic">Năm học 2026 - 2027</p>
        <p><b>Họ và tên:</b> ${staff.name} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Chức vụ / VTVL:</b> ${staff.role} (${staff.vtvlCode}) &nbsp;&nbsp;|&nbsp;&nbsp; <b>Tổ:</b> ${deptObjStaff?.name}</p>
        <table>
          <thead>
            <tr>
              <th style="width:32px;">TT</th>
              <th style="width:45px;">Trục</th>
              <th style="width:70px;">Mã</th>
              <th>Tên sản phẩm, công việc giao</th>
              <th style="width:150px;">Minh chứng yêu cầu</th>
              <th style="width:65px;">Điểm giao</th>
            </tr>
          </thead>
          <tbody>
            ${tasks
              .map(
                (t, i) => `
              <tr>
                <td class="center">${i + 1}</td>
                <td class="center">${t.axis}</td>
                <td class="center bold">${t.code}</td>
                <td>${t.name}</td>
                <td>${t.evidenceHint || 'Theo quy định'}</td>
                <td class="center bold">${Number(t.assigned).toFixed(2).replace('.', ',')}</td>
              </tr>`
              )
              .join('')}
            <tr>
              <td colspan="5" class="center bold">TỔNG ĐIỂM GIAO CỦA QUÝ ${selectedQuarter}</td>
              <td class="center bold">70,00</td>
            </tr>
          </tbody>
        </table>
        <table class="no-border" style="margin-top:16px;">
          <tr>
            <td class="center" style="width:25%;"><b>VIÊN CHỨC NHẬN NHIỆM VỤ</b><br/><i style="font-size:10pt;">${qApp.selfSubmitted ? `Đã xác nhận: ${qApp.selfSubmitted.at}` : ''}</i><br/><br/>${staff.name}</td>
            <td class="center" style="width:25%;"><b>NGƯỜI GIAO NHIỆM VỤ</b><br/><i style="font-size:10pt;">${qApp.deptEvaluated ? `Đã xác nhận: ${qApp.deptEvaluated.by}` : ''}</i><br/><br/>${isVicePrincipalStaff(staff) || isDeptHeadStaff(staff) ? 'Hiệu trưởng' : 'Tổ trưởng'}</td>
            <td class="center" style="width:25%;"><b>LÃNH ĐẠO THẨM ĐỊNH</b><br/><i style="font-size:10pt;">${qApp.phtVerified ? `Đã thẩm định: ${qApp.phtVerified.by}` : ''}</i><br/><br/>${deptObjStaff?.phtInCharge || ''}</td>
            <td class="center" style="width:25%;"><b>HIỆU TRƯỞNG PHÊ DUYỆT</b><br/><i style="font-size:10pt;">${qApp.htApproved ? `Đã duyệt: ${qApp.htApproved.at}` : ''}</i><br/><br/>Đào Văn Duẩn</td>
          </tr>
        </table>
      `;
      downloadWordDoc(`BM02_PhieuGiaoNhiemVu_Q${selectedQuarter}_${staff.name}.doc`, html, true);
      showToast(`Đã xuất tệp Word Biểu mẫu 02 Quý ${selectedQuarter} của ${staff.name}!`);
      return;
    }

    if (formCode === 'BM03') {
      const tasks = rec.quarters[selectedQuarter] || [];
      const sumEval = calcQuarterSummary(tasks, 'eval');
      const qApp = rec.approvals?.[selectedQuarter] || {};
      const deptObjStaff = DEPARTMENTS.find((d) => d.id === staff.dept);
      const html = `
        ${buildOfficialHeaderHtml()}
        <h2>BẢNG THEO DÕI VÀ TÍNH ĐIỂM QUÝ ${selectedQuarter} CỦA VIÊN CHỨC (BIỂU MẪU 03)</h2>
        <p><b>Họ và tên:</b> ${staff.name} &nbsp;&nbsp;|&nbsp;&nbsp; <b>VTVL:</b> ${staff.vtvlCode} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Tổ:</b> ${deptObjStaff?.name}</p>
        <table>
          <thead>
            <tr>
              <th>TT</th>
              <th>Trục</th>
              <th>Mã</th>
              <th>Sản phẩm, công việc</th>
              <th>Điểm giao</th>
              <th>Minh chứng</th>
              <th>Tự chấm (SL/CL/TĐ)</th>
              <th>Người ĐG (SL/CL/TĐ)</th>
              <th>KPI (%)</th>
              <th>Điểm đạt</th>
            </tr>
          </thead>
          <tbody>
            ${tasks
              .map((t, i) => {
                const evRes = calcTaskKPI(t, 'eval');
                return `
                  <tr>
                    <td class="center">${i + 1}</td>
                    <td class="center">${t.axis}</td>
                    <td class="center bold">${t.code}</td>
                    <td>${t.name}</td>
                    <td class="center">${Number(t.assigned).toFixed(2).replace('.', ',')}</td>
                    <td>${(t.evidenceFiles || []).map((f) => f.name).join(', ') || 'Chưa có'}</td>
                    <td class="center">${t.selfSL}/${t.selfCL}/${t.selfTD}</td>
                    <td class="center">${t.evalSL}/${t.evalCL}/${t.evalTD}</td>
                    <td class="center">${evRes.kpi.toFixed(2).replace('.', ',')}%</td>
                    <td class="center bold">${evRes.achieved.toFixed(2).replace('.', ',')}</td>
                  </tr>`;
              })
              .join('')}
            <tr>
              <td colspan="4" class="center bold">TỔNG ĐIỂM B QUÝ ${selectedQuarter}</td>
              <td class="center bold">70,00</td>
              <td colspan="4" class="center bold">Xếp loại quý: ${sumEval.qRank}</td>
              <td class="center bold">${sumEval.achievedTotal.toFixed(2).replace('.', ',')}</td>
            </tr>
          </tbody>
        </table>
        <table class="no-border" style="margin-top:14px;">
          <tr>
            <td class="center" style="width:25%;"><b>VIÊN CHỨC TỰ CHẤM</b><br/><i style="font-size:10pt;">${qApp.selfSubmitted ? `✓ ${qApp.selfSubmitted.at}` : 'Chưa xác nhận'}</i><br/><br/>${staff.name}</td>
            <td class="center" style="width:25%;"><b>NGƯỜI ĐÁNH GIÁ</b><br/><i style="font-size:10pt;">${qApp.deptEvaluated ? `✓ ${qApp.deptEvaluated.by} (${qApp.deptEvaluated.at})` : 'Chưa xác nhận'}</i></td>
            <td class="center" style="width:25%;"><b>LÃNH ĐẠO THẨM ĐỊNH</b><br/><i style="font-size:10pt;">${qApp.phtVerified ? `✓ ${qApp.phtVerified.by} (${qApp.phtVerified.at})` : 'Chưa thẩm định'}</i></td>
            <td class="center" style="width:25%;"><b>HIỆU TRƯỞNG DUYỆT</b><br/><i style="font-size:10pt;">${qApp.htApproved ? `✓ ${qApp.htApproved.by} (${qApp.htApproved.at})` : 'Chưa phê duyệt'}</i></td>
          </tr>
        </table>
      `;
      downloadWordDoc(`BM03_BangTinhDiem_Q${selectedQuarter}_${staff.name}.doc`, html, true);
      showToast(`Đã xuất tệp Word Biểu mẫu 03 Quý ${selectedQuarter} của ${staff.name}!`);
      return;
    }

    if (formCode === 'BM01') {
      const annApp = rec.annualApproval || {};
      const html = `
        ${buildOfficialHeaderHtml()}
        <h2>PHIẾU XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC NĂM HỌC 2026 - 2027 (BIỂU MẪU 01)</h2>
        <p><b>Họ và tên:</b> ${staff.name}<br/>
        <b>Chức vụ, chức danh (VTVL):</b> ${staff.role} – ${staff.vtvlCode}<br/>
        <b>Đơn vị công tác:</b> ${DEPARTMENTS.find((d) => d.id === staff.dept)?.name} – Trường THPT Nam Trực</p>
        <table>
          <thead>
            <tr>
              <th>TT</th>
              <th>Nội dung</th>
              <th>Điểm tối đa</th>
              <th>Tự chấm</th>
              <th>Người đánh giá</th>
              <th>Cấp có thẩm quyền</th>
            </tr>
          </thead>
          <tbody>
            <tr><td class="center bold">1</td><td class="bold">Kết quả theo tiêu chí chung (Biểu mẫu 07)</td><td class="center bold">30,00</td><td class="center">${ann.aSelf.toFixed(2)}</td><td class="center bold">${ann.aEval.toFixed(2)}</td><td class="center bold">${ann.aEval.toFixed(2)}</td></tr>
            <tr><td class="center bold">2</td><td class="bold">Kết quả thực hiện nhiệm vụ (B năm = TB cộng 3 quý)</td><td class="center bold">70,00</td><td class="center">${ann.bYear.toFixed(2)}</td><td class="center bold">${ann.bYear.toFixed(2)}</td><td class="center bold">${ann.bYear.toFixed(2)}</td></tr>
            <tr><td></td><td>- Điểm B Quý I / Quý II / Quý III</td><td class="center">70,00</td><td colspan="3" class="center">QI: ${ann.q1Pts.toFixed(2)} | QII: ${ann.q2Pts.toFixed(2)} | QIII: ${ann.q3Pts.toFixed(2)}</td></tr>
            <tr><td class="center bold">3</td><td class="bold">TỔNG ĐIỂM NĂM (1 + 2)</td><td class="center bold">100,00</td><td class="center">${(ann.aSelf + ann.bYear).toFixed(2)}</td><td class="center bold">${ann.totalYear.toFixed(2)}</td><td class="center bold">${ann.totalYear.toFixed(2)}</td></tr>
          </tbody>
        </table>
        <p><b>4. Ưu điểm:</b> ${rec.bm01?.strengths || ''}</p>
        <p><b>5. Hạn chế:</b> ${rec.bm01?.weaknesses || ''}</p>
        <p><b>6. Kết quả xếp loại của cấp có thẩm quyền:</b> <u>${ann.finalRank}</u></p>
        <p><b>7. Ý kiến nhận xét của cấp có thẩm quyền:</b> ${rec.bm01?.leadershipComment || ''}</p>
        <table class="no-border" style="margin-top:16px;">
          <tr>
            <td class="center" style="width:33%;"><b>VIÊN CHỨC TỰ XẾP LOẠI</b><br/><i style="font-size:10pt;">${annApp.selfSubmitted ? `✓ ${annApp.selfSubmitted.at}` : ''}</i><br/><br/>${staff.name}</td>
            <td class="center" style="width:33%;"><b>NGƯỜI ĐÁNH GIÁ / THẨM ĐỊNH</b><br/><i style="font-size:10pt;">${annApp.deptEvaluated ? `✓ ${annApp.deptEvaluated.by}` : ''} ${annApp.phtVerified ? `| Thẩm định: ${annApp.phtVerified.by}` : ''}</i><br/><br/></td>
            <td class="center" style="width:34%;"><b>HIỆU TRƯỞNG XẾP LOẠI</b><br/><i style="font-size:10pt;">${annApp.htApproved ? `✓ Đã ký duyệt: ${annApp.htApproved.at}` : ''}</i><br/><br/>Đào Văn Duẩn</td>
          </tr>
        </table>
      `;
      downloadWordDoc(`BM01_PhieuXepLoai_${staff.name}.doc`, html, false);
      showToast(`Đã xuất tệp Word Biểu mẫu 01 của ${staff.name}!`);
      return;
    }

    if (formCode === 'BM04') {
      const deptMeta = DEPARTMENTS.find((d) => d.id === selectedDeptId) || DEPARTMENTS[0];
      const members = STAFF_DATA.filter((s) => s.dept === deptMeta.id && s.group !== 0);
      const html = `
        ${buildOfficialHeaderHtml()}
        <h2>BẢNG THEO DÕI ĐIỂM CÁC KỲ VÀ TỔNG HỢP ĐIỂM NĂM (BIỂU MẪU 04)</h2>
        <p class="center bold">${deptMeta.name} — Năm học 2026 - 2027</p>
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
              <th>Xếp loại năm</th>
            </tr>
          </thead>
          <tbody>
            ${members
              .map((m, i) => {
                const a = annualStaffAnalysis.byId[m.id];
                return `
                  <tr>
                    <td class="center">${i + 1}</td>
                    <td>${m.name}</td>
                    <td>${m.role} (${m.vtvlCode})</td>
                    <td class="center">${m.group === 4 ? 'HĐ' : m.group}</td>
                    <td class="center">${a.q1Pts.toFixed(2)}</td>
                    <td class="center">${a.q2Pts.toFixed(2)}</td>
                    <td class="center">${a.b06Months.toFixed(2)}</td>
                    <td class="center">${a.q3Pts.toFixed(2)}</td>
                    <td class="center bold">${a.bYear.toFixed(2)}</td>
                    <td class="center">${a.aEval.toFixed(2)}</td>
                    <td class="center bold">${a.totalYear.toFixed(2)}</td>
                    <td>${a.finalRank}</td>
                  </tr>`;
              })
              .join('')}
          </tbody>
        </table>
      `;
      downloadWordDoc(`BM04_TongHopDiemNam_${deptMeta.shortName}.doc`, html, true);
      showToast(`Đã xuất tệp Word Biểu mẫu 04 của ${deptMeta.name}!`);
      return;
    }

    if (formCode === 'BM06') {
      const renderGroupRows = (g, title) => {
        const list = STAFF_DATA.filter((s) => s.group === g);
        return `
          <tr><td colspan="9" class="bold" style="background:#e2e8f0;">${title} (${list.length} người)</td></tr>
          ${list
            .map((m, i) => {
              const a = annualStaffAnalysis.byId[m.id];
              return `
                <tr>
                  <td class="center">${i + 1}</td>
                  <td>${m.name}</td>
                  <td>${m.role} (${m.vtvlCode})</td>
                  <td>${DEPARTMENTS.find((d) => d.id === m.dept)?.shortName}</td>
                  <td class="center bold">${a.totalYear.toFixed(2)}</td>
                  <td class="center">${a.exceededPctYear.toFixed(1)}%</td>
                  <td class="center">${a.meets227 ? 'Đạt' : 'Chưa đủ'}</td>
                  <td>${a.autoRank}</td>
                  <td class="bold">${a.finalRank}</td>
                </tr>`;
            })
            .join('')}`;
      };

      const html = `
        ${buildOfficialHeaderHtml()}
        <h2>BẢNG TỔNG HỢP KẾT QUẢ XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC (BIỂU MẪU 06)</h2>
        <p class="center italic">Năm học 2026 - 2027 (Không gồm Hiệu trưởng)</p>
        <table>
          <thead>
            <tr>
              <th>TT</th>
              <th>Họ và tên</th>
              <th>Chức vụ / VTVL</th>
              <th>Tổ</th>
              <th>Điểm năm</th>
              <th>% Vượt mức</th>
              <th>ĐK 227-QĐ/TW</th>
              <th>Hệ thống đề xuất</th>
              <th>Hiệu trưởng quyết định</th>
            </tr>
          </thead>
          <tbody>
            ${renderGroupRows(1, 'Nhóm 1: Phó Hiệu trưởng, Tổ trưởng, Tổ phó')}
            ${renderGroupRows(2, 'Nhóm 2: Giáo viên không giữ chức vụ quản lý')}
            ${renderGroupRows(3, 'Nhóm 3: Viên chức hỗ trợ, phục vụ (Tổ Văn phòng)')}
            ${renderGroupRows(4, 'Người lao động hợp đồng (Tổng hợp riêng, không tính trần viên chức)')}
          </tbody>
        </table>
      `;
      downloadWordDoc('BM06_TongHopXepLoaiToanTruong_2026_2027.doc', html, true);
      showToast('Đã xuất tệp Word Biểu mẫu 06 toàn Trường!');
      return;
    }

    if (formCode === 'TC05') {
      const html = `
        ${buildOfficialHeaderHtml()}
        <h2>BẢNG TỔNG HỢP KẾT QUẢ ĐÁNH GIÁ, CÔNG NHẬN XẾP LOẠI CÁC TỔ (MẪU TC-05)</h2>
        <p class="center italic">Năm học 2026 - 2027</p>
        <table>
          <thead>
            <tr>
              <th>TT</th>
              <th>Tên Tổ</th>
              <th>Tiêu chí A / 30</th>
              <th>Tiêu chí B / 70</th>
              <th>Tổng / 100</th>
              <th>Đúng hạn (%)</th>
              <th>Vượt mức (%)</th>
              <th>Đủ ĐK HTXSNV</th>
              <th>Hiệu trưởng công nhận</th>
            </tr>
          </thead>
          <tbody>
            ${DEPARTMENTS.map((d, i) => {
              const s = deptSummaries[d.id];
              return `
                <tr>
                  <td class="center">${i + 1}</td>
                  <td class="bold">${d.name}</td>
                  <td class="center">${s.aEval.toFixed(2)}</td>
                  <td class="center">${s.bEval.toFixed(2)}</td>
                  <td class="center bold">${s.totalEval.toFixed(2)}</td>
                  <td class="center">${s.onTimePct.toFixed(1)}%</td>
                  <td class="center">${s.exceededPct.toFixed(1)}%</td>
                  <td class="center">${s.eligibleHTXS ? 'Có' : 'Không'}</td>
                  <td class="bold">${s.effectiveRank}</td>
                </tr>`;
            }).join('')}
          </tbody>
        </table>
      `;
      downloadWordDoc('TC05_TongHopXepLoai_07_To_2026_2027.doc', html, true);
      showToast('Đã xuất tệp Word Mẫu TC-05 tổng hợp 07 Tổ!');
      return;
    }

    if (formCode === 'BM07') {
      const html = `
        ${buildOfficialHeaderHtml()}
        <h2>BẢNG CHẤM CHI TIẾT TIÊU CHÍ CHUNG CỦA VIÊN CHỨC (BIỂU MẪU 07)</h2>
        <p><b>Họ và tên:</b> ${staff.name} &nbsp;&nbsp;|&nbsp;&nbsp; <b>VTVL:</b> ${staff.role} (${staff.vtvlCode})</p>
        <table>
          <thead>
            <tr>
              <th>Mã</th>
              <th>Nội dung tiêu chí chung (Phụ lục I NĐ 233/2026/NĐ-CP)</th>
              <th>Điểm tối đa</th>
              <th>Tự chấm</th>
              <th>Người đánh giá</th>
            </tr>
          </thead>
          <tbody>
            ${CRITERIA_A_ITEMS.map((c) => {
              const e = rec.criteriaA?.[c.key] || {};
              const sTxt = c.isInnovation ? `${e.selfPts || 0} đ` : e.selfLevel || 'Tốt';
              const eTxt = c.isInnovation ? `${e.evalPts || 0} đ` : e.evalLevel || 'Tốt';
              return `
                <tr>
                  <td class="center bold">${c.key}</td>
                  <td>${c.label}</td>
                  <td class="center">${c.max.toFixed(2)}</td>
                  <td class="center">${sTxt}</td>
                  <td class="center bold">${eTxt}</td>
                </tr>`;
            }).join('')}
            <tr>
              <td colspan="2" class="center bold">TỔNG ĐIỂM TIÊU CHÍ CHUNG (A)</td>
              <td class="center bold">30,00</td>
              <td class="center bold">${ann.aSelf.toFixed(2)}</td>
              <td class="center bold">${ann.aEval.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>
      `;
      downloadWordDoc(`BM07_TieuChiChung_${staff.name}.doc`, html, false);
      showToast(`Đã xuất tệp Word Biểu mẫu 07 của ${staff.name}!`);
    }
  };

  // ============================================================================
  // GIAO DIỆN MÀN HÌNH ĐĂNG NHẬP KHI CHƯA XÁC THỰC
  // ============================================================================
  if (!currentUser) {
    const filteredAccounts = LOGIN_ACCOUNTS.filter((acc) => {
      if (loginDeptFilter === 'ALL') return true;
      if (loginDeptFilter === 'ADMIN') return acc.isAdmin;
      return !acc.isAdmin && acc.dept === loginDeptFilter;
    });

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-4">
        {toastMsg && (
          <div className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-xl shadow-xl text-xs font-bold text-white ${toastMsg.type === 'error' ? 'bg-rose-600' : 'bg-emerald-600'}`}>
            {toastMsg.msg}
          </div>
        )}
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
          <div className="bg-blue-950 text-white p-6 text-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-400/20 border border-amber-300/40 flex items-center justify-center mx-auto mb-3">
              <ShieldCheck className="w-7 h-7 text-amber-300" />
            </div>
            <p className="text-[11px] uppercase tracking-wider text-blue-200 font-semibold">Sở Giáo dục và Đào tạo Ninh Bình</p>
            <h1 className="text-lg font-extrabold tracking-tight mt-0.5">TRƯỜNG THPT NAM TRỰC</h1>
            <p className="text-xs text-blue-200 mt-1">Hệ thống Đánh giá, Xếp loại Chất lượng Tổ & Viên chức (2026–2027)</p>
          </div>

          <form onSubmit={handleLogin} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">1. Lọc theo Tổ / Vai trò</label>
              <select
                value={loginDeptFilter}
                onChange={(e) => {
                  const val = e.target.value;
                  setLoginDeptFilter(val);
                  const nextList = LOGIN_ACCOUNTS.filter((acc) => {
                    if (val === 'ALL') return true;
                    if (val === 'ADMIN') return acc.isAdmin;
                    return !acc.isAdmin && acc.dept === val;
                  });
                  if (nextList[0]) setLoginSelectedId(nextList[0].id);
                }}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold bg-slate-50"
              >
                <option value="ALL">Tất cả tài khoản (84 CBGVNV + Admin)</option>
                <option value="ADMIN">Quản trị kỹ thuật hệ thống (Admin)</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">2. Chọn Cán bộ, Giáo viên, Nhân viên</label>
              <select
                value={loginSelectedId}
                onChange={(e) => setLoginSelectedId(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-bold bg-white"
              >
                {filteredAccounts.map((acc) => (
                  <option key={acc.id} value={acc.id}>
                    {acc.name} — {acc.role}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">3. Mã PIN bảo mật (Mặc định: 123456)</label>
              <input
                type="password"
                value={loginPinInput}
                onChange={(e) => setLoginPinInput(e.target.value)}
                placeholder="Nhập mã PIN cá nhân..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold tracking-widest focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              {loginError && <p className="text-xs text-rose-600 font-semibold mt-1.5">{loginError}</p>}
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-extrabold text-sm shadow-lg transition flex items-center justify-center gap-2"
            >
              <KeyRound className="w-4 h-4" />
              Đăng nhập Hệ thống
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ============================================================================
  // DỮ LIỆU CHO GIAO DIỆN ĐÃ ĐĂNG NHẬP
  // ============================================================================
  const visibleStaffList = STAFF_DATA.filter((st) => {
    if (!canViewStaff(st)) return false;
    if (selectedDeptId !== 'ALL' && st.dept !== selectedDeptId) return false;
    if (partyFilter === 'PARTY' && !st.isPartyMember) return false;
    if (partyFilter === 'NON_PARTY' && st.isPartyMember) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        st.name.toLowerCase().includes(q) ||
        st.role.toLowerCase().includes(q) ||
        st.subject.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const activeStaff = STAFF_DATA.find((s) => s.id === selectedStaffId) || visibleStaffList[0] || STAFF_DATA[0];
  const activeRecord = data.staffRecords[activeStaff.id];
  const activeTasks = activeRecord?.quarters?.[selectedQuarter] || [];
  const activeQuarterSelf = calcQuarterSummary(activeTasks, 'self');
  const activeQuarterEval = calcQuarterSummary(activeTasks, 'eval');

  // Tính toán tổng hợp kết quả đánh giá 07 Tổ (Mẫu TC-05)
  const deptSummaries = useMemo(() => {
    const out = {};
    const eligibleList = [];
    DEPARTMENTS.forEach((d) => {
      const sum = calcDeptSummary(d, data.departments[d.id]);
      out[d.id] = { ...sum, effectiveRank: sum.autoRank };
      if (sum.eligibleHTXS) {
        eligibleList.push({ id: d.id, ...sum });
      }
    });
    eligibleList.sort((a, b) => {
      if (b.totalEval !== a.totalEval) return b.totalEval - a.totalEval;
      if (b.exceededPct !== a.exceededPct) return b.exceededPct - a.exceededPct;
      return b.bEval - a.bEval;
    });
    eligibleList.forEach((item, idx) => {
      if (idx > 0 && out[item.id].effectiveRank === 'Hoàn thành xuất sắc nhiệm vụ') {
        out[item.id].effectiveRank = 'Hoàn thành tốt nhiệm vụ';
      }
    });
    DEPARTMENTS.forEach((d) => {
      const manual = data.departments[d.id]?.finalRank;
      if (manual) out[d.id].effectiveRank = manual;
    });
    return out;
  }, [data.departments]);

  // Tính toán tổng hợp điểm năm, điều kiện 227-QĐ/TW và trần 20%-25% (Biểu mẫu 04 & 06)
  const annualStaffAnalysis = useMemo(() => {
    const byId = {};
    STAFF_DATA.forEach((st) => {
      const rec = data.staffRecords[st.id];
      const q1 = calcQuarterSummary(rec?.quarters?.[1] || [], 'eval');
      const q2 = calcQuarterSummary(rec?.quarters?.[2] || [], 'eval');
      const q3 = calcQuarterSummary(rec?.quarters?.[3] || [], 'eval');
      const aSum = calcCriteriaASummary(rec?.criteriaA || {});

      const q1Pts = rec?.overrideQ?.[1] ?? q1.achievedTotal;
      const q2Pts = rec?.overrideQ?.[2] ?? q2.achievedTotal;
      const q3Pts = rec?.overrideQ?.[3] ?? q3.achievedTotal;
      const b06Months = round2((q1Pts + q2Pts) / 2);
      const bYear = round2((q1Pts + q2Pts + q3Pts) / 3);
      const totalYear = round2(aSum.evalTotal + bYear);

      const totalTasksYear = q1.totalTasks + q2.totalTasks + q3.totalTasks;
      const totalExceededYear = q1.exceededCount + q2.exceededCount + q3.exceededCount;
      const exceededPctYear = totalTasksYear > 0 ? round2((totalExceededYear / totalTasksYear) * 100) : 0;

      const hasFailedQuarter = q1Pts < 35 || q2Pts < 35 || q3Pts < 35;
      const t1Completed = q1.t1AllDone && q2.t1AllDone && q3.t1AllDone;
      const noZeroKpi = !q1.hasZeroKpi && !q2.hasZeroKpi && !q3.hasZeroKpi;
      const meets227 =
        totalYear >= 90 &&
        aSum.isGoodStandard &&
        t1Completed &&
        noZeroKpi &&
        exceededPctYear >= 30 &&
        !hasFailedQuarter;

      let autoRank = 'Hoàn thành tốt nhiệm vụ';
      if (totalYear < 50) {
        autoRank = 'Không hoàn thành nhiệm vụ';
      } else if (totalYear < 70) {
        autoRank = 'Hoàn thành nhiệm vụ';
      }

      byId[st.id] = {
        q1Pts,
        q2Pts,
        q3Pts,
        b06Months,
        bYear,
        aSelf: aSum.selfTotal,
        aEval: aSum.evalTotal,
        totalYear,
        exceededPctYear,
        meets227,
        autoRank,
        finalRank: rec?.bm01?.finalRank || autoRank,
      };
    });

    const groupStats = { 1: { n: 0, quota: 0 }, 2: { n: 0, quota: 0 }, 3: { n: 0, quota: 0 } };
    [1, 2, 3].forEach((g) => {
      const members = STAFF_DATA.filter((s) => s.group === g);
      const validMembers = members.filter((m) => byId[m.id].totalYear >= 70 && byId[m.id].autoRank !== 'Không hoàn thành nhiệm vụ');
      const n = validMembers.length;
      const divisor = data.schoolExcellent ? 5 : 6;
      const quota = Math.floor(n / divisor);
      groupStats[g] = { n, quota };

      const candidates = validMembers
        .filter((m) => {
          if (!byId[m.id].meets227) return false;
          if (isDeptHeadStaff(m) && deptSummaries[m.dept]?.effectiveRank !== 'Hoàn thành xuất sắc nhiệm vụ') {
            return false;
          }
          return true;
        })
        .sort((a, b) => {
          const sa = byId[a.id];
          const sb = byId[b.id];
          if (sb.totalYear !== sa.totalYear) return sb.totalYear - sa.totalYear;
          if (sb.bYear !== sa.bYear) return sb.bYear - sa.bYear;
          return sb.exceededPctYear - sa.exceededPctYear;
        });

      candidates.slice(0, quota).forEach((winner) => {
        byId[winner.id].autoRank = 'Hoàn thành xuất sắc nhiệm vụ';
        if (!data.staffRecords[winner.id]?.bm01?.finalRank) {
          byId[winner.id].finalRank = 'Hoàn thành xuất sắc nhiệm vụ';
        }
      });
    });

    return { byId, groupStats };
  }, [data.staffRecords, data.schoolExcellent, deptSummaries]);

  const activeStaffAnnual = annualStaffAnalysis.byId[activeStaff.id];
  const activeDeptMeta = DEPARTMENTS.find((d) => d.id === activeStaff.dept) || DEPARTMENTS[0];

  // Lọc danh sách Nhật ký người dùng chi tiết đến từng giây (Admin)
  const auditLogs = data.auditLogs || [];
  const todayIso = new Date().toISOString().slice(0, 10);
  const todayLogsCount = auditLogs.filter((l) => l.isoDate === todayIso).length;
  const uniqueActorsCount = new Set(auditLogs.map((l) => l.actorId)).size;

  const filteredAuditLogs = useMemo(() => {
    return auditLogs.filter((log) => {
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
  }, [auditLogs, logUserFilter, logDateFrom, logDateTo, logSearchText]);

  // Đếm tổng số lớp chủ nhiệm thực tế
  const homeroomClassCount = Object.values(APPENDIX_VII_PCCM).filter((p) => p.homeroomClass).length;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col">
      {/* Input ẩn dùng để tải tệp minh chứng */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"
        onChange={handleEvidenceFileChosen}
        className="hidden"
      />

      {/* Toast thông báo */}
      {toastMsg && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-2xl shadow-2xl text-xs font-bold text-white flex items-center gap-2 ${
            toastMsg.type === 'error' ? 'bg-rose-600' : 'bg-emerald-700'
          }`}
        >
          <CheckCircle className="w-4 h-4 shrink-0" />
          <span>{toastMsg.msg}</span>
        </div>
      )}

      {/* HEADER TRƯỜNG THPT NAM TRỰC */}
      <header className="bg-blue-950 text-white shadow-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-300/40 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-800 text-blue-100">
                  Sở GD&ĐT Ninh Bình
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-800 text-emerald-100">
                  Năm học 2026 - 2027
                </span>
              </div>
              <h1 className="text-sm sm:text-base font-extrabold tracking-tight mt-0.5">
                HỆ THỐNG TIÊU CHÍ & ĐÁNH GIÁ VIÊN CHỨC — TRƯỜNG THPT NAM TRỰC
              </h1>
              <p className="text-[11px] text-blue-200">
                Đang đăng nhập: <strong className="text-white">{currentUser.name}</strong> ({currentUser.role}
                {isAdmin
                  ? ' — Quản trị kỹ thuật toàn hệ thống'
                  : isHeadmaster
                  ? ' — Phụ trách Tổ Vật lý - CN & Phê duyệt toàn Trường'
                  : isVicePrincipal
                  ? ` — Phụ trách: ${(BGH_DEPT_CHARGE[currentUser.id] || [])
                      .map((id) => DEPARTMENTS.find((d) => d.id === id)?.shortName)
                      .join(', ')}`
                  : ` — ${DEPARTMENTS.find((d) => d.id === currentUser.dept)?.shortName}`}
                )
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePullFromCloud}
              disabled={isSyncing}
              className="px-3 py-1.5 rounded-xl bg-blue-800 hover:bg-blue-700 text-xs font-bold flex items-center gap-1.5 transition"
              title="Tải dữ liệu mới nhất từ Google Sheets về máy"
            >
              <CloudDownload className="w-3.5 h-3.5 text-sky-300" />
              <span className="hidden sm:inline">Tải từ Cloud</span>
            </button>
            <button
              type="button"
              onClick={handlePushToCloud}
              disabled={isSyncing}
              className="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-xs font-bold flex items-center gap-1.5 transition"
              title="Lưu toàn bộ dữ liệu hiện tại lên Google Sheets"
            >
              <CloudUpload className="w-3.5 h-3.5 text-emerald-200" />
              <span className="hidden sm:inline">Đẩy lên Cloud</span>
            </button>
            <button
              type="button"
              onClick={() => setShowPinModal(true)}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold flex items-center gap-1.5 transition"
            >
              <KeyRound className="w-3.5 h-3.5 text-amber-300" />
              <span className="hidden md:inline">Đổi PIN</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-xl bg-rose-700 hover:bg-rose-600 text-xs font-bold flex items-center gap-1.5 transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Thoát</span>
            </button>
          </div>
        </div>
      {/* THANH ĐIỀU HƯỚNG 06 PHÂN HỆ NGHIỆP VỤ (+ NHẬT KÝ RIÊNG CHO ADMIN) */}
        <div className="bg-blue-900/90 border-t border-blue-800">
          <div className="max-w-7xl mx-auto px-4 flex overflow-x-auto gap-1 py-1.5">
            {[
              { id: 'overview', label: '1. Tổng quan & Quy chế', icon: ShieldCheck },
              { id: 'quarter', label: '2. KPI Quý (BM 02 & BM 03)', icon: ClipboardCheck },
              { id: 'annual', label: '3. Xếp loại Năm (BM 01 & 07)', icon: Award },
              { id: 'dept', label: '4. Đánh giá 07 Tổ (TC-01..06)', icon: Building2 },
              { id: 'forms', label: '5. Xuất Biểu mẫu Word (.doc)', icon: Printer },
              { id: 'cloud', label: '6. Hồ sơ & Quản trị Cloud', icon: Cloud },
              ...(isAdmin ? [{ id: 'audit', label: '7. Nhật ký người dùng (Admin)', icon: History }] : []),
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap flex items-center gap-1.5 transition ${
                    active
                      ? 'bg-white text-blue-950 shadow'
                      : 'text-blue-100 hover:bg-blue-800/70'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* NỘI DUNG CHÍNH */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-5 space-y-5">
        {/* ================================================================== */}
        {/* PHÂN HỆ 1: TỔNG QUAN HỆ THỐNG & QUY CHẾ                            */}
        {/* ================================================================== */}
        {activeTab === 'overview' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-xs font-bold text-slate-500">Tổng nhân sự Trường</p>
                <p className="text-2xl font-extrabold text-blue-950 mt-1">{STAFF_DATA.length} CBGVNV</p>
                <p className="text-[11px] text-slate-500 mt-1">03 BGH • 73 GV • 08 Tổ Văn phòng</p>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-xs font-bold text-slate-500">Quy mô lớp & GVCN</p>
                <p className="text-2xl font-extrabold text-emerald-700 mt-1">{homeroomClassCount} Lớp</p>
                <p className="text-[11px] text-slate-500 mt-1">Khối 10, 11, 12 (mỗi khối 11 lớp)</p>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-xs font-bold text-slate-500">Danh mục Vị trí việc làm</p>
                <p className="text-2xl font-extrabold text-indigo-700 mt-1">{Object.keys(JOB_CATALOGS).length} Bộ VTVL</p>
                <p className="text-[11px] text-slate-500 mt-1">Chuẩn 70,00đ/quý trên 06 trục (T1–T6)</p>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-xs font-bold text-slate-500">Trần HTXSNV toàn Trường</p>
                <p className="text-2xl font-extrabold text-amber-700 mt-1">{data.schoolExcellent ? '25% ([N÷5])' : '20% ([N÷6])'}</p>
                <p className="text-[11px] text-slate-500 mt-1">Nhóm 1: {annualStaffAnalysis.groupStats[1].quota} • Nhóm 2: {annualStaffAnalysis.groupStats[2].quota} • Tổ: 01</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-extrabold text-blue-950 uppercase">
                  Phân công phụ trách 07 Tổ & Thẩm quyền phê duyệt (Quy chế 26/11/2026)
                </h2>
                <button
                  type="button"
                  onClick={() => handleExportForm('JOB_CATALOG')}
                  className="px-3 py-1.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Tải Bảng Danh mục 16 VTVL (Word .doc)</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200">
                  <p className="font-extrabold text-blue-950">Hiệu trưởng: Đào Văn Duẩn</p>
                  <p className="text-slate-700 mt-1">• Trực tiếp phụ trách: <strong>Tổ Vật lý - CN</strong>.</p>
                  <p className="text-slate-700">• Trực tiếp đánh giá: <strong>02 Phó Hiệu trưởng</strong> và <strong>07 Tổ trưởng</strong>.</p>
                  <p className="text-slate-700">• Phê duyệt cuối cùng toàn Trường (BM 01, 02, 03, 06, TC-05).</p>
                </div>
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                  <p className="font-extrabold text-emerald-950">Phó Hiệu trưởng: Nguyễn Văn Nam</p>
                  <p className="text-slate-700 mt-1">• Phụ trách & thẩm định 03 tổ: <strong>Tổ Toán - Tin</strong>, <strong>Tổ Hóa - Sinh</strong>, <strong>Tổ Sử - Địa - GDKT&PL - TD - QPAN</strong>.</p>
                  <p className="text-slate-700">• Sinh hoạt tại Tổ Hóa - Sinh (Tổ trưởng Hóa - Sinh không chấm điểm PHT).</p>
                </div>
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200">
                  <p className="font-extrabold text-amber-950">Phó Hiệu trưởng: Nguyễn Thị Nhàn</p>
                  <p className="text-slate-700 mt-1">• Phụ trách & thẩm định 03 tổ: <strong>Tổ Ngữ văn</strong>, <strong>Tổ Tiếng Anh</strong>, <strong>Tổ Văn phòng</strong>.</p>
                  <p className="text-slate-700">• Sinh hoạt tại Tổ Ngữ văn (Tổ trưởng Ngữ văn không chấm điểm PHT).</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* PHÂN HỆ 2: THEO DÕI & CHẤM ĐIỂM KPI QUÝ (BIỂU MẪU 02 & BIỂU MẪU 03)  */}
        {/* ================================================================== */}
        {activeTab === 'quarter' && (
          <div className="space-y-4">
            {/* Thanh chọn Tổ, Viên chức, Quý & Công cụ quản trị */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={selectedDeptId}
                    onChange={(e) => {
                      const deptVal = e.target.value;
                      setSelectedDeptId(deptVal);
                      const first = STAFF_DATA.find((s) => canViewStaff(s) && (deptVal === 'ALL' || s.dept === deptVal));
                      if (first) setSelectedStaffId(first.id);
                    }}
                    className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-slate-50"
                  >
                    {isLeaderOrAdmin && <option value="ALL">Tất cả 07 Tổ (84 CBGVNV)</option>}
                    {DEPARTMENTS.filter((d) => isLeaderOrAdmin || d.id === currentUser.dept).map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name} ({STAFF_DATA.filter((s) => s.dept === d.id).length})
                      </option>
                    ))}
                  </select>

                  <select
                    value={activeStaff.id}
                    onChange={(e) => setSelectedStaffId(Number(e.target.value))}
                    className="px-3 py-2 rounded-xl border border-blue-300 text-xs font-extrabold bg-blue-50 text-blue-950 min-w-[240px]"
                  >
                    {visibleStaffList.map((st) => (
                      <option key={st.id} value={st.id}>
                        {st.name} — {st.role} ({st.subject})
                      </option>
                    ))}
                  </select>

                  <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200">
                    {[1, 2, 3].map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => setSelectedQuarter(q)}
                        className={`px-3 py-1 rounded-lg text-xs font-extrabold transition ${
                          selectedQuarter === q ? 'bg-blue-900 text-white shadow' : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Quý {q === 1 ? 'I' : q === 2 ? 'II' : 'III'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {(isAdmin || isHeadmaster) && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setImportModalMode('PCCM');
                          setImportText('');
                        }}
                        className="px-2.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 text-xs font-bold flex items-center gap-1"
                      >
                        <FileSpreadsheet className="w-3.5 h-3.5" />
                        <span>1. Nhập PCCM (vnEdu)</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setImportModalMode('GVCN');
                          setImportText('');
                        }}
                        className="px-2.5 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 text-xs font-bold flex items-center gap-1"
                      >
                        <Users className="w-3.5 h-3.5" />
                        <span>2. Nhập DS GVCN</span>
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => handleExportForm('BM02')}
                    className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Xuất BM 02</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleExportForm('BM03')}
                    className="px-2.5 py-1.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Xuất BM 03</span>
                  </button>
                </div>
              </div>

              {/* Thông tin vị trí việc làm, bộ danh mục & điểm tổng hợp quý */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
                <div>
                  <span className="font-extrabold text-blue-950">{activeStaff.name}</span>
                  <span className="mx-1.5 text-slate-300">|</span>
                  <span className="font-semibold text-slate-700">{activeStaff.role}</span>
                  <span className="mx-1.5 text-slate-300">|</span>
                  <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-800 font-bold">
                    {JOB_CATALOGS[getCatalogKeyForStaff(activeStaff)]?.title}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span>
                    Điểm giao: <strong className="text-blue-950">{activeQuarterEval.assignedTotal.toFixed(2)}</strong>/70,00
                  </span>
                  <span>
                    Tự chấm: <strong className="text-indigo-700">{activeQuarterSelf.achievedTotal.toFixed(2)} đ</strong>
                  </span>
                  <span>
                    Người ĐG chấm: <strong className="text-emerald-700">{activeQuarterEval.achievedTotal.toFixed(2)} đ</strong> ({activeQuarterEval.qRank})
                  </span>
                </div>
              </div>

              {/* Thông báo phạm vi quyền trên hồ sơ đang xem */}
              <div className="flex flex-wrap items-center gap-3 text-[11px] px-3 py-2 rounded-xl bg-slate-50 border border-slate-200">
                <span className="flex items-center gap-1 font-semibold text-slate-700">
                  {canEditTaskAssignment(activeStaff) ? <Unlock className="w-3.5 h-3.5 text-emerald-600" /> : <Lock className="w-3.5 h-3.5 text-amber-600" />}
                  Giao việc (BM02): <strong>{canEditTaskAssignment(activeStaff) ? 'Được phép sửa' : 'Đã khóa (Chỉ đọc)'}</strong>
                </span>
                <span className="text-slate-300">|</span>
                <span className="flex items-center gap-1 font-semibold text-slate-700">
                  {canSelfScore(activeStaff, selectedQuarter) ? <Unlock className="w-3.5 h-3.5 text-emerald-600" /> : <Lock className="w-3.5 h-3.5 text-amber-600" />}
                  Tự chấm & Nộp minh chứng: <strong>{canSelfScore(activeStaff, selectedQuarter) ? 'Được phép nhập' : 'Chỉ đọc / Đã khóa'}</strong>
                </span>
                <span className="text-slate-300">|</span>
                <span className="flex items-center gap-1 font-semibold text-slate-700">
                  {canEvaluateStaff(activeStaff, selectedQuarter) ? <Unlock className="w-3.5 h-3.5 text-emerald-600" /> : <Lock className="w-3.5 h-3.5 text-rose-600" />}
                  Người đánh giá chấm:{' '}
                  <strong>
                    {canEvaluateStaff(activeStaff, selectedQuarter)
                      ? 'Được phép chấm'
                      : isVicePrincipalStaff(activeStaff)
                      ? 'Khóa (Chỉ Hiệu trưởng đánh giá Phó Hiệu trưởng)'
                      : isDeptHeadStaff(activeStaff)
                      ? `Khóa (Do ${DEPARTMENTS.find((d) => d.id === activeStaff.dept)?.phtInCharge} trực tiếp đánh giá)`
                      : isVicePrincipal && !assignedDeptsForBGH.includes(activeStaff.dept)
                      ? `Khóa (Tổ do ${DEPARTMENTS.find((d) => d.id === activeStaff.dept)?.phtInCharge} phụ trách)`
                      : 'Khóa (Cấp trên chấm)'}
                  </strong>
                </span>
              </div>

              {/* Thanh quy trình Phê duyệt 4 giai đoạn có lưu vết xác nhận điện tử */}
              {(() => {
                const qApp = activeRecord.approvals?.[selectedQuarter] || {};
                const deptMeta = DEPARTMENTS.find((d) => d.id === activeStaff.dept);
                const isDirectHTDept = activeStaff.dept === 'VAT_LY_CN' || isVicePrincipalStaff(activeStaff);
                const steps = [
                  {
                    key: 'selfSubmitted',
                    stepNo: 'Bước 1',
                    title: 'Viên chức tự chấm & nộp MC',
                    actorHint: activeStaff.name,
                    stamp: qApp.selfSubmitted,
                    canSign: canSelfScore(activeStaff, selectedQuarter),
                    canRevoke: canSelfScore(activeStaff, selectedQuarter) && !qApp.htApproved,
                  },
                  {
                    key: 'deptEvaluated',
                    stepNo: 'Bước 2',
                    title: 'Cấp trên trực tiếp chấm điểm',
                    actorHint: isVicePrincipalStaff(activeStaff)
                      ? 'Hiệu trưởng Đào Văn Duẩn'
                      : isDeptHeadStaff(activeStaff)
                      ? deptMeta?.phtInCharge || 'Phó Hiệu trưởng phụ trách'
                      : `Tổ trưởng ${deptMeta?.shortName}`,
                    stamp: qApp.deptEvaluated,
                    canSign: canEvaluateStaff(activeStaff, selectedQuarter),
                    canRevoke: (canEvaluateStaff(activeStaff, selectedQuarter) || isHeadmaster || isAdmin) && !qApp.htApproved,
                  },
                  {
                    key: 'phtVerified',
                    stepNo: 'Bước 3',
                    title: isDirectHTDept ? 'Lãnh đạo phụ trách thẩm định' : 'PHT phụ trách thẩm định',
                    actorHint: deptMeta?.phtInCharge || 'PHT phụ trách',
                    stamp: qApp.phtVerified,
                    canSign: canVerifyAsBGHInCharge(activeStaff.dept) && !qApp.htApproved,
                    canRevoke: canVerifyAsBGHInCharge(activeStaff.dept) && !qApp.htApproved,
                  },
                  {
                    key: 'htApproved',
                    stepNo: 'Bước 4',
                    title: 'Hiệu trưởng phê duyệt & khóa sổ',
                    actorHint: 'Hiệu trưởng Đào Văn Duẩn',
                    stamp: qApp.htApproved,
                    canSign: isHeadmaster || isAdmin,
                    canRevoke: isHeadmaster || isAdmin,
                  },
                ];
                return (
                  <div className="pt-2 border-t border-slate-100 space-y-1.5">
                    <p className="text-[11px] font-extrabold text-slate-700 uppercase">
                      Quy trình xác nhận & phê duyệt Quý {selectedQuarter === 1 ? 'I' : selectedQuarter === 2 ? 'II' : 'III'}:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                      {steps.map((st) => (
                        <div
                          key={st.key}
                          className={`p-2.5 rounded-xl border text-xs flex flex-col justify-between gap-2 ${
                            st.stamp ? 'bg-emerald-50/80 border-emerald-300' : 'bg-slate-50 border-slate-200'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-[10px] font-extrabold uppercase text-slate-500">{st.stepNo}</span>
                              {st.stamp ? (
                                <span className="text-[10px] font-extrabold text-emerald-700 flex items-center gap-0.5">
                                  <CheckCircle2 className="w-3 h-3" /> Đã xác nhận
                                </span>
                              ) : (
                                <span className="text-[10px] font-semibold text-amber-700">Chờ xác nhận</span>
                              )}
                            </div>
                            <p className="font-bold text-slate-900 text-[11px] mt-0.5">{st.title}</p>
                            {st.stamp ? (
                              <div className="mt-1 text-[10px] text-emerald-900 bg-white/80 px-2 py-1 rounded border border-emerald-200">
                                <div>
                                  <strong>{st.stamp.by}</strong> ({st.stamp.role})
                                </div>
                                <div className="text-slate-500">Lúc: {st.stamp.at}</div>
                              </div>
                            ) : (
                              <p className="text-[10px] text-slate-500 mt-1">Thẩm quyền: {st.actorHint}</p>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5">
                            {!st.stamp && st.canSign && (
                              <button
                                type="button"
                                onClick={() => handleQuarterApprovalStep(activeStaff.id, selectedQuarter, st.key, true)}
                                className="w-full py-1 px-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-[11px] font-bold transition"
                              >
                                ✓ Xác nhận duyệt
                              </button>
                            )}
                            {st.stamp && st.canRevoke && (
                              <button
                                type="button"
                                onClick={() => handleQuarterApprovalStep(activeStaff.id, selectedQuarter, st.key, false)}
                                className="w-full py-1 px-2 rounded-lg bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-bold transition"
                              >
                                Hủy xác nhận / Mở lại
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* BẢNG CHI TIẾT CÁC SẢN PHẨM, CÔNG VIỆC QUÝ (BM 02 & BM 03) */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-900 text-white text-[11px]">
                      <th className="p-2.5 text-center w-12">Trục / Mã</th>
                      <th className="p-2.5 text-left min-w-[260px]">Sản phẩm, công việc giao & Minh chứng</th>
                      <th className="p-2.5 text-center w-20">Điểm giao</th>
                      <th className="p-2.5 text-center bg-blue-900 min-w-[210px]">
                        Viên chức tự chấm
                        <br />
                        <span className="font-normal text-[10px] text-blue-200">(SL 20% / CL 65% / TĐ 15%)</span>
                      </th>
                      <th className="p-2.5 text-center bg-emerald-900 min-w-[210px]">
                        Người đánh giá chấm
                        <br />
                        <span className="font-normal text-[10px] text-emerald-200">(SL 20% / CL 65% / TĐ 15%)</span>
                      </th>
                      <th className="p-2.5 text-center w-28">KPI / Điểm đạt</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {activeTasks.map((task) => {
                      const canEditDef = canEditTaskAssignment(activeStaff);
                      const canSelf = canSelfScore(activeStaff, selectedQuarter);
                      const canEval = canEvaluateStaff(activeStaff, selectedQuarter);
                      const selfRes = calcTaskKPI(task, 'self');
                      const evalRes = calcTaskKPI(task, 'eval');

                      return (
                        <tr key={task.id} className="hover:bg-slate-50/80 align-top">
                          <td className="p-2.5 text-center">
                            <span className="inline-block px-1.5 py-0.5 rounded bg-slate-200 text-slate-800 font-extrabold text-[10px]">
                              {task.axis}
                            </span>
                            <div className="font-bold text-blue-950 mt-1">{task.code}</div>
                            {canEditDef && (
                              <button
                                type="button"
                                onClick={() => handleDeleteTask(activeStaff.id, selectedQuarter, task.id)}
                                className="mt-1 text-rose-500 hover:text-rose-700"
                                title="Xóa đầu việc này"
                              >
                                <Trash2 className="w-3.5 h-3.5 mx-auto" />
                              </button>
                            )}
                          </td>

                          <td className="p-2.5 space-y-1.5">
                            {canEditDef ? (
                              <textarea
                                rows={2}
                                value={task.name}
                                onChange={(e) => updateTaskField(activeStaff.id, selectedQuarter, task.id, 'name', e.target.value)}
                                className="w-full px-2 py-1 rounded-lg border border-slate-300 text-xs font-semibold text-slate-900"
                              />
                            ) : (
                              <p className="font-semibold text-slate-900 leading-snug">{task.name}</p>
                            )}

                            <p className="text-[11px] text-slate-500">
                              <strong>Gợi ý minh chứng:</strong> {task.evidenceHint}
                            </p>

                            {/* Danh sách tệp minh chứng (phân biệt Mẫu vs Đã nộp thật) */}
                            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                              {(task.evidenceFiles || []).map((f, fIdx) => (
                                <span
                                  key={fIdx}
                                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[11px] font-semibold ${
                                    f.isSample
                                      ? 'bg-amber-50 text-amber-900 border-amber-300'
                                      : 'bg-emerald-50 text-emerald-900 border-emerald-300'
                                  }`}
                                >
                                  <span className="text-[9px] uppercase font-extrabold">
                                    {f.isSample ? '[Mẫu]' : '[Thật]'}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => setEvidencePreviewModal({ task, file: f })}
                                    className="hover:underline max-w-[170px] truncate"
                                    title={f.name}
                                  >
                                    {f.name}
                                  </button>
                                  {canSelf && (
                                    <button
                                      type="button"
                                      onClick={() => handleRemoveEvidenceFile(activeStaff.id, selectedQuarter, task.id, fIdx)}
                                      className="text-slate-400 hover:text-rose-600 ml-0.5"
                                      title="Gỡ tệp"
                                    >
                                      <X className="w-3 h-3" />
                                    </button>
                                  )}
                                </span>
                              ))}

                              {canSelf && (
                                <button
                                  type="button"
                                  onClick={() => triggerEvidenceUpload(activeStaff.id, selectedQuarter, task.id)}
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-[11px] font-bold"
                                >
                                  <Upload className="w-3 h-3" />
                                  <span>Nộp minh chứng (≤2MB)</span>
                                </button>
                              )}
                            </div>
                          </td>

                          <td className="p-2.5 text-center">
                            {canEditDef ? (
                              <input
                                type="number"
                                step="0.5"
                                min="0"
                                max="70"
                                value={task.assigned}
                                onChange={(e) => updateTaskField(activeStaff.id, selectedQuarter, task.id, 'assigned', Number(e.target.value))}
                                className="w-16 px-1.5 py-1.5 rounded-lg border border-slate-300 text-center font-extrabold text-blue-950 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                              />
                            ) : (
                              <span className="font-extrabold text-blue-950 text-sm">
                                {Number(task.assigned).toFixed(2)}
                              </span>
                            )}
                          </td>

                          {/* Cột Viên chức tự chấm (Rộng 210px, ẩn mũi tên spinner để thấy trọn số 100) */}
                          <td className="p-2.5 bg-blue-50/40">
                            <div className="grid grid-cols-3 gap-1.5">
                              {[
                                { label: 'SL', field: 'selfSL' },
                                { label: 'CL', field: 'selfCL' },
                                { label: 'TĐ', field: 'selfTD' },
                              ].map((col) => (
                                <div key={col.field} className="text-center">
                                  <span className="block text-[10px] font-bold text-slate-500 mb-0.5">{col.label}</span>
                                  <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    disabled={!canSelf}
                                    value={task[col.field]}
                                    onChange={(e) =>
                                      updateTaskField(
                                        activeStaff.id,
                                        selectedQuarter,
                                        task.id,
                                        col.field,
                                        Math.min(100, Math.max(0, Number(e.target.value)))
                                      )
                                    }
                                    className="w-full min-w-[54px] px-1 py-1.5 rounded-lg border border-blue-200 bg-white text-center text-xs font-extrabold text-blue-950 disabled:bg-slate-100 disabled:text-slate-500 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                  />
                                </div>
                              ))}
                            </div>
                          </td>

                          {/* Cột Người đánh giá chấm (Rộng 210px, ẩn mũi tên spinner để thấy trọn số 100) */}
                          <td className="p-2.5 bg-emerald-50/40">
                            <div className="grid grid-cols-3 gap-1.5">
                              {[
                                { label: 'SL', field: 'evalSL' },
                                { label: 'CL', field: 'evalCL' },
                                { label: 'TĐ', field: 'evalTD' },
                              ].map((col) => (
                                <div key={col.field} className="text-center">
                                  <span className="block text-[10px] font-bold text-slate-500 mb-0.5">{col.label}</span>
                                  <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    disabled={!canEval}
                                    value={task[col.field]}
                                    onChange={(e) =>
                                      updateTaskField(
                                        activeStaff.id,
                                        selectedQuarter,
                                        task.id,
                                        col.field,
                                        Math.min(100, Math.max(0, Number(e.target.value)))
                                      )
                                    }
                                    className="w-full min-w-[54px] px-1 py-1.5 rounded-lg border border-emerald-200 bg-white text-center text-xs font-extrabold text-emerald-950 disabled:bg-slate-100 disabled:text-slate-500 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                  />
                                </div>
                              ))}
                            </div>
                          </td>

                          <td className="p-2.5 text-center">
                            <div className="text-[10px] text-indigo-700 font-semibold">
                              TC: {selfRes.kpi.toFixed(1)}% ({selfRes.achieved.toFixed(2)}đ)
                            </div>
                            <div className="text-xs font-extrabold text-emerald-800 mt-0.5">
                              ĐG: {evalRes.kpi.toFixed(1)}%
                            </div>
                            <div className="inline-block mt-0.5 px-2 py-0.5 rounded bg-emerald-100 text-emerald-950 font-extrabold text-xs">
                              {evalRes.achieved.toFixed(2)} đ
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {canEditTaskAssignment(activeStaff) && (
                <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => handleAddTask(activeStaff.id, selectedQuarter)}
                    className="px-3 py-1.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Thêm nhiệm vụ phát sinh trong quý</span>
                  </button>
                  <span className="text-xs font-bold text-slate-600">
                    Tổng điểm giao hiện tại: <strong className="text-blue-950">{activeQuarterEval.assignedTotal.toFixed(2)}</strong> / 70,00 điểm
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* PHÂN HỆ 3: TIÊU CHÍ CHUNG (BM 07) & XẾP LOẠI NĂM (BM 01 & BM 06)   */}
        {/* ================================================================== */}
        {activeTab === 'annual' && (
          <div className="space-y-4">
            {/* Phiếu Xếp loại chất lượng viên chức năm học (Biểu mẫu 01) */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-extrabold text-blue-950 uppercase">
                    Phiếu xếp loại chất lượng viên chức năm học 2026 - 2027 (Biểu mẫu 01 & Biểu mẫu 07)
                  </h2>
                  <p className="text-xs text-slate-600">
                    Đang xem hồ sơ: <strong>{activeStaff.name}</strong> ({activeStaff.role} — {DEPARTMENTS.find((d) => d.id === activeStaff.dept)?.name})
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleExportForm('BM07')}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Xuất BM 07</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleExportForm('BM01')}
                    className="px-3 py-1.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Xuất BM 01</span>
                  </button>
                </div>
              </div>

              {/* Thanh chọn người để xem ở Phân hệ 3 */}
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                <select
                  value={selectedDeptId}
                  onChange={(e) => {
                    const deptVal = e.target.value;
                    setSelectedDeptId(deptVal);
                    const first = STAFF_DATA.find((s) => canViewStaff(s) && (deptVal === 'ALL' || s.dept === deptVal));
                    if (first) setSelectedStaffId(first.id);
                  }}
                  className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold bg-slate-50"
                >
                  {isLeaderOrAdmin && <option value="ALL">Tất cả 07 Tổ (84 CBGVNV)</option>}
                  {DEPARTMENTS.filter((d) => isLeaderOrAdmin || d.id === currentUser.dept).map((d) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
                <select
                  value={activeStaff.id}
                  onChange={(e) => setSelectedStaffId(Number(e.target.value))}
                  className="px-3 py-1.5 rounded-xl border border-blue-300 text-xs font-extrabold bg-blue-50 text-blue-950 min-w-[240px]"
                >
                  {visibleStaffList.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.name} — {st.role}
                    </option>
                  ))}
                </select>
                <div className="ml-auto flex flex-wrap items-center gap-3 text-xs">
                  <span>Điểm A: <strong className="text-indigo-700">{activeStaffAnnual.aEval.toFixed(2)}</strong>/30</span>
                  <span>B năm: <strong className="text-blue-800">{activeStaffAnnual.bYear.toFixed(2)}</strong>/70</span>
                  <span>Tổng năm: <strong className="text-emerald-700 text-sm">{activeStaffAnnual.totalYear.toFixed(2)}</strong>/100</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-extrabold">
                    {activeStaffAnnual.finalRank}
                  </span>
                </div>
              </div>

              {/* Quy trình xác nhận xếp loại cuối năm */}
              {(() => {
                const annApp = activeRecord.annualApproval || {};
                const deptMeta = DEPARTMENTS.find((d) => d.id === activeStaff.dept);
                const annSteps = [
                  {
                    key: 'selfSubmitted',
                    title: '1. Viên chức tự xếp loại',
                    stamp: annApp.selfSubmitted,
                    canSign: canSelfScore(activeStaff),
                    canRevoke: canSelfScore(activeStaff) && !annApp.htApproved,
                  },
                  {
                    key: 'deptEvaluated',
                    title: '2. Cấp trên đánh giá & họp tổ',
                    stamp: annApp.deptEvaluated,
                    canSign: canEvaluateStaff(activeStaff),
                    canRevoke: (canEvaluateStaff(activeStaff) || isHeadmaster || isAdmin) && !annApp.htApproved,
                  },
                  {
                    key: 'phtVerified',
                    title: `3. ${deptMeta?.phtInCharge || 'PHT'} thẩm định`,
                    stamp: annApp.phtVerified,
                    canSign: canVerifyAsBGHInCharge(activeStaff.dept) && !annApp.htApproved,
                    canRevoke: canVerifyAsBGHInCharge(activeStaff.dept) && !annApp.htApproved,
                  },
                  {
                    key: 'htApproved',
                    title: '4. Hiệu trưởng quyết định xếp loại',
                    stamp: annApp.htApproved,
                    canSign: isHeadmaster || isAdmin,
                    canRevoke: isHeadmaster || isAdmin,
                  },
                ];
                return (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-2 border-t border-slate-100">
                    {annSteps.map((st) => (
                      <div key={st.key} className={`p-2.5 rounded-xl border text-xs ${st.stamp ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50 border-slate-200'}`}>
                        <p className="font-bold text-slate-900">{st.title}</p>
                        {st.stamp ? (
                          <p className="text-[10px] text-emerald-800 mt-1">✓ <strong>{st.stamp.by}</strong> ({st.stamp.at})</p>
                        ) : (
                          <p className="text-[10px] text-slate-500 mt-1">Chờ xác nhận</p>
                        )}
                        <div className="mt-1.5">
                          {!st.stamp && st.canSign && (
                            <button
                              type="button"
                              onClick={() => handleAnnualApprovalStep(activeStaff.id, st.key, true)}
                              className="w-full py-1 px-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-[11px] font-bold"
                            >
                              ✓ Xác nhận
                            </button>
                          )}
                          {st.stamp && st.canRevoke && (
                            <button
                              type="button"
                              onClick={() => handleAnnualApprovalStep(activeStaff.id, st.key, false)}
                              className="w-full py-1 px-2 rounded-lg bg-white text-rose-700 border border-rose-200 text-[10px] font-bold"
                            >
                              Hủy xác nhận
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })()}

              {/* Nhận xét & Quyết định xếp loại cuối năm (BM 01) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-100 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Ưu điểm nổi bật (Mục 4 – BM 01)</label>
                  <textarea
                    rows={2}
                    disabled={!canSelfScore(activeStaff) && !canEvaluateStaff(activeStaff)}
                    value={activeRecord.bm01?.strengths || ''}
                    onChange={(e) => updateBm01(activeStaff.id, 'strengths', e.target.value)}
                    className="w-full p-2 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Hạn chế, khuyết điểm (Mục 5 – BM 01)</label>
                  <textarea
                    rows={2}
                    disabled={!canSelfScore(activeStaff) && !canEvaluateStaff(activeStaff)}
                    value={activeRecord.bm01?.weaknesses || ''}
                    onChange={(e) => updateBm01(activeStaff.id, 'weaknesses', e.target.value)}
                    className="w-full p-2 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Ý kiến nhận xét của cấp có thẩm quyền (Mục 7 – BM 01)</label>
                  <input
                    type="text"
                    disabled={!canEvaluateStaff(activeStaff)}
                    value={activeRecord.bm01?.leadershipComment || ''}
                    onChange={(e) => updateBm01(activeStaff.id, 'leadershipComment', e.target.value)}
                    className="w-full p-2 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Hiệu trưởng quyết định xếp loại cuối năm (Mục 6 – BM 01)</label>
                  <select
                    disabled={!isHeadmaster && !isAdmin}
                    value={activeRecord.bm01?.finalRank || ''}
                    onChange={(e) => updateBm01(activeStaff.id, 'finalRank', e.target.value)}
                    className="w-full p-2 rounded-xl border border-emerald-300 bg-emerald-50 font-extrabold text-emerald-950"
                  >
                    <option value="">Tự động theo Quy chế ({activeStaffAnnual.autoRank})</option>
                    <option value="Hoàn thành xuất sắc nhiệm vụ">Hoàn thành xuất sắc nhiệm vụ</option>
                    <option value="Hoàn thành tốt nhiệm vụ">Hoàn thành tốt nhiệm vụ</option>
                    <option value="Hoàn thành nhiệm vụ">Hoàn thành nhiệm vụ</option>
                    <option value="Không hoàn thành nhiệm vụ">Không hoàn thành nhiệm vụ</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Bảng chấm chi tiết Tiêu chí chung A / 30 điểm (Biểu mẫu 07) */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-3.5 bg-slate-900 text-white flex items-center justify-between">
                <h3 className="text-xs font-extrabold uppercase">Bảng chấm chi tiết Tiêu chí chung — Biểu mẫu 07 (30,00 điểm)</h3>
                <span className="text-xs font-bold text-amber-300">
                  Tự chấm: {activeStaffAnnual.aSelf.toFixed(2)}đ | Người ĐG: {activeStaffAnnual.aEval.toFixed(2)}đ
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-slate-700 border-b border-slate-200">
                      <th className="p-2 text-center w-14">Mã</th>
                      <th className="p-2 text-left">Nội dung tiêu chí chung (Phụ lục 2 Quy chế)</th>
                      <th className="p-2 text-center w-20">Tối đa</th>
                      <th className="p-2 text-center w-32">Tự chấm</th>
                      <th className="p-2 text-center w-32">Người ĐG chấm</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {CRITERIA_A_ITEMS.map((c) => {
                      const entry = activeRecord.criteriaA?.[c.key] || {};
                      const canSelf = canSelfScore(activeStaff);
                      const canEval = canEvaluateStaff(activeStaff);
                      return (
                        <tr key={c.key} className="hover:bg-slate-50">
                          <td className="p-2 text-center font-extrabold text-blue-950">{c.key}</td>
                          <td className="p-2 text-slate-800">{c.label}</td>
                          <td className="p-2 text-center font-bold">{c.max.toFixed(2)}</td>
                          <td className="p-2 text-center">
                            {c.isInnovation ? (
                              <input
                                type="number"
                                step="0.5"
                                min="0"
                                max="4"
                                disabled={!canSelf}
                                value={entry.selfPts ?? 0}
                                onChange={(e) => updateCriteriaA(activeStaff.id, c.key, 'selfPts', Math.min(4, Math.max(0, Number(e.target.value))))}
                                className="w-20 px-2 py-1 rounded border border-blue-200 text-center font-bold"
                              />
                            ) : (
                              <select
                                disabled={!canSelf}
                                value={entry.selfLevel || 'Tốt'}
                                onChange={(e) => updateCriteriaA(activeStaff.id, c.key, 'selfLevel', e.target.value)}
                                className="px-2 py-1 rounded border border-blue-200 font-bold bg-white"
                              >
                                <option value="Tốt">Tốt (100%)</option>
                                <option value="Khá">Khá (75%)</option>
                                <option value="Đạt">Đạt (50%)</option>
                                <option value="Chưa đạt">Chưa đạt (0%)</option>
                              </select>
                            )}
                          </td>
                          <td className="p-2 text-center">
                            {c.isInnovation ? (
                              <input
                                type="number"
                                step="0.5"
                                min="0"
                                max="4"
                                disabled={!canEval}
                                value={entry.evalPts ?? 0}
                                onChange={(e) => updateCriteriaA(activeStaff.id, c.key, 'evalPts', Math.min(4, Math.max(0, Number(e.target.value))))}
                                className="w-20 px-2 py-1 rounded border border-emerald-200 text-center font-bold"
                              />
                            ) : (
                              <select
                                disabled={!canEval}
                                value={entry.evalLevel || 'Tốt'}
                                onChange={(e) => updateCriteriaA(activeStaff.id, c.key, 'evalLevel', e.target.value)}
                                className="px-2 py-1 rounded border border-emerald-200 font-bold bg-white"
                              >
                                <option value="Tốt">Tốt (100%)</option>
                                <option value="Khá">Khá (75%)</option>
                                <option value="Đạt">Đạt (50%)</option>
                                <option value="Chưa đạt">Chưa đạt (0%)</option>
                              </select>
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
        )}

        {/* ================================================================== */}
        {/* PHÂN HỆ 4: ĐÁNH GIÁ, XẾP LOẠI 07 TỔ (PHỤ LỤC 5 - TC-01..TC-06)     */}
        {/* ================================================================== */}
        {activeTab === 'dept' && (
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {DEPARTMENTS.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setActiveDeptEvalId(d.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${
                        activeDeptEvalId === d.id
                          ? 'bg-blue-900 text-white shadow'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {d.shortName}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => handleExportForm('TC05')}
                  className="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Xuất Mẫu TC-05 (07 Tổ)</span>
                </button>
              </div>

              {(() => {
                const dMeta = DEPARTMENTS.find((d) => d.id === activeDeptEvalId) || DEPARTMENTS[0];
                const dRec = data.departments[dMeta.id];
                const dSum = deptSummaries[dMeta.id];
                const dApp = dRec?.deptApproval || {};
                const canEditThisDept = canEditDept(dMeta.id);

                return (
                  <div className="space-y-3 pt-2 border-t border-slate-100">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div>
                        <span className="font-extrabold text-blue-950 text-sm">{dMeta.name}</span>
                        <span className="ml-2 px-2 py-0.5 rounded bg-blue-50 text-blue-800 font-bold">
                          Lãnh đạo phụ trách: {dMeta.phtInCharge}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span>Điểm A: <strong>{dSum.aEval.toFixed(2)}</strong>/30</span>
                        <span>Điểm B: <strong>{dSum.bEval.toFixed(2)}</strong>/70</span>
                        <span>Tổng: <strong className="text-emerald-700 text-sm">{dSum.totalEval.toFixed(2)}</strong>/100</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-extrabold">
                          {dSum.effectiveRank}
                        </span>
                      </div>
                    </div>

                    {/* Phê duyệt 3 bước đối với Tổ */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs">
                      {[
                        {
                          key: 'deptSubmitted',
                          title: '1. Tổ trưởng nộp tự đánh giá (TC-02, TC-06)',
                          stamp: dApp.deptSubmitted,
                          canSign: canEditThisDept,
                          canRevoke: canEditThisDept && !dApp.htApproved,
                        },
                        {
                          key: 'phtVerified',
                          title: `2. ${dMeta.phtInCharge} thẩm định`,
                          stamp: dApp.phtVerified,
                          canSign: canVerifyAsBGHInCharge(dMeta.id) && !dApp.htApproved,
                          canRevoke: canVerifyAsBGHInCharge(dMeta.id) && !dApp.htApproved,
                        },
                        {
                          key: 'htApproved',
                          title: '3. Hiệu trưởng công nhận xếp loại Tổ',
                          stamp: dApp.htApproved,
                          canSign: isHeadmaster || isAdmin,
                          canRevoke: isHeadmaster || isAdmin,
                        },
                      ].map((st) => (
                        <div key={st.key} className={`p-2.5 rounded-xl border ${st.stamp ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50 border-slate-200'}`}>
                          <p className="font-bold text-slate-900">{st.title}</p>
                          {st.stamp ? (
                            <p className="text-[10px] text-emerald-800 mt-1">✓ <strong>{st.stamp.by}</strong> ({st.stamp.at})</p>
                          ) : (
                            <p className="text-[10px] text-slate-500 mt-1">Chờ xác nhận</p>
                          )}
                          <div className="mt-1.5">
                            {!st.stamp && st.canSign && (
                              <button
                                type="button"
                                onClick={() => handleDeptApprovalStep(dMeta.id, st.key, true)}
                                className="w-full py-1 px-2 rounded-lg bg-emerald-700 text-white text-[11px] font-bold"
                              >
                                ✓ Xác nhận
                              </button>
                            )}
                            {st.stamp && st.canRevoke && (
                              <button
                                type="button"
                                onClick={() => handleDeptApprovalStep(dMeta.id, st.key, false)}
                                className="w-full py-1 px-2 rounded-lg bg-white text-rose-700 border border-rose-200 text-[10px] font-bold"
                              >
                                Hủy xác nhận
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Bảng chấm tiêu chí A (30đ) của Tổ */}
                    <div className="overflow-x-auto border border-slate-200 rounded-xl">
                      <table className="w-full text-xs border-collapse">
                        <thead>
                          <tr className="bg-slate-900 text-white">
                            <th className="p-2 w-16">Mã</th>
                            <th className="p-2 text-left">Tiêu chí chung của Tổ (Phụ lục 1 — Mẫu TC-06)</th>
                            <th className="p-2 w-20">Tối đa</th>
                            <th className="p-2 w-28">Tổ tự chấm (0-4)</th>
                            <th className="p-2 w-28">Thẩm định (0-4)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {DEPT_CRITERIA_A.map((crit) => {
                            const sc = dRec.aScores?.[crit.code] || { selfLevel: 4, evalLevel: 4 };
                            return (
                              <tr key={crit.code} className="hover:bg-slate-50">
                                <td className="p-2 text-center font-bold text-blue-950">{crit.code}</td>
                                <td className="p-2">{crit.name}</td>
                                <td className="p-2 text-center font-bold">{crit.max}</td>
                                <td className="p-2 text-center">
                                  <select
                                    disabled={!canEditThisDept}
                                    value={sc.selfLevel}
                                    onChange={(e) =>
                                      updateDeptEv(
                                        dMeta.id,
                                        (cur) => ({
                                          ...cur,
                                          aScores: {
                                            ...cur.aScores,
                                            [crit.code]: { ...sc, selfLevel: Number(e.target.value) },
                                          },
                                        }),
                                        `Tự chấm Tổ ${crit.code}`
                                      )
                                    }
                                    className="px-2 py-1 rounded border border-slate-300 font-bold"
                                  >
                                    {[4, 3, 2, 1, 0].map((v) => (
                                      <option key={v} value={v}>Mức {v}</option>
                                    ))}
                                  </select>
                                </td>
                                <td className="p-2 text-center">
                                  <select
                                    disabled={!canVerifyAsBGHInCharge(dMeta.id)}
                                    value={sc.evalLevel}
                                    onChange={(e) =>
                                      updateDeptEv(
                                        dMeta.id,
                                        (cur) => ({
                                          ...cur,
                                          aScores: {
                                            ...cur.aScores,
                                            [crit.code]: { ...sc, evalLevel: Number(e.target.value) },
                                          },
                                        }),
                                        `Thẩm định Tổ ${crit.code}`
                                      )
                                    }
                                    className="px-2 py-1 rounded border border-emerald-300 font-bold"
                                  >
                                    {[4, 3, 2, 1, 0].map((v) => (
                                      <option key={v} value={v}>Mức {v}</option>
                                    ))}
                                  </select>
                                </td>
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
          </div>
        )}

        {/* ================================================================== */}
        {/* PHÂN HỆ 5: XUẤT BIỂU MẪU WORD (.DOC) CHÍNH THỨC                    */}
        {/* ================================================================== */}
        {activeTab === 'forms' && (
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-sm font-extrabold text-blue-950 uppercase">
              Trung tâm Xuất Biểu mẫu Hành chính chuẩn Word (.doc — Times New Roman A4)
            </h2>
            <p className="text-xs text-slate-600">
              Hệ thống tự động điền thông tin của viên chức đang chọn (<strong>{activeStaff.name}</strong> — Quý {selectedQuarter === 1 ? 'I' : selectedQuarter === 2 ? 'II' : 'III'}) và tổng hợp toàn Trường.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {[
                { code: 'BM02', title: 'Biểu mẫu 02 (A4 ngang)', desc: `Phiếu giao nhiệm vụ Quý ${selectedQuarter} của ${activeStaff.name}` },
                { code: 'BM03', title: 'Biểu mẫu 03 (A4 ngang)', desc: `Bảng theo dõi và tính điểm Quý ${selectedQuarter} của ${activeStaff.name}` },
                { code: 'BM07', title: 'Biểu mẫu 07 (A4 dọc)', desc: `Bảng chấm chi tiết tiêu chí chung (30đ) của ${activeStaff.name}` },
                { code: 'BM01', title: 'Biểu mẫu 01 (A4 dọc)', desc: `Phiếu xếp loại chất lượng viên chức năm học của ${activeStaff.name}` },
                { code: 'BM04', title: 'Biểu mẫu 04 (A4 ngang)', desc: 'Bảng theo dõi điểm các kỳ & tổng hợp điểm năm theo Tổ' },
                { code: 'BM06', title: 'Biểu mẫu 06 (A4 ngang)', desc: 'Bảng tổng hợp kết quả xếp loại toàn Trường (theo Nhóm 1–4)' },
                { code: 'TC05', title: 'Mẫu TC-05 (A4 ngang)', desc: 'Bảng tổng hợp kết quả đánh giá, công nhận xếp loại 07 Tổ' },
                { code: 'JOB_CATALOG', title: 'Danh mục 16 VTVL', desc: 'Toàn bộ Bảng danh mục sản phẩm, công việc 16 vị trí việc làm' },
              ].map((item) => (
                <div key={item.code} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between gap-2">
                  <div>
                    <p className="font-extrabold text-blue-950">{item.title}</p>
                    <p className="text-slate-600 mt-1">{item.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleExportForm(item.code)}
                    className="w-full py-2 px-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Tải tệp Word</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* PHÂN HỆ 6: DANH BẠ HỒ SƠ & QUẢN TRỊ CLOUD                          */}
        {/* ================================================================== */}
        {activeTab === 'cloud' && (
          <div className="space-y-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <h2 className="text-sm font-extrabold text-blue-950 uppercase flex items-center gap-2">
                <Cloud className="w-4 h-4 text-blue-700" />
                Đồng bộ Cơ sở dữ liệu Tập trung (Google Sheets Apps Script)
              </h2>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  readOnly={!isAdmin}
                  value={cloudUrl}
                  onChange={(e) => setCloudUrl(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono bg-slate-50"
                />
                <button
                  type="button"
                  onClick={handlePullFromCloud}
                  disabled={isSyncing}
                  className="px-4 py-2 rounded-xl bg-blue-800 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <CloudDownload className="w-4 h-4" />
                  <span>Tải từ Cloud</span>
                </button>
                <button
                  type="button"
                  onClick={handlePushToCloud}
                  disabled={isSyncing}
                  className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <CloudUpload className="w-4 h-4" />
                  <span>Đẩy 84 hồ sơ lên Cloud</span>
                </button>
              </div>
              <p className="text-xs text-slate-600">
                Trạng thái kết nối: <strong className="text-emerald-700">{cloudStatus}</strong>
              </p>

              {/* Khu vực công cụ đặc quyền của Quản trị hệ thống (Admin) */}
              {isAdmin && (
                <div className="pt-3 border-t border-slate-200 space-y-2">
                  <p className="text-xs font-extrabold text-rose-800 uppercase">Công cụ Quản trị Hệ thống (Chỉ dành cho Admin)</p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDialog({
                          title: 'Đặt lại toàn bộ điểm về 0%?',
                          message: 'Thao tác này sẽ đưa toàn bộ điểm tự chấm và điểm người đánh giá của 84 CBGVNV về 0% để mở kỳ chấm mới.',
                          onConfirm: () => {
                            setData((prev) => {
                              const nextRecords = { ...prev.staffRecords };
                              Object.keys(nextRecords).forEach((id) => {
                                const rec = nextRecords[id];
                                const qObj = {};
                                [1, 2, 3].forEach((q) => {
                                  qObj[q] = (rec.quarters[q] || []).map((t) => ({
                                    ...t,
                                    selfSL: 0,
                                    selfCL: 0,
                                    selfTD: 0,
                                    evalSL: 0,
                                    evalCL: 0,
                                    evalTD: 0,
                                  }));
                                });
                                nextRecords[id] = { ...rec, quarters: qObj };
                              });
                              const logEntry = createAuditEntry(currentUser, 'Quản trị hệ thống', 'Đặt lại toàn bộ điểm về 0%', 'Toàn Trường (84 CBGVNV)', 'Admin reset toàn bộ điểm KPI quý về 0%');
                              return { ...prev, staffRecords: nextRecords, auditLogs: [logEntry, ...(prev.auditLogs || [])] };
                            });
                            setConfirmDialog(null);
                            showToast('Đã đặt lại toàn bộ điểm của 84 CBGVNV về 0%!');
                          },
                        })
                      }
                      className="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 text-xs font-bold"
                    >
                      Đặt lại toàn bộ điểm về 0%
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDialog({
                          title: 'Xóa toàn bộ minh chứng gợi ý mẫu?',
                          message: 'Xóa sạch các tệp minh chứng mẫu ban đầu để viên chức bắt đầu nộp minh chứng thực tế của kỳ đánh giá.',
                          onConfirm: () => {
                            setData((prev) => {
                              const nextRecords = { ...prev.staffRecords };
                              Object.keys(nextRecords).forEach((id) => {
                                const rec = nextRecords[id];
                                const qObj = {};
                                [1, 2, 3].forEach((q) => {
                                  qObj[q] = (rec.quarters[q] || []).map((t) => ({
                                    ...t,
                                    evidenceFiles: (t.evidenceFiles || []).filter((f) => !f.isSample),
                                  }));
                                });
                                nextRecords[id] = { ...rec, quarters: qObj };
                              });
                              const logEntry = createAuditEntry(currentUser, 'Quản trị hệ thống', 'Xóa toàn bộ minh chứng mẫu', 'Toàn Trường (84 CBGVNV)', 'Admin xóa sạch tệp minh chứng mẫu');
                              return { ...prev, staffRecords: nextRecords, auditLogs: [logEntry, ...(prev.auditLogs || [])] };
                            });
                            setConfirmDialog(null);
                            showToast('Đã xóa sạch các tệp minh chứng mẫu!');
                          },
                        })
                      }
                      className="px-3 py-1.5 rounded-xl bg-blue-100 hover:bg-blue-200 text-blue-900 border border-blue-300 text-xs font-bold"
                    >
                      Xóa toàn bộ minh chứng mẫu
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDialog({
                          title: 'Khôi phục dữ liệu gốc 16 danh mục VTVL?',
                          message: 'Khôi phục toàn bộ 84 CBGVNV về dữ liệu cấu hình gốc (điểm 0%, đầy đủ 16 bộ danh mục vị trí việc làm và phân công chuyên môn).',
                          onConfirm: () => {
                            const fresh = buildInitialState();
                            fresh.auditLogs = [
                              createAuditEntry(currentUser, 'Quản trị hệ thống', 'Khôi phục dữ liệu gốc', 'Toàn hệ thống', 'Khôi phục lại cấu hình chuẩn 84 CBGVNV & 16 danh mục VTVL'),
                              ...(data.auditLogs || []),
                            ];
                            setData(fresh);
                            setConfirmDialog(null);
                            showToast('Đã khôi phục dữ liệu gốc thành công!');
                          },
                        })
                      }
                      className="px-3 py-1.5 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-900 border border-rose-300 text-xs font-bold flex items-center gap-1"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Khôi phục dữ liệu gốc 16 danh mục</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Danh bạ tra cứu nhanh 84 CBGVNV */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-extrabold text-blue-950 uppercase">Danh sách CBGVNV trong phạm vi quản lý ({visibleStaffList.length})</h3>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Tìm họ tên, môn, chức vụ..."
                      className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <select
                    value={partyFilter}
                    onChange={(e) => setPartyFilter(e.target.value)}
                    className="px-2.5 py-1.5 rounded-xl border border-slate-300 text-xs font-semibold"
                  >
                    <option value="ALL">Tất cả CBGVNV</option>
                    <option value="PARTY">Đảng viên</option>
                    <option value="NON_PARTY">Quần chúng</option>
                  </select>
                </div>
              </div>
              <div className="overflow-x-auto max-h-[420px]">
                <table className="w-full text-xs border-collapse">
                  <thead className="sticky top-0 bg-slate-900 text-white">
                    <tr>
                      <th className="p-2 text-center w-10">TT</th>
                      <th className="p-2 text-left">Họ và tên</th>
                      <th className="p-2 text-left">Tổ công tác</th>
                      <th className="p-2 text-left">Chức vụ / Môn</th>
                      <th className="p-2 text-center">QI</th>
                      <th className="p-2 text-center">QII</th>
                      <th className="p-2 text-center">QIII</th>
                      <th className="p-2 text-center">Điểm năm</th>
                      <th className="p-2 text-center">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {visibleStaffList.map((st, idx) => {
                      const a = annualStaffAnalysis.byId[st.id];
                      return (
                        <tr key={st.id} className="hover:bg-slate-50">
                          <td className="p-2 text-center">{idx + 1}</td>
                          <td className="p-2 font-bold text-blue-950">{st.name}</td>
                          <td className="p-2">{DEPARTMENTS.find((d) => d.id === st.dept)?.shortName}</td>
                          <td className="p-2">{st.role} ({st.subject})</td>
                          <td className="p-2 text-center">{a.q1Pts.toFixed(2)}</td>
                          <td className="p-2 text-center">{a.q2Pts.toFixed(2)}</td>
                          <td className="p-2 text-center">{a.q3Pts.toFixed(2)}</td>
                          <td className="p-2 text-center font-extrabold text-emerald-700">{a.totalYear.toFixed(2)}</td>
                          <td className="p-2 text-center">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedStaffId(st.id);
                                setActiveTab('quarter');
                              }}
                              className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 font-bold"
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

        {/* ================================================================== */}
        {/* PHÂN HỆ 7 (RIÊNG CHO ADMIN): NHẬT KÝ NGƯỜI DÙNG CHI TIẾT TỪNG GIÂY */}
        {/* ================================================================== */}
        {/* PHÂN HỆ 4: ĐÁNH GIÁ, XẾP LOẠI 07 TỔ (MẪU TC-01..TC-06)             */}
        {/* ================================================================== */}
        {activeTab === 'dept' && (() => {
          const deptMeta = DEPARTMENTS.find((d) => d.id === activeDeptEvalId) || DEPARTMENTS[0];
          const dRec = data.departments[deptMeta.id];
          const dSum = deptSummaries[deptMeta.id];
          const canEditThisDept = canEditDept(deptMeta.id);
          const baseTasks = deptMeta.id === 'VAN_PHONG' ? VP_DEPT_TASKS : CM_DEPT_TASKS;
          const dApp = dRec?.deptApproval || {};

          return (
            <div className="space-y-4">
              {/* Thanh chọn Tổ đánh giá & Xuất TC-05 */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={activeDeptEvalId}
                      onChange={(e) => setActiveDeptEvalId(e.target.value)}
                      className="px-3 py-2 rounded-xl border border-blue-300 bg-blue-50 text-blue-950 text-xs font-extrabold"
                    >
                      {DEPARTMENTS.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name} — Phụ trách: {d.phtInCharge}
                        </option>
                      ))}
                    </select>
                    <span className="text-xs px-2.5 py-1 rounded-xl bg-slate-100 font-bold text-slate-700">
                      {canEditThisDept ? '🔓 Có quyền nhập/thẩm định' : '🔒 Chỉ xem'}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleExportForm('BM04')}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Xuất BM 04 Tổ</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleExportForm('TC05')}
                      className="px-3 py-1.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Xuất TC-05 (07 Tổ)</span>
                    </button>
                  </div>
                </div>

                {/* Tổng hợp điểm & Quy trình phê duyệt đánh giá Tổ (3 bước) */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                    <span className="block text-[10px] text-slate-500 font-bold">Tiêu chí chung (A)</span>
                    <strong className="text-sm text-slate-900">{dSum.aEval.toFixed(2)} / 30</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                    <span className="block text-[10px] text-slate-500 font-bold">Nhiệm vụ Tổ (B)</span>
                    <strong className="text-sm text-slate-900">{dSum.bEval.toFixed(2)} / 70</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-center">
                    <span className="block text-[10px] text-blue-700 font-bold">TỔNG ĐIỂM TỔ</span>
                    <strong className="text-base text-blue-950">{dSum.totalEval.toFixed(2)} / 100</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-200 text-center">
                    <span className="block text-[10px] text-indigo-700 font-bold">Đúng hạn / Vượt mức</span>
                    <strong className="text-xs text-indigo-950">{dSum.onTimePct}% / {dSum.exceededPct}%</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-300 text-center col-span-2 sm:col-span-1">
                    <span className="block text-[10px] text-emerald-700 font-bold">Xếp loại công nhận</span>
                    <strong className="text-xs text-emerald-900">{dSum.effectiveRank}</strong>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-1">
                  {[
                    {
                      key: 'deptSubmitted',
                      title: '1. Tổ trưởng tự đánh giá & nộp hồ sơ',
                      hint: `Tổ trưởng ${deptMeta.shortName}`,
                      stamp: dApp.deptSubmitted,
                      canSign: canEditThisDept && !dApp.htApproved,
                      canRevoke: canEditThisDept && !dApp.htApproved,
                    },
                    {
                      key: 'phtVerified',
                      title: '2. Lãnh đạo phụ trách thẩm định',
                      hint: deptMeta.phtInCharge,
                      stamp: dApp.phtVerified,
                      canSign: canVerifyAsBGHInCharge(deptMeta.id) && !dApp.htApproved,
                      canRevoke: canVerifyAsBGHInCharge(deptMeta.id) && !dApp.htApproved,
                    },
                    {
                      key: 'htApproved',
                      title: '3. Hiệu trưởng quyết định công nhận',
                      hint: 'Hiệu trưởng Đào Văn Duẩn',
                      stamp: dApp.htApproved,
                      canSign: isHeadmaster || isAdmin,
                      canRevoke: isHeadmaster || isAdmin,
                    },
                  ].map((st) => (
                    <div
                      key={st.key}
                      className={`p-2.5 rounded-xl border text-xs flex flex-col justify-between gap-1.5 ${
                        st.stamp ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div>
                        <p className="font-bold text-slate-900 text-[11px]">{st.title}</p>
                        {st.stamp ? (
                          <p className="text-[10px] text-emerald-800 mt-0.5">
                            ✓ <strong>{st.stamp.by}</strong> ({st.stamp.at})
                          </p>
                        ) : (
                          <p className="text-[10px] text-slate-500 mt-0.5">Thẩm quyền: {st.hint}</p>
                        )}
                      </div>
                      {!st.stamp && st.canSign && (
                        <button
                          type="button"
                          onClick={() => handleDeptApprovalStep(deptMeta.id, st.key, true)}
                          className="py-1 px-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-[11px] font-bold"
                        >
                          ✓ Xác nhận duyệt
                        </button>
                      )}
                      {st.stamp && st.canRevoke && (
                        <button
                          type="button"
                          onClick={() => handleDeptApprovalStep(deptMeta.id, st.key, false)}
                          className="py-1 px-2 rounded-lg bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-bold"
                        >
                          Hủy xác nhận
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Bảng chấm Tiêu chí chung của Tổ (A - 30 điểm) & Nhiệm vụ B1.1 */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="p-3 bg-slate-900 text-white text-xs font-extrabold uppercase">
                    Phần A: Tiêu chí chung của Tổ (Mẫu TC-06 — 30,00 điểm)
                  </div>
                  <div className="overflow-x-auto max-h-[420px]">
                    <table className="w-full text-xs border-collapse">
                      <thead className="sticky top-0 bg-slate-100">
                        <tr>
                          <th className="p-2 text-center w-14">Mã</th>
                          <th className="p-2 text-left">Tiêu chí</th>
                          <th className="p-2 text-center w-24">Tự chấm</th>
                          <th className="p-2 text-center w-24">Thẩm định</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {DEPT_CRITERIA_A.map((c) => {
                          const sc = dRec.aScores?.[c.code] || { selfLevel: 4, evalLevel: 4 };
                          return (
                            <tr key={c.code}>
                              <td className="p-2 text-center font-bold text-blue-950">{c.code}</td>
                              <td className="p-2 text-slate-800">{c.name}</td>
                              <td className="p-2 text-center">
                                <select
                                  disabled={!canEditThisDept}
                                  value={sc.selfLevel}
                                  onChange={(e) =>
                                    updateDeptEv(
                                      deptMeta.id,
                                      (cur) => ({
                                        ...cur,
                                        aScores: {
                                          ...cur.aScores,
                                          [c.code]: { ...sc, selfLevel: Number(e.target.value) },
                                        },
                                      }),
                                      `Tự chấm ${c.code}: mức ${e.target.value}/4`
                                    )
                                  }
                                  className="px-1.5 py-1 rounded border border-slate-300 font-bold"
                                >
                                  {[4, 3, 2, 1, 0].map((v) => (
                                    <option key={v} value={v}>Mức {v}</option>
                                  ))}
                                </select>
                              </td>
                              <td className="p-2 text-center">
                                <select
                                  disabled={!canVerifyAsBGHInCharge(deptMeta.id)}
                                  value={sc.evalLevel}
                                  onChange={(e) =>
                                    updateDeptEv(
                                      deptMeta.id,
                                      (cur) => ({
                                        ...cur,
                                        aScores: {
                                          ...cur.aScores,
                                          [c.code]: { ...sc, evalLevel: Number(e.target.value) },
                                        },
                                      }),
                                      `Thẩm định ${c.code}: mức ${e.target.value}/4`
                                    )
                                  }
                                  className="px-1.5 py-1 rounded border border-emerald-300 font-bold text-emerald-900"
                                >
                                  {[4, 3, 2, 1, 0].map((v) => (
                                    <option key={v} value={v}>Mức {v}</option>
                                  ))}
                                </select>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="p-3 bg-blue-950 text-white text-xs font-extrabold uppercase flex items-center justify-between">
                    <span>Phần B1.1: Nhiệm vụ theo kế hoạch của Tổ (30đ)</span>
                    <span className="text-amber-300">B: {dSum.bEval.toFixed(2)}/70đ</span>
                  </div>
                  <div className="overflow-x-auto max-h-[420px]">
                    <table className="w-full text-xs border-collapse">
                      <thead className="sticky top-0 bg-slate-100">
                        <tr>
                          <th className="p-2 text-center w-14">Mã</th>
                          <th className="p-2 text-left">Nhiệm vụ tổ</th>
                          <th className="p-2 text-center w-20">Thẩm định</th>
                          <th className="p-2 text-center w-16">Vượt</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {baseTasks.map((t) => {
                          const sc = dRec.taskScores?.[t.code] || { selfLevel: 4, evalLevel: 4, exceeded: false, onTime: true };
                          return (
                            <tr key={t.code}>
                              <td className="p-2 text-center font-bold text-blue-950">{t.code}</td>
                              <td className="p-2 text-slate-800">{t.name}</td>
                              <td className="p-2 text-center">
                                <select
                                  disabled={!canVerifyAsBGHInCharge(deptMeta.id)}
                                  value={sc.evalLevel}
                                  onChange={(e) =>
                                    updateDeptEv(
                                      deptMeta.id,
                                      (cur) => ({
                                        ...cur,
                                        taskScores: {
                                          ...cur.taskScores,
                                          [t.code]: { ...sc, evalLevel: Number(e.target.value) },
                                        },
                                      }),
                                      `Thẩm định ${t.code}: mức ${e.target.value}/4`
                                    )
                                  }
                                  className="px-1.5 py-1 rounded border border-emerald-300 font-bold text-emerald-900"
                                >
                                  {[4, 3, 2, 1, 0].map((v) => (
                                    <option key={v} value={v}>Mức {v}</option>
                                  ))}
                                </select>
                              </td>
                              <td className="p-2 text-center">
                                <input
                                  type="checkbox"
                                  disabled={!canVerifyAsBGHInCharge(deptMeta.id)}
                                  checked={Boolean(sc.exceeded)}
                                  onChange={(e) =>
                                    updateDeptEv(
                                      deptMeta.id,
                                      (cur) => ({
                                        ...cur,
                                        taskScores: {
                                          ...cur.taskScores,
                                          [t.code]: { ...sc, exceeded: e.target.checked },
                                        },
                                      }),
                                      `Đánh dấu vượt mức ${t.code}: ${e.target.checked ? 'Có' : 'Không'}`
                                    )
                                  }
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

              {/* Bảng tổng hợp 07 Tổ (Mẫu TC-05) */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-3 bg-slate-900 text-white text-xs font-extrabold uppercase">
                  Bảng tổng hợp kết quả đánh giá, công nhận xếp loại 07 Tổ (Mẫu TC-05 — Tối đa 01 Tổ HTXSNV)
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs border-collapse">
                    <thead className="bg-slate-100">
                      <tr>
                        <th className="p-2 text-center">TT</th>
                        <th className="p-2 text-left">Tên Tổ</th>
                        <th className="p-2 text-left">Lãnh đạo phụ trách</th>
                        <th className="p-2 text-center">Điểm A / 30</th>
                        <th className="p-2 text-center">Điểm B / 70</th>
                        <th className="p-2 text-center">Tổng / 100</th>
                        <th className="p-2 text-center">Đủ ĐK HTXS</th>
                        <th className="p-2 text-left">Xếp loại công nhận</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {DEPARTMENTS.map((d, i) => {
                        const s = deptSummaries[d.id];
                        return (
                          <tr
                            key={d.id}
                            onClick={() => setActiveDeptEvalId(d.id)}
                            className={`cursor-pointer hover:bg-blue-50 ${d.id === deptMeta.id ? 'bg-blue-50/70' : ''}`}
                          >
                            <td className="p-2 text-center">{i + 1}</td>
                            <td className="p-2 font-bold text-slate-900">{d.name}</td>
                            <td className="p-2 text-slate-600">{d.phtInCharge}</td>
                            <td className="p-2 text-center">{s.aEval.toFixed(2)}</td>
                            <td className="p-2 text-center">{s.bEval.toFixed(2)}</td>
                            <td className="p-2 text-center font-extrabold text-blue-950">{s.totalEval.toFixed(2)}</td>
                            <td className="p-2 text-center">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${s.eligibleHTXS ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>
                                {s.eligibleHTXS ? 'Đủ ĐK' : 'Chưa đủ'}
                              </span>
                            </td>
                            <td className="p-2 font-bold text-emerald-800">{s.effectiveRank}</td>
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
        {/* PHÂN HỆ 5: XUẤT TRỌN BỘ BIỂU MẪU MICROSOFT WORD (.DOC)             */}
        {/* ================================================================== */}
        {activeTab === 'forms' && (
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div>
              <h2 className="text-sm font-extrabold text-blue-950 uppercase">
                Xuất Hệ thống Biểu mẫu & Danh mục Công việc chuẩn Microsoft Word (.doc)
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Hồ sơ cá nhân đang chọn để xuất biểu mẫu: <strong className="text-blue-950">{activeStaff.name}</strong> ({activeStaff.role} — Quý {selectedQuarter === 1 ? 'I' : selectedQuarter === 2 ? 'II' : 'III'})
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {[
                { code: 'BM02', title: 'Biểu mẫu 02 (A4 ngang)', desc: `Phiếu giao nhiệm vụ Quý ${selectedQuarter} của ${activeStaff.name}` },
                { code: 'BM03', title: 'Biểu mẫu 03 (A4 ngang)', desc: `Bảng theo dõi và tính điểm Quý ${selectedQuarter} (kèm dấu duyệt)` },
                { code: 'BM07', title: 'Biểu mẫu 07 (A4 dọc)', desc: `Bảng chấm chi tiết Tiêu chí chung A (30đ) của ${activeStaff.name}` },
                { code: 'BM01', title: 'Biểu mẫu 01 (A4 dọc)', desc: `Phiếu xếp loại chất lượng năm học của ${activeStaff.name}` },
                { code: 'BM04', title: 'Biểu mẫu 04 (A4 ngang)', desc: `Bảng tổng hợp điểm 3 quý & điểm năm của ${activeDeptMeta?.name}` },
                { code: 'BM06', title: 'Biểu mẫu 06 (A4 ngang)', desc: 'Bảng tổng hợp xếp loại toàn Trường (84 nhân sự & trần 20%–25%)' },
                { code: 'TC05', title: 'Mẫu TC-05 (A4 ngang)', desc: 'Bảng tổng hợp kết quả đánh giá, xếp loại 07 Tổ' },
                { code: 'JOB_CATALOG', title: 'Danh mục 16 VTVL', desc: 'Trọn bộ 16 bảng danh mục công việc chuẩn 70đ/quý của Trường' },
              ].map((item) => (
                <div key={item.code} className="p-4 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col justify-between gap-3">
                  <div>
                    <span className="px-2 py-0.5 rounded bg-blue-900 text-white text-[10px] font-extrabold">{item.code}</span>
                    <h3 className="font-extrabold text-slate-900 mt-2">{item.title}</h3>
                    <p className="text-slate-600 text-[11px] mt-1">{item.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleExportForm(item.code)}
                    className="w-full py-2 px-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Tải tệp Word (.doc)</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* PHÂN HỆ 6: QUẢN TRỊ HỒ SƠ & ĐỒNG BỘ GOOGLE SHEETS CLOUD             */}
        {/* ================================================================== */}
        {activeTab === 'cloud' && (
          <div className="space-y-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-extrabold text-blue-950 uppercase flex items-center gap-1.5">
                    <Cloud className="w-4 h-4 text-blue-700" />
                    Kết nối Cơ sở dữ liệu Tập trung (Google Sheets Apps Script)
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Trạng thái đồng bộ: <strong className="text-emerald-700">{cloudStatus}</strong>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePullFromCloud}
                    disabled={isSyncing}
                    className="px-3.5 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <CloudDownload className="w-4 h-4" />
                    <span>Tải dữ liệu từ Cloud về máy</span>
                  </button>
                  <button
                    type="button"
                    onClick={handlePushToCloud}
                    disabled={isSyncing}
                    className="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <CloudUpload className="w-4 h-4" />
                    <span>Đẩy 84 hồ sơ lên Cloud</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Đường dẫn Web App Google Apps Script của Trường THPT Nam Trực (Đã cố định):
                </label>
                <input
                  type="text"
                  readOnly={!isAdmin}
                  value={cloudUrl}
                  onChange={(e) => setCloudUrl(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 text-xs font-mono text-slate-800"
                />
              </div>

              {(isHeadmaster || isAdmin) && (
                <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(data.schoolExcellent)}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        setData((prev) => ({ ...prev, schoolExcellent: checked }));
                        appendAuditLog(
                          'Quản trị hệ thống',
                          'Thay đổi tỷ lệ trần HTXSNV toàn Trường',
                          'Toàn Trường',
                          checked ? 'Bật trần 25% ([N ÷ 5])' : 'Đặt trần 20% ([N ÷ 6])'
                        );
                      }}
                    />
                    <span>Trường được công nhận Hoàn thành xuất sắc nhiệm vụ (Áp dụng trần 25% = [N ÷ 5])</span>
                  </label>
                </div>
              )}

              {isAdmin && (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 space-y-3">
                  <p className="text-xs font-extrabold text-amber-950 uppercase">
                    Công cụ Quản trị kỹ thuật hệ thống (Chỉ hiển thị với tài khoản Admin)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDialog({
                          title: 'Đặt lại toàn bộ điểm chấm về 0%?',
                          message: 'Thao tác này sẽ đưa toàn bộ chỉ số SL%, CL%, TĐ% của 84 CBGVNV về 0% để bắt đầu chấm điểm thật.',
                          onConfirm: () => {
                            setData((prev) => {
                              const nextRecords = { ...prev.staffRecords };
                              Object.keys(nextRecords).forEach((id) => {
                                const rec = nextRecords[id];
                                const qObj = {};
                                [1, 2, 3].forEach((q) => {
                                  qObj[q] = (rec.quarters[q] || []).map((t) => ({
                                    ...t,
                                    selfSL: 0,
                                    selfCL: 0,
                                    selfTD: 0,
                                    evalSL: 0,
                                    evalCL: 0,
                                    evalTD: 0,
                                  }));
                                });
                                nextRecords[id] = { ...rec, quarters: qObj };
                              });
                              const logEntry = createAuditEntry(
                                currentUser,
                                'Quản trị hệ thống',
                                'Đặt lại toàn bộ điểm về 0%',
                                '84 CBGVNV',
                                'Reset toàn bộ chỉ số SL%, CL%, TĐ% về 0%'
                              );
                              return { ...prev, staffRecords: nextRecords, auditLogs: [logEntry, ...(prev.auditLogs || [])] };
                            });
                            showToast('Đã đặt lại toàn bộ điểm chấm của 84 CBGVNV về 0%!');
                            setConfirmDialog(null);
                          },
                        })
                      }
                      className="px-3 py-1.5 rounded-xl bg-white hover:bg-amber-100 text-amber-900 border border-amber-400 text-xs font-bold"
                    >
                      Đặt lại toàn bộ điểm về 0%
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDialog({
                          title: 'Xóa toàn bộ tệp minh chứng mẫu?',
                          message: 'Hệ thống sẽ gỡ bỏ các tệp gắn nhãn [Mẫu] trên 84 hồ sơ để mở kỳ nộp minh chứng thật.',
                          onConfirm: () => {
                            setData((prev) => {
                              const nextRecords = { ...prev.staffRecords };
                              Object.keys(nextRecords).forEach((id) => {
                                const rec = nextRecords[id];
                                const qObj = {};
                                [1, 2, 3].forEach((q) => {
                                  qObj[q] = (rec.quarters[q] || []).map((t) => ({
                                    ...t,
                                    evidenceFiles: (t.evidenceFiles || []).filter((f) => !f.isSample),
                                  }));
                                });
                                nextRecords[id] = { ...rec, quarters: qObj };
                              });
                              const logEntry = createAuditEntry(
                                currentUser,
                                'Quản trị hệ thống',
                                'Xóa toàn bộ minh chứng mẫu',
                                '84 CBGVNV',
                                'Gỡ bỏ toàn bộ tệp minh chứng gợi ý mẫu để mở kỳ chấm thật'
                              );
                              return { ...prev, staffRecords: nextRecords, auditLogs: [logEntry, ...(prev.auditLogs || [])] };
                            });
                            showToast('Đã xóa toàn bộ minh chứng mẫu!');
                            setConfirmDialog(null);
                          },
                        })
                      }
                      className="px-3 py-1.5 rounded-xl bg-white hover:bg-amber-100 text-amber-900 border border-amber-400 text-xs font-bold"
                    >
                      Xóa minh chứng mẫu (Mở kỳ chấm thật)
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDialog({
                          title: 'Khôi phục dữ liệu gốc 16 danh mục VTVL & 0%?',
                          message: 'Toàn bộ dữ liệu sẽ được nạp lại chuẩn theo Phụ lục VII, 33 GVCN, 08 vị trí Tổ Văn phòng và điểm mặc định 0%.',
                          onConfirm: () => {
                            const fresh = buildInitialState();
                            fresh.auditLogs = [
                              createAuditEntry(
                                currentUser,
                                'Quản trị hệ thống',
                                'Khôi phục dữ liệu gốc hệ thống',
                                'Toàn Trường',
                                'Khôi phục mặc định 84 CBGVNV, 16 bộ danh mục VTVL và điểm 0%'
                              ),
                              ...(data.auditLogs || []),
                            ];
                            setData(fresh);
                            showToast('Đã khôi phục dữ liệu gốc chuẩn xác!');
                            setConfirmDialog(null);
                          },
                        })
                      }
                      className="px-3 py-1.5 rounded-xl bg-rose-700 hover:bg-rose-600 text-white text-xs font-bold flex items-center gap-1"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Khôi phục dữ liệu gốc 16 danh mục</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Danh bạ tra cứu nhanh 84 CBGVNV */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-extrabold text-blue-950 uppercase">Danh sách CBGVNV trong phạm vi quản lý ({visibleStaffList.length})</h3>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Tìm họ tên, môn, chức vụ..."
                      className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <select
                    value={partyFilter}
                    onChange={(e) => setPartyFilter(e.target.value)}
                    className="px-2.5 py-1.5 rounded-xl border border-slate-300 text-xs font-semibold"
                  >
                    <option value="ALL">Tất cả CBGVNV</option>
                    <option value="PARTY">Đảng viên</option>
                    <option value="NON_PARTY">Quần chúng</option>
                  </select>
                </div>
              </div>
              <div className="overflow-x-auto max-h-[420px]">
                <table className="w-full text-xs border-collapse">
                  <thead className="sticky top-0 bg-slate-900 text-white">
                    <tr>
                      <th className="p-2 text-center w-10">TT</th>
                      <th className="p-2 text-left">Họ và tên</th>
                      <th className="p-2 text-left">Tổ công tác</th>
                      <th className="p-2 text-left">Chức vụ / Môn</th>
                      <th className="p-2 text-center">QI</th>
                      <th className="p-2 text-center">QII</th>
                      <th className="p-2 text-center">QIII</th>
                      <th className="p-2 text-center">Điểm năm</th>
                      <th className="p-2 text-center">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {visibleStaffList.map((st, idx) => {
                      const a = annualStaffAnalysis.byId[st.id];
                      return (
                        <tr key={st.id} className="hover:bg-slate-50">
                          <td className="p-2 text-center">{idx + 1}</td>
                          <td className="p-2 font-bold text-blue-950">{st.name}</td>
                          <td className="p-2">{DEPARTMENTS.find((d) => d.id === st.dept)?.shortName}</td>
                          <td className="p-2">{st.role} ({st.subject})</td>
                          <td className="p-2 text-center">{a.q1Pts.toFixed(2)}</td>
                          <td className="p-2 text-center">{a.q2Pts.toFixed(2)}</td>
                          <td className="p-2 text-center">{a.q3Pts.toFixed(2)}</td>
                          <td className="p-2 text-center font-extrabold text-emerald-700">{a.totalYear.toFixed(2)}</td>
                          <td className="p-2 text-center">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedStaffId(st.id);
                                setActiveTab('quarter');
                              }}
                              className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 font-bold"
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

        {/* ================================================================== */}
        {/* PHÂN HỆ 7: NHẬT KÝ NGƯỜI DÙNG CHI TIẾT ĐẾN TỪNG GIÂY (CHỈ ADMIN)    */}
        {/* ================================================================== */}
        {activeTab === 'audit' && isAdmin && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-xs font-bold text-slate-500">Tổng số thao tác đã ghi nhận</p>
                <p className="text-2xl font-extrabold text-blue-950 mt-1">{auditLogs.length} bản ghi</p>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-xs font-bold text-slate-500">Thao tác trong ngày hôm nay</p>
                <p className="text-2xl font-extrabold text-emerald-700 mt-1">{todayLogsCount} thao tác</p>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-xs font-bold text-slate-500">Số tài khoản đã tương tác</p>
                <p className="text-2xl font-extrabold text-indigo-700 mt-1">{uniqueActorsCount} tài khoản</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-extrabold text-blue-950 uppercase flex items-center gap-1.5">
                  <History className="w-4 h-4 text-blue-700" />
                  Nhật ký người dùng chi tiết đến từng giây (Tra cứu theo người & ngày tháng)
                </h2>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const html = `
                        ${buildOfficialHeaderHtml()}
                        <h2>NHẬT KÝ HOẠT ĐỘNG VÀ THAY ĐỔI DỮ LIỆU HỆ THỐNG (AUDIT LOG)</h2>
                        <p class="center italic">Xuất lúc: ${formatPreciseTimestamp().display} — Tổng số: ${filteredAuditLogs.length} bản ghi</p>
                        <table>
                          <thead>
                            <tr>
                              <th style="width:32px;">TT</th>
                              <th style="width:130px;">Thời gian (Giây)</th>
                              <th style="width:155px;">Người thực hiện</th>
                              <th style="width:140px;">Hồ sơ tác động</th>
                              <th style="width:165px;">Hành động</th>
                              <th>Chi tiết thay đổi</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${filteredAuditLogs
                              .map(
                                (l, idx) => `
                              <tr>
                                <td class="center">${idx + 1}</td>
                                <td class="center bold">${l.timestamp}</td>
                                <td><b>${l.actorName}</b><br/><i>${l.actorRole}</i></td>
                                <td>${l.targetName}</td>
                                <td class="bold">${l.action}</td>
                                <td>${l.detail}</td>
                              </tr>`
                              )
                              .join('')}
                          </tbody>
                        </table>
                      `;
                      downloadWordDoc('Nhat_Ky_Nguoi_Dung_THPT_Nam_Truc.doc', html, true);
                      showToast('Đã xuất Nhật ký người dùng ra tệp Word (.doc)!');
                    }}
                    className="px-3 py-1.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Xuất Nhật ký (.doc)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLogUserFilter('ALL');
                      setLogDateFrom('');
                      setLogDateTo('');
                      setLogSearchText('');
                    }}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                  >
                    Đặt lại bộ lọc
                  </button>
                </div>
              </div>

              {/* Bộ lọc tra cứu theo người & ngày tháng */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">Người thực hiện:</label>
                  <select
                    value={logUserFilter}
                    onChange={(e) => setLogUserFilter(e.target.value)}
                    className="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold"
                  >
                    <option value="ALL">Tất cả tài khoản (85)</option>
                    {LOGIN_ACCOUNTS.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.name} ({u.role})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">Từ ngày:</label>
                  <input
                    type="date"
                    value={logDateFrom}
                    onChange={(e) => setLogDateFrom(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-xl border border-slate-300 font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">Đến ngày:</label>
                  <input
                    type="date"
                    value={logDateTo}
                    onChange={(e) => setLogDateTo(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-xl border border-slate-300 font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">Từ khóa chi tiết:</label>
                  <input
                    type="text"
                    value={logSearchText}
                    onChange={(e) => setLogSearchText(e.target.value)}
                    placeholder="Tên, mã SP, hành động..."
                    className="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold"
                  />
                </div>
              </div>

              <div className="overflow-x-auto max-h-[480px] border border-slate-200 rounded-xl">
                <table className="w-full text-xs border-collapse">
                  <thead className="sticky top-0 bg-slate-900 text-white z-10">
                    <tr>
                      <th className="p-2.5 text-center w-40">Thời gian (Đến giây)</th>
                      <th className="p-2.5 text-left w-48">Người thực hiện</th>
                      <th className="p-2.5 text-left w-44">Hồ sơ tác động</th>
                      <th className="p-2.5 text-left w-52">Hành động</th>
                      <th className="p-2.5 text-left">Chi tiết thay đổi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredAuditLogs.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="p-6 text-center text-slate-500 font-semibold">
                          Chưa có bản ghi nhật ký nào khớp điều kiện lọc.
                        </td>
                      </tr>
                    ) : (
                      filteredAuditLogs.map((log) => (
                        <tr key={log.id} className="hover:bg-slate-50">
                          <td className="p-2.5 text-center font-mono font-extrabold text-blue-950">
                            {log.timestamp}
                          </td>
                          <td className="p-2.5">
                            <strong className="text-slate-900">{log.actorName}</strong>
                            <span className="block text-[10px] text-slate-500">{log.actorRole}</span>
                          </td>
                          <td className="p-2.5 font-semibold text-indigo-900">{log.targetName}</td>
                          <td className="p-2.5 font-bold text-slate-800">{log.action}</td>
                          <td className="p-2.5 text-slate-600">{log.detail}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ==================================================================== */}
      {/* CÁC CỬA SỔ MODAL (ĐỔI PIN, XEM MINH CHỨNG, NHẬP EXCEL, XÁC NHẬN)     */}
      {/* ==================================================================== */}
      {showPinModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <form onSubmit={handleChangePin} className="bg-white rounded-2xl max-w-sm w-full p-5 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-blue-950">Đổi mã PIN cá nhân</h3>
              <button type="button" onClick={() => setShowPinModal(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-4 h-4" />
              </button>
            </div>
            <input
              type="password"
              placeholder="Mã PIN hiện tại"
              value={oldPin}
              onChange={(e) => setOldPin(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
            />
            <input
              type="password"
              placeholder="Mã PIN mới (từ 4 ký tự)"
              value={newPin}
              onChange={(e) => setNewPin(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
            />
            <input
              type="password"
              placeholder="Xác nhận mã PIN mới"
              value={confirmPin}
              onChange={(e) => setConfirmPin(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
            />
            <button type="submit" className="w-full py-2.5 rounded-xl bg-blue-900 text-white text-xs font-extrabold">
              Lưu mã PIN mới
            </button>
          </form>
        </div>
      )}

      {evidencePreviewModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-5 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <h3 className="text-sm font-extrabold text-blue-950 truncate pr-2">
                {evidencePreviewModal.file?.name}
              </h3>
              <button type="button" onClick={() => setEvidencePreviewModal(null)} className="text-slate-400 hover:text-slate-700">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-xs text-slate-600 space-y-1">
              <p><strong>Đầu việc:</strong> [{evidencePreviewModal.task?.code}] {evidencePreviewModal.task?.name}</p>
              <p><strong>Loại minh chứng:</strong> {evidencePreviewModal.file?.isSample ? 'Gợi ý minh chứng mẫu theo Danh mục VTVL' : 'Tệp minh chứng thực tế do viên chức tải lên'}</p>
              <p><strong>Dung lượng / Ngày cập nhật:</strong> {evidencePreviewModal.file?.size} — {evidencePreviewModal.file?.updatedAt}</p>
            </div>
            {evidencePreviewModal.file?.dataUrl && evidencePreviewModal.file?.mimeType?.startsWith('image/') && (
              <img src={evidencePreviewModal.file.dataUrl} alt="Minh chứng" className="max-h-72 mx-auto rounded-xl border" />
            )}
            <div className="flex justify-end gap-2 pt-2">
              {evidencePreviewModal.file?.dataUrl && (
                <a
                  href={evidencePreviewModal.file.dataUrl}
                  download={evidencePreviewModal.file.name}
                  className="px-3 py-1.5 rounded-xl bg-emerald-700 text-white text-xs font-bold"
                >
                  Tải tệp xuống
                </a>
              )}
              <button
                type="button"
                onClick={() => setEvidencePreviewModal(null)}
                className="px-3 py-1.5 rounded-xl bg-slate-200 text-slate-800 text-xs font-bold"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {importModalMode && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-5 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-blue-950">
                {importModalMode === 'PCCM' ? 'Nhập Bảng Phân công Giảng dạy (vnEdu)' : 'Nhập Danh sách Giáo viên Chủ nhiệm theo lớp'}
              </h3>
              <button type="button" onClick={() => setImportModalMode(null)} className="text-slate-400 hover:text-slate-700">
                <X className="w-4 h-4" />
              </button>
            </div>
            {importModalMode === 'PCCM' && (
              <div className="flex items-center gap-2 text-xs">
                <span className="font-bold">Áp dụng cho:</span>
                <select
                  value={importSemester}
                  onChange={(e) => setImportSemester(Number(e.target.value))}
                  className="px-2.5 py-1 rounded-lg border border-slate-300 font-bold"
                >
                  <option value={1}>Học kỳ I (Quý I & Quý II)</option>
                  <option value={2}>Học kỳ II (Quý III)</option>
                </select>
              </div>
            )}
            <textarea
              rows={7}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder={
                importModalMode === 'PCCM'
                  ? 'Dán trực tiếp 5 cột từ Excel vnEdu: STT | Họ tên giáo viên | Tên đăng nhập | Phân công HK1 | Phân công HK2'
                  : 'Dán trực tiếp 2 cột từ Excel: Lớp | Họ tên GVCN'
              }
              className="w-full p-3 rounded-xl border border-slate-300 text-xs font-mono"
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setImportModalMode(null)} className="px-3 py-1.5 rounded-xl bg-slate-100 text-xs font-bold">
                Hủy
              </button>
              <button type="button" onClick={handleApplyBulkImport} className="px-4 py-1.5 rounded-xl bg-blue-900 text-white text-xs font-bold">
                Áp dụng dữ liệu
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmDialog && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 shadow-2xl">
            <h3 className="text-sm font-extrabold text-rose-700">{confirmDialog.title}</h3>
            <p className="text-xs text-slate-700">{confirmDialog.message}</p>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setConfirmDialog(null)} className="px-3 py-1.5 rounded-xl bg-slate-100 text-xs font-bold">
                Hủy bỏ
              </button>
              <button type="button" onClick={confirmDialog.onConfirm} className="px-4 py-1.5 rounded-xl bg-rose-700 text-white text-xs font-bold">
                Xác nhận thực hiện
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
