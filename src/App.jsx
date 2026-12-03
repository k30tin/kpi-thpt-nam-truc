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
// ... existing code ...
  return {
    schoolExcellent: false,
    staffRecords,
    departments,
    userPins,
    auditLogs: [],
  };
};

// Chuẩn hóa dữ liệu nạp từ localStorage hoặc Google Sheets Cloud để tránh lỗi kiểu dữ liệu gây trắng trang
const normalizeAppData = (raw) => {
  const base = buildInitialState();
  if (!raw || typeof raw !== 'object') return base;

  const safeRecords = { ...base.staffRecords };
  if (raw.staffRecords && typeof raw.staffRecords === 'object') {
    Object.keys(safeRecords).forEach((id) => {
      const incoming = raw.staffRecords[id];
      if (incoming && typeof incoming === 'object') {
        safeRecords[id] = {
          ...safeRecords[id],
          ...incoming,
          quarters: {
            1: Array.isArray(incoming.quarters?.[1]) ? incoming.quarters[1] : safeRecords[id].quarters[1],
            2: Array.isArray(incoming.quarters?.[2]) ? incoming.quarters[2] : safeRecords[id].quarters[2],
            3: Array.isArray(incoming.quarters?.[3]) ? incoming.quarters[3] : safeRecords[id].quarters[3],
          },
          overrideQ: { ...safeRecords[id].overrideQ, ...(incoming.overrideQ || {}) },
          approvals: { ...safeRecords[id].approvals, ...(incoming.approvals || {}) },
          annualApproval: { ...safeRecords[id].annualApproval, ...(incoming.annualApproval || {}) },
          criteriaA: { ...safeRecords[id].criteriaA, ...(incoming.criteriaA || {}) },
          bm01: { ...safeRecords[id].bm01, ...(incoming.bm01 || {}) },
        };
      }
    });
  }

  const safeDepts = { ...base.departments };
  if (raw.departments && typeof raw.departments === 'object') {
    Object.keys(safeDepts).forEach((dId) => {
      if (raw.departments[dId] && typeof raw.departments[dId] === 'object') {
        safeDepts[dId] = {
          ...safeDepts[dId],
          ...raw.departments[dId],
          deptApproval: {
            ...safeDepts[dId].deptApproval,
            ...(raw.departments[dId].deptApproval || {}),
          },
        };
      }
    });
  }

  return {
    schoolExcellent: Boolean(raw.schoolExcellent),
    staffRecords: safeRecords,
    departments: safeDepts,
    userPins: { ...base.userPins, ...(raw.userPins && typeof raw.userPins === 'object' ? raw.userPins : {}) },
    auditLogs: Array.isArray(raw.auditLogs) ? raw.auditLogs : [],
  };
};

// Lớp bảo vệ giao diện (Error Boundary) ngăn chặn hoàn toàn trạng thái trắng trang
class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMsg: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, errorMsg: error?.message || 'Lỗi hiển thị giao diện' };
  }

  componentDidCatch(error, info) {
    console.error('AppErrorBoundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-rose-200 p-6 text-center space-y-3">
            <AlertTriangle className="w-10 h-10 text-rose-600 mx-auto" />
            <h2 className="text-base font-extrabold text-slate-900">Đã phát hiện sự cố phiên hiển thị</h2>
            <p className="text-xs text-slate-600">{this.state.errorMsg}</p>
            <button
              type="button"
              onClick={() => {
                localStorage.removeItem(AUTH_SESSION_KEY);
                this.setState({ hasError: false, errorMsg: '' });
              }}
              className="px-4 py-2 rounded-xl bg-blue-900 text-white text-xs font-bold"
            >
              Khôi phục phiên làm việc ngay
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ============================================================================
// 8. HÀM TÍNH TOÁN KPI QUÝ, ĐIỂM NĂM, ĐIỀU KIỆN 227-QĐ/TW & TRẦN 20% - 25%
// ============================================================================
// ... existing code ...
// ============================================================================
// 10. COMPONENT CHÍNH CỦA ỨNG DỤNG
// ============================================================================
function MainApp() {
  // Khởi tạo dữ liệu hệ thống từ bộ nhớ cục bộ (luôn qua hàm chuẩn hóa)
  const [data, setData] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_V2);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.staffRecords && parsed.departments) {
          return normalizeAppData(parsed);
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

  // Trạng thái đăng nhập & xác thực mật khẩu (mặc định 123456 tự điền nếu chưa đổi)
  const [currentUserId, setCurrentUserId] = useState(() => {
    try {
      const saved = localStorage.getItem(AUTH_SESSION_KEY);
      if (saved !== null) {
        const num = Number(saved);
        if (LOGIN_ACCOUNTS.some((u) => u.id === num)) return num;
      }
    } catch (e) {}
    return null;
  });

  const [loginDeptFilter, setLoginDeptFilter] = useState('ALL');
  const [loginSelectedId, setLoginSelectedId] = useState(1);
  const [loginPinInput, setLoginPinInput] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_V2);
      const parsed = raw ? JSON.parse(raw) : null;
      const pin = parsed?.userPins?.[1] || '123456';
      return pin === '123456' ? '123456' : '';
    } catch (e) {
      return '123456';
    }
  });
  const [loginError, setLoginError] = useState('');

  // Tự động điền mật khẩu mặc định 123456 khi chọn tài khoản chưa đổi MK; xóa trống nếu đã đổi MK cá nhân
  useEffect(() => {
    if (currentUserId !== null) return;
    const savedPin = data.userPins?.[loginSelectedId] || '123456';
    setLoginPinInput(savedPin === '123456' ? '123456' : '');
    setLoginError('');
  }, [loginSelectedId, data.userPins, currentUserId]);

  // Modal đổi mật khẩu & Modal xác nhận thao tác quản trị (không dùng window.confirm)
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
  // - Admin: toàn hệ thống
  // - Hiệu trưởng (Đào Văn Duẩn): trực tiếp giao việc cho 07 Tổ trưởng & 02 Phó Hiệu trưởng (không giao riêng lẻ từng GV/NV)
  // - Phó Hiệu trưởng (Nguyễn Văn Nam, Nguyễn Thị Nhàn): trực tiếp giao việc cho Tổ trưởng các tổ phụ trách (không giao riêng lẻ từng GV/NV)
  // - Tổ trưởng: trực tiếp giao việc cho thành viên trong tổ (không giao cho PHT sinh hoạt tại tổ & không tự giao cho mình)
  const canEditTaskAssignment = (staff) => {
    if (!staff || !currentUser) return false;
    if (isAdmin) return true;
    if (isHeadmaster) {
      return isVicePrincipalStaff(staff) || isDeptHeadStaff(staff);
    }
    if (isVicePrincipal) {
      return assignedDeptsForBGH.includes(staff.dept) && isDeptHeadStaff(staff);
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
  // - Hiệu trưởng (Đào Văn Duẩn): trực tiếp đánh giá 07 Tổ trưởng & 02 Phó Hiệu trưởng (không chấm riêng lẻ từng GV/NV)
  // - Phó Hiệu trưởng (Nguyễn Văn Nam, Nguyễn Thị Nhàn): trực tiếp đánh giá Tổ trưởng của các tổ thuộc phạm vi phụ trách (không chấm riêng lẻ từng GV/NV)
  // - Tổ trưởng: trực tiếp chấm từng thành viên trong tổ (không chấm PHT sinh hoạt tại tổ và không tự chấm mình)
  const canEvaluateStaff = (staff, quarter = null) => {
    if (!staff || !currentUser) return false;
    const rec = data.staffRecords[staff.id];
    if (quarter && rec?.approvals?.[quarter]?.htApproved && !isAdmin && !isHeadmaster) return false;
    if (isAdmin) return true;
    if (isHeadmaster) {
      return isVicePrincipalStaff(staff) || isDeptHeadStaff(staff);
    }
    if (isVicePrincipal) {
      return assignedDeptsForBGH.includes(staff.dept) && isDeptHeadStaff(staff);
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
  const [selectedDeptId, setSelectedDeptId] = useState('ALL');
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
    if (isAdmin || isHeadmaster) {
      setSelectedDeptId('ALL');
      setSelectedStaffId(1);
      setActiveDeptEvalId('VAT_LY_CN');
    } else if (isVicePrincipal) {
      const firstDept = BGH_DEPT_CHARGE[currentUser.id]?.[0] || currentUser.dept;
      setSelectedDeptId('ALL');
      const deptHead = STAFF_DATA.find((s) => s.dept === firstDept && isDeptHeadStaff(s));
      setSelectedStaffId(deptHead ? deptHead.id : currentUser.id);
      setActiveDeptEvalId(firstDept);
    } else {
      setSelectedDeptId(currentUser.dept);
      setSelectedStaffId(currentUser.id);
      setActiveDeptEvalId(currentUser.dept);
    }
  }, [currentUser, isAdmin, isHeadmaster, isVicePrincipal]);

  // ============================================================================
  // TOÀN BỘ USEMEMO TÍNH TOÁN ĐẶT CỐ ĐỊNH TRƯỚC MỌI CÂU LỆNH RETURN SỚM
  // ============================================================================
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

  const auditLogs = Array.isArray(data.auditLogs) ? data.auditLogs : [];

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

  // ============================================================================
  // HÀM GHI NHẬT KÝ NGƯỜI DÙNG CHI TIẾT ĐẾN TỪNG GIÂY (AUDIT LOG)
  // ============================================================================
// ... existing code ...
  const appendAuditLog = (moduleName, action, targetName, detail, customActor = null) => {
    const actor = customActor || currentUser;
    const entry = createAuditEntry(actor, moduleName, action, targetName, detail);
    setData((prev) => ({
      ...prev,
      auditLogs: [entry, ...(Array.isArray(prev.auditLogs) ? prev.auditLogs : [])].slice(0, 5000),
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
      setLoginError('Mật khẩu không chính xác (Mật khẩu mặc định ban đầu là 123456).');
      return;
    }
    const entry = createAuditEntry(acc, 'Xác thực', 'Đăng nhập hệ thống', acc.name, `Đăng nhập thành công với vai trò ${acc.role}`);
    setData((prev) => ({
      ...prev,
      auditLogs: [entry, ...(Array.isArray(prev.auditLogs) ? prev.auditLogs : [])].slice(0, 5000),
    }));
    localStorage.setItem(AUTH_SESSION_KEY, String(acc.id));
    setLoginError('');
    setCurrentUserId(acc.id);
    showToast(`Đăng nhập thành công: ${acc.name} (${acc.role})`);
  };

  const handleLogout = () => {
    const prevUser = currentUser;
    if (prevUser) {
      const entry = createAuditEntry(prevUser, 'Xác thực', 'Đăng xuất hệ thống', prevUser.name, 'Kết thúc phiên làm việc');
      setData((prev) => ({
        ...prev,
        auditLogs: [entry, ...(Array.isArray(prev.auditLogs) ? prev.auditLogs : [])].slice(0, 5000),
      }));
      const savedPin = data.userPins?.[prevUser.id] || '123456';
      setLoginSelectedId(prevUser.id);
      setLoginPinInput(savedPin === '123456' ? '123456' : '');
    }
    localStorage.removeItem(AUTH_SESSION_KEY);
    setCurrentUserId(null);
  };

  const handleChangePin = (e) => {
    e.preventDefault();
    if (!currentUser) return;
    const curPin = data.userPins?.[currentUser.id] || '123456';
    if (oldPin !== curPin) {
      showToast('Mật khẩu hiện tại không đúng!', 'error');
      return;
    }
    if (newPin.length < 4 || newPin !== confirmPin) {
      showToast('Mật khẩu mới phải từ 4 ký tự trở lên và khớp xác nhận!', 'error');
      return;
    }
    const entry = createAuditEntry(currentUser, 'Bảo mật', 'Đổi mật khẩu cá nhân', currentUser.name, 'Cập nhật mật khẩu đăng nhập riêng mới');
    setData((prev) => ({
      ...prev,
      userPins: { ...(prev.userPins || {}), [currentUser.id]: newPin },
      auditLogs: [entry, ...(Array.isArray(prev.auditLogs) ? prev.auditLogs : [])].slice(0, 5000),
    }));
    setOldPin('');
    setNewPin('');
    setConfirmPin('');
    setShowPinModal(false);
    showToast('Đã cập nhật mật khẩu cá nhân mới! Lần đăng nhập sau hệ thống sẽ yêu cầu mật khẩu mới này.');
  };
// ... existing code ...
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
        setData(normalizeAppData(json.payload));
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
// ... existing code ...
  // ============================================================================
  // GIAO DIỆN MÀN HÌNH ĐĂNG NHẬP KHI CHƯA XÁC THỰC
  // ============================================================================
  if (!currentUser) {
    const filteredAccounts = LOGIN_ACCOUNTS.filter((acc) => {
      if (loginDeptFilter === 'ALL') return true;
      if (loginDeptFilter === 'ADMIN') return acc.isAdmin;
      return !acc.isAdmin && acc.dept === loginDeptFilter;
    });
    const isUsingDefaultPwd = (data.userPins?.[loginSelectedId] || '123456') === '123456';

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
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-slate-700">3. Mật khẩu đăng nhập</label>
                {isUsingDefaultPwd ? (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Tự động điền MK mặc định 123456
                  </span>
                ) : (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                    Đã đổi sang mật khẩu cá nhân
                  </span>
                )}
              </div>
              <input
                type="password"
                value={loginPinInput}
                onChange={(e) => setLoginPinInput(e.target.value)}
                placeholder={isUsingDefaultPwd ? '123456' : 'Nhập mật khẩu cá nhân đã đổi...'}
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
  // DỮ LIỆU CHO GIAO DIỆN ĐÃ ĐĂNG NHẬP (KHÔNG GỌI THÊM HOOK SAU DÒNG NÀY)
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
            {/* Danh sách toàn bộ CBGVNV trong phạm vi quản lý (đủ 84 người & lọc theo Tổ chuyên môn) */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-extrabold text-blue-950 uppercase">
                    Danh sách CBGVNV trong phạm vi quản lý ({visibleStaffList.length}/{STAFF_DATA.filter((st) => canViewStaff(st)).length})
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Chọn Tổ chuyên môn / Tổ Văn phòng hoặc tìm kiếm theo họ tên để mở hồ sơ đánh giá chi tiết
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {isLeaderOrAdmin && (
                    <select
                      value={selectedDeptId}
                      onChange={(e) => setSelectedDeptId(e.target.value)}
                      className="px-3 py-1.5 rounded-xl border border-blue-300 bg-blue-50/70 text-blue-950 text-xs font-bold"
                    >
                      <option value="ALL">Tất cả 07 Tổ ({STAFF_DATA.length} CBGVNV)</option>
                      {DEPARTMENTS.map((d) => {
                        const count = STAFF_DATA.filter((st) => st.dept === d.id).length;
                        return (
                          <option key={d.id} value={d.id}>
                            {d.name} ({count})
                          </option>
                        );
                      })}
                    </select>
                  )}
                  {isLeaderOrAdmin && selectedDeptId !== 'ALL' && (
                    <button
                      type="button"
                      onClick={() => setSelectedDeptId('ALL')}
                      className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                    >
                      Hiện cả 84 CBGVNV
                    </button>
                  )}
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Tìm họ tên, môn, chức vụ..."
                      className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-300 text-xs font-semibold"
                    />
                  </div>
                  <select
                    value={partyFilter}
                    onChange={(e) => setPartyFilter(e.target.value)}
                    className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold bg-white"
                  >
                    <option value="ALL">Tất cả CBGVNV</option>
                    <option value="PARTY">Đảng viên</option>
                    <option value="NON_PARTY">Chưa là Đảng viên</option>
                  </select>
                </div>
              </div>
              <div className="overflow-x-auto max-h-[520px]">
                <table className="w-full text-xs border-collapse">
                  <thead className="sticky top-0 z-10">
                    <tr className="bg-slate-900 text-white">
                      <th className="p-2.5 text-center w-12">TT</th>
                      <th className="p-2.5 text-left">Họ và tên</th>
                      <th className="p-2.5 text-left">Tổ công tác</th>
                      <th className="p-2.5 text-left">Chức vụ / Môn</th>
                      <th className="p-2.5 text-right">QI</th>
                      <th className="p-2.5 text-right">QII</th>
                      <th className="p-2.5 text-right">QIII</th>
                      <th className="p-2.5 text-right">Điểm năm</th>
                      <th className="p-2.5 text-center">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleStaffList.map((st, idx) => {
                      const dName = DEPARTMENTS.find((d) => d.id === st.dept)?.shortName || st.dept;
                      const an = annualStaffAnalysis.byId[st.id];
                      return (
                        <tr key={st.id} className="border-b border-slate-200 hover:bg-blue-50/40">
                          <td className="p-2 text-center font-bold">{idx + 1}</td>
                          <td className="p-2 font-bold text-slate-900">{st.name}</td>
                          <td className="p-2 text-slate-600">{dName}</td>
                          <td className="p-2 text-slate-600">{st.role} ({st.subject})</td>
                          <td className="p-2 text-right font-semibold">{an.q1Pts.toFixed(2)}</td>
                          <td className="p-2 text-right font-semibold">{an.q2Pts.toFixed(2)}</td>
                          <td className="p-2 text-right font-semibold">{an.q3Pts.toFixed(2)}</td>
                          <td className="p-2 text-right font-extrabold text-emerald-700">{an.totalYear.toFixed(2)}</td>
                          <td className="p-2 text-center">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedStaffId(st.id);
                                setActiveTab('quarter');
                              }}
                              className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 hover:bg-blue-100 font-bold text-[11px]"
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
// ... existing code ...
                <span className="flex items-center gap-1 font-semibold text-slate-700">
                  {canEvaluateStaff(activeStaff, selectedQuarter) ? <Unlock className="w-3.5 h-3.5 text-emerald-600" /> : <Lock className="w-3.5 h-3.5 text-rose-600" />}
                  Người đánh giá chấm:{' '}
                  <strong>
                    {canEvaluateStaff(activeStaff, selectedQuarter)
                      ? 'Được phép chấm'
                      : isVicePrincipalStaff(activeStaff)
                      ? 'Khóa (Chỉ Hiệu trưởng đánh giá Phó Hiệu trưởng)'
                      : isDeptHeadStaff(activeStaff)
                      ? `Khóa (Do Hiệu trưởng hoặc ${DEPARTMENTS.find((d) => d.id === activeStaff.dept)?.phtInCharge} trực tiếp đánh giá)`
                      : isPrincipal
                      ? 'Khóa (Tổ trưởng chấm từng thành viên; HT/PHT chấm thẩm định cả tổ tại Phân hệ 4)'
                      : 'Khóa (Tổ trưởng trực tiếp chấm)'}
                  </strong>
                </span>
              </div>

              {/* Thanh quy trình Phê duyệt 4 giai đoạn có lưu vết xác nhận điện tử */}
// ... existing code ...
      {showPinModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <form onSubmit={handleChangePin} className="bg-white rounded-2xl max-w-sm w-full p-5 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-blue-950">Đổi mật khẩu đăng nhập</h3>
              <button type="button" onClick={() => setShowPinModal(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-4 h-4" />
              </button>
            </div>
            <input
              type="password"
              placeholder="Mật khẩu hiện tại (mặc định: 123456)"
              value={oldPin}
              onChange={(e) => setOldPin(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
            />
            <input
              type="password"
              placeholder="Mật khẩu mới (từ 4 ký tự)"
              value={newPin}
              onChange={(e) => setNewPin(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
            />
            <input
              type="password"
              placeholder="Xác nhận mật khẩu mới"
              value={confirmPin}
              onChange={(e) => setConfirmPin(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
            />
            <button type="submit" className="w-full py-2.5 rounded-xl bg-blue-900 text-white text-xs font-extrabold">
              Lưu mật khẩu mới
            </button>
          </form>
        </div>
      )}
// ... existing code ...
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

export default function App() {
  return (
    <AppErrorBoundary>
      <MainApp />
    </AppErrorBoundary>
  );
}
