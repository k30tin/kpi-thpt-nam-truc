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
const STORAGE_KEY_V2 = 'thpt_namtruc_kpi_v2_data';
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

  // Tổ Vật lý - CN (13 người)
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
  { id: 78, name: 'Bùi Thu Hà', email: 'buiviethand2000@gmail.com', dept: 'VAT_LY_CN', role: 'Nhân viên Thiết bị, TN', vtvlCode: 'VCHT04/GD-THPT', group: 3, subject: 'Thiết bị, thí nghiệm', isPartyMember: false },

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

  // Tổ Ngữ văn (12 người)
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
  { id: 81, name: 'Vũ Thị Minh Nguyệt', email: 'vunguyetnt1984@gmail.com', dept: 'NGU_VAN', role: 'Nhân viên Thư viện', vtvlCode: 'VCHT07/GD-THPT', group: 3, subject: 'Thư viện', isPartyMember: false },

  // Tổ Văn phòng (6 người)
  { id: 77, name: 'Lê Thị Thịnh', email: 'hongthinhttnt@gmail.com', dept: 'VAN_PHONG', role: 'Tổ trưởng VP (Kế toán)', vtvlCode: 'VCHT12/GD-THPT (Bậc 3)', group: 1, subject: 'Kế toán', isPartyMember: true },
  { id: 79, name: 'Nguyễn Thị Mai', email: 'mai0916359760@gmail.com', dept: 'VAN_PHONG', role: 'Văn thư kiêm Thủ quỹ, Giáo vụ', vtvlCode: 'VCHT14/GD-THPT (Bậc 3)', group: 3, subject: 'Văn thư - Thủ quỹ', isPartyMember: false },
  { id: 80, name: 'Vũ Thị Phượng', email: 'hoahongcogaint@gmail.com', dept: 'VAN_PHONG', role: 'Nhân viên Y tế', vtvlCode: 'VCHT06/GD-THPT (Bậc 2)', group: 3, subject: 'Y tế trường học', isPartyMember: false },
  { id: 82, name: 'Đặng Tất Thắng', email: 'abc@gmail.com', dept: 'VAN_PHONG', role: 'Phục vụ (Tạp vụ - HĐ)', vtvlCode: 'HĐ (NĐ 111/2022)', group: 4, subject: 'Phục vụ', isPartyMember: false },
  { id: 83, name: 'Trần Văn Năm', email: 'tanthenam@gmail.com', dept: 'VAN_PHONG', role: 'Bảo vệ (HĐ)', vtvlCode: 'HĐ (NĐ 111/2022)', group: 4, subject: 'Bảo vệ', isPartyMember: false },
  { id: 84, name: 'Lê Anh Vũ', email: 'abcd@gmail.com', dept: 'VAN_PHONG', role: 'Bảo vệ (HĐ)', vtvlCode: 'HĐ (NĐ 111/2022)', group: 4, subject: 'Bảo vệ', isPartyMember: false },
];

// ============================================================================
// CẤU HÌNH QUY ĐỊNH ĐIỂM & TIÊU CHÍ (PHỤ LỤC 1, 2, 3, 4)
// ============================================================================

const WORK_AXES = [
  { id: 'T1', name: 'Nhiệm vụ chính theo vị trí việc làm', max: 25, color: 'bg-blue-50 text-blue-800 border-blue-200' },
  { id: 'T2', name: 'Kế hoạch, hồ sơ, kiểm tra, đánh giá', max: 10, color: 'bg-indigo-50 text-indigo-800 border-indigo-200' },
  { id: 'T3', name: 'Tổ chức hoạt động, hỗ trợ, bảo đảm chất lượng', max: 10, color: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  { id: 'T4', name: 'Phát triển chuyên môn, nguồn lực', max: 10, color: 'bg-amber-50 text-amber-800 border-amber-200' },
  { id: 'T5', name: 'Nghiên cứu, đổi mới, chuyển đổi số', max: 8, color: 'bg-purple-50 text-purple-800 border-purple-200' },
  { id: 'T6', name: 'Kiểm tra, báo cáo, công tác chung', max: 7, color: 'bg-slate-100 text-slate-800 border-slate-300' },
];

const CRITERIA_A_LIST = [
  // Nhóm 1 (10đ)
  { id: '1.a', group: 1, groupName: 'Nhóm 1. Phẩm chất chính trị, đạo đức; kỷ luật, kỷ cương (10đ)', label: 'Chấp hành đường lối, chủ trương của Đảng, chính sách, pháp luật của Nhà nước và quy định của cơ quan, đơn vị', max: 1 },
  { id: '1.b', group: 1, groupName: 'Nhóm 1. Phẩm chất chính trị, đạo đức; kỷ luật, kỷ cương (10đ)', label: 'Có lập trường chính trị vững vàng; giữ gìn phẩm chất đạo đức, lối sống lành mạnh; không có biểu hiện suy thoái', max: 1 },
  { id: '1.c', group: 1, groupName: 'Nhóm 1. Phẩm chất chính trị, đạo đức; kỷ luật, kỷ cương (10đ)', label: 'Thực hiện đúng chuẩn mực đạo đức nhà giáo, đạo đức nghề nghiệp; trung thực, khách quan, công bằng trong đánh giá học sinh và thực hiện nhiệm vụ', max: 1 },
  { id: '1.d', group: 1, groupName: 'Nhóm 1. Phẩm chất chính trị, đạo đức; kỷ luật, kỷ cương (10đ)', label: 'Không tham nhũng, tiêu cực, lãng phí; không lợi dụng vị trí công tác để vụ lợi (kể cả dạy thêm, thu chi trái quy định)', max: 1 },
  { id: '1.đ', group: 1, groupName: 'Nhóm 1. Phẩm chất chính trị, đạo đức; kỷ luật, kỷ cương (10đ)', label: 'Có tinh thần đoàn kết, hợp tác trong công tác', max: 1 },
  { id: '1.e', group: 1, groupName: 'Nhóm 1. Phẩm chất chính trị, đạo đức; kỷ luật, kỷ cương (10đ)', label: 'Có tinh thần tự phê bình và phê bình; chủ động nhận diện hạn chế và khắc phục', max: 1 },
  { id: '1.g', group: 1, groupName: 'Nhóm 1. Phẩm chất chính trị, đạo đức; kỷ luật, kỷ cương (10đ)', label: 'Chấp hành sự phân công của tổ chức; thực hiện đầy đủ chức trách, nhiệm vụ', max: 1 },
  { id: '1.h', group: 1, groupName: 'Nhóm 1. Phẩm chất chính trị, đạo đức; kỷ luật, kỷ cương (10đ)', label: 'Thực hiện các quy định, quy chế, nội quy của Trường (giờ giấc, hồ sơ, quy tắc ứng xử)', max: 1 },
  { id: '1.i', group: 1, groupName: 'Nhóm 1. Phẩm chất chính trị, đạo đức; kỷ luật, kỷ cương (10đ)', label: 'Thực hiện kê khai và công khai tài sản, thu nhập theo quy định (người không thuộc diện kê khai được tính điểm tối đa)', max: 1 },
  { id: '1.k', group: 1, groupName: 'Nhóm 1. Phẩm chất chính trị, đạo đức; kỷ luật, kỷ cương (10đ)', label: 'Báo cáo đầy đủ, trung thực, chính xác với cấp trên khi được yêu cầu', max: 1 },
  // Nhóm 2 (10đ)
  { id: '2.a', group: 2, groupName: 'Nhóm 2. Năng lực chuyên môn, nghiệp vụ; trách nhiệm; thái độ phục vụ; phối hợp (10đ)', label: 'Năng lực chuyên môn, nghiệp vụ theo yêu cầu của vị trí việc làm, chuẩn nghề nghiệp', max: 3 },
  { id: '2.b', group: 2, groupName: 'Nhóm 2. Năng lực chuyên môn, nghiệp vụ; trách nhiệm; thái độ phục vụ; phối hợp (10đ)', label: 'Khả năng đáp ứng nhiệm vụ thường xuyên và đột xuất', max: 2 },
  { id: '2.c', group: 2, groupName: 'Nhóm 2. Năng lực chuyên môn, nghiệp vụ; trách nhiệm; thái độ phục vụ; phối hợp (10đ)', label: 'Tinh thần trách nhiệm trong thực hiện nhiệm vụ', max: 3 },
  { id: '2.d', group: 2, groupName: 'Nhóm 2. Năng lực chuyên môn, nghiệp vụ; trách nhiệm; thái độ phục vụ; phối hợp (10đ)', label: 'Thái độ phục vụ học sinh, cha mẹ học sinh, người học và khả năng phối hợp với đồng nghiệp', max: 2 },
  // Nhóm 3 (10đ)
  { id: '3.a', group: 3, groupName: 'Nhóm 3. Đổi mới, sáng tạo; dám nghĩ, dám làm, dám chịu trách nhiệm (10đ)', label: 'Có sản phẩm, giải pháp đột phá, sáng tạo mang lại giá trị, hiệu quả thiết thực cho công việc của tổ, của Trường (chấm theo Bảng 2.3)', max: 4, isSpecial3a: true },
  { id: '3.b', group: 3, groupName: 'Nhóm 3. Đổi mới, sáng tạo; dám nghĩ, dám làm, dám chịu trách nhiệm (10đ)', label: 'Chịu trách nhiệm trước kết quả công việc; chủ động nhận trách nhiệm khi có sai sót', max: 3 },
  { id: '3.c', group: 3, groupName: 'Nhóm 3. Đổi mới, sáng tạo; dám nghĩ, dám làm, dám chịu trách nhiệm (10đ)', label: 'Chủ động đề xuất, quyết định trong phạm vi nhiệm vụ được giao; tiên phong thực hiện nhiệm vụ mới, khó', max: 3 },
];

const LEVEL_3A_OPTIONS = [
  { value: 4, label: '4,00đ - Sáng kiến cấp Tỉnh/Sở GD&ĐT công nhận; hoặc giải pháp cấp Trường hiệu quả' },
  { value: 3, label: '3,00đ - Giải pháp áp dụng hiệu quả trong tổ, được tổ trưởng xác nhận bằng văn bản' },
  { value: 2, label: '2,00đ - Có cải tiến cách làm, sản phẩm mới được tổ ghi nhận tại biên bản sinh hoạt' },
  { value: 1, label: '1,00đ - Có đề xuất cải tiến bằng văn bản nhưng chưa được áp dụng' },
  { value: 0, label: '0,00đ - Không có sản phẩm, giải pháp mới' },
];

const DEPT_CRITERIA_A = [
  { id: 'A1.1', group: 'A1', label: 'Chấp hành chủ trương, pháp luật, quy định chuyên ngành; nội quy, quy chế của Trường', max: 2 },
  { id: 'A1.2', group: 'A1', label: 'Thực hiện chỉ đạo, điều hành của Hiệu trưởng, cấp trên', max: 2 },
  { id: 'A1.3', group: 'A1', label: 'Tham gia xây dựng kế hoạch phát triển; lập kế hoạch của tổ đúng hạn', max: 2 },
  { id: 'A1.4', group: 'A1', label: 'Tổ chức thực hiện, kiểm tra, điều chỉnh kế hoạch của tổ', max: 2 },
  { id: 'A1.5', group: 'A1', label: 'Nhận diện yêu cầu mới, chủ động thích ứng (chương trình, thi, tuyển sinh, chuyển đổi số)', max: 2 },
  { id: 'A2.1', group: 'A2', label: 'Tham mưu phân công nhiệm vụ hợp lý; tham gia đánh giá viên chức đúng quy trình', max: 2 },
  { id: 'A2.2', group: 'A2', label: 'Xây dựng môi trường làm việc chuyên nghiệp, minh bạch, công khai trong tổ', max: 2 },
  { id: 'A2.3', group: 'A2', label: 'Bồi dưỡng, hỗ trợ chuyên môn cho thành viên', max: 2 },
  { id: 'A2.4', group: 'A2', label: 'Phối hợp với các tổ, bộ phận; đoàn kết nội bộ', max: 2 },
  { id: 'A2.5', group: 'A2', label: 'Kỷ luật, kỷ cương; chế độ sinh hoạt tổ (CM ≥1 lần/2 tuần; VP ≥1 lần/tháng)', max: 2 },
  { id: 'A3.1', group: 'A3', label: 'Giải quyết công việc, phục vụ học sinh, cha mẹ học sinh đúng quy trình, thời hạn', max: 2 },
  { id: 'A3.2', group: 'A3', label: 'Ứng dụng công nghệ thông tin, quản lý dữ liệu (sổ điểm, học bạ, hồ sơ điện tử)', max: 2 },
  { id: 'A3.3', group: 'A3', label: 'Rà soát, kiến nghị cải tiến quy chế, quy trình nội bộ', max: 2 },
  { id: 'A3.4', group: 'A3', label: 'Xác định biện pháp khắc phục hạn chế đã được chỉ ra', max: 2 },
  { id: 'A3.5', group: 'A3', label: 'Thực hiện, kiểm tra kết quả khắc phục', max: 2 },
];

const DEPT_CM_TASKS_BASE = [
  { code: 'CM01', name: 'Xây dựng kế hoạch giáo dục của tổ; tham gia kế hoạch Trường; đề xuất phân công chuyên môn', pts25: 2, pts30: 2 },
  { code: 'CM02', name: 'Dạy học môn học, chuyên đề học tập và hoạt động giáo dục theo phân công', pts25: 6, pts30: 8 },
  { code: 'CM03', name: 'Kiểm tra, đánh giá; cập nhật, phân tích kết quả môn học', pts25: 3, pts30: 4 },
  { code: 'CM04', name: 'Hỗ trợ học sinh chưa đáp ứng yêu cầu cần đạt', pts25: 2, pts30: 3 },
  { code: 'CM05', name: 'Ôn tập lớp 12 theo kế hoạch được giao', pts25: 2, pts30: 3 },
  { code: 'CM06', name: 'Bồi dưỡng học sinh giỏi; hướng dẫn nghiên cứu khoa học, kỹ thuật (nếu được giao)', pts25: 2, pts30: 2 },
  { code: 'CM07', name: 'Sinh hoạt chuyên môn, nghiên cứu bài học (ít nhất 01 lần/02 tuần)', pts25: 2, pts30: 2 },
  { code: 'CM08', name: 'Bồi dưỡng, hỗ trợ đồng nghiệp; vận dụng kết quả bồi dưỡng', pts25: 1, pts30: 1 },
  { code: 'CM09', name: 'Đề xuất, khai thác học liệu, thiết bị dạy học, học liệu số', pts25: 1, pts30: 1 },
  { code: 'CM10', name: 'Phối hợp giáo dục học sinh, hoạt động trải nghiệm, hướng nghiệp theo phân công', pts25: 1, pts30: 1 },
  { code: 'CM11', name: 'Tham gia đánh giá giáo viên theo chuẩn nghề nghiệp; theo dõi, đánh giá viên chức của tổ', pts25: 1, pts30: 1 },
  { code: 'CM12', name: 'Thư viện, thiết bị, thí nghiệm, tư vấn học sinh theo phân công (Tổ Ngữ văn & Vật lý - CN)', pts25: 2, pts30: 2 },
];

const DEPT_VP_TASKS_BASE = [
  { code: 'VP01', name: 'Lập kế hoạch hoạt động và tổ chức sinh hoạt tổ (ít nhất 01 lần/tháng)', pts25: 2, pts30: 2 },
  { code: 'VP02', name: 'Tiếp nhận, đăng ký, chuyển giao, phát hành văn bản; quản lý con dấu, ký số', pts25: 4, pts30: 5 },
  { code: 'VP03', name: 'Lập, thu nhận, giao nộp, bảo quản hồ sơ và lưu trữ', pts25: 3, pts30: 4 },
  { code: 'VP04', name: 'Giáo vụ; phối hợp tổ chức kiểm tra, thi, tuyển sinh lớp 10', pts25: 3, pts30: 4 },
  { code: 'VP05', name: 'Nghiệp vụ kế toán; tham mưu hồ sơ tài chính theo phân công', pts25: 2, pts30: 2 },
  { code: 'VP06', name: 'Nghiệp vụ thủ quỹ', pts25: 1, pts30: 1 },
  { code: 'VP07', name: 'Tổng hợp thống kê, rà soát dữ liệu; cập nhật cơ sở dữ liệu ngành', pts25: 2, pts30: 3 },
  { code: 'VP08', name: 'Y tế trường học; tư vấn học sinh, hỗ trợ giáo dục học sinh khuyết tật', pts25: 2, pts30: 2 },
  { code: 'VP09', name: 'Hỗ trợ công nghệ thông tin, chuyển đổi số, xử lý sự cố', pts25: 1, pts30: 1 },
  { code: 'VP10', name: 'Thư viện; thiết bị, thí nghiệm; phòng học bộ môn; theo dõi tài sản được giao', pts25: 2, pts30: 3 },
  { code: 'VP11', name: 'Bảo vệ, phục vụ, quản lý học sinh; bảo đảm nền nếp, an toàn', pts25: 2, pts30: 2 },
  { code: 'VP12', name: 'Bồi dưỡng nghiệp vụ; tham gia đánh giá nhân sự hỗ trợ giáo dục', pts25: 1, pts30: 1 },
];

const TIMELINE_2026_2027 = [
  { phase: 'I. Triển khai', step: '1. Lấy ý kiến viên chức, NLĐ; ban hành Quy chế', actor: 'Hiệu trưởng', deadline: 'Trước 30/11/2026' },
  { phase: 'I. Triển khai', step: '2. Ban hành Danh mục SP-CV; phê duyệt Phiếu giao nhiệm vụ Quý I, Quý II', actor: 'Hiệu trưởng; Tổ trưởng', deadline: 'Chậm nhất 07/12/2026' },
  { phase: 'I. Triển khai', step: '3. Giao nhiệm vụ cho 07 tổ (Mẫu TC-01)', actor: 'Hiệu trưởng', deadline: 'Chậm nhất 15/12/2026' },
  { phase: 'II. Theo dõi Quý', step: '4. Chấm điểm, phê duyệt, công khai kết quả Quý I', actor: 'Viên chức; Tổ trưởng; Hiệu trưởng', deadline: 'Chậm nhất 25/12/2026' },
  { phase: 'II. Theo dõi Quý', step: '5. Giao nhiệm vụ Quý III', actor: 'Tổ trưởng; Hiệu trưởng', deadline: 'Chậm nhất 09/03/2027' },
  { phase: 'II. Theo dõi Quý', step: '6. Chấm điểm, phê duyệt kết quả Quý II; tổng hợp kết quả 06 tháng', actor: 'Viên chức; Tổ trưởng; Hiệu trưởng', deadline: 'Chậm nhất 19/03/2027' },
  { phase: 'II. Theo dõi Quý', step: '7. Chấm điểm, phê duyệt kết quả Quý III', actor: 'Viên chức; Tổ trưởng; Hiệu trưởng', deadline: 'Chậm nhất 08/06/2027' },
  { phase: 'III. Xếp loại Tổ', step: '8. Tổ tự đánh giá (Mẫu TC-02 đến TC-04, TC-06), họp tổ', actor: 'Tổ trưởng', deadline: 'Chậm nhất 05/06/2027' },
  { phase: 'III. Xếp loại Tổ', step: '9. Thẩm định; tổng hợp (Mẫu TC-05); họp lãnh đạo; quyết định công nhận tổ', actor: 'Phó HT; Tổ VP; Hiệu trưởng', deadline: 'Chậm nhất 10/06/2027' },
  { phase: 'IV. Xếp loại VC', step: '10. Chấm tiêu chí chung (BM 07); viên chức tự đánh giá (BM 01)', actor: 'Viên chức', deadline: 'Chậm nhất 12/06/2027' },
  { phase: 'IV. Xếp loại VC', step: '11. Họp tổ nhận xét, đánh giá viên chức, tổ phó, tổ trưởng (BM 05)', actor: 'Tổ trưởng; Hiệu trưởng; Phó HT', deadline: 'Chậm nhất 16/06/2027' },
  { phase: 'IV. Xếp loại VC', step: '12. Lấy ý kiến cấp ủy đối với VC quản lý; gửi hồ sơ Hiệu trưởng về Sở', actor: 'Cấp ủy; Tổ Văn phòng', deadline: 'Chậm nhất 18/06/2027' },
  { phase: 'IV. Xếp loại VC', step: '13. Họp tập thể lãnh đạo; đối chiếu tỷ lệ (BM 06); Hiệu trưởng quyết định', actor: 'Hiệu trưởng', deadline: 'Chậm nhất 25/06/2027' },
  { phase: 'IV. Xếp loại VC', step: '14. Thông báo, công khai; cập nhật CSDL quốc gia về CBCCVC; báo cáo Sở', actor: 'Tổ Văn phòng', deadline: 'Trong 05 ngày làm việc' },
];

// ============================================================================
// HÀM TÍNH TOÁN NGHIỆP VỤ (ĐIỀU 18, 23, 24, 25, 26)
// ============================================================================

const round2 = (num) => Math.round((Number(num) + Number.EPSILON) * 100) / 100;

function normalizeViText(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getAllowedEvidenceCount(task) {
  const files = Array.isArray(task?.evidenceFiles) ? task.evidenceFiles : [];
  if (files.length > 0) return files.length;
  return task?.hasEvidence ? 1 : 0;
}

function calcTaskKPI(task, useSelf = false) {
  const hasEv = Array.isArray(task?.evidenceFiles) ? task.evidenceFiles.length > 0 : Boolean(task?.hasEvidence);
  if (!hasEv) return { kpi: 0, achieved: 0, isOver: false };
  const sl = Number(useSelf ? task.selfSL : task.evalSL) || 0;
  const cl = Number(useSelf ? task.selfCL : task.evalCL) || 0;
  const td = Number(useSelf ? task.selfTD : task.evalTD) || 0;
  const kpi = round2(sl * 0.2 + cl * 0.65 + td * 0.15);
  const achieved = round2((Number(task.assigned) || 0) * (kpi / 100));
  const isOver = cl >= 100 || td >= 100;
  return { kpi, achieved, isOver };
}

function calcQuarterSummary(tasks, overrideStatus = null) {
  let totalAssigned = 0;
  let totalAchieved = 0;
  let totalSelfAchieved = 0;
  let t1AllDone = true;
  let anyZeroKpi = false;
  let overCount = 0;

  (tasks || []).forEach((t) => {
    const assigned = Number(t.assigned) || 0;
    totalAssigned += assigned;
    const { kpi, achieved, isOver } = calcTaskKPI(t, false);
    const { achieved: selfAch } = calcTaskKPI(t, true);
    totalAchieved += achieved;
    totalSelfAchieved += selfAch;
    if (kpi === 0) anyZeroKpi = true;
    if (t.axis === 'T1' && kpi < 50) t1AllDone = false;
    if (isOver) overCount += 1;
  });

  const scoreB = round2(totalAchieved);
  const selfScoreB = round2(totalSelfAchieved);
  let status = 'Không hoàn thành nhiệm vụ';
  if (overrideStatus) {
    status = overrideStatus;
  } else if (scoreB >= 63) {
    status = 'Hoàn thành xuất sắc nhiệm vụ';
  } else if (scoreB >= 49) {
    status = 'Hoàn thành tốt nhiệm vụ';
  } else if (scoreB >= 35) {
    status = 'Hoàn thành nhiệm vụ';
  }

  return {
    totalAssigned: round2(totalAssigned),
    scoreB,
    selfScoreB,
    status,
    t1AllDone,
    anyZeroKpi,
    overCount,
    totalTasks: (tasks || []).length,
  };
}

function calcCriteriaAScore(criteriaMap) {
  let sum = 0;
  let hasDatOrChuaDat = false;
  CRITERIA_A_LIST.forEach((c) => {
    const val = criteriaMap?.[c.id];
    if (c.isSpecial3a) {
      const pts = Number(val ?? 3);
      sum += pts;
      if (pts <= 1) hasDatOrChuaDat = true;
    } else {
      const level = val || 'TOT';
      const mult = level === 'TOT' ? 1 : level === 'KHA' ? 0.75 : level === 'DAT' ? 0.5 : 0;
      sum += c.max * mult;
      if (level === 'DAT' || level === 'CHUA_DAT') hasDatOrChuaDat = true;
    }
  });
  return { scoreA: round2(sum), hasDatOrChuaDat };
}

function getDefaultRoleFromStaff(staff) {
  if (!staff) return 'Viên chức';
  if (staff.id === 1 || staff.role.includes('Phó Hiệu trưởng')) return 'Hiệu trưởng';
  if (staff.role.includes('Tổ trưởng')) return 'Tổ trưởng';
  return 'Viên chức';
}

function extractSubjectPrefix(rawName) {
  if (!rawName) return '';
  const m = rawName.match(/^([^\d:]+):/);
  return m ? m[1].trim() : '';
}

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
];

const APPENDIX_VII_PCCM = PCCM_ENTRIES.reduce((acc, item) => {
  acc[item.id] = item;
  return acc;
}, {});

// Dán trực tiếp đường dẫn Web App Google Apps Script của trường vào cặp dấu nháy bên dưới (hoặc cấu hình ngay trong giao diện web)
const DEFAULT_CLOUD_API_URL = 'https://script.google.com/macros/s/AKfycbxfBqD0ki3X19YJO4lzpy8_oYMtxsYijbyYD0Dl6PwQYeBWMsGX64ZAA6ukKkub1MPV/exec';

// ============================================================================
// DANH MỤC SẢN PHẨM, CÔNG VIỆC RIÊNG CỦA 07 VỊ TRÍ TỔ VĂN PHÒNG (QĐ 5464 & QĐ 173)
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
};

function getOfficeCatalogForStaff(staff) {
  if (!staff) return null;
  if (staff.id === 77) return OFFICE_STAFF_CATALOG.KE_TOAN;
  if (staff.id === 78) return OFFICE_STAFF_CATALOG.THIET_BI;
  if (staff.id === 79) return OFFICE_STAFF_CATALOG.VAN_THU;
  if (staff.id === 80) return OFFICE_STAFF_CATALOG.Y_TE;
  if (staff.id === 82) return OFFICE_STAFF_CATALOG.PHUC_VU;
  if (staff.id === 83 || staff.id === 84) return OFFICE_STAFF_CATALOG.BAO_VE;
  return null;
}

// ============================================================================
// TẠO DỮ LIỆU MẪU BÁM SÁT PHỤ LỤC VII & DANH MỤC TỔ VĂN PHÒNG (84 CBGV & 07 TỔ)
// ============================================================================

function buildTasksForStaff(staff, q, tier, isHomeroom = false, homeroomClass = '', teachingInfo = null) {
  const sl = tier === 'excellent' ? 100 : tier === 'good' ? 90 : 90;
  const cl = tier === 'excellent' ? 100 : tier === 'good' ? 90 : 80;
  const td = tier === 'excellent' ? 100 : tier === 'good' ? 90 : 85;
  const mkFile = (fileName, kb = 420) => [
    {
      id: `mc_${staff.id}_q${q}_${Math.random().toString(36).slice(2, 7)}`,
      name: fileName,
      size: kb * 1024,
      type: 'application/pdf',
      uploadedAt: '15/12/2026',
      isSample: true,
    },
  ];

  // Áp dụng danh mục tiêu chí riêng cho 07 vị trí Tổ Văn phòng (Kế toán, Thiết bị, Y tế, Văn thư, Bảo vệ, Phục vụ)
  const officeCatalog = getOfficeCatalogForStaff(staff);
  if (officeCatalog) {
    return officeCatalog.map((item, idx) => {
      const isOverEligible = tier === 'excellent' || (tier === 'good' && idx % 3 === 0);
      const itemSL = isOverEligible ? 100 : sl;
      const itemCL = tier === 'excellent' ? 100 : cl;
      const itemTD = isOverEligible ? 100 : td;
      return {
        id: `${staff.id}_q${q}_${item.code}`,
        axis: item.axis,
        code: item.code,
        name: item.name,
        assigned: item.assigned,
        evidenceFiles: mkFile(`${item.code}_${item.mc}_Q${q}.pdf`, 350 + (idx % 5) * 45),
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

  // Nhóm Quản lý (Phó HT, Tổ trưởng, Tổ phó chuyên môn)
  if (staff.group === 1) {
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

  // Nhóm Viên chức hỗ trợ khác (Nhân viên Thư viện - Tổ Ngữ văn)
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
    { id: `${staff.id}_q${q}_6`, axis: 'T5', code: 'SC1', name: 'Nghiên cứu bài học, xây dựng học liệu số, ứng dụng CNTT/AI & viết sáng kiến', assigned: 8, evidenceFiles: mkFile(`HocLieuSo_SangKien_Q${q}.pdf`, 680), hasEvidence: true, selfSL: sl, selfCL: tier === 'excellent' ? 100 : 90, selfTD: 90, evalSL: sl, evalCL: tier === 'excellent' ? 100 : 90, evalTD: 90, note: '' },
    { id: `${staff.id}_q${q}_7`, axis: 'T6', code: 'TX2', name: 'Phân tích chất lượng bộ môn, coi thi & thực hiện công tác chung của Trường', assigned: 7, evidenceFiles: mkFile(`ThongKe_ChatLuong_Q${q}.pdf`, 295), hasEvidence: true, selfSL: 100, selfCL: 90, selfTD: 100, evalSL: 100, evalCL: 90, evalTD: 100, note: '' },
  ];
}

// Hàm dự phòng cũ (đã dọn sạch mảng lỗi và khai báo trùng lặp APPENDIX_VII_PCCM, DEFAULT_CLOUD_API_URL)
function _unusedLegacyBuildTasksForStaff(staff, q, tier, isHomeroom = false, homeroomClass = '', teachingInfo = null) {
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
];

const APPENDIX_VII_PCCM = PCCM_ENTRIES.reduce((acc, item) => {
  acc[item.id] = item;
  return acc;
}, {});

// Dán trực tiếp đường dẫn Web App Google Apps Script của trường vào cặp dấu nháy bên dưới (hoặc cấu hình ngay trong giao diện web)
const DEFAULT_CLOUD_API_URL = '';
function buildTasksForStaff(staff, q, tier, isHomeroom = false, homeroomClass = '', teachingInfo = null) {
// ... existing code ...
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
// ... existing code ...
