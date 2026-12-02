import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  ShieldCheck,
  Users,
  Calendar,
  Award,
  FileSpreadsheet,
  FolderCheck,
  Printer,
  CheckCircle2,
  AlertTriangle,
  Info,
  Plus,
  Trash2,
  Edit3,
  Download,
  RefreshCw,
  Building2,
  UserCheck,
  ChevronRight,
  Lock,
  Unlock,
  Search,
  CheckSquare,
  X,
  LogOut,
  LogIn,
  KeyRound,
  Cloud,
  CloudOff,
  UploadCloud,
  Upload,
  Paperclip,
  Eye,
  FileText,
} from 'lucide-react';

// ============================================================================
// CẤU HÌNH KẾT NỐI CƠ SỞ DỮ LIỆU TẬP TRUNG (GOOGLE SHEETS APPS SCRIPT)
// ============================================================================
const STORAGE_KEY_V2 = 'thpt_namtruc_kpi_v3_vp8_data';
const CLOUD_URL_KEY = 'thpt_namtruc_kpi_cloud_url';
const AUTH_SESSION_KEY = 'thpt_namtruc_kpi_auth_session';
const DEFAULT_USER_PIN = '123456';

// ============================================================================
// BỘ KHUNG CHỐNG TRẮNG TRANG (ERROR BOUNDARY)
// ============================================================================
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error?.message || 'Lỗi không xác định' };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full rounded-2xl shadow-xl border border-rose-200 p-6 space-y-4">
            <div className="flex items-center gap-3 text-rose-600">
              <AlertTriangle className="w-8 h-8 shrink-0" />
              <h2 className="text-lg font-bold">Hệ thống phát hiện xung đột dữ liệu trình duyệt</h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Dữ liệu lưu tạm từ phiên bản cũ trên trình duyệt không tương thích với bản cập nhật mới.
              Vui lòng bấm nút bên dưới để làm mới bộ nhớ tạm và khởi động lại hệ thống.
            </p>
            <div className="bg-rose-50 text-rose-800 text-xs font-mono p-3 rounded-lg border border-rose-100 break-words">
              {this.state.errorMessage}
            </div>
            <button
              onClick={() => {
                try {
                  localStorage.removeItem(STORAGE_KEY_V2);
                  localStorage.removeItem(AUTH_SESSION_KEY);
                } catch {}
                window.location.reload();
              }}
              className="w-full py-2.5 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold text-sm transition"
            >
              Xóa bộ nhớ tạm & Tải lại trang ngay
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ============================================================================
// DỮ LIỆU GỐC TRƯỜNG THPT NAM TRỰC (NĂM HỌC 2026 - 2027)
// Căn cứ QĐ 158/QĐ-THPT NT, QĐ 5464/QĐ-SGDĐT, Quy chế 26/11/2026 & Bảng Email
// ============================================================================

const DEPARTMENTS = [
  { id: 'TOAN_TIN', name: 'Tổ Toán - Tin', shortName: 'Toán - Tin', hasCM12: false, phtInCharge: 'Đào Văn Duẩn (HT)' },
  { id: 'NGU_VAN', name: 'Tổ Ngữ văn', shortName: 'Ngữ văn', hasCM12: true, phtInCharge: 'Nguyễn Thị Nhàn (PHT)' },
  { id: 'TIENG_ANH', name: 'Tổ Tiếng Anh', shortName: 'Tiếng Anh', hasCM12: false, phtInCharge: 'Nguyễn Thị Nhàn (PHT)' },
  { id: 'VAT_LY_CN', name: 'Tổ Vật lý - CN', shortName: 'Vật lý - CN', hasCM12: true, phtInCharge: 'Nguyễn Văn Nam (PHT)' },
  { id: 'HOA_SINH', name: 'Tổ Hóa - Sinh', shortName: 'Hóa - Sinh', hasCM12: false, phtInCharge: 'Nguyễn Văn Nam (PHT)' },
  { id: 'SU_DIA_GDCD', name: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', shortName: 'Sử - Địa - GDCD - TD', hasCM12: false, phtInCharge: 'Nguyễn Thị Nhàn (PHT)' },
  { id: 'VAN_PHONG', name: 'Tổ Văn phòng', shortName: 'Văn phòng', hasCM12: false, phtInCharge: 'Đào Văn Duẩn (HT)' },
];

const STAFF_DATA = [
  // Ban Giám hiệu (3)
  { id: 1, name: 'Đào Văn Duẩn', email: 'daovanduan.namtruc@gmail.com', dept: 'TOAN_TIN', role: 'Hiệu trưởng', vtvlCode: 'VCQL 01/GD-THPT', group: 0, subject: 'Vật lý', isPartyMember: true },
  { id: 2, name: 'Nguyễn Văn Nam', email: 'nguyenvannam.namtruc@gmail.com', dept: 'HOA_SINH', role: 'Phó Hiệu trưởng', vtvlCode: 'VCQL 02/GD-THPT', group: 1, subject: 'Hóa học', isPartyMember: true },
  { id: 3, name: 'Nguyễn Thị Nhàn', email: 'nguyenthinhannd811@gmail.com', dept: 'NGU_VAN', role: 'Phó Hiệu trưởng', vtvlCode: 'VCQL 02/GD-THPT', group: 1, subject: 'Ngữ văn', isPartyMember: true },

  // Tổ Vật lý - CN (12 người)
  { id: 4, name: 'Đoàn Văn Ngư', email: 'congnghe.ngu@gmail.com', dept: 'VAT_LY_CN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Công nghệ (KTCN)', isPartyMember: true },
  { id: 5, name: 'Đoàn Thị Phương', email: 'doanphuong190590@gmail.com', dept: 'VAT_LY_CN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Công nghệ (KTCN)', isPartyMember: true },
  { id: 19, name: 'Đoàn Văn Doanh', email: 'qkkich@gmail.com', dept: 'VAT_LY_CN', role: 'Tổ trưởng CM', vtvlCode: 'VCQL 03/GD-THPT', group: 1, subject: 'Vật lý', isPartyMember: true },
  { id: 20, name: 'Vũ Thị Minh Ngọc', email: 'v.ngoc77@gmail.com', dept: 'VAT_LY_CN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Vật lý', isPartyMember: true },
  { id: 21, name: 'Trần Văn Toan', email: 'tranvantoan2981@gmail.com', dept: 'VAT_LY_CN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Vật lý', isPartyMember: true },
  { id: 22, name: 'Vũ Hữu Ích', email: 'vuichthptnamtruc@gmail.com', dept: 'VAT_LY_CN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Vật lý', isPartyMember: false },
  { id: 23, name: 'Nguyễn Thị Bích', email: 'nbich0602@gmail.com', dept: 'VAT_LY_CN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Vật lý', isPartyMember: false },
  { id: 24, name: 'Trần Thị Ngân', email: 'tranngan190789@gmail.com', dept: 'VAT_LY_CN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Vật lý', isPartyMember: false },
  { id: 25, name: 'Nguyễn Thị Phượng', email: 'phuonglynamtruc@gmail.com', dept: 'VAT_LY_CN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Vật lý', isPartyMember: true },
  { id: 26, name: 'Đoàn Thị Mơ', email: 'doanmok52@gmail.com', dept: 'VAT_LY_CN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Vật lý', isPartyMember: false },
  { id: 27, name: 'Nguyễn Lệ Thủy', email: 'thuychung.nd89@gmail.com', dept: 'VAT_LY_CN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Vật lý', isPartyMember: false },
  { id: 29, name: 'Trần Thị Xuyến', email: 'tranxuyenlv@gmail.com', dept: 'VAT_LY_CN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Vật lý', isPartyMember: false },

  // Tổ Hóa - Sinh (12 người)
  { id: 6, name: 'Trần Thị Dừa', email: 'duadhsphn@gmail.com', dept: 'HOA_SINH', role: 'Tổ trưởng CM', vtvlCode: 'VCQL 03/GD-THPT', group: 1, subject: 'Hóa học', isPartyMember: true },
  { id: 7, name: 'Triệu Thị Hảo', email: 'Trieuhao.sp2301@gmail.com', dept: 'HOA_SINH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Hóa học', isPartyMember: false },
  { id: 8, name: 'Trần Thị Dung', email: 'dungsphoak50@gmail.com', dept: 'HOA_SINH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Hóa học', isPartyMember: false },
  { id: 11, name: 'Trương Thị Nga', email: 'ngango.ak59hoa@gmail.com', dept: 'HOA_SINH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Hóa học', isPartyMember: false },
  { id: 12, name: 'Trần Văn Ngọc', email: 'ngoctrank46hoa@gmail.com', dept: 'HOA_SINH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Hóa học', isPartyMember: true },
  { id: 13, name: 'Vũ Ngọc Ánh', email: 'anhnt6682@gmail.com', dept: 'HOA_SINH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Hóa học', isPartyMember: false },
  { id: 14, name: 'Hoàng Văn Đoàn', email: 'hoangdoan201188@gamil.com', dept: 'HOA_SINH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Hóa học', isPartyMember: false },
  { id: 15, name: 'Trần Văn Chiêm', email: 'tranchiem.nt@gmail.com', dept: 'HOA_SINH', role: 'Phó Tổ trưởng CM', vtvlCode: 'VCQL 04/GD-THPT', group: 1, subject: 'Sinh học', isPartyMember: true },
  { id: 16, name: 'Trần Thị Tho', email: 'hongthogvsnt@gmail.com', dept: 'HOA_SINH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Sinh học', isPartyMember: true },
  { id: 17, name: 'Đặng Thị Huệ', email: 'minhkhanh0712@gmail.com', dept: 'HOA_SINH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Sinh học', isPartyMember: false },
  { id: 18, name: 'Nguyễn Như Quỳnh', email: 'nqminhkhang@mail.com', dept: 'HOA_SINH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Sinh học', isPartyMember: false },
  { id: 28, name: 'Vũ Thị Nhàn', email: 'vuthinhannt@gmail.com', dept: 'HOA_SINH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Sinh học', isPartyMember: false },

  // Tổ Sử - Địa - GDKT&PL - TD - QPAN (17 người)
  { id: 9, name: 'Đoàn Thị Hoa', email: 'Lily66666688@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'GDQP&AN', isPartyMember: false },
  { id: 10, name: 'Lê Xuân Tiến', email: 'tientdnamtruc@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'GDQP&AN', isPartyMember: true },
  { id: 30, name: 'Nguyễn Thị Trang', email: 'thutrang23071883@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Địa lý', isPartyMember: true },
  { id: 31, name: 'Lưu Thị Nga', email: 'luunga051085@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Địa lý', isPartyMember: false },
  { id: 32, name: 'Trần Quang Phụng', email: 'tranquangphungnamtruc@gmail.com', dept: 'SU_DIA_GDCD', role: 'Phó Tổ trưởng CM', vtvlCode: 'VCQL 04/GD-THPT', group: 1, subject: 'Địa lý', isPartyMember: true },
  { id: 33, name: 'Vũ Thị Hồng Gấm', email: 'vuhonggamthptnamtruc@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'GDKT&PL', isPartyMember: false },
  { id: 34, name: 'Phạm Thị Loan', email: 'thanhloannamtruc@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'GDKT&PL', isPartyMember: true },
  { id: 35, name: 'Đỗ Thị Yến', email: 'dothihaiyennamtruc@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Lịch sử', isPartyMember: true },
  { id: 36, name: 'Lê Thị Xuân Thu', email: 'lexuanthu1980@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Lịch sử', isPartyMember: false },
  { id: 37, name: 'Lê Thị Mây', email: 'lemaythptnt85@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Lịch sử', isPartyMember: false },
  { id: 38, name: 'Trần Thị Phương Thảo', email: 'phuongthaosphn@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Lịch sử', isPartyMember: false },
  { id: 39, name: 'Nguyễn Thị Thu Hương', email: 'huongndtq@gmail.com', dept: 'SU_DIA_GDCD', role: 'Tổ trưởng CM', vtvlCode: 'VCQL 03/GD-THPT', group: 1, subject: 'Lịch sử', isPartyMember: true },
  { id: 40, name: 'Trần Công Đắc', email: 'dacdaika@gmail.com', dept: 'SU_DIA_GDCD', role: 'Phó Tổ trưởng CM', vtvlCode: 'VCQL 04/GD-THPT', group: 1, subject: 'GDTC', isPartyMember: true },
  { id: 41, name: 'Đoàn Văn Hiện', email: 'vanhien.namtruc.09@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'GDTC', isPartyMember: false },
  { id: 42, name: 'Đỗ Văn Ngợi', email: 'minhngoi.namtruc@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'GDTC', isPartyMember: false },
  { id: 43, name: 'Mai Thị Thanh', email: 'maithanh.namtruc@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'GDTC', isPartyMember: false },
  { id: 44, name: 'Trần Thị Thanh Thúy', email: 'thuytran.91.tt@gmail.com', dept: 'SU_DIA_GDCD', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'GDTC', isPartyMember: true },

  // Tổ Tiếng Anh (8 người)
  { id: 45, name: 'Trần Thị Hạnh', email: 'tranthihanh.thpt.namtruc@gmail.com', dept: 'TIENG_ANH', role: 'Tổ trưởng CM', vtvlCode: 'VCQL 03/GD-THPT', group: 1, subject: 'Tiếng Anh', isPartyMember: true },
  { id: 46, name: 'Trần Thanh Mai', email: 'maithanhtran81@gmail.com', dept: 'TIENG_ANH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Tiếng Anh', isPartyMember: false },
  { id: 47, name: 'Nguyễn Ngọc Hà', email: 'ngochamitan2015@gmail.com', dept: 'TIENG_ANH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Tiếng Anh', isPartyMember: false },
  { id: 48, name: 'Trần Thị Nhung', email: 'trannhungnd84@gmail.com', dept: 'TIENG_ANH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Tiếng Anh', isPartyMember: false },
  { id: 49, name: 'Vũ Thị Thúy', email: 'thuyvunt@gmail.com', dept: 'TIENG_ANH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Tiếng Anh', isPartyMember: false },
  { id: 50, name: 'Nguyễn Thị Thư', email: 'duythu8186@gmail.com', dept: 'TIENG_ANH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Tiếng Anh', isPartyMember: false },
  { id: 51, name: 'Trần Thị Hải Ly', email: 'lyhaitran.namtruc@gmail.com', dept: 'TIENG_ANH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Tiếng Anh', isPartyMember: false },
  { id: 52, name: 'Nguyễn Thị Mai Thu', email: 'Maithu.ulis@gmail.com', dept: 'TIENG_ANH', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Tiếng Anh', isPartyMember: false },

  // Tổ Toán - Tin (13 người)
  { id: 53, name: 'Đặng Quang Bốn', email: 'bontnd@gmail.com', dept: 'TOAN_TIN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Tin học', isPartyMember: true },
  { id: 54, name: 'Nguyễn Thị Ngọc', email: 'nguyenngoc31tin@gmail.com', dept: 'TOAN_TIN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Tin học', isPartyMember: false },
  { id: 55, name: 'Nguyễn Thị Thanh', email: 'thanhthanh.13590@gmail.com', dept: 'TOAN_TIN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Tin học', isPartyMember: false },
  { id: 56, name: 'Hoàng Quốc Việt', email: 'k30tin@gmail.com', dept: 'TOAN_TIN', role: 'Phó Tổ trưởng CM', vtvlCode: 'VCQL 04/GD-THPT', group: 1, subject: 'Tin học', isPartyMember: true },
  { id: 57, name: 'Đàm Thuý Vinh', email: 'damthuyvinh.nt@gmail.com', dept: 'TOAN_TIN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Tin học', isPartyMember: false },
  { id: 58, name: 'Vũ Đức Đoàn', email: 'vudoan002@gmail.com', dept: 'TOAN_TIN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Toán', isPartyMember: false },
  { id: 59, name: 'Trần Thị Minh Ngọc', email: 'ngoccuong2285@gmail.com', dept: 'TOAN_TIN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Toán', isPartyMember: false },
  { id: 60, name: 'Đỗ Hải Thu', email: 'dothu.namtruc@gmail.com', dept: 'TOAN_TIN', role: 'Tổ trưởng CM', vtvlCode: 'VCQL 03/GD-THPT', group: 1, subject: 'Toán', isPartyMember: true },
  { id: 61, name: 'Đoàn Thị Hậu', email: 'doanhau83@gmail.com', dept: 'TOAN_TIN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Toán', isPartyMember: false },
  { id: 62, name: 'Cao Thị Thắm', email: 'caothamsp2@gmail.com', dept: 'TOAN_TIN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Toán', isPartyMember: false },
  { id: 63, name: 'Tô Thị Huệ', email: 'huesinhson@gmail.com', dept: 'TOAN_TIN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Toán', isPartyMember: false },
  { id: 64, name: 'Bùi Thị Thủy', email: 'thuthuy1988.nt@gmail.com', dept: 'TOAN_TIN', role: 'Phó Tổ trưởng CM', vtvlCode: 'VCQL 04/GD-THPT', group: 1, subject: 'Toán', isPartyMember: true },
  { id: 65, name: 'Trần Thanh Tùng', email: 'gatco1989@gmail.com', dept: 'TOAN_TIN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Toán', isPartyMember: false },

  // Tổ Ngữ văn (11 người)
  { id: 66, name: 'Trần Thị Thìn', email: 'tranthuthinnt@gmail.com', dept: 'NGU_VAN', role: 'Tổ trưởng CM', vtvlCode: 'VCQL 03/GD-THPT', group: 1, subject: 'Ngữ văn', isPartyMember: true },
  { id: 67, name: 'Mai Thu Đông', email: 'thudongnv12@gmail.com', dept: 'NGU_VAN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Ngữ văn', isPartyMember: true },
  { id: 68, name: 'Lê Thị Ánh Tuyết', email: 'anhtuyet.namtruc@gmail.com', dept: 'NGU_VAN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Ngữ văn', isPartyMember: false },
  { id: 69, name: 'Trần Thị Xuân Nhiệm', email: 'trannhiem0378@gmail.com', dept: 'NGU_VAN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Ngữ văn', isPartyMember: false },
  { id: 70, name: 'Vũ Thị Hoài', email: 'hoaiptnt78@gmail.com', dept: 'NGU_VAN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Ngữ văn', isPartyMember: false },
  { id: 71, name: 'Nguyễn Thị Vân', email: 'nguyenvanntnd@gmail.com', dept: 'NGU_VAN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Ngữ văn', isPartyMember: false },
  { id: 72, name: 'Lương Thị Phương', email: 'mangcaugai2004.comil.com', dept: 'NGU_VAN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Ngữ văn', isPartyMember: false },
  { id: 73, name: 'Trần Thị Khánh Linh', email: 'khanhlinhnamtruc@gmail.com', dept: 'NGU_VAN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Ngữ văn', isPartyMember: false },
  { id: 74, name: 'Nguyễn Thị Hoa', email: 'haitrieuhoa@gmail.com', dept: 'NGU_VAN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Ngữ văn', isPartyMember: false },
  { id: 75, name: 'Lê Kiêm Huyền', email: 'kiemhuyen89@gmail.com', dept: 'NGU_VAN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Ngữ văn', isPartyMember: false },
  { id: 76, name: 'Vũ Thị Hiền', email: 'vuhiensp.92@gmail.com', dept: 'NGU_VAN', role: 'Giáo viên', vtvlCode: 'CMNV 01/GD-THPT', group: 2, subject: 'Ngữ văn', isPartyMember: false },

  // Tổ Văn phòng (8 người - Đủ 08 vị trí theo QĐ 5464/QĐ-SGDĐT & Phụ lục VII)
  { id: 77, name: 'Lê Thị Thịnh', email: 'hongthinhttnt@gmail.com', dept: 'VAN_PHONG', role: 'Tổ trưởng VP (Kế toán)', vtvlCode: 'VCHT12/GD-THPT (Bậc 3)', group: 1, subject: 'Kế toán', isPartyMember: true },
  { id: 78, name: 'Bùi Thu Hà', email: 'buiviethand2000@gmail.com', dept: 'VAN_PHONG', role: 'Thiết bị, thí nghiệm', vtvlCode: 'VCHT04/GD-THPT (Bậc 3)', group: 3, subject: 'Thiết bị, thí nghiệm', isPartyMember: false },
  { id: 80, name: 'Vũ Thị Phượng', email: 'hoahongcogaint@gmail.com', dept: 'VAN_PHONG', role: 'Y tế trường học', vtvlCode: 'VCHT06/GD-THPT (Bậc 2)', group: 3, subject: 'Y tế trường học', isPartyMember: false },
  { id: 79, name: 'Nguyễn Thị Mai', email: 'mai0916359760@gmail.com', dept: 'VAN_PHONG', role: 'Văn thư kiêm Thủ quỹ, Giáo vụ', vtvlCode: 'VCHT14/GD-THPT (Bậc 3)', group: 3, subject: 'Văn thư - Thủ quỹ', isPartyMember: false },
  { id: 83, name: 'Trần Văn Năm', email: 'tanthenam@gmail.com', dept: 'VAN_PHONG', role: 'Bảo vệ (HĐ)', vtvlCode: 'HĐ (NĐ 111/2022)', group: 4, subject: 'Bảo vệ', isPartyMember: false },
  { id: 84, name: 'Lê Anh Vũ', email: 'abcd@gmail.com', dept: 'VAN_PHONG', role: 'Bảo vệ (HĐ)', vtvlCode: 'HĐ (NĐ 111/2022)', group: 4, subject: 'Bảo vệ', isPartyMember: false },
  { id: 82, name: 'Đặng Tất Thắng', email: 'abc@gmail.com', dept: 'VAN_PHONG', role: 'Phục vụ (Tạp vụ - HĐ)', vtvlCode: 'HĐ (NĐ 111/2022)', group: 4, subject: 'Phục vụ', isPartyMember: false },
  { id: 81, name: 'Vũ Thị Minh Nguyệt', email: 'vunguyetnt1984@gmail.com', dept: 'VAN_PHONG', role: 'Thư viện viên', vtvlCode: 'VCHT07/GD-THPT (Bậc 3)', group: 3, subject: 'Thư viện', isPartyMember: false },
];

// ============================================================================
// DANH MỤC SẢN PHẨM, CÔNG VIỆC RIÊNG CỦA 08 VỊ TRÍ TỔ VĂN PHÒNG & HỖ TRỢ (QĐ 5464 & QĐ 173)
// Tổng 70,00 điểm/quý: T1 (25đ) | T2 (10đ) | T3 (10đ) | T4 (10đ) | T5 (8đ) | T6 (7đ)
// ============================================================================

const OFFICE_STAFF_CATALOG = {
  KE_TOAN: [
    { axis: 'T1', code: 'KT1.01', name: 'Ghi chép, hạch toán kế toán thu – chi; soát xét chứng từ; tham mưu cập nhật Quy chế chi tiêu nội bộ & quy trình thanh toán', assigned: 8.5, mc: 'SoKeToan_QCTNB_ChungTu' },
    { axis: 'T1', code: 'KT1.02', name: 'Lập dự toán, dự trù chi tiêu; lập Báo cáo tài chính, Báo cáo kế toán quản trị, Báo cáo quyết toán định kỳ', assigned: 8.5, mc: 'DuToan_BCTC_QuyetToan' },
    { axis: 'T1', code: 'KT1.03', name: 'Hoàn thành chuyển kinh phí chi lương cho CBGVNV trước ngày 15 hàng tháng & giải quyết kịp thời chế độ, chính sách', assigned: 8, mc: 'BangLuong_UNC_CheDo' },
    { axis: 'T2', code: 'KT2.01', name: 'Dự trù, thanh quyết toán kịp thời kinh phí dạy học, kỳ thi, hội họp; phân tích sử dụng kinh phí tiết kiệm, hiệu quả', assigned: 5, mc: 'DuTru_ThanhToan_PhanTich' },
    { axis: 'T2', code: 'KT2.02', name: 'Lập bảng biểu, niêm yết và thực hiện công khai Báo cáo tài chính, công khai các loại quỹ ngoài ngân sách', assigned: 5, mc: 'BieuMau_BienBan_CongKhaiTC' },
    { axis: 'T3', code: 'KT3.01', name: 'Tham mưu công tác cán bộ; theo dõi nâng lương, PCTN, Hội đồng lương & đối chiếu BHXH, BHYT, BHTN cho CBGVNV', assigned: 3.5, mc: 'SoNangLuong_HDL_BHXH' },
    { axis: 'T3', code: 'KT3.02', name: 'Đề xuất phương án, dự thảo hợp đồng lao động; hướng dẫn CBGVNV, học sinh, phụ huynh hoàn thiện thủ tục tài chính', assigned: 3.5, mc: 'ToTrinh_HDLD_HoTroTC' },
    { axis: 'T3', code: 'KT3.03', name: 'Tham gia tập huấn, bồi dưỡng, tự bồi dưỡng cập nhật chính sách, chế độ kế toán – tài chính nâng cao năng lực bậc 3', assigned: 3, mc: 'ChungNhan_BoiDuong_KT' },
    { axis: 'T4', code: 'KT4.01', name: 'Bảo quản, lưu trữ hồ sơ, tài liệu, chứng từ kế toán đúng nguyên tắc và bảo mật; phòng ngừa sai sót, thất thoát', assigned: 3.5, mc: 'DanhMuc_LuuTru_ChungTu' },
    { axis: 'T4', code: 'KT4.02', name: 'Phối hợp cùng thủ quỹ kiểm kê quỹ tiền mặt định kỳ hàng tháng và báo cáo tình hình thu – chi, tồn quỹ với Hiệu trưởng', assigned: 3.5, mc: 'BienBan_KiemKeQuy_HangThang' },
    { axis: 'T4', code: 'KT4.03', name: 'Theo dõi sổ sách tài sản công, CCDC; phối hợp kiểm kê tài sản định kỳ & hoàn thiện hồ sơ mua sắm, sửa chữa CSVC', assigned: 3, mc: 'SoTaiSan_BienBan_KiemKe' },
    { axis: 'T5', code: 'KT5.01', name: 'Vận hành phần mềm kế toán, DVC Kho bạc điện tử, hóa đơn điện tử, BHXH điện tử & thanh toán không dùng tiền mặt', assigned: 4, mc: 'NhatKy_DVC_KhoBac_PMKT' },
    { axis: 'T5', code: 'KT5.02', name: 'Đổi mới, chuẩn hóa biểu mẫu chứng từ, số hóa sổ sách tài chính & cải tiến quy trình thanh toán nội bộ', assigned: 4, mc: 'BoMauBieu_CaiTien_QuyTrinh' },
    { axis: 'T6', code: 'KT6.01', name: 'Tự kiểm tra tài chính – kế toán; phối hợp kiểm tra nội bộ, thanh tra/kiểm toán, giải trình và khắc phục sau kiểm tra', assigned: 2, mc: 'BaoCao_TuKiemTra_TCKT' },
    { axis: 'T6', code: 'KT6.02', name: 'Thực hiện đầy đủ, đúng hạn chế độ báo cáo định kỳ, đột xuất về thu – chi tài chính, tài sản công gửi HT & Sở GD&ĐT', assigned: 2, mc: 'BaoCao_DinhKy_DotXuat_TC' },
    { axis: 'T6', code: 'KT6.03', name: 'Thực hiện công tác tiếp tân khi nhà trường có khách và làm thêm công việc giáo vụ khi được triệu tập', assigned: 1.5, mc: 'LichPhanCong_TiepTan_GV' },
    { axis: 'T6', code: 'KT6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng/Lãnh đạo đơn vị', assigned: 1.5, mc: 'PhieuGiaoViec_DotXuat_KT' },
  ],
  THIET_BI: [
    { axis: 'T1', code: 'TB1.01', name: 'Lập kế hoạch sử dụng, mua sắm, sửa chữa thiết bị năm học; tiếp nhận đăng ký & theo dõi tiết dạy phòng chức năng', assigned: 8.5, mc: 'KeHoachTB_SoDangKyPhong' },
    { axis: 'T1', code: 'TB1.02', name: 'Phối hợp GV chuẩn bị đầy đủ thiết bị, hóa chất, vật liệu thực hành tại phòng Lý, Hóa – Sinh, vi tính, Nghe – Nhìn', assigned: 8.5, mc: 'PhieuMuonTra_NhatKyPTN' },
    { axis: 'T1', code: 'TB1.03', name: 'Quản lý, bảo quản, sử dụng tài sản, thiết bị các phòng bộ môn; lưu giữ hồ sơ thiết bị & trực tiếp sửa chữa đơn giản', assigned: 8, mc: 'SoTaiSanTB_NhatKySuaChua' },
    { axis: 'T2', code: 'TB2.01', name: 'Chủ trì sinh hoạt chuyên đề về thiết bị, thí nghiệm ở trường; chủ trì tổ chức làm đồ dùng dạy học tự làm', assigned: 5, mc: 'BienBanChuyenDe_DoDungTuLam' },
    { axis: 'T2', code: 'TB2.02', name: 'Phối hợp tổ chức, hỗ trợ kỹ thuật và tham gia đánh giá các cuộc thi KHKT, STEM của học sinh từ cấp trường trở lên', assigned: 5, mc: 'BienBan_HoTro_KHKT_STEM' },
    { axis: 'T3', code: 'TB3.01', name: 'Trực tiếp giúp việc PHT phụ trách (ông Nguyễn Văn Nam); phối hợp tổ CM, GV, HS khai thác hiệu quả thiết bị dạy học', assigned: 3.5, mc: 'SoTheoDoi_KhaiThac_TBDH' },
    { axis: 'T3', code: 'TB3.02', name: 'Thứ 6 hàng tuần kiểm tra kỹ thuật, vệ sinh thiết bị, phòng chức năng; báo cáo PHT số tiết GV không dạy theo đăng ký', assigned: 3.5, mc: 'SoKiemTraThu6_BaoCaoPHT' },
    { axis: 'T3', code: 'TB3.03', name: 'Hoàn thành chương trình bồi dưỡng; tự học, tự bồi dưỡng nâng cao năng lực nghiệp vụ thiết bị, thí nghiệm bậc 3', assigned: 3, mc: 'ChungNhan_BoiDuong_TB' },
    { axis: 'T4', code: 'TB4.01', name: 'Bảo đảm an toàn lao động, an toàn hóa chất, điện và PCCC trong suốt quá trình chuẩn bị, thực hành, thí nghiệm & lưu kho', assigned: 4, mc: 'SoHoaChat_KiemTraPCCC_PTN' },
    { axis: 'T4', code: 'TB4.02', name: 'Báo cáo và đề xuất với Hiệu trưởng phương án thanh lý, tiêu hủy thiết bị, hóa chất hỏng, hết hạn sử dụng đúng quy định', assigned: 3, mc: 'ToTrinh_BienBan_ThanhLyTB' },
    { axis: 'T4', code: 'TB4.03', name: 'Kiểm kê định kỳ trang thiết bị, hóa chất, đồ dùng dạy học; tham gia kiểm kê tài sản định kỳ hàng năm của nhà trường', assigned: 3, mc: 'BienBan_KiemKe_TB_TaiSan' },
    { axis: 'T5', code: 'TB5.01', name: 'Chủ trì khai thác, vận hành phần mềm quản lý thiết bị dạy học; số hóa danh mục thiết bị, hóa chất & sổ thực hành', assigned: 4, mc: 'DuLieu_PhanMem_QuanLyTB' },
    { axis: 'T5', code: 'TB5.02', name: 'Cải tiến đăng ký mượn thiết bị/phòng bộ môn trực tuyến; hỗ trợ GV khai thác phòng vi tính, Nghe – Nhìn & thí nghiệm số', assigned: 4, mc: 'LichDangKyOnline_HuongDanSo' },
    { axis: 'T6', code: 'TB6.01', name: 'Lập báo cáo định kỳ công tác thiết bị; cuối HKI & năm học thống kê số tiết thực hành, thí nghiệm, sử dụng CNTT', assigned: 2, mc: 'BaoCao_ThongKe_ThucHanh' },
    { axis: 'T6', code: 'TB6.02', name: 'Phối hợp kiểm tra nội bộ công tác thiết bị, thí nghiệm & chuẩn bị hồ sơ minh chứng kiểm định trường chuẩn quốc gia', assigned: 2, mc: 'BienBanKTNB_MinhChungKDCL' },
    { axis: 'T6', code: 'TB6.03', name: 'Thực hiện công tác tiếp tân khi nhà trường có khách và làm thêm công việc giáo vụ khi được triệu tập', assigned: 1.5, mc: 'LichPhanCong_TiepTan_GV' },
    { axis: 'T6', code: 'TB6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng/Lãnh đạo đơn vị', assigned: 1.5, mc: 'PhieuGiaoViec_DotXuat_TB' },
  ],
  Y_TE: [
    { axis: 'T1', code: 'YT1.01', name: 'Lập kế hoạch y tế trường học; tổ chức khám sức khỏe định kỳ đầu năm học & cập nhật sổ theo dõi sức khỏe học sinh', assigned: 8.5, mc: 'KeHoachYT_SoSucKhoeHS' },
    { axis: 'T1', code: 'YT1.02', name: 'Khám chữa bệnh thông thường, sơ cấp cứu ban đầu cho HS, CBGVNV; tư vấn bệnh tật, dinh dưỡng, thể chất, tinh thần', assigned: 8.5, mc: 'SoTrucYTe_CapThuoc_TuVan' },
    { axis: 'T1', code: 'YT1.03', name: 'Lập sổ theo dõi vệ sinh học đường hàng ngày; từng buổi học kiểm tra vệ sinh, bàn ghế, ánh sáng, phòng chống dịch bệnh', assigned: 8, mc: 'SoVeSinh_KiemTraPhongHoc' },
    { axis: 'T2', code: 'YT2.01', name: 'Tuyên truyền giáo dục sức khỏe, bệnh học đường, HIV/AIDS, ATTP; bảo đảm ATVSLĐ, phòng chống tai nạn thương tích', assigned: 5, mc: 'TaiLieu_BienBan_TruyenThongYT' },
    { axis: 'T2', code: 'YT2.02', name: 'Bảo đảm trực y tế, cơ số thuốc và dụng cụ sơ cứu phục vụ kỳ thi, hội thao, hoạt động trải nghiệm, ngoại khóa', assigned: 5, mc: 'LichTrucYTe_KyThi_SuKien' },
    { axis: 'T3', code: 'YT3.01', name: 'Hàng ngày hướng dẫn và giám sát nhân viên vệ sinh quét dọn trường học; chịu trách nhiệm trước HT về vệ sinh học đường', assigned: 3.5, mc: 'SoGiamSat_VeSinh_HangNgay' },
    { axis: 'T3', code: 'YT3.02', name: 'Phối hợp gia đình, GVCN, Đoàn trường và cộng đồng chăm sóc sức khỏe người học & chấn chỉnh nề nếp vệ sinh các lớp', assigned: 3.5, mc: 'SoPhoiHop_ChamDiemVeSinh' },
    { axis: 'T3', code: 'YT3.03', name: 'Tham gia đầy đủ tập huấn, bồi dưỡng chuyên môn y tế trường học, phòng chống dịch bệnh và sơ cấp cứu', assigned: 3, mc: 'ChungNhan_TapHuan_YTe' },
    { axis: 'T4', code: 'YT4.01', name: 'Tham mưu bảo đảm CSVC, thiết bị phòng y tế, tủ thuốc thiết yếu; quản lý xuất – nhập thuốc chặt chẽ, không để quá hạn', assigned: 3.5, mc: 'SoXuatNhapThuoc_KiemKeTuThuoc' },
    { axis: 'T4', code: 'YT4.02', name: 'Giám sát vệ sinh môi trường, nước uống, công trình vệ sinh, xử lý rác thải; đề xuất khắc phục hư hỏng mất an toàn', assigned: 3.5, mc: 'BaoCao_VSMT_PhieuDeXuatSC' },
    { axis: 'T4', code: 'YT4.03', name: 'Quản lý, lưu trữ bảo mật hồ sơ y tế trường học, phòng chống dịch bệnh và phối hợp quản lý dữ liệu BHYT học sinh', assigned: 3, mc: 'DanhMucHoSoYTe_DSBHYT' },
    { axis: 'T5', code: 'YT5.01', name: 'Số hóa danh sách theo dõi sức khỏe HS, sổ vệ sinh học đường; cập nhật dữ liệu y tế ngành & hướng dẫn DVC BHYT', assigned: 4, mc: 'DuLieuSo_SucKhoe_VeSinh' },
    { axis: 'T5', code: 'YT5.02', name: 'Cải tiến kiểm tra & phản hồi nhanh vệ sinh, an toàn phòng học từng buổi qua bảng kiểm chuẩn hóa và nhóm Zalo trường', assigned: 4, mc: 'BangKiemChuanHoa_NhatKyZalo' },
    { axis: 'T6', code: 'YT6.01', name: 'Trực tiếp giúp việc PHT phụ trách (bà Nguyễn Thị Nhàn) về công tác y tế, lao động vệ sinh, trường xanh – sạch – đẹp', assigned: 2, mc: 'KeHoach_MinhChung_KiemDinhYT' },
    { axis: 'T6', code: 'YT6.02', name: 'Đầu mối phối hợp Trạm Y tế xã triển khai y tế trường học; thống kê, báo cáo định kỳ, đột xuất theo quy định', assigned: 2, mc: 'BienBanPhoiHop_BaoCaoYTe' },
    { axis: 'T6', code: 'YT6.03', name: 'Thực hiện công tác tiếp tân khi nhà trường có khách và làm thêm công việc giáo vụ khi được triệu tập', assigned: 1.5, mc: 'LichPhanCong_TiepTan_GV' },
    { axis: 'T6', code: 'YT6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng/Ban Giám hiệu', assigned: 1.5, mc: 'PhieuGiaoViec_DotXuat_YT' },
  ],
  VAN_THU: [
    { axis: 'T1', code: 'VT1.01', name: 'Tiếp nhận, vào sổ công văn đi – đến; hàng ngày 02 lần cập nhật Gmail trường & vnptioffice.vn, chuyển văn bản kịp thời', assigned: 9, mc: 'SoCongVan_NhatKy_iOffice' },
    { axis: 'T1', code: 'VT1.02', name: 'Quản lý, sử dụng an toàn con dấu nhà trường; soát xét thể thức văn bản ban hành; quản lý, cấp phát văn bằng, chứng chỉ', assigned: 8, mc: 'SoCapPhatBang_QuanLyConDau' },
    { axis: 'T1', code: 'VT1.03', name: 'Quản lý, lập hồ sơ, lưu giữ và thống kê lưu trữ văn bản đi – đến cùng hồ sơ chung (bản giấy và Google Drive)', assigned: 8, mc: 'DanhMucLuuTru_KhoDrive' },
    { axis: 'T2', code: 'VT2.01', name: 'Kiêm nhiệm giáo vụ: quản lý, chuẩn hóa, lưu trữ hệ thống hồ sơ, sổ sách học sinh (học bạ, sổ đăng bộ, chuyển trường...)', assigned: 5, mc: 'SoDangBo_BienBanGiaoNhanHS' },
    { axis: 'T2', code: 'VT2.02', name: 'Phối hợp tuyển sinh lớp 10, kiểm tra định kỳ, thi tốt nghiệp THPT & tổng hợp kết quả học tập, rèn luyện học sinh', assigned: 5, mc: 'HoSoTuyenSinh_KyThi_GiaoVu' },
    { axis: 'T3', code: 'VT3.01', name: 'Trực tiếp giúp việc PHT phụ trách chuyên môn (ông Nguyễn Văn Nam) trong tổng hợp, quản lý sổ sách, hồ sơ giáo vụ', assigned: 3.5, mc: 'BangTongHop_XacNhanPHT' },
    { axis: 'T3', code: 'VT3.02', name: 'Phối hợp các tổ CM, GVCN, CBGVNV, phụ huynh, học sinh luân chuyển văn bản, sao y, xác nhận và trả hồ sơ hành chính', assigned: 3.5, mc: 'SoCapGiayXacNhan_GiaoNhanHS' },
    { axis: 'T3', code: 'VT3.03', name: 'Hoàn thành chương trình bồi dưỡng, tự bồi dưỡng nâng cao nghiệp vụ văn thư – lưu trữ, giáo vụ và thủ quỹ bậc 3', assigned: 3, mc: 'ChungNhan_BoiDuong_VTLT' },
    { axis: 'T4', code: 'VT4.01', name: 'Kiêm nhiệm thủ quỹ: thu – chi tiền mặt theo chứng từ; bảo quản an toàn tuyệt đối tiền mặt; cập nhật sổ quỹ & kiểm kê tháng', assigned: 4, mc: 'SoQuyTienMat_BienBanKiemKe' },
    { axis: 'T4', code: 'VT4.02', name: 'Bảo đảm an ninh, bảo mật con dấu, tài liệu mật, phôi văn bằng và dữ liệu hồ sơ học sinh, CBGVNV', assigned: 3, mc: 'NhatKy_BaoMat_Dau_TaiLieu' },
    { axis: 'T4', code: 'VT4.03', name: 'Tham gia kiểm kê tài sản định kỳ hàng năm và bảo quản thiết bị văn phòng được giao sử dụng', assigned: 3, mc: 'BienBan_KiemKeTaiSan_Nam' },
    { axis: 'T5', code: 'VT5.01', name: 'Vận hành thông suốt vnptioffice.vn, ký số, lập hồ sơ điện tử chuẩn hóa trên Google Drive & hướng dẫn DVC trực tuyến', assigned: 4, mc: 'HeThong_iOffice_HoSoDienTu' },
    { axis: 'T5', code: 'VT5.02', name: 'Cải tiến quy trình tiếp nhận, phân luồng văn bản, thống kê lưu trữ và giải quyết thủ tục hồ sơ học sinh theo hướng số hóa', assigned: 4, mc: 'QuyTrinh_MauBieu_CaiTienVT' },
    { axis: 'T6', code: 'VT6.01', name: 'Phối hợp kiểm tra nội bộ công tác văn thư – lưu trữ, kiểm kê quỹ tiền mặt & hoàn thiện hồ sơ minh chứng kiểm định', assigned: 2, mc: 'BienBanKTNB_KhacPhuc_VTLT' },
    { axis: 'T6', code: 'VT6.02', name: 'Thực hiện đầy đủ, đúng hạn chế độ báo cáo, thống kê định kỳ và đột xuất về văn thư – lưu trữ, bằng cấp, giáo vụ, tiền mặt', assigned: 2, mc: 'BaoCaoThongKe_VTLT_Quy' },
    { axis: 'T6', code: 'VT6.03', name: 'Thực hiện công tác tiếp tân khi nhà trường có khách đến công tác, làm việc', assigned: 1.5, mc: 'LichTiepKhach_DanhGiaLD' },
    { axis: 'T6', code: 'VT6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng/Lãnh đạo đơn vị', assigned: 1.5, mc: 'PhieuGiaoViec_DotXuat_VT' },
  ],
  BAO_VE: [
    { axis: 'T1', code: 'BV1.01', name: 'Bảo vệ tài sản nhà trường; bảo vệ tính mạng, tài sản của CBGVNV, học sinh khi đến trường công tác, học tập', assigned: 9, mc: 'SoGiaoNhanCa_BaoCaoAnNinh' },
    { axis: 'T1', code: 'BV1.02', name: 'Thường xuyên đóng cổng, kiểm soát người & phương tiện ra vào ngày đêm; không cho người lạ vào & HS ra ngoài giờ học', assigned: 8, mc: 'SoRaVaoCong_GiayXinPhepHS' },
    { axis: 'T1', code: 'BV1.03', name: 'Nghiêm túc trực 24/24 theo lịch phân công giữa 02 nhân viên; thực hiện tuần tra ban đêm và bàn giao ca chặt chẽ', assigned: 8, mc: 'LichTruc_SoTuanTra_BanGiaoCa' },
    { axis: 'T2', code: 'BV2.01', name: 'Khóa, mở cửa các phòng học, phòng họp, phòng chức năng theo thời khóa biểu và lịch công tác', assigned: 5, mc: 'NhatKy_MoKhoaPhongHoc' },
    { axis: 'T2', code: 'BV2.02', name: 'Bảo đảm trật tự an ninh khu vực cổng, sân trường, nhà xe; phục vụ bảo vệ các kỳ thi, lễ khai giảng, hội họp, sự kiện', assigned: 5, mc: 'LichTrucSuKien_KyThi_BV' },
    { axis: 'T3', code: 'BV3.01', name: 'Chấp hành kỷ luật lao động, nội quy cơ quan, lịch trực luân phiên; trang phục gọn gàng, lịch sự khi làm việc', assigned: 5, mc: 'BangChamCong_SoTrucLanhDao' },
    { axis: 'T3', code: 'BV3.02', name: 'Ứng xử văn hóa khi tiếp khách đến trường; nhiệt tình, chu đáo hướng dẫn khách đến đúng bộ phận làm việc', assigned: 5, mc: 'SoTheoDoiKhach_PhanHoi' },
    { axis: 'T4', code: 'BV4.01', name: 'Phát hiện, ngăn chặn, trấn áp kịp thời kẻ xấu đột nhập ngày đêm; bảo vệ danh dự, thân thể, tài sản của trường & thành viên', assigned: 4, mc: 'SoTrucAnNinh_BienBanXuLy' },
    { axis: 'T4', code: 'BV4.02', name: 'Kiểm tra, phát hiện các lớp/cá nhân làm hư hỏng tài sản nhà trường; báo ngay Lãnh đạo trực và lập biên bản xử lý', assigned: 3, mc: 'BienBanHienTruong_BaoCaoLD' },
    { axis: 'T4', code: 'BV4.03', name: 'Kiểm tra an toàn PCCC, phòng chống thiên tai, hệ thống điện, nước và khu vực thi công/dễ phát sinh rủi ro trong ca trực', assigned: 3, mc: 'SoTrucPCCC_AnToanTruSo' },
    { axis: 'T5', code: 'BV5.01', name: 'Khai thác hiệu quả hệ thống camera an ninh và sử dụng kênh liên lạc nhanh (nhóm Zalo trực/điện thoại) báo cáo tình huống', assigned: 4, mc: 'NhatKyCamera_BaoCaoZalo' },
    { axis: 'T5', code: 'BV5.02', name: 'Cải tiến lộ trình tuần tra, kiểm soát an ninh và thực hành tiết kiệm điện, nước tại các dãy phòng học, sân trường sau giờ', assigned: 4, mc: 'SoTruc_DeXuatCaiTienAnNinh' },
    { axis: 'T6', code: 'BV6.01', name: 'Phối hợp chính quyền địa phương, Công an xã và lực lượng bảo vệ pháp luật bảo đảm ANTT địa bàn và cổng trường', assigned: 2.5, mc: 'BienBanPhoiHop_CongAnXa' },
    { axis: 'T6', code: 'BV6.02', name: 'Ghi chép đầy đủ sổ giao ca, sổ theo dõi ra vào và báo cáo định kỳ, đột xuất tình hình an ninh, CSVC cho Lãnh đạo', assigned: 2.5, mc: 'SoTrucBaoVe_BaoCaoAnNinh' },
    { axis: 'T6', code: 'BV6.03', name: 'Thực hiện các nhiệm vụ đột xuất khác theo sự phân công của Lãnh đạo nhà trường', assigned: 2, mc: 'PhieuGiaoViec_DotXuat_BV' },
  ],
  PHUC_VU: [
    { axis: 'T1', code: 'PV1.01', name: 'Làm vệ sinh khu hiệu bộ, các phòng làm việc của Lãnh đạo đơn vị, phòng chờ giáo viên và khu vực được phân công', assigned: 9, mc: 'NhatKyKiemTraVeSinh_HieuBo' },
    { axis: 'T1', code: 'PV1.02', name: 'Đánh trống trường, duy trì chính xác hiệu lệnh ra/vào tiết, chào cờ, kiểm tra, thi cử và hoạt động tập thể theo quy định', assigned: 8.5, mc: 'LichDanhTrong_PhanHoiGV' },
    { axis: 'T1', code: 'PV1.03', name: 'Chuẩn bị nước uống phục vụ cán bộ, giáo viên tại phòng chờ và các phòng làm việc đầy đủ, sạch sẽ, hợp vệ sinh', assigned: 7.5, mc: 'HienTrangPhucVu_DanhGiaCBGV' },
    { axis: 'T2', code: 'PV2.01', name: 'Chuẩn bị hậu cần (vệ sinh, bàn ghế, nước uống, ấm chén) phục vụ các cuộc họp, hội nghị, tập huấn, lễ kỷ niệm, họp PH', assigned: 5, mc: 'LichHopSuKien_XacNhanBTC' },
    { axis: 'T2', code: 'PV2.02', name: 'Hỗ trợ hậu cần, vệ sinh khu vực hội đồng thi, phòng chấm thi và các đợt kiểm tra, đánh giá quan trọng của nhà trường', assigned: 5, mc: 'LichPhucVuKyThi_XacNhanHDT' },
    { axis: 'T3', code: 'PV3.01', name: 'Thực hiện công tác tiếp tân khi nhà trường có khách đến công tác, làm việc (đón tiếp, pha trà/nước chu đáo)', assigned: 5, mc: 'LichTiepKhach_NhanXetLD' },
    { axis: 'T3', code: 'PV3.02', name: 'Chấp hành hướng dẫn, giám sát của y tế học đường; phối hợp tổ văn phòng giữ gìn vệ sinh chung và cảnh quan cơ quan', assigned: 5, mc: 'SoGiamSatVeSinh_NhanXetTT' },
    { axis: 'T4', code: 'PV4.01', name: 'Quản lý, bảo quản tài sản, ấm chén, thiết bị, dụng cụ và hóa chất vệ sinh được giao; dự trù bổ sung vật tư kịp thời', assigned: 3.5, mc: 'DanhMucDungCu_PhieuLinhVT' },
    { axis: 'T4', code: 'PV4.02', name: 'Bảo đảm vệ sinh an toàn nguồn nước uống; thu gom, phân loại rác thải khu hiệu bộ đúng nơi quy định cuối mỗi buổi', assigned: 3.5, mc: 'KetQuaKiemTraVeSinh_YTe' },
    { axis: 'T4', code: 'PV4.03', name: 'Kiểm tra tắt điện, quạt, điều hòa, khóa nước và đóng khóa cửa khu hiệu bộ, phòng chờ GV sau khi dọn vệ sinh & hết giờ', assigned: 3, mc: 'SoTrucBaoVe_KiemTraDotXuat' },
    { axis: 'T5', code: 'PV5.01', name: 'Chủ động cập nhật lịch công tác tuần, lịch họp, thay đổi giờ học/giờ trống qua bảng lịch hoặc nhóm Zalo cơ quan', assigned: 4, mc: 'NhatKyZalo_LichTuan_ThucTe' },
    { axis: 'T5', code: 'PV5.02', name: 'Sắp xếp quy trình làm việc khoa học theo khung giờ; sử dụng tiết kiệm điện, nước, chè và vật tư vệ sinh', assigned: 4, mc: 'DinhMucVatTu_DanhGiaLD' },
    { axis: 'T6', code: 'PV6.01', name: 'Phối hợp kiểm tra vệ sinh định kỳ với Y tế học đường, Lãnh đạo phụ trách và khắc phục kịp thời điểm chưa đạt yêu cầu', assigned: 2.5, mc: 'SoTheoDoiVeSinh_XacNhanYT' },
    { axis: 'T6', code: 'PV6.02', name: 'Kịp thời phát hiện, phản ánh với Lãnh đạo/bộ phận CSVC khi có hư hỏng thiết bị điện, nước, bàn ghế, khóa cửa phụ trách', assigned: 2.5, mc: 'SoBaoHong_GuiPHT_CSVC' },
    { axis: 'T6', code: 'PV6.03', name: 'Thực hiện các nhiệm vụ đột xuất khác do Lãnh đạo đơn vị phân công', assigned: 2, mc: 'PhieuGiaoViec_DotXuat_PV' },
  ],
  THU_VIEN: [
    { axis: 'T1', code: 'TV1.01', name: 'Xây dựng kế hoạch thư viện năm học và kế hoạch cá nhân; thực hiện đầy đủ quy trình nghiệp vụ thư viện (nhập kho, đăng ký, phân loại, biên mục, sắp xếp kho sách)', assigned: 8.5, mc: 'KeHoachTV_SoNghiepVuTV' },
    { axis: 'T1', code: 'TV1.02', name: 'Quản lý toàn bộ sách, báo, tạp chí, tài liệu tham khảo; tổ chức phục vụ đọc tại chỗ, mượn – trả nghiên cứu cho CB, GV, NV và học sinh theo quy định', assigned: 8.5, mc: 'SoMuonTraSach_NhatKyPhongDoc' },
    { axis: 'T1', code: 'TV1.03', name: 'Hàng tháng biên soạn, giới thiệu thư mục sách, báo, tạp chí phục vụ GV và học sinh; rà soát, đề xuất bổ sung tài liệu phục vụ giảng dạy và giáo dục', assigned: 8, mc: 'ThuMucSachThang_ToTrinhBoSung' },
    { axis: 'T2', code: 'TV2.01', name: 'Phối hợp Đoàn Thanh niên, các tổ chuyên môn và CLB đọc sách tổ chức các cuộc thi thư viện, Ngày Sách và Văn hóa đọc, Tuần lễ học tập suốt đời', assigned: 5, mc: 'KeHoach_KetQua_VanHoaDoc' },
    { axis: 'T2', code: 'TV2.02', name: 'Liên kết hoạt động thư viện giữa các trường trao đổi, làm phong phú nguồn tài liệu; hỗ trợ nguồn tài liệu phục vụ dạy học, ôn thi, bồi dưỡng HSG', assigned: 5, mc: 'BienBanLienKetTV_SoLieuBanDoc' },
    { axis: 'T3', code: 'TV3.01', name: 'Tham dự đầy đủ các cuộc họp, hội thảo chuyên môn thư viện trong và ngoài đơn vị; tham gia góp ý các chương trình công tác của Lãnh đạo khi được phân công', assigned: 3.5, mc: 'LichHop_TaiLieu_BanGopY' },
    { axis: 'T3', code: 'TV3.02', name: 'Phối hợp hiệu quả với các tổ chuyên môn, GVCN, CBGVNV và học sinh khai thác thư viện; duy trì giao tiếp ứng xử chuẩn mực, thân thiện, phục vụ tận tình', assigned: 3.5, mc: 'SoLuotBanDoc_PhanHoiHaiLong' },
    { axis: 'T3', code: 'TV3.03', name: 'Tham gia đầy đủ các lớp tập huấn, đào tạo, bồi dưỡng; tự học, tự bồi dưỡng nâng cao năng lực chuyên môn nghiệp vụ thông tin – thư viện bậc 3', assigned: 3, mc: 'ChungNhan_BoiDuong_ThuVien' },
    { axis: 'T4', code: 'TV4.01', name: 'Thứ 6 hàng tuần thực hiện vệ sinh, bảo quản, sắp xếp và tu sửa sách, báo, tài liệu; phòng chống ẩm mốc, mối mọt, hư hỏng kho sách và phòng đọc', assigned: 4, mc: 'NhatKy_VeSinhBaoQuan_Thu6' },
    { axis: 'T4', code: 'TV4.02', name: 'Kiểm kê định kỳ sách, báo, tạp chí và thiết bị thư viện; tham gia kiểm kê tài sản định kỳ hàng năm và đề xuất thanh lý tài liệu rách nát, lạc hậu đúng quy định', assigned: 3, mc: 'BienBanKiemKeTV_ToTrinhThanhLy' },
    { axis: 'T4', code: 'TV4.03', name: 'Bảo đảm an toàn, an ninh, phòng chống cháy nổ (PCCC) phòng thư viện, kho tài liệu; quản lý, bảo quản và sử dụng an toàn máy tính, trang thiết bị được giao', assigned: 3, mc: 'NoiQuyPhongDoc_BienBanAnToan' },
    { axis: 'T5', code: 'TV5.01', name: 'Ứng dụng CNTT trong quản lý thư viện; vận hành phần mềm quản lý thư viện, xây dựng, cập nhật và duy trì hiệu quả thư viện điện tử (kho học liệu số, sách điện tử)', assigned: 4, mc: 'DuLieuPMTV_ThuVienDienTu' },
    { axis: 'T5', code: 'TV5.02', name: 'Nghiên cứu, ứng dụng KHCN, đổi mới phương thức giới thiệu sách và cải tiến quy trình mượn – trả, tra cứu trực tuyến; hướng dẫn bạn đọc khai thác học liệu số', assigned: 4, mc: 'QuyTrinhCaiTien_BaiGioiThieuSo' },
    { axis: 'T6', code: 'TV6.01', name: 'Cuối năm lập báo cáo tổng kết công tác thư viện, tổng hợp số lượng, tình trạng sách báo nộp PHT phụ trách (bà Nguyễn Thị Nhàn); phối hợp kiểm tra nội bộ & kiểm định', assigned: 2, mc: 'BaoCaoTongKetTV_MinhChungKDCL' },
    { axis: 'T6', code: 'TV6.02', name: 'Thực hiện phô tô kịp thời, chính xác, bảo mật các loại công văn, đề kiểm tra, tài liệu của nhà trường khi được Lãnh đạo yêu cầu', assigned: 2, mc: 'SoNhatKyPhoto_XacNhanLanhDao' },
    { axis: 'T6', code: 'TV6.03', name: 'Thực hiện công tác tiếp tân khi nhà trường có khách và làm thêm công việc giáo vụ khi được triệu tập', assigned: 1.5, mc: 'LichPhanCong_TiepTan_GiaoVu' },
    { axis: 'T6', code: 'TV6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng/Lãnh đạo đơn vị', assigned: 1.5, mc: 'PhieuGiaoViec_DotXuat_TV' },
  ],
};

function getOfficeCatalogForStaff(staff) {
  if (!staff) return null;
  if (staff.id === 77 || staff.subject === 'Kế toán') return OFFICE_STAFF_CATALOG.KE_TOAN;
  if (staff.id === 78 || staff.subject === 'Thiết bị, thí nghiệm') return OFFICE_STAFF_CATALOG.THIET_BI;
  if (staff.id === 79 || staff.subject === 'Văn thư - Thủ quỹ') return OFFICE_STAFF_CATALOG.VAN_THU;
  if (staff.id === 80 || staff.subject === 'Y tế trường học') return OFFICE_STAFF_CATALOG.Y_TE;
  if (staff.id === 81 || staff.subject === 'Thư viện') return OFFICE_STAFF_CATALOG.THU_VIEN;
  if (staff.id === 82 || staff.subject === 'Phục vụ') return OFFICE_STAFF_CATALOG.PHUC_VU;
  if (staff.id === 83 || staff.id === 84 || staff.subject === 'Bảo vệ') return OFFICE_STAFF_CATALOG.BAO_VE;
  return null;
}

// ============================================================================
// PHÂN CÔNG CHUYÊN MÔN & KIÊM NHIỆM (PHỤ LỤC VII & NHÓM TIN HỌC CHUYÊN ĐỀ AI)
// ============================================================================

const PCCM_ENTRIES = [
  { id: 1, classesText: 'HĐTN-HN Khối 11 (01 lớp)', weeklyPeriods: 3, isHomeroom: false, homeroomClass: '', extraTask: 'Hiệu trưởng (15t quy đổi)' },
  { id: 2, classesText: 'Hóa học: 12A2', weeklyPeriods: 3, isHomeroom: false, homeroomClass: '', extraTask: 'Phó Hiệu trưởng (13t quy đổi)' },
  { id: 3, classesText: 'HĐTN-HN Khối 11 (01 lớp)', weeklyPeriods: 3, isHomeroom: false, homeroomClass: '', extraTask: 'Phó Hiệu trưởng (13t), Tư vấn tâm lý (2t)' },
  { id: 60, classesText: 'Toán: 10A6, 12A7, 12A10; 11A5 (HKI)', weeklyPeriods: 14, isHomeroom: false, homeroomClass: '', extraTask: 'Tổ trưởng CM Toán - Tin (3t)' },
  { id: 58, classesText: 'Toán: 10A8, 10A9, 11A4, 11A7', weeklyPeriods: 16, isHomeroom: false, homeroomClass: '', extraTask: '' },
  { id: 61, classesText: 'Toán: 11A3, 11A9, 12A4, 12A5', weeklyPeriods: 16, isHomeroom: false, homeroomClass: '', extraTask: '' },
  { id: 63, classesText: 'Toán: 10A2, 12A2, 12A8', weeklyPeriods: 12, isHomeroom: true, homeroomClass: '12A2', extraTask: '' },
  { id: 59, classesText: 'Toán: 11A10, 12A1, 12A3', weeklyPeriods: 12, isHomeroom: false, homeroomClass: '', extraTask: 'Bồi dưỡng HSG Toán (2t)' },
  { id: 62, classesText: 'Toán: 11A1, 11A6, 12A6, 12A11', weeklyPeriods: 15, isHomeroom: false, homeroomClass: '', extraTask: 'Rà soát Hồ sơ chuyên môn (0.5t)' },
  { id: 64, classesText: 'Toán: 10A1, 10A4, 11A2', weeklyPeriods: 12, isHomeroom: true, homeroomClass: '10A1', extraTask: 'Phó Tổ trưởng CM Toán - Tin (1t)' },
  { id: 65, classesText: 'Toán: 10A3, 10A5, 10A7, 12A9', weeklyPeriods: 16, isHomeroom: false, homeroomClass: '', extraTask: '' },
  { id: 53, classesText: 'Tin học: 10A3, 10A4, 11A3, 12A3, 12A5; Chuyên đề AI: 12A1, 12A2, 12A3, 12A4, 12A5 (5 lớp)', weeklyPeriods: 15, isHomeroom: false, homeroomClass: '', extraTask: 'Công tác Giáo vụ (4t) & Thư ký Hội đồng', t1Split: { teachPts: 18, dutyPts: 7, dutyLabel: 'Công tác Giáo vụ (4 tiết/tuần) & Thư ký Hội đồng' } },
  { id: 54, classesText: 'Tin học: 10A5, 10A11, 11A11, 12A10; Chuyên đề AI: 10A9, 10A10, 10A11, 12A6 (4 lớp); Tr.N: 10A10', weeklyPeriods: 15, isHomeroom: false, homeroomClass: '', extraTask: 'Phụ trách CLB (1t), Hồ sơ CM & KTNT (0.5t), Con nhỏ (3t)' },
  { id: 55, classesText: 'Tin học: 10A2, 10A6, 11A4, 12A7, 12A11; Chuyên đề AI: 10A1–10A8 (8 lớp); Tr.N: 12A1', weeklyPeriods: 19, isHomeroom: false, homeroomClass: '', extraTask: '' },
  { id: 56, classesText: 'Tin học: 10A1, 11A1, 12A1, 12A2; Chuyên đề AI: 12A7, 12A8, 12A9, 12A10, 12A11 (5 lớp)', weeklyPeriods: 15, isHomeroom: false, homeroomClass: '', extraTask: 'Phó Tổ trưởng CM (1t), CNTT (3t), Bồi dưỡng HSG (2t)' },
  { id: 57, classesText: 'Tin học: 10A10, 11A2, 12A4, 12A6; Chuyên đề AI: 11A1–11A11 (11 lớp)', weeklyPeriods: 19, isHomeroom: true, homeroomClass: '10A10', extraTask: '' },
  { id: 66, classesText: 'Ngữ văn: 11A7, 12A2, 12A6; KHKT, GDĐP', weeklyPeriods: 9, isHomeroom: true, homeroomClass: '12A6', extraTask: 'Tổ trưởng CM Ngữ văn (3t), KHKT (2t), GDĐP (0.2t)' },
  { id: 67, classesText: 'Ngữ văn: 11A5, 11A8, 11A9; HĐTN-HN (10A4, 10A5)', weeklyPeriods: 9, isHomeroom: false, homeroomClass: '', extraTask: 'Dạy HĐTN-HN 10A4, 10A5 (6t)' },
  { id: 68, classesText: 'Ngữ văn: 10A4, 10A7, 12A5; GDĐP 08 lớp', weeklyPeriods: 9, isHomeroom: true, homeroomClass: '10A7', extraTask: 'GDĐP 08 lớp (2t)' },
  { id: 69, classesText: 'Ngữ văn: 10A1, 10A8, 12A7; CLB, GDĐP 07 lớp', weeklyPeriods: 9, isHomeroom: true, homeroomClass: '12A7', extraTask: 'Phụ trách CLB (1t), GDĐP 07 lớp (1.8t)' },
  { id: 70, classesText: 'Ngữ văn: 10A9, 12A8, 12A10; GDĐP 06 lớp', weeklyPeriods: 10, isHomeroom: true, homeroomClass: '10A9', extraTask: 'GDĐP 06 lớp (1.5t)' },
  { id: 71, classesText: 'Ngữ văn: 10A6, 12A1, 12A11', weeklyPeriods: 10, isHomeroom: true, homeroomClass: '12A11', extraTask: 'Bồi dưỡng HSG Ngữ văn (2t)' },
  { id: 72, classesText: 'Ngữ văn: 10A3, 10A5, 11A1; HĐTN (10A1, 10A3)', weeklyPeriods: 9, isHomeroom: false, homeroomClass: '', extraTask: 'HĐTN 02 lớp (6t), HSTS (1t), Hồ sơ CM (0.5t)' },
  { id: 73, classesText: 'Ngữ văn: 10A2, 10A10, 11A3; GDĐP 06 lớp', weeklyPeriods: 9, isHomeroom: true, homeroomClass: '11A3', extraTask: 'GDĐP 06 lớp (1.5t)' },
  { id: 74, classesText: 'Ngữ văn: 11A2, 11A10, 12A4; HĐTN (10A2)', weeklyPeriods: 9, isHomeroom: true, homeroomClass: '11A10', extraTask: 'HĐTN 10A2 (3t), Hồ sơ CM (0.5t)' },
  { id: 75, classesText: 'Ngữ văn: 11A4, 11A6, 11A11; GDĐP 03 lớp', weeklyPeriods: 10, isHomeroom: true, homeroomClass: '11A11', extraTask: 'HSTS (1t), GDĐP 03 lớp (0.8t)' },
  { id: 76, classesText: 'Ngữ văn: 10A11, 12A3, 12A9; GDĐP 02 lớp', weeklyPeriods: 10, isHomeroom: true, homeroomClass: '10A11', extraTask: 'Tư vấn tâm lý (2t), GDĐP 02 lớp (0.5t)' },
  { id: 45, classesText: 'Tiếng Anh: 10A3, 10A10, 12A6, 12A11', weeklyPeriods: 12, isHomeroom: false, homeroomClass: '', extraTask: 'Tổ trưởng CM Tiếng Anh (3t), Đội tuyển HSG (2t)' },
  { id: 46, classesText: 'Tiếng Anh: 10A4, 10A6, 11A4, 11A7, 11A8', weeklyPeriods: 15, isHomeroom: false, homeroomClass: '', extraTask: 'Đội tuyển IELTS (1t)' },
  { id: 47, classesText: 'HĐTN-HN Khối 12: 12A3, 12A7, 12A8, 12A9', weeklyPeriods: 12, isHomeroom: false, homeroomClass: '', extraTask: 'Dạy HĐTN-HN 04 lớp K12 (12t), Đội tuyển IELTS (1t)' },
  { id: 48, classesText: 'Tiếng Anh: 11A1, 11A6, 12A7, 12A9', weeklyPeriods: 12, isHomeroom: true, homeroomClass: '11A6', extraTask: '' },
  { id: 49, classesText: 'Tiếng Anh: 10A5, 10A7, 12A2, 12A8', weeklyPeriods: 12, isHomeroom: true, homeroomClass: '12A8', extraTask: '' },
  { id: 50, classesText: 'Tiếng Anh: 10A2, 10A8, 11A2, 11A5, 11A10, 11A11', weeklyPeriods: 18, isHomeroom: false, homeroomClass: '', extraTask: '' },
  { id: 51, classesText: 'Tiếng Anh: 11A3, 11A9, 12A1, 12A3', weeklyPeriods: 12, isHomeroom: false, homeroomClass: '', extraTask: 'Hồ sơ CM & Tuyển sinh (1t)' },
  { id: 52, classesText: 'Tiếng Anh: 10A1, 10A9, 10A11, 12A4, 12A5, 12A10', weeklyPeriods: 18, isHomeroom: false, homeroomClass: '', extraTask: '' },
  { id: 19, classesText: 'Vật lí: 10A6, 10A8, 11A6', weeklyPeriods: 9, isHomeroom: true, homeroomClass: '10A6', extraTask: 'Tổ trưởng CM Vật lý - CN (3t), CLB Vật lí (1t)' },
  { id: 20, classesText: 'Vật lí: 10A5, 11A5, 11A8; HĐTN 11, GDĐP', weeklyPeriods: 9, isHomeroom: true, homeroomClass: '10A5', extraTask: 'HĐTN 11 (3t), GDĐP (0.2t)' },
  { id: 21, classesText: 'Vật lí: 10A3, 12A1, 12A8', weeklyPeriods: 9, isHomeroom: true, homeroomClass: '12A1', extraTask: 'Bồi dưỡng HSG Vật lí (2t)' },
  { id: 22, classesText: 'Vật lí: 11A2, 12A5, 12A7; HĐTN 01 lớp', weeklyPeriods: 8, isHomeroom: true, homeroomClass: '12A5', extraTask: 'Hồ sơ CM & TS (1.5t), HĐTN 01 lớp (3t)' },
  { id: 23, classesText: 'Vật lí: 10A4, 10A9, 11A4', weeklyPeriods: 9, isHomeroom: true, homeroomClass: '11A4', extraTask: 'Hồ sơ CM & TS (1.5t), CLB (1t)' },
  { id: 25, classesText: 'Vật lí: 11A3, 12A9, 12A10; HĐTN 11, GDĐP 11', weeklyPeriods: 8, isHomeroom: true, homeroomClass: '12A9', extraTask: 'HĐTN 11 (3t), GDĐP 11 (0.2t)' },
  { id: 26, classesText: 'Vật lí: 10A7, 10A10, 11A10, 11A11; HĐTN 02 lớp, GDĐP 03 lớp', weeklyPeriods: 10, isHomeroom: false, homeroomClass: '', extraTask: 'HĐTN 02 lớp (6t), GDĐP 03 lớp (0.5t)' },
  { id: 27, classesText: 'Vật lí: 11A1, 12A3, 12A6; HĐTN 01 lớp, GDĐP', weeklyPeriods: 9, isHomeroom: true, homeroomClass: '11A1', extraTask: 'HĐTN 01 lớp (3t), GDĐP (0.2t)' },
  { id: 24, classesText: 'Vật lí: 10A2, 11A7, 11A9; HĐTN 01 lớp, GDĐP', weeklyPeriods: 9, isHomeroom: true, homeroomClass: '11A9', extraTask: 'HĐTN 01 lớp (3t), GDĐP (0.2t)' },
  { id: 29, classesText: 'Vật lí: 10A1, 12A2, 12A4; HĐTN 01 lớp, GDĐP', weeklyPeriods: 9, isHomeroom: true, homeroomClass: '12A2', extraTask: 'HĐTN 01 lớp (3t), GDĐP (0.2t)' },
  { id: 4, classesText: 'Công nghệ: 12A9, 12A10', weeklyPeriods: 4, isHomeroom: false, homeroomClass: '', extraTask: 'Bí thư Đoàn trường (14.5t)', t1Split: { teachPts: 10, dutyPts: 15, dutyLabel: 'Công tác Bí thư Đoàn trường (14,5 tiết quy đổi)' } },
  { id: 5, classesText: 'Công nghệ: 10A7, 10A8, 10A9, 10A10, 11A9, 11A10, 11A11, 12A8', weeklyPeriods: 16, isHomeroom: false, homeroomClass: '', extraTask: '' },
  { id: 6, classesText: 'Hóa học: 10A2, 10A8, 11A3, 11A9', weeklyPeriods: 12, isHomeroom: false, homeroomClass: '', extraTask: 'Tổ trưởng CM Hóa - Sinh (3t), Tư vấn tâm lý (2t)' },
  { id: 7, classesText: 'Hóa học: 10A3, 10A11, 11A8, 11A10', weeklyPeriods: 11, isHomeroom: true, homeroomClass: '11A8', extraTask: '' },
  { id: 8, classesText: 'Hóa học: 10A1, 10A9, 12A3, 12A6', weeklyPeriods: 12, isHomeroom: true, homeroomClass: '12A3', extraTask: '' },
  { id: 11, classesText: 'Hóa học: 11A1, 11A5, 12A5, 12A9', weeklyPeriods: 12, isHomeroom: true, homeroomClass: '11A5', extraTask: 'Hướng dẫn Khởi nghiệp (2t)' },
  { id: 12, classesText: 'Hóa học: 10A4, 10A7, 12A1, 12A7, 12A11', weeklyPeriods: 14, isHomeroom: false, homeroomClass: '', extraTask: 'Bồi dưỡng HSG Hóa học (2t)' },
  { id: 13, classesText: 'Hóa học: 11A2, 11A7, 12A4, 12A8; HĐTN-HN 10A10', weeklyPeriods: 12, isHomeroom: false, homeroomClass: '', extraTask: 'Dạy HĐTN-HN 10A10 (3t)' },
  { id: 14, classesText: 'Hóa học: 10A5, 10A6, 11A4, 11A6; HĐTN-HN 10A9', weeklyPeriods: 12, isHomeroom: false, homeroomClass: '', extraTask: 'Dạy HĐTN-HN 10A9 (3t)' },
  { id: 15, classesText: 'Sinh học: 10A1, 10A5, 12A2, 12A5; HĐTN 02 lớp, GDĐP 12', weeklyPeriods: 8, isHomeroom: false, homeroomClass: '', extraTask: 'Phó Tổ trưởng CM Hóa - Sinh (1t), HĐTN 02 lớp (6t), GDĐP 12 (0.4t)' },
  { id: 16, classesText: 'Sinh học: 11A2, 11A4, 12A1, 12A7', weeklyPeriods: 9, isHomeroom: true, homeroomClass: '11A2', extraTask: 'Bồi dưỡng HSG Sinh học (2t)' },
  { id: 17, classesText: 'Sinh học: 10A4, 10A6, 12A3, 12A4, 12A6', weeklyPeriods: 10, isHomeroom: true, homeroomClass: '10A4', extraTask: 'Hồ sơ CM (0.5t)' },
  { id: 18, classesText: 'Sinh học: 10A2, 10A3, 11A1, 11A3', weeklyPeriods: 8, isHomeroom: true, homeroomClass: '10A2', extraTask: 'Tư vấn tâm lý (2t), HSTS (1t), KHKT (2t)' },
  { id: 28, classesText: 'Sinh học: 11A5, 11A7, 11A8; HĐTN 02 lớp, GDĐP 10 lớp', weeklyPeriods: 6, isHomeroom: false, homeroomClass: '', extraTask: 'HĐTN 02 lớp (6t), GDĐP 10 lớp (1.5t), Hồ sơ CM (0.5t)' },
  { id: 39, classesText: 'Lịch sử: 11A11, 12A4, 12A11; HĐTN 12, GDĐP', weeklyPeriods: 5.5, isHomeroom: false, homeroomClass: '', extraTask: 'Tổ trưởng CM Sử - Địa - KTPL - TD - QPAN (3t), HĐTN 12 (3t), HSG Sử (2t), GDĐP (1.3t), CLB (1t)' },
  { id: 35, classesText: 'Lịch sử: 11A1, 11A3, 11A5, 11A6, 11A7, 12A1, 12A6; GDĐP Sử 03 lớp', weeklyPeriods: 10.5, isHomeroom: true, homeroomClass: '11A7', extraTask: 'GDĐP Sử 03 lớp (0.7t)' },
  { id: 36, classesText: 'Lịch sử: 10A3, 10A4, 10A6, 10A7, 10A9, 12A3, 12A9; GDĐP Sử 03 lớp', weeklyPeriods: 10.5, isHomeroom: true, homeroomClass: '10A3', extraTask: 'GDĐP Sử 03 lớp (0.7t)' },
  { id: 37, classesText: 'Lịch sử: 11A2, 11A4, 11A8, 11A9, 11A10, 12A2, 12A8, 12A10; GDĐP Sử 15 lớp', weeklyPeriods: 12, isHomeroom: false, homeroomClass: '', extraTask: 'GDĐP Sử 15 lớp (3.7t)' },
  { id: 38, classesText: 'Lịch sử: 10A1, 10A2, 10A5, 10A8, 10A10, 10A11, 12A5, 12A7; GDĐP Sử 07 lớp', weeklyPeriods: 13, isHomeroom: false, homeroomClass: '', extraTask: 'GDĐP Sử 07 lớp (2.1t), Rà soát hồ sơ (0.5t)' },
  { id: 32, classesText: 'Địa lí: 11A8, 12A10; HĐTN, GDĐP', weeklyPeriods: 5, isHomeroom: true, homeroomClass: '12A10', extraTask: 'Phó Tổ trưởng CM (1t), HĐTN (3t), HSG Địa lí (2t), GDĐP (0.5t)' },
  { id: 30, classesText: 'Địa lí: 11A7, 11A11, 12A11; HĐTN 10A8, GDĐP Địa 15 lớp', weeklyPeriods: 8, isHomeroom: false, homeroomClass: '', extraTask: 'HĐTN 10A8 (3t), GDĐP Địa 15 lớp (3.1t)' },
  { id: 31, classesText: 'Địa lí: 10A10, 10A11, 11A6; HĐTN 10A7, GDĐP Địa 16 lớp', weeklyPeriods: 8, isHomeroom: false, homeroomClass: '', extraTask: 'HĐTN 10A7 (3t), GDĐP Địa 16 lớp (3.4t)' },
  { id: 34, classesText: 'GDKT&PL: 10A8, 11A9, 11A10, 12A8, 12A9; GDĐP 16 lớp', weeklyPeriods: 10, isHomeroom: true, homeroomClass: '10A8', extraTask: 'GDĐP 16 lớp (2t), Hồ sơ CM (0.5t)' },
  { id: 33, classesText: 'GDKT&PL: 10A7, 10A9, 10A11, 11A5, 11A6, 12A11; GDĐP 17 lớp', weeklyPeriods: 12, isHomeroom: false, homeroomClass: '', extraTask: 'GDĐP 17 lớp (2t), Hồ sơ CM (1t)' },
  { id: 40, classesText: 'GDTC: 11A2, 11A4, 11A6, 11A8, 11A11, 12A2, 12A4, 12A8', weeklyPeriods: 16, isHomeroom: false, homeroomClass: '', extraTask: 'Phó Tổ trưởng CM (1t)' },
  { id: 41, classesText: 'GDTC: 11A1, 11A3, 11A5, 11A7, 11A9, 12A6, 12A9', weeklyPeriods: 14, isHomeroom: false, homeroomClass: '', extraTask: 'Bồi dưỡng HSG TDTT (2t)' },
  { id: 43, classesText: 'GDTC: 10A1, 10A3, 10A5, 10A7, 10A9, 10A11, 12A3, 12A11', weeklyPeriods: 16, isHomeroom: false, homeroomClass: '', extraTask: '' },
  { id: 42, classesText: 'GDTC: 10A2, 10A4, 10A6, 10A8, 10A10, 12A5, 12A10', weeklyPeriods: 14, isHomeroom: false, homeroomClass: '', extraTask: 'Bồi dưỡng HSG TDTT (2t)' },
  { id: 44, classesText: 'GDTC: 11A10, 12A1, 12A7', weeklyPeriods: 6, isHomeroom: false, homeroomClass: '', extraTask: 'Phó Bí thư Đoàn trường (8.5t), Phụ trách CLB (1.01t)', t1Split: { teachPts: 12, dutyPts: 13, dutyLabel: 'Công tác Phó Bí thư Đoàn trường (8,5t) & Phụ trách CLB (1,01t)' } },
  { id: 10, classesText: 'GDQP&AN: Khối 11 (11 lớp); 12A1, 12A3, 12A4, 12A9, 12A10, 12A11', weeklyPeriods: 17, isHomeroom: false, homeroomClass: '', extraTask: '' },
  { id: 9, classesText: 'GDQP&AN: Khối 10 (11 lớp); 12A2, 12A5, 12A6, 12A7, 12A8', weeklyPeriods: 16, isHomeroom: false, homeroomClass: '', extraTask: '' },
  // 08 vị trí Tổ Văn phòng theo QĐ 5464/QĐ-SGDĐT & QĐ 173/QĐ-THPT NT
  { id: 77, classesText: 'Kế toán – VCHT12/GD-THPT (Bậc 3)', weeklyPeriods: 0, isHomeroom: false, homeroomClass: '', extraTask: 'Tổ trưởng VP; Tham mưu công tác cán bộ, HĐLĐ, tiếp tân, hỗ trợ giáo vụ' },
  { id: 78, classesText: 'Thiết bị, thí nghiệm – VCHT04/GD-THPT (Bậc 3)', weeklyPeriods: 0, isHomeroom: false, homeroomClass: '', extraTask: 'Giúp việc PHT chuyên môn, tiếp tân, hỗ trợ giáo vụ' },
  { id: 80, classesText: 'Y tế trường học – VCHT06/GD-THPT (Bậc 2)', weeklyPeriods: 0, isHomeroom: false, homeroomClass: '', extraTask: 'Giúp việc PHT CSVC/Học sinh, giám sát vệ sinh, tiếp tân, hỗ trợ giáo vụ' },
  { id: 79, classesText: 'Văn thư – VCHT14/GD-THPT (Bậc 3)', weeklyPeriods: 0, isHomeroom: false, homeroomClass: '', extraTask: 'Kiêm Thủ quỹ (VCHT13 – Bậc 2), Giáo vụ (VCHT03 – Bậc 3), tiếp tân' },
  { id: 83, classesText: 'Bảo vệ – HĐ (NĐ 111/2022)', weeklyPeriods: 0, isHomeroom: false, homeroomClass: '', extraTask: 'Gắn nhiệm vụ an ninh, an toàn, PCCC trụ sở (nhóm Quản trị công sở)' },
  { id: 84, classesText: 'Bảo vệ – HĐ (NĐ 111/2022)', weeklyPeriods: 0, isHomeroom: false, homeroomClass: '', extraTask: 'Gắn nhiệm vụ an ninh, an toàn, PCCC trụ sở (nhóm Quản trị công sở)' },
  { id: 82, classesText: 'Phục vụ (Tạp vụ) – HĐ (NĐ 111/2022)', weeklyPeriods: 0, isHomeroom: false, homeroomClass: '', extraTask: 'Gắn nhiệm vụ vệ sinh công sở, đánh trống, hậu cần, tiếp tân' },
  { id: 81, classesText: 'Thư viện viên – VCHT07/GD-THPT (Bậc 3)', weeklyPeriods: 0, isHomeroom: false, homeroomClass: '', extraTask: 'Phô tô công văn/tài liệu, kiểm kê tài sản, tiếp tân, hỗ trợ giáo vụ' },
];

const APPENDIX_VII_PCCM = PCCM_ENTRIES.reduce((acc, item) => {
  acc[item.id] = item;
  return acc;
}, {});

// Đường dẫn Web App Google Apps Script cố định của Trường THPT Nam Trực
const DEFAULT_CLOUD_API_URL = 'https://script.google.com/macros/s/AKfycbxfBqD0ki3X19YJO4lzpy8_oYMtxsYijbyYD0Dl6PwQYeBWMsGX64ZAA6ukKkub1MPV/exec';

// ============================================================================
// TẠO DỮ LIỆU MẪU BÁM SÁT PHỤ LỤC VII & DANH MỤC TỔ VĂN PHÒNG (84 CBGV & 07 TỔ)
// ============================================================================

function buildTasksForStaff(staff, q, tier, isHomeroom = false, homeroomClass = '', teachingInfo = null) {
  const sl = tier === 'excellent' ? 100 : tier === 'good' ? 90 : 85;
  const cl = tier === 'excellent' ? 100 : tier === 'good' ? 90 : 80;
  const td = tier === 'excellent' ? 100 : tier === 'good' ? 95 : 85;
  const mkFile = (fname, kb = 420) => [
    {
      id: `mc_${staff.id}_q${q}_${fname.replace(/[^a-zA-Z0-9]/g, '')}`,
      name: fname,
      size: kb * 1024,
      type: 'application/pdf',
      uploadedAt: '15/12/2026',
      isSample: true,
    },
  ];

  // Áp dụng danh mục sản phẩm, công việc riêng cho 08 vị trí Tổ Văn phòng & Hỗ trợ (QĐ 5464 & QĐ 173)
  const officeCatalog = getOfficeCatalogForStaff(staff);
  if (officeCatalog) {
    const slOffice = tier === 'excellent' ? 100 : tier === 'good' ? 90 : 90;
    const clOffice = tier === 'excellent' ? 100 : tier === 'good' ? 90 : 80;
    const tdOffice = tier === 'excellent' ? 100 : tier === 'good' ? 90 : 85;
    return officeCatalog.map((item, idx) => {
      const isOverEligible = tier === 'excellent' || (tier === 'good' && idx % 3 === 0);
      const itemSL = isOverEligible ? 100 : slOffice;
      const itemCL = tier === 'excellent' ? 100 : clOffice;
      const itemTD = isOverEligible ? 100 : tdOffice;
      return {
        id: `${staff.id}_q${q}_${item.code}`,
        axis: item.axis,
        code: item.code,
        name: item.name,
        assigned: item.assigned,
        evidenceFiles: [
          {
            id: `mc_${staff.id}_q${q}_${item.code}`,
            name: `${item.code}_${item.mc}_Q${q}.pdf`,
            size: (350 + (idx % 5) * 45) * 1024,
            type: 'application/pdf',
            uploadedAt: '15/12/2026',
            isSample: true,
          },
        ],
        hasEvidence: true,
        selfSL: itemSL,
        selfCL: itemCL,
        selfTD: itemTD,
        evalSL: itemSL,
        evalCL: itemCL,
        evalTD: itemTD,
        note: '',
      };
    });
  }

  // Nhóm Quản lý (Hiệu trưởng, Phó HT, Tổ trưởng, Tổ phó chuyên môn)
  if (staff.group === 0 || staff.group === 1) {
    const classSuffix = teachingInfo?.classesText ? ` (${teachingInfo.classesText})` : '';
    return [
      { id: `${staff.id}_q${q}_1`, axis: 'T1', code: 'QL1', name: `Chỉ đạo, điều hành hoạt động ${staff.dept.replace('_', ' ')} theo kế hoạch`, assigned: 15, evidenceFiles: mkFile(`KeHoach_DieuHanh_Q${q}.pdf`, 510), hasEvidence: true, selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '' },
      { id: `${staff.id}_q${q}_2`, axis: 'T1', code: 'QL2', name: `Trực tiếp giảng dạy bộ môn ${staff.subject}${classSuffix} theo định mức CBQL`, assigned: 10, evidenceFiles: mkFile(`SoDauBai_MinhChung_Q${q}.pdf`, 480), hasEvidence: true, selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '' },
      { id: `${staff.id}_q${q}_3`, axis: 'T2', code: 'TC2', name: 'Lập phiếu giao nhiệm vụ (BM02), kiểm tra hồ sơ sổ sách và chấm điểm KPI quý', assigned: 10, evidenceFiles: mkFile(`TongHop_BM02_BM03_Q${q}.pdf`, 620), hasEvidence: true, selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '' },
      { id: `${staff.id}_q${q}_4`, axis: 'T3', code: 'TC3', name: `Tổ chức phụ đạo, ôn thi tốt nghiệp THPT & bồi dưỡng HSG${teachingInfo?.extraTask ? ` (${teachingInfo.extraTask})` : ''}`, assigned: 10, evidenceFiles: mkFile(`BaoCao_ChatLuong_Q${q}.pdf`, 440), hasEvidence: true, selfSL: sl, selfCL: tier === 'excellent' ? 100 : 90, selfTD: 100, evalSL: sl, evalCL: tier === 'excellent' ? 100 : 90, evalTD: 100, note: '' },
      { id: `${staff.id}_q${q}_5`, axis: 'T4', code: 'TC4', name: 'Chủ trì sinh hoạt tổ chuyên môn/nghiệp vụ, dự giờ, bồi dưỡng đội ngũ', assigned: 10, evidenceFiles: mkFile(`BienBan_SHCM_DuGio_Q${q}.pdf`, 390), hasEvidence: true, selfSL: sl, selfCL: 90, selfTD: 100, evalSL: sl, evalCL: 90, evalTD: 100, note: '' },
      { id: `${staff.id}_q${q}_6`, axis: 'T5', code: 'TC5', name: 'Triển khai chuyển đổi số, quản lý học bạ số và giải pháp sáng kiến', assigned: 8, evidenceFiles: mkFile(`HocLieuSo_SangKien_Q${q}.pdf`, 710), hasEvidence: true, selfSL: sl, selfCL: tier === 'excellent' ? 100 : 90, selfTD: 90, evalSL: sl, evalCL: tier === 'excellent' ? 100 : 90, evalTD: 90, note: '' },
      { id: `${staff.id}_q${q}_7`, axis: 'T6', code: 'TC6', name: 'Báo cáo thống kê định kỳ/đột xuất và thực hiện nhiệm vụ chung của Trường', assigned: 7, evidenceFiles: mkFile(`BaoCao_ThongKe_Q${q}.pdf`, 310), hasEvidence: true, selfSL: 100, selfCL: 90, selfTD: 100, evalSL: 100, evalCL: 90, evalTD: 100, note: '' },
    ];
  }

  // Nhóm Viên chức hỗ trợ khác (dự phòng)
  if (staff.group === 3 || staff.group === 4) {
    return [
      { id: `${staff.id}_q${q}_1`, axis: 'T1', code: 'TV1', name: `Thực hiện nhiệm vụ chuyên trách vị trí ${staff.subject} theo kế hoạch & phân công`, assigned: 25, evidenceFiles: mkFile(`SoNghiepVu_${staff.id}_Q${q}.pdf`, 460), hasEvidence: true, selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '' },
      { id: `${staff.id}_q${q}_2`, axis: 'T2', code: 'TV2', name: 'Lập kế hoạch công tác tuần/tháng; cập nhật sổ sách, hồ sơ lưu trữ đầy đủ', assigned: 10, evidenceFiles: mkFile(`DanhMuc_HoSo_Q${q}.pdf`, 340), hasEvidence: true, selfSL: sl, selfCL: 90, selfTD: 100, evalSL: sl, evalCL: 90, evalTD: 100, note: '' },
      { id: `${staff.id}_q${q}_3`, axis: 'T3', code: 'TV3', name: 'Phối hợp phục vụ công tác giảng dạy, đọc sách, sổ đầu bài và chăm sóc học sinh', assigned: 10, evidenceFiles: mkFile(`XacNhan_PhucVu_Q${q}.pdf`, 380), hasEvidence: true, selfSL: sl, selfCL: 90, selfTD: 90, evalSL: sl, evalCL: 90, evalTD: 90, note: '' },
      { id: `${staff.id}_q${q}_4`, axis: 'T4', code: 'TV4', name: 'Tham gia sinh hoạt tổ định kỳ và bồi dưỡng nâng cao nghiệp vụ chuyên môn', assigned: 10, evidenceFiles: mkFile(`SoSinhHoatTo_Q${q}.pdf`, 290), hasEvidence: true, selfSL: sl, selfCL: 90, selfTD: 100, evalSL: sl, evalCL: 90, evalTD: 100, note: '' },
      { id: `${staff.id}_q${q}_5`, axis: 'T5', code: 'TV5', name: 'Ứng dụng CNTT, phần mềm quản lý thư viện và số hóa hồ sơ bộ phận', assigned: 8, evidenceFiles: mkFile(`DuLieuSo_BoPhan_Q${q}.pdf`, 410), hasEvidence: true, selfSL: 90, selfCL: 90, selfTD: 90, evalSL: 90, evalCL: 90, evalTD: 90, note: '' },
      { id: `${staff.id}_q${q}_6`, axis: 'T6', code: 'TV6', name: 'Báo cáo thống kê và thực hiện nhiệm vụ trực, đột xuất của Trường', assigned: 7, evidenceFiles: mkFile(`LichTruc_BaoCao_Q${q}.pdf`, 260), hasEvidence: true, selfSL: 100, selfCL: 90, selfTD: 100, evalSL: 100, evalCL: 90, evalTD: 100, note: '' },
    ];
  }

  // Nhóm Giáo viên giảng dạy (Nhóm 2): Cân bằng công bằng giữa GVCN (18đ + 7đ) và GV không làm GVCN (25đ hoặc chia kiêm nhiệm lớn)
  const classDetail = teachingInfo?.classesText
    ? ` (${teachingInfo.classesText}${teachingInfo.weeklyPeriods ? ` — ${teachingInfo.weeklyPeriods} tiết/tuần` : ''})`
    : '';
  const t1Split = teachingInfo?.t1Split || APPENDIX_VII_PCCM[staff.id]?.t1Split || null;
  const hasSpecialExtra = Boolean(teachingInfo?.extraTask);

  const t1Tasks = isHomeroom
    ? [
        { id: `${staff.id}_q${q}_1`, axis: 'T1', code: 'PT1', name: `Giảng dạy${classDetail || ` môn ${staff.subject}`} theo TKB (định mức giảm 4 tiết CN)`, assigned: 18, evidenceFiles: mkFile(`SoDauBai_${staff.subject}_Q${q}.pdf`, 450), hasEvidence: true, selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '' },
        { id: `${staff.id}_q${q}_2`, axis: 'T1', code: 'PT2', name: `Công tác giáo viên chủ nhiệm${homeroomClass ? ` lớp ${homeroomClass}` : ' lớp'} (quản lý sĩ số, rèn luyện & phối hợp CMHS)`, assigned: 7, evidenceFiles: mkFile(`SoChuNhiem_${homeroomClass || 'Lop'}_Q${q}.pdf`, 380), hasEvidence: true, selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '' },
      ]
    : t1Split
    ? [
        { id: `${staff.id}_q${q}_1`, axis: 'T1', code: 'PT1', name: `Giảng dạy${classDetail || ` môn ${staff.subject}`} theo TKB (đã giảm trừ tiết kiêm nhiệm)`, assigned: t1Split.teachPts, evidenceFiles: mkFile(`SoDauBai_${staff.subject}_Q${q}.pdf`, 450), hasEvidence: true, selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '' },
        { id: `${staff.id}_q${q}_2`, axis: 'T1', code: 'KN1', name: t1Split.dutyLabel, assigned: t1Split.dutyPts, evidenceFiles: mkFile(`HoSo_KiemNhiem_Q${q}.pdf`, 420), hasEvidence: true, selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '' },
      ]
    : [
        { id: `${staff.id}_q${q}_1`, axis: 'T1', code: 'PT1', name: `Giảng dạy${classDetail || ` môn ${staff.subject}`} theo phân công TKB (định mức đủ 17 tiết/tuần)`, assigned: 25, evidenceFiles: mkFile(`SoDauBai_${staff.subject}_Q${q}.pdf`, 490), hasEvidence: true, selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '' },
      ];

  const t3Tasks =
    hasSpecialExtra && !t1Split
      ? [
          { id: `${staff.id}_q${q}_4a`, axis: 'T3', code: 'KN2', name: `Nhiệm vụ kiêm nhiệm được phân công: ${teachingInfo.extraTask}`, assigned: 5, evidenceFiles: mkFile(`MinhChung_KiemNhiem_Q${q}.pdf`, 390), hasEvidence: true, selfSL: sl, selfCL: tier === 'excellent' ? 100 : 90, selfTD: 100, evalSL: sl, evalCL: tier === 'excellent' ? 100 : 90, evalTD: 100, note: '' },
          { id: `${staff.id}_q${q}_4b`, axis: 'T3', code: 'CL2', name: 'Ôn tập lớp 12 / Phụ đạo học sinh chưa đạt yêu cầu cần đạt', assigned: 5, evidenceFiles: mkFile(`KeHoach_KetQua_OnTap_Q${q}.pdf`, 360), hasEvidence: true, selfSL: sl, selfCL: tier === 'excellent' ? 100 : 90, selfTD: 90, evalSL: sl, evalCL: tier === 'excellent' ? 100 : 90, evalTD: 90, note: '' },
        ]
      : [
          { id: `${staff.id}_q${q}_4`, axis: 'T3', code: 'CL2', name: 'Ôn tập lớp 12 / Bồi dưỡng HSG / Phụ đạo học sinh chưa đạt', assigned: 10, evidenceFiles: mkFile(`KeHoach_KetQua_OnTap_Q${q}.pdf`, 410), hasEvidence: true, selfSL: sl, selfCL: tier === 'excellent' ? 100 : 90, selfTD: 90, evalSL: sl, evalCL: tier === 'excellent' ? 100 : 90, evalTD: 90, note: '' },
        ];

  return [
    ...t1Tasks,
    { id: `${staff.id}_q${q}_3`, axis: 'T2', code: 'CL1', name: 'Ra đề, coi, chấm kiểm tra định kỳ và nhập sổ điểm điện tử đúng mốc', assigned: 10, evidenceFiles: mkFile(`MaTran_De_SoDiem_Q${q}.pdf`, 540), hasEvidence: true, selfSL: sl, selfCL: tier === 'excellent' ? 100 : 90, selfTD: 100, evalSL: sl, evalCL: tier === 'excellent' ? 100 : 90, evalTD: 100, note: '' },
    ...t3Tasks,
    { id: `${staff.id}_q${q}_5`, axis: 'T4', code: 'TX1', name: 'Sinh hoạt chuyên môn (≥1 lần/2 tuần), BDTX & sử dụng thiết bị', assigned: 10, evidenceFiles: mkFile(`PhieuDuGio_BDTX_Q${q}.pdf`, 320), hasEvidence: true, selfSL: sl, selfCL: 90, selfTD: 100, evalSL: sl, evalCL: 90, evalTD: 100, note: '' },
    { id: `${staff.id}_q${q}_6`, axis: 'T5', code: 'SC1', name: 'Nghiên cứu bài học, xây dựng học liệu số, ứng dụng CNTT & sáng kiến', assigned: 8, evidenceFiles: mkFile(`HocLieuSo_SangKien_Q${q}.pdf`, 610), hasEvidence: true, selfSL: sl, selfCL: tier === 'excellent' ? 100 : 90, selfTD: 90, evalSL: sl, evalCL: tier === 'excellent' ? 100 : 90, evalTD: 90, note: '' },
    { id: `${staff.id}_q${q}_7`, axis: 'T6', code: 'TX2', name: 'Báo cáo thống kê, trực trường, coi thi & thực hiện nhiệm vụ chung của Trường', assigned: 7, evidenceFiles: mkFile(`BaoCao_CongTacChung_Q${q}.pdf`, 280), hasEvidence: true, selfSL: 100, selfCL: 90, selfTD: 100, evalSL: 100, evalCL: 90, evalTD: 100, note: '' },
  ];
}

// ============================================================================
// DANH MỤC TIÊU CHÍ CHUẨN THEO QUY CHẾ NGÀY 26/11/2026 (PHỤ LỤC 1, 2, 3, 4)
// ============================================================================

const AXES = [
  { id: 'T1', label: 'T1. Nhiệm vụ chính theo VTVL', max: 25 },
  { id: 'T2', label: 'T2. Kế hoạch, hồ sơ, kiểm tra, đánh giá', max: 10 },
  { id: 'T3', label: 'T3. Tổ chức hoạt động, hỗ trợ, bảo đảm CL', max: 10 },
  { id: 'T4', label: 'T4. Phát triển chuyên môn, nguồn lực', max: 10 },
  { id: 'T5', label: 'T5. Nghiên cứu, đổi mới, chuyển đổi số', max: 8 },
  { id: 'T6', label: 'T6. Kiểm tra, báo cáo, công tác chung', max: 7 },
];

const CRITERIA_A_ITEMS = [
  // Nhóm 1 (10 điểm)
  { id: '1a', group: 1, code: 'a', max: 1, text: 'Chấp hành đường lối, chủ trương của Đảng, chính sách, pháp luật của Nhà nước và quy định của cơ quan, đơn vị' },
  { id: '1b', group: 1, code: 'b', max: 1, text: 'Có lập trường chính trị vững vàng; giữ gìn phẩm chất đạo đức, lối sống lành mạnh; không có biểu hiện suy thoái' },
  { id: '1c', group: 1, code: 'c', max: 1, text: 'Thực hiện đúng chuẩn mực đạo đức nhà giáo, đạo đức nghề nghiệp; trung thực, khách quan, công bằng trong đánh giá học sinh và thực hiện nhiệm vụ' },
  { id: '1d', group: 1, code: 'd', max: 1, text: 'Không tham nhũng, tiêu cực, lãng phí; không lợi dụng vị trí công tác để vụ lợi (kể cả dạy thêm, thu chi trái quy định)' },
  { id: '1dd', group: 1, code: 'đ', max: 1, text: 'Có tinh thần đoàn kết, hợp tác trong công tác' },
  { id: '1e', group: 1, code: 'e', max: 1, text: 'Có tinh thần tự phê bình và phê bình; chủ động nhận diện hạn chế và khắc phục' },
  { id: '1g', group: 1, code: 'g', max: 1, text: 'Chấp hành sự phân công của tổ chức; thực hiện đầy đủ chức trách, nhiệm vụ' },
  { id: '1h', group: 1, code: 'h', max: 1, text: 'Thực hiện các quy định, quy chế, nội quy của Trường (giờ giấc, hồ sơ, quy tắc ứng xử)' },
  { id: '1i', group: 1, code: 'i', max: 1, text: 'Thực hiện kê khai và công khai tài sản, thu nhập theo quy định (người không có nghĩa vụ kê khai tính điểm tối đa)' },
  { id: '1k', group: 1, code: 'k', max: 1, text: 'Báo cáo đầy đủ, trung thực, chính xác với cấp trên khi được yêu cầu' },
  // Nhóm 2 (10 điểm)
  { id: '2a', group: 2, code: 'a', max: 3, text: 'Năng lực chuyên môn, nghiệp vụ theo yêu cầu của vị trí việc làm, chuẩn nghề nghiệp' },
  { id: '2b', group: 2, code: 'b', max: 2, text: 'Khả năng đáp ứng nhiệm vụ thường xuyên và đột xuất' },
  { id: '2c', group: 2, code: 'c', max: 3, text: 'Tinh thần trách nhiệm trong thực hiện nhiệm vụ' },
  { id: '2d', group: 2, code: 'd', max: 2, text: 'Thái độ phục vụ học sinh, cha mẹ học sinh, người học và khả năng phối hợp với đồng nghiệp' },
  // Nhóm 3 (10 điểm)
  { id: '3a', group: 3, code: 'a', max: 4, isInnovation: true, text: 'Có sản phẩm, giải pháp đột phá, sáng tạo mang lại giá trị, hiệu quả thiết thực cho công việc của tổ, của Trường (Bảng 2.3)' },
  { id: '3b', group: 3, code: 'b', max: 3, text: 'Chịu trách nhiệm trước kết quả công việc; chủ động nhận trách nhiệm khi có sai sót' },
  { id: '3c', group: 3, code: 'c', max: 3, text: 'Chủ động đề xuất, quyết định trong phạm vi nhiệm vụ được giao; tiên phong thực hiện nhiệm vụ mới, khó' },
];

const CRITERIA_A_LEVELS = [
  { key: 'tot', label: 'Tốt (100%)', ratio: 1.0 },
  { key: 'kha', label: 'Khá (75%)', ratio: 0.75 },
  { key: 'dat', label: 'Đạt (50%)', ratio: 0.5 },
  { key: 'chuadat', label: 'Chưa đạt (0%)', ratio: 0.0 },
];

const INNOVATION_LEVELS = [
  { value: 4, label: '4,00đ — Sáng kiến cấp Tỉnh/Sở GD&ĐT hoặc giải pháp cấp Trường' },
  { value: 3, label: '3,00đ — Giải pháp áp dụng hiệu quả trong Tổ (có xác nhận)' },
  { value: 2, label: '2,00đ — Cải tiến cách làm, sản phẩm mới (ghi nhận biên bản Tổ)' },
  { value: 1, label: '1,00đ — Đề xuất cải tiến bằng văn bản nhưng chưa áp dụng' },
  { value: 0, label: '0,00đ — Không có' },
];

const DEPT_CRITERIA_A = [
  { code: 'A1.1', group: 'A1', max: 2, text: 'Chấp hành chủ trương, pháp luật, quy định chuyên ngành; nội quy, quy chế của Trường' },
  { code: 'A1.2', group: 'A1', max: 2, text: 'Thực hiện chỉ đạo, điều hành của Hiệu trưởng, cấp trên' },
  { code: 'A1.3', group: 'A1', max: 2, text: 'Tham gia xây dựng kế hoạch phát triển; lập kế hoạch của tổ đúng hạn' },
  { code: 'A1.4', group: 'A1', max: 2, text: 'Tổ chức thực hiện, kiểm tra, điều chỉnh kế hoạch của tổ' },
  { code: 'A1.5', group: 'A1', max: 2, text: 'Nhận diện yêu cầu mới, chủ động thích ứng (chương trình, thi, tuyển sinh, chuyển đổi số)' },
  { code: 'A2.1', group: 'A2', max: 2, text: 'Tham mưu phân công nhiệm vụ hợp lý; tham gia đánh giá viên chức đúng quy trình' },
  { code: 'A2.2', group: 'A2', max: 2, text: 'Xây dựng môi trường làm việc chuyên nghiệp, minh bạch, công khai trong tổ' },
  { code: 'A2.3', group: 'A2', max: 2, text: 'Bồi dưỡng, hỗ trợ chuyên môn cho thành viên' },
  { code: 'A2.4', group: 'A2', max: 2, text: 'Phối hợp với các tổ, bộ phận; đoàn kết nội bộ' },
  { code: 'A2.5', group: 'A2', max: 2, text: 'Kỷ luật, kỷ cương; chế độ sinh hoạt tổ (TCM ≥1 lần/2 tuần; VP ≥1 lần/tháng)' },
  { code: 'A3.1', group: 'A3', max: 2, text: 'Giải quyết công việc, phục vụ học sinh, cha mẹ học sinh đúng quy trình, thời hạn' },
  { code: 'A3.2', group: 'A3', max: 2, text: 'Ứng dụng công nghệ thông tin, quản lý dữ liệu (sổ điểm, học bạ, hồ sơ điện tử)' },
  { code: 'A3.3', group: 'A3', max: 2, text: 'Rà soát, kiến nghị cải tiến quy chế, quy trình nội bộ' },
  { code: 'A3.4', group: 'A3', max: 2, text: 'Xác định biện pháp khắc phục hạn chế đã được chỉ ra' },
  { code: 'A3.5', group: 'A3', max: 2, text: 'Thực hiện, kiểm tra kết quả khắc phục' },
];

const DEPT_TASKS_CM = [
  { code: 'CM01', name: 'Xây dựng kế hoạch giáo dục của tổ; tham gia kế hoạch Trường; đề xuất phân công CM', product: 'KH giáo dục tổ theo khối; phương án phân công dạy, CN, BD', col25: 2, col30: 2 },
  { code: 'CM02', name: 'Dạy học môn học, chuyên đề học tập và hoạt động giáo dục theo phân công', product: 'Số tiết, nội dung theo lớp; kết quả học tập; dạy bù đúng quy định', col25: 6, col30: 8 },
  { code: 'CM03', name: 'Kiểm tra, đánh giá; cập nhật, phân tích kết quả môn học', product: 'Ma trận, đặc tả, đề, HDC; bài chấm; sổ điểm điện tử', col25: 3, col30: 4 },
  { code: 'CM04', name: 'Hỗ trợ học sinh chưa đáp ứng yêu cầu cần đạt', product: 'Danh sách, nội dung củng cố; buổi hỗ trợ; kết quả trước & sau', col25: 2, col30: 3 },
  { code: 'CM05', name: 'Ôn tập lớp 12 theo kế hoạch được giao', product: 'Nội dung, học liệu; buổi ôn; kết quả khảo sát điều chỉnh', col25: 2, col30: 3 },
  { code: 'CM06', name: 'Bồi dưỡng học sinh giỏi; hướng dẫn NCKH kỹ thuật (nếu được giao)', product: 'Chương trình, học liệu BD; buổi BD; kết quả khảo sát, thi', col25: 2, col30: 2 },
  { code: 'CM07', name: 'Sinh hoạt chuyên môn, nghiên cứu bài học (ít nhất 01 lần/02 tuần)', product: 'Nội dung trao đổi; bài học NC; kết luận và kết quả áp dụng', col25: 2, col30: 2 },
  { code: 'CM08', name: 'Bồi dưỡng, hỗ trợ đồng nghiệp; vận dụng kết quả bồi dưỡng', product: 'Kết quả bồi dưỡng; học liệu, cách dạy học được áp dụng', col25: 1, col30: 1 },
  { code: 'CM09', name: 'Đề xuất, khai thác học liệu, thiết bị dạy học, học liệu số', product: 'Danh mục đề xuất; kế hoạch, sổ sử dụng thiết bị', col25: 1, col30: 1 },
  { code: 'CM10', name: 'Phối hợp giáo dục học sinh, hoạt động trải nghiệm, hướng nghiệp', product: 'Nội dung, kết quả phần việc; thông tin chuyển GVCN', col25: 1, col30: 1 },
  { code: 'CM11', name: 'Tham gia đánh giá chuẩn nghề nghiệp; theo dõi đánh giá viên chức của tổ', product: 'Ý kiến, dữ liệu kiểm chứng; điểm quý đã chấm; số liệu sơ/tổng kết', col25: 1, col30: 1 },
  { code: 'CM12', name: 'Thư viện, thiết bị, thí nghiệm, tư vấn học sinh theo phân công', product: 'Thiết bị, PTN bàn giao; tài liệu phục vụ; trường hợp tư vấn', col25: 2, col30: 2 },
];

const DEPT_TASKS_VP = [
  { code: 'VP01', name: 'Lập kế hoạch hoạt động và tổ chức sinh hoạt tổ (ít nhất 01 lần/tháng)', product: 'KH tuần, tháng, học kỳ, năm học; lịch và kết luận sinh hoạt', col25: 2, col30: 2 },
  { code: 'VP02', name: 'Tiếp nhận, đăng ký, chuyển giao, phát hành văn bản; quản lý con dấu, ký số', product: 'Văn bản đến chuyển đúng nơi; văn bản đi phát hành, tra cứu được', col25: 4, col30: 5 },
  { code: 'VP03', name: 'Lập, thu nhận, giao nộp, bảo quản hồ sơ và lưu trữ', product: 'Danh mục hồ sơ; hồ sơ giao nộp, sắp xếp, tra cứu', col25: 3, col30: 4 },
  { code: 'VP04', name: 'Giáo vụ; phối hợp tổ chức kiểm tra, thi, tuyển sinh lớp 10', product: 'Hồ sơ tuyển sinh, chuyển trường; danh sách, tài liệu kiểm tra, thi', col25: 3, col30: 4 },
  { code: 'VP05', name: 'Nghiệp vụ kế toán; tham mưu hồ sơ tài chính theo phân công', product: 'Chứng từ, sổ sách, hồ sơ thanh toán, báo cáo đối chiếu', col25: 2, col30: 2 },
  { code: 'VP06', name: 'Nghiệp vụ thủ quỹ', product: 'Chứng từ thu, chi; sổ quỹ; biên bản kiểm kê, đối chiếu', col25: 1, col30: 1 },
  { code: 'VP07', name: 'Tổng hợp thống kê, rà soát dữ liệu; cập nhật CSDL ngành', product: 'Báo cáo, biểu số liệu; sai lệch được xử lý trước khi trình', col25: 2, col30: 3 },
  { code: 'VP08', name: 'Y tế trường học; tư vấn học sinh, hỗ trợ giáo dục HS khuyết tật', product: 'Hồ sơ chăm sóc sức khỏe, sơ cứu; tư vấn hỗ trợ đã thực hiện', col25: 2, col30: 2 },
  { code: 'VP09', name: 'Hỗ trợ công nghệ thông tin, chuyển đổi số, xử lý sự cố', product: 'Tài khoản, thiết bị, phần mềm được hỗ trợ; yêu cầu đã xử lý', col25: 1, col30: 1 },
  { code: 'VP10', name: 'Thư viện; thiết bị, thí nghiệm; phòng học bộ môn; theo dõi tài sản', product: 'Tài liệu phục vụ tra cứu; thiết bị bàn giao; sổ hiện trạng', col25: 2, col30: 3 },
  { code: 'VP11', name: 'Bảo vệ, phục vụ, quản lý học sinh; bảo đảm nền nếp, an toàn', product: 'Ca trực, lượt phục vụ; ghi nhận sự việc, bàn giao', col25: 2, col30: 2 },
  { code: 'VP12', name: 'Bồi dưỡng nghiệp vụ; tham gia đánh giá nhân sự hỗ trợ giáo dục', product: 'Nội dung bồi dưỡng, sản phẩm vận dụng; ý kiến đánh giá', col25: 1, col30: 1 },
];

const DEPT_CRITERIA_B234 = [
  { code: 'B2.1', group: 'B2', max: 12, text: 'Sản phẩm, kết quả đáp ứng yêu cầu chất lượng (học tập, rèn luyện; hồ sơ, dịch vụ)' },
  { code: 'B2.2', group: 'B2', max: 4, isSurvey: true, text: 'Phản hồi về dạy học, hỗ trợ người học, công việc phục vụ (tra Bảng 1.5)' },
  { code: 'B2.3', group: 'B2', max: 4, text: 'Cải thiện chất lượng so với kỳ trước, so với mục tiêu' },
  { code: 'B3.1', group: 'B3', max: 5, text: 'Sử dụng hiệu quả học liệu, thiết bị, phòng học bộ môn, điều kiện làm việc' },
  { code: 'B3.2', group: 'B3', max: 5, text: 'Phối hợp, hỗ trợ, vận dụng kết quả bồi dưỡng' },
  { code: 'B4.1', group: 'B4', max: 3, text: 'Điều chỉnh, cải tiến cách thực hiện công việc' },
  { code: 'B4.2', group: 'B4', max: 3, text: 'Ứng dụng công nghệ, dữ liệu vào công việc' },
  { code: 'B4.3', group: 'B4', max: 4, text: 'Giải pháp, sáng kiến đã áp dụng có hiệu quả' },
];

const TIMELINE_2026_2027 = [
  { step: 1, phase: 'I. Triển khai', content: 'Lấy ý kiến viên chức, NLĐ; ban hành Quy chế', actor: 'Hiệu trưởng', deadline: 'Trước 30/11/2026' },
  { step: 2, phase: 'I. Triển khai', content: 'Ban hành Danh mục SP-CV; phê duyệt phiếu giao Quý I, Quý II (BM 02)', actor: 'Hiệu trưởng; Tổ trưởng', deadline: 'Chậm nhất 07/12/2026' },
  { step: 3, phase: 'I. Triển khai', content: 'Giao nhiệm vụ cho 07 tổ (Mẫu TC-01)', actor: 'Hiệu trưởng', deadline: 'Chậm nhất 15/12/2026' },
  { step: 4, phase: 'II. Đánh giá Quý', content: 'Chấm điểm, phê duyệt, công khai kết quả Quý I (BM 03)', actor: 'Viên chức; TT; HT', deadline: 'Chậm nhất 25/12/2026' },
  { step: 5, phase: 'II. Đánh giá Quý', content: 'Giao nhiệm vụ Quý III (BM 02)', actor: 'Tổ trưởng; Hiệu trưởng', deadline: 'Chậm nhất 09/03/2027' },
  { step: 6, phase: 'II. Đánh giá Quý', content: 'Chấm điểm Quý II; tổng hợp kết quả 06 tháng (BM 04)', actor: 'Viên chức; TT; HT', deadline: 'Chậm nhất 19/03/2027' },
  { step: 7, phase: 'II. Đánh giá Quý', content: 'Chấm điểm, phê duyệt kết quả Quý III', actor: 'Viên chức; TT; HT', deadline: 'Chậm nhất 08/06/2027' },
  { step: 8, phase: 'III. Xếp loại Tổ', content: 'Tổ tự đánh giá (TC-02, TC-03, TC-04, TC-06), họp tổ', actor: 'Tổ trưởng', deadline: 'Chậm nhất 05/06/2027' },
  { step: 9, phase: 'III. Xếp loại Tổ', content: 'Thẩm định; tổng hợp (TC-05); họp lãnh đạo; công nhận xếp loại 07 tổ', actor: 'PHT; Tổ VP; HT', deadline: 'Chậm nhất 10/06/2027' },
  { step: 10, phase: 'IV. Xếp loại VC', content: 'Chấm tiêu chí chung (BM 07); viên chức tự đánh giá (BM 01)', actor: 'Viên chức', deadline: 'Chậm nhất 12/06/2027' },
  { step: 11, phase: 'IV. Xếp loại VC', content: 'Họp tổ nhận xét, đánh giá (BM 05); họp nhận xét PHT, HT', actor: 'Tổ trưởng; BGH', deadline: 'Chậm nhất 16/06/2027' },
  { step: 12, phase: 'IV. Xếp loại VC', content: 'Lấy ý kiến cấp ủy (VCQL); gửi hồ sơ Hiệu trưởng về Sở', actor: 'Cấp ủy; Tổ VP', deadline: 'Chậm nhất 18/06/2027' },
  { step: 13, phase: 'IV. Xếp loại VC', content: 'Họp tập thể lãnh đạo; đối chiếu trần 20%-25% (BM 06); HT quyết định', actor: 'Hiệu trưởng', deadline: 'Chậm nhất 25/06/2027' },
  { step: 14, phase: 'IV. Xếp loại VC', content: 'Thông báo, công khai; cập nhật CSDL quốc gia & báo cáo Sở', actor: 'Tổ Văn phòng', deadline: 'Trong 05 ngày làm việc' },
];

const GAS_SCRIPT_TEMPLATE = `// Google Apps Script (Backend lưu trữ Google Sheets & Minh chứng Google Drive)
const SHEET_NAME = 'KPI_NAM_TRUC_2026_2027';
const EVIDENCE_FOLDER_NAME = 'MINH_CHUNG_KPI_THPT_NAM_TRUC_2026_2027';

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.getRange(1, 1, 1, 3).setValues([['Key', 'ValueJSON', 'UpdatedAt']]);
  }
  return sh;
}

function getEvidenceFolder() {
  const folders = DriveApp.getFoldersByName(EVIDENCE_FOLDER_NAME);
  if (folders.hasNext()) return folders.next();
  return DriveApp.createFolder(EVIDENCE_FOLDER_NAME);
}

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || 'load';
  if (action === 'ping') {
    return ContentService.createTextOutput(JSON.stringify({ ok: true, message: 'Kết nối thành công tới Google Sheets THPT Nam Trực!' }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  const sh = getSheet();
  const rows = sh.getDataRange().getValues();
  const map = {};
  for (let i = 1; i < rows.length; i++) {
    if (rows[i][0]) map[rows[i][0]] = rows[i][1];
  }
  const fullData = map['FULL_STATE'] ? JSON.parse(map['FULL_STATE']) : null;
  return ContentService.createTextOutput(JSON.stringify({ ok: true, data: fullData, updatedAt: map['UPDATED_AT'] || null }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    if (body.action === 'uploadEvidence') {
      const folder = getEvidenceFolder();
      const bytes = Utilities.base64Decode(body.base64Data);
      const blob = Utilities.newBlob(bytes, body.mimeType || 'application/octet-stream', body.fileName);
      const file = folder.createFile(blob);
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      return ContentService.createTextOutput(JSON.stringify({
        ok: true,
        fileId: file.getId(),
        url: file.getUrl(),
        name: file.getName(),
      })).setMimeType(ContentService.MimeType.JSON);
    }
    const sh = getSheet();
    const nowStr = new Date().toISOString();
    const jsonStr = JSON.stringify(body.data);
    const rows = sh.getDataRange().getValues();
    let foundRow = -1;
    for (let i = 1; i < rows.length; i++) {
      if (rows[i][0] === 'FULL_STATE') { foundRow = i + 1; break; }
    }
    if (foundRow > 0) {
      sh.getRange(foundRow, 2, 1, 2).setValues([[jsonStr, nowStr]]);
    } else {
      sh.appendRow(['FULL_STATE', jsonStr, nowStr]);
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true, updatedAt: nowStr }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}`;

// ============================================================================
// CÁC HÀM TÍNH TOÁN CHUẨN QUY CHẾ (ĐIỀU 9, 10, 11, 15, 18, 23, 24, 25, 26)
// ============================================================================

const round2 = (n) => Math.round((Number(n || 0) + Number.EPSILON) * 100) / 100;

function calcTaskKPI(sl, cl, td, hasEvidence) {
  if (!hasEvidence) return 0;
  return round2(Number(sl || 0) * 0.2 + Number(cl || 0) * 0.65 + Number(td || 0) * 0.15);
}

function calcTaskPoint(assigned, kpi) {
  return round2((Number(assigned || 0) * Number(kpi || 0)) / 100);
}

function getQuarterRank(scoreB, disciplined = false) {
  if (disciplined || scoreB < 35) return 'KHT';
  if (scoreB >= 63) return 'HTXS';
  if (scoreB >= 49) return 'HTT';
  return 'HT';
}

function getRankLabel(code) {
  switch (code) {
    case 'HTXS': return 'Hoàn thành xuất sắc nhiệm vụ';
    case 'HTT': return 'Hoàn thành tốt nhiệm vụ';
    case 'HT': return 'Hoàn thành nhiệm vụ';
    case 'KHT': return 'Không hoàn thành nhiệm vụ';
    case 'KXL': return 'Không xếp loại (< 06 tháng)';
    default: return 'Chưa xếp loại';
  }
}

function getRankShort(code) {
  switch (code) {
    case 'HTXS': return 'HTXS';
    case 'HTT': return 'HTT';
    case 'HT': return 'HT';
    case 'KHT': return 'KHT';
    case 'KXL': return 'KXL';
    default: return '—';
  }
}

function getSurveyLevel(rate) {
  const r = Number(rate || 0);
  if (r >= 95) return 4;
  if (r >= 90) return 3;
  if (r >= 80) return 2;
  if (r >= 70) return 1;
  return 0;
}

function normalizeVietnamese(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function formatFileSize(bytes) {
  if (!bytes) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

// ============================================================================
// KHỞI TẠO DỮ LIỆU GỐC TOÀN TRƯỜNG (84 CBGV + 07 TỔ + BIÊN BẢN HỌP)
// ============================================================================

function buildInitialState() {
  const excellentIds = new Set([1, 2, 3, 6, 19, 39, 45, 60, 66, 77, 4, 12, 16, 21, 35, 46, 50, 53, 59, 63, 68, 71, 78, 81]);
  const staffRecords = {};

  STAFF_DATA.forEach((s) => {
    const pccm = APPENDIX_VII_PCCM[s.id] || {};
    const tier = excellentIds.has(s.id) ? 'excellent' : s.id % 13 === 0 ? 'average' : 'good';
    const isHomeroom = Boolean(pccm.isHomeroom);
    const homeroomClass = pccm.homeroomClass || '';
    const teachingInfo = {
      classesText: pccm.classesText || '',
      weeklyPeriods: pccm.weeklyPeriods || 0,
      extraTask: pccm.extraTask || '',
      t1Split: pccm.t1Split || null,
    };

    const criteriaA = {};
    CRITERIA_A_ITEMS.forEach((item) => {
      if (item.isInnovation) {
        const val = tier === 'excellent' ? 4 : tier === 'good' ? 3 : 2;
        criteriaA[item.id] = { self: val, eval: val, note: '' };
      } else {
        const lv = tier === 'excellent' ? 'tot' : tier === 'good' && item.id === '3c' ? 'kha' : 'tot';
        criteriaA[item.id] = { self: lv, eval: lv, note: '' };
      }
    });

    const rankLevel = s.vtvlCode.includes('Bậc 2')
      ? 'Bậc 2'
      : s.vtvlCode.includes('HĐ')
      ? 'HĐ'
      : s.group === 0 || s.group === 1 || s.id % 4 === 0
      ? 'Bậc 4'
      : 'Bậc 3';

    staffRecords[s.id] = {
      id: s.id,
      rankLevel,
      isHomeroom,
      homeroomClass,
      classesText: teachingInfo.classesText,
      weeklyPeriods: teachingInfo.weeklyPeriods,
      extraTask: teachingInfo.extraTask,
      t1Split: teachingInfo.t1Split,
      workedLessThan6Months: false,
      disciplinedAnnual: false,
      quarters: {
        1: {
          tasks: buildTasksForStaff(s, 1, tier, isHomeroom, homeroomClass, teachingInfo),
          approved: true,
          disciplined: false,
          skipQuarter: false,
          comment: 'Hoàn thành tốt các nhiệm vụ theo phiếu giao việc Quý I, cập nhật minh chứng đầy đủ.',
        },
        2: {
          tasks: buildTasksForStaff(s, 2, tier, isHomeroom, homeroomClass, teachingInfo),
          approved: true,
          disciplined: false,
          skipQuarter: false,
          comment: 'Bảo đảm tiến độ chuyên môn và các đầu việc trọng tâm Quý II.',
        },
        3: {
          tasks: buildTasksForStaff(s, 3, tier, isHomeroom, homeroomClass, teachingInfo),
          approved: false,
          disciplined: false,
          skipQuarter: false,
          comment: 'Đang tổng hợp kết quả và minh chứng Quý III.',
        },
      },
      criteriaA,
      bm01: {
        selfStrengths: 'Chấp hành nghiêm túc đường lối, chủ trương, nội quy cơ quan; hoàn thành đầy đủ, đúng tiến độ các sản phẩm, công việc được giao theo vị trí việc làm; tích cực ứng dụng CNTT và chuyển đổi số.',
        selfWeaknesses: 'Cần tiếp tục đầu tư thêm các giải pháp đổi mới mang tính đột phá ở quy mô toàn trường.',
        selfRank: tier === 'excellent' ? 'HTXS' : 'HTT',
        leaderComment: 'Viên chức có tinh thần trách nhiệm cao, phối hợp tốt trong tập thể tổ và hoàn thành tốt nhiệm vụ năm học.',
        leaderProposal: 'Tiếp tục phát huy ưu điểm, nhân rộng sáng kiến trong năm học tới.',
        partyComment: s.isPartyMember ? 'Chi bộ thống nhất cao với kết quả nhận xét, đánh giá của tổ và lãnh đạo đơn vị.' : '',
      },
    };
  });

  // Khởi tạo đánh giá 07 Tổ (Mẫu TC-01 đến TC-06)
  const deptEvaluations = {};
  DEPARTMENTS.forEach((d, idx) => {
    const isVP = d.id === 'VAN_PHONG';
    const baseTasks = isVP ? DEPT_TASKS_VP : DEPT_TASKS_CM;
    const useCM12 = !isVP && d.hasCM12;
    const isTopDept = d.id === 'TOAN_TIN';

    const tasks = baseTasks
      .filter((t) => isVP || t.code !== 'CM12' || useCM12)
      .map((t, tIdx) => {
        let col25 = t.col25;
        let col30 = t.col30;
        if (!isVP && !useCM12 && (t.code === 'CM04' || t.code === 'CM05')) {
          col25 += 1;
          col30 += 1;
        }
        return {
          code: t.code,
          name: t.name,
          product: t.product,
          target: 'Đạt 100% kế hoạch năm học 2026 - 2027',
          deadline: '31/05/2027',
          evidenceCode: `${d.id.slice(0, 2)}-${t.code}-01`,
          owner: 'Tổ trưởng & thành viên tổ',
          col25,
          col30,
          completionPct: isTopDept ? 100 : tIdx % 5 === 0 ? 95 : 100,
          onTime: true,
          exceeded: isTopDept ? tIdx < 5 : tIdx < 3,
          selfLevel: isTopDept ? 4 : tIdx === 4 ? 3 : 4,
          evalLevel: isTopDept ? 4 : tIdx === 4 ? 3 : 4,
          note: '',
        };
      });

    const criteriaA = {};
    DEPT_CRITERIA_A.forEach((c, cIdx) => {
      const lv = isTopDept ? (cIdx === 12 ? 3 : 4) : cIdx % 5 === 0 ? 3 : 4;
      criteriaA[c.code] = { selfLevel: lv, evalLevel: lv, evidenceCode: `${d.id.slice(0, 2)}-${c.code}-01` };
    });

    const criteriaB234 = {};
    DEPT_CRITERIA_B234.forEach((c) => {
      const lv = isTopDept ? 4 : c.code === 'B4.3' || c.code === 'B2.3' ? 3 : 4;
      criteriaB234[c.code] = { selfLevel: lv, evalLevel: lv, evidenceCode: `${d.id.slice(0, 2)}-${c.code}-01` };
    });

    deptEvaluations[d.id] = {
      deptId: d.id,
      useCol25: false,
      useCM12,
      b12: { name: 'Nhiệm vụ đột xuất Hiệu trưởng giao bằng văn bản', selfLevel: 4, evalLevel: 4, onTime: true, exceeded: false },
      satisfactionRate: isTopDept ? 96 : 92 - (idx % 3),
      tasks,
      criteriaA,
      criteriaB234,
      limitationsFixed: true,
      hasViolation: false,
      strengths: 'Tập thể đoàn kết, thực hiện nghiêm túc quy chế chuyên môn, ứng dụng CNTT và hoàn thành đúng tiến độ các nhiệm vụ trọng tâm.',
      weaknesses: 'Cần tăng cường thêm sáng kiến cấp Sở và hoạt động nghiên cứu bài học chuyên sâu.',
      phtComment: 'Nhất trí với kết quả tự chấm điểm và minh chứng của tổ.',
      meetingDate: '04/06/2027',
      evidences: [
        { code: `${d.id.slice(0, 2)}-A1.3-01`, name: `Kế hoạch hoạt động ${d.name} năm học 2026 - 2027`, date: '15/09/2026', location: 'Google Drive Trường / Hồ sơ Tổ', criteria: 'A1.3, B1.1', note: 'Đã phê duyệt' },
        { code: `${d.id.slice(0, 2)}-A2.5-01`, name: `Sổ biên bản sinh hoạt ${d.name}`, date: '30/05/2027', location: 'Văn phòng Tổ / Hồ sơ số', criteria: 'A2.5, CM07', note: 'Đủ kỳ sinh hoạt' },
        { code: `${d.id.slice(0, 2)}-B2.2-01`, name: 'Báo cáo kết quả khảo sát sự hài lòng của học sinh & CMHS', date: '25/05/2027', location: 'Hệ thống khảo sát Trường', criteria: 'B2.2', note: 'Hợp lệ' },
      ],
    };
  });

  // Khởi tạo Biên bản họp tổ (Biểu mẫu 05)
  const meetings = {};
  DEPARTMENTS.forEach((d) => {
    const members = STAFF_DATA.filter((s) => s.dept === d.id);
    const head = members.find((s) => s.role.includes('Tổ trưởng'));
    const memberNotes = {};
    members.forEach((m) => {
      memberNotes[m.id] = {
        comment: 'Hoàn thành tốt các nhiệm vụ được giao, chấp hành tốt kỷ luật lao động và phối hợp hiệu quả trong tổ.',
        proposedRank: excellentIds.has(m.id) ? 'HTXS' : 'HTT',
        votes: `${members.length}/${members.length}`,
      };
    });
    meetings[d.id] = {
      date: '14/06/2027',
      time: '14 giờ 00',
      location: `Phòng sinh hoạt ${d.name} - Trường THPT Nam Trực`,
      chair: head ? head.name : d.phtInCharge,
      chairRole: head ? head.role : 'Phó Hiệu trưởng phụ trách',
      secretary: members[members.length - 1]?.name || 'Thư ký tổ',
      secretaryRole: 'Thư ký tổ',
      totalMembers: members.length,
      presentMembers: members.length,
      absentReason: 'Không có',
      guests: d.phtInCharge,
      otherOpinions: 'Các thành viên dự họp nhất trí cao với kết quả đánh giá, xếp loại công khai, minh bạch theo đúng Quy chế 26/11/2026.',
      agreeAll: `${members.length}/${members.length}`,
      memberNotes,
    };
  });

  return {
    version: 'v3_vp8',
    schoolExcellent: false,
    userPins: {},
    staffRecords,
    deptEvaluations,
    meetings,
  };
}

// ============================================================================
// BỘ XUẤT FILE MICROSOFT WORD (.DOC) CHUẨN KHỔ GIẤY A4 (NGHỊ ĐỊNH 30/2020)
// ============================================================================

function exportWordDoc(filename, docTitle, bodyHtml, landscape = false) {
  const pageSize = landscape ? '29.7cm 21.0cm' : '21.0cm 29.7cm';
  const html = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8" />
  <title>${docTitle}</title>
  <style>
    @page Section1 {
      size: ${pageSize};
      margin: 1.8cm 1.5cm 1.8cm 2.2cm;
      mso-header-margin: 1cm;
      mso-footer-margin: 1cm;
    }
    div.Section1 { page: Section1; }
    body { font-family: "Times New Roman", serif; font-size: 12.5pt; line-height: 1.35; color: #000; }
    table { border-collapse: collapse; width: 100%; margin: 8px 0; }
    table.grid th, table.grid td { border: 1px solid #000; padding: 5px 6px; vertical-align: top; font-size: 11.5pt; }
    table.grid th { background-color: #f1f5f9; font-weight: bold; text-align: center; }
    table.no-border td { border: none; padding: 2px 4px; vertical-align: top; }
    .center { text-align: center; }
    .right { text-align: right; }
    .bold { font-weight: bold; }
    .italic { font-style: italic; }
    .title { font-size: 14pt; font-weight: bold; text-align: center; margin: 12px 0 4px 0; text-transform: uppercase; }
    .subtitle { font-size: 12pt; font-style: italic; text-align: center; margin-bottom: 10px; }
    .h2 { font-size: 13pt; font-weight: bold; margin: 12px 0 6px 0; color: #0f172a; }
    .small { font-size: 10.5pt; }
  </style>
</head>
<body>
  <div class="Section1">
    ${bodyHtml}
  </div>
</body>
</html>`;

  const blob = new Blob(['\ufeff', html], { type: 'application/msword;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename.endsWith('.doc') ? filename : `${filename}.doc`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function wordHeaderHtml() {
  return `
    <table class="no-border">
      <tr>
        <td class="center" style="width:45%;">
          <div>SỞ GIÁO DỤC VÀ ĐÀO TẠO TỈNH NINH BÌNH</div>
          <div class="bold">TRƯỜNG THPT NAM TRỰC</div>
          <div style="border-bottom:1px solid #000;width:110px;margin:3px auto;"></div>
        </td>
        <td class="center" style="width:55%;">
          <div class="bold">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</div>
          <div class="bold">Độc lập - Tự do - Hạnh phúc</div>
          <div style="border-bottom:1px solid #000;width:150px;margin:3px auto;"></div>
        </td>
      </tr>
    </table>
  `;
}

function downloadCsvFile(filename, rows) {
  const csvContent =
    '\ufeff' +
    rows
      .map((r) =>
        r
          .map((cell) => {
            const s = String(cell ?? '').replace(/"/g, '""');
            return `"${s}"`;
          })
          .join(',')
      )
      .join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename.endsWith('.csv') ? filename : `${filename}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ============================================================================
// THÀNH PHẦN ỨNG DỤNG CHÍNH (APPCONTENT)
// ============================================================================

function AppContent() {
  // 1. State dữ liệu trung tâm (tự động nạp từ localStorage theo khóa v3_vp8)
  const [appData, setAppData] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_V2);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.version === 'v3_vp8' && parsed.staffRecords && parsed.deptEvaluations) {
          return parsed;
        }
      }
    } catch {
      // Fallback sang dữ liệu gốc mới nhất
    }
    return buildInitialState();
  });

  // 2. Xác thực phiên đăng nhập
  const [currentUserId, setCurrentUserId] = useState(() => {
    try {
      const saved = localStorage.getItem(AUTH_SESSION_KEY);
      if (saved) {
        const idNum = Number(saved);
        if (STAFF_DATA.some((s) => s.id === idNum)) return idNum;
      }
    } catch {}
    return null;
  });

  const [loginEmail, setLoginEmail] = useState('daovanduan.namtruc@gmail.com');
  const [loginPin, setLoginPin] = useState(DEFAULT_USER_PIN);
  const [loginError, setLoginError] = useState('');

  // 3. Kết nối Cloud Google Sheets (cố định DEFAULT_CLOUD_API_URL)
  const [cloudUrl, setCloudUrl] = useState(() => {
    try {
      return localStorage.getItem(CLOUD_URL_KEY) || DEFAULT_CLOUD_API_URL;
    } catch {
      return DEFAULT_CLOUD_API_URL;
    }
  });
  const [cloudStatus, setCloudStatus] = useState('idle'); // idle | syncing | ok | error
  const [cloudLastSync, setCloudLastSync] = useState('');
  const [showCloudModal, setShowCloudModal] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [newPinValue, setNewPinValue] = useState('');

  // 4. Điều hướng phân hệ & bộ lọc
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedDeptId, setSelectedDeptId] = useState('VAN_PHONG');
  const [selectedStaffId, setSelectedStaffId] = useState(81);
  const [selectedQuarter, setSelectedQuarter] = useState(1);
  const [annualSubTab, setAnnualSubTab] = useState('bm07'); // bm07 | bm01
  const [meetingSubTab, setMeetingSubTab] = useState('bm04'); // bm04 | bm05
  const [deptSubTab, setDeptSubTab] = useState('tc01'); // tc01 | tc06 | tc04 | tc05
  const [searchText, setSearchText] = useState('');

  // 5. Các cửa sổ Modal (Nhập PCCM, Nhập GVCN, Xuất 13 mẫu, Xem minh chứng, In A4, Xác nhận Khôi phục)
  const [showPccmModal, setShowPccmModal] = useState(false);
  const [pccmRawText, setPccmRawText] = useState('');
  const [pccmSemester, setPccmSemester] = useState('hk1');
  const [showHomeroomModal, setShowHomeroomModal] = useState(false);
  const [homeroomRawText, setHomeroomRawText] = useState('');
  const [showExportModal, setShowExportModal] = useState(false);
  const [evidencePreviewModal, setEvidencePreviewModal] = useState(null);
  const [printModal, setPrintModal] = useState(null);
  const [confirmResetModal, setConfirmResetModal] = useState(false);
  const [toast, setToast] = useState(null);

  const fileInputRef = useRef(null);
  const uploadTargetRef = useRef(null);

  const showToast = (msg, type = 'info') => {
    setToast({ msg, type, id: Date.now() });
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  // Lưu tự động vào localStorage (lược bỏ base64 nặng nếu vượt giới hạn)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(appData));
    } catch {
      try {
        const slim = JSON.parse(JSON.stringify(appData));
        Object.values(slim.staffRecords || {}).forEach((rec) => {
          [1, 2, 3].forEach((q) => {
            (rec.quarters?.[q]?.tasks || []).forEach((task) => {
              (task.evidenceFiles || []).forEach((f) => {
                if (f.dataUrl && f.dataUrl.length > 60000) delete f.dataUrl;
              });
            });
          });
        });
        localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(slim));
      } catch {}
    }
  }, [appData]);

  // Tự động kéo dữ liệu từ Google Sheets khi đăng nhập lần đầu
  useEffect(() => {
    if (!currentUserId || !cloudUrl) return;
    let cancelled = false;
    (async () => {
      try {
        setCloudStatus('syncing');
        const res = await fetch(`${cloudUrl}?action=load`);
        const json = await res.json();
        if (!cancelled && json && json.ok && json.data && json.data.version === 'v3_vp8') {
          setAppData(json.data);
          setCloudLastSync(json.updatedAt ? new Date(json.updatedAt).toLocaleString('vi-VN') : 'Vừa đồng bộ');
          setCloudStatus('ok');
        } else if (!cancelled) {
          setCloudStatus('idle');
        }
      } catch {
        if (!cancelled) setCloudStatus('error');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [currentUserId, cloudUrl]);

  // 6. Xác định quyền người dùng hiện tại (RBAC chặt chẽ theo Điều 6, 19, 21, 29, 30)
  const currentUser = useMemo(
    () => STAFF_DATA.find((s) => s.id === currentUserId) || null,
    [currentUserId]
  );

  const isPrincipal = Boolean(
    currentUser && (currentUser.role === 'Hiệu trưởng' || currentUser.role === 'Phó Hiệu trưởng')
  );
  const isDeptHead = Boolean(
    currentUser && (currentUser.role.includes('Tổ trưởng') || currentUser.role.includes('Phó Tổ trưởng'))
  );
  const isStaffOnly = Boolean(currentUser && !isPrincipal && !isDeptHead);

  // Tự động khóa đúng Tổ và Cá nhân theo vai trò khi đăng nhập
  useEffect(() => {
    if (!currentUser) return;
    if (isStaffOnly) {
      setSelectedDeptId(currentUser.dept);
      setSelectedStaffId(currentUser.id);
    } else if (isDeptHead) {
      setSelectedDeptId(currentUser.dept);
      const deptStaff = STAFF_DATA.filter((s) => s.dept === currentUser.dept);
      if (!deptStaff.some((s) => s.id === selectedStaffId)) {
        setSelectedStaffId(currentUser.id);
      }
    }
  }, [currentUser, isStaffOnly, isDeptHead]);

  // Danh sách Tổ và Nhân sự được phép xem/chọn theo phân quyền
  const accessibleDepts = useMemo(() => {
    if (!currentUser) return [];
    if (isPrincipal) return DEPARTMENTS;
    return DEPARTMENTS.filter((d) => d.id === currentUser.dept);
  }, [currentUser, isPrincipal]);

  const deptMembers = useMemo(() => {
    const members = STAFF_DATA.filter((s) => s.dept === selectedDeptId);
    if (isStaffOnly && currentUser) return members.filter((s) => s.id === currentUser.id);
    return members;
  }, [selectedDeptId, isStaffOnly, currentUser]);

  const activeStaff = useMemo(() => {
    if (isStaffOnly && currentUser) return currentUser;
    const found = STAFF_DATA.find((s) => s.id === selectedStaffId);
    if (found && (isPrincipal || found.dept === currentUser?.dept)) return found;
    return deptMembers[0] || currentUser || STAFF_DATA[0];
  }, [selectedStaffId, isStaffOnly, isPrincipal, currentUser, deptMembers]);

  const activeRecord = appData.staffRecords[activeStaff?.id];

  // Các cờ phân quyền chi tiết cho hồ sơ đang mở
  const canEditSelfFields = Boolean(
    currentUser && activeStaff && (isPrincipal || currentUser.id === activeStaff.id)
  );
  const canAssignTasks = Boolean(
    currentUser &&
      activeStaff &&
      (isPrincipal ||
        (isDeptHead && activeStaff.dept === currentUser.dept && activeStaff.id !== currentUser.id))
  );
  const canEvaluateStaff = Boolean(
    currentUser &&
      activeStaff &&
      (isPrincipal ||
        (isDeptHead &&
          activeStaff.dept === currentUser.dept &&
          activeStaff.id !== currentUser.id &&
          !activeStaff.role.includes('Hiệu trưởng')))
  );
  const canEditDeptEval = Boolean(
    currentUser && (isPrincipal || (isDeptHead && selectedDeptId === currentUser.dept))
  );
  const canEditMeeting = canEditDeptEval;

  // ==========================================================================
  // CÁC BỘ TÍNH TOÁN TỰ ĐỘNG (ĐIỂM TỔ, ĐIỂM CÁ NHÂN, TRẦN 20%-25% ĐIỀU 11 & 26)
  // ==========================================================================

  const computedDepts = useMemo(() => {
    const rawList = DEPARTMENTS.map((d) => {
      const ev = appData.deptEvaluations[d.id];
      if (!ev) {
        return {
          dept: d,
          scoreA: 0,
          scoreB1: 0,
          scoreB2: 0,
          scoreB3: 0,
          scoreB4: 0,
          scoreB: 0,
          total: 0,
          onTimePct: 0,
          exceededPct: 0,
          eligibleHTXS: false,
          autoRank: 'KHT',
          finalRank: 'KHT',
        };
      }
      let scoreA = 0;
      DEPT_CRITERIA_A.forEach((c) => {
        const lv = Number(ev.criteriaA?.[c.code]?.evalLevel ?? 0);
        scoreA += (c.max * lv) / 4;
      });
      scoreA = round2(scoreA);

      let scoreB11 = 0;
      let totalTasks = ev.tasks.length;
      let onTimeCount = 0;
      let exceededCount = 0;
      let completedCount = 0;

      ev.tasks.forEach((t) => {
        const maxPt = ev.useCol25 ? t.col25 : t.col30;
        const lv = Number(t.evalLevel ?? 0);
        scoreB11 += (maxPt * lv) / 4;
        if (t.onTime) onTimeCount += 1;
        if (t.exceeded && t.onTime) exceededCount += 1;
        if (lv >= 2) completedCount += 1;
      });

      let scoreB12 = 0;
      if (ev.useCol25) {
        totalTasks += 1;
        scoreB12 = (5 * Number(ev.b12?.evalLevel ?? 0)) / 4;
        if (ev.b12?.onTime) onTimeCount += 1;
        if (ev.b12?.exceeded && ev.b12?.onTime) exceededCount += 1;
        if ((ev.b12?.evalLevel ?? 0) >= 2) completedCount += 1;
      }

      const scoreB1 = round2(scoreB11 + scoreB12);

      let scoreB2 = 0;
      let scoreB3 = 0;
      let scoreB4 = 0;
      DEPT_CRITERIA_B234.forEach((c) => {
        const lv = c.isSurvey
          ? getSurveyLevel(ev.satisfactionRate)
          : Number(ev.criteriaB234?.[c.code]?.evalLevel ?? 0);
        const pt = (c.max * lv) / 4;
        if (c.group === 'B2') scoreB2 += pt;
        if (c.group === 'B3') scoreB3 += pt;
        if (c.group === 'B4') scoreB4 += pt;
      });
      scoreB2 = round2(scoreB2);
      scoreB3 = round2(scoreB3);
      scoreB4 = round2(scoreB4);

      const scoreB = round2(scoreB1 + scoreB2 + scoreB3 + scoreB4);
      const total = round2(scoreA + scoreB);
      const onTimePct = totalTasks > 0 ? round2((onTimeCount / totalTasks) * 100) : 0;
      const exceededPct = totalTasks > 0 ? round2((exceededCount / totalTasks) * 100) : 0;
      const completedPct = totalTasks > 0 ? round2((completedCount / totalTasks) * 100) : 0;

      const isKHT = total < 50 || completedPct < 70 || ev.hasViolation;
      const eligibleHTXS =
        !isKHT && total >= 90 && onTimePct === 100 && exceededPct >= 30 && Boolean(ev.limitationsFixed);

      let autoRank = 'HTT';
      if (isKHT) autoRank = 'KHT';
      else if (eligibleHTXS) autoRank = 'HTXS';
      else if (total >= 70) autoRank = 'HTT';
      else if (total >= 50 && 100 - onTimePct <= 20) autoRank = 'HT';
      else autoRank = 'KHT';

      return {
        dept: d,
        scoreA,
        scoreB1,
        scoreB2,
        scoreB3,
        scoreB4,
        scoreB,
        total,
        onTimePct,
        exceededPct,
        eligibleHTXS,
        autoRank,
        finalRank: autoRank,
      };
    });

    // Áp dụng Điều 11: Trường có 07 tổ -> tối đa 01 tổ HTXS
    const eligible = rawList
      .filter((x) => x.eligibleHTXS)
      .sort((a, b) => b.total - a.total || b.exceededPct - a.exceededPct || b.scoreB2 - a.scoreB2);

    const winnerId = eligible[0]?.dept.id || null;
    const byId = {};
    const list = rawList.map((item) => {
      const finalRank =
        item.autoRank === 'HTXS' && item.dept.id !== winnerId ? 'HTT' : item.autoRank;
      const out = { ...item, finalRank };
      byId[item.dept.id] = out;
      return out;
    });

    return { list, byId, winnerId };
  }, [appData.deptEvaluations]);

  const computedAnnual = useMemo(() => {
    const rawMap = {};
    const list = STAFF_DATA.map((s) => {
      const rec = appData.staffRecords[s.id];
      const qStats = {};
      const activeQuarterScores = [];
      let totalTasksYear = 0;
      let exceededTasksYear = 0;
      let allT1Done = true;
      let hasZeroKPI = false;
      let hasKHTQuarter = false;

      [1, 2, 3].forEach((q) => {
        const qData = rec?.quarters?.[q];
        if (!qData || qData.skipQuarter) {
          qStats[q] = { skipped: true, selfB: 0, evalB: 0, assignedTotal: 0, rank: '—' };
          return;
        }
        let assignedTotal = 0;
        let selfB = 0;
        let evalB = 0;
        (qData.tasks || []).forEach((t) => {
          assignedTotal += Number(t.assigned || 0);
          const hasEv = (t.evidenceFiles && t.evidenceFiles.length > 0) || t.hasEvidence;
          const sKpi = calcTaskKPI(t.selfSL, t.selfCL, t.selfTD, hasEv);
          const eKpi = calcTaskKPI(t.evalSL, t.evalCL, t.evalTD, hasEv);
          selfB += calcTaskPoint(t.assigned, sKpi);
          evalB += calcTaskPoint(t.assigned, eKpi);

          totalTasksYear += 1;
          if (eKpi === 0) hasZeroKPI = true;
          if (t.axis === 'T1' && eKpi < 50) allT1Done = false;
          if (hasEv && (Number(t.evalCL) >= 100 || Number(t.evalTD) >= 100)) {
            exceededTasksYear += 1;
          }
        });

        assignedTotal = round2(assignedTotal);
        selfB = round2(selfB);
        evalB = round2(evalB);
        const rank = getQuarterRank(evalB, qData.disciplined);
        if (rank === 'KHT') hasKHTQuarter = true;
        activeQuarterScores.push(evalB);
        qStats[q] = { skipped: false, selfB, evalB, assignedTotal, rank };
      });

      const b6Month =
        !qStats[1].skipped && !qStats[2].skipped
          ? round2((qStats[1].evalB + qStats[2].evalB) / 2)
          : !qStats[1].skipped
          ? qStats[1].evalB
          : !qStats[2].skipped
          ? qStats[2].evalB
          : 0;

      const scoreBYear =
        activeQuarterScores.length > 0
          ? round2(activeQuarterScores.reduce((a, b) => a + b, 0) / activeQuarterScores.length)
          : 0;

      // Tiêu chí chung A (30đ)
      let selfA = 0;
      let evalA = 0;
      let aG1Self = 0, aG2Self = 0, aG3Self = 0;
      let aG1Eval = 0, aG2Eval = 0, aG3Eval = 0;
      let hasDatOrBelowA = false;
      let innovationScore = 0;

      CRITERIA_A_ITEMS.forEach((item) => {
        const entry = rec?.criteriaA?.[item.id] || { self: item.isInnovation ? 0 : 'tot', eval: item.isInnovation ? 0 : 'tot' };
        let sPt = 0;
        let ePt = 0;
        if (item.isInnovation) {
          sPt = Number(entry.self || 0);
          ePt = Number(entry.eval || 0);
          innovationScore = ePt;
          if (ePt <= 2) {
            // Nội dung 3a đánh giá theo Bảng 2.3; mức thấp không khóa riêng ngoài điểm A >= 27
          }
        } else {
          const sLv = CRITERIA_A_LEVELS.find((l) => l.key === entry.self) || CRITERIA_A_LEVELS[0];
          const eLv = CRITERIA_A_LEVELS.find((l) => l.key === entry.eval) || CRITERIA_A_LEVELS[0];
          sPt = round2(item.max * sLv.ratio);
          ePt = round2(item.max * eLv.ratio);
          if (entry.eval === 'dat' || entry.eval === 'chuadat') hasDatOrBelowA = true;
        }
        selfA += sPt;
        evalA += ePt;
        if (item.group === 1) { aG1Self += sPt; aG1Eval += ePt; }
        if (item.group === 2) { aG2Self += sPt; aG2Eval += ePt; }
        if (item.group === 3) { aG3Self += sPt; aG3Eval += ePt; }
      });

      selfA = round2(selfA);
      evalA = round2(evalA);
      const totalYear = round2(evalA + scoreBYear);
      const exceededPctYear = totalTasksYear > 0 ? round2((exceededTasksYear / totalTasksYear) * 100) : 0;

      // 4 điều kiện HTXS theo Điều 25.1 (Quy định 227-QĐ/TW)
      const condA = evalA >= 27 && !hasDatOrBelowA;
      const condT1 = allT1Done && !hasZeroKPI;
      const condExceed30 = exceededPctYear >= 30;
      const condNoKHTQ = !hasKHTQuarter;

      // Ràng buộc Tổ trưởng không cao hơn mức của Tổ (Điều 13.2, 25.5)
      const deptRank = computedDepts.byId[s.dept]?.finalRank || 'HTT';
      const isDeptHeadCap = s.role.includes('Tổ trưởng') && !s.role.includes('Phó');
      const cappedByDept = isDeptHeadCap && deptRank !== 'HTXS';
      const deputyBlocked =
        (s.role.includes('Phó Tổ trưởng') || s.role === 'Phó Hiệu trưởng') && deptRank === 'KHT';

      let baseRank = 'HTT';
      if (rec?.workedLessThan6Months) {
        baseRank = 'KXL';
      } else if (rec?.disciplinedAnnual || totalYear < 50) {
        baseRank = 'KHT';
      } else if (
        totalYear >= 90 &&
        condA &&
        condT1 &&
        condExceed30 &&
        condNoKHTQ &&
        !cappedByDept &&
        !deputyBlocked
      ) {
        baseRank = 'HTXS';
      } else if (totalYear >= 70) {
        baseRank = 'HTT';
      } else {
        baseRank = 'HT';
      }

      // Nếu Tổ trưởng bị khống chế bởi mức Tổ thấp hơn HTT
      if (isDeptHeadCap && baseRank !== 'KXL' && baseRank !== 'KHT') {
        const order = { KHT: 0, HT: 1, HTT: 2, HTXS: 3 };
        if (order[baseRank] > order[deptRank]) baseRank = deptRank;
      }

      const row = {
        staff: s,
        qStats,
        b6Month,
        scoreBYear,
        selfA,
        evalA,
        aGroups: {
          g1Self: round2(aG1Self), g2Self: round2(aG2Self), g3Self: round2(aG3Self),
          g1Eval: round2(aG1Eval), g2Eval: round2(aG2Eval), g3Eval: round2(aG3Eval),
        },
        totalYear,
        totalTasksYear,
        exceededTasksYear,
        exceededPctYear,
        innovationScore,
        condA,
        condT1,
        condExceed30,
        condNoKHTQ,
        eligibleHTXS: baseRank === 'HTXS',
        cappedByDept,
        deptRank,
        baseRank,
        finalRank: baseRank,
        cappedByQuota: false,
      };
      rawMap[s.id] = row;
      return row;
    });

    // Áp dụng Điều 26: Trần 20% (N ÷ 6) hoặc 25% (N ÷ 5) cho 3 nhóm viên chức (không gồm Hiệu trưởng group 0 & HĐLĐ group 4)
    const divisor = appData.schoolExcellent ? 5 : 6;
    const groupQuotas = {};

    [1, 2, 3].forEach((grp) => {
      const grpItems = list.filter((x) => x.staff.group === grp);
      const validN = grpItems.filter((x) => x.totalYear >= 70 && x.baseRank !== 'KHT' && x.baseRank !== 'KXL').length;
      const maxSlots = Math.floor(validN / divisor);
      const candidates = grpItems
        .filter((x) => x.eligibleHTXS)
        .sort(
          (a, b) =>
            b.totalYear - a.totalYear ||
            b.scoreBYear - a.scoreBYear ||
            b.exceededTasksYear - a.exceededTasksYear ||
            b.innovationScore - a.innovationScore
        );

      const allowedIds = new Set(candidates.slice(0, maxSlots).map((c) => c.staff.id));
      candidates.forEach((c) => {
        if (!allowedIds.has(c.staff.id)) {
          c.finalRank = 'HTT';
          c.cappedByQuota = true;
        }
      });

      groupQuotas[grp] = {
        total: grpItems.length,
        validN,
        max20: Math.floor(validN / 6),
        max25: Math.floor(validN / 5),
        maxSlots,
        candidatesCount: candidates.length,
        grantedCount: Math.min(candidates.length, maxSlots),
      };
    });

    return { list, byId: rawMap, groupQuotas };
  }, [appData.staffRecords, appData.schoolExcellent, computedDepts]);

  const activeStaffAnnual = computedAnnual.byId[activeStaff?.id];

  // ==========================================================================
  // CÁC HÀM CẬP NHẬT DỮ LIỆU (STATE MUTATION HANDLERS)
  // ==========================================================================

  const handleLogin = (e) => {
    e.preventDefault();
    const cleanEmail = loginEmail.trim().toLowerCase();
    const found = STAFF_DATA.find((s) => s.email.toLowerCase() === cleanEmail);
    if (!found) {
      setLoginError('Không tìm thấy tài khoản email này trong danh sách 84 CBGV Trường THPT Nam Trực.');
      return;
    }
    const expectedPin = appData.userPins?.[found.email.toLowerCase()] || DEFAULT_USER_PIN;
    if (loginPin.trim() !== expectedPin) {
      setLoginError('Mã PIN chưa chính xác (mã PIN mặc định ban đầu là 123456).');
      return;
    }
    setLoginError('');
    setCurrentUserId(found.id);
    try {
      localStorage.setItem(AUTH_SESSION_KEY, String(found.id));
    } catch {}
    showToast(`Chào mừng đ/c ${found.name} (${found.role}) đăng nhập hệ thống!`, 'success');
  };

  const handleLogout = () => {
    setCurrentUserId(null);
    try {
      localStorage.removeItem(AUTH_SESSION_KEY);
    } catch {}
  };

  const handleChangePin = () => {
    if (!currentUser) return;
    if (newPinValue.trim().length < 4) {
      showToast('Mã PIN mới phải có ít nhất 4 ký tự.', 'error');
      return;
    }
    setAppData((prev) => ({
      ...prev,
      userPins: {
        ...(prev.userPins || {}),
        [currentUser.email.toLowerCase()]: newPinValue.trim(),
      },
    }));
    setShowPinModal(false);
    setNewPinValue('');
    showToast('Đã cập nhật mã PIN đăng nhập cá nhân thành công!', 'success');
  };

  const updateTaskField = (staffId, q, taskId, field, value) => {
    setAppData((prev) => {
      const rec = prev.staffRecords[staffId];
      if (!rec) return prev;
      const tasks = rec.quarters[q].tasks.map((t) =>
        t.id === taskId ? { ...t, [field]: value } : t
      );
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [staffId]: {
            ...rec,
            quarters: {
              ...rec.quarters,
              [q]: { ...rec.quarters[q], tasks },
            },
          },
        },
      };
    });
  };

  const handleAddTask = (staffId, q) => {
    if (!canAssignTasks) return;
    const newTask = {
      id: `${staffId}_q${q}_custom_${Date.now()}`,
      axis: 'T6',
      code: 'PS1',
      name: 'Nhiệm vụ phát sinh / bổ sung theo phân công mới',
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
    setAppData((prev) => {
      const rec = prev.staffRecords[staffId];
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [staffId]: {
            ...rec,
            quarters: {
              ...rec.quarters,
              [q]: { ...rec.quarters[q], tasks: [...rec.quarters[q].tasks, newTask] },
            },
          },
        },
      };
    });
    showToast('Đã thêm 01 đầu việc mới. Lưu ý điều chỉnh tổng điểm giao quý đúng 70,00 điểm.', 'info');
  };

  const handleDeleteTask = (staffId, q, taskId) => {
    if (!canAssignTasks) return;
    setAppData((prev) => {
      const rec = prev.staffRecords[staffId];
      const tasks = rec.quarters[q].tasks.filter((t) => t.id !== taskId);
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [staffId]: {
            ...rec,
            quarters: { ...rec.quarters, [q]: { ...rec.quarters[q], tasks } },
          },
        },
      };
    });
  };

  // Bật / tắt diện GVCN & tự động chia công bằng Trục T1 (18đ + 7đ vs 25đ) cho cả 3 quý
  const handleToggleHomeroom = (staffId, isHR, hrClass = '') => {
    if (!canAssignTasks) return;
    const staff = STAFF_DATA.find((s) => s.id === staffId);
    if (!staff) return;
    setAppData((prev) => {
      const rec = prev.staffRecords[staffId];
      const nextQuarters = { ...rec.quarters };
      [1, 2, 3].forEach((q) => {
        const oldTasks = rec.quarters[q].tasks;
        const nonT1 = oldTasks.filter((t) => t.axis !== 'T1');
        const firstT1 = oldTasks.find((t) => t.axis === 'T1');
        const sl = firstT1?.selfSL ?? 90;
        const cl = firstT1?.selfCL ?? 90;
        const td = firstT1?.selfTD ?? 90;
        const classNote = rec.classesText ? ` (${rec.classesText})` : '';
        const newT1 = isHR
          ? [
              {
                id: `${staffId}_q${q}_1`,
                axis: 'T1',
                code: 'PT1',
                name: `Giảng dạy${classNote || ` môn ${staff.subject}`} theo TKB (định mức giảm 4 tiết CN)`,
                assigned: 18,
                evidenceFiles: firstT1?.evidenceFiles || [],
                hasEvidence: firstT1?.hasEvidence ?? true,
                selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '',
              },
              {
                id: `${staffId}_q${q}_2`,
                axis: 'T1',
                code: 'PT2',
                name: `Công tác giáo viên chủ nhiệm${hrClass ? ` lớp ${hrClass}` : ' lớp'} (quản lý sĩ số, rèn luyện & phối hợp CMHS)`,
                assigned: 7,
                evidenceFiles: [],
                hasEvidence: true,
                selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '',
              },
            ]
          : [
              {
                id: `${staffId}_q${q}_1`,
                axis: 'T1',
                code: 'PT1',
                name: `Giảng dạy${classNote || ` môn ${staff.subject}`} theo phân công TKB (định mức đủ 17 tiết/tuần)`,
                assigned: 25,
                evidenceFiles: firstT1?.evidenceFiles || [],
                hasEvidence: firstT1?.hasEvidence ?? true,
                selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '',
              },
            ];
        nextQuarters[q] = { ...rec.quarters[q], tasks: [...newT1, ...nonT1] };
      });
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [staffId]: {
            ...rec,
            isHomeroom: isHR,
            homeroomClass: isHR ? hrClass : '',
            quarters: nextQuarters,
          },
        },
      };
    });
    showToast(
      isHR
        ? `Đã chuyển đ/c ${staff.name} sang diện GVCN (${hrClass || 'chưa ghi lớp'}) — T1 chia 18đ + 7đ.`
        : `Đã chuyển đ/c ${staff.name} sang diện không làm GVCN — T1 giữ trọn 25đ giảng dạy.`,
      'success'
    );
  };

  const handleUpdateHomeroomClass = (staffId, hrClass) => {
    if (!canAssignTasks) return;
    setAppData((prev) => {
      const rec = prev.staffRecords[staffId];
      const nextQuarters = { ...rec.quarters };
      [1, 2, 3].forEach((q) => {
        nextQuarters[q] = {
          ...rec.quarters[q],
          tasks: rec.quarters[q].tasks.map((t) =>
            t.axis === 'T1' && t.code === 'PT2'
              ? { ...t, name: `Công tác giáo viên chủ nhiệm${hrClass ? ` lớp ${hrClass}` : ' lớp'} (quản lý sĩ số, rèn luyện & phối hợp CMHS)` }
              : t
          ),
        };
      });
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [staffId]: { ...rec, homeroomClass: hrClass, quarters: nextQuarters },
        },
      };
    });
  };

  // Xử lý tải tệp minh chứng trực tiếp (kiểm tra định dạng & dung lượng ≤ 2MB, tối đa 3 tệp/việc)
  const triggerFileUpload = (staffId, q, taskId) => {
    if (!canEditSelfFields && !canEvaluateStaff) return;
    uploadTargetRef.current = { staffId, q, taskId };
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  };

  const handleFileSelected = async (e) => {
    const file = e.target.files?.[0];
    const target = uploadTargetRef.current;
    if (!file || !target) return;

    const allowedExt = /\.(pdf|doc|docx|xls|xlsx|jpg|jpeg|png)$/i;
    if (!allowedExt.test(file.name)) {
      showToast('Chỉ chấp nhận tệp minh chứng định dạng: PDF, Word, Excel, Ảnh JPG/PNG.', 'error');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      showToast(`Tệp "${file.name}" vượt quá giới hạn tối đa 2 MB (${formatFileSize(file.size)}). Vui lòng nén nhẹ hơn.`, 'error');
      return;
    }

    const rec = appData.staffRecords[target.staffId];
    const existingTask = rec?.quarters?.[target.q]?.tasks?.find((t) => t.id === target.taskId);
    if ((existingTask?.evidenceFiles?.length || 0) >= 3) {
      showToast('Mỗi đầu việc chỉ đính kèm tối đa 03 tệp minh chứng (≤ 2 MB/tệp).', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = String(reader.result || '');
      let driveUrl = '';

      // Nếu có kết nối Cloud, thử đẩy tệp lên Google Drive
      if (cloudUrl && dataUrl.includes(',')) {
        try {
          const base64Data = dataUrl.split(',')[1];
          const res = await fetch(cloudUrl, {
            method: 'POST',
            body: JSON.stringify({
              action: 'uploadEvidence',
              fileName: `NV${target.staffId}_Q${target.q}_${file.name}`,
              mimeType: file.type || 'application/octet-stream',
              base64Data,
            }),
          });
          const json = await res.json();
          if (json && json.ok && json.url) driveUrl = json.url;
        } catch {
          // Vẫn lưu trực tiếp trên trình duyệt
        }
      }

      const fileObj = {
        id: `ev_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        name: file.name,
        size: file.size,
        type: file.type,
        uploadedAt: new Date().toLocaleDateString('vi-VN'),
        dataUrl,
        driveUrl,
        isSample: false,
      };

      setAppData((prev) => {
        const r = prev.staffRecords[target.staffId];
        const tasks = r.quarters[target.q].tasks.map((t) =>
          t.id === target.taskId
            ? { ...t, evidenceFiles: [...(t.evidenceFiles || []), fileObj], hasEvidence: true }
            : t
        );
        return {
          ...prev,
          staffRecords: {
            ...prev.staffRecords,
            [target.staffId]: {
              ...r,
              quarters: { ...r.quarters, [target.q]: { ...r.quarters[target.q], tasks } },
            },
          },
        };
      });
      showToast(
        driveUrl
          ? `Đã tải tệp "${file.name}" lên hệ thống & Google Drive thành công!`
          : `Đã đính kèm tệp minh chứng "${file.name}" (${formatFileSize(file.size)}).`,
        'success'
      );
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveEvidenceFile = (staffId, q, taskId, fileId) => {
    if (!canEditSelfFields && !canEvaluateStaff) return;
    setAppData((prev) => {
      const r = prev.staffRecords[staffId];
      const tasks = r.quarters[q].tasks.map((t) => {
        if (t.id !== taskId) return t;
        const nextFiles = (t.evidenceFiles || []).filter((f) => f.id !== fileId);
        return { ...t, evidenceFiles: nextFiles, hasEvidence: nextFiles.length > 0 };
      });
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [staffId]: { ...r, quarters: { ...r.quarters, [q]: { ...r.quarters[q], tasks } } },
        },
      };
    });
  };

  const updateCriteriaA = (staffId, itemId, side, value) => {
    setAppData((prev) => {
      const rec = prev.staffRecords[staffId];
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [staffId]: {
            ...rec,
            criteriaA: {
              ...rec.criteriaA,
              [itemId]: { ...(rec.criteriaA[itemId] || {}), [side]: value },
            },
          },
        },
      };
    });
  };

  const updateBm01Field = (staffId, field, value) => {
    setAppData((prev) => {
      const rec = prev.staffRecords[staffId];
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [staffId]: { ...rec, bm01: { ...rec.bm01, [field]: value } },
        },
      };
    });
  };

  const updateQuarterMeta = (staffId, q, field, value) => {
    setAppData((prev) => {
      const rec = prev.staffRecords[staffId];
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [staffId]: {
            ...rec,
            quarters: { ...rec.quarters, [q]: { ...rec.quarters[q], [field]: value } },
          },
        },
      };
    });
  };

  const updateMeetingField = (deptId, field, value) => {
    setAppData((prev) => ({
      ...prev,
      meetings: {
        ...prev.meetings,
        [deptId]: { ...prev.meetings[deptId], [field]: value },
      },
    }));
  };

  const updateMeetingMember = (deptId, staffId, field, value) => {
    setAppData((prev) => {
      const mt = prev.meetings[deptId];
      return {
        ...prev,
        meetings: {
          ...prev.meetings,
          [deptId]: {
            ...mt,
            memberNotes: {
              ...mt.memberNotes,
              [staffId]: { ...(mt.memberNotes[staffId] || {}), [field]: value },
            },
          },
        },
      };
    });
  };

  const updateDeptEv = (deptId, updater) => {
    setAppData((prev) => ({
      ...prev,
      deptEvaluations: {
        ...prev.deptEvaluations,
        [deptId]: updater(prev.deptEvaluations[deptId]),
      },
    }));
  };

  // ==========================================================================
  // NHẬP TÁCH BIỆT 1: BẢNG PHÂN CÔNG GIẢNG DẠY (VNEDU) & 2: DANH SÁCH GVCN
  // ==========================================================================

  const parsedPccmPreview = useMemo(() => {
    if (!pccmRawText.trim()) return [];
    const lines = pccmRawText.split(/\r?\n/).filter((l) => l.trim());
    const results = [];
    lines.forEach((line) => {
      const cols = line.split('\t').map((c) => c.trim());
      if (cols.length < 2) return;
      // Hỗ trợ 5 cột vnEdu: STT | Họ tên | Tên đăng nhập | HK1 | HK2
      const isFiveCol = cols.length >= 4 && /^\d+$/.test(cols[0]);
      const nameRaw = isFiveCol ? cols[1] : cols[0];
      const assignText = isFiveCol
        ? pccmSemester === 'hk2'
          ? cols[4] || cols[3] || ''
          : cols[3] || ''
        : cols[cols.length - 1] || '';

      if (!nameRaw || /họ\s*(và)?\s*tên/i.test(nameRaw)) return;
      const normName = normalizeVietnamese(nameRaw);
      const candidates = STAFF_DATA.filter((s) => normalizeVietnamese(s.name) === normName);

      let matched = null;
      if (candidates.length === 1) {
        matched = candidates[0];
      } else if (candidates.length > 1) {
        const normAssign = normalizeVietnamese(assignText);
        matched =
          candidates.find((c) => normAssign.includes(normalizeVietnamese(c.subject).slice(0, 4))) ||
          candidates[0];
      }
      results.push({ nameRaw, assignText, matched });
    });
    return results;
  }, [pccmRawText, pccmSemester]);

  const handleApplyPccmImport = () => {
    const valid = parsedPccmPreview.filter((x) => x.matched && x.assignText);
    if (valid.length === 0) {
      showToast('Không tìm thấy dòng phân công hợp lệ để cập nhật.', 'error');
      return;
    }
    const targetQs = pccmSemester === 'hk2' ? [3] : [1, 2];
    setAppData((prev) => {
      const nextStaff = { ...prev.staffRecords };
      valid.forEach(({ matched, assignText }) => {
        const rec = nextStaff[matched.id];
        if (!rec) return;
        const nextQ = { ...rec.quarters };
        targetQs.forEach((q) => {
          nextQ[q] = {
            ...rec.quarters[q],
            tasks: rec.quarters[q].tasks.map((t) =>
              t.axis === 'T1' && (t.code === 'PT1' || t.code === 'QL2')
                ? {
                    ...t,
                    name: `Giảng dạy (${assignText}) theo TKB${rec.isHomeroom ? ' (giảm 4t CN)' : ''}`,
                  }
                : t
            ),
          };
        });
        nextStaff[matched.id] = { ...rec, classesText: assignText, quarters: nextQ };
      });
      return { ...prev, staffRecords: nextStaff };
    });
    setShowPccmModal(false);
    setPccmRawText('');
    showToast(`Đã cập nhật phân công giảng dạy (${pccmSemester.toUpperCase()}) cho ${valid.length} giáo viên!`, 'success');
  };

  const parsedHomeroomPreview = useMemo(() => {
    if (!homeroomRawText.trim()) return [];
    const lines = homeroomRawText.split(/\r?\n/).filter((l) => l.trim());
    const out = [];
    lines.forEach((line) => {
      const cols = line.split(/\t|,|;/).map((c) => c.trim()).filter(Boolean);
      if (cols.length < 2) return;
      let cls = '';
      let name = '';
      const classIdx = cols.findIndex((c) => /^(10|11|12)[a-zA-Z]\d{1,2}$/.test(c));
      if (classIdx >= 0) {
        cls = cols[classIdx].toUpperCase();
        name = cols.find((_, idx) => idx !== classIdx && !/^\d+$/.test(cols[idx])) || '';
      } else {
        cls = cols[0];
        name = cols[1];
      }
      if (!name || /họ\s*(và)?\s*tên/i.test(name)) return;
      const matched = STAFF_DATA.find((s) => normalizeVietnamese(s.name) === normalizeVietnamese(name));
      out.push({ cls, name, matched });
    });
    return out;
  }, [homeroomRawText]);

  const handleBulkImportHomeroom = () => {
    const valid = parsedHomeroomPreview.filter((x) => x.matched);
    if (valid.length === 0) {
      showToast('Không khớp được giáo viên chủ nhiệm nào. Vui lòng kiểm tra cột Lớp & Họ tên.', 'error');
      return;
    }
    const hrMap = new Map();
    valid.forEach((v) => hrMap.set(v.matched.id, v.cls));

    setAppData((prev) => {
      const nextStaff = { ...prev.staffRecords };
      STAFF_DATA.filter((s) => s.group === 2).forEach((s) => {
        const rec = nextStaff[s.id];
        if (!rec || rec.t1Split) return;
        const isHR = hrMap.has(s.id);
        const cls = hrMap.get(s.id) || '';
        const nextQ = { ...rec.quarters };
        [1, 2, 3].forEach((q) => {
          const oldTasks = rec.quarters[q].tasks;
          const nonT1 = oldTasks.filter((t) => t.axis !== 'T1');
          const firstT1 = oldTasks.find((t) => t.axis === 'T1');
          const sl = firstT1?.selfSL ?? 90;
          const cl = firstT1?.selfCL ?? 90;
          const td = firstT1?.selfTD ?? 90;
          const classNote = rec.classesText ? ` (${rec.classesText})` : '';
          const newT1 = isHR
            ? [
                {
                  id: `${s.id}_q${q}_1`,
                  axis: 'T1',
                  code: 'PT1',
                  name: `Giảng dạy${classNote || ` môn ${s.subject}`} theo TKB (định mức giảm 4 tiết CN)`,
                  assigned: 18,
                  evidenceFiles: firstT1?.evidenceFiles || [],
                  hasEvidence: firstT1?.hasEvidence ?? true,
                  selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '',
                },
                {
                  id: `${s.id}_q${q}_2`,
                  axis: 'T1',
                  code: 'PT2',
                  name: `Công tác giáo viên chủ nhiệm lớp ${cls} (quản lý sĩ số, rèn luyện & phối hợp CMHS)`,
                  assigned: 7,
                  evidenceFiles: [],
                  hasEvidence: true,
                  selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '',
                },
              ]
            : [
                {
                  id: `${s.id}_q${q}_1`,
                  axis: 'T1',
                  code: 'PT1',
                  name: `Giảng dạy${classNote || ` môn ${s.subject}`} theo phân công TKB (định mức đủ 17 tiết/tuần)`,
                  assigned: 25,
                  evidenceFiles: firstT1?.evidenceFiles || [],
                  hasEvidence: firstT1?.hasEvidence ?? true,
                  selfSL: sl, selfCL: cl, selfTD: td, evalSL: sl, evalCL: cl, evalTD: td, note: '',
                },
              ];
          nextQ[q] = { ...rec.quarters[q], tasks: [...newT1, ...nonT1] };
        });
        nextStaff[s.id] = { ...rec, isHomeroom: isHR, homeroomClass: cls, quarters: nextQ };
      });
      return { ...prev, staffRecords: nextStaff };
    });

    setShowHomeroomModal(false);
    setHomeroomRawText('');
    showToast(`Đã cập nhật danh sách ${valid.length} GVCN và tự động cân bằng điểm Trục T1 toàn trường!`, 'success');
  };

  // ==========================================================================
  // ĐỒNG BỘ GOOGLE SHEETS CLOUD & KHÔI PHỤC GỐC
  // ==========================================================================

  const handleSaveCloudUrl = (url) => {
    const clean = url.trim() || DEFAULT_CLOUD_API_URL;
    setCloudUrl(clean);
    try {
      localStorage.setItem(CLOUD_URL_KEY, clean);
    } catch {}
    showToast('Đã lưu đường dẫn kết nối Google Sheets!', 'success');
  };

  const handleDiagnoseCloud = async () => {
    if (!cloudUrl) return;
    setCloudStatus('syncing');
    try {
      const res = await fetch(`${cloudUrl}?action=ping`);
      const json = await res.json();
      if (json && json.ok) {
        setCloudStatus('ok');
        showToast(json.message || 'Kết nối Google Sheets hoạt động bình thường!', 'success');
      } else {
        setCloudStatus('error');
        showToast('Web App phản hồi chưa hợp lệ. Kiểm tra lại quyền triển khai Anyone.', 'error');
      }
    } catch {
      setCloudStatus('error');
      showToast('Không thể kết nối tới Google Apps Script. Kiểm tra lại mạng hoặc URL.', 'error');
    }
  };

  const pushAllToCloud = async () => {
    if (!cloudUrl) return;
    setCloudStatus('syncing');
    try {
      // Lược bỏ base64 lớn trước khi gửi JSON vào ô Google Sheets (tránh giới hạn 50k ký tự/cell)
      const payload = JSON.parse(JSON.stringify(appData));
      Object.values(payload.staffRecords || {}).forEach((rec) => {
        [1, 2, 3].forEach((q) => {
          (rec.quarters?.[q]?.tasks || []).forEach((task) => {
            (task.evidenceFiles || []).forEach((f) => {
              if (f.dataUrl) delete f.dataUrl;
            });
          });
        });
      });

      const res = await fetch(cloudUrl, {
        method: 'POST',
        body: JSON.stringify({ action: 'save', data: payload }),
      });
      const json = await res.json();
      if (json && json.ok) {
        setCloudStatus('ok');
        setCloudLastSync(new Date().toLocaleString('vi-VN'));
        showToast('Đã đẩy toàn bộ 84 hồ sơ (gồm đủ 08 vị trí Tổ Văn phòng) & 07 Tổ lên Google Sheets!', 'success');
      } else {
        setCloudStatus('error');
        showToast(`Lỗi lưu Cloud: ${json?.error || 'Không xác định'}`, 'error');
      }
    } catch {
      setCloudStatus('error');
      showToast('Gửi dữ liệu lên Cloud thất bại. Kiểm tra lại kết nối mạng.', 'error');
    }
  };

  const pullFromCloud = async () => {
    if (!cloudUrl) return;
    setCloudStatus('syncing');
    try {
      const res = await fetch(`${cloudUrl}?action=load`);
      const json = await res.json();
      if (json && json.ok && json.data && json.data.staffRecords) {
        setAppData(json.data);
        setCloudStatus('ok');
        setCloudLastSync(json.updatedAt ? new Date(json.updatedAt).toLocaleString('vi-VN') : new Date().toLocaleString('vi-VN'));
        showToast('Đã tải dữ liệu mới nhất từ Google Sheets về máy!', 'success');
      } else {
        setCloudStatus('idle');
        showToast('Google Sheets chưa có dữ liệu hoặc khác phiên bản. Hãy bấm "Đẩy 84 hồ sơ lên Cloud".', 'info');
      }
    } catch {
      setCloudStatus('error');
      showToast('Không tải được dữ liệu từ Cloud.', 'error');
    }
  };

  const handleResetAllData = () => {
    const fresh = buildInitialState();
    setAppData(fresh);
    try {
      localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(fresh));
    } catch {}
    setConfirmResetModal(false);
    showToast('Đã khôi phục toàn bộ 84 hồ sơ gốc (đủ 08 vị trí Tổ Văn phòng & 115 mã SP-CV mới)!', 'success');
  };

  // ==========================================================================
  // BỘ XUẤT WORD (.DOC) & EXCEL (.CSV) CHO BẢNG DANH MỤC & 13 BIỂU MẪU
  // ==========================================================================

  const handleExportCatalogWord = () => {
    const officeSections = [
      { title: '1. Kế toán – VCHT12/GD-THPT (Bậc 3) — Đ/c Lê Thị Thịnh', list: OFFICE_STAFF_CATALOG.KE_TOAN },
      { title: '2. Thiết bị, thí nghiệm – VCHT04/GD-THPT (Bậc 3) — Đ/c Bùi Thu Hà', list: OFFICE_STAFF_CATALOG.THIET_BI },
      { title: '3. Y tế trường học – VCHT06/GD-THPT (Bậc 2) — Đ/c Vũ Thị Phượng', list: OFFICE_STAFF_CATALOG.Y_TE },
      { title: '4. Văn thư kiêm Thủ quỹ, Giáo vụ – VCHT14/GD-THPT (Bậc 3) — Đ/c Nguyễn Thị Mai', list: OFFICE_STAFF_CATALOG.VAN_THU },
      { title: '5 & 6. Bảo vệ – HĐ (NĐ 111/2022) — Đ/c Trần Văn Năm & Đ/c Lê Anh Vũ', list: OFFICE_STAFF_CATALOG.BAO_VE },
      { title: '7. Phục vụ (Tạp vụ) – HĐ (NĐ 111/2022) — Đ/c Đặng Tất Thắng', list: OFFICE_STAFF_CATALOG.PHUC_VU },
      { title: '8. Thư viện viên – VCHT07/GD-THPT (Bậc 3) — Đ/c Vũ Thị Minh Nguyệt', list: OFFICE_STAFF_CATALOG.THU_VIEN },
    ];

    const renderOfficeTable = (sec) => `
      <div class="h2">${sec.title}</div>
      <table class="grid">
        <thead>
          <tr>
            <th style="width:6%;">TT</th>
            <th style="width:10%;">Mã SP</th>
            <th style="width:8%;">Trục</th>
            <th style="width:52%;">Nhiệm vụ, sản phẩm đầu ra</th>
            <th style="width:10%;">Điểm giao</th>
            <th style="width:14%;">Minh chứng</th>
          </tr>
        </thead>
        <tbody>
          ${sec.list
            .map(
              (item, idx) => `
            <tr>
              <td class="center">${idx + 1}</td>
              <td class="center bold">${item.code}</td>
              <td class="center">${item.axis}</td>
              <td>${item.name}</td>
              <td class="center bold">${item.assigned.toFixed(2).replace('.', ',')}</td>
              <td class="small">${item.mc}</td>
            </tr>`
            )
            .join('')}
          <tr>
            <td colspan="4" class="right bold">TỔNG ĐIỂM SÁU TRỤC (T1: 25 | T2: 10 | T3: 10 | T4: 10 | T5: 8 | T6: 7)</td>
            <td class="center bold">70,00</td>
            <td></td>
          </tr>
        </tbody>
      </table>
    `;

    const bodyHtml = `
      ${wordHeaderHtml()}
      <div class="title">DANH MỤC SẢN PHẨM, CÔNG VIỆC THEO VỊ TRÍ VIỆC LÀM VÀ KHUNG ĐIỂM ĐỊNH ĐÁNH GIÁ</div>
      <div class="subtitle">Năm học 2026 - 2027 (Ban hành kèm theo Quy chế ngày 26/11/2026 & Quyết định số 5464/QĐ-SGDĐT)</div>

      <div class="h2">PHẦN I. CẤU TRÚC THANG ĐIỂM 100 VÀ NGUYÊN TẮC CÔNG BẰNG</div>
      <p>• <b>Thang điểm 100:</b> Tiêu chí chung Phần A (30,00 điểm, chấm cuối năm) + Tiêu chí kết quả thực hiện nhiệm vụ Phần B (70,00 điểm/quý trên 06 trục T1–T6).</p>
      <p>• <b>Công thức tính KPI (Điều 18):</b> KPI (%) = SL × 20% + CL × 65% + TĐ × 15%; Điểm đạt = Điểm giao × KPI ÷ 100. Không có sản phẩm/minh chứng: KPI = 0.</p>
      <p>• <b>Cân bằng công bằng giữa GVCN và GV không làm GVCN (Trục T1 – 25,00đ):</b> GV làm GVCN được giảm 4 tiết/tuần nên T1 chia <b>18,00đ giảng dạy + 7,00đ chủ nhiệm lớp</b>; GV không làm GVCN dạy đủ 17 tiết/tuần được giao trọn <b>25,00đ giảng dạy</b> (riêng Bí thư Đoàn, Phó Bí thư Đoàn, Giáo vụ chia theo tỷ trọng tiết kiêm nhiệm thực tế).</p>

      <div class="h2">PHẦN II. KHUNG 06 TRỤC CÔNG VIỆC ĐỐI VỚI VIÊN CHỨC QUẢN LÝ & GIÁO VIÊN THPT</div>
      <table class="grid">
        <thead>
          <tr>
            <th style="width:10%;">Trục</th>
            <th style="width:26%;">Tên trục công việc</th>
            <th style="width:12%;">Điểm tối đa</th>
            <th style="width:26%;">Giáo viên CÓ làm GVCN</th>
            <th style="width:26%;">Giáo viên KHÔNG làm GVCN</th>
          </tr>
        </thead>
        <tbody>
          <tr><td class="center bold">T1</td><td>Nhiệm vụ chính theo VTVL</td><td class="center bold">25,00</td><td>PT1 Giảng dạy (18,00đ) + PT2 Chủ nhiệm lớp (7,00đ)</td><td>PT1 Giảng dạy đủ 17 tiết/tuần (25,00đ) hoặc chia kiêm nhiệm lớn</td></tr>
          <tr><td class="center bold">T2</td><td>Kế hoạch, hồ sơ, kiểm tra, đánh giá</td><td class="center bold">10,00</td><td>CL1 Ra đề, chấm bài, sổ điểm điện tử (10,00đ)</td><td>CL1 Ra đề, chấm bài, sổ điểm điện tử (10,00đ)</td></tr>
          <tr><td class="center bold">T3</td><td>Tổ chức hoạt động, hỗ trợ, bảo đảm CL</td><td class="center bold">10,00</td><td>CL2 Ôn thi 12 / Phụ đạo / Bồi dưỡng HSG, kiêm nhiệm (10,00đ)</td><td>CL2 Ôn thi 12 / Phụ đạo / Bồi dưỡng HSG, kiêm nhiệm (10,00đ)</td></tr>
          <tr><td class="center bold">T4</td><td>Phát triển chuyên môn, nguồn lực</td><td class="center bold">10,00</td><td>TX1 Sinh hoạt CM, BDTX, thiết bị (10,00đ)</td><td>TX1 Sinh hoạt CM, BDTX, thiết bị (10,00đ)</td></tr>
          <tr><td class="center bold">T5</td><td>Nghiên cứu, đổi mới, chuyển đổi số</td><td class="center bold">8,00</td><td>SC1 Nghiên cứu bài học, học liệu số, sáng kiến (8,00đ)</td><td>SC1 Nghiên cứu bài học, học liệu số, sáng kiến (8,00đ)</td></tr>
          <tr><td class="center bold">T6</td><td>Kiểm tra, báo cáo, công tác chung</td><td class="center bold">7,00</td><td>TX2 Báo cáo, coi thi, nhiệm vụ chung (7,00đ)</td><td>TX2 Báo cáo, coi thi, nhiệm vụ chung (7,00đ)</td></tr>
          <tr><td colspan="2" class="right bold">CỘNG ĐIỂM GIAO MỖI QUÝ</td><td class="center bold">70,00</td><td class="center bold">70,00 điểm</td><td class="center bold">70,00 điểm</td></tr>
        </tbody>
      </table>

      <div class="h2">PHẦN III. DANH MỤC SẢN PHẨM, CÔNG VIỆC CHI TIẾT CỦA 08 VỊ TRÍ TỔ VĂN PHÒNG (115 MÃ SP-CV)</div>
      ${officeSections.map(renderOfficeTable).join('')}

      <table class="no-border" style="margin-top:24px;">
        <tr>
          <td style="width:50%;"></td>
          <td class="center" style="width:50%;">
            <div class="italic">Nam Trực, ngày ...... tháng ...... năm 2026</div>
            <div class="bold">HIỆU TRƯỞNG</div>
            <div style="height:60px;"></div>
            <div class="bold">Đào Văn Duẩn</div>
          </td>
        </tr>
      </table>
    `;

    exportWordDoc('Danh_muc_Cong_viec_Vi_tri_viec_lam_THPT_Nam_Truc_2026_2027.doc', 'Danh mục Công việc THPT Nam Trực', bodyHtml, false);
    showToast('Đã tải tệp Word Bảng Danh mục Công việc (đủ 08 vị trí Tổ Văn phòng)!', 'success');
  };

  const buildFormHtml = (formCode) => {
    const dept = DEPARTMENTS.find((d) => d.id === selectedDeptId) || DEPARTMENTS[0];
    const staff = activeStaff || STAFF_DATA[0];
    const rec = appData.staffRecords[staff.id];
    const ann = computedAnnual.byId[staff.id];
    const qData = rec?.quarters?.[selectedQuarter];

    if (formCode === 'BM02' || formCode === 'BM03') {
      const isBM03 = formCode === 'BM03';
      const tasks = qData?.tasks || [];
      let totalAssigned = 0;
      let totalSelf = 0;
      let totalEval = 0;
      const rowsHtml = tasks
        .map((t, idx) => {
          const hasEv = (t.evidenceFiles && t.evidenceFiles.length > 0) || t.hasEvidence;
          const sKpi = calcTaskKPI(t.selfSL, t.selfCL, t.selfTD, hasEv);
          const eKpi = calcTaskKPI(t.evalSL, t.evalCL, t.evalTD, hasEv);
          const sPt = calcTaskPoint(t.assigned, sKpi);
          const ePt = calcTaskPoint(t.assigned, eKpi);
          totalAssigned += Number(t.assigned || 0);
          totalSelf += sPt;
          totalEval += ePt;
          const evNames = (t.evidenceFiles || []).map((f) => f.name).join(', ') || 'Hồ sơ minh chứng kèm theo';
          if (!isBM03) {
            return `<tr>
              <td class="center">${idx + 1}</td>
              <td class="center bold">${t.axis}</td>
              <td class="center">${t.code}</td>
              <td>${t.name}</td>
              <td class="small">${evNames}</td>
              <td class="center bold">${Number(t.assigned).toFixed(2)}</td>
            </tr>`;
          }
          return `<tr>
            <td class="center">${idx + 1}</td>
            <td class="center bold">${t.axis}</td>
            <td class="center">${t.code}</td>
            <td>${t.name}</td>
            <td class="center">${Number(t.assigned).toFixed(2)}</td>
            <td class="small">${evNames}</td>
            <td class="center">${t.selfSL}/${t.selfCL}/${t.selfTD}</td>
            <td class="center bold">${sPt.toFixed(2)}</td>
            <td class="center">${t.evalSL}/${t.evalCL}/${t.evalTD}</td>
            <td class="center">${eKpi.toFixed(1)}%</td>
            <td class="center bold">${ePt.toFixed(2)}</td>
          </tr>`;
        })
        .join('');

      return `
        ${wordHeaderHtml()}
        <div class="title">${isBM03 ? 'BẢNG THEO DÕI VÀ TÍNH ĐIỂM QUÝ CỦA VIÊN CHỨC (BIỂU MẪU 03)' : 'PHIẾU GIAO NHIỆM VỤ QUÝ CHO VIÊN CHỨC (BIỂU MẪU 02)'}</div>
        <div class="subtitle">Quý ${selectedQuarter} - Năm học 2026 - 2027</div>
        <p><b>Họ và tên:</b> ${staff.name} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Vị trí việc làm:</b> ${staff.role} (${staff.vtvlCode} - ${rec?.rankLevel}) &nbsp;&nbsp;|&nbsp;&nbsp; <b>Tổ:</b> ${DEPARTMENTS.find((d) => d.id === staff.dept)?.name || ''}</p>
        ${rec?.classesText ? `<p><b>Phân công nhiệm vụ:</b> ${rec.classesText}${rec.isHomeroom ? ` — GVCN lớp ${rec.homeroomClass}` : ''}</p>` : ''}
        <table class="grid">
          <thead>
            ${
              isBM03
                ? `<tr><th>TT</th><th>Trục</th><th>Mã</th><th>Sản phẩm, công việc</th><th>Giao</th><th>Minh chứng</th><th>Tự chấm (SL/CL/TĐ)</th><th>Điểm tự chấm</th><th>Đánh giá (SL/CL/TĐ)</th><th>KPI (%)</th><th>Điểm đạt</th></tr>`
                : `<tr><th>TT</th><th>Trục</th><th>Mã SP</th><th>Tên sản phẩm, công việc</th><th>Minh chứng yêu cầu</th><th>Điểm giao</th></tr>`
            }
          </thead>
          <tbody>
            ${rowsHtml}
            <tr>
              <td colspan="${isBM03 ? 4 : 5}" class="right bold">TỔNG CỘNG QUÝ ${selectedQuarter}</td>
              <td class="center bold">${round2(totalAssigned).toFixed(2)}</td>
              ${isBM03 ? `<td></td><td></td><td class="center bold">${round2(totalSelf).toFixed(2)}</td><td></td><td></td><td class="center bold">${round2(totalEval).toFixed(2)}</td>` : ''}
            </tr>
          </tbody>
        </table>
        ${isBM03 ? `<p><b>Mức đánh giá Quý ${selectedQuarter}:</b> ${getRankLabel(getQuarterRank(round2(totalEval), qData?.disciplined))} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Nhận xét:</b> ${qData?.comment || ''}</p>` : ''}
        <table class="no-border" style="margin-top:20px;">
          <tr>
            <td class="center" style="width:33%;"><div class="bold">VIÊN CHỨC</div><div style="height:55px;"></div><div class="bold">${staff.name}</div></td>
            <td class="center" style="width:33%;"><div class="bold">NGƯỜI ĐÁNH GIÁ</div><div style="height:55px;"></div><div class="italic">(Ký, ghi rõ họ tên)</div></td>
            <td class="center" style="width:34%;"><div class="bold">HIỆU TRƯỞNG (PHÊ DUYỆT)</div><div style="height:55px;"></div><div class="bold">Đào Văn Duẩn</div></td>
          </tr>
        </table>
      `;
    }

    if (formCode === 'BM01') {
      return `
        ${wordHeaderHtml()}
        <div class="title">PHIẾU XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC (BIỂU MẪU 01)</div>
        <div class="subtitle">Năm học 2026 - 2027 (Từ 01/9/2026 đến 31/5/2027)</div>
        <p><b>Họ và tên:</b> ${staff.name}<br/>
        <b>Chức vụ, vị trí việc làm:</b> ${staff.role} (${staff.vtvlCode} - ${rec?.rankLevel})<br/>
        <b>Đơn vị công tác:</b> ${DEPARTMENTS.find((d) => d.id === staff.dept)?.name || ''} - Trường THPT Nam Trực</p>
        <div class="h2">I. TỔNG HỢP KẾT QUẢ THEO DÕI, ĐÁNH GIÁ</div>
        <table class="grid">
          <thead>
            <tr><th>TT</th><th>Nội dung</th><th>Tối đa</th><th>Viên chức tự chấm</th><th>Người đánh giá</th></tr>
          </thead>
          <tbody>
            <tr><td class="center bold">1</td><td class="bold">Kết quả theo tiêu chí chung (Biểu mẫu 07)</td><td class="center bold">30,00</td><td class="center bold">${ann?.selfA.toFixed(2)}</td><td class="center bold">${ann?.evalA.toFixed(2)}</td></tr>
            <tr><td></td><td>Nhóm 1. Phẩm chất chính trị, đạo đức, kỷ luật</td><td class="center">10,00</td><td class="center">${ann?.aGroups.g1Self.toFixed(2)}</td><td class="center">${ann?.aGroups.g1Eval.toFixed(2)}</td></tr>
            <tr><td></td><td>Nhóm 2. Năng lực chuyên môn, trách nhiệm, phục vụ</td><td class="center">10,00</td><td class="center">${ann?.aGroups.g2Self.toFixed(2)}</td><td class="center">${ann?.aGroups.g2Eval.toFixed(2)}</td></tr>
            <tr><td></td><td>Nhóm 3. Đổi mới, sáng tạo, dám chịu trách nhiệm</td><td class="center">10,00</td><td class="center">${ann?.aGroups.g3Self.toFixed(2)}</td><td class="center">${ann?.aGroups.g3Eval.toFixed(2)}</td></tr>
            <tr><td class="center bold">2</td><td class="bold">Kết quả thực hiện nhiệm vụ (B năm)</td><td class="center bold">70,00</td><td class="center">—</td><td class="center bold">${ann?.scoreBYear.toFixed(2)}</td></tr>
            <tr><td></td><td>Điểm B Quý I / Quý II / Quý III</td><td class="center">70,00</td><td colspan="2" class="center">Q1: ${ann?.qStats[1].evalB.toFixed(2)} | Q2: ${ann?.qStats[2].evalB.toFixed(2)} | Q3: ${ann?.qStats[3].evalB.toFixed(2)}</td></tr>
            <tr><td class="center bold">3</td><td class="bold">TỔNG ĐIỂM ĐÁNH GIÁ CỦA NĂM (1 + 2)</td><td class="center bold">100,00</td><td class="center">—</td><td class="center bold">${ann?.totalYear.toFixed(2)}</td></tr>
          </tbody>
        </table>
        <p><b>4. Ưu điểm:</b> ${rec?.bm01.selfStrengths || ''}</p>
        <p><b>5. Hạn chế:</b> ${rec?.bm01.selfWeaknesses || ''}</p>
        <p><b>II. VIÊN CHỨC TỰ XẾP LOẠI:</b> ${getRankLabel(rec?.bm01.selfRank)}</p>
        <p><b>III. KẾT QUẢ XẾP LOẠI CỦA CẤP CÓ THẨM QUYỀN:</b> <b>${getRankLabel(ann?.finalRank)}</b></p>
        <p><b>IV. Ý KIẾN NHẬN XÉT CỦA CẤP CÓ THẨM QUYỀN:</b> ${rec?.bm01.leaderComment || ''}</p>
        <table class="no-border" style="margin-top:20px;">
          <tr>
            <td class="center" style="width:50%;"><div class="bold">VIÊN CHỨC TỰ XẾP LOẠI</div><div style="height:55px;"></div><div class="bold">${staff.name}</div></td>
            <td class="center" style="width:50%;"><div class="bold">HIỆU TRƯỞNG</div><div style="height:55px;"></div><div class="bold">Đào Văn Duẩn</div></td>
          </tr>
        </table>
      `;
    }

    if (formCode === 'BM07') {
      return `
        ${wordHeaderHtml()}
        <div class="title">BẢNG CHẤM CHI TIẾT TIÊU CHÍ CHUNG CỦA VIÊN CHỨC (BIỂU MẪU 07)</div>
        <div class="subtitle">Năm học 2026 - 2027</div>
        <p><b>Họ và tên:</b> ${staff.name} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Vị trí việc làm:</b> ${staff.role} (${staff.vtvlCode})</p>
        <table class="grid">
          <thead>
            <tr><th>Mã</th><th>Nội dung tiêu chí chung</th><th>Tối đa</th><th>Tự chấm</th><th>Người đánh giá</th></tr>
          </thead>
          <tbody>
            ${CRITERIA_A_ITEMS.map((item) => {
              const entry = rec?.criteriaA?.[item.id] || {};
              const sVal = item.isInnovation ? `${Number(entry.self || 0).toFixed(2)}đ` : CRITERIA_A_LEVELS.find((l) => l.key === entry.self)?.label || 'Tốt';
              const eVal = item.isInnovation ? `${Number(entry.eval || 0).toFixed(2)}đ` : CRITERIA_A_LEVELS.find((l) => l.key === entry.eval)?.label || 'Tốt';
              return `<tr><td class="center bold">${item.group}.${item.code}</td><td>${item.text}</td><td class="center">${item.max}</td><td class="center">${sVal}</td><td class="center">${eVal}</td></tr>`;
            }).join('')}
            <tr><td colspan="2" class="right bold">CỘNG TIÊU CHÍ CHUNG (A)</td><td class="center bold">30,00</td><td class="center bold">${ann?.selfA.toFixed(2)}</td><td class="center bold">${ann?.evalA.toFixed(2)}</td></tr>
          </tbody>
        </table>
      `;
    }

    if (formCode === 'BM04') {
      const members = STAFF_DATA.filter((s) => s.dept === dept.id);
      return `
        ${wordHeaderHtml()}
        <div class="title">BẢNG THEO DÕI ĐIỂM CÁC KỲ VÀ TỔNG HỢP ĐIỂM NĂM (BIỂU MẪU 04)</div>
        <div class="subtitle">${dept.name} - Năm học 2026 - 2027</div>
        <table class="grid">
          <thead>
            <tr><th>TT</th><th>Họ và tên</th><th>Vị trí việc làm</th><th>Nhóm</th><th>B Q1</th><th>B Q2</th><th>B 6T</th><th>B Q3</th><th>B năm</th><th>A/30</th><th>Điểm năm</th><th>Xếp loại</th></tr>
          </thead>
          <tbody>
            ${members
              .map((m, i) => {
                const a = computedAnnual.byId[m.id];
                return `<tr>
                  <td class="center">${i + 1}</td>
                  <td>${m.name}</td>
                  <td class="small">${m.role} (${m.vtvlCode})</td>
                  <td class="center">${m.group === 4 ? 'HĐ' : m.group === 0 ? 'HT' : m.group}</td>
                  <td class="center">${a.qStats[1].evalB.toFixed(2)}</td>
                  <td class="center">${a.qStats[2].evalB.toFixed(2)}</td>
                  <td class="center">${a.b6Month.toFixed(2)}</td>
                  <td class="center">${a.qStats[3].evalB.toFixed(2)}</td>
                  <td class="center bold">${a.scoreBYear.toFixed(2)}</td>
                  <td class="center">${a.evalA.toFixed(2)}</td>
                  <td class="center bold">${a.totalYear.toFixed(2)}</td>
                  <td class="center bold">${getRankShort(a.finalRank)}</td>
                </tr>`;
              })
              .join('')}
          </tbody>
        </table>
      `;
    }

    if (formCode === 'BM05') {
      const mt = appData.meetings[dept.id];
      const members = STAFF_DATA.filter((s) => s.dept === dept.id);
      return `
        ${wordHeaderHtml()}
        <div class="title">BIÊN BẢN HỌP NHẬN XÉT, ĐÁNH GIÁ VIÊN CHỨC (BIỂU MẪU 05)</div>
        <div class="subtitle">Năm học 2026 - 2027</div>
        <p><b>Thời gian:</b> ${mt.time}, ngày ${mt.date} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Địa điểm:</b> ${mt.location}<br/>
        <b>Đơn vị họp:</b> ${dept.name} - Trường THPT Nam Trực<br/>
        <b>Chủ trì:</b> ${mt.chair} (${mt.chairRole}) &nbsp;&nbsp;|&nbsp;&nbsp; <b>Thư ký:</b> ${mt.secretary}<br/>
        <b>Thành phần:</b> Tổng số ${mt.totalMembers}; Có mặt: ${mt.presentMembers}; Vắng: ${mt.absentReason}; Mời dự: ${mt.guests}</p>
        <table class="grid">
          <thead>
            <tr><th>TT</th><th>Họ và tên</th><th>Điểm năm</th><th>Tự XL</th><th>Ý kiến nhận xét chủ yếu</th><th>Mức đề xuất</th><th>Biểu quyết</th></tr>
          </thead>
          <tbody>
            ${members
              .map((m, idx) => {
                const a = computedAnnual.byId[m.id];
                const note = mt.memberNotes[m.id] || {};
                return `<tr>
                  <td class="center">${idx + 1}</td>
                  <td>${m.name}</td>
                  <td class="center bold">${a.totalYear.toFixed(2)}</td>
                  <td class="center">${getRankShort(appData.staffRecords[m.id]?.bm01.selfRank)}</td>
                  <td>${note.comment || ''}</td>
                  <td class="center bold">${getRankShort(note.proposedRank || a.finalRank)}</td>
                  <td class="center">${note.votes || `${mt.presentMembers}/${mt.presentMembers}`}</td>
                </tr>`;
              })
              .join('')}
          </tbody>
        </table>
        <p><b>Ý kiến khác:</b> ${mt.otherOpinions}</p>
        <table class="no-border" style="margin-top:20px;">
          <tr>
            <td class="center" style="width:50%;"><div class="bold">THƯ KÝ</div><div style="height:55px;"></div><div class="bold">${mt.secretary}</div></td>
            <td class="center" style="width:50%;"><div class="bold">CHỦ TRÌ</div><div style="height:55px;"></div><div class="bold">${mt.chair}</div></td>
          </tr>
        </table>
      `;
    }

    if (formCode === 'BM06') {
      return `
        ${wordHeaderHtml()}
        <div class="title">BẢNG TỔNG HỢP KẾT QUẢ XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC (BIỂU MẪU 06)</div>
        <div class="subtitle">Trường THPT Nam Trực - Năm học 2026 - 2027 (Tỷ lệ trần HTXS: ${appData.schoolExcellent ? '25%' : '20%'})</div>
        <table class="grid">
          <thead>
            <tr><th>TT</th><th>Họ và tên</th><th>Chức vụ / VTVL</th><th>Tổ</th><th>Nhóm</th><th>A/30</th><th>B năm</th><th>Tổng</th><th>Đủ ĐK 227</th><th>Hiệu trưởng QĐ</th></tr>
          </thead>
          <tbody>
            ${computedAnnual.list
              .map(
                (item, idx) => `<tr>
                <td class="center">${idx + 1}</td>
                <td>${item.staff.name}</td>
                <td class="small">${item.staff.role}</td>
                <td class="small">${DEPARTMENTS.find((d) => d.id === item.staff.dept)?.shortName || ''}</td>
                <td class="center">${item.staff.group === 4 ? 'HĐ' : item.staff.group === 0 ? 'HT' : item.staff.group}</td>
                <td class="center">${item.evalA.toFixed(2)}</td>
                <td class="center">${item.scoreBYear.toFixed(2)}</td>
                <td class="center bold">${item.totalYear.toFixed(2)}</td>
                <td class="center">${item.eligibleHTXS ? 'Có' : 'Không'}</td>
                <td class="center bold">${getRankShort(item.finalRank)}</td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      `;
    }

    // Mẫu TC-01 đến TC-06 (07 Tổ)
    const dEval = appData.deptEvaluations[dept.id];
    const dCalc = computedDepts.byId[dept.id];
    if (formCode === 'TC05') {
      return `
        ${wordHeaderHtml()}
        <div class="title">BẢNG TỔNG HỢP KẾT QUẢ ĐÁNH GIÁ, CÔNG NHẬN XẾP LOẠI 07 TỔ (MẪU TC-05)</div>
        <div class="subtitle">Năm học 2026 - 2027 (Tối đa 01 Tổ Hoàn thành xuất sắc nhiệm vụ)</div>
        <table class="grid">
          <thead>
            <tr><th>TT</th><th>Tên Tổ</th><th>A / 30</th><th>B / 70</th><th>Tổng / 100</th><th>Đúng hạn (%)</th><th>Vượt mức (%)</th><th>Đủ ĐK XS</th><th>Hiệu trưởng công nhận</th></tr>
          </thead>
          <tbody>
            ${computedDepts.list
              .map(
                (x, i) => `<tr>
                <td class="center">${i + 1}</td>
                <td class="bold">${x.dept.name}</td>
                <td class="center">${x.scoreA.toFixed(2)}</td>
                <td class="center">${x.scoreB.toFixed(2)}</td>
                <td class="center bold">${x.total.toFixed(2)}</td>
                <td class="center">${x.onTimePct.toFixed(1)}%</td>
                <td class="center">${x.exceededPct.toFixed(1)}%</td>
                <td class="center">${x.eligibleHTXS ? 'Có' : 'Không'}</td>
                <td class="center bold">${getRankLabel(x.finalRank)}</td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      `;
    }

    return `
      ${wordHeaderHtml()}
      <div class="title">HỒ SƠ ĐÁNH GIÁ CHẤT LƯỢNG TỔ (${formCode}) - ${dept.name.toUpperCase()}</div>
      <div class="subtitle">Năm học 2026 - 2027 | Tổng điểm: ${dCalc.total.toFixed(2)} / 100 (A: ${dCalc.scoreA.toFixed(2)} | B: ${dCalc.scoreB.toFixed(2)}) — Xếp loại: ${getRankLabel(dCalc.finalRank)}</div>
      <table class="grid">
        <thead>
          <tr><th>Mã</th><th>Nhiệm vụ theo kế hoạch (B1.1)</th><th>Sản phẩm đầu ra</th><th>Tối đa</th><th>Mức (0-4)</th><th>Đúng hạn</th><th>Vượt mức</th></tr>
        </thead>
        <tbody>
          ${dEval.tasks
            .map(
              (t) => `<tr>
              <td class="center bold">${t.code}</td>
              <td>${t.name}</td>
              <td class="small">${t.product}</td>
              <td class="center">${dEval.useCol25 ? t.col25 : t.col30}</td>
              <td class="center bold">${t.evalLevel}</td>
              <td class="center">${t.onTime ? 'Có' : 'Chậm'}</td>
              <td class="center">${t.exceeded ? '✓' : ''}</td>
            </tr>`
            )
            .join('')}
        </tbody>
      </table>
      <p><b>Ưu điểm:</b> ${dEval.strengths}</p>
      <p><b>Hạn chế & khắc phục:</b> ${dEval.weaknesses}</p>
      <p><b>Ý kiến thẩm định của PHT phụ trách (${dept.phtInCharge}):</b> ${dEval.phtComment}</p>
    `;
  };

  const handleExportFormWord = (formCode) => {
    const landscape = ['BM02', 'BM03', 'BM04', 'BM06', 'TC01', 'TC03', 'TC04', 'TC05'].includes(formCode);
    exportWordDoc(`${formCode}_THPT_Nam_Truc_2026_2027.doc`, `Biểu mẫu ${formCode}`, buildFormHtml(formCode), landscape);
    showToast(`Đã tải xuống tệp Word (${formCode}.doc)!`, 'success');
  };

  const handleExportFormCsv = (formCode) => {
    if (formCode === 'BM06') {
      const rows = [
        ['TT', 'Họ và tên', 'Chức vụ', 'Mã VTVL', 'Tổ', 'Nhóm', 'Điểm A/30', 'Điểm B năm/70', 'Tổng năm/100', 'Tỷ lệ vượt mức (%)', 'Đủ ĐK 227', 'Xếp loại cuối năm'],
        ...computedAnnual.list.map((x, i) => [
          i + 1, x.staff.name, x.staff.role, x.staff.vtvlCode,
          DEPARTMENTS.find((d) => d.id === x.staff.dept)?.shortName || '',
          x.staff.group === 4 ? 'HĐ' : x.staff.group,
          x.evalA.toFixed(2), x.scoreBYear.toFixed(2), x.totalYear.toFixed(2),
          x.exceededPctYear.toFixed(1), x.eligibleHTXS ? 'Có' : 'Không', getRankLabel(x.finalRank),
        ]),
      ];
      downloadCsvFile('BM06_Tong_hop_Xep_loai_Toan_truong_Nam_Truc.csv', rows);
      showToast('Đã xuất bảng Excel/CSV Biểu mẫu 06 toàn trường!', 'success');
      return;
    }
    if (formCode === 'TC05') {
      const rows = [
        ['TT', 'Tổ', 'Điểm A/30', 'Điểm B/70', 'Tổng/100', 'Đúng hạn (%)', 'Vượt mức (%)', 'Đủ ĐK HTXS', 'Xếp loại công nhận'],
        ...computedDepts.list.map((x, i) => [
          i + 1, x.dept.name, x.scoreA.toFixed(2), x.scoreB.toFixed(2), x.total.toFixed(2),
          x.onTimePct.toFixed(1), x.exceededPct.toFixed(1), x.eligibleHTXS ? 'Có' : 'Không', getRankLabel(x.finalRank),
        ]),
      ];
      downloadCsvFile('TC05_Tong_hop_07_To_Nam_Truc.csv', rows);
      showToast('Đã xuất bảng Excel/CSV Mẫu TC-05 (07 Tổ)!', 'success');
      return;
    }
    // Mặc định xuất BM03 của viên chức đang chọn
    const qTasks = activeRecord?.quarters?.[selectedQuarter]?.tasks || [];
    const rows = [
      ['TT', 'Trục', 'Mã', 'Tên sản phẩm / công việc', 'Điểm giao', 'Tự SL', 'Tự CL', 'Tự TĐ', 'ĐG SL', 'ĐG CL', 'ĐG TĐ', 'KPI (%)', 'Điểm đạt'],
      ...qTasks.map((t, i) => {
        const hasEv = (t.evidenceFiles && t.evidenceFiles.length > 0) || t.hasEvidence;
        const kpi = calcTaskKPI(t.evalSL, t.evalCL, t.evalTD, hasEv);
        return [i + 1, t.axis, t.code, t.name, t.assigned, t.selfSL, t.selfCL, t.selfTD, t.evalSL, t.evalCL, t.evalTD, kpi, calcTaskPoint(t.assigned, kpi)];
      }),
    ];
    downloadCsvFile(`${formCode}_${activeStaff?.name || 'VienChuc'}_Q${selectedQuarter}.csv`, rows);
    showToast(`Đã xuất tệp Excel/CSV (${formCode})!`, 'success');
  };

  const rankBadge = (code) => {
    const styles = {
      HTXS: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      HTT: 'bg-blue-100 text-blue-800 border-blue-300',
      HT: 'bg-amber-100 text-amber-800 border-amber-300',
      KHT: 'bg-rose-100 text-rose-800 border-rose-300',
      KXL: 'bg-slate-100 text-slate-600 border-slate-300',
    };
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${styles[code] || 'bg-slate-100 text-slate-700 border-slate-200'}`}>
        {getRankShort(code)}
      </span>
    );
  };

  // ==========================================================================
  // MÀN HÌNH ĐĂNG NHẬP HỆ THỐNG (84 TÀI KHOẢN EMAIL CHÍNH THỨC)
  // ==========================================================================

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
          <div className="bg-blue-950 text-white p-6 text-center space-y-2">
            <div className="w-14 h-14 bg-blue-800/80 border border-blue-400/40 rounded-2xl mx-auto flex items-center justify-center">
              <ShieldCheck className="w-8 h-8 text-amber-300" />
            </div>
            <p className="text-[11px] uppercase tracking-widest text-blue-200 font-semibold">
              Sở GD&ĐT tỉnh Ninh Bình
            </p>
            <h1 className="text-xl font-extrabold tracking-tight">TRƯỜNG THPT NAM TRỰC</h1>
            <p className="text-xs text-blue-200">
              Hệ thống Đánh giá, Xếp loại Viên chức & 07 Tổ (Năm học 2026 - 2027)
            </p>
          </div>

          <form onSubmit={handleLogin} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Email công vụ / tài khoản CBGV (84 nhân sự)
              </label>
              <input
                type="email"
                list="staff-email-list"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="Nhập email cá nhân..."
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                required
              />
              <datalist id="staff-email-list">
                {STAFF_DATA.map((s) => (
                  <option key={s.id} value={s.email}>
                    {s.name} — {s.role} ({DEPARTMENTS.find((d) => d.id === s.dept)?.shortName})
                  </option>
                ))}
              </datalist>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Mã PIN cá nhân (mặc định: 123456)
              </label>
              <input
                type="password"
                value={loginPin}
                onChange={(e) => setLoginPin(e.target.value)}
                placeholder="Nhập mã PIN..."
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                required
              />
            </div>

            {loginError && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-blue-900 hover:bg-blue-800 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-md transition"
            >
              <LogIn className="w-4 h-4" />
              Đăng nhập Hệ thống KPI
            </button>

            <div className="pt-3 border-t border-slate-100">
              <p className="text-[11px] font-bold text-slate-500 uppercase mb-2">
                Chọn nhanh tài khoản kiểm thử phân quyền:
              </p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: 'Hiệu trưởng (BGH)', email: 'daovanduan.namtruc@gmail.com' },
                  { label: 'TT Văn phòng (Kế toán)', email: 'hongthinhttnt@gmail.com' },
                  { label: 'Thư viện (Vũ T.M Nguyệt)', email: 'vunguyetnt1984@gmail.com' },
                  { label: 'Giáo viên (Tô Thị Huệ)', email: 'huesinhson@gmail.com' },
                ].map((q) => (
                  <button
                    key={q.email}
                    type="button"
                    onClick={() => {
                      setLoginEmail(q.email);
                      setLoginPin(DEFAULT_USER_PIN);
                      setLoginError('');
                    }}
                    className="text-left px-2.5 py-2 rounded-lg border border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-[11px] font-medium text-slate-700 transition"
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // GIAO DIỆN CHÍNH (SAU KHI ĐĂNG NHẬP)
  // ==========================================================================

  const navItems = [
    { id: 'dashboard', label: '1. Tổng quan & Lịch', icon: Calendar },
    { id: 'kpi_quarter', label: '2. KPI Quý (BM 02 & 03)', icon: CheckSquare },
    { id: 'annual_staff', label: '3. Cuối năm (BM 07 & 01)', icon: Award },
    { id: 'meeting_bm05', label: '4. Họp Tổ (BM 04 & 05)', icon: Users },
    { id: 'dept_eval', label: '5. Đánh giá 07 Tổ (TC)', icon: Building2 },
    { id: 'school_summary', label: '6. Tổng hợp Trường (BM 06)', icon: FileSpreadsheet },
  ];

  const activeQuarterData = activeRecord?.quarters?.[selectedQuarter];
  const activeQuarterStats = activeStaffAnnual?.qStats?.[selectedQuarter];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      {/* Input ẩn dùng chung để tải tệp minh chứng */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png"
        className="hidden"
        onChange={handleFileSelected}
      />

      {/* Toast thông báo (thay thế hoàn toàn alert) */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 max-w-md px-4 py-3 rounded-xl shadow-xl border text-sm font-medium flex items-center gap-2.5 transition ${
            toast.type === 'success'
              ? 'bg-emerald-900 text-white border-emerald-700'
              : toast.type === 'error'
              ? 'bg-rose-900 text-white border-rose-700'
              : 'bg-slate-900 text-white border-slate-700'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
          ) : toast.type === 'error' ? (
            <AlertTriangle className="w-5 h-5 text-rose-300 shrink-0" />
          ) : (
            <Info className="w-5 h-5 text-sky-300 shrink-0" />
          )}
          <span>{toast.msg}</span>
          <button onClick={() => setToast(null)} className="ml-2 opacity-75 hover:opacity-100">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* THANH TIÊU ĐỀ (HEADER) */}
      <header className="bg-blue-950 text-white shadow-lg sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-800/80 border border-blue-400/40 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-extrabold tracking-tight leading-tight">
                TRƯỜNG THPT NAM TRỰC — HỆ THỐNG ĐÁNH GIÁ KPI VIÊN CHỨC
              </h1>
              <p className="text-[11px] text-blue-200">
                Quy chế 26/11/2026 • NĐ 233/2026/NĐ-CP • QĐ 227-QĐ/TW • QĐ 5464/QĐ-SGDĐT
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleExportCatalogWord}
              className="px-3 py-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow transition"
              title="Tải file Word (.doc) Bảng Danh mục Công việc đủ 08 vị trí Tổ Văn phòng & Khối GV"
            >
              <FileText className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Tải Danh mục CV (Word .doc)</span>
              <span className="md:hidden">Danh mục .doc</span>
            </button>

            <button
              onClick={() => setShowExportModal(true)}
              className="px-3 py-1.5 bg-blue-800 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 border border-blue-600 transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Xuất 13 Mẫu</span>
            </button>

            {isPrincipal && (
              <button
                onClick={() => setShowCloudModal(true)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition ${
                  cloudStatus === 'ok'
                    ? 'bg-emerald-700/80 border-emerald-500 text-white'
                    : cloudStatus === 'error'
                    ? 'bg-rose-700/80 border-rose-500 text-white'
                    : 'bg-slate-800 border-slate-600 text-blue-100'
                }`}
              >
                {cloudStatus === 'error' ? <CloudOff className="w-3.5 h-3.5" /> : <Cloud className="w-3.5 h-3.5" />}
                <span>Cloud</span>
              </button>
            )}

            <div className="flex items-center gap-2 bg-blue-900/90 border border-blue-700 rounded-lg px-2.5 py-1">
              <div className="text-right leading-tight">
                <div className="text-xs font-bold">{currentUser.name}</div>
                <div className="text-[10px] text-amber-300">{currentUser.role}</div>
              </div>
              <button
                onClick={() => setShowPinModal(true)}
                className="p-1 hover:bg-blue-800 rounded"
                title="Đổi mã PIN cá nhân"
              >
                <KeyRound className="w-3.5 h-3.5 text-blue-200" />
              </button>
              <button
                onClick={handleLogout}
                className="p-1 hover:bg-rose-700 rounded"
                title="Đăng xuất"
              >
                <LogOut className="w-3.5 h-3.5 text-rose-200" />
              </button>
            </div>
          </div>
        </div>

        {/* THANH ĐIỀU HƯỚNG 06 PHÂN HỆ */}
        <nav className="bg-blue-900/90 border-t border-blue-800">
          <div className="max-w-7xl mx-auto px-4 flex overflow-x-auto gap-1 py-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition ${
                    active
                      ? 'bg-white text-blue-950 shadow'
                      : 'text-blue-100 hover:bg-blue-800/80'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* NỘI DUNG CHÍNH */}
      <main className="max-w-7xl w-full mx-auto px-4 py-6 flex-1 space-y-6">
        {/* ================================================================ */}
        {/* PHÂN HỆ 1: TỔNG QUAN & LỊCH THỰC HIỆN                            */}
        {/* ================================================================ */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Banner thông tin & nút tác vụ nhanh */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 text-[11px] font-bold border border-blue-200">
                  <UserCheck className="w-3.5 h-3.5" />
                  Quyền hiện tại: {isPrincipal ? 'Ban Giám hiệu (Toàn trường)' : isDeptHead ? `Quản lý ${DEPARTMENTS.find((d) => d.id === currentUser.dept)?.name}` : 'Viên chức / NLĐ (Chỉ tự chấm hồ sơ cá nhân)'}
                </div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Bảng điều khiển Đánh giá chất lượng Năm học 2026 - 2027
                </h2>
                <p className="text-xs text-slate-600">
                  Đã cập nhật đầy đủ <b>84 nhân sự</b> (gồm đủ <b>08 vị trí Tổ Văn phòng</b> có đ/c Vũ Thị Minh Nguyệt – Thư viện viên với 115 mã SP-CV riêng, <b>34 GVCN</b> và PCCM chuyên đề AI nhóm Tin học).
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={handleExportCatalogWord}
                  className="px-3.5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition"
                >
                  <FileText className="w-4 h-4" />
                  Tải Bảng Danh mục Công việc (Word .doc)
                </button>
                {isPrincipal && (
                  <>
                    <button
                      onClick={pushAllToCloud}
                      className="px-3.5 py-2 bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition"
                    >
                      <UploadCloud className="w-4 h-4" />
                      Đẩy 84 hồ sơ lên Cloud
                    </button>
                    <button
                      onClick={() => setConfirmResetModal(true)}
                      className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 border border-slate-300 transition"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Khôi phục gốc
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* 4 Thẻ thống kê KPI */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <div className="text-xs font-semibold text-slate-500">Tổng nhân sự toàn trường</div>
                <div className="text-2xl font-extrabold text-blue-950 mt-1">84 CBGV-NV</div>
                <div className="text-[11px] text-slate-500 mt-1">
                  01 HT • Nhóm 1: {computedAnnual.groupQuotas[1]?.total} • Nhóm 2: {computedAnnual.groupQuotas[2]?.total} • Nhóm 3: {computedAnnual.groupQuotas[3]?.total} • HĐ: 3
                </div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <div className="text-xs font-semibold text-slate-500">Tổ Văn phòng (QĐ 5464)</div>
                <div className="text-2xl font-extrabold text-emerald-700 mt-1">08 vị trí • 115 mã</div>
                <div className="text-[11px] text-slate-500 mt-1">
                  Kế toán, Thiết bị, Y tế, Văn thư, 02 Bảo vệ, Phục vụ, Thư viện (đ/c Nguyệt)
                </div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <div className="text-xs font-semibold text-slate-500">Trần HTXS ({appData.schoolExcellent ? '25%' : '20%'})</div>
                <div className="text-2xl font-extrabold text-amber-600 mt-1">
                  {(computedAnnual.groupQuotas[1]?.grantedCount || 0) +
                    (computedAnnual.groupQuotas[2]?.grantedCount || 0) +
                    (computedAnnual.groupQuotas[3]?.grantedCount || 0)}{' '}
                  / {(computedAnnual.groupQuotas[1]?.maxSlots || 0) + (computedAnnual.groupQuotas[2]?.maxSlots || 0) + (computedAnnual.groupQuotas[3]?.maxSlots || 0)} suất
                </div>
                <div className="text-[11px] text-slate-500 mt-1">
                  Nhóm 1: {computedAnnual.groupQuotas[1]?.maxSlots} • Nhóm 2: {computedAnnual.groupQuotas[2]?.maxSlots} • Nhóm 3: {computedAnnual.groupQuotas[3]?.maxSlots}
                </div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <div className="text-xs font-semibold text-slate-500">Tổ đạt HTXS (Điều 11)</div>
                <div className="text-2xl font-extrabold text-indigo-700 mt-1">
                  {computedDepts.winnerId
                    ? DEPARTMENTS.find((d) => d.id === computedDepts.winnerId)?.shortName
                    : 'Chưa có'}
                </div>
                <div className="text-[11px] text-slate-500 mt-1">
                  Trần tối đa: 01 / 07 Tổ (cả mức 20% & 25%)
                </div>
              </div>
            </div>

            {/* Bảng tổng quan 07 Tổ & Lịch Phụ lục 4 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
                  <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-blue-700" />
                    Tổng hợp nhanh 07 Tổ (Năm học 2026 - 2027)
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead className="bg-slate-100 text-slate-600">
                      <tr>
                        <th className="p-2.5 text-left">Tổ chuyên môn / VP</th>
                        <th className="p-2.5 text-center">Nhân sự</th>
                        <th className="p-2.5 text-center">Điểm Tổ</th>
                        <th className="p-2.5 text-center">Xếp loại Tổ</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {computedDepts.list.map((d) => {
                        const count = STAFF_DATA.filter((s) => s.dept === d.dept.id).length;
                        return (
                          <tr key={d.dept.id} className="hover:bg-blue-50/40">
                            <td className="p-2.5 font-semibold text-slate-800">
                              <div>{d.dept.name}</div>
                              <div className="text-[10px] font-normal text-slate-500">Phụ trách: {d.dept.phtInCharge}</div>
                            </td>
                            <td className="p-2.5 text-center font-bold">{count}</td>
                            <td className="p-2.5 text-center font-bold text-blue-900">{d.total.toFixed(2)}</td>
                            <td className="p-2.5 text-center">{rankBadge(d.finalRank)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50">
                  <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-blue-700" />
                    Lịch thực hiện Quy chế năm học 2026 - 2027 (Phụ lục 4)
                  </h3>
                </div>
                <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                  {TIMELINE_2026_2027.map((item) => (
                    <div key={item.step} className="px-4 py-2.5 flex items-start justify-between gap-3 text-xs">
                      <div>
                        <span className="font-bold text-blue-800 mr-1.5">#{item.step}</span>
                        <span className="font-medium text-slate-800">{item.content}</span>
                        <div className="text-[10px] text-slate-500 mt-0.5">{item.phase} • {item.actor}</div>
                      </div>
                      <span className="shrink-0 px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-semibold text-[11px]">
                        {item.deadline}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* PHÂN HỆ 2: KPI QUÝ (BIỂU MẪU 02 & BIỂU MẪU 03)                    */}
        {/* ================================================================ */}
        {activeTab === 'kpi_quarter' && activeStaff && activeRecord && (
          <div className="space-y-4">
            {/* Thanh chọn Tổ, Cá nhân, Quý & Công cụ nhập tách biệt */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">1. Chọn Tổ</label>
                  <select
                    value={selectedDeptId}
                    disabled={!isPrincipal}
                    onChange={(e) => {
                      const nextDept = e.target.value;
                      setSelectedDeptId(nextDept);
                      const first = STAFF_DATA.find((s) => s.dept === nextDept);
                      if (first) setSelectedStaffId(first.id);
                    }}
                    className="w-full px-3 py-2 text-xs font-bold border border-slate-300 rounded-xl bg-white disabled:bg-slate-100"
                  >
                    {accessibleDepts.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name} ({STAFF_DATA.filter((s) => s.dept === d.id).length} người)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">2. Viên chức / NLĐ</label>
                  <select
                    value={activeStaff.id}
                    disabled={isStaffOnly}
                    onChange={(e) => setSelectedStaffId(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs font-bold border border-slate-300 rounded-xl bg-white disabled:bg-slate-100"
                  >
                    {deptMembers.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} — {m.role} ({m.subject})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">3. Bậc & Diện phân công</label>
                  {activeStaff.group === 2 && !activeRecord.t1Split ? (
                    <div className="flex gap-1.5">
                      <select
                        value={activeRecord.isHomeroom ? 'yes' : 'no'}
                        disabled={!canAssignTasks}
                        onChange={(e) =>
                          handleToggleHomeroom(activeStaff.id, e.target.value === 'yes', activeRecord.homeroomClass)
                        }
                        className="flex-1 px-2 py-2 text-xs font-bold border border-slate-300 rounded-xl bg-white disabled:bg-slate-100"
                      >
                        <option value="yes">Có GVCN (18+7đ)</option>
                        <option value="no">Không GVCN (25đ)</option>
                      </select>
                      {activeRecord.isHomeroom && (
                        <input
                          type="text"
                          value={activeRecord.homeroomClass}
                          disabled={!canAssignTasks}
                          onChange={(e) => handleUpdateHomeroomClass(activeStaff.id, e.target.value)}
                          placeholder="Lớp..."
                          className="w-20 px-2 py-2 text-xs font-bold border border-slate-300 rounded-xl text-center disabled:bg-slate-100"
                        />
                      )}
                    </div>
                  ) : (
                    <div className="px-3 py-2 text-xs font-bold bg-slate-100 border border-slate-200 rounded-xl text-slate-700 truncate">
                      {activeStaff.vtvlCode} • {activeRecord.rankLevel}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">4. Kỳ theo dõi</label>
                  <select
                    value={selectedQuarter}
                    onChange={(e) => setSelectedQuarter(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs font-bold border border-slate-300 rounded-xl bg-white"
                  >
                    <option value={1}>Quý I (01/09 – 30/11/2026)</option>
                    <option value={2}>Quý II (01/12/2026 – 28/02/2027)</option>
                    <option value={3}>Quý III (01/03 – 31/05/2027)</option>
                  </select>
                </div>
              </div>

              {/* Thông tin PCCM & Kiêm nhiệm của người đang xem */}
              <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-3 flex flex-col md:flex-row md:items-center justify-between gap-2 text-xs">
                <div className="space-y-0.5">
                  <div>
                    <span className="font-bold text-blue-950">{activeStaff.name}</span>{' '}
                    <span className="text-slate-600">({activeStaff.role} • {activeStaff.vtvlCode})</span>
                  </div>
                  <div className="text-slate-700">
                    <b>Phân công:</b> {activeRecord.classesText || `Bộ môn ${activeStaff.subject}`}
                    {activeRecord.weeklyPeriods > 0 ? ` (${activeRecord.weeklyPeriods} tiết/tuần)` : ''}
                    {activeRecord.isHomeroom ? ` • GVCN lớp ${activeRecord.homeroomClass}` : ''}
                    {activeRecord.extraTask ? ` • Kiêm nhiệm: ${activeRecord.extraTask}` : ''}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {isPrincipal && (
                    <>
                      <button
                        onClick={() => setShowPccmModal(true)}
                        className="px-2.5 py-1.5 bg-indigo-700 hover:bg-indigo-600 text-white rounded-lg text-xs font-bold flex items-center gap-1"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        1. Nhập PCCM (vnEdu)
                      </button>
                      <button
                        onClick={() => setShowHomeroomModal(true)}
                        className="px-2.5 py-1.5 bg-teal-700 hover:bg-teal-600 text-white rounded-lg text-xs font-bold flex items-center gap-1"
                      >
                        <Users className="w-3.5 h-3.5" />
                        2. Nhập DS GVCN (Lớp)
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => handleExportFormWord('BM02')}
                    className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-blue-900 border border-blue-300 rounded-lg text-xs font-bold flex items-center gap-1"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    Word BM02
                  </button>
                  <button
                    onClick={() => handleExportFormWord('BM03')}
                    className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-blue-900 border border-blue-300 rounded-lg text-xs font-bold flex items-center gap-1"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    Word BM03
                  </button>
                  <button
                    onClick={() => setPrintModal({ code: 'BM03', title: 'Biểu mẫu 03 - Bảng tính điểm quý', html: buildFormHtml('BM03') })}
                    className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-bold flex items-center gap-1"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    In A4
                  </button>
                </div>
              </div>

              {/* Cảnh báo phân quyền rõ ràng */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 bg-slate-50 px-3 py-2 rounded-lg border border-slate-200">
                <div className="flex items-center gap-2">
                  {canEvaluateStaff ? (
                    <Unlock className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-amber-600" />
                  )}
                  <span>
                    {canEvaluateStaff
                      ? 'Bạn có quyền giao việc (BM02) và chấm thẩm định cột Người đánh giá (BM03).'
                      : 'Chế độ Viên chức: Bạn chỉ được nộp tệp minh chứng (≤ 2 MB) và nhập cột Tự chấm (SL, CL, TĐ). Cột Giao việc & Người đánh giá được khóa.'}
                  </span>
                </div>
                <div className="flex items-center gap-3 font-bold">
                  <span className={activeQuarterStats?.assignedTotal === 70 ? 'text-emerald-700' : 'text-rose-600'}>
                    Tổng điểm giao: {activeQuarterStats?.assignedTotal?.toFixed(2)} / 70,00
                  </span>
                  <span className="text-blue-800">
                    Tự chấm: {activeQuarterStats?.selfB?.toFixed(2)}đ
                  </span>
                  <span className="text-emerald-800">
                    Thẩm định: {activeQuarterStats?.evalB?.toFixed(2)}đ ({getRankShort(activeQuarterStats?.rank)})
                  </span>
                </div>
              </div>
            </div>

            {/* Bảng chi tiết 06 trục sản phẩm - công việc (BM 02 & BM 03) */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 bg-slate-50">
                <h3 className="text-sm font-bold text-slate-800">
                  Chi tiết Sản phẩm – Công việc Quý {selectedQuarter} ({activeQuarterData?.tasks?.length || 0} đầu việc)
                </h3>
                <div className="flex items-center gap-2">
                  {canAssignTasks && (
                    <button
                      onClick={() => handleAddTask(activeStaff.id, selectedQuarter)}
                      className="px-3 py-1.5 bg-blue-900 hover:bg-blue-800 text-white rounded-lg text-xs font-bold flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Thêm đầu việc
                    </button>
                  )}
                  {isPrincipal && (
                    <button
                      onClick={() =>
                        updateQuarterMeta(activeStaff.id, selectedQuarter, 'approved', !activeQuarterData?.approved)
                      }
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 border ${
                        activeQuarterData?.approved
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                          : 'bg-amber-50 text-amber-800 border-amber-300'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {activeQuarterData?.approved ? 'Đã phê duyệt Quý' : 'Phê duyệt Quý'}
                    </button>
                  )}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="bg-slate-100 text-slate-700 border-b border-slate-200">
                    <tr>
                      <th className="p-2 text-center w-12">Trục</th>
                      <th className="p-2 text-center w-20">Mã</th>
                      <th className="p-2 text-left min-w-[230px]">Tên sản phẩm / công việc</th>
                      <th className="p-2 text-center w-16">Điểm giao</th>
                      <th className="p-2 text-left min-w-[180px]">Tệp minh chứng (≤ 2 MB)</th>
                      <th className="p-2 text-center bg-blue-50/70" colSpan={4}>
                        Viên chức tự chấm (SL / CL / TĐ → Điểm)
                      </th>
                      <th className="p-2 text-center bg-emerald-50/70" colSpan={5}>
                        Người đánh giá (SL / CL / TĐ → KPI → Đạt)
                      </th>
                      {canAssignTasks && <th className="p-2 text-center w-10">Xóa</th>}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {(activeQuarterData?.tasks || []).map((t) => {
                      const files = t.evidenceFiles || [];
                      const hasEv = files.length > 0 || t.hasEvidence;
                      const selfKpi = calcTaskKPI(t.selfSL, t.selfCL, t.selfTD, hasEv);
                      const evalKpi = calcTaskKPI(t.evalSL, t.evalCL, t.evalTD, hasEv);
                      const selfPt = calcTaskPoint(t.assigned, selfKpi);
                      const evalPt = calcTaskPoint(t.assigned, evalKpi);

                      return (
                        <tr key={t.id} className="hover:bg-slate-50/80 align-top">
                          <td className="p-2 text-center">
                            <select
                              value={t.axis}
                              disabled={!canAssignTasks}
                              onChange={(e) => updateTaskField(activeStaff.id, selectedQuarter, t.id, 'axis', e.target.value)}
                              className="px-1 py-1 text-[11px] font-bold border border-slate-200 rounded bg-white disabled:bg-slate-100"
                            >
                              {AXES.map((ax) => (
                                <option key={ax.id} value={ax.id}>{ax.id}</option>
                              ))}
                            </select>
                          </td>
                          <td className="p-2 text-center">
                            <input
                              type="text"
                              value={t.code}
                              disabled={!canAssignTasks}
                              onChange={(e) => updateTaskField(activeStaff.id, selectedQuarter, t.id, 'code', e.target.value)}
                              className="w-16 px-1.5 py-1 text-[11px] font-bold text-center border border-slate-200 rounded disabled:bg-slate-100"
                            />
                          </td>
                          <td className="p-2">
                            <textarea
                              rows={2}
                              value={t.name}
                              disabled={!canAssignTasks}
                              onChange={(e) => updateTaskField(activeStaff.id, selectedQuarter, t.id, 'name', e.target.value)}
                              className="w-full px-2 py-1 text-xs border border-slate-200 rounded resize-y disabled:bg-slate-50 disabled:text-slate-700"
                            />
                          </td>
                          <td className="p-2 text-center">
                            <input
                              type="number"
                              step="0.5"
                              min="0"
                              max="70"
                              value={t.assigned}
                              disabled={!canAssignTasks}
                              onChange={(e) =>
                                updateTaskField(activeStaff.id, selectedQuarter, t.id, 'assigned', Number(e.target.value))
                              }
                              className="w-14 px-1 py-1 text-xs font-bold text-center border border-slate-300 rounded disabled:bg-slate-100"
                            />
                          </td>

                          {/* Cột nộp & xem tệp minh chứng trực tiếp */}
                          <td className="p-2 space-y-1.5">
                            <div className="flex flex-wrap gap-1">
                              {files.map((f) => (
                                <div
                                  key={f.id}
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 border border-blue-200 text-[10px] text-blue-900 max-w-[180px]"
                                >
                                  <Paperclip className="w-3 h-3 shrink-0" />
                                  <button
                                    type="button"
                                    onClick={() => setEvidencePreviewModal({ file: f, taskName: t.name })}
                                    className="truncate hover:underline font-medium"
                                    title={`Xem tệp: ${f.name} (${formatFileSize(f.size)})`}
                                  >
                                    {f.name}
                                  </button>
                                  {(canEditSelfFields || canEvaluateStaff) && (
                                    <button
                                      type="button"
                                      onClick={() => handleRemoveEvidenceFile(activeStaff.id, selectedQuarter, t.id, f.id)}
                                      className="text-rose-500 hover:text-rose-700"
                                      title="Xóa tệp"
                                    >
                                      <X className="w-3 h-3" />
                                    </button>
                                  )}
                                </div>
                              ))}
                            </div>
                            {(canEditSelfFields || canEvaluateStaff) && files.length < 3 && (
                              <button
                                type="button"
                                onClick={() => triggerFileUpload(activeStaff.id, selectedQuarter, t.id)}
                                className="px-2 py-1 rounded-md border border-dashed border-blue-400 text-blue-700 hover:bg-blue-50 text-[10px] font-bold flex items-center gap-1"
                              >
                                <Upload className="w-3 h-3" />
                                Tải tệp ({files.length}/3)
                              </button>
                            )}
                            {!hasEv && (
                              <div className="text-[10px] text-rose-600 font-semibold">Thiếu minh chứng (KPI = 0)</div>
                            )}
                          </td>

                          {/* Tự chấm */}
                          {['selfSL', 'selfCL', 'selfTD'].map((field) => (
                            <td key={field} className="p-1.5 text-center bg-blue-50/30">
                              <input
                                type="number"
                                min="0"
                                max="100"
                                value={t[field]}
                                disabled={!canEditSelfFields}
                                onChange={(e) =>
                                  updateTaskField(
                                    activeStaff.id,
                                    selectedQuarter,
                                    t.id,
                                    field,
                                    Math.min(100, Math.max(0, Number(e.target.value)))
                                  )
                                }
                                className="w-12 px-1 py-1 text-xs text-center border border-blue-200 rounded disabled:bg-slate-100"
                              />
                            </td>
                          ))}
                          <td className="p-2 text-center font-bold text-blue-900 bg-blue-50/50">
                            {selfPt.toFixed(2)}
                          </td>

                          {/* Người đánh giá */}
                          {['evalSL', 'evalCL', 'evalTD'].map((field) => (
                            <td key={field} className="p-1.5 text-center bg-emerald-50/30">
                              <input
                                type="number"
                                min="0"
                                max="100"
                                value={t[field]}
                                disabled={!canEvaluateStaff}
                                onChange={(e) =>
                                  updateTaskField(
                                    activeStaff.id,
                                    selectedQuarter,
                                    t.id,
                                    field,
                                    Math.min(100, Math.max(0, Number(e.target.value)))
                                  )
                                }
                                className="w-12 px-1 py-1 text-xs text-center border border-emerald-200 rounded disabled:bg-slate-100"
                              />
                            </td>
                          ))}
                          <td className="p-2 text-center text-[11px] font-semibold text-slate-700 bg-emerald-50/30">
                            {evalKpi.toFixed(1)}%
                          </td>
                          <td className="p-2 text-center font-extrabold text-emerald-800 bg-emerald-50/50">
                            {evalPt.toFixed(2)}
                          </td>

                          {canAssignTasks && (
                            <td className="p-2 text-center">
                              <button
                                onClick={() => handleDeleteTask(activeStaff.id, selectedQuarter, t.id)}
                                className="p-1 text-rose-500 hover:bg-rose-50 rounded"
                                title="Xóa dòng đầu việc"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          )}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Nhận xét quý & Điều 22/24 */}
              <div className="p-4 border-t border-slate-200 bg-slate-50 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                <div className="md:col-span-2">
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Nhận xét của Người đánh giá Quý {selectedQuarter} (ghi rõ lý do nếu chấm khác tự chấm - Điều 21):
                  </label>
                  <input
                    type="text"
                    value={activeQuarterData?.comment || ''}
                    disabled={!canEvaluateStaff}
                    onChange={(e) => updateQuarterMeta(activeStaff.id, selectedQuarter, 'comment', e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white disabled:bg-slate-100"
                  />
                </div>
                <div className="flex flex-wrap gap-3 text-xs">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(activeQuarterData?.skipQuarter)}
                      disabled={!canEvaluateStaff}
                      onChange={(e) => updateQuarterMeta(activeStaff.id, selectedQuarter, 'skipQuarter', e.target.checked)}
                    />
                    <span>Không chấm quý (nghỉ &lt;1 tháng)</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer text-rose-700 font-semibold">
                    <input
                      type="checkbox"
                      checked={Boolean(activeQuarterData?.disciplined)}
                      disabled={!canEvaluateStaff}
                      onChange={(e) => updateQuarterMeta(activeStaff.id, selectedQuarter, 'disciplined', e.target.checked)}
                    />
                    <span>Bị kỷ luật trong quý (KHT)</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* PHÂN HỆ 3: TIÊU CHÍ CHUNG (BM 07) & PHIẾU XẾP LOẠI NĂM (BM 01)    */}
        {/* ================================================================ */}
        {activeTab === 'annual_staff' && activeStaff && activeRecord && activeStaffAnnual && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3 shadow-sm">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setAnnualSubTab('bm07')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                    annualSubTab === 'bm07' ? 'bg-blue-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Biểu mẫu 07: Tiêu chí chung (30đ)
                </button>
                <button
                  onClick={() => setAnnualSubTab('bm01')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                    annualSubTab === 'bm01' ? 'bg-blue-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Biểu mẫu 01: Phiếu xếp loại chất lượng năm
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {!isStaffOnly && (
                  <select
                    value={activeStaff.id}
                    onChange={(e) => setSelectedStaffId(Number(e.target.value))}
                    className="px-3 py-1.5 text-xs font-bold border border-slate-300 rounded-lg bg-white"
                  >
                    {deptMembers.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} ({m.role})
                      </option>
                    ))}
                  </select>
                )}
                <button
                  onClick={() => handleExportFormWord(annualSubTab === 'bm07' ? 'BM07' : 'BM01')}
                  className="px-3 py-1.5 bg-blue-900 hover:bg-blue-800 text-white rounded-lg text-xs font-bold flex items-center gap-1"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Tải Word {annualSubTab.toUpperCase()} (.doc)
                </button>
                <button
                  onClick={() =>
                    setPrintModal({
                      code: annualSubTab.toUpperCase(),
                      title: annualSubTab === 'bm07' ? 'Biểu mẫu 07 - Tiêu chí chung' : 'Biểu mẫu 01 - Phiếu xếp loại viên chức',
                      html: buildFormHtml(annualSubTab === 'bm07' ? 'BM07' : 'BM01'),
                    })
                  }
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-bold flex items-center gap-1"
                >
                  <Printer className="w-3.5 h-3.5" />
                  In A4
                </button>
              </div>
            </div>

            {annualSubTab === 'bm07' ? (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap justify-between items-center gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      Biểu mẫu 07 — Bảng chấm chi tiết tiêu chí chung: {activeStaff.name}
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      Điều kiện HTXS (Quy định 227): Điểm A ≥ 27,00 và không có nội dung nào ở mức Đạt / Chưa đạt.
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-bold">
                    <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 border border-blue-200">
                      Tự chấm: {activeStaffAnnual.selfA.toFixed(2)} / 30đ
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
                      Thẩm định: {activeStaffAnnual.evalA.toFixed(2)} / 30đ
                    </span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead className="bg-slate-100 text-slate-700">
                      <tr>
                        <th className="p-2.5 text-center w-14">Mã</th>
                        <th className="p-2.5 text-left">Nội dung tiêu chí chung (Phụ lục 2)</th>
                        <th className="p-2.5 text-center w-16">Tối đa</th>
                        <th className="p-2.5 text-center w-56 bg-blue-50/70">Viên chức tự chấm</th>
                        <th className="p-2.5 text-center w-56 bg-emerald-50/70">Người đánh giá chấm</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {CRITERIA_A_ITEMS.map((item) => {
                        const entry = activeRecord.criteriaA?.[item.id] || {};
                        return (
                          <tr key={item.id} className="hover:bg-slate-50">
                            <td className="p-2.5 text-center font-bold text-slate-700">
                              {item.group}.{item.code}
                            </td>
                            <td className="p-2.5 text-slate-800">{item.text}</td>
                            <td className="p-2.5 text-center font-bold">{item.max}</td>
                            <td className="p-2 bg-blue-50/30">
                              {item.isInnovation ? (
                                <select
                                  value={entry.self ?? 0}
                                  disabled={!canEditSelfFields}
                                  onChange={(e) => updateCriteriaA(activeStaff.id, item.id, 'self', Number(e.target.value))}
                                  className="w-full px-2 py-1.5 text-[11px] border border-blue-200 rounded-lg bg-white disabled:bg-slate-100"
                                >
                                  {INNOVATION_LEVELS.map((lv) => (
                                    <option key={lv.value} value={lv.value}>{lv.label}</option>
                                  ))}
                                </select>
                              ) : (
                                <select
                                  value={entry.self || 'tot'}
                                  disabled={!canEditSelfFields}
                                  onChange={(e) => updateCriteriaA(activeStaff.id, item.id, 'self', e.target.value)}
                                  className="w-full px-2 py-1.5 text-xs border border-blue-200 rounded-lg bg-white disabled:bg-slate-100"
                                >
                                  {CRITERIA_A_LEVELS.map((lv) => (
                                    <option key={lv.key} value={lv.key}>{lv.label}</option>
                                  ))}
                                </select>
                              )}
                            </td>
                            <td className="p-2 bg-emerald-50/30">
                              {item.isInnovation ? (
                                <select
                                  value={entry.eval ?? 0}
                                  disabled={!canEvaluateStaff}
                                  onChange={(e) => updateCriteriaA(activeStaff.id, item.id, 'eval', Number(e.target.value))}
                                  className="w-full px-2 py-1.5 text-[11px] border border-emerald-200 rounded-lg bg-white disabled:bg-slate-100"
                                >
                                  {INNOVATION_LEVELS.map((lv) => (
                                    <option key={lv.value} value={lv.value}>{lv.label}</option>
                                  ))}
                                </select>
                              ) : (
                                <select
                                  value={entry.eval || 'tot'}
                                  disabled={!canEvaluateStaff}
                                  onChange={(e) => updateCriteriaA(activeStaff.id, item.id, 'eval', e.target.value)}
                                  className="w-full px-2 py-1.5 text-xs border border-emerald-200 rounded-lg bg-white disabled:bg-slate-100"
                                >
                                  {CRITERIA_A_LEVELS.map((lv) => (
                                    <option key={lv.key} value={lv.key}>{lv.label}</option>
                                  ))}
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
            ) : (
              /* BIỂU MẪU 01 */
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
                <div className="flex flex-wrap justify-between items-start gap-3 border-b border-slate-200 pb-4">
                  <div>
                    <h3 className="text-base font-extrabold text-blue-950">
                      BIỂU MẪU 01 — PHIẾU XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">
                      <b>{activeStaff.name}</b> • {activeStaff.role} ({activeStaff.vtvlCode} - {activeRecord.rankLevel}) • {DEPARTMENTS.find((d) => d.id === activeStaff.dept)?.name}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-500">Tổng điểm năm học</div>
                    <div className="text-2xl font-extrabold text-blue-900">
                      {activeStaffAnnual.totalYear.toFixed(2)} <span className="text-sm font-normal text-slate-500">/ 100</span>
                    </div>
                    <div className="mt-1">{rankBadge(activeStaffAnnual.finalRank)}</div>
                  </div>
                </div>

                {/* Kiểm tra 4 điều kiện Quy định 227-QĐ/TW */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
                  {[
                    { ok: activeStaffAnnual.condA, label: `Điểm A ≥ 27,00 & không mức Đạt (${activeStaffAnnual.evalA.toFixed(2)}đ)` },
                    { ok: activeStaffAnnual.condT1, label: '100% sản phẩm Trục T1 hoàn thành, không KPI = 0' },
                    { ok: activeStaffAnnual.condExceed30, label: `≥ 30% sản phẩm vượt yêu cầu (${activeStaffAnnual.exceededPctYear.toFixed(1)}%)` },
                    { ok: activeStaffAnnual.condNoKHTQ, label: 'Không có quý nào ở mức KHT (Điều 24)' },
                  ].map((c, i) => (
                    <div
                      key={i}
                      className={`p-2.5 rounded-xl border flex items-center gap-2 font-semibold ${
                        c.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-rose-50 border-rose-200 text-rose-800'
                      }`}
                    >
                      {c.ok ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertTriangle className="w-4 h-4 shrink-0" />}
                      <span>{c.label}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">4. Ưu điểm (Viên chức tự nhận xét)</label>
                    <textarea
                      rows={3}
                      value={activeRecord.bm01.selfStrengths}
                      disabled={!canEditSelfFields}
                      onChange={(e) => updateBm01Field(activeStaff.id, 'selfStrengths', e.target.value)}
                      className="w-full p-2.5 text-xs border border-slate-300 rounded-xl disabled:bg-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">5. Hạn chế, tồn tại (Viên chức tự nhận xét)</label>
                    <textarea
                      rows={3}
                      value={activeRecord.bm01.selfWeaknesses}
                      disabled={!canEditSelfFields}
                      onChange={(e) => updateBm01Field(activeStaff.id, 'selfWeaknesses', e.target.value)}
                      className="w-full p-2.5 text-xs border border-slate-300 rounded-xl disabled:bg-slate-100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">II. Viên chức tự xếp loại</label>
                    <select
                      value={activeRecord.bm01
