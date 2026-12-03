import React, { useState, useMemo, useEffect } from 'react';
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
  Download,
  RefreshCw,
  Building2,
  Lock,
  Unlock,
  CheckSquare,
  X,
  LogOut,
  LogIn,
  KeyRound,
  Cloud,
  UploadCloud,
  Upload,
  Paperclip,
  Eye,
  FileText,
} from 'lucide-react';

// ============================================================================
// CẤU HÌNH KẾT NỐI CƠ SỞ DỮ LIỆU TẬP TRUNG (GOOGLE SHEETS APPS SCRIPT)
// ============================================================================
const STORAGE_KEY_V2 = 'thpt_namtruc_kpi_v9_zero_default';
const CLOUD_URL_KEY = 'thpt_namtruc_kpi_cloud_url';
const AUTH_SESSION_KEY = 'thpt_namtruc_kpi_auth_session';
const DEFAULT_USER_PIN = '123456';

// Tài khoản Quản trị hệ thống tách biệt hoàn toàn với 84 CBGVNV và Hiệu trưởng
const SYSTEM_ADMIN_ACCOUNT = {
  id: 0,
  name: 'Quản trị hệ thống (Admin)',
  email: 'admin.thptnamtruc@gmail.com',
  dept: 'SYSTEM_ADMIN',
  role: 'Quản trị hệ thống (Admin)',
  vtvlCode: 'SYS-ADMIN',
  group: -1,
  subject: 'Quản trị CSDL & Phân quyền',
  isPartyMember: false,
  isAdmin: true,
};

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
  // Ban Giám hiệu (3) - Hiệu trưởng Đào Văn Duẩn sinh hoạt tại Tổ Vật lý - CN
  { id: 1, name: 'Đào Văn Duẩn', email: 'daovanduan.namtruc@gmail.com', dept: 'VAT_LY_CN', role: 'Hiệu trưởng', vtvlCode: 'VCQL 01/GD-THPT', group: 0, subject: 'Vật lý', isPartyMember: true },
  { id: 2, name: 'Nguyễn Văn Nam', email: 'nguyenvannam.namtruc@gmail.com', dept: 'HOA_SINH', role: 'Phó Hiệu trưởng', vtvlCode: 'VCQL 02/GD-THPT', group: 1, subject: 'Hóa học', isPartyMember: true },
  { id: 3, name: 'Nguyễn Thị Nhàn', email: 'nguyenthinhannd811@gmail.com', dept: 'NGU_VAN', role: 'Phó Hiệu trưởng', vtvlCode: 'VCQL 02/GD-THPT', group: 1, subject: 'Ngữ văn', isPartyMember: true },

  // Tổ Vật lý - CN (12 người + Hiệu trưởng sinh hoạt tại tổ)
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
// DANH MỤC SẢN PHẨM, CÔNG VIỆC CHUẨN CỦA QUẢN LÝ & GIÁO VIÊN (5 VỊ TRÍ CỐT LÕI)
// Tổng 70,00 điểm/quý: T1 (25đ) | T2 (10đ) | T3 (10đ) | T4 (10đ) | T5 (8đ) | T6 (7đ)
// ============================================================================

const CORE_ROLE_CATALOG = {
  PHO_HIEU_TRUONG: [
    { axis: 'T1', code: 'QL1.01', name: 'Xây dựng và tổ chức thực hiện kế hoạch công tác năm học, học kỳ, tháng, tuần thuộc lĩnh vực được Hiệu trưởng phân công phụ trách', assigned: 8.5, mc: 'KeHoachLinhVuc_LichCongTac' },
    { axis: 'T1', code: 'QL1.02', name: 'Chỉ đạo, điều hành hoạt động các tổ chuyên môn/bộ phận phụ trách; thẩm định kế hoạch giáo dục tổ và phê duyệt phân công chuyên môn', assigned: 8.5, mc: 'BienBanChiDao_DuLieuThamDinh' },
    { axis: 'T1', code: 'QL1.03', name: 'Thực hiện nhiệm vụ giảng dạy trực tiếp theo định mức tiết dạy của Phó Hiệu trưởng (04 tiết/tuần); cập nhật hồ sơ dạy học đúng quy định', assigned: 8, mc: 'TKB_SoDauBai_GiaoAn_PHT' },
    { axis: 'T2', code: 'QL2.01', name: 'Theo dõi, kiểm tra tiến độ thực hiện chương trình, quy chế chuyên môn, hồ sơ sổ sách và công tác kiểm tra, đánh giá học sinh trong toàn Trường', assigned: 5, mc: 'BaoCaoKiemTra_SoDiemVnEdu' },
    { axis: 'T2', code: 'QL2.02', name: 'Thẩm định Phiếu giao nhiệm vụ quý (BM02) và kết quả chấm điểm KPI quý (BM03) của các tổ thuộc lĩnh vực phụ trách trước khi trình Hiệu trưởng duyệt', assigned: 5, mc: 'HoSoThamDinh_BM02_BM03' },
    { axis: 'T3', code: 'QL3.01', name: 'Chỉ đạo nâng cao chất lượng giáo dục mũi nhọn và đại trà: ôn thi tốt nghiệp THPT lớp 12, bồi dưỡng HSG, KHKT, phụ đạo học sinh chưa đạt', assigned: 5, mc: 'KeHoachOnThi_KetQuaKhaoSat_HSG' },
    { axis: 'T3', code: 'QL3.02', name: 'Chỉ đạo các hoạt động giáo dục toàn diện, trải nghiệm hướng nghiệp, tư vấn học đường, quản lý CSVC/học sinh theo mảng được phân công', assigned: 5, mc: 'KeHoach_BaoCao_HoatDongGD' },
    { axis: 'T4', code: 'QL4.01', name: 'Chỉ đạo đổi mới sinh hoạt tổ chuyên môn theo nghiên cứu bài học; dự giờ, đánh giá giáo viên theo chuẩn nghề nghiệp và bồi dưỡng đội ngũ', assigned: 4, mc: 'PhieuDuGio_HoSoChuanNgheNghiep' },
    { axis: 'T4', code: 'QL4.02', name: 'Tham gia đầy đủ các lớp tập huấn, bồi dưỡng cán bộ quản lý; tự học, tự bồi dưỡng nâng cao năng lực quản trị nhà trường', assigned: 3, mc: 'ChungNhanBoiDuong_CBQL' },
    { axis: 'T4', code: 'QL4.03', name: 'Chỉ đạo quản lý, khai thác hiệu quả cơ sở vật chất, trang thiết bị dạy học, phòng học bộ môn, thư viện và công tác an toàn trường học', assigned: 3, mc: 'SoTheoDoiCSVC_BienBanKiemKe' },
    { axis: 'T5', code: 'QL5.01', name: 'Chỉ đạo triển khai chuyển đổi số, ứng dụng CNTT, học bạ số, CSDL ngành và vận hành hệ thống đánh giá viên chức trực tuyến', assigned: 4, mc: 'DuLieuCSDLNganh_HocBaSo' },
    { axis: 'T5', code: 'QL5.02', name: 'Nghiên cứu sáng kiến kinh nghiệm/giải pháp quản lý cấp trường hoặc cấp ngành; cải tiến quy trình phối hợp giải quyết công việc', assigned: 4, mc: 'HoSoSangKien_QuyTrinhCaiTien' },
    { axis: 'T6', code: 'QL6.01', name: 'Chủ trì/tham gia công tác kiểm tra nội bộ nhà trường; chỉ đạo hoàn thiện hồ sơ minh chứng tự đánh giá, kiểm định chất lượng giáo dục', assigned: 3, mc: 'KeHoach_BienBan_KiemTraNoiBo' },
    { axis: 'T6', code: 'QL6.02', name: 'Phối hợp với các cơ quan, ban ngành địa phương, Ban đại diện CMHS; thực hiện đầy đủ, đúng hạn báo cáo chuyên môn gửi Sở GD&ĐT', assigned: 2, mc: 'BaoCaoSoGDDT_BienBanPhoiHop' },
    { axis: 'T6', code: 'QL6.03', name: 'Thực hiện các nhiệm vụ quản lý, điều hành đột xuất khác theo phân công và ủy quyền của Hiệu trưởng', assigned: 2, mc: 'VanBanPhanCong_KetQuaThucHien' },
  ],
  TO_TRUONG_CM: [
    { axis: 'T1', code: 'TT1.01', name: 'Xây dựng và tổ chức thực hiện kế hoạch giáo dục của tổ chuyên môn năm học/học kỳ; tham mưu phương án phân công chuyên môn, chủ nhiệm, bồi dưỡng', assigned: 8.5, mc: 'KeHoachGDTo_PhuongAnPCCM' },
    { axis: 'T1', code: 'TT1.02', name: 'Điều hành hoạt động của tổ; lập Phiếu giao nhiệm vụ quý (BM02), theo dõi, kiểm tra minh chứng và chấm điểm KPI quý (BM03) cho viên chức trong tổ', assigned: 8.5, mc: 'PhieuGiaoBM02_BangChamBM03' },
    { axis: 'T1', code: 'TT1.03', name: 'Thực hiện nhiệm vụ giảng dạy bộ môn (và công tác chủ nhiệm lớp nếu được phân công) theo định mức tiết dạy của Tổ trưởng chuyên môn', assigned: 8, mc: 'TKB_GiaoAn_SoDauBai_TTCM' },
    { axis: 'T2', code: 'TT2.01', name: 'Quản lý, kiểm tra kế hoạch bài dạy, tiến độ chương trình, ma trận/đề kiểm tra định kỳ và tiến độ cập nhật điểm số trên VnEdu của giáo viên trong tổ', assigned: 5, mc: 'SoKiemTraHoSo_MaTranDe_VnEdu' },
    { axis: 'T2', code: 'TT2.02', name: 'Lập, cập nhật và lưu trữ đầy đủ hệ thống hồ sơ sổ sách của tổ chuyên môn (sổ nghị quyết, hồ sơ đánh giá viên chức BM04, BM05, mẫu TC-01→TC-06)', assigned: 5, mc: 'SoNghiQuyetTo_HoSoBM04_BM05' },
    { axis: 'T3', code: 'TT3.01', name: 'Tổ chức, giám sát kế hoạch phụ đạo học sinh chưa đạt yêu cầu, ôn tập thi tốt nghiệp THPT lớp 12 và bồi dưỡng HSG, hướng dẫn KHKT của tổ', assigned: 5, mc: 'KeHoach_KetQua_OnThi_HSG_To' },
    { axis: 'T3', code: 'TT3.02', name: 'Phối hợp với Ban Giám hiệu, các tổ chuyên môn, GVCN và Đoàn trường trong giáo dục học sinh, tổ chức hoạt động trải nghiệm, ngoại khóa', assigned: 5, mc: 'KeHoach_BienBan_PhoiHopGD' },
    { axis: 'T4', code: 'TT4.01', name: 'Chủ trì sinh hoạt tổ chuyên môn định kỳ (ít nhất 01 lần/02 tuần) theo hướng nghiên cứu bài học; tổ chức dự giờ, thao giảng rút kinh nghiệm', assigned: 4, mc: 'BienBanSHCM_PhieuDuGioTo' },
    { axis: 'T4', code: 'TT4.02', name: 'Bồi dưỡng, hỗ trợ chuyên môn nghiệp vụ cho thành viên trong tổ; tham gia đánh giá giáo viên theo chuẩn nghề nghiệp và hoàn thành BDTX', assigned: 3, mc: 'KeHoachBoiDuong_ChuanNgheNghiep' },
    { axis: 'T4', code: 'TT4.03', name: 'Đề xuất mua sắm, quản lý và kiểm tra việc khai thác học liệu, thiết bị dạy học, phòng học bộ môn của các giáo viên trong tổ', assigned: 3, mc: 'DanhMucDeXuat_SoThietBiTo' },
    { axis: 'T5', code: 'TT5.01', name: 'Triển khai ứng dụng CNTT, chuyển đổi số, khai thác kho học liệu số và chuẩn hóa dữ liệu điểm số, học bạ số của tổ trên phần mềm', assigned: 4, mc: 'KhoHocLieuSo_DuLieuVnEduTo' },
    { axis: 'T5', code: 'TT5.02', name: 'Chủ trì/hướng dẫn đổi mới phương pháp dạy học, kiểm tra đánh giá; thực hiện sáng kiến kinh nghiệm hoặc giải pháp cải tiến quản lý tổ', assigned: 4, mc: 'HoSoSangKien_ChuyenDeDoiMoi' },
    { axis: 'T6', code: 'TT6.01', name: 'Thực hiện kiểm tra nội bộ hoạt động sư phạm của giáo viên trong tổ; hoàn thiện hồ sơ minh chứng phục vụ tự đánh giá, kiểm định chất lượng', assigned: 3, mc: 'BienBanKTNB_MinhChungKDCL' },
    { axis: 'T6', code: 'TT6.02', name: 'Thực hiện đầy đủ, đúng hạn chế độ báo cáo sơ kết, tổng kết, thống kê số liệu chất lượng bộ môn của tổ gửi Ban Giám hiệu', assigned: 2, mc: 'BaoCaoSoKet_TongKet_ToCM' },
    { axis: 'T6', code: 'TT6.03', name: 'Thực hiện nhiệm vụ coi thi, chấm thi và các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng và Phó Hiệu trưởng phụ trách', assigned: 2, mc: 'LichCoiChamThi_NhiemVuDotXuat' },
  ],
  PHO_TO_TRUONG_CM: [
    { axis: 'T1', code: 'TP1.01', name: 'Thực hiện nhiệm vụ giảng dạy bộ môn (và công tác chủ nhiệm lớp nếu có) theo định mức tiết dạy đã giảm trừ 01 tiết/tuần chức vụ Phó Tổ trưởng', assigned: 15, mc: 'TKB_GiaoAn_SoDauBai_TPCM' },
    { axis: 'T1', code: 'TP1.02', name: 'Giúp việc Tổ trưởng xây dựng kế hoạch giáo dục tổ; trực tiếp phụ trách mảng chuyên môn/nhóm môn hoặc nhiệm vụ được Tổ trưởng phân công', assigned: 10, mc: 'KeHoachNhomMon_PhanCongTPCM' },
    { axis: 'T2', code: 'TP2.01', name: 'Xây dựng kế hoạch bài dạy đầy đủ; ra đề, coi, chấm kiểm tra định kỳ và cập nhật điểm số, học bạ điện tử VnEdu chính xác, đúng hạn', assigned: 5, mc: 'GiaoAn_MaTranDe_SoDiemVnEdu' },
    { axis: 'T2', code: 'TP2.02', name: 'Hỗ trợ Tổ trưởng kiểm tra giáo án, tiến độ chương trình, sổ điểm của giáo viên trong tổ và ghi chép đầy đủ sổ nghị quyết sinh hoạt tổ', assigned: 5, mc: 'SoNghiQuyetTo_PhieuKiemTraHS' },
    { axis: 'T3', code: 'TP3.01', name: 'Trực tiếp giảng dạy phụ đạo học sinh chưa đạt, ôn tập lớp 12 hoặc bồi dưỡng HSG/KHKT; hỗ trợ Tổ trưởng theo dõi chất lượng khảo sát các khối', assigned: 5, mc: 'KeHoach_KetQua_OnTap_HSG' },
    { axis: 'T3', code: 'TP3.02', name: 'Phối hợp với GVCN, các tổ chuyên môn và Đoàn trường trong giáo dục học sinh, tổ chức hoạt động trải nghiệm, ngoại khóa của bộ môn', assigned: 5, mc: 'KeHoach_BienBan_NgoaiKhoa' },
    { axis: 'T4', code: 'TP4.01', name: 'Tham gia đầy đủ sinh hoạt tổ chuyên môn (≥ 01 lần/02 tuần); chủ trì sinh hoạt nhóm chuyên môn, chuyên đề nghiên cứu bài học theo phân công', assigned: 4, mc: 'BienBanSHNhom_ChuyenDeNCBH' },
    { axis: 'T4', code: 'TP4.02', name: 'Dự giờ, hỗ trợ đồng nghiệp nâng cao tay nghề; hoàn thành đầy đủ chương trình bồi dưỡng thường xuyên (BDTX) và tự bồi dưỡng chuyên môn', assigned: 3, mc: 'PhieuDuGio_ChungNhanBDTX' },
    { axis: 'T4', code: 'TP4.03', name: 'Khai thác hiệu quả thiết bị dạy học, phòng học bộ môn, đồ dùng thí nghiệm và hỗ trợ Tổ trưởng theo dõi việc sử dụng thiết bị trong tổ', assigned: 3, mc: 'SoMuonTraThietBi_ThucHanh' },
    { axis: 'T5', code: 'TP5.01', name: 'Ứng dụng CNTT, học liệu số, trí tuệ nhân tạo (AI) trong dạy học và hỗ trợ Tổ trưởng tổng hợp, chuẩn hóa dữ liệu số của tổ', assigned: 4, mc: 'HocLieuSo_BangTongHopDuLieu' },
    { axis: 'T5', code: 'TP5.02', name: 'Đổi mới phương pháp dạy học, kiểm tra đánh giá; thực hiện sáng kiến kinh nghiệm hoặc giải pháp cải tiến chất lượng chuyên môn', assigned: 4, mc: 'HoSoSangKien_GiaiPhapCaiTien' },
    { axis: 'T6', code: 'TP6.01', name: 'Tham gia kiểm tra nội bộ hoạt động chuyên môn trong tổ và hỗ trợ hoàn thiện hồ sơ minh chứng phục vụ tự đánh giá, kiểm định chất lượng', assigned: 3, mc: 'BienBanKTNB_MinhChungTo' },
    { axis: 'T6', code: 'TP6.02', name: 'Tổng hợp số liệu, báo cáo chuyên đề/định kỳ mảng được phân công cho Tổ trưởng; thay mặt Tổ trưởng điều hành khi được ủy quyền', assigned: 2, mc: 'BaoCaoChuyenDe_ThongKeNhom' },
    { axis: 'T6', code: 'TP6.03', name: 'Thực hiện nhiệm vụ coi thi, chấm thi và các nhiệm vụ đột xuất khác theo phân công của Tổ trưởng và Ban Giám hiệu', assigned: 2, mc: 'LichCoiChamThi_NhiemVuGiao' },
  ],
  GV_KHONG_GVCN: [
    { axis: 'T1', code: 'GV1.01', name: 'Giảng dạy môn học, chuyên đề học tập theo phân công thời khóa biểu bảo đảm đủ định mức 17 tiết/tuần và đúng tiến độ chương trình GDPT 2018', assigned: 18, mc: 'TKB_SoDauBaiDienTu_VnEdu' },
    { axis: 'T1', code: 'GV1.02', name: 'Bảo đảm chất lượng giảng dạy bộ môn: tỷ lệ học sinh đạt yêu cầu cần đạt, điểm kiểm tra định kỳ và khảo sát chất lượng đạt hoặc vượt chỉ tiêu tổ giao', assigned: 7, mc: 'BangThongKeDiem_KetQuaKhaoSat' },
    { axis: 'T2', code: 'GV2.01', name: 'Xây dựng kế hoạch dạy học cá nhân, kế hoạch bài dạy (giáo án) đầy đủ, đúng chuẩn kiến thức – kỹ năng – phẩm chất, năng lực trước khi lên lớp', assigned: 5, mc: 'KeHoachDayHoc_GiaoAnCaNhan' },
    { axis: 'T2', code: 'GV2.02', name: 'Ra đề, coi, chấm kiểm tra định kỳ đúng quy chế; cập nhật điểm số, nhận xét học bạ điện tử VnEdu chính xác 100% và đúng thời hạn quy định', assigned: 5, mc: 'MaTran_DeKiemTra_SoDiemVnEdu' },
    { axis: 'T3', code: 'GV3.01', name: 'Tổ chức phụ đạo học sinh chưa đạt yêu cầu cần đạt, ôn tập thi tốt nghiệp THPT lớp 12 hoặc bồi dưỡng HSG, hướng dẫn KHKT theo phân công', assigned: 6, mc: 'KeHoach_DanhSach_KetQuaOnTap' },
    { axis: 'T3', code: 'GV3.02', name: 'Phối hợp chặt chẽ với GVCN, cha mẹ học sinh và Đoàn trường trong quản lý, giáo dục học sinh các lớp giảng dạy; tổ chức hoạt động trải nghiệm', assigned: 4, mc: 'SoTraoDoiGVCN_HoatDongHDTN' },
    { axis: 'T4', code: 'GV4.01', name: 'Tham gia đầy đủ, tích cực đóng góp ý kiến trong sinh hoạt tổ/nhóm chuyên môn (ít nhất 01 lần/02 tuần) và chấp hành nghiêm quy chế chuyên môn', assigned: 4, mc: 'BienBanSHCM_SoGhiChepSHCM' },
    { axis: 'T4', code: 'GV4.02', name: 'Hoàn thành kế hoạch bồi dưỡng thường xuyên (BDTX), dự giờ đồng nghiệp, thao giảng và tự học nâng cao năng lực nghề nghiệp Bậc 3/Bậc 4', assigned: 3, mc: 'PhieuDuGio_KetQuaBDTX_CaNhan' },
    { axis: 'T4', code: 'GV4.03', name: 'Khai thác, sử dụng hiệu quả thiết bị dạy học, phòng học bộ môn, đồ dùng thí nghiệm và phối hợp bảo quản tài sản tại các lớp giảng dạy', assigned: 3, mc: 'SoMuonTraThietBi_NhatKyPTN' },
    { axis: 'T5', code: 'GV5.01', name: 'Ứng dụng CNTT, chuyển đổi số, khai thác và xây dựng học liệu số, bài giảng điện tử, công cụ kiểm tra đánh giá trực tuyến trong dạy học', assigned: 4, mc: 'KhoHocLieuSo_BaiGiangDienTu' },
    { axis: 'T5', code: 'GV5.02', name: 'Tham gia nghiên cứu bài học, đổi mới phương pháp dạy học; thực hiện sáng kiến kinh nghiệm hoặc giải pháp cải tiến nâng cao chất lượng bộ môn', assigned: 4, mc: 'HoSoSangKien_SanPhamNCBH' },
    { axis: 'T6', code: 'GV6.01', name: 'Tham gia kiểm tra nội bộ chuyên môn, rà soát hồ sơ cá nhân và cung cấp đầy đủ minh chứng phục vụ tự đánh giá, kiểm định chất lượng giáo dục', assigned: 2.5, mc: 'BienBanKTNB_MinhChungCaNhan' },
    { axis: 'T6', code: 'GV6.02', name: 'Thực hiện đầy đủ, chính xác, đúng hạn chế độ báo cáo, thống kê chất lượng bộ môn và cập nhật dữ liệu trên các phần mềm quản lý của ngành', assigned: 2.5, mc: 'BaoCaoThongKeBoMon_CSDL' },
    { axis: 'T6', code: 'GV6.03', name: 'Thực hiện nhiệm vụ coi thi, chấm thi, trực trường và các nhiệm vụ đột xuất khác theo phân công của Tổ trưởng chuyên môn và Ban Giám hiệu', assigned: 2, mc: 'LichCoiChamThi_NhiemVuChung' },
  ],
  GV_CO_GVCN: [
    { axis: 'T1', code: 'GVCN1.01', name: 'Giảng dạy môn học, chuyên đề học tập theo thời khóa biểu (định mức 13 tiết/tuần, đã giảm trừ 04 tiết/tuần công tác chủ nhiệm) bảo đảm chất lượng bộ môn', assigned: 18, mc: 'TKB_SoDauBai_KetQuaBoMon' },
    { axis: 'T1', code: 'GVCN1.02', name: 'Thực hiện công tác giáo viên chủ nhiệm lớp: quản lý sĩ số, duy trì nề nếp, giáo dục đạo đức/kỹ năng sống, xếp loại rèn luyện và phối hợp cha mẹ học sinh', assigned: 7, mc: 'SoChuNhiem_KetQuaRenLuyenLop' },
    { axis: 'T2', code: 'GVCN2.01', name: 'Xây dựng kế hoạch dạy học, kế hoạch bài dạy (giáo án); ra đề, coi, chấm kiểm tra định kỳ và cập nhật điểm bộ môn trên VnEdu chính xác, đúng hạn', assigned: 5, mc: 'GiaoAn_DeKiemTra_SoDiemVnEdu' },
    { axis: 'T2', code: 'GVCN2.02', name: 'Lập kế hoạch chủ nhiệm năm/học kỳ/tuần; ghi chép đầy đủ Sổ chủ nhiệm, hoàn thiện học bạ điện tử, hồ sơ thi đua – khen thưởng – kỷ luật của lớp', assigned: 5, mc: 'KeHoachCN_SoChuNhiem_HocBaSo' },
    { axis: 'T3', code: 'GVCN3.01', name: 'Tổ chức phụ đạo học sinh chưa đạt yêu cầu, ôn tập thi tốt nghiệp THPT lớp 12 hoặc bồi dưỡng HSG, hướng dẫn KHKT theo phân công chuyên môn', assigned: 5, mc: 'KeHoach_KetQua_OnTap_PhuDao' },
    { axis: 'T3', code: 'GVCN3.02', name: 'Tổ chức sinh hoạt lớp hàng tuần, hoạt động trải nghiệm, hướng nghiệp, tư vấn chọn tổ hợp/nghề nghiệp và tổ chức họp cha mẹ học sinh định kỳ', assigned: 5, mc: 'BienBanHopCMHS_NhatKySHL' },
    { axis: 'T4', code: 'GVCN4.01', name: 'Tham gia đầy đủ sinh hoạt tổ/nhóm chuyên môn (≥ 01 lần/02 tuần) và sinh hoạt Hội đồng giáo viên chủ nhiệm theo triệu tập của Ban Giám hiệu', assigned: 4, mc: 'BienBanSHCM_HopHoiDongGVCN' },
    { axis: 'T4', code: 'GVCN4.02', name: 'Hoàn thành bồi dưỡng thường xuyên (BDTX), dự giờ đồng nghiệp, thao giảng và tự bồi dưỡng kỹ năng công tác chủ nhiệm, tư vấn tâm lý học đường', assigned: 3, mc: 'PhieuDuGio_ChungNhanBDTX' },
    { axis: 'T4', code: 'GVCN4.03', name: 'Khai thác hiệu quả thiết bị dạy học; quản lý, hướng dẫn học sinh giữ gìn cơ sở vật chất, vệ sinh lớp học, phòng chống bạo lực học đường và ATGT', assigned: 3, mc: 'SoThietBi_CamKetAnToanLop' },
    { axis: 'T5', code: 'GVCN5.01', name: 'Ứng dụng CNTT, chuyển đổi số trong dạy học (học liệu số, bài giảng điện tử) và quản lý lớp chủ nhiệm (kênh thông tin số với CMHS, học bạ số)', assigned: 4, mc: 'HocLieuSo_KenhThongTinCMHS' },
    { axis: 'T5', code: 'GVCN5.02', name: 'Đổi mới phương pháp dạy học và biện pháp giáo dục học sinh cá biệt; thực hiện sáng kiến kinh nghiệm hoặc giải pháp cải tiến hiệu quả', assigned: 4, mc: 'HoSoSangKien_GiaiPhapChuNhiem' },
    { axis: 'T6', code: 'GVCN6.01', name: 'Phối hợp kiểm tra nội bộ chuyên môn, kiểm tra nề nếp lớp chủ nhiệm và hoàn thiện hồ sơ minh chứng phục vụ tự đánh giá, kiểm định chất lượng', assigned: 2.5, mc: 'BienBanKTNB_MinhChungLopCN' },
    { axis: 'T6', code: 'GVCN6.02', name: 'Thực hiện đầy đủ, đúng hạn báo cáo thống kê chất lượng bộ môn, báo cáo sĩ số – kết quả học tập, rèn luyện của lớp chủ nhiệm gửi Ban Giám hiệu', assigned: 2.5, mc: 'BaoCaoBoMon_TongHopLopCN' },
    { axis: 'T6', code: 'GVCN6.03', name: 'Thực hiện nhiệm vụ coi thi, chấm thi, trực trường và các nhiệm vụ đột xuất khác theo phân công của Tổ trưởng chuyên môn và Ban Giám hiệu', assigned: 2, mc: 'LichCoiChamThi_NhiemVuChung' },
  ],
};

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
// DANH MỤC SẢN PHẨM, CÔNG VIỆC CỦA 04 VỊ TRÍ GIÁO VIÊN KIÊM NHIỆM (QĐ 5464, TT 05/2025 & QĐ 173)
// Tổng 70,00 điểm/quý: T1 (25đ) | T2 (10đ) | T3 (10đ) | T4 (10đ) | T5 (8đ) | T6 (7đ)
// ============================================================================

const CONCURRENT_TEACHER_CATALOG = {
  BI_THU_DOAN: [
    { axis: 'T1', code: 'BT1.01', name: 'Thực hiện nhiệm vụ giảng dạy bộ môn theo định mức tiết dạy (đã giảm trừ kiêm nhiệm theo TT 05/2025/TT-BGDĐT); xây dựng kế hoạch bài dạy, kiểm tra đánh giá và cập nhật học bạ điện tử', assigned: 8.5, mc: 'TKB_GiaoAn_SoDiem_VnEdu' },
    { axis: 'T1', code: 'BT1.02', name: 'Xây dựng chương trình, kế hoạch công tác Đoàn và phong trào thanh niên năm học trình Hiệu trưởng phê duyệt; chủ trì chỉ đạo toàn diện hoạt động của Đoàn TNCS Hồ Chí Minh nhà trường', assigned: 8.5, mc: 'KeHoachDoan_NghiQuyetBCH' },
    { axis: 'T1', code: 'BT1.03', name: 'Chủ trì xây dựng quy chế thi đua các lớp, tiêu chuẩn tập thể tiên tiến; phối hợp quản lý nề nếp khối học sinh, thẩm định kết quả thi đua định kỳ trình PHT phụ trách duyệt', assigned: 8, mc: 'QuyCheThiDua_BangTongHopThiDua' },
    { axis: 'T2', code: 'BT2.01', name: 'Phát động, duy trì các phong trào thi đua của học sinh; chỉ đạo tổ chức các ngày kỷ niệm, tháng hành động, hoạt động ngoại khóa và ngoài giờ lên lớp theo kế hoạch năm học', assigned: 5, mc: 'KeHoach_KichBan_SuKienDoan' },
    { axis: 'T2', code: 'BT2.02', name: 'Quản lý, chỉ đạo định hướng hoạt động của toàn bộ các câu lạc bộ (CLB) học sinh trong nhà trường; tổ chức Đại hội Đoàn trường và bình xét danh hiệu học sinh tiêu biểu', assigned: 5, mc: 'BaoCaoCLB_HoSoDaiHoiDoan' },
    { axis: 'T3', code: 'BT3.01', name: 'Chỉ đạo công tác phát triển đoàn viên, bồi dưỡng cảm tình Đoàn, đánh giá phân loại đoàn viên, bồi dưỡng đoàn viên ưu tú giới thiệu nguồn phát triển Đảng', assigned: 3.5, mc: 'SoDoanVien_GioiThieuDang' },
    { axis: 'T3', code: 'BT3.02', name: 'Điều hành, tập huấn nghiệp vụ cho BCH Đoàn trường, Bí thư các chi đoàn; phối hợp chặt chẽ với GVCN, tổ chuyên môn và phụ huynh trong giáo dục đạo đức, lối sống học sinh', assigned: 3.5, mc: 'TapHuanCanBoDoan_PhoiHopGVCN' },
    { axis: 'T3', code: 'BT3.03', name: 'Tham gia sinh hoạt tổ chuyên môn, bồi dưỡng nâng cao trình độ chuyên môn dạy học (Bậc 3/Bậc 4) và tập huấn công tác Đoàn do Đoàn cấp trên, ngành GD&ĐT tổ chức', assigned: 3, mc: 'SoSHCM_ChungNhanBoiDuong' },
    { axis: 'T4', code: 'BT4.01', name: 'Tham gia theo dõi, chứng kiến việc thực hiện các quy định về công khai trong nhà trường và tham gia các Hội đồng (thi đua, khen thưởng, kỷ luật học sinh...) theo phân công', assigned: 3.5, mc: 'BienBanCongKhai_HopHoiDong' },
    { axis: 'T4', code: 'BT4.02', name: 'Quản lý, lưu trữ hệ thống hồ sơ, sổ sách Đoàn trường, con dấu Đoàn (nếu có), đoàn phí và tài sản/trang thiết bị phục vụ hoạt động phong trào đúng quy định', assigned: 3.5, mc: 'HoSoDoan_SoQuyDoanPhi' },
    { axis: 'T4', code: 'BT4.03', name: 'Tham mưu và tổ chức biện pháp bảo đảm an toàn, an ninh học đường, phòng chống bạo lực học đường, tệ nạn xã hội, ATGT, PCCC trong mọi hoạt động tập thể của học sinh', assigned: 3, mc: 'PhuongAnAnToan_TuyenTruyenATGT' },
    { axis: 'T5', code: 'BT5.01', name: 'Ứng dụng CNTT và chuyển đổi số trong quản lý đoàn viên (phần mềm Quản lý đoàn viên), điều hành BCH, chấm điểm thi đua và tổ chức giảng dạy bộ môn', assigned: 4, mc: 'DuLieuPhanMemDoanVien_ThiDuaSo' },
    { axis: 'T5', code: 'BT5.02', name: 'Đổi mới phương thức truyền thông Đoàn trường trên nền tảng số; nghiên cứu sáng kiến kinh nghiệm/giải pháp đổi mới trong dạy học hoặc công tác giáo dục học sinh', assigned: 4, mc: 'TruyenThongSo_HoSoSangKien' },
    { axis: 'T6', code: 'BT6.01', name: 'Kiểm tra, giám sát hoạt động các chi đoàn, CLB và phối hợp kiểm tra nội bộ về nề nếp, công tác Đoàn; hoàn thiện hồ sơ minh chứng phục vụ tự đánh giá, kiểm định chất lượng', assigned: 2, mc: 'BienBanKiemTraChiDoan_KDCL' },
    { axis: 'T6', code: 'BT6.02', name: 'Phối hợp với Đoàn cấp trên, chính quyền địa phương, Công an xã và các tổ chức xã hội tổ chức hoạt động giáo dục pháp luật, tình nguyện, an sinh xã hội, khuyến học', assigned: 2, mc: 'BienBanPhoiHop_TinhNguyen' },
    { axis: 'T6', code: 'BT6.03', name: 'Thực hiện đầy đủ, đúng hạn chế độ báo cáo định kỳ, đột xuất về công tác Đoàn và phong trào thanh niên gửi Ban Giám hiệu và Đoàn cấp trên', assigned: 1.5, mc: 'BaoCaoCongTacDoan_DinhKy' },
    { axis: 'T6', code: 'BT6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác do Hiệu trưởng và Phó Hiệu trưởng phụ trách phân công', assigned: 1.5, mc: 'PhieuGiaoViec_DotXuat_BT' },
  ],
  PHO_BI_THU_DOAN: [
    { axis: 'T1', code: 'PBT1.01', name: 'Thực hiện nhiệm vụ giảng dạy bộ môn theo định mức tiết dạy (đã giảm trừ kiêm nhiệm theo TT 05/2025/TT-BGDĐT); xây dựng kế hoạch bài dạy, kiểm tra đánh giá và cập nhật học bạ điện tử', assigned: 8.5, mc: 'TKB_GiaoAn_SoDiem_VnEdu' },
    { axis: 'T1', code: 'PBT1.02', name: 'Trực tiếp tổ chức điều hành đội cờ đỏ/đội thanh niên xung kích kiểm tra nề nếp, nội quy học sinh hàng ngày; tổng hợp, đối chiếu điểm thi đua các lớp theo tuần, tháng, học kỳ', assigned: 8.5, mc: 'SoTrucCoDo_BangDiemThiDua' },
    { axis: 'T1', code: 'PBT1.03', name: 'Tham mưu, giúp việc Bí thư Đoàn xây dựng và trực tiếp tổ chức triển khai các hoạt động phong trào, văn hóa – văn nghệ, TDTT, ngày kỷ niệm, tháng hành động của học sinh', assigned: 8, mc: 'KeHoach_KichBan_PhongTrao' },
    { axis: 'T2', code: 'PBT2.01', name: 'Trực tiếp theo dõi, đôn đốc lịch sinh hoạt, nội dung hoạt động và hiệu quả sản phẩm của các câu lạc bộ học sinh trong nhà trường', assigned: 5, mc: 'SoTheoDoiCLB_BaoCaoCLB' },
    { axis: 'T2', code: 'PBT2.02', name: 'Trực tiếp triển khai các hoạt động ngoại khóa, ngoài giờ lên lớp, trải nghiệm hướng nghiệp tập thể và các cuộc thi ngoài chuyên môn dành cho học sinh', assigned: 5, mc: 'DanhSachThamGia_KetQuaCuocThi' },
    { axis: 'T3', code: 'PBT3.01', name: 'Trực tiếp phụ trách hồ sơ công tác đoàn vụ: tổ chức lớp cảm tình Đoàn, hoàn thiện hồ sơ kết nạp đoàn viên, cấp phát/chuyển sinh hoạt sổ đoàn viên và quản lý chi đoàn', assigned: 3.5, mc: 'HoSoKetNap_SoQuanLyDoanVien' },
    { axis: 'T3', code: 'PBT3.02', name: 'Phối hợp chặt chẽ với GVCN, nhân viên y tế, bảo vệ và Ban cán sự các lớp trong nhắc nhở, uốn nắn học sinh vi phạm nội quy, vệ sinh và an toàn giao thông', assigned: 3.5, mc: 'SoTheoDoiNeNep_PhoiHopGVCN' },
    { axis: 'T3', code: 'PBT3.03', name: 'Tham gia sinh hoạt tổ chuyên môn, bồi dưỡng nâng cao năng lực giảng dạy (Bậc 3/Bậc 4) và tham gia đầy đủ lớp tập huấn nghiệp vụ công tác Đoàn – phong trào', assigned: 3, mc: 'SoSHCM_ChungNhanTapHuanDoan' },
    { axis: 'T4', code: 'PBT4.01', name: 'Tham gia theo dõi, chứng kiến công tác công khai trong nhà trường khi được phân công; phối hợp đối chiếu số liệu thi đua, khen thưởng, kỷ luật học sinh', assigned: 3.5, mc: 'BienBanCongKhai_DoiChieuThiDua' },
    { axis: 'T4', code: 'PBT4.02', name: 'Quản lý, ghi chép đầy đủ sổ biên bản họp BCH, sổ trực tuần, hồ sơ các phong trào và theo dõi bảo quản trang thiết bị âm thanh, khánh tiết, dụng cụ hoạt động Đoàn', assigned: 3.5, mc: 'SoBienBanBCH_SoMuonTraDungCu' },
    { axis: 'T4', code: 'PBT4.03', name: 'Giám sát an toàn cho học sinh trong các buổi tập luyện văn nghệ, thi đấu TDTT, hoạt động ngoại khóa và trực cổng kiểm tra ATGT đầu/cuối buổi học', assigned: 3, mc: 'LichTrucATGT_GiamSatNgoaiKhoa' },
    { axis: 'T5', code: 'PBT5.01', name: 'Vận hành công cụ số hóa chấm điểm thi đua lớp, tổng hợp kết quả nề nếp trực tuyến, cập nhật dữ liệu đoàn viên số và ứng dụng CNTT trong giảng dạy', assigned: 4, mc: 'HeThongChamThiDuaSo_DoanVien' },
    { axis: 'T5', code: 'PBT5.02', name: 'Triển khai truyền thông trực quan (ảnh, tin bài, poster, video) cho các hoạt động CLB, ngoại khóa; tham gia sáng kiến kinh nghiệm hoặc giải pháp cải tiến giáo dục', assigned: 4, mc: 'AnPhamTruyenThong_HoSoSangKien' },
    { axis: 'T6', code: 'PBT6.01', name: 'Phối hợp Bí thư Đoàn kiểm tra việc thực hiện nề nếp, sinh hoạt chi đoàn và chuẩn bị hồ sơ minh chứng công tác Đoàn phục vụ kiểm tra nội bộ, kiểm định chất lượng', assigned: 2, mc: 'BienBanKiemTra_MinhChungKDCL' },
    { axis: 'T6', code: 'PBT6.02', name: 'Phối hợp tổ chức các hoạt động tình nguyện, vệ sinh môi trường, đền ơn đáp nghĩa, giao lưu thanh niên cùng tổ chức Đoàn địa phương và các đơn vị bạn', assigned: 2, mc: 'KeHoach_KetQua_HoatDongTinhNguyen' },
    { axis: 'T6', code: 'PBT6.03', name: 'Tổng hợp số liệu, hỗ trợ Bí thư Đoàn lập các báo cáo định kỳ, báo cáo chuyên đề và báo cáo đột xuất về nề nếp, phong trào, CLB gửi Ban Giám hiệu và Đoàn cấp trên', assigned: 1.5, mc: 'BangSoLieu_DuThaoBaoCaoDoan' },
    { axis: 'T6', code: 'PBT6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo sự phân công của Ban Giám hiệu và Bí thư Đoàn trường', assigned: 1.5, mc: 'PhieuGiaoViec_DotXuat_PBT' },
  ],
  CNTT: [
    { axis: 'T1', code: 'CNTT1.01', name: 'Thực hiện nhiệm vụ giảng dạy bộ môn theo định mức tiết dạy (đã giảm trừ kiêm nhiệm); xây dựng kế hoạch bài dạy, kiểm tra đánh giá và cập nhật học bạ điện tử', assigned: 8.5, mc: 'TKB_GiaoAn_SoDiem_VnEdu' },
    { axis: 'T1', code: 'CNTT1.02', name: 'Quản lý, vận hành ổn định hạ tầng kỹ thuật CNTT, hệ thống mạng, Website trường, email chung và các phần mềm dùng chung (VnEdu, CSDL ngành, quản lý thi, học bạ số...)', assigned: 8.5, mc: 'NhatKyVanHanh_Website_VnEdu' },
    { axis: 'T1', code: 'CNTT1.03', name: 'Tham mưu xây dựng và tổ chức thực hiện kế hoạch chuyển đổi số, ứng dụng CNTT năm học; cập nhật, rà soát đồng bộ hồ sơ CBGVNV, học sinh và thông tin nhà trường trên CSDL toàn ngành', assigned: 8, mc: 'KeHoachCDS_DoiSoatCSDLNganh' },
    { axis: 'T2', code: 'CNTT2.01', name: 'Hỗ trợ kỹ thuật các kỳ thi, kiểm tra định kỳ, tuyển sinh lớp 10, thi tốt nghiệp THPT; tổ chức xuất dữ liệu, in ấn học bạ, sổ điểm, sổ đăng bộ từ phần mềm VnEdu theo phân công', assigned: 5, mc: 'DuLieuKyThi_BanGiaoHocBaSoDiem' },
    { axis: 'T2', code: 'CNTT2.02', name: 'Hỗ trợ giáo viên và học sinh ứng dụng CNTT, học liệu số, trí tuệ nhân tạo (AI) trong dạy học, thiết kế bài giảng điện tử và tham gia các cuộc thi về CNTT, STEM, KHKT', assigned: 5, mc: 'TaiLieuHuongDanAI_SanPhamDuThi' },
    { axis: 'T3', code: 'CNTT3.01', name: 'Tham gia xây dựng quy chế, quy trình, tài liệu hướng dẫn kỹ thuật; tổ chức tập huấn, bồi dưỡng kỹ năng số, khai thác phần mềm quản lý và dịch vụ công trực tuyến cho CBGVNV, học sinh', assigned: 3.5, mc: 'TaiLieuKyThuat_TapHuanKyNangSo' },
    { axis: 'T3', code: 'CNTT3.02', name: 'Phối hợp chặt chẽ với PHT phụ trách CNTT (bà Nguyễn Thị Nhàn), các tổ chuyên môn, văn thư, kế toán và thiết bị trong đồng bộ dữ liệu, vận hành các kênh truyền thông số', assigned: 3.5, mc: 'NhatKyHoTroKyThuat_XacNhanPHT' },
    { axis: 'T3', code: 'CNTT3.03', name: 'Tham gia sinh hoạt tổ chuyên môn; chủ động tập huấn, tự bồi dưỡng nâng cao trình độ giảng dạy (Bậc 3/Bậc 4) và cập nhật công nghệ, an toàn thông tin mới', assigned: 3, mc: 'SoSHCM_ChungNhanTapHuanCDS' },
    { axis: 'T4', code: 'CNTT4.01', name: 'Kiểm tra, kiểm định, đánh giá tính tuân thủ quy định về CNTT và an toàn thông tin; quản trị phân quyền tài khoản, sao lưu định kỳ dữ liệu chuyên ngành của nhà trường', assigned: 4, mc: 'NhatKySaoLuu_PhanQuyen_ATTT' },
    { axis: 'T4', code: 'CNTT4.02', name: 'Theo dõi hiện trạng thiết bị CNTT (máy chủ, thiết bị mạng, phòng máy tính, máy chiếu/tivi thông minh...); kịp thời tham mưu phương án bảo trì, sửa chữa, nâng cấp', assigned: 3, mc: 'SoTheoDoiThietBiCNTT_DeXuatSC' },
    { axis: 'T4', code: 'CNTT4.03', name: 'Quản lý, lưu trữ bảo mật hồ sơ kỹ thuật hệ thống, thông tin tên miền/tài khoản quản trị, chữ ký số tập trung và nhật ký xử lý sự cố CNTT', assigned: 3, mc: 'HoSoKyThuatHeThong_QuanLyTK' },
    { axis: 'T5', code: 'CNTT5.01', name: 'Nghiên cứu, đề xuất và triển khai ứng dụng các giải pháp số, công cụ tự động hóa, bảng theo dõi số phục vụ điều hành, quản trị dữ liệu và dạy học trong nhà trường', assigned: 4, mc: 'CongCuSoTuDongHoa_BaoCaoHieuQua' },
    { axis: 'T5', code: 'CNTT5.02', name: 'Thực hiện sáng kiến kinh nghiệm hoặc đề tài/chuyên đề ứng dụng CNTT, chuyển đổi số trong dạy học và quản lý giáo dục', assigned: 4, mc: 'HoSoSangKien_ChuyenDeCNTT' },
    { axis: 'T6', code: 'CNTT6.01', name: 'Phối hợp kiểm tra nội bộ mảng CNTT – chuyển đổi số và chuẩn bị đầy đủ hồ sơ minh chứng tiêu chuẩn ứng dụng CNTT phục vụ tự đánh giá, kiểm định chất lượng', assigned: 2, mc: 'BienBanKTNB_MinhChungCDS' },
    { axis: 'T6', code: 'CNTT6.02', name: 'Tham gia thực hiện nhiệm vụ phối hợp về an ninh mạng theo quy định/yêu cầu cơ quan có thẩm quyền; bảo đảm kỹ thuật cho các hội nghị, tập huấn trực tuyến của trường', assigned: 2, mc: 'PhoiHopAnNinhMang_TrucHoiNghi' },
    { axis: 'T6', code: 'CNTT6.03', name: 'Thực hiện chế độ báo cáo định kỳ, đột xuất về ứng dụng CNTT, mức độ chuyển đổi số và thống kê dữ liệu trên hệ thống của Sở GD&ĐT', assigned: 1.5, mc: 'BaoCaoMucDoCDS_SoGDDT' },
    { axis: 'T6', code: 'CNTT6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng và Phó Hiệu trưởng phụ trách', assigned: 1.5, mc: 'PhieuGiaoViec_DotXuat_CNTT' },
  ],
  TU_VAN_HS: [
    { axis: 'T1', code: 'TVHS1.01', name: 'Thực hiện nhiệm vụ giảng dạy bộ môn theo định mức tiết dạy (đã giảm trừ kiêm nhiệm); xây dựng kế hoạch bài dạy, kiểm tra đánh giá và cập nhật học bạ điện tử', assigned: 8.5, mc: 'TKB_GiaoAn_SoDiem_VnEdu' },
    { axis: 'T1', code: 'TVHS1.02', name: 'Lập kế hoạch công tác tư vấn học sinh và công tác xã hội trường học hàng năm trình cấp có thẩm quyền phê duyệt; tổ chức triển khai theo đúng lộ trình', assigned: 8.5, mc: 'KeHoachTuVanHS_LichTrucPhongTV' },
    { axis: 'T1', code: 'TVHS1.03', name: 'Tổ chức thực hiện hoạt động tư vấn học sinh toàn diện (bao gồm tư vấn chủ động theo chuyên đề và tư vấn cá nhân/nhóm theo nhu cầu của học sinh, phụ huynh)', assigned: 8, mc: 'SoTrucTuVan_HoSoCaTuVan' },
    { axis: 'T2', code: 'TVHS2.01', name: 'Phối hợp với giáo viên, Đoàn trường, nhân viên nhà trường tổ chức tọa đàm, chuyên đề tư vấn tâm lý lứa tuổi, kỹ năng sống, chọn tổ hợp môn, định hướng nghề nghiệp, phòng ngừa bạo lực học đường và xâm hại', assigned: 5, mc: 'KeHoach_TaiLieu_ChuyenDeTuVan' },
    { axis: 'T2', code: 'TVHS2.02', name: 'Thực hiện sàng lọc, phát hiện sớm và tổ chức hỗ trợ kịp thời học sinh gặp khó khăn tâm lý, áp lực học tập, hoàn cảnh đặc biệt hoặc có nguy cơ vi phạm nội quy, bỏ học', assigned: 5, mc: 'PhieuKhaoSatSangLoc_HoSoHoTro' },
    { axis: 'T3', code: 'TVHS3.01', name: 'Phối hợp chặt chẽ với GVCN, giáo viên bộ môn, cha mẹ học sinh và Ban Giám hiệu trong theo dõi, thống nhất biện pháp đồng hành hỗ trợ học sinh', assigned: 3.5, mc: 'SoPhoiHopGVCN_PhuHuynh' },
    { axis: 'T3', code: 'TVHS3.02', name: 'Xây dựng tài liệu, chương trình bồi dưỡng/chia sẻ chuyên môn ngắn cho GVCN và lực lượng hỗ trợ về kỹ năng lắng nghe, nhận diện và hỗ trợ tâm lý học sinh', assigned: 3.5, mc: 'TaiLieuChiaSe_ChuyenDeGVCN' },
    { axis: 'T3', code: 'TVHS3.03', name: 'Tham gia sinh hoạt tổ chuyên môn; hoàn thành các chương trình bồi dưỡng, tự học, tự bồi dưỡng nâng cao năng lực giảng dạy và nghiệp vụ tư vấn học sinh', assigned: 3, mc: 'ChungNhanBoiDuongTuVan_SoTuHoc' },
    { axis: 'T4', code: 'TVHS4.01', name: 'Quản lý, theo dõi đầy đủ hệ thống hồ sơ, sổ sách liên quan đến công tác tư vấn học sinh và công tác xã hội trường học theo quy định', assigned: 3.5, mc: 'DanhMucHoSoTuVan_SoTheoDoiCa' },
    { axis: 'T4', code: 'TVHS4.02', name: 'Tuân thủ tuyệt đối quy định bảo mật thông tin cá nhân, đời tư, hồ sơ tâm lý của học sinh và phụ huynh; bảo quản cơ sở vật chất phòng tư vấn thân thiện, riêng tư', assigned: 3.5, mc: 'NoiQuyPhongTV_BaoMatHoSo' },
    { axis: 'T4', code: 'TVHS4.03', name: 'Tham mưu phương án ứng phó, phòng ngừa rủi ro khủng hoảng tâm lý, bạo lực học đường, an toàn không gian mạng; kịp thời đề xuất kết nối chuyển gửi chuyên gia khi vượt thẩm quyền', assigned: 3, mc: 'QuyTrinhUngPho_ChuyenGuiChuyenGia' },
    { axis: 'T5', code: 'TVHS5.01', name: 'Xây dựng và duy trì kênh tiếp nhận nhu cầu, đặt lịch và tư vấn trực tuyến an toàn, bảo mật (hòm thư số, biểu mẫu trực tuyến, góc tư vấn số) hỗ trợ học sinh, phụ huynh', assigned: 4, mc: 'HomThuTuVanSo_ThongKePhanHoi' },
    { axis: 'T5', code: 'TVHS5.02', name: 'Ứng dụng CNTT trong khảo sát nhu cầu tâm lý – hướng nghiệp học sinh, phân tích dữ liệu khảo sát; thực hiện sáng kiến kinh nghiệm/giải pháp cải tiến trong giảng dạy hoặc tư vấn', assigned: 4, mc: 'BaoCaoKhaoSatSo_HoSoSangKien' },
    { axis: 'T6', code: 'TVHS6.01', name: 'Phối hợp kiểm tra nội bộ công tác tư vấn – công tác xã hội trường học và hoàn thiện bộ hồ sơ minh chứng phục vụ tự đánh giá, kiểm định chất lượng', assigned: 2, mc: 'BienBanKTNB_MinhChungTuVan' },
    { axis: 'T6', code: 'TVHS6.02', name: 'Phối hợp với các tổ chức, cơ quan địa phương (Công an xã, Trạm Y tế, Hội Phụ nữ, cơ sở tư vấn chuyên môn) trong công tác bảo vệ trẻ em, phòng ngừa tệ nạn và công tác xã hội', assigned: 2, mc: 'BienBanPhoiHop_BaoVeTreEm' },
    { axis: 'T6', code: 'TVHS6.03', name: 'Thực hiện đầy đủ, đúng hạn chế độ báo cáo định kỳ, thường xuyên và đột xuất về công tác tư vấn học sinh, công tác xã hội gửi PHT phụ trách, Hiệu trưởng và Sở GD&ĐT', assigned: 1.5, mc: 'BaoCaoTuVanHocSinh_DinhKy' },
    { axis: 'T6', code: 'TVHS6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng và Phó Hiệu trưởng phụ trách', assigned: 1.5, mc: 'PhieuGiaoViec_DotXuat_TVHS' },
  ],
};

function getConcurrentCatalogForStaff(staff) {
  if (!staff) return null;
  // 1. GV kiêm Bí thư Đoàn trường: Đoàn Văn Ngư (id: 4)
  if (staff.id === 4) return CONCURRENT_TEACHER_CATALOG.BI_THU_DOAN;
  // 2. GV kiêm Phó Bí thư Đoàn trường: Trần Thị Thanh Thúy (id: 44)
  if (staff.id === 44) return CONCURRENT_TEACHER_CATALOG.PHO_BI_THU_DOAN;
  // 3. GV kiêm nhiệm Công nghệ thông tin: Hoàng Quốc Việt (id: 56)
  if (staff.id === 56) return CONCURRENT_TEACHER_CATALOG.CNTT;
  // 4. GV kiêm nhiệm Tư vấn học sinh: Nguyễn Như Quỳnh (id: 18), Vũ Thị Hiền (id: 76)
  if (staff.id === 18 || staff.id === 76) return CONCURRENT_TEACHER_CATALOG.TU_VAN_HS;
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
  { id: 53, classesText: 'Tin học: 10A3, 10A4, 11A3, 12A3, 12A5; Chuyên đề AI: 12A1, 12A2, 12A3, 12A4, 12A5 (5 lớp)', weeklyPeriods: 15, isHomeroom: false, homeroomClass: '', extraTask: 'Công tác Giáo vụ (4t) & Thư ký Hội đồng' },
  { id: 54, classesText: 'Tin học: 10A5, 10A11, 11A11, 12A10; Chuyên đề AI: 10A9, 10A10, 10A11, 12A6 (4 lớp); Tr.N: 10A10', weeklyPeriods: 15, isHomeroom: false, homeroomClass: '', extraTask: 'Phụ trách CLB (1t), Hồ sơ CM & KTNT (0.5t), Con nhỏ (3t)' },
  { id: 55, classesText: 'Tin học: 10A2, 10A6, 11A4, 12A7, 12A11; Chuyên đề AI: 10A1–10A8 (8 lớp); Tr.N: 12A1', weeklyPeriods: 19, isHomeroom: false, homeroomClass: '', extraTask: '' },
  { id: 56, classesText: 'Tin học: 10A1, 11A1, 12A1, 12A2; Chuyên đề AI: 12A7, 12A8, 12A9, 12A10, 12A11 (5 lớp)', weeklyPeriods: 15, isHomeroom: false, homeroomClass: '', extraTask: 'Phó Tổ trưởng CM (1t), CNTT (3t), Bồi dưỡng HSG (2t)' },
  { id: 57, classesText: 'Tin học: 10A10, 11A2, 12A4, 12A6; Chuyên đề AI: 11A1–11A11 (11 lớp)', weeklyPeriods: 19, isHomeroom: true, homeroomClass: '10A10', extraTask: 'Hướng dẫn Dự án STEM cấp Tỉnh (QĐ 238/QĐ-THPTNT: Xây dựng ứng dụng web Quản lí nề nếp - thi đua các lớp với sự hỗ trợ của AI — HS Vũ Thanh Hà 12A1, Nguyễn Trường Sơn 12A2)' },
  { id: 66, classesText: 'Ngữ văn: 11A7, 12A2, 12A6; KHKT, GDĐP', weeklyPeriods: 9, isHomeroom: true, homeroomClass: '12A6', extraTask: 'Tổ trưởng CM Ngữ văn (3t), Hướng dẫn Dự án KHKT cấp Tỉnh (QĐ 238/QĐ-THPTNT: Đề tài "Lạm dụng chatbot AI trong học tập và chia sẻ cảm xúc..." — HS Nguyễn Gia Bảo 12A2, Ngô Phương Thảo 11A1), GDĐP (0.2t)' },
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
  { id: 29, classesText: 'Vật lí: 10A1, 12A2, 12A4; HĐTN 01 lớp, GDĐP', weeklyPeriods: 9, isHomeroom: true, homeroomClass: '12A4', extraTask: 'HĐTN 01 lớp (3t), GDĐP (0.2t)' },
  { id: 4, classesText: 'Công nghệ: 12A9, 12A10', weeklyPeriods: 4, isHomeroom: false, homeroomClass: '', extraTask: 'Bí thư Đoàn trường (14.5t)' },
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
  { id: 44, classesText: 'GDTC: 11A10, 12A1, 12A7', weeklyPeriods: 6, isHomeroom: false, homeroomClass: '', extraTask: 'Phó Bí thư Đoàn trường (8.5t), Phụ trách CLB (1.01t)' },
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
// TẠO DỮ LIỆU MẪU BÁM SÁT ĐẦY ĐỦ 16 DANH MỤC VỊ TRÍ VIỆC LÀM (84 CBGV & 07 TỔ)
// ============================================================================

function mapCatalogToQuarterTasks(staff, q, tier, catalog, customizer = null) {
  return catalog.map((item, idx) => {
    const finalName = customizer ? customizer(item, idx) : item.name;
    return {
      id: `${staff.id}_q${q}_${item.code}`,
      axis: item.axis,
      code: item.code,
      name: finalName,
      assigned: item.assigned,
      suggestedEvidence: item.mc,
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
      selfSL: 0,
      selfCL: 0,
      selfTD: 0,
      evalSL: 0,
      evalCL: 0,
      evalTD: 0,
      note: '',
    };
  });
}

function buildTasksForStaff(staff, q, tier, isHomeroom = false, homeroomClass = '', teachingInfo = null) {
  // 1. Nhóm Tổ Văn phòng & Hỗ trợ (08 vị trí: Kế toán, Thiết bị TN, Y tế, Văn thư-Thủ quỹ, Bảo vệ x2, Phục vụ, Thư viện)
  const officeCatalog = getOfficeCatalogForStaff(staff);
  if (officeCatalog) {
    return mapCatalogToQuarterTasks(staff, q, tier, officeCatalog);
  }

  // 2. Nhóm Giáo viên kiêm nhiệm đặc thù (04 vị trí: Bí thư Đoàn, Phó BT Đoàn, CNTT, Tư vấn học sinh)
  const concurrentCatalog = getConcurrentCatalogForStaff(staff);
  if (concurrentCatalog) {
    const classSuffix = teachingInfo?.classesText
      ? ` [${teachingInfo.classesText}${teachingInfo.weeklyPeriods ? ` — ${teachingInfo.weeklyPeriods} tiết/tuần` : ''}${isHomeroom && homeroomClass ? `; GVCN lớp ${homeroomClass}` : ''}]`
      : '';
    return mapCatalogToQuarterTasks(staff, q, tier, concurrentCatalog, (item, idx) =>
      idx === 0 && classSuffix ? `${item.name}${classSuffix}` : item.name
    );
  }

  // 3. Nhóm Viên chức Quản lý (Hiệu trưởng, Phó Hiệu trưởng, Tổ trưởng CM, Phó Tổ trưởng CM)
  if (staff.group === 0 || staff.group === 1) {
    const classSuffix = teachingInfo?.classesText ? ` [${teachingInfo.classesText}]` : '';
    const hrSuffix = isHomeroom && homeroomClass ? ` + GVCN lớp ${homeroomClass}` : '';
    const extraSuffix = teachingInfo?.extraTask ? ` (Phân công: ${teachingInfo.extraTask})` : '';
    if (staff.role.includes('Tổ trưởng')) {
      return mapCatalogToQuarterTasks(staff, q, tier, CORE_ROLE_CATALOG.TO_TRUONG_CM, (item) => {
        if (item.code === 'TT1.03' && (classSuffix || hrSuffix)) return `${item.name}${classSuffix}${hrSuffix}`;
        if (item.code === 'TT3.01' && extraSuffix) return `${item.name}${extraSuffix}`;
        return item.name;
      });
    }
    if (staff.role.includes('Phó Tổ trưởng')) {
      return mapCatalogToQuarterTasks(staff, q, tier, CORE_ROLE_CATALOG.PHO_TO_TRUONG_CM, (item) =>
        item.code === 'TP1.01' && (classSuffix || hrSuffix) ? `${item.name}${classSuffix}${hrSuffix}` : item.name
      );
    }
    return mapCatalogToQuarterTasks(staff, q, tier, CORE_ROLE_CATALOG.PHO_HIEU_TRUONG, (item) =>
      item.code === 'QL1.03' && classSuffix ? `${item.name}${classSuffix}` : item.name
    );
  }

  // 4. Nhóm Giáo viên THPT (Nhóm 2): Phân tách chuẩn bộ danh mục cho GV có làm GVCN vs GV không làm GVCN
  const classDetail = teachingInfo?.classesText
    ? ` [${teachingInfo.classesText}${teachingInfo.weeklyPeriods ? ` — ${teachingInfo.weeklyPeriods} tiết/tuần` : ''}]`
    : '';
  const extraDetail = teachingInfo?.extraTask ? ` (Kiêm nhiệm: ${teachingInfo.extraTask})` : '';

  if (isHomeroom) {
    return mapCatalogToQuarterTasks(staff, q, tier, CORE_ROLE_CATALOG.GV_CO_GVCN, (item) => {
      if (item.code === 'GVCN1.01' && classDetail) return `${item.name}${classDetail}`;
      if (item.code === 'GVCN1.02' && homeroomClass) return `${item.name} [Lớp ${homeroomClass}]`;
      if (item.code === 'GVCN3.01' && extraDetail) return `${item.name}${extraDetail}`;
      return item.name;
    });
  }

  return mapCatalogToQuarterTasks(staff, q, tier, CORE_ROLE_CATALOG.GV_KHONG_GVCN, (item) => {
    if (item.code === 'GV1.01' && classDetail) return `${item.name}${classDetail}`;
    if (item.code === 'GV3.01' && extraDetail) return `${item.name}${extraDetail}`;
    return item.name;
  });
}

// ============================================================================
// ĐỊNH NGHĨA TIÊU CHÍ CHUNG (PHỤ LỤC 2) & TIÊU CHÍ TỔ (PHỤ LỤC 1)
// ============================================================================

const CRITERIA_A_DEF = [
  {
    group: 'Nhóm 1. Phẩm chất chính trị, phẩm chất đạo đức và ý thức kỷ luật, kỷ cương (10đ)',
    maxGroup: 10,
    items: [
      { key: '1a', label: 'Chấp hành đường lối, chủ trương của Đảng, chính sách, pháp luật của Nhà nước và quy định của đơn vị', max: 1 },
      { key: '1b', label: 'Có lập trường chính trị vững vàng; giữ gìn phẩm chất đạo đức, lối sống lành mạnh; không suy thoái', max: 1 },
      { key: '1c', label: 'Thực hiện đúng chuẩn mực đạo đức nhà giáo, đạo đức nghề nghiệp; trung thực, khách quan, công bằng', max: 1 },
      { key: '1d', label: 'Không tham nhũng, tiêu cực, lãng phí; không lợi dụng vị trí công tác để vụ lợi (dạy thêm, thu chi trái QĐ)', max: 1 },
      { key: '1đ', label: 'Có tinh thần đoàn kết, hợp tác trong công tác', max: 1 },
      { key: '1e', label: 'Có tinh thần tự phê bình và phê bình; chủ động nhận diện hạn chế và khắc phục', max: 1 },
      { key: '1g', label: 'Chấp hành sự phân công của tổ chức; thực hiện đầy đủ chức trách, nhiệm vụ', max: 1 },
      { key: '1h', label: 'Thực hiện các quy định, quy chế, nội quy của Trường (giờ giấc, hồ sơ, quy tắc ứng xử)', max: 1 },
      { key: '1i', label: 'Thực hiện kê khai và công khai tài sản, thu nhập theo quy định (không thuộc diện kê khai tính điểm tối đa)', max: 1 },
      { key: '1k', label: 'Báo cáo đầy đủ, trung thực, chính xác với cấp trên khi được yêu cầu', max: 1 },
    ],
  },
  {
    group: 'Nhóm 2. Năng lực chuyên môn, nghiệp vụ; trách nhiệm; thái độ phục vụ; phối hợp (10đ)',
    maxGroup: 10,
    items: [
      { key: '2a', label: 'Năng lực chuyên môn, nghiệp vụ theo yêu cầu của vị trí việc làm, chuẩn nghề nghiệp', max: 3 },
      { key: '2b', label: 'Khả năng đáp ứng nhiệm vụ thường xuyên và đột xuất', max: 2 },
      { key: '2c', label: 'Tinh thần trách nhiệm trong thực hiện nhiệm vụ', max: 3 },
      { key: '2d', label: 'Thái độ phục vụ học sinh, cha mẹ học sinh, người học và khả năng phối hợp với đồng nghiệp', max: 2 },
    ],
  },
  {
    group: 'Nhóm 3. Năng lực đổi mới, sáng tạo; dám nghĩ, dám làm, dám chịu trách nhiệm (10đ)',
    maxGroup: 10,
    items: [
      { key: '3a', label: 'Có sản phẩm, giải pháp đột phá, sáng tạo mang lại giá trị, hiệu quả thiết thực (chấm theo Bảng 2.3)', max: 4, isInnovation: true },
      { key: '3b', label: 'Chịu trách nhiệm trước kết quả công việc; chủ động nhận trách nhiệm khi có sai sót', max: 3 },
      { key: '3c', label: 'Chủ động đề xuất, quyết định trong phạm vi nhiệm vụ được giao; tiên phong thực hiện nhiệm vụ mới, khó', max: 3 },
    ],
  },
];

const LEVEL_MULTIPLIER = {
  'Tốt': 1.0,
  'Khá': 0.75,
  'Đạt': 0.5,
  'Chưa đạt': 0,
};

const INNOVATION_OPTIONS = [
  { value: 4, label: '4,00đ – Sáng kiến cấp Tỉnh/Sở GD&ĐT công nhận hoặc giải pháp HT công nhận toàn Trường' },
  { value: 3, label: '3,00đ – Giải pháp áp dụng hiệu quả trong tổ, được Tổ trưởng xác nhận bằng văn bản' },
  { value: 2, label: '2,00đ – Có cải tiến cách làm, sản phẩm mới được tổ ghi nhận tại biên bản sinh hoạt' },
  { value: 1, label: '1,00đ – Có đề xuất cải tiến bằng văn bản nhưng chưa được áp dụng' },
  { value: 0, label: '0,00đ – Không có đề xuất/cải tiến' },
];

const DEPT_A_DEF = [
  { key: 'A1.1', group: 'A1', label: 'Chấp hành chủ trương, pháp luật, quy định chuyên ngành; nội quy, quy chế của Trường', max: 2 },
  { key: 'A1.2', group: 'A1', label: 'Thực hiện chỉ đạo, điều hành của Hiệu trưởng, cấp trên', max: 2 },
  { key: 'A1.3', group: 'A1', label: 'Tham gia xây dựng kế hoạch phát triển; lập kế hoạch của tổ đúng hạn', max: 2 },
  { key: 'A1.4', group: 'A1', label: 'Tổ chức thực hiện, kiểm tra, điều chỉnh kế hoạch của tổ', max: 2 },
  { key: 'A1.5', group: 'A1', label: 'Nhận diện yêu cầu mới, chủ động thích ứng (chương trình, thi, tuyển sinh, chuyển đổi số)', max: 2 },
  { key: 'A2.1', group: 'A2', label: 'Tham mưu phân công nhiệm vụ hợp lý; tham gia đánh giá viên chức đúng quy trình', max: 2 },
  { key: 'A2.2', group: 'A2', label: 'Xây dựng môi trường làm việc chuyên nghiệp, minh bạch, công khai trong tổ', max: 2 },
  { key: 'A2.3', group: 'A2', label: 'Bồi dưỡng, hỗ trợ chuyên môn cho thành viên', max: 2 },
  { key: 'A2.4', group: 'A2', label: 'Phối hợp với các tổ, bộ phận; đoàn kết nội bộ', max: 2 },
  { key: 'A2.5', group: 'A2', label: 'Kỷ luật, kỷ cương; chế độ sinh hoạt tổ (CM ≥ 1 lần/2 tuần; VP ≥ 1 lần/tháng)', max: 2 },
  { key: 'A3.1', group: 'A3', label: 'Giải quyết công việc, phục vụ học sinh, cha mẹ học sinh đúng quy trình, thời hạn', max: 2 },
  { key: 'A3.2', group: 'A3', label: 'Ứng dụng công nghệ thông tin, quản lý dữ liệu (sổ điểm, học bạ, hồ sơ điện tử)', max: 2 },
  { key: 'A3.3', group: 'A3', label: 'Rà soát, kiến nghị cải tiến quy chế, quy trình nội bộ', max: 2 },
  { key: 'A3.4', group: 'A3', label: 'Xác định biện pháp khắc phục hạn chế đã được chỉ ra', max: 2 },
  { key: 'A3.5', group: 'A3', label: 'Thực hiện, kiểm tra kết quả khắc phục', max: 2 },
];

const CM_DEPT_TASKS = [
  { code: 'CM01', name: 'Xây dựng kế hoạch giáo dục của tổ; tham gia kế hoạch Trường; đề xuất phân công CM', product: 'Kế hoạch giáo dục tổ theo khối lớp; phương án phân công', c25: 2, c30: 2 },
  { code: 'CM02', name: 'Dạy học môn học, chuyên đề học tập và hoạt động giáo dục theo phân công', product: 'Số tiết, nội dung thực hiện; kết quả học tập', c25: 6, c30: 8 },
  { code: 'CM03', name: 'Kiểm tra, đánh giá; cập nhật, phân tích kết quả môn học', product: 'Ma trận, đặc tả, đề, đáp án; sổ điểm điện tử', c25: 3, c30: 4 },
  { code: 'CM04', name: 'Hỗ trợ học sinh chưa đáp ứng yêu cầu cần đạt', product: 'Danh sách, buổi hỗ trợ; kết quả trước và sau hỗ trợ', c25: 2, c30: 3 },
  { code: 'CM05', name: 'Ôn tập lớp 12 theo kế hoạch được giao', product: 'Nội dung, học liệu, buổi ôn; kết quả khảo sát điều chỉnh', c25: 2, c30: 3 },
  { code: 'CM06', name: 'Bồi dưỡng học sinh giỏi; hướng dẫn nghiên cứu KHKT (nếu được giao)', product: 'Chương trình bồi dưỡng; kết quả khảo sát, kết quả thi', c25: 2, c30: 2 },
  { code: 'CM07', name: 'Sinh hoạt chuyên môn, nghiên cứu bài học (ít nhất 01 lần/02 tuần)', product: 'Nội dung trao đổi; bài học nghiên cứu; kết luận và kết quả áp dụng', c25: 2, c30: 2 },
  { code: 'CM08', name: 'Bồi dưỡng, hỗ trợ đồng nghiệp; vận dụng kết quả bồi dưỡng', product: 'Kết quả bồi dưỡng; học liệu, cách tổ chức dạy học áp dụng', c25: 1, c30: 1 },
  { code: 'CM09', name: 'Đề xuất, khai thác học liệu, thiết bị dạy học, học liệu số', product: 'Danh mục đề xuất; kế hoạch, sổ sử dụng thiết bị', c25: 1, c30: 1 },
  { code: 'CM10', name: 'Phối hợp giáo dục học sinh, hoạt động trải nghiệm, hướng nghiệp theo phân công', product: 'Nội dung, kết quả phần việc; thông tin chuyển GVCN', c25: 1, c30: 1 },
  { code: 'CM11', name: 'Tham gia đánh giá GV theo chuẩn nghề nghiệp; theo dõi, đánh giá viên chức của tổ', product: 'Ý kiến, dữ liệu kiểm chứng; điểm quý đã chấm', c25: 1, c30: 1 },
  { code: 'CM12', name: 'Thư viện, thiết bị, thí nghiệm, tư vấn học sinh theo phân công', product: 'Thiết bị bàn giao; tài liệu phục vụ; ca tư vấn thực hiện', c25: 2, c30: 2 },
];

const VP_DEPT_TASKS = [
  { code: 'VP01', name: 'Lập kế hoạch hoạt động và tổ chức sinh hoạt tổ (ít nhất 01 lần/tháng)', product: 'Kế hoạch tuần, tháng, học kỳ, năm; kết luận sinh hoạt', c25: 2, c30: 2 },
  { code: 'VP02', name: 'Tiếp nhận, đăng ký, chuyển giao, phát hành văn bản; quản lý con dấu, ký số', product: 'Văn bản đến chuyển đúng nơi; văn bản đi tra cứu được', c25: 4, c30: 5 },
  { code: 'VP03', name: 'Lập, thu nhận, giao nộp, bảo quản hồ sơ và lưu trữ', product: 'Danh mục hồ sơ; hồ sơ giao nộp, sắp xếp, tra cứu', c25: 3, c30: 4 },
  { code: 'VP04', name: 'Giáo vụ; phối hợp tổ chức kiểm tra, thi, tuyển sinh lớp 10', product: 'Hồ sơ tuyển sinh, chuyển trường, học bạ; tài liệu thi', c25: 3, c30: 4 },
  { code: 'VP05', name: 'Nghiệp vụ kế toán; tham mưu hồ sơ tài chính theo phân công', product: 'Chứng từ, sổ sách, báo cáo tài chính đối chiếu khớp', c25: 2, c30: 2 },
  { code: 'VP06', name: 'Nghiệp vụ thủ quỹ', product: 'Chứng từ thu, chi; sổ quỹ; biên bản kiểm kê quỹ', c25: 1, c30: 1 },
  { code: 'VP07', name: 'Tổng hợp thống kê, rà soát dữ liệu; cập nhật cơ sở dữ liệu ngành', product: 'Báo cáo, biểu số liệu chuẩn xác trên CSDL ngành', c25: 2, c30: 3 },
  { code: 'VP08', name: 'Y tế trường học; tư vấn học sinh, hỗ trợ giáo dục hòa nhập theo phân công', product: 'Hồ sơ chăm sóc sức khỏe, sơ cứu, vệ sinh học đường', c25: 2, c30: 2 },
  { code: 'VP09', name: 'Hỗ trợ công nghệ thông tin, chuyển đổi số, xử lý sự cố', product: 'Tài khoản, thiết bị, phần mềm được hỗ trợ, xử lý', c25: 1, c30: 1 },
  { code: 'VP10', name: 'Thư viện; thiết bị, thí nghiệm; phòng học bộ môn; theo dõi tài sản được giao', product: 'Tài liệu tra cứu; thiết bị thí nghiệm bàn giao; sổ tài sản', c25: 2, c30: 3 },
  { code: 'VP11', name: 'Bảo vệ, phục vụ, quản lý học sinh; bảo đảm nền nếp, an toàn', product: 'Ca trực 24/24, lượt phục vụ, đánh trống, bàn giao ca', c25: 2, c30: 2 },
  { code: 'VP12', name: 'Bồi dưỡng nghiệp vụ; tham gia đánh giá nhân sự hỗ trợ giáo dục', product: 'Nội dung bồi dưỡng vận dụng; ý kiến tham gia đánh giá', c25: 1, c30: 1 },
];

// ============================================================================
// HÀM TÍNH TOÁN KPI, ĐIỂM QUÝ, ĐIỂM NĂM & KHỞI TẠO DỮ LIỆU GỐC
// ============================================================================

function calcTaskKPI(task, mode = 'eval') {
  const hasEv = (Array.isArray(task.evidenceFiles) && task.evidenceFiles.length > 0) || Boolean(task.hasEvidence);
  if (!hasEv) {
    return { kpi: 0, achieved: 0, isOver: false };
  }
  const sl = Number(mode === 'self' ? task.selfSL : task.evalSL) || 0;
  const cl = Number(mode === 'self' ? task.selfCL : task.evalCL) || 0;
  const td = Number(mode === 'self' ? task.selfTD : task.evalTD) || 0;
  const kpi = +(sl * 0.2 + cl * 0.65 + td * 0.15).toFixed(2);
  const assigned = Number(task.assigned) || 0;
  const achieved = +((assigned * kpi) / 100).toFixed(2);
  const isOver = cl >= 100 || td >= 100;
  return { kpi, achieved, isOver };
}

function calcQuarterSummary(tasks = [], mode = 'eval') {
  let assignedTotal = 0;
  let achievedTotal = 0;
  let overCount = 0;
  let t1Incomplete = false;
  let hasZeroKPI = false;

  tasks.forEach((t) => {
    const a = Number(t.assigned) || 0;
    assignedTotal += a;
    const res = calcTaskKPI(t, mode);
    achievedTotal += res.achieved;
    if (res.isOver) overCount += 1;
    if (res.kpi === 0) {
      hasZeroKPI = true;
      if (t.axis === 'T1') t1Incomplete = true;
    }
  });

  assignedTotal = +assignedTotal.toFixed(2);
  achievedTotal = +achievedTotal.toFixed(2);

  let qRank = 'Không hoàn thành nhiệm vụ';
  if (achievedTotal >= 63) qRank = 'Hoàn thành xuất sắc nhiệm vụ';
  else if (achievedTotal >= 49) qRank = 'Hoàn thành tốt nhiệm vụ';
  else if (achievedTotal >= 35) qRank = 'Hoàn thành nhiệm vụ';

  return {
    assignedTotal,
    achievedTotal,
    overCount,
    totalCount: tasks.length,
    t1Incomplete,
    hasZeroKPI,
    qRank,
  };
}

function calcCriteriaAScore(criteriaA = {}, mode = 'eval') {
  let g1 = 0;
  let g2 = 0;
  let g3 = 0;
  let hasDatOrChuaDat = false;

  CRITERIA_A_DEF.forEach((grp, gIdx) => {
    grp.items.forEach((item) => {
      const entry = criteriaA[item.key] || {};
      let pts = 0;
      if (item.isInnovation) {
        const val = entry.innovationLevel !== undefined ? Number(entry.innovationLevel) : 3;
        pts = val;
        if (val < 2) hasDatOrChuaDat = true;
      } else {
        const lvl = (mode === 'self' ? entry.selfLevel : entry.evalLevel) || 'Tốt';
        const mult = LEVEL_MULTIPLIER[lvl] ?? 1;
        pts = +(item.max * mult).toFixed(2);
        if (lvl === 'Đạt' || lvl === 'Chưa đạt') hasDatOrChuaDat = true;
      }
      if (gIdx === 0) g1 += pts;
      else if (gIdx === 1) g2 += pts;
      else g3 += pts;
    });
  });

  g1 = +g1.toFixed(2);
  g2 = +g2.toFixed(2);
  g3 = +g3.toFixed(2);
  const totalA = +(g1 + g2 + g3).toFixed(2);
  return { totalA, g1, g2, g3, hasDatOrChuaDat };
}

function buildInitialState() {
  const excellentIds = new Set([1, 2, 3, 4, 19, 39, 45, 53, 56, 57, 60, 66, 77, 81, 18, 63, 71, 21, 12, 35, 48, 34, 41]);
  const staffRecords = {};

  STAFF_DATA.forEach((s) => {
    const pccm = APPENDIX_VII_PCCM[s.id] || {
      classesText: s.subject,
      weeklyPeriods: s.group === 2 ? 17 : 0,
      isHomeroom: false,
      homeroomClass: '',
      extraTask: '',
    };
    const tier = excellentIds.has(s.id) ? 'excellent' : 'good';

    const criteriaA = {};
    CRITERIA_A_DEF.forEach((grp) => {
      grp.items.forEach((it) => {
        if (it.isInnovation) {
          criteriaA[it.key] = {
            innovationLevel: tier === 'excellent' ? 4 : 3,
            note: tier === 'excellent' ? 'Có sáng kiến/giải pháp được công nhận áp dụng hiệu quả' : 'Giải pháp áp dụng hiệu quả trong tổ',
          };
        } else {
          criteriaA[it.key] = {
            selfLevel: 'Tốt',
            evalLevel: 'Tốt',
            note: '',
          };
        }
      });
    });

    staffRecords[s.id] = {
      isHomeroom: Boolean(pccm.isHomeroom),
      homeroomClass: pccm.homeroomClass || '',
      classesText: pccm.classesText || '',
      weeklyPeriods: pccm.weeklyPeriods || 0,
      extraTask: pccm.extraTask || '',
      quarters: {
        1: buildTasksForStaff(s, 1, tier, Boolean(pccm.isHomeroom), pccm.homeroomClass || '', pccm),
        2: buildTasksForStaff(s, 2, tier, Boolean(pccm.isHomeroom), pccm.homeroomClass || '', pccm),
        3: buildTasksForStaff(s, 3, tier, Boolean(pccm.isHomeroom), pccm.homeroomClass || '', pccm),
      },
      overrideQ: { 1: null, 2: null, 3: null },
      criteriaA,
      bm01: {
        strengths: 'Chấp hành nghiêm chủ trương, chính sách của Đảng, pháp luật Nhà nước và quy chế của Trường; hoàn thành đầy đủ, đúng tiến độ các nhiệm vụ được giao theo vị trí việc làm; tích cực ứng dụng CNTT và chuyển đổi số trong công tác.',
        weaknesses: 'Cần tiếp tục nghiên cứu sâu hơn các giải pháp đổi mới sáng tạo nhằm nâng cao hơn nữa hiệu quả chuyên môn, nghiệp vụ.',
        selfRank: '',
        leadershipComment: 'Thống nhất với kết quả tự đánh giá của viên chức; hoàn thành tốt chức trách, nhiệm vụ năm học 2026 - 2027.',
        finalRank: '',
      },
    };
  });

  const departments = {};
  DEPARTMENTS.forEach((d, idx) => {
    const criteriaA = {};
    DEPT_A_DEF.forEach((it) => {
      criteriaA[it.key] = { selfLevel: 4, evalLevel: 4, mcCode: `${d.id.slice(0, 2)}-${it.key}-01` };
    });
    const baseTasks = d.id === 'VAN_PHONG' ? VP_DEPT_TASKS : CM_DEPT_TASKS;
    const b11Scores = {};
    baseTasks.forEach((t) => {
      b11Scores[t.code] = {
        level: 4,
        overTarget: idx === 0 && ['CM02', 'CM04', 'CM06', 'CM11'].includes(t.code),
        onTime: true,
        targetDesc: `100% kế hoạch ${t.code}`,
        actualDesc: 'Hoàn thành 100% chỉ tiêu đúng hạn',
        mcCode: `${d.id.slice(0, 2)}-${t.code}-01`,
      };
    });

    departments[d.id] = {
      useCol25: false,
      b12Score: 0,
      b22Satisfaction: idx === 0 ? 97 : 93,
      criteriaA,
      b11Scores,
      b21Level: 4,
      b23Level: idx === 0 ? 4 : 3,
      b31Level: 4,
      b32Level: idx === 0 ? 4 : 3,
      b41Level: 4,
      b42Level: 4,
      b43Level: idx === 0 ? 4 : 3,
      issuesResolved: true,
      proposedRank: '',
      phtComment: 'Thống nhất với hồ sơ tự đánh giá và minh chứng của tổ.',
      finalRank: '',
    };
  });

  const meetings = {};
  DEPARTMENTS.forEach((d) => {
    const members = STAFF_DATA.filter((s) => s.dept === d.id && s.group !== 0);
    const head = members.find((m) => m.role.includes('Tổ trưởng')) || members[0];
    const memberVotes = {};
    members.forEach((m) => {
      memberVotes[m.id] = {
        comment: 'Hoàn thành tốt nhiệm vụ được giao, chấp hành nghiêm nội quy cơ quan, đoàn kết nội bộ.',
        proposedRank: 'Tự động theo điểm',
        votesFor: members.length,
      };
    });
    meetings[d.id] = {
      date: '15/06/2027',
      location: `Phòng họp ${d.name} - Trường THPT Nam Trực`,
      chair: head ? `${head.name} (${head.role})` : 'Tổ trưởng',
      secretary: members[members.length - 1]?.name || 'Thư ký tổ',
      totalMembers: members.length,
      presentMembers: members.length,
      absentReason: 'Không',
      notes: '100% thành viên dự họp nhất trí thông qua biên bản và kết quả đánh giá năm học 2026 - 2027.',
      memberVotes,
    };
  });

  return {
    schoolExcellent: false,
    activeQuarter: 1,
    staffRecords,
    departments,
    meetings,
  };
}

// ============================================================================
// MÃ GOOGLE APPS SCRIPT ĐỒNG BỘ GOOGLE SHEETS & GOOGLE DRIVE MINH CHỨNG
// ============================================================================

const APPS_SCRIPT_TEMPLATE = `// ============================================================================
// GOOGLE APPS SCRIPT - CSDL ĐÁNH GIÁ VIÊN CHỨC TRƯỜNG THPT NAM TRỰC (2026-2027)
// Hỗ trợ lưu trữ đồng bộ JSON trên Google Sheets & lưu tệp minh chứng lên Drive
// ============================================================================

const SHEET_NAME = 'KPI_DATA_2026_2027';
const DRIVE_FOLDER_NAME = 'MinhChung_KPI_THPT_NamTruc_2026_2027';

function doGet(e) {
  return handleRequest(e);
}

function doPost(e) {
  return handleRequest(e);
}

function handleRequest(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(15000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.getRange('A1:C1').setValues([['KEY', 'UPDATED_AT', 'JSON_PAYLOAD']]);
    }

    let payload = {};
    if (e && e.postData && e.postData.contents) {
      payload = JSON.parse(e.postData.contents);
    } else if (e && e.parameter) {
      payload = e.parameter;
    }

    const action = payload.action || 'get';

    if (action === 'ping') {
      return jsonOut({ ok: true, message: 'Kết nối thành công tới CSDL Trường THPT Nam Trực', time: new Date().toISOString() });
    }

    if (action === 'uploadEvidence') {
      const folders = DriveApp.getFoldersByName(DRIVE_FOLDER_NAME);
      const folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(DRIVE_FOLDER_NAME);
      const bytes = Utilities.base64Decode(payload.base64Data);
      const blob = Utilities.newBlob(bytes, payload.mimeType || 'application/octet-stream', payload.fileName);
      const file = folder.createFile(blob);
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      return jsonOut({
        ok: true,
        fileId: file.getId(),
        url: file.getUrl(),
        downloadUrl: 'https://drive.google.com/uc?export=download&id=' + file.getId()
      });
    }

    if (action === 'saveAll' && payload.stateJson) {
      const raw = String(payload.stateJson);
      const CHUNK_SIZE = 45000;
      const chunks = [];
      for (let i = 0; i < raw.length; i += CHUNK_SIZE) {
        chunks.push(raw.slice(i, i + CHUNK_SIZE));
      }
      sheet.clearContents();
      sheet.getRange('A1:C1').setValues([['KEY', 'UPDATED_AT', 'JSON_PAYLOAD']]);
      const nowStr = new Date().toISOString();
      const rows = chunks.map((c, idx) => ['CHUNK_' + idx, nowStr, c]);
      if (rows.length > 0) {
        sheet.getRange(2, 1, rows.length, 3).setValues(rows);
      }
      return jsonOut({ ok: true, chunks: rows.length, updatedAt: nowStr });
    }

    // Mặc định: đọc toàn bộ dữ liệu (action === 'get')
    const lastRow = sheet.getLastRow();
    if (lastRow < 2) {
      return jsonOut({ ok: true, empty: true, stateJson: null });
    }
    const values = sheet.getRange(2, 1, lastRow - 1, 3).getValues();
    const combined = values.map(r => r[2]).join('');
    return jsonOut({ ok: true, empty: false, updatedAt: values[0][1], stateJson: combined });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}`;

// ============================================================================
// TRÌNH XUẤT TỆP MICROSOFT WORD (.DOC) CHUẨN KHỔ A4 NGHỊ ĐỊNH 30/2020/NĐ-CP
// ============================================================================

function downloadWordDoc(filename, htmlBody, landscape = false) {
  const pageSize = landscape ? '29.7cm 21cm' : '21cm 29.7cm';
  const fullHtml = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office"
          xmlns:w="urn:schemas-microsoft-com:office:word"
          xmlns="http://www.w3.org/TR/REC-html40">
    <head>
      <meta charset="utf-8" />
      <style>
        @page WordSection1 {
          size: ${pageSize};
          margin: 2cm 1.5cm 2cm 2.5cm;
        }
        div.WordSection1 { page: WordSection1; }
        body {
          font-family: "Times New Roman", serif;
          font-size: 13pt;
          line-height: 1.35;
          color: #000000;
        }
        table {
          border-collapse: collapse;
          width: 100%;
          font-size: 11.5pt;
        }
        th, td {
          border: 1px solid #000000;
          padding: 4px 6px;
          vertical-align: top;
        }
        th {
          background-color: #f1f5f9;
          font-weight: bold;
          text-align: center;
        }
        table.no-border td, table.no-border th {
          border: none !important;
          background: transparent !important;
        }
        .center { text-align: center; }
        .right { text-align: right; }
        .bold { font-weight: bold; }
        .italic { font-style: italic; }
        h2 { font-size: 14pt; text-align: center; margin: 8px 0 4px; text-transform: uppercase; }
        h3 { font-size: 13pt; margin: 12px 0 6px; }
      </style>
    </head>
    <body>
      <div class="WordSection1">
        ${htmlBody}
      </div>
    </body>
    </html>
  `;
  const blob = new Blob(['\ufeff', fullHtml], { type: 'application/msword;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename.endsWith('.doc') ? filename : `${filename}.doc`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function buildOfficialHeaderHtml() {
  return `
    <table class="no-border" style="margin-bottom: 10px;">
      <tr>
        <td style="width: 45%; text-align: center;">
          <div>SỞ GIÁO DỤC VÀ ĐÀO TẠO NINH BÌNH</div>
          <div class="bold" style="text-decoration: underline;">TRƯỜNG THPT NAM TRỰC</div>
        </td>
        <td style="width: 55%; text-align: center;">
          <div class="bold">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</div>
          <div class="bold" style="text-decoration: underline;">Độc lập - Tự do - Hạnh phúc</div>
        </td>
      </tr>
    </table>
  `;
}

function buildCatalogWordHtml() {
  const renderCatalogTable = (title, items) => `
    <h3>${title}</h3>
    <table>
      <thead>
        <tr>
          <th style="width: 35px;">TT</th>
          <th style="width: 75px;">Mã SP</th>
          <th style="width: 45px;">Trục</th>
          <th>Tên sản phẩm, công việc giao</th>
          <th style="width: 65px;">Điểm</th>
          <th style="width: 150px;">Minh chứng chủ yếu</th>
        </tr>
      </thead>
      <tbody>
        ${items
          .map(
            (it, i) => `
          <tr>
            <td class="center">${i + 1}</td>
            <td class="center bold">${it.code}</td>
            <td class="center">${it.axis}</td>
            <td>${it.name}</td>
            <td class="center bold">${String(it.assigned).replace('.', ',')}</td>
            <td>${it.mc}</td>
          </tr>`
          )
          .join('')}
        <tr>
          <td colspan="4" class="center bold">TỔNG ĐIỂM GIAO MỖI QUÝ (06 TRỤC)</td>
          <td class="center bold">70,00</td>
          <td class="center">T1:25 | T2:10 | T3:10 | T4:10 | T5:8 | T6:7</td>
        </tr>
      </tbody>
    </table>
  `;

  return `
    ${buildOfficialHeaderHtml()}
    <h2>DANH MỤC SẢN PHẨM, CÔNG VIỆC THEO VỊ TRÍ VIỆC LÀM<br/>VÀ KHUNG ĐIỂM ĐỊNH ĐÁNH GIÁ VIÊN CHỨC NĂM HỌC 2026 - 2027</h2>
    <p class="center italic">(Ban hành kèm theo Quy chế đánh giá, xếp loại chất lượng của Trường THPT Nam Trực)</p>

    <h3>I. KHUNG THANG ĐIỂM 100 VÀ PHÂN NHÓM XÉT TỶ LỆ HOÀN THÀNH XUẤT SẮC NHIỆM VỤ</h3>
    <ul>
      <li><b>Tổng điểm năm (100 điểm):</b> Điểm Tiêu chí chung A (tối đa 30 điểm, chấm cuối năm) + Điểm Kết quả thực hiện nhiệm vụ B năm (tối đa 70 điểm = trung bình cộng điểm B Quý I, Quý II, Quý III).</li>
      <li><b>Công thức KPI từng đầu việc:</b> KPI (%) = SL × 20% + CL × 65% + TĐ × 15% (Vượt yêu cầu: 100%; Đạt yêu cầu: 90%; Chưa đạt: 90% × tỷ lệ đáp ứng; Không minh chứng: KPI = 0).</li>
      <li><b>Phân nhóm xét trần 20% (hoặc 25% khi Trường đạt HTXSNV):</b> Nhóm 1 (14 CBQL: Phó HT, Tổ trưởng, Tổ phó); Nhóm 2 (62 Giáo viên giảng dạy); Nhóm 3 (04 Viên chức hỗ trợ: Thiết bị TN, Y tế, Văn thư, Thư viện); HĐLĐ (03 người tổng hợp riêng).</li>
    </ul>

    ${renderCatalogTable('II.1. PHÓ HIỆU TRƯỞNG – VCQL 02/GD-THPT (QL1.01 – QL6.03)', CORE_ROLE_CATALOG.PHO_HIEU_TRUONG)}
    ${renderCatalogTable('II.2. TỔ TRƯỞNG CHUYÊN MÔN – VCQL 03/GD-THPT (TT1.01 – TT6.03)', CORE_ROLE_CATALOG.TO_TRUONG_CM)}
    ${renderCatalogTable('II.3. PHÓ TỔ TRƯỞNG CHUYÊN MÔN – VCQL 04/GD-THPT (TP1.01 – TP6.03)', CORE_ROLE_CATALOG.PHO_TO_TRUONG_CM)}
    ${renderCatalogTable('II.4. GIÁO VIÊN THPT (KHÔNG LÀM GVCN – DẠY ĐỦ ĐỊNH MỨC 17 TIẾT/TUẦN) (GV1.01 – GV6.03)', CORE_ROLE_CATALOG.GV_KHONG_GVCN)}
    ${renderCatalogTable('II.5. GIÁO VIÊN THPT LÀM CÔNG TÁC CHỦ NHIỆM LỚP (GVCN – GIẢM 4 TIẾT CN) (GVCN1.01 – GVCN6.03)', CORE_ROLE_CATALOG.GV_CO_GVCN)}

    ${renderCatalogTable('III.1. GIÁO VIÊN KIÊM BÍ THƯ ĐOÀN TRƯỜNG (BT1.01 – BT6.04)', CONCURRENT_TEACHER_CATALOG.BI_THU_DOAN)}
    ${renderCatalogTable('III.2. GIÁO VIÊN KIÊM PHÓ BÍ THƯ ĐOÀN TRƯỜNG (PBT1.01 – PBT6.04)', CONCURRENT_TEACHER_CATALOG.PHO_BI_THU_DOAN)}
    ${renderCatalogTable('III.3. GIÁO VIÊN KIÊM NHIỆM CÔNG NGHỆ THÔNG TIN (CNTT1.01 – CNTT6.04)', CONCURRENT_TEACHER_CATALOG.CNTT)}
    ${renderCatalogTable('III.4. GIÁO VIÊN KIÊM NHIỆM TƯ VẤN HỌC SINH (TVHS1.01 – TVHS6.04)', CONCURRENT_TEACHER_CATALOG.TU_VAN_HS)}

    ${renderCatalogTable('IV.1. KẾ TOÁN – VCHT12/GD-THPT (KT1.01 – KT6.04)', OFFICE_STAFF_CATALOG.KE_TOAN)}
    ${renderCatalogTable('IV.2. THIẾT BỊ, THÍ NGHIỆM – VCHT04/GD-THPT (TB1.01 – TB6.04)', OFFICE_STAFF_CATALOG.THIET_BI)}
    ${renderCatalogTable('IV.3. Y TẾ TRƯỜNG HỌC – VCHT06/GD-THPT (YT1.01 – YT6.04)', OFFICE_STAFF_CATALOG.Y_TE)}
    ${renderCatalogTable('IV.4. VĂN THƯ KIÊM THỦ QUỸ, GIÁO VỤ – VCHT14/GD-THPT (VT1.01 – VT6.04)', OFFICE_STAFF_CATALOG.VAN_THU)}
    ${renderCatalogTable('IV.5. BẢO VỆ (02 VỊ TRÍ HĐLĐ) (BV1.01 – BV6.03)', OFFICE_STAFF_CATALOG.BAO_VE)}
    ${renderCatalogTable('IV.6. PHỤC VỤ / TẠP VỤ (HĐLĐ) (PV1.01 – PV6.03)', OFFICE_STAFF_CATALOG.PHUC_VU)}
    ${renderCatalogTable('IV.7. THƯ VIỆN VIÊN – VCHT07/GD-THPT (TV1.01 – TV6.04)', OFFICE_STAFF_CATALOG.THU_VIEN)}

    <table class="no-border" style="margin-top: 18px;">
      <tr>
        <td style="width: 50%; text-align: center;"></td>
        <td style="width: 50%; text-align: center;">
          <div class="italic">Nam Trực, ngày ..... tháng ..... năm 2026</div>
          <div class="bold">HIỆU TRƯỞNG</div>
          <br/><br/><br/>
          <div class="bold">Đào Văn Duẩn</div>
        </td>
      </tr>
    </table>
  `;
}

// ============================================================================
// MÀN HÌNH ĐĂNG NHẬP HỆ THỐNG (CHỌN TÀI KHOẢN & MÃ PIN BẢO MẬT)
// ============================================================================

function LoginScreen({ onLogin }) {
  const [selectedDept, setSelectedDept] = useState('VAT_LY_CN');
  const [selectedEmail, setSelectedEmail] = useState('daovanduan.namtruc@gmail.com');
  const [pin, setPin] = useState(DEFAULT_USER_PIN);
  const [error, setError] = useState('');

  const deptStaff = useMemo(() => {
    if (selectedDept === 'SYSTEM_ADMIN') return [SYSTEM_ADMIN_ACCOUNT];
    return STAFF_DATA.filter((s) => s.dept === selectedDept);
  }, [selectedDept]);

  const handleDeptChange = (deptId) => {
    setSelectedDept(deptId);
    if (deptId === 'SYSTEM_ADMIN') {
      setSelectedEmail(SYSTEM_ADMIN_ACCOUNT.email);
    } else {
      const first = STAFF_DATA.find((s) => s.dept === deptId);
      if (first) setSelectedEmail(first.email);
    }
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanEmail = selectedEmail.trim().toLowerCase();
    const user =
      cleanEmail === SYSTEM_ADMIN_ACCOUNT.email.toLowerCase()
        ? SYSTEM_ADMIN_ACCOUNT
        : STAFF_DATA.find((s) => s.email.toLowerCase() === cleanEmail);
    if (!user) {
      setError('Không tìm thấy tài khoản email trong danh sách hệ thống Trường THPT Nam Trực.');
      return;
    }
    const savedPin = localStorage.getItem(`pin_${user.email.toLowerCase()}`) || DEFAULT_USER_PIN;
    if (pin !== savedPin) {
      setError('Mã PIN không chính xác (mã PIN mặc định ban đầu là 123456).');
      return;
    }
    onLogin(user);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        <div className="bg-blue-900 text-white p-6 text-center space-y-1.5">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/15 mb-1">
            <ShieldCheck className="w-7 h-7 text-amber-300" />
          </div>
          <p className="text-xs uppercase tracking-widest text-blue-200 font-semibold">Sở GD&ĐT Ninh Bình</p>
          <h1 className="text-lg font-extrabold tracking-tight">TRƯỜNG THPT NAM TRỰC</h1>
          <p className="text-xs text-blue-100">Hệ thống Đánh giá & Xếp loại Viên chức (NĐ 233/2026 & QĐ 227-QĐ/TW)</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">1. Chọn Tổ công tác / Vai trò hệ thống</label>
            <select
              value={selectedDept}
              onChange={(e) => handleDeptChange(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-medium bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-600 outline-none"
            >
              {DEPARTMENTS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
              <option value="SYSTEM_ADMIN">⚙️ Quản trị hệ thống (Admin kỹ thuật)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">2. Chọn Tài khoản truy cập</label>
            <select
              value={selectedEmail}
              onChange={(e) => {
                setSelectedEmail(e.target.value);
                setError('');
              }}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-medium bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-600 outline-none"
            >
              {deptStaff.map((s) => (
                <option key={s.id} value={s.email}>
                  {s.name} — {s.role} ({s.subject})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">3. Mã PIN truy cập (Mặc định: 123456)</label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="password"
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  setError('');
                }}
                placeholder="Nhập mã PIN..."
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-sm font-mono focus:ring-2 focus:ring-blue-600 outline-none"
              />
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold text-sm shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2 transition"
          >
            <LogIn className="w-4 h-4" />
            Đăng nhập Hệ thống
          </button>

          <div className="text-[11px] text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-200 leading-relaxed">
            <strong className="text-slate-700">Phân tách rõ vai trò:</strong> <strong>Admin</strong> quản trị kỹ thuật & CSDL; <strong>Ban Giám hiệu</strong> thẩm định & phê duyệt kết quả toàn Trường; <strong>Tổ trưởng</strong> quản lý trong Tổ; <strong>Giáo viên/Nhân viên</strong> nộp minh chứng & tự chấm cá nhân.
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// ỨNG DỤNG CHÍNH (APP CONTENT)
// ============================================================================

function AppContent({ currentUser, onLogout }) {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_V2);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.staffRecords && parsed.departments) return parsed;
      }
    } catch {}
    return buildInitialState();
  });

  const [cloudUrl, setCloudUrl] = useState(() => {
    try {
      return localStorage.getItem(CLOUD_URL_KEY) || DEFAULT_CLOUD_API_URL;
    } catch {
      return DEFAULT_CLOUD_API_URL;
    }
  });
  const [cloudStatus, setCloudStatus] = useState({ state: 'idle', message: 'Sẵn sàng đồng bộ Google Sheets' });
  const [toastMsg, setToastMsg] = useState(null);

  const showToast = (text, type = 'success') => {
    setToastMsg({ text, type });
    setTimeout(() => {
      setToastMsg((prev) => (prev && prev.text === text ? null : prev));
    }, 4500);
  };

  // Tách bạch 04 vai trò: Admin kỹ thuật, Ban Giám hiệu, Tổ trưởng, Viên chức
  const isAdmin = useMemo(() => {
    return Boolean(
      currentUser.isAdmin ||
      currentUser.id === 0 ||
      currentUser.role === 'Quản trị hệ thống (Admin)'
    );
  }, [currentUser]);

  const isPrincipal = useMemo(() => {
    if (isAdmin) return false;
    return (
      currentUser.group === 0 ||
      currentUser.role === 'Hiệu trưởng' ||
      currentUser.role === 'Phó Hiệu trưởng' ||
      [1, 2, 3].includes(currentUser.id)
    );
  }, [currentUser, isAdmin]);

  const isLeaderOrAdmin = isAdmin || isPrincipal;

  const isDeptHead = useMemo(() => {
    if (isLeaderOrAdmin) return false;
    return currentUser.role.includes('Tổ trưởng') && !currentUser.role.includes('Phó Tổ trưởng');
  }, [currentUser, isLeaderOrAdmin]);

  const canViewStaff = (staff) => {
    if (!staff) return false;
    if (isLeaderOrAdmin) return true;
    if (isDeptHead) return staff.dept === currentUser.dept;
    return staff.id === currentUser.id;
  };

  // Quyền lập/sửa Phiếu giao nhiệm vụ (BM 02): Admin (hỗ trợ cấu hình), Ban Giám hiệu, hoặc Tổ trưởng (không tự giao cho chính mình & không giao cho Hiệu trưởng)
  const canEditTaskAssignment = (staff) => {
    if (!staff) return false;
    if (isLeaderOrAdmin) return true;
    if (isDeptHead) return staff.dept === currentUser.dept && staff.id !== currentUser.id && staff.group !== 0;
    return false;
  };

  // Quyền tự chấm & tải tệp minh chứng cá nhân
  const canSelfScore = (staff) => {
    if (!staff) return false;
    if (isAdmin) return true;
    return staff.id === currentUser.id;
  };

  // Quyền chấm cột "Người đánh giá" (Khoản 2 Điều 6: Tổ trưởng không tự chấm chính mình và không chấm Hiệu trưởng; Hiệu trưởng tự tổng hợp hồ sơ trình Sở GD&ĐT)
  const canEvaluateStaff = (staff) => {
    if (!staff) return false;
    if (isAdmin) return true;
    if (isPrincipal) return staff.group !== 0;
    if (isDeptHead) return staff.dept === currentUser.dept && staff.id !== currentUser.id && staff.group !== 0;
    return false;
  };

  const canEditDept = (deptId) => {
    if (isLeaderOrAdmin) return true;
    if (isDeptHead) return currentUser.dept === deptId;
    return false;
  };

  const [activeTab, setActiveTab] = useState('quarter');
  const [selectedDeptId, setSelectedDeptId] = useState(() => (isLeaderOrAdmin ? 'VAT_LY_CN' : currentUser.dept));
  const [selectedStaffId, setSelectedStaffId] = useState(() => (isAdmin ? 1 : currentUser.id));
  const [selectedQuarter, setSelectedQuarter] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [partyFilter, setPartyFilter] = useState('ALL');
  const [activeDeptEvalId, setActiveDeptEvalId] = useState(() => (isLeaderOrAdmin ? 'VAT_LY_CN' : currentUser.dept));

  // Modals
  const [printModal, setPrintModal] = useState(null);
  const [exportModal, setExportModal] = useState(false);
  const [pccmModal, setPccmModal] = useState(false);
  const [pccmRawText, setPccmRawText] = useState('');
  const [pccmTargetSemester, setPccmTargetSemester] = useState('HK1');
  const [gvcnModal, setGvcnModal] = useState(false);
  const [gvcnRawText, setGvcnRawText] = useState('');
  const [evidencePreviewModal, setEvidencePreviewModal] = useState(null);
  const [confirmModal, setConfirmModal] = useState(null);
  const [newPinInput, setNewPinInput] = useState('');
  const [resetTargetEmail, setResetTargetEmail] = useState(STAFF_DATA[0]?.email || '');

  // Lưu tự động vào localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(data));
    } catch {}
  }, [data]);

  // Bảo đảm người dùng không xem trái phép hồ sơ ngoài phạm vi quyền
  useEffect(() => {
    if (!isLeaderOrAdmin) {
      if (selectedDeptId !== currentUser.dept) setSelectedDeptId(currentUser.dept);
      if (activeDeptEvalId !== currentUser.dept) setActiveDeptEvalId(currentUser.dept);
      if (!isDeptHead && selectedStaffId !== currentUser.id) {
        setSelectedStaffId(currentUser.id);
      }
    }
  }, [isLeaderOrAdmin, isDeptHead, currentUser, selectedDeptId, activeDeptEvalId, selectedStaffId]);

  const visibleStaffList = useMemo(() => {
    return STAFF_DATA.filter((s) => {
      if (!canViewStaff(s)) return false;
      if (isLeaderOrAdmin && selectedDeptId !== 'ALL' && s.dept !== selectedDeptId) return false;
      if (!isLeaderOrAdmin && s.dept !== currentUser.dept) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        return s.name.toLowerCase().includes(q) || s.subject.toLowerCase().includes(q) || s.role.toLowerCase().includes(q);
      }
      return true;
    });
  }, [isLeaderOrAdmin, isDeptHead, currentUser, selectedDeptId, searchQuery]);

  const activeStaff = useMemo(() => {
    const found = STAFF_DATA.find((s) => s.id === selectedStaffId);
    if (found && canViewStaff(found)) return found;
    return visibleStaffList[0] || STAFF_DATA[0];
  }, [selectedStaffId, visibleStaffList]);

  const activeRecord = data.staffRecords[activeStaff.id] || buildInitialState().staffRecords[activeStaff.id];

  // ============================================================================
  // TÍNH TOÁN TỔNG HỢP 07 TỔ & 84 VIÊN CHỨC THEO QUY CHẾ (ĐIỀU 11, 23, 24, 25, 26)
  // ============================================================================

  const computedDepts = useMemo(() => {
    const rawList = DEPARTMENTS.map((d) => {
      const rec = data.departments[d.id];
      let scoreA = 0;
      DEPT_A_DEF.forEach((it) => {
        const lvl = rec?.criteriaA?.[it.key]?.evalLevel ?? 4;
        scoreA += (it.max * lvl) / 4;
      });
      scoreA = +scoreA.toFixed(2);

      const baseTasks = d.id === 'VAN_PHONG' ? VP_DEPT_TASKS : CM_DEPT_TASKS;
      let b11Total = 0;
      let totalTasks = 0;
      let onTimeTasks = 0;
      let overTasks = 0;

      baseTasks.forEach((t) => {
        if (d.id !== 'VAN_PHONG' && t.code === 'CM12' && !d.hasCM12) return;
        totalTasks += 1;
        let maxPts = rec?.useCol25 ? t.c25 : t.c30;
        if (d.id !== 'VAN_PHONG' && !d.hasCM12 && (t.code === 'CM04' || t.code === 'CM05')) {
          maxPts += 1;
        }
        const entry = rec?.b11Scores?.[t.code] || { level: 4, overTarget: false, onTime: true };
        b11Total += (maxPts * (entry.level ?? 4)) / 4;
        if (entry.onTime !== false) onTimeTasks += 1;
        if (entry.overTarget) overTasks += 1;
      });

      const b12 = rec?.useCol25 ? Math.min(5, Number(rec?.b12Score) || 0) : 0;
      const b1 = +(b11Total + b12).toFixed(2);

      const sat = Number(rec?.b22Satisfaction ?? 95);
      const b22 = sat >= 95 ? 4 : sat >= 90 ? 3 : sat >= 80 ? 2 : sat >= 70 ? 1 : 0;
      const b21 = +((12 * (rec?.b21Level ?? 4)) / 4).toFixed(2);
      const b23 = +((4 * (rec?.b23Level ?? 4)) / 4).toFixed(2);
      const b31 = +((5 * (rec?.b31Level ?? 4)) / 4).toFixed(2);
      const b32 = +((5 * (rec?.b32Level ?? 4)) / 4).toFixed(2);
      const b41 = +((3 * (rec?.b41Level ?? 4)) / 4).toFixed(2);
      const b42 = +((3 * (rec?.b42Level ?? 4)) / 4).toFixed(2);
      const b43 = +((4 * (rec?.b43Level ?? 4)) / 4).toFixed(2);

      const scoreB = +(b1 + b21 + b22 + b23 + b31 + b32 + b41 + b42 + b43).toFixed(2);
      const totalScore = +(scoreA + scoreB).toFixed(2);
      const onTimeRate = totalTasks > 0 ? +((onTimeTasks / totalTasks) * 100).toFixed(2) : 100;
      const overRate = totalTasks > 0 ? +((overTasks / totalTasks) * 100).toFixed(2) : 0;

      const eligibleHTXS =
        totalScore >= 90 && onTimeRate === 100 && overRate >= 30 && rec?.issuesResolved !== false;

      let autoRank = 'Hoàn thành nhiệm vụ';
      if (totalScore < 50 || onTimeRate < 70) autoRank = 'Không hoàn thành nhiệm vụ';
      else if (totalScore < 70) autoRank = 'Hoàn thành nhiệm vụ';
      else autoRank = 'Hoàn thành tốt nhiệm vụ';

      return {
        ...d,
        scoreA,
        scoreB,
        totalScore,
        onTimeRate,
        overRate,
        eligibleHTXS,
        autoRank,
        proposedRank: rec?.proposedRank || '',
        finalRankOverride: rec?.finalRank || '',
        b22,
      };
    });

    // Trần tối đa 01 tổ HTXSNV toàn Trường (Điều 11)
    const eligibleSorted = [...rawList]
      .filter((x) => x.eligibleHTXS)
      .sort((a, b) => b.totalScore - a.totalScore || b.overRate - a.overRate);
    const topDeptId = eligibleSorted[0]?.id || null;

    const map = {};
    rawList.forEach((item) => {
      const computedRank =
        item.id === topDeptId && item.eligibleHTXS
          ? 'Hoàn thành xuất sắc nhiệm vụ'
          : item.autoRank;
      map[item.id] = {
        ...item,
        computedRank,
        finalRank: item.finalRankOverride || computedRank,
      };
    });
    return map;
  }, [data.departments]);

  const computedAnnual = useMemo(() => {
    const rawStaff = STAFF_DATA.map((s) => {
      const rec = data.staffRecords[s.id];
      const q1Eval = calcQuarterSummary(rec?.quarters?.[1] || [], 'eval');
      const q2Eval = calcQuarterSummary(rec?.quarters?.[2] || [], 'eval');
      const q3Eval = calcQuarterSummary(rec?.quarters?.[3] || [], 'eval');

      const q1Pts = rec?.overrideQ?.[1] !== null && rec?.overrideQ?.[1] !== undefined ? Number(rec.overrideQ[1]) : q1Eval.achievedTotal;
      const q2Pts = rec?.overrideQ?.[2] !== null && rec?.overrideQ?.[2] !== undefined ? Number(rec.overrideQ[2]) : q2Eval.achievedTotal;
      const q3Pts = rec?.overrideQ?.[3] !== null && rec?.overrideQ?.[3] !== undefined ? Number(rec.overrideQ[3]) : q3Eval.achievedTotal;

      const b6Months = +((q1Pts + q2Pts) / 2).toFixed(2);
      const bYear = +((q1Pts + q2Pts + q3Pts) / 3).toFixed(2);

      const aSelf = calcCriteriaAScore(rec?.criteriaA || {}, 'self');
      const aEval = calcCriteriaAScore(rec?.criteriaA || {}, 'eval');
      const totalYear = +(aEval.totalA + bYear).toFixed(2);

      const totalOver = q1Eval.overCount + q2Eval.overCount + q3Eval.overCount;
      const totalTasksYear = q1Eval.totalCount + q2Eval.totalCount + q3Eval.totalCount;
      const overPercent = totalTasksYear > 0 ? +((totalOver / totalTasksYear) * 100).toFixed(2) : 0;

      const anyQuarterKHT = q1Pts < 35 || q2Pts < 35 || q3Pts < 35;
      const anyT1Incomplete = q1Eval.t1Incomplete || q2Eval.t1Incomplete || q3Eval.t1Incomplete;
      const anyZeroKPI = q1Eval.hasZeroKPI || q2Eval.hasZeroKPI || q3Eval.hasZeroKPI;

      // Điều kiện HTXSNV theo Điều 25 Quy chế & Quy định 227-QĐ/TW
      let eligibleHTXS =
        totalYear >= 90 &&
        aEval.totalA >= 27 &&
        !aEval.hasDatOrChuaDat &&
        !anyT1Incomplete &&
        !anyZeroKPI &&
        overPercent >= 30 &&
        !anyQuarterKHT;

      // Điều 25.5: Mức xếp loại Tổ trưởng không cao hơn mức xếp loại của Tổ
      if (s.role.includes('Tổ trưởng') && !s.role.includes('Phó Tổ trưởng')) {
        const deptRank = computedDepts[s.dept]?.finalRank;
        if (deptRank && deptRank !== 'Hoàn thành xuất sắc nhiệm vụ') {
          eligibleHTXS = false;
        }
      }

      let baseRank = 'Hoàn thành nhiệm vụ';
      if (totalYear < 50) baseRank = 'Không hoàn thành nhiệm vụ';
      else if (totalYear < 70) baseRank = 'Hoàn thành nhiệm vụ';
      else baseRank = 'Hoàn thành tốt nhiệm vụ';

      return {
        ...s,
        q1Pts,
        q2Pts,
        q3Pts,
        q1Rank: q1Eval.qRank,
        q2Rank: q2Eval.qRank,
        q3Rank: q3Eval.qRank,
        b6Months,
        bYear,
        aSelf: aSelf.totalA,
        aEval: aEval.totalA,
        g1Eval: aEval.g1,
        g2Eval: aEval.g2,
        g3Eval: aEval.g3,
        totalYear,
        overPercent,
        eligibleHTXS,
        baseRank,
        finalRankOverride: rec?.bm01?.finalRank || '',
      };
    });

    // Tính trần tỷ lệ 20% ([N ÷ 6]) hoặc 25% ([N ÷ 5]) cho Nhóm 1, Nhóm 2, Nhóm 3 (Điều 26)
    const divisor = data.schoolExcellent ? 5 : 6;
    const quotaByGroup = {};
    const htxsWinners = new Set();

    [1, 2, 3].forEach((grp) => {
      const groupMembers = rawStaff.filter((m) => m.group === grp && m.totalYear >= 70 && m.baseRank !== 'Không hoàn thành nhiệm vụ');
      const N = groupMembers.length;
      const maxSlots = Math.floor(N / divisor);
      const candidates = groupMembers
        .filter((m) => m.eligibleHTXS)
        .sort((a, b) => b.totalYear - a.totalYear || b.bYear - a.bYear || b.overPercent - a.overPercent);
      const selected = candidates.slice(0, maxSlots);
      selected.forEach((w) => htxsWinners.add(w.id));
      quotaByGroup[grp] = { N, maxSlots, eligibleCount: candidates.length, selectedCount: selected.length };
    });

    // Nhóm 0 (Hiệu trưởng): nếu đủ điều kiện thì ghi nhận đề xuất Sở GD&ĐT
    rawStaff.filter((m) => m.group === 0 && m.eligibleHTXS).forEach((ht) => htxsWinners.add(ht.id));

    const staffMap = {};
    rawStaff.forEach((m) => {
      const autoRank = htxsWinners.has(m.id) ? 'Hoàn thành xuất sắc nhiệm vụ' : m.baseRank;
      staffMap[m.id] = {
        ...m,
        autoRank,
        finalRank: m.finalRankOverride || autoRank,
      };
    });

    return { staffMap, rawStaff, quotaByGroup };
  }, [data.staffRecords, data.schoolExcellent, computedDepts]);

  const activeStaffAnnual = computedAnnual.staffMap[activeStaff.id];

  // ============================================================================
  // CÁC HÀM CẬP NHẬT DỮ LIỆU & XỬ LÝ TỆP MINH CHỨNG TRỰC TIẾP (≤ 2 MB)
  // ============================================================================

  const updateTaskField = (staffId, quarter, taskId, field, value) => {
    setData((prev) => {
      const rec = prev.staffRecords[staffId];
      if (!rec) return prev;
      const nextTasks = (rec.quarters[quarter] || []).map((t) =>
        t.id === taskId ? { ...t, [field]: value } : t
      );
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [staffId]: {
            ...rec,
            quarters: { ...rec.quarters, [quarter]: nextTasks },
          },
        },
      };
    });
  };

  const handleAddTask = (staffId, quarter) => {
    const newTask = {
      id: `${staffId}_q${quarter}_custom_${Date.now()}`,
      axis: 'T3',
      code: 'BS1',
      name: 'Nhiệm vụ bổ sung theo phân công của Tổ/Trường',
      assigned: 0,
      evidenceFiles: [],
      hasEvidence: false,
      selfSL: 0,
      selfCL: 0,
      selfTD: 0,
      evalSL: 0,
      evalCL: 0,
      evalTD: 0,
      note: '',
    };
    setData((prev) => {
      const rec = prev.staffRecords[staffId];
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
      };
    });
    showToast('Đã thêm dòng đầu việc mới (vui lòng cân đối tổng điểm giao = 70đ).');
  };

  const handleDeleteTask = (staffId, quarter, taskId) => {
    setData((prev) => {
      const rec = prev.staffRecords[staffId];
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
      };
    });
    showToast('Đã xóa đầu việc khỏi phiếu giao nhiệm vụ.');
  };

  // Tải tệp minh chứng trực tiếp (kiểm tra định dạng & giới hạn dung lượng <= 2 MB)
  const handleUploadEvidenceFile = async (staffId, quarter, taskId, file) => {
    if (!file) return;
    const MAX_BYTES = 2 * 1024 * 1024; // 2 MB
    if (file.size > MAX_BYTES) {
      showToast(`Tệp "${file.name}" vượt quá giới hạn 2 MB (${(file.size / 1024 / 1024).toFixed(2)} MB). Vui lòng nén nhỏ trước khi tải lên!`, 'error');
      return;
    }
    const allowedExt = /\.(pdf|doc|docx|xls|xlsx|jpg|jpeg|png)$/i;
    if (!allowedExt.test(file.name)) {
      showToast('Chỉ chấp nhận định dạng: PDF, Word (.doc/.docx), Excel (.xls/.xlsx), Ảnh (.jpg/.png).', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = reader.result;
      const base64Data = String(dataUrl).split(',')[1] || '';
      let driveUrl = '';

      if (cloudUrl) {
        try {
          const resp = await fetch(cloudUrl, {
            method: 'POST',
            body: JSON.stringify({
              action: 'uploadEvidence',
              fileName: `ID${staffId}_Q${quarter}_${file.name}`,
              mimeType: file.type,
              base64Data,
            }),
          });
          const json = await resp.json();
          if (json && json.ok && json.url) driveUrl = json.url;
        } catch {}
      }

      const newFileObj = {
        id: `ev_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        name: file.name,
        size: file.size,
        type: file.type,
        dataUrl: file.size <= 450 * 1024 ? dataUrl : '',
        driveUrl,
        uploadedAt: new Date().toLocaleDateString('vi-VN'),
        isSample: false,
      };

      setData((prev) => {
        const rec = prev.staffRecords[staffId];
        const nextTasks = (rec.quarters[quarter] || []).map((t) => {
          if (t.id !== taskId) return t;
          const existing = Array.isArray(t.evidenceFiles) ? t.evidenceFiles : [];
          if (existing.length >= 3) {
            showToast('Mỗi đầu việc chỉ đính kèm tối đa 03 tệp minh chứng.', 'error');
            return t;
          }
          return {
            ...t,
            evidenceFiles: [...existing, newFileObj],
            hasEvidence: true,
          };
        });
        return {
          ...prev,
          staffRecords: {
            ...prev.staffRecords,
            [staffId]: {
              ...rec,
              quarters: { ...rec.quarters, [quarter]: nextTasks },
            },
          },
        };
      });

      showToast(
        driveUrl
          ? `Đã tải lên minh chứng "${file.name}" và lưu vào Google Drive của Trường!`
          : `Đã đính kèm minh chứng "${file.name}" (${Math.round(file.size / 1024)} KB).`
      );
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveEvidenceFile = (staffId, quarter, taskId, fileId) => {
    setData((prev) => {
      const rec = prev.staffRecords[staffId];
      const nextTasks = (rec.quarters[quarter] || []).map((t) => {
        if (t.id !== taskId) return t;
        const filtered = (t.evidenceFiles || []).filter((f) => f.id !== fileId);
        return {
          ...t,
          evidenceFiles: filtered,
          hasEvidence: filtered.length > 0,
        };
      });
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [staffId]: {
            ...rec,
            quarters: { ...rec.quarters, [quarter]: nextTasks },
          },
        },
      };
    });
    showToast('Đã gỡ tệp minh chứng khỏi đầu việc.');
  };

  // Chuyển đổi công bằng giữa GVCN (GVCN1.01..GVCN6.03) và GV không làm GVCN (GV1.01..GV6.03)
  const handleToggleHomeroom = (staffId, makeHomeroom, classNameInput = '') => {
    const staff = STAFF_DATA.find((s) => s.id === staffId);
    if (!staff) return;
    setData((prev) => {
      const rec = prev.staffRecords[staffId];
      const updatedQuarters = {};
      [1, 2, 3].forEach((q) => {
        const classDetail = rec.classesText ? ` [${rec.classesText}]` : '';
        const extraDetail = rec.extraTask ? ` (Kiêm nhiệm: ${rec.extraTask})` : '';
        const catalog = makeHomeroom ? CORE_ROLE_CATALOG.GV_CO_GVCN : CORE_ROLE_CATALOG.GV_KHONG_GVCN;
        updatedQuarters[q] = mapCatalogToQuarterTasks(staff, q, 'good', catalog, (item) => {
          if (item.code === 'GVCN1.01' && classDetail) return `${item.name}${classDetail}`;
          if (item.code === 'GVCN1.02' && classNameInput) return `${item.name} [Lớp ${classNameInput}]`;
          if (item.code === 'GV1.01' && classDetail) return `${item.name}${classDetail}`;
          if ((item.code === 'GVCN3.01' || item.code === 'GV3.01') && extraDetail) return `${item.name}${extraDetail}`;
          return item.name;
        });
      });

      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [staffId]: {
            ...rec,
            isHomeroom: makeHomeroom,
            homeroomClass: makeHomeroom ? classNameInput : '',
            quarters: updatedQuarters,
          },
        },
      };
    });
    showToast(
      makeHomeroom
        ? `Đã chuyển ${staff.name} sang bộ tiêu chí GVCN ${classNameInput || ''} (18đ dạy + 7đ chủ nhiệm).`
        : `Đã chuyển ${staff.name} sang bộ tiêu chí GV không chủ nhiệm (25đ giảng dạy đủ định mức).`
    );
  };

  // Nhập tách biệt 1: Bảng Phân công giảng dạy từ vnEdu
  const handleImportPccmVnEdu = () => {
    const lines = pccmRawText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) {
      showToast('Vui lòng dán dữ liệu từ bảng Phân công giảng dạy vnEdu.', 'error');
      return;
    }

    let matchedCount = 0;
    const targetQuarters = pccmTargetSemester === 'HK1' ? [1, 2] : [3];

    setData((prev) => {
      const nextRecords = { ...prev.staffRecords };
      lines.forEach((line) => {
        const cols = line.split('\t').map((c) => c.trim());
        let candidateName = '';
        let assignText = '';
        if (cols.length >= 4) {
          candidateName = cols[1] || cols[0];
          assignText = pccmTargetSemester === 'HK1' ? cols[3] : cols[4] || cols[3];
        } else if (cols.length >= 2) {
          candidateName = cols[0];
          assignText = cols[1];
        }
        if (!candidateName || !assignText) return;

        const matches = STAFF_DATA.filter(
          (s) => s.name.toLowerCase() === candidateName.toLowerCase()
        );
        if (matches.length === 0) return;

        let chosen = matches[0];
        if (matches.length > 1) {
          const lowerAssign = assignText.toLowerCase();
          const bySubj = matches.find((m) => {
            const sub = m.subject.toLowerCase();
            if (sub.includes('lý') && (lowerAssign.includes('vật lí') || lowerAssign.includes('vật lý'))) return true;
            if (sub.includes('tin') && lowerAssign.includes('tin học')) return true;
            if (sub.includes('toán') && lowerAssign.includes('toán')) return true;
            if (sub.includes('văn') && lowerAssign.includes('ngữ văn')) return true;
            if (sub.includes('hóa') && lowerAssign.includes('hóa học')) return true;
            if (sub.includes('địa') && lowerAssign.includes('địa lí')) return true;
            if (sub.includes('gdqp') && lowerAssign.includes('quốc phòng')) return true;
            return lowerAssign.includes(sub);
          });
          if (bySubj) chosen = bySubj;
        }

        const rec = nextRecords[chosen.id];
        if (!rec) return;
        matchedCount += 1;

        const updatedQuarters = { ...rec.quarters };
        targetQuarters.forEach((q) => {
          updatedQuarters[q] = (updatedQuarters[q] || []).map((t) => {
            if (['GV1.01', 'GVCN1.01', 'TT1.03', 'TP1.01', 'QL1.03', 'BT1.01', 'PBT1.01', 'CNTT1.01', 'TVHS1.01'].includes(t.code)) {
              const baseLabel = t.name.split(' [')[0];
              return {
                ...t,
                name: `${baseLabel} [${assignText} — ${pccmTargetSemester}]`,
              };
            }
            return t;
          });
        });

        nextRecords[chosen.id] = {
          ...rec,
          classesText: assignText,
          quarters: updatedQuarters,
        };
      });
      return { ...prev, staffRecords: nextRecords };
    });

    setPccmModal(false);
    setPccmRawText('');
    showToast(`Đã cập nhật phân công giảng dạy ${pccmTargetSemester} cho ${matchedCount} giáo viên!`);
  };

  // Nhập tách biệt 2: Danh sách GVCN theo lớp
  const handleImportGvcnList = () => {
    const lines = gvcnRawText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) {
      showToast('Vui lòng dán danh sách Lớp – Giáo viên chủ nhiệm.', 'error');
      return;
    }

    const homeroomMap = {};
    lines.forEach((line) => {
      const cols = line.split('\t').map((c) => c.trim()).filter(Boolean);
      if (cols.length < 2) return;
      const classCol = cols.find((c) => /^(10|11|12)[A-Za-z0-9]+$/i.test(c));
      const nameCol = cols.find((c) => c !== classCol && !/^\d+$/.test(c));
      if (!classCol || !nameCol) return;
      const found = STAFF_DATA.find((s) => s.name.toLowerCase() === nameCol.toLowerCase());
      if (found) {
        homeroomMap[found.id] = classCol.toUpperCase();
      }
    });

    const count = Object.keys(homeroomMap).length;
    if (count === 0) {
      showToast('Không khớp được giáo viên nào. Vui lòng kiểm tra cột Lớp (10A1...) và Họ tên.', 'error');
      return;
    }

    setData((prev) => {
      const nextRecords = { ...prev.staffRecords };
      STAFF_DATA.forEach((s) => {
        if (s.group !== 2 || getConcurrentCatalogForStaff(s)) return;
        const hrClass = homeroomMap[s.id] || '';
        const makeHr = Boolean(hrClass);
        const rec = nextRecords[s.id];
        if (!rec) return;
        const updatedQuarters = {};
        [1, 2, 3].forEach((q) => {
          const classDetail = rec.classesText ? ` [${rec.classesText}]` : '';
          const extraDetail = rec.extraTask ? ` (Kiêm nhiệm: ${rec.extraTask})` : '';
          const catalog = makeHr ? CORE_ROLE_CATALOG.GV_CO_GVCN : CORE_ROLE_CATALOG.GV_KHONG_GVCN;
          updatedQuarters[q] = mapCatalogToQuarterTasks(s, q, 'good', catalog, (item) => {
            if (item.code === 'GVCN1.01' && classDetail) return `${item.name}${classDetail}`;
            if (item.code === 'GVCN1.02' && hrClass) return `${item.name} [Lớp ${hrClass}]`;
            if (item.code === 'GV1.01' && classDetail) return `${item.name}${classDetail}`;
            if ((item.code === 'GVCN3.01' || item.code === 'GV3.01') && extraDetail) return `${item.name}${extraDetail}`;
            return item.name;
          });
        });
        nextRecords[s.id] = {
          ...rec,
          isHomeroom: makeHr,
          homeroomClass: hrClass,
          quarters: updatedQuarters,
        };
      });
      return { ...prev, staffRecords: nextRecords };
    });

    setGvcnModal(false);
    setGvcnRawText('');
    showToast(`Đã cập nhật chuẩn xác ${count} Giáo viên chủ nhiệm và quy đổi bộ tiêu chí GVCN / GV!`);
  };

  const updateCriteriaA = (staffId, key, field, val) => {
    setData((prev) => {
      const rec = prev.staffRecords[staffId];
      const prevItem = rec.criteriaA[key] || {};
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [staffId]: {
            ...rec,
            criteriaA: {
              ...rec.criteriaA,
              [key]: { ...prevItem, [field]: val },
            },
          },
        },
      };
    });
  };

  const updateBm01 = (staffId, field, val) => {
    setData((prev) => {
      const rec = prev.staffRecords[staffId];
      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [staffId]: {
            ...rec,
            bm01: { ...rec.bm01, [field]: val },
          },
        },
      };
    });
  };

  const updateMeeting = (deptId, field, val) => {
    setData((prev) => ({
      ...prev,
      meetings: {
        ...prev.meetings,
        [deptId]: { ...prev.meetings[deptId], [field]: val },
      },
    }));
  };

  const updateMeetingMember = (deptId, staffId, field, val) => {
    setData((prev) => {
      const m = prev.meetings[deptId];
      return {
        ...prev,
        meetings: {
          ...prev.meetings,
          [deptId]: {
            ...m,
            memberVotes: {
              ...m.memberVotes,
              [staffId]: { ...(m.memberVotes?.[staffId] || {}), [field]: val },
            },
          },
        },
      };
    });
  };

  const handleAutoFillMeetingComments = (deptId) => {
    setData((prev) => {
      const m = prev.meetings[deptId];
      const members = STAFF_DATA.filter((s) => s.dept === deptId && s.group !== 0);
      const nextVotes = { ...(m.memberVotes || {}) };
      members.forEach((st) => {
        const ann = computedAnnual.staffMap[st.id];
        nextVotes[st.id] = {
          comment: `Đạt ${ann?.totalYear || 90} điểm năm; thực hiện tốt nhiệm vụ chuyên môn, chấp hành nghiêm nội quy cơ quan, đoàn kết nội bộ.`,
          proposedRank: ann?.finalRank || 'Hoàn thành tốt nhiệm vụ',
          votesFor: m.presentMembers || members.length,
        };
      });
      return {
        ...prev,
        meetings: {
          ...prev.meetings,
          [deptId]: { ...m, memberVotes: nextVotes },
        },
      };
    });
    showToast('Đã tự động tổng hợp nhận xét & đề xuất xếp loại từ điểm năm cho toàn tổ!');
  };

  const updateDeptEv = (deptId, updater) => {
    setData((prev) => {
      const current = prev.departments[deptId];
      const next = typeof updater === 'function' ? updater(current) : { ...current, ...updater };
      return {
        ...prev,
        departments: { ...prev.departments, [deptId]: next },
      };
    });
  };

  // Đồng bộ Cloud (Google Sheets)
  const handleDiagnoseCloud = async () => {
    if (!cloudUrl) {
      showToast('Chưa có đường dẫn Web App Google Apps Script.', 'error');
      return;
    }
    setCloudStatus({ state: 'loading', message: 'Đang kiểm tra kết nối tới Google Sheets...' });
    try {
      const res = await fetch(`${cloudUrl}?action=ping`);
      const json = await res.json();
      if (json && json.ok) {
        setCloudStatus({ state: 'ok', message: `Kết nối thành công (${new Date().toLocaleTimeString('vi-VN')})` });
        showToast('Kết nối thành công tới CSDL Google Sheets của Trường!');
      } else {
        setCloudStatus({ state: 'error', message: json?.error || 'Phản hồi không hợp lệ' });
        showToast('Lỗi phản hồi từ Google Apps Script.', 'error');
      }
    } catch (err) {
      setCloudStatus({ state: 'error', message: `Lỗi mạng / CORS: ${err.message}` });
      showToast('Không thể kết nối tới Google Sheets. Kiểm tra quyền truy cập "Bất kỳ ai".', 'error');
    }
  };

  const pushAllToCloud = async () => {
    if (!cloudUrl) {
      showToast('Chưa có đường dẫn Google Apps Script.', 'error');
      return;
    }
    setCloudStatus({ state: 'loading', message: 'Đang đẩy dữ liệu 84 hồ sơ lên Google Sheets...' });
    try {
      const slimRecords = {};
      Object.entries(data.staffRecords).forEach(([k, rec]) => {
        const slimQuarters = {};
        [1, 2, 3].forEach((q) => {
          slimQuarters[q] = (rec.quarters[q] || []).map((t) => ({
            ...t,
            evidenceFiles: (t.evidenceFiles || []).map((f) => ({ ...f, dataUrl: '' })),
          }));
        });
        slimRecords[k] = { ...rec, quarters: slimQuarters };
      });
      const payloadState = JSON.stringify({ ...data, staffRecords: slimRecords });

      const res = await fetch(cloudUrl, {
        method: 'POST',
        body: JSON.stringify({ action: 'saveAll', stateJson: payloadState }),
      });
      const json = await res.json();
      if (json && json.ok) {
        setCloudStatus({ state: 'ok', message: `Đã lưu Cloud thành công lúc ${new Date().toLocaleTimeString('vi-VN')}` });
        showToast('Đã đồng bộ toàn bộ 84 hồ sơ & 07 tổ lên Google Sheets!');
      } else {
        setCloudStatus({ state: 'error', message: json?.error || 'Lỗi lưu dữ liệu' });
        showToast('Lỗi khi đẩy dữ liệu lên Google Sheets.', 'error');
      }
    } catch (err) {
      setCloudStatus({ state: 'error', message: `Lỗi kết nối: ${err.message}` });
      showToast('Lỗi kết nối khi đồng bộ lên Google Sheets.', 'error');
    }
  };

  const pullAllFromCloud = async () => {
    if (!cloudUrl) return;
    setCloudStatus({ state: 'loading', message: 'Đang tải dữ liệu mới nhất từ Google Sheets...' });
    try {
      const res = await fetch(`${cloudUrl}?action=get`);
      const json = await res.json();
      if (json && json.ok && json.stateJson) {
        const parsed = JSON.parse(json.stateJson);
        if (parsed && parsed.staffRecords && parsed.departments) {
          setData(parsed);
          setCloudStatus({ state: 'ok', message: `Đã tải dữ liệu Cloud lúc ${new Date().toLocaleTimeString('vi-VN')}` });
          showToast('Đã cập nhật dữ liệu mới nhất từ Google Sheets về máy!');
        }
      } else if (json && json.empty) {
        setCloudStatus({ state: 'idle', message: 'Google Sheets hiện đang trống, hãy bấm Đẩy dữ liệu lên Cloud.' });
        showToast('Google Sheets hiện chưa có dữ liệu.', 'info');
      }
    } catch (err) {
      setCloudStatus({ state: 'error', message: `Lỗi tải dữ liệu: ${err.message}` });
      showToast('Không tải được dữ liệu từ Google Sheets.', 'error');
    }
  };

  const handleResetAllData = () => {
    setConfirmModal({
      title: 'Khôi phục dữ liệu gốc theo đầy đủ 16 Danh mục vị trí việc làm (TT, TP, GV, GVCN, VP, KN)?',
      message:
        'Thao tác này sẽ nạp lại bộ dữ liệu chuẩn của 84 CBGVNV (bao gồm đầy đủ danh mục Tổ trưởng, Tổ phó, Giáo viên, GVCN, 08 vị trí Tổ Văn phòng, 04 vị trí GV kiêm nhiệm và PCCM nhóm Tin học AI). Nếu đang dùng Cloud, hãy bấm "Đẩy 84 hồ sơ lên Cloud" sau khi khôi phục.',
      onConfirm: () => {
        const fresh = buildInitialState();
        setData(fresh);
        try {
          localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(fresh));
        } catch {}
        setConfirmModal(null);
        showToast('Đã khôi phục toàn bộ dữ liệu chuẩn theo đầy đủ 16 danh mục!');
      },
    });
  };

  // Chức năng Admin: Xóa toàn bộ tệp minh chứng mẫu minh họa để mở kỳ đánh giá chính thức
  const handleClearSampleEvidence = () => {
    setConfirmModal({
      title: 'Xóa toàn bộ minh chứng mẫu minh họa (Chuyển sang kỳ chấm thật)?',
      message:
        'Hệ thống sẽ gỡ bỏ các tệp minh chứng mẫu ban đầu của tất cả 84 CBGVNV (giữ nguyên toàn bộ điểm giao và dòng "Gợi ý minh chứng" ở từng đầu việc). Viên chức cần tải tệp minh chứng thực tế lên để được tính điểm KPI.',
      onConfirm: () => {
        setData((prev) => {
          const nextRecords = {};
          Object.entries(prev.staffRecords).forEach(([idKey, rec]) => {
            const nextQuarters = {};
            [1, 2, 3].forEach((q) => {
              nextQuarters[q] = (rec.quarters[q] || []).map((t) => {
                const realFiles = (t.evidenceFiles || []).filter((f) => !f.isSample);
                return {
                  ...t,
                  evidenceFiles: realFiles,
                  hasEvidence: realFiles.length > 0,
                };
              });
            });
            nextRecords[idKey] = { ...rec, quarters: nextQuarters };
          });
          return { ...prev, staffRecords: nextRecords };
        });
        setConfirmModal(null);
        showToast('Đã dọn sạch toàn bộ minh chứng mẫu minh họa — Sẵn sàng cho kỳ đánh giá chính thức!');
      },
    });
  };

  // Chức năng Admin: Đặt lại toàn bộ tỷ lệ SL%, CL%, TĐ% của 84 CBGVNV về 0%
  const handleResetScoresToZero = () => {
    setConfirmModal({
      title: 'Đặt lại toàn bộ điểm tự chấm & đánh giá của 84 CBGVNV về 0%?',
      message:
        'Toàn bộ các ô SL%, CL%, TĐ% của Viên chức tự chấm và Người đánh giá trong cả 3 quý sẽ được đưa về 0% để tránh bỏ sót chưa nhập liệu (giữ nguyên danh mục đầu việc, điểm giao 70đ và tệp minh chứng).',
      onConfirm: () => {
        setData((prev) => {
          const nextRecords = {};
          Object.entries(prev.staffRecords).forEach(([idKey, rec]) => {
            const nextQuarters = {};
            [1, 2, 3].forEach((q) => {
              nextQuarters[q] = (rec.quarters[q] || []).map((t) => ({
                ...t,
                selfSL: 0,
                selfCL: 0,
                selfTD: 0,
                evalSL: 0,
                evalCL: 0,
                evalTD: 0,
              }));
            });
            nextRecords[idKey] = { ...rec, quarters: nextQuarters };
          });
          return { ...prev, staffRecords: nextRecords };
        });
        setConfirmModal(null);
        showToast('Đã đặt lại toàn bộ điểm tự chấm & đánh giá về 0%!');
      },
    });
  };

  // ============================================================================
  // HÀM XUẤT WORD (.DOC) & EXCEL (.CSV) CHO TOÀN BỘ 13 BIỂU MẪU
  // ============================================================================

  const handleExportFormWord = (formCode) => {
    const deptObj = DEPARTMENTS.find((d) => d.id === selectedDeptId) || DEPARTMENTS[0];
    const staff = activeStaff;
    const rec = activeRecord;
    const ann = activeStaffAnnual;

    if (formCode === 'CATALOG') {
      downloadWordDoc('Danh_muc_Cong_viec_Day_Du_16_Vi_Tri_THPT_Nam_Truc_2026_2027.doc', buildCatalogWordHtml(), false);
      showToast('Đã tải về tệp Word Danh mục Công việc đầy đủ 16 vị trí (.doc)!');
      return;
    }

    if (formCode === 'BM02') {
      const tasks = rec.quarters[selectedQuarter] || [];
      const html = `
        ${buildOfficialHeaderHtml()}
        <h2>PHIẾU GIAO NHIỆM VỤ QUÝ ${selectedQuarter} CHO VIÊN CHỨC (BIỂU MẪU 02)</h2>
        <p class="center italic">Năm học 2026 - 2027</p>
        <p><b>Họ và tên:</b> ${staff.name} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Chức vụ / VTVL:</b> ${staff.role} (${staff.vtvlCode}) &nbsp;&nbsp;|&nbsp;&nbsp; <b>Tổ:</b> ${DEPARTMENTS.find((d) => d.id === staff.dept)?.name}</p>
        <table>
          <thead>
            <tr>
              <th style="width:32px;">TT</th>
              <th style="width:45px;">Trục</th>
              <th style="width:70px;">Mã</th>
              <th>Tên sản phẩm, công việc giao</th>
              <th style="width:140px;">Minh chứng</th>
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
                <td>${(t.evidenceFiles || []).map((f) => f.name).join(', ') || 'Theo quy định'}</td>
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
            <td class="center" style="width:33%;"><b>VIÊN CHỨC NHẬN NHIỆM VỤ</b><br/><br/><br/>${staff.name}</td>
            <td class="center" style="width:33%;"><b>NGƯỜI GIAO NHIỆM VỤ</b><br/><br/><br/>Tổ trưởng</td>
            <td class="center" style="width:34%;"><b>HIỆU TRƯỞNG PHÊ DUYỆT</b><br/><br/><br/>Đào Văn Duẩn</td>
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
      const html = `
        ${buildOfficialHeaderHtml()}
        <h2>BẢNG THEO DÕI VÀ TÍNH ĐIỂM QUÝ ${selectedQuarter} CỦA VIÊN CHỨC (BIỂU MẪU 03)</h2>
        <p><b>Họ và tên:</b> ${staff.name} &nbsp;&nbsp;|&nbsp;&nbsp; <b>VTVL:</b> ${staff.vtvlCode} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Tổ:</b> ${DEPARTMENTS.find((d) => d.id === staff.dept)?.name}</p>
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
      `;
      downloadWordDoc(`BM03_BangTinhDiem_Q${selectedQuarter}_${staff.name}.doc`, html, true);
      showToast(`Đã xuất tệp Word Biểu mẫu 03 Quý ${selectedQuarter} của ${staff.name}!`);
      return;
    }

    if (formCode === 'BM01') {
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
            <td class="center" style="width:50%;"><b>VIÊN CHỨC TỰ XẾP LOẠI</b><br/><br/><br/>${staff.name}</td>
            <td class="center" style="width:50%;"><b>HIỆU TRƯỞNG XẾP LOẠI</b><br/><br/><br/>Đào Văn Duẩn</td>
          </tr>
        </table>
      `;
      downloadWordDoc(`BM01_PhieuXepLoai_${staff.name}.doc`, html, false);
      showToast(`Đã xuất tệp Word Biểu mẫu 01 của ${staff.name}!`);
      return;
    }

    if (formCode === 'BM05') {
      const m = data.meetings[selectedDeptId];
      const members = STAFF_DATA.filter((s) => s.dept === selectedDeptId && s.group !== 0);
      const html = `
        ${buildOfficialHeaderHtml()}
        <h2>BIÊN BẢN HỌP NHẬN XÉT, ĐÁNH GIÁ VIÊN CHỨC NĂM HỌC 2026 - 2027 (BIỂU MẪU 05)</h2>
        <p><b>Đơn vị họp:</b> ${deptObj.name} – Trường THPT Nam Trực<br/>
        <b>Thời gian:</b> ${m?.date || '15/06/2027'} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Địa điểm:</b> ${m?.location || 'Phòng họp Tổ'}<br/>
        <b>Chủ trì:</b> ${m?.chair || ''} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Thư ký:</b> ${m?.secretary || ''}<br/>
        <b>Thành phần:</b> Tổng số ${m?.totalMembers || members.length} người; có mặt ${m?.presentMembers || members.length} người.</p>
        <table>
          <thead>
            <tr>
              <th>TT</th>
              <th>Họ và tên</th>
              <th>Điểm năm</th>
              <th>Ý kiến nhận xét chủ yếu</th>
              <th>Mức đề xuất</th>
              <th>Biểu quyết</th>
            </tr>
          </thead>
          <tbody>
            ${members
              .map((st, i) => {
                const stAnn = computedAnnual.staffMap[st.id];
                const v = m?.memberVotes?.[st.id] || {};
                return `
                  <tr>
                    <td class="center">${i + 1}</td>
                    <td class="bold">${st.name}</td>
                    <td class="center bold">${stAnn.totalYear.toFixed(2)}</td>
                    <td>${v.comment || ''}</td>
                    <td class="center">${v.proposedRank && v.proposedRank !== 'Tự động theo điểm' ? v.proposedRank : stAnn.finalRank}</td>
                    <td class="center">${v.votesFor || members.length}/${m?.presentMembers || members.length}</td>
                  </tr>`;
              })
              .join('')}
          </tbody>
        </table>
        <table class="no-border" style="margin-top:16px;">
          <tr>
            <td class="center" style="width:50%;"><b>THƯ KÝ CUỘC HỌP</b><br/><br/><br/>${m?.secretary || ''}</td>
            <td class="center" style="width:50%;"><b>CHỦ TRÌ CUỘC HỌP</b><br/><br/><br/>${m?.chair || ''}</td>
          </tr>
        </table>
      `;
      downloadWordDoc(`BM05_BienBanHopTo_${deptObj.shortName}.doc`, html, false);
      showToast(`Đã xuất tệp Word Biên bản họp tổ (BM 05) của ${deptObj.name}!`);
      return;
    }

    const genericHtml = `
      ${buildOfficialHeaderHtml()}
      <h2>BIỂU MẪU ${formCode} – HỆ THỐNG ĐÁNH GIÁ CHẤT LƯỢNG NĂM HỌC 2026 - 2027</h2>
      <p class="center"><b>Đơn vị:</b> ${deptObj.name} &nbsp;|&nbsp; <b>Họ tên:</b> ${staff.name}</p>
      <table>
        <thead>
          <tr>
            <th>TT</th>
            <th>Họ và tên / Đơn vị</th>
            <th>Chức vụ / VTVL</th>
            <th>Điểm A (/30)</th>
            <th>Điểm B (/70)</th>
            <th>Tổng điểm (/100)</th>
            <th>Xếp loại</th>
          </tr>
        </thead>
        <tbody>
          ${
            formCode.startsWith('TC')
              ? Object.values(computedDepts)
                  .map(
                    (d, i) => `
                <tr>
                  <td class="center">${i + 1}</td>
                  <td class="bold">${d.name}</td>
                  <td>${d.phtInCharge}</td>
                  <td class="center">${d.scoreA.toFixed(2)}</td>
                  <td class="center">${d.scoreB.toFixed(2)}</td>
                  <td class="center bold">${d.totalScore.toFixed(2)}</td>
                  <td class="center bold">${d.finalRank}</td>
                </tr>`
                  )
                  .join('')
              : (formCode === 'BM04'
                  ? STAFF_DATA.filter((s) => s.dept === selectedDeptId && s.group !== 0)
                  : STAFF_DATA.filter((s) => s.group !== 0)
                )
                  .map((s, i) => {
                    const a = computedAnnual.staffMap[s.id];
                    return `
                  <tr>
                    <td class="center">${i + 1}</td>
                    <td class="bold">${s.name}</td>
                    <td>${s.role} (${s.vtvlCode})</td>
                    <td class="center">${a.aEval.toFixed(2)}</td>
                    <td class="center">${a.bYear.toFixed(2)}</td>
                    <td class="center bold">${a.totalYear.toFixed(2)}</td>
                    <td class="center bold">${a.finalRank}</td>
                  </tr>`;
                  })
                  .join('')
          }
        </tbody>
      </table>
    `;
    downloadWordDoc(`${formCode}_THPT_Nam_Truc_2026_2027.doc`, genericHtml, true);
    showToast(`Đã xuất tệp Word ${formCode} (.doc)!`);
  };

  const rankBadge = (rank) => {
    if (!rank) return null;
    if (rank.includes('xuất sắc')) {
      return <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">{rank}</span>;
    }
    if (rank.includes('tốt')) {
      return <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-blue-100 text-blue-800 border border-blue-200">{rank}</span>;
    }
    if (rank.includes('Không hoàn thành')) {
      return <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800 border border-rose-200">{rank}</span>;
    }
    return <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-200">{rank}</span>;
  };

  const activeTasks = activeRecord.quarters[selectedQuarter] || [];
  const activeSelfSummary = useMemo(() => calcQuarterSummary(activeTasks, 'self'), [activeTasks]);
  const activeEvalSummary = useMemo(() => calcQuarterSummary(activeTasks, 'eval'), [activeTasks]);
  const activeCriteriaASummary = useMemo(() => calcCriteriaAScore(activeRecord.criteriaA, 'eval'), [activeRecord.criteriaA]);

  // ============================================================================
  // GIAO DIỆN CHÍNH
  // ============================================================================

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col">
      {/* Thông báo nhanh (Toast) */}
      {toastMsg && (
        <div
          className={`fixed bottom-5 right-5 z-50 max-w-md px-4 py-3 rounded-xl shadow-xl border flex items-center gap-2.5 text-xs font-semibold transition-all ${
            toastMsg.type === 'error'
              ? 'bg-rose-900 text-white border-rose-700'
              : toastMsg.type === 'info'
              ? 'bg-slate-800 text-white border-slate-700'
              : 'bg-emerald-900 text-white border-emerald-700'
          }`}
        >
          {toastMsg.type === 'error' ? <AlertTriangle className="w-4 h-4 shrink-0 text-amber-300" /> : <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-300" />}
          <span>{toastMsg.text}</span>
        </div>
      )}

      {/* Thanh tiêu đề trên cùng */}
      <header className="bg-blue-950 text-white shadow-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-300/30 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm sm:text-base font-extrabold tracking-tight">TRƯỜNG THPT NAM TRỰC — ĐÁNH GIÁ VIÊN CHỨC</h1>
                <span className="hidden md:inline-block text-[10px] px-2 py-0.5 rounded bg-blue-800 text-blue-200 font-semibold">
                  NĐ 233/2026 & QĐ 227-QĐ/TW
                </span>
              </div>
              <p className="text-[11px] text-blue-200">
                Đang đăng nhập: <strong className="text-white">{currentUser.name}</strong> ({currentUser.role}{isAdmin ? ' — Toàn hệ thống' : ` — ${DEPARTMENTS.find((d) => d.id === currentUser.dept)?.shortName}`})
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => handleExportFormWord('CATALOG')}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition"
              title="Tải trực tiếp tệp Microsoft Word Danh mục công việc đầy đủ 16 vị trí"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Tải Bảng Danh mục Công việc (Word .doc)</span>
              <span className="sm:hidden">Danh mục (.doc)</span>
            </button>

            <button
              onClick={() => setExportModal(true)}
              className="px-3 py-1.5 rounded-lg bg-blue-800 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 border border-blue-700 transition"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-amber-300" />
              <span>Xuất Word (13 Mẫu)</span>
            </button>

            <button
              onClick={onLogout}
              className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1 transition"
              title="Đăng xuất / Đổi tài khoản"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Thoát</span>
            </button>
          </div>
        </div>

        {/* Thanh điều hướng 6 phân hệ */}
        <div className="bg-blue-900/90 border-t border-blue-800/80">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 flex overflow-x-auto no-scrollbar">
            {[
              { id: 'overview', label: '1. Tổng quan & Quy chế', icon: Info },
              { id: 'quarter', label: '2. KPI Quý (BM 02 & 03)', icon: Calendar },
              { id: 'criteriaA', label: '3. Tiêu chí chung (BM 07)', icon: CheckSquare },
              { id: 'annual', label: '4. Tổng hợp & Xếp loại (BM 01,04,05,06)', icon: Award },
              { id: 'departments', label: '5. Đánh giá 07 Tổ (TC-01→06)', icon: Building2 },
              { id: 'cloud', label: '6. Hồ sơ & Đồng bộ Cloud', icon: Cloud },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2.5 text-xs font-bold whitespace-nowrap flex items-center gap-1.5 border-b-2 transition ${
                    active
                      ? 'border-amber-400 text-amber-300 bg-blue-950/60'
                      : 'border-transparent text-blue-100 hover:text-white hover:bg-blue-800/50'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Nội dung chính */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5 space-y-5">
        {/* ====================================================================
            PHÂN HỆ 1: TỔNG QUAN & QUY CHẾ
           ==================================================================== */}
        {activeTab === 'overview' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-xs font-bold text-slate-500 uppercase">Tổng nhân sự hệ thống</p>
                <p className="text-2xl font-extrabold text-blue-950 mt-1">84 CBGVNV</p>
                <p className="text-xs text-slate-500 mt-1">06 Tổ CM + 01 Tổ Văn phòng (08 vị trí)</p>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-xs font-bold text-slate-500 uppercase">Thang điểm chuẩn</p>
                <p className="text-2xl font-extrabold text-emerald-700 mt-1">100,00 điểm</p>
                <p className="text-xs text-slate-500 mt-1">Tiêu chí chung A (30đ) + KPI B năm (70đ)</p>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-xs font-bold text-slate-500 uppercase">Giáo viên Chủ nhiệm</p>
                <p className="text-2xl font-extrabold text-amber-600 mt-1">33 Lớp (18đ+7đ)</p>
                <p className="text-xs text-slate-500 mt-1">Đủ 33 lớp (10A1–12A11), cân bằng với GV bộ môn</p>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-xs font-bold text-slate-500 uppercase">Đủ 16 Danh mục VTVL</p>
                <p className="text-2xl font-extrabold text-indigo-700 mt-1">256 Mã SP</p>
                <p className="text-xs text-slate-500 mt-1">PHT, TT, TP, GV, GVCN, 04 GVKN & 08 Tổ VP</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <h2 className="text-base font-extrabold text-blue-950">Cơ cấu phân nhóm xét tỷ lệ Hoàn thành xuất sắc nhiệm vụ (Điều 26 Quy chế)</h2>
                  <p className="text-xs text-slate-500">Tự động tính trần 20% ([N ÷ 6]) hoặc 25% ([N ÷ 5]) khi Trường được Sở GD&ĐT công nhận Hoàn thành xuất sắc nhiệm vụ.</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleExportFormWord('CATALOG')}
                    className="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm"
                  >
                    <Download className="w-4 h-4" />
                    Tải Bảng Danh mục Công việc đầy đủ 16 Vị trí (Word .doc)
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-slate-700">
                      <th className="p-2.5 border border-slate-200 text-left">Nhóm nhiệm vụ tương đồng</th>
                      <th className="p-2.5 border border-slate-200 text-center">Tổng số (N)</th>
                      <th className="p-2.5 border border-slate-200 text-center">Trần 20% ([N÷6])</th>
                      <th className="p-2.5 border border-slate-200 text-center">Trần 25% ([N÷5])</th>
                      <th className="p-2.5 border border-slate-200 text-center">Đủ ĐK ≥90đ</th>
                      <th className="p-2.5 border border-slate-200 text-center">Được xếp HTXSNV</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { grp: 1, label: 'Nhóm 1: Phó Hiệu trưởng, Tổ trưởng, Tổ phó (14 người)' },
                      { grp: 2, label: 'Nhóm 2: Giáo viên giảng dạy không giữ chức vụ quản lý (62 người)' },
                      { grp: 3, label: 'Nhóm 3: Viên chức hỗ trợ Tổ Văn phòng (Thiết bị, Y tế, Văn thư, Thư viện - 04 người)' },
                    ].map((row) => {
                      const q = computedAnnual.quotaByGroup[row.grp] || { N: 0, maxSlots: 0, eligibleCount: 0, selectedCount: 0 };
                      return (
                        <tr key={row.grp} className="hover:bg-slate-50">
                          <td className="p-2.5 border border-slate-200 font-semibold">{row.label}</td>
                          <td className="p-2.5 border border-slate-200 text-center font-bold">{q.N}</td>
                          <td className="p-2.5 border border-slate-200 text-center">{Math.floor(q.N / 6)} suất</td>
                          <td className="p-2.5 border border-slate-200 text-center">{Math.floor(q.N / 5)} suất</td>
                          <td className="p-2.5 border border-slate-200 text-center text-blue-700 font-bold">{q.eligibleCount}</td>
                          <td className="p-2.5 border border-slate-200 text-center text-emerald-700 font-extrabold">{q.selectedCount}</td>
                        </tr>
                      );
                    })}
                    <tr className="bg-slate-50">
                      <td className="p-2.5 border border-slate-200 font-semibold text-slate-600">Nhóm 0 (Hiệu trưởng: 01) & Người lao động hợp đồng (Bảo vệ, Phục vụ: 03 — tổng hợp riêng)</td>
                      <td className="p-2.5 border border-slate-200 text-center">4</td>
                      <td colSpan={4} className="p-2.5 border border-slate-200 text-center text-slate-500 italic">
                        Hiệu trưởng do Sở GD&ĐT xếp loại; HĐLĐ theo dõi theo thang 100 điểm và tổng hợp riêng (Điều 2.3).
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            PHÂN HỆ 2: THEO DÕI & CHẤM ĐIỂM KPI QUÝ (BIỂU MẪU 02 & 03)
           ==================================================================== */}
        {activeTab === 'quarter' && (
          <div className="space-y-4">
            {/* Thanh chọn Tổ, Cá nhân, Quý & Nút nhập dữ liệu */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">1. Tổ chuyên môn / Văn phòng</label>
                  <select
                    value={isLeaderOrAdmin ? selectedDeptId : currentUser.dept}
                    disabled={!isLeaderOrAdmin}
                    onChange={(e) => {
                      const dId = e.target.value;
                      setSelectedDeptId(dId);
                      const first = STAFF_DATA.find((s) => (dId === 'ALL' ? true : s.dept === dId));
                      if (first) setSelectedStaffId(first.id);
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-slate-50 disabled:opacity-75"
                  >
                    {isLeaderOrAdmin && <option value="ALL">— Tất cả 07 Tổ (84 người) —</option>}
                    {DEPARTMENTS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">2. Viên chức / Người lao động</label>
                  <select
                    value={activeStaff.id}
                    onChange={(e) => setSelectedStaffId(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white"
                  >
                    {visibleStaffList.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.role})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">3. Diện phân công (Trục T1)</label>
                  {activeStaff.group === 2 && !getConcurrentCatalogForStaff(activeStaff) ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={!canEditTaskAssignment(activeStaff)}
                        onClick={() => handleToggleHomeroom(activeStaff.id, !activeRecord.isHomeroom, activeRecord.homeroomClass || '10A1')}
                        className={`flex-1 px-2.5 py-2 rounded-xl text-xs font-bold border transition ${
                          activeRecord.isHomeroom
                            ? 'bg-amber-50 text-amber-900 border-amber-300'
                            : 'bg-blue-50 text-blue-900 border-blue-200'
                        } disabled:opacity-60`}
                      >
                        {activeRecord.isHomeroom ? `Có GVCN ${activeRecord.homeroomClass} (18+7đ)` : 'Không GVCN (25đ dạy)'}
                      </button>
                      {activeRecord.isHomeroom && canEditTaskAssignment(activeStaff) && (
                        <input
                          type="text"
                          value={activeRecord.homeroomClass || ''}
                          onChange={(e) => handleToggleHomeroom(activeStaff.id, true, e.target.value.toUpperCase())}
                          placeholder="Lớp"
                          className="w-16 px-2 py-2 rounded-xl border border-amber-300 text-xs font-bold text-center"
                        />
                      )}
                    </div>
                  ) : (
                    <div className="px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 truncate">
                      {activeStaff.vtvlCode}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">4. Kỳ đánh giá (Quý)</label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[1, 2, 3].map((q) => (
                      <button
                        key={q}
                        onClick={() => setSelectedQuarter(q)}
                        className={`py-2 rounded-xl text-xs font-extrabold border transition ${
                          selectedQuarter === q
                            ? 'bg-blue-900 text-white border-blue-900 shadow-sm'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        Quý {q === 1 ? 'I' : q === 2 ? 'II' : 'III'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Thanh công cụ hành động & Phân quyền */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 font-semibold text-slate-700">
                    Tổng điểm giao: <strong className={activeEvalSummary.assignedTotal === 70 ? 'text-emerald-700' : 'text-rose-600'}>{activeEvalSummary.assignedTotal.toFixed(2)} / 70,00đ</strong>
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-blue-50 font-semibold text-blue-900">
                    Tự chấm: <strong>{activeSelfSummary.achievedTotal.toFixed(2)}đ</strong>
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-50 font-semibold text-emerald-900">
                    Người ĐG chốt: <strong>{activeEvalSummary.achievedTotal.toFixed(2)}đ</strong>
                  </span>
                  {rankBadge(activeEvalSummary.qRank)}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {isAdmin && (
                    <>
                      <button
                        onClick={() => setPccmModal(true)}
                        className="px-2.5 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 text-xs font-bold flex items-center gap-1"
                        title="Chức năng quản trị hệ thống Admin"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        1. Nhập PCCM (vnEdu)
                      </button>
                      <button
                        onClick={() => setGvcnModal(true)}
                        className="px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold flex items-center gap-1"
                        title="Chức năng quản trị hệ thống Admin"
                      >
                        <Users className="w-3.5 h-3.5" />
                        2. Nhập DS GVCN (Lớp)
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => handleExportFormWord('BM02')}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5 text-blue-700" />
                    Word BM02 (.doc)
                  </button>
                  <button
                    onClick={() => handleExportFormWord('BM03')}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5 text-emerald-700" />
                    Word BM03 (.doc)
                  </button>
                  <button
                    onClick={() => setPrintModal({ code: 'BM03', title: `Biểu mẫu 03 - Quý ${selectedQuarter} - ${activeStaff.name}` })}
                    className="px-2.5 py-1.5 rounded-lg bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    In A4
                  </button>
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
                  {canSelfScore(activeStaff) ? <Unlock className="w-3.5 h-3.5 text-emerald-600" /> : <Lock className="w-3.5 h-3.5 text-amber-600" />}
                  Tự chấm & Nộp minh chứng: <strong>{canSelfScore(activeStaff) ? 'Được phép nhập' : 'Chỉ đọc'}</strong>
                </span>
                <span className="text-slate-300">|</span>
                <span className="flex items-center gap-1 font-semibold text-slate-700">
                  {canEvaluateStaff(activeStaff) ? <Unlock className="w-3.5 h-3.5 text-emerald-600" /> : <Lock className="w-3.5 h-3.5 text-rose-600" />}
                  Người đánh giá chấm: <strong>{canEvaluateStaff(activeStaff) ? 'Được phép chấm' : 'Khóa (Cấp trên chấm)'}</strong>
                </span>
              </div>
            </div>

            {/* Bảng chi tiết đầu việc Quý (BM 02 & BM 03) */}
            <style>{`
              .kpi-num-input::-webkit-outer-spin-button,
              .kpi-num-input::-webkit-inner-spin-button {
                -webkit-appearance: none;
                margin: 0;
              }
              .kpi-num-input {
                -moz-appearance: textfield;
              }
            `}</style>
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-blue-950 text-white">
                      <th className="p-2.5 border border-blue-900 w-10">Trục</th>
                      <th className="p-2.5 border border-blue-900 w-20">Mã SP</th>
                      <th className="p-2.5 border border-blue-900 text-left min-w-[230px]">Tên sản phẩm, công việc được giao</th>
                      <th className="p-2.5 border border-blue-900 w-16">Giao</th>
                      <th className="p-2.5 border border-blue-900 text-left min-w-[210px]">Tệp minh chứng trực tiếp (≤ 2 MB)</th>
                      <th className="p-2.5 border border-blue-900 min-w-[196px] bg-blue-900">Viên chức tự chấm<br/>(SL% / CL% / TĐ%)</th>
                      <th className="p-2.5 border border-blue-900 min-w-[196px] bg-emerald-900">Người đánh giá chấm<br/>(SL% / CL% / TĐ%)</th>
                      <th className="p-2.5 border border-blue-900 min-w-[108px]">KPI / Điểm đạt</th>
                      {canEditTaskAssignment(activeStaff) && <th className="p-2.5 border border-blue-900 w-10">Xóa</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {activeTasks.map((task) => {
                      const canEditDef = canEditTaskAssignment(activeStaff);
                      const canSelf = canSelfScore(activeStaff);
                      const canEval = canEvaluateStaff(activeStaff);
                      const selfRes = calcTaskKPI(task, 'self');
                      const evalRes = calcTaskKPI(task, 'eval');
                      const files = Array.isArray(task.evidenceFiles) ? task.evidenceFiles : [];

                      return (
                        <tr key={task.id} className="hover:bg-slate-50 border-b border-slate-200">
                          <td className="p-2 border-r border-slate-200 text-center font-extrabold text-blue-900">{task.axis}</td>
                          <td className="p-2 border-r border-slate-200 text-center">
                            {canEditDef ? (
                              <input
                                type="text"
                                value={task.code}
                                onChange={(e) => updateTaskField(activeStaff.id, selectedQuarter, task.id, 'code', e.target.value)}
                                className="w-full px-1.5 py-1 rounded border border-slate-300 text-center font-bold"
                              />
                            ) : (
                              <span className="font-bold text-slate-800">{task.code}</span>
                            )}
                          </td>
                          <td className="p-2 border-r border-slate-200">
                            {canEditDef ? (
                              <textarea
                                rows={2}
                                value={task.name}
                                onChange={(e) => updateTaskField(activeStaff.id, selectedQuarter, task.id, 'name', e.target.value)}
                                className="w-full px-2 py-1 rounded border border-slate-300 text-xs leading-snug"
                              />
                            ) : (
                              <p className="text-slate-800 leading-snug">{task.name}</p>
                            )}
                          </td>
                          <td className="p-2 border-r border-slate-200 text-center">
                            {canEditDef ? (
                              <input
                                type="number"
                                step="0.5"
                                value={task.assigned}
                                onChange={(e) => updateTaskField(activeStaff.id, selectedQuarter, task.id, 'assigned', Number(e.target.value))}
                                className="w-16 px-1.5 py-1.5 rounded-lg border border-slate-300 text-center font-bold tabular-nums [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                              />
                            ) : (
                              <span className="font-extrabold text-slate-900 tabular-nums">{Number(task.assigned).toFixed(1)}</span>
                            )}
                          </td>

                          {/* Cột nộp tệp minh chứng trực tiếp (<= 2MB) */}
                          <td className="p-2 border-r border-slate-200 space-y-1.5">
                            {task.suggestedEvidence && (
                              <div className="text-[10px] text-slate-500 bg-slate-50 px-2 py-1 rounded border border-slate-200/80 leading-snug">
                                <span className="font-bold text-slate-600">Gợi ý minh chứng:</span> {task.suggestedEvidence}
                              </div>
                            )}
                            {files.length === 0 ? (
                              <span className="inline-flex items-center gap-1 text-[11px] text-rose-600 font-semibold">
                                <AlertTriangle className="w-3 h-3" /> Chưa nộp tệp (KPI = 0)
                              </span>
                            ) : (
                              <div className="space-y-1">
                                {files.map((f) => (
                                  <div
                                    key={f.id}
                                    className={`flex items-center justify-between gap-1 px-2 py-1 rounded-lg border text-[11px] ${
                                      f.isSample
                                        ? 'bg-amber-50/70 border-amber-200 text-amber-900'
                                        : 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                                    }`}
                                  >
                                    <button
                                      type="button"
                                      onClick={() => setEvidencePreviewModal(f)}
                                      className="flex items-center gap-1 hover:underline font-medium truncate max-w-[155px]"
                                      title={f.isSample ? `Minh chứng mẫu gợi ý: ${f.name}` : `Tệp minh chứng đã nộp: ${f.name}`}
                                    >
                                      <Paperclip className="w-3 h-3 shrink-0" />
                                      <span className="truncate">
                                        {f.isSample ? `[Mẫu] ${f.name}` : f.name}
                                      </span>
                                    </button>
                                    <div className="flex items-center gap-1 shrink-0">
                                      <button
                                        type="button"
                                        onClick={() => setEvidencePreviewModal(f)}
                                        className="p-0.5 text-slate-600 hover:text-blue-700"
                                        title="Xem chi tiết minh chứng"
                                      >
                                        <Eye className="w-3 h-3" />
                                      </button>
                                      {canSelf && (
                                        <button
                                          type="button"
                                          onClick={() => handleRemoveEvidenceFile(activeStaff.id, selectedQuarter, task.id, f.id)}
                                          className="p-0.5 text-rose-600 hover:text-rose-800"
                                          title="Xóa tệp"
                                        >
                                          <X className="w-3 h-3" />
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                            {canSelf && files.length < 3 && (
                              <label className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-[11px] font-bold cursor-pointer transition">
                                <Upload className="w-3 h-3" />
                                <span>Tải tệp (≤2MB)</span>
                                <input
                                  type="file"
                                  accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png"
                                  className="hidden"
                                  onChange={(e) => {
                                    const f = e.target.files?.[0];
                                    if (f) handleUploadEvidenceFile(activeStaff.id, selectedQuarter, task.id, f);
                                    e.target.value = '';
                                  }}
                                />
                              </label>
                            )}
                          </td>

                          {/* Cột Viên chức tự chấm */}
                          <td className="p-2 border-r border-slate-200 bg-blue-50/40 min-w-[196px]">
                            <div className="grid grid-cols-3 gap-1.5">
                              {[
                                { k: 'selfSL', lbl: 'SL' },
                                { k: 'selfCL', lbl: 'CL' },
                                { k: 'selfTD', lbl: 'TĐ' },
                              ].map((f) => (
                                <div key={f.k} className="text-center">
                                  <span className="block text-[10px] text-slate-500 font-bold mb-0.5">{f.lbl}</span>
                                  <input
                                    type="number"
                                    min={0}
                                    max={100}
                                    disabled={!canSelf}
                                    value={task[f.k]}
                                    onChange={(e) => updateTaskField(activeStaff.id, selectedQuarter, task.id, f.k, Number(e.target.value))}
                                    className="kpi-num-input w-full min-w-[50px] px-1.5 py-1.5 rounded-lg border border-blue-300 bg-white text-center font-extrabold text-xs text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none disabled:bg-slate-100 disabled:text-slate-500"
                                  />
                                </div>
                              ))}
                            </div>
                          </td>

                          {/* Cột Người đánh giá chấm */}
                          <td className="p-2 border-r border-slate-200 bg-emerald-50/40 min-w-[196px]">
                            <div className="grid grid-cols-3 gap-1.5">
                              {[
                                { k: 'evalSL', lbl: 'SL' },
                                { k: 'evalCL', lbl: 'CL' },
                                { k: 'evalTD', lbl: 'TĐ' },
                              ].map((f) => (
                                <div key={f.k} className="text-center">
                                  <span className="block text-[10px] text-slate-500 font-bold mb-0.5">{f.lbl}</span>
                                  <input
                                    type="number"
                                    min={0}
                                    max={100}
                                    disabled={!canEval}
                                    value={task[f.k]}
                                    onChange={(e) => updateTaskField(activeStaff.id, selectedQuarter, task.id, f.k, Number(e.target.value))}
                                    className="kpi-num-input w-full min-w-[50px] px-1.5 py-1.5 rounded-lg border border-emerald-300 bg-white text-center font-extrabold text-xs text-slate-900 focus:ring-2 focus:ring-emerald-600 outline-none disabled:bg-slate-100 disabled:text-slate-500"
                                  />
                                </div>
                              ))}
                            </div>
                          </td>

                          <td className="p-2 border-r border-slate-200 text-center space-y-1 min-w-[108px]">
                            <div className="text-[10px] text-blue-800 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100 font-semibold">
                              TC: {selfRes.kpi.toFixed(0)}% ({selfRes.achieved.toFixed(2)}đ)
                            </div>
                            <div className={`text-[11px] px-1.5 py-0.5 rounded font-extrabold ${evalRes.achieved > 0 ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-slate-100 text-slate-500'}`}>
                              ĐG: {evalRes.kpi.toFixed(0)}% ({evalRes.achieved.toFixed(2)}đ)
                            </div>
                          </td>

                          {canEditTaskAssignment(activeStaff) && (
                            <td className="p-2 text-center">
                              <button
                                type="button"
                                onClick={() => handleDeleteTask(activeStaff.id, selectedQuarter, task.id)}
                                className="p-1 text-rose-500 hover:text-rose-700"
                                title="Xóa đầu việc"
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

              {canEditTaskAssignment(activeStaff) && (
                <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => handleAddTask(activeStaff.id, selectedQuarter)}
                    className="px-3 py-1.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Thêm đầu việc mới vào Quý {selectedQuarter === 1 ? 'I' : selectedQuarter === 2 ? 'II' : 'III'}
                  </button>
                  <span className="text-[11px] text-slate-500">
                    Lưu ý: Tổng điểm giao của 06 trục trong mỗi quý phải bằng đúng <strong>70,00 điểm</strong> (Điều 16 Quy chế).
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ====================================================================
            PHÂN HỆ 3: TIÊU CHÍ CHUNG CUỐI NĂM (BIỂU MẪU 07 - TỐI ĐA 30 ĐIỂM)
           ==================================================================== */}
        {activeTab === 'criteriaA' && (
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase">Viên chức đang đánh giá</label>
                  <select
                    value={activeStaff.id}
                    onChange={(e) => setSelectedStaffId(Number(e.target.value))}
                    className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold bg-slate-50"
                  >
                    {visibleStaffList.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.role})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
                  Tổng điểm Tiêu chí chung (A): <strong className="text-emerald-800 text-sm">{activeCriteriaASummary.totalA.toFixed(2)} / 30,00đ</strong>
                  {activeCriteriaASummary.totalA >= 27 && !activeCriteriaASummary.hasDatOrChuaDat ? (
                    <span className="ml-2 text-[11px] font-bold text-emerald-700">✓ Đạt mức Thực hiện tốt (ĐK HTXSNV)</span>
                  ) : (
                    <span className="ml-2 text-[11px] font-bold text-amber-700">! Chưa đạt chuẩn Thực hiện tốt (cần ≥27đ & không có mức Đạt)</span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleExportFormWord('BM07')}
                  className="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  Tải Word BM07 (.doc)
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-blue-950 text-white">
                    <th className="p-2.5 border border-blue-900 w-12">Mã</th>
                    <th className="p-2.5 border border-blue-900 text-left">Nội dung tiêu chí chung (Phụ lục 2)</th>
                    <th className="p-2.5 border border-blue-900 w-20">Tối đa</th>
                    <th className="p-2.5 border border-blue-900 w-32 bg-blue-900">Viên chức tự chấm</th>
                    <th className="p-2.5 border border-blue-900 w-32 bg-emerald-900">Người đánh giá</th>
                    <th className="p-2.5 border border-blue-900 w-20">Điểm chốt</th>
                  </tr>
                </thead>
                <tbody>
                  {CRITERIA_A_DEF.map((grp) => (
                    <React.Fragment key={grp.group}>
                      <tr className="bg-slate-100 font-extrabold text-blue-950">
                        <td colSpan={6} className="p-2.5 border-b border-slate-200">
                          {grp.group}
                        </td>
                      </tr>
                      {grp.items.map((item) => {
                        const entry = activeRecord.criteriaA?.[item.key] || {};
                        const canSelf = canSelfScore(activeStaff);
                        const canEval = canEvaluateStaff(activeStaff);
                        const pts = item.isInnovation
                          ? Number(entry.innovationLevel ?? 3)
                          : +(item.max * (LEVEL_MULTIPLIER[entry.evalLevel || 'Tốt'] ?? 1)).toFixed(2);

                        return (
                          <tr key={item.key} className="border-b border-slate-200 hover:bg-slate-50">
                            <td className="p-2 text-center font-bold text-slate-600">{item.key}</td>
                            <td className="p-2">
                              <p className="font-medium text-slate-800">{item.label}</p>
                              {item.isInnovation && (
                                <select
                                  disabled={!canEval && !canSelf}
                                  value={entry.innovationLevel ?? 3}
                                  onChange={(e) => updateCriteriaA(activeStaff.id, item.key, 'innovationLevel', Number(e.target.value))}
                                  className="mt-1.5 w-full max-w-xl px-2.5 py-1.5 rounded-lg border border-indigo-200 bg-indigo-50/50 text-xs font-semibold text-indigo-950"
                                >
                                  {INNOVATION_OPTIONS.map((opt) => (
                                    <option key={opt.value} value={opt.value}>
                                      {opt.label}
                                    </option>
                                  ))}
                                </select>
                              )}
                            </td>
                            <td className="p-2 text-center font-bold">{item.max.toFixed(2)}</td>
                            <td className="p-2 text-center bg-blue-50/30">
                              {item.isInnovation ? (
                                <span className="font-bold text-indigo-800">{Number(entry.innovationLevel ?? 3).toFixed(2)}đ</span>
                              ) : (
                                <select
                                  disabled={!canSelf}
                                  value={entry.selfLevel || 'Tốt'}
                                  onChange={(e) => updateCriteriaA(activeStaff.id, item.key, 'selfLevel', e.target.value)}
                                  className="px-2 py-1 rounded border border-blue-200 text-xs font-bold disabled:bg-slate-100"
                                >
                                  {Object.keys(LEVEL_MULTIPLIER).map((lvl) => (
                                    <option key={lvl} value={lvl}>
                                      {lvl}
                                    </option>
                                  ))}
                                </select>
                              )}
                            </td>
                            <td className="p-2 text-center bg-emerald-50/30">
                              {item.isInnovation ? (
                                <span className="font-bold text-emerald-800">{Number(entry.innovationLevel ?? 3).toFixed(2)}đ</span>
                              ) : (
                                <select
                                  disabled={!canEval}
                                  value={entry.evalLevel || 'Tốt'}
                                  onChange={(e) => updateCriteriaA(activeStaff.id, item.key, 'evalLevel', e.target.value)}
                                  className="px-2 py-1 rounded border border-emerald-200 text-xs font-bold disabled:bg-slate-100"
                                >
                                  {Object.keys(LEVEL_MULTIPLIER).map((lvl) => (
                                    <option key={lvl} value={lvl}>
                                      {lvl}
                                    </option>
                                  ))}
                                </select>
                              )}
                            </td>
                            <td className="p-2 text-center font-extrabold text-emerald-800">{pts.toFixed(2)}</td>
                          </tr>
                        );
                      })}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ====================================================================
            PHÂN HỆ 4: TỔNG HỢP & XẾP LOẠI CUỐI NĂM (BM 01, BM 04, BM 05, BM 06)
           ==================================================================== */}
        {activeTab === 'annual' && (
          <div className="space-y-5">
            {/* Phiếu xếp loại cá nhân (BM 01) */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <h2 className="text-base font-extrabold text-blue-950">Biểu mẫu 01 — Phiếu xếp loại chất lượng viên chức ({activeStaff.name})</h2>
                  <p className="text-xs text-slate-500">Liên thông tự động điểm B 3 quý (70đ) + Tiêu chí chung A (30đ) = {activeStaffAnnual.totalYear.toFixed(2)} điểm.</p>
                </div>
                <div className="flex items-center gap-2">
                  {rankBadge(activeStaffAnnual.finalRank)}
                  <button
                    onClick={() => handleExportFormWord('BM01')}
                    className="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Tải Word BM01 (.doc)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-6 gap-2.5 text-center">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="block text-[10px] font-bold text-slate-500">B Quý I</span>
                  <strong className="text-sm text-slate-900">{activeStaffAnnual.q1Pts.toFixed(2)}</strong>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="block text-[10px] font-bold text-slate-500">B Quý II</span>
                  <strong className="text-sm text-slate-900">{activeStaffAnnual.q2Pts.toFixed(2)}</strong>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="block text-[10px] font-bold text-slate-500">B Quý III</span>
                  <strong className="text-sm text-slate-900">{activeStaffAnnual.q3Pts.toFixed(2)}</strong>
                </div>
                <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200">
                  <span className="block text-[10px] font-bold text-blue-700">B Năm (/70)</span>
                  <strong className="text-sm text-blue-950">{activeStaffAnnual.bYear.toFixed(2)}</strong>
                </div>
                <div className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-200">
                  <span className="block text-[10px] font-bold text-indigo-700">Điểm A (/30)</span>
                  <strong className="text-sm text-indigo-950">{activeStaffAnnual.aEval.toFixed(2)}</strong>
                </div>
                <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
                  <span className="block text-[10px] font-bold text-emerald-700">TỔNG NĂM</span>
                  <strong className="text-base text-emerald-800">{activeStaffAnnual.totalYear.toFixed(2)}</strong>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Ưu điểm nổi bật (Viên chức tự nhận xét)</label>
                  <textarea
                    rows={3}
                    disabled={!canSelfScore(activeStaff)}
                    value={activeRecord.bm01?.strengths || ''}
                    onChange={(e) => updateBm01(activeStaff.id, 'strengths', e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs disabled:bg-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Hạn chế, khuyết điểm (Viên chức tự nhận xét)</label>
                  <textarea
                    rows={3}
                    disabled={!canSelfScore(activeStaff)}
                    value={activeRecord.bm01?.weaknesses || ''}
                    onChange={(e) => updateBm01(activeStaff.id, 'weaknesses', e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs disabled:bg-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Ý kiến nhận xét của Cấp có thẩm quyền (Hiệu trưởng / Tổ trưởng)</label>
                  <input
                    type="text"
                    disabled={!canEvaluateStaff(activeStaff)}
                    value={activeRecord.bm01?.leadershipComment || ''}
                    onChange={(e) => updateBm01(activeStaff.id, 'leadershipComment', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs disabled:bg-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Quyết định xếp loại cuối năm (Hiệu trưởng phê duyệt)</label>
                  <select
                    disabled={!isPrincipal}
                    value={activeRecord.bm01?.finalRank || ''}
                    onChange={(e) => updateBm01(activeStaff.id, 'finalRank', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-slate-50 disabled:opacity-75"
                  >
                    <option value="">Tự động theo điểm & trần tỷ lệ ({activeStaffAnnual.autoRank})</option>
                    <option value="Hoàn thành xuất sắc nhiệm vụ">Hoàn thành xuất sắc nhiệm vụ</option>
                    <option value="Hoàn thành tốt nhiệm vụ">Hoàn thành tốt nhiệm vụ</option>
                    <option value="Hoàn thành nhiệm vụ">Hoàn thành nhiệm vụ</option>
                    <option value="Không hoàn thành nhiệm vụ">Không hoàn thành nhiệm vụ</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Biên bản họp tổ (BM 05) */}
            {(isLeaderOrAdmin || isDeptHead) && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                  <div>
                    <h2 className="text-base font-extrabold text-blue-950">
                      Biểu mẫu 05 — Biên bản họp nhận xét, đánh giá viên chức ({DEPARTMENTS.find((d) => d.id === selectedDeptId)?.name})
                    </h2>
                    <p className="text-xs text-slate-500">Cuộc họp tổ bắt buộc có từ 2/3 số thành viên trở lên tham dự (Khoản 2 Điều 29).</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleAutoFillMeetingComments(selectedDeptId)}
                      className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 text-xs font-bold"
                    >
                      Điền tự động nhận xét từ điểm năm
                    </button>
                    <button
                      onClick={() => handleExportFormWord('BM05')}
                      className="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Tải Word BM05 (.doc)
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Ngày họp</label>
                    <input
                      type="text"
                      value={data.meetings[selectedDeptId]?.date || ''}
                      onChange={(e) => updateMeeting(selectedDeptId, 'date', e.target.value)}
                      className="w-full px-3 py-1.5 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Chủ trì cuộc họp</label>
                    <input
                      type="text"
                      value={data.meetings[selectedDeptId]?.chair || ''}
                      onChange={(e) => updateMeeting(selectedDeptId, 'chair', e.target.value)}
                      className="w-full px-3 py-1.5 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Thư ký ghi biên bản</label>
                    <input
                      type="text"
                      value={data.meetings[selectedDeptId]?.secretary || ''}
                      onChange={(e) => updateMeeting(selectedDeptId, 'secretary', e.target.value)}
                      className="w-full px-3 py-1.5 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Số có mặt / Tổng số</label>
                    <input
                      type="number"
                      value={data.meetings[selectedDeptId]?.presentMembers || 0}
                      onChange={(e) => updateMeeting(selectedDeptId, 'presentMembers', Number(e.target.value))}
                      className="w-full px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-100 text-slate-700">
                        <th className="p-2 border border-slate-200 w-10">TT</th>
                        <th className="p-2 border border-slate-200 text-left">Họ và tên</th>
                        <th className="p-2 border border-slate-200 w-20">Điểm năm</th>
                        <th className="p-2 border border-slate-200 text-left">Ý kiến nhận xét chủ yếu của tổ</th>
                        <th className="p-2 border border-slate-200 w-44">Mức tổ đề xuất</th>
                      </tr>
                    </thead>
                    <tbody>
                      {STAFF_DATA.filter((s) => s.dept === selectedDeptId && s.group !== 0).map((st, idx) => {
                        const ann = computedAnnual.staffMap[st.id];
                        const vote = data.meetings[selectedDeptId]?.memberVotes?.[st.id] || {};
                        return (
                          <tr key={st.id} className="border-b border-slate-200">
                            <td className="p-2 text-center">{idx + 1}</td>
                            <td className="p-2 font-bold">{st.name}</td>
                            <td className="p-2 text-center font-extrabold text-blue-900">{ann.totalYear.toFixed(2)}</td>
                            <td className="p-2">
                              <input
                                type="text"
                                value={vote.comment || ''}
                                onChange={(e) => updateMeetingMember(selectedDeptId, st.id, 'comment', e.target.value)}
                                className="w-full px-2 py-1 rounded border border-slate-300 text-xs"
                              />
                            </td>
                            <td className="p-2">
                              <select
                                value={vote.proposedRank || 'Tự động theo điểm'}
                                onChange={(e) => updateMeetingMember(selectedDeptId, st.id, 'proposedRank', e.target.value)}
                                className="w-full px-2 py-1 rounded border border-slate-300 text-xs font-semibold"
                              >
                                <option value="Tự động theo điểm">Theo điểm ({ann.finalRank})</option>
                                <option value="Hoàn thành xuất sắc nhiệm vụ">Hoàn thành xuất sắc nhiệm vụ</option>
                                <option value="Hoàn thành tốt nhiệm vụ">Hoàn thành tốt nhiệm vụ</option>
                                <option value="Hoàn thành nhiệm vụ">Hoàn thành nhiệm vụ</option>
                              </select>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Bảng tổng hợp toàn Trường & Đối chiếu tỷ lệ 20% / 25% (Biểu mẫu 06) */}
            {isLeaderOrAdmin && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                  <div>
                    <h2 className="text-base font-extrabold text-blue-950">Biểu mẫu 06 — Bảng tổng hợp kết quả xếp loại toàn Trường (84 nhân sự)</h2>
                    <p className="text-xs text-slate-500">Tự động sắp xếp thứ tự điểm từ cao xuống thấp trong từng nhóm và khóa trần tỷ lệ 20% / 25%.</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 cursor-pointer">
                      <input
                        type="checkbox"
                        disabled={!isPrincipal}
                        checked={data.schoolExcellent}
                        onChange={(e) => setData((p) => ({ ...p, schoolExcellent: e.target.checked }))}
                      />
                      <span>Trường đạt HTXSNV (Mở trần 25% = [N÷5])</span>
                    </label>
                    <select
                      value={partyFilter}
                      onChange={(e) => setPartyFilter(e.target.value)}
                      className="px-2.5 py-1.5 rounded-xl border border-slate-300 text-xs font-semibold"
                    >
                      <option value="ALL">Tất cả CBGVNV</option>
                      <option value="PARTY">Chỉ lọc Đảng viên (QĐ 227-QĐ/TW)</option>
                    </select>
                    <button
                      onClick={() => handleExportFormWord('BM06')}
                      className="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Tải Word BM06 (.doc)
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto max-h-[520px]">
                  <table className="w-full text-xs border-collapse">
                    <thead className="sticky top-0 bg-blue-950 text-white z-10">
                      <tr>
                        <th className="p-2 border border-blue-900 w-10">TT</th>
                        <th className="p-2 border border-blue-900 text-left">Họ và tên</th>
                        <th className="p-2 border border-blue-900 text-left">Tổ / Chức vụ</th>
                        <th className="p-2 border border-blue-900 w-16">Nhóm</th>
                        <th className="p-2 border border-blue-900 w-16">Điểm A</th>
                        <th className="p-2 border border-blue-900 w-16">B Năm</th>
                        <th className="p-2 border border-blue-900 w-20">Tổng năm</th>
                        <th className="p-2 border border-blue-900 w-20">Vượt mức</th>
                        <th className="p-2 border border-blue-900">Xếp loại chính thức</th>
                      </tr>
                    </thead>
                    <tbody>
                      {computedAnnual.rawStaff
                        .filter((s) => (partyFilter === 'PARTY' ? s.isPartyMember : true))
                        .sort((a, b) => a.group - b.group || b.totalYear - a.totalYear)
                        .map((s, i) => {
                          const ann = computedAnnual.staffMap[s.id];
                          return (
                            <tr key={s.id} className="border-b border-slate-200 hover:bg-slate-50">
                              <td className="p-2 text-center">{i + 1}</td>
                              <td className="p-2 font-bold">
                                {s.name}
                                {s.isPartyMember && <span className="ml-1.5 text-[10px] px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">ĐV</span>}
                              </td>
                              <td className="p-2 text-slate-600">{DEPARTMENTS.find((d) => d.id === s.dept)?.shortName} — {s.role}</td>
                              <td className="p-2 text-center font-bold">Nhóm {s.group}</td>
                              <td className="p-2 text-center">{ann.aEval.toFixed(2)}</td>
                              <td className="p-2 text-center">{ann.bYear.toFixed(2)}</td>
                              <td className="p-2 text-center font-extrabold text-blue-950">{ann.totalYear.toFixed(2)}</td>
                              <td className="p-2 text-center">{ann.overPercent.toFixed(0)}%</td>
                              <td className="p-2 text-center">{rankBadge(ann.finalRank)}</td>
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

        {/* ====================================================================
            PHÂN HỆ 5: ĐÁNH GIÁ, XẾP LOẠI 07 TỔ (MẪU TC-01 → TC-06)
           ==================================================================== */}
        {activeTab === 'departments' && (
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase">Chọn Tổ đánh giá</label>
                  <select
                    value={activeDeptEvalId}
                    disabled={!isLeaderOrAdmin}
                    onChange={(e) => setActiveDeptEvalId(e.target.value)}
                    className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold bg-slate-50 disabled:opacity-75"
                  >
                    {DEPARTMENTS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>
                {(() => {
                  const dInfo = computedDepts[activeDeptEvalId];
                  return (
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-2.5 py-1 rounded-lg bg-slate-100 font-bold">Điểm A: {dInfo.scoreA.toFixed(2)}/30</span>
                      <span className="px-2.5 py-1 rounded-lg bg-blue-50 font-bold text-blue-900">Điểm B: {dInfo.scoreB.toFixed(2)}/70</span>
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-50 font-extrabold text-emerald-900">Tổng: {dInfo.totalScore.toFixed(2)}/100</span>
                      <span className="px-2.5 py-1 rounded-lg bg-amber-50 font-semibold text-amber-900">Vượt mức: {dInfo.overRate.toFixed(1)}%</span>
                      {rankBadge(dInfo.finalRank)}
                    </div>
                  );
                })()}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleExportFormWord('TC-05')}
                  className="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  Tải Word Tổng hợp 07 Tổ (TC-05)
                </button>
              </div>
            </div>

            {/* Bảng tổng hợp 07 Tổ (Mẫu TC-05) */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <span className="text-xs font-extrabold text-blue-950 uppercase">Bảng tổng hợp kết quả 07 Tổ (Mẫu TC-05 — Tối đa 01 Tổ HTXSNV)</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-blue-950 text-white">
                      <th className="p-2 border border-blue-900 w-10">TT</th>
                      <th className="p-2 border border-blue-900 text-left">Tên Tổ</th>
                      <th className="p-2 border border-blue-900 w-20">A (/30)</th>
                      <th className="p-2 border border-blue-900 w-20">B (/70)</th>
                      <th className="p-2 border border-blue-900 w-24">Tổng (/100)</th>
                      <th className="p-2 border border-blue-900 w-24">Đúng hạn</th>
                      <th className="p-2 border border-blue-900 w-24">Vượt mức</th>
                      <th className="p-2 border border-blue-900">Xếp loại công nhận</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DEPARTMENTS.map((d, i) => {
                      const info = computedDepts[d.id];
                      return (
                        <tr
                          key={d.id}
                          onClick={() => isLeaderOrAdmin && setActiveDeptEvalId(d.id)}
                          className={`border-b border-slate-200 cursor-pointer ${
                            activeDeptEvalId === d.id ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                          }`}
                        >
                          <td className="p-2 text-center">{i + 1}</td>
                          <td className="p-2 font-bold text-slate-900">{d.name}</td>
                          <td className="p-2 text-center">{info.scoreA.toFixed(2)}</td>
                          <td className="p-2 text-center">{info.scoreB.toFixed(2)}</td>
                          <td className="p-2 text-center font-extrabold text-blue-950">{info.totalScore.toFixed(2)}</td>
                          <td className="p-2 text-center">{info.onTimeRate.toFixed(0)}%</td>
                          <td className="p-2 text-center">{info.overRate.toFixed(1)}%</td>
                          <td className="p-2 text-center">{rankBadge(info.finalRank)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Bảng chấm chi tiết nhiệm vụ B1.1 của Tổ đang chọn (Mẫu TC-01 & TC-03) */}
            {(() => {
              const deptRec = data.departments[activeDeptEvalId];
              const deptMeta = DEPARTMENTS.find((d) => d.id === activeDeptEvalId);
              const baseTasks = activeDeptEvalId === 'VAN_PHONG' ? VP_DEPT_TASKS : CM_DEPT_TASKS;
              const editable = canEditDept(activeDeptEvalId);

              return (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="p-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-blue-950">
                      Chi tiết nhiệm vụ B1.1 của {deptMeta?.name} (Mẫu TC-01 & TC-03)
                    </span>
                    <div className="flex items-center gap-3 text-xs">
                      <label className="inline-flex items-center gap-1.5 font-semibold">
                        <input
                          type="checkbox"
                          disabled={!editable}
                          checked={Boolean(deptRec?.useCol25)}
                          onChange={(e) => updateDeptEv(activeDeptEvalId, { useCol25: e.target.checked })}
                        />
                        <span>Dùng cột 25đ (có nhiệm vụ đột xuất B1.2 = 5đ)</span>
                      </label>
                      <div className="flex items-center gap-1">
                        <span className="font-semibold">Tỷ lệ hài lòng (B2.2):</span>
                        <input
                          type="number"
                          min={0}
                          max={100}
                          disabled={!editable}
                          value={deptRec?.b22Satisfaction ?? 95}
                          onChange={(e) => updateDeptEv(activeDeptEvalId, { b22Satisfaction: Number(e.target.value) })}
                          className="w-14 px-1.5 py-0.5 rounded border border-slate-300 text-center font-bold"
                        />
                        <span>%</span>
                      </div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-100 text-slate-700">
                          <th className="p-2 border border-slate-200 w-16">Mã</th>
                          <th className="p-2 border border-slate-200 text-left">Nhiệm vụ của Tổ</th>
                          <th className="p-2 border border-slate-200 w-20">Điểm chuẩn</th>
                          <th className="p-2 border border-slate-200 w-28">Mức chấm (0-4)</th>
                          <th className="p-2 border border-slate-200 w-20">Đúng hạn</th>
                          <th className="p-2 border border-slate-200 w-20">Vượt mức</th>
                          <th className="p-2 border border-slate-200 w-20">Điểm đạt</th>
                        </tr>
                      </thead>
                      <tbody>
                        {baseTasks.map((t) => {
                          if (activeDeptEvalId !== 'VAN_PHONG' && t.code === 'CM12' && !deptMeta?.hasCM12) return null;
                          let maxPts = deptRec?.useCol25 ? t.c25 : t.c30;
                          if (activeDeptEvalId !== 'VAN_PHONG' && !deptMeta?.hasCM12 && (t.code === 'CM04' || t.code === 'CM05')) {
                            maxPts += 1;
                          }
                          const entry = deptRec?.b11Scores?.[t.code] || { level: 4, overTarget: false, onTime: true };
                          const achieved = +((maxPts * (entry.level ?? 4)) / 4).toFixed(2);

                          return (
                            <tr key={t.code} className="border-b border-slate-200 hover:bg-slate-50">
                              <td className="p-2 text-center font-bold text-blue-900">{t.code}</td>
                              <td className="p-2">{t.name}</td>
                              <td className="p-2 text-center font-bold">{maxPts.toFixed(2)}</td>
                              <td className="p-2 text-center">
                                <select
                                  disabled={!editable}
                                  value={entry.level ?? 4}
                                  onChange={(e) =>
                                    updateDeptEv(activeDeptEvalId, (prev) => ({
                                      ...prev,
                                      b11Scores: {
                                        ...prev.b11Scores,
                                        [t.code]: { ...entry, level: Number(e.target.value) },
                                      },
                                    }))
                                  }
                                  className="px-2 py-1 rounded border border-slate-300 font-bold"
                                >
                                  <option value={4}>Mức 4 (100%)</option>
                                  <option value={3}>Mức 3 (75%)</option>
                                  <option value={2}>Mức 2 (50%)</option>
                                  <option value={1}>Mức 1 (25%)</option>
                                  <option value={0}>Mức 0 (0%)</option>
                                </select>
                              </td>
                              <td className="p-2 text-center">
                                <input
                                  type="checkbox"
                                  disabled={!editable}
                                  checked={entry.onTime !== false}
                                  onChange={(e) =>
                                    updateDeptEv(activeDeptEvalId, (prev) => ({
                                      ...prev,
                                      b11Scores: {
                                        ...prev.b11Scores,
                                        [t.code]: { ...entry, onTime: e.target.checked },
                                      },
                                    }))
                                  }
                                />
                              </td>
                              <td className="p-2 text-center">
                                <input
                                  type="checkbox"
                                  disabled={!editable}
                                  checked={Boolean(entry.overTarget)}
                                  onChange={(e) =>
                                    updateDeptEv(activeDeptEvalId, (prev) => ({
                                      ...prev,
                                      b11Scores: {
                                        ...prev.b11Scores,
                                        [t.code]: { ...entry, overTarget: e.target.checked },
                                      },
                                    }))
                                  }
                                />
                              </td>
                              <td className="p-2 text-center font-extrabold text-emerald-700">{achieved.toFixed(2)}</td>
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

        {/* ====================================================================
            PHÂN HỆ 6: HỒ SƠ, ĐỒNG BỘ GOOGLE SHEETS & ĐỔI MÃ PIN
           ==================================================================== */}
        {activeTab === 'cloud' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                <Cloud className="w-5 h-5 text-blue-700" />
                <div>
                  <h2 className="text-base font-extrabold text-blue-950">Kết nối Cơ sở dữ liệu Google Sheets & Google Drive</h2>
                  <p className="text-xs text-slate-500">Đường dẫn Web App Apps Script cố định của Trường THPT Nam Trực.</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  URL Web App Google Apps Script {!isAdmin && <span className="text-[11px] font-normal text-slate-400">(Chỉ Admin được chỉnh sửa)</span>}
                </label>
                <input
                  type="text"
                  disabled={!isAdmin}
                  value={cloudUrl}
                  onChange={(e) => {
                    setCloudUrl(e.target.value);
                    try {
                      localStorage.setItem(CLOUD_URL_KEY, e.target.value);
                    } catch {}
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono bg-slate-50 disabled:opacity-75"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs flex items-center justify-between">
                <span>Trạng thái: <strong>{cloudStatus.message}</strong></span>
                <button
                  onClick={handleDiagnoseCloud}
                  className="px-3 py-1 rounded-lg bg-slate-800 text-white font-bold hover:bg-slate-700"
                >
                  Kiểm tra kết nối
                </button>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={pullAllFromCloud}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <RefreshCw className="w-4 h-4" />
                  Tải dữ liệu từ Cloud về
                </button>
                {isLeaderOrAdmin && (
                  <button
                    onClick={pushAllToCloud}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <UploadCloud className="w-4 h-4" />
                    Đẩy 84 hồ sơ lên Cloud
                  </button>
                )}
              </div>

              {isAdmin && (
                <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-amber-950">Khu vực Quản trị kỹ thuật (Chỉ dành cho Admin):</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={handleResetScoresToZero}
                      className="px-3 py-1.5 rounded-xl bg-blue-800 hover:bg-blue-700 text-white text-xs font-bold"
                    >
                      Đặt lại toàn bộ điểm về 0%
                    </button>
                    <button
                      onClick={handleClearSampleEvidence}
                      className="px-3 py-1.5 rounded-xl bg-amber-700 hover:bg-amber-600 text-white text-xs font-bold"
                    >
                      Xóa minh chứng mẫu (Mở kỳ chấm thật)
                    </button>
                    <button
                      onClick={handleResetAllData}
                      className="px-3 py-1.5 rounded-xl bg-rose-700 hover:bg-rose-600 text-white text-xs font-bold"
                    >
                      Khôi phục dữ liệu gốc 16 danh mục
                    </button>
                  </div>
                  <div className="pt-2 border-t border-amber-200/80 space-y-1.5">
                    <span className="block text-[11px] font-bold text-slate-700">Đặt lại mã PIN về mặc định (123456) cho CBGV quên PIN:</span>
                    <div className="flex gap-2">
                      <select
                        value={resetTargetEmail}
                        onChange={(e) => setResetTargetEmail(e.target.value)}
                        className="flex-1 px-2.5 py-1.5 rounded-xl border border-slate-300 text-xs bg-white"
                      >
                        {STAFF_DATA.map((s) => (
                          <option key={s.id} value={s.email}>
                            {s.name} ({s.email})
                          </option>
                        ))}
                      </select>
                      <button
                        onClick={() => {
                          localStorage.removeItem(`pin_${resetTargetEmail.toLowerCase()}`);
                          showToast(`Đã đặt lại mã PIN của ${resetTargetEmail} về mặc định 123456!`);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold"
                      >
                        Reset PIN
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Đổi mã PIN cá nhân */}
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <h3 className="text-xs font-extrabold text-slate-800 uppercase">Đổi mã PIN đăng nhập cá nhân ({currentUser.name})</h3>
                <div className="flex gap-2">
                  <input
                    type="password"
                    value={newPinInput}
                    onChange={(e) => setNewPinInput(e.target.value)}
                    placeholder="Nhập mã PIN mới (tối thiểu 4 ký tự)"
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                  <button
                    onClick={() => {
                      if (newPinInput.trim().length < 4) {
                        showToast('Mã PIN mới phải có ít nhất 4 ký tự.', 'error');
                        return;
                      }
                      localStorage.setItem(`pin_${currentUser.email.toLowerCase()}`, newPinInput.trim());
                      setNewPinInput('');
                      showToast('Đã cập nhật mã PIN đăng nhập cá nhân thành công!');
                    }}
                    className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
                  >
                    Lưu PIN mới
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h2 className="text-base font-extrabold text-blue-950">Mã Google Apps Script (Hỗ trợ lưu tệp minh chứng Drive)</h2>
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(APPS_SCRIPT_TEMPLATE);
                    showToast('Đã sao chép mã Google Apps Script vào bộ nhớ tạm!');
                  }}
                  className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 text-xs font-bold"
                >
                  Copy mã Script
                </button>
              </div>
              <pre className="bg-slate-900 text-emerald-300 p-3.5 rounded-xl text-[11px] font-mono overflow-auto max-h-80 leading-relaxed">
                {APPS_SCRIPT_TEMPLATE}
              </pre>
            </div>
          </div>
        )}
      </main>

      {/* ======================================================================
          CÁC CỬA SỔ PHỤ (MODALS): XUẤT 13 MẪU, NHẬP PCCM, NHẬP GVCN, XEM MINH CHỨNG
         ====================================================================== */}

      {/* Modal Xuất Word 13 Biểu mẫu */}
      {exportModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white max-w-2xl w-full rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-blue-950 text-white px-5 py-3.5 flex items-center justify-between">
              <h3 className="text-sm font-extrabold">XUẤT TỆP MICROSOFT WORD (.DOC) — BỘ 13 BIỂU MẪU QUY CHẾ</h3>
              <button onClick={() => setExportModal(false)} className="p-1 hover:bg-white/10 rounded-lg">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
              <div>
                <h4 className="text-xs font-extrabold text-slate-700 uppercase mb-2">I. Danh mục & Biểu mẫu Viên chức (Biểu mẫu 01 → 07)</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    { code: 'CATALOG', label: 'Bảng Danh mục Công việc đầy đủ 16 vị trí (Word)' },
                    { code: 'BM01', label: `Biểu mẫu 01 — Phiếu xếp loại (${activeStaff.name})` },
                    { code: 'BM02', label: `Biểu mẫu 02 — Phiếu giao nhiệm vụ Quý ${selectedQuarter}` },
                    { code: 'BM03', label: `Biểu mẫu 03 — Bảng tính điểm KPI Quý ${selectedQuarter}` },
                    { code: 'BM04', label: 'Biểu mẫu 04 — Tổng hợp điểm năm theo Tổ' },
                    { code: 'BM05', label: 'Biểu mẫu 05 — Biên bản họp nhận xét đánh giá Tổ' },
                    { code: 'BM06', label: 'Biểu mẫu 06 — Tổng hợp xếp loại toàn Trường (84 người)' },
                    { code: 'BM07', label: `Biểu mẫu 07 — Bảng chấm Tiêu chí chung (${activeStaff.name})` },
                  ].map((item) => (
                    <button
                      key={item.code}
                      onClick={() => handleExportFormWord(item.code)}
                      className="p-2.5 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-left text-xs font-bold text-slate-800 flex items-center justify-between transition"
                    >
                      <span>{item.label}</span>
                      <Download className="w-4 h-4 text-blue-700 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-extrabold text-slate-700 uppercase mb-2">II. Biểu mẫu Đánh giá 07 Tổ (Mẫu TC-01 → TC-06)</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    { code: 'TC-01', label: 'Mẫu TC-01 — Danh mục nhiệm vụ giao cho Tổ' },
                    { code: 'TC-02', label: 'Mẫu TC-02 — Bản tự đánh giá xếp loại của Tổ' },
                    { code: 'TC-03', label: 'Mẫu TC-03 — Sổ theo dõi kết quả nhiệm vụ Tổ' },
                    { code: 'TC-04', label: 'Mẫu TC-04 — Danh mục minh chứng của Tổ' },
                    { code: 'TC-05', label: 'Mẫu TC-05 — Bảng tổng hợp xếp loại 07 Tổ' },
                    { code: 'TC-06', label: 'Mẫu TC-06 — Bảng chấm chi tiết tiêu chí Tổ' },
                  ].map((item) => (
                    <button
                      key={item.code}
                      onClick={() => handleExportFormWord(item.code)}
                      className="p-2.5 rounded-xl border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50 text-left text-xs font-bold text-slate-800 flex items-center justify-between transition"
                    >
                      <span>{item.label}</span>
                      <Download className="w-4 h-4 text-emerald-700 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal 1: Nhập tách biệt PCCM (vnEdu) */}
      {pccmModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white max-w-2xl w-full rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-indigo-950 text-white px-5 py-3.5 flex items-center justify-between">
              <h3 className="text-sm font-extrabold">1. NHẬP BẢNG PHÂN CÔNG GIẢNG DẠY TỪ VNEDU (TÁCH BIỆT GVCN)</h3>
              <button onClick={() => setPccmModal(false)} className="p-1 hover:bg-white/10 rounded-lg">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3">
              <p className="text-xs text-slate-600">
                Sao chép các dòng từ bảng Excel phân công giảng dạy vnEdu (<code>STT | Họ tên giáo viên | Tên đăng nhập | Phân công HK1 | Phân công HK2</code>) dán vào khung dưới đây. Hệ thống tự động phân biệt giáo viên trùng tên theo môn học và không làm mất danh sách GVCN.
              </p>
              <div className="flex items-center gap-3 text-xs">
                <span className="font-bold">Áp dụng cho kỳ:</span>
                <label className="inline-flex items-center gap-1">
                  <input type="radio" checked={pccmTargetSemester === 'HK1'} onChange={() => setPccmTargetSemester('HK1')} />
                  <span>Học kỳ I (Quý I & Quý II)</span>
                </label>
                <label className="inline-flex items-center gap-1">
                  <input type="radio" checked={pccmTargetSemester === 'HK2'} onChange={() => setPccmTargetSemester('HK2')} />
                  <span>Học kỳ II (Quý III)</span>
                </label>
              </div>
              <textarea
                rows={7}
                value={pccmRawText}
                onChange={(e) => setPccmRawText(e.target.value)}
                placeholder="Dán dữ liệu copy từ Excel vnEdu tại đây..."
                className="w-full p-3 rounded-xl border border-slate-300 text-xs font-mono"
              />
              <div className="flex justify-end gap-2">
                <button onClick={() => setPccmModal(false)} className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold">
                  Hủy
                </button>
                <button onClick={handleImportPccmVnEdu} className="px-4 py-2 rounded-xl bg-indigo-900 text-white text-xs font-bold">
                  Cập nhật PCCM
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal 2: Nhập tách biệt Danh sách GVCN theo lớp */}
      {gvcnModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white max-w-xl w-full rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-amber-900 text-white px-5 py-3.5 flex items-center justify-between">
              <h3 className="text-sm font-extrabold">2. NHẬP DANH SÁCH GIÁO VIÊN CHỦ NHIỆM THEO LỚP</h3>
              <button onClick={() => setGvcnModal(false)} className="p-1 hover:bg-white/10 rounded-lg">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3">
              <p className="text-xs text-slate-600">
                Sao chép 2 cột <strong>Lớp</strong> (ví dụ: <code>10A1</code>) và <strong>Họ và tên GVCN</strong> từ Excel dán vào đây. Hệ thống sẽ tự động gán bộ tiêu chí <code>GVCN1.01–GVCN6.03</code> (18đ giảng dạy + 7đ chủ nhiệm lớp) cho các GVCN và bộ <code>GV1.01–GV6.03</code> (25đ giảng dạy đủ định mức) cho các giáo viên không chủ nhiệm.
              </p>
              <textarea
                rows={7}
                value={gvcnRawText}
                onChange={(e) => setGvcnRawText(e.target.value)}
                placeholder={"10A1\tBùi Thị Thủy\n12A2\tTô Thị Huệ..."}
                className="w-full p-3 rounded-xl border border-slate-300 text-xs font-mono"
              />
              <div className="flex justify-end gap-2">
                <button onClick={() => setGvcnModal(false)} className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold">
                  Hủy
                </button>
                <button onClick={handleImportGvcnList} className="px-4 py-2 rounded-xl bg-amber-800 text-white text-xs font-bold">
                  Khớp & Cập nhật GVCN
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal xem trước tệp minh chứng */}
      {evidencePreviewModal && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white max-w-2xl w-full rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-slate-900 text-white px-5 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2 truncate">
                <FileText className="w-4 h-4 text-amber-300 shrink-0" />
                <span className="text-xs font-bold truncate">{evidencePreviewModal.name}</span>
              </div>
              <button onClick={() => setEvidencePreviewModal(null)} className="p-1 hover:bg-white/10 rounded-lg">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="text-xs text-slate-600 flex flex-wrap gap-4 bg-slate-50 p-3 rounded-xl border border-slate-200">
                <span>Dung lượng: <strong>{Math.round((evidencePreviewModal.size || 0) / 1024)} KB</strong></span>
                <span>Ngày cập nhật: <strong>{evidencePreviewModal.uploadedAt || '15/12/2026'}</strong></span>
                {evidencePreviewModal.driveUrl && (
                  <a
                    href={evidencePreviewModal.driveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-700 font-bold underline"
                  >
                    Mở tệp gốc trên Google Drive
                  </a>
                )}
              </div>

              {evidencePreviewModal.dataUrl && evidencePreviewModal.type?.startsWith('image/') ? (
                <img
                  src={evidencePreviewModal.dataUrl}
                  alt={evidencePreviewModal.name}
                  className="max-h-96 mx-auto rounded-xl border border-slate-200"
                />
              ) : evidencePreviewModal.dataUrl && evidencePreviewModal.type === 'application/pdf' ? (
                <iframe
                  src={evidencePreviewModal.dataUrl}
                  title={evidencePreviewModal.name}
                  className="w-full h-96 rounded-xl border border-slate-200"
                />
              ) : (
                <div className="p-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-300 space-y-2">
                  <FolderCheck className="w-10 h-10 text-emerald-600 mx-auto" />
                  <p className="text-xs font-bold text-slate-800">
                    {evidencePreviewModal.isSample
                      ? 'Đây là MINH CHỨNG GỢI Ý MẪU (lấy từ cột Minh chứng chủ yếu trong Bảng Danh mục sản phẩm 2026 - 2027), chưa phải tệp PDF thực tế.'
                      : 'Tệp minh chứng thực tế đã được lưu trữ hợp lệ trên hệ thống.'}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {evidencePreviewModal.isSample
                      ? 'Viên chức hãy bấm nút "Tải tệp (≤2MB)" ở dòng đầu việc này để nộp tệp PDF/Ảnh/Word/Excel thực tế và xóa tệp [Mẫu] này đi.'
                      : 'Tệp đã sẵn sàng phục vụ Tổ trưởng và Ban Giám hiệu thẩm định.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal In A4 */}
      {printModal && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white max-w-4xl w-full rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="bg-blue-950 text-white px-5 py-3 flex items-center justify-between">
              <span className="text-xs font-extrabold">{printModal.title}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleExportFormWord(printModal.code)}
                  className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-bold"
                >
                  Tải Word (.doc)
                </button>
                <button
                  onClick={() => window.print()}
                  className="px-3 py-1 rounded-lg bg-blue-700 hover:bg-blue-600 text-xs font-bold"
                >
                  In trang này
                </button>
                <button onClick={() => setPrintModal(null)} className="p-1 hover:bg-white/10 rounded-lg">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="p-6 overflow-y-auto text-xs space-y-3">
              <div className="text-center font-bold uppercase text-sm">
                TRƯỜNG THPT NAM TRỰC — {printModal.title}
              </div>
              <table className="w-full border-collapse border border-slate-400">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-400 p-1.5">TT</th>
                    <th className="border border-slate-400 p-1.5">Trục</th>
                    <th className="border border-slate-400 p-1.5">Mã</th>
                    <th className="border border-slate-400 p-1.5 text-left">Sản phẩm, công việc</th>
                    <th className="border border-slate-400 p-1.5">Giao</th>
                    <th className="border border-slate-400 p-1.5">KPI</th>
                    <th className="border border-slate-400 p-1.5">Đạt</th>
                  </tr>
                </thead>
                <tbody>
                  {activeTasks.map((t, idx) => {
                    const r = calcTaskKPI(t, 'eval');
                    return (
                      <tr key={t.id}>
                        <td className="border border-slate-400 p-1.5 text-center">{idx + 1}</td>
                        <td className="border border-slate-400 p-1.5 text-center">{t.axis}</td>
                        <td className="border border-slate-400 p-1.5 text-center font-bold">{t.code}</td>
                        <td className="border border-slate-400 p-1.5">{t.name}</td>
                        <td className="border border-slate-400 p-1.5 text-center">{Number(t.assigned).toFixed(2)}</td>
                        <td className="border border-slate-400 p-1.5 text-center">{r.kpi.toFixed(1)}%</td>
                        <td className="border border-slate-400 p-1.5 text-center font-bold">{r.achieved.toFixed(2)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Modal xác nhận thao tác (thay thế window.confirm) */}
      {confirmModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-2xl shadow-2xl border border-slate-200 p-5 space-y-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">{confirmModal.title}</h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{confirmModal.message}</p>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setConfirmModal(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700"
              >
                Hủy bỏ
              </button>
              <button
                onClick={confirmModal.onConfirm}
                className="px-4 py-2 rounded-xl bg-rose-700 hover:bg-rose-600 text-white text-xs font-bold"
              >
                Xác nhận thực hiện
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem(AUTH_SESSION_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.id === 0 || parsed?.isAdmin) return SYSTEM_ADMIN_ACCOUNT;
        const valid = STAFF_DATA.find((s) => s.id === parsed?.id);
        if (valid) return valid;
      }
    } catch {}
    return null;
  });

  const handleLogin = (user) => {
    setCurrentUser(user);
    try {
      localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(user));
    } catch {}
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem(AUTH_SESSION_KEY);
    } catch {}
  };

  return (
    <ErrorBoundary>
      {currentUser ? (
        <AppContent currentUser={currentUser} onLogout={handleLogout} />
      ) : (
        <LoginScreen onLogin={handleLogin} />
      )}
    </ErrorBoundary>
  );
}
