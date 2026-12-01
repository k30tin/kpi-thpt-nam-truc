import React, { useState, useMemo } from 'react';
import {
  LayoutDashboard,
  ClipboardCheck,
  Award,
  Building2,
  Users,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Printer,
  Plus,
  Trash2,
  Save,
  Calendar,
  ChevronRight,
  ShieldAlert,
  Search,
  UserCog,
  X,
  FileSpreadsheet,
  Download,
  FileText,
  FolderOpen,
  Sparkles,
  RotateCcw
} from 'lucide-react';

// ============================================================================
// 1. DỮ LIỆU THỰC TẾ 84 NHÂN SỰ TRƯỜNG THPT NAM TRỰC (NĂM HỌC 2026 - 2027)
// ============================================================================

const STAFF_DATA = [
  // Ban Giám hiệu (3)
  { id: 1, name: 'Đào Văn Duẩn', role: 'HT', subject: 'CBQL', dept: 'Ban Giám hiệu', group: 'HT', vtvl: 'Hiệu trưởng (VCQL 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 2, name: 'Nguyễn Văn Nam', role: 'PHT', subject: 'CBQL', dept: 'Ban Giám hiệu', group: '1', vtvl: 'Phó Hiệu trưởng (VCQL 02/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 3, name: 'Nguyễn Thị Nhàn', role: 'PHT', subject: 'CBQL', dept: 'Ban Giám hiệu', group: '1', vtvl: 'Phó Hiệu trưởng (VCQL 02/GD-THPT)', rankLevel: 'Bậc 4' },

  // Tổ Toán - Tin (13)
  { id: 63, name: 'Đỗ Hải Thu', role: 'TTCM', subject: 'Toán', dept: 'Tổ Toán - Tin', group: '1', vtvl: 'Tổ trưởng CM - Toán (VCQL 03/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 56, name: 'Hoàng Quốc Việt', role: 'TPCM', subject: 'Tin học', dept: 'Tổ Toán - Tin', group: '1', vtvl: 'Phó Tổ trưởng CM - Tin học (VCQL 04/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 64, name: 'Bùi Thị Thủy', role: 'TPCM', subject: 'Toán', dept: 'Tổ Toán - Tin', group: '1', vtvl: 'Phó Tổ trưởng CM - Toán (VCQL 04/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 53, name: 'Đặng Quang Bốn', role: 'TKHĐ', subject: 'Tin học', dept: 'Tổ Toán - Tin', group: '2', vtvl: 'GV Tin học - TKHĐ (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 54, name: 'Nguyễn Thị Ngọc', role: 'Giáo viên', subject: 'Tin học', dept: 'Tổ Toán - Tin', group: '2', vtvl: 'GV Tin học (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 55, name: 'Nguyễn Thị Thanh', role: 'Giáo viên', subject: 'Tin học', dept: 'Tổ Toán - Tin', group: '2', vtvl: 'GV Tin học (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 57, name: 'Đàm Thuý Vinh', role: 'Giáo viên', subject: 'Tin học', dept: 'Tổ Toán - Tin', group: '2', vtvl: 'GV Tin học (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 58, name: 'Vũ Đức Đoàn', role: 'Giáo viên', subject: 'Toán', dept: 'Tổ Toán - Tin', group: '2', vtvl: 'GV Toán (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 59, name: 'Đoàn Thị Hậu', role: 'Giáo viên', subject: 'Toán', dept: 'Tổ Toán - Tin', group: '2', vtvl: 'GV Toán (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 60, name: 'Tô Thị Huệ', role: 'Giáo viên', subject: 'Toán', dept: 'Tổ Toán - Tin', group: '2', vtvl: 'GV Toán (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 61, name: 'Trần Thị Minh Ngọc', role: 'Giáo viên', subject: 'Toán', dept: 'Tổ Toán - Tin', group: '2', vtvl: 'GV Toán (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 62, name: 'Cao Thị Thắm', role: 'Giáo viên', subject: 'Toán', dept: 'Tổ Toán - Tin', group: '2', vtvl: 'GV Toán (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 65, name: 'Trần Thanh Tùng', role: 'Giáo viên', subject: 'Toán', dept: 'Tổ Toán - Tin', group: '2', vtvl: 'GV Toán (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },

  // Tổ Ngữ văn (12)
  { id: 74, name: 'Trần Thị Thìn', role: 'TTCM', subject: 'Văn', dept: 'Tổ Ngữ văn', group: '1', vtvl: 'Tổ trưởng CM - Văn (VCQL 03/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 66, name: 'Mai Thu Đông', role: 'Giáo viên', subject: 'Văn', dept: 'Tổ Ngữ văn', group: '2', vtvl: 'GV Văn (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 67, name: 'Vũ Thị Hiền', role: 'Giáo viên', subject: 'Văn', dept: 'Tổ Ngữ văn', group: '2', vtvl: 'GV Văn (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 68, name: 'Nguyễn Thị Hoa', role: 'Giáo viên', subject: 'Văn', dept: 'Tổ Ngữ văn', group: '2', vtvl: 'GV Văn (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 69, name: 'Vũ Thị Hoài', role: 'Giáo viên', subject: 'Văn', dept: 'Tổ Ngữ văn', group: '2', vtvl: 'GV Văn (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 70, name: 'Lê Kiêm Huyền', role: 'Giáo viên', subject: 'Văn', dept: 'Tổ Ngữ văn', group: '2', vtvl: 'GV Văn (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 71, name: 'Trần Thị Khánh Linh', role: 'Giáo viên', subject: 'Văn', dept: 'Tổ Ngữ văn', group: '2', vtvl: 'GV Văn (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 72, name: 'Trần Thị Xuân Nhiệm', role: 'Giáo viên', subject: 'Văn', dept: 'Tổ Ngữ văn', group: '2', vtvl: 'GV Văn (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 73, name: 'Lương Thị Phương', role: 'Giáo viên', subject: 'Văn', dept: 'Tổ Ngữ văn', group: '2', vtvl: 'GV Văn (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 75, name: 'Lê Thị Ánh Tuyết', role: 'Giáo viên', subject: 'Văn', dept: 'Tổ Ngữ văn', group: '2', vtvl: 'GV Văn (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 76, name: 'Nguyễn Thị Vân', role: 'Giáo viên', subject: 'Văn', dept: 'Tổ Ngữ văn', group: '2', vtvl: 'GV Văn (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 80, name: 'Vũ Thị Minh Nguyệt', role: 'Nhân viên', subject: 'TV', dept: 'Tổ Ngữ văn', group: '3', vtvl: 'Thư viện viên (VCHT07/GD-THPT)', rankLevel: 'Bậc 3' },

  // Tổ Tiếng Anh (8)
  { id: 46, name: 'Trần Thị Hạnh', role: 'TTCM', subject: 'Anh', dept: 'Tổ Tiếng Anh', group: '1', vtvl: 'Tổ trưởng CM - Anh (VCQL 03/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 45, name: 'Nguyễn Ngọc Hà', role: 'Giáo viên', subject: 'Anh', dept: 'Tổ Tiếng Anh', group: '2', vtvl: 'GV Anh (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 47, name: 'Trần Thị Hải Ly', role: 'Giáo viên', subject: 'Anh', dept: 'Tổ Tiếng Anh', group: '2', vtvl: 'GV Anh (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 48, name: 'Trần Thanh Mai', role: 'Giáo viên', subject: 'Anh', dept: 'Tổ Tiếng Anh', group: '2', vtvl: 'GV Anh (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 49, name: 'Trần Thị Nhung', role: 'Giáo viên', subject: 'Anh', dept: 'Tổ Tiếng Anh', group: '2', vtvl: 'GV Anh (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 50, name: 'Nguyễn Thị Mai Thu', role: 'Giáo viên', subject: 'Anh', dept: 'Tổ Tiếng Anh', group: '2', vtvl: 'GV Anh (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 51, name: 'Nguyễn Thị Thư', role: 'Giáo viên', subject: 'Anh', dept: 'Tổ Tiếng Anh', group: '2', vtvl: 'GV Anh (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 52, name: 'Vũ Thị Thúy', role: 'Giáo viên', subject: 'Anh', dept: 'Tổ Tiếng Anh', group: '2', vtvl: 'GV Anh (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },

  // Tổ Vật lý - Công nghệ (13)
  { id: 21, name: 'Đoàn Văn Doanh', role: 'TTCM', subject: 'Lý', dept: 'Tổ Vật lý - Công nghệ', group: '1', vtvl: 'Tổ trưởng CM - Lý (VCQL 03/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 4, name: 'Đoàn Văn Ngư', role: 'BTĐ', subject: 'CN', dept: 'Tổ Vật lý - Công nghệ', group: '2', vtvl: 'GV CN - BTĐ (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 5, name: 'Đoàn Thị Phương', role: 'Giáo viên', subject: 'CN', dept: 'Tổ Vật lý - Công nghệ', group: '2', vtvl: 'GV CN (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 20, name: 'Nguyễn Thị Bích', role: 'Giáo viên', subject: 'Lý', dept: 'Tổ Vật lý - Công nghệ', group: '2', vtvl: 'GV Lý (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 22, name: 'Vũ Hữu Ích', role: 'Giáo viên', subject: 'Lý', dept: 'Tổ Vật lý - Công nghệ', group: '2', vtvl: 'GV Lý (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 23, name: 'Đoàn Thị Mơ', role: 'Giáo viên', subject: 'Lý', dept: 'Tổ Vật lý - Công nghệ', group: '2', vtvl: 'GV Lý (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 24, name: 'Trần Thị Ngân', role: 'Giáo viên', subject: 'Lý', dept: 'Tổ Vật lý - Công nghệ', group: '2', vtvl: 'GV Lý (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 25, name: 'Vũ Thị Minh Ngọc', role: 'Giáo viên', subject: 'Lý', dept: 'Tổ Vật lý - Công nghệ', group: '2', vtvl: 'GV Lý (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 26, name: 'Nguyễn Thị Phượng', role: 'Giáo viên', subject: 'Lý', dept: 'Tổ Vật lý - Công nghệ', group: '2', vtvl: 'GV Lý (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 27, name: 'Nguyễn Lệ Thủy', role: 'Giáo viên', subject: 'Lý', dept: 'Tổ Vật lý - Công nghệ', group: '2', vtvl: 'GV Lý (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 28, name: 'Trần Văn Toan', role: 'Giáo viên', subject: 'Lý', dept: 'Tổ Vật lý - Công nghệ', group: '2', vtvl: 'GV Lý (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 29, name: 'Trần Thị Xuyến', role: 'Giáo viên', subject: 'Lý', dept: 'Tổ Vật lý - Công nghệ', group: '2', vtvl: 'GV Lý (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 77, name: 'Bùi Thu Hà', role: 'Nhân viên', subject: 'TB', dept: 'Tổ Vật lý - Công nghệ', group: '3', vtvl: 'Thiết bị, thí nghiệm (VCHT04/GD-THPT)', rankLevel: 'Bậc 3' },

  // Tổ Hóa - Sinh (12)
  { id: 15, name: 'Trần Thị Dừa', role: 'TTCM', subject: 'Hóa', dept: 'Tổ Hóa - Sinh', group: '1', vtvl: 'Tổ trưởng CM - Hóa (VCQL 03/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 30, name: 'Trần Văn Chiêm', role: 'TPCM', subject: 'Sinh', dept: 'Tổ Hóa - Sinh', group: '1', vtvl: 'Phó Tổ trưởng CM - Sinh (VCQL 04/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 13, name: 'Vũ Ngọc Ánh', role: 'Giáo viên', subject: 'Hóa', dept: 'Tổ Hóa - Sinh', group: '2', vtvl: 'GV Hóa (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 14, name: 'Hoàng Văn Đoàn', role: 'Giáo viên', subject: 'Hóa', dept: 'Tổ Hóa - Sinh', group: '2', vtvl: 'GV Hóa (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 16, name: 'Trần Thị Dung', role: 'Giáo viên', subject: 'Hóa', dept: 'Tổ Hóa - Sinh', group: '2', vtvl: 'GV Hóa (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 17, name: 'Triệu Thị Hảo', role: 'Giáo viên', subject: 'Hóa', dept: 'Tổ Hóa - Sinh', group: '2', vtvl: 'GV Hóa (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 18, name: 'Trương Thị Nga', role: 'Giáo viên', subject: 'Hóa', dept: 'Tổ Hóa - Sinh', group: '2', vtvl: 'GV Hóa (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 19, name: 'Trần Văn Ngọc', role: 'Giáo viên', subject: 'Hóa', dept: 'Tổ Hóa - Sinh', group: '2', vtvl: 'GV Hóa (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 31, name: 'Đặng Thị Huệ', role: 'Giáo viên', subject: 'Sinh', dept: 'Tổ Hóa - Sinh', group: '2', vtvl: 'GV Sinh (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 32, name: 'Vũ Thị Nhàn', role: 'Giáo viên', subject: 'Sinh', dept: 'Tổ Hóa - Sinh', group: '2', vtvl: 'GV Sinh (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 33, name: 'Nguyễn Như Quỳnh', role: 'Giáo viên', subject: 'Sinh', dept: 'Tổ Hóa - Sinh', group: '2', vtvl: 'GV Sinh (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 34, name: 'Trần Thị Tho', role: 'Giáo viên', subject: 'Sinh', dept: 'Tổ Hóa - Sinh', group: '2', vtvl: 'GV Sinh (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },

  // Tổ Sử - Địa - GDKT&PL - TD - QPAN (17)
  { id: 35, name: 'Nguyễn Thị Thu Hương', role: 'TTCM', subject: 'Sử', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '1', vtvl: 'Tổ trưởng CM - Sử (VCQL 03/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 7, name: 'Trần Quang Phụng', role: 'TPCM', subject: 'Địa', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '1', vtvl: 'Phó Tổ trưởng CM - Địa (VCQL 04/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 40, name: 'Trần Công Đắc', role: 'TPCM', subject: 'GDTC', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '1', vtvl: 'Phó Tổ trưởng CM - GDTC (VCQL 04/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 6, name: 'Lưu Thị Nga', role: 'Giáo viên', subject: 'Địa', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV Địa (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 8, name: 'Nguyễn Thị Trang', role: 'Giáo viên', subject: 'Địa', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV Địa (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 9, name: 'Đoàn Thị Hoa', role: 'Giáo viên', subject: 'GDQP', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV GDQP (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 10, name: 'Lê Xuân Tiến', role: 'NTCM', subject: 'GDQP', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV GDQP - NTCM (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 11, name: 'Vũ Thị Hồng Gấm', role: 'Giáo viên', subject: 'KT&PL', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV KT&PL (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 12, name: 'Phạm Thị Loan', role: 'NTCM', subject: 'KT&PL', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV KT&PL - NTCM (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 36, name: 'Lê Thị Mây', role: 'Giáo viên', subject: 'Sử', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV Sử (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 37, name: 'Trần Thị Phương Thảo', role: 'Giáo viên', subject: 'Sử', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV Sử (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 38, name: 'Lê Thị Xuân Thu', role: 'Giáo viên', subject: 'Sử', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV Sử (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 39, name: 'Đỗ Thị Yến', role: 'Giáo viên', subject: 'Sử', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV Sử (CMNV 01/GD-THPT)', rankLevel: 'Bậc 4' },
  { id: 41, name: 'Đoàn Văn Hiện', role: 'Giáo viên', subject: 'GDTC', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV GDTC (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 42, name: 'Đỗ Văn Ngợi', role: 'Giáo viên', subject: 'GDTC', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV GDTC (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 43, name: 'Mai Thị Thanh', role: 'Giáo viên', subject: 'GDTC', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV GDTC (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 44, name: 'Trần Thị Thanh Thúy', role: 'Giáo viên', subject: 'GDTC', dept: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', group: '2', vtvl: 'GV GDTC (CMNV 01/GD-THPT)', rankLevel: 'Bậc 3' },

  // Tổ Văn phòng (6)
  { id: 83, name: 'Lê Thị Thịnh', role: 'TTVP', subject: 'KT', dept: 'Tổ Văn phòng', group: '1', vtvl: 'Tổ trưởng Tổ VP - Kế toán (VCQL 03/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 81, name: 'Vũ Thị Phượng', role: 'Nhân viên', subject: 'Y tế', dept: 'Tổ Văn phòng', group: '3', vtvl: 'Y tế trường học (VCHT06/GD-THPT)', rankLevel: 'Bậc 2' },
  { id: 78, name: 'Nguyễn Thị Mai', role: 'Nhân viên', subject: 'VT, TQ', dept: 'Tổ Văn phòng', group: '3', vtvl: 'Văn thư kiêm Thủ quỹ (VCHT14/GD-THPT)', rankLevel: 'Bậc 3' },
  { id: 79, name: 'Trần Văn Năm', role: 'Nhân viên', subject: 'BV', dept: 'Tổ Văn phòng', group: 'HĐ', vtvl: 'Bảo vệ (HĐLĐ)', rankLevel: 'HĐLĐ' },
  { id: 84, name: 'Lê Anh Vũ', role: 'Nhân viên', subject: 'BV', dept: 'Tổ Văn phòng', group: 'HĐ', vtvl: 'Bảo vệ (HĐLĐ)', rankLevel: 'HĐLĐ' },
  { id: 82, name: 'Đặng Tất Thắng', role: 'Nhân viên', subject: 'Phục vụ', dept: 'Tổ Văn phòng', group: 'HĐ', vtvl: 'Phục vụ (HĐLĐ)', rankLevel: 'HĐLĐ' },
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

// Bảng 1.5 chính xác theo Quy chế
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

const STORAGE_KEY = 'namtruc_kpi_2026_2027_v2';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [viewRole, setViewRole] = useState('Hiệu trưởng');
  const [quotaMode, setQuotaMode] = useState(20);

  const loadSaved = (key, fallbackFn) => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed[key]) return parsed[key];
      }
    } catch (e) {
      // ignore storage errors
    }
    return fallbackFn();
  };

  const [evaluations, setEvaluations] = useState(() => loadSaved('evaluations', createInitialEvaluations));
  const [deptEvals, setDeptEvals] = useState(() => loadSaved('deptEvals', createInitialDeptEvaluations));
  const [meetings, setMeetings] = useState(() => loadSaved('meetings', createInitialMeetings));
  const [bm01Notes, setBm01Notes] = useState(() => loadSaved('bm01Notes', () => ({})));
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [toast, setToast] = useState(null);

  React.useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ evaluations, deptEvals, meetings, bm01Notes })
      );
    } catch (e) {
      // ignore quota errors
    }
  }, [evaluations, deptEvals, meetings, bm01Notes]);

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
    setResetConfirmOpen(false);
    showToast('Đã khôi phục toàn bộ dữ liệu gốc năm học 2026 - 2027!');
  };

  // State Phân hệ 2 (KPI Quý)
  const [qDept, setQDept] = useState('Tổ Sử - Địa - GDKT&PL - TD - QPAN');
  const [qStaffId, setQStaffId] = useState(39);
  const [qNum, setQNum] = useState(2);

  // State Phân hệ 3 (BM 07, 01, 04, 06)
  const [annualSubTab, setAnnualSubTab] = useState('bm06'); // 'bm07' | 'bm04' | 'bm06' | 'bm01'
  const [bm04Dept, setBm04Dept] = useState('Tổ Sử - Địa - GDKT&PL - TD - QPAN');
  const [filterGroup, setFilterGroup] = useState('ALL');
  const [filterDept, setFilterDept] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // State Phân hệ 4 (Biểu mẫu 05 - Biên bản họp tổ)
  const [meetingDept, setMeetingDept] = useState('Tổ Sử - Địa - GDKT&PL - TD - QPAN');

  // State Phân hệ 5 (Đánh giá Tổ TC-01..TC-06)
  const [selectedDeptName, setSelectedDeptName] = useState('Tổ Sử - Địa - GDKT&PL - TD - QPAN');
  const [deptSubTab, setDeptSubTab] = useState('tc01_03'); // 'tc01_03' | 'tc04' | 'tc06_02' | 'tc05'

  // Modals
  const [exportCenterOpen, setExportCenterOpen] = useState(false);
  const [printModal, setPrintModal] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  // ==========================================================================
  // TÍNH TOÁN REAL-TIME KẾT QUẢ 07 TỔ (TC-05, TC-06)
  // ==========================================================================

  const computedDepts = useMemo(() => {
    const out = {};
    const rawList = DEPARTMENTS.map((dept) => {
      const ev = deptEvals[dept.name];
      let sumA = 0;
      DEPT_CRITERIA_A.forEach((c) => {
        sumA = round2(sumA + (2 * (ev.scoresA[c.id] ?? 0)) / 4);
      });

      let sumB1_1 = 0;
      let onTimeCount = 0;
      let exceededCount = 0;
      ev.tasksB1.forEach((t) => {
        sumB1_1 = round2(sumB1_1 + Number(ev.useCol25 ? t.achieved25 : t.achieved30));
        if (t.onTime) onTimeCount += 1;
        if (t.exceeded) exceededCount += 1;
      });

      const sumB1_2 = ev.useCol25 ? round2(ev.b1_2) : 0;
      const sumB1 = round2(sumB1_1 + sumB1_2);
      const b2_2 = calcB22FromSatisfaction(ev.satisfactionPct);
      const sumB2 = round2(Number(ev.b2_1) + b2_2 + Number(ev.b2_3));
      const sumB3 = round2(Number(ev.b3_1) + Number(ev.b3_2));
      const sumB4 = round2(Number(ev.b4_1) + Number(ev.b4_2) + Number(ev.b4_3));
      const sumB = round2(sumB1 + sumB2 + sumB3 + sumB4);
      const total = round2(sumA + sumB);

      const totalTasks = ev.tasksB1.length;
      const allOnTime = onTimeCount === totalTasks;
      const exceededRatio = totalTasks > 0 ? exceededCount / totalTasks : 0;
      const meetsHTXS = total >= 90 && allOnTime && exceededRatio >= 0.3;

      let baseRank = total < 50 ? 'KHT' : total < 70 ? 'HT' : 'HTT';

      return {
        deptName: dept.name,
        sumA, sumB1_1, sumB1_2, sumB1, b2_2, sumB2, sumB3, sumB4, sumB, total,
        totalTasks, onTimeCount, exceededCount, exceededRatio, allOnTime, meetsHTXS,
        rank: baseRank,
        note: '',
      };
    });

    // Điều 11: Trường có 07 tổ -> tối đa 01 tổ Hoàn thành xuất sắc nhiệm vụ
    const htxsCandidates = rawList
      .filter((d) => d.meetsHTXS)
      .sort((a, b) => b.total - a.total || b.sumB - a.sumB || b.exceededRatio - a.exceededRatio);

    htxsCandidates.forEach((cand, idx) => {
      if (idx === 0) {
        cand.rank = 'HTXS';
        cand.note = 'Đạt trần tối đa 01 tổ HTXS';
      } else {
        cand.rank = 'HTT';
        cand.note = 'Đủ điểm nhưng vượt trần 01 tổ HTXS (Điều 11)';
      }
    });

    rawList.forEach((d) => {
      out[d.deptName] = d;
    });
    return out;
  }, [deptEvals]);

  // ==========================================================================
  // TÍNH TOÁN REAL-TIME KẾT QUẢ 83 VIÊN CHỨC (BM 04 & BM 06)
  // ==========================================================================

  const computedAnnual = useMemo(() => {
    const list = STAFF_DATA.filter((s) => s.group !== 'HT').map((staff) => {
      const ev = evaluations[staff.id];
      const qScores = {};
      const qLevels = {};
      let totalTasks = 0;
      let exceededTasks = 0;
      let allT1Done = true;
      let hasZeroKPI = false;

      [1, 2, 3].forEach((q) => {
        let sumB = 0;
        (ev.quarters[q] || []).forEach((t) => {
          const kpi = calcKPI(t.evalSL, t.evalCL, t.evalTD, t.hasEvidence);
          const pts = calcTaskPts(t.assigned, kpi);
          sumB = round2(sumB + pts);
          totalTasks += 1;
          if (t.hasEvidence && (Number(t.evalCL) >= 100 || Number(t.evalTD) >= 100)) exceededTasks += 1;
          if (kpi === 0) hasZeroKPI = true;
          if (t.axis === 'T1' && (kpi === 0 || Number(t.evalSL) < 100)) allT1Done = false;
        });
        if (ev.overrideQ && ev.overrideQ[q] !== null && ev.overrideQ[q] !== '') {
          sumB = round2(Number(ev.overrideQ[q]));
        }
        qScores[q] = sumB;
        qLevels[q] = getQuarterLevel(sumB);
      });

      const b6m = round2((qScores[1] + qScores[2]) / 2);
      const bYear = round2((qScores[1] + qScores[2] + qScores[3]) / 3);

      let scoreA = 0;
      let innovationPts = 0;
      let hasLowCritA = false;
      CRITERIA_A_SCHEMA.forEach((c) => {
        const val = ev.criteriaA[c.id];
        if (c.isInnovation) {
          innovationPts = Number(val) || 0;
          scoreA = round2(scoreA + innovationPts);
        } else {
          if (val === 'DAT' || val === 'CHUA_DAT') hasLowCritA = true;
          const mult = val === 'TOT' ? 1 : val === 'KHA' ? 0.75 : val === 'DAT' ? 0.5 : 0;
          scoreA = round2(scoreA + round2(c.max * mult));
        }
      });

      const totalYear = round2(scoreA + bYear);
      const exceededRatio = totalTasks > 0 ? exceededTasks / totalTasks : 0;
      const hasKHTQuarter = qLevels[1] === 'KHT' || qLevels[2] === 'KHT' || qLevels[3] === 'KHT';

      const isDeptHead = staff.role === 'TTCM' || staff.role === 'TTVP';
      const deptRank = isDeptHead && computedDepts[staff.dept] ? computedDepts[staff.dept].rank : 'HTXS';
      const blockedByDeptRank = isDeptHead && deptRank !== 'HTXS';

      const eligibleHTXS =
        totalYear >= 90 &&
        scoreA >= 27 &&
        !hasLowCritA &&
        allT1Done &&
        !hasZeroKPI &&
        exceededRatio >= 0.3 &&
        !hasKHTQuarter &&
        !blockedByDeptRank;

      let baseRank = totalYear < 50 ? 'KHT' : totalYear < 70 ? 'HT' : 'HTT';

      return {
        ...staff,
        rankLevel: ev.rankLevel || staff.rankLevel,
        qScores, qLevels, b6m, bYear, scoreA, totalYear, innovationPts,
        hasLowCritA, allT1Done, hasZeroKPI,
        exceededTasks, totalTasks, exceededRatio, hasKHTQuarter,
        isDeptHead, deptRank, blockedByDeptRank,
        eligibleHTXS,
        selfRank: eligibleHTXS ? 'HTXS' : baseRank,
        finalRank: baseRank,
        noteStatus: blockedByDeptRank && totalYear >= 90 ? `Bị chặn bởi mức của ${staff.dept} (${deptRank})` : '',
      };
    });

    const divisor = quotaMode === 25 ? 5 : 6;
    const groupCaps = {};

    ['1', '2', '3'].forEach((grp) => {
      const members = list.filter((m) => m.group === grp);
      const validN = members.filter((m) => m.totalYear >= 70 && m.finalRank !== 'KHT').length;
      const cap = Math.floor(validN / divisor);
      const candidates = members
        .filter((m) => m.eligibleHTXS)
        .sort((a, b) =>
          b.totalYear - a.totalYear ||
          b.bYear - a.bYear ||
          b.exceededTasks - a.exceededTasks ||
          b.innovationPts - a.innovationPts
        );

      let awarded = 0;
      candidates.forEach((cand, idx) => {
        const item = list.find((x) => x.id === cand.id);
        if (idx < cap) {
          item.finalRank = 'HTXS';
          item.noteStatus = `Trong trần Nhóm ${grp} (#${idx + 1}/${cap})`;
          awarded += 1;
        } else {
          item.finalRank = 'HTT';
          item.noteStatus = `Vượt trần ${quotaMode}% (#${idx + 1} > ${cap})`;
        }
      });

      groupCaps[grp] = {
        total: members.length,
        validN,
        cap20: Math.floor(validN / 6),
        cap25: Math.floor(validN / 5),
        capActive: cap,
        eligibleCount: candidates.length,
        awarded,
      };
    });

    return { list, groupCaps };
  }, [evaluations, quotaMode, computedDepts]);

  // ==========================================================================
  // HANDLERS PHÂN HỆ 2 (KPI QUÝ)
  // ==========================================================================

  const staffInQDept = useMemo(() => STAFF_DATA.filter((s) => s.dept === qDept), [qDept]);
  const activeStaff = STAFF_DATA.find((s) => s.id === qStaffId) || staffInQDept[0];
  const activeStaffEval = evaluations[activeStaff?.id];
  const activeTasks = activeStaffEval?.quarters[qNum] || [];
  const activeStaffAnnual = computedAnnual.list.find((x) => x.id === activeStaff?.id);

  const handleSelectQDept = (deptName) => {
    setQDept(deptName);
    const first = STAFF_DATA.find((s) => s.dept === deptName);
    if (first) setQStaffId(first.id);
  };

  const updateTask = (taskId, patch) => {
    setEvaluations((prev) => ({
      ...prev,
      [activeStaff.id]: {
        ...prev[activeStaff.id],
        overrideQ: { ...prev[activeStaff.id].overrideQ, [qNum]: null },
        quarters: {
          ...prev[activeStaff.id].quarters,
          [qNum]: prev[activeStaff.id].quarters[qNum].map((t) => (t.id === taskId ? { ...t, ...patch } : t)),
        },
      },
    }));
  };

  const addTaskRow = () => {
    const newRow = {
      id: `${activeStaff.id}_q${qNum}_${Date.now()}`,
      axis: 'T1', code: 'BS1', name: 'Nhiệm vụ bổ sung theo phân công mới',
      assigned: 0, evidence: 'https://drive.google.com/namtruc/minh-chung', hasEvidence: true,
      selfSL: 90, selfCL: 90, selfTD: 90, evalSL: 90, evalCL: 90, evalTD: 90, note: '',
    };
    setEvaluations((prev) => ({
      ...prev,
      [activeStaff.id]: {
        ...prev[activeStaff.id],
        quarters: {
          ...prev[activeStaff.id].quarters,
          [qNum]: [...prev[activeStaff.id].quarters[qNum], newRow],
        },
      },
    }));
  };

  const removeTaskRow = (taskId) => {
    setEvaluations((prev) => ({
      ...prev,
      [activeStaff.id]: {
        ...prev[activeStaff.id],
        quarters: {
          ...prev[activeStaff.id].quarters,
          [qNum]: prev[activeStaff.id].quarters[qNum].filter((t) => t.id !== taskId),
        },
      },
    }));
  };

  const qTotals = useMemo(() => {
    let assigned = 0, selfPts = 0, evalPts = 0;
    const byAxis = {};
    AXES_CONFIG.forEach((a) => (byAxis[a.id] = { assigned: 0, evalPts: 0 }));
    activeTasks.forEach((t) => {
      const a = Number(t.assigned) || 0;
      const sP = calcTaskPts(a, calcKPI(t.selfSL, t.selfCL, t.selfTD, t.hasEvidence));
      const eP = calcTaskPts(a, calcKPI(t.evalSL, t.evalCL, t.evalTD, t.hasEvidence));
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

  // ==========================================================================
  // HANDLERS PHÂN HỆ 3, 4, 5
  // ==========================================================================

  const updateCriteriaA = (staffId, critId, value) => {
    setEvaluations((prev) => ({
      ...prev,
      [staffId]: {
        ...prev[staffId],
        criteriaA: { ...prev[staffId].criteriaA, [critId]: value },
      },
    }));
  };

  const updateOverrideQ = (staffId, q, val) => {
    setEvaluations((prev) => ({
      ...prev,
      [staffId]: {
        ...prev[staffId],
        overrideQ: { ...prev[staffId].overrideQ, [q]: val === '' ? null : Math.min(70, Math.max(0, Number(val))) },
      },
    }));
  };

  const activeMeeting = meetings[meetingDept];
  const meetingMembers = useMemo(
    () => computedAnnual.list.filter((m) => m.dept === meetingDept),
    [computedAnnual.list, meetingDept]
  );

  const updateMeeting = (patch) => {
    setMeetings((prev) => ({
      ...prev,
      [meetingDept]: { ...prev[meetingDept], ...patch },
    }));
  };

  const updateMeetingMember = (staffId, patch) => {
    setMeetings((prev) => ({
      ...prev,
      [meetingDept]: {
        ...prev[meetingDept],
        memberRows: {
          ...prev[meetingDept].memberRows,
          [staffId]: { ...(prev[meetingDept].memberRows[staffId] || {}), ...patch },
        },
      },
    }));
  };

  const getMeetingRow = (m) => {
    const saved = activeMeeting.memberRows[m.id] || {};
    const defaultComment =
      m.totalYear >= 90
        ? 'Hoàn thành xuất sắc nhiệm vụ chuyên môn, đúng tiến độ, có sáng kiến/giải pháp hiệu quả.'
        : m.totalYear >= 70
        ? 'Hoàn thành tốt nhiệm vụ được giao, chấp hành tốt kỷ luật lao động và hồ sơ chuyên môn.'
        : 'Hoàn thành nhiệm vụ cơ bản, cần khắc phục tiến độ và nâng cao chất lượng sản phẩm.';
    return {
      comment: saved.comment !== undefined ? saved.comment : defaultComment,
      proposedRank: saved.proposedRank || m.finalRank,
      votes: saved.votes !== undefined ? saved.votes : activeMeeting.presentCount,
    };
  };

  const activeDeptObj = DEPARTMENTS.find((d) => d.name === selectedDeptName);
  const activeDeptEv = deptEvals[selectedDeptName];
  const activeDeptRes = computedDepts[selectedDeptName];

  const updateDeptEv = (patch) => {
    setDeptEvals((prev) => ({
      ...prev,
      [selectedDeptName]: { ...prev[selectedDeptName], ...patch },
    }));
  };

  const updateDeptTask = (code, patch) => {
    setDeptEvals((prev) => ({
      ...prev,
      [selectedDeptName]: {
        ...prev[selectedDeptName],
        tasksB1: prev[selectedDeptName].tasksB1.map((t) => (t.code === code ? { ...t, ...patch } : t)),
      },
    }));
  };

  const addEvidenceRow = () => {
    const nextIdx = activeDeptEv.evidences.length + 1;
    const newItem = {
      id: Date.now(),
      code: `${activeDeptObj.code}-MC-0${nextIdx}`,
      name: 'Tên văn bản / sản phẩm minh chứng mới',
      date: '31/05/2027',
      location: 'Google Drive Tổ',
      criteria: activeDeptObj.type === 'VP' ? 'VP02' : 'CM02',
      note: '',
    };
    updateDeptEv({ evidences: [...activeDeptEv.evidences, newItem] });
  };

  const updateEvidenceRow = (id, patch) => {
    updateDeptEv({
      evidences: activeDeptEv.evidences.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    });
  };

  const removeEvidenceRow = (id) => {
    updateDeptEv({ evidences: activeDeptEv.evidences.filter((e) => e.id !== id) });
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
      if (!isExcel) {
        exportToCSV(`BM06_TongHopXepLoaiToanTruong_Tran${quotaMode}pt`, [
          ['TT', 'Họ và tên', 'Tổ', 'VTVL', 'Nhóm', 'B Năm', 'A / 30', 'Điểm năm', 'Vượt mức (%)', 'Xếp loại cuối năm', 'Ghi chú / Giải trình'],
          ...computedAnnual.list.map((r, i) => [i + 1, r.name, r.dept, r.vtvl, r.group, r.bYear.toFixed(2), r.scoreA.toFixed(2), r.totalYear.toFixed(2), `${Math.round(r.exceededRatio * 100)}%`, rankText(r.finalRank), r.noteStatus]),
          [],
          ['ĐỐI CHIẾU TỶ LỆ HOÀN THÀNH XUẤT SẮC THEO NHÓM (ĐIỀU 26)'],
          ['Nhóm', 'Tổng N (>=70đ)', 'Trần 20% [N÷6]', 'Trần 25% [N÷5]', 'Đủ chuẩn HTXS', 'Được xếp HTXS'],
          ...['1', '2', '3'].map((g) => [`Nhóm ${g}`, computedAnnual.groupCaps[g].validN, computedAnnual.groupCaps[g].cap20, computedAnnual.groupCaps[g].cap25, computedAnnual.groupCaps[g].eligibleCount, computedAnnual.groupCaps[g].awarded]),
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
          </table>`;
        exportToExcel(`BM06_TongHopXepLoaiToanTruong_Tran${quotaMode}pt`, 'BẢNG TỔNG HỢP KẾT QUẢ XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC (BIỂU MẪU 06)', `Năm học 2026 - 2027 • Áp dụng trần tỷ lệ ${quotaMode}%`, tbl, 'NGƯỜI LẬP BẢNG', 'HIỆU TRƯỞNG');
      }
      showToast(`Đã xuất Biểu mẫu 06 Toàn trường (.${format})!`);
      return;
    }

    if (formCode === 'BM07') {
      const s = activeStaff;
      const evA = evaluations[s.id].criteriaA;
      const sAnnual = computedAnnual.list.find((x) => x.id === s.id);
      const getPts = (c) => {
        const v = evA[c.id];
        if (c.isInnovation) return Number(v) || 0;
        return round2(c.max * (v === 'TOT' ? 1 : v === 'KHA' ? 0.75 : v === 'DAT' ? 0.5 : 0));
      };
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

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Vai trò */}
            <div className="flex items-center gap-1.5 bg-slate-900/30 px-2.5 py-1.5 rounded-lg border border-white/15">
              <UserCog className="w-4 h-4 text-amber-300" />
              <select
                value={viewRole}
                onChange={(e) => { setViewRole(e.target.value); showToast(`Chế độ xem: ${e.target.value}`); }}
                className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer"
              >
                <option value="Hiệu trưởng" className="text-slate-800">Vai trò: Hiệu trưởng</option>
                <option value="Tổ trưởng" className="text-slate-800">Vai trò: Tổ trưởng</option>
                <option value="Viên chức" className="text-slate-800">Vai trò: Viên chức</option>
              </select>
            </div>

            {/* Trần 20% / 25% */}
            <div className="flex items-center gap-1.5 bg-slate-900/30 px-2.5 py-1.5 rounded-lg border border-white/15">
              <span className="text-xs text-blue-200">Trần HTXS:</span>
              <div className="flex bg-slate-900/50 p-0.5 rounded">
                <button onClick={() => setQuotaMode(20)} className={`px-2 py-0.5 text-xs font-bold rounded ${quotaMode === 20 ? 'bg-white text-[#1e3a5f]' : 'text-blue-200'}`}>20%</button>
                <button onClick={() => setQuotaMode(25)} className={`px-2 py-0.5 text-xs font-bold rounded ${quotaMode === 25 ? 'bg-emerald-400 text-slate-900' : 'text-blue-200'}`}>25%</button>
              </div>
            </div>

            {/* Nút Trung tâm Xuất 13 Biểu mẫu */}
            <button
              onClick={() => setExportCenterOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow transition"
            >
              <FileSpreadsheet className="w-4 h-4" /> Xuất Excel/CSV (13 Biểu mẫu)
            </button>

            {/* Nút Khôi phục dữ liệu gốc */}
            <button
              onClick={() => setResetConfirmOpen(true)}
              title="Khôi phục dữ liệu mẫu ban đầu"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-blue-100 text-xs font-semibold border border-white/15 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Khôi phục gốc
            </button>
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
                  <select value={qDept} onChange={(e) => handleSelectQDept(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium">
                    {ALL_DEPT_FILTERS.map((d) => <option key={d} value={d}>{d} ({STAFF_DATA.filter((s) => s.dept === d).length})</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">2. Chọn Viên chức</label>
                  <select value={activeStaff?.id || ''} onChange={(e) => setQStaffId(Number(e.target.value))} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium">
                    {staffInQDept.map((s) => <option key={s.id} value={s.id}>{s.name} — {s.role} (Nhóm {s.group})</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">3. Bậc nghề nghiệp (QĐ 5464)</label>
                  <select
                    value={activeStaffEval?.rankLevel || 'Bậc 3'}
                    onChange={(e) => setEvaluations((prev) => ({ ...prev, [activeStaff.id]: { ...prev[activeStaff.id], rankLevel: e.target.value } }))}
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
                            <div className="flex flex-wrap gap-1">
                              <button onClick={() => updateTask(t.id, { hasEvidence: true, evalSL: 100, evalCL: 100, evalTD: 100 })} className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-semibold">Vượt (100%)</button>
                              <button onClick={() => updateTask(t.id, { hasEvidence: true, evalSL: 90, evalCL: 90, evalTD: 90 })} className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-semibold">Đạt (90%)</button>
                              <button onClick={() => updateTask(t.id, { hasEvidence: true, evalSL: 90, evalCL: 70, evalTD: 90, note: 'Sửa nội dung chính (CL ≤ 70%)' })} className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-semibold">Sửa chính (70%)</button>
                              <button onClick={() => updateTask(t.id, { hasEvidence: false, evalSL: 0, evalCL: 0, evalTD: 0, note: 'Không có minh chứng' })} className="px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-semibold">Không MC (0%)</button>
                            </div>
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
                      <select value={qDept} onChange={(e) => handleSelectQDept(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
                        {ALL_DEPT_FILTERS.map((d) => <option key={d} value={d}>{d}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Viên chức</label>
                      <select value={activeStaff.id} onChange={(e) => setQStaffId(Number(e.target.value))} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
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

            {/* SUB-TAB 4: BM01 (PHIẾU ĐÁNH GIÁ, XẾP LOẠI CÁ NHÂN) */}
            {annualSubTab === 'bm01' && activeStaff && activeStaffAnnual && (
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-end justify-between gap-3">
                  <div className="flex flex-wrap gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Tổ</label>
                      <select value={qDept} onChange={(e) => handleSelectQDept(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
                        {ALL_DEPT_FILTERS.map((d) => <option key={d} value={d}>{d}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Viên chức</label>
                      <select value={activeStaff.id} onChange={(e) => setQStaffId(Number(e.target.value))} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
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
                        onChange={(e) => setBm01Notes((prev) => ({ ...prev, [activeStaff.id]: { ...prev[activeStaff.id], strengths: e.target.value } }))}
                        className="w-full rounded-lg border border-slate-300 p-2.5"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">2. Hạn chế, tồn tại & hướng khắc phục</label>
                      <textarea
                        rows={4}
                        value={bm01Notes[activeStaff.id]?.weaknesses ?? 'Cần tiếp tục tăng cường ứng dụng học liệu số tương tác và chủ động hơn trong viết sáng kiến kinh nghiệm cấp tỉnh.'}
                        onChange={(e) => setBm01Notes((prev) => ({ ...prev, [activeStaff.id]: { ...prev[activeStaff.id], weaknesses: e.target.value } }))}
                        className="w-full rounded-lg border border-slate-300 p-2.5"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">3. Ý kiến nhận xét của Tổ trưởng / Hiệu trưởng</label>
                      <textarea
                        rows={4}
                        value={bm01Notes[activeStaff.id]?.leaderComment ?? `Nhất trí với kết quả chấm điểm ${activeStaffAnnual.totalYear.toFixed(2)}/100đ và mức xếp loại ${rankText(activeStaffAnnual.finalRank)}.`}
                        onChange={(e) => setBm01Notes((prev) => ({ ...prev, [activeStaff.id]: { ...prev[activeStaff.id], leaderComment: e.target.value } }))}
                        className="w-full rounded-lg border border-slate-300 p-2.5 bg-blue-50/30"
                      />
                    </div>
                  </div>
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
                        <th className="px-2 py-2.5 text-center">Nhóm</th>
                        <th className="px-2 py-2.5 text-center">B Quý I</th>
                        <th className="px-2 py-2.5 text-center">B Quý II</th>
                        <th className="px-2 py-2.5 text-center bg-blue-50/60">B 06 tháng</th>
                        <th className="px-2 py-2.5 text-center">B Quý III</th>
                        <th className="px-2 py-2.5 text-center font-bold text-[#1e3a5f]">B năm</th>
                        <th className="px-2 py-2.5 text-center text-indigo-700">A / 30</th>
                        <th className="px-2 py-2.5 text-center font-extrabold text-[#1e3a5f]">Điểm năm</th>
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
                                value={r.qScores[q]}
                                onChange={(e) => updateOverrideQ(r.id, q, e.target.value)}
                                className="w-16 rounded border border-slate-200 px-1 py-0.5 text-center font-semibold"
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
                              value={r.qScores[3]}
                              onChange={(e) => updateOverrideQ(r.id, 3, e.target.value)}
                              className="w-16 rounded border border-slate-200 px-1 py-0.5 text-center font-semibold"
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
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                      <input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Tìm họ tên viên chức..."
                        className="pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 text-xs w-48"
                      />
                    </div>
                    <select value={filterGroup} onChange={(e) => setFilterGroup(e.target.value)} className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium">
                      <option value="ALL">Tất cả các nhóm (83)</option>
                      <option value="1">Nhóm 1: Quản lý (14)</option>
                      <option value="2">Nhóm 2: Giáo viên (62)</option>
                      <option value="3">Nhóm 3: Hỗ trợ (4)</option>
                      <option value="HĐ">Hợp đồng (3)</option>
                    </select>
                    <select value={filterDept} onChange={(e) => setFilterDept(e.target.value)} className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium">
                      <option value="ALL">Tất cả 07 Tổ & BGH</option>
                      {ALL_DEPT_FILTERS.map((d) => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <button onClick={() => setPrintModal('BM06')} className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold inline-flex items-center gap-1"><Printer className="w-3.5 h-3.5 text-blue-600" /> In BM06</button>
                    <button onClick={() => handleExportForm('BM06', 'xls')} className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Excel BM06</button>
                    <button onClick={() => handleExportForm('BM06', 'csv')} className="px-2.5 py-1.5 rounded-lg bg-slate-700 text-white text-xs font-semibold inline-flex items-center gap-1"><Download className="w-3.5 h-3.5" /> CSV BM06</button>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="px-3 py-2.5">Họ và tên / Tổ</th><th className="px-2 py-2.5 text-center">Nhóm</th>
                        <th className="px-2 py-2.5 text-center">B Năm</th><th className="px-2 py-2.5 text-center">A / 30</th>
                        <th className="px-2 py-2.5 text-center font-extrabold text-[#1e3a5f]">Điểm Năm</th><th className="px-2 py-2.5 text-center">Vượt mức</th>
                        <th className="px-3 py-2.5">Xếp loại & Giải trình trần {quotaMode}%</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {filteredAnnualList.map((r) => (
                        <tr key={r.id} className="hover:bg-slate-50">
                          <td className="px-3 py-2"><div className="font-bold">{r.name}</div><div className="text-[11px] text-slate-500">{r.dept} • {r.role}</div></td>
                          <td className="px-2 py-2 text-center font-bold">{r.group}</td>
                          <td className="px-2 py-2 text-center font-semibold">{r.bYear.toFixed(2)}</td>
                          <td className="px-2 py-2 text-center text-indigo-700 font-semibold">{r.scoreA.toFixed(2)}</td>
                          <td className="px-2 py-2 text-center font-extrabold text-sm text-[#1e3a5f]">{r.totalYear.toFixed(2)}</td>
                          <td className="px-2 py-2 text-center">{Math.round(r.exceededRatio * 100)}%</td>
                          <td className="px-3 py-2">
                            {rankBadge(r.finalRank)}
                            {r.noteStatus && <div className={`text-[10px] mt-0.5 font-medium ${r.noteStatus.includes('Vượt') || r.noteStatus.includes('Bị chặn') ? 'text-amber-700' : 'text-emerald-700'}`}>{r.noteStatus}</div>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================================================================ */}
        {/* PHÂN HỆ 4: BIÊN BẢN HỌP TỔ NHẬN XÉT, ĐÁNH GIÁ (BIỂU MẪU 05)      */}
        {/* ================================================================ */}
        {activeTab === 'meeting' && activeMeeting && (
          <div className="space-y-5">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3">
                <div className="flex items-center gap-3">
                  <FileText className="w-6 h-6 text-[#2563eb]" />
                  <div>
                    <h2 className="text-base font-bold text-[#1e3a5f]">BIỂU MẪU 05 – BIÊN BẢN HỌP TỔ NHẬN XÉT, ĐÁNH GIÁ VIÊN CHỨC</h2>
                    <p className="text-xs text-slate-500">Tự động kéo điểm năm từ Biểu mẫu 04 & kiểm tra điều kiện ≥ 2/3 thành viên dự họp (Điều 29).</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button onClick={() => setPrintModal('BM05')} className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold hover:bg-slate-50 inline-flex items-center gap-1"><Printer className="w-3.5 h-3.5 text-blue-600" /> Xem & In A4 (BM05)</button>
                  <button onClick={() => handleExportForm('BM05', 'xls')} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> Xuất Excel BM05</button>
                  <button onClick={() => handleExportForm('BM05', 'csv')} className="px-3 py-1.5 rounded-lg bg-slate-700 text-white text-xs font-semibold hover:bg-slate-800 inline-flex items-center gap-1"><Download className="w-3.5 h-3.5" /> Xuất CSV BM05</button>
                </div>
              </div>

              {/* Thông tin hành chính biên bản */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Chọn Tổ họp</label>
                  <select value={meetingDept} onChange={(e) => setMeetingDept(e.target.value)} className="w-full rounded-lg border border-slate-300 px-2.5 py-2 font-bold text-[#1e3a5f]">
                    {DEPARTMENTS.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Giờ bắt đầu & Ngày họp</label>
                  <div className="flex gap-1.5">
                    <input value={activeMeeting.timeStart} onChange={(e) => updateMeeting({ timeStart: e.target.value })} className="w-1/2 rounded-lg border border-slate-300 px-2 py-2" />
                    <input value={activeMeeting.date} onChange={(e) => updateMeeting({ date: e.target.value })} className="w-1/2 rounded-lg border border-slate-300 px-2 py-2" />
                  </div>
                </div>
                <div className="lg:col-span-2">
                  <label className="block font-bold text-slate-600 mb-1">Địa điểm họp</label>
                  <input value={activeMeeting.location} onChange={(e) => updateMeeting({ location: e.target.value })} className="w-full rounded-lg border border-slate-300 px-2.5 py-2" />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Chủ trì cuộc họp</label>
                  <input value={activeMeeting.chairName} onChange={(e) => updateMeeting({ chairName: e.target.value })} className="w-full rounded-lg border border-slate-300 px-2.5 py-2" />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Thư ký ghi biên bản</label>
                  <input value={activeMeeting.secretaryName} onChange={(e) => updateMeeting({ secretaryName: e.target.value })} className="w-full rounded-lg border border-slate-300 px-2.5 py-2" />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Có mặt / Tổng số ({meetingMembers.length})</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="0"
                      max={meetingMembers.length}
                      value={activeMeeting.presentCount}
                      onChange={(e) => updateMeeting({ presentCount: Math.min(meetingMembers.length, Math.max(0, Number(e.target.value))) })}
                      className="w-20 rounded-lg border border-slate-300 px-2 py-2 font-bold text-center"
                    />
                    <span className="text-slate-500">Vắng: <strong>{Math.max(0, meetingMembers.length - activeMeeting.presentCount)}</strong></span>
                  </div>
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Khách mời dự</label>
                  <input value={activeMeeting.invitedGuests} onChange={(e) => updateMeeting({ invitedGuests: e.target.value })} className="w-full rounded-lg border border-slate-300 px-2.5 py-2" />
                </div>
              </div>

              {/* Cảnh báo tỷ lệ 2/3 Điều 29 */}
              <div className={`p-3 rounded-lg border flex items-center gap-2 text-xs font-semibold ${isMeetingValid ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-rose-50 border-rose-200 text-rose-800'}`}>
                {isMeetingValid ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <XCircle className="w-4 h-4 shrink-0" />}
                {isMeetingValid
                  ? `Hợp lệ (Khoản 2 Điều 29): Có mặt ${activeMeeting.presentCount}/${meetingMembers.length} thành viên (${meetingAttendancePct.toFixed(1)}% ≥ 66,7% - đạt từ 2/3 trở lên).`
                  : `Cảnh báo không đủ tỷ lệ hợp lệ: Mới có ${activeMeeting.presentCount}/${meetingMembers.length} thành viên (${meetingAttendancePct.toFixed(1)}% < 2/3). Cần triệu tập lại!`}
              </div>
            </div>

            {/* Mục 3: Bảng kết quả nhận xét, biểu quyết */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-xs text-[#1e3a5f]">
                  MỤC 3. KẾT QUẢ NHẬN XÉT, ĐÁNH GIÁ VÀ BIỂU QUYẾT ĐỀ XUẤT ({meetingMembers.length} THÀNH VIÊN)
                </span>
                <button
                  onClick={() => {
                    const nextRows = { ...activeMeeting.memberRows };
                    meetingMembers.forEach((m) => {
                      nextRows[m.id] = {
                        ...(nextRows[m.id] || {}),
                        comment:
                          m.totalYear >= 90
                            ? 'Hoàn thành xuất sắc nhiệm vụ chuyên môn, gương mẫu chấp hành kỷ luật, có sáng kiến/giải pháp hiệu quả.'
                            : 'Hoàn thành tốt nhiệm vụ được giao, đảm bảo tiến độ hồ sơ điện tử và phối hợp tốt trong tổ.',
                        proposedRank: m.finalRank,
                        votes: activeMeeting.presentCount,
                      };
                    });
                    updateMeeting({ memberRows: nextRows });
                    showToast(`Đã điền gợi ý nhận xét chuẩn cho cả ${meetingMembers.length} thành viên!`);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold hover:bg-blue-100"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Điền gợi ý nhận xét nhanh cho cả tổ
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 text-slate-700 border-b border-slate-200">
                    <tr>
                      <th className="px-2.5 py-2 w-10 text-center">TT</th>
                      <th className="px-3 py-2 w-44">Họ và tên</th>
                      <th className="px-2 py-2 text-center w-20">Điểm năm</th>
                      <th className="px-2 py-2 w-36">Mức tự xếp loại</th>
                      <th className="px-3 py-2 min-w-[240px]">Ý kiến nhận xét chủ yếu</th>
                      <th className="px-2 py-2 w-40">Mức đề xuất</th>
                      <th className="px-2 py-2 text-center w-36">Biểu quyết đồng ý</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {meetingMembers.map((m, idx) => {
                      const row = getMeetingRow(m);
                      const votePct = activeMeeting.presentCount > 0 ? ((row.votes / activeMeeting.presentCount) * 100).toFixed(1) : '0.0';
                      return (
                        <tr key={m.id} className="hover:bg-slate-50 align-top">
                          <td className="px-2.5 py-2 text-center">{idx + 1}</td>
                          <td className="px-3 py-2"><div className="font-bold">{m.name}</div><div className="text-[11px] text-slate-500">{m.role}</div></td>
                          <td className="px-2 py-2 text-center font-extrabold text-[#1e3a5f]">{m.totalYear.toFixed(2)}</td>
                          <td className="px-2 py-2">{rankBadge(m.selfRank)}</td>
                          <td className="px-3 py-2 space-y-1">
                            <textarea
                              rows={2}
                              value={row.comment}
                              onChange={(e) => updateMeetingMember(m.id, { comment: e.target.value })}
                              className="w-full rounded border border-slate-200 px-2 py-1 text-xs"
                            />
                            <button
                              onClick={() => updateMeetingMember(m.id, { comment: 'Hoàn thành xuất sắc nhiệm vụ, gương mẫu chấp hành kỷ luật, có giải pháp đổi mới hiệu quả.' })}
                              className="inline-flex items-center gap-1 text-[10px] text-blue-600 hover:underline"
                            >
                              <Sparkles className="w-3 h-3" /> Gợi ý nhận xét chuẩn
                            </button>
                          </td>
                          <td className="px-2 py-2">
                            <select
                              value={row.proposedRank}
                              onChange={(e) => updateMeetingMember(m.id, { proposedRank: e.target.value })}
                              className="w-full rounded border border-slate-300 px-1.5 py-1 text-xs font-semibold"
                            >
                              <option value="HTXS">Hoàn thành xuất sắc</option>
                              <option value="HTT">Hoàn thành tốt</option>
                              <option value="HT">Hoàn thành NV</option>
                              <option value="KHT">Không hoàn thành</option>
                            </select>
                          </td>
                          <td className="px-2 py-2 text-center">
                            <div className="flex items-center justify-center gap-1">
                              <input
                                type="number"
                                min="0"
                                max={activeMeeting.presentCount}
                                value={row.votes}
                                onChange={(e) => updateMeetingMember(m.id, { votes: Math.min(activeMeeting.presentCount, Math.max(0, Number(e.target.value))) })}
                                className="w-12 rounded border border-slate-300 px-1 py-0.5 text-center font-bold"
                              />
                              <span className="text-slate-500">/{activeMeeting.presentCount}</span>
                            </div>
                            <div className="text-[11px] font-semibold text-emerald-700 mt-0.5">({votePct}%)</div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mục 4: Ý kiến khác & Kết thúc */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="md:col-span-2">
                <label className="block font-bold text-slate-600 mb-1">Mục 4. Ý kiến khác</label>
                <textarea rows={2} value={activeMeeting.otherOpinions} onChange={(e) => updateMeeting({ otherOpinions: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2" />
              </div>
              <div className="space-y-2">
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Giờ kết thúc cuộc họp</label>
                  <input value={activeMeeting.timeEnd} onChange={(e) => updateMeeting({ timeEnd: e.target.value })} className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5" />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Số thành viên nhất trí thông qua biên bản</label>
                  <div className="flex items-center gap-2">
                    <input type="number" min="0" max={activeMeeting.presentCount} value={activeMeeting.agreedCount} onChange={(e) => updateMeeting({ agreedCount: Number(e.target.value) })} className="w-20 rounded-lg border border-slate-300 px-2 py-1 text-center font-bold" />
                    <span>/ {activeMeeting.presentCount} dự họp</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* PHÂN HỆ 5: ĐÁNH GIÁ TỔ CHUYÊN MÔN & VĂN PHÒNG (TC-01 → TC-06)    */}
        {/* ================================================================ */}
        {activeTab === 'department' && activeDeptObj && (
          <div className="space-y-5">
            {/* Thanh chọn tổ & sub-tab */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <select value={selectedDeptName} onChange={(e) => setSelectedDeptName(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-[#1e3a5f]">
                    {DEPARTMENTS.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
                  </select>
                  <div className="flex rounded-lg border border-slate-300 overflow-hidden text-xs font-semibold">
                    <button onClick={() => updateDeptEv({ useCol25: false })} className={`px-3 py-2 ${!activeDeptEv.useCol25 ? 'bg-[#1e3a5f] text-white' : 'bg-white'}`}>Cột 30đ</button>
                    <button onClick={() => updateDeptEv({ useCol25: true })} className={`px-3 py-2 ${activeDeptEv.useCol25 ? 'bg-[#1e3a5f] text-white' : 'bg-white'}`}>Cột 25đ + 5đ B1.2</button>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xl font-extrabold text-[#1e3a5f]">{activeDeptRes.total.toFixed(2)} / 100</span>
                  {rankBadge(activeDeptRes.rank)}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                {[
                  { id: 'tc01_03', label: '1. TC-01 & TC-03 (Giao & Theo dõi)' },
                  { id: 'tc04', label: '2. TC-04 (Danh mục Minh chứng)' },
                  { id: 'tc06_02', label: '3. TC-06 & TC-02 (Chấm điểm & Tự đánh giá)' },
                  { id: 'tc05', label: '4. TC-05 (Tổng hợp 07 Tổ)' },
                ].map((st) => (
                  <button key={st.id} onClick={() => setDeptSubTab(st.id)} className={`px-3.5 py-1.5 rounded-lg text-xs font-bold ${deptSubTab === st.id ? 'bg-[#2563eb] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                    {st.label}
                  </button>
                ))}
              </div>
            </div>

            {/* SUB-TAB 1: TC-01 & TC-03 */}
            {deptSubTab === 'tc01_03' && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap justify-between items-center gap-2">
                  <span className="text-xs font-bold text-[#1e3a5f]">DANH MỤC NHIỆM VỤ & SỔ THEO DÕI (TC-01 & TC-03) – Điểm B1: {activeDeptRes.sumB1.toFixed(2)}/30đ</span>
                  <div className="flex flex-wrap gap-1.5">
                    <button onClick={() => handleExportForm('TC01', 'xls')} className="px-2.5 py-1 rounded bg-emerald-600 text-white text-xs font-semibold">Excel TC-01</button>
                    <button onClick={() => handleExportForm('TC01', 'csv')} className="px-2.5 py-1 rounded bg-slate-700 text-white text-xs font-semibold">CSV TC-01</button>
                    <button onClick={() => handleExportForm('TC03', 'xls')} className="px-2.5 py-1 rounded bg-emerald-600 text-white text-xs font-semibold">Excel TC-03</button>
                    <button onClick={() => handleExportForm('TC03', 'csv')} className="px-2.5 py-1 rounded bg-slate-700 text-white text-xs font-semibold">CSV TC-03</button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-100 text-slate-700 border-b border-slate-200">
                      <tr><th className="px-3 py-2">Mã</th><th className="px-3 py-2">Nhiệm vụ & Sản phẩm</th><th className="px-2 py-2 text-center">Đúng hạn</th><th className="px-2 py-2 text-center">Vượt mức</th><th className="px-2 py-2 text-center">Điểm đạt / Giao</th><th className="px-2 py-2">Mã minh chứng</th></tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {activeDeptEv.tasksB1.map((t) => {
                        const maxPts = activeDeptEv.useCol25 ? t.pts25 : t.pts30;
                        const val = activeDeptEv.useCol25 ? t.achieved25 : t.achieved30;
                        const field = activeDeptEv.useCol25 ? 'achieved25' : 'achieved30';
                        return (
                          <tr key={t.code} className="hover:bg-slate-50">
                            <td className="px-3 py-2 font-mono font-bold text-[#2563eb]">{t.code}</td>
                            <td className="px-3 py-2"><div className="font-semibold">{t.label}</div><div className="text-[11px] text-slate-500">{t.product}</div></td>
                            <td className="px-2 py-2 text-center"><input type="checkbox" checked={t.onTime} onChange={(e) => updateDeptTask(t.code, { onTime: e.target.checked })} /></td>
                            <td className="px-2 py-2 text-center"><input type="checkbox" checked={t.exceeded} onChange={(e) => updateDeptTask(t.code, { exceeded: e.target.checked })} /></td>
                            <td className="px-2 py-2 text-center">
                              <input type="number" step="0.5" min="0" max={maxPts} value={val} onChange={(e) => updateDeptTask(t.code, { [field]: Math.min(maxPts, Number(e.target.value)) })} className="w-12 rounded border border-slate-300 px-1 py-0.5 text-center font-bold" /> / {maxPts}
                            </td>
                            <td className="px-2 py-2"><input value={t.evidenceCode} onChange={(e) => updateDeptTask(t.code, { evidenceCode: e.target.value })} className="w-28 rounded border border-slate-200 px-1.5 py-0.5 font-mono text-[11px]" /></td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* SUB-TAB 2: TC-04 (DANH MỤC MINH CHỨNG) */}
            {deptSubTab === 'tc04' && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap justify-between items-center gap-2">
                  <span className="text-xs font-bold text-[#1e3a5f] flex items-center gap-1.5"><FolderOpen className="w-4 h-4 text-[#2563eb]" /> MẪU TC-04 – DANH MỤC MINH CHỨNG ({selectedDeptName})</span>
                  <div className="flex flex-wrap gap-1.5">
                    <button onClick={addEvidenceRow} className="px-2.5 py-1 rounded bg-[#2563eb] text-white text-xs font-semibold inline-flex items-center gap-1"><Plus className="w-3.5 h-3.5" /> Thêm minh chứng</button>
                    <button onClick={() => handleExportForm('TC04', 'xls')} className="px-2.5 py-1 rounded bg-emerald-600 text-white text-xs font-semibold">Excel TC-04</button>
                    <button onClick={() => handleExportForm('TC04', 'csv')} className="px-2.5 py-1 rounded bg-slate-700 text-white text-xs font-semibold">CSV TC-04</button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-100 text-slate-700 border-b border-slate-200">
                      <tr><th className="px-2.5 py-2 w-32">Mã MC</th><th className="px-2.5 py-2">Tên minh chứng</th><th className="px-2.5 py-2 w-28">Ngày</th><th className="px-2.5 py-2">Nơi lưu</th><th className="px-2.5 py-2 w-28">Tiêu chí</th><th className="px-2 py-2 w-9">Xóa</th></tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {activeDeptEv.evidences.map((ev) => (
                        <tr key={ev.id}>
                          <td className="px-2 py-2"><input value={ev.code} onChange={(e) => updateEvidenceRow(ev.id, { code: e.target.value })} className="w-full rounded border border-slate-200 px-1.5 py-1 font-mono font-bold text-[#2563eb]" /></td>
                          <td className="px-2 py-2"><input value={ev.name} onChange={(e) => updateEvidenceRow(ev.id, { name: e.target.value })} className="w-full rounded border border-slate-200 px-2 py-1" /></td>
                          <td className="px-2 py-2"><input value={ev.date} onChange={(e) => updateEvidenceRow(ev.id, { date: e.target.value })} className="w-full rounded border border-slate-200 px-1.5 py-1 text-center" /></td>
                          <td className="px-2 py-2"><input value={ev.location} onChange={(e) => updateEvidenceRow(ev.id, { location: e.target.value })} className="w-full rounded border border-slate-200 px-2 py-1" /></td>
                          <td className="px-2 py-2"><input value={ev.criteria} onChange={(e) => updateEvidenceRow(ev.id, { criteria: e.target.value })} className="w-full rounded border border-slate-200 px-1.5 py-1" /></td>
                          <td className="px-2 py-2 text-center"><button onClick={() => removeEvidenceRow(ev.id)} className="text-slate-400 hover:text-rose-600"><Trash2 className="w-4 h-4" /></button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* SUB-TAB 3: TC-06 & TC-02 */}
            {deptSubTab === 'tc06_02' && (
              <div className="space-y-5">
                <div className="flex flex-wrap justify-end gap-1.5">
                  <button onClick={() => handleExportForm('TC06', 'xls')} className="px-2.5 py-1.5 rounded bg-emerald-600 text-white text-xs font-semibold">Excel TC-06</button>
                  <button onClick={() => handleExportForm('TC06', 'csv')} className="px-2.5 py-1.5 rounded bg-slate-700 text-white text-xs font-semibold">CSV TC-06</button>
                  <button onClick={() => handleExportForm('TC02', 'xls')} className="px-2.5 py-1.5 rounded bg-emerald-600 text-white text-xs font-semibold">Excel TC-02</button>
                  <button onClick={() => handleExportForm('TC02', 'csv')} className="px-2.5 py-1.5 rounded bg-slate-700 text-white text-xs font-semibold">CSV TC-02</button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="px-4 py-3 bg-slate-50 border-b font-bold text-xs text-[#1e3a5f] flex justify-between">
                      <span>A. Tiêu chí chung của Tổ (30đ)</span><span>{activeDeptRes.sumA.toFixed(2)} / 30đ</span>
                    </div>
                    <div className="divide-y divide-slate-200 max-h-[420px] overflow-y-auto">
                      {DEPT_CRITERIA_A.map((c) => (
                        <div key={c.id} className="px-3 py-2 flex items-center justify-between gap-2 text-xs">
                          <span><strong className="text-[#1e3a5f] mr-1">{c.id}</strong>{c.label}</span>
                          <select value={activeDeptEv.scoresA[c.id]} onChange={(e) => updateDeptEv({ scoresA: { ...activeDeptEv.scoresA, [c.id]: Number(e.target.value) } })} className="rounded border border-slate-300 px-1.5 py-1 font-semibold shrink-0">
                            <option value={4}>Mức 4 (2,0đ)</option><option value={3}>Mức 3 (1,5đ)</option><option value={2}>Mức 2 (1,0đ)</option><option value={1}>Mức 1 (0,5đ)</option><option value={0}>Mức 0 (0đ)</option>
                          </select>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-3 text-xs">
                      <div className="font-bold text-[#1e3a5f] flex justify-between border-b pb-2">
                        <span>B2, B3, B4. Chất lượng, Điều kiện & Đổi mới (40đ)</span>
                        <span>{round2(activeDeptRes.sumB2 + activeDeptRes.sumB3 + activeDeptRes.sumB4).toFixed(2)} / 40đ</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                        <div className="flex justify-between font-semibold mb-1">
                          <span>B2.2 Phản hồi hài lòng (Bảng 1.5): {activeDeptEv.satisfactionPct}%</span>
                          <span className="text-[#2563eb] font-bold">{activeDeptRes.b2_2.toFixed(1)} / 4,0đ</span>
                        </div>
                        <input type="range" min="50" max="100" value={activeDeptEv.satisfactionPct} onChange={(e) => updateDeptEv({ satisfactionPct: Number(e.target.value) })} className="w-full accent-[#2563eb]" />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { k: 'b2_1', label: 'B2.1 Chất lượng (/12)', max: 12 },
                          { k: 'b2_3', label: 'B2.3 Cải thiện (/4)', max: 4 },
                          { k: 'b3_1', label: 'B3.1 Thiết bị (/5)', max: 5 },
                          { k: 'b3_2', label: 'B3.2 Phối hợp (/5)', max: 5 },
                          { k: 'b4_1', label: 'B4.1 Cải tiến (/3)', max: 3 },
                          { k: 'b4_2', label: 'B4.2 CNTT (/3)', max: 3 },
                          { k: 'b4_3', label: 'B4.3 Sáng kiến (/4)', max: 4 },
                        ].map((f) => (
                          <div key={f.k} className="p-2 rounded border border-slate-200 flex items-center justify-between">
                            <span>{f.label}</span>
                            <input type="number" step="0.5" min="0" max={f.max} value={activeDeptEv[f.k]} onChange={(e) => updateDeptEv({ [f.k]: Math.min(f.max, Number(e.target.value)) })} className="w-12 rounded border border-slate-300 px-1 py-0.5 text-center font-bold" />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-2 text-xs">
                      <div className="font-bold text-[#1e3a5f]">MẪU TC-02 – BẢN TỰ ĐÁNH GIÁ CỦA TỔ</div>
                      <textarea rows={2} value={activeDeptEv.tc02Advantages} onChange={(e) => updateDeptEv({ tc02Advantages: e.target.value })} placeholder="Ưu điểm..." className="w-full rounded border border-slate-200 p-2" />
                      <textarea rows={2} value={activeDeptEv.tc02Limitations} onChange={(e) => updateDeptEv({ tc02Limitations: e.target.value })} placeholder="Hạn chế..." className="w-full rounded border border-slate-200 p-2" />
                      <textarea rows={2} value={activeDeptEv.tc02PhtComment} onChange={(e) => updateDeptEv({ tc02PhtComment: e.target.value })} placeholder="Ý kiến thẩm định PHT..." className="w-full rounded border border-slate-200 p-2 bg-blue-50/30" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SUB-TAB 4: TC-05 (TỔNG HỢP 07 TỔ) */}
            {deptSubTab === 'tc05' && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap justify-between items-center gap-2">
                  <span className="text-xs font-bold text-[#1e3a5f]">MẪU TC-05 – BẢNG TỔNG HỢP XẾP LOẠI 07 TỔ (TRẦN TỐI ĐA 01 TỔ HTXS - ĐIỀU 11)</span>
                  <div className="flex gap-1.5">
                    <button onClick={() => setPrintModal('TC05')} className="px-2.5 py-1 rounded border border-slate-300 bg-white text-xs font-semibold">In TC-05</button>
                    <button onClick={() => handleExportForm('TC05', 'xls')} className="px-2.5 py-1 rounded bg-emerald-600 text-white text-xs font-semibold">Excel TC-05</button>
                    <button onClick={() => handleExportForm('TC05', 'csv')} className="px-2.5 py-1 rounded bg-slate-700 text-white text-xs font-semibold">CSV TC-05</button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-100 text-slate-700 border-b border-slate-200">
                      <tr><th className="px-3 py-2">TT</th><th className="px-3 py-2">Tổ</th><th className="px-2 py-2 text-center">A / 30</th><th className="px-2 py-2 text-center">B / 70</th><th className="px-2 py-2 text-center font-bold">Tổng / 100</th><th className="px-2 py-2 text-center">Đúng hạn</th><th className="px-2 py-2 text-center">Vượt mức</th><th className="px-3 py-2">Xếp loại công nhận</th></tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {DEPARTMENTS.map((d, i) => {
                        const r = computedDepts[d.name];
                        return (
                          <tr key={d.name} className="hover:bg-slate-50">
                            <td className="px-3 py-2 text-center">{i + 1}</td>
                            <td className="px-3 py-2 font-bold">{d.name}</td>
                            <td className="px-2 py-2 text-center">{r.sumA.toFixed(2)}</td>
                            <td className="px-2 py-2 text-center">{r.sumB.toFixed(2)}</td>
                            <td className="px-2 py-2 text-center font-extrabold text-[#1e3a5f]">{r.total.toFixed(2)}</td>
                            <td className="px-2 py-2 text-center">{r.onTimeCount}/{r.totalTasks}</td>
                            <td className="px-2 py-2 text-center">{Math.round(r.exceededRatio * 100)}%</td>
                            <td className="px-3 py-2">{rankBadge(r.rank)} {r.note && <span className="text-[10px] text-slate-500 ml-1">({r.note})</span>}</td>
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
      {/* MODAL TRUNG TÂM XUẤT EXCEL / CSV (TRỌN BỘ 13 BIỂU MẪU)             */}
      {/* ================================================================== */}
      {exportCenterOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto print:hidden">
          <div className="bg-white rounded-xl max-w-4xl w-full shadow-2xl overflow-hidden">
            <div className="px-5 py-3.5 bg-[#1e3a5f] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-emerald-300" />
                <span className="text-sm font-bold">Trung tâm Xuất Excel (.xls chuẩn UTF-8) & CSV (.csv BOM) – 13 Biểu mẫu</span>
              </div>
              <button onClick={() => setExportCenterOpen(false)} className="p-1 hover:bg-white/10 rounded"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[75vh] overflow-y-auto text-xs">
              <div>
                <h4 className="font-bold text-[#1e3a5f] mb-2 uppercase">Phụ lục 6: Biểu mẫu Viên chức (BM 01 → BM 07)</h4>
                <div className="space-y-2">
                  {[
                    { code: 'BM01', name: `Biểu mẫu 01 – Phiếu xếp loại (${activeStaff?.name})` },
                    { code: 'BM02', name: `Biểu mẫu 02 – Giao nhiệm vụ Q${qNum} (${activeStaff?.name})` },
                    { code: 'BM03', name: `Biểu mẫu 03 – Chấm KPI Q${qNum} (${activeStaff?.name})` },
                    { code: 'BM04', name: `Biểu mẫu 04 – Theo dõi điểm năm (${bm04Dept})` },
                    { code: 'BM05', name: `Biểu mẫu 05 – Biên bản họp tổ (${meetingDept})` },
                    { code: 'BM06', name: `Biểu mẫu 06 – Tổng hợp Toàn trường (${quotaMode}%)` },
                    { code: 'BM07', name: `Biểu mẫu 07 – Tiêu chí chung A (${activeStaff?.name})` },
                  ].map((f) => (
                    <div key={f.code} className="p-2.5 rounded-lg border border-slate-200 flex items-center justify-between gap-2">
                      <span className="font-medium text-slate-800">{f.name}</span>
                      <div className="flex gap-1 shrink-0">
                        <button onClick={() => handleExportForm(f.code, 'xls')} className="px-2 py-1 rounded bg-emerald-600 text-white font-semibold hover:bg-emerald-700">.XLS</button>
                        <button onClick={() => handleExportForm(f.code, 'csv')} className="px-2 py-1 rounded bg-slate-700 text-white font-semibold hover:bg-slate-800">.CSV</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-bold text-[#1e3a5f] mb-2 uppercase">Phụ lục 5: Biểu mẫu Tổ CM / VP (TC-01 → TC-06)</h4>
                <div className="space-y-2">
                  {[
                    { code: 'TC01', name: `Mẫu TC-01 – Danh mục giao NV (${selectedDeptName})` },
                    { code: 'TC02', name: `Mẫu TC-02 – Bản tự đánh giá (${selectedDeptName})` },
                    { code: 'TC03', name: `Mẫu TC-03 – Sổ theo dõi kết quả (${selectedDeptName})` },
                    { code: 'TC04', name: `Mẫu TC-04 – Danh mục minh chứng (${selectedDeptName})` },
                    { code: 'TC05', name: 'Mẫu TC-05 – Bảng tổng hợp xếp loại 07 Tổ' },
                    { code: 'TC06', name: `Mẫu TC-06 – Bảng chấm chi tiết (${selectedDeptName})` },
                  ].map((f) => (
                    <div key={f.code} className="p-2.5 rounded-lg border border-slate-200 flex items-center justify-between gap-2">
                      <span className="font-medium text-slate-800">{f.name}</span>
                      <div className="flex gap-1 shrink-0">
                        <button onClick={() => handleExportForm(f.code, 'xls')} className="px-2 py-1 rounded bg-emerald-600 text-white font-semibold hover:bg-emerald-700">.XLS</button>
                        <button onClick={() => handleExportForm(f.code, 'csv')} className="px-2 py-1 rounded bg-slate-700 text-white font-semibold hover:bg-slate-800">.CSV</button>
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

              {printModal === 'BM05' && (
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
                            <td className="border border-slate-400 p-1 font-bold">{r.proposedRank}</td>
                            <td className="border border-slate-400 p-1 text-center">{r.votes}/{activeMeeting.presentCount}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  <p><strong>4. Ý kiến khác:</strong> {activeMeeting.otherOpinions}. Kết thúc hồi {activeMeeting.timeEnd}.</p>
                </>
              )}

              {printModal !== 'BM05' && (
                <div className="space-y-3">
                  <div className="text-center">
                    <div className="text-base font-bold uppercase">BIỂU MẪU {printModal} – NĂM HỌC 2026 - 2027</div>
                    <div className="italic text-slate-600">
                      {printModal === 'BM01' || printModal === 'BM02' || printModal === 'BM03' || printModal === 'BM07'
                        ? `Viên chức: ${activeStaff?.name} – ${activeStaff?.dept}`
                        : printModal === 'BM04'
                        ? `Tổ: ${bm04Dept}`
                        : printModal === 'BM06'
                        ? `Toàn trường (83 nhân sự) – Trần tỷ lệ ${quotaMode}%`
                        : `Tổ: ${selectedDeptName}`}
                    </div>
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
    </div>
  );
}