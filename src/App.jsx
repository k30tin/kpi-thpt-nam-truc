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
  ExternalLink,
  FileUp,
  Eye,
  Paperclip,
  Lock,
  FileCheck2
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
// 3. TIỆN ÍCH XUẤT WORD (.DOC), EXCEL (.XLS) & CSV (.CSV UTF-8 BOM)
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

function exportToWord(
  filename,
  docTitle,
  subTitle,
  bodyHtml,
  leftSign = 'NGƯỜI LẬP BẢNG / TỔ TRƯỞNG',
  rightSign = 'HIỆU TRƯỞNG',
  isLandscape = false,
  customSignHtml = ''
) {
  const signBlock =
    customSignHtml ||
    `<table class="no-border" style="margin-top:18pt;">
      <tr>
        <td style="width:50%; text-align:center; vertical-align:top;">
          <b>${leftSign}</b><br/>
          <i>(Ký, ghi rõ họ tên)</i>
        </td>
        <td style="width:50%; text-align:center; vertical-align:top;">
          <i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/>
          <b>${rightSign}</b><br/>
          <i>(Ký, ghi rõ họ tên)</i>
        </td>
      </tr>
    </table>`;

  const html = `
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="UTF-8" />
<title>${docTitle}</title>
<style>
  @page WordSection1 {
    size: ${isLandscape ? '29.7cm 21.0cm' : '21.0cm 29.7cm'};
    margin: ${isLandscape ? '1.5cm 1.5cm 1.5cm 2.0cm' : '2.0cm 1.5cm 2.0cm 2.5cm'};
    mso-header-margin: 35.4pt;
    mso-footer-margin: 35.4pt;
    mso-paper-source: 0;
  }
  div.WordSection1 { page: WordSection1; }
  body { font-family: "Times New Roman", serif; font-size: 12.5pt; line-height: 1.35; color: #000000; }
  table { border-collapse: collapse; width: 100%; font-size: 11pt; }
  .no-border td { border: none !important; padding: 2px 4px; }
  th, td { border: 1px solid #000000; padding: 4px 6px; vertical-align: middle; }
  th { background-color: #e2e8f0; font-weight: bold; text-align: center; }
  .text-center { text-align: center; }
  .text-right { text-align: right; }
  .font-bold { font-weight: bold; }
  .italic { font-style: italic; }
  .doc-title { font-size: 14pt; font-weight: bold; text-align: center; text-transform: uppercase; margin: 10pt 0 4pt 0; }
  .doc-subtitle { font-size: 11.5pt; font-style: italic; text-align: center; margin: 0 0 10pt 0; }
  .sec-title { font-size: 13pt; font-weight: bold; text-transform: uppercase; margin: 14pt 0 6pt 0; }
  .sub-title { font-size: 12pt; font-weight: bold; margin: 10pt 0 4pt 0; }
  p { margin: 4pt 0; }
  ul { margin: 4pt 0 6pt 18pt; padding: 0; }
  li { margin: 2pt 0; }
</style>
</head>
<body>
  <div class="WordSection1">
    <table class="no-border" style="margin-bottom:6pt;">
      <tr>
        <td style="width:45%; text-align:center; vertical-align:top;">
          <div style="font-size:11.5pt;">SỞ GIÁO DỤC VÀ ĐÀO TẠO TỈNH NINH BÌNH</div>
          <div style="font-size:12pt; font-weight:bold;">TRƯỜNG THPT NAM TRỰC</div>
          <div style="font-size:11pt;">Số: …… /THPTNT</div>
        </td>
        <td style="width:55%; text-align:center; vertical-align:top;">
          <div style="font-size:12pt; font-weight:bold;">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</div>
          <div style="font-size:12pt; font-weight:bold; text-decoration:underline;">Độc lập - Tự do - Hạnh phúc</div>
          <div style="font-size:11pt; font-style:italic; margin-top:2pt;">Nam Trực, ngày …… tháng …… năm 2026</div>
        </td>
      </tr>
    </table>
    <div class="doc-title">${docTitle}</div>
    <div class="doc-subtitle">${subTitle}</div>
    ${bodyHtml}
    ${signBlock}
  </div>
</body>
</html>`;
  const blob = new Blob(['\uFEFF', html], { type: 'application/msword;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename.endsWith('.doc') ? filename : `${filename}.doc`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function exportJobCatalogWord() {
  const bodyHtml = `
    <div class="sec-title">PHẦN I. CẤU TRÚC THANG ĐIỂM 100 VÀ PHÂN NHÓM VỊ TRÍ VIỆC LÀM</div>
    <div class="sub-title">1. Cấu trúc tổng điểm đánh giá năm học (Thang điểm 100)</div>
    <p>Kết quả theo dõi, đánh giá chất lượng hằng năm của từng viên chức, người lao động được xác định trên thang điểm <b>100,00 điểm</b>, gồm hai hợp phần:</p>
    <p><b>a) Phần A – Tiêu chí chung (Tối đa 30,00 điểm, đánh giá cuối năm theo Biểu mẫu 07)</b></p>
    <ul>
      <li><b>Nhóm 1 (10,00 điểm):</b> Phẩm chất chính trị, phẩm chất đạo đức và ý thức kỷ luật, kỷ cương (gồm 10 nội dung từ <code>1.a</code> đến <code>1.k</code>, mỗi nội dung tối đa 1,00 điểm).</li>
      <li><b>Nhóm 2 (10,00 điểm):</b> Năng lực chuyên môn, nghiệp vụ; trách nhiệm; thái độ phục vụ; phối hợp (gồm 04 nội dung: <code>2.a</code> tối đa 3,00đ; <code>2.b</code> tối đa 2,00đ; <code>2.c</code> tối đa 3,00đ; <code>2.d</code> tối đa 2,00đ).</li>
      <li><b>Nhóm 3 (10,00 điểm):</b> Đổi mới, sáng tạo; dám nghĩ, dám làm, dám chịu trách nhiệm (gồm 03 nội dung: <code>3.a</code> Sản phẩm, giải pháp đột phá, sáng tạo tối đa 4,00đ; <code>3.b</code> tối đa 3,00đ; <code>3.c</code> tối đa 3,00đ).</li>
    </ul>

    <p><b>Bảng 1.1. Quy đổi mức chấm Tiêu chí chung (trừ nội dung 3.a – Bảng 2.2 Quy chế)</b></p>
    <table>
      <thead>
        <tr><th style="width:18%;">Mức chấm</th><th>Biểu hiện cụ thể</th><th style="width:20%;">Tỷ lệ điểm tối đa</th></tr>
      </thead>
      <tbody>
        <tr><td class="text-center font-bold">Tốt</td><td>Thực hiện đầy đủ, thường xuyên; là tấm gương trong tổ; không có vi phạm, nhắc nhở</td><td class="text-center font-bold">100%</td></tr>
        <tr><td class="text-center font-bold">Khá</td><td>Thực hiện đầy đủ; có hạn chế nhỏ đã tự khắc phục ngay, không ảnh hưởng kết quả công việc</td><td class="text-center font-bold">75%</td></tr>
        <tr><td class="text-center font-bold">Đạt</td><td>Thực hiện cơ bản đầy đủ; bị nhắc nhở bằng văn bản 01 lần và đã khắc phục</td><td class="text-center font-bold">50%</td></tr>
        <tr><td class="text-center font-bold">Chưa đạt</td><td>Vi phạm nhiều lần hoặc vi phạm bị kỷ luật; không khắc phục sau khi nhắc nhở</td><td class="text-center font-bold">0%</td></tr>
      </tbody>
    </table>

    <p style="margin-top:8pt;"><b>Bảng 1.2. Thang điểm nội dung 3.a – Sản phẩm, giải pháp đột phá, sáng tạo (Tối đa 4,00 điểm – Bảng 2.3 Quy chế)</b></p>
    <table>
      <thead>
        <tr><th>Mức độ công nhận, phạm vi áp dụng trong năm đánh giá</th><th style="width:18%;">Điểm đạt</th></tr>
      </thead>
      <tbody>
        <tr><td>Sáng kiến được cấp tỉnh, Sở Giáo dục và Đào tạo công nhận; hoặc giải pháp được Hiệu trưởng công nhận áp dụng có hiệu quả trong toàn Trường</td><td class="text-center font-bold">4,00</td></tr>
        <tr><td>Giải pháp được áp dụng có hiệu quả trong tổ, được tổ trưởng xác nhận bằng văn bản</td><td class="text-center font-bold">3,00</td></tr>
        <tr><td>Có cải tiến cách làm, sản phẩm mới được tổ ghi nhận tại biên bản sinh hoạt</td><td class="text-center font-bold">2,00</td></tr>
        <tr><td>Có đề xuất cải tiến bằng văn bản nhưng chưa được áp dụng</td><td class="text-center font-bold">1,00</td></tr>
        <tr><td>Không có sản phẩm, giải pháp mới</td><td class="text-center font-bold">0,00</td></tr>
      </tbody>
    </table>

    <p style="margin-top:6pt;"><b>b) Phần B – Tiêu chí kết quả thực hiện nhiệm vụ theo 06 trục (Tối đa 70,00 điểm/quý, Biểu mẫu 02 &amp; 03)</b></p>
    <ul>
      <li><b>Trục T1:</b> Nhiệm vụ chính theo vị trí việc làm (<b>25,00 điểm</b>)</li>
      <li><b>Trục T2:</b> Kế hoạch, hồ sơ, kiểm tra, đánh giá (<b>10,00 điểm</b>)</li>
      <li><b>Trục T3:</b> Tổ chức hoạt động, hỗ trợ, bảo đảm chất lượng (<b>10,00 điểm</b>)</li>
      <li><b>Trục T4:</b> Phát triển chuyên môn, nguồn lực (<b>10,00 điểm</b>)</li>
      <li><b>Trục T5:</b> Nghiên cứu, đổi mới, chuyển đổi số (<b>8,00 điểm</b>)</li>
      <li><b>Trục T6:</b> Kiểm tra, báo cáo, công tác chung (<b>7,00 điểm</b>)</li>
    </ul>

    <p><b>c) Công thức tính tỷ lệ hoàn thành KPI và Điểm tổng hợp năm (Điều 18 &amp; Điều 23 Quy chế)</b></p>
    <ul>
      <li><b>Số lượng (SL – trọng số 20%):</b> Vượt yêu cầu = 100%; Đạt yêu cầu = 90%; Chưa đạt = 90% × tỷ lệ đáp ứng.</li>
      <li><b>Chất lượng (CL – trọng số 65%):</b> Vượt yêu cầu = 100%; Đạt yêu cầu = 90%; Phải sửa nội dung chính thì CL ≤ 70%.</li>
      <li><b>Tiến độ (TĐ – trọng số 15%):</b> Vượt/trước hạn = 100%; Đúng hạn = 90%; Chậm mốc = 90% × tỷ lệ mốc đúng hạn.</li>
      <li><i>Lưu ý:</i> Không có sản phẩm hoặc không nộp minh chứng thì KPI = 0%.</li>
      <li><b>KPI (%) = SL × 20% + CL × 65% + TĐ × 15%</b> &nbsp;|&nbsp; <b>Điểm đạt = (Điểm giao × KPI) ÷ 100</b> &nbsp;|&nbsp; <b>B năm = (B Quý I + B Quý II + B Quý III) ÷ 3</b> &nbsp;|&nbsp; <b>Tổng điểm năm = Điểm A + Điểm B năm</b>.</li>
    </ul>

    <div class="sub-title">2. Bảng Phân nhóm Vị trí việc làm &amp; Thẩm quyền Đánh giá (84 nhân sự toàn trường)</div>
    <table>
      <thead>
        <tr>
          <th style="width:6%;">TT</th>
          <th style="width:28%;">Vị trí việc làm (Mã chuẩn)</th>
          <th style="width:9%;">Quân số</th>
          <th style="width:17%;">Nhóm mã SP-CV</th>
          <th style="width:20%;">Người đánh giá trực tiếp</th>
          <th style="width:20%;">Nhóm xét trần HTXS</th>
        </tr>
      </thead>
      <tbody>
        <tr><td class="text-center">1</td><td><b>Hiệu trưởng</b> (VCQL 01/GD-THPT)</td><td class="text-center">01</td><td class="text-center">Theo QĐ của Sở</td><td>Giám đốc Sở GD&amp;ĐT</td><td>Không tính tại Trường</td></tr>
        <tr><td class="text-center">2</td><td><b>Phó Hiệu trưởng</b> (VCQL 02/GD-THPT)</td><td class="text-center">02</td><td class="text-center">QL1 – QL7</td><td>Hiệu trưởng</td><td><b>Nhóm 1</b> (14 người)</td></tr>
        <tr><td class="text-center">3</td><td><b>Tổ trưởng CM, Tổ trưởng VP</b> (VCQL 03)</td><td class="text-center">07</td><td class="text-center">TC1 – TC6, GD1/KT1</td><td>Hiệu trưởng</td><td><b>Nhóm 1</b> (14 người)</td></tr>
        <tr><td class="text-center">4</td><td><b>Phó Tổ trưởng CM</b> (VCQL 04)</td><td class="text-center">05</td><td class="text-center">TC, GD1 được giao</td><td>Tổ trưởng chuyên môn</td><td><b>Nhóm 1</b> (14 người)</td></tr>
        <tr><td class="text-center">5</td><td><b>Giáo viên THPT</b> (CMNV 01 – Bậc 3, Bậc 4)</td><td class="text-center">62</td><td class="text-center">PT, CL, TX, SC</td><td>Tổ trưởng chuyên môn</td><td><b>Nhóm 2</b> (62 người)</td></tr>
        <tr><td class="text-center">6</td><td><b>Viên chức hỗ trợ tại Tổ CM:</b> Thư viện (VCHT07); Thiết bị (VCHT04)</td><td class="text-center">02</td><td class="text-center">TV, TBT, HT2 – HT6</td><td>Tổ trưởng tổ CM</td><td><b>Nhóm 3</b> (04 người)</td></tr>
        <tr><td class="text-center">7</td><td><b>Viên chức hỗ trợ tại Tổ VP:</b> Y tế (VCHT06); Văn thư – Thủ quỹ (VCHT14)</td><td class="text-center">02</td><td class="text-center">YT, VT, TQ, HT2 – HT6</td><td>Tổ trưởng Tổ Văn phòng</td><td><b>Nhóm 3</b> (04 người)</td></tr>
        <tr><td class="text-center">8</td><td><b>Người lao động hợp đồng:</b> Bảo vệ (02), Phục vụ (01)</td><td class="text-center">03</td><td class="text-center">HĐ1 – HĐ6</td><td>Tổ trưởng Tổ Văn phòng</td><td>Tổng hợp riêng (Điều 2.3)</td></tr>
      </tbody>
    </table>

    <div class="sec-title">PHẦN II. BẢNG DANH MỤC CÔNG VIỆC VÀ ĐIỂM ĐỊNH ĐÁNH GIÁ THEO VỊ TRÍ VIỆC LÀM (70,00 ĐIỂM/QUÝ)</div>

    <div class="sub-title">Bảng 2.1. Vị trí: Phó Hiệu trưởng (VCQL 02/GD-THPT – Nhóm 1)</div>
    <table>
      <thead>
        <tr><th style="width:12%;">Trục</th><th style="width:10%;">Mã SP</th><th style="width:36%;">Danh mục sản phẩm, công việc giao theo quý</th><th style="width:32%;">Yêu cầu chất lượng &amp; Minh chứng</th><th style="width:10%;">Điểm giao</th></tr>
      </thead>
      <tbody>
        <tr><td class="text-center font-bold">T1 (25đ)</td><td class="text-center font-bold">QL1</td><td>Chỉ đạo, điều hành toàn diện các lĩnh vực công tác và các tổ được phân công phụ trách</td><td>Đảm bảo 100% kế hoạch tuần/tháng/quý vận hành thông suốt; lịch công tác, văn bản chỉ đạo</td><td class="text-center font-bold">15,00</td></tr>
        <tr><td class="text-center font-bold">T1 (25đ)</td><td class="text-center font-bold">QL2</td><td>Trực tiếp giảng dạy bộ môn theo định mức quy định đối với cán bộ quản lý (04 tiết/tuần)</td><td>Đủ số tiết thực dạy theo TKB; sổ đầu bài điện tử, kế hoạch bài dạy, sổ điểm vnEdu</td><td class="text-center font-bold">10,00</td></tr>
        <tr><td class="text-center font-bold">T2 (10đ)</td><td class="text-center font-bold">QL3</td><td>Xây dựng kế hoạch lĩnh vực; rà soát phiếu giao việc (BM 02) và thẩm định điểm KPI quý (BM 03)</td><td>Rà soát, trình duyệt đúng mốc trước hạn; hồ sơ kiểm tra, đối chiếu điểm trên hệ thống</td><td class="text-center font-bold">10,00</td></tr>
        <tr><td class="text-center font-bold">T3 (10đ)</td><td class="text-center font-bold">QL4</td><td>Tổ chức các hoạt động giáo dục, thi cử, ôn thi tốt nghiệp THPT, bồi dưỡng HSG</td><td>Tỷ lệ học sinh đạt yêu cầu, kết quả khảo sát/thi đạt hoặc vượt chỉ tiêu kế hoạch</td><td class="text-center font-bold">10,00</td></tr>
        <tr><td class="text-center font-bold">T4 (10đ)</td><td class="text-center font-bold">QL5</td><td>Chỉ đạo sinh hoạt chuyên môn, dự giờ thăm lớp, bồi dưỡng đội ngũ giáo viên và CSVC</td><td>Dự giờ đủ định mức; biên bản dự giờ, sổ theo dõi bồi dưỡng chuyên môn</td><td class="text-center font-bold">10,00</td></tr>
        <tr><td class="text-center font-bold">T5 (8đ)</td><td class="text-center font-bold">QL6</td><td>Chủ trì giải pháp đổi mới quản trị nhà trường, chuyển đổi số, khai thác học bạ số</td><td>Triển khai ít nhất 01 giải pháp cải tiến quản lý hoặc số hóa quy trình hiệu quả</td><td class="text-center font-bold">8,00</td></tr>
        <tr><td class="text-center font-bold">T6 (7đ)</td><td class="text-center font-bold">QL7</td><td>Thực hiện báo cáo định kỳ/đột xuất với Hiệu trưởng, Sở GD&amp;ĐT; trực lãnh đạo</td><td>Nộp báo cáo chính xác, đúng hạn 100%; thực hiện đầy đủ các phiên trực</td><td class="text-center font-bold">7,00</td></tr>
        <tr><td colspan="4" class="text-center font-bold">TỔNG ĐIỂM ĐỊNH GIAO CỦA QUÝ (06 TRỤC)</td><td class="text-center font-bold">70,00</td></tr>
      </tbody>
    </table>

    <div class="sub-title">Bảng 2.2. Vị trí: Tổ trưởng CM/VP (VCQL 03) &amp; Phó Tổ trưởng (VCQL 04) – Nhóm 1</div>
    <table>
      <thead>
        <tr><th style="width:12%;">Trục</th><th style="width:10%;">Mã SP</th><th style="width:36%;">Danh mục sản phẩm, công việc giao theo quý</th><th style="width:32%;">Yêu cầu chất lượng &amp; Minh chứng</th><th style="width:10%;">Điểm giao</th></tr>
      </thead>
      <tbody>
        <tr><td class="text-center font-bold">T1 (25đ)</td><td class="text-center font-bold">TC1</td><td>Quản lý, điều hành hoạt động của Tổ; phân công chuyên môn và kiểm tra hồ sơ thành viên</td><td>Hoàn thành 100% kế hoạch tổ đúng tiến độ; sổ theo dõi hoạt động tổ (TC-03)</td><td class="text-center font-bold">10,00</td></tr>
        <tr><td class="text-center font-bold">T1 (25đ)</td><td class="text-center font-bold">GD1/KT1</td><td>Trực tiếp giảng dạy theo định mức (TTCM: 14 tiết/tuần; TPCM: 15 tiết/tuần) hoặc Kế toán (TTVP)</td><td>Đủ số tiết giảng dạy, chất lượng bộ môn đạt chỉ tiêu; hoặc sổ sách tài chính chính xác</td><td class="text-center font-bold">15,00</td></tr>
        <tr><td class="text-center font-bold">T2 (10đ)</td><td class="text-center font-bold">TC2</td><td>Duyệt kế hoạch bài dạy, ma trận – đề kiểm tra định kỳ; lập BM 02 &amp; thẩm định BM 03</td><td>Thẩm định công bằng, đúng quy trình và đúng mốc hạn; hồ sơ duyệt đề, bảng điểm KPI</td><td class="text-center font-bold">10,00</td></tr>
        <tr><td class="text-center font-bold">T3 (10đ)</td><td class="text-center font-bold">TC3</td><td>Tổ chức phụ đạo HS chưa đạt, ôn tập lớp 12, bồi dưỡng HSG hoặc bảo đảm CSVC, chế độ</td><td>Chất lượng mũi nhọn/đại trà bộ môn tăng tiến; thanh toán chế độ kịp thời, đúng quy định</td><td class="text-center font-bold">10,00</td></tr>
        <tr><td class="text-center font-bold">T4 (10đ)</td><td class="text-center font-bold">TC4</td><td>Chủ trì sinh hoạt tổ định kỳ (CM: ≥1 lần/2 tuần; VP: ≥1 lần/tháng), dự giờ, bồi dưỡng</td><td>Đủ số buổi sinh hoạt và tiết dự giờ theo quy chế; sổ nghị quyết/biên bản sinh hoạt tổ</td><td class="text-center font-bold">10,00</td></tr>
        <tr><td class="text-center font-bold">T5 (8đ)</td><td class="text-center font-bold">TC5</td><td>Tổ chức nghiên cứu bài học, xây dựng kho học liệu số dùng chung và sáng kiến quản lý</td><td>Có chuyên đề nghiên cứu bài học, kho học liệu số của tổ hoạt động hiệu quả</td><td class="text-center font-bold">8,00</td></tr>
        <tr><td class="text-center font-bold">T6 (7đ)</td><td class="text-center font-bold">TC6</td><td>Tổng hợp số liệu sơ kết/tổng kết tổ, lập hồ sơ đánh giá tổ (TC-02, TC-04, TC-06)</td><td>Báo cáo tổ đầy đủ, chính xác, nộp đúng thời hạn; tham gia coi/chấm thi và công tác chung</td><td class="text-center font-bold">7,00</td></tr>
        <tr><td colspan="4" class="text-center font-bold">TỔNG ĐIỂM ĐỊNH GIAO CỦA QUÝ (06 TRỤC)</td><td class="text-center font-bold">70,00</td></tr>
      </tbody>
    </table>

    <div class="sub-title">Bảng 2.3A. Vị trí: Giáo viên THPT CÓ làm Công tác Chủ nhiệm lớp (CMNV 01/GD-THPT – Nhóm 2)</div>
    <p><i>(Áp dụng đối với GV được phân công làm GVCN: định mức giảng dạy 13 tiết/tuần đã giảm trừ 4 tiết/tuần công tác chủ nhiệm)</i></p>
    <table>
      <thead>
        <tr><th style="width:12%;">Trục</th><th style="width:10%;">Mã SP</th><th style="width:36%;">Danh mục sản phẩm, công việc giao theo quý</th><th style="width:32%;">Phân hóa yêu cầu theo Bậc &amp; Minh chứng</th><th style="width:10%;">Điểm giao</th></tr>
      </thead>
      <tbody>
        <tr><td class="text-center font-bold">T1 (25đ)</td><td class="text-center font-bold">PT1</td><td>Giảng dạy bộ môn theo phân công TKB (định mức 13 tiết/tuần – đã giảm 4 tiết CN)</td><td><b>Bậc 3:</b> Dạy đủ, đúng chuẩn kiến thức. <b>Bậc 4:</b> Đạt mức tiêu biểu, vượt chỉ tiêu. MC: Sổ đầu bài, sổ điểm vnEdu</td><td class="text-center font-bold">18,00</td></tr>
        <tr><td class="text-center font-bold">T1 (25đ)</td><td class="text-center font-bold">PT2</td><td>Công tác giáo viên chủ nhiệm lớp (quản lý sĩ số, giáo dục đạo đức, rèn luyện &amp; phối hợp CMHS)</td><td>Duy trì sĩ số, tỷ lệ rèn luyện Tốt/Khá đạt chỉ tiêu. MC: Sổ chủ nhiệm, biên bản họp CMHS</td><td class="text-center font-bold">7,00</td></tr>
        <tr><td class="text-center font-bold">T2 (10đ)</td><td class="text-center font-bold">CL1</td><td>Xây dựng kế hoạch giáo dục cá nhân; biên soạn ma trận – đề kiểm tra; chấm và nhập điểm vnEdu</td><td>Đề đúng chuẩn, chấm và nhập điểm đúng mốc. MC: Ma trận – đề – đáp án, sổ điểm điện tử</td><td class="text-center font-bold">10,00</td></tr>
        <tr><td class="text-center font-bold">T3 (10đ)</td><td class="text-center font-bold">CL2</td><td>Phụ đạo học sinh chưa đạt; ôn tập thi tốt nghiệp THPT lớp 12; bồi dưỡng HSG, hướng dẫn KHKT</td><td>Hoàn thành kế hoạch phụ đạo/ôn tập/bồi dưỡng được giao. MC: Kế hoạch, giáo án, kết quả thi</td><td class="text-center font-bold">10,00</td></tr>
        <tr><td class="text-center font-bold">T4 (10đ)</td><td class="text-center font-bold">TX1</td><td>Tham gia sinh hoạt chuyên môn (≥1 lần/2 tuần), dự giờ đồng nghiệp, BDTX và khai thác thiết bị</td><td>Dự giờ đủ định mức quy chế; hoàn thành mô-đun BDTX. MC: Sổ dự giờ, phiếu BDTX</td><td class="text-center font-bold">10,00</td></tr>
        <tr><td class="text-center font-bold">T5 (8đ)</td><td class="text-center font-bold">SC1</td><td>Nghiên cứu bài học, xây dựng học liệu số, ứng dụng CNTT/AI trong dạy học và viết sáng kiến</td><td>Có học liệu số/bài giảng điện tử áp dụng hiệu quả hoặc sáng kiến cấp Trường/Tỉnh</td><td class="text-center font-bold">8,00</td></tr>
        <tr><td class="text-center font-bold">T6 (7đ)</td><td class="text-center font-bold">TX2</td><td>Thống kê, phân tích chất lượng bộ môn; coi thi, chấm thi và thực hiện nhiệm vụ chung của Trường</td><td>Báo cáo phân tích điểm chính xác, đúng hạn; chấp hành nghiêm quy chế coi thi và trực tuần</td><td class="text-center font-bold">7,00</td></tr>
        <tr><td colspan="4" class="text-center font-bold">TỔNG ĐIỂM ĐỊNH GIAO CỦA QUÝ (06 TRỤC)</td><td class="text-center font-bold">70,00</td></tr>
      </tbody>
    </table>

    <div class="sub-title">Bảng 2.3B. Vị trí: Giáo viên THPT KHÔNG làm Công tác Chủ nhiệm lớp (CMNV 01/GD-THPT – Nhóm 2)</div>
    <p><i>(Bảo đảm công bằng lao động: Giáo viên không làm GVCN dạy đủ định mức 17 tiết/tuần được giao trọn 25,00đ ở Trục T1)</i></p>
    <table>
      <thead>
        <tr><th style="width:12%;">Trục</th><th style="width:10%;">Mã SP</th><th style="width:36%;">Danh mục sản phẩm, công việc giao theo quý</th><th style="width:32%;">Phân hóa yêu cầu theo Bậc &amp; Minh chứng</th><th style="width:10%;">Điểm giao</th></tr>
      </thead>
      <tbody>
        <tr><td class="text-center font-bold">T1 (25đ)</td><td class="text-center font-bold">PT1</td><td>Giảng dạy bộ môn theo phân công TKB (định mức đủ 17 tiết/tuần; nếu kiêm nhiệm cốt lõi thì chia 18đ + 7đ)</td><td><b>Bậc 3:</b> Dạy đủ 17 tiết/tuần, đúng chuẩn kiến thức. <b>Bậc 4:</b> Vượt chỉ tiêu chất lượng. MC: Sổ đầu bài, sổ điểm vnEdu</td><td class="text-center font-bold">25,00</td></tr>
        <tr><td class="text-center font-bold">T2 (10đ)</td><td class="text-center font-bold">CL1</td><td>Xây dựng kế hoạch giáo dục cá nhân; biên soạn ma trận – đề kiểm tra; chấm và nhập điểm vnEdu</td><td>Đề đúng chuẩn, chấm và nhập điểm đúng mốc. MC: Ma trận – đề – đáp án, sổ điểm điện tử</td><td class="text-center font-bold">10,00</td></tr>
        <tr><td class="text-center font-bold">T3 (10đ)</td><td class="text-center font-bold">CL2</td><td>Phụ đạo học sinh chưa đạt; ôn tập lớp 12; bồi dưỡng HSG, hoạt động trải nghiệm và phối hợp GVCN</td><td>Hoàn thành kế hoạch phụ đạo, ôn tập, bồi dưỡng và hoạt động giáo dục được phân công</td><td class="text-center font-bold">10,00</td></tr>
        <tr><td class="text-center font-bold">T4 (10đ)</td><td class="text-center font-bold">TX1</td><td>Tham gia sinh hoạt chuyên môn (≥1 lần/2 tuần), dự giờ đồng nghiệp, BDTX và khai thác thiết bị</td><td>Dự giờ đủ định mức quy chế; hoàn thành mô-đun BDTX. MC: Sổ dự giờ, phiếu BDTX</td><td class="text-center font-bold">10,00</td></tr>
        <tr><td class="text-center font-bold">T5 (8đ)</td><td class="text-center font-bold">SC1</td><td>Nghiên cứu bài học, xây dựng học liệu số, ứng dụng CNTT/AI trong dạy học và viết sáng kiến</td><td>Có học liệu số/bài giảng điện tử áp dụng hiệu quả hoặc sáng kiến cấp Trường/Tỉnh</td><td class="text-center font-bold">8,00</td></tr>
        <tr><td class="text-center font-bold">T6 (7đ)</td><td class="text-center font-bold">TX2</td><td>Thống kê, phân tích chất lượng bộ môn; coi thi, chấm thi và thực hiện nhiệm vụ chung của Trường</td><td>Báo cáo phân tích điểm chính xác, đúng hạn; chấp hành nghiêm quy chế coi thi và trực tuần</td><td class="text-center font-bold">7,00</td></tr>
        <tr><td colspan="4" class="text-center font-bold">TỔNG ĐIỂM ĐỊNH GIAO CỦA QUÝ (06 TRỤC)</td><td class="text-center font-bold">70,00</td></tr>
      </tbody>
    </table>

    <div class="sub-title">Bảng 2.4. Vị trí: Viên chức Hỗ trợ, Phục vụ (VCHT04, VCHT06, VCHT07, VCHT14 – Nhóm 3)</div>
    <table>
      <thead>
        <tr><th style="width:12%;">Trục</th><th style="width:12%;">Mã SP</th><th style="width:34%;">Danh mục sản phẩm, công việc giao theo quý</th><th style="width:32%;">Yêu cầu chất lượng &amp; Minh chứng</th><th style="width:10%;">Điểm giao</th></tr>
      </thead>
      <tbody>
        <tr><td class="text-center font-bold">T1 (25đ)</td><td class="text-center font-bold">TV/TBT<br/>YT/VT-TQ</td><td>Thực hiện nhiệm vụ chuyên trách cốt lõi theo vị trí việc làm (Thư viện, Thiết bị, Y tế, Văn thư – Thủ quỹ)</td><td>Hoàn thành 100% nghiệp vụ chuyên trách, không để xảy ra sai sót. MC: Sổ nghiệp vụ, biên bản kiểm kê</td><td class="text-center font-bold">25,00</td></tr>
        <tr><td class="text-center font-bold">T2 (10đ)</td><td class="text-center font-bold">HT2</td><td>Xây dựng kế hoạch công tác tuần/tháng/quý; lập, sắp xếp, bảo quản hồ sơ và lưu trữ đúng quy định</td><td>Hồ sơ nghiệp vụ khoa học, dễ tra cứu, không thất lạc; danh mục hồ sơ lưu trữ</td><td class="text-center font-bold">10,00</td></tr>
        <tr><td class="text-center font-bold">T3 (10đ)</td><td class="text-center font-bold">HT3</td><td>Phối hợp phục vụ hoạt động dạy học, kiểm tra, thi cử, tuyển sinh lớp 10 và hỗ trợ học sinh</td><td>Phục vụ chu đáo các kỳ thi, sự kiện của Trường; không để xảy ra sai sót hành chính/y tế</td><td class="text-center font-bold">10,00</td></tr>
        <tr><td class="text-center font-bold">T4 (10đ)</td><td class="text-center font-bold">HT4</td><td>Tham gia sinh hoạt tổ định kỳ đầy đủ và bồi dưỡng nâng cao nghiệp vụ chuyên môn</td><td>Dự sinh hoạt tổ đầy đủ; hoàn thành chương trình bồi dưỡng nghiệp vụ theo vị trí việc làm</td><td class="text-center font-bold">10,00</td></tr>
        <tr><td class="text-center font-bold">T5 (8đ)</td><td class="text-center font-bold">HT5</td><td>Ứng dụng phần mềm quản lý, số hóa hồ sơ/sổ sách, cập nhật CSDL ngành và cải tiến quy trình</td><td>Cập nhật dữ liệu trên phần mềm thư viện/thiết bị/văn bản điện tử/CSDL ngành chính xác</td><td class="text-center font-bold">8,00</td></tr>
        <tr><td class="text-center font-bold">T6 (7đ)</td><td class="text-center font-bold">HT6</td><td>Báo cáo thống kê định kỳ/đột xuất và thực hiện các nhiệm vụ chung của Trường</td><td>Báo cáo số liệu chính xác, nộp đúng thời hạn; tham gia đầy đủ nhiệm vụ chung</td><td class="text-center font-bold">7,00</td></tr>
        <tr><td colspan="4" class="text-center font-bold">TỔNG ĐIỂM ĐỊNH GIAO CỦA QUÝ (06 TRỤC)</td><td class="text-center font-bold">70,00</td></tr>
      </tbody>
    </table>

    <div class="sub-title">Bảng 2.5. Vị trí: Người lao động hợp đồng (Bảo vệ, Phục vụ – Tổ Văn phòng, Tổng hợp riêng)</div>
    <table>
      <thead>
        <tr><th style="width:12%;">Trục</th><th style="width:10%;">Mã SP</th><th style="width:36%;">Danh mục sản phẩm, công việc giao theo quý</th><th style="width:32%;">Yêu cầu chất lượng &amp; Minh chứng</th><th style="width:10%;">Điểm giao</th></tr>
      </thead>
      <tbody>
        <tr><td class="text-center font-bold">T1 (25đ)</td><td class="text-center font-bold">HĐ1</td><td>Trực bảo vệ 24/24h, bảo vệ tài sản, an ninh trật tự (Bảo vệ) hoặc vệ sinh khuôn viên, phòng làm việc, phục vụ hội họp (Phục vụ)</td><td>Không để mất mát tài sản, mất ANTT; khuôn viên, phòng làm việc sạch sẽ. MC: Sổ trực ca, sổ bàn giao</td><td class="text-center font-bold">25,00</td></tr>
        <tr><td class="text-center font-bold">T2 (10đ)</td><td class="text-center font-bold">HĐ2</td><td>Chấp hành lịch trực, nội quy lao động, quy trình bàn giao ca trực và sổ theo dõi công việc</td><td>Ghi chép sổ trực đầy đủ, ký bàn giao đúng giờ, không bỏ vị trí trực</td><td class="text-center font-bold">10,00</td></tr>
        <tr><td class="text-center font-bold">T3 (10đ)</td><td class="text-center font-bold">HĐ3</td><td>Phối hợp bảo đảm an toàn giao thông cổng trường, PCCC và phục vụ các kỳ thi, lễ hội</td><td>Phương tiện PCCC sẵn sàng; hướng dẫn khách và học sinh đúng quy định</td><td class="text-center font-bold">10,00</td></tr>
        <tr><td class="text-center font-bold">T4 (10đ)</td><td class="text-center font-bold">HĐ4</td><td>Tham gia sinh hoạt Tổ Văn phòng và tập huấn an toàn lao động, PCCC, vệ sinh môi trường</td><td>Tham dự đầy đủ sinh hoạt tổ và các buổi tập huấn của Trường</td><td class="text-center font-bold">10,00</td></tr>
        <tr><td class="text-center font-bold">T5 (8đ)</td><td class="text-center font-bold">HĐ5</td><td>Chủ động đề xuất cải tiến công tác bảo quản cơ sở vật chất, tiết kiệm điện nước, vật tư</td><td>Có sáng kiến/cách làm hợp lý giúp bảo quản tài sản tốt, tiết kiệm chi phí</td><td class="text-center font-bold">8,00</td></tr>
        <tr><td class="text-center font-bold">T6 (7đ)</td><td class="text-center font-bold">HĐ6</td><td>Báo cáo kịp thời các sự cố phát sinh và thực hiện nhiệm vụ đột xuất do Tổ trưởng VP/BGH giao</td><td>Báo cáo ngay khi có sự cố điện nước, CSVC; hoàn thành tốt việc đột xuất</td><td class="text-center font-bold">7,00</td></tr>
        <tr><td colspan="4" class="text-center font-bold">TỔNG ĐIỂM ĐỊNH GIAO CỦA QUÝ (06 TRỤC)</td><td class="text-center font-bold">70,00</td></tr>
      </tbody>
    </table>

    <div class="sec-title">PHẦN III. DANH MỤC NHIỆM VỤ VÀ ĐIỂM ĐỊNH ĐÁNH GIÁ CỦA 07 TỔ (MẪU TC-01 &amp; TC-06)</div>
    <p><b>1. Cấu trúc Thang điểm 100 của Tổ:</b> Tiêu chí chung A (<b>30,00đ</b> – 15 tiêu chí <code>A1.1</code>–<code>A3.5</code>, mỗi tiêu chí tối đa 2,00đ); Tiêu chí kết quả nhiệm vụ B (<b>70,00đ</b> = B1: 30đ + B2: 20đ + B3: 10đ + B4: 10đ).</p>
    <p><b>2. Bảng Danh mục Nhiệm vụ theo Kế hoạch của 06 Tổ chuyên môn (B1.1 – Bảng 1.3 Quy chế)</b></p>
    <table>
      <thead>
        <tr><th style="width:10%;">Mã</th><th style="width:42%;">Nhiệm vụ của Tổ chuyên môn</th><th style="width:32%;">Sản phẩm, kết quả minh chứng</th><th style="width:8%;">Cột 25đ</th><th style="width:8%;">Cột 30đ</th></tr>
      </thead>
      <tbody>
        ${CM_TASKS_BASE.map(
          (t) => `<tr>
            <td class="text-center font-bold">${t.code}</td>
            <td>${t.label}${t.code === 'CM04' || t.code === 'CM05' ? ' <i>(Tổ không có CM12 cộng +1đ)</i>' : t.code === 'CM12' ? ' <i>(Chỉ áp dụng Tổ Ngữ văn &amp; Vật lý - CN)</i>' : ''}</td>
            <td>${t.product}</td>
            <td class="text-center font-bold">${t.code === 'CM04' || t.code === 'CM05' ? `${t.pts25} (${t.pts25 + 1})` : t.code === 'CM12' ? '2 (0)' : t.pts25}</td>
            <td class="text-center font-bold">${t.code === 'CM04' || t.code === 'CM05' ? `${t.pts30} (${t.pts30 + 1})` : t.code === 'CM12' ? '2 (0)' : t.pts30}</td>
          </tr>`
        ).join('')}
        <tr><td colspan="3" class="text-center font-bold">TỔNG ĐIỂM NHIỆM VỤ THEO KẾ HOẠCH (B1.1)</td><td class="text-center font-bold">25</td><td class="text-center font-bold">30</td></tr>
      </tbody>
    </table>

    <p style="margin-top:8pt;"><b>3. Bảng Danh mục Nhiệm vụ theo Kế hoạch của Tổ Văn phòng (B1.1 – Bảng 1.4 Quy chế)</b></p>
    <table>
      <thead>
        <tr><th style="width:10%;">Mã</th><th style="width:42%;">Nhiệm vụ của Tổ Văn phòng</th><th style="width:32%;">Sản phẩm, kết quả minh chứng</th><th style="width:8%;">Cột 25đ</th><th style="width:8%;">Cột 30đ</th></tr>
      </thead>
      <tbody>
        ${VP_TASKS_BASE.map(
          (t) => `<tr>
            <td class="text-center font-bold">${t.code}</td>
            <td>${t.label}</td>
            <td>${t.product}</td>
            <td class="text-center font-bold">${t.pts25}</td>
            <td class="text-center font-bold">${t.pts30}</td>
          </tr>`
        ).join('')}
        <tr><td colspan="3" class="text-center font-bold">TỔNG ĐIỂM NHIỆM VỤ THEO KẾ HOẠCH (B1.1)</td><td class="text-center font-bold">25</td><td class="text-center font-bold">30</td></tr>
      </tbody>
    </table>

    <div class="sec-title">PHẦN IV. CHUẨN XẾP LOẠI CUỐI NĂM VÀ QUY ĐỊNH KHỐNG CHẾ TỶ LỆ</div>
    <table>
      <thead>
        <tr><th style="width:20%;">Mức xếp loại</th><th style="width:42%;">Đối với Viên chức, Người lao động (Điều 25, 26)</th><th style="width:38%;">Đối với Tập thể 07 Tổ (Điều 10, 11)</th></tr>
      </thead>
      <tbody>
        <tr>
          <td class="font-bold">Hoàn thành xuất sắc nhiệm vụ</td>
          <td>• Tổng điểm năm ≥ 90,00đ; điểm A ≥ 27,00đ (không có mục Đạt/Chưa đạt).<br/>• Hoàn thành 100% trục T1; không có việc KPI = 0; ≥ 30% sản phẩm vượt mức; không có quý KHTNV.<br/>• Tổ trưởng chỉ xếp HTXS khi Tổ đạt HTXS.<br/>• <b>Khống chế trần (Điều 26):</b> Tối đa 20% ([N÷6]) hoặc 25% ([N÷5]) theo từng nhóm vị trí việc làm.</td>
          <td>• Tổng điểm năm ≥ 90,00đ.<br/>• 100% nhiệm vụ hoàn thành đúng hạn.<br/>• ≥ 30% số nhiệm vụ vượt mức.<br/>• Đã khắc phục hết hạn chế được chỉ ra.<br/>• <b>Khống chế trần (Điều 11):</b> Toàn trường 07 tổ → tối đa <b>01 tổ</b> đạt mức HTXS.</td>
        </tr>
        <tr>
          <td class="font-bold">Hoàn thành tốt nhiệm vụ</td>
          <td>Đạt từ 70,00đ đến dưới 90,00đ; hoặc đạt ≥ 90,00đ nhưng thiếu điều kiện xét HTXS hoặc vượt trần 20%–25%.</td>
          <td>Đạt từ 70,00đ đến dưới 90,00đ; hoặc đạt ≥ 90,00đ nhưng thiếu điều kiện xét HTXS hoặc vượt trần 01 tổ.</td>
        </tr>
        <tr>
          <td class="font-bold">Hoàn thành nhiệm vụ</td>
          <td>Đạt từ 50,00đ đến dưới 70,00đ.</td>
          <td>Đạt từ 50,00đ đến dưới 70,00đ và số nhiệm vụ chậm tiến độ ≤ 20%.</td>
        </tr>
        <tr>
          <td class="font-bold">Không hoàn thành nhiệm vụ</td>
          <td>Dưới 50,00đ hoặc thuộc các trường hợp vi phạm tại khoản 4 Điều 25 Quy chế.</td>
          <td>Dưới 50,00đ, hoặc hoàn thành dưới 70% số nhiệm vụ, hoặc có sai phạm bị xử lý.</td>
        </tr>
      </tbody>
    </table>
  `;

  const customSignHtml = `
    <table class="no-border" style="margin-top:20pt;">
      <tr>
        <td style="width:50%; text-align:center; vertical-align:top;">
          <b>NGƯỜI LẬP BẢNG</b><br/>
          <i>(Ký, ghi rõ họ tên)</i>
        </td>
        <td style="width:50%; text-align:center; vertical-align:top;">
          <b>HIỆU TRƯỞNG</b><br/>
          <i>(Ký tên, đóng dấu)</i><br/><br/><br/><br/>
          <b>Đào Văn Duẩn</b>
        </td>
      </tr>
    </table>
  `;

  exportToWord(
    'Bang_Danh_muc_Cong_viec_Vi_tri_viec_lam_KPI_Nam_Truc_2026_2027.doc',
    'BẢNG DANH MỤC CÔNG VIỆC THEO VỊ TRÍ VIỆC LÀM VÀ KHUNG ĐIỂM ĐỊNH ĐÁNH GIÁ CHẤT LƯỢNG VIÊN CHỨC, NGƯỜI LAO ĐỘNG',
    'Năm học 2026 – 2027 (Ban hành kèm theo Quy chế đánh giá, xếp loại chất lượng Trường THPT Nam Trực ngày 26/11/2026)',
    bodyHtml,
    'NGƯỜI LẬP BẢNG',
    'HIỆU TRƯỞNG',
    false,
    customSignHtml
  );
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

const SUBJECT_ALIASES = {
  'Toán': ['toán'],
  'Tin học': ['tin học', 'tin'],
  'Văn': ['ngữ văn', 'văn'],
  'Anh': ['tiếng anh', 'anh', 'ngoại ngữ'],
  'Lý': ['vật lý', 'vật lí', 'lý', 'lí'],
  'CN': ['công nghệ', 'cn'],
  'Hóa': ['hóa học', 'hoá học', 'hóa', 'hoá'],
  'Sinh': ['sinh học', 'sinh'],
  'Sử': ['lịch sử', 'sử'],
  'Địa': ['địa lý', 'địa lí', 'địa'],
  'GDQP': ['gdqp', 'qpan', 'quốc phòng'],
  'KT&PL': ['kt&pl', 'gdkt', 'kinh tế', 'pháp luật', 'gdcd'],
  'GDTC': ['gdtc', 'thể dục', 'td'],
  'CBQL': ['cbql', 'quản lý'],
};

const matchStaffSubjectInText = (staffSubject, rawText) => {
  const aliases = SUBJECT_ALIASES[staffSubject] || [String(staffSubject || '').toLowerCase()];
  const normalized = ` ${String(rawText || '').toLowerCase().replace(/[(),;:\t|/\\-]+/g, ' ')} `;
  return aliases.some((al) => normalized.includes(` ${al} `));
};

function buildTasksForStaff(staff, q, tier, isHomeroom = false, homeroomClass = '', teachingInfo = null) {
  const isMgr = staff.group === '1' || staff.group === 'HT';
  const isSup = staff.group === '3' || staff.group === 'HĐ';
  const sl = 100;
  const cl = tier === 'excellent' ? 100 : tier === 'good_high' ? 95 : 90;
  const td = tier === 'excellent' ? 100 : 90;
  const mkFile = (fileName, sizeKb = 340) => [
    {
      id: `mc_${staff.id}_q${q}_${Math.random().toString(36).slice(2, 7)}`,
      name: fileName,
      size: sizeKb * 1024,
      type: fileName.endsWith('.pdf') ? 'application/pdf' : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      uploadedAt: `25/${q === 1 ? '11/2026' : q === 2 ? '02/2027' : '05/2027'}`,
      url: '',
      isSample: true,
    },
  ];

  if (isMgr) {
    return [
      { id: `${staff.id}_q${q}_1`, axis: 'T1', code: 'TC1', name: `Quản lý, điều hành hoạt động ${staff.dept} & kiểm tra hồ sơ`, assigned: 10, evidenceFiles: mkFile(`SoTheoDoi_To_Q${q}.pdf`, 420), hasEvidence: true, selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '' },
      { id: `${staff.id}_q${q}_2`, axis: 'T1', code: staff.dept === 'Tổ Văn phòng' ? 'KT1' : 'GD1', name: staff.dept === 'Tổ Văn phòng' ? 'Nghiệp vụ kế toán, lập báo cáo tài chính, quyết toán' : `Giảng dạy bộ môn ${staff.subject}${teachingInfo?.classesText ? ` (${teachingInfo.classesText})` : ''} theo định mức tiết dạy`, assigned: 15, evidenceFiles: mkFile(`SoDauBai_SoDiem_Q${q}.pdf`, 510), hasEvidence: true, selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '' },
      { id: `${staff.id}_q${q}_3`, axis: 'T2', code: 'TC2', name: 'Duyệt đề kiểm tra, thẩm định chấm điểm KPI quý của thành viên tổ', assigned: 10, evidenceFiles: mkFile(`BangDuyetDe_KPI_Q${q}.xlsx`, 280), hasEvidence: true, selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '' },
      { id: `${staff.id}_q${q}_4`, axis: 'T3', code: 'TC3', name: staff.dept === 'Tổ Văn phòng' ? 'Đảm bảo cơ sở vật chất, chế độ chính sách toàn trường' : 'Chỉ đạo & trực tiếp ôn tập lớp 12, bồi dưỡng HSG, phụ đạo', assigned: 10, evidenceFiles: mkFile(`KetQua_OnTap_HSG_Q${q}.pdf`, 390), hasEvidence: true, selfSL: sl, selfCL: tier === 'excellent' ? 100 : 90, selfTD: 100, evalSL: sl, evalCL: tier === 'excellent' ? 100 : 90, evalTD: 100, note: '' },
      { id: `${staff.id}_q${q}_5`, axis: 'T4', code: 'TC4', name: 'Chủ trì sinh hoạt tổ định kỳ, dự giờ, bồi dưỡng thường xuyên', assigned: 10, evidenceFiles: mkFile(`BienBan_SHCM_DuGio_Q${q}.pdf`, 460), hasEvidence: true, selfSL: sl, selfCL: 90, selfTD: 100, evalSL: sl, evalCL: 90, evalTD: 100, note: '' },
      { id: `${staff.id}_q${q}_6`, axis: 'T5', code: 'TC5', name: 'Tổ chức nghiên cứu bài học, kho học liệu số & sáng kiến quản lý', assigned: 8, evidenceFiles: mkFile(`ChuyenDe_HocLieuSo_Q${q}.pdf`, 610), hasEvidence: true, selfSL: sl, selfCL: tier === 'excellent' ? 100 : 90, selfTD: 90, evalSL: sl, evalCL: tier === 'excellent' ? 100 : 90, evalTD: 90, note: '' },
      { id: `${staff.id}_q${q}_7`, axis: 'T6', code: 'TC6', name: 'Báo cáo sơ kết/tổng kết tổ, coi thi và công tác chung', assigned: 7, evidenceFiles: mkFile(`BaoCao_SoKet_Q${q}.pdf`, 310), hasEvidence: true, selfSL: sl, selfCL: 90, selfTD: 100, evalSL: sl, evalCL: 90, evalTD: 100, note: '' },
    ];
  }

  if (isSup) {
    return [
      { id: `${staff.id}_q${q}_1`, axis: 'T1', code: 'HT1', name: `Thực hiện nhiệm vụ chuyên trách vị trí ${staff.vtvl}`, assigned: 25, evidenceFiles: mkFile(`NhatKy_NghiepVu_Q${q}.pdf`, 480), hasEvidence: true, selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '' },
      { id: `${staff.id}_q${q}_2`, axis: 'T2', code: 'HT2', name: 'Lập kế hoạch, cập nhật sổ sách, hồ sơ lưu trữ đúng quy định', assigned: 10, evidenceFiles: mkFile(`DanhMuc_HoSo_Q${q}.xlsx`, 240), hasEvidence: true, selfSL: sl, selfCL: 90, selfTD: 100, evalSL: sl, evalCL: 90, evalTD: 100, note: '' },
      { id: `${staff.id}_q${q}_3`, axis: 'T3', code: 'HT3', name: 'Phối hợp phục vụ hoạt động dạy học, thi cử và học sinh', assigned: 10, evidenceFiles: mkFile(`XacNhan_PhucVu_Q${q}.pdf`, 320), hasEvidence: true, selfSL: sl, selfCL: 90, selfTD: 90, evalSL: sl, evalCL: 90, evalTD: 90, note: '' },
      { id: `${staff.id}_q${q}_4`, axis: 'T4', code: 'HT4', name: 'Tham gia sinh hoạt tổ, bồi dưỡng nghiệp vụ vị trí việc làm', assigned: 10, evidenceFiles: mkFile(`Phieu_BoiDuong_Q${q}.pdf`, 290), hasEvidence: true, selfSL: sl, selfCL: 90, selfTD: 90, evalSL: sl, evalCL: 90, evalTD: 90, note: '' },
      { id: `${staff.id}_q${q}_5`, axis: 'T5', code: 'HT5', name: 'Ứng dụng phần mềm quản lý, số hóa hồ sơ và cải tiến quy trình', assigned: 8, evidenceFiles: mkFile(`MinhChung_SoHoa_Q${q}.pdf`, 350), hasEvidence: true, selfSL: sl, selfCL: 90, selfTD: 90, evalSL: sl, evalCL: 90, evalTD: 90, note: '' },
      { id: `${staff.id}_q${q}_6`, axis: 'T6', code: 'HT6', name: 'Báo cáo thống kê định kỳ/đột xuất và trực bảo đảm an toàn', assigned: 7, evidenceFiles: mkFile(`SoTruc_BaoCao_Q${q}.pdf`, 270), hasEvidence: true, selfSL: sl, selfCL: 90, selfTD: 100, evalSL: sl, evalCL: 90, evalTD: 100, note: '' },
    ];
  }

  const classDetail = teachingInfo?.classesText
    ? ` các lớp ${teachingInfo.classesText}${teachingInfo.weeklyPeriods ? ` (${teachingInfo.weeklyPeriods} tiết/tuần)` : ''}`
    : '';

  const t1Tasks = isHomeroom
    ? [
        { id: `${staff.id}_q${q}_1`, axis: 'T1', code: 'PT1', name: `Giảng dạy môn ${staff.subject}${classDetail} theo TKB (định mức 13 tiết/tuần – đã giảm 4 tiết CN)`, assigned: 18, evidenceFiles: mkFile(`SoDauBai_${staff.subject}_Q${q}.pdf`, 450), hasEvidence: true, selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '' },
        { id: `${staff.id}_q${q}_2`, axis: 'T1', code: 'PT2', name: `Công tác giáo viên chủ nhiệm${homeroomClass ? ` lớp ${homeroomClass}` : ' lớp'} (quản lý sĩ số, rèn luyện & phối hợp CMHS)`, assigned: 7, evidenceFiles: mkFile(`SoChuNhiem_BienBanCMHS_Q${q}.pdf`, 380), hasEvidence: true, selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '' },
      ]
    : [
        { id: `${staff.id}_q${q}_1`, axis: 'T1', code: 'PT1', name: `Giảng dạy môn ${staff.subject}${classDetail} theo phân công TKB (định mức đủ 17 tiết/tuần)`, assigned: 25, evidenceFiles: mkFile(`SoDauBai_${staff.subject}_Q${q}.pdf`, 490), hasEvidence: true, selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '' },
      ];

  return [
    ...t1Tasks,
    { id: `${staff.id}_q${q}_3`, axis: 'T2', code: 'CL1', name: 'Ra đề, coi, chấm kiểm tra định kỳ và nhập sổ điểm điện tử đúng mốc', assigned: 10, evidenceFiles: mkFile(`MaTran_De_SoDiem_Q${q}.pdf`, 540), hasEvidence: true, selfSL: sl, selfCL: tier === 'excellent' ? 100 : 90, selfTD: 100, evalSL: sl, evalCL: tier === 'excellent' ? 100 : 90, evalTD: 100, note: '' },
    { id: `${staff.id}_q${q}_4`, axis: 'T3', code: 'CL2', name: 'Ôn tập lớp 12 / Bồi dưỡng HSG / Phụ đạo học sinh chưa đạt', assigned: 10, evidenceFiles: mkFile(`KeHoach_KetQua_OnTap_Q${q}.pdf`, 410), hasEvidence: true, selfSL: sl, selfCL: tier === 'excellent' ? 100 : 90, selfTD: 90, evalSL: sl, evalCL: tier === 'excellent' ? 100 : 90, evalTD: 90, note: '' },
    { id: `${staff.id}_q${q}_5`, axis: 'T4', code: 'TX1', name: 'Sinh hoạt chuyên môn (≥1 lần/2 tuần), BDTX & sử dụng thiết bị', assigned: 10, evidenceFiles: mkFile(`PhieuDuGio_BDTX_Q${q}.pdf`, 320), hasEvidence: true, selfSL: sl, selfCL: 90, selfTD: 100, evalSL: sl, evalCL: 90, evalTD: 100, note: '' },
    { id: `${staff.id}_q${q}_6`, axis: 'T5', code: 'SC1', name: 'Nghiên cứu bài học, xây dựng học liệu số & viết sáng kiến', assigned: 8, evidenceFiles: mkFile(`HocLieuSo_SangKien_Q${q}.pdf`, 680), hasEvidence: true, selfSL: sl, selfCL: tier === 'excellent' ? 100 : 90, selfTD: 90, evalSL: sl, evalCL: tier === 'excellent' ? 100 : 90, evalTD: 90, note: '' },
    { id: `${staff.id}_q${q}_7`, axis: 'T6', code: 'TX2', name: 'Báo cáo thống kê chất lượng, coi thi và công tác chung', assigned: 7, evidenceFiles: mkFile(`ThongKe_ChatLuong_Q${q}.xlsx`, 230), hasEvidence: true, selfSL: sl, selfCL: 90, selfTD: 100, evalSL: sl, evalCL: 90, evalTD: 100, note: '' },
  ];
}

function createInitialEvaluations() {
  const topMgrIds = new Set([2, 63, 35, 15]);
  const topTeacherIds = new Set([4, 10, 12, 14, 17, 22, 39, 45, 53, 58, 60, 66, 67, 75]);
  const defaultHomeroomIds = new Set([
    5, 6, 8, 9, 11, 13, 16, 18, 19, 20, 23, 24, 25, 26, 27, 28, 29,
    31, 32, 33, 34, 36, 37, 38, 47, 48, 49, 50, 51, 52, 54, 55, 57, 59,
    61, 62, 65, 68, 69, 70, 71, 72, 73, 76
  ]);

  const data = {};
  STAFF_DATA.forEach((s) => {
    const tier = topMgrIds.has(s.id) || topTeacherIds.has(s.id) ? 'excellent' : s.id % 2 === 0 ? 'good_high' : 'good_mid';
    const isHomeroom = s.group === '2' && defaultHomeroomIds.has(s.id);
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
      isHomeroom,
      homeroomClass: '',
      teachingInfo: { classesText: '', weeklyPeriods: '' },
      quarters: {
        1: buildTasksForStaff(s, 1, tier, isHomeroom, '', null),
        2: buildTasksForStaff(s, 2, tier, isHomeroom, '', null),
        3: buildTasksForStaff(s, 3, tier, isHomeroom, '', null),
      },
      overrideQ: { 1: null, 2: null, 3: null },
      selfCriteriaA: { ...criteriaA },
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
                  localStorage.removeItem(STORAGE_KEY);
                } catch (e) {
                  // ignore
                }
                window.location.reload();
              }}
              className="w-full py-2.5 rounded-xl bg-[#1e3a5f] hover:bg-[#162d4a] text-white font-bold text-xs shadow"
            >
              Xóa bộ nhớ tạm & Tải lại trang
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const STORAGE_KEY = 'namtruc_kpi_2026_2027_v3';
const CLOUD_URL_KEY = 'namtruc_kpi_cloud_url_v1';
const USER_SESSION_KEY = 'namtruc_kpi_user_session_v1';
const MAX_EVIDENCE_BYTES = 2 * 1024 * 1024; // Giới hạn 2 MB / tệp minh chứng
const MAX_EVIDENCE_FILES = 3; // Tối đa 3 tệp / đầu việc
const ACCEPTED_EVIDENCE_EXT = '.pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.webp';

// Dán trực tiếp đường dẫn Web App Google Apps Script của trường vào cặp dấu nháy bên dưới (hoặc cấu hình ngay trong giao diện web)
const DEFAULT_CLOUD_API_URL = 'https://script.google.com/macros/s/AKfycbxfBqD0ki3X19YJO4lzpy8_oYMtxsYijbyYD0Dl6PwQYeBWMsGX64ZAA6ukKkub1MPV/exec';

const GAS_BACKEND_TEMPLATE = [
  '// MÃ NGUỒN GOOGLE APPS SCRIPT - CSDL KPI & LƯU TRỮ MINH CHỨNG DRIVE THPT NAM TRỰC',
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
  '    if (body.action === "uploadEvidence") {',
  '      var folder = getOrCreateEvidenceFolder_();',
  '      var bytes = Utilities.base64Decode(body.base64Data);',
  '      var blob = Utilities.newBlob(bytes, body.mimeType || "application/octet-stream", body.fileName);',
  '      var file = folder.createFile(blob);',
  '      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);',
  '      return ContentService.createTextOutput(JSON.stringify({ ok: true, fileUrl: file.getUrl(), fileId: file.getId() }))',
  '        .setMimeType(ContentService.MimeType.JSON);',
  '    }',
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
  'function getOrCreateEvidenceFolder_() {',
  '  var name = "MinhChung_KPI_THPT_NamTruc_2026_2027";',
  '  var folders = DriveApp.getFoldersByName(name);',
  '  return folders.hasNext() ? folders.next() : DriveApp.createFolder(name);',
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
        base[s.id] = {
          ...base[s.id],
          ...saved[s.id],
          selfCriteriaA: saved[s.id].selfCriteriaA || { ...saved[s.id].criteriaA },
        };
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
  const [homeroomModalOpen, setHomeroomModalOpen] = useState(false);
  const [bulkHomeroomText, setBulkHomeroomText] = useState('');
  const [uploadingTaskId, setUploadingTaskId] = useState(null);
  const [evidencePreviewModal, setEvidencePreviewModal] = useState(null);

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

  // Tự động tải dữ liệu từ Google Sheets khi mở trang nếu đã cấu hình URL
  useEffect(() => {
    if (cloudUrl) {
      pullAllFromCloud(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
        title: 'Dán nhầm link bảng tính Google Sheets',
        detail: 'Bạn đang dán link file Google Sheets. Hãy vào Tiện ích mở rộng → Apps Script → Triển khai → Ứng dụng web để lấy link có dạng https://script.google.com/macros/s/.../exec.',
      });
      return;
    }
    if (!url.startsWith('https://script.google.com/') || !url.endsWith('/exec')) {
      setCloudDiagResult({
        ok: false,
        title: 'Định dạng đường dẫn chưa đúng chuẩn /exec',
        detail: 'Đường dẫn Web App hợp lệ phải bắt đầu bằng https://script.google.com/macros/s/ và kết thúc bằng /exec.',
      });
      return;
    }

    setSyncStatus('syncing');
    try {
      const sep = url.includes('?') ? '&' : '?';
      const res = await fetch(`${url}${sep}action=loadAll&t=${Date.now()}`, {
        method: 'GET',
        redirect: 'follow',
      });
      const text = await res.text();
      if (text.trim().startsWith('<')) {
        setSyncStatus('error');
        setCloudDiagResult({
          ok: false,
          title: 'Google đang chặn quyền truy cập công khai (trả về trang HTML đăng nhập)',
          detail: 'Hãy vào Apps Script → Triển khai → Quản lý các bản triển khai → Sửa → mục "Ai có quyền truy cập" chọn "Bất kỳ ai (Anyone)" (nên tạo bằng Gmail cá nhân @gmail.com).',
        });
        return;
      }
      const parsed = JSON.parse(text);
      if (parsed && parsed.ok) {
        setSyncStatus('synced');
        setLastSyncTime(new Date().toLocaleTimeString('vi-VN'));
        const recCount = Object.keys(parsed.records || {}).length;
        setCloudDiagResult({
          ok: true,
          title: 'Kết nối Google Sheets THÀNH CÔNG 100%!',
          detail: `Hệ thống đã kết nối thông suốt với bảng tính KPI_Database (hiện có ${recCount} bản ghi trên Cloud).`,
        });
      } else {
        setSyncStatus('error');
        setCloudDiagResult({
          ok: false,
          title: 'Phản hồi từ Apps Script chưa hợp lệ',
          detail: 'Hãy kiểm tra lại mã nguồn đã dán trong Apps Script và bấm Triển khai phiên bản mới.',
        });
      }
    } catch (err) {
      setSyncStatus('error');
      setCloudDiagResult({
        ok: false,
        title: 'Trình duyệt bị chặn CORS khi gọi sang Google Apps Script',
        detail: 'Nguyên nhân phổ biến: File Google Sheets tạo bằng tài khoản ngành (@namdinh.edu.vn) bị khóa chia sẻ ngoài, hoặc mục "Ai có quyền truy cập" đang để "Chỉ mình tôi". Hãy tạo file mới bằng Gmail cá nhân (@gmail.com) và chọn "Bất kỳ ai (Anyone)".',
      });
    }
  };

  // Đẩy toàn bộ 84 hồ sơ và dữ liệu 07 tổ lên Cloud (lần đầu khởi tạo)
  const pushAllToCloud = async () => {
    if (!cloudUrl) {
      showToast('Vui lòng nhập đường dẫn Web App (/exec) trước!');
      return;
    }
    setSyncStatus('syncing');
    try {
      const records = {
        config_profiles: staffProfiles,
        config_quota: quotaMode,
      };
      STAFF_DATA.forEach((s) => {
        records[`staff_${s.id}`] = {
          eval: evaluations[s.id],
          bm01: bm01Notes[s.id] || {},
        };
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
          updated_by: currentUser ? currentUser.name : 'Admin',
          records,
        }),
      });
      const text = await res.text();
      const data = JSON.parse(text);
      if (data && data.ok) {
        setSyncStatus('synced');
        setLastSyncTime(data.updatedAt || new Date().toLocaleTimeString('vi-VN'));
        showToast('Đã đồng bộ toàn bộ 84 hồ sơ CBGV & 07 Tổ lên Google Sheets!');
      } else {
        setSyncStatus('error');
        showToast('Không thể đẩy dữ liệu lên Cloud. Hãy bấm Chẩn đoán & Kiểm tra.');
      }
    } catch (err) {
      setSyncStatus('error');
      showToast('Lỗi kết nối khi đẩy dữ liệu lên Google Sheets!');
    }
  };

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
    showToast('Đã khôi phục toàn bộ dữ liệu gốc ban đầu!');
  };

  const handleAutoFillMeetingComments = () => {
    if (!canEditMeeting) return;
    const nextRows = { ...(activeMeeting.memberRows || {}) };
    meetingMembers.forEach((m) => {
      const rankLabel = rankText(m.finalRank);
      nextRows[m.id] = {
        comment: `Chấp hành tốt chủ trương, quy chế chuyên môn của Trường; hoàn thành các nhiệm vụ được giao (${m.totalYear.toFixed(2)}/100đ), thống nhất đề xuất mức ${rankLabel}.`,
        proposedRank: m.finalRank,
        votes: activeMeeting.presentCount,
      };
    });
    updateMeeting({ memberRows: nextRows });
    showToast(`Đã điền nhận xét & biểu quyết gợi ý cho ${meetingMembers.length} thành viên ${meetingDept}!`);
  };

  // Tự động khóa đúng hồ sơ cá nhân & tổ công tác theo phân quyền vai trò
  useEffect(() => {
    if (!currentUser) return;
    if (viewRole === 'Viên chức') {
      setQDept(currentUser.dept);
      setQStaffId(currentUser.id);
      setBm04Dept(currentUser.dept);
      setMeetingDept(currentUser.dept);
      setSelectedDeptName(currentUser.dept);
    } else if (viewRole === 'Tổ trưởng') {
      setQDept(currentUser.dept);
      setBm04Dept(currentUser.dept);
      setMeetingDept(currentUser.dept);
      setSelectedDeptName(currentUser.dept);
      const curTarget = STAFF_DATA.find((s) => s.id === qStaffId);
      if (!curTarget || curTarget.dept !== currentUser.dept) {
        setQStaffId(currentUser.id);
      }
    }
  }, [currentUser, viewRole, qStaffId]);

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

  // Ma trận kiểm soát quyền chặt chẽ theo Điều 6, 19, 21, 29, 30 Quy chế
  const isSelfStaff = currentUser?.id === activeStaff?.id;
  const isSameDeptAsTarget = currentUser?.dept === activeStaff?.dept;
  const canEditSelfQuarterly = isSelfStaff; // Chỉ chính viên chức đó mới được tải minh chứng & nhập 3 ô tự chấm
  const canAssignQuarterly =
    viewRole === 'Hiệu trưởng' || (viewRole === 'Tổ trưởng' && isSameDeptAsTarget && !isSelfStaff); // Giao việc, thêm/xóa đầu việc, đổi bậc/GVCN
  const canGradeQuarterly =
    viewRole === 'Hiệu trưởng' || (viewRole === 'Tổ trưởng' && isSameDeptAsTarget && !isSelfStaff); // Thẩm định cột Người đánh giá (Tổ trưởng không tự thẩm định chính mình)
  const canEditSelfAnnual = isSelfStaff;
  const canGradeAnnual =
    viewRole === 'Hiệu trưởng' || (viewRole === 'Tổ trưởng' && isSameDeptAsTarget && !isSelfStaff);
  const canEditBm04 =
    viewRole === 'Hiệu trưởng' || (viewRole === 'Tổ trưởng' && currentUser?.dept === bm04Dept);
  const canEditMeeting =
    viewRole === 'Hiệu trưởng' || (viewRole === 'Tổ trưởng' && currentUser?.dept === meetingDept);
  const canEditDeptEval =
    viewRole === 'Hiệu trưởng' || (viewRole === 'Tổ trưởng' && currentUser?.dept === selectedDeptName);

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
      const validEvidence = Array.isArray(t.evidenceFiles) ? t.evidenceFiles.length > 0 : Boolean(t.hasEvidence);
      const sK = calcKPI(t.selfSL, t.selfCL, t.selfTD, validEvidence);
      const eK = calcKPI(t.evalSL, t.evalCL, t.evalTD, validEvidence);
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

  // Xử lý tải tệp minh chứng trực tiếp (giới hạn <= 2MB/tệp, tối đa 3 tệp/đầu việc)
  const formatFileSize = (bytes) => {
    if (!bytes) return '0 KB';
    if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const handleUploadEvidenceFiles = async (task, fileList) => {
    if (!canEditSelfQuarterly) {
      showToast('Chỉ chính viên chức được giao nhiệm vụ mới được tải tệp minh chứng của mình!');
      return;
    }
    const files = Array.from(fileList || []);
    if (files.length === 0) return;

    const existingFiles = Array.isArray(task.evidenceFiles) ? task.evidenceFiles : [];
    if (existingFiles.length + files.length > MAX_EVIDENCE_FILES) {
      showToast(`Mỗi đầu việc chỉ được đính kèm tối đa ${MAX_EVIDENCE_FILES} tệp minh chứng!`);
      return;
    }

    const validExtRegex = /\.(pdf|doc|docx|xls|xlsx|jpg|jpeg|png|webp)$/i;
    for (const f of files) {
      if (!validExtRegex.test(f.name)) {
        showToast(`Tệp "${f.name}" không đúng định dạng cho phép (PDF, Word, Excel, Ảnh)!`);
        return;
      }
      if (f.size > MAX_EVIDENCE_BYTES) {
        showToast(`Tệp "${f.name}" (${formatFileSize(f.size)}) vượt quá giới hạn tối đa 2 MB!`);
        return;
      }
    }

    setUploadingTaskId(task.id);
    try {
      const uploadedItems = [];
      for (const file of files) {
        const dataUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });

        let driveUrl = '';
        if (cloudUrl) {
          try {
            const base64Data = String(dataUrl).split(',')[1] || '';
            const res = await fetch(cloudUrl, {
              method: 'POST',
              redirect: 'follow',
              headers: { 'Content-Type': 'text/plain;charset=utf-8' },
              body: JSON.stringify({
                action: 'uploadEvidence',
                fileName: `${activeStaff.name}_Q${qNum}_${task.code}_${file.name}`,
                mimeType: file.type || 'application/octet-stream',
                base64Data,
              }),
            });
            const txt = await res.text();
            const parsed = JSON.parse(txt);
            if (parsed && parsed.ok && parsed.fileUrl) {
              driveUrl = parsed.fileUrl;
            }
          } catch (err) {
            // Fallback lưu cục bộ nếu Apps Script chưa bật quyền DriveApp
          }
        }

        uploadedItems.push({
          id: `mc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          name: file.name,
          size: file.size,
          type: file.type || 'application/octet-stream',
          uploadedAt: new Date().toLocaleDateString('vi-VN'),
          url: driveUrl,
          dataUrl: driveUrl ? '' : dataUrl,
          isSample: false,
        });
      }

      const nextFiles = [...existingFiles, ...uploadedItems];
      updateTask(task.id, { evidenceFiles: nextFiles, hasEvidence: nextFiles.length > 0 });
      showToast(
        uploadedItems.some((x) => x.url)
          ? `Đã tải ${uploadedItems.length} minh chứng lên Google Drive của Trường!`
          : `Đã đính kèm trực tiếp ${uploadedItems.length} tệp minh chứng!`
      );
    } finally {
      setUploadingTaskId(null);
    }
  };

  const handleRemoveEvidenceFile = (task, fileId) => {
    if (!canEditSelfQuarterly) return;
    const existingFiles = Array.isArray(task.evidenceFiles) ? task.evidenceFiles : [];
    const nextFiles = existingFiles.filter((f) => f.id !== fileId);
    updateTask(task.id, { evidenceFiles: nextFiles, hasEvidence: nextFiles.length > 0 });
    showToast('Đã xóa tệp minh chứng!');
  };

  const addTaskRow = () => {
    if (!canAssignQuarterly) return;
    const newRow = {
      id: `${activeStaff.id}_q${qNum}_${Date.now()}`,
      axis: 'T1',
      code: 'BS1',
      name: 'Nhiệm vụ bổ sung theo phân công mới',
      assigned: 0,
      evidenceFiles: [],
      hasEvidence: false,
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
    if (!canAssignQuarterly) return;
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

  // Chuyển đổi công bằng cấu trúc Trục T1 giữa GV Chủ nhiệm (18đ + 7đ) và GV Không chủ nhiệm (25đ)
  const buildUpdatedHomeroomEval = useCallback((staff, curEval, nextIsHomeroom, nextClassName = '', nextTeachingInfo = null) => {
    const tInfo = nextTeachingInfo !== null ? nextTeachingInfo : (curEval.teachingInfo || { classesText: '', weeklyPeriods: '' });
    const classDetail = tInfo?.classesText
      ? ` các lớp ${tInfo.classesText}${tInfo.weeklyPeriods ? ` (${tInfo.weeklyPeriods} tiết/tuần)` : ''}`
      : '';
    const nextQuarters = { ...curEval.quarters };
    [1, 2, 3].forEach((q) => {
      const nonT1 = (curEval.quarters[q] || []).filter((t) => t.axis !== 'T1');
      const oldT1 = (curEval.quarters[q] || []).filter((t) => t.axis === 'T1');
      const ref = oldT1[0] || {
        selfSL: 100, selfCL: 90, selfTD: 90,
        evalSL: 100, evalCL: 90, evalTD: 90,
        evidenceFiles: [], hasEvidence: false, note: '',
      };
      const files1 = ref.evidenceFiles?.length ? ref.evidenceFiles : [];
      if (staff.group === '1' || staff.group === 'HT') {
        nextQuarters[q] = (curEval.quarters[q] || []).map((t) =>
          t.code === 'GD1'
            ? { ...t, name: `Giảng dạy bộ môn ${staff.subject}${tInfo?.classesText ? ` (${tInfo.classesText})` : ''} theo định mức tiết dạy` }
            : t
        );
        return;
      }
      const newT1 = nextIsHomeroom
        ? [
            { id: `${staff.id}_q${q}_1`, axis: 'T1', code: 'PT1', name: `Giảng dạy môn ${staff.subject}${classDetail} theo TKB (định mức 13 tiết/tuần – đã giảm 4 tiết CN)`, assigned: 18, evidenceFiles: files1, hasEvidence: files1.length > 0, selfSL: ref.selfSL, selfCL: ref.selfCL, selfTD: ref.selfTD, evalSL: ref.evalSL, evalCL: ref.evalCL, evalTD: ref.evalTD, note: '' },
            { id: `${staff.id}_q${q}_2`, axis: 'T1', code: 'PT2', name: `Công tác giáo viên chủ nhiệm${nextClassName ? ` lớp ${nextClassName}` : ' lớp'} (quản lý sĩ số, rèn luyện & phối hợp CMHS)`, assigned: 7, evidenceFiles: [], hasEvidence: false, selfSL: ref.selfSL, selfCL: ref.selfCL, selfTD: ref.selfTD, evalSL: ref.evalSL, evalCL: ref.evalCL, evalTD: ref.evalTD, note: '' },
          ]
        : [
            { id: `${staff.id}_q${q}_1`, axis: 'T1', code: 'PT1', name: `Giảng dạy môn ${staff.subject}${classDetail} theo phân công TKB (định mức đủ 17 tiết/tuần)`, assigned: 25, evidenceFiles: files1, hasEvidence: files1.length > 0, selfSL: ref.selfSL, selfCL: ref.selfCL, selfTD: ref.selfTD, evalSL: ref.evalSL, evalCL: ref.evalCL, evalTD: ref.evalTD, note: '' },
          ];
      nextQuarters[q] = [...newT1, ...nonT1];
    });
    return {
      ...curEval,
      isHomeroom: nextIsHomeroom,
      homeroomClass: nextIsHomeroom ? nextClassName : '',
      teachingInfo: tInfo,
      quarters: nextQuarters,
    };
  }, []);

  const handleToggleHomeroom = (nextIsHomeroom) => {
    if (!activeStaff || activeStaff.group !== '2') return;
    setEvaluations((prev) => {
      const curEval = prev[activeStaff.id];
      const updatedStaffEval = buildUpdatedHomeroomEval(
        activeStaff,
        curEval,
        nextIsHomeroom,
        nextIsHomeroom ? (curEval.homeroomClass || '') : ''
      );
      pushRecordToCloud(`staff_${activeStaff.id}`, { eval: updatedStaffEval, bm01: bm01Notes[activeStaff.id] || {} });
      return { ...prev, [activeStaff.id]: updatedStaffEval };
    });
    showToast(
      nextIsHomeroom
        ? `Đã chuyển ${activeStaff.name} sang diện GV Chủ nhiệm (T1: 18đ dạy + 7đ chủ nhiệm)`
        : `Đã chuyển ${activeStaff.name} sang diện GV Không chủ nhiệm (T1: 25đ dạy đủ 17 tiết)`
    );
  };

  const handleUpdateHomeroomClass = (nextClass) => {
    if (!activeStaff || activeStaff.group !== '2') return;
    setEvaluations((prev) => {
      const curEval = prev[activeStaff.id];
      const updatedStaffEval = buildUpdatedHomeroomEval(activeStaff, curEval, true, nextClass);
      pushRecordToCloud(`staff_${activeStaff.id}`, { eval: updatedStaffEval, bm01: bm01Notes[activeStaff.id] || {} });
      return { ...prev, [activeStaff.id]: updatedStaffEval };
    });
  };

  const handleUpdateTeachingInfo = (patch) => {
    if (!activeStaff) return;
    setEvaluations((prev) => {
      const curEval = prev[activeStaff.id];
      const nextTInfo = { ...(curEval.teachingInfo || { classesText: '', weeklyPeriods: '' }), ...patch };
      const updatedStaffEval = buildUpdatedHomeroomEval(
        activeStaff,
        curEval,
        Boolean(curEval.isHomeroom),
        curEval.homeroomClass || '',
        nextTInfo
      );
      pushRecordToCloud(`staff_${activeStaff.id}`, { eval: updatedStaffEval, bm01: bm01Notes[activeStaff.id] || {} });
      return { ...prev, [activeStaff.id]: updatedStaffEval };
    });
  };

  // Phân tích dữ liệu dán từ bảng_phan_cong_giang_day.xls (phân biệt trùng tên bằng Môn dạy)
  const parsedPccmPreview = useMemo(() => {
    const lines = bulkHomeroomText.split(/\r?\n/).filter((l) => l.trim());
    return lines.map((rawLine, idx) => {
      const cols = rawLine.includes('\t') ? rawLine.split('\t').map((c) => c.trim()) : [rawLine.trim()];
      const fullLineNorm = rawLine.replace(/\t+/g, ' ').replace(/\s+/g, ' ').trim();
      const lowerFull = fullLineNorm.toLowerCase();

      // Tìm các ứng viên khớp họ tên (ưu tiên khớp đầy đủ họ tên, sau đó khớp tên + đệm)
      let candidates = STAFF_DATA.filter((s) => lowerFull.includes(s.name.toLowerCase()));
      if (candidates.length === 0 && cols[0]) {
        const col0 = cols[0].toLowerCase().replace(/^\d+[\s.)-]+/, '').trim();
        if (col0.length >= 4) {
          candidates = STAFF_DATA.filter((s) => s.name.toLowerCase().endsWith(col0) || col0.includes(s.name.toLowerCase()));
        }
      }

      // Phân biệt giáo viên trùng tên bằng Môn dạy
      let matchedStaff = null;
      let disambiguatedBySubject = false;
      if (candidates.length === 1) {
        matchedStaff = candidates[0];
      } else if (candidates.length > 1) {
        const subjectFiltered = candidates.filter((c) => matchStaffSubjectInText(c.subject, rawLine));
        if (subjectFiltered.length >= 1) {
          matchedStaff = subjectFiltered[0];
          disambiguatedBySubject = true;
        } else {
          matchedStaff = candidates[0];
        }
      }

      // Tách Lớp giảng dạy, Số tiết/tuần, Lớp CN từ các cột hoặc chuỗi
      let classesText = '';
      let weeklyPeriods = '';
      let homeroomClass = '';

      if (cols.length >= 3) {
        // Dạng nhiều cột từ Excel: [Họ tên, Môn, Lớp dạy, Số tiết, Lớp CN] hoặc [Họ tên, Lớp dạy, Lớp CN]
        const nonNameCols = cols.slice(1);
        const subjectColIdx = nonNameCols.findIndex((c) =>
          Object.values(SUBJECT_ALIASES).some((arr) => arr.some((al) => c.toLowerCase() === al || ` ${c.toLowerCase()} `.includes(` ${al} `)))
        );
        const dataCols = subjectColIdx >= 0 ? nonNameCols.filter((_, i) => i !== subjectColIdx) : nonNameCols;

        if (dataCols[0]) classesText = dataCols[0];
        if (dataCols[1]) {
          if (/^\d+([.,]\d+)?$/.test(dataCols[1])) {
            weeklyPeriods = dataCols[1];
            if (dataCols[2]) homeroomClass = dataCols[2].replace(/^cn\s*/i, '').trim();
          } else {
            homeroomClass = dataCols[1].replace(/^cn\s*/i, '').trim();
          }
        }
      } else {
        const withoutName = matchedStaff
          ? fullLineNorm.replace(new RegExp(matchedStaff.name, 'i'), ' ').trim()
          : fullLineNorm;
        const periodMatch = withoutName.match(/(\d+(?:[.,]\d+)?)\s*tiết/i);
        if (periodMatch) weeklyPeriods = periodMatch[1];

        const cnMatch = withoutName.match(/(?:gvcn|chủ nhiệm|cn)\s*[:=-]?\s*((?:10|11|12)[A-Za-zÀ-ỹ0-9]{1,5})/i);
        if (cnMatch) homeroomClass = cnMatch[1].toUpperCase();

        const allClasses = withoutName.match(/\b(10|11|12)[A-Za-zÀ-ỹ0-9]{1,5}\b/gi);
        if (allClasses && allClasses.length > 0) {
          const uniqueClasses = Array.from(new Set(allClasses.map((c) => c.toUpperCase())));
          if (!homeroomClass && uniqueClasses.length === 1 && cols.length === 1) {
            homeroomClass = uniqueClasses[0];
          } else {
            classesText = uniqueClasses.join(', ');
          }
        }
      }

      if (/^(không|ko|-|0)$/i.test(homeroomClass)) homeroomClass = '';

      return {
        rowIdx: idx + 1,
        rawLine,
        matchedStaff,
        disambiguatedBySubject,
        ambiguousCount: candidates.length,
        classesText,
        weeklyPeriods,
        homeroomClass,
      };
    });
  }, [bulkHomeroomText]);

  const handleBulkImportHomeroom = () => {
    const validRows = parsedPccmPreview.filter((r) => r.matchedStaff);
    if (validRows.length === 0) {
      showToast('Chưa nhận diện được họ tên giáo viên nào. Hãy kiểm tra lại dữ liệu dán vào!');
      return;
    }

    const matchedById = new Map();
    validRows.forEach((r) => {
      matchedById.set(r.matchedStaff.id, r);
    });
    const hasAnyHomeroomCol = validRows.some((r) => Boolean(r.homeroomClass));

    setEvaluations((prev) => {
      const next = { ...prev };
      STAFF_DATA.forEach((s) => {
        const rec = matchedById.get(s.id);
        if (rec) {
          const nextIsHR = s.group === '2' ? (hasAnyHomeroomCol ? Boolean(rec.homeroomClass) : Boolean(prev[s.id]?.isHomeroom)) : false;
          const nextHRClass = nextIsHR ? (rec.homeroomClass || prev[s.id]?.homeroomClass || '') : '';
          const nextTInfo = {
            classesText: rec.classesText || prev[s.id]?.teachingInfo?.classesText || '',
            weeklyPeriods: rec.weeklyPeriods || prev[s.id]?.teachingInfo?.weeklyPeriods || '',
          };
          next[s.id] = buildUpdatedHomeroomEval(s, prev[s.id], nextIsHR, nextHRClass, nextTInfo);
        } else if (hasAnyHomeroomCol && s.group === '2') {
          next[s.id] = buildUpdatedHomeroomEval(s, prev[s.id], false, '', prev[s.id]?.teachingInfo || { classesText: '', weeklyPeriods: '' });
        }
      });
      return next;
    });

    setHomeroomModalOpen(false);
    setBulkHomeroomText('');
    showToast(`Đã cập nhật phân công giảng dạy cho ${matchedById.size} CBGV! Bấm "Đẩy 84 hồ sơ lên Cloud" để lưu lên Google Sheets.`);
  };

  const rankBadge = (code) => {
    const styles = {
      HTXS: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      HTT: 'bg-blue-100 text-blue-800 border-blue-300',
      HT: 'bg-amber-100 text-amber-800 border-amber-300',
      KHT: 'bg-rose-100 text-rose-800 border-rose-300',
    };
    const shortLabels = {
      HTXS: 'Hoàn thành xuất sắc',
      HTT: 'Hoàn thành tốt',
      HT: 'Hoàn thành NV',
      KHT: 'Không hoàn thành',
    };
    return (
      <span className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-bold border ${styles[code] || 'bg-slate-100 text-slate-700 border-slate-300'}`}>
        {shortLabels[code] || code}
      </span>
    );
  };

  // Tính toán điểm & xếp loại 07 Tổ (Điều 7 - Điều 11 Quy chế)
  const computedDepts = useMemo(() => {
    const rawMap = {};
    const eligibleList = [];

    DEPARTMENTS.forEach((dept) => {
      const ev = deptEvals[dept.name] || createInitialDeptEvaluations()[dept.name];
      let sumA = 0;
      DEPT_CRITERIA_A.forEach((c) => {
        const lvl = Number(ev.scoresA?.[c.id] ?? 0);
        sumA = round2(sumA + (lvl / 4) * 2);
      });

      let sumB1Tasks = 0;
      (ev.tasksB1 || []).forEach((t) => {
        sumB1Tasks = round2(sumB1Tasks + Number(ev.useCol25 ? t.achieved25 : t.achieved30));
      });
      const sumB1 = round2(Math.min(30, sumB1Tasks + (ev.useCol25 ? Number(ev.b1_2 || 0) : 0)));
      const b2_2 = calcB22FromSatisfaction(Number(ev.satisfactionPct || 0));
      const b2Total = round2(Number(ev.b2_1 || 0) + b2_2 + Number(ev.b2_3 || 0));
      const sumB = round2(
        sumB1 +
          b2Total +
          Number(ev.b3_1 || 0) +
          Number(ev.b3_2 || 0) +
          Number(ev.b4_1 || 0) +
          Number(ev.b4_2 || 0) +
          Number(ev.b4_3 || 0)
      );
      const total = round2(sumA + sumB);
      const totalTasks = (ev.tasksB1 || []).length;
      const onTimeCount = (ev.tasksB1 || []).filter((t) => t.onTime).length;
      const exceededCount = (ev.tasksB1 || []).filter((t) => t.exceeded).length;
      const exceededRatio = totalTasks > 0 ? exceededCount / totalTasks : 0;
      const delayedRatio = totalTasks > 0 ? (totalTasks - onTimeCount) / totalTasks : 0;
      const eligibleHTXS = total >= 90 && onTimeCount === totalTasks && exceededRatio >= 0.3;

      rawMap[dept.name] = {
        sumA,
        sumB1,
        b2_2,
        b2Total,
        sumB,
        total,
        totalTasks,
        onTimeCount,
        exceededCount,
        exceededRatio,
        delayedRatio,
        eligibleHTXS,
        rank: 'HTT',
        note: '',
      };

      if (eligibleHTXS) {
        eligibleList.push({ name: dept.name, total, exceededRatio, b2Total });
      }
    });

    // Điều 11: Trường có 07 tổ -> tối đa 01 tổ đạt HTXSNV
    eligibleList.sort((a, b) => {
      if (b.total !== a.total) return b.total - a.total;
      if (b.exceededRatio !== a.exceededRatio) return b.exceededRatio - a.exceededRatio;
      return b.b2Total - a.b2Total;
    });
    const winnerDept = eligibleList[0]?.name || null;

    DEPARTMENTS.forEach((dept) => {
      const item = rawMap[dept.name];
      if (item.eligibleHTXS && dept.name === winnerDept) {
        item.rank = 'HTXS';
        item.note = 'Đủ điều kiện & xếp thứ 1 toàn trường (Điều 10, 11)';
      } else if (item.total >= 70) {
        item.rank = 'HTT';
        if (item.eligibleHTXS) {
          item.note = 'Đạt ≥90đ nhưng vượt trần tối đa 01 tổ/trường (Điều 11)';
        } else if (item.total >= 90) {
          item.note = item.exceededRatio < 0.3 ? 'Thiếu điều kiện vượt mức ≥30% (Điều 10.1)' : 'Có nhiệm vụ chậm tiến độ (Điều 10.1)';
        } else {
          item.note = 'Đạt từ 70,00 đến dưới 90,00 điểm (Điều 10.2)';
        }
      } else if (item.total >= 50 && item.delayedRatio <= 0.2) {
        item.rank = 'HT';
        item.note = 'Đạt 50 - <70đ & chậm tiến độ ≤ 20% (Điều 10.3)';
      } else {
        item.rank = 'KHT';
        item.note = 'Dưới 50đ hoặc chậm tiến độ > 20% (Điều 10.4)';
      }
    });

    return rawMap;
  }, [deptEvals]);

  const activeDeptEv = deptEvals[selectedDeptName] || createInitialDeptEvaluations()[selectedDeptName];
  const activeDeptRes = computedDepts[selectedDeptName];

  // Hàm tính điểm năm cho 1 cá nhân
  const computeSingleStaffAnnual = useCallback(
    (s) => {
      const ev = evaluations[s.id];
      const qScores = {};
      const qLevels = {};
      let totalTasksCount = 0;
      let exceededTasksCount = 0;
      let t1AllCompleted = true;
      let hasAnyZeroKPI = false;

      [1, 2, 3].forEach((q) => {
        const tasks = ev?.quarters?.[q] || [];
        let autoSum = 0;
        tasks.forEach((t) => {
          const validEv = Array.isArray(t.evidenceFiles) ? t.evidenceFiles.length > 0 : Boolean(t.hasEvidence);
          const kpi = calcKPI(t.evalSL, t.evalCL, t.evalTD, validEv);
          const pts = calcTaskPts(t.assigned, kpi);
          autoSum = round2(autoSum + pts);
          totalTasksCount += 1;
          if (validEv && (Number(t.evalCL) >= 100 || Number(t.evalTD) >= 100)) {
            exceededTasksCount += 1;
          }
          if (kpi === 0) hasAnyZeroKPI = true;
          if (t.axis === 'T1' && (!validEv || kpi < 90)) {
            t1AllCompleted = false;
          }
        });
        const finalQ = ev?.overrideQ?.[q] !== null && ev?.overrideQ?.[q] !== undefined ? Number(ev.overrideQ[q]) : autoSum;
        qScores[q] = round2(finalQ);
        qLevels[q] = getQuarterLevel(finalQ);
      });

      const b6m = round2((qScores[1] + qScores[2]) / 2);
      const bYear = round2((qScores[1] + qScores[2] + qScores[3]) / 3);

      let selfScoreA = 0;
      let scoreA = 0;
      let hasLowCritA = false;
      CRITERIA_A_SCHEMA.forEach((c) => {
        const sVal = ev?.selfCriteriaA?.[c.id] ?? ev?.criteriaA?.[c.id];
        const val = ev?.criteriaA?.[c.id];
        if (c.isInnovation) {
          selfScoreA = round2(selfScoreA + Number(sVal ?? 0));
          scoreA = round2(scoreA + Number(val ?? 0));
        } else {
          if (val === 'DAT' || val === 'CHUA_DAT') hasLowCritA = true;
          const sMult = sVal === 'TOT' ? 1 : sVal === 'KHA' ? 0.75 : sVal === 'DAT' ? 0.5 : 0;
          const mult = val === 'TOT' ? 1 : val === 'KHA' ? 0.75 : val === 'DAT' ? 0.5 : 0;
          selfScoreA = round2(selfScoreA + c.max * sMult);
          scoreA = round2(scoreA + c.max * mult);
        }
      });

      const totalYear = round2(scoreA + bYear);
      const exceededRatio = totalTasksCount > 0 ? exceededTasksCount / totalTasksCount : 0;
      const hasAnyQuarterKHT = qLevels[1] === 'KHT' || qLevels[2] === 'KHT' || qLevels[3] === 'KHT';
      const deptRank = computedDepts[s.dept]?.rank || 'HTT';
      const blockedByDeptRank = (s.role === 'TTCM' || s.role === 'TTVP') && deptRank !== 'HTXS';

      const eligibleHTXS =
        totalYear >= 90 &&
        scoreA >= 27 &&
        !hasLowCritA &&
        t1AllCompleted &&
        !hasAnyZeroKPI &&
        exceededRatio >= 0.3 &&
        !hasAnyQuarterKHT &&
        !blockedByDeptRank;

      const selfRank = eligibleHTXS ? 'HTXS' : totalYear >= 70 ? 'HTT' : totalYear >= 50 ? 'HT' : 'KHT';

      return {
        ...s,
        qScores,
        qLevels,
        b6m,
        bYear,
        selfScoreA,
        scoreA,
        hasLowCritA,
        totalYear,
        exceededRatio,
        t1AllCompleted,
        hasAnyZeroKPI,
        hasAnyQuarterKHT,
        blockedByDeptRank,
        innovationScore: Number(ev?.criteriaA?.['3a'] ?? 0),
        eligibleHTXS,
        selfRank,
        finalRank: selfRank,
        noteStatus: '',
      };
    },
    [evaluations, computedDepts]
  );

  // Tổng hợp xếp loại năm toàn trường & khống chế trần 20%-25% (Điều 25, 26)
  const computedAnnual = useMemo(() => {
    const staff83 = STAFF_DATA.filter((s) => s.group !== 'HT').map((s) => computeSingleStaffAnnual(s));

    const groupCaps = {};
    ['1', '2', '3'].forEach((g) => {
      const members = staff83.filter((m) => m.group === g);
      const validMembers = members.filter((m) => m.totalYear >= 70 && m.selfRank !== 'KHT');
      const validN = validMembers.length;
      const cap20 = Math.floor(validN / 6);
      const cap25 = Math.floor(validN / 5);
      const capActive = quotaMode === 25 ? cap25 : cap20;

      const eligible = members
        .filter((m) => m.eligibleHTXS)
        .sort((a, b) => {
          if (b.totalYear !== a.totalYear) return b.totalYear - a.totalYear;
          if (b.bYear !== a.bYear) return b.bYear - a.bYear;
          if (b.exceededRatio !== a.exceededRatio) return b.exceededRatio - a.exceededRatio;
          return b.innovationScore - a.innovationScore;
        });

      const winners = new Set(eligible.slice(0, capActive).map((w) => w.id));

      members.forEach((m) => {
        if (m.eligibleHTXS) {
          if (winners.has(m.id)) {
            m.finalRank = 'HTXS';
            m.noteStatus = `Đủ chuẩn & nằm trong trần ${quotaMode}% Nhóm ${g} (Điều 25, 26)`;
          } else {
            m.finalRank = 'HTT';
            m.noteStatus = `Đạt chuẩn ≥90đ nhưng vượt trần ${quotaMode}% Nhóm ${g} (Điều 26)`;
          }
        } else if (m.totalYear >= 70) {
          m.finalRank = 'HTT';
          if (m.blockedByDeptRank) {
            m.noteStatus = 'Tổ không đạt HTXS nên Tổ trưởng hạ xuống HTT (Điều 13.2)';
          } else if (m.totalYear >= 90) {
            if (m.scoreA < 27 || m.hasLowCritA) m.noteStatus = 'Tiêu chí chung A chưa đạt mức Tốt ≥27đ (Điều 25.1a)';
            else if (m.exceededRatio < 0.3) m.noteStatus = 'Tỷ lệ sản phẩm vượt mức < 30% (Điều 25.1c)';
            else m.noteStatus = 'Chưa đáp ứng đủ điều kiện bổ sung Điều 25.1';
          } else {
            m.noteStatus = 'Điểm năm từ 70,00 đến dưới 90,00đ (Điều 25.2)';
          }
        } else if (m.totalYear >= 50) {
          m.finalRank = 'HT';
          m.noteStatus = 'Điểm năm từ 50,00 đến dưới 70,00đ (Điều 25.3)';
        } else {
          m.finalRank = 'KHT';
          m.noteStatus = 'Điểm năm dưới 50,00đ (Điều 25.4)';
        }
      });

      groupCaps[g] = {
        total: members.length,
        validN,
        cap20,
        cap25,
        capActive,
        eligibleCount: eligible.length,
        awarded: winners.size,
      };
    });

    // Nhóm HĐLĐ (tổng hợp riêng theo Điều 2.3)
    staff83
      .filter((m) => m.group === 'HĐ')
      .forEach((m) => {
        m.finalRank = m.selfRank;
        m.noteStatus = 'HĐLĐ tổng hợp riêng theo Điều 2.3';
      });

    const summaryCounts = {
      total: staff83.length,
      HTXS: staff83.filter((m) => m.finalRank === 'HTXS').length,
      HTT: staff83.filter((m) => m.finalRank === 'HTT').length,
      HT: staff83.filter((m) => m.finalRank === 'HT').length,
      KHT: staff83.filter((m) => m.finalRank === 'KHT').length,
    };

    return { list: staff83, groupCaps, summaryCounts };
  }, [computeSingleStaffAnnual, quotaMode]);

  const activeStaffAnnual = useMemo(() => {
    if (!activeStaff) return null;
    const found = computedAnnual.list.find((x) => x.id === activeStaff.id);
    return found || computeSingleStaffAnnual(activeStaff);
  }, [activeStaff, computedAnnual.list, computeSingleStaffAnnual]);

  const filteredAnnualList = useMemo(() => {
    return computedAnnual.list.filter((item) => {
      if (filterGroup !== 'ALL' && item.group !== filterGroup) return false;
      if (filterDept !== 'ALL' && item.dept !== filterDept) return false;
      if (searchQuery.trim() && !item.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    });
  }, [computedAnnual.list, filterGroup, filterDept, searchQuery]);

  // Dữ liệu Biên bản họp tổ (Biểu mẫu 05)
  const activeMeeting = meetings[meetingDept] || createInitialMeetings()[meetingDept];
  const meetingMembers = useMemo(
    () => computedAnnual.list.filter((r) => r.dept === meetingDept),
    [computedAnnual.list, meetingDept]
  );

  const getMeetingRow = (m) => {
    const savedRow = activeMeeting.memberRows?.[m.id] || {};
    return {
      comment:
        savedRow.comment !== undefined
          ? savedRow.comment
          : `Chấp hành tốt quy chế chuyên môn, hoàn thành nhiệm vụ được giao (${m.totalYear.toFixed(2)}đ).`,
      proposedRank: savedRow.proposedRank || m.finalRank,
      votes: savedRow.votes !== undefined ? savedRow.votes : activeMeeting.presentCount,
    };
  };

  const updateMeeting = (patch) => {
    setMeetings((prev) => {
      const updated = { ...activeMeeting, ...patch };
      pushRecordToCloud(`meeting_${meetingDept}`, updated);
      return { ...prev, [meetingDept]: updated };
    });
  };

  const updateMeetingMember = (memberId, patch) => {
    const curMember = meetingMembers.find((x) => x.id === memberId);
    const baseRow = curMember ? getMeetingRow(curMember) : { comment: '', proposedRank: 'HTT', votes: activeMeeting.presentCount };
    const nextMemberRows = {
      ...(activeMeeting.memberRows || {}),
      [memberId]: { ...baseRow, ...patch },
    };
    updateMeeting({ memberRows: nextMemberRows });
  };

  const updateSelfCriteriaA = (staffId, critId, val) => {
    if (currentUser?.id !== staffId) return;
    setEvaluations((prev) => {
      const updatedStaffEval = {
        ...prev[staffId],
        selfCriteriaA: { ...(prev[staffId].selfCriteriaA || prev[staffId].criteriaA), [critId]: val },
      };
      pushRecordToCloud(`staff_${staffId}`, { eval: updatedStaffEval, bm01: bm01Notes[staffId] || {} });
      return { ...prev, [staffId]: updatedStaffEval };
    });
  };

  const updateCriteriaA = (staffId, critId, val) => {
    const target = STAFF_DATA.find((x) => x.id === staffId);
    const allowed =
      viewRole === 'Hiệu trưởng' ||
      (viewRole === 'Tổ trưởng' && target?.dept === currentUser?.dept && target?.id !== currentUser?.id);
    if (!allowed) return;
    setEvaluations((prev) => {
      const updatedStaffEval = {
        ...prev[staffId],
        criteriaA: { ...prev[staffId].criteriaA, [critId]: val },
      };
      pushRecordToCloud(`staff_${staffId}`, { eval: updatedStaffEval, bm01: bm01Notes[staffId] || {} });
      return { ...prev, [staffId]: updatedStaffEval };
    });
  };

  const updateOverrideQ = (staffId, q, val) => {
    const target = STAFF_DATA.find((x) => x.id === staffId);
    const allowed =
      viewRole === 'Hiệu trưởng' ||
      (viewRole === 'Tổ trưởng' && target?.dept === currentUser?.dept && target?.id !== currentUser?.id);
    if (!allowed) return;
    const num = Math.min(70, Math.max(0, Number(val)));
    setEvaluations((prev) => {
      const updatedStaffEval = {
        ...prev[staffId],
        overrideQ: { ...prev[staffId].overrideQ, [q]: num },
      };
      pushRecordToCloud(`staff_${staffId}`, { eval: updatedStaffEval, bm01: bm01Notes[staffId] || {} });
      return { ...prev, [staffId]: updatedStaffEval };
    });
  };

  const updateDeptEv = (patch) => {
    setDeptEvals((prev) => {
      const updated = { ...activeDeptEv, ...patch };
      pushRecordToCloud(`dept_${selectedDeptName}`, updated);
      return { ...prev, [selectedDeptName]: updated };
    });
  };

  const updateDeptTask = (code, patch) => {
    const nextTasks = (activeDeptEv.tasksB1 || []).map((t) => (t.code === code ? { ...t, ...patch } : t));
    updateDeptEv({ tasksB1: nextTasks });
  };

  const addDeptEvidence = () => {
    const deptMeta = DEPARTMENTS.find((d) => d.name === selectedDeptName);
    const nextId = (activeDeptEv.evidences?.length || 0) + 1;
    const newItem = {
      id: Date.now(),
      code: `${deptMeta?.code || 'TO'}-MC-0${nextId}`,
      name: 'Minh chứng bổ sung của Tổ',
      date: '31/05/2027',
      location: 'Google Drive Tổ',
      criteria: 'B1.1',
      note: '',
    };
    updateDeptEv({ evidences: [...(activeDeptEv.evidences || []), newItem] });
  };

  const removeDeptEvidence = (evId) => {
    updateDeptEv({ evidences: (activeDeptEv.evidences || []).filter((x) => x.id !== evId) });
  };

  // Trung tâm xuất 13 biểu mẫu + Bảng Danh mục Công việc ra Word (.doc), Excel (.xls) & CSV (.csv)
  const handleExportForm = (formCode, format) => {
    const isDoc = format === 'doc';
    const isXls = format === 'xls';
    const stamp = '2026_2027';

    if (formCode === 'CATALOG') {
      exportJobCatalogWord();
      showToast('Đã tải tệp Word "Bảng Danh mục Công việc theo Vị trí việc làm (.doc)"!');
      return;
    }

    if (formCode === 'BM02' && activeStaff) {
      const headers = ['TT', 'Trục', 'Mã SP-CV', 'Tên sản phẩm, công việc', 'Minh chứng yêu cầu / Đã nộp', 'Điểm giao'];
      const rows = activeTasks.map((t, i) => [
        i + 1,
        t.axis,
        t.code,
        t.name,
        (t.evidenceFiles || []).map((f) => f.name).join('; ') || 'Hồ sơ, dữ liệu điện tử theo quy định',
        Number(t.assigned).toFixed(2),
      ]);
      rows.push(['', '', '', 'TỔNG ĐIỂM GIAO CỦA QUÝ', '', qTotals.assigned.toFixed(2)]);
      if (format === 'csv') {
        exportToCSV(`BM02_Quy${qNum}_${activeStaff.name}_${stamp}.csv`, [headers, ...rows]);
      } else {
        const infoP = isDoc
          ? `<p><b>Họ và tên:</b> ${activeStaff.name} &nbsp;&nbsp;&nbsp; <b>Vị trí việc làm (mã, bậc):</b> ${activeStaff.vtvl} (${activeStaffEval?.rankLevel || activeStaff.rankLevel}) &nbsp;&nbsp;&nbsp; <b>Tổ:</b> ${activeStaff.dept}</p>`
          : '';
        const tableHtml = `${infoP}<table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows
          .map((r) => `<tr>${r.map((c, idx) => `<td class="${idx === 0 || idx === 1 || idx === 5 ? 'text-center' : ''}">${c}</td>`).join('')}</tr>`)
          .join('')}</tbody></table>`;
        if (isDoc) {
          exportToWord(
            `BM02_Quy${qNum}_${activeStaff.name}_${stamp}.doc`,
            `PHIẾU GIAO NHIỆM VỤ QUÝ ${qNum} CHO VIÊN CHỨC (BIỂU MẪU 02)`,
            `Năm học 2026 - 2027 • Họ và tên: ${activeStaff.name} • ${activeStaff.dept}`,
            tableHtml,
            'VIÊN CHỨC NHẬN NHIỆM VỤ',
            'HIỆU TRƯỞNG PHÊ DUYỆT',
            true
          );
        } else {
          exportToExcel(
            `BM02_Quy${qNum}_${activeStaff.name}_${stamp}.xls`,
            `PHIẾU GIAO NHIỆM VỤ QUÝ ${qNum} CHO VIÊN CHỨC (BIỂU MẪU 02)`,
            `Họ và tên: ${activeStaff.name} | Chức danh: ${activeStaff.vtvl} | Đơn vị: ${activeStaff.dept}`,
            tableHtml,
            'VIÊN CHỨC NHẬN NHIỆM VỤ',
            'HIỆU TRƯỞNG PHÊ DUYỆT'
          );
        }
      }
      showToast(`Đã xuất Biểu mẫu 02 (${activeStaff.name}) định dạng .${format.toUpperCase()}!`);
      return;
    }

    if (formCode === 'BM03' && activeStaff) {
      const headers = ['TT', 'Trục', 'Mã', 'Sản phẩm, công việc', 'Tệp minh chứng đã nộp', 'Giao', 'Tự SL%', 'Tự CL%', 'Tự TĐ%', 'Tự đạt', 'TĐ SL%', 'TĐ CL%', 'TĐ TĐ%', 'KPI%', 'Điểm đạt', 'Ghi chú'];
      const rows = activeTasks.map((t, i) => {
        const validEv = (t.evidenceFiles || []).length > 0;
        const sK = calcKPI(t.selfSL, t.selfCL, t.selfTD, validEv);
        const eK = calcKPI(t.evalSL, t.evalCL, t.evalTD, validEv);
        return [
          i + 1,
          t.axis,
          t.code,
          t.name,
          (t.evidenceFiles || []).map((f) => `${f.name} (${f.uploadedAt})`).join('; ') || 'Chưa có tệp MC',
          Number(t.assigned).toFixed(2),
          t.selfSL,
          t.selfCL,
          t.selfTD,
          calcTaskPts(t.assigned, sK).toFixed(2),
          t.evalSL,
          t.evalCL,
          t.evalTD,
          eK.toFixed(1),
          calcTaskPts(t.assigned, eK).toFixed(2),
          t.note || '',
        ];
      });
      rows.push(['', '', '', `CỘNG ĐIỂM B QUÝ ${qNum} (${rankText(qTotals.level)})`, '', qTotals.assigned.toFixed(2), '', '', '', qTotals.selfPts.toFixed(2), '', '', '', '', qTotals.evalPts.toFixed(2), '']);
      if (format === 'csv') {
        exportToCSV(`BM03_Quy${qNum}_${activeStaff.name}_${stamp}.csv`, [headers, ...rows]);
      } else {
        const infoP = isDoc
          ? `<p><b>Họ và tên:</b> ${activeStaff.name} &nbsp;&nbsp;&nbsp; <b>Vị trí việc làm:</b> ${activeStaff.vtvl} &nbsp;&nbsp;&nbsp; <b>Tổ:</b> ${activeStaff.dept}</p>`
          : '';
        const tableHtml = `${infoP}<table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows
          .map((r) => `<tr>${r.map((c, idx) => `<td class="${![3, 4, 15].includes(idx) ? 'text-center' : ''}">${c}</td>`).join('')}</tr>`)
          .join('')}</tbody></table>`;
        if (isDoc) {
          exportToWord(
            `BM03_Quy${qNum}_${activeStaff.name}_${stamp}.doc`,
            `BẢNG THEO DÕI VÀ TÍNH ĐIỂM QUÝ ${qNum} CỦA VIÊN CHỨC (BIỂU MẪU 03)`,
            `Năm học 2026 - 2027 • Họ và tên: ${activeStaff.name} • ${activeStaff.dept}`,
            tableHtml,
            'VIÊN CHỨC TỰ CHẤM',
            'NGƯỜI ĐÁNH GIÁ / TỔ TRƯỞNG',
            true
          );
        } else {
          exportToExcel(
            `BM03_Quy${qNum}_${activeStaff.name}_${stamp}.xls`,
            `BẢNG THEO DÕI VÀ TÍNH ĐIỂM QUÝ ${qNum} CỦA VIÊN CHỨC (BIỂU MẪU 03)`,
            `Họ và tên: ${activeStaff.name} | Vị trí: ${activeStaff.vtvl} | Tổ: ${activeStaff.dept}`,
            tableHtml
          );
        }
      }
      showToast(`Đã xuất Biểu mẫu 03 (${activeStaff.name}) định dạng .${format.toUpperCase()}!`);
      return;
    }

    if (formCode === 'BM07' && activeStaff && activeStaffAnnual) {
      const headers = ['Mã', 'Nội dung Tiêu chí chung', 'Điểm tối đa', 'Tự chấm', 'Thẩm định', 'Điểm đạt'];
      const rows = CRITERIA_A_SCHEMA.map((c) => {
        const sVal = evaluations[activeStaff.id]?.selfCriteriaA?.[c.id] ?? evaluations[activeStaff.id]?.criteriaA?.[c.id];
        const val = evaluations[activeStaff.id]?.criteriaA?.[c.id];
        const pts = c.isInnovation ? Number(val ?? 0) : round2(c.max * (val === 'TOT' ? 1 : val === 'KHA' ? 0.75 : val === 'DAT' ? 0.5 : 0));
        return [c.code, c.label, Number(c.max).toFixed(2), c.isInnovation ? `${sVal}đ` : sVal, c.isInnovation ? `${val}đ` : val, pts.toFixed(2)];
      });
      rows.push(['', 'CỘNG TIÊU CHÍ CHUNG (A)', '30.00', activeStaffAnnual.selfScoreA.toFixed(2), '', activeStaffAnnual.scoreA.toFixed(2)]);
      if (format === 'csv') {
        exportToCSV(`BM07_${activeStaff.name}_${stamp}.csv`, [headers, ...rows]);
      } else {
        const infoP = isDoc ? `<p><b>Họ và tên:</b> ${activeStaff.name} &nbsp;&nbsp;&nbsp; <b>Đơn vị:</b> ${activeStaff.dept}</p>` : '';
        const tableHtml = `${infoP}<table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows
          .map((r) => `<tr>${r.map((c, idx) => `<td class="${idx !== 1 ? 'text-center' : ''}">${c}</td>`).join('')}</tr>`)
          .join('')}</tbody></table>`;
        if (isDoc) {
          exportToWord(
            `BM07_${activeStaff.name}_${stamp}.doc`,
            'BẢNG CHẤM CHI TIẾT TIÊU CHÍ CHUNG CỦA VIÊN CHỨC (BIỂU MẪU 07)',
            `Họ và tên: ${activeStaff.name} • Tổ: ${activeStaff.dept} • Năm học 2026 - 2027`,
            tableHtml,
            'VIÊN CHỨC TỰ CHẤM',
            'TỔ TRƯỞNG / NGƯỜI ĐÁNH GIÁ'
          );
        } else {
          exportToExcel(
            `BM07_${activeStaff.name}_${stamp}.xls`,
            'BẢNG CHẤM CHI TIẾT TIÊU CHÍ CHUNG CỦA VIÊN CHỨC (BIỂU MẪU 07)',
            `Họ và tên: ${activeStaff.name} | Tổ: ${activeStaff.dept} | Năm học 2026 - 2027`,
            tableHtml
          );
        }
      }
      showToast(`Đã xuất Biểu mẫu 07 (${activeStaff.name}) định dạng .${format.toUpperCase()}!`);
      return;
    }

    if (formCode === 'BM01' && activeStaff && activeStaffAnnual) {
      const notes = bm01Notes[activeStaff.id] || {};
      const strengths = notes.strengths || 'Chấp hành nghiêm chủ trương, chính sách, quy chế chuyên môn; hoàn thành 100% kế hoạch giảng dạy và hồ sơ điện tử đúng hạn.';
      const weaknesses = notes.weaknesses || 'Cần tiếp tục tăng cường ứng dụng học liệu số tương tác và chủ động hơn trong viết sáng kiến kinh nghiệm cấp tỉnh.';
      const leaderComment = notes.leaderComment || `Nhất trí với kết quả chấm điểm ${activeStaffAnnual.totalYear.toFixed(2)}/100đ và mức xếp loại ${rankText(activeStaffAnnual.finalRank)}.`;

      if (isDoc) {
        const docBody = `
          <p><b>Họ và tên viên chức:</b> ${activeStaff.name}</p>
          <p><b>Chức vụ, vị trí việc làm (mã, bậc):</b> ${activeStaff.vtvl} (${activeStaffEval?.rankLevel || activeStaff.rankLevel})</p>
          <p><b>Đơn vị công tác:</b> ${activeStaff.dept} – Trường THPT Nam Trực</p>
          <div class="sub-title">I. KẾT QUẢ THEO DÕI, ĐÁNH GIÁ BẰNG ĐIỂM</div>
          <table>
            <thead>
              <tr><th style="width:8%;">TT</th><th>Nội dung đánh giá</th><th style="width:18%;">Điểm tối đa</th><th style="width:20%;">Kết quả đạt</th></tr>
            </thead>
            <tbody>
              <tr><td class="text-center">1</td><td>Kết quả đánh giá theo tiêu chí chung (Biểu mẫu 07)</td><td class="text-center">30,00</td><td class="text-center font-bold">${activeStaffAnnual.scoreA.toFixed(2)}</td></tr>
              <tr><td class="text-center">2</td><td>Kết quả thực hiện nhiệm vụ B năm<br/><i>(Quý I: ${activeStaffAnnual.qScores[1].toFixed(2)}đ; Quý II: ${activeStaffAnnual.qScores[2].toFixed(2)}đ; Quý III: ${activeStaffAnnual.qScores[3].toFixed(2)}đ)</i></td><td class="text-center">70,00</td><td class="text-center font-bold">${activeStaffAnnual.bYear.toFixed(2)}</td></tr>
              <tr><td class="text-center font-bold">3</td><td class="font-bold">Tổng điểm theo dõi, đánh giá của năm (1 + 2)</td><td class="text-center font-bold">100,00</td><td class="text-center font-bold">${activeStaffAnnual.totalYear.toFixed(2)}</td></tr>
            </tbody>
          </table>
          <div class="sub-title">II. TỰ NHẬN XÉT, XẾP LOẠI CỦA VIÊN CHỨC</div>
          <p><b>1. Ưu điểm, kết quả nổi bật:</b> ${strengths}</p>
          <p><b>2. Hạn chế, tồn tại và hướng khắc phục:</b> ${weaknesses}</p>
          <p><b>3. Mức tự xếp loại chất lượng:</b> <b>${rankText(activeStaffAnnual.selfRank)}</b></p>
          <div class="sub-title">III. Ý KIẾN NHẬN XÉT CỦA TỔ TRƯỞNG / NGƯỜI ĐÁNH GIÁ</div>
          <p>${leaderComment}</p>
          <div class="sub-title">IV. QUYẾT ĐỊNH XẾP LOẠI CHẤT LƯỢNG CỦA HIỆU TRƯỞNG</div>
          <p>Mức xếp loại chất lượng năm học 2026 - 2027: <b>${rankText(activeStaffAnnual.finalRank)}</b>.</p>
        `;
        const customSign = `
          <table class="no-border" style="margin-top:20pt;">
            <tr>
              <td style="width:50%; text-align:center; vertical-align:top;">
                <b>VIÊN CHỨC TỰ XẾP LOẠI</b><br/>
                <i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><br/>
                <b>${activeStaff.name}</b>
              </td>
              <td style="width:50%; text-align:center; vertical-align:top;">
                <i>Nam Trực, ngày ..... tháng 6 năm 2027</i><br/>
                <b>HIỆU TRƯỞNG</b><br/>
                <i>(Ký tên, đóng dấu)</i><br/><br/><br/><br/>
                <b>Đào Văn Duẩn</b>
              </td>
            </tr>
          </table>
        `;
        exportToWord(
          `BM01_PhieuXepLoai_${activeStaff.name}_${stamp}.doc`,
          'PHIẾU XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC (BIỂU MẪU 01)',
          'Năm học 2026 - 2027 (Ban hành kèm theo Quy chế Trường THPT Nam Trực)',
          docBody,
          'VIÊN CHỨC TỰ XẾP LOẠI',
          'HIỆU TRƯỞNG',
          false,
          customSign
        );
        showToast(`Đã xuất Biểu mẫu 01 (${activeStaff.name}) định dạng Word .DOC!`);
        return;
      }

      const headers = ['Mục', 'Nội dung đánh giá, xếp loại chất lượng viên chức', 'Kết quả'];
      const rows = [
        ['1', 'Họ và tên viên chức', activeStaff.name],
        ['2', 'Chức vụ, vị trí việc làm (mã, bậc)', `${activeStaff.vtvl} (${activeStaffEval?.rankLevel || activeStaff.rankLevel})`],
        ['3', 'Đơn vị công tác', `${activeStaff.dept} - Trường THPT Nam Trực`],
        ['4', 'Điểm Tiêu chí chung (A / 30đ)', activeStaffAnnual.scoreA.toFixed(2)],
        ['5', 'Điểm B các quý (Quý I / Quý II / Quý III)', `${activeStaffAnnual.qScores[1].toFixed(2)} / ${activeStaffAnnual.qScores[2].toFixed(2)} / ${activeStaffAnnual.qScores[3].toFixed(2)}`],
        ['6', 'Điểm B năm (trung bình cộng 3 quý / 70đ)', activeStaffAnnual.bYear.toFixed(2)],
        ['7', 'Tổng điểm đánh giá của năm (A + B năm / 100đ)', activeStaffAnnual.totalYear.toFixed(2)],
        ['8', 'Ưu điểm, kết quả nổi bật', strengths],
        ['9', 'Hạn chế, tồn tại & hướng khắc phục', weaknesses],
        ['10', 'Mức tự xếp loại chất lượng', rankText(activeStaffAnnual.selfRank)],
        ['11', 'Nhận xét của Tổ trưởng / Hiệu trưởng', leaderComment],
        ['12', 'Hiệu trưởng quyết định xếp loại chất lượng', rankText(activeStaffAnnual.finalRank)],
      ];
      if (format === 'csv') {
        exportToCSV(`BM01_${activeStaff.name}_${stamp}.csv`, [headers, ...rows]);
      } else {
        const tableHtml = `<table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows
          .map((r) => `<tr><td class="text-center">${r[0]}</td><td><b>${r[1]}</b></td><td>${r[2]}</td></tr>`)
          .join('')}</tbody></table>`;
        exportToExcel(
          `BM01_${activeStaff.name}_${stamp}.xls`,
          'PHIẾU XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC (BIỂU MẪU 01)',
          'Năm học 2026 - 2027 (Ban hành kèm theo Quy chế Trường THPT Nam Trực)',
          tableHtml,
          'VIÊN CHỨC TỰ XẾP LOẠI',
          'HIỆU TRƯỞNG QUYẾT ĐỊNH'
        );
      }
      showToast(`Đã xuất Biểu mẫu 01 (${activeStaff.name}) định dạng .${format.toUpperCase()}!`);
      return;
    }

    if (formCode === 'BM04' || formCode === 'BM04_ALL') {
      const targetList = formCode === 'BM04_ALL' ? computedAnnual.list : computedAnnual.list.filter((r) => r.dept === bm04Dept);
      const headers = ['TT', 'Họ và tên', 'Tổ', 'Vị trí việc làm (mã)', 'Nhóm', 'B Quý I', 'B Quý II', 'B 06 tháng', 'B Quý III', 'B năm', 'A / 30', 'Điểm năm', 'Mức quý (I/II/III)'];
      const rows = targetList.map((r, i) => [
        i + 1,
        r.name,
        r.dept,
        r.vtvl,
        r.group,
        r.qScores[1].toFixed(2),
        r.qScores[2].toFixed(2),
        r.b6m.toFixed(2),
        r.qScores[3].toFixed(2),
        r.bYear.toFixed(2),
        r.scoreA.toFixed(2),
        r.totalYear.toFixed(2),
        `${r.qLevels[1]}/${r.qLevels[2]}/${r.qLevels[3]}`,
      ]);
      const label = formCode === 'BM04_ALL' ? 'ToanTruong' : bm04Dept;
      if (format === 'csv') {
        exportToCSV(`BM04_${label}_${stamp}.csv`, [headers, ...rows]);
      } else {
        const tableHtml = `<table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows
          .map((r) => `<tr>${r.map((c, idx) => `<td class="${idx !== 1 && idx !== 2 && idx !== 3 ? 'text-center' : ''}">${c}</td>`).join('')}</tr>`)
          .join('')}</tbody></table>`;
        if (isDoc) {
          exportToWord(
            `BM04_${label}_${stamp}.doc`,
            'BẢNG THEO DÕI ĐIỂM CÁC KỲ VÀ TỔNG HỢP ĐIỂM NĂM (BIỂU MẪU 04)',
            `Đơn vị: ${formCode === 'BM04_ALL' ? 'Toàn Trường THPT Nam Trực (83 nhân sự)' : bm04Dept} – Năm học 2026 - 2027`,
            tableHtml,
            'TỔ TRƯỞNG',
            'HIỆU TRƯỞNG PHÊ DUYỆT',
            true
          );
        } else {
          exportToExcel(
            `BM04_${label}_${stamp}.xls`,
            'BẢNG THEO DÕI ĐIỂM CÁC KỲ VÀ TỔNG HỢP ĐIỂM NĂM (BIỂU MẪU 04)',
            `Đơn vị: ${formCode === 'BM04_ALL' ? 'Toàn Trường THPT Nam Trực (83 nhân sự)' : bm04Dept} – Năm học 2026 - 2027`,
            tableHtml
          );
        }
      }
      showToast(`Đã xuất Biểu mẫu 04 (${label}) định dạng .${format.toUpperCase()}!`);
      return;
    }

    if (formCode === 'BM05') {
      const headers = ['TT', 'Họ và tên', 'Điểm năm', 'Tự xếp loại', 'Ý kiến nhận xét chủ yếu', 'Mức đề xuất', 'Biểu quyết'];
      const rows = meetingMembers.map((m, i) => {
        const r = getMeetingRow(m);
        return [i + 1, m.name, m.totalYear.toFixed(2), rankText(m.selfRank), r.comment, rankText(r.proposedRank), `${r.votes}/${activeMeeting.presentCount}`];
      });
      if (format === 'csv') {
        exportToCSV(`BM05_BienBan_${meetingDept}_${stamp}.csv`, [headers, ...rows]);
      } else {
        const headerInfo = `
          <p><b>1. Thời gian, địa điểm:</b> Bắt đầu lúc ${activeMeeting.timeStart}, ngày ${activeMeeting.date} tại ${activeMeeting.location}.</p>
          <p><b>2. Thành phần tham dự:</b> Chủ trì: <b>${activeMeeting.chairName}</b> (${activeMeeting.chairRole}); Thư ký: <b>${activeMeeting.secretaryName}</b>. Số thành viên có mặt: <b>${activeMeeting.presentCount}/${meetingMembers.length}</b> (${meetingAttendancePct.toFixed(1)}%). Vắng mặt: ${activeMeeting.absentReason}.</p>
          <p><b>3. Kết quả nhận xét, đánh giá và biểu quyết đề xuất xếp loại chất lượng năm học 2026 - 2027:</b></p>
        `;
        const footerInfo = isDoc
          ? `<p style="margin-top:8pt;"><b>4. Ý kiến khác (nếu có):</b> ${activeMeeting.otherOpinions}</p>
             <p>Cuộc họp kết thúc lúc ${activeMeeting.timeEnd} cùng ngày. Biên bản được thông qua trước cuộc họp, các thành viên dự họp nhất trí ${activeMeeting.agreedCount}/${activeMeeting.presentCount}.</p>`
          : '';
        const tableHtml = `${headerInfo}<table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows
          .map((r) => `<tr>${r.map((c, idx) => `<td class="${idx === 0 || idx === 2 || idx === 6 ? 'text-center' : ''}">${c}</td>`).join('')}</tr>`)
          .join('')}</tbody></table>${footerInfo}`;

        if (isDoc) {
          const customSign = `
            <table class="no-border" style="margin-top:18pt;">
              <tr>
                <td style="width:50%; text-align:center; vertical-align:top;">
                  <b>THƯ KÝ GHI BIÊN BẢN</b><br/>
                  <i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><br/>
                  <b>${activeMeeting.secretaryName}</b>
                </td>
                <td style="width:50%; text-align:center; vertical-align:top;">
                  <b>CHỦ TRÌ CUỘC HỌP</b><br/>
                  <i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><br/>
                  <b>${activeMeeting.chairName}</b>
                </td>
              </tr>
            </table>
          `;
          exportToWord(
            `BM05_BienBan_${meetingDept}_${stamp}.doc`,
            'BIÊN BẢN HỌP NHẬN XÉT, ĐÁNH GIÁ VIÊN CHỨC (BIỂU MẪU 05)',
            `${meetingDept} – Trường THPT Nam Trực (Năm học 2026 - 2027)`,
            tableHtml,
            'THƯ KÝ GHI BIÊN BẢN',
            'CHỦ TRÌ CUỘC HỌP',
            false,
            customSign
          );
        } else {
          exportToExcel(
            `BM05_BienBan_${meetingDept}_${stamp}.xls`,
            'BIÊN BẢN HỌP NHẬN XÉT, ĐÁNH GIÁ VIÊN CHỨC (BIỂU MẪU 05)',
            `${meetingDept} – Trường THPT Nam Trực (Năm học 2026 - 2027)`,
            tableHtml,
            'THƯ KÝ GHI BIÊN BẢN',
            'CHỦ TRÌ CUỘC HỌP'
          );
        }
      }
      showToast(`Đã xuất Biểu mẫu 05 (${meetingDept}) định dạng .${format.toUpperCase()}!`);
      return;
    }

    if (formCode === 'BM06') {
      const headers = ['TT', 'Họ và tên', 'Chức vụ / VTVL', 'Tổ', 'Nhóm', 'B Năm', 'A / 30', 'Điểm năm', 'Vượt mức %', 'Hiệu trưởng quyết định', 'Ghi chú'];
      const rows = computedAnnual.list.map((r, i) => [
        i + 1,
        r.name,
        r.vtvl,
        r.dept,
        r.group,
        r.bYear.toFixed(2),
        r.scoreA.toFixed(2),
        r.totalYear.toFixed(2),
        `${Math.round(r.exceededRatio * 100)}%`,
        rankText(r.finalRank),
        r.noteStatus,
      ]);
      const sCounts = computedAnnual.summaryCounts;
      const summaryLine = `Tổng hợp chung (${sCounts.total} nhân sự): Hoàn thành xuất sắc ${sCounts.HTXS} người (${((sCounts.HTXS / sCounts.total) * 100).toFixed(2)}%); Hoàn thành tốt ${sCounts.HTT} người (${((sCounts.HTT / sCounts.total) * 100).toFixed(2)}%); Hoàn thành ${sCounts.HT} người (${((sCounts.HT / sCounts.total) * 100).toFixed(2)}%); Không hoàn thành ${sCounts.KHT} người (${((sCounts.KHT / sCounts.total) * 100).toFixed(2)}%); Không xếp loại 0 người.`;
      rows.push([
        '',
        'TỔNG HỢP CHUNG (83 NHÂN SỰ)',
        `HTXS: ${sCounts.HTXS} (${((sCounts.HTXS / sCounts.total) * 100).toFixed(2)}%)`,
        `HTT: ${sCounts.HTT} (${((sCounts.HTT / sCounts.total) * 100).toFixed(2)}%)`,
        `HT: ${sCounts.HT}`,
        `KHT: ${sCounts.KHT}`,
        '',
        '',
        '',
        `Trần ${quotaMode}%`,
        '',
      ]);
      if (format === 'csv') {
        exportToCSV(`BM06_TongHopToanTruong_Tran${quotaMode}_${stamp}.csv`, [headers, ...rows]);
      } else {
        const tableHtml = `<table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows
          .map((r) => `<tr>${r.map((c, idx) => `<td class="${[0, 4, 5, 6, 7, 8].includes(idx) ? 'text-center' : ''}">${c}</td>`).join('')}</tr>`)
          .join('')}</tbody></table><p style="margin-top:8pt;"><b>${summaryLine}</b></p>`;
        if (isDoc) {
          exportToWord(
            `BM06_TongHopToanTruong_Tran${quotaMode}_${stamp}.doc`,
            'BẢNG TỔNG HỢP KẾT QUẢ XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC (BIỂU MẪU 06)',
            `Trường THPT Nam Trực – Năm học 2026 - 2027 (Áp dụng tỷ lệ khống chế HTXSNV: ${quotaMode}%)`,
            tableHtml,
            'NGƯỜI TỔNG HỢP',
            'HIỆU TRƯỞNG',
            true
          );
        } else {
          exportToExcel(
            `BM06_TongHopToanTruong_Tran${quotaMode}_${stamp}.xls`,
            'BẢNG TỔNG HỢP KẾT QUẢ XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC (BIỂU MẪU 06)',
            `Trường THPT Nam Trực – Năm học 2026 - 2027 (Áp dụng tỷ lệ khống chế HTXSNV: ${quotaMode}%)`,
            tableHtml
          );
        }
      }
      showToast(`Đã xuất Biểu mẫu 06 Toàn trường (trần ${quotaMode}%) định dạng .${format.toUpperCase()}!`);
      return;
    }

    if (formCode === 'TC01' || formCode === 'TC03') {
      const headers = ['TT', 'Mã', 'Nhiệm vụ của Tổ', 'Sản phẩm, kết quả', 'Điểm giao', 'Điểm đạt', 'Đúng hạn', 'Vượt mức', 'Mã minh chứng'];
      const rows = (activeDeptEv.tasksB1 || []).map((t, i) => [
        i + 1,
        t.code,
        t.label,
        t.product,
        activeDeptEv.useCol25 ? t.pts25 : t.pts30,
        activeDeptEv.useCol25 ? t.achieved25 : t.achieved30,
        t.onTime ? 'Đúng hạn' : 'Chậm',
        t.exceeded ? 'Vượt mức' : '',
        t.evidenceCode,
      ]);
      if (format === 'csv') {
        exportToCSV(`${formCode}_${selectedDeptName}_${stamp}.csv`, [headers, ...rows]);
      } else {
        const tableHtml = `<table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows
          .map((r) => `<tr>${r.map((c, idx) => `<td class="${idx !== 2 && idx !== 3 ? 'text-center' : ''}">${c}</td>`).join('')}</tr>`)
          .join('')}</tbody></table>`;
        const title = formCode === 'TC01' ? 'DANH MỤC NHIỆM VỤ, SẢN PHẨM GIAO CHO TỔ (MẪU TC-01)' : 'SỔ THEO DÕI KẾT QUẢ THỰC HIỆN NHIỆM VỤ CỦA TỔ (MẪU TC-03)';
        if (isDoc) {
          exportToWord(`${formCode}_${selectedDeptName}_${stamp}.doc`, title, `${selectedDeptName} – Trường THPT Nam Trực (Năm học 2026 - 2027)`, tableHtml, 'TỔ TRƯỞNG', 'HIỆU TRƯỞNG', true);
        } else {
          exportToExcel(`${formCode}_${selectedDeptName}_${stamp}.xls`, title, `${selectedDeptName} – Trường THPT Nam Trực (Năm học 2026 - 2027)`, tableHtml);
        }
      }
      showToast(`Đã xuất Mẫu ${formCode} (${selectedDeptName}) định dạng .${format.toUpperCase()}!`);
      return;
    }

    if (formCode === 'TC02') {
      const headers = ['Mục', 'Nội dung tự đánh giá của Tổ', 'Chi tiết'];
      const rows = [
        ['1', 'Tên Tổ đánh giá', selectedDeptName],
        ['2', 'Điểm Tiêu chí chung (A / 30đ)', activeDeptRes.sumA.toFixed(2)],
        ['3', 'Điểm Kết quả nhiệm vụ (B / 70đ)', activeDeptRes.sumB.toFixed(2)],
        ['4', 'Tổng điểm (A + B / 100đ)', activeDeptRes.total.toFixed(2)],
        ['5', 'Ưu điểm nổi bật của Tổ', activeDeptEv.tc02Advantages],
        ['6', 'Hạn chế, nguyên nhân & biện pháp khắc phục', activeDeptEv.tc02Limitations],
        ['7', 'Ý kiến thẩm định của Phó Hiệu trưởng phụ trách', activeDeptEv.tc02PhtComment],
        ['8', 'Mức xếp loại đề xuất / công nhận', rankText(activeDeptRes.rank)],
      ];
      if (format === 'csv') {
        exportToCSV(`TC02_${selectedDeptName}_${stamp}.csv`, [headers, ...rows]);
      } else {
        const tableHtml = `<table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows
          .map((r) => `<tr><td class="text-center">${r[0]}</td><td><b>${r[1]}</b></td><td>${r[2]}</td></tr>`)
          .join('')}</tbody></table>`;
        if (isDoc) {
          exportToWord(
            `TC02_${selectedDeptName}_${stamp}.doc`,
            'BẢN TỰ ĐÁNH GIÁ, ĐỀ XUẤT MỨC XẾP LOẠI CHẤT LƯỢNG CỦA TỔ (MẪU TC-02)',
            `${selectedDeptName} – Trường THPT Nam Trực (Năm học 2026 - 2027)`,
            tableHtml,
            'TỔ TRƯỞNG',
            'PHÓ HIỆU TRƯỞNG PHỤ TRÁCH'
          );
        } else {
          exportToExcel(
            `TC02_${selectedDeptName}_${stamp}.xls`,
            'BẢN TỰ ĐÁNH GIÁ, ĐỀ XUẤT MỨC XẾP LOẠI CHẤT LƯỢNG CỦA TỔ (MẪU TC-02)',
            `${selectedDeptName} – Trường THPT Nam Trực (Năm học 2026 - 2027)`,
            tableHtml,
            'TỔ TRƯỞNG',
            'PHÓ HIỆU TRƯỞNG PHỤ TRÁCH'
          );
        }
      }
      showToast(`Đã xuất Mẫu TC-02 (${selectedDeptName}) định dạng .${format.toUpperCase()}!`);
      return;
    }

    if (formCode === 'TC04') {
      const headers = ['TT', 'Mã minh chứng', 'Tên minh chứng', 'Thời điểm', 'Nơi lưu', 'Tiêu chí áp dụng', 'Ghi chú'];
      const rows = (activeDeptEv.evidences || []).map((evItem, i) => [
        i + 1,
        evItem.code,
        evItem.name,
        evItem.date,
        evItem.location,
        evItem.criteria,
        evItem.note || '',
      ]);
      if (format === 'csv') {
        exportToCSV(`TC04_${selectedDeptName}_${stamp}.csv`, [headers, ...rows]);
      } else {
        const tableHtml = `<table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows
          .map((r) => `<tr>${r.map((c, idx) => `<td class="${idx === 0 || idx === 1 || idx === 3 ? 'text-center' : ''}">${c}</td>`).join('')}</tr>`)
          .join('')}</tbody></table>`;
        if (isDoc) {
          exportToWord(`TC04_${selectedDeptName}_${stamp}.doc`, 'DANH MỤC MINH CHỨNG ĐÁNH GIÁ, XẾP LOẠI TỔ (MẪU TC-04)', `${selectedDeptName} – Trường THPT Nam Trực (Năm học 2026 - 2027)`, tableHtml, 'TỔ TRƯỞNG', 'PHÓ HIỆU TRƯỞNG KIỂM TRA', true);
        } else {
          exportToExcel(`TC04_${selectedDeptName}_${stamp}.xls`, 'DANH MỤC MINH CHỨNG ĐÁNH GIÁ, XẾP LOẠI TỔ (MẪU TC-04)', `${selectedDeptName} – Trường THPT Nam Trực (Năm học 2026 - 2027)`, tableHtml, 'TỔ TRƯỞNG', 'PHÓ HIỆU TRƯỞNG KIỂM TRA');
        }
      }
      showToast(`Đã xuất Mẫu TC-04 (${selectedDeptName}) định dạng .${format.toUpperCase()}!`);
      return;
    }

    if (formCode === 'TC05') {
      const headers = ['TT', 'Tên Tổ', 'A / 30', 'B / 70', 'Tổng / 100', 'Đúng hạn', 'Vượt mức %', 'Hiệu trưởng công nhận', 'Ghi chú'];
      const rows = DEPARTMENTS.map((d, i) => {
        const r = computedDepts[d.name];
        return [
          i + 1,
          d.name,
          r.sumA.toFixed(2),
          r.sumB.toFixed(2),
          r.total.toFixed(2),
          `${r.onTimeCount}/${r.totalTasks}`,
          `${Math.round(r.exceededRatio * 100)}%`,
          rankText(r.rank),
          r.note,
        ];
      });
      if (format === 'csv') {
        exportToCSV(`TC05_TongHop7To_${stamp}.csv`, [headers, ...rows]);
      } else {
        const tableHtml = `<table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows
          .map((r) => `<tr>${r.map((c, idx) => `<td class="${idx !== 1 && idx !== 7 && idx !== 8 ? 'text-center' : ''}">${c}</td>`).join('')}</tr>`)
          .join('')}</tbody></table>`;
        if (isDoc) {
          exportToWord(`TC05_TongHop7To_${stamp}.doc`, 'BẢNG TỔNG HỢP KẾT QUẢ ĐÁNH GIÁ, CÔNG NHẬN XẾP LOẠI CÁC TỔ (MẪU TC-05)', 'Trường THPT Nam Trực – Năm học 2026 - 2027 (Tối đa 01 tổ đạt HTXSNV theo Điều 11)', tableHtml, 'NGƯỜI TỔNG HỢP', 'HIỆU TRƯỞNG', true);
        } else {
          exportToExcel(`TC05_TongHop7To_${stamp}.xls`, 'BẢNG TỔNG HỢP KẾT QUẢ ĐÁNH GIÁ, CÔNG NHẬN XẾP LOẠI CÁC TỔ (MẪU TC-05)', 'Trường THPT Nam Trực – Năm học 2026 - 2027 (Tối đa 01 tổ đạt HTXSNV theo Điều 11)', tableHtml);
        }
      }
      showToast(`Đã xuất Mẫu TC-05 Toàn trường định dạng .${format.toUpperCase()}!`);
      return;
    }

    if (formCode === 'TC06') {
      const headers = ['Mã', 'Nội dung tiêu chí của Tổ', 'Điểm tối đa', 'Điểm đạt'];
      const rows = DEPT_CRITERIA_A.map((c) => [c.id, c.label, '2.00', ((Number(activeDeptEv.scoresA?.[c.id] ?? 0) / 4) * 2).toFixed(2)]);
      rows.push(['A', 'CỘNG TIÊU CHÍ CHUNG (A)', '30.00', activeDeptRes.sumA.toFixed(2)]);
      rows.push(['B1', 'Kết quả thực hiện nhiệm vụ được giao (B1.1 + B1.2)', '30.00', activeDeptRes.sumB1.toFixed(2)]);
      rows.push(['B2.1', 'Đáp ứng yêu cầu chất lượng', '12.00', Number(activeDeptEv.b2_1 || 0).toFixed(2)]);
      rows.push(['B2.2', `Phản hồi hài lòng (${activeDeptEv.satisfactionPct}%)`, '4.00', activeDeptRes.b2_2.toFixed(2)]);
      rows.push(['B2.3', 'Cải thiện chất lượng', '4.00', Number(activeDeptEv.b2_3 || 0).toFixed(2)]);
      rows.push(['B3.1', 'Sử dụng học liệu, thiết bị', '5.00', Number(activeDeptEv.b3_1 || 0).toFixed(2)]);
      rows.push(['B3.2', 'Phối hợp, vận dụng BDTX', '5.00', Number(activeDeptEv.b3_2 || 0).toFixed(2)]);
      rows.push(['B4.1', 'Điều chỉnh, cải tiến cách làm', '3.00', Number(activeDeptEv.b4_1 || 0).toFixed(2)]);
      rows.push(['B4.2', 'Ứng dụng công nghệ, dữ liệu', '3.00', Number(activeDeptEv.b4_2 || 0).toFixed(2)]);
      rows.push(['B4.3', 'Giải pháp, sáng kiến hiệu quả', '4.00', Number(activeDeptEv.b4_3 || 0).toFixed(2)]);
      rows.push(['B', 'CỘNG TIÊU CHÍ KẾT QUẢ NHIỆM VỤ (B)', '70.00', activeDeptRes.sumB.toFixed(2)]);
      rows.push(['TỔNG', `TỔNG ĐIỂM ĐÁNH GIÁ TỔ (${rankText(activeDeptRes.rank)})`, '100.00', activeDeptRes.total.toFixed(2)]);
      if (format === 'csv') {
        exportToCSV(`TC06_${selectedDeptName}_${stamp}.csv`, [headers, ...rows]);
      } else {
        const tableHtml = `<table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows
          .map((r) => `<tr><td class="text-center">${r[0]}</td><td>${r[1]}</td><td class="text-center">${r[2]}</td><td class="text-center"><b>${r[3]}</b></td></tr>`)
          .join('')}</tbody></table>`;
        if (isDoc) {
          exportToWord(`TC06_${selectedDeptName}_${stamp}.doc`, 'BẢNG CHẤM CHI TIẾT CÁC TIÊU CHÍ CỦA TỔ (MẪU TC-06)', `${selectedDeptName} – Trường THPT Nam Trực (Năm học 2026 - 2027)`, tableHtml, 'TỔ TRƯỞNG', 'PHÓ HIỆU TRƯỞNG PHỤ TRÁCH');
        } else {
          exportToExcel(`TC06_${selectedDeptName}_${stamp}.xls`, 'BẢNG CHẤM CHI TIẾT CÁC TIÊU CHÍ CỦA TỔ (MẪU TC-06)', `${selectedDeptName} – Trường THPT Nam Trực (Năm học 2026 - 2027)`, tableHtml, 'TỔ TRƯỞNG', 'PHÓ HIỆU TRƯỞNG PHỤ TRÁCH');
        }
      }
      showToast(`Đã xuất Mẫu TC-06 (${selectedDeptName}) định dạng .${format.toUpperCase()}!`);
    }
  };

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

            {/* Nút tải thẳng Bảng Danh mục Công việc Word (.doc) */}
            <button
              onClick={() => handleExportForm('CATALOG', 'doc')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500 hover:bg-blue-600 text-white text-xs font-bold shadow transition"
              title="Tải trực tiếp Bảng Danh mục Công việc theo Vị trí việc làm định dạng Microsoft Word (.doc)"
            >
              <FileText className="w-4 h-4" /> Danh mục Công việc (Word .doc)
            </button>

            {/* Nút Trung tâm Xuất 13 Biểu mẫu */}
            <button
              onClick={() => setExportCenterOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow transition"
            >
              <FileSpreadsheet className="w-4 h-4" /> Xuất Word/Excel (13 Mẫu)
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
            {/* Thanh tải nhanh tài liệu Word chuẩn hành chính */}
            <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-white border border-blue-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#1e3a5f]">Tải Bảng Danh mục Công việc theo Vị trí việc làm & Khung Điểm định (Word .doc)</h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Xuất thẳng tệp Microsoft Word khổ A4 chuẩn hành chính (gồm đầy đủ bảng điểm giao 70đ/quý cho BGH, Tổ trưởng, GVCN, GV bộ môn, Nhân viên hỗ trợ, HĐLĐ và 07 Tổ).
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleExportForm('CATALOG', 'doc')}
                className="px-4 py-2.5 rounded-xl bg-[#1e3a5f] hover:bg-[#162d4a] text-white text-xs font-bold shadow inline-flex items-center gap-2 shrink-0 transition"
              >
                <Download className="w-4 h-4 text-amber-300" /> Tải Bảng Danh mục Công việc (Word .doc)
              </button>
            </div>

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
              {/* Banner thông báo phạm vi quyền thao tác rõ ràng */}
              <div className="mb-3 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 text-slate-700">
                  <Lock className="w-4 h-4 text-[#1e3a5f] shrink-0" />
                  <span>
                    Quyền hiện tại của <strong>{currentUser.name}</strong> ({viewRole}):{' '}
                    {viewRole === 'Viên chức' ? (
                      <span className="text-blue-700 font-semibold">Chỉ được tải tệp minh chứng (≤ 2MB) và nhập 3 ô Viên chức tự chấm của chính mình; phần Giao việc & Người đánh giá được khóa.</span>
                    ) : viewRole === 'Tổ trưởng' ? (
                      <span className="text-indigo-700 font-semibold">
                        {isSelfStaff
                          ? 'Hồ sơ của chính Tổ trưởng: chỉ nhập tự chấm & minh chứng (Hiệu trưởng thẩm định cột Người đánh giá).'
                          : `Quản lý & thẩm định thành viên trong ${currentUser.dept}.`}
                      </span>
                    ) : (
                      <span className="text-emerald-700 font-semibold">Toàn quyền phê duyệt phiếu giao việc & thẩm định toàn trường.</span>
                    )}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">1. Chọn Tổ</label>
                  <select
                    value={qDept}
                    disabled={viewRole !== 'Hiệu trưởng'}
                    onChange={(e) => handleSelectQDept(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium disabled:bg-slate-100 disabled:text-slate-600"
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
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium disabled:bg-slate-100 disabled:text-slate-600"
                  >
                    {staffInQDept.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} — {s.group === '2' ? (evaluations[s.id]?.isHomeroom ? `GVCN${evaluations[s.id]?.homeroomClass ? ` ${evaluations[s.id].homeroomClass}` : ''}` : 'GV Bộ môn') : s.role}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">3. Bậc & Diện phân công (Điều 19)</label>
                  <div className="flex gap-1.5">
                    <select
                      value={activeStaffEval?.rankLevel || 'Bậc 3'}
                      disabled={!canAssignQuarterly}
                      onChange={(e) => {
                        const val = e.target.value;
                        setEvaluations((prev) => {
                          const updatedStaffEval = { ...prev[activeStaff.id], rankLevel: val };
                          pushRecordToCloud(`staff_${activeStaff.id}`, { eval: updatedStaffEval, bm01: bm01Notes[activeStaff.id] || {} });
                          return { ...prev, [activeStaff.id]: updatedStaffEval };
                        });
                      }}
                      className="w-1/2 rounded-lg border border-slate-300 px-2 py-2 text-xs font-medium disabled:bg-slate-100"
                    >
                      <option value="Bậc 3">Bậc 3</option>
                      <option value="Bậc 4">Bậc 4</option>
                      <option value="Bậc 2">Bậc 2</option>
                      <option value="HĐLĐ">HĐLĐ</option>
                    </select>
                    {activeStaff?.group === '2' ? (
                      <select
                        value={activeStaffEval?.isHomeroom ? 'CN' : 'BM'}
                        disabled={!canAssignQuarterly}
                        onChange={(e) => handleToggleHomeroom(e.target.value === 'CN')}
                        className={`w-1/2 rounded-lg border px-2 py-2 text-xs font-bold disabled:opacity-75 ${
                          activeStaffEval?.isHomeroom
                            ? 'border-indigo-300 bg-indigo-50 text-indigo-800'
                            : 'border-emerald-300 bg-emerald-50 text-emerald-800'
                        }`}
                      >
                        <option value="CN">Có GVCN (18+7đ)</option>
                        <option value="BM">Không GVCN (25đ)</option>
                      </select>
                    ) : (
                      <input
                        disabled
                        value={activeStaff?.role || ''}
                        className="w-1/2 rounded-lg border border-slate-200 bg-slate-50 px-2 py-2 text-xs text-slate-600 font-semibold"
                      />
                    )}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">4. Quý đánh giá</label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[1, 2, 3].map((q) => (
                      <button
                        key={q}
                        onClick={() => setQNum(q)}
                        className={`py-2 rounded-lg text-xs font-bold border ${qNum === q ? 'bg-[#2563eb] text-white border-[#2563eb]' : 'bg-white text-slate-700 border-slate-300'}`}
                      >
                        Quý {q}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Ghi chú bảo đảm công bằng GVCN vs GV không làm GVCN + Thông tin Phân công chuyên môn */}
              {(activeStaff?.group === '2' || activeStaff?.group === '1') && (
                <div className="mt-3 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-600 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                      Lớp dạy ({activeStaff.subject}):
                      <input
                        value={activeStaffEval?.teachingInfo?.classesText || ''}
                        disabled={!canAssignQuarterly}
                        onChange={(e) => handleUpdateTeachingInfo({ classesText: e.target.value })}
                        placeholder="VD: 12A1, 12A2"
                        className="w-32 rounded border border-slate-300 bg-white px-2 py-0.5 text-xs font-bold text-[#1e3a5f] disabled:bg-slate-100"
                      />
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                      Số tiết/tuần:
                      <input
                        value={activeStaffEval?.teachingInfo?.weeklyPeriods || ''}
                        disabled={!canAssignQuarterly}
                        onChange={(e) => handleUpdateTeachingInfo({ weeklyPeriods: e.target.value })}
                        placeholder="17"
                        className="w-12 rounded border border-slate-300 bg-white px-1.5 py-0.5 text-xs text-center font-bold text-[#1e3a5f] disabled:bg-slate-100"
                      />
                    </span>
                    {activeStaff?.group === '2' && (
                      activeStaffEval?.isHomeroom ? (
                        <>
                          <span>
                            • <strong className="text-indigo-800">GV Chủ nhiệm:</strong> T1 chia <strong>18đ</strong> dạy + <strong>7đ</strong> CN.
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-indigo-900">
                            Lớp CN:
                            <input
                              value={activeStaffEval?.homeroomClass || ''}
                              disabled={!canAssignQuarterly}
                              onChange={(e) => handleUpdateHomeroomClass(e.target.value)}
                              placeholder="VD: 12A1"
                              className="w-20 rounded border border-indigo-300 bg-white px-2 py-0.5 text-xs font-bold text-indigo-800 disabled:bg-slate-100"
                            />
                          </span>
                        </>
                      ) : (
                        <span>
                          • <strong className="text-emerald-800">GV Không chủ nhiệm:</strong> Dạy đủ <strong>17 tiết/tuần</strong> → T1 giao trọn <strong>25,00đ</strong>.
                        </span>
                      )
                    )}
                  </div>
                  {viewRole === 'Hiệu trưởng' && (
                    <button
                      onClick={() => setHomeroomModalOpen(true)}
                      className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[11px] inline-flex items-center gap-1 shrink-0"
                    >
                      <Upload className="w-3 h-3" /> Nhập Phân công CM & GVCN (Excel)
                    </button>
                  )}
                </div>
              )}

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

              {/* Thanh công cụ xuất BM02 & BM03 (Word .doc, Excel .xls, In A4) */}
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
                  <button onClick={() => setPrintModal('BM02')} className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold hover:bg-slate-50 inline-flex items-center gap-1"><Printer className="w-3.5 h-3.5 text-slate-600" /> In BM02</button>
                  <button onClick={() => handleExportForm('BM02', 'doc')} className="px-2.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 inline-flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> Word BM02 (.doc)</button>
                  <button onClick={() => handleExportForm('BM02', 'xls')} className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Excel BM02</button>
                  <span className="text-slate-300">|</span>
                  <button onClick={() => setPrintModal('BM03')} className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold hover:bg-slate-50 inline-flex items-center gap-1"><Printer className="w-3.5 h-3.5 text-slate-600" /> In BM03</button>
                  <button onClick={() => handleExportForm('BM03', 'doc')} className="px-2.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 inline-flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> Word BM03 (.doc)</button>
                  <button onClick={() => handleExportForm('BM03', 'xls')} className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Excel BM03</button>
                </div>
              </div>
            </div>

            {/* Bảng KPI Quý */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap justify-between items-center gap-2">
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#1e3a5f]">BẢNG GIAO VIỆC & CHẤM ĐIỂM KPI QUÝ {qNum} ({activeStaff?.name})</h3>
                  <p className="text-[11px] text-slate-500">Minh chứng tải trực tiếp định dạng PDF, Word, Excel, Ảnh (tối đa <strong>2 MB/tệp</strong>, tối đa <strong>3 tệp/đầu việc</strong>).</p>
                </div>
                {canAssignQuarterly && (
                  <button onClick={addTaskRow} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#2563eb] text-white text-xs font-semibold hover:bg-blue-700">
                    <Plus className="w-3.5 h-3.5" /> Thêm đầu việc
                  </button>
                )}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                    <tr>
                      <th className="px-2 py-2 border-r border-slate-200 w-24">Trục / Mã</th>
                      <th className="px-3 py-2 border-r border-slate-200 min-w-[260px]">Sản phẩm, công việc & Tệp minh chứng trực tiếp</th>
                      <th className="px-2 py-2 border-r border-slate-200 text-center w-16">Giao</th>
                      <th className="px-2 py-2 border-r border-slate-200 text-center bg-slate-50" colSpan={4}>Viên chức tự chấm (%)</th>
                      <th className="px-2 py-2 border-r border-slate-200 text-center bg-blue-50 text-[#1e3a5f]" colSpan={5}>Người đánh giá chấm (%)</th>
                      {canAssignQuarterly && <th className="px-2 py-2 text-center w-9">Xóa</th>}
                    </tr>
                    <tr className="bg-slate-50 text-[11px] text-slate-500 border-b border-slate-200">
                      <th className="border-r border-slate-200"></th><th className="border-r border-slate-200"></th><th className="text-center border-r border-slate-200">70đ</th>
                      <th className="text-center">SL</th><th className="text-center">CL</th><th className="text-center">TĐ</th><th className="text-center border-r border-slate-200">Điểm</th>
                      <th className="text-center bg-blue-50/40">SL</th><th className="text-center bg-blue-50/40">CL</th><th className="text-center bg-blue-50/40">TĐ</th><th className="text-center bg-blue-50/40">KPI%</th><th className="text-center bg-blue-50/40 border-r border-slate-200 font-bold text-[#1e3a5f]">Đạt</th>
                      {canAssignQuarterly && <th></th>}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {activeTasks.map((t) => {
                      const files = Array.isArray(t.evidenceFiles) ? t.evidenceFiles : [];
                      const validEv = files.length > 0;
                      const sK = calcKPI(t.selfSL, t.selfCL, t.selfTD, validEv);
                      const sP = calcTaskPts(t.assigned, sK);
                      const eK = calcKPI(t.evalSL, t.evalCL, t.evalTD, validEv);
                      const eP = calcTaskPts(t.assigned, eK);
                      const hasDiff = Math.abs(sP - eP) > 0.001;
                      return (
                        <tr key={t.id} className="align-top hover:bg-slate-50/60">
                          <td className="px-2 py-2 border-r border-slate-200 space-y-1">
                            <select
                              value={t.axis}
                              disabled={!canAssignQuarterly}
                              onChange={(e) => updateTask(t.id, { axis: e.target.value })}
                              className="w-full rounded border border-slate-300 px-1 py-1 font-bold text-[#1e3a5f] disabled:bg-slate-100"
                            >
                              {AXES_CONFIG.map((a) => <option key={a.id} value={a.id}>{a.id}</option>)}
                            </select>
                            <input
                              value={t.code}
                              disabled={!canAssignQuarterly}
                              onChange={(e) => updateTask(t.id, { code: e.target.value })}
                              className="w-full rounded border border-slate-200 px-1 py-0.5 font-mono text-[11px] disabled:bg-slate-100"
                            />
                          </td>
                          <td className="px-2.5 py-2 border-r border-slate-200 space-y-1.5">
                            <textarea
                              rows={2}
                              value={t.name}
                              disabled={!canAssignQuarterly}
                              onChange={(e) => updateTask(t.id, { name: e.target.value })}
                              className="w-full rounded border border-slate-200 px-2 py-1 text-xs font-medium disabled:bg-slate-50 disabled:text-slate-700"
                            />

                            {/* Khu vực Tệp minh chứng trực tiếp */}
                            <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                              <div className="flex flex-wrap items-center justify-between gap-1.5">
                                <span className={`inline-flex items-center gap-1 text-[11px] font-bold ${validEv ? 'text-emerald-700' : 'text-rose-600'}`}>
                                  <FileCheck2 className="w-3.5 h-3.5" />
                                  {validEv ? `Đã nộp ${files.length}/${MAX_EVIDENCE_FILES} tệp minh chứng` : 'Chưa nộp tệp minh chứng (KPI = 0%)'}
                                </span>
                                {canEditSelfQuarterly && files.length < MAX_EVIDENCE_FILES && (
                                  <label className="cursor-pointer inline-flex items-center gap-1 px-2 py-1 rounded bg-[#1e3a5f] hover:bg-[#162d4a] text-white text-[11px] font-semibold transition">
                                    <FileUp className="w-3 h-3" />
                                    <span>{uploadingTaskId === t.id ? 'Đang tải...' : 'Tải tệp MC (≤2MB)'}</span>
                                    <input
                                      type="file"
                                      multiple
                                      accept={ACCEPTED_EVIDENCE_EXT}
                                      disabled={uploadingTaskId === t.id}
                                      onChange={(e) => {
                                        handleUploadEvidenceFiles(t, e.target.files);
                                        e.target.value = '';
                                      }}
                                      className="hidden"
                                    />
                                  </label>
                                )}
                              </div>

                              {files.length > 0 && (
                                <div className="space-y-1">
                                  {files.map((f) => (
                                    <div key={f.id} className="flex items-center justify-between gap-1.5 bg-white px-2 py-1 rounded border border-slate-200 text-[11px]">
                                      <div className="flex items-center gap-1.5 min-w-0">
                                        <Paperclip className="w-3 h-3 text-blue-600 shrink-0" />
                                        <span className="font-semibold text-slate-800 truncate" title={f.name}>{f.name}</span>
                                        <span className="text-slate-400 shrink-0">({formatFileSize(f.size)})</span>
                                      </div>
                                      <div className="flex items-center gap-1 shrink-0">
                                        <button
                                          type="button"
                                          onClick={() => setEvidencePreviewModal({ file: f, staffName: activeStaff.name, taskCode: t.code, taskName: t.name })}
                                          className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 hover:bg-blue-100 font-semibold inline-flex items-center gap-0.5"
                                          title="Xem trực tiếp minh chứng"
                                        >
                                          <Eye className="w-3 h-3" /> Xem
                                        </button>
                                        {canEditSelfQuarterly && (
                                          <button
                                            type="button"
                                            onClick={() => handleRemoveEvidenceFile(t, f.id)}
                                            className="p-0.5 text-slate-400 hover:text-rose-600"
                                            title="Xóa tệp minh chứng"
                                          >
                                            <X className="w-3.5 h-3.5" />
                                          </button>
                                        )}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>

                            {canGradeQuarterly && (
                              <div className="flex flex-wrap gap-1">
                                <button onClick={() => updateTask(t.id, { evalSL: 100, evalCL: 100, evalTD: 100 })} disabled={!validEv} className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-semibold disabled:opacity-40">Vượt (100%)</button>
                                <button onClick={() => updateTask(t.id, { evalSL: 90, evalCL: 90, evalTD: 90 })} disabled={!validEv} className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-semibold disabled:opacity-40">Đạt (90%)</button>
                                <button onClick={() => updateTask(t.id, { evalSL: 90, evalCL: 70, evalTD: 90, note: 'Sửa nội dung chính (CL ≤ 70%)' })} disabled={!validEv} className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-semibold disabled:opacity-40">Sửa chính (70%)</button>
                                <button onClick={() => updateTask(t.id, { evalSL: 0, evalCL: 0, evalTD: 0, note: 'Minh chứng chưa đáp ứng yêu cầu' })} className="px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-semibold">Không đạt (0%)</button>
                              </div>
                            )}
                            {hasDiff && (
                              <div className="p-1.5 rounded bg-amber-50 border border-amber-200 text-[11px] text-amber-800">
                                <AlertTriangle className="w-3.5 h-3.5 inline mr-1" />Chênh lệch ({sP.toFixed(2)} vs {eP.toFixed(2)}):
                                <input
                                  value={t.note}
                                  disabled={!canGradeQuarterly}
                                  onChange={(e) => updateTask(t.id, { note: e.target.value })}
                                  placeholder="Lý do điều chỉnh điểm..."
                                  className="mt-1 w-full rounded border border-amber-300 bg-white px-2 py-0.5 disabled:bg-amber-100/50"
                                />
                              </div>
                            )}
                          </td>
                          <td className="px-1.5 py-2 border-r border-slate-200 text-center">
                            <input
                              type="number"
                              step="0.5"
                              value={t.assigned}
                              disabled={!canAssignQuarterly}
                              onChange={(e) => updateTask(t.id, { assigned: Number(e.target.value) })}
                              className="w-12 rounded border border-slate-300 px-1 py-1 text-center font-bold disabled:bg-slate-100"
                            />
                          </td>
                          {['selfSL', 'selfCL', 'selfTD'].map((f) => (
                            <td key={f} className="px-1 py-2 text-center">
                              <input
                                type="number"
                                min="0"
                                max="100"
                                disabled={!validEv || !canEditSelfQuarterly}
                                value={t[f]}
                                onChange={(e) => updateTask(t.id, { [f]: Math.min(100, Math.max(0, Number(e.target.value))) })}
                                className="w-10 rounded border border-slate-200 px-0.5 py-1 text-center disabled:bg-slate-100 disabled:text-slate-500"
                              />
                            </td>
                          ))}
                          <td className="px-1.5 py-2 border-r border-slate-200 text-center font-semibold text-slate-600">{sP.toFixed(2)}</td>
                          {['evalSL', 'evalCL', 'evalTD'].map((f) => (
                            <td key={f} className="px-1 py-2 text-center bg-blue-50/30">
                              <input
                                type="number"
                                min="0"
                                max="100"
                                disabled={!validEv || !canGradeQuarterly}
                                value={t[f]}
                                onChange={(e) => updateTask(t.id, { [f]: Math.min(100, Math.max(0, Number(e.target.value))) })}
                                className="w-10 rounded border border-blue-200 bg-white px-0.5 py-1 text-center font-semibold disabled:bg-slate-100 disabled:text-slate-500"
                              />
                            </td>
                          ))}
                          <td className="px-1.5 py-2 text-center bg-blue-50/30 font-semibold text-blue-700">{eK.toFixed(1)}%</td>
                          <td className="px-1.5 py-2 border-r border-slate-200 text-center bg-blue-50/50 font-extrabold text-[#1e3a5f]">{eP.toFixed(2)}</td>
                          {canAssignQuarterly && (
                            <td className="px-1.5 py-2 text-center"><button onClick={() => removeTaskRow(t.id)} className="text-slate-400 hover:text-rose-600"><Trash2 className="w-4 h-4" /></button></td>
                          )}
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
                        disabled={viewRole !== 'Hiệu trưởng'}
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
                    <button onClick={() => setPrintModal('BM07')} className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold inline-flex items-center gap-1"><Printer className="w-3.5 h-3.5 text-slate-600" /> In BM07</button>
                    <button onClick={() => handleExportForm('BM07', 'doc')} className="px-2.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold inline-flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> Word BM07 (.doc)</button>
                    <button onClick={() => handleExportForm('BM07', 'xls')} className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Excel BM07</button>
                  </div>
                </div>

                {activeStaffAnnual && (
                  <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div>
                      <div className="font-bold text-[#1e3a5f] text-sm mb-1">KẾT QUẢ TIÊU CHÍ CHUNG (A) – {activeStaff.name}</div>
                      <div>Tự chấm A: <strong>{activeStaffAnnual.selfScoreA.toFixed(2)}đ</strong> • Người đánh giá chấm A: <strong className="text-base text-indigo-700">{activeStaffAnnual.scoreA.toFixed(2)} / 30,00</strong> • Điểm B năm: <strong>{activeStaffAnnual.bYear.toFixed(2)} / 70,00</strong></div>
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

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-100 text-slate-700 border-b border-slate-200">
                      <tr>
                        <th className="px-3 py-2 w-14">Mã</th>
                        <th className="px-3 py-2">Nội dung Tiêu chí chung (Biểu mẫu 07)</th>
                        <th className="px-3 py-2 text-center w-16">Tối đa</th>
                        <th className="px-3 py-2 w-56 bg-slate-50">Viên chức tự chấm</th>
                        <th className="px-3 py-2 w-56 bg-blue-50 text-[#1e3a5f]">Người đánh giá chấm</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {CRITERIA_A_SCHEMA.map((c) => {
                        const selfVal = evaluations[activeStaff.id]?.selfCriteriaA?.[c.id] ?? evaluations[activeStaff.id]?.criteriaA[c.id];
                        const evalVal = evaluations[activeStaff.id]?.criteriaA[c.id];
                        return (
                          <tr key={c.id} className="hover:bg-slate-50">
                            <td className="px-3 py-2 font-bold text-[#1e3a5f]">{c.code}</td>
                            <td className="px-3 py-2">{c.label}</td>
                            <td className="px-3 py-2 text-center font-bold">{c.max}đ</td>
                            <td className="px-3 py-2 bg-slate-50/40">
                              {c.isInnovation ? (
                                <select
                                  value={selfVal}
                                  disabled={!canEditSelfAnnual}
                                  onChange={(e) => updateSelfCriteriaA(activeStaff.id, c.id, Number(e.target.value))}
                                  className="w-full rounded border border-slate-300 px-2 py-1 text-xs font-semibold disabled:bg-slate-100"
                                >
                                  <option value={4}>4,00đ – Cấp tỉnh / Toàn Trường</option>
                                  <option value={3}>3,00đ – Giải pháp hiệu quả cấp Tổ</option>
                                  <option value={2}>2,00đ – Cải tiến được Tổ ghi nhận</option>
                                  <option value={1}>1,00đ – Có đề xuất bằng văn bản</option>
                                  <option value={0}>0,00đ – Không có</option>
                                </select>
                              ) : (
                                <select
                                  value={selfVal}
                                  disabled={!canEditSelfAnnual}
                                  onChange={(e) => updateSelfCriteriaA(activeStaff.id, c.id, e.target.value)}
                                  className="w-full rounded border border-slate-300 px-2 py-1 text-xs font-semibold disabled:bg-slate-100"
                                >
                                  <option value="TOT">Tốt (100% = {c.max}đ)</option>
                                  <option value="KHA">Khá (75% = {round2(c.max * 0.75)}đ)</option>
                                  <option value="DAT">Đạt (50% = {round2(c.max * 0.5)}đ)</option>
                                  <option value="CHUA_DAT">Chưa đạt (0đ)</option>
                                </select>
                              )}
                            </td>
                            <td className="px-3 py-2 bg-blue-50/30">
                              {c.isInnovation ? (
                                <select
                                  value={evalVal}
                                  disabled={!canGradeAnnual}
                                  onChange={(e) => updateCriteriaA(activeStaff.id, c.id, Number(e.target.value))}
                                  className="w-full rounded border border-indigo-300 px-2 py-1 text-xs font-semibold text-indigo-800 bg-white disabled:bg-slate-100 disabled:text-slate-600"
                                >
                                  <option value={4}>4,00đ – Cấp tỉnh / Toàn Trường</option>
                                  <option value={3}>3,00đ – Giải pháp hiệu quả cấp Tổ</option>
                                  <option value={2}>2,00đ – Cải tiến được Tổ ghi nhận</option>
                                  <option value={1}>1,00đ – Có đề xuất bằng văn bản</option>
                                  <option value={0}>0,00đ – Không có</option>
                                </select>
                              ) : (
                                <select
                                  value={evalVal}
                                  disabled={!canGradeAnnual}
                                  onChange={(e) => updateCriteriaA(activeStaff.id, c.id, e.target.value)}
                                  className="w-full rounded border border-blue-200 px-2 py-1 text-xs font-semibold bg-white disabled:bg-slate-100 disabled:text-slate-600"
                                >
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
                    <select
                      value={bm04Dept}
                      disabled={viewRole === 'Viên chức'}
                      onChange={(e) => setBm04Dept(e.target.value)}
                      className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-[#1e3a5f] disabled:bg-slate-100"
                    >
                      {ALL_DEPT_FILTERS.map((d) => <option key={d} value={d}>{d} ({STAFF_DATA.filter((s) => s.dept === d && s.group !== 'HT').length} người)</option>)}
                    </select>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <button onClick={() => setPrintModal('BM04')} className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold inline-flex items-center gap-1"><Printer className="w-3.5 h-3.5 text-slate-600" /> In BM04</button>
                    <button onClick={() => handleExportForm('BM04', 'doc')} className="px-2.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold inline-flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> Word BM04 (.doc)</button>
                    <button onClick={() => handleExportForm('BM04', 'xls')} className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Excel Tổ này</button>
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
                                disabled={!canEditBm04 || r.id === currentUser?.id}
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
                              disabled={!canEditBm04 || r.id === currentUser?.id}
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
                    <button onClick={() => setPrintModal('BM06')} className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold inline-flex items-center gap-1"><Printer className="w-3.5 h-3.5 text-slate-600" /> In BM06</button>
                    <button onClick={() => handleExportForm('BM06', 'doc')} className="px-2.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold inline-flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> Word BM06 (.doc)</button>
                    <button onClick={() => handleExportForm('BM06', 'xls')} className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Excel BM06</button>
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
                        disabled={viewRole !== 'Hiệu trưởng'}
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
                    <button onClick={() => setPrintModal('BM01')} className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold inline-flex items-center gap-1"><Printer className="w-3.5 h-3.5 text-slate-600" /> Xem & In A4 (BM01)</button>
                    <button onClick={() => handleExportForm('BM01', 'doc')} className="px-2.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold inline-flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> Tải Word BM01 (.doc)</button>
                    <button onClick={() => handleExportForm('BM01', 'xls')} className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Excel BM01</button>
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
                        disabled={!canEditSelfAnnual}
                        value={bm01Notes[activeStaff.id]?.strengths ?? 'Chấp hành nghiêm chủ trương, chính sách, quy chế chuyên môn; hoàn thành 100% kế hoạch giảng dạy và hồ sơ điện tử đúng hạn.'}
                        onChange={(e) => {
                          const val = e.target.value;
                          setBm01Notes((prev) => {
                            const updatedNotes = { ...prev[activeStaff.id], strengths: val };
                            pushRecordToCloud(`staff_${activeStaff.id}`, { eval: evaluations[activeStaff.id], bm01: updatedNotes });
                            return { ...prev, [activeStaff.id]: updatedNotes };
                          });
                        }}
                        className="w-full rounded-lg border border-slate-300 p-2.5 disabled:bg-slate-100"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">2. Hạn chế, tồn tại & hướng khắc phục</label>
                      <textarea
                        rows={4}
                        disabled={!canEditSelfAnnual}
                        value={bm01Notes[activeStaff.id]?.weaknesses ?? 'Cần tiếp tục tăng cường ứng dụng học liệu số tương tác và chủ động hơn trong viết sáng kiến kinh nghiệm cấp tỉnh.'}
                        onChange={(e) => {
                          const val = e.target.value;
                          setBm01Notes((prev) => {
                            const updatedNotes = { ...prev[activeStaff.id], weaknesses: val };
                            pushRecordToCloud(`staff_${activeStaff.id}`, { eval: evaluations[activeStaff.id], bm01: updatedNotes });
                            return { ...prev, [activeStaff.id]: updatedNotes };
                          });
                        }}
                        className="w-full rounded-lg border border-slate-300 p-2.5 disabled:bg-slate-100"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">3. Ý kiến nhận xét của Tổ trưởng / Hiệu trưởng</label>
                      <textarea
                        rows={4}
                        disabled={!canGradeAnnual}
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
                  <select
                    value={meetingDept}
                    disabled={viewRole === 'Viên chức'}
                    onChange={(e) => setMeetingDept(e.target.value)}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-[#1e3a5f] disabled:bg-slate-100"
                  >
                    {DEPARTMENTS.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {canEditMeeting && (
                    <button onClick={handleAutoFillMeetingComments} className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold inline-flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" /> Điền gợi ý nhận xét nhanh
                    </button>
                  )}
                  <button onClick={() => setPrintModal('BM05')} className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold inline-flex items-center gap-1"><Printer className="w-3.5 h-3.5 text-slate-600" /> In BM05</button>
                  <button onClick={() => handleExportForm('BM05', 'doc')} className="px-2.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold inline-flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> Tải Word BM05 (.doc)</button>
                  <button onClick={() => handleExportForm('BM05', 'xls')} className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Excel BM05</button>
                </div>
              </div>

              {/* Thông tin hành chính cuộc họp */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Ngày họp</label>
                  <input value={activeMeeting.date} disabled={!canEditMeeting} onChange={(e) => updateMeeting({ date: e.target.value })} className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 disabled:bg-slate-100" />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Bắt đầu / Kết thúc</label>
                  <div className="flex gap-1">
                    <input value={activeMeeting.timeStart} disabled={!canEditMeeting} onChange={(e) => updateMeeting({ timeStart: e.target.value })} className="w-1/2 rounded-lg border border-slate-300 px-2 py-1.5 disabled:bg-slate-100" />
                    <input value={activeMeeting.timeEnd} disabled={!canEditMeeting} onChange={(e) => updateMeeting({ timeEnd: e.target.value })} className="w-1/2 rounded-lg border border-slate-300 px-2 py-1.5 disabled:bg-slate-100" />
                  </div>
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Chủ trì cuộc họp</label>
                  <input value={activeMeeting.chairName} disabled={!canEditMeeting} onChange={(e) => updateMeeting({ chairName: e.target.value })} className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 font-semibold disabled:bg-slate-100" />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Thư ký ghi biên bản</label>
                  <input value={activeMeeting.secretaryName} disabled={!canEditMeeting} onChange={(e) => updateMeeting({ secretaryName: e.target.value })} className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 font-semibold disabled:bg-slate-100" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs items-center">
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Địa điểm họp</label>
                  <input value={activeMeeting.location} disabled={!canEditMeeting} onChange={(e) => updateMeeting({ location: e.target.value })} className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 disabled:bg-slate-100" />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Số thành viên có mặt / Tổng số ({meetingMembers.length})</label>
                  <input
                    type="number"
                    min="0"
                    max={meetingMembers.length}
                    disabled={!canEditMeeting}
                    value={activeMeeting.presentCount}
                    onChange={(e) => updateMeeting({ presentCount: Number(e.target.value) })}
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 font-bold disabled:bg-slate-100"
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
                            disabled={!canEditMeeting}
                            onChange={(e) => updateMeetingMember(m.id, { comment: e.target.value })}
                            className="w-full rounded border border-slate-300 px-2 py-1 disabled:bg-slate-100"
                          />
                        </td>
                        <td className="px-3 py-2">
                          <select
                            value={row.proposedRank}
                            disabled={!canEditMeeting}
                            onChange={(e) => updateMeetingMember(m.id, { proposedRank: e.target.value })}
                            className="rounded border border-slate-300 px-2 py-1 font-semibold disabled:bg-slate-100"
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
                              disabled={!canEditMeeting}
                              value={row.votes}
                              onChange={(e) => updateMeetingMember(m.id, { votes: Number(e.target.value) })}
                              className="w-12 rounded border border-slate-300 px-1 py-0.5 text-center font-bold disabled:bg-slate-100"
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
                  <select
                    value={selectedDeptName}
                    disabled={viewRole === 'Viên chức'}
                    onChange={(e) => setSelectedDeptName(e.target.value)}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-[#1e3a5f] disabled:bg-slate-100"
                  >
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
                        disabled={viewRole !== 'Hiệu trưởng'}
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
                          disabled={!canEditDeptEval}
                          value={activeDeptEv.b1_2}
                          onChange={(e) => updateDeptEv({ b1_2: Number(e.target.value) })}
                          className="w-16 rounded border border-slate-300 px-2 py-1 font-bold text-center disabled:bg-slate-100"
                        />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <button onClick={() => handleExportForm('TC01', 'doc')} className="px-2.5 py-1.5 rounded-lg bg-blue-600 text-white font-semibold inline-flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> Word TC-01 (.doc)</button>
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
                                disabled={!canEditDeptEval}
                                value={achP}
                                onChange={(e) => {
                                  const v = Math.min(maxP, Math.max(0, Number(e.target.value)));
                                  updateDeptTask(t.code, activeDeptEv.useCol25 ? { achieved25: v } : { achieved30: v });
                                }}
                                className="w-16 rounded border border-slate-300 px-1 py-0.5 text-center font-bold text-[#1e3a5f] disabled:bg-slate-100"
                              />
                            </td>
                            <td className="px-2.5 py-2 text-center">
                              <input type="checkbox" disabled={!canEditDeptEval} checked={t.onTime} onChange={(e) => updateDeptTask(t.code, { onTime: e.target.checked })} />
                            </td>
                            <td className="px-2.5 py-2 text-center">
                              <input type="checkbox" disabled={!canEditDeptEval} checked={t.exceeded} onChange={(e) => updateDeptTask(t.code, { exceeded: e.target.checked })} />
                            </td>
                            <td className="px-3 py-2">
                              <input
                                value={t.evidenceCode}
                                disabled={!canEditDeptEval}
                                onChange={(e) => updateDeptTask(t.code, { evidenceCode: e.target.value })}
                                className="w-28 rounded border border-slate-200 px-2 py-0.5 font-mono text-[11px] disabled:bg-slate-100"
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
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap justify-between items-center gap-2 text-xs">
                  <div>
                    <span className="font-bold text-[#1e3a5f]">Điểm A: {activeDeptRes.sumA.toFixed(2)}/30đ</span> •{' '}
                    <span className="font-bold text-indigo-700">Điểm B: {activeDeptRes.sumB.toFixed(2)}/70đ</span> •{' '}
                    <span className="font-extrabold text-emerald-700 text-sm">Tổng: {activeDeptRes.total.toFixed(2)}/100đ</span>
                  </div>
                  <div className="flex gap-1.5">
                    <button onClick={() => handleExportForm('TC06', 'doc')} className="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-semibold inline-flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5" /> Word TC-06 (.doc)
                    </button>
                    <button onClick={() => handleExportForm('TC06', 'xls')} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold inline-flex items-center gap-1">
                      <FileSpreadsheet className="w-3.5 h-3.5" /> Xuất Excel TC-06
                    </button>
                  </div>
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
                            disabled={!canEditDeptEval}
                            onChange={(e) => updateDeptEv({ scoresA: { ...activeDeptEv.scoresA, [c.id]: Number(e.target.value) } })}
                            className="rounded border border-slate-300 px-2 py-1 font-semibold shrink-0 disabled:bg-slate-100"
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
                        <input type="number" step="0.5" min="0" max="12" disabled={!canEditDeptEval} value={activeDeptEv.b2_1} onChange={(e) => updateDeptEv({ b2_1: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-2.5 py-1.5 font-bold disabled:bg-slate-100" />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">B2.2 Tỷ lệ hài lòng % (Bảng 1.5 → {activeDeptRes.b2_2.toFixed(1)}đ)</label>
                        <input type="number" min="0" max="100" disabled={!canEditDeptEval} value={activeDeptEv.satisfactionPct} onChange={(e) => updateDeptEv({ satisfactionPct: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-2.5 py-1.5 font-bold text-emerald-700 disabled:bg-slate-100" />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">B2.3 Cải thiện chất lượng (Tối đa 4đ)</label>
                        <input type="number" step="0.5" min="0" max="4" disabled={!canEditDeptEval} value={activeDeptEv.b2_3} onChange={(e) => updateDeptEv({ b2_3: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-2.5 py-1.5 font-bold disabled:bg-slate-100" />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">B3.1 Sử dụng thiết bị, học liệu (Tối đa 5đ)</label>
                        <input type="number" step="0.5" min="0" max="5" disabled={!canEditDeptEval} value={activeDeptEv.b3_1} onChange={(e) => updateDeptEv({ b3_1: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-2.5 py-1.5 font-bold disabled:bg-slate-100" />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">B3.2 Phối hợp, vận dụng BDTX (Tối đa 5đ)</label>
                        <input type="number" step="0.5" min="0" max="5" disabled={!canEditDeptEval} value={activeDeptEv.b3_2} onChange={(e) => updateDeptEv({ b3_2: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-2.5 py-1.5 font-bold disabled:bg-slate-100" />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">B4.1 Cải tiến cách làm (Tối đa 3đ)</label>
                        <input type="number" step="0.5" min="0" max="3" disabled={!canEditDeptEval} value={activeDeptEv.b4_1} onChange={(e) => updateDeptEv({ b4_1: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-2.5 py-1.5 font-bold disabled:bg-slate-100" />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">B4.2 Ứng dụng CNTT, dữ liệu (Tối đa 3đ)</label>
                        <input type="number" step="0.5" min="0" max="3" disabled={!canEditDeptEval} value={activeDeptEv.b4_2} onChange={(e) => updateDeptEv({ b4_2: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-2.5 py-1.5 font-bold disabled:bg-slate-100" />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">B4.3 Giải pháp, sáng kiến (Tối đa 4đ)</label>
                        <input type="number" step="0.5" min="0" max="4" disabled={!canEditDeptEval} value={activeDeptEv.b4_3} onChange={(e) => updateDeptEv({ b4_3: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-2.5 py-1.5 font-bold disabled:bg-slate-100" />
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
                    <div className="flex gap-1.5">
                      <button onClick={() => handleExportForm('TC02', 'doc')} className="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-semibold inline-flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> Word TC-02 (.doc)</button>
                      <button onClick={() => handleExportForm('TC02', 'xls')} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Excel TC-02</button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block font-bold mb-1">1. Ưu điểm nổi bật của Tổ</label>
                      <textarea rows={3} disabled={!canEditDeptEval} value={activeDeptEv.tc02Advantages} onChange={(e) => updateDeptEv({ tc02Advantages: e.target.value })} className="w-full rounded-lg border border-slate-300 p-2 disabled:bg-slate-100" />
                    </div>
                    <div>
                      <label className="block font-bold mb-1">2. Hạn chế, nguyên nhân & khắc phục</label>
                      <textarea rows={3} disabled={!canEditDeptEval} value={activeDeptEv.tc02Limitations} onChange={(e) => updateDeptEv({ tc02Limitations: e.target.value })} className="w-full rounded-lg border border-slate-300 p-2 disabled:bg-slate-100" />
                    </div>
                    <div>
                      <label className="block font-bold mb-1">3. Ý kiến thẩm định của Phó Hiệu trưởng</label>
                      <textarea rows={3} disabled={viewRole !== 'Hiệu trưởng'} value={activeDeptEv.tc02PhtComment} onChange={(e) => updateDeptEv({ tc02PhtComment: e.target.value })} className="w-full rounded-lg border border-slate-300 p-2 bg-blue-50/30 disabled:bg-slate-100" />
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="px-4 py-3 bg-slate-50 border-b flex justify-between items-center">
                    <span className="text-xs font-bold text-[#1e3a5f] flex items-center gap-1.5"><FolderOpen className="w-4 h-4 text-blue-600" /> DANH MỤC MINH CHỨNG CỦA TỔ (MẪU TC-04)</span>
                    <div className="flex gap-2">
                      {canEditDeptEval && (
                        <button onClick={addDeptEvidence} className="px-2.5 py-1 rounded bg-[#2563eb] text-white text-xs font-semibold inline-flex items-center gap-1"><Plus className="w-3.5 h-3.5" /> Thêm minh chứng</button>
                      )}
                      <button onClick={() => handleExportForm('TC04', 'doc')} className="px-2.5 py-1 rounded bg-blue-600 text-white text-xs font-semibold inline-flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> Word TC-04</button>
                      <button onClick={() => handleExportForm('TC04', 'xls')} className="px-2.5 py-1 rounded bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Excel TC-04</button>
                    </div>
                  </div>
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-100 border-b">
                      <tr><th className="px-3 py-2 w-28">Mã MC</th><th className="px-3 py-2">Tên minh chứng</th><th className="px-3 py-2 w-28">Thời điểm</th><th className="px-3 py-2">Nơi lưu</th><th className="px-3 py-2 w-28">Tiêu chí</th>{canEditDeptEval && <th className="px-2 py-2 w-10">Xóa</th>}</tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {activeDeptEv.evidences.map((evItem) => (
                        <tr key={evItem.id}>
                          <td className="px-2 py-1.5"><input disabled={!canEditDeptEval} value={evItem.code} onChange={(e) => updateDeptEv({ evidences: activeDeptEv.evidences.map((x) => (x.id === evItem.id ? { ...x, code: e.target.value } : x)) })} className="w-full rounded border border-slate-200 px-1.5 py-1 font-mono disabled:bg-slate-100" /></td>
                          <td className="px-2 py-1.5"><input disabled={!canEditDeptEval} value={evItem.name} onChange={(e) => updateDeptEv({ evidences: activeDeptEv.evidences.map((x) => (x.id === evItem.id ? { ...x, name: e.target.value } : x)) })} className="w-full rounded border border-slate-200 px-2 py-1 disabled:bg-slate-100" /></td>
                          <td className="px-2 py-1.5"><input disabled={!canEditDeptEval} value={evItem.date} onChange={(e) => updateDeptEv({ evidences: activeDeptEv.evidences.map((x) => (x.id === evItem.id ? { ...x, date: e.target.value } : x)) })} className="w-full rounded border border-slate-200 px-1.5 py-1 disabled:bg-slate-100" /></td>
                          <td className="px-2 py-1.5"><input disabled={!canEditDeptEval} value={evItem.location} onChange={(e) => updateDeptEv({ evidences: activeDeptEv.evidences.map((x) => (x.id === evItem.id ? { ...x, location: e.target.value } : x)) })} className="w-full rounded border border-slate-200 px-2 py-1 disabled:bg-slate-100" /></td>
                          <td className="px-2 py-1.5"><input disabled={!canEditDeptEval} value={evItem.criteria} onChange={(e) => updateDeptEv({ evidences: activeDeptEv.evidences.map((x) => (x.id === evItem.id ? { ...x, criteria: e.target.value } : x)) })} className="w-full rounded border border-slate-200 px-1.5 py-1 disabled:bg-slate-100" /></td>
                          {canEditDeptEval && (
                            <td className="px-2 py-1.5 text-center"><button onClick={() => removeDeptEvidence(evItem.id)} className="text-slate-400 hover:text-rose-600"><Trash2 className="w-4 h-4" /></button></td>
                          )}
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
                    <button onClick={() => handleExportForm('TC05', 'doc')} className="px-2.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold inline-flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> Word TC-05 (.doc)</button>
                    <button onClick={() => handleExportForm('TC05', 'xls')} className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Excel TC-05</button>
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
      {/* MODAL TRUNG TÂM XUẤT WORD (.DOC), EXCEL (.XLS) & CSV (.CSV)        */}
      {/* ================================================================== */}
      {exportCenterOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto print:hidden">
          <div className="bg-white rounded-xl max-w-4xl w-full shadow-2xl overflow-hidden">
            <div className="px-5 py-3.5 bg-[#1e3a5f] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-300" />
                <span className="text-sm font-bold">Trung tâm Xuất Word (.doc), Excel (.xls) & CSV (.csv) – Trọn bộ Biểu mẫu</span>
              </div>
              <button onClick={() => setExportCenterOpen(false)} className="p-1 hover:bg-white/10 rounded"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-5 max-h-[78vh] overflow-y-auto space-y-4 text-xs">
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-between gap-2">
                <div>
                  <div className="font-bold text-[#1e3a5f]">Bảng Danh mục Công việc theo Vị trí việc làm & Khung Điểm định (Năm học 2026 – 2027)</div>
                  <div className="text-slate-600">Tệp Word khổ A4 chuẩn hành chính, mở trực tiếp bằng Microsoft Word không cần copy-paste.</div>
                </div>
                <button
                  onClick={() => handleExportForm('CATALOG', 'doc')}
                  className="px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold shrink-0 inline-flex items-center gap-1"
                >
                  <FileText className="w-4 h-4" /> Tải Word (.DOC)
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                        <button onClick={() => handleExportForm(item.code, 'doc')} className="px-2 py-1 rounded bg-blue-600 text-white font-bold hover:bg-blue-700">.DOC</button>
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
                        <button onClick={() => handleExportForm(item.code, 'doc')} className="px-2 py-1 rounded bg-blue-600 text-white font-bold hover:bg-blue-700">.DOC</button>
                        <button onClick={() => handleExportForm(item.code, 'xls')} className="px-2 py-1 rounded bg-emerald-600 text-white font-bold hover:bg-emerald-700">.XLS</button>
                        <button onClick={() => handleExportForm(item.code, 'csv')} className="px-2 py-1 rounded bg-slate-700 text-white font-bold hover:bg-slate-800">.CSV</button>
                      </div>
                    </div>
                  ))}
                </div>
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
                <button onClick={() => handleExportForm(printModal, 'doc')} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500 text-white text-xs font-bold hover:bg-blue-600">
                  <FileText className="w-4 h-4" /> Tải Word (.doc)
                </button>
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
                  <div className="grid grid-cols-2 text-center pt-6">
                    <div><strong>THƯ KÝ</strong><br /><i>(Ký, ghi rõ họ tên)</i><br /><br /><br /><strong>{activeMeeting.secretaryName}</strong></div>
                    <div><strong>CHỦ TRÌ</strong><br /><i>(Ký, ghi rõ họ tên)</i><br /><br /><br /><strong>{activeMeeting.chairName}</strong></div>
                  </div>
                </>
              ) : printModal === 'BM01' && activeStaff && activeStaffAnnual ? (
                <>
                  <div className="text-center"><div className="text-base font-bold uppercase">PHIẾU XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC (BIỂU MẪU 01)</div><div className="italic">Năm học 2026 - 2027 (Theo Nghị định số 233/2026/NĐ-CP)</div></div>
                  <div className="space-y-1">
                    <div><strong>Họ và tên:</strong> {activeStaff.name}</div>
                    <div><strong>Chức vụ, vị trí việc làm:</strong> {activeStaff.vtvl} ({activeStaffEval?.rankLevel || activeStaff.rankLevel})</div>
                    <div><strong>Đơn vị công tác:</strong> {activeStaff.dept} – Trường THPT Nam Trực</div>
                  </div>
                  <table className="w-full border-collapse border border-slate-400">
                    <thead><tr className="bg-slate-100"><th className="border border-slate-400 p-1.5 w-10">TT</th><th className="border border-slate-400 p-1.5">Nội dung đánh giá</th><th className="border border-slate-400 p-1.5 w-24">Tối đa</th><th className="border border-slate-400 p-1.5 w-28">Kết quả đạt</th></tr></thead>
                    <tbody>
                      <tr><td className="border border-slate-400 p-1.5 text-center">1</td><td className="border border-slate-400 p-1.5">Kết quả theo tiêu chí chung (Biểu mẫu 07)</td><td className="border border-slate-400 p-1.5 text-center">30,00</td><td className="border border-slate-400 p-1.5 text-center font-bold">{activeStaffAnnual.scoreA.toFixed(2)}</td></tr>
                      <tr><td className="border border-slate-400 p-1.5 text-center">2</td><td className="border border-slate-400 p-1.5">Kết quả thực hiện nhiệm vụ B năm (Quý I: {activeStaffAnnual.qScores[1].toFixed(2)}; Quý II: {activeStaffAnnual.qScores[2].toFixed(2)}; Quý III: {activeStaffAnnual.qScores[3].toFixed(2)})</td><td className="border border-slate-400 p-1.5 text-center">70,00</td><td className="border border-slate-400 p-1.5 text-center font-bold">{activeStaffAnnual.bYear.toFixed(2)}</td></tr>
                      <tr className="bg-slate-50 font-bold"><td className="border border-slate-400 p-1.5 text-center">3</td><td className="border border-slate-400 p-1.5">Tổng điểm theo dõi, đánh giá của năm (1 + 2)</td><td className="border border-slate-400 p-1.5 text-center">100,00</td><td className="border border-slate-400 p-1.5 text-center">{activeStaffAnnual.totalYear.toFixed(2)}</td></tr>
                    </tbody>
                  </table>
                  <p><strong>4. Ưu điểm:</strong> {bm01Notes[activeStaff.id]?.strengths || 'Chấp hành nghiêm quy chế chuyên môn, hoàn thành nhiệm vụ được giao.'}</p>
                  <p><strong>5. Hạn chế:</strong> {bm01Notes[activeStaff.id]?.weaknesses || 'Tiếp tục nâng cao ứng dụng học liệu số và sáng kiến.'}</p>
                  <p><strong>6. Mức tự xếp loại:</strong> {rankText(activeStaffAnnual.selfRank)}</p>
                  <p><strong>7. Hiệu trưởng quyết định xếp loại:</strong> <strong>{rankText(activeStaffAnnual.finalRank)}</strong></p>
                  <p><strong>8. Ý kiến nhận xét của cấp có thẩm quyền:</strong> {bm01Notes[activeStaff.id]?.leaderComment || `Nhất trí với kết quả ${activeStaffAnnual.totalYear.toFixed(2)}đ.`}</p>
                  <div className="grid grid-cols-2 text-center pt-6">
                    <div><strong>VIÊN CHỨC TỰ XẾP LOẠI</strong><br /><i>(Ký, ghi rõ họ tên)</i><br /><br /><br /><strong>{activeStaff.name}</strong></div>
                    <div><strong>HIỆU TRƯỞNG</strong><br /><i>(Ký, ghi rõ họ tên)</i><br /><br /><br /><strong>Đào Văn Duẩn</strong></div>
                  </div>
                </>
              ) : printModal === 'BM04' ? (
                <>
                  <div className="text-center"><div className="text-base font-bold uppercase">BẢNG THEO DÕI ĐIỂM CÁC KỲ VÀ TỔNG HỢP ĐIỂM NĂM (BIỂU MẪU 04)</div><div className="italic">{bm04Dept} – Năm học 2026 - 2027</div></div>
                  <table className="w-full border-collapse border border-slate-400">
                    <thead><tr className="bg-slate-100"><th className="border border-slate-400 p-1">TT</th><th className="border border-slate-400 p-1">Họ và tên</th><th className="border border-slate-400 p-1">B Q.I</th><th className="border border-slate-400 p-1">B Q.II</th><th className="border border-slate-400 p-1">B 06T</th><th className="border border-slate-400 p-1">B Q.III</th><th className="border border-slate-400 p-1">B năm</th><th className="border border-slate-400 p-1">A / 30</th><th className="border border-slate-400 p-1">Điểm năm</th></tr></thead>
                    <tbody>
                      {computedAnnual.list.filter((r) => r.dept === bm04Dept).map((r, i) => (
                        <tr key={r.id}>
                          <td className="border border-slate-400 p-1 text-center">{i + 1}</td>
                          <td className="border border-slate-400 p-1 font-bold">{r.name}</td>
                          <td className="border border-slate-400 p-1 text-center">{r.qScores[1].toFixed(2)}</td>
                          <td className="border border-slate-400 p-1 text-center">{r.qScores[2].toFixed(2)}</td>
                          <td className="border border-slate-400 p-1 text-center">{r.b6m.toFixed(2)}</td>
                          <td className="border border-slate-400 p-1 text-center">{r.qScores[3].toFixed(2)}</td>
                          <td className="border border-slate-400 p-1 text-center font-bold">{r.bYear.toFixed(2)}</td>
                          <td className="border border-slate-400 p-1 text-center">{r.scoreA.toFixed(2)}</td>
                          <td className="border border-slate-400 p-1 text-center font-bold">{r.totalYear.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </>
              ) : printModal === 'BM06' ? (
                <>
                  <div className="text-center"><div className="text-base font-bold uppercase">BẢNG TỔNG HỢP KẾT QUẢ XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC (BIỂU MẪU 06)</div><div className="italic">Năm học 2026 - 2027 (Tỷ lệ HTXS áp dụng: {quotaMode}%)</div></div>
                  <table className="w-full border-collapse border border-slate-400">
                    <thead><tr className="bg-slate-100"><th className="border border-slate-400 p-1">TT</th><th className="border border-slate-400 p-1">Họ và tên</th><th className="border border-slate-400 p-1">Tổ</th><th className="border border-slate-400 p-1">Nhóm</th><th className="border border-slate-400 p-1">Điểm năm</th><th className="border border-slate-400 p-1">Hiệu trưởng quyết định</th></tr></thead>
                    <tbody>
                      {computedAnnual.list.map((r, i) => (
                        <tr key={r.id}>
                          <td className="border border-slate-400 p-1 text-center">{i + 1}</td>
                          <td className="border border-slate-400 p-1 font-bold">{r.name}</td>
                          <td className="border border-slate-400 p-1">{r.dept}</td>
                          <td className="border border-slate-400 p-1 text-center">{r.group}</td>
                          <td className="border border-slate-400 p-1 text-center font-bold">{r.totalYear.toFixed(2)}</td>
                          <td className="border border-slate-400 p-1 font-bold">{rankText(r.finalRank)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </>
              ) : printModal === 'BM07' && activeStaff && activeStaffAnnual ? (
                <>
                  <div className="text-center"><div className="text-base font-bold uppercase">BẢNG CHẤM CHI TIẾT TIÊU CHÍ CHUNG CỦA VIÊN CHỨC (BIỂU MẪU 07)</div><div className="italic">Họ và tên: {activeStaff.name} • Tổ: {activeStaff.dept} • Năm học 2026 - 2027</div></div>
                  <table className="w-full border-collapse border border-slate-400">
                    <thead><tr className="bg-slate-100"><th className="border border-slate-400 p-1 w-12">Mã</th><th className="border border-slate-400 p-1">Nội dung Tiêu chí chung</th><th className="border border-slate-400 p-1 w-16">Tối đa</th><th className="border border-slate-400 p-1 w-20">Điểm đạt</th></tr></thead>
                    <tbody>
                      {CRITERIA_A_SCHEMA.map((c) => {
                        const val = evaluations[activeStaff.id]?.criteriaA?.[c.id];
                        const pts = c.isInnovation ? Number(val ?? 0) : round2(c.max * (val === 'TOT' ? 1 : val === 'KHA' ? 0.75 : val === 'DAT' ? 0.5 : 0));
                        return (
                          <tr key={c.id}>
                            <td className="border border-slate-400 p-1 text-center font-bold">{c.code}</td>
                            <td className="border border-slate-400 p-1">{c.label}</td>
                            <td className="border border-slate-400 p-1 text-center">{c.max}</td>
                            <td className="border border-slate-400 p-1 text-center font-bold">{pts.toFixed(2)}</td>
                          </tr>
                        );
                      })}
                      <tr className="bg-slate-50 font-bold"><td className="border border-slate-400 p-1 text-center" colSpan={2}>CỘNG TIÊU CHÍ CHUNG (A)</td><td className="border border-slate-400 p-1 text-center">30,00</td><td className="border border-slate-400 p-1 text-center">{activeStaffAnnual.scoreA.toFixed(2)}</td></tr>
                    </tbody>
                  </table>
                </>
              ) : (
                <>
                  <div className="text-center">
                    <div className="text-base font-bold uppercase">
                      {printModal === 'BM02' ? `PHIẾU GIAO NHIỆM VỤ QUÝ ${qNum} CHO VIÊN CHỨC (BIỂU MẪU 02)` : `BẢNG THEO DÕI VÀ TÍNH ĐIỂM QUÝ ${qNum} CỦA VIÊN CHỨC (BIỂU MẪU 03)`}
                    </div>
                    <div className="italic">Họ và tên: {activeStaff?.name} • Vị trí: {activeStaff?.vtvl} • {activeStaff?.dept}</div>
                  </div>
                  <table className="w-full border-collapse border border-slate-400">
                    <thead>
                      <tr className="bg-slate-100">
                        <th className="border border-slate-400 p-1 w-10">TT</th>
                        <th className="border border-slate-400 p-1 w-16">Trục/Mã</th>
                        <th className="border border-slate-400 p-1">Sản phẩm, công việc & Minh chứng</th>
                        <th className="border border-slate-400 p-1 w-16">Giao</th>
                        {printModal === 'BM03' && (
                          <>
                            <th className="border border-slate-400 p-1 w-16">KPI%</th>
                            <th className="border border-slate-400 p-1 w-16">Đạt</th>
                          </>
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {activeTasks.map((t, idx) => {
                        const validEv = (t.evidenceFiles || []).length > 0;
                        const eK = calcKPI(t.evalSL, t.evalCL, t.evalTD, validEv);
                        const eP = calcTaskPts(t.assigned, eK);
                        const evNames = (t.evidenceFiles || []).map((f) => f.name).join(', ') || 'Hồ sơ điện tử theo quy định';
                        return (
                          <tr key={t.id}>
                            <td className="border border-slate-400 p-1 text-center">{idx + 1}</td>
                            <td className="border border-slate-400 p-1 text-center font-bold">{t.axis}/{t.code}</td>
                            <td className="border border-slate-400 p-1">{t.name}<div className="text-[10px] text-slate-600">Tệp MC: {evNames}</div></td>
                            <td className="border border-slate-400 p-1 text-center">{Number(t.assigned).toFixed(2)}</td>
                            {printModal === 'BM03' && (
                              <>
                                <td className="border border-slate-400 p-1 text-center">{eK.toFixed(1)}%</td>
                                <td className="border border-slate-400 p-1 text-center font-bold">{eP.toFixed(2)}</td>
                              </>
                            )}
                          </tr>
                        );
                      })}
                      <tr className="bg-slate-50 font-bold">
                        <td className="border border-slate-400 p-1 text-center" colSpan={3}>TỔNG ĐIỂM QUÝ {qNum} ({rankText(qTotals.level)})</td>
                        <td className="border border-slate-400 p-1 text-center">{qTotals.assigned.toFixed(2)}</td>
                        {printModal === 'BM03' && (
                          <>
                            <td className="border border-slate-400 p-1 text-center">—</td>
                            <td className="border border-slate-400 p-1 text-center">{qTotals.evalPts.toFixed(2)}</td>
                          </>
                        )}
                      </tr>
                    </tbody>
                  </table>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL XEM TRƯỚC & TẢI TỆP MINH CHỨNG TRỰC TIẾP */}
      {evidencePreviewModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 flex items-center justify-center p-4 print:hidden">
          <div className="bg-white rounded-xl max-w-3xl w-full shadow-2xl overflow-hidden text-xs">
            <div className="px-5 py-3.5 bg-[#1e3a5f] text-white flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0">
                <FileCheck2 className="w-4 h-4 text-emerald-300 shrink-0" />
                <span className="font-bold truncate">{evidencePreviewModal.file.name}</span>
              </div>
              <button onClick={() => setEvidencePreviewModal(null)} className="p-1 hover:bg-white/10 rounded"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-5 space-y-3">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div><strong>Viên chức:</strong> {evidencePreviewModal.staffName} • <strong>Mã việc:</strong> {evidencePreviewModal.taskCode}</div>
                  <div className="text-slate-500 mt-0.5">Dung lượng: <strong>{formatFileSize(evidencePreviewModal.file.size)}</strong> • Ngày tải lên: <strong>{evidencePreviewModal.file.uploadedAt}</strong></div>
                </div>
                {(evidencePreviewModal.file.url || evidencePreviewModal.file.dataUrl) && (
                  <a
                    href={evidencePreviewModal.file.url || evidencePreviewModal.file.dataUrl}
                    target="_blank"
                    rel="noreferrer"
                    download={evidencePreviewModal.file.name}
                    className="px-3 py-1.5 rounded-lg bg-[#2563eb] hover:bg-blue-700 text-white font-bold inline-flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5" /> Tải / Mở tệp gốc
                  </a>
                )}
              </div>

              {evidencePreviewModal.file.dataUrl && evidencePreviewModal.file.type?.startsWith('image/') ? (
                <div className="border border-slate-200 rounded-lg p-2 bg-slate-100 flex justify-center max-h-[60vh] overflow-auto">
                  <img src={evidencePreviewModal.file.dataUrl} alt={evidencePreviewModal.file.name} className="max-w-full h-auto rounded" />
                </div>
              ) : evidencePreviewModal.file.dataUrl && evidencePreviewModal.file.type === 'application/pdf' ? (
                <iframe
                  src={evidencePreviewModal.file.dataUrl}
                  title={evidencePreviewModal.file.name}
                  className="w-full h-[60vh] rounded-lg border border-slate-200"
                />
              ) : (
                <div className="p-6 rounded-lg border border-dashed border-slate-300 bg-slate-50 text-center text-slate-600 space-y-2">
                  <Paperclip className="w-8 h-8 text-blue-500 mx-auto" />
                  <div className="font-bold text-slate-800">{evidencePreviewModal.file.name}</div>
                  <p>
                    {evidencePreviewModal.file.url
                      ? 'Tệp minh chứng này đã được lưu trên Google Drive của Trường. Bấm "Tải / Mở tệp gốc" ở trên để xem chi tiết.'
                      : 'Tệp minh chứng mẫu/tệp Office đã được xác nhận đính kèm hợp lệ trong hồ sơ.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL NHẬP NHANH PHÂN CÔNG CHUYÊN MÔN & GVCN TỪ EXCEL (PHÂN BIỆT TRÙNG TÊN THEO MÔN DẠY) */}
      {homeroomModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto print:hidden">
          <div className="bg-white rounded-xl max-w-4xl w-full shadow-2xl overflow-hidden text-xs">
            <div className="px-5 py-3.5 bg-[#1e3a5f] text-white flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-sm">
                <Users className="w-4 h-4 text-amber-300" /> Nhập Bảng Phân công Chuyên môn & GVCN từ Excel (Phân biệt trùng tên theo Môn dạy)
              </div>
              <button onClick={() => setHomeroomModalOpen(false)} className="p-1 hover:bg-white/10 rounded"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-5 space-y-3 max-h-[82vh] overflow-y-auto">
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 text-slate-700 space-y-1">
                <div className="font-bold text-[#1e3a5f]">Cách thao tác chuẩn xác (Tự động phân biệt giáo viên trùng tên qua cột Môn dạy):</div>
                <p>1. Mở tệp <strong><code>bang_phan_cong_giang_day.xls</code></strong>, bôi đen các cột theo thứ tự: <strong><code>Họ và tên | Môn dạy | Các lớp giảng dạy | Số tiết/tuần | Lớp CN (nếu có)</code></strong> rồi nhấn <strong><code>Ctrl + C</code></strong>.</p>
                <p>2. Dán (<strong><code>Ctrl + V</code></strong>) vào ô bên dưới và kiểm tra ngay <strong>Bảng đối chiếu khớp dữ liệu</strong> trước khi bấm Áp dụng.</p>
              </div>
              <textarea
                rows={6}
                value={bulkHomeroomText}
                onChange={(e) => setBulkHomeroomText(e.target.value)}
                placeholder={"Dán trực tiếp từ Excel vào đây, ví dụ:\nNguyễn Thị Ngọc\tTin học\t10A1, 10A2, 10A3\t17\t10A1\nTrần Thị Minh Ngọc\tToán\t12A1, 12A2\t14\t12A1\nVũ Thị Minh Ngọc\tLý\t11A3, 11A4, 11A5\t17\t"}
                className="w-full rounded-lg border border-slate-300 p-3 font-mono text-xs focus:border-[#2563eb] focus:outline-none"
              />

              {parsedPccmPreview.length > 0 && (
                <div className="space-y-1.5">
                  <div className="font-bold text-[#1e3a5f]">
                    Kết quả đối chiếu tự động ({parsedPccmPreview.filter((x) => x.matchedStaff).length}/{parsedPccmPreview.length} dòng khớp thành công):
                  </div>
                  <div className="border border-slate-200 rounded-lg overflow-x-auto max-h-56">
                    <table className="w-full text-left border-collapse">
                      <thead className="bg-slate-100 border-b border-slate-200 font-bold text-slate-700">
                        <tr>
                          <th className="px-2.5 py-1.5 w-10 text-center">Dòng</th>
                          <th className="px-2.5 py-1.5">CBGV khớp trong hệ thống</th>
                          <th className="px-2.5 py-1.5 text-center">Môn dạy</th>
                          <th className="px-2.5 py-1.5">Tổ</th>
                          <th className="px-2.5 py-1.5">Lớp giảng dạy</th>
                          <th className="px-2.5 py-1.5 text-center">Số tiết</th>
                          <th className="px-2.5 py-1.5 text-center">Lớp CN</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {parsedPccmPreview.map((r) => (
                          <tr key={r.rowIdx} className={r.matchedStaff ? 'bg-white' : 'bg-rose-50'}>
                            <td className="px-2.5 py-1 text-center">{r.rowIdx}</td>
                            <td className="px-2.5 py-1 font-bold">
                              {r.matchedStaff ? (
                                <span className="text-slate-800">
                                  {r.matchedStaff.name}
                                  {r.disambiguatedBySubject && (
                                    <span className="ml-1.5 px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px]">Khớp theo Môn</span>
                                  )}
                                </span>
                              ) : (
                                <span className="text-rose-600">Chưa khớp: {r.rawLine}</span>
                              )}
                            </td>
                            <td className="px-2.5 py-1 text-center font-semibold text-blue-700">{r.matchedStaff?.subject || '—'}</td>
                            <td className="px-2.5 py-1 text-slate-500">{r.matchedStaff?.dept || '—'}</td>
                            <td className="px-2.5 py-1 font-medium">{r.classesText || '—'}</td>
                            <td className="px-2.5 py-1 text-center">{r.weeklyPeriods || '—'}</td>
                            <td className="px-2.5 py-1 text-center font-bold text-indigo-700">{r.homeroomClass || 'Không CN'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-1">
                <button onClick={() => setHomeroomModalOpen(false)} className="px-3.5 py-2 rounded-lg border border-slate-300 font-semibold hover:bg-slate-50">Đóng</button>
                <button onClick={handleBulkImportHomeroom} className="px-4 py-2 rounded-lg bg-[#1e3a5f] hover:bg-[#162d4a] text-white font-bold">
                  Áp dụng Phân công Chuyên môn cho toàn trường
                </button>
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
