import React, { useState, useMemo, useEffect, useCallback } from 'react';
import {
  LayoutDashboard,
  ClipboardCheck,
  Award,
  Building2,
  Users,
  CheckCircle2,
  AlertTriangle,
  Printer,
  Plus,
  Trash2,
  Calendar,
  ShieldAlert,
  Search,
  UserCog,
  X,
  FileSpreadsheet,
  Download,
  FileText,
  FolderOpen,
  Sparkles,
  RotateCcw,
  Cloud,
  CloudOff,
  RefreshCw,
  LogIn,
  LogOut,
  KeyRound,
  Settings,
  Upload,
  Stethoscope,
  ExternalLink
} from 'lucide-react';

// ============================================================================
// 1. DỮ LIỆU THỰC TẾ 84 NHÂN SỰ TRƯỜNG THPT NAM TRỰC (NĂM HỌC 2026 - 2027)
// ============================================================================

const STAFF_DATA = [
  // Ban Giám hiệu (3)
  { id: 1, name: 'Đào Văn Duẩn', email: 'daovanduan.namtruc@gmail.com', role: 'HT', subject: 'CBQL', dept: 'Ban Giám hiệu', group: 'HT', vtvl: 'Hiệu trưởng (VCQL 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 2, name: 'Nguyễn Văn Nam', email: 'nguyenvannam.namtruc@gmail.com', role: 'PHT', subject: 'CBQL', dept: 'Ban Giám hiệu', group: '1', vtvl: 'Phó Hiệu trưởng (VCQL 02/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 3, name: 'Nguyễn Thị Nhàn', email: 'nguyenthinhannd811@gmail.com', role: 'PHT', subject: 'CBQL', dept: 'Ban Giám hiệu', group: '1', vtvl: 'Phó Hiệu trưởng (VCQL 02/GD-THPT)', rankLevel: 'Bậc 4' },

  // Tổ Toán - Tin (13)
  { id: 63, name: 'Đỗ Hải Thu', email: 'dothu.namtruc@gmail.com', role: 'TTCM', subject: 'Toán', dept: 'Tổ Toán - Tin', group: '1', vtvl: 'Tổ trưởng CM - Toán (VCQL 03/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 56, name: 'Hoàng Quốc Việt', email: 'k30tin@gmail.com', role: 'TPCM', subject: 'Tin học', dept: 'Tổ Toán - Tin', group: '1', vtvl: 'Phó Tổ trưởng CM - Tin học (VCQL 04/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 64, name: 'Bùi Thị Thủy', email: 'thuthuy1988.nt@gmail.com', role: 'TPCM', subject: 'Toán', dept: 'Tổ Toán - Tin', group: '1', vtvl: 'Phó Tổ trưởng CM - Toán (VCQL 04/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 53, name: 'Đặng Quang Bốn', email: 'bontnd@gmail.com', role: 'TKHĐ', subject: 'Tin học', dept: 'Tổ Toán - Tin', group: '2', vtvl: 'GV Tin học - TKHĐ (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 54, name: 'Nguyễn Thị Ngọc', email: 'nguyenngoc31tin@gmail.com', role: 'Giáo viên', subject: 'Tin học', dept: 'Tổ Toán - Tin', group: '2', vtvl: 'GV Tin học (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 55, name: 'Nguyễn Thị Thanh', email: 'thanhthanh.13590@gmail.com', role: 'Giáo viên', subject: 'Tin học', dept: 'Tổ Toán - Tin', group: '2', vtvl: 'GV Tin học (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 57, name: 'Đàm Thuý Vinh', email: 'damthuyvinh.nt@gmail.com', role: 'Giáo viên', subject: 'Tin học', dept: 'Tổ Toán - Tin', group: '2', vtvl: 'GV Tin học (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 58, name: 'Vũ Đức Đoàn', email: 'vudoan002@gmail.com', role: 'Giáo viên', subject: 'Toán', dept: 'Tổ Toán - Tin', group: '2', vtvl: 'GV Toán (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 59, name: 'Đoàn Thị Hậu', email: 'doanhau83@gmail.com', role: 'Giáo viên', subject: 'Toán', dept: 'Tổ Toán - Tin', group: '2', vtvl: 'GV Toán (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 60, name: 'Tô Thị Huệ', email: 'huesinhson@gmail.com', role: 'Giáo viên', subject: 'Toán', dept: 'Tổ Toán - Tin', group: '2', vtvl: 'GV Toán (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 61, name: 'Trần Thị Minh Ngọc', email: 'ngoccuong2285@gmail.com', role: 'Giáo viên', subject: 'Toán', dept: 'Tổ Toán - Tin', group: '2', vtvl: 'GV Toán (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 62, name: 'Cao Thị Thắm', email: 'caothamsp2@gmail.com', role: 'Giáo viên', subject: 'Toán', dept: 'Tổ Toán - Tin', group: '2', vtvl: 'GV Toán (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 65, name: 'Trần Thanh Tùng', email: 'gatco1989@gmail.com', role: 'Giáo viên', subject: 'Toán', dept: 'Tổ Toán - Tin', group: '2', vtvl: 'GV Toán (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },

  // Tổ Ngữ văn (12)
  { id: 74, name: 'Trần Thị Thìn', email: 'tranthuthinnt@gmail.com', role: 'TTCM', subject: 'Văn', dept: 'Tổ Ngữ văn', group: '1', vtvl: 'Tổ trưởng CM - Văn (VCQL 03/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 66, name: 'Mai Thu Đông', email: 'thudongnv12@gmail.com', role: 'Giáo viên', subject: 'Văn', dept: 'Tổ Ngữ văn', group: '2', vtvl: 'GV Văn (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 67, name: 'Vũ Thị Hiền', email: 'vuhiensp.92@gmail.com', role: 'Giáo viên', subject: 'Văn', dept: 'Tổ Ngữ văn', group: '2', vtvl: 'GV Văn (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 68, name: 'Nguyễn Thị Hoa', email: 'haitrieuhoa@gmail.com', role: 'Giáo viên', subject: 'Văn', dept: 'Tổ Ngữ văn', group: '2', vtvl: 'GV Văn (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 69, name: 'Vũ Thị Hoài', email: 'hoaiptnt78@gmail.com', role: 'Giáo viên', subject: 'Văn', dept: 'Tổ Ngữ văn', group: '2', vtvl: 'GV Văn (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 70, name: 'Lê Kiêm Huyền', email: 'kiemhuyen89@gmail.com', role: 'Giáo viên', subject: 'Văn', dept: 'Tổ Ngữ văn', group: '2', vtvl: 'GV Văn (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 71, name: 'Trần Thị Khánh Linh', email: 'khanhlinhnamtruc@gmail.com', role: 'Giáo viên', subject: 'Văn', dept: 'Tổ Ngữ văn', group: '2', vtvl: 'GV Văn (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 72, name: 'Trần Thị Xuân Nhiệm', email: 'trannhiem0378@gmail.com', role: 'Giáo viên', subject: 'Văn', dept: 'Tổ Ngữ văn', group: '2', vtvl: 'GV Văn (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 73, name: 'Lương Thị Phương', email: 'mangcaugai2004.comil.com', role: 'Giáo viên', subject: 'Văn', dept: 'Tổ Ngữ văn', group: '2', vtvl: 'GV Văn (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 75, name: 'Lê Thị Ánh Tuyết', email: 'anhtuyet.namtruc@gmail.com', role: 'Giáo viên', subject: 'Văn', dept: 'Tổ Ngữ văn', group: '2', vtvl: 'GV Văn (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 76, name: 'Nguyễn Thị Vân', email: 'nguyenvanntnd@gmail.com', role: 'Giáo viên', subject: 'Văn', dept: 'Tổ Ngữ văn', group: '2', vtvl: 'GV Văn (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 80, name: 'Vũ Thị Minh Nguyệt', email: 'vunguyetnt1984@gmail.com', role: 'Nhân viên', subject: 'TV', dept: 'Tổ Ngữ văn', group: '3', vtvl: 'Thư viện viên (VCHT07/GD-THPT)', rankLevel: 'Bậc 3' },

  // Tổ Tiếng Anh (8)
  { id: 46, name: 'Trần Thị Hạnh', email: 'tranthihanh.thpt.namtruc@gmail.com', role: 'TTCM', subject: 'Anh', dept: 'Tổ Tiếng Anh', group: '1', vtvl: 'Tổ trưởng CM - Anh (VCQL 03/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 45, name: 'Nguyễn Ngọc Hà', email: 'ngochamitan2015@gmail.com', role: 'Giáo viên', subject: 'Anh', dept: 'Tổ Tiếng Anh', group: '2', vtvl: 'GV Anh (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 47, name: 'Trần Thị Hải Ly', email: 'lyhaitran.namtruc@gmail.com', role: 'Giáo viên', subject: 'Anh', dept: 'Tổ Tiếng Anh', group: '2', vtvl: 'GV Anh (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 48, name: 'Trần Thanh Mai', email: 'maithanhtran81@gmail.com', role: 'Giáo viên', subject: 'Anh', dept: 'Tổ Tiếng Anh', group: '2', vtvl: 'GV Anh (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 49, name: 'Trần Thị Nhung', email: 'trannhungnd84@gmail.com', role: 'Giáo viên', subject: 'Anh', dept: 'Tổ Tiếng Anh', group: '2', vtvl: 'GV Anh (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 50, name: 'Nguyễn Thị Mai Thu', email: 'Maithu.ulis@gmail.com', role: 'Giáo viên', subject: 'Anh', dept: 'Tổ Tiếng Anh', group: '2', vtvl: 'GV Anh (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 51, name: 'Nguyễn Thị Thư', email: 'duythu8186@gmail.com', role: 'Giáo viên', subject: 'Anh', dept: 'Tổ Tiếng Anh', group: '2', vtvl: 'GV Anh (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 52, name: 'Vũ Thị Thúy', email: 'thuyvunt@gmail.com', role: 'Giáo viên', subject: 'Anh', dept: 'Tổ Tiếng Anh', group: '2', vtvl: 'GV Anh (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },

  // Tổ Vật lý - Công nghệ (13)
  { id: 21, name: 'Đoàn Văn Doanh', email: 'qkkich@gmail.com', role: 'TTCM', subject: 'Lý', dept: 'Tổ Vật lý - Công nghệ', group: '1', vtvl: 'Tổ trưởng CM - Lý (VCQL 03/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 4, name: 'Đoàn Văn Ngư', email: 'congnghe.ngu@gmail.com', role: 'BTĐ', subject: 'CN', dept: 'Tổ Vật lý - Công nghệ', group: '2', vtvl: 'GV CN - BTĐ (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 5, name: 'Đoàn Thị Phương', email: 'doanphuong190590@gmail.com', role: 'Giáo viên', subject: 'CN', dept: 'Tổ Vật lý - Công nghệ', group: '2', vtvl: 'GV CN (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 20, name: 'Nguyễn Thị Bích', email: 'nbich0602@gmail.com', role: 'Giáo viên', subject: 'Lý', dept: 'Tổ Vật lý - Công nghệ', group: '2', vtvl: 'GV Lý (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 22, name: 'Vũ Hữu Ích', email: 'vuichthptnamtruc@gmail.com', role: 'Giáo viên', subject: 'Lý', dept: 'Tổ Vật lý - Công nghệ', group: '2', vtvl: 'GV Lý (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 23, name: 'Đoàn Thị Mơ', email: 'doanmok52@gmail.com', role: 'Giáo viên', subject: 'Lý', dept: 'Tổ Vật lý - Công nghệ', group: '2', vtvl: 'GV Lý (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 24, name: 'Trần Thị Ngân', email: 'tranngan190789@gmail.com', role: 'Giáo viên', subject: 'Lý', dept: 'Tổ Vật lý - Công nghệ', group: '2', vtvl: 'GV Lý (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 25, name: 'Vũ Thị Minh Ngọc', email: 'v.ngoc77@gmail.com', role: 'Giáo viên', subject: 'Lý', dept: 'Tổ Vật lý - Công nghệ', group: '2', vtvl: 'GV Lý (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 26, name: 'Nguyễn Thị Phượng', email: 'phuonglynamtruc@gmail.com', role: 'Giáo viên', subject: 'Lý', dept: 'Tổ Vật lý - Công nghệ', group: '2', vtvl: 'GV Lý (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 27, name: 'Nguyễn Lệ Thủy', email: 'thuychung.nd89@gmail.com', role: 'Giáo viên', subject: 'Lý', dept: 'Tổ Vật lý - Công nghệ', group: '2', vtvl: 'GV Lý (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 28, name: 'Trần Văn Toan', email: 'tranvantoan2981@gmail.com', role: 'Giáo viên', subject: 'Lý', dept: 'Tổ Vật lý - Công nghệ', group: '2', vtvl: 'GV Lý (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 29, name: 'Trần Thị Xuyến', email: 'tranxuyenlv@gmail.com', role: 'Giáo viên', subject: 'Lý', dept: 'Tổ Vật lý - Công nghệ', group: '2', vtvl: 'GV Lý (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 77, name: 'Bùi Thu Hà', email: 'buiviethand2000@gmail.com', role: 'Nhân viên', subject: 'TB', dept: 'Tổ Vật lý - Công nghệ', group: '3', vtvl: 'Thiết bị, thí nghiệm (VCHT04/GD-THPT)', rankLevel: 'Bậc 3' },

  // Tổ Hóa - Sinh (12)
  { id: 15, name: 'Trần Thị Dừa', email: 'duadhsphn@gmail.com', role: 'TTCM', subject: 'Hóa', dept: 'Tổ Hóa - Sinh', group: '1', vtvl: 'Tổ trưởng CM - Hóa (VCQL 03/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 30, name: 'Trần Văn Chiêm', email: 'tranchiem.nt@gmail.com', role: 'TPCM', subject: 'Sinh', dept: 'Tổ Hóa - Sinh', group: '1', vtvl: 'Phó Tổ trưởng CM - Sinh (VCQL 04/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 13, name: 'Vũ Ngọc Ánh', email: 'anhnt6682@gmail.com', role: 'Giáo viên', subject: 'Hóa', dept: 'Tổ Hóa - Sinh', group: '2', vtvl: 'GV Hóa (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 14, name: 'Hoàng Văn Đoàn', email: 'hoangdoan201188@gamil.com', role: 'Giáo viên', subject: 'Hóa', dept: 'Tổ Hóa - Sinh', group: '2', vtvl: 'GV Hóa (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 16, name: 'Trần Thị Dung', email: 'dungsphoak50@gmail.com', role: 'Giáo viên', subject: 'Hóa', dept: 'Tổ Hóa - Sinh', group: '2', vtvl: 'GV Hóa (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 17, name: 'Triệu Thị Hảo', email: 'Trieuhao.sp2301@gmail.com', role: 'Giáo viên', subject: 'Hóa', dept: 'Tổ Hóa - Sinh', group: '2', vtvl: 'GV Hóa (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 18, name: 'Trương Thị Nga', email: 'ngango.ak59hoa@gmail.com', role: 'Giáo viên', subject: 'Hóa', dept: 'Tổ Hóa - Sinh', group: '2', vtvl: 'GV Hóa (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 19, name: 'Trần Văn Ngọc', email: 'ngoctrank46hoa@gmail.com', role: 'Giáo viên', subject: 'Hóa', dept: 'Tổ Hóa - Sinh', group: '2', vtvl: 'GV Hóa (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 31, name: 'Đặng Thị Huệ', email: 'minhkhanh0712@gmail.com', role: 'Giáo viên', subject: 'Sinh', dept: 'Tổ Hóa - Sinh', group: '2', vtvl: 'GV Sinh (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 32, name: 'Vũ Thị Nhàn', email: 'vuthinhannt@gmail.com', role: 'Giáo viên', subject: 'Sinh', dept: 'Tổ Hóa - Sinh', group: '2', vtvl: 'GV Sinh (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 33, name: 'Nguyễn Như Quỳnh', email: 'nqminhkhang@gmail.com', role: 'Giáo viên', subject: 'Sinh', dept: 'Tổ Hóa - Sinh', group: '2', vtvl: 'GV Sinh (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 34, name: 'Trần Thị Tho', email: 'hongthogvsnt@gmail.com', role: 'Giáo viên', subject: 'Sinh', dept: 'Tổ Hóa - Sinh', group: '2', vtvl: 'GV Sinh (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },

  // Tổ Sử - Địa - GDKT&PL - TD - QPAN (17)
  { id: 35, name: 'Nguyễn Thị Thu Hương', email: 'huongndtq@gmail.com', role: 'TTCM', subject: 'Sử', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '1', vtvl: 'Tổ trưởng CM - Sử (VCQL 03/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 7, name: 'Trần Quang Phụng', email: 'tranquangphungnamtruc@gmail.com', role: 'TPCM', subject: 'Địa', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '1', vtvl: 'Phó Tổ trưởng CM - Địa (VCQL 04/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 40, name: 'Trần Công Đắc', email: 'dacdaika@gmail.com', role: 'TPCM', subject: 'GDTC', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '1', vtvl: 'Phó Tổ trưởng CM - GDTC (VCQL 04/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 6, name: 'Lưu Thị Nga', email: 'luunga051085@gmail.com', role: 'Giáo viên', subject: 'Địa', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV Địa (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 8, name: 'Nguyễn Thị Trang', email: 'thutrang23071883@gmail.com', role: 'Giáo viên', subject: 'Địa', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV Địa (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 9, name: 'Đoàn Thị Hoa', email: 'Lily66666688@gmail.com', role: 'Giáo viên', subject: 'GDQP', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV GDQP (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 10, name: 'Lê Xuân Tiến', email: 'tientdnamtruc@gmail.com', role: 'NTCM', subject: 'GDQP', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV GDQP - NTCM (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 11, name: 'Vũ Thị Hồng Gấm', email: 'vuhonggamthptnamtruc@gmail.com', role: 'Giáo viên', subject: 'KT&PL', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV KT&PL (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 12, name: 'Phạm Thị Loan', email: 'thanhloannamtruc@gmail.com', role: 'NTCM', subject: 'KT&PL', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV KT&PL - NTCM (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 36, name: 'Lê Thị Mây', email: 'lemaythptnt85@gmail.com', role: 'Giáo viên', subject: 'Sử', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV Sử (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 37, name: 'Trần Thị Phương Thảo', email: 'phuongthaosphn@gmail.com', role: 'Giáo viên', subject: 'Sử', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV Sử (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 38, name: 'Lê Thị Xuân Thu', email: 'lexuanthu1980@gmail.com', role: 'Giáo viên', subject: 'Sử', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV Sử (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 39, name: 'Đỗ Thị Yến', email: 'dothihaiyennamtruc@gmail.com', role: 'Giáo viên', subject: 'Sử', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV Sử (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 41, name: 'Đoàn Văn Hiện', email: 'vanhien.namtruc.09@gmail.com', role: 'Giáo viên', subject: 'GDTC', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV GDTC (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 42, name: 'Đỗ Văn Ngợi', email: 'minhngoi.namtruc@gmail.com', role: 'Giáo viên', subject: 'GDTC', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV GDTC (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 43, name: 'Mai Thị Thanh', email: 'maithanh.namtruc@gmail.com', role: 'Giáo viên', subject: 'GDTC', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV GDTC (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 44, name: 'Trần Thị Thanh Thúy', email: 'thuytran.91.tt@gmail.com', role: 'Giáo viên', subject: 'GDTC', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV GDTC (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },

  // Tổ Văn phòng (6)
  { id: 83, name: 'Lê Thị Thịnh', email: 'hongthinhttnt@gmail.com', role: 'TTVP', subject: 'KT', dept: 'Tổ Văn phòng', group: '1', vtvl: 'Tổ trưởng Tổ VP - Kế toán (VCQL 03/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 81, name: 'Vũ Thị Phượng', email: 'hoahongcogaint@gmail.com', role: 'Nhân viên', subject: 'Y tế', dept: 'Tổ Văn phòng', group: '3', vtvl: 'Y tế trường học (VCHT06/GD-THPT)', rankLevel: 'Bậc 2' },
  { id: 78, name: 'Nguyễn Thị Mai', email: 'mai0916359760@gmail.com', role: 'Nhân viên', subject: 'VT, TQ', dept: 'Tổ Văn phòng', group: '3', vtvl: 'Văn thư kiêm Thủ quỹ (VCHT14/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 79, name: 'Trần Văn Năm', email: 'tanthenam@gmail.com', role: 'Nhân viên', subject: 'BV', dept: 'Tổ Văn phòng', group: 'HĐ', vtvl: 'Bảo vệ (HĐLĐ)', rankLevel: 'HĐLĐ' },
  { id: 84, name: 'Lê Anh Vũ', email: 'abcd@gmail.com', role: 'Nhân viên', subject: 'BV', dept: 'Tổ Văn phòng', group: 'HĐ', vtvl: 'Bảo vệ (HĐLĐ)', rankLevel: 'HĐLĐ' },
  { id: 82, name: 'Đặng Tất Thắng', email: 'abc@gmail.com', role: 'Nhân viên', subject: 'Phục vụ', dept: 'Tổ Văn phòng', group: 'HĐ', vtvl: 'Phục vụ (HĐLĐ)', rankLevel: 'HĐLĐ' },
];

const DEPARTMENTS = [
  { name: 'Tổ Toán - Tin', code: 'TT', type: 'CM', hasCM12: false, headId: 63 },
  { name: 'Tổ Ngữ văn', code: 'NV', type: 'CM', hasCM12: true, headId: 74 },
  { name: 'Tổ Tiếng Anh', code: 'TA', type: 'CM', hasCM12: false, headId: 46 },
  { name: 'Tổ Vật lý - Công nghệ', code: 'LC', type: 'CM', hasCM12: true, headId: 21 },
  { name: 'Tổ Hóa - Sinh', code: 'HS', type: 'CM', hasCM12: false, headId: 15 },
  { name: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', code: 'SD', type: 'CM', hasCM12: false, headId: 35 },
  { name: 'Tổ Văn phòng', code: 'VP', type: 'VP', hasCM12: false, headId: 83 },
];

const ALL_DEPT_FILTERS = ['Ban Giám hiệu', ...DEPARTMENTS.map((d) => d.name)];

const MILESTONES_14 = [
  { date: '30/11/2026', title: '1. Ban hành Quy chế & phổ biến toàn trường', desc: 'Quán triệt Nghị định 233/2026/NĐ-CP và QĐ 5464/QĐ-SGDĐT.' },
  { date: '07/12/2026', title: '2. Phê duyệt Phiếu giao nhiệm vụ Quý I & II (BM 02)', desc: 'Tổ trưởng lập, Hiệu trưởng phê duyệt đủ 70đ/quý.' },
  { date: '15/12/2026', title: '3. Giao Danh mục nhiệm vụ đầu năm 07 Tổ (TC-01)', desc: 'Chốt cột 30đ hoặc 25+5đ, phân bổ CM12.' },
  { date: '25/12/2026', title: '4. Chốt điểm Quý I (01/9 – 30/11/2026)', desc: 'Hoàn tất tự chấm & thẩm định BM 03 Quý I.' },
  { date: '31/12/2026', title: '5. Cập nhật Sổ theo dõi Tổ tháng 12 (TC-03, TC-04)', desc: 'Báo cáo PHT phụ trách các nhiệm vụ chậm tiến độ.' },
  { date: '01/01/2027', title: '6. Áp dụng đồng bộ Quy định 227-QĐ/TW', desc: 'Liên thông kết quả đánh giá viên chức với đảng viên.' },
  { date: '09/03/2027', title: '7. Phê duyệt Phiếu giao nhiệm vụ Quý III (BM 02)', desc: 'Triển khai nhiệm vụ giai đoạn 01/3 – 31/5/2027.' },
  { date: '19/03/2027', title: '8. Chốt điểm Quý II & Tổng hợp B 06 tháng (BM 04)', desc: 'Tính trung bình cộng B Quý I & Quý II.' },
  { date: '31/05/2027', title: '9. Kết thúc năm đánh giá & khóa minh chứng', desc: 'Viên chức hoàn tất cập nhật minh chứng Quý III.' },
  { date: '08/06/2027', title: '10. Chốt điểm Quý III & Tính điểm B năm', desc: 'B năm = (B Quý I + B Quý II + B Quý III) ÷ 3.' },
  { date: '10/06/2027', title: '11. Chấm điểm & Công nhận xếp loại 07 Tổ (TC-05, TC-06)', desc: 'Chốt tối đa 01 tổ HTXS; làm căn cứ ràng buộc Tổ trưởng.' },
  { date: '12/06/2027', title: '12. Chấm Tiêu chí chung A / 30đ (BM 07) & BM 01', desc: 'Kiểm tra mức sáng kiến Bảng 2.3 & điều kiện A ≥ 27đ.' },
  { date: '16/06/2027', title: '13. Tổ chức Họp Tổ nhận xét, biểu quyết (BM 05)', desc: 'Đảm bảo ≥ 2/3 thành viên dự họp theo Điều 29.' },
  { date: '25/06/2027', title: '14. Quyết định xếp loại toàn trường (BM 06)', desc: 'Khống chế trần 20%–25% theo 3 nhóm & công khai.' },
];

// ============================================================================
// 2. CẤU HÌNH 6 TRỤC, TIÊU CHÍ CHUNG (BM 07) & TIÊU CHÍ TỔ (TC-01..TC-06)
// ============================================================================

const AXES_CONFIG = [
  { id: 'T1', label: 'T1. Nhiệm vụ chính', max: 25 },
  { id: 'T2', label: 'T2. Kế hoạch, hồ sơ, kiểm tra', max: 10 },
  { id: 'T3', label: 'T3. Hỗ trợ, bảo đảm chất lượng', max: 10 },
  { id: 'T4', label: 'T4. Phát triển chuyên môn', max: 10 },
  { id: 'T5', label: 'T5. Đổi mới, chuyển đổi số', max: 8 },
  { id: 'T6', label: 'T6. Báo cáo, công tác chung', max: 7 },
];

const CRITERIA_A_SCHEMA = [
  { id: '1a', group: 1, code: '1.a', label: 'Chấp hành đường lối, chủ trương của Đảng, chính sách, pháp luật của Nhà nước và quy định đơn vị', max: 1 },
  { id: '1b', group: 1, code: '1.b', label: 'Có lập trường chính trị vững vàng; giữ gìn phẩm chất đạo đức, lối sống lành mạnh', max: 1 },
  { id: '1c', group: 1, code: '1.c', label: 'Thực hiện đúng chuẩn mực đạo đức nhà giáo; trung thực, khách quan, công bằng trong đánh giá HS', max: 1 },
  { id: '1d', group: 1, code: '1.d', label: 'Không tham nhũng, tiêu cực, lãng phí; không lợi dụng vị trí công tác để vụ lợi', max: 1 },
  { id: '1đ', group: 1, code: '1.đ', label: 'Có tinh thần đoàn kết, hợp tác trong công tác', max: 1 },
  { id: '1e', group: 1, code: '1.e', label: 'Có tinh thần tự phê bình và phê bình; chủ động nhận diện hạn chế và khắc phục', max: 1 },
  { id: '1g', group: 1, code: '1.g', label: 'Chấp hành sự phân công của tổ chức; thực hiện đầy đủ chức trách, nhiệm vụ', max: 1 },
  { id: '1h', group: 1, code: '1.h', label: 'Thực hiện các quy định, quy chế, nội quy của Trường (giờ giấc, hồ sơ, quy tắc ứng xử)', max: 1 },
  { id: '1i', group: 1, code: '1.i', label: 'Thực hiện kê khai và công khai tài sản, thu nhập theo quy định (hoặc không thuộc diện kê khai)', max: 1 },
  { id: '1k', group: 1, code: '1.k', label: 'Báo cáo đầy đủ, trung thực, chính xác với cấp trên khi được yêu cầu', max: 1 },
  { id: '2a', group: 2, code: '2.a', label: 'Năng lực chuyên môn, nghiệp vụ theo yêu cầu của vị trí việc làm, chuẩn nghề nghiệp', max: 3 },
  { id: '2b', group: 2, code: '2.b', label: 'Khả năng đáp ứng nhiệm vụ thường xuyên và đột xuất', max: 2 },
  { id: '2c', group: 2, code: '2.c', label: 'Tinh thần trách nhiệm trong thực hiện nhiệm vụ', max: 3 },
  { id: '2d', group: 2, code: '2.d', label: 'Thái độ phục vụ học sinh, cha mẹ học sinh và khả năng phối hợp với đồng nghiệp', max: 2 },
  { id: '3a', group: 3, code: '3.a', label: 'Có sản phẩm, giải pháp đột phá, sáng tạo mang lại hiệu quả thiết thực (Bảng 2.3)', max: 4, isInnovation: true },
  { id: '3b', group: 3, code: '3.b', label: 'Chịu trách nhiệm trước kết quả công việc; chủ động nhận trách nhiệm khi có sai sót', max: 3 },
  { id: '3c', group: 3, code: '3.c', label: 'Chủ động đề xuất, quyết định trong phạm vi nhiệm vụ được giao; tiên phong việc mới, khó', max: 3 },
];

const DEPT_CRITERIA_A = [
  { id: 'A1.1', group: 'A1', label: 'Chấp hành chủ trương, pháp luật, quy định chuyên ngành; nội quy, quy chế của Trường' },
  { id: 'A1.2', group: 'A1', label: 'Thực hiện chỉ đạo, điều hành của Hiệu trưởng, cấp trên' },
  { id: 'A1.3', group: 'A1', label: 'Tham gia xây dựng kế hoạch phát triển; lập kế hoạch của tổ đúng hạn' },
  { id: 'A1.4', group: 'A1', label: 'Tổ chức thực hiện, kiểm tra, điều chỉnh kế hoạch của tổ' },
  { id: 'A1.5', group: 'A1', label: 'Nhận diện yêu cầu mới, chủ động thích ứng (chương trình, thi, tuyển sinh, chuyển đổi số)' },
  { id: 'A2.1', group: 'A2', label: 'Tham mưu phân công nhiệm vụ hợp lý; tham gia đánh giá viên chức đúng quy trình' },
  { id: 'A2.2', group: 'A2', label: 'Xây dựng môi trường làm việc chuyên nghiệp, minh bạch, công khai trong tổ' },
  { id: 'A2.3', group: 'A2', label: 'Bồi dưỡng, hỗ trợ chuyên môn cho thành viên' },
  { id: 'A2.4', group: 'A2', label: 'Phối hợp với các tổ, bộ phận; đoàn kết nội bộ' },
  { id: 'A2.5', group: 'A2', label: 'Kỷ luật, kỷ cương; chế độ sinh hoạt tổ (CM: ≥1 lần/2 tuần; VP: ≥1 lần/tháng)' },
  { id: 'A3.1', group: 'A3', label: 'Giải quyết công việc, phục vụ học sinh, cha mẹ học sinh đúng quy trình, thời hạn' },
  { id: 'A3.2', group: 'A3', label: 'Ứng dụng công nghệ thông tin, quản lý dữ liệu (sổ điểm, học bạ, hồ sơ điện tử)' },
  { id: 'A3.3', group: 'A3', label: 'Rà soát, kiến nghị cải tiến quy chế, quy trình nội bộ' },
  { id: 'A3.4', group: 'A3', label: 'Xác định biện pháp khắc phục hạn chế đã được chỉ ra' },
  { id: 'A3.5', group: 'A3', label: 'Thực hiện, kiểm tra kết quả khắc phục' },
];

const CM_TASKS_BASE = [
  { code: 'CM01', label: 'Xây dựng kế hoạch giáo dục của tổ; đề xuất phân công chuyên môn', product: 'Kế hoạch giáo dục tổ theo khối lớp; phương án phân công', pts25: 2, pts30: 2 },
  { code: 'CM02', label: 'Dạy học môn học, chuyên đề học tập và hoạt động giáo dục theo phân công', product: 'Số tiết, nội dung theo lớp; kết quả học tập', pts25: 6, pts30: 8 },
  { code: 'CM03', label: 'Kiểm tra, đánh giá; cập nhật, phân tích kết quả môn học', product: 'Ma trận, đặc tả, đề, đáp án; sổ điểm điện tử', pts25: 3, pts30: 4 },
  { code: 'CM04', label: 'Hỗ trợ học sinh chưa đáp ứng yêu cầu cần đạt', product: 'Danh sách, nội dung củng cố; kết quả trước/sau hỗ trợ', pts25: 2, pts30: 3 },
  { code: 'CM05', label: 'Ôn tập lớp 12 theo kế hoạch được giao', product: 'Nội dung, học liệu; buổi ôn; kết quả khảo sát', pts25: 2, pts30: 3 },
  { code: 'CM06', label: 'Bồi dưỡng học sinh giỏi; hướng dẫn nghiên cứu khoa học, kỹ thuật', product: 'Chương trình bồi dưỡng; kết quả thi/NCKH', pts25: 2, pts30: 2 },
  { code: 'CM07', label: 'Sinh hoạt chuyên môn, nghiên cứu bài học (ít nhất 01 lần/02 tuần)', product: 'Biên bản SHCM; bài học nghiên cứu & áp dụng', pts25: 2, pts30: 2 },
  { code: 'CM08', label: 'Bồi dưỡng, hỗ trợ đồng nghiệp; vận dụng kết quả bồi dưỡng', product: 'Kết quả BDTX; học liệu, phương pháp áp dụng', pts25: 1, pts30: 1 },
  { code: 'CM09', label: 'Đề xuất, khai thác học liệu, thiết bị dạy học, học liệu số', product: 'Danh mục đề xuất; sổ sử dụng thiết bị', pts25: 1, pts30: 1 },
  { code: 'CM10', label: 'Phối hợp giáo dục học sinh, hoạt động trải nghiệm, hướng nghiệp', product: 'Kết quả phần việc; thông tin phối hợp GVCN', pts25: 1, pts30: 1 },
  { code: 'CM11', label: 'Đánh giá giáo viên theo chuẩn nghề nghiệp; theo dõi, đánh giá viên chức', product: 'Điểm quý đã chấm; số liệu sơ kết, tổng kết', pts25: 1, pts30: 1 },
  { code: 'CM12', label: 'Thư viện, thiết bị, thí nghiệm, tư vấn học sinh (tổ có NV hỗ trợ)', product: 'Thiết bị/tài liệu phục vụ; sổ bàn giao', pts25: 2, pts30: 2 },
];

const VP_TASKS_BASE = [
  { code: 'VP01', label: 'Lập kế hoạch hoạt động và tổ chức sinh hoạt tổ (ít nhất 01 lần/tháng)', product: 'Kế hoạch tuần/tháng/năm; biên bản sinh hoạt', pts25: 2, pts30: 2 },
  { code: 'VP02', label: 'Tiếp nhận, đăng ký, chuyển giao, phát hành văn bản; quản lý con dấu, ký số', product: 'Sổ văn bản đến/đi; văn bản ký số tra cứu được', pts25: 4, pts30: 5 },
  { code: 'VP03', label: 'Lập, thu nhận, giao nộp, bảo quản hồ sơ và lưu trữ', product: 'Danh mục hồ sơ; hồ sơ lưu trữ sắp xếp chuẩn', pts25: 3, pts30: 4 },
  { code: 'VP04', label: 'Giáo vụ; phối hợp tổ chức kiểm tra, thi, tuyển sinh lớp 10', product: 'Hồ sơ tuyển sinh, chuyển trường, thi cử', pts25: 3, pts30: 4 },
  { code: 'VP05', label: 'Nghiệp vụ kế toán; tham mưu hồ sơ tài chính theo phân công', product: 'Chứng từ, sổ sách, báo cáo tài chính đối chiếu', pts25: 2, pts30: 2 },
  { code: 'VP06', label: 'Nghiệp vụ thủ quỹ; kiểm kê, đối chiếu sổ quỹ', product: 'Chứng từ thu chi; sổ quỹ; biên bản kiểm kê', pts25: 1, pts30: 1 },
  { code: 'VP07', label: 'Tổng hợp thống kê, rà soát dữ liệu; cập nhật cơ sở dữ liệu ngành', product: 'Biểu số liệu, CSDL ngành chính xác', pts25: 2, pts30: 3 },
  { code: 'VP08', label: 'Y tế trường học; tư vấn học sinh, hỗ trợ giáo dục hòa nhập', product: 'Hồ sơ chăm sóc sức khỏe, sơ cứu ban đầu', pts25: 2, pts30: 2 },
  { code: 'VP09', label: 'Hỗ trợ công nghệ thông tin, chuyển đổi số, xử lý sự cố', product: 'Tài khoản, phần mềm, thiết bị được hỗ trợ', pts25: 1, pts30: 1 },
  { code: 'VP10', label: 'Thư viện, thiết bị, phòng học bộ môn; theo dõi tài sản được giao', product: 'Sổ hiện trạng tài sản, bàn giao thiết bị', pts25: 2, pts30: 3 },
  { code: 'VP11', label: 'Bảo vệ, phục vụ, quản lý học sinh; bảo đảm nền nếp, an toàn', product: 'Sổ trực ca, bàn giao an ninh trật tự', pts25: 2, pts30: 2 },
  { code: 'VP12', label: 'Bồi dưỡng nghiệp vụ; tham gia đánh giá nhân sự hỗ trợ giáo dục', product: 'Sản phẩm bồi dưỡng; ý kiến đánh giá nhân sự', pts25: 1, pts30: 1 },
];

// ============================================================================
// 3. TIỆN ÍCH XUẤT EXCEL (.XLS CHUẨN HÀNH CHÍNH) & CSV (.CSV UTF-8 BOM)
// ============================================================================

const escapeCSV = (val) => {
  if (val === null || val === undefined) return '';
  const str = String(val);
  if (str.includes('"') || str.includes(',') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
};

function exportToCSV(filename, rows) {
  const csvContent = '\uFEFF' + rows.map((row) => row.map(escapeCSV).join(',')).join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename.endsWith('.csv') ? filename : `${filename}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function exportToExcel(filename, docTitle, subTitle, bodyHtml, leftSign = 'NGƯỜI LẬP BẢNG / TỔ TRƯỞNG', rightSign = 'HIỆU TRƯỞNG') {
  const html = `
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="UTF-8" />
<style>
  body { font-family: "Times New Roman", serif; font-size: 11pt; color: #111; }
  table { border-collapse: collapse; width: 100%; }
  .no-border td { border: none !important; }
  th, td { border: 1px solid #333; padding: 5px 6px; vertical-align: middle; }
  th { background-color: #dbeafe; font-weight: bold; text-align: center; }
  .text-center { text-align: center; }
  .text-right { text-align: right; }
  .font-bold { font-weight: bold; }
  .txt { mso-number-format:"\\@"; }
  .num { mso-number-format:"0\\.00"; }
  .title { font-size: 14pt; font-weight: bold; text-align: center; }
  .subtitle { font-size: 11pt; font-style: italic; text-align: center; }
</style>
</head>
<body>
  <table class="no-border" style="margin-bottom:10px;">
    <tr>
      <td colspan="4" class="text-center">
        SỞ GIÁO DỤC VÀ ĐÀO TẠO TỈNH NINH BÌNH<br/>
        <b>TRƯỜNG THPT NAM TRỰC</b>
      </td>
      <td colspan="5" class="text-center">
        <b>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</b><br/>
        <b><u>Độc lập - Tự do - Hạnh phúc</u></b>
      </td>
    </tr>
    <tr><td colspan="9">&nbsp;</td></tr>
    <tr><td colspan="9" class="title">${docTitle}</td></tr>
    <tr><td colspan="9" class="subtitle">${subTitle}</td></tr>
    <tr><td colspan="9">&nbsp;</td></tr>
  </table>
  ${bodyHtml}
  <table class="no-border" style="margin-top:18px;">
    <tr><td colspan="9">&nbsp;</td></tr>
    <tr>
      <td colspan="4" class="text-center">
        <b>${leftSign}</b><br/>
        <i>(Ký, ghi rõ họ tên)</i>
      </td>
      <td colspan="5" class="text-center">
        <i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/>
        <b>${rightSign}</b><br/>
        <i>(Ký, ghi rõ họ tên)</i>
      </td>
    </tr>
  </table>
</body>
</html>`;
  const blob = new Blob(['\uFEFF', html], { type: 'application/vnd.ms-excel;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename.endsWith('.xls') ? filename : `${filename}.xls`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ============================================================================
// 4. HÀM TÍNH TOÁN NGHIỆP VỤ CHUẨN (ĐIỀU 18, 25, 26 & BẢNG 1.5)
// ============================================================================

const round2 = (num) => Math.round((Number(num) + Number.EPSILON) * 100) / 100;

const calcKPI = (sl, cl, td, hasEvidence) => {
  if (!hasEvidence) return 0;
  return round2(Number(sl) * 0.2 + Number(cl) * 0.65 + Number(td) * 0.15);
};

const calcTaskPts = (assigned, kpi) => round2((Number(assigned) * Number(kpi)) / 100);

const calcB22FromSatisfaction = (pct) => {
  if (pct >= 95) return 4.0;
  if (pct >= 90) return 3.0;
  if (pct >= 80) return 2.0;
  if (pct >= 70) return 1.0;
  return 0.0;
};

const rankText = (code) => {
  const map = {
    HTXS: 'Hoàn thành xuất sắc nhiệm vụ',
    HTT: 'Hoàn thành tốt nhiệm vụ',
    HT: 'Hoàn thành nhiệm vụ',
    KHT: 'Không hoàn thành nhiệm vụ',
  };
  return map[code] || code;
};

const getQuarterLevel = (bPts) => {
  if (bPts >= 63) return 'HTXS';
  if (bPts >= 49) return 'HTT';
  if (bPts >= 35) return 'HT';
  return 'KHT';
};

function buildTasksForStaff(staff, q, tier) {
  const isMgr = staff.group === '1' || staff.group === 'HT';
  const isSup = staff.group === '3' || staff.group === 'HĐ';
  const sl = 100;
  const cl = tier === 'excellent' ? 100 : tier === 'good_high' ? 95 : 90;
  const td = tier === 'excellent' ? 100 : 90;

  if (isMgr) {
    return [
      { id: `${staff.id}_q${q}_1`, axis: 'T1', code: 'TC1', name: `Quản lý, điều hành hoạt động ${staff.dept} & kiểm tra hồ sơ`, assigned: 10, evidence: `https://drive.google.com/namtruc/tc03-q${q}`, hasEvidence: true, selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '' },
      { id: `${staff.id}_q${q}_2`, axis: 'T1', code: staff.dept === 'Tổ Văn phòng' ? 'KT1' : 'GD1', name: staff.dept === 'Tổ Văn phòng' ? 'Nghiệp vụ kế toán, lập báo cáo tài chính, quyết toán' : `Giảng dạy bộ môn ${staff.subject} theo định mức tiết dạy`, assigned: 15, evidence: `https://vnedu.vn/namtruc/so-dau-bai-q${q}`, hasEvidence: true, selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '' },
      { id: `${staff.id}_q${q}_3`, axis: 'T2', code: 'TC2', name: 'Duyệt đề kiểm tra, thẩm định chấm điểm KPI quý của thành viên tổ', assigned: 10, evidence: `https://drive.google.com/namtruc/bm02-03-q${q}`, hasEvidence: true, selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '' },
      { id: `${staff.id}_q${q}_4`, axis: 'T3', code: 'TC3', name: staff.dept === 'Tổ Văn phòng' ? 'Đảm bảo cơ sở vật chất, chế độ chính sách toàn trường' : 'Chỉ đạo & trực tiếp ôn tập lớp 12, bồi dưỡng HSG, phụ đạo', assigned: 10, evidence: `https://drive.google.com/namtruc/chat-luong-q${q}`, hasEvidence: true, selfSL: sl, selfCL: tier === 'excellent' ? 100 : 90, selfTD: 100, evalSL: sl, evalCL: tier === 'excellent' ? 100 : 90, evalTD: 100, note: '' },
      { id: `${staff.id}_q${q}_5`, axis: 'T4', code: 'TC4', name: 'Chủ trì sinh hoạt tổ định kỳ, dự giờ, bồi dưỡng thường xuyên', assigned: 10, evidence: `https://drive.google.com/namtruc/shcm-q${q}`, hasEvidence: true, selfSL: sl, selfCL: 90, selfTD: 100, evalSL: sl, evalCL: 90, evalTD: 100, note: '' },
      { id: `${staff.id}_q${q}_6`, axis: 'T5', code: 'TC5', name: 'Tổ chức nghiên cứu bài học, kho học liệu số & sáng kiến quản lý', assigned: 8, evidence: `https://drive.google.com/namtruc/hoc-lieu-so`, hasEvidence: true, selfSL: sl, selfCL: tier === 'excellent' ? 100 : 90, selfTD: 90, evalSL: sl, evalCL: tier === 'excellent' ? 100 : 90, evalTD: 90, note: '' },
      { id: `${staff.id}_q${q}_7`, axis: 'T6', code: 'TC6', name: 'Báo cáo sơ kết/tổng kết tổ, coi thi và công tác chung', assigned: 7, evidence: `https://drive.google.com/namtruc/bao-cao-q${q}`, hasEvidence: true, selfSL: sl, selfCL: 90, selfTD: 100, evalSL: sl, evalCL: 90, evalTD: 100, note: '' },
    ];
  }

  if (isSup) {
    return [
      { id: `${staff.id}_q${q}_1`, axis: 'T1', code: 'HT1', name: `Thực hiện nhiệm vụ chuyên trách vị trí ${staff.vtvl}`, assigned: 25, evidence: `https://drive.google.com/namtruc/nhat-ky-q${q}`, hasEvidence: true, selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '' },
      { id: `${staff.id}_q${q}_2`, axis: 'T2', code: 'HT2', name: 'Lập kế hoạch, cập nhật sổ sách, hồ sơ lưu trữ đúng quy định', assigned: 10, evidence: `https://drive.google.com/namtruc/ho-so-vp`, hasEvidence: true, selfSL: sl, selfCL: 90, selfTD: 100, evalSL: sl, evalCL: 90, evalTD: 100, note: '' },
      { id: `${staff.id}_q${q}_3`, axis: 'T3', code: 'HT3', name: 'Phối hợp phục vụ hoạt động dạy học, thi cử và học sinh', assigned: 10, evidence: `https://drive.google.com/namtruc/phuc-vu-q${q}`, hasEvidence: true, selfSL: sl, selfCL: 90, selfTD: 90, evalSL: sl, evalCL: 90, evalTD: 90, note: '' },
      { id: `${staff.id}_q${q}_4`, axis: 'T4', code: 'HT4', name: 'Tham gia sinh hoạt tổ, bồi dưỡng nghiệp vụ vị trí việc làm', assigned: 10, evidence: `https://drive.google.com/namtruc/bdnv`, hasEvidence: true, selfSL: sl, selfCL: 90, selfTD: 90, evalSL: sl, evalCL: 90, evalTD: 90, note: '' },
      { id: `${staff.id}_q${q}_5`, axis: 'T5', code: 'HT5', name: 'Ứng dụng phần mềm quản lý, số hóa hồ sơ và cải tiến quy trình', assigned: 8, evidence: `https://drive.google.com/namtruc/so-hoa`, hasEvidence: true, selfSL: sl, selfCL: 90, selfTD: 90, evalSL: sl, evalCL: 90, evalTD: 90, note: '' },
      { id: `${staff.id}_q${q}_6`, axis: 'T6', code: 'HT6', name: 'Báo cáo thống kê định kỳ/đột xuất và trực bảo đảm an toàn', assigned: 7, evidence: `https://drive.google.com/namtruc/lich-truc`, hasEvidence: true, selfSL: sl, selfCL: 90, selfTD: 100, evalSL: sl, evalCL: 90, evalTD: 100, note: '' },
    ];
  }

  return [
    { id: `${staff.id}_q${q}_1`, axis: 'T1', code: 'PT1', name: `Giảng dạy môn ${staff.subject} theo phân công TKB (định mức 17 tiết/tuần)`, assigned: 18, evidence: `https://vnedu.vn/namtruc/so-dau-bai-q${q}`, hasEvidence: true, selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '' },
    { id: `${staff.id}_q${q}_2`, axis: 'T1', code: 'PT2', name: 'Công tác chủ nhiệm lớp / Hoạt động giáo dục & trải nghiệm', assigned: 7, evidence: `https://drive.google.com/namtruc/chu-nhiem-q${q}`, hasEvidence: true, selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '' },
    { id: `${staff.id}_q${q}_3`, axis: 'T2', code: 'CL1', name: 'Ra đề, coi, chấm kiểm tra định kỳ và nhập sổ điểm điện tử đúng mốc', assigned: 10, evidence: `https://vnedu.vn/namtruc/so-diem-q${q}`, hasEvidence: true, selfSL: sl, selfCL: tier === 'excellent' ? 100 : 90, selfTD: 100, evalSL: sl, evalCL: tier === 'excellent' ? 100 : 90, evalTD: 100, note: '' },
    { id: `${staff.id}_q${q}_4`, axis: 'T3', code: 'CL2', name: 'Ôn tập lớp 12 / Bồi dưỡng HSG / Phụ đạo học sinh chưa đạt', assigned: 10, evidence: `https://drive.google.com/namtruc/phu-dao-q${q}`, hasEvidence: true, selfSL: sl, selfCL: tier === 'excellent' ? 100 : 90, selfTD: 90, evalSL: sl, evalCL: tier === 'excellent' ? 100 : 90, evalTD: 90, note: '' },
    { id: `${staff.id}_q${q}_5`, axis: 'T4', code: 'TX1', name: 'Sinh hoạt chuyên môn (≥1 lần/2 tuần), BDTX & sử dụng thiết bị', assigned: 10, evidence: `https://drive.google.com/namtruc/shcm-q${q}`, hasEvidence: true, selfSL: sl, selfCL: 90, selfTD: 100, evalSL: sl, evalCL: 90, evalTD: 100, note: '' },
    { id: `${staff.id}_q${q}_6`, axis: 'T5', code: 'SC1', name: 'Nghiên cứu bài học, xây dựng học liệu số & viết sáng kiến', assigned: 8, evidence: `https://drive.google.com/namtruc/hoc-lieu-so`, hasEvidence: true, selfSL: sl, selfCL: tier === 'excellent' ? 100 : 90, selfTD: 90, evalSL: sl, evalCL: tier === 'excellent' ? 100 : 90, evalTD: 90, note: '' },
    { id: `${staff.id}_q${q}_7`, axis: 'T6', code: 'TX2', name: 'Báo cáo thống kê chất lượng, coi thi và công tác chung', assigned: 7, evidence: `https://drive.google.com/namtruc/coi-thi-q${q}`, hasEvidence: true, selfSL: sl, selfCL: 90, selfTD: 100, evalSL: sl, evalCL: 90, evalTD: 100, note: '' },
  ];
}

function createInitialEvaluations() {
  const topMgrIds = new Set([2, 63, 35, 15]);
  const topTeacherIds = new Set([4, 10, 12, 14, 17, 22, 39, 45, 53, 58, 60, 66, 67, 75]);

  const data = {};
  STAFF_DATA.forEach((s) => {
    const tier = topMgrIds.has(s.id) || topTeacherIds.has(s.id) ? 'excellent' : s.id % 2 === 0 ? 'good_high' : 'good_mid';
    const criteriaA = {};
    CRITERIA_A_SCHEMA.forEach((c) => {
      if (c.isInnovation) {
        if (tier === 'excellent') {
          criteriaA[c.id] = [2, 63, 4, 10, 14, 39, 53, 58, 66].includes(s.id) ? 4 : 3;
        } else if (tier === 'good_high') {
          criteriaA[c.id] = 2;
        } else {
          criteriaA[c.id] = 1;
        }
      } else {
        if (tier === 'excellent') criteriaA[c.id] = 'TOT';
        else if (tier === 'good_high') criteriaA[c.id] = c.id === '2d' ? 'KHA' : 'TOT';
        else criteriaA[c.id] = ['2d', '3c'].includes(c.id) ? 'KHA' : 'TOT';
      }
    });

    data[s.id] = {
      rankLevel: s.rankLevel,
      quarters: {
        1: buildTasksForStaff(s, 1, tier),
        2: buildTasksForStaff(s, 2, tier),
        3: buildTasksForStaff(s, 3, tier),
      },
      overrideQ: { 1: null, 2: null, 3: null },
      criteriaA,
    };
  });
  return data;
}

function createInitialDeptEvaluations() {
  const map = {};
  DEPARTMENTS.forEach((dept) => {
    const isTopDept = dept.name === 'Tổ Sử - Địa - GDKT&PL - TD - QPAN';
    const scoresA = {};
    DEPT_CRITERIA_A.forEach((c, idx) => {
      scoresA[c.id] = isTopDept ? 4 : idx % 4 === 0 ? 3 : 4;
    });

    const base = dept.type === 'VP' ? VP_TASKS_BASE : CM_TASKS_BASE;
    const tasksB1 = base
      .filter((t) => !(dept.type === 'CM' && !dept.hasCM12 && t.code === 'CM12'))
      .map((t, idx) => {
        let pts25 = t.pts25;
        let pts30 = t.pts30;
        if (dept.type === 'CM' && !dept.hasCM12 && (t.code === 'CM04' || t.code === 'CM05')) {
          pts25 += 1;
          pts30 += 1;
        }
        const ratio = isTopDept ? 1.0 : idx % 3 === 0 ? 0.85 : 1.0;
        return {
          ...t,
          pts25,
          pts30,
          achieved25: round2(pts25 * ratio),
          achieved30: round2(pts30 * ratio),
          onTime: true,
          exceeded: isTopDept ? idx < 5 : idx < 2,
          level: isTopDept ? 4 : idx % 3 === 0 ? 3 : 4,
          evidenceCode: `${dept.code}-${t.code}-01`,
        };
      });

    map[dept.name] = {
      useCol25: false,
      b1_2: 0,
      scoresA,
      tasksB1,
      b2_1: isTopDept ? 11.5 : 10.0,
      satisfactionPct: isTopDept ? 96 : 86,
      b2_3: isTopDept ? 4.0 : 3.0,
      b3_1: 4.5,
      b3_2: 4.5,
      b4_1: 2.5,
      b4_2: 2.5,
      b4_3: isTopDept ? 4.0 : 3.0,
      evidences: [
        {
          id: 1,
          code: `${dept.code}-A1.3-01`,
          name: `Kế hoạch giáo dục / công tác năm học 2026 - 2027 của ${dept.name}`,
          date: '15/09/2026',
          location: 'Google Drive Tổ / Văn phòng',
          criteria: 'A1.3, B1.1',
          note: 'Đã được Hiệu trưởng phê duyệt đúng hạn',
        },
        {
          id: 2,
          code: `${dept.code}-A2.5-01`,
          name: `Sổ biên bản sinh hoạt định kỳ và chuyên đề nghiên cứu bài học`,
          date: '31/05/2027',
          location: 'Hồ sơ điện tử Tổ',
          criteria: 'A2.5, B4.1',
          note: 'Đảm bảo đúng tần suất theo Quy chế',
        },
        {
          id: 3,
          code: `${dept.code}-B2.2-01`,
          name: `Tổng hợp phiếu khảo sát mức độ hài lòng của học sinh và cha mẹ học sinh`,
          date: '25/05/2027',
          location: 'Hệ thống khảo sát Trường',
          criteria: 'B2.2',
          note: `Tỷ lệ hài lòng đạt ${isTopDept ? 96 : 86}%`,
        },
      ],
      tc02Advantages: `Tập thể ${dept.name} đoàn kết, chấp hành nghiêm quy chế chuyên môn; 100% thành viên cập nhật sổ điểm điện tử, học bạ số và minh chứng KPI đúng tiến độ.`,
      tc02Limitations: 'Một số chuyên đề đổi mới phương pháp dạy học và khai thác học liệu số cần tiếp tục nhân rộng đồng đều hơn giữa các nhóm bộ môn.',
      tc02PhtComment: `Nhất trí với kết quả tự chấm điểm và hồ sơ minh chứng kèm theo của ${dept.name}.`,
    };
  });
  return map;
}

function createInitialMeetings() {
  const map = {};
  DEPARTMENTS.forEach((dept) => {
    const head = STAFF_DATA.find((s) => s.id === dept.headId);
    const members = STAFF_DATA.filter((s) => s.dept === dept.name && s.group !== 'HT');
    const secretary = members.find((m) => m.id !== dept.headId) || members[0];
    map[dept.name] = {
      date: '15/06/2027',
      timeStart: '14 giờ 00',
      timeEnd: '16 giờ 30',
      location: `Phòng họp ${dept.name} - Trường THPT Nam Trực`,
      chairName: head ? head.name : '',
      chairRole: head ? head.role : 'Tổ trưởng',
      secretaryName: secretary ? secretary.name : '',
      presentCount: members.length,
      absentReason: 'Không',
      invitedGuests: 'Đại diện Ban Giám hiệu phụ trách tổ',
      otherOpinions: 'Tập thể tổ nhất trí cao với kết quả tổng hợp điểm năm và mức xếp loại đề xuất.',
      agreedCount: members.length,
      memberRows: {},
    };
  });
  return map;
}

function createInitialProfiles() {
  const map = {};
  STAFF_DATA.forEach((s) => {
    map[s.id] = { email: s.email, pin: '123456' };
  });
  return map;
}

class ErrorBoundary extends React.Component {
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
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 font-sans">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-rose-200 space-y-4 text-center">
            <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto font-bold text-xl">!</div>
            <h2 className="text-base font-bold text-slate-800">Hệ thống phát hiện dữ liệu cũ chưa tương thích</h2>
            <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded border border-slate-200 font-mono break-all">
              {this.state.errorMsg}
            </p>
            <button
              onClick={() => {
                try {
                  localStorage.clear();
                } catch (e) {
                  // ignore
                }
                window.location.reload();
              }}
              className="w-full py-2.5 rounded-xl bg-[#1e3a5f] hover:bg-[#162d4a] text-white font-bold text-xs shadow"
            >
              Xóa bộ nhớ tạm & Khởi động lại hệ thống
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const STORAGE_KEY = 'namtruc_kpi_2026_2027_v2';
const CLOUD_URL_KEY = 'namtruc_kpi_cloud_url_v1';
const USER_SESSION_KEY = 'namtruc_kpi_user_session_v1';

// Dán trực tiếp đường dẫn Web App Google Apps Script của trường vào cặp dấu nháy bên dưới (hoặc cấu hình ngay trong giao diện web)
const DEFAULT_CLOUD_API_URL = 'https://script.google.com/macros/s/AKfycbxfBqD0ki3X19YJO4lzpy8_oYMtxsYijbyYD0Dl6PwQYeBWMsGX64ZAA6ukKkub1MPV/exec';

const GAS_BACKEND_TEMPLATE = [
  '// MÃ NGUỒN GOOGLE APPS SCRIPT - CƠ SỞ DỮ LIỆU TẬP TRUNG KPI THPT NAM TRỰC',
  'function doGet(e) {',
  '  var sheet = getOrCreateSheet_();',
  '  var data = sheet.getDataRange().getValues();',
  '  var records = {};',
  '  for (var i = 1; i < data.length; i++) {',
  '    var key = data[i][0];',
  '    var rawJson = data[i][3];',
  '    if (key && rawJson) {',
  '      try { records[key] = JSON.parse(rawJson); } catch (err) {}',
  '    }',
  '  }',
  '  return ContentService.createTextOutput(JSON.stringify({ ok: true, records: records }))',
  '    .setMimeType(ContentService.MimeType.JSON);',
  '}',
  '',
  'function doPost(e) {',
  '  var lock = LockService.getScriptLock();',
  '  lock.waitLock(15000);',
  '  try {',
  '    var body = JSON.parse(e.postData.contents);',
  '    var sheet = getOrCreateSheet_();',
  '    var data = sheet.getDataRange().getValues();',
  '    var rowIndexMap = {};',
  '    for (var i = 1; i < data.length; i++) {',
  '      rowIndexMap[data[i][0]] = i + 1;',
  '    }',
  '    var nowStr = Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm:ss");',
  '    if (body.action === "saveRecord") {',
  '      upsertRow_(sheet, rowIndexMap, body.record_key, body.updated_by || "", nowStr, JSON.stringify(body.json_data));',
  '    } else if (body.action === "saveBatch" && body.records) {',
  '      var keys = Object.keys(body.records);',
  '      for (var k = 0; k < keys.length; k++) {',
  '        var rKey = keys[k];',
  '        upsertRow_(sheet, rowIndexMap, rKey, body.updated_by || "Admin", nowStr, JSON.stringify(body.records[rKey]));',
  '      }',
  '    }',
  '    return ContentService.createTextOutput(JSON.stringify({ ok: true, updatedAt: nowStr }))',
  '      .setMimeType(ContentService.MimeType.JSON);',
  '  } finally {',
  '    lock.releaseLock();',
  '  }',
  '}',
  '',
  'function getOrCreateSheet_() {',
  '  var ss = SpreadsheetApp.getActiveSpreadsheet();',
  '  var sheet = ss.getSheetByName("KPI_Database");',
  '  if (!sheet) {',
  '    sheet = ss.insertSheet("KPI_Database");',
  '    sheet.appendRow(["record_key", "updated_by", "updated_at", "json_data"]);',
  '    sheet.setFrozenRows(1);',
  '  }',
  '  return sheet;',
  '}',
  '',
  'function upsertRow_(sheet, rowIndexMap, key, updatedBy, updatedAt, jsonStr) {',
  '  var rowIdx = rowIndexMap[key];',
  '  if (rowIdx) {',
  '    sheet.getRange(rowIdx, 2, 1, 3).setValues([[updatedBy, updatedAt, jsonStr]]);',
  '  } else {',
  '    sheet.appendRow([key, updatedBy, updatedAt, jsonStr]);',
  '  }',
  '}',
].join('\n');

export function AppContent() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [quotaMode, setQuotaMode] = useState(20);

  const loadSaved = (key, fallbackFn) => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed[key] && typeof parsed[key] === 'object') return parsed[key];
      }
    } catch (e) {
      // ignore storage errors
    }
    return fallbackFn();
  };

  const [evaluations, setEvaluations] = useState(() => {
    const base = createInitialEvaluations();
    const saved = loadSaved('evaluations', () => ({}));
    STAFF_DATA.forEach((s) => {
      if (saved[s.id] && saved[s.id].quarters && saved[s.id].criteriaA) {
        base[s.id] = { ...base[s.id], ...saved[s.id] };
      }
    });
    return base;
  });

  const [deptEvals, setDeptEvals] = useState(() => {
    const base = createInitialDeptEvaluations();
    const saved = loadSaved('deptEvals', () => ({}));
    DEPARTMENTS.forEach((d) => {
      if (saved[d.name] && saved[d.name].scoresA && Array.isArray(saved[d.name].tasksB1)) {
        base[d.name] = { ...base[d.name], ...saved[d.name] };
      }
    });
    return base;
  });

  const [meetings, setMeetings] = useState(() => {
    const base = createInitialMeetings();
    const saved = loadSaved('meetings', () => ({}));
    DEPARTMENTS.forEach((d) => {
      if (saved[d.name] && typeof saved[d.name] === 'object') {
        base[d.name] = { ...base[d.name], ...saved[d.name], memberRows: saved[d.name].memberRows || {} };
      }
    });
    return base;
  });

  const [bm01Notes, setBm01Notes] = useState(() => loadSaved('bm01Notes', () => ({})));
  const [staffProfiles, setStaffProfiles] = useState(() => {
    const initial = createInitialProfiles();
    const saved = loadSaved('staffProfiles', () => ({}));
    const merged = { ...initial };
    STAFF_DATA.forEach((s) => {
      if (saved[s.id]) {
        const savedEmail = saved[s.id].email || '';
        const isOldPlaceholder = savedEmail.endsWith('@namdinh.edu.vn');
        merged[s.id] = {
          email: !savedEmail || isOldPlaceholder ? s.email : savedEmail,
          pin: saved[s.id].pin || '123456',
        };
      }
    });
    return merged;
  });

  const [currentUserId, setCurrentUserId] = useState(() => {
    try {
      const savedId = localStorage.getItem(USER_SESSION_KEY);
      if (savedId === 'LOGGED_OUT') return null;
      return savedId ? Number(savedId) : 1;
    } catch (e) {
      return 1;
    }
  });
  const [loginEmailInput, setLoginEmailInput] = useState('');
  const [loginPinInput, setLoginPinInput] = useState('123456');
  const [loginDeptPick, setLoginDeptPick] = useState('Ban Giám hiệu');
  const [loginError, setLoginError] = useState('');

  const [cloudUrl, setCloudUrl] = useState(() => {
    try {
      return localStorage.getItem(CLOUD_URL_KEY) || DEFAULT_CLOUD_API_URL;
    } catch (e) {
      return DEFAULT_CLOUD_API_URL;
    }
  });
  const [syncStatus, setSyncStatus] = useState(cloudUrl ? 'syncing' : 'local');
  const [lastSyncTime, setLastSyncTime] = useState('');
  const [cloudModalOpen, setCloudModalOpen] = useState(false);
  const [cloudSubTab, setCloudSubTab] = useState('connect');
  const [cloudDiagResult, setCloudDiagResult] = useState(null);
  const [bulkEmailText, setBulkEmailText] = useState('');
  const [profileSearch, setProfileSearch] = useState('');
  const [newPinInput, setNewPinInput] = useState('');

  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [exportCenterOpen, setExportCenterOpen] = useState(false);
  const [printModal, setPrintModal] = useState(null);
  const [toast, setToast] = useState(null);

  // State Phân hệ 2 (KPI Quý)
  const [qDept, setQDept] = useState('Tổ Sử - Địa - GDKT&PL - TD - QPAN');
  const [qStaffId, setQStaffId] = useState(39);
  const [qNum, setQNum] = useState(2);

  // State Phân hệ 3 (Xếp loại năm)
  const [annualSubTab, setAnnualSubTab] = useState('bm07');
  const [bm04Dept, setBm04Dept] = useState('Tổ Sử - Địa - GDKT&PL - TD - QPAN');
  const [filterGroup, setFilterGroup] = useState('ALL');
  const [filterDept, setFilterDept] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // State Phân hệ 4 (Biên bản họp tổ BM 05)
  const [meetingDept, setMeetingDept] = useState('Tổ Sử - Địa - GDKT&PL - TD - QPAN');

  // State Phân hệ 5 (Đánh giá Tổ)
  const [selectedDeptName, setSelectedDeptName] = useState('Tổ Sử - Địa - GDKT&PL - TD - QPAN');
  const [deptSubTab, setDeptSubTab] = useState('tc01_03');

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3500);
  }, []);

  const currentUser = useMemo(
    () => (currentUserId ? STAFF_DATA.find((s) => s.id === currentUserId) || null : null),
    [currentUserId]
  );

  // Vai trò thực tế suy ra tự động từ tài khoản đăng nhập
  const viewRole = useMemo(() => {
    if (!currentUser) return 'Viên chức';
    if (currentUser.role === 'HT' || currentUser.role === 'PHT') return 'Hiệu trưởng';
    if (currentUser.role === 'TTCM' || currentUser.role === 'TTVP' || currentUser.role === 'TPCM') return 'Tổ trưởng';
    return 'Viên chức';
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ evaluations, deptEvals, meetings, bm01Notes, staffProfiles })
      );
    } catch (e) {
      // ignore quota errors
    }
  }, [evaluations, deptEvals, meetings, bm01Notes, staffProfiles]);

  // Đồng bộ từng bản ghi lên Google Sheets
  const pushRecordToCloud = useCallback(
    async (recordKey, jsonData) => {
      if (!cloudUrl) return;
      setSyncStatus('syncing');
      try {
        const res = await fetch(cloudUrl, {
          method: 'POST',
          redirect: 'follow',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'saveRecord',
            record_key: recordKey,
            updated_by: currentUser ? (staffProfiles[currentUser.id]?.email || currentUser.name) : 'Guest',
            json_data: jsonData,
          }),
        });
        const text = await res.text();
        const data = JSON.parse(text);
        if (data && data.ok) {
          setSyncStatus('synced');
          setLastSyncTime(data.updatedAt || new Date().toLocaleTimeString('vi-VN'));
        } else {
          setSyncStatus('error');
        }
      } catch (err) {
        setSyncStatus('error');
      }
    },
    [cloudUrl, currentUser, staffProfiles]
  );

  const pullAllFromCloud = useCallback(
    async (silent = false) => {
      if (!cloudUrl) {
        setSyncStatus('local');
        return;
      }
      setSyncStatus('syncing');
      try {
        const sep = cloudUrl.includes('?') ? '&' : '?';
        const res = await fetch(`${cloudUrl}${sep}action=loadAll&t=${Date.now()}`, {
          method: 'GET',
          redirect: 'follow',
        });
        const text = await res.text();
        const data = JSON.parse(text);
        if (data && data.ok && data.records) {
          const recs = data.records;
          setEvaluations((prev) => {
            const next = { ...prev };
            Object.keys(recs).forEach((k) => {
              if (k.startsWith('staff_')) {
                const sid = Number(k.replace('staff_', ''));
                if (recs[k]?.eval) next[sid] = recs[k].eval;
              }
            });
            return next;
          });
          setBm01Notes((prev) => {
            const next = { ...prev };
            Object.keys(recs).forEach((k) => {
              if (k.startsWith('staff_')) {
                const sid = Number(k.replace('staff_', ''));
                if (recs[k]?.bm01) next[sid] = recs[k].bm01;
              }
            });
            return next;
          });
          setDeptEvals((prev) => {
            const next = { ...prev };
            Object.keys(recs).forEach((k) => {
              if (k.startsWith('dept_')) {
                const dName = k.replace('dept_', '');
                if (recs[k]) next[dName] = recs[k];
              }
            });
            return next;
          });
          setMeetings((prev) => {
            const next = { ...prev };
            Object.keys(recs).forEach((k) => {
              if (k.startsWith('meeting_')) {
                const dName = k.replace('meeting_', '');
                if (recs[k]) next[dName] = recs[k];
              }
            });
            return next;
          });
          if (recs.config_profiles) {
            setStaffProfiles((prev) => ({ ...prev, ...recs.config_profiles }));
          }
          if (recs.config_quota && (recs.config_quota === 20 || recs.config_quota === 25)) {
            setQuotaMode(recs.config_quota);
          }
          setSyncStatus('synced');
          setLastSyncTime(new Date().toLocaleTimeString('vi-VN'));
          if (!silent) showToast('Đã đồng bộ dữ liệu mới nhất từ Google Sheets!');
        } else {
          setSyncStatus('error');
        }
      } catch (err) {
        setSyncStatus('error');
        if (!silent) showToast('Lỗi kết nối Google Sheets! Bấm vào nút Trạng thái Cloud để xem chi tiết lỗi.');
      }
    },
    [cloudUrl, showToast]
  );

  // Công cụ chẩn đoán chính xác lỗi kết nối Google Sheets
  const handleDiagnoseCloud = async () => {
    const url = cloudUrl.trim();
    if (!url) {
      setCloudDiagResult({
        ok: false,
        title: 'Chưa nhập đường dẫn Web App',
        detail: 'Bạn chưa dán đường dẫn Google Apps Script (/exec) vào ô phía trên.',
      });
      return;
    }
    if (url.includes('docs.google.com/spreadsheets')) {
      setCloudDiagResult({
        ok: false,
        title: 'Dán nhầm đường dẫn file Google Sheets!',
        detail: 'Đường dẫn này là link của bảng tính. Bạn cần vào menu Tiện ích mở rộng → Apps Script → Triển khai → Ứng dụng web để lấy link có dạng https://script.google.com/macros/s/.../exec',
      });
      return;
    }
    if (url.includes('/edit') || url.includes('script.google.com/home')) {
      setCloudDiagResult({
        ok: false,
        title: 'Dán nhầm đường dẫn trình soạn thảo code!',
        detail: 'Hãy bấm nút màu xanh "Triển khai (Deploy)" → "Tùy chọn triển khai mới" → chọn loại "Ứng dụng web" để lấy link kết thúc bằng /exec.',
      });
      return;
    }
    if (!url.startsWith('https://script.google.com/macros/s/') || !url.endsWith('/exec')) {
      setCloudDiagResult({
        ok: false,
        title: 'Định dạng URL chưa đúng chuẩn /exec',
        detail: 'Link Web App đúng bắt buộc phải bắt đầu bằng https://script.google.com/macros/s/ và kết thúc bằng /exec (không dùng link /dev).',
      });
      return;
    }

    setSyncStatus('syncing');
    setCloudDiagResult({ ok: null, title: 'Đang kiểm tra kết nối tới máy chủ Google...', detail: 'Vui lòng chờ 2–3 giây...' });
    try {
      const res = await fetch(`${url}?action=loadAll&t=${Date.now()}`, { method: 'GET', redirect: 'follow' });
      const text = await res.text();
      if (text.trim().startsWith('<!DOCTYPE') || text.trim().startsWith('<html') || text.includes('ServiceLogin')) {
        setSyncStatus('error');
        setCloudDiagResult({
          ok: false,
          title: 'Google đang chặn quyền truy cập (Yêu cầu đăng nhập)!',
          detail: 'Nguyên nhân: (1) Mục "Ai có quyền truy cập" chưa chọn "Bất kỳ ai (Anyone)", HOẶC (2) Bạn đang tạo Apps Script bằng email trường (@namdinh.edu.vn) bị quản trị viên khóa chia sẻ công khai. Hãy tạo lại file Google Sheets bằng Gmail cá nhân (@gmail.com) và chọn "Bất kỳ ai (Anyone)"!',
        });
        return;
      }
      const data = JSON.parse(text);
      if (data && data.ok) {
        setSyncStatus('synced');
        setLastSyncTime(new Date().toLocaleTimeString('vi-VN'));
        const count = Object.keys(data.records || {}).length;
        setCloudDiagResult({
          ok: true,
          title: 'Kết nối Google Sheets THÀNH CÔNG 100%!',
          detail: `Hệ thống đã liên thông thành công với sheet "KPI_Database" (hiện có ${count} bản ghi). Nếu đây là lần đầu cài đặt, bạn hãy bấm nút xanh "Đẩy 84 hồ sơ lên Cloud" ngay bên cạnh!`,
        });
      } else {
        setSyncStatus('error');
        setCloudDiagResult({
          ok: false,
          title: 'Apps Script trả về phản hồi không hợp lệ',
          detail: 'Hãy kiểm tra lại xem bạn đã dán đủ toàn bộ mã nguồn Apps Script (gồm cả hàm doGet và doPost) và bấm Lưu (Ctrl+S) chưa.',
        });
      }
    } catch (err) {
      setSyncStatus('error');
      setCloudDiagResult({
        ok: false,
        title: 'Trình duyệt bị chặn CORS khi gọi sang Google Apps Script',
        detail: 'Nguyên nhân phổ biến nhất: Bạn tạo file Google Sheets bằng tài khoản ngành (@namdinh.edu.vn) nên bị chặn truy cập từ tên miền ngoài, HOẶC mục "Ai có quyền truy cập" đang để "Chỉ mình tôi". Giải pháp chắc chắn 100%: Tạo file Google Sheets mới bằng Gmail cá nhân (@gmail.com), triển khai với quyền "Bất kỳ ai (Anyone)" và dán link /exec mới vào đây.',
      });
    }
  };

  const pushAllToCloud = async () => {
    if (!cloudUrl) {
      showToast('Vui lòng dán đường dẫn Google Apps Script Web App trước!');
      return;
    }
    setSyncStatus('syncing');
    try {
      const records = {
        config_profiles: staffProfiles,
        config_quota: quotaMode,
      };
      STAFF_DATA.forEach((s) => {
        records[`staff_${s.id}`] = { eval: evaluations[s.id], bm01: bm01Notes[s.id] || {} };
      });
      DEPARTMENTS.forEach((d) => {
        records[`dept_${d.name}`] = deptEvals[d.name];
        records[`meeting_${d.name}`] = meetings[d.name];
      });

      const res = await fetch(cloudUrl, {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'saveBatch',
          updated_by: currentUser ? (staffProfiles[currentUser.id]?.email || currentUser.name) : 'Admin',
          records,
        }),
      });
      const text = await res.text();
      const data = JSON.parse(text);
      if (data && data.ok) {
        setSyncStatus('synced');
        setLastSyncTime(data.updatedAt || new Date().toLocaleTimeString('vi-VN'));
        setCloudDiagResult({
          ok: true,
          title: 'Đã đồng bộ toàn bộ 84 hồ sơ CBGV & 07 Tổ lên Google Sheets!',
          detail: `Thời điểm cập nhật: ${data.updatedAt}. Mở file Google Sheets của bạn sẽ thấy tab "KPI_Database" đã có đầy đủ dữ liệu.`,
        });
        showToast('Đã đồng bộ toàn bộ 84 hồ sơ CBGV và 07 Tổ lên Google Sheets!');
      } else {
        setSyncStatus('error');
      }
    } catch (e) {
      setSyncStatus('error');
      handleDiagnoseCloud();
    }
  };

  useEffect(() => {
    if (cloudUrl) {
      pullAllFromCloud(true);
    } else {
      setSyncStatus('local');
    }
  }, [cloudUrl, pullAllFromCloud]);

  const handleResetAllData = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      // ignore
    }
    setEvaluations(createInitialEvaluations());
    setDeptEvals(createInitialDeptEvaluations());
    setMeetings(createInitialMeetings());
    setBm01Notes({});
    setStaffProfiles(createInitialProfiles());
    setResetConfirmOpen(false);
    showToast('Đã khôi phục toàn bộ dữ liệu gốc năm học 2026 - 2027!');
  };

  // Tự động khóa đúng hồ sơ cá nhân khi đăng nhập với vai trò Giáo viên / Nhân viên
  useEffect(() => {
    if (currentUser && viewRole === 'Viên chức') {
      setQDept(currentUser.dept);
      setQStaffId(currentUser.id);
    }
  }, [currentUser, viewRole]);

  const handleSelectQDept = (deptName) => {
    setQDept(deptName);
    const first = STAFF_DATA.find((s) => s.dept === deptName);
    if (first) setQStaffId(first.id);
  };

  const staffInQDept = useMemo(() => STAFF_DATA.filter((s) => s.dept === qDept), [qDept]);
  const activeStaff = useMemo(
    () => STAFF_DATA.find((s) => s.id === qStaffId) || staffInQDept[0] || STAFF_DATA[0],
    [qStaffId, staffInQDept]
  );
  const activeStaffEval = evaluations[activeStaff?.id];
  const activeTasks = activeStaffEval?.quarters[qNum] || [];

  const qTotals = useMemo(() => {
    let assigned = 0;
    let selfPts = 0;
    let evalPts = 0;
    const byAxis = {};
    AXES_CONFIG.forEach((ax) => {
      byAxis[ax.id] = { assigned: 0, evalPts: 0 };
    });

    activeTasks.forEach((t) => {
      const a = Number(t.assigned || 0);
      const sK = calcKPI(t.selfSL, t.selfCL, t.selfTD, t.hasEvidence);
      const eK = calcKPI(t.evalSL, t.evalCL, t.evalTD, t.hasEvidence);
      const sP = calcTaskPts(a, sK);
      const eP = calcTaskPts(a, eK);

      assigned = round2(assigned + a);
      selfPts = round2(selfPts + sP);
      evalPts = round2(evalPts + eP);
      if (byAxis[t.axis]) {
        byAxis[t.axis].assigned = round2(byAxis[t.axis].assigned + a);
        byAxis[t.axis].evalPts = round2(byAxis[t.axis].evalPts + eP);
      }
    });
    return { assigned, selfPts, evalPts, byAxis, level: getQuarterLevel(evalPts) };
  }, [activeTasks]);

  const updateTask = (taskId, patch) => {
    setEvaluations((prev) => {
      const updatedStaffEval = {
        ...prev[activeStaff.id],
        overrideQ: { ...prev[activeStaff.id].overrideQ, [qNum]: null },
        quarters: {
          ...prev[activeStaff.id].quarters,
          [qNum]: prev[activeStaff.id].quarters[qNum].map((t) => (t.id === taskId ? { ...t, ...patch } : t)),
        },
      };
      pushRecordToCloud(`staff_${activeStaff.id}`, { eval: updatedStaffEval, bm01: bm01Notes[activeStaff.id] || {} });
      return { ...prev, [activeStaff.id]: updatedStaffEval };
    });
  };

  const addTaskRow = () => {
    const newRow = {
      id: `${activeStaff.id}_q${qNum}_${Date.now()}`,
      axis: 'T1',
      code: 'BS1',
      name: 'Nhiệm vụ bổ sung theo phân công mới',
      assigned: 0,
      evidence: 'https://drive.google.com/namtruc/minh-chung',
      hasEvidence: true,
      selfSL: 90,
      selfCL: 90,
      selfTD: 90,
      evalSL: 90,
      evalCL: 90,
      evalTD: 90,
      note: '',
    };
    setEvaluations((prev) => {
      const updatedStaffEval = {
        ...prev[activeStaff.id],
        quarters: {
          ...prev[activeStaff.id].quarters,
          [qNum]: [...prev[activeStaff.id].quarters[qNum], newRow],
        },
      };
      pushRecordToCloud(`staff_${activeStaff.id}`, { eval: updatedStaffEval, bm01: bm01Notes[activeStaff.id] || {} });
      return { ...prev, [activeStaff.id]: updatedStaffEval };
    });
  };

  const removeTaskRow = (taskId) => {
    setEvaluations((prev) => {
      const updatedStaffEval = {
        ...prev[activeStaff.id],
        quarters: {
          ...prev[activeStaff.id].quarters,
          [qNum]: prev[activeStaff.id].quarters[qNum].filter((t) => t.id !== taskId),
        },
      };
      pushRecordToCloud(`staff_${activeStaff.id}`, { eval: updatedStaffEval, bm01: bm01Notes[activeStaff.id] || {} });
      return { ...prev, [activeStaff.id]: updatedStaffEval };
    });
  };

  // ==========================================================================
  // 5. TÍNH TOÁN TỔNG HỢP 07 TỔ (TC-01 -> TC-06) & TOÀN TRƯỜNG (BM 04, 06)
  // ==========================================================================

  const computedDepts = useMemo(() => {
    const raw = {};
    DEPARTMENTS.forEach((dept) => {
      const ev = deptEvals[dept.name];
      let sumA = 0;
      DEPT_CRITERIA_A.forEach((c) => {
        sumA = round2(sumA + (2 * Number(ev.scoresA[c.id] || 0)) / 4);
      });

      let sumB1_1 = 0;
      let onTimeCount = 0;
      let exceededCount = 0;
      ev.tasksB1.forEach((t) => {
        const ach = ev.useCol25 ? Number(t.achieved25 || 0) : Number(t.achieved30 || 0);
        sumB1_1 = round2(sumB1_1 + ach);
        if (t.onTime) onTimeCount += 1;
        if (t.exceeded) exceededCount += 1;
      });
      const sumB1_2 = ev.useCol25 ? Math.min(5, Math.max(0, Number(ev.b1_2 || 0))) : 0;
      const sumB1 = round2(sumB1_1 + sumB1_2);

      const b2_1 = Math.min(12, Math.max(0, Number(ev.b2_1 || 0)));
      const b2_2 = calcB22FromSatisfaction(Number(ev.satisfactionPct || 0));
      const b2_3 = Math.min(4, Math.max(0, Number(ev.b2_3 || 0)));
      const sumB2 = round2(b2_1 + b2_2 + b2_3);

      const sumB3 = round2(Math.min(5, Math.max(0, Number(ev.b3_1 || 0))) + Math.min(5, Math.max(0, Number(ev.b3_2 || 0))));
      const sumB4 = round2(
        Math.min(3, Math.max(0, Number(ev.b4_1 || 0))) +
          Math.min(3, Math.max(0, Number(ev.b4_2 || 0))) +
          Math.min(4, Math.max(0, Number(ev.b4_3 || 0)))
      );

      const sumB = round2(sumB1 + sumB2 + sumB3 + sumB4);
      const total = round2(sumA + sumB);
      const totalTasks = ev.tasksB1.length;
      const exceededRatio = totalTasks > 0 ? exceededCount / totalTasks : 0;
      const meetsHTXS = total >= 90 && onTimeCount === totalTasks && exceededRatio >= 0.3;

      raw[dept.name] = {
        ...dept,
        sumA,
        sumB1_1,
        sumB1_2,
        sumB1,
        b2_1,
        b2_2,
        b2_3,
        sumB2,
        sumB3,
        sumB4,
        sumB,
        total,
        onTimeCount,
        exceededCount,
        totalTasks,
        exceededRatio,
        meetsHTXS,
        rank: 'HTT',
        note: '',
      };
    });

    // Điều 11: Khống chế tối đa 01 tổ Hoàn thành xuất sắc nhiệm vụ
    const candidates = Object.values(raw)
      .filter((d) => d.meetsHTXS)
      .sort((a, b) => b.total - a.total || b.exceededRatio - a.exceededRatio || b.sumB2 - a.sumB2);

    const winnerName = candidates.length > 0 ? candidates[0].name : null;

    Object.values(raw).forEach((d) => {
      if (d.total < 50) {
        d.rank = 'KHT';
        d.note = 'Tổng điểm dưới 50';
      } else if (d.total < 70) {
        d.rank = 'HT';
        d.note = 'Đạt từ 50 đến dưới 70 điểm';
      } else if (d.meetsHTXS && d.name === winnerName) {
        d.rank = 'HTXS';
        d.note = 'Đạt chuẩn & dẫn đầu toàn trường (Điều 11)';
      } else if (d.meetsHTXS && d.name !== winnerName) {
        d.rank = 'HTT';
        d.note = 'Đạt chuẩn HTXS nhưng vượt trần 01 tổ/trường';
      } else {
        d.rank = 'HTT';
        if (d.total >= 90) {
          d.note = d.onTimeCount < d.totalTasks ? 'Chưa đạt 100% đúng hạn' : 'Tỷ lệ vượt mức dưới 30%';
        } else {
          d.note = 'Đạt từ 70 đến dưới 90 điểm';
        }
      }
    });

    return raw;
  }, [deptEvals]);

  const computedAnnual = useMemo(() => {
    const rankedStaff = STAFF_DATA.filter((s) => s.group !== 'HT');
    const deptHeadRankMap = {};
    DEPARTMENTS.forEach((d) => {
      deptHeadRankMap[d.headId] = computedDepts[d.name]?.rank || 'HTT';
    });

    const list = rankedStaff.map((s) => {
      const ev = evaluations[s.id];
      const qScores = {};
      const qLevels = {};
      let totalTasksYear = 0;
      let exceededTasksYear = 0;
      let t1Completed = true;
      let hasZeroKPI = false;

      [1, 2, 3].forEach((q) => {
        const tasks = ev.quarters[q] || [];
        let sumQ = 0;
        tasks.forEach((t) => {
          const eK = calcKPI(t.evalSL, t.evalCL, t.evalTD, t.hasEvidence);
          const eP = calcTaskPts(t.assigned, eK);
          sumQ = round2(sumQ + eP);
          totalTasksYear += 1;
          if (t.evalCL >= 100 || t.evalTD >= 100) exceededTasksYear += 1;
          if (eK === 0) hasZeroKPI = true;
          if (t.axis === 'T1' && (!t.hasEvidence || eK < 90)) t1Completed = false;
        });
        const finalQ = ev.overrideQ[q] !== null && ev.overrideQ[q] !== undefined ? Number(ev.overrideQ[q]) : sumQ;
        qScores[q] = round2(finalQ);
        qLevels[q] = getQuarterLevel(qScores[q]);
      });

      const b6m = round2((qScores[1] + qScores[2]) / 2);
      const bYear = round2((qScores[1] + qScores[2] + qScores[3]) / 3);

      let scoreA = 0;
      let hasLowCritA = false;
      CRITERIA_A_SCHEMA.forEach((c) => {
        const val = ev.criteriaA[c.id];
        if (c.isInnovation) {
          scoreA = round2(scoreA + Number(val || 0));
        } else {
          if (val === 'TOT') scoreA = round2(scoreA + c.max);
          else if (val === 'KHA') scoreA = round2(scoreA + round2(c.max * 0.75));
          else if (val === 'DAT') {
            scoreA = round2(scoreA + round2(c.max * 0.5));
            hasLowCritA = true;
          } else {
            hasLowCritA = true;
          }
        }
      });

      const totalYear = round2(scoreA + bYear);
      const exceededRatio = totalTasksYear > 0 ? exceededTasksYear / totalTasksYear : 0;
      const hasKhtQuarter = qLevels[1] === 'KHT' || qLevels[2] === 'KHT' || qLevels[3] === 'KHT';
      const innovationPts = Number(ev.criteriaA['3a'] || 0);

      // Ràng buộc Tổ trưởng không cao hơn mức xếp loại của Tổ (Điều 25.5)
      const isDeptHead = Object.prototype.hasOwnProperty.call(deptHeadRankMap, s.id);
      const deptRank = isDeptHead ? deptHeadRankMap[s.id] : null;
      const blockedByDeptRank = isDeptHead && deptRank !== 'HTXS';

      const eligibleHTXS =
        totalYear >= 90 &&
        scoreA >= 27 &&
        !hasLowCritA &&
        t1Completed &&
        !hasZeroKPI &&
        exceededRatio >= 0.3 &&
        !hasKhtQuarter &&
        !blockedByDeptRank;

      let selfRank = 'HTT';
      if (totalYear < 50) selfRank = 'KHT';
      else if (totalYear < 70) selfRank = 'HT';
      else if (eligibleHTXS) selfRank = 'HTXS';

      return {
        ...s,
        rankLevel: ev.rankLevel,
        qScores,
        qLevels,
        b6m,
        bYear,
        scoreA,
        hasLowCritA,
        totalYear,
        t1Completed,
        hasZeroKPI,
        exceededRatio,
        hasKhtQuarter,
        innovationPts,
        blockedByDeptRank,
        eligibleHTXS,
        selfRank,
        finalRank: selfRank,
        noteStatus: '',
      };
    });

    // Áp dụng trần 20% / 25% theo 3 nhóm nhiệm vụ tương đồng (Điều 26)
    const groupCaps = {};
    ['1', '2', '3'].forEach((g) => {
      const members = list.filter((m) => m.group === g);
      const validMembers = members.filter((m) => m.totalYear >= 70);
      const validN = validMembers.length;
      const cap20 = Math.floor(validN / 6);
      const cap25 = Math.floor(validN / 5);
      const capActive = quotaMode === 25 ? cap25 : cap20;

      const eligibleSorted = members
        .filter((m) => m.eligibleHTXS)
        .sort(
          (a, b) =>
            b.totalYear - a.totalYear ||
            b.bYear - a.bYear ||
            b.exceededRatio - a.exceededRatio ||
            b.innovationPts - a.innovationPts
        );

      const awardedIds = new Set(eligibleSorted.slice(0, capActive).map((m) => m.id));

      members.forEach((m) => {
        if (m.totalYear < 50) {
          m.finalRank = 'KHT';
          m.noteStatus = 'Điểm năm dưới 50';
        } else if (m.totalYear < 70) {
          m.finalRank = 'HT';
          m.noteStatus = 'Điểm năm từ 50 đến dưới 70';
        } else if (awardedIds.has(m.id)) {
          m.finalRank = 'HTXS';
          m.noteStatus = `Đủ chuẩn & nằm trong trần ${quotaMode}% Nhóm ${g}`;
        } else {
          m.finalRank = 'HTT';
          if (m.eligibleHTXS) {
            m.noteStatus = `Đạt chuẩn HTXS nhưng vượt trần ${quotaMode}% (${capActive} suất)`;
          } else if (m.blockedByDeptRank) {
            m.noteStatus = 'Tổ chưa đạt HTXS (Điều 25.5)';
          } else if (m.totalYear >= 90) {
            const reasons = [];
            if (m.scoreA < 27 || m.hasLowCritA) reasons.push('A<27đ hoặc có mục Đạt');
            if (!m.t1Completed || m.hasZeroKPI) reasons.push('Chưa đủ T1/có KPI=0');
            if (m.exceededRatio < 0.3) reasons.push('Vượt mức <30%');
            if (m.hasKhtQuarter) reasons.push('Có quý KHT');
            m.noteStatus = `≥90đ nhưng thiếu ĐK: ${reasons.join(', ')}`;
          } else {
            m.noteStatus = 'Đạt từ 70 đến dưới 90 điểm';
          }
        }
      });

      groupCaps[g] = {
        total: members.length,
        validN,
        cap20,
        cap25,
        capActive,
        eligibleCount: eligibleSorted.length,
        awarded: awardedIds.size,
      };
    });

    // Xếp loại riêng nhóm Lao động hợp đồng (không tính vào tỷ lệ Điều 26)
    list
      .filter((m) => m.group === 'HĐ')
      .forEach((m) => {
        if (m.totalYear < 50) {
          m.finalRank = 'KHT';
          m.noteStatus = 'HĐLĐ tổng hợp riêng';
        } else if (m.totalYear < 70) {
          m.finalRank = 'HT';
          m.noteStatus = 'HĐLĐ tổng hợp riêng';
        } else if (m.eligibleHTXS) {
          m.finalRank = 'HTXS';
          m.noteStatus = 'HĐLĐ tổng hợp riêng (Điều 2.3)';
        } else {
          m.finalRank = 'HTT';
          m.noteStatus = 'HĐLĐ tổng hợp riêng';
        }
      });

    const summaryCounts = {
      HTXS: list.filter((x) => x.finalRank === 'HTXS').length,
      HTT: list.filter((x) => x.finalRank === 'HTT').length,
      HT: list.filter((x) => x.finalRank === 'HT').length,
      KHT: list.filter((x) => x.finalRank === 'KHT').length,
      total: list.length,
    };

    return { list, groupCaps, summaryCounts };
  }, [evaluations, computedDepts, quotaMode]);

  const activeStaffAnnual = useMemo(
    () => computedAnnual.list.find((x) => x.id === activeStaff?.id) || computedAnnual.list[0],
    [computedAnnual.list, activeStaff]
  );

  // ==========================================================================
  // HANDLERS PHÂN HỆ 3, 4, 5
  // ==========================================================================

  const updateCriteriaA = (staffId, critId, value) => {
    setEvaluations((prev) => {
      const updatedStaffEval = {
        ...prev[staffId],
        criteriaA: { ...prev[staffId].criteriaA, [critId]: value },
      };
      pushRecordToCloud(`staff_${staffId}`, { eval: updatedStaffEval, bm01: bm01Notes[staffId] || {} });
      return { ...prev, [staffId]: updatedStaffEval };
    });
  };

  const updateOverrideQ = (staffId, q, val) => {
    setEvaluations((prev) => {
      const updatedStaffEval = {
        ...prev[staffId],
        overrideQ: { ...prev[staffId].overrideQ, [q]: val === '' ? null : Math.min(70, Math.max(0, Number(val))) },
      };
      pushRecordToCloud(`staff_${staffId}`, { eval: updatedStaffEval, bm01: bm01Notes[staffId] || {} });
      return { ...prev, [staffId]: updatedStaffEval };
    });
  };

  const activeMeeting = meetings[meetingDept];
  const meetingMembers = useMemo(
    () => computedAnnual.list.filter((m) => m.dept === meetingDept),
    [computedAnnual.list, meetingDept]
  );

  const updateMeeting = (patch) => {
    setMeetings((prev) => {
      const updated = { ...prev[meetingDept], ...patch };
      pushRecordToCloud(`meeting_${meetingDept}`, updated);
      return { ...prev, [meetingDept]: updated };
    });
  };

  const updateMeetingMember = (staffId, patch) => {
    setMeetings((prev) => {
      const updated = {
        ...prev[meetingDept],
        memberRows: {
          ...prev[meetingDept].memberRows,
          [staffId]: { ...(prev[meetingDept].memberRows[staffId] || {}), ...patch },
        },
      };
      pushRecordToCloud(`meeting_${meetingDept}`, updated);
      return { ...prev, [meetingDept]: updated };
    });
  };

  const getMeetingRow = (m) => {
    const saved = activeMeeting.memberRows[m.id] || {};
    const defaultComment =
      m.totalYear >= 90
        ? 'Hoàn thành xuất sắc nhiệm vụ chuyên môn, đúng tiến độ, có sáng kiến/giải pháp hiệu quả.'
        : m.totalYear >= 70
        ? 'Hoàn thành tốt nhiệm vụ được giao, chấp hành tốt kỷ luật lao động và hồ sơ chuyên môn.'
        : 'Hoàn thành nhiệm vụ được giao, cần khắc phục hạn chế về tiến độ hồ sơ.';
    return {
      comment: saved.comment !== undefined ? saved.comment : defaultComment,
      proposedRank: saved.proposedRank || m.finalRank,
      votes: saved.votes !== undefined ? saved.votes : activeMeeting.presentCount,
    };
  };

  const handleAutoFillMeetingComments = () => {
    const nextRows = { ...activeMeeting.memberRows };
    meetingMembers.forEach((m) => {
      const autoComment =
        m.totalYear >= 90
          ? 'Hoàn thành xuất sắc nhiệm vụ chuyên môn, đúng tiến độ, có sáng kiến/giải pháp hiệu quả.'
          : m.totalYear >= 70
          ? 'Hoàn thành tốt nhiệm vụ được giao, chấp hành tốt kỷ luật lao động và hồ sơ chuyên môn.'
          : 'Hoàn thành nhiệm vụ được giao, cần khắc phục hạn chế về tiến độ hồ sơ.';
      nextRows[m.id] = {
        comment: autoComment,
        proposedRank: m.finalRank,
        votes: activeMeeting.presentCount,
      };
    });
    updateMeeting({ memberRows: nextRows, agreedCount: activeMeeting.presentCount });
    showToast(`Đã điền nhanh nhận xét & phiếu biểu quyết cho ${meetingMembers.length} thành viên!`);
  };

  const activeDeptConfig = DEPARTMENTS.find((d) => d.name === selectedDeptName) || DEPARTMENTS[0];
  const activeDeptEv = deptEvals[selectedDeptName];
  const activeDeptRes = computedDepts[selectedDeptName];

  const updateDeptEv = (patch) => {
    setDeptEvals((prev) => {
      const updated = { ...prev[selectedDeptName], ...patch };
      pushRecordToCloud(`dept_${selectedDeptName}`, updated);
      return { ...prev, [selectedDeptName]: updated };
    });
  };

  const updateDeptTask = (code, patch) => {
    setDeptEvals((prev) => {
      const updated = {
        ...prev[selectedDeptName],
        tasksB1: prev[selectedDeptName].tasksB1.map((t) => (t.code === code ? { ...t, ...patch } : t)),
      };
      pushRecordToCloud(`dept_${selectedDeptName}`, updated);
      return { ...prev, [selectedDeptName]: updated };
    });
  };

  const addDeptEvidence = () => {
    const nextNum = activeDeptEv.evidences.length + 1;
    const newEv = {
      id: Date.now(),
      code: `${activeDeptConfig.code}-MC-0${nextNum}`,
      name: 'Minh chứng bổ sung hoạt động tổ',
      date: '31/05/2027',
      location: 'Google Drive Tổ',
      criteria: 'B1.1',
      note: '',
    };
    updateDeptEv({ evidences: [...activeDeptEv.evidences, newEv] });
  };

  const removeDeptEvidence = (evId) => {
    updateDeptEv({ evidences: activeDeptEv.evidences.filter((x) => x.id !== evId) });
  };

  // ==========================================================================
  // 6. CÁC HÀM XUẤT EXCEL (.XLS CHUẨN HÀNH CHÍNH) & CSV (.CSV UTF-8 BOM)
  // ==========================================================================

  const handleExportForm = (formCode, format) => {
    const isExcel = format === 'xls';

    if (formCode === 'BM01') {
      const s = activeStaffAnnual || computedAnnual.list[0];
      if (!isExcel) {
        exportToCSV(`BM01_PhieuXepLoai_${s.name}`, [
          ['BIỂU MẪU 01 - PHIẾU XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC (2026-2027)'],
          ['Họ và tên', s.name, 'Tổ', s.dept],
          ['Vị trí việc làm', s.vtvl, 'Nhóm', s.group],
          ['Nội dung', 'Điểm tối đa', 'Điểm đạt'],
          ['Tiêu chí chung (A)', 30, s.scoreA.toFixed(2)],
          ['Điểm B Quý I', 70, s.qScores[1].toFixed(2)],
          ['Điểm B Quý II', 70, s.qScores[2].toFixed(2)],
          ['Điểm B Quý III', 70, s.qScores[3].toFixed(2)],
          ['Điểm B Năm (TB 3 quý)', 70, s.bYear.toFixed(2)],
          ['TỔNG ĐIỂM NĂM (A + B)', 100, s.totalYear.toFixed(2)],
          ['Mức xếp loại cuối năm', '', rankText(s.finalRank)],
        ]);
      } else {
        const tbl = `
          <p><b>Họ và tên:</b> ${s.name} &nbsp;|&nbsp; <b>Tổ:</b> ${s.dept} &nbsp;|&nbsp; <b>VTVL:</b> ${s.vtvl}</p>
          <table>
            <tr><th>Nội dung đánh giá</th><th>Điểm tối đa</th><th>Điểm đạt</th></tr>
            <tr><td>I. Tiêu chí chung (A - theo Biểu mẫu 07)</td><td class="text-center">30,00</td><td class="text-center num">${s.scoreA.toFixed(2)}</td></tr>
            <tr><td>II. Kết quả thực hiện nhiệm vụ Quý I</td><td class="text-center">70,00</td><td class="text-center num">${s.qScores[1].toFixed(2)}</td></tr>
            <tr><td>II. Kết quả thực hiện nhiệm vụ Quý II</td><td class="text-center">70,00</td><td class="text-center num">${s.qScores[2].toFixed(2)}</td></tr>
            <tr><td>II. Kết quả thực hiện nhiệm vụ Quý III</td><td class="text-center">70,00</td><td class="text-center num">${s.qScores[3].toFixed(2)}</td></tr>
            <tr><td><b>Điểm B Năm (Trung bình cộng 3 quý)</b></td><td class="text-center"><b>70,00</b></td><td class="text-center num"><b>${s.bYear.toFixed(2)}</b></td></tr>
            <tr><td><b>TỔNG ĐIỂM NĂM (A + B)</b></td><td class="text-center"><b>100,00</b></td><td class="text-center num"><b>${s.totalYear.toFixed(2)}</b></td></tr>
            <tr><td><b>Mức xếp loại cuối năm</b></td><td colspan="2" class="text-center"><b>${rankText(s.finalRank)}</b></td></tr>
          </table>`;
        exportToExcel(`BM01_PhieuXepLoai_${s.name}`, 'PHIẾU XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC (BIỂU MẪU 01)', 'Năm học 2026 - 2027', tbl, 'VIÊN CHỨC TỰ XẾP LOẠI', 'HIỆU TRƯỞNG');
      }
      showToast(`Đã xuất Biểu mẫu 01 (.${format}) cho ${s.name}`);
      return;
    }

    if (formCode === 'BM02') {
      if (!isExcel) {
        exportToCSV(`BM02_GiaoNhiemVu_Q${qNum}_${activeStaff.name}`, [
          ['TT', 'Trục', 'Mã SP-CV', 'Tên sản phẩm, công việc', 'Minh chứng', 'Điểm giao'],
          ...activeTasks.map((t, i) => [i + 1, t.axis, t.code, t.name, t.evidence, t.assigned]),
          ['', 'TỔNG ĐIỂM GIAO', '', '', '', qTotals.assigned],
        ]);
      } else {
        const rows = activeTasks.map((t, i) => `<tr><td class="text-center">${i + 1}</td><td class="text-center txt">${t.axis}</td><td class="text-center txt">${t.code}</td><td>${t.name}</td><td>${t.evidence}</td><td class="text-center num">${Number(t.assigned).toFixed(2)}</td></tr>`).join('');
        const tbl = `
          <p><b>Họ và tên:</b> ${activeStaff.name} &nbsp;|&nbsp; <b>VTVL:</b> ${activeStaff.vtvl} (${activeStaffEval?.rankLevel}) &nbsp;|&nbsp; <b>Tổ:</b> ${activeStaff.dept}</p>
          <table>
            <tr><th>TT</th><th>Trục</th><th>Mã SP-CV</th><th>Tên sản phẩm, công việc</th><th>Minh chứng</th><th>Điểm giao</th></tr>
            ${rows}
            <tr><td colspan="5" class="text-right font-bold">TỔNG ĐIỂM GIAO CỦA QUÝ ${qNum}</td><td class="text-center font-bold num">${qTotals.assigned.toFixed(2)}</td></tr>
          </table>`;
        exportToExcel(`BM02_GiaoNhiemVu_Q${qNum}_${activeStaff.name}`, `PHIẾU GIAO NHIỆM VỤ QUÝ ${qNum} (BIỂU MẪU 02)`, 'Năm học 2026 - 2027', tbl, 'VIÊN CHỨC NHẬN NHIỆM VỤ', 'HIỆU TRƯỞNG (PHÊ DUYỆT)');
      }
      showToast(`Đã xuất Biểu mẫu 02 (.${format}) Quý ${qNum} cho ${activeStaff.name}`);
      return;
    }

    if (formCode === 'BM03') {
      if (!isExcel) {
        exportToCSV(`BM03_ChamDiemKPI_Q${qNum}_${activeStaff.name}`, [
          ['TT', 'Trục', 'Mã', 'Sản phẩm, công việc', 'Điểm giao', 'Tự chấm SL%', 'Tự chấm CL%', 'Tự chấm TĐ%', 'Điểm tự chấm', 'Thẩm định SL%', 'Thẩm định CL%', 'Thẩm định TĐ%', 'KPI%', 'Điểm đạt', 'Ghi chú'],
          ...activeTasks.map((t, i) => {
            const sK = calcKPI(t.selfSL, t.selfCL, t.selfTD, t.hasEvidence);
            const eK = calcKPI(t.evalSL, t.evalCL, t.evalTD, t.hasEvidence);
            return [i + 1, t.axis, t.code, t.name, t.assigned, t.selfSL, t.selfCL, t.selfTD, calcTaskPts(t.assigned, sK), t.evalSL, t.evalCL, t.evalTD, eK, calcTaskPts(t.assigned, eK), t.note];
          }),
          ['', 'TỔNG CỘNG', '', '', qTotals.assigned, '', '', '', qTotals.selfPts, '', '', '', '', qTotals.evalPts, `Mức quý: ${qTotals.level}`],
        ]);
      } else {
        const rows = activeTasks.map((t, i) => {
          const sK = calcKPI(t.selfSL, t.selfCL, t.selfTD, t.hasEvidence);
          const eK = calcKPI(t.evalSL, t.evalCL, t.evalTD, t.hasEvidence);
          return `<tr><td class="text-center">${i + 1}</td><td class="text-center txt">${t.axis}</td><td>${t.name}</td><td class="text-center num">${Number(t.assigned).toFixed(2)}</td><td class="text-center">${t.selfSL}</td><td class="text-center">${t.selfCL}</td><td class="text-center">${t.selfTD}</td><td class="text-center num">${calcTaskPts(t.assigned, sK).toFixed(2)}</td><td class="text-center">${t.evalSL}</td><td class="text-center">${t.evalCL}</td><td class="text-center">${t.evalTD}</td><td class="text-center num">${eK.toFixed(2)}</td><td class="text-center font-bold num">${calcTaskPts(t.assigned, eK).toFixed(2)}</td></tr>`;
        }).join('');
        const tbl = `
          <p><b>Họ và tên:</b> ${activeStaff.name} &nbsp;|&nbsp; <b>Tổ:</b> ${activeStaff.dept} &nbsp;|&nbsp; <b>Mức quý:</b> ${qTotals.level}</p>
          <table>
            <tr><th rowspan="2">TT</th><th rowspan="2">Trục</th><th rowspan="2">Sản phẩm, công việc</th><th rowspan="2">Giao</th><th colspan="4">Viên chức tự chấm</th><th colspan="5">Người đánh giá chấm</th></tr>
            <tr><th>SL%</th><th>CL%</th><th>TĐ%</th><th>Điểm</th><th>SL%</th><th>CL%</th><th>TĐ%</th><th>KPI%</th><th>Đạt</th></tr>
            ${rows}
            <tr><td colspan="3" class="text-right font-bold">CỘNG ĐIỂM B QUÝ ${qNum}</td><td class="text-center font-bold num">${qTotals.assigned.toFixed(2)}</td><td colspan="3"></td><td class="text-center font-bold num">${qTotals.selfPts.toFixed(2)}</td><td colspan="4"></td><td class="text-center font-bold num">${qTotals.evalPts.toFixed(2)}</td></tr>
          </table>`;
        exportToExcel(`BM03_ChamDiemKPI_Q${qNum}_${activeStaff.name}`, `BẢNG THEO DÕI VÀ TÍNH ĐIỂM QUÝ ${qNum} (BIỂU MẪU 03)`, 'Năm học 2026 - 2027', tbl, 'VIÊN CHỨC', 'NGƯỜI ĐÁNH GIÁ (TỔ TRƯỞNG)');
      }
      showToast(`Đã xuất Biểu mẫu 03 (.${format}) Quý ${qNum} cho ${activeStaff.name}`);
      return;
    }

    if (formCode === 'BM04' || formCode === 'BM04_ALL') {
      const targetList = formCode === 'BM04_ALL' ? computedAnnual.list : computedAnnual.list.filter((x) => x.dept === bm04Dept);
      const label = formCode === 'BM04_ALL' ? 'ToanTruong_7To' : bm04Dept;
      if (!isExcel) {
        exportToCSV(`BM04_TheoDoiDiemNam_${label}`, [
          ['TT', 'Họ và tên', 'Tổ', 'Vị trí việc làm', 'Nhóm', 'B Quý I', 'B Quý II', 'B 06 tháng', 'B Quý III', 'B năm', 'A / 30', 'Điểm năm', 'Mức các quý (I/II/III)'],
          ...targetList.map((r, i) => [i + 1, r.name, r.dept, r.vtvl, r.group, r.qScores[1].toFixed(2), r.qScores[2].toFixed(2), r.b6m.toFixed(2), r.qScores[3].toFixed(2), r.bYear.toFixed(2), r.scoreA.toFixed(2), r.totalYear.toFixed(2), `${r.qLevels[1]}/${r.qLevels[2]}/${r.qLevels[3]}`]),
        ]);
      } else {
        const rows = targetList.map((r, i) => `<tr><td class="text-center">${i + 1}</td><td>${r.name}</td><td>${r.vtvl}</td><td class="text-center txt">${r.group}</td><td class="text-center num">${r.qScores[1].toFixed(2)}</td><td class="text-center num">${r.qScores[2].toFixed(2)}</td><td class="text-center num">${r.b6m.toFixed(2)}</td><td class="text-center num">${r.qScores[3].toFixed(2)}</td><td class="text-center font-bold num">${r.bYear.toFixed(2)}</td><td class="text-center num">${r.scoreA.toFixed(2)}</td><td class="text-center font-bold num">${r.totalYear.toFixed(2)}</td><td class="text-center txt">${r.qLevels[1]}/${r.qLevels[2]}/${r.qLevels[3]}</td></tr>`).join('');
        const tbl = `<table><tr><th>TT</th><th>Họ và tên</th><th>Vị trí việc làm</th><th>Nhóm</th><th>B Q1</th><th>B Q2</th><th>B 6T</th><th>B Q3</th><th>B năm</th><th>A/30</th><th>Điểm năm</th><th>Mức quý (I/II/III)</th></tr>${rows}</table>`;
        exportToExcel(`BM04_TheoDoiDiemNam_${label}`, 'BẢNG THEO DÕI ĐIỂM CÁC KỲ VÀ TỔNG HỢP ĐIỂM NĂM (BIỂU MẪU 04)', `${formCode === 'BM04_ALL' ? 'Toàn trường (07 Tổ & BGH)' : bm04Dept} - Năm học 2026 - 2027`, tbl, 'NGƯỜI LẬP BẢNG', 'TỔ TRƯỞNG');
      }
      showToast(`Đã xuất Biểu mẫu 04 (.${format}) - ${label}`);
      return;
    }

    if (formCode === 'BM05') {
      const mt = activeMeeting;
      const rowsData = meetingMembers.map((m, i) => {
        const row = getMeetingRow(m);
        const pct = mt.presentCount > 0 ? ((row.votes / mt.presentCount) * 100).toFixed(1) : '0.0';
        return { i: i + 1, name: m.name, total: m.totalYear.toFixed(2), selfRank: rankText(m.selfRank), comment: row.comment, proposed: rankText(row.proposedRank), voteStr: `${row.votes}/${mt.presentCount} (${pct}%)` };
      });
      if (!isExcel) {
        exportToCSV(`BM05_BienBanHopTo_${meetingDept}`, [
          ['BIỂU MẪU 05 - BIÊN BẢN HỌP NHẬN XÉT, ĐÁNH GIÁ VIÊN CHỨC'],
          ['Tổ', meetingDept, 'Thời gian', `${mt.timeStart}, ngày ${mt.date}`],
          ['Địa điểm', mt.location, 'Chủ trì', `${mt.chairName} (${mt.chairRole})`],
          ['Thư ký', mt.secretaryName, 'Thành phần', `Có mặt: ${mt.presentCount}/${meetingMembers.length}`],
          ['TT', 'Họ và tên', 'Điểm năm', 'Mức tự xếp loại', 'Ý kiến nhận xét chủ yếu', 'Mức đề xuất', 'Biểu quyết đồng ý/dự họp'],
          ...rowsData.map((r) => [r.i, r.name, r.total, r.selfRank, r.comment, r.proposed, r.voteStr]),
          ['Ý kiến khác', mt.otherOpinions],
          ['Kết thúc', mt.timeEnd, 'Nhất trí thông qua', `${mt.agreedCount}/${mt.presentCount}`],
        ]);
      } else {
        const rowsHtml = rowsData.map((r) => `<tr><td class="text-center">${r.i}</td><td>${r.name}</td><td class="text-center num">${r.total}</td><td>${r.selfRank}</td><td>${r.comment}</td><td><b>${r.proposed}</b></td><td class="text-center txt">${r.voteStr}</td></tr>`).join('');
        const tbl = `
          <p><b>1. Thời gian, địa điểm:</b> Bắt đầu lúc ${mt.timeStart}, ngày ${mt.date} tại ${mt.location}.</p>
          <p><b>2. Thành phần dự họp:</b> Chủ trì: ${mt.chairName} (${mt.chairRole}); Thư ký: ${mt.secretaryName}. Tổng số: ${meetingMembers.length}; Có mặt: ${mt.presentCount}; Vắng: ${Math.max(0, meetingMembers.length - mt.presentCount)} (${mt.absentReason}). Khách mời: ${mt.invitedGuests}.</p>
          <p><b>3. Kết quả nhận xét, đánh giá và đề xuất mức xếp loại:</b></p>
          <table>
            <tr><th>TT</th><th>Họ và tên</th><th>Điểm năm</th><th>Mức tự xếp loại</th><th>Ý kiến nhận xét chủ yếu</th><th>Mức đề xuất</th><th>Biểu quyết</th></tr>
            ${rowsHtml}
          </table>
          <p><b>4. Ý kiến khác:</b> ${mt.otherOpinions}</p>
          <p>Cuộc họp kết thúc hồi ${mt.timeEnd} cùng ngày. Biên bản được đọc lại và thông qua với tỷ lệ nhất trí: ${mt.agreedCount}/${mt.presentCount} thành viên dự họp.</p>`;
        exportToExcel(`BM05_BienBanHopTo_${meetingDept}`, 'BIÊN BẢN HỌP NHẬN XÉT, ĐÁNH GIÁ VIÊN CHỨC (BIỂU MẪU 05)', `${meetingDept} - Năm học 2026 - 2027`, tbl, 'THƯ KÝ', 'CHỦ TRÌ CUỘC HỌP');
      }
      showToast(`Đã xuất Biểu mẫu 05 Biên bản họp tổ (.${format})!`);
      return;
    }

    if (formCode === 'BM06') {
      const sc = computedAnnual.summaryCounts;
      const pct = (n) => ((n / sc.total) * 100).toFixed(2);
      const summaryLine = `Tổng hợp chung: Hoàn thành xuất sắc ${sc.HTXS} người (${pct(sc.HTXS)}%); Hoàn thành tốt ${sc.HTT} người (${pct(sc.HTT)}%); Hoàn thành ${sc.HT} người (${pct(sc.HT)}%); Không hoàn thành ${sc.KHT} người (${pct(sc.KHT)}%); Không xếp loại 0 người.`;
      if (!isExcel) {
        exportToCSV(`BM06_TongHopXepLoaiToanTruong_Tran${quotaMode}pt`, [
          ['TT', 'Họ và tên', 'Tổ', 'VTVL', 'Nhóm', 'B Năm', 'A / 30', 'Điểm năm', 'Vượt mức (%)', 'Xếp loại cuối năm', 'Ghi chú / Giải trình'],
          ...computedAnnual.list.map((r, i) => [i + 1, r.name, r.dept, r.vtvl, r.group, r.bYear.toFixed(2), r.scoreA.toFixed(2), r.totalYear.toFixed(2), `${Math.round(r.exceededRatio * 100)}%`, rankText(r.finalRank), r.noteStatus]),
          [],
          ['ĐỐI CHIẾU TỶ LỆ HOÀN THÀNH XUẤT SẮC THEO NHÓM (ĐIỀU 26)'],
          ['Nhóm', 'Tổng N (>=70đ)', 'Trần 20% [N÷6]', 'Trần 25% [N÷5]', 'Đủ chuẩn HTXS', 'Được xếp HTXS'],
          ...['1', '2', '3'].map((g) => [`Nhóm ${g}`, computedAnnual.groupCaps[g].validN, computedAnnual.groupCaps[g].cap20, computedAnnual.groupCaps[g].cap25, computedAnnual.groupCaps[g].eligibleCount, computedAnnual.groupCaps[g].awarded]),
          [summaryLine],
        ]);
      } else {
        const rows = computedAnnual.list.map((r, i) => `<tr><td class="text-center">${i + 1}</td><td>${r.name}</td><td>${r.dept}</td><td class="text-center txt">${r.group}</td><td class="text-center num">${r.bYear.toFixed(2)}</td><td class="text-center num">${r.scoreA.toFixed(2)}</td><td class="text-center font-bold num">${r.totalYear.toFixed(2)}</td><td><b>${rankText(r.finalRank)}</b></td><td>${r.noteStatus}</td></tr>`).join('');
        const capRows = ['1', '2', '3'].map((g) => `<tr><td class="text-center font-bold">Nhóm ${g}</td><td class="text-center">${computedAnnual.groupCaps[g].validN}</td><td class="text-center">${computedAnnual.groupCaps[g].cap20}</td><td class="text-center">${computedAnnual.groupCaps[g].cap25}</td><td class="text-center">${computedAnnual.groupCaps[g].eligibleCount}</td><td class="text-center font-bold">${computedAnnual.groupCaps[g].awarded}</td></tr>`).join('');
        const tbl = `
          <table>
            <tr><th>TT</th><th>Họ và tên</th><th>Tổ</th><th>Nhóm</th><th>B năm</th><th>A/30</th><th>Điểm năm</th><th>Xếp loại cuối năm</th><th>Ghi chú</th></tr>
            ${rows}
          </table>
          <br/>
          <p><b>ĐỐI CHIẾU TỶ LỆ HOÀN THÀNH XUẤT SẮC NHIỆM VỤ THEO NHÓM (ĐIỀU 26 - CHẾ ĐỘ ${quotaMode}%):</b></p>
          <table>
            <tr><th>Nhóm</th><th>N (≥70đ)</th><th>Trần 20% [N÷6]</th><th>Trần 25% [N÷5]</th><th>Đạt chuẩn HTXS</th><th>Được xếp HTXS</th></tr>
            ${capRows}
          </table>
          <p><b>${summaryLine}</b></p>`;
        exportToExcel(`BM06_TongHopXepLoaiToanTruong_Tran${quotaMode}pt`, 'BẢNG TỔNG HỢP KẾT QUẢ XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC (BIỂU MẪU 06)', `Toàn trường (83 nhân sự) - Chế độ trần ${quotaMode}%`, tbl, 'NGƯỜI LẬP BẢNG (TỔ TRƯỞNG VP)', 'HIỆU TRƯỞNG');
      }
      showToast(`Đã xuất Biểu mẫu 06 Toàn trường (.${format})!`);
      return;
    }

    if (formCode === 'BM07') {
      const s = activeStaff;
      const evA = evaluations[s.id]?.criteriaA || {};
      const getPts = (c) => {
        if (c.isInnovation) return Number(evA[c.id] || 0);
        const v = evA[c.id];
        if (v === 'TOT') return c.max;
        if (v === 'KHA') return round2(c.max * 0.75);
        if (v === 'DAT') return round2(c.max * 0.5);
        return 0;
      };
      const sAnnual = activeStaffAnnual;
      if (!isExcel) {
        exportToCSV(`BM07_TieuChiChung_${s.name}`, [
          ['Mã', 'Nội dung tiêu chí chung', 'Điểm tối đa', 'Mức đạt', 'Điểm đạt'],
          ...CRITERIA_A_SCHEMA.map((c) => [c.code, c.label, c.max, evA[c.id], getPts(c).toFixed(2)]),
          ['', 'CỘNG TIÊU CHÍ CHUNG (A)', 30, '', (sAnnual?.scoreA || 0).toFixed(2)],
        ]);
      } else {
        const rows = CRITERIA_A_SCHEMA.map((c) => `<tr><td class="text-center txt">${c.code}</td><td>${c.label}</td><td class="text-center">${c.max}</td><td class="text-center">${evA[c.id]}</td><td class="text-center num">${getPts(c).toFixed(2)}</td></tr>`).join('');
        const tbl = `<p><b>Họ và tên:</b> ${s.name} &nbsp;|&nbsp; <b>Tổ:</b> ${s.dept}</p><table><tr><th>Mã</th><th>Nội dung tiêu chí chung</th><th>Tối đa</th><th>Mức</th><th>Điểm đạt</th></tr>${rows}<tr><td colspan="2" class="text-right font-bold">CỘNG TIÊU CHÍ CHUNG (A)</td><td class="text-center font-bold">30</td><td></td><td class="text-center font-bold num">${(sAnnual?.scoreA || 0).toFixed(2)}</td></tr></table>`;
        exportToExcel(`BM07_TieuChiChung_${s.name}`, 'BẢNG CHẤM CHI TIẾT TIÊU CHÍ CHUNG CỦA VIÊN CHỨC (BIỂU MẪU 07)', 'Năm học 2026 - 2027', tbl, 'VIÊN CHỨC', 'NGƯỜI ĐÁNH GIÁ');
      }
      showToast(`Đã xuất Biểu mẫu 07 (.${format}) cho ${s.name}`);
      return;
    }

    if (formCode === 'TC01' || formCode === 'TC03') {
      const isTC01 = formCode === 'TC01';
      if (!isExcel) {
        exportToCSV(`${formCode}_${selectedDeptName}`, [
          ['TT', 'Mã', 'Nhiệm vụ', 'Sản phẩm, kết quả', 'Điểm giao', 'Điểm đạt', 'Đúng hạn', 'Vượt mức', 'Mã minh chứng'],
          ...activeDeptEv.tasksB1.map((t, i) => [i + 1, t.code, t.label, t.product, activeDeptEv.useCol25 ? t.pts25 : t.pts30, activeDeptEv.useCol25 ? t.achieved25 : t.achieved30, t.onTime ? 'Đúng hạn' : 'Chậm', t.exceeded ? 'Vượt mức' : 'Đạt', t.evidenceCode]),
        ]);
      } else {
        const rows = activeDeptEv.tasksB1.map((t, i) => `<tr><td class="text-center">${i + 1}</td><td class="text-center txt">${t.code}</td><td>${t.label}</td><td>${t.product}</td><td class="text-center">${activeDeptEv.useCol25 ? t.pts25 : t.pts30}</td><td class="text-center num">${Number(activeDeptEv.useCol25 ? t.achieved25 : t.achieved30).toFixed(2)}</td><td class="text-center">${t.onTime ? 'Đúng hạn' : 'Chậm'}</td><td class="text-center">${t.exceeded ? 'Có' : 'Không'}</td><td class="txt">${t.evidenceCode}</td></tr>`).join('');
        const tbl = `<table><tr><th>TT</th><th>Mã</th><th>Nhiệm vụ</th><th>Sản phẩm, kết quả</th><th>Giao</th><th>Đạt</th><th>Tiến độ</th><th>Vượt mức</th><th>Mã MC</th></tr>${rows}</table>`;
        exportToExcel(`${formCode}_${selectedDeptName}`, isTC01 ? 'DANH MỤC NHIỆM VỤ, SẢN PHẨM GIAO CHO TỔ (MẪU TC-01)' : 'SỔ THEO DÕI KẾT QUẢ THỰC HIỆN NHIỆM VỤ CỦA TỔ (MẪU TC-03)', `${selectedDeptName} - Năm học 2026 - 2027`, tbl, 'TỔ TRƯỞNG', isTC01 ? 'HIỆU TRƯỞNG' : 'PHÓ HIỆU TRƯỞNG PHỤ TRÁCH');
      }
      showToast(`Đã xuất Mẫu ${formCode} (.${format}) cho ${selectedDeptName}`);
      return;
    }

    if (formCode === 'TC02') {
      if (!isExcel) {
        exportToCSV(`TC02_TuDanhGia_${selectedDeptName}`, [
          ['MẪU TC-02 - BẢN TỰ ĐÁNH GIÁ, ĐỀ XUẤT MỨC XẾP LOẠI CỦA TỔ'],
          ['Tổ', selectedDeptName],
          ['Điểm A / 30', activeDeptRes.sumA.toFixed(2)],
          ['Điểm B / 70', activeDeptRes.sumB.toFixed(2)],
          ['Tổng điểm / 100', activeDeptRes.total.toFixed(2)],
          ['Mức đề xuất', rankText(activeDeptRes.rank)],
          ['Ưu điểm nổi bật', activeDeptEv.tc02Advantages],
          ['Hạn chế, tồn tại', activeDeptEv.tc02Limitations],
          ['Ý kiến thẩm định PHT', activeDeptEv.tc02PhtComment],
        ]);
      } else {
        const tbl = `
          <p><b>Đơn vị:</b> ${selectedDeptName}</p>
          <table>
            <tr><th>Tiêu chí A / 30</th><th>Tiêu chí B / 70</th><th>Tổng điểm / 100</th><th>Tỷ lệ đúng hạn</th><th>Tỷ lệ vượt mức</th><th>Mức đề xuất</th></tr>
            <tr><td class="text-center num">${activeDeptRes.sumA.toFixed(2)}</td><td class="text-center num">${activeDeptRes.sumB.toFixed(2)}</td><td class="text-center font-bold num">${activeDeptRes.total.toFixed(2)}</td><td class="text-center txt">${activeDeptRes.onTimeCount}/${activeDeptRes.totalTasks}</td><td class="text-center">${Math.round(activeDeptRes.exceededRatio * 100)}%</td><td class="text-center font-bold">${rankText(activeDeptRes.rank)}</td></tr>
          </table>
          <p><b>1. Ưu điểm nổi bật:</b> ${activeDeptEv.tc02Advantages}</p>
          <p><b>2. Hạn chế, tồn tại:</b> ${activeDeptEv.tc02Limitations}</p>
          <p><b>3. Ý kiến thẩm định của Phó Hiệu trưởng phụ trách:</b> ${activeDeptEv.tc02PhtComment}</p>`;
        exportToExcel(`TC02_TuDanhGia_${selectedDeptName}`, 'BẢN TỰ ĐÁNH GIÁ, ĐỀ XUẤT MỨC XẾP LOẠI CHẤT LƯỢNG CỦA TỔ (MẪU TC-02)', 'Năm học 2026 - 2027', tbl, 'TỔ TRƯỞNG', 'PHÓ HIỆU TRƯỞNG PHỤ TRÁCH');
      }
      showToast(`Đã xuất Mẫu TC-02 (.${format}) cho ${selectedDeptName}`);
      return;
    }

    if (formCode === 'TC04') {
      if (!isExcel) {
        exportToCSV(`TC04_DanhMucMinhChung_${selectedDeptName}`, [
          ['TT', 'Mã minh chứng', 'Tên minh chứng', 'Ngày / Thời điểm', 'Nơi lưu', 'Dùng cho tiêu chí', 'Ghi chú'],
          ...activeDeptEv.evidences.map((e, i) => [i + 1, e.code, e.name, e.date, e.location, e.criteria, e.note]),
        ]);
      } else {
        const rows = activeDeptEv.evidences.map((e, i) => `<tr><td class="text-center">${i + 1}</td><td class="txt">${e.code}</td><td>${e.name}</td><td class="text-center txt">${e.date}</td><td>${e.location}</td><td>${e.criteria}</td><td>${e.note}</td></tr>`).join('');
        const tbl = `<table><tr><th>TT</th><th>Mã minh chứng</th><th>Tên minh chứng</th><th>Thời điểm</th><th>Nơi lưu</th><th>Dùng cho tiêu chí</th><th>Ghi chú</th></tr>${rows}</table>`;
        exportToExcel(`TC04_DanhMucMinhChung_${selectedDeptName}`, 'DANH MỤC MINH CHỨNG ĐÁNH GIÁ, XẾP LOẠI TỔ (MẪU TC-04)', `${selectedDeptName} - Năm học 2026 - 2027`, tbl, 'NGƯỜI LẬP', 'TỔ TRƯỞNG');
      }
      showToast(`Đã xuất Mẫu TC-04 (.${format}) cho ${selectedDeptName}`);
      return;
    }

    if (formCode === 'TC05') {
      if (!isExcel) {
        exportToCSV('TC05_TongHopXepLoai_07To', [
          ['TT', 'Tổ', 'A / 30', 'B / 70', 'Tổng / 100', 'Đúng hạn', 'Vượt mức (%)', 'Đủ ĐK HTXS', 'Xếp loại công nhận', 'Ghi chú'],
          ...DEPARTMENTS.map((d, i) => {
            const r = computedDepts[d.name];
            return [i + 1, d.name, r.sumA.toFixed(2), r.sumB.toFixed(2), r.total.toFixed(2), `${r.onTimeCount}/${r.totalTasks}`, `${Math.round(r.exceededRatio * 100)}%`, r.meetsHTXS ? 'Có' : 'Không', rankText(r.rank), r.note];
          }),
        ]);
      } else {
        const rows = DEPARTMENTS.map((d, i) => {
          const r = computedDepts[d.name];
          return `<tr><td class="text-center">${i + 1}</td><td>${d.name}</td><td class="text-center num">${r.sumA.toFixed(2)}</td><td class="text-center num">${r.sumB.toFixed(2)}</td><td class="text-center font-bold num">${r.total.toFixed(2)}</td><td class="text-center txt">${r.onTimeCount}/${r.totalTasks}</td><td class="text-center">${Math.round(r.exceededRatio * 100)}%</td><td class="text-center">${r.meetsHTXS ? 'Có' : 'Không'}</td><td><b>${rankText(r.rank)}</b></td><td>${r.note}</td></tr>`;
        }).join('');
        const tbl = `<table><tr><th>TT</th><th>Tổ</th><th>A/30</th><th>B/70</th><th>Tổng/100</th><th>Đúng hạn</th><th>Vượt mức</th><th>Đủ ĐK XS</th><th>Công nhận xếp loại</th><th>Ghi chú</th></tr>${rows}</table><p><i>Đối chiếu Điều 11 Quy chế: Trường có 07 tổ → số tổ hoàn thành xuất sắc tối đa: 01 tổ.</i></p>`;
        exportToExcel('TC05_TongHopXepLoai_07To', 'BẢNG TỔNG HỢP KẾT QUẢ ĐÁNH GIÁ, CÔNG NHẬN XẾP LOẠI CÁC TỔ (MẪU TC-05)', 'Năm học 2026 - 2027', tbl, 'NGƯỜI TỔNG HỢP', 'HIỆU TRƯỞNG');
      }
      showToast(`Đã xuất Mẫu TC-05 Toàn trường (.${format})!`);
      return;
    }

    if (formCode === 'TC06') {
      if (!isExcel) {
        exportToCSV(`TC06_ChamChiTiet_${selectedDeptName}`, [
          ['Mã', 'Tiêu chí', 'Điểm tối đa', 'Điểm đạt'],
          ...DEPT_CRITERIA_A.map((c) => [c.id, c.label, 2, round2((2 * activeDeptEv.scoresA[c.id]) / 4).toFixed(2)]),
          ['A', 'CỘNG TIÊU CHÍ CHUNG (A)', 30, activeDeptRes.sumA.toFixed(2)],
          ['B1', 'Kết quả nhiệm vụ theo kế hoạch & đột xuất', 30, activeDeptRes.sumB1.toFixed(2)],
          ['B2', 'Chất lượng sản phẩm & Phản hồi hài lòng (Bảng 1.5)', 20, activeDeptRes.sumB2.toFixed(2)],
          ['B3', 'Sử dụng điều kiện làm việc & Phối hợp', 10, activeDeptRes.sumB3.toFixed(2)],
          ['B4', 'Đổi mới hoạt động chuyên môn, CNTT, sáng kiến', 10, activeDeptRes.sumB4.toFixed(2)],
          ['B', 'CỘNG TIÊU CHÍ NHIỆM VỤ (B)', 70, activeDeptRes.sumB.toFixed(2)],
          ['TỔNG', 'TỔNG ĐIỂM NĂM', 100, activeDeptRes.total.toFixed(2)],
        ]);
      } else {
        const rowsA = DEPT_CRITERIA_A.map((c) => `<tr><td class="text-center txt">${c.id}</td><td>${c.label}</td><td class="text-center">2,00</td><td class="text-center num">${round2((2 * activeDeptEv.scoresA[c.id]) / 4).toFixed(2)}</td></tr>`).join('');
        const tbl = `
          <table>
            <tr><th>Mã</th><th>Tiêu chí đánh giá</th><th>Điểm tối đa</th><th>Điểm đạt</th></tr>
            ${rowsA}
            <tr><td colspan="2" class="text-right font-bold">CỘNG TIÊU CHÍ CHUNG (A)</td><td class="text-center font-bold">30,00</td><td class="text-center font-bold num">${activeDeptRes.sumA.toFixed(2)}</td></tr>
            <tr><td class="text-center font-bold">B1</td><td>Nhiệm vụ theo kế hoạch (B1.1) & Đột xuất (B1.2)</td><td class="text-center">30,00</td><td class="text-center num">${activeDeptRes.sumB1.toFixed(2)}</td></tr>
            <tr><td class="text-center font-bold">B2</td><td>Chất lượng sản phẩm & Hài lòng (${activeDeptEv.satisfactionPct}% → B2.2 = ${activeDeptRes.b2_2.toFixed(1)}đ)</td><td class="text-center">20,00</td><td class="text-center num">${activeDeptRes.sumB2.toFixed(2)}</td></tr>
            <tr><td class="text-center font-bold">B3</td><td>Sử dụng điều kiện làm việc & Phối hợp</td><td class="text-center">10,00</td><td class="text-center num">${activeDeptRes.sumB3.toFixed(2)}</td></tr>
            <tr><td class="text-center font-bold">B4</td><td>Đổi mới, ứng dụng CNTT, sáng kiến</td><td class="text-center">10,00</td><td class="text-center num">${activeDeptRes.sumB4.toFixed(2)}</td></tr>
            <tr><td colspan="2" class="text-right font-bold">TỔNG ĐIỂM NĂM (A + B)</td><td class="text-center font-bold">100,00</td><td class="text-center font-bold num">${activeDeptRes.total.toFixed(2)}</td></tr>
          </table>`;
        exportToExcel(`TC06_ChamChiTiet_${selectedDeptName}`, 'BẢNG CHẤM CHI TIẾT CÁC TIÊU CHÍ CỦA TỔ (MẪU TC-06)', `${selectedDeptName} - Năm học 2026 - 2027`, tbl, 'TỔ TRƯỞNG', 'HIỆU TRƯỞNG');
      }
      showToast(`Đã xuất Mẫu TC-06 (.${format}) cho ${selectedDeptName}`);
    }
  };

  // ==========================================================================
  // UI HELPERS
  // ==========================================================================

  const rankBadge = (rank) => {
    const styles = {
      HTXS: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      HTT: 'bg-blue-100 text-blue-800 border-blue-200',
      HT: 'bg-amber-100 text-amber-800 border-amber-200',
      KHT: 'bg-rose-100 text-rose-800 border-rose-200',
    };
    const labels = { HTXS: 'Hoàn thành xuất sắc', HTT: 'Hoàn thành tốt', HT: 'Hoàn thành NV', KHT: 'Không hoàn thành' };
    return (
      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border ${styles[rank] || styles.HT}`}>
        {labels[rank] || rank}
      </span>
    );
  };

  const filteredAnnualList = useMemo(() => {
    return computedAnnual.list.filter((item) => {
      if (filterGroup !== 'ALL' && item.group !== filterGroup) return false;
      if (filterDept !== 'ALL' && item.dept !== filterDept) return false;
      if (searchQuery.trim() && !item.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    });
  }, [computedAnnual.list, filterGroup, filterDept, searchQuery]);

  const meetingAttendancePct = meetingMembers.length > 0 ? (activeMeeting.presentCount / meetingMembers.length) * 100 : 0;
  const isMeetingValid = meetingAttendancePct >= 66.666;

  // Xử lý đăng nhập bằng Email & PIN
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const cleanEmail = loginEmailInput.trim().toLowerCase();
    if (!cleanEmail) {
      setLoginError('Vui lòng nhập địa chỉ email của bạn.');
      return;
    }
    const matched = STAFF_DATA.find((s) => (staffProfiles[s.id]?.email || s.email).toLowerCase() === cleanEmail);
    if (!matched) {
      setLoginError('Email này chưa có trong danh sách 84 CBGV Trường THPT Nam Trực.');
      return;
    }
    const expectedPin = staffProfiles[matched.id]?.pin || '123456';
    if (loginPinInput.trim() !== expectedPin) {
      setLoginError('Mã PIN không chính xác (mặc định là 123456).');
      return;
    }
    setCurrentUserId(matched.id);
    try {
      localStorage.setItem(USER_SESSION_KEY, String(matched.id));
    } catch (err) {
      // ignore
    }
    setLoginError('');
    showToast(`Xin chào ${matched.name} (${matched.role} - ${matched.dept})!`);
  };

  const handleLogout = () => {
    setCurrentUserId(null);
    setLoginEmailInput('');
    setLoginPinInput('123456');
    setLoginError('');
    try {
      localStorage.setItem(USER_SESSION_KEY, 'LOGGED_OUT');
    } catch (err) {
      // ignore
    }
  };

  // MÀN HÌNH ĐĂNG NHẬP BẰNG EMAIL RIÊNG (84 CBGV)
  if (!currentUser) {
    const deptCandidates = STAFF_DATA.filter((s) => s.dept === loginDeptPick);
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#1e3a5f] via-[#244775] to-slate-900 flex items-center justify-center p-4 font-sans">
        <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden border border-white/20">
          <div className="bg-[#1e3a5f] text-white p-6 text-center border-b border-blue-800">
            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mx-auto mb-3">
              <Building2 className="w-7 h-7 text-amber-300" />
            </div>
            <div className="text-[11px] uppercase tracking-widest text-blue-200 font-semibold">
              Sở GD&ĐT tỉnh Ninh Bình • Năm học 2026 - 2027
            </div>
            <h1 className="text-lg font-bold mt-1">TRƯỜNG THPT NAM TRỰC</h1>
            <p className="text-xs text-blue-200 mt-0.5">Hệ thống Quản lý & Đánh giá KPI Viên chức</p>
          </div>

          <form onSubmit={handleLoginSubmit} className="p-6 space-y-4 text-xs">
            <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 space-y-2">
              <div className="font-bold text-[#1e3a5f] flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#2563eb]" /> Chọn nhanh theo Tổ để lấy Email:
              </div>
              <div className="grid grid-cols-1 gap-1.5">
                <select
                  value={loginDeptPick}
                  onChange={(e) => setLoginDeptPick(e.target.value)}
                  className="w-full rounded-lg border border-blue-200 bg-white px-2.5 py-1.5 font-medium"
                >
                  {ALL_DEPT_FILTERS.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
                <select
                  value=""
                  onChange={(e) => {
                    const sid = Number(e.target.value);
                    const st = STAFF_DATA.find((x) => x.id === sid);
                    if (st) {
                      setLoginEmailInput(staffProfiles[st.id]?.email || st.email);
                      setLoginError('');
                    }
                  }}
                  className="w-full rounded-lg border border-blue-200 bg-white px-2.5 py-1.5 font-medium text-[#1e3a5f]"
                >
                  <option value="">-- Chọn Họ tên để tự điền Email --</option>
                  {deptCandidates.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.role}) - {staffProfiles[s.id]?.email || s.email}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Email cán bộ, giáo viên, nhân viên</label>
              <input
                type="email"
                required
                value={loginEmailInput}
                onChange={(e) => setLoginEmailInput(e.target.value)}
                placeholder="Nhập email của bạn (ví dụ: daovanduan.namtruc@gmail.com)"
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-[#2563eb] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Mã PIN đăng nhập (Mặc định: 123456)</label>
              <input
                type="password"
                required
                value={loginPinInput}
                onChange={(e) => setLoginPinInput(e.target.value)}
                placeholder="Nhập mã PIN..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-[#2563eb] focus:outline-none"
              />
            </div>

            {loginError && (
              <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 font-semibold flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 shrink-0" /> {loginError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#1e3a5f] hover:bg-[#162d4a] text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 transition"
            >
              <LogIn className="w-4 h-4" /> Đăng nhập vào Hệ thống KPI
            </button>

            <div className="text-center text-[11px] text-slate-500 pt-1">
              Trạng thái lưu trữ:{' '}
              <strong className={cloudUrl ? 'text-emerald-700' : 'text-amber-700'}>
                {cloudUrl ? 'Đã kết nối Cơ sở dữ liệu chung Google Sheets' : 'Chế độ cục bộ (Chưa gắn link Google Sheets)'}
              </strong>
            </div>
          </form>
        </div>
      </div>
    );
  }

  const sc = computedAnnual.summaryCounts;
  const pctSummary = (n) => ((n / sc.total) * 100).toFixed(2);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans">
      {/* TOAST */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-[#1e3a5f] text-white px-4 py-3 rounded-xl shadow-xl border border-blue-400 print:hidden">
          <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      {/* HEADER */}
      <header className="bg-[#1e3a5f] text-white shadow-md print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
              <Building2 className="w-6 h-6 text-blue-200" />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-blue-200 font-semibold">
                Sở GD&ĐT tỉnh Ninh Bình • Năm học 2026 - 2027
              </div>
              <h1 className="text-base sm:text-lg font-bold tracking-tight">
                Hệ thống Đánh giá KPI Viên chức & Tổ chuyên môn – Trường THPT Nam Trực
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Trạng thái Đồng bộ Đám mây (Google Sheets) */}
            <button
              onClick={() => { setCloudSubTab('connect'); setCloudModalOpen(true); }}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold border transition ${
                syncStatus === 'synced'
                  ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200 hover:bg-emerald-500/30'
                  : syncStatus === 'syncing'
                  ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                  : syncStatus === 'error'
                  ? 'bg-rose-500/30 border-rose-400 text-rose-100 hover:bg-rose-500/40'
                  : 'bg-white/10 border-white/20 text-blue-100 hover:bg-white/20'
              }`}
              title="Cấu hình & Chẩn đoán kết nối Google Sheets"
            >
              {syncStatus === 'synced' ? (
                <Cloud className="w-3.5 h-3.5 text-emerald-300" />
              ) : syncStatus === 'syncing' ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-300" />
              ) : (
                <CloudOff className="w-3.5 h-3.5 text-amber-300" />
              )}
              <span>
                {syncStatus === 'synced'
                  ? `Đã đồng bộ Cloud${lastSyncTime ? ` (${lastSyncTime})` : ''}`
                  : syncStatus === 'syncing'
                  ? 'Đang lưu Cloud...'
                  : syncStatus === 'error'
                  ? 'Lỗi kết nối Cloud (Bấm sửa)'
                  : 'Lưu cục bộ (Kết nối Cloud)'}
              </span>
            </button>

            {cloudUrl && (
              <button
                onClick={() => pullAllFromCloud(false)}
                title="Tải lại dữ liệu mới nhất từ Google Sheets"
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-blue-100 border border-white/15"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`} />
              </button>
            )}

            {/* Thông tin Tài khoản đang đăng nhập */}
            <div className="flex items-center gap-2 bg-slate-900/40 px-2.5 py-1.5 rounded-lg border border-white/15">
              <UserCog className="w-4 h-4 text-amber-300 shrink-0" />
              <div className="text-left leading-tight">
                <div className="text-xs font-bold text-white">{currentUser.name}</div>
                <div className="text-[10px] text-blue-200">{currentUser.role} • {viewRole}</div>
              </div>
              <button
                onClick={() => { setCloudSubTab(viewRole === 'Hiệu trưởng' ? 'accounts' : 'pin'); setCloudModalOpen(true); }}
                title="Đổi mật khẩu PIN / Cài đặt tài khoản"
                className="p-1 rounded hover:bg-white/15 text-blue-200"
              >
                <KeyRound className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleLogout}
                title="Đăng xuất để đổi tài khoản Email khác"
                className="inline-flex items-center gap-1 px-2 py-1 rounded bg-white/10 hover:bg-rose-500/80 text-[11px] font-semibold text-white transition"
              >
                <LogOut className="w-3 h-3" /> Đổi user
              </button>
            </div>

            {/* Trần 20% / 25% */}
            <div className="flex items-center gap-1.5 bg-slate-900/30 px-2.5 py-1.5 rounded-lg border border-white/15">
              <span className="text-xs text-blue-200">Trần HTXS:</span>
              <div className="flex bg-slate-900/50 p-0.5 rounded">
                <button
                  disabled={viewRole !== 'Hiệu trưởng'}
                  onClick={() => {
                    setQuotaMode(20);
                    pushRecordToCloud('config_quota', 20);
                  }}
                  className={`px-2 py-0.5 text-xs font-bold rounded ${quotaMode === 20 ? 'bg-white text-[#1e3a5f]' : 'text-blue-200'} disabled:opacity-60`}
                >
                  20%
                </button>
                <button
                  disabled={viewRole !== 'Hiệu trưởng'}
                  onClick={() => {
                    setQuotaMode(25);
                    pushRecordToCloud('config_quota', 25);
                  }}
                  className={`px-2 py-0.5 text-xs font-bold rounded ${quotaMode === 25 ? 'bg-emerald-400 text-slate-900' : 'text-blue-200'} disabled:opacity-60`}
                >
                  25%
                </button>
              </div>
            </div>

            {/* Nút Trung tâm Xuất 13 Biểu mẫu */}
            <button
              onClick={() => setExportCenterOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow transition"
            >
              <FileSpreadsheet className="w-4 h-4" /> Xuất Excel/CSV (13 Biểu mẫu)
            </button>

            {/* Nút Khôi phục dữ liệu gốc (chỉ Hiệu trưởng) */}
            {viewRole === 'Hiệu trưởng' && (
              <button
                onClick={() => setResetConfirmOpen(true)}
                title="Khôi phục dữ liệu mẫu ban đầu"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-blue-100 text-xs font-semibold border border-white/15 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Khôi phục gốc
              </button>
            )}
          </div>
        </div>

        {/* NAVIGATION 5 PHÂN HỆ */}
        <nav className="bg-slate-900/25 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex overflow-x-auto">
            {[
              { id: 'dashboard', label: '1. Tổng quan & Cơ cấu', icon: LayoutDashboard },
              { id: 'quarterly', label: '2. KPI Quý (BM 02 & 03)', icon: ClipboardCheck },
              { id: 'annual', label: '3. Xếp loại Năm (BM 07, 01, 04, 06)', icon: Award },
              { id: 'meeting', label: '4. Biên bản Họp Tổ (BM 05)', icon: FileText },
              { id: 'department', label: '5. Đánh giá Tổ (TC-01 → TC-06)', icon: Building2 },
            ].map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium border-b-2 whitespace-nowrap transition ${
                    active ? 'border-amber-400 text-white bg-white/10' : 'border-transparent text-blue-200 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-amber-300' : 'text-blue-300'}`} />
                  {t.label}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 print:hidden">
        {/* ================================================================ */}
        {/* PHÂN HỆ 1: TỔNG QUAN & CƠ CẤU TRƯỜNG                             */}
        {/* ================================================================ */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
                <div className="flex justify-between text-xs font-bold uppercase text-slate-500">
                  <span>Tổng biên chế & HĐ</span><Users className="w-5 h-5 text-[#2563eb]" />
                </div>
                <div className="mt-2 text-3xl font-extrabold text-[#1e3a5f]">84 <span className="text-xs font-normal text-slate-500">người</span></div>
                <p className="mt-1 text-xs text-slate-600">01 Hiệu trưởng (Sở đánh giá) & <strong>83 nhân sự</strong> xếp loại tại Trường.</p>
              </div>

              <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
                <div className="flex justify-between text-xs font-bold uppercase text-slate-500">
                  <span>Nhóm 1 (Quản lý)</span><ShieldAlert className="w-5 h-5 text-indigo-600" />
                </div>
                <div className="mt-2 text-3xl font-extrabold text-indigo-700">14 <span className="text-xs font-normal text-slate-500">người</span></div>
                <p className="mt-1 text-xs text-slate-600">02 PHT, 06 TTCM, 05 TPCM, 01 TTVP • Trần {quotaMode}%: <strong className="text-emerald-700">{computedAnnual.groupCaps['1'].capActive} suất</strong></p>
              </div>

              <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
                <div className="flex justify-between text-xs font-bold uppercase text-slate-500">
                  <span>Nhóm 2 (Giáo viên)</span><ClipboardCheck className="w-5 h-5 text-[#2563eb]" />
                </div>
                <div className="mt-2 text-3xl font-extrabold text-[#2563eb]">62 <span className="text-xs font-normal text-slate-500">giáo viên</span></div>
                <p className="mt-1 text-xs text-slate-600">Trần {quotaMode}%: <strong className="text-emerald-700">{computedAnnual.groupCaps['2'].capActive} suất</strong> • Chốt HTXS: <strong>{computedAnnual.groupCaps['2'].awarded}</strong></p>
              </div>

              <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
                <div className="flex justify-between text-xs font-bold uppercase text-slate-500">
                  <span>Nhóm 3 & Hợp đồng</span><Building2 className="w-5 h-5 text-amber-600" />
                </div>
                <div className="mt-2 text-3xl font-extrabold text-slate-800">4 + 3 <span className="text-xs font-normal text-slate-500">nhân viên</span></div>
                <p className="mt-1 text-xs text-slate-600">04 VC Hỗ trợ (trần <strong className="text-rose-600">0 suất</strong>) + 03 HĐLĐ tổng hợp riêng.</p>
              </div>
            </div>

            {/* Bảng kiểm soát trần suất HTXSNV theo Điều 26 */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[#1e3a5f] flex items-center gap-2">
                  <Award className="w-4 h-4 text-emerald-600" /> Bảng Kiểm soát trần suất Hoàn thành xuất sắc nhiệm vụ theo Điều 26 (Chế độ hiện tại: {quotaMode}%)
                </h3>
                <span className="text-xs text-slate-500">Tự động tính theo N thực tế đạt ≥ 70đ & không KHTNV</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-2.5">Nhóm vị trí việc làm</th>
                      <th className="px-3 py-2.5 text-center">Tổng quân số</th>
                      <th className="px-3 py-2.5 text-center">N hợp lệ (≥70đ)</th>
                      <th className="px-3 py-2.5 text-center">Trần 20% [N÷6]</th>
                      <th className="px-3 py-2.5 text-center">Trần 25% [N÷5]</th>
                      <th className="px-3 py-2.5 text-center">Đủ chuẩn HTXS</th>
                      <th className="px-3 py-2.5 text-center font-bold text-emerald-700">Chốt HTXS ({quotaMode}%)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {[
                      { g: '1', label: 'Nhóm 1: Viên chức quản lý (02 PHT, 06 TTCM, 05 TPCM, 01 TTVP)' },
                      { g: '2', label: 'Nhóm 2: Giáo viên trực tiếp giảng dạy (CMNV 01/GD-THPT)' },
                      { g: '3', label: 'Nhóm 3: Viên chức hỗ trợ (Thư viện, Thiết bị, Y tế, Văn thư)' },
                    ].map(({ g, label }) => {
                      const c = computedAnnual.groupCaps[g];
                      return (
                        <tr key={g} className="hover:bg-slate-50">
                          <td className="px-4 py-2.5 font-semibold text-slate-800">{label}</td>
                          <td className="px-3 py-2.5 text-center font-bold">{c.total}</td>
                          <td className="px-3 py-2.5 text-center">{c.validN}</td>
                          <td className="px-3 py-2.5 text-center font-semibold text-blue-700">{c.cap20} suất</td>
                          <td className="px-3 py-2.5 text-center font-semibold text-emerald-700">{c.cap25} suất</td>
                          <td className="px-3 py-2.5 text-center">{c.eligibleCount} người</td>
                          <td className="px-3 py-2.5 text-center font-extrabold text-emerald-700">{c.awarded} / {c.capActive} suất</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Cơ cấu 7 tổ */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-bold text-[#1e3a5f] flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-[#2563eb]" /> Cơ cấu 07 Tổ & Ban Giám hiệu
                  </h3>
                  <button onClick={() => setActiveTab('department')} className="text-xs font-semibold text-[#2563eb] hover:underline">
                    Chấm điểm Tổ →
                  </button>
                </div>
                <div className="space-y-2.5">
                  {DEPARTMENTS.map((d) => {
                    const members = STAFF_DATA.filter((s) => s.dept === d.name);
                    const head = STAFF_DATA.find((s) => s.id === d.headId);
                    const deputies = members.filter((s) => s.role === 'TPCM').map((s) => s.name).join(', ');
                    const res = computedDepts[d.name];
                    return (
                      <div key={d.name} className="p-3 rounded-lg border border-slate-200 flex items-center justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-sm font-bold text-slate-800">{d.name}</span>
                            <span className="text-[11px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold">{members.length} người</span>
                            {d.type === 'CM' && (
                              <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${d.hasCM12 ? 'bg-indigo-50 text-indigo-700' : 'bg-amber-50 text-amber-700'}`}>
                                {d.hasCM12 ? 'Có CM12 (2đ)' : 'Dồn CM04+05'}
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            TT: <strong>{head?.name}</strong>{deputies ? ` • TP: ${deputies}` : ''}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-sm font-extrabold text-[#1e3a5f]">{res.total.toFixed(2)}đ</div>
                          <div className="mt-0.5">{rankBadge(res.rank)}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 14 mốc thời gian */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                <h3 className="text-base font-bold text-[#1e3a5f] flex items-center gap-2 mb-3">
                  <Calendar className="w-5 h-5 text-[#2563eb]" /> Lộ trình 14 mốc thời gian (Phụ lục 4)
                </h3>
                <div className="space-y-2 max-h-[470px] overflow-y-auto pr-1">
                  {MILESTONES_14.map((m, i) => (
                    <div key={i} className="flex items-start gap-2.5 p-2 rounded-lg bg-slate-50 border border-slate-100">
                      <span className="px-2 py-0.5 rounded bg-blue-100 text-[#1e3a5f] text-[11px] font-bold shrink-0">{m.date}</span>
                      <div>
                        <div className="text-xs font-bold text-slate-800">{m.title}</div>
                        <div className="text-[11px] text-slate-500">{m.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* PHÂN HỆ 2: GIAO VIỆC & CHẤM ĐIỂM KPI QUÝ (BIỂU MẪU 02 & 03)      */}
        {/* ================================================================ */}
        {activeTab === 'quarterly' && (
          <div className="space-y-5">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">1. Chọn Tổ</label>
                  <select
                    value={qDept}
                    disabled={viewRole === 'Viên chức'}
                    onChange={(e) => handleSelectQDept(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium disabled:bg-slate-100"
                  >
                    {ALL_DEPT_FILTERS.map((d) => <option key={d} value={d}>{d} ({STAFF_DATA.filter((s) => s.dept === d).length})</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">2. Chọn Viên chức</label>
                  <select
                    value={activeStaff?.id || ''}
                    disabled={viewRole === 'Viên chức'}
                    onChange={(e) => setQStaffId(Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium disabled:bg-slate-100"
                  >
                    {staffInQDept.map((s) => <option key={s.id} value={s.id}>{s.name} — {s.role} (Nhóm {s.group})</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">3. Bậc nghề nghiệp (QĐ 5464)</label>
                  <select
                    value={activeStaffEval?.rankLevel || 'Bậc 3'}
                    onChange={(e) => {
                      const val = e.target.value;
                      setEvaluations((prev) => {
                        const updatedStaffEval = { ...prev[activeStaff.id], rankLevel: val };
                        pushRecordToCloud(`staff_${activeStaff.id}`, { eval: updatedStaffEval, bm01: bm01Notes[activeStaff.id] || {} });
                        return { ...prev, [activeStaff.id]: updatedStaffEval };
                      });
                    }}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium"
                  >
                    <option value="Bậc 3">Bậc 3 (Chuẩn / Hạng III)</option>
                    <option value="Bậc 4">Bậc 4 (Tiêu biểu / Hạng II)</option>
                    <option value="Bậc 2">Bậc 2 (Y tế / Văn thư)</option>
                    <option value="HĐLĐ">Hợp đồng lao động</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">4. Quý đánh giá</label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[1, 2, 3].map((q) => (
                      <button key={q} onClick={() => setQNum(q)} className={`py-2 rounded-lg text-xs font-bold border ${qNum === q ? 'bg-[#1e3a5f] text-white border-[#1e3a5f]' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>
                        Quý {q === 1 ? 'I' : q === 2 ? 'II' : 'III'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Thanh tóm tắt 6 trục */}
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-6 gap-2">
                {AXES_CONFIG.map((ax) => {
                  const st = qTotals.byAxis[ax.id] || { assigned: 0, evalPts: 0 };
                  return (
                    <div key={ax.id} className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                      <div className="font-bold text-[#1e3a5f] truncate">{ax.label}</div>
                      <div className="mt-1 flex justify-between text-[11px]">
                        <span className="text-slate-500">Giao: <b>{st.assigned}</b>/{ax.max}</span>
                        <span className="text-emerald-700 font-bold">Đạt: {st.evalPts.toFixed(2)}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Thanh công cụ xuất BM02 & BM03 */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-bold text-[#1e3a5f]">Giao: <span className={qTotals.assigned === 70 ? 'text-emerald-700' : 'text-rose-600'}>{qTotals.assigned.toFixed(2)}/70đ</span></span>
                  <span>•</span>
                  <span>Tự chấm: <strong>{qTotals.selfPts.toFixed(2)}đ</strong></span>
                  <span>•</span>
                  <span>Thẩm định (B): <strong className="text-base text-[#1e3a5f]">{qTotals.evalPts.toFixed(2)}đ</strong></span>
                  {rankBadge(qTotals.level)}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button onClick={() => setPrintModal('BM02')} className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold hover:bg-slate-50 inline-flex items-center gap-1"><Printer className="w-3.5 h-3.5 text-blue-600" /> In BM02</button>
                  <button onClick={() => handleExportForm('BM02', 'xls')} className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Excel BM02</button>
                  <button onClick={() => handleExportForm('BM02', 'csv')} className="px-2.5 py-1.5 rounded-lg bg-slate-700 text-white text-xs font-semibold hover:bg-slate-800 inline-flex items-center gap-1"><Download className="w-3.5 h-3.5" /> CSV BM02</button>
                  <span className="text-slate-300">|</span>
                  <button onClick={() => setPrintModal('BM03')} className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold hover:bg-slate-50 inline-flex items-center gap-1"><Printer className="w-3.5 h-3.5 text-blue-600" /> In BM03</button>
                  <button onClick={() => handleExportForm('BM03', 'xls')} className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Excel BM03</button>
                  <button onClick={() => handleExportForm('BM03', 'csv')} className="px-2.5 py-1.5 rounded-lg bg-slate-700 text-white text-xs font-semibold hover:bg-slate-800 inline-flex items-center gap-1"><Download className="w-3.5 h-3.5" /> CSV BM03</button>
                </div>
              </div>
            </div>

            {/* Bảng KPI Quý */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
                <h3 className="text-xs sm:text-sm font-bold text-[#1e3a5f]">BẢNG GIAO VIỆC & CHẤM ĐIỂM KPI QUÝ {qNum} ({activeStaff?.name})</h3>
                <button onClick={addTaskRow} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#2563eb] text-white text-xs font-semibold hover:bg-blue-700">
                  <Plus className="w-3.5 h-3.5" /> Thêm đầu việc
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                    <tr>
                      <th className="px-2 py-2 border-r border-slate-200 w-24">Trục / Mã</th>
                      <th className="px-3 py-2 border-r border-slate-200 min-w-[230px]">Sản phẩm, công việc & Minh chứng</th>
                      <th className="px-2 py-2 border-r border-slate-200 text-center w-16">Giao</th>
                      <th className="px-2 py-2 border-r border-slate-200 text-center bg-slate-50" colSpan={4}>Viên chức tự chấm (%)</th>
                      <th className="px-2 py-2 border-r border-slate-200 text-center bg-blue-50 text-[#1e3a5f]" colSpan={5}>Người đánh giá chấm (%)</th>
                      <th className="px-2 py-2 text-center w-9">Xóa</th>
                    </tr>
                    <tr className="bg-slate-50 text-[11px] text-slate-500 border-b border-slate-200">
                      <th className="border-r border-slate-200"></th><th className="border-r border-slate-200"></th><th className="text-center border-r border-slate-200">70đ</th>
                      <th className="text-center">SL</th><th className="text-center">CL</th><th className="text-center">TĐ</th><th className="text-center border-r border-slate-200">Điểm</th>
                      <th className="text-center bg-blue-50/40">SL</th><th className="text-center bg-blue-50/40">CL</th><th className="text-center bg-blue-50/40">TĐ</th><th className="text-center bg-blue-50/40">KPI%</th><th className="text-center bg-blue-50/40 border-r border-slate-200 font-bold text-[#1e3a5f]">Đạt</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {activeTasks.map((t) => {
                      const sK = calcKPI(t.selfSL, t.selfCL, t.selfTD, t.hasEvidence);
                      const sP = calcTaskPts(t.assigned, sK);
                      const eK = calcKPI(t.evalSL, t.evalCL, t.evalTD, t.hasEvidence);
                      const eP = calcTaskPts(t.assigned, eK);
                      const hasDiff = Math.abs(sP - eP) > 0.001;
                      return (
                        <tr key={t.id} className="align-top hover:bg-slate-50/60">
                          <td className="px-2 py-2 border-r border-slate-200 space-y-1">
                            <select value={t.axis} onChange={(e) => updateTask(t.id, { axis: e.target.value })} className="w-full rounded border border-slate-300 px-1 py-1 font-bold text-[#1e3a5f]">
                              {AXES_CONFIG.map((a) => <option key={a.id} value={a.id}>{a.id}</option>)}
                            </select>
                            <input value={t.code} onChange={(e) => updateTask(t.id, { code: e.target.value })} className="w-full rounded border border-slate-200 px-1 py-0.5 font-mono text-[11px]" />
                          </td>
                          <td className="px-2.5 py-2 border-r border-slate-200 space-y-1.5">
                            <textarea rows={2} value={t.name} onChange={(e) => updateTask(t.id, { name: e.target.value })} className="w-full rounded border border-slate-200 px-2 py-1 text-xs font-medium" />
                            <div className="flex items-center gap-2">
                              <label className="inline-flex items-center gap-1 text-[11px] font-semibold shrink-0">
                                <input type="checkbox" checked={t.hasEvidence} onChange={(e) => updateTask(t.id, { hasEvidence: e.target.checked })} /> Có MC
                              </label>
                              <input value={t.evidence} disabled={!t.hasEvidence} onChange={(e) => updateTask(t.id, { evidence: e.target.value })} className="w-full rounded border border-slate-200 px-2 py-0.5 text-[11px] text-blue-700 bg-slate-50 disabled:opacity-40" />
                            </div>
                            {viewRole !== 'Viên chức' && (
                              <div className="flex flex-wrap gap-1">
                                <button onClick={() => updateTask(t.id, { hasEvidence: true, evalSL: 100, evalCL: 100, evalTD: 100 })} className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-semibold">Vượt (100%)</button>
                                <button onClick={() => updateTask(t.id, { hasEvidence: true, evalSL: 90, evalCL: 90, evalTD: 90 })} className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-semibold">Đạt (90%)</button>
                                <button onClick={() => updateTask(t.id, { hasEvidence: true, evalSL: 90, evalCL: 70, evalTD: 90, note: 'Sửa nội dung chính (CL ≤ 70%)' })} className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-semibold">Sửa chính (70%)</button>
                                <button onClick={() => updateTask(t.id, { hasEvidence: false, evalSL: 0, evalCL: 0, evalTD: 0, note: 'Không có minh chứng' })} className="px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-semibold">Không MC (0%)</button>
                              </div>
                            )}
                            {hasDiff && (
                              <div className="p-1.5 rounded bg-amber-50 border border-amber-200 text-[11px] text-amber-800">
                                <AlertTriangle className="w-3.5 h-3.5 inline mr-1" />Chênh lệch ({sP.toFixed(2)} vs {eP.toFixed(2)}):
                                <input value={t.note} onChange={(e) => updateTask(t.id, { note: e.target.value })} placeholder="Ghi lý do..." className="mt-1 w-full rounded border border-amber-300 bg-white px-2 py-0.5" />
                              </div>
                            )}
                          </td>
                          <td className="px-1.5 py-2 border-r border-slate-200 text-center">
                            <input type="number" step="0.5" value={t.assigned} onChange={(e) => updateTask(t.id, { assigned: Number(e.target.value) })} className="w-12 rounded border border-slate-300 px-1 py-1 text-center font-bold" />
                          </td>
                          {['selfSL', 'selfCL', 'selfTD'].map((f) => (
                            <td key={f} className="px-1 py-2 text-center">
                              <input type="number" min="0" max="100" disabled={!t.hasEvidence} value={t[f]} onChange={(e) => updateTask(t.id, { [f]: Number(e.target.value) })} className="w-10 rounded border border-slate-200 px-0.5 py-1 text-center" />
                            </td>
                          ))}
                          <td className="px-1.5 py-2 border-r border-slate-200 text-center font-semibold text-slate-600">{sP.toFixed(2)}</td>
                          {['evalSL', 'evalCL', 'evalTD'].map((f) => (
                            <td key={f} className="px-1 py-2 text-center bg-blue-50/30">
                              <input type="number" min="0" max="100" disabled={!t.hasEvidence || viewRole === 'Viên chức'} value={t[f]} onChange={(e) => updateTask(t.id, { [f]: Number(e.target.value) })} className="w-10 rounded border border-blue-200 bg-white px-0.5 py-1 text-center font-semibold disabled:bg-slate-100" />
                            </td>
                          ))}
                          <td className="px-1.5 py-2 text-center bg-blue-50/30 font-semibold text-blue-700">{eK.toFixed(1)}%</td>
                          <td className="px-1.5 py-2 border-r border-slate-200 text-center bg-blue-50/50 font-extrabold text-[#1e3a5f]">{eP.toFixed(2)}</td>
                          <td className="px-1.5 py-2 text-center"><button onClick={() => removeTaskRow(t.id)} className="text-slate-400 hover:text-rose-600"><Trash2 className="w-4 h-4" /></button></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* PHÂN HỆ 3: TIÊU CHÍ CHUNG & XẾP LOẠI NĂM (BM 07, 01, 04, 06)     */}
        {/* ================================================================ */}
        {activeTab === 'annual' && (
          <div className="space-y-5">
            <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm flex flex-wrap gap-2">
              {[
                { id: 'bm07', label: '1. Biểu mẫu 07 (Tiêu chí chung A / 30đ)' },
                { id: 'bm04', label: '2. Biểu mẫu 04 (Theo dõi theo Tổ)' },
                { id: 'bm06', label: '3. Biểu mẫu 06 (Tổng hợp Toàn trường)' },
                { id: 'bm01', label: '4. Biểu mẫu 01 (Phiếu xếp loại Cá nhân)' },
              ].map((st) => (
                <button
                  key={st.id}
                  onClick={() => setAnnualSubTab(st.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition ${annualSubTab === st.id ? 'bg-[#1e3a5f] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                >
                  {st.label}
                </button>
              ))}
            </div>

            {/* SUB-TAB 1: BM07 */}
            {annualSubTab === 'bm07' && activeStaff && (
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-end justify-between gap-3">
                  <div className="flex flex-wrap gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Tổ</label>
                      <select
                        value={qDept}
                        disabled={viewRole === 'Viên chức'}
                        onChange={(e) => handleSelectQDept(e.target.value)}
                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
                      >
                        {ALL_DEPT_FILTERS.map((d) => <option key={d} value={d}>{d}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Viên chức</label>
                      <select
                        value={activeStaff.id}
                        disabled={viewRole === 'Viên chức'}
                        onChange={(e) => setQStaffId(Number(e.target.value))}
                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
                      >
                        {staffInQDept.map((s) => <option key={s.id} value={s.id}>{s.name} — {s.role}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <button onClick={() => setPrintModal('BM07')} className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold inline-flex items-center gap-1"><Printer className="w-3.5 h-3.5 text-blue-600" /> In BM07</button>
                    <button onClick={() => handleExportForm('BM07', 'xls')} className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Excel BM07</button>
                    <button onClick={() => handleExportForm('BM07', 'csv')} className="px-2.5 py-1.5 rounded-lg bg-slate-700 text-white text-xs font-semibold inline-flex items-center gap-1"><Download className="w-3.5 h-3.5" /> CSV BM07</button>
                  </div>
                </div>

                {activeStaffAnnual && (
                  <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div>
                      <div className="font-bold text-[#1e3a5f] text-sm mb-1">KẾT QUẢ TIÊU CHÍ CHUNG (A) – {activeStaff.name}</div>
                      <div>Điểm A: <strong className="text-base text-indigo-700">{activeStaffAnnual.scoreA.toFixed(2)} / 30,00</strong> • Điểm B năm: <strong>{activeStaffAnnual.bYear.toFixed(2)} / 70,00</strong></div>
                      <div className="mt-1.5 flex items-center gap-2">
                        <span className="text-base font-extrabold text-[#1e3a5f]">Tổng năm: {activeStaffAnnual.totalYear.toFixed(2)}đ</span>
                        {rankBadge(activeStaffAnnual.finalRank)}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="font-bold text-[#1e3a5f]">Kiểm tra điều kiện Tiêu chí chung (Điều 25):</div>
                      <div>{activeStaffAnnual.scoreA >= 27 ? '✅' : '❌'} Tổng điểm A ≥ 27,00 ({activeStaffAnnual.scoreA.toFixed(2)}đ)</div>
                      <div>{!activeStaffAnnual.hasLowCritA ? '✅' : '❌'} Không có nội dung nào chấm mức Đạt (50%) hoặc Chưa đạt (0%)</div>
                    </div>
                  </div>
                )}

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-100 text-slate-700 border-b border-slate-200">
                      <tr><th className="px-3 py-2 w-14">Mã</th><th className="px-3 py-2">Nội dung Tiêu chí chung (Biểu mẫu 07)</th><th className="px-3 py-2 text-center w-20">Tối đa</th><th className="px-3 py-2 w-64">Mức đạt / Điểm quy đổi</th></tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {CRITERIA_A_SCHEMA.map((c) => {
                        const val = evaluations[activeStaff.id]?.criteriaA[c.id];
                        return (
                          <tr key={c.id} className="hover:bg-slate-50">
                            <td className="px-3 py-2 font-bold text-[#1e3a5f]">{c.code}</td>
                            <td className="px-3 py-2">{c.label}</td>
                            <td className="px-3 py-2 text-center font-bold">{c.max}đ</td>
                            <td className="px-3 py-2">
                              {c.isInnovation ? (
                                <select value={val} onChange={(e) => updateCriteriaA(activeStaff.id, c.id, Number(e.target.value))} className="w-full rounded border border-indigo-300 px-2 py-1 text-xs font-semibold text-indigo-800 bg-indigo-50/40">
                                  <option value={4}>4,00đ – Cấp tỉnh / Hiệu quả toàn Trường</option>
                                  <option value={3}>3,00đ – Giải pháp hiệu quả cấp Tổ</option>
                                  <option value={2}>2,00đ – Cải tiến được Tổ ghi nhận</option>
                                  <option value={1}>1,00đ – Có đề xuất bằng văn bản</option>
                                  <option value={0}>0,00đ – Không có</option>
                                </select>
                              ) : (
                                <select value={val} onChange={(e) => updateCriteriaA(activeStaff.id, c.id, e.target.value)} className="w-full rounded border border-slate-300 px-2 py-1 text-xs font-semibold">
                                  <option value="TOT">Tốt (100% = {c.max}đ)</option>
                                  <option value="KHA">Khá (75% = {round2(c.max * 0.75)}đ)</option>
                                  <option value="DAT">Đạt (50% = {round2(c.max * 0.5)}đ)</option>
                                  <option value="CHUA_DAT">Chưa đạt (0đ)</option>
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
            )}

            {/* SUB-TAB 2: BM04 (THEO DÕI ĐIỂM CÁC KỲ THEO TỔ) */}
            {annualSubTab === 'bm04' && (
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Chọn Tổ / Đơn vị (Biểu mẫu 04)</label>
                    <select value={bm04Dept} onChange={(e) => setBm04Dept(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-[#1e3a5f]">
                      {ALL_DEPT_FILTERS.map((d) => <option key={d} value={d}>{d} ({STAFF_DATA.filter((s) => s.dept === d && s.group !== 'HT').length} người)</option>)}
                    </select>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <button onClick={() => setPrintModal('BM04')} className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold inline-flex items-center gap-1"><Printer className="w-3.5 h-3.5 text-blue-600" /> In BM04</button>
                    <button onClick={() => handleExportForm('BM04', 'xls')} className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Excel Tổ này</button>
                    <button onClick={() => handleExportForm('BM04', 'csv')} className="px-2.5 py-1.5 rounded-lg bg-slate-700 text-white text-xs font-semibold inline-flex items-center gap-1"><Download className="w-3.5 h-3.5" /> CSV Tổ này</button>
                    <button onClick={() => handleExportForm('BM04_ALL', 'xls')} className="px-2.5 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Excel Toàn trường</button>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="px-2.5 py-2.5 text-center w-10">TT</th>
                        <th className="px-3 py-2.5">Họ và tên</th>
                        <th className="px-3 py-2.5">Vị trí việc làm (mã)</th>
                        <th className="px-2.5 py-2.5 text-center">Nhóm</th>
                        <th className="px-2.5 py-2.5 text-center">B Quý I</th>
                        <th className="px-2.5 py-2.5 text-center">B Quý II</th>
                        <th className="px-2.5 py-2.5 text-center bg-blue-50/60">B 06 tháng</th>
                        <th className="px-2.5 py-2.5 text-center">B Quý III</th>
                        <th className="px-2.5 py-2.5 text-center font-bold text-[#1e3a5f]">B năm</th>
                        <th className="px-2.5 py-2.5 text-center text-indigo-700">A / 30</th>
                        <th className="px-2.5 py-2.5 text-center font-extrabold text-[#1e3a5f]">Điểm năm</th>
                        <th className="px-2.5 py-2.5 text-center">Mức quý (I/II/III)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {computedAnnual.list.filter((r) => r.dept === bm04Dept).map((r, i) => (
                        <tr key={r.id} className="hover:bg-slate-50">
                          <td className="px-2.5 py-2 text-center">{i + 1}</td>
                          <td className="px-3 py-2 font-bold text-slate-800">{r.name}</td>
                          <td className="px-3 py-2 text-slate-600">{r.vtvl}</td>
                          <td className="px-2 py-2 text-center font-bold">{r.group}</td>
                          {[1, 2].map((q) => (
                            <td key={q} className="px-1.5 py-2 text-center">
                              <input
                                type="number"
                                step="0.05"
                                min="0"
                                max="70"
                                disabled={viewRole === 'Viên chức'}
                                value={r.qScores[q]}
                                onChange={(e) => updateOverrideQ(r.id, q, e.target.value)}
                                className="w-16 rounded border border-slate-200 px-1 py-0.5 text-center font-semibold disabled:bg-slate-100"
                              />
                            </td>
                          ))}
                          <td className="px-2 py-2 text-center bg-blue-50/40 font-semibold text-blue-800">{r.b6m.toFixed(2)}</td>
                          <td className="px-1.5 py-2 text-center">
                            <input
                              type="number"
                              step="0.05"
                              min="0"
                              max="70"
                              disabled={viewRole === 'Viên chức'}
                              value={r.qScores[3]}
                              onChange={(e) => updateOverrideQ(r.id, 3, e.target.value)}
                              className="w-16 rounded border border-slate-200 px-1 py-0.5 text-center font-semibold disabled:bg-slate-100"
                            />
                          </td>
                          <td className="px-2 py-2 text-center font-bold text-[#1e3a5f]">{r.bYear.toFixed(2)}</td>
                          <td className="px-2 py-2 text-center font-semibold text-indigo-700">{r.scoreA.toFixed(2)}</td>
                          <td className="px-2 py-2 text-center font-extrabold text-sm text-[#1e3a5f]">{r.totalYear.toFixed(2)}</td>
                          <td className="px-2.5 py-2 text-center font-mono text-[11px]">{r.qLevels[1]}/{r.qLevels[2]}/{r.qLevels[3]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* SUB-TAB 3: BM06 (TỔNG HỢP XẾP LOẠI TOÀN TRƯỜNG) */}
            {annualSubTab === 'bm06' && (
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative">
                      <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-2" />
                      <input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Tìm họ tên..."
                        className="pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 text-xs w-44"
                      />
                    </div>
                    <select value={filterGroup} onChange={(e) => setFilterGroup(e.target.value)} className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold">
                      <option value="ALL">Tất cả nhóm (83)</option>
                      <option value="1">Nhóm 1 - Quản lý (14)</option>
                      <option value="2">Nhóm 2 - Giáo viên (62)</option>
                      <option value="3">Nhóm 3 - Hỗ trợ (4)</option>
                      <option value="HĐ">Hợp đồng lao động (3)</option>
                    </select>
                    <select value={filterDept} onChange={(e) => setFilterDept(e.target.value)} className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold">
                      <option value="ALL">Tất cả các Tổ</option>
                      {ALL_DEPT_FILTERS.map((d) => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    <button onClick={() => setPrintModal('BM06')} className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold inline-flex items-center gap-1"><Printer className="w-3.5 h-3.5 text-blue-600" /> In BM06</button>
                    <button onClick={() => handleExportForm('BM06', 'xls')} className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Excel BM06</button>
                    <button onClick={() => handleExportForm('BM06', 'csv')} className="px-2.5 py-1.5 rounded-lg bg-slate-700 text-white text-xs font-semibold inline-flex items-center gap-1"><Download className="w-3.5 h-3.5" /> CSV BM06</button>
                  </div>
                </div>

                {/* Dòng Tổng hợp chung theo đúng mẫu Biểu mẫu 06 */}
                <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3.5 text-xs text-emerald-950 font-medium">
                  <strong>Tổng hợp chung (83 nhân sự):</strong> Hoàn thành xuất sắc <strong>{sc.HTXS}</strong> người ({pctSummary(sc.HTXS)}%); Hoàn thành tốt <strong>{sc.HTT}</strong> người ({pctSummary(sc.HTT)}%); Hoàn thành <strong>{sc.HT}</strong> người ({pctSummary(sc.HT)}%); Không hoàn thành <strong>{sc.KHT}</strong> người ({pctSummary(sc.KHT)}%); Không xếp loại <strong>0</strong> người.
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="px-2.5 py-2.5 text-center w-10">TT</th>
                        <th className="px-3 py-2.5">Họ và tên</th>
                        <th className="px-3 py-2.5">Tổ</th>
                        <th className="px-2.5 py-2.5 text-center">Nhóm</th>
                        <th className="px-2.5 py-2.5 text-center">B Năm</th>
                        <th className="px-2.5 py-2.5 text-center">A / 30</th>
                        <th className="px-2.5 py-2.5 text-center font-extrabold text-[#1e3a5f]">Điểm năm</th>
                        <th className="px-2.5 py-2.5 text-center">Vượt mức</th>
                        <th className="px-3 py-2.5">Xếp loại cuối năm</th>
                        <th className="px-3 py-2.5">Ghi chú / Đối chiếu Điều 25-26</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {filteredAnnualList.map((r, idx) => (
                        <tr key={r.id} className="hover:bg-slate-50">
                          <td className="px-2.5 py-2 text-center">{idx + 1}</td>
                          <td className="px-3 py-2 font-bold text-slate-800">{r.name}</td>
                          <td className="px-3 py-2 text-slate-600">{r.dept}</td>
                          <td className="px-2 py-2 text-center font-bold">{r.group}</td>
                          <td className="px-2 py-2 text-center">{r.bYear.toFixed(2)}</td>
                          <td className="px-2 py-2 text-center">{r.scoreA.toFixed(2)}</td>
                          <td className="px-2 py-2 text-center font-extrabold text-[#1e3a5f]">{r.totalYear.toFixed(2)}</td>
                          <td className="px-2 py-2 text-center">{Math.round(r.exceededRatio * 100)}%</td>
                          <td className="px-3 py-2">{rankBadge(r.finalRank)}</td>
                          <td className="px-3 py-2 text-[11px] text-slate-600">{r.noteStatus}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* SUB-TAB 4: BM01 (PHIẾU ĐÁNH GIÁ, XẾP LOẠI CÁ NHÂN) */}
            {annualSubTab === 'bm01' && activeStaff && activeStaffAnnual && (
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-end justify-between gap-3">
                  <div className="flex flex-wrap gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Tổ</label>
                      <select
                        value={qDept}
                        disabled={viewRole === 'Viên chức'}
                        onChange={(e) => handleSelectQDept(e.target.value)}
                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
                      >
                        {ALL_DEPT_FILTERS.map((d) => <option key={d} value={d}>{d}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Viên chức</label>
                      <select
                        value={activeStaff.id}
                        disabled={viewRole === 'Viên chức'}
                        onChange={(e) => setQStaffId(Number(e.target.value))}
                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
                      >
                        {staffInQDept.map((s) => <option key={s.id} value={s.id}>{s.name} — {s.role}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <button onClick={() => setPrintModal('BM01')} className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold inline-flex items-center gap-1"><Printer className="w-3.5 h-3.5 text-blue-600" /> Xem & In A4 (BM01)</button>
                    <button onClick={() => handleExportForm('BM01', 'xls')} className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Excel BM01</button>
                    <button onClick={() => handleExportForm('BM01', 'csv')} className="px-2.5 py-1.5 rounded-lg bg-slate-700 text-white text-xs font-semibold inline-flex items-center gap-1"><Download className="w-3.5 h-3.5" /> CSV BM01</button>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
                    <div>
                      <div className="text-sm font-bold text-[#1e3a5f]">PHIẾU XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC – {activeStaff.name}</div>
                      <div className="text-slate-500">{activeStaff.vtvl} • {activeStaff.dept} • Nhóm {activeStaff.group}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-extrabold text-[#1e3a5f]">{activeStaffAnnual.totalYear.toFixed(2)} / 100đ</span>
                      {rankBadge(activeStaffAnnual.finalRank)}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">1. Ưu điểm, kết quả nổi bật (Tự đánh giá)</label>
                      <textarea
                        rows={4}
                        value={bm01Notes[activeStaff.id]?.strengths ?? 'Chấp hành nghiêm chủ trương, chính sách, quy chế chuyên môn; hoàn thành 100% kế hoạch giảng dạy và hồ sơ điện tử đúng hạn.'}
                        onChange={(e) => {
                          const val = e.target.value;
                          setBm01Notes((prev) => {
                            const updatedNotes = { ...prev[activeStaff.id], strengths: val };
                            pushRecordToCloud(`staff_${activeStaff.id}`, { eval: evaluations[activeStaff.id], bm01: updatedNotes });
                            return { ...prev, [activeStaff.id]: updatedNotes };
                          });
                        }}
                        className="w-full rounded-lg border border-slate-300 p-2.5"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">2. Hạn chế, tồn tại & hướng khắc phục</label>
                      <textarea
                        rows={4}
                        value={bm01Notes[activeStaff.id]?.weaknesses ?? 'Cần tiếp tục tăng cường ứng dụng học liệu số tương tác và chủ động hơn trong viết sáng kiến kinh nghiệm cấp tỉnh.'}
                        onChange={(e) => {
                          const val = e.target.value;
                          setBm01Notes((prev) => {
                            const updatedNotes = { ...prev[activeStaff.id], weaknesses: val };
                            pushRecordToCloud(`staff_${activeStaff.id}`, { eval: evaluations[activeStaff.id], bm01: updatedNotes });
                            return { ...prev, [activeStaff.id]: updatedNotes };
                          });
                        }}
                        className="w-full rounded-lg border border-slate-300 p-2.5"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">3. Ý kiến nhận xét của Tổ trưởng / Hiệu trưởng</label>
                      <textarea
                        rows={4}
                        disabled={viewRole === 'Viên chức'}
                        value={bm01Notes[activeStaff.id]?.leaderComment ?? `Nhất trí với kết quả chấm điểm ${activeStaffAnnual.totalYear.toFixed(2)}/100đ và mức xếp loại ${rankText(activeStaffAnnual.finalRank)}.`}
                        onChange={(e) => {
                          const val = e.target.value;
                          setBm01Notes((prev) => {
                            const updatedNotes = { ...prev[activeStaff.id], leaderComment: val };
                            pushRecordToCloud(`staff_${activeStaff.id}`, { eval: evaluations[activeStaff.id], bm01: updatedNotes });
                            return { ...prev, [activeStaff.id]: updatedNotes };
                          });
                        }}
                        className="w-full rounded-lg border border-slate-300 p-2.5 bg-blue-50/30 disabled:bg-slate-100"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================================================================ */}
        {/* PHÂN HỆ 4: BIÊN BẢN HỌP TỔ NHẬN XÉT, ĐÁNH GIÁ (BIỂU MẪU 05)      */}
        {/* ================================================================ */}
        {activeTab === 'meeting' && (
          <div className="space-y-5">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b pb-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Chọn Tổ tổ chức họp (Biểu mẫu 05)</label>
                  <select value={meetingDept} onChange={(e) => setMeetingDept(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-[#1e3a5f]">
                    {DEPARTMENTS.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button onClick={handleAutoFillMeetingComments} className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold inline-flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Điền gợi ý nhận xét nhanh
                  </button>
                  <button onClick={() => setPrintModal('BM05')} className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold inline-flex items-center gap-1"><Printer className="w-3.5 h-3.5 text-blue-600" /> In BM05</button>
                  <button onClick={() => handleExportForm('BM05', 'xls')} className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Excel BM05</button>
                  <button onClick={() => handleExportForm('BM05', 'csv')} className="px-2.5 py-1.5 rounded-lg bg-slate-700 text-white text-xs font-semibold inline-flex items-center gap-1"><Download className="w-3.5 h-3.5" /> CSV BM05</button>
                </div>
              </div>

              {/* Thông tin hành chính cuộc họp */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Ngày họp</label>
                  <input value={activeMeeting.date} onChange={(e) => updateMeeting({ date: e.target.value })} className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5" />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Bắt đầu / Kết thúc</label>
                  <div className="flex gap-1">
                    <input value={activeMeeting.timeStart} onChange={(e) => updateMeeting({ timeStart: e.target.value })} className="w-1/2 rounded-lg border border-slate-300 px-2 py-1.5" />
                    <input value={activeMeeting.timeEnd} onChange={(e) => updateMeeting({ timeEnd: e.target.value })} className="w-1/2 rounded-lg border border-slate-300 px-2 py-1.5" />
                  </div>
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Chủ trì cuộc họp</label>
                  <input value={activeMeeting.chairName} onChange={(e) => updateMeeting({ chairName: e.target.value })} className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 font-semibold" />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Thư ký ghi biên bản</label>
                  <input value={activeMeeting.secretaryName} onChange={(e) => updateMeeting({ secretaryName: e.target.value })} className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 font-semibold" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs items-center">
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Địa điểm họp</label>
                  <input value={activeMeeting.location} onChange={(e) => updateMeeting({ location: e.target.value })} className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5" />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Số thành viên có mặt / Tổng số ({meetingMembers.length})</label>
                  <input
                    type="number"
                    min="0"
                    max={meetingMembers.length}
                    value={activeMeeting.presentCount}
                    onChange={(e) => updateMeeting({ presentCount: Number(e.target.value) })}
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 font-bold"
                  />
                </div>
                <div className={`p-2.5 rounded-lg border font-semibold ${isMeetingValid ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-rose-50 border-rose-200 text-rose-800'}`}>
                  Tỷ lệ dự họp: <strong>{meetingAttendancePct.toFixed(1)}%</strong> ({isMeetingValid ? 'Đạt chuẩn ≥ 2/3 theo Điều 29' : 'Không hợp lệ: dưới 2/3 thành viên!'})
                </div>
              </div>
            </div>

            {/* Bảng biểu quyết từng thành viên */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="px-2.5 py-2.5 text-center w-10">TT</th>
                    <th className="px-3 py-2.5">Họ và tên</th>
                    <th className="px-2.5 py-2.5 text-center">Điểm năm</th>
                    <th className="px-3 py-2.5">Tự xếp loại</th>
                    <th className="px-3 py-2.5 min-w-[260px]">Ý kiến nhận xét chủ yếu của Tổ</th>
                    <th className="px-3 py-2.5">Mức đề xuất</th>
                    <th className="px-2.5 py-2.5 text-center">Phiếu đồng ý</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {meetingMembers.map((m, idx) => {
                    const row = getMeetingRow(m);
                    return (
                      <tr key={m.id} className="hover:bg-slate-50">
                        <td className="px-2.5 py-2 text-center">{idx + 1}</td>
                        <td className="px-3 py-2 font-bold text-slate-800">{m.name}</td>
                        <td className="px-2.5 py-2 text-center font-extrabold text-[#1e3a5f]">{m.totalYear.toFixed(2)}</td>
                        <td className="px-3 py-2">{rankBadge(m.selfRank)}</td>
                        <td className="px-3 py-2">
                          <input
                            value={row.comment}
                            onChange={(e) => updateMeetingMember(m.id, { comment: e.target.value })}
                            className="w-full rounded border border-slate-300 px-2 py-1"
                          />
                        </td>
                        <td className="px-3 py-2">
                          <select
                            value={row.proposedRank}
                            onChange={(e) => updateMeetingMember(m.id, { proposedRank: e.target.value })}
                            className="rounded border border-slate-300 px-2 py-1 font-semibold"
                          >
                            <option value="HTXS">Hoàn thành xuất sắc</option>
                            <option value="HTT">Hoàn thành tốt</option>
                            <option value="HT">Hoàn thành NV</option>
                            <option value="KHT">Không hoàn thành</option>
                          </select>
                        </td>
                        <td className="px-2.5 py-2 text-center">
                          <div className="inline-flex items-center gap-1">
                            <input
                              type="number"
                              min="0"
                              max={activeMeeting.presentCount}
                              value={row.votes}
                              onChange={(e) => updateMeetingMember(m.id, { votes: Number(e.target.value) })}
                              className="w-12 rounded border border-slate-300 px-1 py-0.5 text-center font-bold"
                            />
                            <span className="text-slate-500">/{activeMeeting.presentCount}</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* PHÂN HỆ 5: ĐÁNH GIÁ, XẾP LOẠI TỔ (TC-01 -> TC-06)                */}
        {/* ================================================================ */}
        {activeTab === 'department' && (
          <div className="space-y-5">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Chọn Tổ đánh giá</label>
                  <select value={selectedDeptName} onChange={(e) => setSelectedDeptName(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-[#1e3a5f]">
                    {DEPARTMENTS.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
                  </select>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-4">
                  {[
                    { id: 'tc01_03', label: '1. Giao việc & Sổ theo dõi (TC-01, TC-03)' },
                    { id: 'tc06', label: '2. Bảng chấm chi tiết 100đ (TC-06)' },
                    { id: 'tc02_04', label: '3. Tự đánh giá & Minh chứng (TC-02, TC-04)' },
                    { id: 'tc05', label: '4. Tổng hợp 07 Tổ toàn trường (TC-05)' },
                  ].map((st) => (
                    <button
                      key={st.id}
                      onClick={() => setDeptSubTab(st.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold ${deptSubTab === st.id ? 'bg-[#1e3a5f] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-right">
                <div className="text-xs text-slate-500">Tổng điểm Tổ: <strong className="text-base text-[#1e3a5f]">{activeDeptRes.total.toFixed(2)} / 100đ</strong></div>
                <div className="mt-0.5">{rankBadge(activeDeptRes.rank)}</div>
              </div>
            </div>

            {/* SUB-TAB 1: TC-01 & TC-03 */}
            {deptSubTab === 'tc01_03' && (
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="inline-flex items-center gap-1.5 font-semibold">
                      <input
                        type="checkbox"
                        checked={activeDeptEv.useCol25}
                        onChange={(e) => updateDeptEv({ useCol25: e.target.checked })}
                      />
                      Dùng cột 25 điểm (dành 5đ cho nhiệm vụ đột xuất B1.2)
                    </label>
                    {activeDeptEv.useCol25 && (
                      <div className="inline-flex items-center gap-1">
                        <span>Điểm đột xuất B1.2:</span>
                        <input
                          type="number"
                          step="0.5"
                          min="0"
                          max="5"
                          value={activeDeptEv.b1_2}
                          onChange={(e) => updateDeptEv({ b1_2: Number(e.target.value) })}
                          className="w-16 rounded border border-slate-300 px-2 py-1 font-bold text-center"
                        />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <button onClick={() => handleExportForm('TC01', 'xls')} className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Excel TC-01</button>
                    <button onClick={() => handleExportForm('TC03', 'xls')} className="px-2.5 py-1.5 rounded-lg bg-indigo-600 text-white font-semibold inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Excel TC-03</button>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="px-2.5 py-2.5 text-center w-14">Mã</th>
                        <th className="px-3 py-2.5">Nhiệm vụ & Sản phẩm (Mẫu TC-01 / TC-03)</th>
                        <th className="px-2.5 py-2.5 text-center">Giao</th>
                        <th className="px-2.5 py-2.5 text-center">Đạt</th>
                        <th className="px-2.5 py-2.5 text-center">Đúng hạn</th>
                        <th className="px-2.5 py-2.5 text-center">Vượt mức</th>
                        <th className="px-3 py-2.5">Mã minh chứng</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {activeDeptEv.tasksB1.map((t) => {
                        const maxP = activeDeptEv.useCol25 ? t.pts25 : t.pts30;
                        const achP = activeDeptEv.useCol25 ? t.achieved25 : t.achieved30;
                        return (
                          <tr key={t.code} className="hover:bg-slate-50">
                            <td className="px-2.5 py-2 text-center font-bold text-[#1e3a5f]">{t.code}</td>
                            <td className="px-3 py-2">
                              <div className="font-semibold text-slate-800">{t.label}</div>
                              <div className="text-[11px] text-slate-500">{t.product}</div>
                            </td>
                            <td className="px-2.5 py-2 text-center font-bold">{maxP}đ</td>
                            <td className="px-2.5 py-2 text-center">
                              <input
                                type="number"
                                step="0.25"
                                min="0"
                                max={maxP}
                                value={achP}
                                onChange={(e) => {
                                  const v = Math.min(maxP, Math.max(0, Number(e.target.value)));
                                  updateDeptTask(t.code, activeDeptEv.useCol25 ? { achieved25: v } : { achieved30: v });
                                }}
                                className="w-16 rounded border border-slate-300 px-1 py-0.5 text-center font-bold text-[#1e3a5f]"
                              />
                            </td>
                            <td className="px-2.5 py-2 text-center">
                              <input type="checkbox" checked={t.onTime} onChange={(e) => updateDeptTask(t.code, { onTime: e.target.checked })} />
                            </td>
                            <td className="px-2.5 py-2 text-center">
                              <input type="checkbox" checked={t.exceeded} onChange={(e) => updateDeptTask(t.code, { exceeded: e.target.checked })} />
                            </td>
                            <td className="px-3 py-2">
                              <input
                                value={t.evidenceCode}
                                onChange={(e) => updateDeptTask(t.code, { evidenceCode: e.target.value })}
                                className="w-28 rounded border border-slate-200 px-2 py-0.5 font-mono text-[11px]"
                              />
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* SUB-TAB 2: TC-06 (BẢNG CHẤM CHI TIẾT 100Đ) */}
            {deptSubTab === 'tc06' && (
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-[#1e3a5f]">Điểm A: {activeDeptRes.sumA.toFixed(2)}/30đ</span> •{' '}
                    <span className="font-bold text-indigo-700">Điểm B: {activeDeptRes.sumB.toFixed(2)}/70đ</span> •{' '}
                    <span className="font-extrabold text-emerald-700 text-sm">Tổng: {activeDeptRes.total.toFixed(2)}/100đ</span>
                  </div>
                  <button onClick={() => handleExportForm('TC06', 'xls')} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold inline-flex items-center gap-1">
                    <FileSpreadsheet className="w-3.5 h-3.5" /> Xuất Excel TC-06
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="px-4 py-2.5 bg-slate-50 border-b font-bold text-xs text-[#1e3a5f]">I. TIÊU CHÍ CHUNG CỦA TỔ (A = {activeDeptRes.sumA.toFixed(2)} / 30đ)</div>
                    <div className="divide-y divide-slate-200 text-xs max-h-[460px] overflow-y-auto">
                      {DEPT_CRITERIA_A.map((c) => (
                        <div key={c.id} className="p-2.5 flex items-center justify-between gap-2">
                          <div>
                            <span className="font-bold text-[#1e3a5f] mr-1.5">{c.id}</span>
                            <span>{c.label}</span>
                          </div>
                          <select
                            value={activeDeptEv.scoresA[c.id]}
                            onChange={(e) => updateDeptEv({ scoresA: { ...activeDeptEv.scoresA, [c.id]: Number(e.target.value) } })}
                            className="rounded border border-slate-300 px-2 py-1 font-semibold shrink-0"
                          >
                            <option value={4}>Mức 4 (2,00đ)</option>
                            <option value={3}>Mức 3 (1,50đ)</option>
                            <option value={2}>Mức 2 (1,00đ)</option>
                            <option value={1}>Mức 1 (0,50đ)</option>
                            <option value={0}>Mức 0 (0đ)</option>
                          </select>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-3 text-xs">
                    <div className="font-bold text-[#1e3a5f] border-b pb-2">II. TIÊU CHÍ KẾT QUẢ NHIỆM VỤ B2 – B4 (B1 = {activeDeptRes.sumB1.toFixed(2)}đ)</div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-semibold mb-1">B2.1 Chất lượng sản phẩm (Tối đa 12đ)</label>
                        <input type="number" step="0.5" min="0" max="12" value={activeDeptEv.b2_1} onChange={(e) => updateDeptEv({ b2_1: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-2.5 py-1.5 font-bold" />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">B2.2 Tỷ lệ hài lòng % (Bảng 1.5 → {activeDeptRes.b2_2.toFixed(1)}đ)</label>
                        <input type="number" min="0" max="100" value={activeDeptEv.satisfactionPct} onChange={(e) => updateDeptEv({ satisfactionPct: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-2.5 py-1.5 font-bold text-emerald-700" />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">B2.3 Cải thiện chất lượng (Tối đa 4đ)</label>
                        <input type="number" step="0.5" min="0" max="4" value={activeDeptEv.b2_3} onChange={(e) => updateDeptEv({ b2_3: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-2.5 py-1.5 font-bold" />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">B3.1 Sử dụng thiết bị, học liệu (Tối đa 5đ)</label>
                        <input type="number" step="0.5" min="0" max="5" value={activeDeptEv.b3_1} onChange={(e) => updateDeptEv({ b3_1: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-2.5 py-1.5 font-bold" />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">B3.2 Phối hợp, vận dụng BDTX (Tối đa 5đ)</label>
                        <input type="number" step="0.5" min="0" max="5" value={activeDeptEv.b3_2} onChange={(e) => updateDeptEv({ b3_2: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-2.5 py-1.5 font-bold" />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">B4.1 Cải tiến cách làm (Tối đa 3đ)</label>
                        <input type="number" step="0.5" min="0" max="3" value={activeDeptEv.b4_1} onChange={(e) => updateDeptEv({ b4_1: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-2.5 py-1.5 font-bold" />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">B4.2 Ứng dụng CNTT, dữ liệu (Tối đa 3đ)</label>
                        <input type="number" step="0.5" min="0" max="3" value={activeDeptEv.b4_2} onChange={(e) => updateDeptEv({ b4_2: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-2.5 py-1.5 font-bold" />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">B4.3 Giải pháp, sáng kiến (Tối đa 4đ)</label>
                        <input type="number" step="0.5" min="0" max="4" value={activeDeptEv.b4_3} onChange={(e) => updateDeptEv({ b4_3: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-2.5 py-1.5 font-bold" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SUB-TAB 3: TC-02 & TC-04 */}
            {deptSubTab === 'tc02_04' && (
              <div className="space-y-4">
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3 text-xs">
                  <div className="flex justify-between items-center border-b pb-2">
                    <h4 className="font-bold text-sm text-[#1e3a5f]">BẢN TỰ ĐÁNH GIÁ CỦA TỔ (MẪU TC-02)</h4>
                    <button onClick={() => handleExportForm('TC02', 'xls')} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Xuất Excel TC-02</button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block font-bold mb-1">1. Ưu điểm nổi bật của Tổ</label>
                      <textarea rows={3} value={activeDeptEv.tc02Advantages} onChange={(e) => updateDeptEv({ tc02Advantages: e.target.value })} className="w-full rounded-lg border border-slate-300 p-2" />
                    </div>
                    <div>
                      <label className="block font-bold mb-1">2. Hạn chế, nguyên nhân & khắc phục</label>
                      <textarea rows={3} value={activeDeptEv.tc02Limitations} onChange={(e) => updateDeptEv({ tc02Limitations: e.target.value })} className="w-full rounded-lg border border-slate-300 p-2" />
                    </div>
                    <div>
                      <label className="block font-bold mb-1">3. Ý kiến thẩm định của Phó Hiệu trưởng</label>
                      <textarea rows={3} value={activeDeptEv.tc02PhtComment} onChange={(e) => updateDeptEv({ tc02PhtComment: e.target.value })} className="w-full rounded-lg border border-slate-300 p-2 bg-blue-50/30" />
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="px-4 py-3 bg-slate-50 border-b flex justify-between items-center">
                    <span className="text-xs font-bold text-[#1e3a5f] flex items-center gap-1.5"><FolderOpen className="w-4 h-4 text-blue-600" /> DANH MỤC MINH CHỨNG CỦA TỔ (MẪU TC-04)</span>
                    <div className="flex gap-2">
                      <button onClick={addDeptEvidence} className="px-2.5 py-1 rounded bg-[#2563eb] text-white text-xs font-semibold inline-flex items-center gap-1"><Plus className="w-3.5 h-3.5" /> Thêm minh chứng</button>
                      <button onClick={() => handleExportForm('TC04', 'xls')} className="px-2.5 py-1 rounded bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Excel TC-04</button>
                    </div>
                  </div>
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-100 border-b">
                      <tr><th className="px-3 py-2 w-28">Mã MC</th><th className="px-3 py-2">Tên minh chứng</th><th className="px-3 py-2 w-28">Thời điểm</th><th className="px-3 py-2">Nơi lưu</th><th className="px-3 py-2 w-28">Tiêu chí</th><th className="px-2 py-2 w-10">Xóa</th></tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {activeDeptEv.evidences.map((evItem) => (
                        <tr key={evItem.id}>
                          <td className="px-2 py-1.5"><input value={evItem.code} onChange={(e) => updateDeptEv({ evidences: activeDeptEv.evidences.map((x) => (x.id === evItem.id ? { ...x, code: e.target.value } : x)) })} className="w-full rounded border border-slate-200 px-1.5 py-1 font-mono" /></td>
                          <td className="px-2 py-1.5"><input value={evItem.name} onChange={(e) => updateDeptEv({ evidences: activeDeptEv.evidences.map((x) => (x.id === evItem.id ? { ...x, name: e.target.value } : x)) })} className="w-full rounded border border-slate-200 px-2 py-1" /></td>
                          <td className="px-2 py-1.5"><input value={evItem.date} onChange={(e) => updateDeptEv({ evidences: activeDeptEv.evidences.map((x) => (x.id === evItem.id ? { ...x, date: e.target.value } : x)) })} className="w-full rounded border border-slate-200 px-1.5 py-1" /></td>
                          <td className="px-2 py-1.5"><input value={evItem.location} onChange={(e) => updateDeptEv({ evidences: activeDeptEv.evidences.map((x) => (x.id === evItem.id ? { ...x, location: e.target.value } : x)) })} className="w-full rounded border border-slate-200 px-2 py-1" /></td>
                          <td className="px-2 py-1.5"><input value={evItem.criteria} onChange={(e) => updateDeptEv({ evidences: activeDeptEv.evidences.map((x) => (x.id === evItem.id ? { ...x, criteria: e.target.value } : x)) })} className="w-full rounded border border-slate-200 px-1.5 py-1" /></td>
                          <td className="px-2 py-1.5 text-center"><button onClick={() => removeDeptEvidence(evItem.id)} className="text-slate-400 hover:text-rose-600"><Trash2 className="w-4 h-4" /></button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* SUB-TAB 4: TC-05 (TỔNG HỢP 07 TỔ TOÀN TRƯỜNG) */}
            {deptSubTab === 'tc05' && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-4 py-3 bg-slate-50 border-b flex justify-between items-center">
                  <span className="text-xs font-bold text-[#1e3a5f]">BẢNG TỔNG HỢP KẾT QUẢ ĐÁNH GIÁ 07 TỔ (MẪU TC-05 — TRẦN TỐI ĐA 01 TỔ HTXS THEO ĐIỀU 11)</span>
                  <div className="flex gap-1.5">
                    <button onClick={() => handleExportForm('TC05', 'xls')} className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Excel TC-05</button>
                    <button onClick={() => handleExportForm('TC05', 'csv')} className="px-2.5 py-1.5 rounded-lg bg-slate-700 text-white text-xs font-semibold inline-flex items-center gap-1"><Download className="w-3.5 h-3.5" /> CSV TC-05</button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-100 border-b font-semibold">
                      <tr>
                        <th className="px-3 py-2.5 text-center w-10">TT</th>
                        <th className="px-3 py-2.5">Tên Tổ</th>
                        <th className="px-3 py-2.5 text-center">A / 30</th>
                        <th className="px-3 py-2.5 text-center">B / 70</th>
                        <th className="px-3 py-2.5 text-center font-extrabold text-[#1e3a5f]">Tổng / 100</th>
                        <th className="px-3 py-2.5 text-center">Đúng hạn</th>
                        <th className="px-3 py-2.5 text-center">Vượt mức</th>
                        <th className="px-3 py-2.5">Hiệu trưởng công nhận</th>
                        <th className="px-3 py-2.5">Ghi chú đối chiếu Điều 11</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {DEPARTMENTS.map((d, idx) => {
                        const r = computedDepts[d.name];
                        return (
                          <tr key={d.name} className="hover:bg-slate-50">
                            <td className="px-3 py-2 text-center">{idx + 1}</td>
                            <td className="px-3 py-2 font-bold text-slate-800">{d.name}</td>
                            <td className="px-3 py-2 text-center">{r.sumA.toFixed(2)}</td>
                            <td className="px-3 py-2 text-center">{r.sumB.toFixed(2)}</td>
                            <td className="px-3 py-2 text-center font-extrabold text-[#1e3a5f]">{r.total.toFixed(2)}</td>
                            <td className="px-3 py-2 text-center">{r.onTimeCount}/{r.totalTasks}</td>
                            <td className="px-3 py-2 text-center">{Math.round(r.exceededRatio * 100)}%</td>
                            <td className="px-3 py-2">{rankBadge(r.rank)}</td>
                            <td className="px-3 py-2 text-[11px] text-slate-600">{r.note}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* ================================================================== */}
      {/* MODAL TRUNG TÂM XUẤT EXCEL & CSV (TRỌN BỘ 13 BIỂU MẪU)             */}
      {/* ================================================================== */}
      {exportCenterOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto print:hidden">
          <div className="bg-white rounded-xl max-w-4xl w-full shadow-2xl overflow-hidden">
            <div className="px-5 py-3.5 bg-[#1e3a5f] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-emerald-300" />
                <span className="text-sm font-bold">Trung tâm Xuất Excel (.xls chuẩn hành chính) & CSV (.csv) – 13 Biểu mẫu</span>
              </div>
              <button onClick={() => setExportCenterOpen(false)} className="p-1 hover:bg-white/10 rounded"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-5 max-h-[78vh] overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="space-y-2">
                <div className="font-bold text-[#1e3a5f] uppercase border-b pb-1">Phụ lục 6: Biểu mẫu Viên chức (BM 01 → BM 07)</div>
                {[
                  { code: 'BM01', title: `Biểu mẫu 01 – Phiếu xếp loại cá nhân (${activeStaff?.name})` },
                  { code: 'BM02', title: `Biểu mẫu 02 – Phiếu giao nhiệm vụ Quý ${qNum} (${activeStaff?.name})` },
                  { code: 'BM03', title: `Biểu mẫu 03 – Bảng theo dõi & tính điểm Quý ${qNum} (${activeStaff?.name})` },
                  { code: 'BM04', title: `Biểu mẫu 04 – Theo dõi điểm năm (${bm04Dept})` },
                  { code: 'BM04_ALL', title: 'Biểu mẫu 04 – Tổng hợp điểm các kỳ Toàn trường (83 người)' },
                  { code: 'BM05', title: `Biểu mẫu 05 – Biên bản họp nhận xét (${meetingDept})` },
                  { code: 'BM06', title: `Biểu mẫu 06 – Tổng hợp xếp loại Toàn trường (Trần ${quotaMode}%)` },
                  { code: 'BM07', title: `Biểu mẫu 07 – Tiêu chí chung A / 30đ (${activeStaff?.name})` },
                ].map((item) => (
                  <div key={item.code} className="p-2.5 rounded-lg border border-slate-200 flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-800">{item.title}</span>
                    <div className="flex gap-1 shrink-0">
                      <button onClick={() => handleExportForm(item.code, 'xls')} className="px-2 py-1 rounded bg-emerald-600 text-white font-bold hover:bg-emerald-700">.XLS</button>
                      <button onClick={() => handleExportForm(item.code, 'csv')} className="px-2 py-1 rounded bg-slate-700 text-white font-bold hover:bg-slate-800">.CSV</button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <div className="font-bold text-[#1e3a5f] uppercase border-b pb-1">Phụ lục 5: Biểu mẫu Tổ chuyên môn & VP (TC-01 → TC-06)</div>
                {[
                  { code: 'TC01', title: `Mẫu TC-01 – Danh mục nhiệm vụ giao (${selectedDeptName})` },
                  { code: 'TC02', title: `Mẫu TC-02 – Bản tự đánh giá xếp loại (${selectedDeptName})` },
                  { code: 'TC03', title: `Mẫu TC-03 – Sổ theo dõi thực hiện nhiệm vụ (${selectedDeptName})` },
                  { code: 'TC04', title: `Mẫu TC-04 – Danh mục minh chứng (${selectedDeptName})` },
                  { code: 'TC05', title: 'Mẫu TC-05 – Tổng hợp xếp loại 07 Tổ Toàn trường' },
                  { code: 'TC06', title: `Mẫu TC-06 – Bảng chấm chi tiết 100đ (${selectedDeptName})` },
                ].map((item) => (
                  <div key={item.code} className="p-2.5 rounded-lg border border-slate-200 flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-800">{item.title}</span>
                    <div className="flex gap-1 shrink-0">
                      <button onClick={() => handleExportForm(item.code, 'xls')} className="px-2 py-1 rounded bg-emerald-600 text-white font-bold hover:bg-emerald-700">.XLS</button>
                      <button onClick={() => handleExportForm(item.code, 'csv')} className="px-2 py-1 rounded bg-slate-700 text-white font-bold hover:bg-slate-800">.CSV</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* MODAL XEM TRƯỚC & IN A4                                            */}
      {/* ================================================================== */}
      {printModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto print:static print:bg-white print:p-0">
          <div className="bg-white rounded-xl max-w-4xl w-full shadow-2xl overflow-hidden print:shadow-none print:max-w-none">
            <div className="px-5 py-3 bg-[#1e3a5f] text-white flex items-center justify-between print:hidden">
              <span className="text-sm font-bold">Xem trước & In khổ A4 ({printModal})</span>
              <div className="flex items-center gap-2">
                <button onClick={() => window.print()} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 text-white text-xs font-bold hover:bg-emerald-600">
                  <Printer className="w-4 h-4" /> In / Lưu PDF
                </button>
                <button onClick={() => setPrintModal(null)} className="p-1 hover:bg-white/10 rounded"><X className="w-5 h-5" /></button>
              </div>
            </div>
            <div className="p-8 text-slate-900 text-xs space-y-4 max-h-[80vh] overflow-y-auto print:max-h-none print:overflow-visible">
              <div className="grid grid-cols-2 text-center">
                <div><div className="uppercase">SỞ GIÁO DỤC VÀ ĐÀO TẠO TỈNH NINH BÌNH</div><div className="uppercase font-bold text-sm">TRƯỜNG THPT NAM TRỰC</div></div>
                <div><div className="uppercase font-bold">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</div><div className="font-bold underline">Độc lập - Tự do - Hạnh phúc</div></div>
              </div>

              {printModal === 'BM05' ? (
                <>
                  <div className="text-center"><div className="text-base font-bold uppercase">BIÊN BẢN HỌP NHẬN XÉT, ĐÁNH GIÁ VIÊN CHỨC (BIỂU MẪU 05)</div><div className="italic">{meetingDept} – Năm học 2026 - 2027</div></div>
                  <p><strong>1. Thời gian, địa điểm:</strong> {activeMeeting.timeStart}, ngày {activeMeeting.date} tại {activeMeeting.location}.</p>
                  <p><strong>2. Thành phần:</strong> Chủ trì: {activeMeeting.chairName} ({activeMeeting.chairRole}); Thư ký: {activeMeeting.secretaryName}. Có mặt: {activeMeeting.presentCount}/{meetingMembers.length} ({meetingAttendancePct.toFixed(1)}%).</p>
                  <table className="w-full border-collapse border border-slate-400">
                    <thead><tr className="bg-slate-100"><th className="border border-slate-400 p-1">TT</th><th className="border border-slate-400 p-1">Họ và tên</th><th className="border border-slate-400 p-1">Điểm năm</th><th className="border border-slate-400 p-1">Ý kiến nhận xét</th><th className="border border-slate-400 p-1">Đề xuất</th><th className="border border-slate-400 p-1">Biểu quyết</th></tr></thead>
                    <tbody>
                      {meetingMembers.map((m, i) => {
                        const r = getMeetingRow(m);
                        return (
                          <tr key={m.id}>
                            <td className="border border-slate-400 p-1 text-center">{i + 1}</td>
                            <td className="border border-slate-400 p-1 font-bold">{m.name}</td>
                            <td className="border border-slate-400 p-1 text-center">{m.totalYear.toFixed(2)}</td>
                            <td className="border border-slate-400 p-1">{r.comment}</td>
                            <td className="border border-slate-400 p-1 font-bold">{rankText(r.proposedRank)}</td>
                            <td className="border border-slate-400 p-1 text-center">{r.votes}/{activeMeeting.presentCount}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </>
              ) : (
                <div className="space-y-3">
                  <div className="text-center">
                    <div className="text-base font-bold uppercase">BIỂU MẪU {printModal} – ĐÁNH GIÁ CHẤT LƯỢNG NĂM HỌC 2026 - 2027</div>
                  </div>
                  {printModal === 'BM01' && activeStaffAnnual && (
                    <div className="space-y-2">
                      <p><strong>Họ và tên:</strong> {activeStaff.name} | <strong>VTVL:</strong> {activeStaff.vtvl}</p>
                      <p><strong>Điểm A:</strong> {activeStaffAnnual.scoreA.toFixed(2)}/30 | <strong>Điểm B năm:</strong> {activeStaffAnnual.bYear.toFixed(2)}/70 | <strong>Tổng năm:</strong> {activeStaffAnnual.totalYear.toFixed(2)}/100</p>
                      <p><strong>Xếp loại cuối năm:</strong> {rankText(activeStaffAnnual.finalRank)}</p>
                      <p><strong>Ưu điểm:</strong> {bm01Notes[activeStaff.id]?.strengths ?? 'Hoàn thành tốt nhiệm vụ chuyên môn và hồ sơ điện tử đúng hạn.'}</p>
                      <p><strong>Hạn chế:</strong> {bm01Notes[activeStaff.id]?.weaknesses ?? 'Tiếp tục nâng cao hiệu quả ứng dụng CNTT và sáng kiến.'}</p>
                      <p><strong>Nhận xét của lãnh đạo:</strong> {bm01Notes[activeStaff.id]?.leaderComment ?? 'Nhất trí với kết quả chấm điểm và mức xếp loại.'}</p>
                    </div>
                  )}
                  {printModal !== 'BM01' && (
                    <div className="p-4 border border-slate-300 rounded bg-slate-50 text-center">
                      <p>Nhấn nút <strong>"In / Lưu PDF"</strong> ở góc trên hoặc xuất file Excel (.xls) có đầy đủ bảng biểu và chữ ký từ Trung tâm Xuất Excel/CSV.</p>
                    </div>
                  )}
                </div>
              )}

              <div className="grid grid-cols-2 text-center pt-6">
                <div><div className="font-bold uppercase">{printModal === 'BM05' ? 'THƯ KÝ' : 'NGƯỜI LẬP BẢNG / TỔ TRƯỞNG'}</div><div className="italic text-[11px]">(Ký, ghi rõ họ tên)</div></div>
                <div><div className="italic text-[11px]">Nam Trực, ngày ..... tháng ..... năm 2027</div><div className="font-bold uppercase">{printModal === 'BM05' ? 'CHỦ TRÌ CUỘC HỌP' : 'HIỆU TRƯỞNG'}</div><div className="italic text-[11px]">(Ký, ghi rõ họ tên)</div></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL XÁC NHẬN KHÔI PHỤC DỮ LIỆU GỐC */}
      {resetConfirmOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 print:hidden">
          <div className="bg-white rounded-xl max-w-md w-full p-5 shadow-2xl space-y-4">
            <div className="flex items-center gap-2 text-amber-600 font-bold text-sm">
              <AlertTriangle className="w-5 h-5" /> Xác nhận khôi phục dữ liệu gốc
            </div>
            <p className="text-xs text-slate-600">
              Thao tác này sẽ xóa toàn bộ các thay đổi đã lưu trong trình duyệt (localStorage) và khôi phục dữ liệu mẫu ban đầu của 84 nhân sự Trường THPT Nam Trực.
            </p>
            <div className="flex justify-end gap-2">
              <button onClick={() => setResetConfirmOpen(false)} className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold hover:bg-slate-50">Hủy</button>
              <button onClick={handleResetAllData} className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700">Khôi phục ngay</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL CẤU HÌNH ĐỒNG BỘ GOOGLE SHEETS & TÀI KHOẢN 84 CBGV */}
      {cloudModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto print:hidden">
          <div className="bg-white rounded-xl max-w-4xl w-full shadow-2xl overflow-hidden">
            <div className="px-5 py-3.5 bg-[#1e3a5f] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-amber-300" />
                <span className="text-sm font-bold">Cơ sở dữ liệu tập trung (Google Sheets) & Tài khoản 84 CBGV</span>
              </div>
              <button onClick={() => setCloudModalOpen(false)} className="p-1 hover:bg-white/10 rounded"><X className="w-5 h-5" /></button>
            </div>

            <div className="px-5 pt-3 bg-slate-50 border-b border-slate-200 flex flex-wrap gap-2">
              <button
                onClick={() => setCloudSubTab('connect')}
                className={`px-3.5 py-2 rounded-t-lg text-xs font-bold border-b-2 ${cloudSubTab === 'connect' ? 'border-[#1e3a5f] text-[#1e3a5f] bg-white' : 'border-transparent text-slate-600'}`}
              >
                1. Kết nối & Chẩn đoán Google Sheets
              </button>
              {viewRole === 'Hiệu trưởng' && (
                <button
                  onClick={() => setCloudSubTab('accounts')}
                  className={`px-3.5 py-2 rounded-t-lg text-xs font-bold border-b-2 ${cloudSubTab === 'accounts' ? 'border-[#1e3a5f] text-[#1e3a5f] bg-white' : 'border-transparent text-slate-600'}`}
                >
                  2. Quản lý Email & PIN 84 CBGV
                </button>
              )}
              <button
                onClick={() => setCloudSubTab('pin')}
                className={`px-3.5 py-2 rounded-t-lg text-xs font-bold border-b-2 ${cloudSubTab === 'pin' ? 'border-[#1e3a5f] text-[#1e3a5f] bg-white' : 'border-transparent text-slate-600'}`}
              >
                3. Đổi mã PIN cá nhân ({currentUser.name})
              </button>
            </div>

            <div className="p-5 max-h-[75vh] overflow-y-auto text-xs space-y-4">
              {cloudSubTab === 'connect' && (
                <>
                  <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 space-y-2">
                    <div className="font-bold text-[#1e3a5f]">Lưu ý quan trọng để kết nối thành công 100%:</div>
                    <ol className="list-decimal list-inside space-y-1 text-slate-700">
                      <li><strong>Nên tạo Google Sheets bằng Gmail cá nhân (<code>@gmail.com</code>):</strong> Nhiều tài khoản ngành (<code>@namdinh.edu.vn</code>) bị quản trị viên Google Workspace chặn tính năng xuất bản Apps Script ra bên ngoài.</li>
                      <li>Trong Google Sheets, vào <strong>Tiện ích mở rộng → Apps Script</strong>, dán mã nguồn bên dưới và bấm <strong>Lưu (Ctrl+S)</strong>.</li>
                      <li>Bấm <strong>Triển khai (Deploy) → Tùy chọn triển khai mới → Ứng dụng web (Web app)</strong>: mục <em>Thực thi dưới tên</em> chọn <strong>Tôi (Me)</strong>; mục <em>Ai có quyền truy cập</em> bắt buộc chọn <strong>Bất kỳ ai (Anyone)</strong>.</li>
                      <li>Copy đường dẫn kết thúc bằng <strong><code>/exec</code></strong> và dán vào ô dưới đây, sau đó bấm <strong>Chẩn đoán & Kiểm tra</strong>.</li>
                    </ol>
                  </div>

                  <div className="space-y-2">
                    <label className="block font-bold text-slate-700">Đường dẫn Google Apps Script Web App URL (kết thúc bằng /exec):</label>
                    <div className="flex flex-wrap gap-2">
                      <input
                        value={cloudUrl}
                        onChange={(e) => {
                          const val = e.target.value.trim();
                          setCloudUrl(val);
                          setCloudDiagResult(null);
                          try { localStorage.setItem(CLOUD_URL_KEY, val); } catch (err) { /* ignore */ }
                        }}
                        placeholder="https://script.google.com/macros/s/AKfycb.../exec"
                        className="flex-1 min-w-[260px] rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs"
                      />
                      <button
                        onClick={handleDiagnoseCloud}
                        className="px-3 py-2 rounded-lg bg-[#2563eb] text-white font-bold hover:bg-blue-700 inline-flex items-center gap-1"
                      >
                        <Stethoscope className="w-3.5 h-3.5" /> Chẩn đoán & Kiểm tra
                      </button>
                      {cloudUrl && (
                        <a
                          href={cloudUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 font-semibold hover:bg-slate-50 inline-flex items-center gap-1"
                        >
                          <ExternalLink className="w-3.5 h-3.5" /> Mở thử tab mới
                        </a>
                      )}
                      {viewRole === 'Hiệu trưởng' && (
                        <button
                          onClick={pushAllToCloud}
                          className="px-3 py-2 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-700 inline-flex items-center gap-1"
                        >
                          <Upload className="w-3.5 h-3.5" /> Đẩy 84 hồ sơ lên Cloud
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Kết quả chẩn đoán chi tiết */}
                  {cloudDiagResult && (
                    <div
                      className={`p-3.5 rounded-xl border space-y-1 ${
                        cloudDiagResult.ok === true
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                          : cloudDiagResult.ok === false
                          ? 'bg-rose-50 border-rose-300 text-rose-900'
                          : 'bg-amber-50 border-amber-300 text-amber-900'
                      }`}
                    >
                      <div className="font-bold flex items-center gap-1.5">
                        {cloudDiagResult.ok === true ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                        )}
                        <span>{cloudDiagResult.title}</span>
                      </div>
                      <p className="text-xs leading-relaxed">{cloudDiagResult.detail}</p>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-700">Mã nguồn Google Apps Script (Copy dán vào Apps Script):</span>
                      <button
                        onClick={() => {
                          navigator.clipboard?.writeText(GAS_BACKEND_TEMPLATE);
                          showToast('Đã sao chép mã nguồn Google Apps Script vào bộ nhớ tạm!');
                        }}
                        className="px-2.5 py-1 rounded bg-slate-800 text-white font-semibold hover:bg-slate-900"
                      >
                        Sao chép Code Apps Script
                      </button>
                    </div>
                    <pre className="p-3 rounded-lg bg-slate-900 text-emerald-300 font-mono text-[11px] overflow-x-auto max-h-52">
                      {GAS_BACKEND_TEMPLATE}
                    </pre>
                  </div>
                </>
              )}

              {cloudSubTab === 'accounts' && viewRole === 'Hiệu trưởng' && (
                <div className="space-y-4">
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 space-y-2">
                    <div className="font-bold text-amber-900">Cập nhật nhanh Email thực tế từ file Excel Danh sách CB, GV, NV 2026:</div>
                    <p className="text-slate-700">
                      Bôi đen 2 cột <strong>Họ và tên</strong> và <strong>Email</strong> trong file Excel của trường, nhấn Copy rồi dán vào ô dưới đây để tự động khớp và cập nhật email cho toàn bộ 84 CBGV:
                    </p>
                    <textarea
                      rows={3}
                      value={bulkEmailText}
                      onChange={(e) => setBulkEmailText(e.target.value)}
                      placeholder={"Ví dụ:\nĐào Văn Duẩn\tdaovanduan.namtruc@gmail.com\nNguyễn Văn Nam\tnguyenvannam.namtruc@gmail.com"}
                      className="w-full rounded-lg border border-amber-300 bg-white p-2 font-mono text-[11px]"
                    />
                    <button
                      onClick={() => {
                        const lines = bulkEmailText.split(/\r?\n/).filter((l) => l.trim());
                        let matchedCount = 0;
                        const nextProfiles = { ...staffProfiles };
                        lines.forEach((line) => {
                          const emailMatch = line.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
                          if (emailMatch) {
                            const foundEmail = emailMatch[0].trim();
                            const namePart = line.replace(foundEmail, '').replace(/\t+/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
                            const staff = STAFF_DATA.find((s) => namePart.includes(s.name.toLowerCase()));
                            if (staff) {
                              nextProfiles[staff.id] = { ...(nextProfiles[staff.id] || { pin: '123456' }), email: foundEmail };
                              matchedCount += 1;
                            }
                          }
                        });
                        setStaffProfiles(nextProfiles);
                        pushRecordToCloud('config_profiles', nextProfiles);
                        setBulkEmailText('');
                        showToast(`Đã cập nhật thành công ${matchedCount} email CBGV!`);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#1e3a5f] text-white font-bold hover:bg-[#162d4a]"
                    >
                      Khớp & Cập nhật Email hàng loạt
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <input
                      value={profileSearch}
                      onChange={(e) => setProfileSearch(e.target.value)}
                      placeholder="Tìm theo tên hoặc email..."
                      className="rounded-lg border border-slate-300 px-3 py-1.5 w-64"
                    />
                    <button
                      onClick={() => {
                        pushRecordToCloud('config_profiles', staffProfiles);
                        showToast('Đã lưu danh sách Email & PIN lên Google Sheets!');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-700"
                    >
                      Lưu danh sách Tài khoản lên Cloud
                    </button>
                  </div>

                  <div className="border border-slate-200 rounded-lg overflow-hidden max-h-72 overflow-y-auto">
                    <table className="w-full text-left">
                      <thead className="bg-slate-100 border-b border-slate-200 font-bold">
                        <tr><th className="px-3 py-2">Họ và tên</th><th className="px-3 py-2">Tổ / Chức vụ</th><th className="px-3 py-2">Email đăng nhập</th><th className="px-3 py-2 w-28">Mã PIN</th></tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {STAFF_DATA.filter((s) => {
                          const q = profileSearch.toLowerCase();
                          const em = (staffProfiles[s.id]?.email || s.email).toLowerCase();
                          return !q || s.name.toLowerCase().includes(q) || em.includes(q);
                        }).map((s) => (
                          <tr key={s.id}>
                            <td className="px-3 py-1.5 font-bold">{s.name}</td>
                            <td className="px-3 py-1.5 text-slate-500">{s.dept} ({s.role})</td>
                            <td className="px-3 py-1.5">
                              <input
                                value={staffProfiles[s.id]?.email || s.email}
                                onChange={(e) => setStaffProfiles((prev) => ({ ...prev, [s.id]: { ...(prev[s.id] || { pin: '123456' }), email: e.target.value } }))}
                                className="w-full rounded border border-slate-200 px-2 py-1 font-mono"
                              />
                            </td>
                            <td className="px-3 py-1.5">
                              <input
                                value={staffProfiles[s.id]?.pin || '123456'}
                                onChange={(e) => setStaffProfiles((prev) => ({ ...prev, [s.id]: { ...(prev[s.id] || { email: s.email }), pin: e.target.value } }))}
                                className="w-20 rounded border border-slate-200 px-2 py-1 text-center font-mono"
                              />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {cloudSubTab === 'pin' && (
                <div className="max-w-md space-y-3">
                  <div className="font-bold text-[#1e3a5f]">Đổi mã PIN đăng nhập của: {currentUser.name}</div>
                  <div className="text-slate-600">Email hiện tại: <strong>{staffProfiles[currentUser.id]?.email || currentUser.email}</strong></div>
                  <div>
                    <label className="block font-bold mb-1">Nhập mã PIN mới (từ 4 đến 8 ký tự):</label>
                    <input
                      type="text"
                      value={newPinInput}
                      onChange={(e) => setNewPinInput(e.target.value)}
                      placeholder="Ví dụ: 262027"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono"
                    />
                  </div>
                  <button
                    onClick={() => {
                      if (newPinInput.trim().length < 4) {
                        showToast('Mã PIN mới phải có ít nhất 4 ký tự!');
                        return;
                      }
                      const nextProfiles = {
                        ...staffProfiles,
                        [currentUser.id]: { ...(staffProfiles[currentUser.id] || { email: currentUser.email }), pin: newPinInput.trim() },
                      };
                      setStaffProfiles(nextProfiles);
                      pushRecordToCloud('config_profiles', nextProfiles);
                      setNewPinInput('');
                      showToast('Đã đổi mã PIN cá nhân và đồng bộ lên hệ thống!');
                    }}
                    className="px-4 py-2 rounded-lg bg-[#1e3a5f] text-white font-bold hover:bg-[#162d4a]"
                  >
                    Lưu mã PIN mới
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
