import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Users,
  FileText,
  CheckCircle2,
  AlertCircle,
  Download,
  Upload,
  Lock,
  Unlock,
  Plus,
  Trash2,
  Search,
  Award,
  BarChart3,
  ShieldCheck,
  Cloud,
  RefreshCw,
  LogOut,
  KeyRound,
  BookOpen,
  ClipboardCheck,
  Building2,
  History,
  FileSpreadsheet,
  Eye,
  X,
  Check,
  HelpCircle,
  Sparkles,
  Save,
} from 'lucide-react';

// ============================================================================
// 1. CẤU HÌNH HỆ THỐNG & HẰNG SỐ TRƯỜNG THPT NAM TRỰC (NĂM HỌC 2026 - 2027)
// ============================================================================
const STORAGE_KEY = 'THPT_NAM_TRUC_KPI_DATA_2026_2027_v25';
const DEFAULT_CLOUD_URL =
  'https://script.google.com/macros/s/AKfycbxNamTrucKPI2026Placeholder/exec';

const DEPARTMENTS = [
  { id: 'TOAN_TIN', name: 'Tổ Toán - Tin', headId: 1, phtId: 102 },
  { id: 'NGU_VAN', name: 'Tổ Ngữ văn', headId: 20, phtId: 103 },
  { id: 'TIENG_ANH', name: 'Tổ Tiếng Anh', headId: 35, phtId: 103 },
  { id: 'VAT_LY_CN', name: 'Tổ Vật lý - CN', headId: 45, phtId: 101 },
  { id: 'HOA_SINH', name: 'Tổ Hóa - Sinh', headId: 60, phtId: 102 },
  {
    id: 'TO_HOP',
    name: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN',
    headId: 75,
    phtId: 102,
  },
  { id: 'VAN_PHONG', name: 'Tổ Văn phòng', headId: 92, phtId: 103 },
];

const AXES_META = {
  T1: { code: 'T1', name: 'Nhiệm vụ chính theo vị trí việc làm', max: 25 },
  T2: { code: 'T2', name: 'Kế hoạch, hồ sơ, kiểm tra, đánh giá', max: 10 },
  T3: { code: 'T3', name: 'Tổ chức hoạt động, hỗ trợ, bảo đảm chất lượng', max: 10 },
  T4: { code: 'T4', name: 'Phát triển chuyên môn, nguồn lực', max: 10 },
  T5: { code: 'T5', name: 'Nghiên cứu, đổi mới, chuyển đổi số', max: 8 },
  T6: { code: 'T6', name: 'Kiểm tra, báo cáo, công tác chung', max: 7 },
};

// ============================================================================
// 2. TIÊU CHÍ CHUNG 30 ĐIỂM (PHỤ LỤC 2 QUY CHẾ 243 — BIỂU MẪU 07)
// ============================================================================
const GENERAL_CRITERIA_30 = [
  { id: '1.a', group: 'Nhóm 1. Phẩm chất chính trị, đạo đức, kỷ luật (10đ)', name: '1.a. Chấp hành đường lối, chủ trương của Đảng, chính sách pháp luật của Nhà nước và quy định cơ quan', max: 1 },
  { id: '1.b', group: 'Nhóm 1. Phẩm chất chính trị, đạo đức, kỷ luật (10đ)', name: '1.b. Có lập trường chính trị vững vàng; giữ gìn phẩm chất đạo đức, lối sống lành mạnh', max: 1 },
  { id: '1.c', group: 'Nhóm 1. Phẩm chất chính trị, đạo đức, kỷ luật (10đ)', name: '1.c. Thực hiện đúng chuẩn mực đạo đức nhà giáo, đạo đức nghề nghiệp; trung thực, công bằng', max: 1 },
  { id: '1.d', group: 'Nhóm 1. Phẩm chất chính trị, đạo đức, kỷ luật (10đ)', name: '1.d. Không tham nhũng, tiêu cực, lãng phí; không lợi dụng vị trí công tác để vụ lợi', max: 1 },
  { id: '1.đ', group: 'Nhóm 1. Phẩm chất chính trị, đạo đức, kỷ luật (10đ)', name: '1.đ. Có tinh thần đoàn kết, hợp tác trong công tác', max: 1 },
  { id: '1.e', group: 'Nhóm 1. Phẩm chất chính trị, đạo đức, kỷ luật (10đ)', name: '1.e. Có tinh thần tự phê bình và phê bình; chủ động nhận diện hạn chế và khắc phục', max: 1 },
  { id: '1.g', group: 'Nhóm 1. Phẩm chất chính trị, đạo đức, kỷ luật (10đ)', name: '1.g. Chấp hành sự phân công của tổ chức; thực hiện đầy đủ chức trách, nhiệm vụ', max: 1 },
  { id: '1.h', group: 'Nhóm 1. Phẩm chất chính trị, đạo đức, kỷ luật (10đ)', name: '1.h. Thực hiện các quy định, quy chế, nội quy của Trường (giờ giấc, hồ sơ, quy tắc ứng xử)', max: 1 },
  { id: '1.i', group: 'Nhóm 1. Phẩm chất chính trị, đạo đức, kỷ luật (10đ)', name: '1.i. Thực hiện kê khai và công khai tài sản, thu nhập theo quy định (hoặc đối tượng không phải kê khai)', max: 1 },
  { id: '1.k', group: 'Nhóm 1. Phẩm chất chính trị, đạo đức, kỷ luật (10đ)', name: '1.k. Báo cáo đầy đủ, trung thực, chính xác với cấp trên khi được yêu cầu', max: 1 },
  { id: '2.a', group: 'Nhóm 2. Năng lực chuyên môn, trách nhiệm, phục vụ (10đ)', name: '2.a. Năng lực chuyên môn, nghiệp vụ theo yêu cầu vị trí việc làm, chuẩn nghề nghiệp', max: 3 },
  { id: '2.b', group: 'Nhóm 2. Năng lực chuyên môn, trách nhiệm, phục vụ (10đ)', name: '2.b. Khả năng đáp ứng nhiệm vụ thường xuyên và đột xuất', max: 2 },
  { id: '2.c', group: 'Nhóm 2. Năng lực chuyên môn, trách nhiệm, phục vụ (10đ)', name: '2.c. Tinh thần trách nhiệm trong thực hiện nhiệm vụ', max: 3 },
  { id: '2.d', group: 'Nhóm 2. Năng lực chuyên môn, trách nhiệm, phục vụ (10đ)', name: '2.d. Thái độ phục vụ học sinh, cha mẹ học sinh và khả năng phối hợp với đồng nghiệp', max: 2 },
  { id: '3.a', group: 'Nhóm 3. Đổi mới, sáng tạo, dám chịu trách nhiệm (10đ)', name: '3.a. Có sản phẩm, giải pháp đột phá, sáng tạo mang lại hiệu quả thiết thực (Bảng 2.3: 0–4đ)', max: 4 },
  { id: '3.b', group: 'Nhóm 3. Đổi mới, sáng tạo, dám chịu trách nhiệm (10đ)', name: '3.b. Chịu trách nhiệm trước kết quả công việc; chủ động nhận trách nhiệm khi có sai sót', max: 3 },
  { id: '3.c', group: 'Nhóm 3. Đổi mới, sáng tạo, dám chịu trách nhiệm (10đ)', name: '3.c. Chủ động đề xuất, quyết định trong phạm vi nhiệm vụ; tiên phong việc mới, việc khó', max: 3 },
];

// ============================================================================
// 3. TIÊU CHÍ & NHIỆM VỤ ĐÁNH GIÁ 07 TỔ (PHỤ LỤC 1 & PHỤ LỤC 5 — TC-01..06)
// ============================================================================
const ORG_CRITERIA_25 = [
  { id: 'A1.1', group: 'A. Tiêu chí chung (30đ) — A1. Chấp hành chủ trương, kế hoạch (10đ)', name: 'A1.1. Chấp hành chủ trương, pháp luật, quy định chuyên ngành; nội quy, quy chế của Trường', max: 2, isB11: false },
  { id: 'A1.2', group: 'A. Tiêu chí chung (30đ) — A1. Chấp hành chủ trương, kế hoạch (10đ)', name: 'A1.2. Thực hiện chỉ đạo, điều hành của Hiệu trưởng, cấp trên', max: 2, isB11: false },
  { id: 'A1.3', group: 'A. Tiêu chí chung (30đ) — A1. Chấp hành chủ trương, kế hoạch (10đ)', name: 'A1.3. Tham gia xây dựng kế hoạch phát triển; lập kế hoạch của tổ đúng hạn', max: 2, isB11: false },
  { id: 'A1.4', group: 'A. Tiêu chí chung (30đ) — A1. Chấp hành chủ trương, kế hoạch (10đ)', name: 'A1.4. Tổ chức thực hiện, kiểm tra, điều chỉnh kế hoạch của tổ', max: 2, isB11: false },
  { id: 'A1.5', group: 'A. Tiêu chí chung (30đ) — A1. Chấp hành chủ trương, kế hoạch (10đ)', name: 'A1.5. Nhận diện yêu cầu mới, chủ động thích ứng (chương trình, thi, tuyển sinh, chuyển đổi số)', max: 2, isB11: false },
  { id: 'A2.1', group: 'A. Tiêu chí chung (30đ) — A2. Quản lý tổ chức, nhân lực, kỷ cương (10đ)', name: 'A2.1. Tham mưu phân công nhiệm vụ hợp lý; tham gia đánh giá viên chức đúng quy trình', max: 2, isB11: false },
  { id: 'A2.2', group: 'A. Tiêu chí chung (30đ) — A2. Quản lý tổ chức, nhân lực, kỷ cương (10đ)', name: 'A2.2. Xây dựng môi trường làm việc chuyên nghiệp, minh bạch, công khai trong tổ', max: 2, isB11: false },
  { id: 'A2.3', group: 'A. Tiêu chí chung (30đ) — A2. Quản lý tổ chức, nhân lực, kỷ cương (10đ)', name: 'A2.3. Bồi dưỡng, hỗ trợ chuyên môn cho thành viên', max: 2, isB11: false },
  { id: 'A2.4', group: 'A. Tiêu chí chung (30đ) — A2. Quản lý tổ chức, nhân lực, kỷ cương (10đ)', name: 'A2.4. Phối hợp với các tổ, bộ phận; đoàn kết nội bộ', max: 2, isB11: false },
  { id: 'A2.5', group: 'A. Tiêu chí chung (30đ) — A2. Quản lý tổ chức, nhân lực, kỷ cương (10đ)', name: 'A2.5. Kỷ luật, kỷ cương; chế độ sinh hoạt tổ (Tổ CM ≥ 1 lần/2 tuần; Tổ VP ≥ 1 lần/tháng)', max: 2, isB11: false },
  { id: 'A3.1', group: 'A. Tiêu chí chung (30đ) — A3. Cải cách hành chính, CNTT, chuyển đổi số (10đ)', name: 'A3.1. Giải quyết công việc, phục vụ học sinh, cha mẹ học sinh đúng quy trình, thời hạn', max: 2, isB11: false },
  { id: 'A3.2', group: 'A. Tiêu chí chung (30đ) — A3. Cải cách hành chính, CNTT, chuyển đổi số (10đ)', name: 'A3.2. Ứng dụng công nghệ thông tin, quản lý dữ liệu (sổ điểm, học bạ, hồ sơ điện tử)', max: 2, isB11: false },
  { id: 'A3.3', group: 'A. Tiêu chí chung (30đ) — A3. Cải cách hành chính, CNTT, chuyển đổi số (10đ)', name: 'A3.3. Rà soát, kiến nghị cải tiến quy chế, quy trình nội bộ', max: 2, isB11: false },
  { id: 'A3.4', group: 'A. Tiêu chí chung (30đ) — A3. Cải cách hành chính, CNTT, chuyển đổi số (10đ)', name: 'A3.4. Xác định biện pháp khắc phục hạn chế đã được chỉ ra', max: 2, isB11: false },
  { id: 'A3.5', group: 'A. Tiêu chí chung (30đ) — A3. Cải cách hành chính, CNTT, chuyển đổi số (10đ)', name: 'A3.5. Thực hiện, kiểm tra kết quả khắc phục', max: 2, isB11: false },
  { id: 'B1.1', group: 'B. Kết quả thực hiện nhiệm vụ (70đ) — B1. Thực hiện nhiệm vụ giao (30đ)', name: 'B1.1. Nhiệm vụ theo kế hoạch (Mẫu TC-01 & TC-03)', max: 30, isB11: true },
  { id: 'B1.2', group: 'B. Kết quả thực hiện nhiệm vụ (70đ) — B1. Thực hiện nhiệm vụ giao (30đ)', name: 'B1.2. Nhiệm vụ đột xuất được giao bằng văn bản (0đ nếu dùng cột 30)', max: 0, isB11: false },
  { id: 'B2.1', group: 'B. Kết quả thực hiện nhiệm vụ (70đ) — B2. Chất lượng sản phẩm (20đ)', name: 'B2.1. Sản phẩm, kết quả đáp ứng yêu cầu chất lượng (kết quả học tập, rèn luyện, hồ sơ)', max: 12, isB11: false },
  { id: 'B2.2', group: 'B. Kết quả thực hiện nhiệm vụ (70đ) — B2. Chất lượng sản phẩm (20đ)', name: 'B2.2. Phản hồi về dạy học, hỗ trợ người học, phục vụ (tra Bảng 1.5)', max: 4, isB11: false },
  { id: 'B2.3', group: 'B. Kết quả thực hiện nhiệm vụ (70đ) — B2. Chất lượng sản phẩm (20đ)', name: 'B2.3. Cải thiện chất lượng so với kỳ trước, so với mục tiêu', max: 4, isB11: false },
  { id: 'B3.1', group: 'B. Kết quả thực hiện nhiệm vụ (70đ) — B3. Điều kiện & Phối hợp (10đ)', name: 'B3.1. Sử dụng hiệu quả học liệu, thiết bị, phòng học bộ môn, điều kiện làm việc', max: 5, isB11: false },
  { id: 'B3.2', group: 'B. Kết quả thực hiện nhiệm vụ (70đ) — B3. Điều kiện & Phối hợp (10đ)', name: 'B3.2. Phối hợp, hỗ trợ, vận dụng kết quả bồi dưỡng', max: 5, isB11: false },
  { id: 'B4.1', group: 'B. Kết quả thực hiện nhiệm vụ (70đ) — B4. Đổi mới hoạt động (10đ)', name: 'B4.1. Điều chỉnh, cải tiến cách thực hiện công việc', max: 3, isB11: false },
  { id: 'B4.2', group: 'B. Kết quả thực hiện nhiệm vụ (70đ) — B4. Đổi mới hoạt động (10đ)', name: 'B4.2. Ứng dụng công nghệ, dữ liệu vào công việc', max: 3, isB11: false },
  { id: 'B4.3', group: 'B. Kết quả thực hiện nhiệm vụ (70đ) — B4. Đổi mới hoạt động (10đ)', name: 'B4.3. Giải pháp, sáng kiến đã áp dụng có hiệu quả', max: 4, isB11: false },
];

const ORG_TASKS_CM = [
  { code: 'CM01', name: 'Xây dựng kế hoạch giáo dục của tổ; tham gia kế hoạch Trường; đề xuất phân công CM', product: 'Kế hoạch giáo dục tổ; phương án phân công', pt25: 2, pt30: 2 },
  { code: 'CM02', name: 'Dạy học môn học, chuyên đề học tập và hoạt động giáo dục theo phân công', product: 'Số tiết thực hiện; kết quả học tập; dạy bù', pt25: 6, pt30: 8 },
  { code: 'CM03', name: 'Kiểm tra, đánh giá; cập nhật, phân tích kết quả môn học', product: 'Ma trận, đặc tả, đề, đáp án; sổ điểm vnEdu', pt25: 3, pt30: 4 },
  { code: 'CM04', name: 'Hỗ trợ học sinh chưa đáp ứng yêu cầu cần đạt (Phụ đạo)', product: 'Danh sách, buổi hỗ trợ; tiến bộ học sinh', pt25: 2, pt30: 3 },
  { code: 'CM05', name: 'Ôn tập lớp 12 theo kế hoạch được giao', product: 'Học liệu, buổi ôn; kết quả khảo sát 12', pt25: 2, pt30: 3 },
  { code: 'CM06', name: 'Bồi dưỡng học sinh giỏi; hướng dẫn nghiên cứu khoa học, kỹ thuật', product: 'Chương trình bồi dưỡng; kết quả thi HSG/KHKT', pt25: 2, pt30: 2 },
  { code: 'CM07', name: 'Sinh hoạt chuyên môn, nghiên cứu bài học (ít nhất 01 lần/02 tuần)', product: 'Biên bản SHCM, chuyên đề NCBH', pt25: 2, pt30: 2 },
  { code: 'CM08', name: 'Bồi dưỡng, hỗ trợ đồng nghiệp; vận dụng kết quả bồi dưỡng', product: 'Hồ sơ BDTX TEMIS, dự giờ hỗ trợ', pt25: 1, pt30: 1 },
  { code: 'CM09', name: 'Đề xuất, khai thác học liệu, thiết bị dạy học, học liệu số', product: 'Danh mục đề xuất, sổ sử dụng thiết bị', pt25: 1, pt30: 1 },
  { code: 'CM10', name: 'Phối hợp giáo dục học sinh, hoạt động trải nghiệm, hướng nghiệp', product: 'Kết quả HĐTN-HN, phối hợp GVCN', pt25: 1, pt30: 1 },
  { code: 'CM11', name: 'Đánh giá GV theo chuẩn nghề nghiệp; theo dõi, đánh giá viên chức tổ', product: 'Bảng chấm KPI quý, hồ sơ chuẩn NN', pt25: 1, pt30: 1 },
  { code: 'CM12', name: 'Tư vấn học sinh, hỗ trợ giáo dục hòa nhập theo phân công', product: 'Hồ sơ tư vấn học đường, GD hòa nhập', pt25: 2, pt30: 2 },
];

const ORG_TASKS_VP = [
  { code: 'VP01', name: 'Lập kế hoạch hoạt động và tổ chức sinh hoạt tổ (ít nhất 01 lần/tháng)', product: 'Kế hoạch năm/tháng/tuần; biên bản sinh hoạt', pt25: 2, pt30: 2 },
  { code: 'VP02', name: 'Tiếp nhận, đăng ký, chuyển giao, phát hành văn bản; quản lý con dấu, ký số', product: 'Sổ văn bản đi/đến, quản lý con dấu & ký số', pt25: 4, pt30: 5 },
  { code: 'VP03', name: 'Lập, thu nhận, giao nộp, bảo quản hồ sơ và lưu trữ', product: 'Danh mục hồ sơ lưu trữ cơ quan', pt25: 3, pt30: 4 },
  { code: 'VP04', name: 'Giáo vụ; phối hợp tổ chức kiểm tra, thi, tuyển sinh lớp 10', product: 'Hồ sơ tuyển sinh, chuyển trường, sổ đăng bộ', pt25: 3, pt30: 4 },
  { code: 'VP05', name: 'Nghiệp vụ kế toán; tham mưu hồ sơ tài chính theo phân công', product: 'Chứng từ, sổ sách, quyết toán ngân sách', pt25: 2, pt30: 2 },
  { code: 'VP06', name: 'Nghiệp vụ thủ quỹ', product: 'Chứng từ thu chi, sổ quỹ, kiểm kê quỹ', pt25: 1, pt30: 1 },
  { code: 'VP07', name: 'Tổng hợp thống kê, rà soát dữ liệu; cập nhật cơ sở dữ liệu ngành', product: 'Báo cáo thống kê, dữ liệu CSDL ngành', pt25: 2, pt30: 3 },
  { code: 'VP08', name: 'Y tế trường học; tư vấn học sinh, hỗ trợ giáo dục HS khuyết tật', product: 'Hồ sơ sức khỏe, BHYT 100%, sơ cứu', pt25: 2, pt30: 2 },
  { code: 'VP09', name: 'Hỗ trợ công nghệ thông tin, chuyển đổi số, xử lý sự cố', product: 'Nhật ký hỗ trợ kỹ thuật, thiết bị CNTT', pt25: 1, pt30: 1 },
  { code: 'VP10', name: 'Thư viện; thiết bị, thí nghiệm; phòng học bộ môn; theo dõi tài sản', product: 'Sổ thư viện chuẩn MĐ1, thiết bị TN, kiểm kê', pt25: 2, pt30: 3 },
  { code: 'VP11', name: 'Bảo vệ, phục vụ, quản lý học sinh; bảo đảm nền nếp, an toàn', product: 'Sổ trực bảo vệ 24/24h, vệ sinh, ATGT, PCCC', pt25: 2, pt30: 2 },
  { code: 'VP12', name: 'Bồi dưỡng nghiệp vụ; tham gia đánh giá nhân sự hỗ trợ giáo dục', product: 'Chứng nhận bồi dưỡng, bảng chấm KPI quý', pt25: 1, pt30: 1 },
];

// ============================================================================
// 4. DANH MỤC SẢN PHẨM, CÔNG VIỆC THEO VỊ TRÍ VIỆC LÀM (16 VỊ TRÍ — 6 TRỤC)
// ============================================================================
const POSITION_CATALOGS = [
  {
    id: 'VT01_HT',
    code: 'VCQL 01/GD-THPT',
    title: 'Hiệu trưởng Trường THPT (Đào Văn Duẩn)',
    tasks: [
      { axis: 'T1', code: 'QL1.01-HT', name: 'Xây dựng chiến lược phát triển và Kế hoạch giáo dục nhà trường 229/KH-THPTNT (33 lớp, 1.448 HS)', quantity: '01 KHGD năm học', quality: 'Sát CT GDPT 2018, Sở GD&ĐT phê duyệt', deadline: 'Trước 15/9/2026', evidence: 'KHGD 229/KH-THPTNT, QĐ ban hành', points: 8.5 },
      { axis: 'T1', code: 'QL1.02-HT', name: 'Ban hành hệ thống quy chế quản trị nội bộ (Quy chế đánh giá 243/QĐ-THPTNT, Quy chế chi tiêu nội bộ, dân chủ)', quantity: 'Bộ Quy chế nội bộ', quality: 'Đúng pháp luật, dân chủ, công khai', deadline: 'Trước 30/11/2026', evidence: 'QĐ ban hành Quy chế 243/QĐ-THPTNT', points: 8.5 },
      { axis: 'T1', code: 'QL1.03-HT', name: 'Bố trí sắp xếp 84 CBGVNV theo Đề án VTVL 5464 và trực tiếp giảng dạy HĐTN-HN Khối 11 (3 tiết/tuần)', quantity: '84 CBGVNV; 105 tiết/năm', quality: 'Đúng định mức TT 05/2025 & TT 99/2026', deadline: 'Tháng 8/2026 & 35 tuần', evidence: 'Phụ lục VII, Sổ đầu bài vnEdu', points: 8.0 },
      { axis: 'T2', code: 'QL2.01-HT', name: 'Phê duyệt Kế hoạch giáo dục 06 Tổ CM và 01 Tổ Văn phòng (35 tuần)', quantity: '07 Kế hoạch tổ', quality: 'Khớp khung thời gian năm học', deadline: 'Đầu HK I & HK II', evidence: 'Kế hoạch 07 tổ đã ký duyệt', points: 3.5 },
      { axis: 'T2', code: 'QL2.02-HT', name: 'Chỉ đạo công tác tuyển sinh lớp 10 (11 lớp / 484 HS), quản lý học bạ số & kỳ thi chuẩn hóa', quantity: '33 lớp / 1.448 HS', quality: 'Dữ liệu chính xác 100%, đúng quy chế', deadline: 'Theo kỳ tuyển sinh/thi', evidence: 'Hồ sơ tuyển sinh 10, Sổ đăng bộ', points: 3.5 },
      { axis: 'T2', code: 'QL2.03-HT', name: 'Chỉ đạo công tác tự đánh giá và Kiểm định chất lượng giáo dục, trường chuẩn Quốc gia', quantity: '01 Báo cáo TĐG', quality: 'Đầy đủ minh chứng mã hóa theo chuẩn', deadline: 'Quý IV / Cuối năm', evidence: 'Báo cáo TĐG KĐCLGD trường', points: 3.0 },
      { axis: 'T3', code: 'QL3.01-HT', name: 'Điều hành các Hội đồng tư vấn, Hội đồng thi đua - khen thưởng và kỷ luật', quantity: 'Các phiên họp HĐ', quality: 'Dân chủ, công khai, đúng thẩm quyền', deadline: 'Học kỳ / Năm học', evidence: 'Biên bản họp HĐ, QĐ khen thưởng', points: 3.5 },
      { axis: 'T3', code: 'QL3.02-HT', name: 'Đánh giá, xếp loại chất lượng 07 Tổ và 84 CBGVNV hằng quý, năm học; đồng bộ CSDL quốc gia', quantity: 'Quý I, II, III & Năm', quality: 'Chuẩn tỷ lệ trần HTXS ≤ 20% (hoặc 25%)', deadline: '25/12, 19/3, 08/6, 25/6', evidence: 'QĐ công nhận xếp loại, BM 06, TC-05', points: 3.5 },
      { axis: 'T3', code: 'QL3.03-HT', name: 'Xây dựng khối đoàn kết nội bộ, chăm lo đời sống và chế độ chính sách 84 CBGVNV', quantity: '100% CBGVNV', quality: 'Chi trả lương, thu nhập tăng thêm đúng hạn', deadline: 'Hằng tháng / Quý', evidence: 'Hồ sơ thanh toán lương, thưởng', points: 3.0 },
      { axis: 'T4', code: 'QL4.01-HT', name: 'Quản lý tài chính, ngân sách và các khoản tài trợ hợp pháp theo Thông tư 09/2024/TT-BGDĐT', quantity: 'Dự toán, quyết toán', quality: 'Thu chi đúng Luật Ngân sách, công khai 100%', deadline: 'Quý / Năm tài chính', evidence: 'Báo cáo quyết toán, Bảng công khai', points: 3.5 },
      { axis: 'T4', code: 'QL4.02-HT', name: 'Quản trị tài sản công, kiểm kê định kỳ 2 lần/năm và đầu tư CSVC 33 phòng học', quantity: '02 đợt kiểm kê/năm', quality: 'Không thất thoát tài sản công', deadline: '12/2026 & 5/2027', evidence: 'Biên bản kiểm kê tài sản toàn trường', points: 3.5 },
      { axis: 'T4', code: 'QL4.03-HT', name: 'Bảo đảm an toàn tuyệt đối trường học, an ninh trật tự, PCCC và Cổng trường ATGT', quantity: 'Cả năm học', quality: 'Không cháy nổ, tai nạn, bạo lực học đường', deadline: 'Thường xuyên', evidence: 'Hồ sơ PCCC, Biên bản phối hợp Công an', points: 3.0 },
      { axis: 'T5', code: 'QL5.01-HT', name: 'Chỉ đạo triển khai Kế hoạch chuyển đổi số toàn diện (ký số iOffice, vnEdu, học bạ số)', quantity: '100% văn bản ký số', quality: 'Liên thông dữ liệu đồng bộ ngành', deadline: 'Hằng quý', evidence: 'Kế hoạch CĐS, thống kê ký số', points: 4.0 },
      { axis: 'T5', code: 'QL5.02-HT', name: 'Nghiên cứu, chỉ đạo giải pháp đổi mới quản trị nhà trường (SKKN/Đề tài cấp ngành)', quantity: '01 SKKN/Đề tài', quality: 'Tính mới, hiệu quả quản trị rõ nét', deadline: 'Trước 20/5/2027', evidence: 'Báo cáo SKKN, QĐ công nhận', points: 4.0 },
      { axis: 'T6', code: 'QL6.01-HT', name: 'Trực tiếp chỉ đạo công tác Kiểm tra nội bộ (KTNB) và xử lý kiến nghị sau kiểm tra', quantity: 'Theo KH KTNB', quality: 'Khách quan, khắc phục 100% kiến nghị', deadline: 'Hằng tháng', evidence: 'Hồ sơ Ban KTNB nhà trường', points: 2.5 },
      { axis: 'T6', code: 'QL6.02-HT', name: 'Phối hợp công tác với Đảng ủy, Công đoàn, Đoàn TN và Ban đại diện CMHS', quantity: 'Các kỳ giao ban', quality: 'Đồng thuận cao, huy động tốt xã hội hóa', deadline: 'Hằng tháng / Quý', evidence: 'Nghị quyết liên tịch, Biên bản CMHS', points: 2.5 },
      { axis: 'T6', code: 'QL6.03-HT', name: 'Thực hiện chế độ thông tin, báo cáo định kỳ, đột xuất gửi Sở GD&ĐT Ninh Bình', quantity: '100% báo cáo', quality: 'Chính xác số liệu, đúng hạn Sở giao', deadline: 'Tháng / Quý / Năm', evidence: 'Văn bản báo cáo trên iOffice', points: 2.0 },
    ],
  },
  {
    id: 'VT02_PHT_CM',
    code: 'VCQL 02/GD-THPT',
    title: 'Phó Hiệu trưởng Chuyên môn (Nguyễn Văn Nam)',
    tasks: [
      { axis: 'T1', code: 'PHT1.01-CM', name: 'Xây dựng Kế hoạch chuyên môn trường và các phụ lục thời gian, lịch kiểm tra, phân công CM', quantity: 'KHCM & Phụ lục I,III,VII', quality: 'Khớp khung 35 tuần, khoa học', deadline: 'Trước 30/8/2026', evidence: 'Kế hoạch chuyên môn trường', points: 8.5 },
      { axis: 'T1', code: 'PHT1.02-CM', name: 'Quản trị Thời khóa biểu Buổi 1, Buổi 2; kiểm soát nền nếp dạy học, dạy bù, dạy thay 35 tuần', quantity: 'TKB 35 tuần', quality: 'Không cắt xén chương trình, không trống tiết', deadline: 'Hằng tuần', evidence: 'Bảng TKB, Sổ dạy thay dạy bù', points: 8.5 },
      { axis: 'T1', code: 'PHT1.03-CM', name: 'Trực tiếp giảng dạy môn Hóa học lớp 12A2 (3 tiết/tuần = 105 tiết/năm) & hồ sơ giáo án số', quantity: '105 tiết/năm', quality: 'Đúng PPCT, phổ điểm đạt chỉ tiêu', deadline: '35 tuần thực học', evidence: 'Sổ đầu bài 12A2, Giáo án số vnEdu', points: 8.0 },
      { axis: 'T2', code: 'PHT2.01-CM', name: 'Thẩm định KHDH 06 Tổ CM; chỉ đạo chương trình Giáo dục địa phương (35 tiết/khối) & kiểm duyệt giáo án', quantity: '06 Tổ & 3 khối GDĐP', quality: '100% giáo án ký số đúng hạn', deadline: 'Tháng 9 & hằng tháng', evidence: 'KHDH 06 tổ, KH GDĐP đã duyệt', points: 3.5 },
      { axis: 'T2', code: 'PHT2.02-CM', name: 'Chỉ đạo ma trận, đặc tả đề kiểm tra định kỳ; chỉ đạo giáo dục hòa nhập HS khuyết tật lớp 11A9', quantity: '04 đợt KTĐK & HS 11A9', quality: 'Đề bảo mật tuyệt đối; khảo thí phù hợp tật', deadline: 'Giữa kỳ & Cuối kỳ', evidence: 'Hồ sơ KTĐK, KHGD cá nhân HS 11A9', points: 3.5 },
      { axis: 'T2', code: 'PHT2.03-CM', name: 'Quản lý công tác Bồi dưỡng thường xuyên (TEMIS) và đánh giá Chuẩn nghề nghiệp giáo viên', quantity: '100% GV (75 GV)', quality: 'Hoàn thành đúng tiến độ Sở GD&ĐT', deadline: 'Cuối HK / Năm học', evidence: 'Dữ liệu TEMIS, Biên bản chuẩn NN', points: 3.0 },
      { axis: 'T3', code: 'PHT3.01-CM', name: 'Chỉ đạo bồi dưỡng 09 đội tuyển HSG 12, KHKT/STEM, giải Thể thao HS, HKPĐ & Hội thao GDQPAN', quantity: '09 đội HSG, HKPĐ, GDQPAN', quality: 'Đạt chỉ tiêu giải cấp Tỉnh', deadline: '8/2026 – 4/2027', evidence: 'QĐ đội tuyển, Giấy chứng nhận giải', points: 4.0 },
      { axis: 'T3', code: 'PHT3.02-CM', name: 'Chỉ đạo ôn thi tốt nghiệp THPT năm 2027 cho 500 HS Khối 12 phân hóa 3 nhóm đối tượng', quantity: '500 HS K12 (04 đợt thử)', quality: 'Tỷ lệ đỗ TN 100%, giữ vững thứ hạng tỉnh', deadline: '10/2026 – 6/2027', evidence: 'KH ôn thi 12, Bảng điểm thi thử', points: 3.0 },
      { axis: 'T3', code: 'PHT3.03-CM', name: 'Chỉ đạo sinh hoạt chuyên môn theo nghiên cứu bài học (≥ 2 chuyên đề/kỳ/tổ) & bồi dưỡng GV trẻ', quantity: '06 Tổ CM', quality: 'Sinh hoạt thực chất, đúng quy trình 4 bước', deadline: 'Hằng tháng / Học kỳ', evidence: 'Biên bản SHCM, Chuyên đề NCBH', points: 3.0 },
      { axis: 'T4', code: 'PHT4.01-CM', name: 'Phụ trách Tiêu chuẩn 1 và Tiêu chuẩn 2 trong kiểm định chất lượng giáo dục & trường chuẩn QG', quantity: 'Tiêu chuẩn 1 & 2', quality: 'Đạt 100% tiêu chí, mã hóa chuẩn minh chứng', deadline: 'Quý I & Quý IV', evidence: 'Hồ sơ TĐG Tiêu chuẩn 1, 2', points: 3.5 },
      { axis: 'T4', code: 'PHT4.02-CM', name: 'Chỉ đạo khai thác thiết bị dạy học và quản lý an toàn 09 phòng học bộ môn KHTN, Tin, Ngoại ngữ', quantity: '09 phòng bộ môn', quality: '100% tiết thực hành sử dụng TBDH an toàn', deadline: 'Hằng tuần', evidence: 'Sổ sử dụng phòng BM, Sổ mượn TBDH', points: 3.5 },
      { axis: 'T4', code: 'PHT4.03-CM', name: 'Tham mưu bồi dưỡng, quy hoạch đội ngũ giáo viên cốt cán các bộ môn văn hóa', quantity: 'Đội ngũ GV cốt cán', quality: '100% GV tập huấn nhân rộng hiệu quả', deadline: 'Học kỳ / Năm học', evidence: 'QĐ cử tập huấn, Báo cáo sau tập huấn', points: 3.0 },
      { axis: 'T5', code: 'PHT5.01-CM', name: 'Chỉ đạo ứng dụng công nghệ số, trí tuệ nhân tạo (AI) và phần mềm chấm thi, phân tích phổ điểm', quantity: 'Ngân hàng đề & AI', quality: 'Phân tích phổ điểm trực quan sau mỗi đợt thi', deadline: 'Hằng quý / Đợt thi', evidence: 'Dữ liệu khảo thí, Báo cáo ứng dụng AI', points: 4.0 },
      { axis: 'T5', code: 'PHT5.02-CM', name: 'Chủ trì/tham gia nghiên cứu đề tài, SKKN cải tiến nâng cao chất lượng chuyên môn dạy học', quantity: '01 SKKN/Đề tài', quality: 'Hội đồng ngành xếp loại Đạt trở lên', deadline: 'Tháng 4/2027', evidence: 'Bản thuyết minh SKKN, QĐ công nhận', points: 4.0 },
      { axis: 'T6', code: 'PHT6.01-CM', name: 'Kiểm tra chuyên môn, kiểm tra việc ghi sổ điểm, sổ đầu bài, giáo án số & thẩm định 03 Tổ phụ trách', quantity: '03 Tổ phụ trách & KTNB', quality: 'Chấn chỉnh kịp thời sai lệch tiến độ', deadline: 'Hằng tháng / Quý', evidence: 'Biên bản KTNB, Phiếu thẩm định tổ', points: 2.5 },
      { axis: 'T6', code: 'PHT6.02-CM', name: 'Tổng hợp số liệu, báo cáo định kỳ công tác chuyên môn, chất lượng học tập gửi Sở GD&ĐT', quantity: 'Báo cáo đầu năm/kỳ/năm', quality: 'Số liệu chính xác tuyệt đối, đúng hạn', deadline: 'Đúng lịch Sở GD&ĐT', evidence: 'Văn bản báo cáo chuyên môn', points: 2.5 },
      { axis: 'T6', code: 'PHT6.03-CM', name: 'Thực hiện các nhiệm vụ đột xuất khác do Hiệu trưởng và Sở GD&ĐT giao', quantity: 'Theo vụ việc', quality: 'Bảo đảm tiến độ, an toàn kỳ thi/hội đồng', deadline: 'Đột xuất', evidence: 'Phiếu giao việc, Báo cáo kết quả', points: 2.0 },
    ],
  },
  {
    id: 'VT02_PHT_CS',
    code: 'VCQL 02/GD-THPT',
    title: 'Phó Hiệu trưởng CSVC, Học sinh, HĐGD & Văn thư (Nguyễn Thị Nhàn)',
    tasks: [
      { axis: 'T1', code: 'PHT1.01-CS', name: 'Xây dựng & điều hành Kế hoạch quản trị CSVC, Thư viện chuẩn mức độ 1 và công tác học sinh', quantity: '02 Kế hoạch năm học', quality: 'Khai thác hiệu quả 33 phòng học & Thư viện', deadline: 'Trước 15/9/2026', evidence: 'KH CSVC, KH công tác học sinh', points: 8.5 },
      { axis: 'T1', code: 'PHT1.02-CS', name: 'Quản trị nền nếp kỷ cương học đường, trường học an toàn và duy trì mô hình Cổng trường ATGT', quantity: '33 lớp / 1.448 HS', quality: 'Không xảy ra bạo lực học đường, TNGT', deadline: 'Hằng ngày / 35 tuần', evidence: 'Cam kết 1.448 HS, Nhật ký ATGT', points: 8.5 },
      { axis: 'T1', code: 'PHT1.03-CS', name: 'Giảng dạy HĐTN-HN Khối 11 (3 tiết/tuần = 105 tiết/năm) & phụ trách Tư vấn tâm lý học sinh (2t)', quantity: '105 tiết & ca tư vấn', quality: 'Giáo án số đầy đủ, bảo mật hồ sơ tư vấn', deadline: '35 tuần / Thường xuyên', evidence: 'Sổ đầu bài K11, Sổ nhật ký TVTL', points: 8.0 },
      { axis: 'T2', code: 'PHT2.01-CS', name: 'Chỉ đạo thực hiện chương trình HĐTN-HN (105 tiết/khối) và tổ chức các chuyên đề trải nghiệm trường', quantity: '33 lớp HĐTN-HN', quality: 'Đánh giá rèn luyện khách quan trên vnEdu', deadline: 'Tháng 9 & hằng tuần', evidence: 'KH HĐTN-HN, Bảng điểm vnEdu', points: 3.5 },
      { axis: 'T2', code: 'PHT2.02-CS', name: 'Quản lý hồ sơ rèn luyện HS và trực tiếp chỉ đạo công tác Văn thư - Lưu trữ, con dấu, ký số iOffice', quantity: '33 lớp & Văn thư cơ quan', quality: 'Đúng Nghị định 30/2020/NĐ-CP', deadline: 'Thường xuyên / Học kỳ', evidence: 'Sổ rèn luyện HS, Sổ văn bản đi/đến', points: 3.5 },
      { axis: 'T2', code: 'PHT2.03-CS', name: 'Chỉ đạo công tác Y tế trường học, theo dõi sức khỏe ban đầu và BHYT học sinh đạt 100%', quantity: '1.448 HS (100% BHYT)', quality: 'Sơ cấp cứu kịp thời, bảo đảm vệ sinh trường', deadline: 'Hằng tháng / Học kỳ', evidence: 'Danh sách thẻ BHYT, Sổ phòng Y tế', points: 3.0 },
      { axis: 'T3', code: 'PHT3.01-CS', name: 'Điều hành hoạt động 09 Câu lạc bộ sở thích, hội thi văn nghệ, diễn đàn học đường & Đoàn Thanh niên', quantity: '09 CLB & các hội thi', quality: 'Thu hút >85% HS tham gia an toàn, bổ ích', deadline: 'Hằng tháng / Sự kiện', evidence: 'QĐ thành lập CLB, Kế hoạch hội thi', points: 4.0 },
      { axis: 'T3', code: 'PHT3.02-CS', name: 'Chỉ đạo phong trào thi đua xây dựng trường học Xanh - Sạch - Đẹp - An toàn - Hạnh phúc', quantity: '33 lớp & khuôn viên', quality: '100% phòng học, khu vệ sinh sạch sẽ', deadline: 'Hằng tuần / Học kỳ', evidence: 'Bảng xếp loại thi đua tuần Đoàn trường', points: 3.0 },
      { axis: 'T3', code: 'PHT3.03-CS', name: 'Chỉ đạo công tác chủ nhiệm lớp (33 GVCN) và tổ chức Hội thi Giáo viên chủ nhiệm giỏi cấp trường', quantity: '33 GVCN & Hội thi', quality: 'Giao ban GVCN hằng tháng nền nếp', deadline: 'Hằng tháng / HK II', evidence: 'Biên bản giao ban GVCN, QĐ GVCN giỏi', points: 3.0 },
      { axis: 'T4', code: 'PHT4.01-CS', name: 'Quản lý bảo dưỡng định kỳ hệ thống điện, nước, máy tính và CSVC 33 phòng học', quantity: '33 phòng học & khu chức năng', quality: 'Khắc phục sự cố điện nước trong 24h', deadline: 'Trước khai giảng & giữa kỳ', evidence: 'Nhật ký sửa chữa, Biên bản nghiệm thu', points: 4.0 },
      { axis: 'T4', code: 'PHT4.02-CS', name: 'Quản trị và phát triển hoạt động Thư viện trường học đạt chuẩn mức độ 1, phát triển văn hóa đọc', quantity: 'Thư viện chuẩn MĐ1', quality: 'Phục vụ kịp thời SGK, sách tham khảo GV/HS', deadline: 'Hằng tuần', evidence: 'Sổ bạn đọc, Biên bản kiểm kê sách', points: 3.0 },
      { axis: 'T4', code: 'PHT4.03-CS', name: 'Tham mưu bồi dưỡng nâng cao chất lượng phục vụ cho nhân viên văn phòng, y tế, thư viện, bảo vệ', quantity: 'Tổ Văn phòng (8 người)', quality: '100% nhân viên chấp hành giờ giấc, chuẩn mực', deadline: 'Hằng quý / Năm học', evidence: 'Phiếu đánh giá nhân viên phục vụ', points: 3.0 },
      { axis: 'T5', code: 'PHT5.01-CS', name: 'Ứng dụng công nghệ số quản lý nền nếp học sinh và kết nối trực tuyến cha mẹ học sinh (vnEdu/Website)', quantity: '100% phụ huynh kết nối', quality: 'Thông báo chuyên cần, rèn luyện kịp thời', deadline: 'Hằng ngày / Tuần', evidence: 'Báo cáo tương tác vnEdu, Cổng TTĐT', points: 4.0 },
      { axis: 'T5', code: 'PHT5.02-CS', name: 'Nghiên cứu giải pháp đổi mới giáo dục kỹ năng sống, phòng ngừa bạo lực học đường (SKKN/Chuyên đề)', quantity: '01 Chuyên đề / SKKN', quality: 'Hội đồng trường nghiệm thu, hiệu quả rõ nét', deadline: 'Trước 20/5/2027', evidence: 'Báo cáo chuyên đề Kỹ năng sống / SKKN', points: 4.0 },
      { axis: 'T6', code: 'PHT6.01-CS', name: 'Kiểm tra vệ sinh môi trường, an toàn PCCC, nền nếp HS & thẩm định 03 Tổ phụ trách (Văn, Anh, VP)', quantity: '03 Tổ phụ trách & trực tuần', quality: 'Phát hiện, xử lý kịp thời nguy cơ mất an toàn', deadline: 'Hằng tuần / Quý', evidence: 'Sổ trực tuần BGH, Biên bản kiểm tra PCCC', points: 2.5 },
      { axis: 'T6', code: 'PHT6.02-CS', name: 'Tổng hợp báo cáo công tác học sinh, an ninh trật tự, y tế học đường & văn thư gửi Sở GD&ĐT', quantity: 'Báo cáo tháng / quý', quality: 'Trung thực, đột xuất báo cáo trong 02 giờ', deadline: 'Hằng tháng / Quý', evidence: 'Văn bản báo cáo gửi Sở & Công an xã', points: 2.5 },
      { axis: 'T6', code: 'PHT6.03-CS', name: 'Thực hiện các nhiệm vụ đột xuất khác do Hiệu trưởng và cấp có thẩm quyền giao', quantity: 'Theo vụ việc', quality: 'Bảo đảm an toàn tuyệt đối cho học sinh', deadline: 'Đột xuất', evidence: 'Phiếu giao việc, Báo cáo kết quả', points: 2.0 },
    ],
  },
  {
    id: 'VT03_TTCM',
    code: 'VCQL 03/GD-THPT',
    title: 'Tổ trưởng Tổ chuyên môn (Định mức 15 tiết/tuần — TT 99/2026)',
    tasks: [
      { axis: 'T1', code: 'TT1.01-CM', name: 'Trực tiếp giảng dạy bộ môn theo định mức chuẩn Thông tư 99 (15 tiết/tuần hoặc sau giảm trừ kiêm nhiệm)', quantity: '100% số tiết PPCT', quality: 'Đúng tiến độ, phổ điểm đạt chỉ tiêu trường', deadline: '35 tuần thực học', evidence: 'Sổ đầu bài điện tử vnEdu, Bảng điểm', points: 10.0 },
      { axis: 'T1', code: 'TT1.02-CM', name: 'Xây dựng Kế hoạch bài dạy (giáo án) số hóa cá nhân theo tiến trình 4 hoạt động', quantity: '100% tiết dạy', quality: 'Ký số trước khi lên lớp 01 tuần', deadline: 'Trước 01 tuần', evidence: 'Giáo án ký số trên vnEdu / OneDrive', points: 8.0 },
      { axis: 'T1', code: 'TT1.03-CM', name: 'Kiểm tra, đánh giá thường xuyên, định kỳ và cập nhật điểm vnEdu các lớp giảng dạy', quantity: '100% đầu điểm', quality: 'Chấm công bằng, nhập điểm đúng hạn', deadline: 'Hằng tuần / Đợt KTĐK', evidence: 'Sổ điểm vnEdu, Bài kiểm tra', points: 7.0 },
      { axis: 'T2', code: 'TT2.01-CM', name: 'Xây dựng Kế hoạch giáo dục của tổ chuyên môn và kế hoạch dạy học môn học 35 tuần', quantity: '01 KHGD tổ', quality: 'Bám sát CT GDPT 2018 & KHGD 229', deadline: 'Trước 15/9/2026', evidence: 'KHGD tổ đã ký phê duyệt', points: 2.5 },
      { axis: 'T2', code: 'TT2.02-CM', name: 'Tham mưu phương án phân công chuyên môn, giảng dạy, kiêm nhiệm và TKB của tổ', quantity: '100% GV trong tổ', quality: 'Công bằng, đúng định mức Thông tư 99', deadline: 'Tháng 8 & đầu HK II', evidence: 'Bảng phân công nhiệm vụ tổ', points: 2.5 },
      { axis: 'T2', code: 'TT2.03-CM', name: 'Theo dõi tiến độ thực hiện chương trình 35 tuần; điều hành dạy bù, dạy thay trong tổ', quantity: '100% tiết trống', quality: 'Không cắt xén chương trình', deadline: 'Hằng tuần / Tháng', evidence: 'Sổ báo giảng, Sổ dạy thay dạy bù', points: 2.5 },
      { axis: 'T2', code: 'TT2.04-CM', name: 'Đề xuất danh mục SGK tham khảo, học liệu số và thiết bị dạy học bộ môn của tổ', quantity: 'Danh mục đề xuất', quality: 'Đúng nhu cầu thực tế dạy học', deadline: 'Đầu năm / Học kỳ', evidence: 'Tờ trình đề xuất TBDH của tổ', points: 2.5 },
      { axis: 'T3', code: 'TT3.01-CM', name: 'Thẩm định, kiểm duyệt Kế hoạch bài dạy (giáo án) của giáo viên trong tổ định kỳ 2 tuần/lần', quantity: '100% giáo án tổ', quality: 'Nhận xét cụ thể, ký duyệt đúng tiến độ', deadline: '2 tuần / lần', evidence: 'Lịch sử ký duyệt giáo án vnEdu', points: 2.5 },
      { axis: 'T3', code: 'TT3.02-CM', name: 'Chủ trì xây dựng ma trận, đặc tả và ngân hàng đề kiểm tra định kỳ chung của trường', quantity: 'Đề GK, CK các khối', quality: 'Đúng ma trận, phân hóa cao, bảo mật', deadline: 'Giữa & Cuối mỗi HK', evidence: 'Bộ đề gốc, bản đặc tả có chữ ký', points: 2.5 },
      { axis: 'T3', code: 'TT3.03-CM', name: 'Chủ trì chấm chéo tập trung, phân tích phổ điểm và đề xuất giải pháp cải thiện chất lượng', quantity: 'Báo cáo phổ điểm', quality: 'Chỉ rõ nguyên nhân & danh sách phụ đạo', deadline: 'Sau mỗi đợt KTĐK', evidence: 'Báo cáo phổ điểm, Biên bản họp tổ', points: 2.5 },
      { axis: 'T3', code: 'TT3.04-CM', name: 'Chỉ đạo kế hoạch phụ đạo học sinh chưa đạt và kế hoạch ôn thi tốt nghiệp THPT Khối 12', quantity: 'KH phụ đạo & ôn 12', quality: 'HS yếu tiến bộ, thi thử K12 đạt chỉ tiêu', deadline: 'Hằng tháng / Học kỳ', evidence: 'Danh sách phụ đạo, Lớp ôn Buổi 2', points: 2.5 },
      { axis: 'T4', code: 'TT4.01-CM', name: 'Điều hành sinh hoạt tổ chuyên môn định kỳ (ít nhất 2 tuần/lần; tối thiểu 18 buổi/năm)', quantity: '≥ 18 buổi/năm', quality: 'Sinh hoạt đúng lịch, có trọng tâm học thuật', deadline: '2 tuần / lần', evidence: 'Sổ biên bản sinh hoạt tổ CM', points: 3.0 },
      { axis: 'T4', code: 'TT4.02-CM', name: 'Tổ chức dự giờ, hội giảng và hỗ trợ bồi dưỡng nâng cao năng lực sư phạm cho tổ viên', quantity: '≥ 2 tiết/GV/kỳ', quality: 'Đánh giá công tâm, hỗ trợ GV trẻ', deadline: 'Thường xuyên trong kỳ', evidence: 'Kế hoạch & Phiếu dự giờ của tổ', points: 2.5 },
      { axis: 'T4', code: 'TT4.03-CM', name: 'Đôn đốc hoàn thành Bồi dưỡng thường xuyên (TEMIS) và đánh giá Chuẩn nghề nghiệp giáo viên', quantity: '100% thành viên tổ', quality: 'Đánh giá thực chất, đúng hạn TEMIS', deadline: 'Cuối HK / Năm học', evidence: 'Biên bản đánh giá chuẩn NN, TEMIS', points: 2.5 },
      { axis: 'T4', code: 'TT4.04-CM', name: 'Quản lý việc khai thác, sử dụng thiết bị dạy học và an toàn tại các phòng học bộ môn', quantity: '100% tiết thực hành', quality: 'An toàn, không thất thoát thiết bị', deadline: 'Hằng tuần / Tháng', evidence: 'Sổ mượn TBDH, Sổ phòng bộ môn', points: 2.0 },
      { axis: 'T5', code: 'TT5.01-CM', name: 'Chủ trì tổ chức sinh hoạt chuyên môn theo Nghiên cứu bài học (≥ 02 chuyên đề/kỳ)', quantity: '04 chuyên đề NCBH/năm', quality: 'Đúng quy trình 4 bước của Bộ GD&ĐT', deadline: 'HK I & HK II', evidence: 'Hồ sơ chuyên đề NCBH của tổ', points: 3.0 },
      { axis: 'T5', code: 'TT5.02-CM', name: 'Xây dựng kho học liệu số dùng chung của tổ và chỉ đạo ứng dụng công nghệ/AI trong dạy học', quantity: 'Kho học liệu OneDrive', quality: '100% GV tổ khai thác, đóng góp học liệu', deadline: 'Hằng quý / Năm học', evidence: 'Kho học liệu số của tổ trên OneDrive', points: 2.5 },
      { axis: 'T5', code: 'TT5.03-CM', name: 'Nghiên cứu, tổ chức thẩm định SKKN và hướng dẫn học sinh thi KHKT/STEM', quantity: '01 SKKN & dự án STEM', quality: 'SKKN đạt cấp cơ sở trở lên', deadline: 'Tháng 4/2027', evidence: 'Báo cáo SKKN, Biên bản thẩm định tổ', points: 2.5 },
      { axis: 'T6', code: 'TT6.01-CM', name: 'Trực tiếp thực hiện công tác kiểm tra chuyên môn nội bộ theo kế hoạch của nhà trường', quantity: '≥ 2 đợt/năm học', quality: 'Đánh giá khách quan, đôn đốc khắc phục', deadline: 'Theo KH KTNB', evidence: 'Biên bản kiểm tra hồ sơ CM tổ', points: 2.0 },
      { axis: 'T6', code: 'TT6.02-CM', name: 'Thực hiện chế độ thông tin, báo cáo định kỳ của tổ gửi BGH và phục vụ công tác khảo thí', quantity: '100% báo cáo tháng/kỳ', quality: 'Số liệu chính xác, nộp đúng hạn', deadline: 'Tháng, Quý, Học kỳ', evidence: 'Văn bản báo cáo tổ trên iOffice', points: 2.5 },
      { axis: 'T6', code: 'TT6.03-CM', name: 'Theo dõi, chấm điểm KPI quý cho tổ viên (BM 03), đánh giá tổ (TC-02..06) và việc đột xuất', quantity: 'Quý I, II, III & Năm', quality: 'Chấm công tâm, bám sát minh chứng', deadline: '25/12, 19/3, 08/6', evidence: 'Bảng chấm KPI tổ, Hồ sơ tự ĐG tổ', points: 2.5 },
    ],
  },
  {
    id: 'VT04_TTVP',
    code: 'VCQL 03/GD-THPT',
    title: 'Tổ trưởng Tổ Văn phòng / Kế toán (Lê Thị Thịnh — 40 giờ/tuần)',
    tasks: [
      { axis: 'T1', code: 'TTVP1.01', name: 'Trực tiếp thực thi nhiệm vụ chuyên môn Kế toán ngân sách, quyết toán & hồ sơ tài chính', quantity: '100% chứng từ, sổ sách', quality: 'Đúng Luật Ngân sách, Luật Kế toán', deadline: 'Hằng ngày / Tháng', evidence: 'Sổ sách kế toán, Báo cáo tài chính', points: 10.0 },
      { axis: 'T1', code: 'TTVP1.02', name: 'Quản trị, điều hành thông suốt các hoạt động hành chính, phục vụ giảng dạy cho 33 lớp', quantity: '33 lớp & khu hiệu bộ', quality: 'Xử lý sự cố phục vụ trong 24 giờ', deadline: 'Hằng ngày / Tuần', evidence: 'Nhật ký vận hành công sở', points: 8.0 },
      { axis: 'T1', code: 'TTVP1.03', name: 'Kiểm soát tính pháp lý và độ chính xác của văn bản hành chính, hợp đồng trình Hiệu trưởng ký', quantity: '100% văn bản trình ký', quality: 'Chuẩn thể thức Nghị định 30/2020/NĐ-CP', deadline: 'Thường xuyên', evidence: 'Văn bản đi phát hành, Phiếu trình', points: 7.0 },
      { axis: 'T2', code: 'TTVP2.01', name: 'Xây dựng Kế hoạch hoạt động Tổ Văn phòng năm học 2026 - 2027 (12 đầu việc VP01–VP12)', quantity: '01 KH năm & KH kỳ/tháng', quality: 'Rõ tiến độ, đầu mối từng nhân viên', deadline: 'Trước 15/9/2026', evidence: 'KH Tổ Văn phòng được duyệt', points: 2.5 },
      { axis: 'T2', code: 'TTVP2.02', name: 'Tham mưu phân công nhiệm vụ, ca trực bảo vệ, phục vụ 24/24h, trực lễ tết cho nhân viên tổ', quantity: '08 nhân sự Tổ VP', quality: 'Bố trí hợp lý, trực gác an toàn tuyệt đối', deadline: 'Tháng 8 & đầu các kỳ', evidence: 'Bảng phân công & Lịch trực Tổ VP', points: 2.5 },
      { axis: 'T2', code: 'TTVP2.03', name: 'Đôn đốc, kiểm tra quản lý hồ sơ học bạ, sổ đăng bộ, hồ sơ tuyển sinh 33 lớp (1.448 HS)', quantity: '33 lớp / 1.448 HS', quality: 'Khớp 100% hồ sơ gốc và CSDL ngành', deadline: 'Hằng tháng / Học kỳ', evidence: 'Sổ đăng bộ, Hồ sơ tuyển sinh 10', points: 2.5 },
      { axis: 'T2', code: 'TTVP2.04', name: 'Chỉ đạo công tác kiểm kê tài sản, CSVC, thiết bị dạy học định kỳ (2 lần/năm)', quantity: '02 đợt kiểm kê/năm', quality: 'Khớp thực tế và sổ sách kế toán', deadline: '12/2026 & 5/2027', evidence: 'Biên bản kiểm kê tài sản toàn trường', points: 2.5 },
      { axis: 'T3', code: 'TTVP3.01', name: 'Đôn đốc, kiểm tra công tác Văn thư - Lưu trữ, bảo quản an toàn con dấu và chứng thư số', quantity: '100% văn bản đi/đến', quality: 'Chuyển giao trong ngày, đóng dấu đúng thẩm quyền', deadline: 'Hằng ngày', evidence: 'Sổ văn bản đi/đến, Sổ con dấu', points: 2.5 },
      { axis: 'T3', code: 'TTVP3.02', name: 'Điều hành công tác phục vụ hậu cần cho các kỳ thi tuyển sinh 10, tốt nghiệp THPT và hội nghị', quantity: 'Các đợt thi & hội nghị', quality: 'Hoàn thành CSVC trước ngày thi 01 ngày', deadline: 'Theo đợt thi', evidence: 'Biên bản bàn giao CSVC hội đồng thi', points: 2.5 },
      { axis: 'T3', code: 'TTVP3.03', name: 'Giám sát công tác vệ sinh môi trường, an toàn trường học, PCCC và trật tự cổng trường', quantity: 'Khuôn viên & 33 lớp', quality: 'Trường lớp xanh-sạch-đẹp, an toàn PCCC', deadline: 'Hằng ngày / Tuần', evidence: 'Nhật ký kiểm tra vệ sinh & PCCC', points: 2.5 },
      { axis: 'T3', code: 'TTVP3.04', name: 'Phối hợp giám sát công tác Y tế trường học, Thư viện chuẩn MĐ1 và Thiết bị thí nghiệm', quantity: 'Y tế, Thư viện, TBDH', quality: 'Tủ thuốc đủ cơ số, kho sách & TBDH nền nếp', deadline: 'Thường xuyên trong kỳ', evidence: 'Sổ Y tế, Thư viện, Thiết bị TN', points: 2.5 },
      { axis: 'T4', code: 'TTVP4.01', name: 'Tổ chức sinh hoạt Tổ Văn phòng định kỳ (ít nhất 01 lần/tháng theo Điều lệ trường phổ thông)', quantity: '≥ 10 buổi/năm', quality: 'Kiểm điểm rõ tiến độ từng vị trí VP01–VP12', deadline: 'Hằng tháng', evidence: 'Sổ biên bản họp Tổ Văn phòng', points: 3.5 },
      { axis: 'T4', code: 'TTVP4.02', name: 'Đôn đốc nhân viên tổ tự học, bồi dưỡng nghiệp vụ và thực hiện văn hóa công sở', quantity: '100% nhân viên tổ', quality: 'Thái độ phục vụ tận tình, lịch sự, văn minh', deadline: 'Thường xuyên trong năm', evidence: 'Chứng nhận tập huấn, Phiếu hài lòng', points: 3.5 },
      { axis: 'T4', code: 'TTVP4.03', name: 'Giám sát ngày công, giờ công và kỷ luật lao động của viên chức, nhân viên hợp đồng', quantity: 'Bảng chấm công tháng', quality: 'Chấm công chính xác, đúng định mức 40h/tuần', deadline: 'Hằng tháng', evidence: 'Bảng chấm công Tổ Văn phòng', points: 3.0 },
      { axis: 'T5', code: 'TTVP5.01', name: 'Chủ trì chuẩn hóa hệ thống biểu mẫu hành chính, đơn từ và quy trình nghiệp vụ nội bộ trường', quantity: 'Bộ biểu mẫu chuẩn', quality: 'Rút ngắn thời gian giải quyết thủ tục', deadline: 'Trước 30/11/2026', evidence: 'Bộ biểu mẫu hành chính điện tử', points: 3.0 },
      { axis: 'T5', code: 'TTVP5.02', name: 'Đôn đốc số hóa hồ sơ lưu trữ và vận hành hiệu quả các phần mềm quản lý, CSDL ngành', quantity: '100% văn bản số hóa', quality: 'Tra cứu nhanh, dữ liệu CSDL ngành đồng bộ', deadline: 'Hằng ngày', evidence: 'Kho lưu trữ số iOffice, CSDL ngành', points: 2.5 },
      { axis: 'T5', code: 'TTVP5.03', name: 'Nghiên cứu, đề xuất sáng kiến cải tiến công tác quản trị văn phòng hoặc tài chính công sở', quantity: '01 SKKN/Giải pháp', quality: 'Tiết kiệm thời gian, chi phí vận hành', deadline: 'Tháng 4/2027', evidence: 'Báo cáo SKKN, QĐ công nhận', points: 2.5 },
      { axis: 'T6', code: 'TTVP6.01', name: 'Chủ trì theo dõi, chấm điểm KPI quý cho 07 nhân viên thuộc Tổ Văn phòng (Biểu mẫu 03)', quantity: 'Quý I, II, III', quality: 'Đánh giá công tâm, bám sát minh chứng', deadline: '25/12, 19/3, 08/6', evidence: 'Bảng chấm điểm KPI Tổ Văn phòng', points: 2.5 },
      { axis: 'T6', code: 'TTVP6.02', name: 'Hoàn thiện hồ sơ tự đánh giá Tổ Văn phòng (TC-02..06) và nộp báo cáo định kỳ cho BGH', quantity: 'Hồ sơ TĐG Tổ VP', quality: 'Đầy đủ minh chứng mã VP-..., đúng hạn', deadline: 'Chậm nhất 05/6/2027', evidence: 'Bộ hồ sơ TĐG Tổ Văn phòng', points: 2.5 },
      { axis: 'T6', code: 'TTVP6.03', name: 'Giúp Hiệu trưởng tổng hợp hồ sơ xếp loại toàn trường (BM 06, TC-05) & đồng bộ CSDL quốc gia', quantity: 'Toàn trường (84 người)', quality: 'Chuẩn tỷ lệ trần HTXS, đồng bộ trong 5 ngày', deadline: 'Tháng 6/2027', evidence: 'BM 06, TC-05, Dữ liệu CSDL quốc gia', points: 2.0 },
    ],
  },
  {
    id: 'VT05_TPCM',
    code: 'VCQL 04/GD-THPT',
    title: 'Phó Tổ trưởng Tổ chuyên môn (Định mức 17 tiết/tuần — TT 99/2026)',
    tasks: [
      { axis: 'T1', code: 'TP1.01-CM', name: 'Trực tiếp giảng dạy bộ môn theo định mức chuẩn Thông tư 99 (17 tiết/tuần hoặc sau giảm trừ kiêm nhiệm)', quantity: '100% tiết dạy PPCT', quality: 'Dạy đủ tiết, học sinh đạt chuẩn cần đạt', deadline: '35 tuần thực học', evidence: 'Sổ đầu bài vnEdu, Lịch báo giảng', points: 11.0 },
      { axis: 'T1', code: 'TP1.02-CM', name: 'Xây dựng Kế hoạch bài dạy (giáo án) số hóa cá nhân theo tiến trình 4 hoạt động', quantity: '100% giáo án số', quality: 'Ký số duyệt đúng hạn trước 01 tuần', deadline: 'Trước 01 tuần', evidence: 'Giáo án ký số trên vnEdu', points: 7.5 },
      { axis: 'T1', code: 'TP1.03-CM', name: 'Kiểm tra, đánh giá học sinh; cập nhật điểm số vnEdu các lớp giảng dạy đúng quy chế', quantity: '100% đầu điểm', quality: 'Chấm khách quan, khớp số liệu vnEdu', deadline: 'Hằng tuần / Đợt thi', evidence: 'Sổ điểm vnEdu, Bài kiểm tra', points: 6.5 },
      { axis: 'T2', code: 'TP2.01-CM', name: 'Giúp Tổ trưởng xây dựng kế hoạch dạy học nhóm phân môn/chuyên đề được phân công phụ trách', quantity: 'KH nhóm phân môn', quality: 'Khớp khung thời gian năm học', deadline: 'Trước 15/9/2026', evidence: 'Bản kế hoạch nhóm môn đã duyệt', points: 3.5 },
      { axis: 'T2', code: 'TP2.02-CM', name: 'Theo dõi nền nếp chuyên môn, đôn đốc thực hiện tiến độ chương trình của nhóm môn', quantity: 'Nhật ký theo dõi tuần', quality: '100% tiết dạy thực hiện nghiêm túc', deadline: 'Hằng tuần / Tháng', evidence: 'Sổ theo dõi nền nếp nhóm môn', points: 3.5 },
      { axis: 'T2', code: 'TP2.03-CM', name: 'Phối hợp rà soát, đề xuất trang thiết bị dạy học và bảo quản học liệu nhóm phân môn', quantity: 'Danh mục đề xuất TBDH', quality: 'Sát nội dung bài học thực hành', deadline: 'Đầu năm / Học kỳ', evidence: 'Phiếu đề xuất thiết bị nhóm môn', points: 3.0 },
      { axis: 'T3', code: 'TP3.01-CM', name: 'Giúp Tổ trưởng kiểm tra Kế hoạch bài dạy (giáo án) của giáo viên trong nhóm môn 2 tuần/lần', quantity: '100% giáo án nhóm môn', quality: 'Nhận xét chi tiết, nhắc nhở kịp thời', deadline: '2 tuần / lần', evidence: 'Nhật ký kiểm tra giáo án vnEdu', points: 2.5 },
      { axis: 'T3', code: 'TP3.02-CM', name: 'Tham gia rà soát ma trận, đặc tả và thẩm định đề kiểm tra định kỳ của nhóm môn', quantity: 'Đề GK, CK nhóm môn', quality: 'Đúng chuẩn kiến thức, bảo mật tuyệt đối', deadline: 'Trước mỗi đợt KTĐK', evidence: 'Biên bản rà soát đề thi nhóm môn', points: 2.5 },
      { axis: 'T3', code: 'TP3.03-CM', name: 'Trực tiếp tham gia phụ đạo học sinh yếu hoặc bồi dưỡng HSG / ôn thi tốt nghiệp THPT', quantity: 'Đủ số buổi phân công', quality: 'Nâng cao chất lượng đại trà & mũi nhọn', deadline: 'Hằng tuần / Học kỳ', evidence: 'Sổ theo dõi phụ đạo / ôn thi', points: 2.5 },
      { axis: 'T3', code: 'TP3.04-CM', name: 'Kiểm tra việc khai thác thiết bị và an toàn phòng học bộ môn thuộc nhóm phân môn', quantity: 'Kiểm tra hằng tháng', quality: '100% tiết thực hành tuân thủ an toàn', deadline: 'Định kỳ hằng tháng', evidence: 'Sổ mượn TBDH, Nhật ký phòng BM', points: 2.5 },
      { axis: 'T4', code: 'TP4.01-CM', name: 'Tham gia tổ chức và duy trì nền nếp các buổi sinh hoạt tổ chuyên môn định kỳ', quantity: '2 tuần / lần', quality: 'Chuẩn bị tốt nội dung thảo luận nhóm môn', deadline: '2 tuần / lần', evidence: 'Biên bản họp tổ chuyên môn', points: 3.5 },
      { axis: 'T4', code: 'TP4.02-CM', name: 'Thực hiện dự giờ đồng nghiệp (≥ 10 tiết/năm), hỗ trợ GV mới và hoàn thành BDTX trên TEMIS', quantity: '≥ 10 tiết dự giờ; 100% TEMIS', quality: 'Góp ý xây dựng, hoàn thành BDTX đúng hạn', deadline: 'Hằng tháng / Học kỳ', evidence: 'Sổ dự giờ cá nhân, Chứng nhận TEMIS', points: 3.5 },
      { axis: 'T4', code: 'TP4.03-CM', name: 'Theo dõi ngày công, giờ công và phối hợp điều hành lịch dạy thay trong nhóm môn', quantity: 'Hằng tuần', quality: 'Không để lớp học bị trống tiết', deadline: 'Hằng tuần', evidence: 'Bảng theo dõi nề nếp & dạy thay', points: 3.0 },
      { axis: 'T5', code: 'TP5.01-CM', name: 'Chủ trì hoặc trực tiếp dạy thể nghiệm ít nhất 01 chuyên đề Nghiên cứu bài học/năm', quantity: '01 chuyên đề NCBH', quality: 'Áp dụng phương pháp mới hiệu quả', deadline: 'Trong năm học', evidence: 'KHBD thể nghiệm, Biên bản NCBH', points: 3.0 },
      { axis: 'T5', code: 'TP5.02-CM', name: 'Tham gia xây dựng học liệu số, ngân hàng câu hỏi trắc nghiệm trực tuyến cho tổ', quantity: '≥ 50 câu hỏi / 2 bài số', quality: 'Bám sát định dạng đề thi Bộ GD&ĐT', deadline: 'Hằng quý / Học kỳ', evidence: 'Kho học liệu số OneDrive của tổ', points: 2.5 },
      { axis: 'T5', code: 'TP5.03-CM', name: 'Nghiên cứu, áp dụng sáng kiến kinh nghiệm hoặc hướng dẫn học sinh nghiên cứu KHKT/STEM', quantity: '01 SKKN hoặc dự án STEM', quality: 'Hội đồng trường đánh giá Đạt trở lên', deadline: 'Tháng 4/2027', evidence: 'Báo cáo SKKN / Dự án STEM', points: 2.5 },
      { axis: 'T6', code: 'TP6.01-CM', name: 'Giúp Tổ trưởng kiểm tra minh chứng, rà soát kết quả thực hiện nhiệm vụ của thành viên nhóm môn', quantity: 'Cuối Quý I, II, III', quality: 'Đối chiếu minh chứng trung thực, chính xác', deadline: 'Cuối mỗi Quý', evidence: 'Bảng tổng hợp minh chứng nhóm môn', points: 2.0 },
      { axis: 'T6', code: 'TP6.02-CM', name: 'Tham gia công tác coi thi, chấm thi các kỳ thi tuyển sinh 10, tốt nghiệp THPT, khảo sát', quantity: '100% lượt điều động', quality: 'Đúng quy chế thi, an toàn, bảo mật', deadline: 'Theo các đợt thi', evidence: 'QĐ điều động coi/chấm thi', points: 2.5 },
      { axis: 'T6', code: 'TP6.03-CM', name: 'Báo cáo tiến độ chuyên môn nhóm phụ trách và thực hiện nhiệm vụ phát sinh BGH giao', quantity: 'Báo cáo tháng / đột xuất', quality: 'Nộp đúng hẹn, tinh thần trách nhiệm cao', deadline: 'Tháng / Đột xuất', evidence: 'Báo cáo nhóm môn, Phiếu giao việc', points: 2.5 },
    ],
  },
  {
    id: 'VT06_GV',
    code: 'CMNV 01/GD-THPT',
    title: 'Giáo viên Trung học phổ thông (Thống nhất 1 khung chuẩn — TT 99/2026)',
    tasks: [
      { axis: 'T1', code: 'GV1.01', name: 'Xây dựng Kế hoạch dạy học bộ môn 35 tuần bám sát CT GDPT 2018 và PPCT của tổ', quantity: '01 KHDH môn học', quality: 'Phù hợp đặc điểm học sinh, Tổ trưởng duyệt', deadline: 'Trước 15/9/2026', evidence: 'KHDH môn học đã ký duyệt', points: 5.0 },
      { axis: 'T1', code: 'GV1.02', name: 'Soạn Kế hoạch bài dạy (giáo án) số hóa đầy đủ 4 hoạt động và chuẩn bị thiết bị dạy học', quantity: '100% bài dạy', quality: 'Ký số đúng hạn trước 01 tuần lên lớp', deadline: 'Trước 01 tuần', evidence: 'Giáo án ký số vnEdu, Sổ mượn TBDH', points: 6.0 },
      { axis: 'T1', code: 'GV1.03', name: 'Trực tiếp giảng dạy chính khóa theo định mức Thông tư 99 (18t/tuần; GVCN 14t/tuần) & quản lý lớp', quantity: '100% số tiết TKB', quality: 'Đúng tiến độ PPCT, học sinh đạt chuẩn', deadline: '35 tuần thực học', evidence: 'Sổ đầu bài điện tử vnEdu', points: 11.0 },
      { axis: 'T1', code: 'GV1.04', name: 'Giảng dạy Hoạt động trải nghiệm - hướng nghiệp, Giáo dục địa phương hoặc chuyên đề tự chọn', quantity: '100% số tiết phân công', quality: 'Tổ chức sinh động, đánh giá khách quan', deadline: 'Theo lịch phân công', evidence: 'Sổ đầu bài vnEdu, KHBD HĐTN/GDĐP', points: 3.0 },
      { axis: 'T2', code: 'GV2.01', name: 'Xây dựng câu hỏi, đề kiểm tra thường xuyên và đóng góp ma trận, đặc tả đề định kỳ của nhóm môn', quantity: 'Đủ đầu điểm & đề phân công', quality: 'Đúng chuẩn kiến thức, phân hóa mức độ', deadline: 'Theo từng đợt KT', evidence: 'Đề kiểm tra, Ma trận đặc tả', points: 2.0 },
      { axis: 'T2', code: 'GV2.02', name: 'Tổ chức kiểm tra thường xuyên và tham gia tổ chức kiểm tra định kỳ nghiêm túc theo quy chế', quantity: 'Đủ đầu điểm ĐGTX & 4 đợt KTĐK', quality: 'Công bằng, nghiêm túc, đúng lịch', deadline: 'Hằng tuần / Định kỳ', evidence: 'Lịch kiểm tra, Bài kiểm tra HS', points: 2.0 },
      { axis: 'T2', code: 'GV2.03', name: 'Chấm bài kiểm tra, chữa bài chi tiết và cập nhật điểm số, học bạ điện tử trên vnEdu đúng hạn', quantity: '100% bài kiểm tra', quality: 'Trả bài & vào điểm chậm nhất 07 ngày sau thi', deadline: 'Chậm nhất 07 ngày', evidence: 'Sổ điểm điện tử vnEdu, Học bạ số', points: 2.0 },
      { axis: 'T2', code: 'GV2.04', name: 'Thống kê, phân tích kết quả học tập bộ môn và phối hợp GVCN đề xuất giải pháp cải thiện', quantity: 'Sau mỗi đợt KTĐK', quality: 'Xác định rõ danh sách HS cần hỗ trợ', deadline: 'Sau mỗi đợt KTĐK', evidence: 'Bảng thống kê điểm nộp Tổ trưởng', points: 2.0 },
      { axis: 'T2', code: 'GV2.05', name: 'Tham gia rà soát, góp ý ma trận và đề kiểm tra định kỳ dùng chung của nhóm chuyên môn', quantity: 'Trước các đợt thi', quality: 'Phát hiện kịp thời sai sót kỹ thuật đề', deadline: 'Trước các đợt thi', evidence: 'Biên bản họp nhóm rà soát đề', points: 2.0 },
      { axis: 'T3', code: 'GV3.01', name: 'Công tác Giáo viên chủ nhiệm lớp (hoặc phối hợp quản lý nề nếp, sĩ số, họp CMHS nếu không CN)', quantity: 'Sĩ số 100%, 3 kỳ họp CMHS', quality: 'Bao quát lớp, không để HS bỏ học', deadline: 'Hằng tuần / Học kỳ', evidence: 'Sổ chủ nhiệm vnEdu, Biên bản CMHS', points: 3.5 },
      { axis: 'T3', code: 'GV3.02', name: 'Giảng dạy phụ đạo học sinh chưa đạt chuẩn và ôn thi tốt nghiệp THPT Khối 12 theo phân công', quantity: 'Đủ số buổi phân công', quality: 'Học sinh yếu tiến bộ, điểm thi thử đạt mục tiêu', deadline: 'Thường xuyên / HK II', evidence: 'KH phụ đạo, Sổ theo dõi buổi ôn 12', points: 3.0 },
      { axis: 'T3', code: 'GV3.03', name: 'Tư vấn học tập, định hướng nghề nghiệp, hỗ trợ tâm lý & hỗ trợ học sinh hòa nhập (11A9)', quantity: 'Thường xuyên trong kỳ', quality: 'Tận tâm, bảo mật thông tin học sinh', deadline: 'Thường xuyên', evidence: 'Sổ nhật ký tư vấn, Phiếu phối hợp', points: 2.0 },
      { axis: 'T3', code: 'GV3.04', name: 'Bồi dưỡng đội tuyển HSG/IELTS hoặc tổ chức CLB học thuật, phong trào học sinh theo phân công', quantity: 'Theo đợt / Học kỳ', quality: 'Nhiệt tình, đạt chỉ tiêu giải/sản phẩm', deadline: 'Theo KH năm học', evidence: 'Hồ sơ bồi dưỡng HSG / Sinh hoạt CLB', points: 1.5 },
      { axis: 'T4', code: 'GV4.01', name: 'Tham gia đầy đủ sinh hoạt tổ chuyên môn (≥ 2 tuần/lần) và dự giờ đồng nghiệp (≥ 10 tiết/năm)', quantity: '100% họp tổ; ≥ 10 tiết dự giờ', quality: 'Góp ý xây dựng, ghi chép phiếu đầy đủ', deadline: '2 tuần/lần & năm học', evidence: 'Sổ dự giờ cá nhân, Biên bản họp tổ', points: 3.5 },
      { axis: 'T4', code: 'GV4.02', name: 'Tự học, tự bồi dưỡng thường xuyên (BDTX) nâng cao năng lực nghề nghiệp trên hệ thống TEMIS', quantity: '100% mô-đun BDTX', quality: 'Hoàn thành đúng tiến độ Sở GD&ĐT', deadline: 'Theo lịch Sở GD&ĐT', evidence: 'Chứng nhận hoàn thành trên TEMIS', points: 3.5 },
      { axis: 'T4', code: 'GV4.03', name: 'Khai thác, sử dụng trang thiết bị dạy học hiện có và tham gia đóng góp học liệu chuyên môn', quantity: '100% tiết thực hành', quality: 'Sử dụng an toàn, bảo quản tốt thiết bị', deadline: 'Hằng tuần / Tháng', evidence: 'Sổ mượn thiết bị dạy học', points: 3.0 },
      { axis: 'T5', code: 'GV5.01', name: 'Áp dụng phương pháp dạy học tích cực, đổi mới kiểm tra đánh giá phát triển năng lực học sinh', quantity: 'Thường xuyên trong năm', quality: 'Giờ dạy sinh động, phát huy tính chủ động', deadline: 'Thường xuyên', evidence: 'KHBD đổi mới, Phiếu dự giờ', points: 3.0 },
      { axis: 'T5', code: 'GV5.02', name: 'Viết sáng kiến kinh nghiệm (SKKN), làm đồ dùng dạy học tự làm hoặc hướng dẫn học sinh thi STEM/KHKT', quantity: '01 SKKN hoặc sản phẩm STEM', quality: 'Hội đồng trường nghiệm thu Đạt trở lên', deadline: 'Tháng 4/2027', evidence: 'Bản thuyết minh SKKN / Đồ dùng dạy học', points: 2.5 },
      { axis: 'T5', code: 'GV5.03', name: 'Ứng dụng CNTT, AI, khai thác phần mềm dạy học và chia sẻ học liệu số trong nhóm bộ môn', quantity: '100% tiết dạy ứng dụng CNTT', quality: 'Đóng góp học liệu số lên OneDrive tổ', deadline: 'Hằng quý / Năm học', evidence: 'Bài giảng điện tử, Kho học liệu OneDrive', points: 2.5 },
      { axis: 'T6', code: 'GV6.01', name: 'Tham gia nghiêm túc công tác coi thi, chấm thi tuyển sinh 10, tốt nghiệp THPT, khảo sát chất lượng', quantity: '100% lượt điều động', quality: 'Chấp hành nghiêm quy chế thi, bảo mật', deadline: 'Theo các đợt thi', evidence: 'QĐ điều động làm thi, Biên bản bàn giao', points: 3.0 },
      { axis: 'T6', code: 'GV6.02', name: 'Thực hiện quy chế chuyên môn, ngày công, giờ công, báo cáo định kỳ và nhiệm vụ đột xuất BGH giao', quantity: 'Báo cáo & minh chứng KPI', quality: 'Nộp minh chứng KPI quý đúng hạn', deadline: 'Tháng / Quý / Đột xuất', evidence: 'Bảng chấm công, Hồ sơ KPI quý', points: 4.0 },
    ],
  },
  {
    id: 'VT07_BI_THU_DOAN',
    code: 'CMNV 01/GD-THPT (KN)',
    title: 'GV kiêm Bí thư Đoàn trường (Đoàn Văn Ngư)',
    tasks: [
      { axis: 'T1', code: 'BT1.01', name: 'Giảng dạy bộ môn Công nghệ theo định mức giảm trừ kiêm nhiệm; soạn giáo án số & cập nhật vnEdu', quantity: '100% tiết phân công', quality: 'Đúng CT GDPT 2018, vào điểm chính xác', deadline: 'Tuần / Học kỳ / Năm', evidence: 'TKB, Giáo án số, Sổ điểm vnEdu', points: 8.5 },
      { axis: 'T1', code: 'BT1.02', name: 'Xây dựng chương trình, kế hoạch công tác Đoàn & phong trào thanh niên trình Hiệu trưởng duyệt; chỉ đạo toàn diện Đoàn trường', quantity: 'KH Đoàn năm học/kỳ', quality: 'Hoàn thành 100% chỉ tiêu công tác Đoàn', deadline: 'Năm học / Tháng', evidence: 'KH năm học đã duyệt, Nghị quyết BCH', points: 8.5 },
      { axis: 'T1', code: 'BT1.03', name: 'Chủ trì xây dựng quy chế thi đua 33 lớp, quản lý nề nếp học sinh, thẩm định kết quả thi đua định kỳ', quantity: '33 chi đoàn / tuần', quality: 'Công bằng, minh bạch, xử lý dứt điểm phản ánh', deadline: 'Tuần / Tháng / Học kỳ', evidence: 'Quy chế thi đua, Bảng tổng hợp thi đua', points: 8.0 },
      { axis: 'T2', code: 'BT2.01', name: 'Phát động phong trào thi đua; chỉ đạo tổ chức các ngày kỷ niệm, tháng hành động, hoạt động ngoại khóa', quantity: 'Các đợt kỷ niệm/năm', quality: 'Trang trọng, sáng tạo, an toàn tuyệt đối', deadline: 'Đợt / Tháng', evidence: 'Kế hoạch, kịch bản & báo cáo sự kiện', points: 5.0 },
      { axis: 'T2', code: 'BT2.02', name: 'Quản lý, định hướng hoạt động toàn bộ 09 CLB học sinh; tổ chức Đại hội Đoàn trường & bình xét khen thưởng', quantity: '09 CLB & Đại hội Đoàn', quality: 'Các CLB hoạt động đều đặn, đúng điều lệ', deadline: 'Học kỳ / Năm', evidence: 'Hồ sơ Đại hội Đoàn, Báo cáo 09 CLB', points: 5.0 },
      { axis: 'T3', code: 'BT3.01', name: 'Chỉ đạo phát triển đoàn viên, bồi dưỡng cảm tình Đoàn, đánh giá đoàn viên & giới thiệu nguồn phát triển Đảng', quantity: 'Các đợt kết nạp Đoàn', quality: 'Đúng Điều lệ Đoàn & quy trình phát triển Đảng', deadline: 'Đợt / Năm', evidence: 'Sổ đoàn viên, Nghị quyết kết nạp', points: 3.5 },
      { axis: 'T3', code: 'BT3.02', name: 'Tập huấn nghiệp vụ BCH Đoàn trường, Bí thư 33 chi đoàn; phối hợp GVCN và phụ huynh giáo dục đạo đức HS', quantity: 'BCH & 33 Bí thư chi đoàn', quality: 'Phối hợp thông suốt trong giáo dục học sinh', deadline: 'Quý / Học kỳ', evidence: 'Tài liệu tập huấn, Biên bản phối hợp', points: 3.5 },
      { axis: 'T3', code: 'BT3.03', name: 'Tham gia sinh hoạt tổ chuyên môn Vật lý - CN, bồi dưỡng BDTX và tập huấn công tác Đoàn cấp trên', quantity: '100% chương trình', quality: 'Gương mẫu phẩm chất nhà giáo & cán bộ Đoàn', deadline: 'Năm học / Đợt', evidence: 'Sổ SHCM, Chứng nhận tập huấn Đoàn', points: 3.0 },
      { axis: 'T4', code: 'BT4.01', name: 'Tham gia chứng kiến công khai trong nhà trường và tham gia Hội đồng thi đua, khen thưởng, kỷ luật HS', quantity: 'Các phiên họp Hội đồng', quality: 'Khách quan, bảo vệ quyền lợi chính đáng HS', deadline: 'Quý / Đợt / Năm', evidence: 'Biên bản công khai & họp Hội đồng', points: 3.5 },
      { axis: 'T4', code: 'BT4.02', name: 'Quản lý hệ thống hồ sơ, sổ sách Đoàn trường, con dấu Đoàn, đoàn phí và trang thiết bị phong trào', quantity: 'Hồ sơ & quỹ đoàn phí', quality: 'Thu chi minh bạch, không thất thoát tài sản', deadline: 'Học kỳ / Năm', evidence: 'Tủ hồ sơ Đoàn, Sổ quỹ đoàn phí', points: 3.5 },
      { axis: 'T4', code: 'BT4.03', name: 'Tham mưu biện pháp bảo đảm an ninh học đường, phòng chống bạo lực học đường, ATGT, PCCC trong sự kiện', quantity: '100% hoạt động tập thể', quality: 'An toàn tuyệt đối, không phát sinh sự cố', deadline: 'Đợt / Học kỳ', evidence: 'Phương án an toàn sự kiện, Nhật ký ATGT', points: 3.0 },
      { axis: 'T5', code: 'BT5.01', name: 'Ứng dụng CNTT & chuyển đổi số trong phần mềm Quản lý đoàn viên, chấm điểm thi đua số và giảng dạy', quantity: '100% đoàn viên lên PM', quality: 'Số hóa quy trình chấm thi đua minh bạch', deadline: 'Tháng / Học kỳ', evidence: 'Dữ liệu PM Quản lý đoàn viên', points: 4.0 },
      { axis: 'T5', code: 'BT5.02', name: 'Đổi mới truyền thông Đoàn trường trên nền tảng số; nghiên cứu SKKN/giải pháp giáo dục học sinh', quantity: '01 SKKN & kênh truyền thông', quality: 'Lan tỏa tích cực, SKKN xếp loại Đạt trở lên', deadline: 'Năm học', evidence: 'Kênh truyền thông Đoàn, Hồ sơ SKKN', points: 4.0 },
      { axis: 'T6', code: 'BT6.01', name: 'Kiểm tra, giám sát hoạt động chi đoàn, CLB và hoàn thiện hồ sơ minh chứng phục vụ kiểm định chất lượng', quantity: '33 chi đoàn & minh chứng', quality: 'Khắc phục kịp thời tồn tại nề nếp', deadline: 'Quý / Năm', evidence: 'Biên bản kiểm tra chi đoàn, Minh chứng KĐCL', points: 2.0 },
      { axis: 'T6', code: 'BT6.02', name: 'Phối hợp Đoàn cấp trên, Công an xã và địa phương tổ chức tuyên truyền pháp luật, tình nguyện, khuyến học', quantity: 'Các đợt phối hợp', quality: 'Hiệu quả giáo dục thiết thực, nâng uy tín trường', deadline: 'Đợt / Quý', evidence: 'Biên bản phối hợp, Báo cáo hoạt động', points: 2.0 },
      { axis: 'T6', code: 'BT6.03', name: 'Thực hiện chế độ báo cáo định kỳ, đột xuất về công tác Đoàn gửi Ban Giám hiệu và Đoàn cấp trên', quantity: 'Báo cáo tháng / kỳ / năm', quality: 'Số liệu chính xác, nộp đúng hạn', deadline: 'Tháng / Học kỳ / Đột xuất', evidence: 'Các bản báo cáo đã gửi BGH & Đoàn cấp trên', points: 1.5 },
      { axis: 'T6', code: 'BT6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác do Hiệu trưởng và Phó Hiệu trưởng phụ trách phân công', quantity: 'Theo nhiệm vụ giao', quality: 'Hoàn thành đúng tiến độ, chất lượng', deadline: 'Theo nhiệm vụ', evidence: 'Phiếu giao việc, Xác nhận kết quả', points: 1.5 },
    ],
  },
  {
    id: 'VT08_PHO_BI_THU',
    code: 'CMNV 01/GD-THPT (KN)',
    title: 'GV kiêm Phó Bí thư Đoàn trường (Trần Thị Thanh Thúy)',
    tasks: [
      { axis: 'T1', code: 'PBT1.01', name: 'Giảng dạy bộ môn GDTC - GDQPAN theo định mức giảm trừ kiêm nhiệm; soạn giáo án & cập nhật vnEdu', quantity: '100% tiết phân công', quality: 'Đúng CT GDPT 2018, vào điểm chính xác', deadline: 'Tuần / Học kỳ / Năm', evidence: 'TKB, Giáo án, Sổ điểm vnEdu', points: 8.5 },
      { axis: 'T1', code: 'PBT1.02', name: 'Trực tiếp điều hành đội cờ đỏ/xung kích kiểm tra nề nếp hằng ngày; tổng hợp điểm thi đua 33 lớp tuần/tháng/kỳ', quantity: '33 lớp / hằng tuần', quality: 'Khách quan, công bằng, đúng lịch chào cờ thứ Hai', deadline: 'Hằng ngày / Tuần / Tháng', evidence: 'Sổ trực cờ đỏ, Bảng điểm thi đua tuần', points: 8.5 },
      { axis: 'T1', code: 'PBT1.03', name: 'Giúp việc Bí thư Đoàn xây dựng & trực tiếp triển khai các hoạt động phong trào, văn nghệ, TDTT, ngày kỷ niệm', quantity: 'Các đợt phong trào', quality: 'Chu đáo, sôi nổi, tiết kiệm và an toàn', deadline: 'Đợt / Tháng', evidence: 'Kế hoạch/kịch bản chương trình', points: 8.0 },
      { axis: 'T2', code: 'PBT2.01', name: 'Trực tiếp theo dõi, đôn đốc lịch sinh hoạt và hiệu quả sản phẩm của 09 Câu lạc bộ học sinh', quantity: '09 CLB học sinh', quality: 'Duy trì sinh hoạt đều đặn, đúng kế hoạch', deadline: 'Tháng / Học kỳ', evidence: 'Sổ theo dõi CLB, Báo cáo Chủ nhiệm CLB', points: 5.0 },
      { axis: 'T2', code: 'PBT2.02', name: 'Trực tiếp triển khai các hoạt động ngoại khóa, ngoài giờ lên lớp và các cuộc thi ngoài chuyên môn của HS', quantity: 'Các cuộc thi cấp trường/tỉnh', quality: 'Đôn đốc chất lượng bài dự thi và tỷ lệ tham gia', deadline: 'Đợt / Học kỳ', evidence: 'Danh sách tham gia, Kết quả cuộc thi', points: 5.0 },
      { axis: 'T3', code: 'PBT3.01', name: 'Trực tiếp phụ trách hồ sơ đoàn vụ: lớp cảm tình Đoàn, hồ sơ kết nạp, cấp phát & chuyển sinh hoạt sổ đoàn', quantity: '100% hồ sơ đoàn vụ', quality: 'Đúng quy trình, không thất lạc sổ đoàn viên', deadline: 'Đợt / Học kỳ', evidence: 'Sổ quản lý đoàn viên, Sổ chuyển SH Đoàn', points: 3.5 },
      { axis: 'T3', code: 'PBT3.02', name: 'Phối hợp GVCN, y tế, bảo vệ và Ban cán sự 33 lớp nhắc nhở, uốn nắn học sinh vi phạm nội quy, vệ sinh, ATGT', quantity: 'Hằng tuần / Tháng', quality: 'Ứng xử sư phạm chuẩn mực, giảm tỷ lệ vi phạm', deadline: 'Tuần / Tháng', evidence: 'Sổ theo dõi nề nếp, Biên bản làm việc HS', points: 3.5 },
      { axis: 'T3', code: 'PBT3.03', name: 'Tham gia sinh hoạt tổ chuyên môn, bồi dưỡng BDTX và tham gia đầy đủ lớp tập huấn nghiệp vụ công tác Đoàn', quantity: '100% chương trình', quality: 'Vận dụng hiệu quả kỹ năng tổ chức sự kiện', deadline: 'Năm học / Đợt', evidence: 'Sổ SHCM, Chứng nhận tập huấn Đoàn', points: 3.0 },
      { axis: 'T4', code: 'PBT4.01', name: 'Tham gia theo dõi, chứng kiến công khai trong nhà trường; phối hợp đối chiếu số liệu thi đua, khen thưởng, kỷ luật', quantity: 'Quý / Đợt', quality: 'Khách quan, chính xác, minh bạch', deadline: 'Quý / Đợt', evidence: 'Biên bản công khai, Bảng đối chiếu số liệu', points: 3.5 },
      { axis: 'T4', code: 'PBT4.02', name: 'Ghi chép sổ biên bản họp BCH, sổ trực tuần, hồ sơ phong trào và bảo quản thiết bị âm thanh, khánh tiết Đoàn', quantity: 'Hồ sơ & dụng cụ Đoàn', quality: 'Lưu trữ khoa học, bàn giao thu hồi đủ dụng cụ', deadline: 'Tháng / Năm', evidence: 'Sổ biên bản BCH, Sổ mượn trả dụng cụ', points: 3.5 },
      { axis: 'T4', code: 'PBT4.03', name: 'Giám sát an toàn cho học sinh khi tập luyện văn nghệ, thi đấu TDTT và trực cổng ATGT đầu/cuối buổi học', quantity: 'Tuần / Đợt tập luyện', quality: 'Phân công trực rõ người, phòng ngừa tai nạn', deadline: 'Tuần / Đợt', evidence: 'Lịch trực ATGT, Nhật ký giám sát an toàn', points: 3.0 },
      { axis: 'T5', code: 'PBT5.01', name: 'Vận hành công cụ số hóa chấm điểm thi đua lớp trực tuyến, cập nhật dữ liệu đoàn viên số & CNTT dạy học', quantity: 'Bảng điểm thi đua số', quality: 'Công khai kết quả nhanh, chính xác cho 33 lớp', deadline: 'Tuần / Tháng', evidence: 'File/hệ thống chấm điểm thi đua số', points: 4.0 },
      { axis: 'T5', code: 'PBT5.02', name: 'Triển khai truyền thông trực quan (ảnh, tin bài, poster, video) hoạt động CLB/ngoại khóa; viết SKKN', quantity: 'Tin bài & 01 SKKN', quality: 'Nội dung lành mạnh, SKKN xếp loại Đạt trở lên', deadline: 'Quý / Năm học', evidence: 'Tin bài truyền thông, Hồ sơ SKKN', points: 4.0 },
      { axis: 'T6', code: 'PBT6.01', name: 'Phối hợp Bí thư Đoàn kiểm tra nề nếp, sinh hoạt chi đoàn và chuẩn bị hồ sơ minh chứng kiểm định chất lượng', quantity: '33 chi đoàn', quality: 'Kiểm tra nghiêm túc, khắc phục kịp thời tồn tại', deadline: 'Quý / Năm', evidence: 'Biên bản kiểm tra chi đoàn, Minh chứng KĐCL', points: 2.0 },
      { axis: 'T6', code: 'PBT6.02', name: 'Phối hợp tổ chức hoạt động tình nguyện, vệ sinh môi trường, đền ơn đáp nghĩa cùng Đoàn địa phương', quantity: 'Các đợt tình nguyện', quality: 'Tổ chức nền nếp, an toàn, đúng mục đích', deadline: 'Đợt / Học kỳ', evidence: 'Kế hoạch & danh sách tình nguyện viên', points: 2.0 },
      { axis: 'T6', code: 'PBT6.03', name: 'Tổng hợp số liệu, hỗ trợ Bí thư Đoàn lập các báo cáo định kỳ, chuyên đề, đột xuất gửi BGH & Đoàn cấp trên', quantity: 'Báo cáo tháng / kỳ / năm', quality: 'Số liệu khớp sổ sách, hoàn thành trước hạn', deadline: 'Tháng / Học kỳ / Đột xuất', evidence: 'Bảng tổng hợp số liệu & dự thảo báo cáo', points: 1.5 },
      { axis: 'T6', code: 'PBT6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo sự phân công của Ban Giám hiệu và Bí thư Đoàn trường', quantity: 'Theo nhiệm vụ giao', quality: 'Hoàn thành đúng tiến độ và chất lượng', deadline: 'Theo nhiệm vụ', evidence: 'Phiếu giao việc, Xác nhận kết quả', points: 1.5 },
    ],
  },
  {
    id: 'VT09_CNTT',
    code: 'VCQL 04/GD-THPT + CNTT',
    title: 'Phó TTCM kiêm nhiệm CNTT & CĐS toàn Trường (Duy nhất Đ/c Hoàng Quốc Việt)',
    tasks: [
      { axis: 'T1', code: 'CNTT1.01', name: 'Giảng dạy môn Tin học (10A1, 11A1, 12A1, 12A2 — 8t), bồi dưỡng HSG Tin (2t) & điều hành nhóm Tin học', quantity: '10 tiết/tuần + TPCM', quality: 'Đúng CT GDPT 2018, cập nhật vnEdu 100%', deadline: 'Tuần / Học kỳ / Năm', evidence: 'TKB, Giáo án số, Sổ điểm vnEdu', points: 8.5 },
      { axis: 'T1', code: 'CNTT1.02', name: 'Quản lý, vận hành ổn định hạ tầng kỹ thuật CNTT, mạng LAN/Internet, Website, email & phần mềm vnEdu, CSDL ngành', quantity: 'Hệ thống CNTT toàn trường', quality: 'Vận hành thông suốt, xử lý sự cố kịp thời', deadline: 'Hằng ngày / Tháng', evidence: 'Nhật ký vận hành hệ thống, Website trường', points: 8.5 },
      { axis: 'T1', code: 'CNTT1.03', name: 'Tham mưu kế hoạch chuyển đổi số; cập nhật, rà soát đồng bộ dữ liệu 84 CBGVNV & 1.448 HS trên CSDL ngành', quantity: '84 CBGVNV & 1.448 HS', quality: 'Dữ liệu khớp 100% giữa CSDL ngành & vnEdu', deadline: 'Học kỳ / Năm', evidence: 'KH CĐS được duyệt, Báo cáo đối soát CSDL', points: 8.0 },
      { axis: 'T2', code: 'CNTT2.01', name: 'Hỗ trợ kỹ thuật các kỳ thi, kiểm tra định kỳ, tuyển sinh lớp 10, thi tốt nghiệp THPT; xuất in học bạ số, sổ điểm', quantity: 'Các kỳ thi & học bạ số', quality: 'Dữ liệu thi chính xác tuyệt đối, bảo mật', deadline: 'Đợt / Học kỳ / Năm', evidence: 'Hồ sơ dữ liệu thi, Biên bản bàn giao học bạ', points: 5.0 },
      { axis: 'T2', code: 'CNTT2.02', name: 'Hỗ trợ giáo viên và học sinh ứng dụng CNTT, học liệu số, AI trong dạy học & các cuộc thi CNTT, STEM, KHKT', quantity: 'GV & HS toàn trường', quality: 'Hỗ trợ kịp thời, dễ áp dụng thực tế', deadline: 'Học kỳ / Đợt', evidence: 'Tài liệu hướng dẫn CNTT/AI, Sản phẩm dự thi', points: 5.0 },
      { axis: 'T3', code: 'CNTT3.01', name: 'Xây dựng quy trình kỹ thuật; tổ chức tập huấn kỹ năng số, ký số, học bạ số & DVC trực tuyến cho CBGVNV, HS', quantity: 'Các buổi tập huấn số', quality: 'CBGVNV thành thạo ký số, nhập điểm, học bạ số', deadline: 'Học kỳ / Năm', evidence: 'Tài liệu hướng dẫn, Biên bản tập huấn CNTT', points: 3.5 },
      { axis: 'T3', code: 'CNTT3.02', name: 'Phối hợp PHT phụ trách, 07 Tổ, văn thư, kế toán và thiết bị trong đồng bộ dữ liệu, vận hành truyền thông số', quantity: 'Liên bộ phận toàn trường', quality: 'Xử lý nhanh yêu cầu kỹ thuật của đồng nghiệp', deadline: 'Tuần / Tháng', evidence: 'Nhật ký hỗ trợ kỹ thuật', points: 3.5 },
      { axis: 'T3', code: 'CNTT3.03', name: 'Tham gia sinh hoạt tổ Toán - Tin; tự bồi dưỡng nâng cao trình độ giảng dạy và cập nhật an toàn thông tin mới', quantity: '100% chương trình', quality: 'Làm chủ tính năng mới của Bộ/Sở GD&ĐT', deadline: 'Năm học / Đợt', evidence: 'Sổ SHCM, Chứng nhận tập huấn CĐS/ATTT', points: 3.0 },
      { axis: 'T4', code: 'CNTT4.01', name: 'Kiểm tra tuân thủ an toàn thông tin; quản trị phân quyền tài khoản và sao lưu định kỳ dữ liệu nhà trường', quantity: 'Sao lưu định kỳ hàng tháng', quality: 'Không để mất dữ liệu hoặc lộ lọt thông tin', deadline: 'Tháng / Quý', evidence: 'Nhật ký sao lưu dữ liệu, Bảng phân quyền', points: 4.0 },
      { axis: 'T4', code: 'CNTT4.02', name: 'Theo dõi hiện trạng thiết bị CNTT (máy chủ, mạng, phòng máy tính, tivi thông minh); tham mưu bảo trì, sửa chữa', quantity: 'Phòng máy & 33 lớp', quality: 'Đề xuất sửa chữa kịp thời, không gián đoạn học', deadline: 'Quý / Năm', evidence: 'Sổ theo dõi thiết bị CNTT, Phiếu đề xuất', points: 3.0 },
      { axis: 'T4', code: 'CNTT4.03', name: 'Quản lý lưu trữ bảo mật hồ sơ kỹ thuật hệ thống, tên miền, tài khoản quản trị, chữ ký số tập trung', quantity: 'Hồ sơ kỹ thuật hệ thống', quality: 'Bảo mật tuyệt đối tài khoản quản trị', deadline: 'Quý / Năm', evidence: 'Hồ sơ quản trị kỹ thuật & tài khoản', points: 3.0 },
      { axis: 'T5', code: 'CNTT5.01', name: 'Nghiên cứu, đề xuất và triển khai ứng dụng các công cụ tự động hóa, bảng theo dõi số phục vụ quản trị & dạy học', quantity: 'Các công cụ số nội bộ', quality: 'Giảm thao tác lặp lại cho lãnh đạo & GV', deadline: 'Học kỳ / Năm', evidence: 'Sản phẩm/công cụ số đã đưa vào sử dụng', points: 4.0 },
      { axis: 'T5', code: 'CNTT5.02', name: 'Thực hiện sáng kiến kinh nghiệm hoặc chuyên đề ứng dụng CNTT, chuyển đổi số trong dạy học & quản lý', quantity: '01 SKKN / Chuyên đề', quality: 'Hội đồng chuyên môn xếp loại Đạt trở lên', deadline: 'Năm học', evidence: 'Hồ sơ SKKN / Chuyên đề CNTT & CĐS', points: 4.0 },
      { axis: 'T6', code: 'CNTT6.01', name: 'Phối hợp kiểm tra nội bộ mảng CNTT - CĐS và hoàn thiện hồ sơ minh chứng tiêu chuẩn CNTT kiểm định chất lượng', quantity: 'Bộ minh chứng CĐS', quality: 'Số liệu khớp hệ thống, khắc phục kịp thời', deadline: 'Học kỳ / Năm', evidence: 'Biên bản KTNB, Minh chứng KĐCL', points: 2.0 },
      { axis: 'T6', code: 'CNTT6.02', name: 'Phối hợp bảo đảm an ninh mạng theo yêu cầu cơ quan chức năng; bảo đảm kỹ thuật hội nghị trực tuyến của trường', quantity: '100% hội nghị trực tuyến', quality: 'Đường truyền, âm thanh, hình ảnh thông suốt', deadline: 'Đợt / Quý', evidence: 'Nhật ký trực kỹ thuật hội nghị trực tuyến', points: 2.0 },
      { axis: 'T6', code: 'CNTT6.03', name: 'Thực hiện chế độ báo cáo định kỳ, đột xuất về ứng dụng CNTT, mức độ chuyển đổi số gửi Sở GD&ĐT', quantity: 'Báo cáo quý / kỳ / năm', quality: 'Số liệu chính xác, nộp đúng hạn Sở GD&ĐT', deadline: 'Quý / Học kỳ / Đột xuất', evidence: 'Văn bản báo cáo trên hệ thống ngành', points: 1.5 },
      { axis: 'T6', code: 'CNTT6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng và Phó Hiệu trưởng phụ trách', quantity: 'Theo nhiệm vụ giao', quality: 'Hoàn thành đúng tiến độ, kỹ thuật chuẩn', deadline: 'Theo nhiệm vụ', evidence: 'Phiếu giao việc, Xác nhận kết quả', points: 1.5 },
    ],
  },
  {
    id: 'VT10_TU_VAN_HS',
    code: 'CMNV 01/GD-THPT (KN)',
    title: 'GV kiêm nhiệm công tác Tư vấn học sinh (Vũ Thị Hiền, Nguyễn Như Quỳnh)',
    tasks: [
      { axis: 'T1', code: 'TVHS1.01', name: 'Giảng dạy bộ môn theo định mức giảm trừ kiêm nhiệm; soạn giáo án số & cập nhật học bạ điện tử vnEdu', quantity: '100% tiết phân công', quality: 'Đúng CT GDPT 2018, vào điểm chính xác', deadline: 'Tuần / Học kỳ / Năm', evidence: 'TKB, Giáo án số, Sổ điểm vnEdu', points: 8.5 },
      { axis: 'T1', code: 'TVHS1.02', name: 'Lập kế hoạch công tác tư vấn học sinh và công tác xã hội trường học năm học trình Hiệu trưởng duyệt', quantity: '01 KH năm học & lịch trực', quality: 'Sát thực tiễn tâm lý HS THPT, đúng tiến độ', deadline: 'Năm học / Học kỳ', evidence: 'KH tư vấn HS được duyệt, Lịch trực phòng TV', points: 8.5 },
      { axis: 'T1', code: 'TVHS1.03', name: 'Tổ chức thực hiện tư vấn học sinh toàn diện (chủ động theo chuyên đề & tư vấn cá nhân/nhóm)', quantity: '100% đề nghị tư vấn', quality: 'Kịp thời, khoa học, tôn trọng, thấu cảm', deadline: 'Hằng tuần / Đợt', evidence: 'Sổ trực phòng tư vấn, Hồ sơ ca tư vấn', points: 8.0 },
      { axis: 'T2', code: 'TVHS2.01', name: 'Phối hợp tổ chức tọa đàm, chuyên đề tâm lý lứa tuổi, kỹ năng sống, chọn tổ hợp môn, phòng ngừa bạo lực học đường', quantity: 'Các chuyên đề khối 10–12', quality: 'Nội dung thiết thực, xây dựng trường học hạnh phúc', deadline: 'Học kỳ / Đợt', evidence: 'Kế hoạch, tài liệu & hình ảnh chuyên đề', points: 5.0 },
      { axis: 'T2', code: 'TVHS2.02', name: 'Sàng lọc, phát hiện sớm và hỗ trợ kịp thời học sinh gặp khó khăn tâm lý, áp lực học tập, hoàn cảnh đặc biệt', quantity: 'Danh sách HS cần hỗ trợ', quality: 'Can thiệp khéo léo, giảm nguy cơ bỏ học/khủng hoảng', deadline: 'Học kỳ / Thường xuyên', evidence: 'Phiếu khảo sát sàng lọc, Hồ sơ hỗ trợ', points: 5.0 },
      { axis: 'T3', code: 'TVHS3.01', name: 'Phối hợp chặt chẽ với 33 GVCN, giáo viên bộ môn, phụ huynh và BGH thống nhất biện pháp đồng hành hỗ trợ HS', quantity: 'Theo từng trường hợp', quality: 'Giao tiếp chuẩn mực, đồng bộ nhà trường - gia đình', deadline: 'Tháng / Khi phát sinh', evidence: 'Sổ phối hợp GVCN – phụ huynh', points: 3.5 },
      { axis: 'T3', code: 'TVHS3.02', name: 'Xây dựng tài liệu, chia sẻ chuyên môn ngắn cho GVCN về kỹ năng lắng nghe, nhận diện và hỗ trợ tâm lý HS', quantity: 'Tài liệu hướng dẫn GVCN', quality: 'Ngắn gọn, dễ vận dụng trong công tác chủ nhiệm', deadline: 'Học kỳ / Năm', evidence: 'Tài liệu tập huấn, Biên bản sinh hoạt GVCN', points: 3.5 },
      { axis: 'T3', code: 'TVHS3.03', name: 'Tham gia sinh hoạt tổ chuyên môn; hoàn thành bồi dưỡng nâng cao năng lực giảng dạy & nghiệp vụ tư vấn HS', quantity: '100% chương trình', quality: 'Cập nhật kiến thức tâm lý học đường & quy định ngành', deadline: 'Năm học / Đợt', evidence: 'Chứng nhận bồi dưỡng tư vấn, Sổ BDTX', points: 3.0 },
      { axis: 'T4', code: 'TVHS4.01', name: 'Quản lý, theo dõi đầy đủ hệ thống hồ sơ, sổ sách công tác tư vấn học sinh & công tác xã hội trường học', quantity: 'Hệ thống hồ sơ tư vấn', quality: 'Đủ danh mục theo quy định Bộ GD&ĐT', deadline: 'Tháng / Học kỳ', evidence: 'Sổ trực tư vấn, Sổ theo dõi ca', points: 3.5 },
      { axis: 'T4', code: 'TVHS4.02', name: 'Tuân thủ tuyệt đối bảo mật thông tin cá nhân, đời tư, hồ sơ tâm lý HS; bảo quản phòng tư vấn thân thiện', quantity: '100% hồ sơ bảo mật', quality: 'Không để lộ lọt thông tin ảnh hưởng danh dự HS', deadline: 'Thường xuyên', evidence: 'Tủ hồ sơ có khóa, Nội quy phòng tư vấn', points: 3.5 },
      { axis: 'T4', code: 'TVHS4.03', name: 'Tham mưu phương án phòng ngừa rủi ro khủng hoảng tâm lý, an toàn mạng; kết nối chuyển gửi chuyên gia khi vượt thẩm quyền', quantity: 'Quy trình ứng phó khẩn cấp', quality: 'Nhận diện đúng giới hạn chuyên môn, kết nối kịp thời', deadline: 'Năm học / Khi phát sinh', evidence: 'Quy trình ứng phó, Danh bạ chuyển gửi', points: 3.0 },
      { axis: 'T5', code: 'TVHS5.01', name: 'Duy trì kênh tiếp nhận nhu cầu, đặt lịch và tư vấn trực tuyến bảo mật (hòm thư số, biểu mẫu trực tuyến)', quantity: 'Hòm thư & góc tư vấn số', quality: 'Thân thiện, bảo mật danh tính, phản hồi kịp thời', deadline: 'Tháng / Học kỳ', evidence: 'Link biểu mẫu/hòm thư số, Thống kê phản hồi', points: 4.0 },
      { axis: 'T5', code: 'TVHS5.02', name: 'Ứng dụng CNTT khảo sát nhu cầu tâm lý - hướng nghiệp HS; thực hiện SKKN/giải pháp cải tiến giảng dạy hoặc tư vấn', quantity: 'Báo cáo khảo sát & 01 SKKN', quality: 'Phân tích dữ liệu sát thực tế, SKKN đạt Đạt trở lên', deadline: 'Năm học', evidence: 'Báo cáo khảo sát trực tuyến, Hồ sơ SKKN', points: 4.0 },
      { axis: 'T6', code: 'TVHS6.01', name: 'Phối hợp kiểm tra nội bộ công tác tư vấn và hoàn thiện bộ hồ sơ minh chứng phục vụ kiểm định chất lượng', quantity: 'Bộ minh chứng TVHS', quality: 'Hồ sơ khoa học, khắc phục kịp thời tồn tại', deadline: 'Học kỳ / Năm', evidence: 'Biên bản KTNB, Minh chứng KĐCL', points: 2.0 },
      { axis: 'T6', code: 'TVHS6.02', name: 'Phối hợp Công an xã, Trạm Y tế, Hội Phụ nữ và cơ sở chuyên môn trong bảo vệ trẻ em, công tác xã hội', quantity: 'Các đợt phối hợp', quality: 'Huy động nguồn lực hỗ trợ HS hoàn cảnh khó khăn', deadline: 'Đợt / Năm', evidence: 'Biên bản phối hợp địa phương', points: 2.0 },
      { axis: 'T6', code: 'TVHS6.03', name: 'Thực hiện chế độ báo cáo định kỳ, đột xuất về công tác tư vấn học sinh gửi PHT phụ trách, Hiệu trưởng & Sở GD&ĐT', quantity: 'Báo cáo kỳ / năm / đột xuất', quality: 'Số liệu chính xác, ẩn danh thông tin nhạy cảm', deadline: 'Học kỳ / Năm / Đột xuất', evidence: 'Các bản báo cáo định kỳ đã nộp', points: 1.5 },
      { axis: 'T6', code: 'TVHS6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng và Phó Hiệu trưởng phụ trách', quantity: 'Theo nhiệm vụ giao', quality: 'Hoàn thành 100% đúng tiến độ, chất lượng', deadline: 'Theo nhiệm vụ', evidence: 'Phiếu giao việc, Xác nhận kết quả', points: 1.5 },
    ],
  },
  {
    id: 'VT11_GIAO_VU',
    code: 'CMNV 01/GD-THPT + GVU',
    title: 'GV kiêm nhiệm công tác Giáo vụ / Hồ sơ chuyên môn & Tuyển sinh (Đặng Quang Bốn)',
    tasks: [
      { axis: 'T1', code: 'GVU1.01', name: 'Giảng dạy môn Tin học (10A3, 10A4, 11A3, 12A3, 12A5 — 10 tiết/tuần); soạn giáo án số & cập nhật vnEdu', quantity: '10 tiết/tuần (35 tuần)', quality: 'Đúng CT GDPT 2018, cập nhật điểm đúng hạn', deadline: '35 tuần thực học', evidence: 'TKB, Giáo án số, Sổ điểm vnEdu', points: 14.0 },
      { axis: 'T1', code: 'GVU1.02', name: 'Thực hiện nhiệm vụ Giáo vụ toàn trường (quy đổi 4t): quản lý sổ đăng bộ, học bạ, hồ sơ học vụ 33 lớp (1.448 HS)', quantity: '33 lớp / 1.448 HS', quality: 'Hồ sơ học vụ chính xác 100%, lưu trữ khoa học', deadline: 'Hằng ngày / Học kỳ', evidence: 'Sổ đăng bộ, Tủ hồ sơ học bạ 33 lớp', points: 8.0 },
      { axis: 'T1', code: 'GVU1.03', name: 'Rà soát hồ sơ tuyển sinh lớp 10 (484 HS), thủ tục chuyển trường, xin học lại, bảo lưu kết quả học tập', quantity: '100% hồ sơ phát sinh', quality: 'Đúng quy chế tuyển sinh & chuyển trường Bộ GD&ĐT', deadline: 'Theo đợt / Thường xuyên', evidence: 'Hồ sơ trúng tuyển 10, Sổ theo dõi chuyển trường', points: 3.0 },
      { axis: 'T2', code: 'GVU2.01', name: 'Xây dựng kế hoạch công tác giáo vụ năm học và lịch rà soát hồ sơ học bạ, sổ điểm định kỳ', quantity: '01 KH giáo vụ năm học', quality: 'Khớp khung thời gian năm học 229/KH-THPTNT', deadline: 'Trước 15/9/2026', evidence: 'Kế hoạch giáo vụ được BGH duyệt', points: 4.0 },
      { axis: 'T2', code: 'GVU2.02', name: 'Đối chiếu dữ liệu điểm số vnEdu, học bạ số toàn Trường (33 lớp) và hồ sơ tốt nghiệp THPT 500 HS Khối 12', quantity: '1.448 HS & 500 HS K12', quality: 'Khớp tuyệt đối giữa học bạ giấy, học bạ số và CSDL', deadline: 'Cuối HK I & Cuối năm', evidence: 'Biên bản đối chiếu học bạ & dữ liệu thi TN', points: 4.0 },
      { axis: 'T2', code: 'GVU2.03', name: 'Chấm bài kiểm tra, cập nhật điểm số cá nhân các lớp Tin học giảng dạy đúng quy chế', quantity: '100% đầu điểm Tin học', quality: 'Chính xác, đúng tiến độ quy định', deadline: 'Theo đợt KTĐK', evidence: 'Sổ điểm điện tử vnEdu', points: 2.0 },
      { axis: 'T3', code: 'GVU3.01', name: 'Phục vụ nghiệp vụ hồ sơ, danh sách phòng thi cho 04 đợt kiểm tra tập trung, tuyển sinh 10 và thi tốt nghiệp THPT', quantity: 'Các kỳ thi tập trung', quality: 'Danh sách phòng thi chính xác, bảo mật', deadline: 'Theo các đợt thi', evidence: 'Hồ sơ danh sách phòng thi, Bảng ghi tên dự thi', points: 6.0 },
      { axis: 'T3', code: 'GVU3.02', name: 'Phụ đạo học sinh chưa đạt môn Tin học & giải quyết kịp thời cấp giấy xác nhận học tập, bản sao học bạ cho HS', quantity: '100% yêu cầu của HS', quality: 'Giải quyết nhanh gọn, đúng thủ tục hành chính', deadline: 'Hằng tuần / Thường xuyên', evidence: 'Sổ cấp giấy xác nhận, Sổ phụ đạo', points: 4.0 },
      { axis: 'T4', code: 'GVU4.01', name: 'Tham gia sinh hoạt tổ chuyên môn Toán - Tin, dự giờ đồng nghiệp và ghi biên bản họp chuyên môn theo phân công', quantity: '100% buổi SHCM', quality: 'Ghi chép đầy đủ, thực hiện đúng quy chế CM', deadline: '2 tuần / lần', evidence: 'Sổ dự giờ, Biên bản sinh hoạt tổ', points: 6.0 },
      { axis: 'T4', code: 'GVU4.02', name: 'Tham gia tập huấn nghiệp vụ quản lý dữ liệu ngành, phần mềm thi tốt nghiệp THPT và BDTX trên TEMIS', quantity: '100% đợt tập huấn', quality: 'Nắm vững quy trình dữ liệu tuyển sinh & thi TN', deadline: 'Theo lịch Sở GD&ĐT', evidence: 'Chứng nhận TEMIS, Tài liệu tập huấn thi', points: 4.0 },
      { axis: 'T5', code: 'GVU5.01', name: 'Số hóa kho hồ sơ học vụ, sổ đăng bộ điện tử và ứng dụng CNTT/AI trong giảng dạy môn Tin học', quantity: '100% hồ sơ số hóa', quality: 'Tra cứu nhanh chóng, chính xác dữ liệu HS', deadline: 'Hằng quý / Năm học', evidence: 'Kho dữ liệu học vụ số, Bài giảng Tin học', points: 5.0 },
      { axis: 'T5', code: 'GVU5.02', name: 'Đề xuất cải tiến quy trình tiếp nhận, đối soát hồ sơ học vụ hoặc viết SKKN giảng dạy Tin học', quantity: '01 Giải pháp / SKKN', quality: 'Giảm sai sót hồ sơ, xếp loại Đạt trở lên', deadline: 'Tháng 4/2027', evidence: 'Báo cáo cải tiến quy trình / SKKN', points: 3.0 },
      { axis: 'T6', code: 'GVU6.01', name: 'Tổng hợp báo cáo thống kê số lượng học sinh, biến động sĩ số, chất lượng giáo dục định kỳ gửi BGH & Sở GD&ĐT', quantity: 'Báo cáo đầu năm/kỳ/năm', quality: 'Số liệu chính xác 100%, nộp đúng hạn', deadline: 'Tháng / Quý / Học kỳ', evidence: 'Biểu thống kê sĩ số & chất lượng giáo dục', points: 4.0 },
      { axis: 'T6', code: 'GVU6.02', name: 'Tham gia coi thi, chấm thi các kỳ thi và thực hiện nhiệm vụ đột xuất do Hiệu trưởng phân công', quantity: '100% lượt điều động', quality: 'Nghiêm túc, đúng quy chế, trách nhiệm cao', deadline: 'Theo đợt thi / Đột xuất', evidence: 'QĐ điều động làm thi, Phiếu giao việc', points: 3.0 },
    ],
  },
  {
    id: 'VT12_THU_VIEN',
    code: 'VCHT07/GD-THPT',
    title: 'Nhân viên Thư viện (Vũ Thị Minh Nguyệt — Tổ Văn phòng)',
    tasks: [
      { axis: 'T1', code: 'TV1.01', name: 'Tổ chức phục vụ bạn đọc (giáo viên và 1.448 học sinh) mượn, trả sách, báo, tạp chí tại phòng đọc và mượn về nhà', quantity: 'Mở cửa 40 giờ/tuần', quality: 'Phục vụ tận tình, chu đáo, cập nhật sổ mượn trả đầy đủ', deadline: 'Hằng ngày', evidence: 'Sổ theo dõi bạn đọc, Sổ mượn trả sách GV & HS', points: 11.0 },
      { axis: 'T1', code: 'TV1.02', name: 'Phân loại, sắp xếp, bảo quản kho sách giáo khoa, sách nghiệp vụ, sách tham khảo và giữ vững Thư viện chuẩn mức độ 1', quantity: '100% vốn tài liệu kho', quality: 'Sắp xếp đúng nghiệp vụ thư viện, không ẩm mốc, mối mọt', deadline: 'Hằng tuần / Tháng', evidence: 'Biên bản kiểm tra Thư viện chuẩn MĐ1, Kho sách', points: 8.0 },
      { axis: 'T1', code: 'TV1.03', name: 'Tham mưu kế hoạch bổ sung SGK, sách tham khảo, tài liệu ôn thi tốt nghiệp THPT & bồi dưỡng HSG kịp thời', quantity: 'Đầu năm học & HK II', quality: 'Đáp ứng đúng nhu cầu dạy học CT GDPT 2018 của 06 Tổ CM', deadline: 'Tháng 8/2026 & HK II', evidence: 'Tờ trình bổ sung xuất bản phẩm, Hóa đơn nhập sách', points: 6.0 },
      { axis: 'T2', code: 'TV2.01', name: 'Xây dựng Kế hoạch hoạt động Thư viện năm học 2026 - 2027 và cập nhật đầy đủ Sổ đăng ký tổng quát, Sổ đăng ký cá biệt', quantity: '01 KH năm & Hệ thống sổ', quality: 'Ghi chép chính xác 100% số lượng, giá trị tài liệu nhập kho', deadline: 'Trước 15/9/2026', evidence: 'KH Thư viện được duyệt, Sổ ĐK tổng quát & cá biệt', points: 5.0 },
      { axis: 'T2', code: 'TV2.02', name: 'Thực hiện biên mục mô tả, dán nhãn phân loại, đóng dấu thư viện và cấp thẻ bạn đọc cho học sinh khối 10, giáo viên mới', quantity: '100% sách mới & thẻ K10', quality: 'Đúng quy chuẩn nghiệp vụ thư viện trường học', deadline: 'Tháng 9–10/2026', evidence: 'Mục lục sách, Danh sách cấp thẻ bạn đọc', points: 5.0 },
      { axis: 'T3', code: 'TV3.01', name: 'Tổ chức Ngày hội đọc sách Việt Nam, trưng bày giới thiệu sách theo chủ điểm và phát triển văn hóa đọc trong 33 lớp', quantity: '≥ 04 đợt trưng bày/năm', quality: 'Thu hút đông đảo học sinh tham gia đọc và viết cảm nhận', deadline: 'Theo các ngày kỷ niệm', evidence: 'Kế hoạch & hình ảnh Ngày hội đọc sách, Bảng tin sách', points: 6.0 },
      { axis: 'T3', code: 'TV3.02', name: 'Phối hợp với các tổ chuyên môn cung cấp tài liệu phục vụ ôn thi tốt nghiệp Khối 12, bồi dưỡng HSG và giáo viên dự thi GVG', quantity: '06 Tổ CM & Khối 12', quality: 'Cung cấp kịp thời, đầy đủ bộ đề & tài liệu tham khảo', deadline: 'Thường xuyên trong năm', evidence: 'Sổ mượn tài liệu chuyên đề của GV và HS đội tuyển', points: 4.0 },
      { axis: 'T4', code: 'TV4.01', name: 'Tham gia đầy đủ sinh hoạt Tổ Văn phòng (≥ 1 lần/tháng) và phối hợp các thành viên trong tổ thực hiện nhiệm vụ chung', quantity: '100% buổi họp Tổ VP', quality: 'Đoàn kết, tích cực hỗ trợ công việc hành chính chung', deadline: 'Hằng tháng', evidence: 'Biên bản họp Tổ Văn phòng', points: 6.0 },
      { axis: 'T4', code: 'TV4.02', name: 'Tự học, tham gia tập huấn bồi dưỡng nghiệp vụ thư viện trường học và văn hóa giao tiếp công sở', quantity: '100% đợt tập huấn', quality: 'Nâng cao kỹ năng nghiệp vụ thư viện hiện đại', deadline: 'Theo kế hoạch năm học', evidence: 'Chứng nhận tập huấn nghiệp vụ thư viện', points: 4.0 },
      { axis: 'T5', code: 'TV5.01', name: 'Vận hành phần mềm quản lý thư viện, cập nhật cơ sở dữ liệu sách số và giới thiệu sách mới trên Website/bảng tin điện tử', quantity: '100% đầu sách lên PM', quality: 'Tra cứu nhanh đầu sách, cập nhật bài giới thiệu sách định kỳ', deadline: 'Hằng quý / Năm học', evidence: 'Dữ liệu phần mềm thư viện, Tin bài giới thiệu sách', points: 5.0 },
      { axis: 'T5', code: 'TV5.02', name: 'Đề xuất sáng kiến/giải pháp cải tiến không gian đọc thân thiện, thu hút học sinh đến thư viện hiệu quả', quantity: '01 Giải pháp / SKKN', quality: 'Tăng rõ rệt lượt bạn đọc và lượt mượn sách hằng quý', deadline: 'Tháng 4/2027', evidence: 'Báo cáo giải pháp / SKKN thư viện', points: 3.0 },
      { axis: 'T6', code: 'TV6.01', name: 'Thực hiện kiểm kê kho sách, tài sản thư viện định kỳ (2 lần/năm) và nộp báo cáo thống kê hoạt động thư viện đúng hạn', quantity: '02 đợt kiểm kê & báo cáo', quality: 'Số liệu kiểm kê khớp đúng 100% giữa sổ sách và thực tế', deadline: '12/2026 & 5/2027', evidence: 'Biên bản kiểm kê kho sách, Báo cáo tổng kết thư viện', points: 4.0 },
      { axis: 'T6', code: 'TV6.02', name: 'Chấp hành kỷ luật lao động 40 giờ/tuần, trực phục vụ các kỳ thi/hội nghị tại trường và nhiệm vụ đột xuất BGH giao', quantity: '40 giờ/tuần & trực thi', quality: 'Đúng giờ giấc, tinh thần trách nhiệm cao', deadline: 'Hằng ngày / Đột xuất', evidence: 'Bảng chấm công Tổ Văn phòng, Phân công trực thi', points: 3.0 },
    ],
  },
  {
    id: 'VT13_THIET_BI',
    code: 'VCHT04/GD-THPT',
    title: 'Nhân viên Thiết bị, thí nghiệm (Bùi Thu Hà — Tổ Văn phòng)',
    tasks: [
      { axis: 'T1', code: 'TBT1.01', name: 'Chuẩn bị, lắp đặt và bàn giao đầy đủ thiết bị, dụng cụ, hóa chất phục vụ 100% tiết thực hành Lý, Hóa, Sinh, Công nghệ', quantity: '100% tiết thực hành TKB', quality: 'Chuẩn bị trước tiết dạy, thiết bị vận hành chính xác', deadline: 'Hằng ngày theo TKB', evidence: 'Sổ mượn trả thiết bị dạy học', points: 11.0 },
      { axis: 'T1', code: 'TBT1.02', name: 'Quản lý, vệ sinh, bảo dưỡng 09 phòng học bộ môn KHTN, phòng chuẩn bị và bảo đảm an toàn phòng thí nghiệm, hóa chất', quantity: '09 phòng học bộ môn', quality: 'An toàn tuyệt đối về điện, hóa chất, cháy nổ', deadline: 'Hằng ngày / Tuần', evidence: 'Sổ nhật ký sử dụng phòng bộ môn', points: 8.0 },
      { axis: 'T1', code: 'TBT1.03', name: 'Sắp xếp, phân loại, bảo quản thiết bị dạy học theo từng môn/khối lớp; kịp thời sửa chữa hỏng hóc nhỏ', quantity: 'Toàn bộ kho TBDH', quality: 'Ngăn nắp, dễ tìm, hạn chế tối đa hư hỏng', deadline: 'Hằng tuần / Tháng', evidence: 'Sổ theo dõi hiện trạng thiết bị', points: 6.0 },
      { axis: 'T2', code: 'TBT2.01', name: 'Xây dựng Kế hoạch công tác thiết bị thí nghiệm năm học và lịch đăng ký sử dụng phòng học bộ môn hằng tuần', quantity: '01 KH năm & Lịch tuần', quality: 'Điều phối khoa học, không chồng chéo giữa các lớp', deadline: 'Trước 15/9/2026 & tuần', evidence: 'KH công tác TBDH, Lịch sử dụng phòng BM', points: 5.0 },
      { axis: 'T2', code: 'TBT2.02', name: 'Ghi chép, cập nhật đầy đủ Sổ tài sản thiết bị, Sổ theo dõi hóa chất và lập danh mục đề xuất mua sắm bổ sung đầu kỳ', quantity: 'Đầy đủ hồ sơ TBDH', quality: 'Số liệu khớp với sổ tài sản kế toán nhà trường', deadline: 'Đầu HK I, HK II', evidence: 'Sổ quản lý TBDH, Tờ trình đề xuất mua sắm', points: 5.0 },
      { axis: 'T3', code: 'TBT3.01', name: 'Hỗ trợ giáo viên và học sinh chuẩn bị thí nghiệm thực hành cho các giờ hội giảng, chuyên đề NCBH và cuộc thi KHKT/STEM', quantity: 'Các đợt hội giảng & STEM', quality: 'Hỗ trợ nhiệt tình, bảo đảm thí nghiệm thành công', deadline: 'Theo đợt chuyên đề', evidence: 'Xác nhận của các Tổ CM Lý, Hóa, Sinh', points: 6.0 },
      { axis: 'T3', code: 'TBT3.02', name: 'Hướng dẫn giáo viên mới và học sinh thực hiện đúng nội quy an toàn phòng thí nghiệm, thu gom xử lý chất thải thí nghiệm', quantity: '100% lớp thực hành', quality: 'Không để xảy ra sự cố mất an toàn thực hành', deadline: 'Thường xuyên trong năm', evidence: 'Nội quy phòng TN, Nhật ký phòng thực hành', points: 4.0 },
      { axis: 'T4', code: 'TBT4.01', name: 'Tham gia đầy đủ sinh hoạt Tổ Văn phòng (≥ 1 lần/tháng) và phối hợp chặt chẽ với các tổ chuyên môn KHTN', quantity: '100% buổi họp Tổ VP', quality: 'Phối hợp nhịp nhàng, tinh thần trách nhiệm cao', deadline: 'Hằng tháng', evidence: 'Biên bản họp Tổ Văn phòng', points: 6.0 },
      { axis: 'T4', code: 'TBT4.02', name: 'Tự học, tham gia tập huấn nghiệp vụ quản lý thiết bị thí nghiệm CT GDPT 2018 và an toàn hóa chất', quantity: '100% đợt tập huấn', quality: 'Nắm vững cách vận hành thiết bị mới hiện đại', deadline: 'Theo kế hoạch năm học', evidence: 'Chứng nhận tập huấn nghiệp vụ TBDH', points: 4.0 },
      { axis: 'T5', code: 'TBT5.01', name: 'Ứng dụng phần mềm quản lý thiết bị dạy học, lập bảng đăng ký mượn thiết bị/phòng bộ môn trực tuyến cho giáo viên', quantity: '100% danh mục trên PM', quality: 'Đăng ký & theo dõi mượn trả thuận tiện, minh bạch', deadline: 'Hằng quý / Năm học', evidence: 'Dữ liệu phần mềm TBDH / Bảng đăng ký online', points: 5.0 },
      { axis: 'T5', code: 'TBT5.02', name: 'Tham gia làm đồ dùng dạy học tự làm, phục chế thiết bị hoặc đề xuất sáng kiến cải tiến bảo quản TBDH', quantity: '01 Sản phẩm / Giải pháp', quality: 'Thiết thực, tiết kiệm chi phí mua sắm cho trường', deadline: 'Tháng 4/2027', evidence: 'Sản phẩm ĐDDH tự làm / Báo cáo giải pháp', points: 3.0 },
      { axis: 'T6', code: 'TBT6.01', name: 'Thực hiện kiểm kê thiết bị dạy học, hóa chất định kỳ (2 lần/năm) và lập biên bản đề xuất thanh lý thiết bị hỏng', quantity: '02 đợt kiểm kê/năm', quality: 'Chính xác 100%, đúng quy trình kiểm kê tài sản', deadline: '12/2026 & 5/2027', evidence: 'Biên bản kiểm kê TBDH, Danh mục thanh lý', points: 4.0 },
      { axis: 'T6', code: 'TBT6.02', name: 'Chấp hành kỷ luật lao động 40 giờ/tuần, trực phục vụ các kỳ thi/hội nghị và nhiệm vụ đột xuất BGH giao', quantity: '40 giờ/tuần & trực thi', quality: 'Đúng giờ giấc, hoàn thành tốt việc phát sinh', deadline: 'Hằng ngày / Đột xuất', evidence: 'Bảng chấm công Tổ Văn phòng, Phân công trực', points: 3.0 },
    ],
  },
  {
    id: 'VT14_Y_TE',
    code: 'VCHT06/GD-THPT',
    title: 'Nhân viên Y tế trường học (Vũ Thị Phượng — Tổ Văn phòng)',
    tasks: [
      { axis: 'T1', code: 'YT1.01', name: 'Thường trực phòng Y tế, khám sơ cấp cứu, chăm sóc sức khỏe ban đầu kịp thời cho 1.448 học sinh và 84 CBGVNV', quantity: 'Trực 40 giờ/tuần', quality: 'Xử lý đúng phác đồ, kịp thời mọi ca ốm đau, chấn thương', deadline: 'Hằng ngày', evidence: 'Sổ theo dõi khám sơ cấp cứu phòng Y tế', points: 11.0 },
      { axis: 'T1', code: 'YT1.02', name: 'Quản lý tủ thuốc thiết yếu, trang thiết bị y tế phòng học đường; kiểm tra vệ sinh môi trường, nước uống, phòng dịch', quantity: 'Tủ thuốc & 33 lớp', quality: 'Đủ cơ số thuốc không hết hạn, không để bùng phát dịch bệnh', deadline: 'Hằng tuần / Tháng', evidence: 'Sổ xuất nhập thuốc, Nhật ký kiểm tra vệ sinh', points: 8.0 },
      { axis: 'T1', code: 'YT1.03', name: 'Tham mưu triển khai công tác Bảo hiểm y tế (BHYT) học sinh đạt tỷ lệ bao phủ 100% (1.448/1.448 HS)', quantity: '1.448 HS (100% BHYT)', quality: 'Thu nộp, lập danh sách cấp thẻ BHYT đúng hạn, không sai sót', deadline: 'Đầu năm học & các đợt', evidence: 'Danh sách HS tham gia BHYT, Đối chiếu BHXH', points: 6.0 },
      { axis: 'T2', code: 'YT2.01', name: 'Xây dựng Kế hoạch công tác Y tế trường học năm học 2026 - 2027 và phương án phòng chống dịch bệnh, tai nạn thương tích', quantity: '01 KH Y tế năm học', quality: 'Bám sát hướng dẫn của Bộ Y tế & Sở GD&ĐT', deadline: 'Trước 15/9/2026', evidence: 'KH Y tế trường học được BGH duyệt', points: 5.0 },
      { axis: 'T2', code: 'YT2.02', name: 'Quản lý sổ theo dõi sức khỏe học sinh toàn trường, hồ sơ khám sức khỏe định kỳ và hồ sơ hỗ trợ HS khuyết tật 11A9', quantity: '1.448 hồ sơ sức khỏe', quality: 'Ghi chép khoa học, đầy đủ chỉ số theo dõi', deadline: 'Học kỳ / Năm học', evidence: 'Sổ theo dõi sức khỏe HS, Hồ sơ y tế', points: 5.0 },
      { axis: 'T3', code: 'YT3.01', name: 'Tổ chức tuyên truyền giáo dục sức khỏe học đường, phòng chống dịch bệnh theo mùa, an toàn thực phẩm, sức khỏe sinh sản vị thành niên', quantity: '≥ 04 buổi/bài tuyên truyền', quality: 'Nội dung thiết thực, dễ hiểu với học sinh THPT', deadline: 'Theo chủ điểm tháng', evidence: 'Bài tuyên truyền phát thanh / ngoại khóa', points: 6.0 },
      { axis: 'T3', code: 'YT3.02', name: 'Phối hợp Trạm Y tế xã, GVCN và cha mẹ học sinh theo dõi, thông báo kịp thời tình hình sức khỏe học sinh có bệnh lý nền', quantity: '100% trường hợp phát sinh', quality: 'Phối hợp tận tâm, bảo đảm an toàn cho học sinh', deadline: 'Thường xuyên trong năm', evidence: 'Sổ phối hợp Trạm Y tế & GVCN', points: 4.0 },
      { axis: 'T4', code: 'YT4.01', name: 'Tham gia đầy đủ sinh hoạt Tổ Văn phòng (≥ 1 lần/tháng) và hỗ trợ các hoạt động chung của nhà trường', quantity: '100% buổi họp Tổ VP', quality: 'Đoàn kết, trách nhiệm trong công việc tập thể', deadline: 'Hằng tháng', evidence: 'Biên bản họp Tổ Văn phòng', points: 6.0 },
      { axis: 'T4', code: 'YT4.02', name: 'Tham gia tập huấn bồi dưỡng chuyên môn y tế học đường, cập nhật kiến thức sơ cấp cứu & y tế dự phòng', quantity: '100% đợt tập huấn', quality: 'Nâng cao năng lực xử lý tình huống y tế khẩn cấp', deadline: 'Theo lịch ngành Y tế/GD', evidence: 'Chứng nhận tập huấn y tế học đường', points: 4.0 },
      { axis: 'T5', code: 'TV5.01', name: 'Số hóa danh sách theo dõi sức khỏe, dữ liệu BHYT học sinh trên phần mềm và đăng bài truyền thông sức khỏe trên Cổng TTĐT', quantity: 'Dữ liệu BHYT & sức khỏe số', quality: 'Tra cứu nhanh thông tin y tế học sinh khi cần', deadline: 'Hằng quý / Năm học', evidence: 'File quản lý BHYT/sức khỏe số, Tin bài y tế', points: 5.0 },
      { axis: 'T5', code: 'TV5.02', name: 'Đề xuất giải pháp cải tiến công tác chăm sóc sức khỏe ban đầu, phòng chống tai nạn thương tích học đường', quantity: '01 Giải pháp / SKKN', quality: 'Áp dụng hiệu quả thực tế tại trường', deadline: 'Tháng 4/2027', evidence: 'Báo cáo giải pháp y tế học đường', points: 3.0 },
      { axis: 'T6', code: 'YT6.01', name: 'Thực hiện chế độ báo cáo định kỳ, đột xuất về y tế trường học, BHYT, phòng dịch gửi BGH, Trung tâm Y tế & Sở GD&ĐT', quantity: 'Báo cáo tháng / kỳ / năm', quality: 'Số liệu chính xác, báo cáo dịch bệnh kịp thời', deadline: 'Tháng / Học kỳ / Đột xuất', evidence: 'Các bản báo cáo y tế học đường đã nộp', points: 4.0 },
      { axis: 'T6', code: 'YT6.02', name: 'Trực y tế phục vụ các kỳ thi tuyển sinh 10, tốt nghiệp THPT, giải thể thao HKPĐ, hội thao GDQPAN và nhiệm vụ đột xuất', quantity: '100% sự kiện & kỳ thi', quality: 'Sẵn sàng trực cấp cứu suốt thời gian diễn ra sự kiện', deadline: 'Theo các đợt thi / Sự kiện', evidence: 'QĐ trực y tế kỳ thi, Bảng chấm công Tổ VP', points: 3.0 },
    ],
  },
  {
    id: 'VT15_VAN_THU',
    code: 'VCHT14/GD-THPT',
    title: 'Nhân viên Văn thư - Thủ quỹ (Nguyễn Thị Mai — Tổ Văn phòng)',
    tasks: [
      { axis: 'T1', code: 'VT1.01', name: 'Tiếp nhận, đăng ký, trình chuyển giao văn bản đến trong ngày và kiểm tra thể thức, phát hành văn bản đi trên iOffice', quantity: '100% văn bản đi/đến', quality: 'Chuẩn Nghị định 30/2020/NĐ-CP, chuyển giao kịp thời', deadline: 'Hằng ngày', evidence: 'Phần mềm iOffice, Sổ đăng ký văn bản đi/đến', points: 11.0 },
      { axis: 'T1', code: 'VT1.02', name: 'Quản lý, sử dụng con dấu nhà trường, con dấu các Hội đồng và thiết bị ký số cơ quan tuyệt đối an toàn, đúng thẩm quyền', quantity: 'Con dấu & Chứng thư số', quality: 'Chỉ đóng dấu khi có chữ ký người có thẩm quyền', deadline: 'Hằng ngày', evidence: 'Sổ theo dõi sử dụng con dấu, Nhật ký ký số', points: 8.0 },
      { axis: 'T1', code: 'VT1.03', name: 'Thực hiện nghiệp vụ Thủ quỹ: thu, chi tiền mặt đúng chứng từ kế toán, đối chiếu tồn quỹ hằng ngày và kiểm kê định kỳ', quantity: '100% phiếu thu/chi', quality: 'Khớp tuyệt đối giữa tiền mặt thực tế và sổ quỹ kế toán', deadline: 'Hằng ngày / Tháng', evidence: 'Sổ quỹ tiền mặt, Biên bản kiểm kê quỹ', points: 6.0 },
      { axis: 'T2', code: 'VT2.01', name: 'Lập Danh mục hồ sơ cơ quan năm học 2026 - 2027; hướng dẫn thu nhận, chỉnh lý, sắp xếp và bảo quản hồ sơ lưu trữ', quantity: '01 Danh mục hồ sơ năm', quality: 'Khoa học, dễ tra cứu, không để ẩm mốc, thất lạc', deadline: 'Đầu năm & cuối năm học', evidence: 'Danh mục hồ sơ cơ quan, Kho lưu trữ văn thư', points: 5.0 },
      { axis: 'T2', code: 'VT2.02', name: 'Quản lý sổ cấp phát bằng tốt nghiệp THPT, giấy chứng nhận tốt nghiệp tạm thời và cấp bản sao văn bằng chứng chỉ', quantity: '100% văn bằng, chứng chỉ', quality: 'Ghi chép chính xác tuyệt đối, đầy đủ chữ ký nhận', deadline: 'Theo đợt / Thường xuyên', evidence: 'Sổ gốc cấp phát văn bằng, chứng chỉ', points: 5.0 },
      { axis: 'T3', code: 'VT3.01', name: 'Chuẩn bị ấn phẩm, giấy tờ, niêm phong, văn phòng phẩm phục vụ các kỳ thi tuyển sinh 10, tốt nghiệp THPT và hội nghị trường', quantity: 'Các kỳ thi & hội nghị', quality: 'Chu đáo, bảo mật tuyệt đối hồ sơ thi cử', deadline: 'Theo các đợt thi', evidence: 'Biên bản bàn giao ấn phẩm, hồ sơ kỳ thi', points: 6.0 },
      { axis: 'T3', code: 'VT3.02', name: 'Tiếp đón khách, hướng dẫn phụ huynh, học sinh và người dân đến liên hệ công tác hành chính tại Văn phòng', quantity: 'Hằng ngày', quality: 'Thái độ niềm nở, lịch sự, hướng dẫn đúng bộ phận', deadline: 'Hằng ngày', evidence: 'Sổ trực văn phòng, Phản hồi của khách/PHHS', points: 4.0 },
      { axis: 'T4', code: 'VT4.01', name: 'Tham gia đầy đủ sinh hoạt Tổ Văn phòng (≥ 1 lần/tháng) và ghi biên bản họp Tổ Văn phòng, họp Hội đồng trường', quantity: '100% buổi họp Tổ & HĐ', quality: 'Ghi biên bản đầy đủ, trung thực, lưu trữ đúng quy định', deadline: 'Hằng tháng / Kỳ', evidence: 'Sổ biên bản họp Tổ Văn phòng & Hội đồng', points: 6.0 },
      { axis: 'T4', code: 'VT4.02', name: 'Tham gia tập huấn bồi dưỡng nghiệp vụ văn thư - lưu trữ điện tử, ký số và nghiệp vụ thủ quỹ', quantity: '100% đợt tập huấn', quality: 'Cập nhật quy định mới về lưu trữ & giao dịch điện tử', deadline: 'Theo kế hoạch năm học', evidence: 'Chứng nhận tập huấn văn thư / thủ quỹ', points: 4.0 },
      { axis: 'T5', code: 'VT5.01', name: 'Số hóa 100% văn bản đi/đến, quyết định, hồ sơ lưu trữ lên hệ thống quản lý văn bản điện tử iOffice và kho số cơ quan', quantity: '100% văn bản số hóa', quality: 'File scan rõ nét, đặt tên chuẩn mã hồ sơ', deadline: 'Hằng ngày', evidence: 'Kho lưu trữ văn bản số trên iOffice', points: 5.0 },
      { axis: 'T5', code: 'VT5.02', name: 'Đề xuất cải tiến quy trình xử lý văn bản, thủ tục hành chính hoặc sổ theo dõi quỹ điện tử', quantity: '01 Giải pháp / SKKN', quality: 'Nâng cao hiệu quả tra cứu và quản trị văn phòng', deadline: 'Tháng 4/2027', evidence: 'Báo cáo giải pháp cải tiến văn thư', points: 3.0 },
      { axis: 'T6', code: 'VT6.01', name: 'Thống kê tình hình xử lý văn bản đi/đến, báo cáo công tác văn thư - lưu trữ và đối chiếu sổ quỹ định kỳ', quantity: 'Báo cáo quý / năm', quality: 'Số liệu chính xác, nộp đúng hạn cho PHT & Tổ trưởng VP', deadline: 'Quý / Học kỳ / Năm', evidence: 'Báo cáo công tác văn thư, Biên bản đối chiếu quỹ', points: 4.0 },
      { axis: 'T6', code: 'VT6.02', name: 'Chấp hành kỷ luật lao động 40 giờ/tuần và thực hiện các nhiệm vụ đột xuất do Hiệu trưởng, PHT & Tổ trưởng VP giao', quantity: '40 giờ/tuần & việc đột xuất', quality: 'Bảo mật thông tin cơ quan, hoàn thành tốt việc giao', deadline: 'Hằng ngày / Đột xuất', evidence: 'Bảng chấm công Tổ Văn phòng, Phiếu giao việc', points: 3.0 },
    ],
  },
  {
    id: 'VT16_HDLD',
    code: 'HĐLĐ (NĐ 235/2026)',
    title: 'Người lao động hợp đồng — Bảo vệ, Phục vụ (Trần Văn Năm, Lê Anh Vũ, Đặng Tất Thắng)',
    tasks: [
      { axis: 'T1', code: 'HD1.01', name: 'Thực hiện nhiệm vụ trọng tâm theo hợp đồng: Trực bảo vệ 24/24h (Bảo vệ) hoặc Phục vụ hội họp, khánh tiết, điện nước (Phục vụ)', quantity: '100% ca trực / công việc', quality: 'Không bỏ vị trí trực, bảo đảm an toàn & phục vụ chu đáo', deadline: 'Hằng ngày theo ca trực', evidence: 'Sổ trực bảo vệ 24/24h / Nhật ký phục vụ', points: 15.0 },
      { axis: 'T1', code: 'HD1.02', name: 'Kiểm tra đóng/mở cổng trường đúng giờ, kiểm soát khách ra vào và tuần tra bảo vệ tài sản toàn bộ 33 phòng học, phòng chức năng', quantity: 'Hằng ngày / Đêm', quality: 'Không để xảy ra mất cắp tài sản, xâm nhập trái phép', deadline: 'Hằng ngày / Đêm', evidence: 'Sổ giao nhận ca trực bảo vệ', points: 10.0 },
      { axis: 'T2', code: 'HD2.01', name: 'Ghi chép đầy đủ Sổ trực bảo vệ, Sổ theo dõi khách đến liên hệ công tác và bàn giao ca trực rõ ràng', quantity: '100% ca trực', quality: 'Ghi chép trung thực, bàn giao chặt chẽ giữa các ca', deadline: 'Hằng ngày', evidence: 'Sổ trực bảo vệ & Sổ đăng ký khách', points: 10.0 },
      { axis: 'T3', code: 'HD3.01', name: 'Phối hợp Đoàn Thanh niên, đội xung kích duy trì trật tự khu vực cổng trường đầu giờ và tan học (Cổng trường ATGT)', quantity: 'Các buổi học chính khóa', quality: 'Giải tỏa ùn tắc cổng trường, nhắc nhở HS xếp xe đúng nơi', deadline: 'Hằng ngày', evidence: 'Nhật ký Cổng trường ATGT', points: 6.0 },
      { axis: 'T3', code: 'HD3.02', name: 'Phục vụ hậu cần, âm thanh, nước uống, vệ sinh cảnh quan cho các buổi lễ, hội nghị, đại hội và các kỳ thi tại trường', quantity: '100% sự kiện & kỳ thi', quality: 'Chuẩn bị kịp thời, sạch sẽ, gọn gàng, lịch sự', deadline: 'Theo sự kiện / Kỳ thi', evidence: 'Phân công phục vụ sự kiện / kỳ thi', points: 4.0 },
      { axis: 'T4', code: 'HD4.01', name: 'Kiểm tra hệ thống PCCC, bình chữa cháy, khóa điện nước các dãy nhà sau giờ học; chăm sóc cây xanh, cảnh quan khuôn viên', quantity: 'Hằng ngày / Tuần', quality: 'Phòng ngừa cháy nổ, tiết kiệm điện nước, khuôn viên sạch đẹp', deadline: 'Hằng ngày / Tuần', evidence: 'Nhật ký kiểm tra PCCC & điện nước', points: 10.0 },
      { axis: 'T5', code: 'HD5.01', name: 'Chủ động phát hiện, đề xuất sửa chữa kịp thời các hư hỏng cơ sở vật chất, khóa cửa, bóng đèn, vòi nước, hàng rào', quantity: 'Thường xuyên', quality: 'Báo cáo ngay cho Tổ trưởng VP khi phát hiện hư hỏng', deadline: 'Thường xuyên', evidence: 'Sổ ghi nhận báo hỏng CSVC', points: 8.0 },
      { axis: 'T6', code: 'HD6.01', name: 'Tham gia đầy đủ sinh hoạt Tổ Văn phòng, chấp hành nghiêm nội quy cơ quan, thái độ giao tiếp văn minh và nhiệm vụ đột xuất', quantity: '100% họp Tổ VP & trực lễ', quality: 'Đoàn kết, lễ phép với CBGVNV, học sinh và phụ huynh', deadline: 'Hằng tháng / Đột xuất', evidence: 'Bảng chấm công Tổ Văn phòng, Biên bản họp', points: 7.0 },
    ],
  },
];

// ============================================================================
// 5. DANH SÁCH 84 CBGVNV TRƯỜNG THPT NAM TRỰC (CHUẨN QĐ 158 & PHỤ LỤC VII)
//    Sắp xếp mỗi tổ: Tổ trưởng -> Tổ phó -> Thứ tự ABC của Tên
// ============================================================================
const INITIAL_STAFF_LIST = [
  // 1. TỔ TOÁN - TIN (13 người — TTCM: Đỗ Hải Thu, TPCM: Bùi Thị Thủy, Hoàng Quốc Việt)
  { id: 1, name: 'Đỗ Hải Thu', dept: 'TOAN_TIN', role: 'Tổ trưởng CM Toán - Tin', code: 'VCQL 03/GD-THPT', group: 1, isHead: true, isParty: true, homeroom: '', teachingLoad: 'Toán 11A8, 12A3, 12A4 (12t) + TTCM (3t) = 15t', specialTask: 'Tổ trưởng chuyên môn Toán - Tin, chỉ đạo ôn thi TN Toán 12', catalogId: 'VT03_TTCM' },
  { id: 2, name: 'Bùi Thị Thủy', dept: 'TOAN_TIN', role: 'Phó Tổ trưởng CM Toán - Tin', code: 'VCQL 04/GD-THPT', group: 1, isViceHead: true, isParty: true, homeroom: '10A1', teachingLoad: 'Toán 10A1, 10A4, 11A2 (12t) + GVCN 10A1 (4t) + TPCM (1t) = 17t', specialTask: 'Phó Tổ trưởng chuyên môn nhóm Toán, GVCN lớp 10A1', catalogId: 'VT05_TPCM' },
  { id: 3, name: 'Hoàng Quốc Việt', dept: 'TOAN_TIN', role: 'Phó Tổ trưởng CM Toán - Tin', code: 'VCQL 04/GD-THPT', group: 1, isViceHead: true, isParty: true, homeroom: '', teachingLoad: 'Tin 10A1, 11A1, 12A1, 12A2 (8t) + HSG Tin (2t) + CNTT (3t) + TPCM (1t) = 14t', specialTask: 'Phó Tổ trưởng CM nhóm Tin học, bồi dưỡng HSG Tin, duy nhất kiêm nhiệm CNTT & CĐS toàn Trường', catalogId: 'VT09_CNTT' },
  { id: 4, name: 'Đặng Quang Bốn', dept: 'TOAN_TIN', role: 'Giáo viên Tin học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', teachingLoad: 'Tin 10A3, 10A4, 11A3, 12A3, 12A5 (10t) + Giáo vụ (4t) = 14t', specialTask: 'Giảng dạy Tin học & kiêm nhiệm công tác Giáo vụ toàn trường', catalogId: 'VT11_GIAO_VU' },
  { id: 5, name: 'Vũ Đức Đoàn', dept: 'TOAN_TIN', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '12A4', teachingLoad: 'Toán 10A2, 11A4, 12A4 (12t) + GVCN 12A4 (4t) + HSG Toán (2t) = 18t', specialTask: 'GVCN lớp 12A4, bồi dưỡng đội tuyển HSG Toán 12', catalogId: 'VT06_GV' },
  { id: 6, name: 'Đoàn Thị Hậu', dept: 'TOAN_TIN', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', teachingLoad: 'Toán 10A5, 10A8, 11A9, 12A9 (16t) + Ôn thi TN 12 (2t) = 18t', specialTask: 'Giảng dạy Toán & ôn thi tốt nghiệp THPT lớp 12A9', catalogId: 'VT06_GV' },
  { id: 7, name: 'Tô Thị Huệ', dept: 'TOAN_TIN', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '11A3', teachingLoad: 'Toán 10A7, 11A3, 11A10, 12A7 (16t) + GVCN 11A3 (4t) = 20t', specialTask: 'GVCN lớp 11A3, ôn thi tốt nghiệp THPT lớp 12A7', catalogId: 'VT06_GV' },
  { id: 8, name: 'Nguyễn Thị Ngọc', dept: 'TOAN_TIN', role: 'Giáo viên Tin học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', teachingLoad: 'Tin 10A5, 10A11, 11A11, 12A10 (8t) + Con nhỏ (3t) + CLB (1t) + HSCM (0.5t) + HĐTN (3t) = 15.5t', specialTask: 'Giảng dạy Tin học, HĐTN-HN, phụ trách CLB & hồ sơ chuyên môn', catalogId: 'VT06_GV' },
  { id: 9, name: 'Trần Thị Minh Ngọc', dept: 'TOAN_TIN', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', teachingLoad: 'Toán 10A9, 11A5, 11A11, 12A2 (16t) + Phụ đạo & Ôn thi 12 (2t) = 18t', specialTask: 'Giảng dạy Toán, phụ đạo học sinh chưa đạt & ôn thi 12A2', catalogId: 'VT06_GV' },
  { id: 10, name: 'Cao Thị Thắm', dept: 'TOAN_TIN', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', teachingLoad: 'Toán 11A1, 11A6, 12A6, 12A11 (15t) + Rà soát HSCM (0.5t) = 15.5t', specialTask: 'Giảng dạy Toán, ôn thi TN 12 & rà soát hồ sơ chuyên môn', catalogId: 'VT06_GV' },
  { id: 11, name: 'Nguyễn Thị Thanh', dept: 'TOAN_TIN', role: 'Giáo viên Tin học', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', teachingLoad: 'Tin 10A2, 10A6, 11A4, 12A7, 12A11 (10t) + HĐTN 2 lớp (6t) + GDĐP 6 lớp (1t) = 17t', specialTask: 'Giảng dạy Tin học, HĐTN-HN và Giáo dục địa phương', catalogId: 'VT06_GV' },
  { id: 12, name: 'Trần Thanh Tùng', dept: 'TOAN_TIN', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', teachingLoad: 'Toán 10A3, 10A6, 12A1, 12A5 (16t) + HSG Toán (2t) = 18t', specialTask: 'Bồi dưỡng đội tuyển HSG Toán & ôn thi tốt nghiệp THPT 12A1, 12A5', catalogId: 'VT06_GV' },
  { id: 13, name: 'Đàm Thuý Vinh', dept: 'TOAN_TIN', role: 'Giáo viên Tin học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '10A10', teachingLoad: 'Tin 10A10, 11A2, 12A4, 12A6 (8t) + GVCN 10A10 (4t) + HĐTN (3t) + GDĐP (1t) = 16t', specialTask: 'GVCN lớp 10A10, giảng dạy Tin học, HĐTN-HN, GDĐP & hướng dẫn STEM', catalogId: 'VT06_GV' },

  // 2. TỔ NGỮ VĂN (12 người — TTCM: Trần Thị Thìn)
  { id: 20, name: 'Trần Thị Thìn', dept: 'NGU_VAN', role: 'Tổ trưởng CM Ngữ văn', code: 'VCQL 03/GD-THPT', group: 1, isHead: true, isParty: true, homeroom: '12A6', teachingLoad: 'Ngữ văn 11A4, 12A6 (9t) + GVCN 12A6 (4t) + TTCM (3t) + KHKT (2t) + GDĐP (0.2t) = 18.2t', specialTask: 'Tổ trưởng CM Ngữ văn, GVCN 12A6, hướng dẫn dự án KHKT cấp Tỉnh', catalogId: 'VT03_TTCM' },
  { id: 21, name: 'Mai Thu Đông', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', teachingLoad: 'Ngữ văn 10A4, 10A5, 11A8 (9t) + HĐTN 10A4, 10A5 (6t) = 15t', specialTask: 'Giảng dạy Ngữ văn & HĐTN-HN khối 10', catalogId: 'VT06_GV' },
  { id: 22, name: 'Vũ Thị Hiền', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '10A11', teachingLoad: 'Ngữ văn 10A11, 11A6, 12A11 (10t) + GVCN 10A11 (4t) + TVTL (2t) + GDĐP (0.5t) = 16.5t', specialTask: 'GVCN lớp 10A11, kiêm nhiệm công tác Tư vấn học sinh & GDĐP', catalogId: 'VT10_TU_VAN_HS' },
  { id: 23, name: 'Nguyễn Thị Hoa', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A10', teachingLoad: 'Ngữ văn 10A2, 11A10, 12A4 (9t) + GVCN 11A10 (4t) + HĐTN 10A2 (3t) + HSCM (0.5t) = 16.5t', specialTask: 'GVCN lớp 11A10, giảng dạy HĐTN-HN & phụ trách hồ sơ chuyên môn', catalogId: 'VT06_GV' },
  { id: 24, name: 'Vũ Thị Hoài', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '10A9', teachingLoad: 'Ngữ văn 10A9, 11A5, 12A2 (10t) + GVCN 10A9 (4t) + GDĐP 6 lớp (1.5t) = 15.5t', specialTask: 'GVCN lớp 10A9, giảng dạy Ngữ văn & Giáo dục địa phương', catalogId: 'VT06_GV' },
  { id: 25, name: 'Lê Kiêm Huyền', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '11A11', teachingLoad: 'Ngữ văn 10A8, 11A11, 12A9 (10t) + GVCN 11A11 (4t) + HSTS (1t) + GDĐP (0.8t) = 15.8t', specialTask: 'GVCN lớp 11A11, hồ sơ tuyển sinh & Giáo dục địa phương', catalogId: 'VT06_GV' },
  { id: 26, name: 'Trần Thị Khánh Linh', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', teachingLoad: 'Ngữ văn 10A6, 11A1, 12A3 (12t) + HSG Ngữ văn (2t) + Ôn thi 12 (2t) = 16t', specialTask: 'Bồi dưỡng đội tuyển HSG Ngữ văn & ôn thi tốt nghiệp THPT 12A3', catalogId: 'VT06_GV' },
  { id: 103, name: 'Nguyễn Thị Nhàn', dept: 'NGU_VAN', role: 'Phó Hiệu trưởng Trường THPT', code: 'VCQL 02/GD-THPT', group: 1, isVicePrincipal: true, isParty: true, homeroom: '', teachingLoad: 'HĐTN-HN Khối 11 (3t) + Tư vấn tâm lý (2t) + Quản lý (13t) = 18t', specialTask: 'Phó Hiệu trưởng phụ trách CSVC, Học sinh, HĐGD, Văn thư - Lưu trữ & 03 Tổ (Văn, Anh, VP)', catalogId: 'VT02_PHT_CS' },
  { id: 27, name: 'Trần Thị Xuân Nhiệm', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '12A7', teachingLoad: 'Ngữ văn 10A7, 11A9, 12A7 (9t) + GVCN 12A7 (4t) + CLB (1t) + GDĐP 7 lớp (1.8t) = 15.8t', specialTask: 'GVCN lớp 12A7, phụ trách CLB Văn học & Giáo dục địa phương', catalogId: 'VT06_GV' },
  { id: 28, name: 'Lương Thị Phương', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', teachingLoad: 'Ngữ văn 10A1, 10A3, 12A1 (9t) + HĐTN 10A1, 10A3 (6t) + HSTS (1t) + HSCM (0.5t) = 16.5t', specialTask: 'Giảng dạy Ngữ văn, HĐTN-HN & hồ sơ tuyển sinh, chuyên môn', catalogId: 'VT06_GV' },
  { id: 29, name: 'Lê Thị Ánh Tuyết', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', teachingLoad: 'Ngữ văn 11A2, 11A7, 12A5, 12A8 (15t) + HSG Ngữ văn (2t) = 17t', specialTask: 'Bồi dưỡng đội tuyển HSG Ngữ văn & ôn thi tốt nghiệp THPT', catalogId: 'VT06_GV' },
  { id: 30, name: 'Nguyễn Thị Vân', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '12A11', teachingLoad: 'Ngữ văn 10A10, 11A3, 12A10, 12A11 (12t) + GVCN 12A11 (4t) = 16t', specialTask: 'GVCN lớp 12A11, giảng dạy & ôn thi tốt nghiệp THPT Ngữ văn', catalogId: 'VT06_GV' },

  // 3. TỔ TIẾNG ANH (08 người — TTCM: Trần Thị Hạnh)
  { id: 35, name: 'Trần Thị Hạnh', dept: 'TIENG_ANH', role: 'Tổ trưởng CM Tiếng Anh', code: 'VCQL 03/GD-THPT', group: 1, isHead: true, isParty: true, homeroom: '', teachingLoad: 'Tiếng Anh 11A1, 12A1, 12A2 (9t) + TTCM (3t) + Bồi dưỡng IELTS (2t) = 14t', specialTask: 'Tổ trưởng CM Tiếng Anh, phụ trách bồi dưỡng đội tuyển IELTS cấp Tỉnh', catalogId: 'VT03_TTCM' },
  { id: 36, name: 'Nguyễn Ngọc Hà', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', teachingLoad: 'Tiếng Anh 10A3, 10A4, 11A4, 12A4 (12t) + Bồi dưỡng IELTS (2t) = 14t', specialTask: 'Trực tiếp bồi dưỡng đội tuyển IELTS cấp Tỉnh & ôn thi 12A4', catalogId: 'VT06_GV' },
  { id: 37, name: 'Trần Thị Hải Ly', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', teachingLoad: 'Tiếng Anh 10A5, 10A6, 11A5, 12A5 (12t) + HSCM & Tuyển sinh (1t) = 13t', specialTask: 'Giảng dạy Tiếng Anh & phụ trách hồ sơ chuyên môn, tuyển sinh', catalogId: 'VT06_GV' },
  { id: 38, name: 'Trần Thanh Mai', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', teachingLoad: 'Tiếng Anh 10A1, 10A2, 11A2, 12A3 (12t) + Bồi dưỡng IELTS (2t) = 14t', specialTask: 'Trực tiếp bồi dưỡng đội tuyển IELTS cấp Tỉnh & ôn thi 12A3', catalogId: 'VT06_GV' },
  { id: 39, name: 'Trần Thị Nhung', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A6', teachingLoad: 'Tiếng Anh 10A7, 11A6, 12A6 (9t) + GVCN 11A6 (4t) = 13t', specialTask: 'GVCN lớp 11A6, giảng dạy & ôn thi tốt nghiệp THPT 12A6', catalogId: 'VT06_GV' },
  { id: 40, name: 'Nguyễn Thị Mai Thu', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', teachingLoad: 'Tiếng Anh 10A8, 11A7, 11A8, 12A7, 12A9 (15t) + Ôn thi TN 12 (2t) = 17t', specialTask: 'Giảng dạy Tiếng Anh & ôn thi tốt nghiệp THPT lớp 12A7, 12A9', catalogId: 'VT06_GV' },
  { id: 41, name: 'Nguyễn Thị Thư', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', teachingLoad: 'Tiếng Anh 10A9, 10A10, 11A9, 11A10, 12A10 (15t) + Phụ đạo (2t) = 17t', specialTask: 'Giảng dạy Tiếng Anh & phụ đạo học sinh chưa đạt chuẩn', catalogId: 'VT06_GV' },
  { id: 42, name: 'Vũ Thị Thúy', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '12A8', teachingLoad: 'Tiếng Anh 10A11, 11A11, 12A8, 12A11 (12t) + GVCN 12A8 (4t) = 16t', specialTask: 'GVCN lớp 12A8, ôn thi tốt nghiệp THPT 12A8, 12A11', catalogId: 'VT06_GV' },

  // 4. TỔ VẬT LÝ - CN (13 người gồm Hiệu trưởng Đào Văn Duẩn — TTCM: Đoàn Văn Doanh)
  { id: 45, name: 'Đoàn Văn Doanh', dept: 'VAT_LY_CN', role: 'Tổ trưởng CM Vật lý - CN', code: 'VCQL 03/GD-THPT', group: 1, isHead: true, isParty: true, homeroom: '10A6', teachingLoad: 'Vật lý 10A6, 12A3, 12A4 (9t) + GVCN 10A6 (4t) + TTCM (3t) = 16t', specialTask: 'Tổ trưởng CM Vật lý - CN, GVCN lớp 10A6, ôn thi TN 12A3, 12A4', catalogId: 'VT03_TTCM' },
  { id: 46, name: 'Nguyễn Thị Bích', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A4', teachingLoad: 'Vật lý 10A4, 11A4, 12A6 (9t) + GVCN 11A4 (4t) + HSCM & TS (1.5t) + CLB (1t) = 15.5t', specialTask: 'GVCN lớp 11A4, hồ sơ chuyên môn, tuyển sinh & phụ trách CLB', catalogId: 'VT06_GV' },
  { id: 101, name: 'Đào Văn Duẩn', dept: 'VAT_LY_CN', role: 'Hiệu trưởng Trường THPT', code: 'VCQL 01/GD-THPT', group: 0, isPrincipal: true, isParty: true, homeroom: '', teachingLoad: 'HĐTN-HN 01 lớp Khối 11 (3t/tuần) + Quản trị (15t/tuần) = 18t', specialTask: 'Hiệu trưởng Trường THPT Nam Trực, lãnh đạo toàn diện 33 lớp (1.448 HS), trực tiếp phụ trách Tổ Vật lý - CN', catalogId: 'VT01_HT' },
  { id: 47, name: 'Vũ Hữu Ích', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '12A5', teachingLoad: 'Vật lý 10A7, 11A5, 12A5 (9t) + GVCN 12A5 (4t) + HSCM & TS (1.5t) + HĐTN (3t) = 17.5t', specialTask: 'GVCN lớp 12A5, giảng dạy HĐTN-HN & hồ sơ chuyên môn, tuyển sinh', catalogId: 'VT06_GV' },
  { id: 48, name: 'Đoàn Thị Mơ', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', teachingLoad: 'Vật lý 10A1, 10A8, 11A6, 11A7, 12A7 (15t) + Ôn thi 12 (2t) = 17t', specialTask: 'Giảng dạy Vật lý & ôn thi tốt nghiệp THPT 12A7', catalogId: 'VT06_GV' },
  { id: 49, name: 'Trần Thị Ngân', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A9', teachingLoad: 'Vật lý 10A9, 11A9, 12A8 (9t) + GVCN 11A9 (4t) + Hòa nhập HS 11A9 (1t) = 14t', specialTask: 'GVCN lớp 11A9, trực tiếp hỗ trợ giáo dục hòa nhập học sinh khuyết tật lớp 11A9', catalogId: 'VT06_GV' },
  { id: 50, name: 'Vũ Thị Minh Ngọc', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '10A5', teachingLoad: 'Vật lý 10A5, 11A8, 11A10 (9t) + GVCN 10A5 (4t) + Phụ đạo (2t) = 15t', specialTask: 'GVCN lớp 10A5, giảng dạy Vật lý & phụ đạo học sinh chưa đạt', catalogId: 'VT06_GV' },
  { id: 51, name: 'Đoàn Văn Ngư', dept: 'VAT_LY_CN', role: 'GV Công nghệ (KTCN) kiêm Bí thư Đoàn', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', teachingLoad: 'Công nghệ KTCN các lớp + Bí thư Đoàn TNCS Hồ Chí Minh Trường THPT Nam Trực', specialTask: 'Bí thư Đoàn trường, điều hành phong trào thanh niên, thi đua 33 lớp & 09 CLB', catalogId: 'VT07_BI_THU_DOAN' },
  { id: 52, name: 'Đoàn Thị Phương', dept: 'VAT_LY_CN', role: 'GV Công nghệ (KTCN)', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', teachingLoad: 'Công nghệ KTCN Khối 10, 11, 12 (15t) + Hướng dẫn STEM/KHKT (2t) = 17t', specialTask: 'Giảng dạy Công nghệ KTCN & hướng dẫn dự án STEM/KHKT học sinh', catalogId: 'VT06_GV' },
  { id: 53, name: 'Nguyễn Thị Phượng', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '12A9', teachingLoad: 'Vật lý 10A10, 11A11, 12A9 (9t) + GVCN 12A9 (4t) + Ôn thi 12 (2t) = 15t', specialTask: 'GVCN lớp 12A9, giảng dạy & ôn thi tốt nghiệp THPT Vật lý', catalogId: 'VT06_GV' },
  { id: 54, name: 'Nguyễn Lệ Thủy', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A1', teachingLoad: 'Vật lý 10A2, 11A1, 12A10 (9t) + GVCN 11A1 (4t) = 13t', specialTask: 'GVCN lớp 11A1, giảng dạy Vật lý khối 10, 11, 12', catalogId: 'VT06_GV' },
  { id: 55, name: 'Trần Văn Toan', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '12A1', teachingLoad: 'Vật lý 10A3, 11A2, 12A1 (9t) + GVCN 12A1 (4t) + HSG Vật lý (2t) = 15t', specialTask: 'GVCN lớp 12A1, bồi dưỡng đội tuyển HSG Vật lý 12', catalogId: 'VT06_GV' },
  { id: 56, name: 'Trần Thị Xuyến', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '12A2', teachingLoad: 'Vật lý 10A11, 11A3, 12A2, 12A11 (12t) + GVCN 12A2 (4t) = 16t', specialTask: 'GVCN lớp 12A2, ôn thi tốt nghiệp THPT lớp 12A2, 12A11', catalogId: 'VT06_GV' },

  // 5. TỔ HÓA - SINH (13 người — TTCM: Trần Thị Dừa, TPCM: Trần Văn Chiêm)
  { id: 60, name: 'Trần Thị Dừa', dept: 'HOA_SINH', role: 'Tổ trưởng CM Hóa - Sinh', code: 'VCQL 03/GD-THPT', group: 1, isHead: true, isParty: true, homeroom: '', teachingLoad: 'Hóa học 10A1, 11A1, 12A1, 12A4 (12t) + TTCM (3t) = 15t', specialTask: 'Tổ trưởng CM Hóa - Sinh, chỉ đạo ôn thi TN Hóa & Sinh 12', catalogId: 'VT03_TTCM' },
  { id: 61, name: 'Trần Văn Chiêm', dept: 'HOA_SINH', role: 'Phó Tổ trưởng CM Hóa - Sinh', code: 'VCQL 04/GD-THPT', group: 1, isViceHead: true, isParty: true, homeroom: '', teachingLoad: 'Sinh học 10A1, 11A1, 12A1, 12A2 (12t) + TPCM (1t) + HSG Sinh (2t) = 15t', specialTask: 'Phó Tổ trưởng CM nhóm Sinh học, bồi dưỡng đội tuyển HSG Sinh 12', catalogId: 'VT05_TPCM' },
  { id: 62, name: 'Vũ Ngọc Ánh', dept: 'HOA_SINH', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', teachingLoad: 'Hóa học 10A5, 10A6, 11A4, 11A6, 12A6 (15t) + Phụ đạo (2t) = 17t', specialTask: 'Giảng dạy Hóa học & phụ đạo học sinh chưa đạt chuẩn', catalogId: 'VT06_GV' },
  { id: 63, name: 'Hoàng Văn Đoàn', dept: 'HOA_SINH', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', teachingLoad: 'Hóa học 10A7, 10A8, 11A7, 12A7, 12A8 (15t) + Ôn thi 12 (2t) = 17t', specialTask: 'Giảng dạy Hóa học & ôn thi tốt nghiệp THPT 12A7, 12A8', catalogId: 'VT06_GV' },
  { id: 64, name: 'Trần Thị Dung', dept: 'HOA_SINH', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '12A3', teachingLoad: 'Hóa học 10A3, 11A3, 12A3 (9t) + GVCN 12A3 (4t) + Ôn thi 12 (2t) = 15t', specialTask: 'GVCN lớp 12A3, giảng dạy & ôn thi tốt nghiệp THPT Hóa học', catalogId: 'VT06_GV' },
  { id: 65, name: 'Triệu Thị Hảo', dept: 'HOA_SINH', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A8', teachingLoad: 'Hóa học 10A9, 11A8, 12A9 (9t) + GVCN 11A8 (4t) = 13t', specialTask: 'GVCN lớp 11A8, giảng dạy Hóa học khối 10, 11, 12', catalogId: 'VT06_GV' },
  { id: 66, name: 'Đặng Thị Huệ', dept: 'HOA_SINH', role: 'Giáo viên Sinh học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '10A4', teachingLoad: 'Sinh học 10A4, 11A4, 12A4 (9t) + GVCN 10A4 (4t) + HSCM (0.5t) = 13.5t', specialTask: 'GVCN lớp 10A4, giảng dạy Sinh học & phụ trách hồ sơ chuyên môn', catalogId: 'VT06_GV' },
  { id: 102, name: 'Nguyễn Văn Nam', dept: 'HOA_SINH', role: 'Phó Hiệu trưởng Trường THPT', code: 'VCQL 02/GD-THPT', group: 1, isVicePrincipal: true, isParty: true, homeroom: '', teachingLoad: 'Hóa học lớp 12A2 (3t/tuần) + Quản lý (13t/tuần) = 16t', specialTask: 'Phó Hiệu trưởng phụ trách Chuyên môn, Khảo thí, HSG, Ôn thi TN 500 HS K12, GDĐP, Hòa nhập 11A9, Thể thao & 03 Tổ', catalogId: 'VT02_PHT_CM' },
  { id: 67, name: 'Trương Thị Nga', dept: 'HOA_SINH', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A5', teachingLoad: 'Hóa học 10A10, 11A5, 12A5 (9t) + GVCN 11A5 (4t) + Khởi nghiệp & STEM (2t) = 15t', specialTask: 'GVCN lớp 11A5, hướng dẫn dự án Khởi nghiệp & STEM học sinh', catalogId: 'VT06_GV' },
  { id: 68, name: 'Trần Văn Ngọc', dept: 'HOA_SINH', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', teachingLoad: 'Hóa học 10A2, 10A11, 11A9, 11A10, 12A10 (15t) + HSG Hóa (2t) = 17t', specialTask: 'Bồi dưỡng đội tuyển HSG Hóa học 12 & ôn thi tốt nghiệp THPT', catalogId: 'VT06_GV' },
  { id: 69, name: 'Vũ Thị Nhàn', dept: 'HOA_SINH', role: 'Giáo viên Sinh học', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', teachingLoad: 'Sinh học 10A5, 11A5 (6t) + HĐTN (6t) + GDĐP 10 lớp (1.5t) + HSCM (0.5t) = 14t', specialTask: 'Giảng dạy Sinh học, HĐTN-HN, Giáo dục địa phương & hồ sơ chuyên môn', catalogId: 'VT06_GV' },
  { id: 70, name: 'Nguyễn Như Quỳnh', dept: 'HOA_SINH', role: 'Giáo viên Sinh học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '10A2', teachingLoad: 'Sinh học 10A2, 11A3, 12A3 (9t) + GVCN 10A2 (4t) + TVTL (2t) + HSTS (1t) = 16t', specialTask: 'GVCN lớp 10A2, kiêm nhiệm công tác Tư vấn học sinh & hồ sơ tuyển sinh', catalogId: 'VT10_TU_VAN_HS' },
  { id: 71, name: 'Trần Thị Tho', dept: 'HOA_SINH', role: 'Giáo viên Sinh học', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A2', teachingLoad: 'Sinh học 10A3, 11A2, 12A5 (9t) + GVCN 11A2 (4t) + HSG Sinh (2t) = 15t', specialTask: 'GVCN lớp 11A2, bồi dưỡng đội tuyển HSG Sinh học 12', catalogId: 'VT06_GV' },

  // 6. TỔ SỬ - ĐỊA - GDKT&PL - TD - QPAN (17 người — TTCM: Nguyễn Thị Thu Hương, TPCM: Trần Công Đắc, Trần Quang Phụng)
  { id: 75, name: 'Nguyễn Thị Thu Hương', dept: 'TO_HOP', role: 'Tổ trưởng CM Sử - Địa - KTPL - TD - QPAN', code: 'VCQL 03/GD-THPT', group: 1, isHead: true, isParty: true, homeroom: '', teachingLoad: 'Lịch sử 11A1, 12A1, 12A2 (9t) + TTCM (3t) + HSG Lịch sử (2t) = 14t', specialTask: 'Tổ trưởng CM Tổ hợp, bồi dưỡng đội tuyển HSG Lịch sử 12', catalogId: 'VT03_TTCM' },
  { id: 76, name: 'Trần Công Đắc', dept: 'TO_HOP', role: 'Phó Tổ trưởng CM (nhóm GDTC - QPAN)', code: 'VCQL 04/GD-THPT', group: 1, isViceHead: true, isParty: true, homeroom: '', teachingLoad: 'GDTC - GDQPAN các lớp (14t) + TPCM (1t) + Đội tuyển Thể thao & HKPĐ (2t) = 17t', specialTask: 'Phó Tổ trưởng CM nhóm GDTC - GDQPAN, huấn luyện đội tuyển Thể thao & HKPĐ', catalogId: 'VT05_TPCM' },
  { id: 77, name: 'Trần Quang Phụng', dept: 'TO_HOP', role: 'Phó Tổ trưởng CM (nhóm Sử - Địa - KTPL)', code: 'VCQL 04/GD-THPT', group: 1, isViceHead: true, isParty: true, homeroom: '12A10', teachingLoad: 'Địa lý 11A2, 12A10, 12A11 (9t) + GVCN 12A10 (4t) + TPCM (1t) + HSG Địa lý (2t) = 16t', specialTask: 'Phó Tổ trưởng CM nhóm Sử - Địa - KTPL, GVCN 12A10, bồi dưỡng HSG Địa lý', catalogId: 'VT05_TPCM' },
  { id: 78, name: 'Vũ Thị Hồng Gấm', dept: 'TO_HOP', role: 'Giáo viên GDKT&PL', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', teachingLoad: 'GDKT&PL các lớp (14t) + GDĐP 17 lớp (2t) + HSCM (1t) = 17t', specialTask: 'Giảng dạy GDKT&PL, Giáo dục địa phương & hồ sơ chuyên môn', catalogId: 'VT06_GV' },
  { id: 79, name: 'Đoàn Văn Hiện', dept: 'TO_HOP', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', teachingLoad: 'GDTC - GDQPAN Khối 10, 11 (16t) + Hội thao GDQPAN (2t) = 18t', specialTask: 'Giảng dạy GDTC - GDQPAN & huấn luyện đội tuyển Hội thao GDQPAN cấp Tỉnh', catalogId: 'VT06_GV' },
  { id: 80, name: 'Đoàn Thị Hoa', dept: 'TO_HOP', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', teachingLoad: 'GDTC - GDQPAN Khối 10, 12 (16t)', specialTask: 'Giảng dạy GDTC - GDQPAN & tổ chức hoạt động thể dục thể thao học sinh', catalogId: 'VT06_GV' },
  { id: 81, name: 'Phạm Thị Loan', dept: 'TO_HOP', role: 'Giáo viên GDKT&PL', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '10A8', teachingLoad: 'GDKT&PL 10A8, 11A6, 12A6 (9t) + GVCN 10A8 (4t) + GDĐP 16 lớp (2t) + HSCM (0.5t) = 15.5t', specialTask: 'GVCN lớp 10A8, giảng dạy GDKT&PL, Giáo dục địa phương & hồ sơ CM', catalogId: 'VT06_GV' },
  { id: 82, name: 'Lê Thị Mây', dept: 'TO_HOP', role: 'Giáo viên Lịch sử', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '10A7', teachingLoad: 'Lịch sử 10A1, 10A2, 10A7, 11A4, 12A5 (15t) + GVCN 10A7 (4t) = 19t', specialTask: 'GVCN lớp 10A7, giảng dạy & ôn thi tốt nghiệp THPT Lịch sử', catalogId: 'VT06_GV' },
  { id: 83, name: 'Lưu Thị Nga', dept: 'TO_HOP', role: 'Giáo viên Địa lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', teachingLoad: 'Địa lý 10A3, 10A4, 11A5, 12A4, 12A7 (15t) + Ôn thi 12 (2t) = 17t', specialTask: 'Giảng dạy Địa lý & ôn thi tốt nghiệp THPT 12A4, 12A7', catalogId: 'VT06_GV' },
  { id: 84, name: 'Đỗ Văn Ngợi', dept: 'TO_HOP', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', teachingLoad: 'GDTC - GDQPAN Khối 11, 12 (16t) + Huấn luyện Điền kinh/Bóng chuyền (2t) = 18t', specialTask: 'Giảng dạy GDTC - GDQPAN & huấn luyện đội tuyển Điền kinh, Bóng chuyền', catalogId: 'VT06_GV' },
  { id: 85, name: 'Mai Thị Thanh', dept: 'TO_HOP', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', teachingLoad: 'GDTC - GDQPAN Khối 10, 11 (16t)', specialTask: 'Giảng dạy GDTC - GDQPAN & hỗ trợ tổ chức Hội khỏe Phù Đổng trường', catalogId: 'VT06_GV' },
  { id: 86, name: 'Trần Thị Phương Thảo', dept: 'TO_HOP', role: 'Giáo viên Lịch sử', code: 'CMNV 01/GD-THPT', group: 2, isParty: false, homeroom: '', teachingLoad: 'Lịch sử 10A5, 10A6, 11A8, 12A8 (12t) + GDĐP 7 lớp (2.1t) + HSCM (0.5t) = 14.6t', specialTask: 'Giảng dạy Lịch sử, Giáo dục địa phương & hồ sơ chuyên môn', catalogId: 'VT06_GV' },
  { id: 87, name: 'Lê Thị Xuân Thu', dept: 'TO_HOP', role: 'Giáo viên Lịch sử', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '10A3', teachingLoad: 'Lịch sử 10A3, 11A3, 12A3 (9t) + GVCN 10A3 (4t) + GDĐP (0.7t) = 13.7t', specialTask: 'GVCN lớp 10A3, giảng dạy Lịch sử & Giáo dục địa phương', catalogId: 'VT06_GV' },
  { id: 88, name: 'Trần Thị Thanh Thúy', dept: 'TO_HOP', role: 'GV GDTC - GDQPAN kiêm Phó Bí thư Đoàn', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', teachingLoad: 'GDTC - GDQPAN các lớp + Phó Bí thư Đoàn TNCS Hồ Chí Minh Trường THPT Nam Trực', specialTask: 'Phó Bí thư Đoàn trường, trực tiếp điều hành đội cờ đỏ, chấm thi đua 33 lớp & ngoại khóa', catalogId: 'VT08_PHO_BI_THU' },
  { id: 89, name: 'Lê Xuân Tiến', dept: 'TO_HOP', role: 'GV GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', teachingLoad: 'GDTC - GDQPAN Khối 10, 12 (16t)', specialTask: 'Giảng dạy GDTC - GDQPAN & huấn luyện thể thao học đường', catalogId: 'VT06_GV' },
  { id: 90, name: 'Nguyễn Thị Trang', dept: 'TO_HOP', role: 'Giáo viên Địa lý', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '', teachingLoad: 'Địa lý 10A1, 10A2, 11A1, 12A1, 12A2 (15t) + HSG Địa lý (2t) = 17t', specialTask: 'Bồi dưỡng đội tuyển HSG Địa lý 12 & ôn thi tốt nghiệp THPT', catalogId: 'VT06_GV' },
  { id: 91, name: 'Đỗ Thị Yến', dept: 'TO_HOP', role: 'Giáo viên Lịch sử', code: 'CMNV 01/GD-THPT', group: 2, isParty: true, homeroom: '11A7', teachingLoad: 'Lịch sử 10A7, 11A7, 12A9 (9t) + GVCN 11A7 (4t) + GDĐP (0.7t) = 13.7t', specialTask: 'GVCN lớp 11A7, giảng dạy Lịch sử & Giáo dục địa phương', catalogId: 'VT06_GV' },

  // 7. TỔ VĂN PHÒNG (08 người — TT VP: Lê Thị Thịnh; bao gồm Thư viện Nguyệt & Thiết bị Hà)
  { id: 92, name: 'Lê Thị Thịnh', dept: 'VAN_PHONG', role: 'Tổ trưởng Tổ Văn phòng / Kế toán', code: 'VCQL 03/GD-THPT', group: 1, isHead: true, isParty: true, homeroom: '', teachingLoad: '40 giờ/tuần — Quản lý Tổ Văn phòng (8 người) & Kế toán ngân sách', specialTask: 'Tổ trưởng Tổ Văn phòng, điều hành 12 đầu việc VP01–VP12, quản lý tài chính & tài sản công', catalogId: 'VT04_TTVP' },
  { id: 93, name: 'Bùi Thu Hà', dept: 'VAN_PHONG', role: 'Nhân viên Thiết bị, thí nghiệm', code: 'VCHT04/GD-THPT', group: 3, isParty: false, homeroom: '', teachingLoad: '40 giờ/tuần — Quản lý 09 phòng học bộ môn KHTN & thiết bị thí nghiệm', specialTask: 'Nhân viên Thiết bị, thí nghiệm thuộc Tổ Văn phòng, chuẩn bị 100% tiết thực hành Lý-Hóa-Sinh-CN', catalogId: 'VT13_THIET_BI' },
  { id: 94, name: 'Nguyễn Thị Mai', dept: 'VAN_PHONG', role: 'Nhân viên Văn thư - Thủ quỹ', code: 'VCHT14/GD-THPT', group: 3, isParty: true, homeroom: '', teachingLoad: '40 giờ/tuần — Văn thư lưu trữ NĐ 30/2020, ký số iOffice & Thủ quỹ', specialTask: 'Quản lý văn bản đi/đến, con dấu, chứng thư số cơ quan và nghiệp vụ thủ quỹ', catalogId: 'VT15_VAN_THU' },
  { id: 95, name: 'Vũ Thị Minh Nguyệt', dept: 'VAN_PHONG', role: 'Nhân viên Thư viện', code: 'VCHT07/GD-THPT', group: 3, isParty: true, homeroom: '', teachingLoad: '40 giờ/tuần — Quản lý Thư viện đạt chuẩn mức độ 1 & văn hóa đọc', specialTask: 'Nhân viên Thư viện thuộc Tổ Văn phòng, phục vụ bạn đọc, quản lý kho SGK & sách tham khảo', catalogId: 'VT12_THU_VIEN' },
  { id: 96, name: 'Vũ Thị Phượng', dept: 'VAN_PHONG', role: 'Nhân viên Y tế trường học', code: 'VCHT06/GD-THPT', group: 3, isParty: false, homeroom: '', teachingLoad: '40 giờ/tuần — Chăm sóc sức khỏe ban đầu 1.448 HS & BHYT 100%', specialTask: 'Thường trực phòng Y tế, sơ cấp cứu, phòng chống dịch bệnh & quản lý BHYT đạt 100%', catalogId: 'VT14_Y_TE' },
  { id: 97, name: 'Trần Văn Năm', dept: 'VAN_PHONG', role: 'Nhân viên Bảo vệ (HĐLĐ)', code: 'HĐLĐ', group: 4, isParty: false, homeroom: '', teachingLoad: 'Trực bảo vệ 24/24h theo ca — Bảo đảm an ninh trật tự, PCCC & Cổng trường ATGT', specialTask: 'Bảo vệ tài sản 33 phòng học, tuần tra đêm, trực cổng ATGT đầu và cuối buổi học', catalogId: 'VT16_HDLD' },
  { id: 98, name: 'Đặng Tất Thắng', dept: 'VAN_PHONG', role: 'Nhân viên Phục vụ (HĐLĐ)', code: 'HĐLĐ', group: 4, isParty: false, homeroom: '', teachingLoad: '40 giờ/tuần — Phục vụ hội họp, khánh tiết, điện nước & vệ sinh cảnh quan', specialTask: 'Phục vụ hậu cần hội nghị, kỳ thi, kiểm tra điện nước và vệ sinh môi trường trường học', catalogId: 'VT16_HDLD' },
  { id: 99, name: 'Lê Anh Vũ', dept: 'VAN_PHONG', role: 'Nhân viên Bảo vệ (HĐLĐ)', code: 'HĐLĐ', group: 4, isParty: false, homeroom: '', teachingLoad: 'Trực bảo vệ 24/24h theo ca — Bảo đảm an ninh trật tự, PCCC & Cổng trường ATGT', specialTask: 'Bảo vệ tài sản cơ quan, kiểm soát khách ra vào, trực lễ tết & phòng chống cháy nổ', catalogId: 'VT16_HDLD' },
];

// ============================================================================
// 6. CÁC HÀM TÍNH TOÁN & PHÂN QUYỀN CHUẨN QUY CHẾ 243/QĐ-THPTNT
// ============================================================================
const round2 = (num) => Math.round((Number(num) + Number.EPSILON) * 100) / 100;
const fmtVN = (num) => round2(num).toFixed(2).replace('.', ',');

const calcTaskKPI = (task, mode = 'self') => {
  const sl = Number(mode === 'self' ? task.selfSL : task.evalSL) || 0;
  const cl = Number(mode === 'self' ? task.selfCL : task.evalCL) || 0;
  const td = Number(mode === 'self' ? task.selfTD : task.evalTD) || 0;
  const kpi = round2(sl * 0.2 + cl * 0.65 + td * 0.15);
  const pts = round2(((Number(task.assignedPoints) || 0) * kpi) / 100);
  return { kpi, pts };
};

const calcQuarterTotal = (tasks, mode = 'eval') => {
  return round2((tasks || []).reduce((sum, t) => sum + calcTaskKPI(t, mode).pts, 0));
};

const getQuarterRankShort = (pts) => {
  if (pts >= 63) return 'HTXS';
  if (pts >= 49) return 'HTT';
  if (pts >= 35) return 'HT';
  return 'KHT';
};

const getQuarterRankFull = (pts) => {
  if (pts >= 63) return 'Hoàn thành xuất sắc NV';
  if (pts >= 49) return 'Hoàn thành tốt nhiệm vụ';
  if (pts >= 35) return 'Hoàn thành nhiệm vụ';
  return 'Không hoàn thành NV';
};

const calcGeneralTotal = (generalScores, mode = 'eval') => {
  return round2(
    GENERAL_CRITERIA_30.reduce(
      (sum, g) => sum + (Number(generalScores?.[g.id]?.[mode]) || 0),
      0
    )
  );
};

const getRankLabel = (totalYear, bYear, aScore, q1Tasks) => {
  if (totalYear < 50) return 'Không hoàn thành NV';
  if (totalYear < 70) return 'Hoàn thành nhiệm vụ';
  const t1Tasks = (q1Tasks || []).filter((t) => t.axis === 'T1');
  const allT1Done = t1Tasks.every((t) => calcTaskKPI(t, 'eval').kpi >= 90);
  const noZeroTask = (q1Tasks || []).every((t) => calcTaskKPI(t, 'eval').kpi > 0);
  if (totalYear >= 90 && aScore >= 27 && allT1Done && noZeroTask) {
    return 'Hoàn thành xuất sắc NV';
  }
  return 'Hoàn thành tốt nhiệm vụ';
};

// Kiểm tra quyền chấm điểm trực tiếp Bước 2 (Người đánh giá chấm)
const canDirectEvaluate = (currentUser, targetStaff) => {
  if (!currentUser || !targetStaff) return false;
  if (currentUser.id === 'ADMIN') return true;
  if (currentUser.id === targetStaff.id) return false;

  // Hiệu trưởng (101) trực tiếp chấm 02 PHT (102, 103) và 07 Tổ trưởng
  if (currentUser.id === 101) {
    return Boolean(targetStaff.isVicePrincipal || targetStaff.isHead);
  }
  // Phó Hiệu trưởng (102, 103) CHỈ trực tiếp chấm Tổ trưởng của các tổ được phân công phụ trách
  if (currentUser.isVicePrincipal) {
    const deptObj = DEPARTMENTS.find((d) => d.id === targetStaff.dept);
    return Boolean(targetStaff.isHead && deptObj && deptObj.phtId === currentUser.id);
  }
  // Tổ trưởng (07 Tổ) trực tiếp chấm toàn bộ Tổ phó, GV, NV hỗ trợ, HĐLĐ thuộc tổ mình (không chấm 02 PHT)
  if (currentUser.isHead) {
    return (
      targetStaff.dept === currentUser.dept &&
      !targetStaff.isHead &&
      !targetStaff.isPrincipal &&
      !targetStaff.isVicePrincipal
    );
  }
  return false;
};

// Kiểm tra quyền thẩm định Bước 3 (Lãnh đạo phụ trách tổ)
const canApproveStep3 = (currentUser, targetStaff) => {
  if (!currentUser || !targetStaff) return false;
  if (currentUser.id === 'ADMIN') return true;
  const deptObj = DEPARTMENTS.find((d) => d.id === targetStaff.dept);
  if (!deptObj) return false;
  if (currentUser.id === 101) {
    return deptObj.phtId === 101 || Boolean(targetStaff.isVicePrincipal);
  }
  if (currentUser.isVicePrincipal) {
    return deptObj.phtId === currentUser.id && !targetStaff.isVicePrincipal;
  }
  return false;
};

const buildDefaultTasksForStaff = (staff) => {
  // Bảo đảm tuyệt đối cô Vũ Thị Minh Nguyệt dùng danh mục Thư viện & đ/c Hoàng Quốc Việt dùng CNTT
  let catalogId = staff.catalogId;
  if (staff.id === 95) catalogId = 'VT12_THU_VIEN';
  if (staff.id === 93) catalogId = 'VT13_THIET_BI';
  if (staff.id === 3) catalogId = 'VT09_CNTT';

  const cat =
    POSITION_CATALOGS.find((c) => c.id === catalogId) ||
    POSITION_CATALOGS.find((c) => c.id === 'VT06_GV');

  return cat.tasks.map((t, idx) => ({
    id: `${staff.id}_${t.code}_${idx}`,
    axis: t.axis,
    code: t.code,
    name: t.name,
    quantity: t.quantity,
    quality: t.quality,
    deadline: t.deadline,
    evidence: t.evidence,
    assignedPoints: t.points,
    selfSL: 0,
    selfCL: 0,
    selfTD: 0,
    evalSL: 0,
    evalCL: 0,
    evalTD: 0,
    evidenceNote: '',
    evidenceFiles: [],
  }));
};

const createDefaultOrgEval = (deptObj) => {
  const scores = {};
  ORG_CRITERIA_25.forEach((c) => {
    scores[c.id] = { selfLevel: 0, evalLevel: 0, evidenceCode: '' };
  });
  const taskTrack = {};
  const list = deptObj.id === 'VAN_PHONG' ? ORG_TASKS_VP : ORG_TASKS_CM;
  list.forEach((t) => {
    taskTrack[t.code] = {
      resultText: '',
      completionPct: 0,
      onTime: true,
      exceeded: false,
      level: 0,
      evidenceCode: '',
    };
  });
  return {
    deptId: deptObj.id,
    scores,
    taskTrack,
    condAllOnTime: false,
    cond30Exceeded: false,
    condFixedIssues: false,
    strengths: '',
    weaknesses: '',
    phtComment: '',
    orgSigned: null,
    phtSigned: null,
    htApproved: null,
  };
};

const createInitialData = () => {
  const staffMap = {};
  INITIAL_STAFF_LIST.forEach((s) => {
    const generalScores = {};
    GENERAL_CRITERIA_30.forEach((g) => {
      generalScores[g.id] = { self: 0, eval: 0 };
    });
    staffMap[s.id] = {
      ...s,
      password: '',
      generalScores,
      quarters: {
        Q1: {
          tasks: buildDefaultTasksForStaff(s),
          approvals: { step1: null, step2: null, step3: null, step4: null },
        },
        Q2: {
          tasks: buildDefaultTasksForStaff(s),
          approvals: { step1: null, step2: null, step3: null, step4: null },
        },
        Q3: {
          tasks: buildDefaultTasksForStaff(s),
          approvals: { step1: null, step2: null, step3: null, step4: null },
        },
      },
    };
  });

  const orgEvaluations = {};
  DEPARTMENTS.forEach((d) => {
    orgEvaluations[d.id] = createDefaultOrgEval(d);
  });

  return {
    cloudUrl: DEFAULT_CLOUD_URL,
    schoolExcellent25: false,
    staff: staffMap,
    orgEvaluations,
    auditLogs: [
      {
        id: 'log_init_1',
        time: new Date().toLocaleString('vi-VN'),
        isoDate: new Date().toISOString().slice(0, 10),
        userId: 'ADMIN',
        userName: 'Quản trị hệ thống (Admin)',
        dept: 'TOAN_TRUONG',
        action: 'Khởi tạo dữ liệu gốc 84 CBGVNV & 07 Tổ theo Quy chế 243/QĐ-THPTNT',
      },
    ],
  };
};

const normalizeAppData = (raw) => {
  const base = createInitialData();
  if (!raw || typeof raw !== 'object') return base;

  const mergedStaff = { ...base.staff };
  if (raw.staff && typeof raw.staff === 'object') {
    INITIAL_STAFF_LIST.forEach((s) => {
      const saved = raw.staff[s.id];
      if (!saved) return;

      // Tự động bảo vệ: nếu cô Nguyệt (95) bị dính mã GV cũ thì ép lại danh mục Thư viện;
      // nếu đ/c Vinh (13), Thanh (11), Ngọc (8) còn sót mã CNTT cũ thì ép lại danh mục GV
      const needResetTasks = (qTasks) => {
        if (!Array.isArray(qTasks) || qTasks.length === 0) return true;
        if (s.id === 95 && qTasks.some((t) => String(t.code).startsWith('GV1'))) return true;
        if (s.id === 93 && qTasks.some((t) => String(t.code).startsWith('GV1'))) return true;
        if ([8, 11, 13].includes(s.id) && qTasks.some((t) => String(t.code).startsWith('CNTT')))
          return true;
        return false;
      };

      const quarters = {};
      ['Q1', 'Q2', 'Q3'].forEach((qk) => {
        const sq = saved.quarters?.[qk];
        quarters[qk] = {
          tasks: needResetTasks(sq?.tasks) ? buildDefaultTasksForStaff(s) : sq.tasks,
          approvals: {
            step1: sq?.approvals?.step1 || null,
            step2: sq?.approvals?.step2 || null,
            step3: sq?.approvals?.step3 || null,
            step4: sq?.approvals?.step4 || null,
          },
        };
      });

      const generalScores = { ...base.staff[s.id].generalScores };
      if (saved.generalScores && typeof saved.generalScores === 'object') {
        GENERAL_CRITERIA_30.forEach((g) => {
          if (saved.generalScores[g.id]) {
            generalScores[g.id] = {
              self: Number(saved.generalScores[g.id].self) || 0,
              eval: Number(saved.generalScores[g.id].eval) || 0,
            };
          }
        });
      }

      mergedStaff[s.id] = {
        ...base.staff[s.id],
        password: typeof saved.password === 'string' ? saved.password : '',
        generalScores,
        quarters,
      };
    });
  }

  const mergedOrgs = { ...base.orgEvaluations };
  if (raw.orgEvaluations && typeof raw.orgEvaluations === 'object') {
    DEPARTMENTS.forEach((d) => {
      if (raw.orgEvaluations[d.id]) {
        mergedOrgs[d.id] = {
          ...base.orgEvaluations[d.id],
          ...raw.orgEvaluations[d.id],
          scores: {
            ...base.orgEvaluations[d.id].scores,
            ...(raw.orgEvaluations[d.id].scores || {}),
          },
          taskTrack: {
            ...base.orgEvaluations[d.id].taskTrack,
            ...(raw.orgEvaluations[d.id].taskTrack || {}),
          },
        };
      }
    });
  }

  return {
    cloudUrl: raw.cloudUrl || DEFAULT_CLOUD_URL,
    schoolExcellent25: Boolean(raw.schoolExcellent25),
    staff: mergedStaff,
    orgEvaluations: mergedOrgs,
    auditLogs: Array.isArray(raw.auditLogs) ? raw.auditLogs : base.auditLogs,
  };
};

// ============================================================================
// 7. XUẤT BIỂU MẪU WORD (.DOC) CHUẨN HÀNH CHÍNH & TÀI LIỆU HƯỚNG DẪN
// ============================================================================
const downloadWordHtml = (filename, title, bodyHtml, isLandscape = false) => {
  const pageSize = isLandscape ? '29.7cm 21cm' : '21cm 29.7cm';
  const fullHtml = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office'
          xmlns:w='urn:schemas-microsoft-com:office:word'
          xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <meta charset="utf-8" />
      <title>${title}</title>
      <style>
        @page Section1 {
          size: ${pageSize};
          margin: 1.5cm 1.5cm 1.5cm 2cm;
          mso-page-orientation: ${isLandscape ? 'landscape' : 'portrait'};
        }
        div.Section1 { page: Section1; }
        body {
          font-family: "Times New Roman", serif;
          font-size: 12pt;
          line-height: 1.3;
          color: #000;
        }
        table {
          border-collapse: collapse;
          width: 100%;
          margin-top: 6pt;
          margin-bottom: 6pt;
        }
        th, td {
          border: 1px solid #000;
          padding: 4pt 5pt;
          vertical-align: middle;
        }
        th {
          background-color: #f2f4f8;
          font-weight: bold;
          text-align: center;
        }
        .no-border td, .no-border th {
          border: none !important;
          padding: 2pt 4pt;
        }
        .center { text-align: center; }
        .right { text-align: right; }
        .bold { font-weight: bold; }
        .italic { font-style: italic; }
        h2 { font-size: 14pt; text-align: center; margin: 6pt 0 2pt 0; text-transform: uppercase; }
        h3 { font-size: 12pt; margin: 8pt 0 4pt 0; }
      </style>
    </head>
    <body>
      <div class="Section1">
        ${bodyHtml}
      </div>
    </body>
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

const getHeaderWordHtml = () => `
  <table class="no-border" style="margin-bottom:4pt;">
    <tr>
      <td class="center" style="width:45%; vertical-align:top;">
        SỞ GIÁO DỤC VÀ ĐÀO TẠO TỈNH NINH BÌNH<br/>
        <b><u>TRƯỜNG THPT NAM TRỰC</u></b>
      </td>
      <td class="center" style="width:55%; vertical-align:top;">
        <b>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</b><br/>
        <b><u>Độc lập - Tự do - Hạnh phúc</u></b>
      </td>
    </tr>
  </table>
`;

// ============================================================================
// 7B. BỘ ĐỌC BẢNG CHUẨN TỪ TỆP WORD (.DOCX, .DOC HTML, .HTML, .TXT)
// ============================================================================
const parseNumVN = (val) => {
  if (val === null || val === undefined) return null;
  const cleaned = String(val)
    .replace(/%/g, '')
    .replace(/\s+/g, '')
    .replace(',', '.')
    .trim();
  if (!cleaned) return null;
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : null;
};

const extractRowsFromDocxBuffer = async (arrayBuffer) => {
  const bytes = new Uint8Array(arrayBuffer);
  const view = new DataView(arrayBuffer);

  // Tìm End of Central Directory (0x06054b50) từ cuối tệp ZIP (.docx)
  let eocdOffset = -1;
  const minOffset = Math.max(0, bytes.length - 65557);
  for (let i = bytes.length - 22; i >= minOffset; i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) {
    throw new Error('Không đọc được cấu trúc tệp .docx hợp lệ.');
  }

  const cdEntries = view.getUint16(eocdOffset + 10, true);
  let cdOffset = view.getUint32(eocdOffset + 16, true);
  const decoder = new TextDecoder('utf-8');
  let xmlString = '';

  for (let i = 0; i < cdEntries; i++) {
    if (view.getUint32(cdOffset, true) !== 0x02014b50) break;
    const method = view.getUint16(cdOffset + 10, true);
    const compSize = view.getUint32(cdOffset + 20, true);
    const nameLen = view.getUint16(cdOffset + 28, true);
    const extraLen = view.getUint16(cdOffset + 30, true);
    const commentLen = view.getUint16(cdOffset + 32, true);
    const localHeaderOffset = view.getUint32(cdOffset + 42, true);
    const fileName = decoder.decode(bytes.subarray(cdOffset + 46, cdOffset + 46 + nameLen));

    if (fileName === 'word/document.xml') {
      const lhNameLen = view.getUint16(localHeaderOffset + 26, true);
      const lhExtraLen = view.getUint16(localHeaderOffset + 28, true);
      const dataStart = localHeaderOffset + 30 + lhNameLen + lhExtraLen;
      const compBytes = bytes.subarray(dataStart, dataStart + compSize);

      if (method === 0) {
        xmlString = decoder.decode(compBytes);
      } else if (method === 8) {
        if (typeof DecompressionStream === 'undefined') {
          throw new Error('Trình duyệt chưa hỗ trợ giải nén .docx trực tiếp, vui lòng dùng Cách 2 (Copy-Paste bảng từ Word).');
        }
        const stream = new Blob([compBytes])
          .stream()
          .pipeThrough(new DecompressionStream('deflate-raw'));
        xmlString = await new Response(stream).text();
      } else {
        throw new Error('Định dạng nén .docx chưa được hỗ trợ.');
      }
      break;
    }
    cdOffset += 46 + nameLen + extraLen + commentLen;
  }

  if (!xmlString) {
    throw new Error('Không tìm thấy nội dung bảng trong tệp .docx.');
  }

  const xmlDoc = new DOMParser().parseFromString(xmlString, 'application/xml');
  const trNodes = Array.from(xmlDoc.getElementsByTagNameNS('*', 'tr'));
  return trNodes.map((tr) => {
    const tcNodes = Array.from(tr.getElementsByTagNameNS('*', 'tc'));
    return tcNodes.map((tc) => {
      const tNodes = Array.from(tc.getElementsByTagNameNS('*', 't'));
      return tNodes.map((t) => t.textContent || '').join('').replace(/\s+/g, ' ').trim();
    });
  });
};

const extractRowsFromHtmlString = (htmlText) => {
  const doc = new DOMParser().parseFromString(htmlText, 'text/html');
  const trNodes = Array.from(doc.querySelectorAll('tr'));
  return trNodes.map((tr) =>
    Array.from(tr.querySelectorAll('td, th')).map((cell) =>
      (cell.textContent || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim()
    )
  );
};

const extractRowsFromPlainText = (plainText) => {
  return String(plainText || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => line.split('\t').map((c) => c.trim()));
};

const extractTableRowsFromFile = async (file) => {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);

  // Kiểm tra chữ ký ZIP (.docx): 0x50 0x4B ('PK')
  if (bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b) {
    const rows = await extractRowsFromDocxBuffer(buffer);
    return {
      rows,
      previewText: rows.map((r) => r.join('\t')).join('\n'),
    };
  }

  // Kiểm tra chữ ký Word nhị phân 97-2003 (OLE2: D0 CF 11 E0)
  if (
    bytes.length >= 4 &&
    bytes[0] === 0xd0 &&
    bytes[1] === 0xcf &&
    bytes[2] === 0x11 &&
    bytes[3] === 0xe0
  ) {
    throw new Error(
      'Tệp này đang ở định dạng Word 97-2003 nhị phân (.doc cũ). Vui lòng chọn Save As sang ".docx" trong Word, hoặc bôi đen bảng trong Word (Ctrl+C) rồi dán vào khung Cách 2 bên dưới.'
    );
  }

  const text = new TextDecoder('utf-8').decode(bytes);
  if (/<table|<tr/i.test(text)) {
    const rows = extractRowsFromHtmlString(text);
    return {
      rows,
      previewText: rows.map((r) => r.join('\t')).join('\n'),
    };
  }

  const rows = extractRowsFromPlainText(text);
  return {
    rows,
    previewText: text,
  };
};

// ============================================================================
// 8. ERROR BOUNDARY AN TOÀN
// ============================================================================
class AppErrorBoundary extends React.Component {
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
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-lg border border-red-200 p-6 max-w-md w-full text-center space-y-4">
            <AlertCircle className="w-10 h-10 text-red-600 mx-auto" />
            <h2 className="text-lg font-extrabold text-slate-900">
              Hệ thống đang khôi phục phiên làm việc
            </h2>
            <p className="text-xs text-slate-600">{this.state.errorMsg}</p>
            <button
              type="button"
              onClick={() => {
                localStorage.removeItem(STORAGE_KEY);
                window.location.reload();
              }}
              className="px-4 py-2.5 rounded-xl bg-blue-700 text-white text-xs font-bold"
            >
              Khởi tạo lại phiên làm việc sạch
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ============================================================================
// 9. THÀNH PHẦN CHÍNH CỦA ỨNG DỤNG (MAIN APP)
// ============================================================================
function MainApp() {
  const [appData, setAppData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return normalizeAppData(JSON.parse(saved));
    } catch {
      // ignore parse error
    }
    return createInitialData();
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
    } catch {
      // ignore storage quota error
    }
  }, [appData]);

  // Trạng thái đăng nhập
  const [currentUserId, setCurrentUserId] = useState(null);
  const [loginDept, setLoginDept] = useState('BGH_ADMIN');
  const [loginStaffId, setLoginStaffId] = useState('101');
  const [loginPassword, setLoginPassword] = useState('123456');
  const [loginError, setLoginError] = useState('');

  // Điều hướng 7 Phân hệ
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedDeptFilter, setSelectedDeptFilter] = useState('ALL');
  const [selectedStaffId, setSelectedStaffId] = useState(1);
  const [selectedQuarter, setSelectedQuarter] = useState('Q1');
  const [selectedOrgId, setSelectedOrgId] = useState('TOAN_TIN');
  const [orgSubTab, setOrgSubTab] = useState('TC06');

  // Thông báo Toast, Trạng thái Lưu & Modals
  const [toast, setToast] = useState(null);
  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => {
      setToast((prev) => (prev && prev.msg === msg ? null : prev));
    }, 3800);
  };

  const [cloudLoading, setCloudLoading] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState('');

  const [evidenceModal, setEvidenceModal] = useState(null);
  const [bm03ImportModal, setBm03ImportModal] = useState(false);
  const [bm03PasteText, setBm03PasteText] = useState('');
  const [bm03ParsedRows, setBm03ParsedRows] = useState([]);
  const [bm03ImportSource, setBm03ImportSource] = useState('auto');
  const [bm03ImportError, setBm03ImportError] = useState('');
  const [bm03FileName, setBm03FileName] = useState('');
  const [bm03PreviewRows, setBm03PreviewRows] = useState([]);

  const [bm07ImportModal, setBm07ImportModal] = useState(false);
  const [bm07PasteText, setBm07PasteText] = useState('');
  const [bm07ImportError, setBm07ImportError] = useState('');
  const [bm07PreviewRows, setBm07PreviewRows] = useState([]);

  const [tc06ImportModal, setTc06ImportModal] = useState(false);
  const [tc06PasteText, setTc06PasteText] = useState('');
  const [tc06ImportError, setTc06ImportError] = useState('');
  const [tc06PreviewRows, setTc06PreviewRows] = useState([]);

  const [changePwModal, setChangePwModal] = useState(false);
  const [pwForm, setPwForm] = useState({ oldPw: '', newPw: '', confirmPw: '' });

  // Bộ lọc & Quản trị hồ sơ (Phân hệ 6)
  const [resetTargetDept, setResetTargetDept] = useState('ALL');
  const [resetTargetStaffId, setResetTargetStaffId] = useState(1);
  const [resetCustomPw, setResetCustomPw] = useState('');
  const [staffFilterDept, setStaffFilterDept] = useState('ALL');
  const [staffFilterGroup, setStaffFilterGroup] = useState('ALL');
  const [staffFilterParty, setStaffFilterParty] = useState('ALL');
  const [staffFilterPw, setStaffFilterPw] = useState('ALL');
  const [staffSearch, setStaffSearch] = useState('');

  // Bộ lọc Nhật ký người dùng Admin (Phân hệ 7)
  const [logDeptFilter, setLogDeptFilter] = useState('ALL');
  const [logUserFilter, setLogUserFilter] = useState('ALL');
  const [logDateFrom, setLogDateFrom] = useState('');
  const [logDateTo, setLogDateTo] = useState('');
  const [logKeyword, setLogKeyword] = useState('');

  const allStaffArray = useMemo(() => {
    return INITIAL_STAFF_LIST.map((base) => appData.staff[base.id] || base);
  }, [appData.staff]);

  const currentUser = useMemo(() => {
    if (!currentUserId) return null;
    if (currentUserId === 'ADMIN') {
      return {
        id: 'ADMIN',
        name: 'Quản trị hệ thống (Admin)',
        role: 'Quản trị kỹ thuật & CSDL Cloud',
        dept: 'TOAN_TRUONG',
      };
    }
    return appData.staff[currentUserId] || null;
  }, [currentUserId, appData.staff]);

  // Phân quyền phạm vi hiển thị dữ liệu theo vai trò người đăng nhập
  const isGlobalViewer = useMemo(() => {
    if (!currentUser) return false;
    return currentUser.id === 'ADMIN' || currentUser.id === 101;
  }, [currentUser]);

  const visibleDepartments = useMemo(() => {
    if (!currentUser) return [];
    if (isGlobalViewer) return DEPARTMENTS;
    if (currentUser.isVicePrincipal) {
      return DEPARTMENTS.filter((d) => d.phtId === currentUser.id);
    }
    return DEPARTMENTS.filter((d) => d.id === currentUser.dept);
  }, [currentUser, isGlobalViewer]);

  const visibleStaffArray = useMemo(() => {
    if (!currentUser) return [];
    if (isGlobalViewer) return allStaffArray;
    if (currentUser.isVicePrincipal) {
      const allowedDeptIds = new Set(visibleDepartments.map((d) => d.id));
      return allStaffArray.filter(
        (s) => s.id === currentUser.id || allowedDeptIds.has(s.dept)
      );
    }
    if (currentUser.isHead) {
      return allStaffArray.filter((s) => s.dept === currentUser.dept);
    }
    // Thành viên trong tổ: chỉ nhìn thấy hồ sơ đánh giá cá nhân của chính mình
    return allStaffArray.filter((s) => s.id === currentUser.id);
  }, [currentUser, isGlobalViewer, allStaffArray, visibleDepartments]);

  // Đồng bộ tự động bộ lọc Tổ & Hồ sơ đang chọn nằm đúng phạm vi được phép xem
  useEffect(() => {
    if (!currentUser) return;
    if (visibleDepartments.length > 0 && !visibleDepartments.some((d) => d.id === selectedOrgId)) {
      setSelectedOrgId(visibleDepartments[0].id);
    }
    if (!isGlobalViewer) {
      if (selectedDeptFilter === 'ALL' && visibleDepartments.length === 1) {
        setSelectedDeptFilter(visibleDepartments[0].id);
      } else if (
        selectedDeptFilter !== 'ALL' &&
        !visibleDepartments.some((d) => d.id === selectedDeptFilter)
      ) {
        setSelectedDeptFilter(visibleDepartments[0]?.id || 'ALL');
      }
      if (staffFilterDept === 'ALL' && visibleDepartments.length === 1) {
        setStaffFilterDept(visibleDepartments[0].id);
      }
    }
    if (visibleStaffArray.length > 0 && !visibleStaffArray.some((s) => s.id === selectedStaffId)) {
      const selfFound = visibleStaffArray.find((s) => s.id === currentUser.id);
      setSelectedStaffId(selfFound ? selfFound.id : visibleStaffArray[0].id);
    }
  }, [currentUser, visibleDepartments, visibleStaffArray, isGlobalViewer]);

  const appendLog = (userObj, actionText) => {
    const actor = userObj || currentUser || { id: 'SYSTEM', name: 'Hệ thống', dept: 'TOAN_TRUONG' };
    const now = new Date();
    const newEntry = {
      id: `log_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      time: now.toLocaleString('vi-VN'),
      isoDate: now.toISOString().slice(0, 10),
      userId: String(actor.id),
      userName: actor.name,
      dept: actor.dept || 'TOAN_TRUONG',
      action: actionText,
    };
    setAppData((prev) => ({
      ...prev,
      auditLogs: [newEntry, ...(prev.auditLogs || [])].slice(0, 500),
    }));
  };

  // ==========================================================================
  // ĐỒNG BỘ GOOGLE SHEETS CLOUD & LƯU DỮ LIỆU TƯỜNG MINH
  // ==========================================================================
  const handlePullFromCloud = async () => {
    if (!appData.cloudUrl || appData.cloudUrl.includes('Placeholder')) {
      showToast('Đã đồng bộ dữ liệu nội bộ Trường THPT Nam Trực.', 'info');
      return;
    }
    setCloudLoading(true);
    try {
      const res = await fetch(`${appData.cloudUrl}?action=load&t=${Date.now()}`);
      const json = await res.json();
      if (json && json.data) {
        setAppData(normalizeAppData(json.data));
        setIsDirty(false);
        appendLog(currentUser, 'Tải dữ liệu từ Google Sheets Cloud về máy');
        showToast('Đã tải dữ liệu mới nhất từ Google Sheets Cloud!');
      } else {
        showToast('Cloud chưa có bản lưu mới, giữ nguyên dữ liệu hiện tại.', 'info');
      }
    } catch {
      showToast('Không thể kết nối Google Sheets Cloud (kiểm tra mạng hoặc URL).', 'error');
    } finally {
      setCloudLoading(false);
    }
  };

  const handlePushToCloud = async () => {
    if (!appData.cloudUrl || appData.cloudUrl.includes('Placeholder')) {
      setIsDirty(false);
      setLastSavedAt(new Date().toLocaleTimeString('vi-VN'));
      showToast('Đã lưu dữ liệu cục bộ an toàn (hãy cấu hình URL Google Apps Script để đồng bộ trực tuyến).');
      return;
    }
    setCloudLoading(true);
    try {
      await fetch(appData.cloudUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'save', payload: appData }),
      });
      setIsDirty(false);
      setLastSavedAt(new Date().toLocaleTimeString('vi-VN'));
      appendLog(currentUser, 'Đẩy dữ liệu 84 CBGVNV & 07 Tổ lên Google Sheets Cloud');
      showToast('Đã đẩy dữ liệu lên Google Sheets Cloud thành công!');
    } catch {
      showToast('Lỗi khi đẩy dữ liệu lên Cloud.', 'error');
    } finally {
      setCloudLoading(false);
    }
  };

  const handleExplicitSave = (contextLabel, alsoPushCloud = false) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
      const nowStr = new Date().toLocaleTimeString('vi-VN');
      setLastSavedAt(nowStr);
      setIsDirty(false);
      appendLog(currentUser, `Lưu dữ liệu: ${contextLabel}`);
      if (alsoPushCloud) {
        handlePushToCloud();
      } else {
        showToast(`Đã lưu dữ liệu (${contextLabel}) thành công lúc ${nowStr}!`);
      }
    } catch {
      showToast('Không thể lưu dữ liệu vào bộ nhớ trình duyệt.', 'error');
    }
  };

  // ==========================================================================
  // TÍNH TOÁN TỔNG HỢP CUỐI NĂM & TRẦN HOÀN THÀNH XUẤT SẮC (20% / 25%)
  // ==========================================================================
  const annualSummaryList = useMemo(() => {
    const rawList = allStaffArray.map((s) => {
      const b1 = calcQuarterTotal(s.quarters?.Q1?.tasks, 'eval');
      const b2 = calcQuarterTotal(s.quarters?.Q2?.tasks, 'eval');
      const b3 = calcQuarterTotal(s.quarters?.Q3?.tasks, 'eval');
      const activeQs = [b1, b2, b3].filter((v) => v > 0);
      const bYear = activeQs.length > 0 ? round2(activeQs.reduce((a, b) => a + b, 0) / activeQs.length) : 0;
      const aScore = calcGeneralTotal(s.generalScores, 'eval');
      const totalYear = round2(aScore + bYear);
      const baseRank = getRankLabel(totalYear, bYear, aScore, s.quarters?.Q1?.tasks);
      return {
        ...s,
        b1,
        b2,
        b3,
        bYear,
        aScore,
        totalYear,
        baseRank,
        finalRank: baseRank,
      };
    });

    const divisor = appData.schoolExcellent25 ? 5 : 6;
    const quotas = { 1: 0, 2: 0, 3: 0 };
    [1, 2, 3].forEach((grp) => {
      const nCount = rawList.filter(
        (x) => x.group === grp && x.totalYear >= 70 && x.baseRank !== 'Không hoàn thành NV'
      ).length;
      quotas[grp] = Math.floor(nCount / divisor);
    });

    [1, 2, 3].forEach((grp) => {
      const candidates = rawList
        .filter((x) => x.group === grp && x.baseRank === 'Hoàn thành xuất sắc NV')
        .sort((a, b) => b.totalYear - a.totalYear || b.bYear - a.bYear);
      const maxSlots = quotas[grp];
      candidates.forEach((cand, idx) => {
        if (idx >= maxSlots) {
          const target = rawList.find((x) => x.id === cand.id);
          if (target) target.finalRank = 'Hoàn thành tốt nhiệm vụ';
        }
      });
    });

    return { list: rawList, quotas };
  }, [allStaffArray, appData.schoolExcellent25]);

  // Tính điểm đánh giá 07 Tổ (Mẫu TC-05 & TC-06)
  const calcOrgStats = (deptId) => {
    const deptInfo = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const orgEval = appData?.orgEvaluations?.[deptId] || createDefaultOrgEval(deptInfo);
    let selfA = 0;
    let evalA = 0;
    let selfB = 0;
    let evalB = 0;
    ORG_CRITERIA_25.forEach((c) => {
      const sc = orgEval.scores?.[c.id] || { selfLevel: 0, evalLevel: 0 };
      const sPts = round2((c.max * (Number(sc.selfLevel) || 0)) / 4);
      const ePts = round2((c.max * (Number(sc.evalLevel) || 0)) / 4);
      if (c.id.startsWith('A')) {
        selfA = round2(selfA + sPts);
        evalA = round2(evalA + ePts);
      } else {
        selfB = round2(selfB + sPts);
        evalB = round2(evalB + ePts);
      }
    });
    const selfTotal = round2(selfA + selfB);
    const evalTotal = round2(evalA + evalB);
    const refTotal = evalTotal > 0 ? evalTotal : selfTotal;
    const isEligibleHTXS =
      refTotal >= 90 &&
      orgEval.condAllOnTime &&
      orgEval.cond30Exceeded &&
      orgEval.condFixedIssues;

    let rank = 'Hoàn thành tốt nhiệm vụ';
    if (refTotal < 50) rank = 'Không hoàn thành NV';
    else if (refTotal < 70) rank = 'Hoàn thành nhiệm vụ';
    else if (isEligibleHTXS) rank = 'Hoàn thành xuất sắc NV';

    return { selfA, evalA, selfB, evalB, selfTotal, evalTotal, isEligibleHTXS, rank };
  };

  // ==========================================================================
  // CÁC HÀM XUẤT BIỂU MẪU WORD (.DOC) ĐẦY ĐỦ THEO PHỤ LỤC 5, PHỤ LỤC 6 & HDSD
  // ==========================================================================
  const canExportPersonalForm = (staffObj) => {
    if (!currentUser || !staffObj) return false;
    if (currentUser.id === 'ADMIN' || currentUser.id === 101) return true;
    if (currentUser.isVicePrincipal) {
      if (staffObj.id === currentUser.id) return true;
      const dObj = DEPARTMENTS.find((d) => d.id === staffObj.dept);
      return Boolean(dObj && dObj.phtId === currentUser.id && !staffObj.isVicePrincipal);
    }
    if (currentUser.isHead) {
      if (staffObj.id === currentUser.id) return true;
      return (
        staffObj.dept === currentUser.dept &&
        !staffObj.isPrincipal &&
        !staffObj.isVicePrincipal
      );
    }
    return staffObj.id === currentUser.id;
  };

  const canExportOrgForms = (deptId) => {
    if (!currentUser || !deptId) return false;
    if (currentUser.id === 'ADMIN' || currentUser.id === 101) return true;
    if (currentUser.isVicePrincipal) {
      const dObj = DEPARTMENTS.find((d) => d.id === deptId);
      return Boolean(dObj && dObj.phtId === currentUser.id);
    }
    if (currentUser.isHead) {
      return currentUser.dept === deptId;
    }
    return false;
  };

  // Hiệu trưởng, Admin, 02 Phó Hiệu trưởng và Tổ trưởng Tổ Văn phòng (người lập bảng tổng hợp toàn trường)
  const canExportSchoolSummaryForms = useMemo(() => {
    if (!currentUser) return false;
    return (
      currentUser.id === 'ADMIN' ||
      currentUser.id === 101 ||
      Boolean(currentUser.isVicePrincipal) ||
      currentUser.id === 92
    );
  }, [currentUser]);

  const exportUserGuideWord = () => {
    const html = `
      ${getHeaderWordHtml()}
      <h2>TÀI LIỆU HƯỚNG DẪN SỬ DỤNG PHẦN MỀM ĐÁNH GIÁ VIÊN CHỨC</h2>
      <div class="center bold" style="margin-bottom:8pt;">TRƯỜNG THPT NAM TRỰC — NĂM HỌC 2026 - 2027 (QUY CHẾ SỐ 243/QĐ-THPTNT)</div>
      <h3>1. Quy trình 4 bước đánh giá KPI hằng quý</h3>
      <p>• <b>Bước 1 (Viên chức tự chấm):</b> Chọn đúng Tổ và Họ tên, cập nhật minh chứng trực tuyến (tải tệp hoặc dán link vnEdu/Drive) cho từng đầu việc thuộc 6 Trục (tổng 70,00 điểm), nhập tỷ lệ SL% / CL% / TĐ% (hoặc nhập từ file Word BM 03), bấm <b>Lưu dữ liệu</b> và xác nhận Bước 1.</p>
      <p>• <b>Bước 2 (Cấp trên trực tiếp chấm):</b> Tổ trưởng chấm điểm cho Tổ phó, Giáo viên, Nhân viên, HĐLĐ thuộc tổ mình; Phó Hiệu trưởng chấm điểm trực tiếp cho Tổ trưởng của 03 tổ phụ trách; Hiệu trưởng chấm điểm cho 02 Phó Hiệu trưởng và 07 Tổ trưởng.</p>
      <p>• <b>Bước 3 (Phó Hiệu trưởng thẩm định cả Tổ):</b> Chỉ thực hiện khi 100% thành viên trong tổ đã hoàn thành tự đánh giá (Bước 1) và Tổ trưởng đã chấm điểm xong (Bước 2). PHT kiểm tra xác suất minh chứng và xác nhận thẩm định toàn bộ Tổ.</p>
      <p>• <b>Bước 4 (Hiệu trưởng phê duyệt &amp; khóa sổ):</b> Hiệu trưởng rà soát và xác nhận khóa sổ điểm quý toàn Trường.</p>
      <h3>2. Xuất &amp; Nhập ngược biểu mẫu Word (.doc) theo từng giai đoạn</h3>
      <p>• <b>Giai đoạn giao việc &amp; đánh giá Quý:</b> Xuất Biểu mẫu 02, Biểu mẫu 03 (cá nhân), Bảng tổng hợp KPI Quý của Tổ (A4 ngang) và Biên bản họp đánh giá KPI Quý của Tổ (A4 dọc) tại Phân hệ 2 hoặc Phân hệ 5.</p>
      <p>• <b>Giai đoạn đánh giá 07 Tổ:</b> Chấm trực tuyến Mẫu TC-06, TC-03 hoặc xuất TC-06 (.doc) điền mức 0–4 rồi nhập ngược lại tại Phân hệ 4.</p>
      <p>• <b>Giai đoạn xếp loại Cuối năm:</b> Chấm Tiêu chí chung 30 điểm (Biểu mẫu 07 — hỗ trợ nhập ngược từ Word), xuất Phiếu xếp loại (BM 01), Tổng hợp Tổ (BM 04), Biên bản họp Tổ (BM 05) và Tổng hợp toàn Trường (BM 06).</p>
    `;
    downloadWordHtml('Tai_lieu_Huong_dan_Su_dung_KPI_THPT_Nam_Truc.doc', 'Hướng dẫn sử dụng', html, false);
  };

  const exportPositionCatalogsWord = () => {
    if (!currentUser || (currentUser.id !== 'ADMIN' && currentUser.id !== 101 && !currentUser.isVicePrincipal && !currentUser.isHead)) {
      showToast('Chỉ Ban Giám hiệu, Tổ trưởng và Quản trị viên mới có thẩm quyền xuất Danh mục vị trí việc làm toàn Trường.', 'error');
      return;
    }
    const sections = POSITION_CATALOGS.map((cat, idx) => {
      const rows = cat.tasks
        .map(
          (t, i) => `
          <tr>
            <td class="center">${i + 1}</td>
            <td class="center bold">${t.axis}</td>
            <td class="center bold">${t.code}</td>
            <td>${t.name}</td>
            <td>${t.quantity}</td>
            <td>${t.quality}</td>
            <td class="center">${t.deadline}</td>
            <td>${t.evidence}</td>
            <td class="center bold">${fmtVN(t.points)}</td>
          </tr>`
        )
        .join('');
      return `
        <h3>II.${idx + 1}. ${cat.title.toUpperCase()} (${cat.code})</h3>
        <table>
          <thead>
            <tr>
              <th style="width:4%">TT</th>
              <th style="width:5%">Trục</th>
              <th style="width:9%">Mã SP</th>
              <th style="width:27%">Tên sản phẩm, công việc giao</th>
              <th style="width:12%">Số lượng</th>
              <th style="width:15%">Chất lượng</th>
              <th style="width:10%">Thời hạn</th>
              <th style="width:12%">Minh chứng</th>
              <th style="width:6%">Điểm</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>`;
    }).join('');

    const html = `
      ${getHeaderWordHtml()}
      <h2>DANH MỤC SẢN PHẨM, CÔNG VIỆC THEO VỊ TRÍ VIỆC LÀM NĂM HỌC 2026 - 2027</h2>
      <div class="center italic" style="margin-bottom:8pt;">(Ban hành kèm theo Quy chế đánh giá, xếp loại chất lượng số 243/QĐ-THPTNT của Trường THPT Nam Trực)</div>
      ${sections}
    `;
    downloadWordHtml('Danh_muc_Cong_viec_Vi_tri_viec_lam_THPT_Nam_Truc_2026_2027.doc', 'Danh mục vị trí việc làm', html, true);
  };

  const exportBM02Word = (staffObj, qKey) => {
    if (!canExportPersonalForm(staffObj)) {
      showToast('Bạn không có thẩm quyền xuất Biểu mẫu 02 của cá nhân này theo Quy chế 243/QĐ-THPTNT.', 'error');
      return;
    }
    const deptName = DEPARTMENTS.find((d) => d.id === staffObj.dept)?.name || '';
    const headName = allStaffArray.find((s) => s.dept === staffObj.dept && s.isHead)?.name || '';
    const q = staffObj.quarters?.[qKey] || { tasks: [] };
    const totalPts = round2(q.tasks.reduce((s, t) => s + (Number(t.assignedPoints) || 0), 0));
    const qNum = qKey.replace('Q', '');

    const rows = q.tasks
      .map(
        (t, idx) => `
        <tr>
          <td class="center">${idx + 1}</td>
          <td class="center bold">${t.axis}</td>
          <td class="center">${t.code}</td>
          <td>${t.name}</td>
          <td>${t.quantity}</td>
          <td>${t.quality}</td>
          <td class="center">${t.deadline}</td>
          <td>${t.evidence}</td>
          <td class="center bold">${fmtVN(t.assignedPoints)}</td>
        </tr>`
      )
      .join('');

    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Biểu mẫu 02 — Phụ lục 6 Quy chế 243/QĐ-THPTNT</div>
      <h2>PHIẾU GIAO NHIỆM VỤ QUÝ CHO VIÊN CHỨC</h2>
      <div class="center italic" style="margin-bottom:8pt;">(Danh mục sản phẩm, công việc giao cho viên chức) - Quý ${qNum} Năm học 2026 - 2027</div>
      <p style="margin:4pt 0;">Họ và tên: <b>${staffObj.name}</b> &nbsp;&nbsp;&nbsp;&nbsp; Vị trí việc làm (mã): <b>${staffObj.role} (${staffObj.code})</b> &nbsp;&nbsp;&nbsp;&nbsp; Tổ: <b>${deptName}</b></p>
      <table>
        <thead>
          <tr>
            <th style="width:4%">TT</th>
            <th style="width:6%">Trục</th>
            <th style="width:9%">Mã SP-CV</th>
            <th style="width:26%">Tên sản phẩm, công việc</th>
            <th style="width:12%">Yêu cầu số lượng</th>
            <th style="width:15%">Yêu cầu chất lượng</th>
            <th style="width:10%">Thời hạn, mốc</th>
            <th style="width:12%">Minh chứng</th>
            <th style="width:6%">Điểm giao</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
          <tr>
            <td colspan="8" class="right bold">Tổng điểm giao của quý</td>
            <td class="center bold">${fmtVN(totalPts)}</td>
          </tr>
        </tbody>
      </table>
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td class="center" style="width:33%"><b>VIÊN CHỨC (nhận nhiệm vụ)</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${staffObj.name}</b></td>
          <td class="center" style="width:33%"><b>NGƯỜI GIAO NHIỆM VỤ</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${headName}</b></td>
          <td class="center" style="width:34%"><i>Nam Trực, ngày ..... tháng ..... năm 20....</i><br/><b>HIỆU TRƯỞNG (phê duyệt)</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>Đào Văn Duẩn</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`BM02_Phieu_giao_nhiem_vu_${qKey}_${staffObj.name.replace(/\s+/g, '_')}.doc`, 'Biểu mẫu 02', html, true);
  };

  const exportBM03Word = (staffObj, qKey) => {
    if (!canExportPersonalForm(staffObj)) {
      showToast('Bạn không có thẩm quyền xuất Biểu mẫu 03 của cá nhân này theo Quy chế 243/QĐ-THPTNT.', 'error');
      return;
    }
    const deptName = DEPARTMENTS.find((d) => d.id === staffObj.dept)?.name || '';
    const q = staffObj.quarters?.[qKey] || { tasks: [] };
    const qNum = qKey.replace('Q', '');
    const totalAssigned = round2(q.tasks.reduce((s, t) => s + (Number(t.assignedPoints) || 0), 0));
    const totalSelf = calcQuarterTotal(q.tasks, 'self');
    const totalEval = calcQuarterTotal(q.tasks, 'eval');
    const refPts = totalEval > 0 ? totalEval : totalSelf;

    const rows = q.tasks
      .map((t, idx) => {
        const sc = calcTaskKPI(t, 'self');
        const ec = calcTaskKPI(t, 'eval');
        const evText = [
          t.evidenceNote,
          ...(t.evidenceFiles || []).map((f) => f.name),
        ]
          .filter(Boolean)
          .join('; ');
        return `
        <tr>
          <td class="center">${idx + 1}</td>
          <td class="center bold">${t.axis}</td>
          <td class="center">${t.code}</td>
          <td>${t.name}</td>
          <td class="center bold">${fmtVN(t.assignedPoints)}</td>
          <td style="font-size:10.5pt;">${evText || ''}</td>
          <td class="center">${t.selfSL || ''}</td>
          <td class="center">${t.selfCL || ''}</td>
          <td class="center">${t.selfTD || ''}</td>
          <td class="center bold">${fmtVN(sc.pts)}</td>
          <td class="center">${t.evalSL || ''}</td>
          <td class="center">${t.evalCL || ''}</td>
          <td class="center">${t.evalTD || ''}</td>
          <td class="center">${fmtVN(ec.kpi)}%</td>
          <td class="center bold">${fmtVN(ec.pts)}</td>
        </tr>`;
      })
      .join('');

    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Biểu mẫu 03 — Phụ lục 6 Quy chế 243/QĐ-THPTNT</div>
      <h2>BẢNG THEO DÕI VÀ TÍNH ĐIỂM QUÝ CỦA VIÊN CHỨC</h2>
      <div class="center italic" style="margin-bottom:8pt;">Quý ${qNum} Năm học 2026 - 2027</div>
      <p style="margin:4pt 0;">Họ và tên: <b>${staffObj.name}</b> &nbsp;&nbsp;&nbsp;&nbsp; Vị trí việc làm (mã): <b>${staffObj.role} (${staffObj.code})</b> &nbsp;&nbsp;&nbsp;&nbsp; Tổ: <b>${deptName}</b></p>
      <table>
        <thead>
          <tr>
            <th rowspan="2" style="width:3%">TT</th>
            <th rowspan="2" style="width:4%">Trục</th>
            <th rowspan="2" style="width:7%">Mã</th>
            <th rowspan="2" style="width:22%">Sản phẩm, công việc</th>
            <th rowspan="2" style="width:5%">Điểm giao</th>
            <th rowspan="2" style="width:15%">Kết quả thực hiện, minh chứng</th>
            <th colspan="4">Viên chức tự chấm</th>
            <th colspan="5">Người đánh giá chấm</th>
          </tr>
          <tr>
            <th style="width:4%">SL%</th>
            <th style="width:4%">CL%</th>
            <th style="width:4%">TĐ%</th>
            <th style="width:5%">Đạt</th>
            <th style="width:4%">SL%</th>
            <th style="width:4%">CL%</th>
            <th style="width:4%">TĐ%</th>
            <th style="width:6%">KPI%</th>
            <th style="width:5%">Đạt</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
          <tr>
            <td colspan="4" class="right bold">Cộng (điểm B của quý)</td>
            <td class="center bold">${fmtVN(totalAssigned)}</td>
            <td></td>
            <td colspan="3"></td>
            <td class="center bold">${fmtVN(totalSelf)}</td>
            <td colspan="4"></td>
            <td class="center bold">${fmtVN(totalEval)}</td>
          </tr>
        </tbody>
      </table>
      <p style="font-size:11pt; margin:4pt 0;"><i>Cách tính (Điều 18 Quy chế): vượt yêu cầu 100%, đạt 90%, chưa đạt 90% × tỷ lệ đáp ứng; sửa nội dung chính: CL ≤ 70%; không minh chứng: KPI = 0. KPI = SL×20% + CL×65% + TĐ×15%.</i></p>
      <p style="margin:4pt 0;">Mức quý (Điều 24): ${refPts >= 63 ? '☑' : '☐'} HTXS (từ 63) &nbsp;&nbsp; ${refPts >= 49 && refPts < 63 ? '☑' : '☐'} HTT (49 - dưới 63) &nbsp;&nbsp; ${refPts >= 35 && refPts < 49 ? '☑' : '☐'} HT (35 - dưới 49) &nbsp;&nbsp; ${refPts < 35 ? '☑' : '☐'} KHT (dưới 35).</p>
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td class="center" style="width:33%"><b>VIÊN CHỨC</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${staffObj.name}</b></td>
          <td class="center" style="width:33%"><b>NGƯỜI ĐÁNH GIÁ</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/></td>
          <td class="center" style="width:34%"><i>Nam Trực, ngày ..... tháng ..... năm 20....</i><br/><b>HIỆU TRƯỞNG (phê duyệt)</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>Đào Văn Duẩn</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`BM03_Bang_theo_doi_tinh_diem_${qKey}_${staffObj.name.replace(/\s+/g, '_')}.doc`, 'Biểu mẫu 03', html, true);
  };

  // BẢNG TỔNG HỢP ĐÁNH GIÁ KPI QUÝ CỦA TỔ (A4 ngang — Phục vụ lưu trữ theo Quý)
  const exportQuarterlyOrgSummaryWord = (deptId, qKey) => {
    if (!canExportOrgForms(deptId)) {
      showToast('Chỉ Tổ trưởng và Lãnh đạo phụ trách Tổ mới có thẩm quyền xuất Bảng tổng hợp KPI Quý của Tổ.', 'error');
      return;
    }
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const members = allStaffArray.filter((s) => s.dept === deptObj.id && !s.isPrincipal);
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const phtName = allStaffArray.find((s) => s.id === deptObj.phtId)?.name || '';
    const qNum = qKey.replace('Q', '');
    let cXS = 0;
    let cT = 0;
    let cHT = 0;
    let cKHT = 0;

    const rows = members
      .map((m, i) => {
        const q = m.quarters?.[qKey] || { tasks: [], approvals: {} };
        const assigned = round2((q.tasks || []).reduce((s, t) => s + (Number(t.assignedPoints) || 0), 0));
        const selfPts = calcQuarterTotal(q.tasks, 'self');
        const evalPts = calcQuarterTotal(q.tasks, 'eval');
        const refPts = evalPts > 0 ? evalPts : selfPts;
        const kpiPct = assigned > 0 ? round2((refPts * 100) / assigned) : 0;
        const rankShort = getQuarterRankShort(refPts);
        if (rankShort === 'HTXS') cXS++;
        else if (rankShort === 'HTT') cT++;
        else if (rankShort === 'HT') cHT++;
        else cKHT++;

        const statusSteps = [
          q.approvals?.step1 ? 'B1✓' : 'B1-',
          q.approvals?.step2 ? 'B2✓' : 'B2-',
          q.approvals?.step3 ? 'B3✓' : 'B3-',
          q.approvals?.step4 ? 'B4✓' : 'B4-',
        ].join(' ');
        const grp = m.group === 4 ? 'HĐ' : `N${m.group}`;
        return `
        <tr>
          <td class="center">${i + 1}</td>
          <td class="bold">${m.name}</td>
          <td>${m.role}</td>
          <td class="center">${grp}</td>
          <td class="center">${fmtVN(assigned)}</td>
          <td class="center">${fmtVN(selfPts)}</td>
          <td class="center bold">${fmtVN(evalPts)}</td>
          <td class="center">${fmtVN(kpiPct)}%</td>
          <td class="center bold">${rankShort}</td>
          <td class="center" style="font-size:10pt;">${statusSteps}</td>
          <td></td>
        </tr>`;
      })
      .join('');

    const html = `
      ${getHeaderWordHtml()}
      <h2>BẢNG TỔNG HỢP KẾT QUẢ ĐÁNH GIÁ, XẾP LOẠI KPI QUÝ ${qNum} CỦA TỔ</h2>
      <div class="center italic" style="margin-bottom:8pt;">Đơn vị: ${deptObj.name} — Năm học 2026 - 2027</div>
      <table>
        <thead>
          <tr>
            <th style="width:4%">TT</th>
            <th style="width:18%">Họ và tên</th>
            <th style="width:20%">Chức vụ / Vị trí việc làm</th>
            <th style="width:5%">Nhóm</th>
            <th style="width:7%">Điểm giao</th>
            <th style="width:8%">Tự chấm</th>
            <th style="width:8%">ĐG chấm</th>
            <th style="width:7%">KPI (%)</th>
            <th style="width:7%">Xếp loại</th>
            <th style="width:9%">Tiến độ duyệt</th>
            <th style="width:7%">Ghi chú</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <p style="margin:6pt 0;"><b>Tổng hợp kết quả Quý ${qNum} của ${deptObj.name} (Tổng số ${members.length} người):</b> Hoàn thành xuất sắc (HTXS): <b>${cXS}</b> người; Hoàn thành tốt (HTT): <b>${cT}</b> người; Hoàn thành (HT): <b>${cHT}</b> người; Không hoàn thành (KHT): <b>${cKHT}</b> người.</p>
      <table class="no-border" style="margin-top:14pt;">
        <tr>
          <td class="center" style="width:50%"><b>TỔ TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${headName}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 20....</i><br/><b>PHÓ HIỆU TRƯỞNG PHỤ TRÁCH (THẨM ĐỊNH)</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${phtName}</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`Tong_hop_danh_gia_KPI_Quy_${qNum}_${deptObj.id}.doc`, `Tổng hợp KPI Quý ${qNum}`, html, true);
  };

  // BIÊN BẢN HỌP ĐÁNH GIÁ, XẾP LOẠI KPI QUÝ CỦA TỔ (A4 dọc — Lưu trữ theo Quý)
  const exportQuarterlyOrgMinutesWord = (deptId, qKey) => {
    if (!canExportOrgForms(deptId)) {
      showToast('Chỉ Tổ trưởng và Lãnh đạo phụ trách Tổ mới có thẩm quyền xuất Biên bản họp KPI Quý của Tổ.', 'error');
      return;
    }
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const members = allStaffArray.filter((s) => s.dept === deptObj.id && !s.isPrincipal);
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const qNum = qKey.replace('Q', '');
    const rows = members
      .map((m, i) => {
        const q = m.quarters?.[qKey] || { tasks: [] };
        const selfPts = calcQuarterTotal(q.tasks, 'self');
        const evalPts = calcQuarterTotal(q.tasks, 'eval');
        const refPts = evalPts > 0 ? evalPts : selfPts;
        return `
        <tr>
          <td class="center">${i + 1}</td>
          <td class="bold">${m.name}</td>
          <td class="center">${fmtVN(selfPts)}</td>
          <td class="center bold">${fmtVN(evalPts)}</td>
          <td class="center bold">${getQuarterRankShort(refPts)}</td>
          <td></td>
          <td class="center">.... / ${members.length}</td>
        </tr>`;
      })
      .join('');

    const html = `
      ${getHeaderWordHtml()}
      <h2>BIÊN BẢN</h2>
      <div class="center bold" style="margin-bottom:8pt;">Họp nhận xét, đánh giá, xếp loại KPI Quý ${qNum} — Năm học 2026 - 2027</div>
      <p style="margin:4pt 0;">Thời gian: ...... giờ ...... ngày ...... tháng ...... năm 20.... ; địa điểm: Trường THPT Nam Trực</p>
      <p style="margin:4pt 0;">Đơn vị họp: <b>${deptObj.name} - Trường THPT Nam Trực</b></p>
      <p style="margin:4pt 0;">Chủ trì: <b>${headName}</b> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Chức vụ: Tổ trưởng</p>
      <p style="margin:4pt 0;">Thư ký: .............................................. &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Chức vụ: ......................................</p>
      <p style="margin:4pt 0;">Thành phần: tổng số ${members.length} người; có mặt ...... người; vắng ...... người (lý do: ..............................)</p>
      <h3 style="margin-top:10pt;">NỘI DUNG</h3>
      <p style="margin:4pt 0;">1. Chủ trì quán triệt tiêu chí đánh giá KPI Quý ${qNum} theo Quy chế số 243/QĐ-THPTNT; rà soát minh chứng trực tuyến của từng thành viên (Biểu mẫu 03).</p>
      <p style="margin:4pt 0;">2. Từng thành viên báo cáo kết quả thực hiện sản phẩm, công việc được giao trong Quý ${qNum}; tập thể tổ thảo luận, đóng góp ý kiến.</p>
      <p style="margin:4pt 0;">3. Kết quả chấm điểm và xếp loại KPI Quý ${qNum} của Tổ:</p>
      <table>
        <thead>
          <tr>
            <th style="width:5%">TT</th>
            <th style="width:24%">Họ và tên</th>
            <th style="width:11%">Tự chấm (/70)</th>
            <th style="width:11%">ĐG chấm (/70)</th>
            <th style="width:12%">Mức xếp loại Quý</th>
            <th style="width:24%">Ý kiến nhận xét chủ yếu</th>
            <th style="width:13%">Biểu quyết</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <p style="margin:6pt 0;">4. Ý kiến thống nhất &amp; kiến nghị (nếu có): ...........................................................................................</p>
      <p style="margin:6pt 0;">Cuộc họp kết thúc lúc ...... giờ ...... cùng ngày. Biên bản được thông qua trước cuộc họp, các thành viên dự họp nhất trí ...... / ...... .</p>
      <table class="no-border" style="margin-top:14pt;">
        <tr>
          <td class="center" style="width:50%"><b>THƯ KÝ</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/></td>
          <td class="center" style="width:50%"><b>CHỦ TRÌ</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${headName}</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`Bien_ban_hop_KPI_Quy_${qNum}_${deptObj.id}.doc`, `Biên bản họp KPI Quý ${qNum}`, html, false);
  };

  const exportBM07Word = (staffObj) => {
    if (!canExportPersonalForm(staffObj)) {
      showToast('Bạn không có thẩm quyền xuất Biểu mẫu 07 của cá nhân này theo Quy chế 243/QĐ-THPTNT.', 'error');
      return;
    }
    const deptName = DEPARTMENTS.find((d) => d.id === staffObj.dept)?.name || '';
    const rows = GENERAL_CRITERIA_30.map((g) => {
      const val = staffObj.generalScores?.[g.id] || { self: 0, eval: 0 };
      return `
        <tr>
          <td class="center bold">${g.id}</td>
          <td>${g.name}</td>
          <td class="center bold">${fmtVN(g.max)}</td>
          <td class="center">${val.self > 0 ? 'Đạt' : ''}</td>
          <td class="center">${val.self > 0 ? fmtVN(val.self) : ''}</td>
          <td class="center">${val.eval > 0 ? 'Đạt' : ''}</td>
          <td class="center bold">${val.eval > 0 ? fmtVN(val.eval) : ''}</td>
        </tr>`;
    }).join('');

    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Biểu mẫu 07 — Phụ lục 6 Quy chế 243/QĐ-THPTNT</div>
      <h2>BẢNG CHẤM CHI TIẾT TIÊU CHÍ CHUNG CỦA VIÊN CHỨC</h2>
      <div class="center italic" style="margin-bottom:8pt;">Năm học 2026 - 2027</div>
      <p style="margin:4pt 0;">Họ và tên: <b>${staffObj.name}</b> &nbsp;&nbsp;&nbsp;&nbsp; Vị trí việc làm: <b>${staffObj.role}</b> &nbsp;&nbsp;&nbsp;&nbsp; Tổ: <b>${deptName}</b></p>
      <table>
        <thead>
          <tr>
            <th rowspan="2" style="width:7%">Mã</th>
            <th rowspan="2" style="width:53%">Nội dung tiêu chí chung (Phụ lục 2 Quy chế 243)</th>
            <th rowspan="2" style="width:8%">Điểm tối đa</th>
            <th colspan="2">Viên chức tự chấm</th>
            <th colspan="2">Người đánh giá</th>
          </tr>
          <tr>
            <th style="width:8%">Mức</th>
            <th style="width:8%">Điểm</th>
            <th style="width:8%">Mức</th>
            <th style="width:8%">Điểm</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
          <tr>
            <td colspan="2" class="right bold">Cộng tiêu chí chung (A)</td>
            <td class="center bold">30,00</td>
            <td></td>
            <td class="center bold">${fmtVN(calcGeneralTotal(staffObj.generalScores, 'self'))}</td>
            <td></td>
            <td class="center bold">${fmtVN(calcGeneralTotal(staffObj.generalScores, 'eval'))}</td>
          </tr>
        </tbody>
      </table>
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td class="center" style="width:50%"><b>VIÊN CHỨC</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${staffObj.name}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 20....</i><br/><b>NGƯỜI ĐÁNH GIÁ</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`BM07_Tieu_chi_chung_${staffObj.name.replace(/\s+/g, '_')}.doc`, 'Biểu mẫu 07', html, false);
  };

  const exportBM01Word = (staffObj) => {
    if (!canExportPersonalForm(staffObj)) {
      showToast('Bạn không có thẩm quyền xuất Biểu mẫu 01 của cá nhân này theo Quy chế 243/QĐ-THPTNT.', 'error');
      return;
    }
    const deptName = DEPARTMENTS.find((d) => d.id === staffObj.dept)?.name || '';
    const sumItem = annualSummaryList.list.find((x) => x.id === staffObj.id) || {
      b1: 0,
      b2: 0,
      b3: 0,
      bYear: 0,
      aScore: 0,
      totalYear: 0,
      finalRank: 'Hoàn thành tốt nhiệm vụ',
    };
    const selfA = calcGeneralTotal(staffObj.generalScores, 'self');
    const selfB1 = calcQuarterTotal(staffObj.quarters?.Q1?.tasks, 'self');
    const selfB2 = calcQuarterTotal(staffObj.quarters?.Q2?.tasks, 'self');
    const selfB3 = calcQuarterTotal(staffObj.quarters?.Q3?.tasks, 'self');
    const selfBYear = round2((selfB1 + selfB2 + selfB3) / 3);
    const selfTotal = round2(selfA + selfBYear);

    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Biểu mẫu 01 — Phụ lục 6 Quy chế 243/QĐ-THPTNT</div>
      <h2>PHIẾU XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC</h2>
      <div class="center italic" style="margin-bottom:8pt;">Năm học 2026 - 2027 (Theo mẫu tại Phụ lục II Nghị định số 233/2026/NĐ-CP)</div>
      <p style="margin:3pt 0;">Họ và tên: <b>${staffObj.name}</b></p>
      <p style="margin:3pt 0;">Chức vụ, chức danh (vị trí việc làm, mã): <b>${staffObj.role} (${staffObj.code})</b></p>
      <p style="margin:3pt 0;">Đơn vị công tác: <b>${deptName} - Trường THPT Nam Trực</b></p>
      <h3>I. TỔNG HỢP KẾT QUẢ THEO DÕI, ĐÁNH GIÁ</h3>
      <table>
        <thead>
          <tr>
            <th style="width:6%">TT</th>
            <th style="width:46%">Nội dung</th>
            <th style="width:12%">Điểm tối đa</th>
            <th style="width:12%">Viên chức tự chấm</th>
            <th style="width:12%">Người đánh giá</th>
            <th style="width:12%">Cấp có thẩm quyền</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="center bold">1</td>
            <td class="bold">Kết quả theo tiêu chí chung (Biểu mẫu 07)</td>
            <td class="center bold">30,00</td>
            <td class="center bold">${fmtVN(selfA)}</td>
            <td class="center bold">${fmtVN(sumItem.aScore)}</td>
            <td class="center bold">${fmtVN(sumItem.aScore)}</td>
          </tr>
          <tr>
            <td class="center bold">2</td>
            <td class="bold">Kết quả theo tiêu chí kết quả thực hiện nhiệm vụ (B năm)</td>
            <td class="center bold">70,00</td>
            <td class="center bold">${fmtVN(selfBYear)}</td>
            <td class="center bold">${fmtVN(sumItem.bYear)}</td>
            <td class="center bold">${fmtVN(sumItem.bYear)}</td>
          </tr>
          <tr>
            <td></td>
            <td>Điểm B Quý I / Quý II / Quý III</td>
            <td class="center">70,00</td>
            <td class="center">${fmtVN(selfB1)} / ${fmtVN(selfB2)} / ${fmtVN(selfB3)}</td>
            <td class="center">${fmtVN(sumItem.b1)} / ${fmtVN(sumItem.b2)} / ${fmtVN(sumItem.b3)}</td>
            <td class="center">${fmtVN(sumItem.b1)} / ${fmtVN(sumItem.b2)} / ${fmtVN(sumItem.b3)}</td>
          </tr>
          <tr>
            <td class="center bold">3</td>
            <td class="bold">Tổng điểm theo dõi, đánh giá của năm (1 + 2)</td>
            <td class="center bold">100,00</td>
            <td class="center bold">${fmtVN(selfTotal)}</td>
            <td class="center bold">${fmtVN(sumItem.totalYear)}</td>
            <td class="center bold">${fmtVN(sumItem.totalYear)}</td>
          </tr>
        </tbody>
      </table>
      <p style="margin:4pt 0;">4. Ưu điểm: ...........................................................................................................................</p>
      <p style="margin:4pt 0;">5. Hạn chế: ...........................................................................................................................</p>
      <h3>II. VIÊN CHỨC TỰ ĐÁNH GIÁ, XẾP LOẠI CHẤT LƯỢNG</h3>
      <p style="margin:4pt 0;">☐ Hoàn thành xuất sắc nhiệm vụ &nbsp;&nbsp;&nbsp;&nbsp; ☐ Hoàn thành tốt nhiệm vụ &nbsp;&nbsp;&nbsp;&nbsp; ☐ Hoàn thành nhiệm vụ &nbsp;&nbsp;&nbsp;&nbsp; ☐ Không hoàn thành nhiệm vụ</p>
      <h3>III. KẾT QUẢ XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC CỦA CẤP CÓ THẨM QUYỀN</h3>
      <p style="margin:4pt 0;">
        ${sumItem.finalRank === 'Hoàn thành xuất sắc NV' ? '☑' : '☐'} Hoàn thành xuất sắc nhiệm vụ &nbsp;&nbsp;&nbsp;&nbsp;
        ${sumItem.finalRank === 'Hoàn thành tốt nhiệm vụ' ? '☑' : '☐'} Hoàn thành tốt nhiệm vụ &nbsp;&nbsp;&nbsp;&nbsp;
        ${sumItem.finalRank === 'Hoàn thành nhiệm vụ' ? '☑' : '☐'} Hoàn thành nhiệm vụ &nbsp;&nbsp;&nbsp;&nbsp;
        ${sumItem.finalRank === 'Không hoàn thành NV' ? '☑' : '☐'} Không hoàn thành nhiệm vụ
      </p>
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td class="center" style="width:50%"><b>VIÊN CHỨC TỰ XẾP LOẠI</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${staffObj.name}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>CẤP CÓ THẨM QUYỀN XẾP LOẠI</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>Đào Văn Duẩn</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`BM01_Phieu_xep_loai_${staffObj.name.replace(/\s+/g, '_')}.doc`, 'Biểu mẫu 01', html, false);
  };

  const exportBM04Word = (deptId) => {
    if (!canExportOrgForms(deptId)) {
      showToast('Chỉ Tổ trưởng và Lãnh đạo phụ trách Tổ mới có thẩm quyền xuất Biểu mẫu 04 của Tổ.', 'error');
      return;
    }
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const members = annualSummaryList.list.filter((s) => s.dept === deptObj.id && !s.isPrincipal);
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const rows = members
      .map((m, idx) => {
        const b06 = round2((m.b1 + m.b2) / 2);
        const grp = m.group === 4 ? 'HĐ' : m.group;
        const qRanks = `${getQuarterRankShort(m.b1)}/${getQuarterRankShort(m.b2)}/${getQuarterRankShort(m.b3)}`;
        return `
        <tr>
          <td class="center">${idx + 1}</td>
          <td class="bold">${m.name}</td>
          <td>${m.role} (${m.code})</td>
          <td class="center">${grp}</td>
          <td class="center">${fmtVN(m.b1)}</td>
          <td class="center">${fmtVN(m.b2)}</td>
          <td class="center">${fmtVN(b06)}</td>
          <td class="center">${fmtVN(m.b3)}</td>
          <td class="center bold">${fmtVN(m.bYear)}</td>
          <td class="center bold">${fmtVN(m.aScore)}</td>
          <td class="center bold">${fmtVN(m.totalYear)}</td>
          <td class="center" style="font-size:10pt;">${qRanks}</td>
        </tr>`;
      })
      .join('');

    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Biểu mẫu 04 — Phụ lục 6 Quy chế 243/QĐ-THPTNT</div>
      <h2>BẢNG THEO DÕI ĐIỂM CÁC KỲ VÀ TỔNG HỢP ĐIỂM NĂM</h2>
      <div class="center bold" style="margin-bottom:8pt;">${deptObj.name} - Năm học 2026 - 2027</div>
      <table>
        <thead>
          <tr>
            <th style="width:4%">TT</th>
            <th style="width:17%">Họ và tên</th>
            <th style="width:21%">Vị trí việc làm (mã)</th>
            <th style="width:5%">Nhóm</th>
            <th style="width:6%">B Q.I</th>
            <th style="width:6%">B Q.II</th>
            <th style="width:7%">B 06 th</th>
            <th style="width:6%">B Q.III</th>
            <th style="width:7%">B năm</th>
            <th style="width:6%">A / 30</th>
            <th style="width:7%">Điểm năm</th>
            <th style="width:8%">Mức quý</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td style="width:60%"></td>
          <td class="center" style="width:40%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>TỔ TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${headName}</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`BM04_Tong_hop_diem_nam_${deptObj.id}.doc`, 'Biểu mẫu 04', html, true);
  };

  const exportBM05Word = (deptId) => {
    if (!canExportOrgForms(deptId)) {
      showToast('Chỉ Tổ trưởng và Lãnh đạo phụ trách Tổ mới có thẩm quyền xuất Biểu mẫu 05 (Biên bản họp Tổ).', 'error');
      return;
    }
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const members = annualSummaryList.list.filter((s) => s.dept === deptObj.id && !s.isPrincipal);
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const rows = members
      .map(
        (m, i) => `
        <tr>
          <td class="center">${i + 1}</td>
          <td class="bold">${m.name}</td>
          <td class="center bold">${fmtVN(m.totalYear)}</td>
          <td class="center">${m.baseRank}</td>
          <td></td>
          <td class="center bold">${m.finalRank}</td>
          <td class="center">.... / ${members.length}</td>
        </tr>`
      )
      .join('');

    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Biểu mẫu 05 — Phụ lục 6 Quy chế 243/QĐ-THPTNT</div>
      <h2>BIÊN BẢN</h2>
      <div class="center bold" style="margin-bottom:8pt;">Họp nhận xét, đánh giá viên chức năm học 2026 - 2027</div>
      <p style="margin:4pt 0;">Thời gian: ...... giờ ...... ngày ...... tháng 6 năm 2027 ; địa điểm: Trường THPT Nam Trực</p>
      <p style="margin:4pt 0;">Đơn vị họp: <b>${deptObj.name} - Trường THPT Nam Trực</b></p>
      <p style="margin:4pt 0;">Chủ trì: <b>${headName}</b> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Chức vụ: Tổ trưởng</p>
      <p style="margin:4pt 0;">Thư ký: .............................................. &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Chức vụ: ......................................</p>
      <p style="margin:4pt 0;">Thành phần: tổng số ${members.length} người; có mặt ...... người; vắng ...... người (lý do: ..............................)</p>
      <h3>NỘI DUNG</h3>
      <p style="margin:4pt 0;">1. Chủ trì quán triệt mục đích, yêu cầu; thông báo kết quả điểm các quý của từng viên chức (Biểu mẫu 04).</p>
      <p style="margin:4pt 0;">2. Từng viên chức trình bày báo cáo tự đánh giá, tự xếp loại (Biểu mẫu 01); các thành viên nhận xét, góp ý.</p>
      <p style="margin:4pt 0;">3. Kết quả nhận xét, đề xuất:</p>
      <table>
        <thead>
          <tr>
            <th style="width:5%">TT</th>
            <th style="width:20%">Họ và tên</th>
            <th style="width:9%">Điểm năm</th>
            <th style="width:15%">Mức tự xếp loại</th>
            <th style="width:24%">Ý kiến nhận xét chủ yếu</th>
            <th style="width:15%">Mức đề xuất</th>
            <th style="width:12%">Biểu quyết</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <table class="no-border" style="margin-top:14pt;">
        <tr>
          <td class="center" style="width:50%"><b>THƯ KÝ</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/></td>
          <td class="center" style="width:50%"><b>CHỦ TRÌ</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${headName}</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`BM05_Bien_ban_hop_xep_loai_nam_${deptObj.id}.doc`, 'Biểu mẫu 05', html, false);
  };

  const exportBM06Word = () => {
    if (!canExportSchoolSummaryForms) {
      showToast('Chỉ Hiệu trưởng, Phó Hiệu trưởng, Tổ trưởng Văn phòng tổng hợp và Admin mới có thẩm quyền xuất Biểu mẫu 06 toàn Trường.', 'error');
      return;
    }
    const groupsConfig = [
      { id: 1, title: 'Nhóm 1: Phó Hiệu trưởng, tổ trưởng, tổ phó' },
      { id: 2, title: 'Nhóm 2: Giáo viên không giữ chức vụ quản lý' },
      { id: 3, title: 'Nhóm 3: Viên chức hỗ trợ không giữ chức vụ quản lý' },
      { id: 4, title: 'Người lao động hợp đồng (tổng hợp riêng, không tính tỷ lệ)' },
    ];
    let bodyRows = '';
    groupsConfig.forEach((g) => {
      const list = annualSummaryList.list.filter((x) => x.group === g.id);
      bodyRows += `<tr><td colspan="10" class="bold" style="background:#eef2ff;">${g.title} (${list.length} người)</td></tr>`;
      list.forEach((m, i) => {
        const dName = DEPARTMENTS.find((d) => d.id === m.dept)?.name || '';
        const ok227 = m.finalRank === 'Hoàn thành xuất sắc NV' ? 'Đủ ĐK' : '';
        bodyRows += `
          <tr>
            <td class="center">${i + 1}</td>
            <td class="bold">${m.name}</td>
            <td>${m.role} (${m.code})</td>
            <td>${dName}</td>
            <td class="center bold">${fmtVN(m.totalYear)}</td>
            <td class="center">${m.baseRank}</td>
            <td class="center">${m.finalRank}</td>
            <td class="center">${m.finalRank}</td>
            <td class="center bold">${m.finalRank}</td>
            <td class="center">${ok227}</td>
          </tr>`;
      });
    });

    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Biểu mẫu 06 — Phụ lục 6 Quy chế 243/QĐ-THPTNT</div>
      <h2>BẢNG TỔNG HỢP KẾT QUẢ XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC</h2>
      <div class="center italic" style="margin-bottom:8pt;">Năm học 2026 - 2027 (Danh sách theo QĐ 158/QĐ-THPT NT, không gồm Hiệu trưởng)</div>
      <table>
        <thead>
          <tr>
            <th style="width:4%">TT</th>
            <th style="width:15%">Họ và tên</th>
            <th style="width:18%">Chức vụ / vị trí việc làm</th>
            <th style="width:13%">Tổ</th>
            <th style="width:7%">Điểm năm</th>
            <th style="width:9%">Tự xếp loại</th>
            <th style="width:9%">Người ĐG</th>
            <th style="width:9%">Tập thể LĐ</th>
            <th style="width:9%">HT quyết định</th>
            <th style="width:7%">ĐK 227</th>
          </tr>
        </thead>
        <tbody>${bodyRows}</tbody>
      </table>
      <p style="margin:6pt 0;"><b>Trần hoàn thành xuất sắc nhiệm vụ (${appData.schoolExcellent25 ? '25%' : '20%'}):</b> Nhóm 1 tối đa <b>${annualSummaryList.quotas[1]}</b> người; Nhóm 2 tối đa <b>${annualSummaryList.quotas[2]}</b> người; Nhóm 3 tối đa <b>${annualSummaryList.quotas[3]}</b> người.</p>
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td class="center" style="width:50%"><b>NGƯỜI LẬP BẢNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>Lê Thị Thịnh</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>HIỆU TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>Đào Văn Duẩn</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml('BM06_Tong_hop_xep_loai_toan_Truong_2026_2027.doc', 'Biểu mẫu 06', html, true);
  };

  const exportTC01Word = (deptId) => {
    if (!canExportOrgForms(deptId)) {
      showToast('Chỉ Tổ trưởng và Lãnh đạo phụ trách Tổ mới có thẩm quyền xuất Mẫu TC-01 của Tổ.', 'error');
      return;
    }
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const list = deptObj.id === 'VAN_PHONG' ? ORG_TASKS_VP : ORG_TASKS_CM;
    const rows = list
      .map(
        (t, i) => `
        <tr>
          <td class="center">${i + 1}</td>
          <td class="center bold">${t.code}</td>
          <td>${t.name}</td>
          <td>${t.product}</td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td class="center">${t.pt25}</td>
          <td class="center bold">${t.pt30}</td>
        </tr>`
      )
      .join('');

    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Mẫu TC-01 — Phụ lục 5 Quy chế 243/QĐ-THPTNT</div>
      <h2>DANH MỤC NHIỆM VỤ, SẢN PHẨM GIAO CHO TỔ</h2>
      <div class="center italic" style="margin-bottom:8pt;">Năm học 2026 - 2027 (Từ 01/9/2026 đến 31/5/2027)</div>
      <p style="margin:4pt 0;">Đơn vị: <b>${deptObj.name}</b> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Tổ trưởng: <b>${headName}</b></p>
      <table>
        <thead>
          <tr>
            <th style="width:4%">TT</th>
            <th style="width:7%">Mã</th>
            <th style="width:24%">Nhiệm vụ</th>
            <th style="width:20%">Sản phẩm, kết quả</th>
            <th style="width:12%">Chỉ tiêu tổ</th>
            <th style="width:8%">Thời hạn</th>
            <th style="width:9%">Minh chứng</th>
            <th style="width:8%">Phụ trách</th>
            <th style="width:4%">Cột 25</th>
            <th style="width:4%">Cột 30</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
          <tr>
            <td colspan="8" class="right bold">Cộng điểm B1</td>
            <td class="center bold">30</td>
            <td class="center bold">30</td>
          </tr>
        </tbody>
      </table>
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td class="center" style="width:50%"><b>TỔ TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${headName}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 20....</i><br/><b>HIỆU TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>Đào Văn Duẩn</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`TC01_Danh_muc_nhiem_vu_${deptObj.id}.doc`, 'Mẫu TC-01', html, true);
  };

  const exportTC02Word = (deptId) => {
    if (!canExportOrgForms(deptId)) {
      showToast('Chỉ Tổ trưởng và Lãnh đạo phụ trách Tổ mới có thẩm quyền xuất Mẫu TC-02 của Tổ.', 'error');
      return;
    }
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const orgEval = appData?.orgEvaluations?.[deptObj.id] || createDefaultOrgEval(deptObj);
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const phtName = allStaffArray.find((s) => s.id === deptObj.phtId)?.name || '';
    const st = calcOrgStats(deptObj.id);

    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Mẫu TC-02 — Phụ lục 5 Quy chế 243/QĐ-THPTNT</div>
      <h2>BẢN TỰ ĐÁNH GIÁ, ĐỀ XUẤT MỨC XẾP LOẠI CHẤT LƯỢNG CỦA TỔ</h2>
      <div class="center italic" style="margin-bottom:8pt;">Năm học 2026 - 2027</div>
      <p style="margin:4pt 0;">Tổ: <b>${deptObj.name}</b> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Tổ trưởng: <b>${headName}</b></p>
      <h3>I. KẾT QUẢ TỰ CHẤM ĐIỂM (chi tiết tại Mẫu TC-06)</h3>
      <table>
        <thead>
          <tr>
            <th style="width:10%">Mã</th>
            <th style="width:46%">Nội dung</th>
            <th style="width:12%">Điểm tối đa</th>
            <th style="width:12%">Tổ tự chấm</th>
            <th style="width:12%">Thẩm định</th>
            <th style="width:8%">Ghi chú</th>
          </tr>
        </thead>
        <tbody>
          <tr><td class="center bold">A</td><td class="bold">Cộng tiêu chí chung (A1 + A2 + A3)</td><td class="center bold">30,00</td><td class="center bold">${fmtVN(st.selfA)}</td><td class="center bold">${fmtVN(st.evalA)}</td><td></td></tr>
          <tr><td class="center bold">B</td><td class="bold">Cộng tiêu chí kết quả thực hiện nhiệm vụ (B1..B4)</td><td class="center bold">70,00</td><td class="center bold">${fmtVN(st.selfB)}</td><td class="center bold">${fmtVN(st.evalB)}</td><td></td></tr>
          <tr><td></td><td class="bold">TỔNG ĐIỂM (A + B)</td><td class="center bold">100,00</td><td class="center bold">${fmtVN(st.selfTotal)}</td><td class="center bold">${fmtVN(st.evalTotal)}</td><td></td></tr>
        </tbody>
      </table>
      <h3>II. ĐIỀU KIỆN XẾP LOẠI &amp; NHẬN XÉT</h3>
      <p style="margin:3pt 0;">• 100% nhiệm vụ hoàn thành đúng hạn: <b>${orgEval.condAllOnTime ? 'Đạt' : 'Chưa xác nhận'}</b> &nbsp;|&nbsp; ≥ 30% nhiệm vụ vượt mức: <b>${orgEval.cond30Exceeded ? 'Đạt' : 'Chưa xác nhận'}</b> &nbsp;|&nbsp; Khắc phục hết hạn chế: <b>${orgEval.condFixedIssues ? 'Đạt' : 'Chưa xác nhận'}</b></p>
      <p style="margin:3pt 0;">• Ưu điểm: ${orgEval.strengths || '...................................................................................................................'}</p>
      <p style="margin:3pt 0;">• Hạn chế &amp; biện pháp khắc phục: ${orgEval.weaknesses || '...........................................................................................'}</p>
      <p style="margin:3pt 0;">• Mức đề xuất xếp loại: <b>${st.rank}</b></p>
      <p style="margin:3pt 0;">• Ý kiến thẩm định của Phó Hiệu trưởng phụ trách: ${orgEval.phtComment || '...........................................................'}</p>
      <table class="no-border" style="margin-top:14pt;">
        <tr>
          <td class="center" style="width:50%"><b>TỔ TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${headName}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>PHÓ HIỆU TRƯỞNG PHỤ TRÁCH</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${phtName}</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`TC02_Ban_tu_danh_gia_${deptObj.id}.doc`, 'Mẫu TC-02', html, false);
  };

  const exportTC03Word = (deptId) => {
    if (!canExportOrgForms(deptId)) {
      showToast('Chỉ Tổ trưởng và Lãnh đạo phụ trách Tổ mới có thẩm quyền xuất Mẫu TC-03 của Tổ.', 'error');
      return;
    }
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const orgEval = appData?.orgEvaluations?.[deptObj.id] || createDefaultOrgEval(deptObj);
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const phtName = allStaffArray.find((s) => s.id === deptObj.phtId)?.name || '';
    const list = deptObj.id === 'VAN_PHONG' ? ORG_TASKS_VP : ORG_TASKS_CM;

    const rows = list
      .map((t, i) => {
        const tr = orgEval.taskTrack?.[t.code] || {};
        return `
        <tr>
          <td class="center">${i + 1}</td>
          <td class="center bold">${t.code}</td>
          <td>${t.name}</td>
          <td>${t.product}</td>
          <td>${tr.resultText || ''}</td>
          <td class="center">${tr.completionPct || 0}%</td>
          <td class="center">${tr.onTime !== false ? 'Đúng hạn' : 'Chậm'}</td>
          <td class="center">${tr.exceeded ? '✓' : ''}</td>
          <td class="center bold">${tr.level || 0}</td>
          <td class="center">${tr.evidenceCode || ''}</td>
        </tr>`;
      })
      .join('');

    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Mẫu TC-03 — Phụ lục 5 Quy chế 243/QĐ-THPTNT</div>
      <h2>SỔ THEO DÕI KẾT QUẢ THỰC HIỆN NHIỆM VỤ CỦA TỔ</h2>
      <div class="center italic" style="margin-bottom:8pt;">Đơn vị: ${deptObj.name} — Năm học 2026 - 2027</div>
      <table>
        <thead>
          <tr>
            <th style="width:4%">TT</th>
            <th style="width:7%">Mã</th>
            <th style="width:23%">Nhiệm vụ</th>
            <th style="width:16%">Chỉ tiêu giao</th>
            <th style="width:18%">Kết quả lũy kế</th>
            <th style="width:6%">Tỷ lệ</th>
            <th style="width:8%">Tiến độ</th>
            <th style="width:5%">Vượt</th>
            <th style="width:5%">Mức</th>
            <th style="width:8%">Mã MC</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td class="center" style="width:50%"><b>TỔ TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${headName}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>PHÓ HIỆU TRƯỞNG PHỤ TRÁCH</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${phtName}</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`TC03_So_theo_doi_nhiem_vu_${deptObj.id}.doc`, 'Mẫu TC-03', html, true);
  };

  const exportTC04Word = (deptId) => {
    if (!canExportOrgForms(deptId)) {
      showToast('Chỉ Tổ trưởng và Lãnh đạo phụ trách Tổ mới có thẩm quyền xuất Mẫu TC-04 của Tổ.', 'error');
      return;
    }
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Mẫu TC-04 — Phụ lục 5 Quy chế 243/QĐ-THPTNT</div>
      <h2>DANH MỤC MINH CHỨNG ĐÁNH GIÁ, XẾP LOẠI TỔ</h2>
      <div class="center italic" style="margin-bottom:8pt;">Đơn vị: ${deptObj.name} — Năm học 2026 - 2027</div>
      <table>
        <thead>
          <tr>
            <th style="width:5%">TT</th>
            <th style="width:14%">Mã minh chứng</th>
            <th style="width:30%">Tên minh chứng (văn bản, sản phẩm, dữ liệu)</th>
            <th style="width:14%">Số, ngày / thời điểm</th>
            <th style="width:18%">Nơi lưu (đường dẫn, hồ sơ)</th>
            <th style="width:19%">Dùng cho tiêu chí, nhiệm vụ</th>
          </tr>
        </thead>
        <tbody>
          ${[1, 2, 3, 4, 5, 6, 7, 8]
            .map(
              (n) => `<tr><td class="center">${n}</td><td></td><td></td><td></td><td></td><td></td></tr>`
            )
            .join('')}
        </tbody>
      </table>
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td style="width:60%"></td>
          <td class="center" style="width:40%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>TỔ TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${headName}</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`TC04_Danh_muc_minh_chung_${deptObj.id}.doc`, 'Mẫu TC-04', html, true);
  };

  const exportTC05Word = () => {
    if (!canExportSchoolSummaryForms) {
      showToast('Chỉ Hiệu trưởng, Phó Hiệu trưởng, Tổ trưởng Văn phòng tổng hợp và Admin mới có thẩm quyền xuất Mẫu TC-05 toàn Trường.', 'error');
      return;
    }
    const rows = DEPARTMENTS.map((d, i) => {
      const st = calcOrgStats(d.id);
      const aVal = st.evalA > 0 ? st.evalA : st.selfA;
      const bVal = st.evalB > 0 ? st.evalB : st.selfB;
      const totVal = st.evalTotal > 0 ? st.evalTotal : st.selfTotal;
      return `
        <tr>
          <td class="center">${i + 1}</td>
          <td class="bold">${d.name}</td>
          <td class="center">${fmtVN(aVal)}</td>
          <td class="center">${fmtVN(bVal)}</td>
          <td class="center bold">${fmtVN(totVal)}</td>
          <td class="center">${st.isEligibleHTXS ? '100%' : ''}</td>
          <td class="center">${st.isEligibleHTXS ? '≥ 30%' : ''}</td>
          <td class="center">${st.isEligibleHTXS ? 'Có' : 'Không'}</td>
          <td class="center">${st.rank}</td>
          <td class="center">${st.rank}</td>
          <td class="center bold">${st.rank}</td>
        </tr>`;
    }).join('');

    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Mẫu TC-05 — Phụ lục 5 Quy chế 243/QĐ-THPTNT</div>
      <h2>BẢNG TỔNG HỢP KẾT QUẢ ĐÁNH GIÁ, CÔNG NHẬN XẾP LOẠI CÁC TỔ</h2>
      <div class="center italic" style="margin-bottom:8pt;">Năm học 2026 - 2027 (Tối đa 01 Tổ Hoàn thành xuất sắc nhiệm vụ theo Điều 11 Quy chế)</div>
      <table>
        <thead>
          <tr>
            <th style="width:4%">TT</th>
            <th style="width:20%">Tổ</th>
            <th style="width:6%">A / 30</th>
            <th style="width:6%">B / 70</th>
            <th style="width:7%">Tổng</th>
            <th style="width:8%">Đúng hạn</th>
            <th style="width:8%">Vượt mức</th>
            <th style="width:8%">Đủ ĐK XS</th>
            <th style="width:11%">Tổ đề xuất</th>
            <th style="width:11%">Tập thể LĐ</th>
            <th style="width:11%">HT công nhận</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td class="center" style="width:50%"><b>NGƯỜI TỔNG HỢP</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>Lê Thị Thịnh</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>HIỆU TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>Đào Văn Duẩn</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml('TC05_Tong_hop_xep_loai_07_To_2026_2027.doc', 'Mẫu TC-05', html, true);
  };

  const exportTC06Word = (deptId) => {
    if (!canExportOrgForms(deptId)) {
      showToast('Chỉ Tổ trưởng và Lãnh đạo phụ trách Tổ mới có thẩm quyền xuất Mẫu TC-06 của Tổ.', 'error');
      return;
    }
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const orgEval = appData?.orgEvaluations?.[deptObj.id] || createDefaultOrgEval(deptObj);
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const phtName = allStaffArray.find((s) => s.id === deptObj.phtId)?.name || '';
    const st = calcOrgStats(deptObj.id);

    const rows = ORG_CRITERIA_25.map((c) => {
      const sc = orgEval.scores?.[c.id] || { selfLevel: 0, evalLevel: 0, evidenceCode: '' };
      const sPts = round2((c.max * (Number(sc.selfLevel) || 0)) / 4);
      const ePts = round2((c.max * (Number(sc.evalLevel) || 0)) / 4);
      return `
        <tr>
          <td class="center bold">${c.id}</td>
          <td>${c.name}</td>
          <td class="center bold">${fmtVN(c.max)}</td>
          <td class="center">${sc.selfLevel || 0}</td>
          <td class="center">${fmtVN(sPts)}</td>
          <td class="center">${sc.evalLevel || 0}</td>
          <td class="center bold">${fmtVN(ePts)}</td>
          <td class="center">${sc.evidenceCode || ''}</td>
        </tr>`;
    }).join('');

    const html = `
      ${getHeaderWordHtml()}
      <div class="right italic" style="font-size:10.5pt;">Mẫu TC-06 — Phụ lục 5 Quy chế 243/QĐ-THPTNT</div>
      <h2>BẢNG CHẤM CHI TIẾT CÁC TIÊU CHÍ CỦA TỔ</h2>
      <div class="center italic" style="margin-bottom:8pt;">Đơn vị: ${deptObj.name} — Năm học 2026 - 2027</div>
      <table>
        <thead>
          <tr>
            <th rowspan="2" style="width:8%">Mã</th>
            <th rowspan="2" style="width:46%">Tiêu chí</th>
            <th rowspan="2" style="width:8%">Tối đa</th>
            <th colspan="2">Tổ tự chấm</th>
            <th colspan="2">Thẩm định</th>
            <th rowspan="2" style="width:10%">Mã minh chứng</th>
          </tr>
          <tr>
            <th style="width:7%">Mức (0-4)</th>
            <th style="width:7%">Điểm</th>
            <th style="width:7%">Mức (0-4)</th>
            <th style="width:7%">Điểm</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
          <tr>
            <td colspan="2" class="right bold">TỔNG ĐIỂM (A + B)</td>
            <td class="center bold">100,00</td>
            <td></td>
            <td class="center bold">${fmtVN(st.selfTotal)}</td>
            <td></td>
            <td class="center bold">${fmtVN(st.evalTotal)}</td>
            <td></td>
          </tr>
        </tbody>
      </table>
      <table class="no-border" style="margin-top:12pt;">
        <tr>
          <td class="center" style="width:50%"><b>TỔ TRƯỞNG</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${headName}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br/><b>PHÓ HIỆU TRƯỞNG PHỤ TRÁCH</b><br/><i>(Ký, ghi rõ họ tên)</i><br/><br/><br/><b>${phtName}</b></td>
        </tr>
      </table>
    `;
    downloadWordHtml(`TC06_Bang_cham_chi_tiet_${deptObj.id}.doc`, 'Mẫu TC-06', html, false);
  };

  // ==========================================================================
  // MÀN HÌNH ĐĂNG NHẬP (KHI CHƯA ĐĂNG NHẬP)
  // ==========================================================================
  const loginAccounts = useMemo(() => {
    if (loginDept === 'BGH_ADMIN') {
      return allStaffArray
        .filter((s) => s.isPrincipal || s.isVicePrincipal)
        .sort((a, b) => a.id - b.id);
    }
    const list =
      loginDept === 'ALL'
        ? allStaffArray
        : allStaffArray.filter((s) => s.dept === loginDept);
    return list;
  }, [allStaffArray, loginDept]);

  const selectedLoginPreview = useMemo(() => {
    if (loginStaffId === 'ADMIN') {
      return {
        teachingLoad: 'Toàn quyền Quản trị kỹ thuật hệ thống & Cơ sở dữ liệu Cloud',
        specialTask: 'Quản lý 85 tài khoản, cấp lại mật khẩu từng cá nhân, tra cứu Nhật ký Admin',
      };
    }
    return allStaffArray.find((s) => String(s.id) === String(loginStaffId)) || allStaffArray[0];
  }, [allStaffArray, loginStaffId]);

  // Tính sẵn hồ sơ đang chọn và tiến độ đánh giá Tổ trước lệnh return sớm (đảm bảo Rules of Hooks)
  const targetStaff =
    visibleStaffArray.find((s) => s.id === selectedStaffId) ||
    visibleStaffArray[0] ||
    allStaffArray[0];

  const activeDeptForQuarter =
    selectedDeptFilter !== 'ALL' ? selectedDeptFilter : targetStaff?.dept || 'TOAN_TIN';

  const deptQuarterReadiness = useMemo(() => {
    const deptObj = DEPARTMENTS.find((d) => d.id === activeDeptForQuarter) || DEPARTMENTS[0];
    const members = allStaffArray.filter(
      (s) => s.dept === deptObj.id && !s.isPrincipal && !s.isVicePrincipal
    );
    const pendingSelf = [];
    const pendingEval = [];
    members.forEach((m) => {
      const q = m.quarters?.[selectedQuarter] || { approvals: {} };
      if (!q.approvals?.step1) pendingSelf.push(m.name);
      if (!q.approvals?.step2) pendingEval.push(m.name);
    });
    const allMembersReady =
      members.length > 0 && pendingSelf.length === 0 && pendingEval.length === 0;
    return {
      deptObj,
      total: members.length,
      selfDone: members.length - pendingSelf.length,
      evalDone: members.length - pendingEval.length,
      pendingSelf,
      pendingEval,
      allMembersReady,
    };
  }, [allStaffArray, activeDeptForQuarter, selectedQuarter]);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginError('');
    if (loginStaffId === 'ADMIN') {
      if (loginPassword !== '123456' && loginPassword !== 'admin2026') {
        setLoginError('Mật khẩu Quản trị viên không chính xác (mặc định: 123456).');
        return;
      }
      setCurrentUserId('ADMIN');
      setSelectedDeptFilter('ALL');
      setSelectedStaffId(1);
      appendLog({ id: 'ADMIN', name: 'Quản trị hệ thống (Admin)', dept: 'TOAN_TRUONG' }, 'Đăng nhập hệ thống');
      return;
    }

    const found = allStaffArray.find((s) => String(s.id) === String(loginStaffId));
    if (!found) {
      setLoginError('Vui lòng chọn đúng Họ và tên CBGVNV.');
      return;
    }
    const expectedPw = found.password || '123456';
    if (loginPassword !== expectedPw) {
      setLoginError('Mật khẩu đăng nhập không chính xác. Nếu quên mật khẩu, vui lòng liên hệ Quản trị viên (Admin) để cấp lại.');
      return;
    }
    setCurrentUserId(found.id);
    setSelectedStaffId(found.id);
    if (found.id === 101) {
      setSelectedDeptFilter('ALL');
    } else if (found.isVicePrincipal) {
      const firstOrg = DEPARTMENTS.find((d) => d.phtId === found.id);
      setSelectedDeptFilter(firstOrg ? firstOrg.id : found.dept);
    } else {
      setSelectedDeptFilter(found.dept);
    }
    appendLog(found, 'Đăng nhập hệ thống');
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex items-center justify-center p-4">
        <div className="max-w-xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
          {/* BANNER ĐIỂM NHẤN TRƯỜNG THPT NAM TRỰC */}
          <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 px-6 py-7 text-center border-b-4 border-emerald-400">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-amber-300/40 text-amber-300 text-xs font-bold tracking-wider mb-3">
              <ShieldCheck className="w-4 h-4" />
              SỞ GD&amp;ĐT NINH BÌNH • NĂM HỌC 2026 – 2027
            </div>
            <div className="text-white/90 text-sm sm:text-base font-bold tracking-wide uppercase whitespace-nowrap">
              HỆ THỐNG TIÊU CHÍ &amp; ĐÁNH GIÁ VIÊN CHỨC
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-emerald-400 tracking-wide uppercase mt-1.5 drop-shadow">
              TRƯỜNG THPT NAM TRỰC
            </h1>
            <div className="w-24 h-1 bg-emerald-400 rounded-full mx-auto mt-2.5" />
          </div>

          <form onSubmit={handleLoginSubmit} className="p-6 sm:p-7 space-y-4">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                1. Chọn Tổ chuyên môn / Bộ phận công tác
              </label>
              <select
                value={loginDept}
                onChange={(e) => {
                  const val = e.target.value;
                  setLoginDept(val);
                  if (val === 'BGH_ADMIN') {
                    const bghList = allStaffArray
                      .filter((s) => s.isPrincipal || s.isVicePrincipal)
                      .sort((a, b) => a.id - b.id);
                    if (bghList.length > 0) {
                      setLoginStaffId(String(bghList[0].id));
                      setLoginPassword(bghList[0].password ? '' : '123456');
                    } else {
                      setLoginStaffId('ADMIN');
                      setLoginPassword('123456');
                    }
                  } else {
                    const list =
                      val === 'ALL'
                        ? allStaffArray
                        : allStaffArray.filter((s) => s.dept === val);
                    if (list.length > 0) {
                      setLoginStaffId(String(list[0].id));
                      setLoginPassword(list[0].password ? '' : '123456');
                    }
                  }
                }}
                className="w-full p-3 rounded-xl border border-slate-300 bg-slate-50 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none"
              >
                <option value="BGH_ADMIN">★ Ban Giám hiệu &amp; Quản trị viên (04 tài khoản)</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
                <option value="ALL">Tất cả 07 Tổ &amp; Quản trị viên (85 tài khoản)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                2. Chọn Họ và tên CBGVNV / Quản trị viên
              </label>
              <select
                value={loginStaffId}
                onChange={(e) => {
                  const val = e.target.value;
                  setLoginStaffId(val);
                  if (val === 'ADMIN') {
                    setLoginPassword('123456');
                  } else {
                    const st = allStaffArray.find((s) => String(s.id) === val);
                    setLoginPassword(st && !st.password ? '123456' : '');
                  }
                }}
                className="w-full p-3 rounded-xl border-2 border-blue-300 bg-white text-sm font-extrabold text-blue-950 focus:ring-2 focus:ring-blue-600 outline-none"
              >
                {loginAccounts.map((s) => (
                  <option key={s.id} value={String(s.id)}>
                    {s.name} — {s.role} ({DEPARTMENTS.find((d) => d.id === s.dept)?.name})
                  </option>
                ))}
                {(loginDept === 'BGH_ADMIN' || loginDept === 'ALL') && (
                  <option value="ADMIN">★ Quản trị hệ thống (Admin — Toàn Trường)</option>
                )}
              </select>

              {selectedLoginPreview && (
                <div className="mt-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                  <div>
                    <b>Phân công:</b> {selectedLoginPreview.teachingLoad}
                  </div>
                  <div>
                    <b>Nhiệm vụ trọng tâm:</b> {selectedLoginPreview.specialTask}
                  </div>
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-extrabold text-slate-700">
                  3. Mật khẩu đăng nhập
                </label>
                <span className="text-[11px] font-bold text-emerald-700">
                  Mặc định ban đầu: 123456
                </span>
              </div>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Nhập mật khẩu cá nhân..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 text-sm font-bold focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              ĐĂNG NHẬP VÀO HỆ THỐNG
            </button>

            <button
              type="button"
              onClick={exportUserGuideWord}
              className="w-full py-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 font-bold text-xs flex items-center justify-center gap-2 transition"
            >
              <Download className="w-4 h-4 text-emerald-700" />
              Tải Tài liệu Hướng dẫn Sử dụng (.doc)
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // DỮ LIỆU ĐANG THAO TÁC SAU KHI ĐĂNG NHẬP
  // ==========================================================================
  const quarterObj = targetStaff?.quarters?.[selectedQuarter] || {
    tasks: [],
    approvals: { step1: null, step2: null, step3: null, step4: null },
  };

  const isQuarterLocked = Boolean(quarterObj.approvals?.step4);
  const canEditSelf =
    !isQuarterLocked &&
    (currentUser.id === 'ADMIN' || currentUser.id === targetStaff.id);
  const canEditEval =
    !isQuarterLocked &&
    (currentUser.id === 'ADMIN' || canDirectEvaluate(currentUser, targetStaff));

  const filteredStaffForSelect =
    selectedDeptFilter === 'ALL'
      ? visibleStaffArray
      : visibleStaffArray.filter((s) => s.dept === selectedDeptFilter);

  const handleUpdateTaskScore = (taskId, field, rawVal) => {
    const val = Math.max(0, Math.min(100, Number(rawVal) || 0));
    setIsDirty(true);
    setAppData((prev) => {
      const st = prev.staff[targetStaff.id];
      const q = st.quarters[selectedQuarter];
      return {
        ...prev,
        staff: {
          ...prev.staff,
          [targetStaff.id]: {
            ...st,
            quarters: {
              ...st.quarters,
              [selectedQuarter]: {
                ...q,
                tasks: q.tasks.map((t) => (t.id === taskId ? { ...t, [field]: val } : t)),
              },
            },
          },
        },
      };
    });
  };

  const handleUpdateAssignedPoints = (taskId, rawVal) => {
    const val = Math.max(0, Math.min(70, Number(rawVal) || 0));
    setIsDirty(true);
    setAppData((prev) => {
      const st = prev.staff[targetStaff.id];
      const q = st.quarters[selectedQuarter];
      return {
        ...prev,
        staff: {
          ...prev.staff,
          [targetStaff.id]: {
            ...st,
            quarters: {
              ...st.quarters,
              [selectedQuarter]: {
                ...q,
                tasks: q.tasks.map((t) =>
                  t.id === taskId ? { ...t, assignedPoints: round2(val) } : t
                ),
              },
            },
          },
        },
      };
    });
  };

  const handleToggleApproval = (stepKey) => {
    if (!currentUser || !targetStaff) return;
    const isAdmin = currentUser.id === 'ADMIN';
    const isPrincipal = currentUser.id === 101;
    let allowed = false;
    if (stepKey === 'step1') allowed = isAdmin || currentUser.id === targetStaff.id;
    if (stepKey === 'step2') allowed = isAdmin || canDirectEvaluate(currentUser, targetStaff);
    if (stepKey === 'step3') allowed = isAdmin || canApproveStep3(currentUser, targetStaff);
    if (stepKey === 'step4') allowed = isAdmin || isPrincipal;

    if (!allowed) {
      showToast('Bạn không thuộc thẩm quyền xác nhận bước phê duyệt này.', 'error');
      return;
    }

    if (isQuarterLocked && stepKey !== 'step4' && !isAdmin) {
      showToast('Kỳ đánh giá đã được Hiệu trưởng khóa sổ (Bước 4), không thể thay đổi.', 'error');
      return;
    }

    // PHT chỉ thẩm định Bước 3 khi thành viên đã tự đánh giá (Bước 1) và Tổ trưởng đã chấm (Bước 2)
    if (stepKey === 'step3' && !quarterObj.approvals?.step3 && !isAdmin) {
      if (!quarterObj.approvals?.step1 || !quarterObj.approvals?.step2) {
        showToast(
          'Chỉ thẩm định Bước 3 khi thành viên đã hoàn tất Tự chấm (Bước 1) và Tổ trưởng đã chấm (Bước 2).',
          'error'
        );
        return;
      }
    }

    const currentVal = quarterObj.approvals?.[stepKey];
    const nextVal = currentVal
      ? null
      : { by: currentUser.name, at: new Date().toLocaleString('vi-VN') };

    setIsDirty(true);
    setAppData((prev) => {
      const st = prev.staff[targetStaff.id];
      const q = st.quarters[selectedQuarter];
      return {
        ...prev,
        staff: {
          ...prev.staff,
          [targetStaff.id]: {
            ...st,
            quarters: {
              ...st.quarters,
              [selectedQuarter]: {
                ...q,
                approvals: { ...q.approvals, [stepKey]: nextVal },
              },
            },
          },
        },
      };
    });
    appendLog(
      currentUser,
      `${nextVal ? 'Xác nhận' : 'Hủy xác nhận'} ${stepKey.toUpperCase()} (${selectedQuarter}) cho ${targetStaff.name}`
    );
    showToast(
      nextVal
        ? `Đã xác nhận ${stepKey.toUpperCase()} cho ${targetStaff.name}!`
        : `Đã mở lại ${stepKey.toUpperCase()} cho ${targetStaff.name}.`
    );
  };

  const handleBulkApproveDeptStep3 = () => {
    const { deptObj, allMembersReady } = deptQuarterReadiness;
    if (currentUser.id !== 'ADMIN' && currentUser.id !== 101 && currentUser.id !== deptObj.phtId) {
      showToast('Chỉ Phó Hiệu trưởng phụ trách tổ hoặc Hiệu trưởng mới có quyền thẩm định cả tổ.', 'error');
      return;
    }
    if (!allMembersReady && currentUser.id !== 'ADMIN') {
      showToast(
        'Chưa thể thẩm định toàn bộ tổ: vẫn còn thành viên chưa hoàn thành Tự đánh giá (Bước 1) hoặc Tổ trưởng chưa chấm (Bước 2).',
        'error'
      );
      return;
    }
    const stamp = { by: currentUser.name, at: new Date().toLocaleString('vi-VN') };
    setAppData((prev) => {
      const updatedStaff = { ...prev.staff };
      Object.keys(updatedStaff).forEach((k) => {
        const st = updatedStaff[k];
        if (st.dept === deptObj.id && !st.isPrincipal && !st.isVicePrincipal) {
          const q = st.quarters[selectedQuarter];
          if (!q.approvals?.step4) {
            updatedStaff[k] = {
              ...st,
              quarters: {
                ...st.quarters,
                [selectedQuarter]: {
                  ...q,
                  approvals: { ...q.approvals, step3: stamp },
                },
              },
            };
          }
        }
      });
      return { ...prev, staff: updatedStaff };
    });
    appendLog(currentUser, `Thẩm định Bước 3 toàn bộ ${deptObj.name} (${selectedQuarter})`);
    showToast(`Đã xác nhận thẩm định Bước 3 cho toàn bộ thành viên ${deptObj.name} (${selectedQuarter})!`);
  };

  // Phân tích dữ liệu nhập ngược từ file Word BM 03 (.docx, .doc HTML, Copy-Paste)
  const parseBM03FromRows = (rows, sourcePref = bm03ImportSource) => {
    const matched = [];
    const preferEval =
      sourcePref === 'eval' || (sourcePref === 'auto' && canEditEval);

    quarterObj.tasks.forEach((t) => {
      const codeUpper = String(t.code).trim().toUpperCase();
      let foundRow = null;
      let codeIdx = -1;

      for (let r = 0; r < rows.length; r++) {
        const row = rows[r];
        const exactIdx = row.findIndex(
          (cell) => String(cell).trim().toUpperCase() === codeUpper
        );
        if (exactIdx !== -1) {
          foundRow = row;
          codeIdx = exactIdx;
          break;
        }
        const looseIdx = row.findIndex((cell) =>
          String(cell).toUpperCase().includes(codeUpper)
        );
        if (looseIdx !== -1) {
          foundRow = row;
          codeIdx = looseIdx;
          break;
        }
      }

      if (!foundRow || codeIdx === -1) return;

      const isValidPct = (n) => n !== null && n >= 0 && n <= 100;

      if (foundRow.length >= codeIdx + 7) {
        const sSL = parseNumVN(foundRow[codeIdx + 4]);
        const sCL = parseNumVN(foundRow[codeIdx + 5]);
        const sTD = parseNumVN(foundRow[codeIdx + 6]);
        const hasSelf = isValidPct(sSL) || isValidPct(sCL) || isValidPct(sTD);

        const eSL = foundRow.length > codeIdx + 8 ? parseNumVN(foundRow[codeIdx + 8]) : null;
        const eCL = foundRow.length > codeIdx + 9 ? parseNumVN(foundRow[codeIdx + 9]) : null;
        const eTD = foundRow.length > codeIdx + 10 ? parseNumVN(foundRow[codeIdx + 10]) : null;
        const hasEval = isValidPct(eSL) || isValidPct(eCL) || isValidPct(eTD);

        let picked = null;
        let pickedFrom = '';
        if (sourcePref === 'self' && hasSelf) {
          picked = [sSL ?? 0, sCL ?? 0, sTD ?? 0];
          pickedFrom = 'Tự chấm';
        } else if (sourcePref === 'eval' && hasEval) {
          picked = [eSL ?? 0, eCL ?? 0, eTD ?? 0];
          pickedFrom = 'Người ĐG';
        } else if (sourcePref === 'auto') {
          if (preferEval && hasEval) {
            picked = [eSL ?? 0, eCL ?? 0, eTD ?? 0];
            pickedFrom = 'Người ĐG';
          } else if (hasSelf) {
            picked = [sSL ?? 0, sCL ?? 0, sTD ?? 0];
            pickedFrom = 'Tự chấm';
          } else if (hasEval) {
            picked = [eSL ?? 0, eCL ?? 0, eTD ?? 0];
            pickedFrom = 'Người ĐG';
          }
        }

        if (picked) {
          const sl = Math.max(0, Math.min(100, picked[0]));
          const cl = Math.max(0, Math.min(100, picked[1]));
          const td = Math.max(0, Math.min(100, picked[2]));
          const kpi = round2(sl * 0.2 + cl * 0.65 + td * 0.15);
          const pts = round2(((Number(t.assignedPoints) || 0) * kpi) / 100);
          matched.push({
            taskId: t.id,
            code: t.code,
            name: t.name,
            sl,
            cl,
            td,
            kpi,
            pts,
            pickedFrom,
          });
          return;
        }
      }

      const joinedAfter = foundRow.slice(codeIdx).join(' ');
      const afterCode = joinedAfter.slice(
        joinedAfter.toUpperCase().indexOf(codeUpper) + codeUpper.length
      );
      const nums = (afterCode.match(/\b\d+(?:[.,]\d+)?\b/g) || [])
        .map((n) => parseNumVN(n))
        .filter((n) => isValidPct(n));
      if (nums.length >= 3) {
        const sl = nums[nums.length - 3];
        const cl = nums[nums.length - 2];
        const td = nums[nums.length - 1];
        const kpi = round2(sl * 0.2 + cl * 0.65 + td * 0.15);
        const pts = round2(((Number(t.assignedPoints) || 0) * kpi) / 100);
        matched.push({
          taskId: t.id,
          code: t.code,
          name: t.name,
          sl,
          cl,
          td,
          kpi,
          pts,
          pickedFrom: 'Văn bản',
        });
      }
    });

    setBm03PreviewRows(matched);
  };

  const parseBM03Text = (rawText, sourcePref = bm03ImportSource) => {
    const rows = /<table|<tr/i.test(String(rawText || ''))
      ? extractRowsFromHtmlString(rawText)
      : extractRowsFromPlainText(rawText);
    setBm03ParsedRows(rows);
    parseBM03FromRows(rows, sourcePref);
  };

  const applyBM03Import = () => {
    if (bm03PreviewRows.length === 0) {
      showToast('Chưa nhận diện được dòng điểm hợp lệ nào từ dữ liệu đã nạp.', 'error');
      return;
    }
    const targetFieldPrefix = canEditEval ? 'eval' : 'self';
    setIsDirty(true);
    setAppData((prev) => {
      const st = prev.staff[targetStaff.id];
      const q = st.quarters[selectedQuarter];
      return {
        ...prev,
        staff: {
          ...prev.staff,
          [targetStaff.id]: {
            ...st,
            quarters: {
              ...st.quarters,
              [selectedQuarter]: {
                ...q,
                tasks: q.tasks.map((t) => {
                  const m = bm03PreviewRows.find((r) => r.taskId === t.id);
                  if (!m) return t;
                  return {
                    ...t,
                    [`${targetFieldPrefix}SL`]: m.sl,
                    [`${targetFieldPrefix}CL`]: m.cl,
                    [`${targetFieldPrefix}TD`]: m.td,
                  };
                }),
              },
            },
          },
        },
      };
    });
    setBm03ImportModal(false);
    setBm03PasteText('');
    setBm03ParsedRows([]);
    setBm03FileName('');
    setBm03ImportError('');
    setBm03PreviewRows([]);
    appendLog(currentUser, `Nhập điểm từ file BM 03 (${selectedQuarter}) cho ${targetStaff.name}`);
    showToast(`Đã nhập thành công ${bm03PreviewRows.length} đầu việc từ Biểu mẫu 03!`);
  };

  // Phân tích dữ liệu nhập ngược từ file Word BM 07 (.docx, .doc HTML, Copy-Paste)
  const parseBM07FromRows = (rows) => {
    const isEvalMode = currentUser.id === 'ADMIN' || canDirectEvaluate(currentUser, targetStaff);
    const matched = [];
    GENERAL_CRITERIA_30.forEach((g) => {
      const codeLower = g.id.toLowerCase();
      const foundRow = rows.find((row) =>
        row.some((cell) => String(cell).trim().toLowerCase() === codeLower)
      );
      if (!foundRow) return;
      const codeIdx = foundRow.findIndex(
        (cell) => String(cell).trim().toLowerCase() === codeLower
      );
      if (foundRow.length >= codeIdx + 5) {
        const selfVal = parseNumVN(foundRow[codeIdx + 4]);
        const evalVal = foundRow.length > codeIdx + 6 ? parseNumVN(foundRow[codeIdx + 6]) : null;
        const okSelf = selfVal !== null && selfVal >= 0 && selfVal <= g.max;
        const okEval = evalVal !== null && evalVal >= 0 && evalVal <= g.max;
        const picked = isEvalMode
          ? okEval
            ? evalVal
            : okSelf
            ? selfVal
            : null
          : okSelf
          ? selfVal
          : okEval
          ? evalVal
          : null;
        if (picked !== null) {
          matched.push({ id: g.id, name: g.name, max: g.max, val: picked });
          return;
        }
      }
      const nums = foundRow
        .slice(codeIdx + 2)
        .map((c) => parseNumVN(c))
        .filter((n) => n !== null && n >= 0 && n <= g.max);
      if (nums.length > 0) {
        matched.push({ id: g.id, name: g.name, max: g.max, val: nums[nums.length - 1] });
      }
    });
    setBm07PreviewRows(matched);
  };

  const parseBM07Text = (rawText) => {
    const rows = /<table|<tr/i.test(String(rawText || ''))
      ? extractRowsFromHtmlString(rawText)
      : extractRowsFromPlainText(rawText);
    parseBM07FromRows(rows);
  };

  const applyBM07Import = () => {
    if (bm07PreviewRows.length === 0) {
      showToast('Chưa nhận diện được dòng điểm hợp lệ nào từ Biểu mẫu 07.', 'error');
      return;
    }
    const isEvalMode = currentUser.id === 'ADMIN' || canDirectEvaluate(currentUser, targetStaff);
    const modeKey = isEvalMode ? 'eval' : 'self';
    setIsDirty(true);
    setAppData((prev) => {
      const st = prev.staff[targetStaff.id];
      const nextG = { ...st.generalScores };
      bm07PreviewRows.forEach((r) => {
        nextG[r.id] = { ...(nextG[r.id] || { self: 0, eval: 0 }), [modeKey]: r.val };
      });
      return {
        ...prev,
        staff: {
          ...prev.staff,
          [targetStaff.id]: { ...st, generalScores: nextG },
        },
      };
    });
    setBm07ImportModal(false);
    setBm07PasteText('');
    setBm07ImportError('');
    setBm07PreviewRows([]);
    appendLog(currentUser, `Nhập điểm từ file BM 07 cho ${targetStaff.name}`);
    showToast(`Đã nhập ${bm07PreviewRows.length} tiêu chí chung từ Biểu mẫu 07!`);
  };

  // Phân tích dữ liệu nhập ngược từ file Word TC-06 (.docx, .doc HTML, Copy-Paste)
  const parseTC06FromRows = (rows) => {
    const deptInfo = DEPARTMENTS.find((d) => d.id === selectedOrgId) || DEPARTMENTS[0];
    const isEvalOrg =
      currentUser.id === 'ADMIN' || currentUser.id === 101 || currentUser.id === deptInfo.phtId;
    const matched = [];
    ORG_CRITERIA_25.forEach((c) => {
      const codeUpper = c.id.toUpperCase();
      const foundRow = rows.find((row) =>
        row.some((cell) => String(cell).trim().toUpperCase() === codeUpper)
      );
      if (!foundRow) return;
      const codeIdx = foundRow.findIndex(
        (cell) => String(cell).trim().toUpperCase() === codeUpper
      );
      if (foundRow.length >= codeIdx + 4) {
        const sLv = parseNumVN(foundRow[codeIdx + 3]);
        const eLv = foundRow.length > codeIdx + 5 ? parseNumVN(foundRow[codeIdx + 5]) : null;
        const okS = sLv !== null && Number.isInteger(sLv) && sLv >= 0 && sLv <= 4;
        const okE = eLv !== null && Number.isInteger(eLv) && eLv >= 0 && eLv <= 4;
        const picked = isEvalOrg
          ? okE
            ? eLv
            : okS
            ? sLv
            : null
          : okS
          ? sLv
          : okE
          ? eLv
          : null;
        if (picked !== null) {
          matched.push({ id: c.id, name: c.name, level: picked });
          return;
        }
      }
      const lvs = foundRow
        .slice(codeIdx + 2)
        .map((v) => parseNumVN(v))
        .filter((n) => n !== null && Number.isInteger(n) && n >= 0 && n <= 4);
      if (lvs.length > 0) {
        matched.push({ id: c.id, name: c.name, level: lvs[lvs.length - 1] });
      }
    });
    setTc06PreviewRows(matched);
  };

  const parseTC06Text = (rawText) => {
    const rows = /<table|<tr/i.test(String(rawText || ''))
      ? extractRowsFromHtmlString(rawText)
      : extractRowsFromPlainText(rawText);
    parseTC06FromRows(rows);
  };

  const applyTC06Import = () => {
    if (tc06PreviewRows.length === 0) {
      showToast('Chưa nhận diện được mức điểm 0–4 hợp lệ nào từ Mẫu TC-06.', 'error');
      return;
    }
    const deptInfo = DEPARTMENTS.find((d) => d.id === selectedOrgId) || DEPARTMENTS[0];
    const isEvalOrg =
      currentUser.id === 'ADMIN' || currentUser.id === 101 || currentUser.id === deptInfo.phtId;
    const fieldKey = isEvalOrg ? 'evalLevel' : 'selfLevel';
    setIsDirty(true);
    setAppData((prev) => {
      const cur = prev?.orgEvaluations?.[selectedOrgId] || createDefaultOrgEval(deptInfo);
      const nextScores = { ...cur.scores };
      tc06PreviewRows.forEach((r) => {
        nextScores[r.id] = { ...(nextScores[r.id] || {}), [fieldKey]: r.level };
      });
      return {
        ...prev,
        orgEvaluations: {
          ...(prev.orgEvaluations || {}),
          [selectedOrgId]: { ...cur, scores: nextScores },
        },
      };
    });
    setTc06ImportModal(false);
    setTc06PasteText('');
    setTc06ImportError('');
    setTc06PreviewRows([]);
    appendLog(currentUser, `Nhập điểm từ file TC-06 cho ${deptInfo.name}`);
    showToast(`Đã nhập ${tc06PreviewRows.length} tiêu chí đánh giá Tổ từ Mẫu TC-06!`);
  };

  const qTotalAssigned = round2(
    quarterObj.tasks.reduce((sum, t) => sum + (Number(t.assignedPoints) || 0), 0)
  );
  const qTotalSelf = calcQuarterTotal(quarterObj.tasks, 'self');
  const qTotalEval = calcQuarterTotal(quarterObj.tasks, 'eval');

  // ==========================================================================
  // GIAO DIỆN CHÍNH SAU KHI ĐĂNG NHẬP
  // ==========================================================================
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 pb-12">
      {/* TOAST THÔNG BÁO */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-2xl shadow-xl border text-xs font-bold flex items-center gap-2 ${
            toast.type === 'error'
              ? 'bg-red-900 text-white border-red-700'
              : toast.type === 'info'
              ? 'bg-blue-900 text-white border-blue-700'
              : 'bg-emerald-900 text-white border-emerald-700'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
          <span>{toast.msg}</span>
        </div>
      )}

      {/* HEADER TRƯỜNG THPT NAM TRỰC */}
      <header className="bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 text-white border-b-2 border-emerald-400 shadow-lg sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs sm:text-sm font-bold text-white/90 uppercase">
                  HỆ THỐNG TIÊU CHÍ &amp; ĐÁNH GIÁ VIÊN CHỨC —
                </span>
                <span className="text-base sm:text-xl font-black text-emerald-400 tracking-wide uppercase">
                  TRƯỜNG THPT NAM TRỰC
                </span>
              </div>
              <div className="text-[11px] text-slate-300 mt-0.5">
                Đang đăng nhập: <b className="text-amber-300">{currentUser.name}</b> ({currentUser.role})
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={exportUserGuideWord}
              className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold flex items-center gap-1"
            >
              <HelpCircle className="w-3.5 h-3.5 text-amber-300" />
              Hướng dẫn (.doc)
            </button>
            <button
              onClick={handlePullFromCloud}
              disabled={cloudLoading}
              className="px-2.5 py-1.5 rounded-xl bg-blue-700 hover:bg-blue-600 text-white text-xs font-bold flex items-center gap-1"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${cloudLoading ? 'animate-spin' : ''}`} />
              Tải từ Cloud
            </button>
            <button
              onClick={handlePushToCloud}
              disabled={cloudLoading}
              className="px-2.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1"
            >
              <Cloud className="w-3.5 h-3.5" />
              Đẩy lên Cloud
            </button>
            {currentUser.id !== 'ADMIN' && (
              <button
                onClick={() => {
                  setPwForm({ oldPw: '', newPw: '', confirmPw: '' });
                  setChangePwModal(true);
                }}
                className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-amber-400/40 text-amber-300 text-xs font-bold flex items-center gap-1"
              >
                <KeyRound className="w-3.5 h-3.5" />
                Đổi MK
              </button>
            )}
            <button
              onClick={() => {
                appendLog(currentUser, 'Đăng xuất khỏi hệ thống');
                setCurrentUserId(null);
              }}
              className="px-2.5 py-1.5 rounded-xl bg-red-900/70 hover:bg-red-800 border border-red-400/30 text-red-100 text-xs font-bold flex items-center gap-1"
            >
              <LogOut className="w-3.5 h-3.5" />
              Thoát
            </button>
          </div>
        </div>

        {/* THANH MENU 07 PHÂN HỆ */}
        <div className="bg-slate-900/90 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap gap-1.5">
            {[
              { id: 'overview', label: '1. Tổng quan & Quy chế', icon: BookOpen },
              { id: 'kpi', label: '2. KPI Quý (BM 02 & 03)', icon: ClipboardCheck },
              { id: 'annual', label: '3. Xếp loại Năm (BM 01 & 07)', icon: Award },
              { id: 'orgs', label: '4. Đánh giá 07 Tổ (TC-01..06)', icon: Building2 },
              { id: 'exports', label: '5. Xuất Biểu mẫu Word', icon: FileText },
              { id: 'admin', label: '6. Hồ sơ & Cloud', icon: Users },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                    activeTab === tab.id
                      ? 'bg-emerald-500 text-slate-950 shadow'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}

            {(currentUser.id === 'ADMIN' || currentUser.id === 101) && (
              <button
                onClick={() => setActiveTab('logs')}
                className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                  activeTab === 'logs'
                    ? 'bg-amber-400 text-slate-950 shadow'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-400/40 hover:bg-amber-500/30'
                }`}
              >
                <History className="w-3.5 h-3.5" />
                7. Nhật ký Admin
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-6 space-y-6">
        {/* ================================================================== */}
        {/* PHÂN HỆ 1: TỔNG QUAN & QUY CHẾ ĐÁNH GIÁ TRƯỜNG THPT NAM TRỰC       */}
        {/* ================================================================== */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900 uppercase">
                    TỔNG QUAN HỆ THỐNG ĐÁNH GIÁ VIÊN CHỨC — NĂM HỌC 2026 – 2027
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Áp dụng Quy chế số 243/QĐ-THPTNT ngày 26/11/2026, Nghị định 233/2026/NĐ-CP, Quy định 227-QĐ/TW và Thông tư 99/2026/TT-BGDĐT
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(isGlobalViewer || currentUser.isVicePrincipal || currentUser.isHead) && (
                    <button
                      onClick={exportPositionCatalogsWord}
                      className="px-3.5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                    >
                      <Download className="w-4 h-4" />
                      Tải 16 Danh mục VTVL (.doc)
                    </button>
                  )}
                  <button
                    onClick={() => setActiveTab('kpi')}
                    className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                  >
                    <ClipboardCheck className="w-4 h-4" />
                    Vào chấm điểm KPI Quý →
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200">
                  <div className="text-xs font-bold text-blue-700">Quy mô nhân sự</div>
                  <div className="text-2xl font-black text-blue-950 mt-1">84 CBGVNV</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">07 Tổ • 33 lớp (1.448 HS)</div>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
                  <div className="text-xs font-bold text-emerald-700">Cấu trúc 06 Trục (Mục B)</div>
                  <div className="text-2xl font-black text-emerald-950 mt-1">70,00 điểm</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">T1:25 • T2:10 • T3:10 • T4:10 • T5:8 • T6:7</div>
                </div>
                <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200">
                  <div className="text-xs font-bold text-indigo-700">Tiêu chí chung (Mục A)</div>
                  <div className="text-2xl font-black text-indigo-950 mt-1">30,00 điểm</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">03 Nhóm (10đ + 10đ + 10đ = 30đ)</div>
                </div>
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
                  <div className="text-xs font-bold text-amber-800">Công thức KPI công việc</div>
                  <div className="text-sm font-black text-amber-950 mt-1.5">
                    SL×20% + CL×65% + TĐ×15%
                  </div>
                  <div className="text-[11px] text-slate-600 mt-1">Vượt: 100% • Đạt: 90%</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="font-extrabold text-slate-900">1. Phạm vi hiển thị dữ liệu bảo mật</div>
                  <p className="text-slate-600">
                    Mỗi CBGVNV khi đăng nhập chỉ xem được hồ sơ đánh giá cá nhân của mình và bảng tổng hợp, biên bản của Tổ mình.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="font-extrabold text-slate-900">2. Thẩm định của Phó Hiệu trưởng</div>
                  <p className="text-slate-600">
                    PHT trực tiếp chấm điểm Tổ trưởng của 03 tổ phụ trách và mở khóa thẩm định toàn bộ Tổ khi 100% thành viên đã đánh giá xong.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="font-extrabold text-slate-900">3. Lưu trữ Biên bản &amp; Tổng hợp</div>
                  <p className="text-slate-600">
                    Hỗ trợ xuất trực tiếp tệp Word (.doc) Biên bản họp &amp; Bảng tổng hợp đánh giá Tổ sau mỗi Quý và cuối Năm học.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* PHÂN HỆ 2: THEO DÕI & CHẤM ĐIỂM KPI QUÝ (BM 02 & BM 03)            */}
        {/* ================================================================== */}
        {activeTab === 'kpi' && (
          <div className="space-y-5">
            {/* Bộ chọn Hồ sơ, Tổ, Quý và nút Xuất/Nhập Word */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                    1. Tổ chuyên môn / Văn phòng
                  </label>
                  <select
                    value={selectedDeptFilter}
                    disabled={visibleDepartments.length <= 1}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSelectedDeptFilter(val);
                      const list =
                        val === 'ALL'
                          ? visibleStaffArray
                          : visibleStaffArray.filter((s) => s.dept === val);
                      if (list.length > 0) setSelectedStaffId(list[0].id);
                    }}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-semibold disabled:opacity-90"
                  >
                    {isGlobalViewer && (
                      <option value="ALL">Toàn Trường (07 Tổ — 84 CBGVNV)</option>
                    )}
                    {visibleDepartments.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                    2. Hồ sơ Viên chức / Người lao động
                  </label>
                  <select
                    value={selectedStaffId}
                    disabled={filteredStaffForSelect.length <= 1}
                    onChange={(e) => setSelectedStaffId(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-sm font-bold text-blue-900 disabled:bg-slate-50"
                  >
                    {filteredStaffForSelect.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} — {s.role}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                    3. Kỳ đánh giá theo Quý
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { id: 'Q1', label: 'Quý I (9–11/26)' },
                      { id: 'Q2', label: 'Quý II (12–2/27)' },
                      { id: 'Q3', label: 'Quý III (3–5/27)' },
                    ].map((q) => (
                      <button
                        key={q.id}
                        onClick={() => setSelectedQuarter(q.id)}
                        className={`py-2 px-2 rounded-xl text-xs font-bold border transition ${
                          selectedQuarter === q.id
                            ? 'bg-blue-700 text-white border-blue-700 shadow'
                            : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        {q.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Thông báo phạm vi quyền hạn cho Phó Hiệu trưởng */}
              {currentUser.isVicePrincipal && !targetStaff.isHead && targetStaff.id !== currentUser.id && (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-950">
                  <b>Lưu ý thẩm quyền Phó Hiệu trưởng:</b> PHT chỉ trực tiếp chấm điểm cá nhân cho <b>Tổ trưởng</b>. Đối với thành viên trong tổ, PHT kiểm tra minh chứng và thực hiện <b>Thẩm định toàn bộ Tổ (Bước 3)</b> sau khi 100% thành viên đã tự đánh giá và Tổ trưởng đã chấm điểm xong.
                </div>
              )}

              {/* Thanh tiến độ thẩm định cả Tổ dành cho Phó Hiệu trưởng / Hiệu trưởng / Tổ trưởng */}
              {(currentUser.isVicePrincipal || currentUser.isHead || isGlobalViewer) && (
                <div className="p-3.5 rounded-xl bg-indigo-50/80 border border-indigo-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="space-y-0.5">
                    <div className="font-extrabold text-indigo-950">
                      Tiến độ đánh giá {deptQuarterReadiness.deptObj.name} ({selectedQuarter}):{' '}
                      <span className="text-blue-700">
                        Tự chấm (B1): {deptQuarterReadiness.selfDone}/{deptQuarterReadiness.total}
                      </span>{' '}
                      •{' '}
                      <span className="text-emerald-700">
                        Tổ trưởng/PHT chấm (B2): {deptQuarterReadiness.evalDone}/{deptQuarterReadiness.total}
                      </span>
                    </div>
                    {!deptQuarterReadiness.allMembersReady ? (
                      <div className="text-[11px] text-amber-800">
                        Chưa hoàn tất đánh giá:{' '}
                        {deptQuarterReadiness.pendingSelf.length > 0 && (
                          <span>
                            Chưa tự chấm ({deptQuarterReadiness.pendingSelf.slice(0, 4).join(', ')}
                            {deptQuarterReadiness.pendingSelf.length > 4 ? '...' : ''});{' '}
                          </span>
                        )}
                        {deptQuarterReadiness.pendingEval.length > 0 && (
                          <span>
                            Chưa chấm B2 ({deptQuarterReadiness.pendingEval.slice(0, 4).join(', ')}
                            {deptQuarterReadiness.pendingEval.length > 4 ? '...' : ''})
                          </span>
                        )}
                      </div>
                    ) : (
                      <div className="text-[11px] text-emerald-800 font-semibold">
                        ✓ 100% thành viên trong tổ đã hoàn thành tự đánh giá &amp; chấm điểm Bước 2 — Đủ điều kiện PHT thẩm định cả tổ!
                      </div>
                    )}
                  </div>

                  {(currentUser.isVicePrincipal || isGlobalViewer) && (
                    <button
                      type="button"
                      onClick={handleBulkApproveDeptStep3}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow transition ${
                        deptQuarterReadiness.allMembersReady || currentUser.id === 'ADMIN'
                          ? 'bg-indigo-700 hover:bg-indigo-800 text-white'
                          : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      <ShieldCheck className="w-4 h-4" />
                      Thẩm định toàn bộ {deptQuarterReadiness.deptObj.name} (Bước 3)
                    </button>
                  )}
                </div>
              )}

              {/* Thông tin phân công & Xuất biểu mẫu cá nhân + Tổng hợp/Biên bản Quý của Tổ */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="space-y-1">
                  <div>
                    <span className="font-bold text-slate-900">{targetStaff.name}</span> •{' '}
                    <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold">
                      {targetStaff.code}
                    </span>{' '}
                    • Danh mục:{' '}
                    <span className="font-bold text-indigo-700">
                      {POSITION_CATALOGS.find((c) => c.id === targetStaff.catalogId)?.title || targetStaff.catalogId}
                    </span>
                  </div>
                  <div className="text-slate-600">
                    <b>Phân công:</b> {targetStaff.teachingLoad} — <i>{targetStaff.specialTask}</i>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {canExportPersonalForm(targetStaff) && (
                    <>
                      <button
                        onClick={() => exportBM02Word(targetStaff, selectedQuarter)}
                        className="px-3 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-300 text-indigo-900 font-bold text-xs flex items-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        BM 02 Cá nhân (.doc)
                      </button>
                      <button
                        onClick={() => exportBM03Word(targetStaff, selectedQuarter)}
                        className="px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-300 text-blue-900 font-bold text-xs flex items-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        BM 03 Cá nhân (.doc)
                      </button>
                    </>
                  )}
                  {canExportOrgForms(targetStaff.dept) && (
                    <>
                      <button
                        onClick={() => exportQuarterlyOrgSummaryWord(targetStaff.dept, selectedQuarter)}
                        className="px-3 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-300 text-teal-900 font-bold text-xs flex items-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Bảng Tổng hợp Tổ {selectedQuarter} (.doc)
                      </button>
                      <button
                        onClick={() => exportQuarterlyOrgMinutesWord(targetStaff.dept, selectedQuarter)}
                        className="px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-950 font-bold text-xs flex items-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Biên bản họp Tổ {selectedQuarter} (.doc)
                      </button>
                    </>
                  )}
                  {(canEditSelf || canEditEval) && (
                    <button
                      onClick={() => setBm03ImportModal(true)}
                      className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Nhập từ file BM 03
                    </button>
                  )}
                </div>
              </div>

              {/* Thanh Phê duyệt 4 giai đoạn (Chỉ hiển thị nút thao tác đúng thẩm quyền người đăng nhập) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {[
                  {
                    key: 'step1',
                    title: '1. Viên chức tự chấm',
                    btnLabel: '✓ Xác nhận tự chấm',
                    ownerHint: 'Thẩm quyền: Viên chức tự xác nhận',
                  },
                  {
                    key: 'step2',
                    title: '2. Cấp trên trực tiếp chấm',
                    btnLabel: '✓ Xác nhận chấm điểm',
                    ownerHint: 'Thẩm quyền: Cấp trên trực tiếp',
                  },
                  {
                    key: 'step3',
                    title: '3. Lãnh đạo phụ trách thẩm định',
                    btnLabel: '✓ Xác nhận thẩm định',
                    ownerHint: 'Thẩm quyền: PHT/HT phụ trách',
                  },
                  {
                    key: 'step4',
                    title: '4. Hiệu trưởng duyệt & khóa sổ',
                    btnLabel: '✓ Duyệt & khóa sổ',
                    ownerHint: 'Thẩm quyền: Hiệu trưởng',
                  },
                ].map((st) => {
                  const info = quarterObj.approvals?.[st.key];
                  const isAdmin = currentUser.id === 'ADMIN';
                  const isPrincipal = currentUser.id === 101;
                  const hasStepAuthority =
                    (st.key === 'step1' && (isAdmin || currentUser.id === targetStaff.id)) ||
                    (st.key === 'step2' && (isAdmin || canDirectEvaluate(currentUser, targetStaff))) ||
                    (st.key === 'step3' && (isAdmin || canApproveStep3(currentUser, targetStaff))) ||
                    (st.key === 'step4' && (isAdmin || isPrincipal));

                  const lockedByStep4 = isQuarterLocked && st.key !== 'step4' && !isAdmin;
                  const waitingStep12 =
                    st.key === 'step3' &&
                    !info &&
                    !isAdmin &&
                    (!quarterObj.approvals?.step1 || !quarterObj.approvals?.step2);

                  return (
                    <div
                      key={st.key}
                      className={`p-3 rounded-xl border text-xs flex flex-col justify-between gap-2 ${
                        info
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                          : hasStepAuthority
                          ? 'bg-blue-50/40 border-blue-200 text-slate-800'
                          : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      <div className="font-extrabold">{st.title}</div>
                      {info ? (
                        <div className="text-[11px] text-emerald-800">
                          ✓ <b>{info.by}</b> ({info.at})
                        </div>
                      ) : (
                        <div className="text-[11px] text-slate-400">Chưa xác nhận</div>
                      )}

                      {!hasStepAuthority ? (
                        <div className="w-full py-1.5 px-2 rounded-lg bg-slate-100 border border-slate-200 text-slate-500 text-center text-[11px] font-semibold">
                          {st.ownerHint}
                        </div>
                      ) : lockedByStep4 ? (
                        <div className="w-full py-1.5 px-2 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-center text-[11px] font-bold flex items-center justify-center gap-1">
                          <Lock className="w-3 h-3" /> Đã khóa sổ Bước 4
                        </div>
                      ) : waitingStep12 ? (
                        <div className="w-full py-1.5 px-2 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-center text-[11px] font-semibold">
                          Chờ xong Bước 1 &amp; Bước 2
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleToggleApproval(st.key)}
                          className={`w-full py-1.5 rounded-lg font-bold text-[11px] transition ${
                            info
                              ? 'bg-white border border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                              : 'bg-blue-700 text-white hover:bg-blue-800 shadow-sm'
                          }`}
                        >
                          {info ? 'Hủy xác nhận / Mở lại' : st.btnLabel}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* BẢNG CHẤM ĐIỂM KPI QUÝ (BIỂU MẪU 03) */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-4 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-extrabold uppercase">
                    BẢNG THEO DÕI &amp; TÍNH ĐIỂM KPI {selectedQuarter} — {targetStaff.name}
                  </h3>
                  <div className="text-[11px] text-slate-300">
                    Tổng điểm giao: <b className={qTotalAssigned === 70 ? 'text-emerald-400' : 'text-amber-300'}>{qTotalAssigned.toFixed(2)}/70.00đ</b> • Tự chấm: <b className="text-sky-300">{qTotalSelf.toFixed(2)}đ</b> • Người ĐG chấm: <b className="text-emerald-300">{qTotalEval.toFixed(2)}đ</b> ({getQuarterRankFull(qTotalEval > 0 ? qTotalEval : qTotalSelf)})
                  </div>
                </div>
                {isQuarterLocked && (
                  <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400 text-amber-300 text-xs font-bold flex items-center gap-1">
                    <Lock className="w-3.5 h-3.5" /> Đã khóa sổ bởi Hiệu trưởng
                  </span>
                )}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-2.5 text-center w-10">TT</th>
                      <th className="p-2.5 w-20">Trục / Mã</th>
                      <th className="p-2.5 min-w-[230px]">Sản phẩm, công việc giao</th>
                      <th className="p-2.5 text-center w-20">Điểm giao</th>
                      <th className="p-2.5 w-44">Minh chứng trực tuyến</th>
                      <th className="p-2.5 text-center bg-blue-50/70 w-44">Viên chức tự chấm (SL/CL/TĐ %)</th>
                      <th className="p-2.5 text-center bg-emerald-50/70 w-44">Người ĐG chấm (SL/CL/TĐ %)</th>
                      <th className="p-2.5 text-center w-28">Kết quả đạt</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {quarterObj.tasks.map((t, idx) => {
                      const selfRes = calcTaskKPI(t, 'self');
                      const evalRes = calcTaskKPI(t, 'eval');
                      const hasEvidence =
                        Boolean(t.evidenceNote?.trim()) || (t.evidenceFiles || []).length > 0;
                      return (
                        <tr key={t.id} className="hover:bg-slate-50/80 align-top">
                          <td className="p-2.5 text-center font-bold">{idx + 1}</td>
                          <td className="p-2.5">
                            <span className="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 font-extrabold text-[10px]">
                              {t.axis}
                            </span>
                            <div className="font-mono font-bold text-slate-700 mt-1">{t.code}</div>
                          </td>
                          <td className="p-2.5 space-y-1">
                            <div className="font-bold text-slate-900">{t.name}</div>
                            <div className="text-[11px] text-slate-500">
                              <b>SL:</b> {t.quantity} • <b>Hạn:</b> {t.deadline}
                            </div>
                          </td>
                          <td className="p-2.5 text-center">
                            <input
                              type="number"
                              step="0.5"
                              min="0"
                              max="70"
                              disabled={!canEditEval}
                              value={t.assignedPoints}
                              onChange={(e) => handleUpdateAssignedPoints(t.id, e.target.value)}
                              className="w-16 p-1.5 text-center font-extrabold border border-slate-300 rounded-lg bg-white disabled:bg-slate-100"
                            />
                          </td>
                          <td className="p-2.5">
                            <div className="text-[10px] text-slate-500 mb-1 line-clamp-2">
                              {t.evidence}
                            </div>
                            <button
                              type="button"
                              onClick={() => setEvidenceModal({ taskId: t.id })}
                              className={`w-full py-1.5 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 border ${
                                hasEvidence
                                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                                  : 'bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100'
                              }`}
                            >
                              <FileText className="w-3 h-3" />
                              {hasEvidence
                                ? `Đã nộp (${(t.evidenceFiles || []).length} tệp)`
                                : 'Nộp minh chứng'}
                            </button>
                          </td>
                          <td className="p-2.5 bg-blue-50/40">
                            <div className="grid grid-cols-3 gap-1">
                              {['selfSL', 'selfCL', 'selfTD'].map((f) => (
                                <input
                                  key={f}
                                  type="number"
                                  min="0"
                                  max="100"
                                  disabled={!canEditSelf}
                                  value={t[f]}
                                  onChange={(e) => handleUpdateTaskScore(t.id, f, e.target.value)}
                                  className="w-full p-1.5 text-center font-bold border border-blue-300 rounded-lg bg-white disabled:bg-slate-100"
                                />
                              ))}
                            </div>
                          </td>
                          <td className="p-2.5 bg-emerald-50/40">
                            <div className="grid grid-cols-3 gap-1">
                              {['evalSL', 'evalCL', 'evalTD'].map((f) => (
                                <input
                                  key={f}
                                  type="number"
                                  min="0"
                                  max="100"
                                  disabled={!canEditEval}
                                  value={t[f]}
                                  onChange={(e) => handleUpdateTaskScore(t.id, f, e.target.value)}
                                  className="w-full p-1.5 text-center font-bold border border-emerald-300 rounded-lg bg-white disabled:bg-slate-100"
                                />
                              ))}
                            </div>
                          </td>
                          <td className="p-2.5 text-center space-y-0.5">
                            <div className="text-[11px] font-bold text-blue-700">
                              TC: {selfRes.pts.toFixed(2)}đ
                            </div>
                            <div className="text-xs font-extrabold text-emerald-700">
                              ĐG: {evalRes.pts.toFixed(2)}đ
                            </div>
                            <div className="text-[10px] text-slate-500">
                              KPI: {evalRes.kpi.toFixed(1)}%
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* THANH NÚT BẤM LƯU DỮ LIỆU CUỐI BẢNG KPI QUÝ */}
              <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs">
                  {isDirty ? (
                    <span className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 font-bold">
                      ● Có dữ liệu vừa nhập chưa bấm Lưu
                    </span>
                  ) : lastSavedAt ? (
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 font-bold">
                      ✓ Đã lưu dữ liệu lúc {lastSavedAt}
                    </span>
                  ) : (
                    <span className="text-slate-500">
                      Sau khi nhập xong điểm SL% / CL% / TĐ%, bấm nút <b>Lưu dữ liệu</b> để xác nhận lưu.
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleExplicitSave(`KPI ${selectedQuarter} — ${targetStaff.name}`, false)
                    }
                    className="px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 shadow transition"
                  >
                    <Save className="w-4 h-4" />
                    Lưu dữ liệu Quý {selectedQuarter.replace('Q', '')}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleExplicitSave(`KPI ${selectedQuarter} — ${targetStaff.name}`, true)
                    }
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow transition"
                  >
                    <Cloud className="w-4 h-4" />
                    Lưu &amp; Đẩy lên Cloud
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* PHÂN HỆ 3: XẾP LOẠI CUỐI NĂM (BIỂU MẪU 01, 04, 05, 06, 07)         */}
        {/* ================================================================== */}
        {activeTab === 'annual' && (() => {
          const allowSelfA = currentUser.id === 'ADMIN' || currentUser.id === targetStaff.id;
          const allowEvalA = currentUser.id === 'ADMIN' || canDirectEvaluate(currentUser, targetStaff);
          const annualTableList = isGlobalViewer
            ? annualSummaryList.list
            : currentUser.isVicePrincipal
            ? annualSummaryList.list.filter((x) =>
                visibleDepartments.some((d) => d.id === x.dept)
              )
            : annualSummaryList.list.filter((x) => x.dept === currentUser.dept);

          return (
            <div className="space-y-6">
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900">
                      CHẤM TIÊU CHÍ CHUNG CUỐI NĂM (30 ĐIỂM — BIỂU MẪU 07) &amp; TỔNG HỢP XẾP LOẠI
                    </h2>
                    <p className="text-xs text-slate-500">
                      Đang xem hồ sơ: <b>{targetStaff.name}</b> ({targetStaff.role})
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <select
                      value={selectedStaffId}
                      disabled={visibleStaffArray.length <= 1}
                      onChange={(e) => setSelectedStaffId(Number(e.target.value))}
                      className="p-2 rounded-xl border border-slate-300 text-xs font-bold disabled:bg-slate-50"
                    >
                      {visibleStaffArray.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} — {s.role}
                        </option>
                      ))}
                    </select>
                    {canExportPersonalForm(targetStaff) && (
                      <button
                        onClick={() => exportBM07Word(targetStaff)}
                        className="px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-300 text-blue-900 font-bold text-xs flex items-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Xuất BM 07 (.doc)
                      </button>
                    )}
                    {(allowSelfA || allowEvalA) && (
                      <button
                        onClick={() => setBm07ImportModal(true)}
                        className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        Nhập điểm từ file BM 07
                      </button>
                    )}
                    {canExportPersonalForm(targetStaff) && (
                      <button
                        onClick={() => exportBM01Word(targetStaff)}
                        className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 shadow"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Xuất BM 01 (Phiếu xếp loại .doc)
                      </button>
                    )}
                  </div>
                </div>

                <div className="overflow-x-auto max-h-[460px] border border-slate-200 rounded-xl">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-100 font-bold text-slate-700 sticky top-0 border-b border-slate-200">
                      <tr>
                        <th className="p-2.5 text-center w-10">TT</th>
                        <th className="p-2.5">Họ và tên</th>
                        <th className="p-2.5">Tổ công tác</th>
                        <th className="p-2.5 text-center">Nhóm</th>
                        <th className="p-2.5 text-center">B Q.I</th>
                        <th className="p-2.5 text-center">B Q.II</th>
                        <th className="p-2.5 text-center">B Q.III</th>
                        <th className="p-2.5 text-center">B Năm</th>
                        <th className="p-2.5 text-center">A / 30</th>
                        <th className="p-2.5 text-center">Tổng Năm</th>
                        <th className="p-2.5 text-center">Xếp loại</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {annualTableList.map((st, idx) => (
                        <tr key={st.id} className="hover:bg-slate-50">
                          <td className="p-2 text-center">{idx + 1}</td>
                          <td className="p-2 font-bold text-slate-900">{st.name}</td>
                          <td className="p-2 text-slate-600">
                            {DEPARTMENTS.find((d) => d.id === st.dept)?.name}
                          </td>
                          <td className="p-2 text-center font-semibold">
                            {st.group === 0 ? 'HT' : st.group === 4 ? 'HĐLĐ' : `Nhóm ${st.group}`}
                          </td>
                          <td className="p-2 text-center">{st.b1.toFixed(2)}</td>
                          <td className="p-2 text-center">{st.b2.toFixed(2)}</td>
                          <td className="p-2 text-center">{st.b3.toFixed(2)}</td>
                          <td className="p-2 text-center font-bold text-blue-700">{st.bYear.toFixed(2)}</td>
                          <td className="p-2 text-center font-bold text-indigo-700">{st.aScore.toFixed(2)}</td>
                          <td className="p-2 text-center font-extrabold text-slate-900">{st.totalYear.toFixed(2)}</td>
                          <td className="p-2 text-center">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                                st.finalRank === 'Hoàn thành xuất sắc NV'
                                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                                  : st.finalRank === 'Hoàn thành tốt nhiệm vụ'
                                  ? 'bg-emerald-100 text-emerald-900'
                                  : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {st.finalRank}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* BẢNG CHẤM CHI TIẾT TIÊU CHÍ CHUNG 30 ĐIỂM (BIỂU MẪU 07) */}
                <div className="pt-2 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-extrabold text-slate-900">
                      BẢNG CHẤM CHI TIẾT TIÊU CHÍ CHUNG (BIỂU MẪU 07 — TỐI ĐA 30,00 ĐIỂM)
                    </h3>
                    <div className="text-xs font-bold text-indigo-800">
                      Tự chấm: {calcGeneralTotal(targetStaff.generalScores, 'self').toFixed(2)}đ • Người ĐG: {calcGeneralTotal(targetStaff.generalScores, 'eval').toFixed(2)}đ
                    </div>
                  </div>
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-100 font-bold text-slate-700 border-b border-slate-200">
                        <tr>
                          <th className="p-2.5 w-14 text-center">Mã</th>
                          <th className="p-2.5">Nội dung tiêu chí chung (Phụ lục 2 Quy chế 243)</th>
                          <th className="p-2.5 text-center w-20">Tối đa</th>
                          <th className="p-2.5 text-center bg-blue-50 w-28">Tự chấm</th>
                          <th className="p-2.5 text-center bg-emerald-50 w-28">Người ĐG</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {GENERAL_CRITERIA_30.map((g) => {
                          const sc = targetStaff.generalScores?.[g.id] || { self: 0, eval: 0 };
                          const updateGen = (modeKey, rawVal) => {
                            const v = Math.max(0, Math.min(g.max, Number(rawVal) || 0));
                            setIsDirty(true);
                            setAppData((prev) => {
                              const st = prev.staff[targetStaff.id];
                              return {
                                ...prev,
                                staff: {
                                  ...prev.staff,
                                  [targetStaff.id]: {
                                    ...st,
                                    generalScores: {
                                      ...st.generalScores,
                                      [g.id]: { ...(st.generalScores?.[g.id] || { self: 0, eval: 0 }), [modeKey]: round2(v) },
                                    },
                                  },
                                },
                              };
                            });
                          };
                          return (
                            <tr key={g.id} className="hover:bg-slate-50">
                              <td className="p-2 text-center font-mono font-bold">{g.id}</td>
                              <td className="p-2">
                                <div className="text-[10px] text-indigo-600 font-bold">{g.group}</div>
                                <div className="text-slate-800">{g.name}</div>
                              </td>
                              <td className="p-2 text-center font-bold">{g.max.toFixed(2)}</td>
                              <td className="p-2 text-center bg-blue-50/40">
                                <input
                                  type="number"
                                  step="0.25"
                                  min="0"
                                  max={g.max}
                                  disabled={!allowSelfA}
                                  value={sc.self}
                                  onChange={(e) => updateGen('self', e.target.value)}
                                  className="w-20 p-1.5 text-center font-bold border border-blue-300 rounded-lg bg-white disabled:bg-slate-100"
                                />
                              </td>
                              <td className="p-2 text-center bg-emerald-50/40">
                                <input
                                  type="number"
                                  step="0.25"
                                  min="0"
                                  max={g.max}
                                  disabled={!allowEvalA}
                                  value={sc.eval}
                                  onChange={(e) => updateGen('eval', e.target.value)}
                                  className="w-20 p-1.5 text-center font-bold border border-emerald-300 rounded-lg bg-white disabled:bg-slate-100"
                                />
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* THANH LƯU DỮ LIỆU & XUẤT BIỂU MẪU TỔNG HỢP CUỐI NĂM */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {isGlobalViewer && (
                      <div className="text-xs font-bold text-indigo-800 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-200">
                        Trần HTXS ({appData.schoolExcellent25 ? '25%' : '20%'}): Nhóm 1 = {annualSummaryList.quotas[1]} • Nhóm 2 = {annualSummaryList.quotas[2]} • Nhóm 3 = {annualSummaryList.quotas[3]}
                      </div>
                    )}
                    {canExportOrgForms(targetStaff.dept) && (
                      <>
                        <button
                          onClick={() => exportBM04Word(targetStaff.dept)}
                          className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-300 text-blue-900 font-bold text-xs flex items-center gap-1"
                        >
                          <Download className="w-3.5 h-3.5" />
                          BM 04 Tổng hợp Tổ (.doc)
                        </button>
                        <button
                          onClick={() => exportBM05Word(targetStaff.dept)}
                          className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-300 text-indigo-900 font-bold text-xs flex items-center gap-1"
                        >
                          <Download className="w-3.5 h-3.5" />
                          BM 05 Biên bản họp Tổ (.doc)
                        </button>
                      </>
                    )}
                    {canExportSchoolSummaryForms && (
                      <button
                        onClick={exportBM06Word}
                        className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center gap-1 shadow"
                      >
                        <Download className="w-3.5 h-3.5" />
                        BM 06 Toàn Trường (.doc)
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleExplicitSave(`Xếp loại Năm & BM 07 — ${targetStaff.name}`, false)}
                      className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                    >
                      <Save className="w-4 h-4" />
                      Lưu dữ liệu Năm
                    </button>
                    <button
                      type="button"
                      onClick={() => handleExplicitSave(`Xếp loại Năm & BM 07 — ${targetStaff.name}`, true)}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                    >
                      <Cloud className="w-4 h-4" />
                      Lưu &amp; Đẩy lên Cloud
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* ================================================================== */}
        {/* PHÂN HỆ 4: ĐÁNH GIÁ 07 TỔ CHUYÊN MÔN & VĂN PHÒNG (TC-01..06)       */}
        {/* ================================================================== */}
        {activeTab === 'orgs' && (() => {
          const deptInfo = DEPARTMENTS.find((d) => d.id === selectedOrgId) || DEPARTMENTS[0];
          const orgEval = appData?.orgEvaluations?.[selectedOrgId] || createDefaultOrgEval(deptInfo);
          const headObj = allStaffArray.find((s) => s.id === deptInfo.headId);
          const phtObj = allStaffArray.find((s) => s.id === deptInfo.phtId);
          const orgStats = calcOrgStats(selectedOrgId);

          // Kiểm tra thành viên trong tổ đã hoàn thành đánh giá chưa trước khi PHT thẩm định Tổ
          const orgMembers = allStaffArray.filter(
            (s) => s.dept === deptInfo.id && !s.isPrincipal && !s.isVicePrincipal
          );
          const pendingOrgMembers = orgMembers.filter((m) => {
            const q1Done = Boolean(m.quarters?.Q1?.approvals?.step1);
            const gSelfDone = calcGeneralTotal(m.generalScores, 'self') > 0;
            return !q1Done && !gSelfDone;
          });
          const pendingHeadEvalMembers = orgMembers.filter((m) => {
            const q1Eval = Boolean(m.quarters?.Q1?.approvals?.step2);
            const gEvalDone = calcGeneralTotal(m.generalScores, 'eval') > 0;
            return !q1Eval && !gEvalDone;
          });
          const allOrgMembersEvaluated =
            orgMembers.length > 0 &&
            pendingOrgMembers.length === 0 &&
            pendingHeadEvalMembers.length === 0;

          const allowOrgSelf =
            currentUser.id === 'ADMIN' || currentUser.id === deptInfo.headId;
          const isPhtOrHtForOrg =
            currentUser.id === 'ADMIN' ||
            currentUser.id === 101 ||
            currentUser.id === deptInfo.phtId;
          const allowOrgEval =
            currentUser.id === 'ADMIN' || (isPhtOrHtForOrg && allOrgMembersEvaluated);

          const updateOrgField = (patch) => {
            setIsDirty(true);
            setAppData((prev) => {
              const cur = prev?.orgEvaluations?.[selectedOrgId] || createDefaultOrgEval(deptInfo);
              return {
                ...prev,
                orgEvaluations: {
                  ...(prev.orgEvaluations || {}),
                  [selectedOrgId]: { ...cur, ...patch },
                },
              };
            });
          };

          const orgTasksList = deptInfo.id === 'VAN_PHONG' ? ORG_TASKS_VP : ORG_TASKS_CM;

          return (
            <div className="space-y-5">
              {/* Khung tiêu đề, chọn Tổ & Xuất/Nhập Word */}
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900">
                      4. ĐÁNH GIÁ, XẾP LOẠI CHẤT LƯỢNG TỔ CHUYÊN MÔN &amp; TỔ VĂN PHÒNG (PHỤ LỤC 5)
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Tổ trưởng: <b>{headObj?.name}</b> • Lãnh đạo phụ trách thẩm định: <b>{phtObj?.name}</b> • Mức chấm 0–4: Mức 4 (100%), Mức 3 (75%), Mức 2 (50%), Mức 1 (25%), Mức 0 (0%)
                    </p>
                  </div>
                  <select
                    value={selectedOrgId}
                    disabled={visibleDepartments.length <= 1}
                    onChange={(e) => setSelectedOrgId(e.target.value)}
                    className="p-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-bold text-blue-900 disabled:opacity-90"
                  >
                    {visibleDepartments.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Cảnh báo điều kiện thẩm định Tổ của Phó Hiệu trưởng */}
                {isPhtOrHtForOrg && !allOrgMembersEvaluated && (
                  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-950 space-y-1">
                    <div className="font-extrabold">
                      ⏳ Cột Thẩm định của Phó Hiệu trưởng đang tạm khóa (chờ thành viên trong tổ hoàn tất đánh giá):
                    </div>
                    <div>
                      • Thành viên đã tự đánh giá: <b>{orgMembers.length - pendingOrgMembers.length}/{orgMembers.length}</b> người
                      {pendingOrgMembers.length > 0 && (
                        <span> (Chưa tự chấm: {pendingOrgMembers.map((m) => m.name).join(', ')})</span>
                      )}
                    </div>
                    <div>
                      • Tổ trưởng đã chấm điểm: <b>{orgMembers.length - pendingHeadEvalMembers.length}/{orgMembers.length}</b> người
                      {pendingHeadEvalMembers.length > 0 && (
                        <span> (Chưa chấm: {pendingHeadEvalMembers.map((m) => m.name).join(', ')})</span>
                      )}
                    </div>
                  </div>
                )}

                {/* Cụm nút Xuất Word & Nhập ngược từ file Word TC-06 (Chỉ hiển thị theo thẩm quyền cấp Tổ / Lãnh đạo) */}
                {(canExportOrgForms(selectedOrgId) || canExportSchoolSummaryForms) ? (
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-xs font-extrabold text-slate-700 mr-1">Biểu mẫu &amp; Biên bản lưu trữ Tổ:</span>
                      {canExportOrgForms(selectedOrgId) && (
                        <>
                          <button onClick={() => exportTC01Word(selectedOrgId)} className="px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-300 text-blue-900 text-xs font-bold flex items-center gap-1"><Download className="w-3.5 h-3.5" />TC-01</button>
                          <button onClick={() => exportTC03Word(selectedOrgId)} className="px-2.5 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 border border-sky-300 text-sky-900 text-xs font-bold flex items-center gap-1"><Download className="w-3.5 h-3.5" />TC-03</button>
                          <button onClick={() => exportTC04Word(selectedOrgId)} className="px-2.5 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 border border-teal-300 text-teal-900 text-xs font-bold flex items-center gap-1"><Download className="w-3.5 h-3.5" />TC-04</button>
                          <button onClick={() => exportTC06Word(selectedOrgId)} className="px-2.5 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-300 text-indigo-900 text-xs font-bold flex items-center gap-1"><Download className="w-3.5 h-3.5" />TC-06 (.doc)</button>
                          <button onClick={() => exportTC02Word(selectedOrgId)} className="px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center gap-1"><Download className="w-3.5 h-3.5" />TC-02</button>
                          <button onClick={() => exportBM04Word(selectedOrgId)} className="px-2.5 py-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 border border-purple-300 text-purple-900 text-xs font-bold flex items-center gap-1"><Download className="w-3.5 h-3.5" />BM 04 Tổ</button>
                          <button onClick={() => exportBM05Word(selectedOrgId)} className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-300 text-rose-900 text-xs font-bold flex items-center gap-1"><Download className="w-3.5 h-3.5" />BM 05 Biên bản</button>
                        </>
                      )}
                      {canExportSchoolSummaryForms && (
                        <button onClick={exportTC05Word} className="px-2.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-1"><Download className="w-3.5 h-3.5" />TC-05 (07 Tổ)</button>
                      )}
                    </div>
                    {(allowOrgSelf || allowOrgEval) && (
                      <button
                        onClick={() => setTc06ImportModal(true)}
                        className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        Nhập điểm từ file TC-06
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
                    <b>Chế độ xem tiến độ Tổ:</b> Thẩm quyền xuất hồ sơ &amp; biên bản đánh giá Tổ (<code>TC-01</code> đến <code>TC-06</code>, <code>BM 04</code>, <code>BM 05</code>) thuộc <b>Tổ trưởng</b> và <b>Lãnh đạo phụ trách Tổ</b> theo Điều 6 Quy chế 243/QĐ-THPTNT.
                  </div>
                )}

                {/* Chuyển đổi 2 bảng trực tuyến của Tổ */}
                <div className="flex gap-2">
                  <button
                    onClick={() => setOrgSubTab('TC06')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border ${
                      orgSubTab === 'TC06'
                        ? 'bg-blue-700 text-white border-blue-700'
                        : 'bg-slate-50 text-slate-700 border-slate-300'
                    }`}
                  >
                    Bảng 1: Chấm 25 tiêu chí Tổ (Mẫu TC-06 — 100 điểm)
                  </button>
                  <button
                    onClick={() => setOrgSubTab('TC03')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border ${
                      orgSubTab === 'TC03'
                        ? 'bg-blue-700 text-white border-blue-700'
                        : 'bg-slate-50 text-slate-700 border-slate-300'
                    }`}
                  >
                    Bảng 2: Sổ theo dõi 12 nhiệm vụ kế hoạch Tổ (Mẫu TC-03)
                  </button>
                </div>
              </div>

              {/* BẢNG 1: MẪU TC-06 CHẤM 25 TIÊU CHÍ TỔ */}
              {orgSubTab === 'TC06' && (
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-100 font-bold text-slate-700 border-b border-slate-200">
                        <tr>
                          <th className="p-2.5 w-16 text-center">Mã</th>
                          <th className="p-2.5">Tiêu chí đánh giá chất lượng Tổ</th>
                          <th className="p-2.5 text-center w-20">Tối đa</th>
                          <th className="p-2.5 text-center bg-blue-50 w-28">Tổ tự chấm (0-4)</th>
                          <th className="p-2.5 text-center bg-blue-50 w-20">Điểm TC</th>
                          <th className="p-2.5 text-center bg-emerald-50 w-28">Thẩm định (0-4)</th>
                          <th className="p-2.5 text-center bg-emerald-50 w-20">Điểm TĐ</th>
                          <th className="p-2.5 w-32">Mã MC (TC-04)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {ORG_CRITERIA_25.map((c) => {
                          const sc = orgEval.scores?.[c.id] || { selfLevel: 0, evalLevel: 0, evidenceCode: '' };
                          const sPts = round2((c.max * (Number(sc.selfLevel) || 0)) / 4);
                          const ePts = round2((c.max * (Number(sc.evalLevel) || 0)) / 4);
                          return (
                            <tr key={c.id} className="hover:bg-slate-50">
                              <td className="p-2 text-center font-mono font-bold">{c.id}</td>
                              <td className="p-2">
                                <div className="text-[10px] text-indigo-600 font-bold">{c.group}</div>
                                <div className="text-slate-800">{c.name}</div>
                              </td>
                              <td className="p-2 text-center font-bold">{c.max.toFixed(1)}</td>
                              <td className="p-2 text-center bg-blue-50/40">
                                <select
                                  disabled={!allowOrgSelf}
                                  value={sc.selfLevel || 0}
                                  onChange={(e) => {
                                    const lv = Number(e.target.value);
                                    updateOrgField({
                                      scores: {
                                        ...orgEval.scores,
                                        [c.id]: { ...sc, selfLevel: lv },
                                      },
                                    });
                                  }}
                                  className="p-1 rounded border border-blue-300 font-bold bg-white disabled:bg-slate-100"
                                >
                                  {[0, 1, 2, 3, 4].map((v) => (
                                    <option key={v} value={v}>Mức {v}</option>
                                  ))}
                                </select>
                              </td>
                              <td className="p-2 text-center font-bold text-blue-700 bg-blue-50/40">
                                {sPts.toFixed(2)}
                              </td>
                              <td className="p-2 text-center bg-emerald-50/40">
                                <select
                                  disabled={!allowOrgEval}
                                  value={sc.evalLevel || 0}
                                  onChange={(e) => {
                                    const lv = Number(e.target.value);
                                    updateOrgField({
                                      scores: {
                                        ...orgEval.scores,
                                        [c.id]: { ...sc, evalLevel: lv },
                                      },
                                    });
                                  }}
                                  className="p-1 rounded border border-emerald-300 font-bold bg-white disabled:bg-slate-100"
                                >
                                  {[0, 1, 2, 3, 4].map((v) => (
                                    <option key={v} value={v}>Mức {v}</option>
                                  ))}
                                </select>
                              </td>
                              <td className="p-2 text-center font-bold text-emerald-700 bg-emerald-50/40">
                                {ePts.toFixed(2)}
                              </td>
                              <td className="p-2">
                                <input
                                  type="text"
                                  disabled={!allowOrgSelf && !allowOrgEval}
                                  value={sc.evidenceCode || ''}
                                  onChange={(e) =>
                                    updateOrgField({
                                      scores: {
                                        ...orgEval.scores,
                                        [c.id]: { ...sc, evidenceCode: e.target.value },
                                      },
                                    })
                                  }
                                  placeholder="VD: CM-A1.1-01"
                                  className="w-full p-1 text-xs border border-slate-300 rounded bg-white disabled:bg-slate-100"
                                />
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Điều kiện HTXS của Tổ & Nhận xét thẩm định của PHT */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="text-xs font-extrabold text-slate-800 uppercase">
                      Xác nhận điều kiện xếp loại Hoàn thành xuất sắc nhiệm vụ của Tổ (Điều 10 Quy chế):
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs">
                      <label className="flex items-center gap-2 font-semibold">
                        <input
                          type="checkbox"
                          disabled={!allowOrgSelf && !allowOrgEval}
                          checked={Boolean(orgEval.condAllOnTime)}
                          onChange={(e) => updateOrgField({ condAllOnTime: e.target.checked })}
                        />
                        100% nhiệm vụ hoàn thành đúng hạn
                      </label>
                      <label className="flex items-center gap-2 font-semibold">
                        <input
                          type="checkbox"
                          disabled={!allowOrgSelf && !allowOrgEval}
                          checked={Boolean(orgEval.cond30Exceeded)}
                          onChange={(e) => updateOrgField({ cond30Exceeded: e.target.checked })}
                        />
                        Có từ 30% số nhiệm vụ trở lên hoàn thành vượt mức
                      </label>
                      <label className="flex items-center gap-2 font-semibold">
                        <input
                          type="checkbox"
                          disabled={!allowOrgSelf && !allowOrgEval}
                          checked={Boolean(orgEval.condFixedIssues)}
                          onChange={(e) => updateOrgField({ condFixedIssues: e.target.checked })}
                        />
                        Đã khắc phục hết hạn chế, tồn tại trong năm
                      </label>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <textarea
                        rows={2}
                        disabled={!allowOrgSelf && !allowOrgEval}
                        value={orgEval.strengths || ''}
                        onChange={(e) => updateOrgField({ strengths: e.target.value })}
                        placeholder="Ưu điểm nổi bật của Tổ..."
                        className="w-full p-2 rounded-lg border border-slate-300 text-xs bg-white disabled:bg-slate-100"
                      />
                      <textarea
                        rows={2}
                        disabled={!allowOrgSelf && !allowOrgEval}
                        value={orgEval.weaknesses || ''}
                        onChange={(e) => updateOrgField({ weaknesses: e.target.value })}
                        placeholder="Hạn chế, nguyên nhân & biện pháp khắc phục..."
                        className="w-full p-2 rounded-lg border border-slate-300 text-xs bg-white disabled:bg-slate-100"
                      />
                      <textarea
                        rows={2}
                        disabled={!allowOrgEval}
                        value={orgEval.phtComment || ''}
                        onChange={(e) => updateOrgField({ phtComment: e.target.value })}
                        placeholder="Ý kiến thẩm định của Phó Hiệu trưởng phụ trách Tổ..."
                        className="w-full p-2 rounded-lg border border-emerald-300 text-xs bg-white disabled:bg-slate-100"
                      />
                    </div>
                  </div>

                  {/* THANH NÚT BẤM LƯU DỮ LIỆU ĐÁNH GIÁ TỔ */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs">
                      {isDirty ? (
                        <span className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 font-bold">
                          ● Có dữ liệu đánh giá Tổ chưa bấm Lưu
                        </span>
                      ) : lastSavedAt ? (
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 font-bold">
                          ✓ Đã lưu dữ liệu lúc {lastSavedAt}
                        </span>
                      ) : (
                        <span className="text-slate-500">
                          Bấm <b>Lưu đánh giá Tổ</b> sau khi hoàn tất chấm điểm và nhận xét.
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleExplicitSave(`Đánh giá Tổ — ${deptInfo.name}`, false)}
                        className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                      >
                        <Save className="w-4 h-4" />
                        Lưu đánh giá Tổ
                      </button>
                      <button
                        type="button"
                        onClick={() => handleExplicitSave(`Đánh giá Tổ — ${deptInfo.name}`, true)}
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                      >
                        <Cloud className="w-4 h-4" />
                        Lưu &amp; Đẩy lên Cloud
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* BẢNG 2: MẪU TC-03 SỔ THEO DÕI KẾT QUẢ THỰC HIỆN NHIỆM VỤ CỦA TỔ */}
              {orgSubTab === 'TC03' && (
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-100 font-bold text-slate-700 border-b border-slate-200">
                        <tr>
                          <th className="p-2.5 w-16 text-center">Mã</th>
                          <th className="p-2.5 min-w-[220px]">Nhiệm vụ theo kế hoạch của Tổ</th>
                          <th className="p-2.5 min-w-[180px]">Kết quả lũy kế</th>
                          <th className="p-2.5 text-center w-20">Tỷ lệ %</th>
                          <th className="p-2.5 text-center w-24">Tiến độ</th>
                          <th className="p-2.5 text-center w-16">Vượt mức</th>
                          <th className="p-2.5 w-28">Mã minh chứng</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {orgTasksList.map((t) => {
                          const tr = orgEval.taskTrack?.[t.code] || {
                            resultText: '',
                            completionPct: 0,
                            onTime: true,
                            exceeded: false,
                            evidenceCode: '',
                          };
                          const patchRow = (p) =>
                            updateOrgField({
                              taskTrack: {
                                ...orgEval.taskTrack,
                                [t.code]: { ...tr, ...p },
                              },
                            });
                          return (
                            <tr key={t.code} className="hover:bg-slate-50">
                              <td className="p-2 text-center font-mono font-bold">{t.code}</td>
                              <td className="p-2">
                                <div className="font-bold text-slate-900">{t.name}</div>
                                <div className="text-[11px] text-slate-500">{t.product}</div>
                              </td>
                              <td className="p-2">
                                <input
                                  type="text"
                                  disabled={!allowOrgSelf && !allowOrgEval}
                                  value={tr.resultText || ''}
                                  onChange={(e) => patchRow({ resultText: e.target.value })}
                                  placeholder="Nhập kết quả lũy kế..."
                                  className="w-full p-1.5 border border-slate-300 rounded bg-white disabled:bg-slate-100"
                                />
                              </td>
                              <td className="p-2 text-center">
                                <input
                                  type="number"
                                  min="0"
                                  max="150"
                                  disabled={!allowOrgSelf && !allowOrgEval}
                                  value={tr.completionPct || 0}
                                  onChange={(e) =>
                                    patchRow({ completionPct: Number(e.target.value) || 0 })
                                  }
                                  className="w-16 p-1.5 text-center font-bold border border-slate-300 rounded bg-white disabled:bg-slate-100"
                                />
                              </td>
                              <td className="p-2 text-center">
                                <select
                                  disabled={!allowOrgSelf && !allowOrgEval}
                                  value={tr.onTime !== false ? '1' : '0'}
                                  onChange={(e) => patchRow({ onTime: e.target.value === '1' })}
                                  className="p-1.5 border border-slate-300 rounded bg-white disabled:bg-slate-100"
                                >
                                  <option value="1">Đúng hạn</option>
                                  <option value="0">Chậm</option>
                                </select>
                              </td>
                              <td className="p-2 text-center">
                                <input
                                  type="checkbox"
                                  disabled={!allowOrgSelf && !allowOrgEval}
                                  checked={Boolean(tr.exceeded)}
                                  onChange={(e) => patchRow({ exceeded: e.target.checked })}
                                />
                              </td>
                              <td className="p-2">
                                <input
                                  type="text"
                                  disabled={!allowOrgSelf && !allowOrgEval}
                                  value={tr.evidenceCode || ''}
                                  onChange={(e) => patchRow({ evidenceCode: e.target.value })}
                                  placeholder="Mã MC"
                                  className="w-full p-1.5 border border-slate-300 rounded bg-white disabled:bg-slate-100"
                                />
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* THANH NÚT BẤM LƯU DỮ LIỆU SỔ THEO DÕI TC-03 */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs">
                      {isDirty ? (
                        <span className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 font-bold">
                          ● Có dữ liệu Sổ theo dõi Tổ chưa bấm Lưu
                        </span>
                      ) : lastSavedAt ? (
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 font-bold">
                          ✓ Đã lưu dữ liệu lúc {lastSavedAt}
                        </span>
                      ) : (
                        <span className="text-slate-500">
                          Bấm <b>Lưu Sổ theo dõi Tổ</b> sau khi cập nhật tiến độ nhiệm vụ.
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleExplicitSave(`Sổ theo dõi TC-03 — ${deptInfo.name}`, false)}
                        className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                      >
                        <Save className="w-4 h-4" />
                        Lưu Sổ theo dõi Tổ
                      </button>
                      <button
                        type="button"
                        onClick={() => handleExplicitSave(`Sổ theo dõi TC-03 — ${deptInfo.name}`, true)}
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                      >
                        <Cloud className="w-4 h-4" />
                        Lưu &amp; Đẩy lên Cloud
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })()}

        {/* ================================================================== */}
        {/* PHÂN HỆ 5: TRUNG TÂM XUẤT BIỂU MẪU WORD CHUẨN PHỤ LỤC 5 & PHỤ LỤC 6 */}
        {/* ================================================================== */}
        {activeTab === 'exports' && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="border-b border-slate-200 pb-4">
                <h2 className="text-base font-extrabold text-slate-900">
                  TRUNG TÂM XUẤT BIỂU MẪU &amp; BIÊN BẢN MICROSOFT WORD (.DOC) THEO QUÝ VÀ NĂM
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Đầy đủ biểu mẫu cá nhân (BM 01–07), biểu mẫu tập thể Tổ (TC-01–06) cùng Biên bản &amp; Bảng tổng hợp đánh giá Tổ sau mỗi Quý và cuối Năm
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    1. Tổ chuyên môn / Văn phòng
                  </label>
                  <select
                    value={selectedOrgId}
                    disabled={visibleDepartments.length <= 1}
                    onChange={(e) => {
                      const dId = e.target.value;
                      setSelectedOrgId(dId);
                      const firstInDept = visibleStaffArray.find((s) => s.dept === dId);
                      if (firstInDept) setSelectedStaffId(firstInDept.id);
                    }}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs font-bold text-slate-900 disabled:opacity-90"
                  >
                    {visibleDepartments.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    2. Viên chức cá nhân (cho BM 01, 02, 03, 07)
                  </label>
                  <select
                    value={selectedStaffId}
                    disabled={visibleStaffArray.length <= 1}
                    onChange={(e) => setSelectedStaffId(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-xs font-bold text-blue-900 disabled:bg-slate-50"
                  >
                    {visibleStaffArray.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} — {s.role}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    3. Kỳ đánh giá Quý
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {['Q1', 'Q2', 'Q3'].map((q) => (
                      <button
                        key={q}
                        onClick={() => setSelectedQuarter(q)}
                        className={`py-2 rounded-xl text-xs font-bold border transition ${
                          selectedQuarter === q
                            ? 'bg-blue-700 text-white border-blue-700 shadow'
                            : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        Quý {q.replace('Q', '')}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* KHỐI A: BIỂU MẪU CÁ NHÂN & LƯU TRỮ QUÝ / NĂM (PHỤ LỤC 6) */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-blue-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[11px] font-extrabold uppercase">
                    Phụ lục 6 — Biểu mẫu theo thẩm quyền ({currentUser.role})
                  </span>
                  <h3 className="text-sm font-extrabold text-slate-900 mt-1">
                    BỘ BIỂU MẪU THEO DÕI, ĐÁNH GIÁ, XẾP LOẠI VIÊN CHỨC (SẮP XẾP THEO 04 GIAI ĐOẠN)
                  </h3>
                </div>
                <span className="text-[11px] font-semibold text-slate-500">
                  Hệ thống tự động chỉ hiển thị biểu mẫu thuộc phạm vi thẩm quyền của tài khoản đang đăng nhập
                </span>
              </div>

              <div className={`grid grid-cols-1 md:grid-cols-2 ${canExportSchoolSummaryForms ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-4`}>
                <div className="p-4 rounded-2xl border border-blue-200 bg-blue-50/40 flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-xs font-extrabold text-blue-900 uppercase">Giai đoạn 1: Giao nhiệm vụ</div>
                    <p className="text-[11px] text-slate-600 mt-1">Đầu năm học / Đầu mỗi Quý</p>
                  </div>
                  {canExportPersonalForm(targetStaff) ? (
                    <button
                      onClick={() => exportBM02Word(targetStaff, selectedQuarter)}
                      className="w-full py-2.5 px-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center justify-between gap-2"
                    >
                      <span className="text-left">Biểu mẫu 02<br /><span className="font-normal text-[10px] text-blue-100">Phiếu giao NV Quý {selectedQuarter.replace('Q', '')} (A4 ngang)</span></span>
                      <Download className="w-4 h-4 shrink-0" />
                    </button>
                  ) : (
                    <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-[11px] text-slate-500">
                      Không thuộc thẩm quyền xuất biểu mẫu của nhân sự này.
                    </div>
                  )}
                </div>

                <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/40 flex flex-col justify-between gap-2.5">
                  <div>
                    <div className="text-xs font-extrabold text-emerald-900 uppercase">Giai đoạn 2: Chấm &amp; Lưu trữ Quý</div>
                    <p className="text-[11px] text-slate-600 mt-1">Cuối Quý I (25/12), Quý II (19/3), Quý III (08/6)</p>
                  </div>
                  <div className="space-y-2">
                    {canExportPersonalForm(targetStaff) && (
                      <button
                        onClick={() => exportBM03Word(targetStaff, selectedQuarter)}
                        className="w-full py-2 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center justify-between gap-2"
                      >
                        <span className="text-left">Biểu mẫu 03 <span className="font-normal text-[10px] text-emerald-100">(Cá nhân Quý {selectedQuarter.replace('Q', '')})</span></span>
                        <Download className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    )}
                    {canExportOrgForms(selectedOrgId) && (
                      <>
                        <button
                          onClick={() => exportQuarterlyOrgSummaryWord(selectedOrgId, selectedQuarter)}
                          className="w-full py-2 px-3 rounded-xl bg-white hover:bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center justify-between gap-2"
                        >
                          <span className="text-left">Bảng Tổng hợp Tổ Quý {selectedQuarter.replace('Q', '')} <span className="font-normal text-[10px] text-slate-500">(A4 ngang)</span></span>
                          <Download className="w-3.5 h-3.5 shrink-0" />
                        </button>
                        <button
                          onClick={() => exportQuarterlyOrgMinutesWord(selectedOrgId, selectedQuarter)}
                          className="w-full py-2 px-3 rounded-xl bg-white hover:bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center justify-between gap-2"
                        >
                          <span className="text-left">Biên bản họp Tổ Quý {selectedQuarter.replace('Q', '')} <span className="font-normal text-[10px] text-slate-500">(A4 dọc)</span></span>
                          <Download className="w-3.5 h-3.5 shrink-0" />
                        </button>
                      </>
                    )}
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-indigo-200 bg-indigo-50/40 flex flex-col justify-between gap-2.5">
                  <div>
                    <div className="text-xs font-extrabold text-indigo-900 uppercase">Giai đoạn 3: Đánh giá &amp; Họp tổ Năm</div>
                    <p className="text-[11px] text-slate-600 mt-1">Cuối năm học (12/6 – 16/6/2027)</p>
                  </div>
                  <div className="space-y-2">
                    {canExportPersonalForm(targetStaff) && (
                      <>
                        <button
                          onClick={() => exportBM07Word(targetStaff)}
                          className="w-full py-2 px-3 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold flex items-center justify-between gap-2"
                        >
                          <span className="text-left">Biểu mẫu 07 <span className="font-normal text-[10px] text-indigo-100">(Tiêu chí chung A4 dọc)</span></span>
                          <Download className="w-3.5 h-3.5 shrink-0" />
                        </button>
                        <button
                          onClick={() => exportBM01Word(targetStaff)}
                          className="w-full py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-between gap-2"
                        >
                          <span className="text-left">Biểu mẫu 01 <span className="font-normal text-[10px] text-indigo-100">(Phiếu xếp loại A4 dọc)</span></span>
                          <Download className="w-3.5 h-3.5 shrink-0" />
                        </button>
                      </>
                    )}
                    {canExportOrgForms(selectedOrgId) && (
                      <>
                        <button
                          onClick={() => exportBM04Word(selectedOrgId)}
                          className="w-full py-2 px-3 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-indigo-900 text-xs font-bold flex items-center justify-between gap-2"
                        >
                          <span className="text-left">Biểu mẫu 04 <span className="font-normal text-[10px] text-slate-500">(Tổng hợp Năm Tổ A4 ngang)</span></span>
                          <Download className="w-3.5 h-3.5 shrink-0" />
                        </button>
                        <button
                          onClick={() => exportBM05Word(selectedOrgId)}
                          className="w-full py-2 px-3 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-indigo-900 text-xs font-bold flex items-center justify-between gap-2"
                        >
                          <span className="text-left">Biểu mẫu 05 <span className="font-normal text-[10px] text-slate-500">(Biên bản họp Năm A4 dọc)</span></span>
                          <Download className="w-3.5 h-3.5 shrink-0" />
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {canExportSchoolSummaryForms && (
                  <div className="p-4 rounded-2xl border border-amber-200 bg-amber-50/40 flex flex-col justify-between gap-3">
                    <div>
                      <div className="text-xs font-extrabold text-amber-900 uppercase">Giai đoạn 4: Xếp loại toàn Trường</div>
                      <p className="text-[11px] text-slate-600 mt-1">Đối chiếu tỷ lệ 20%/25% &amp; Quyết định Hiệu trưởng</p>
                    </div>
                    <button
                      onClick={exportBM06Word}
                      className="w-full py-2.5 px-3 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold flex items-center justify-between gap-2"
                    >
                      <span className="text-left">Biểu mẫu 06<br /><span className="font-normal text-[10px] text-amber-100">Tổng hợp 84 CBGVNV theo nhóm (A4 ngang)</span></span>
                      <Download className="w-4 h-4 shrink-0" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* KHỐI B: BIỂU MẪU ĐÁNH GIÁ TẬP THỂ 07 TỔ (PHỤ LỤC 5 — CHỈ DÀNH CHO TỔ TRƯỞNG, BGH, ADMIN) */}
            {(canExportOrgForms(selectedOrgId) || canExportSchoolSummaryForms) ? (
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-emerald-200 space-y-4">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold uppercase">
                    Phụ lục 5 — Tập thể 06 Tổ chuyên môn &amp; Tổ Văn phòng
                  </span>
                  <h3 className="text-sm font-extrabold text-slate-900 mt-1">
                    BỘ BIỂU MẪU ĐÁNH GIÁ, XẾP LOẠI CHẤT LƯỢNG TỔ (TC-01 ĐẾN TC-06)
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {canExportOrgForms(selectedOrgId) && (
                    <>
                      <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                        <div className="text-xs font-extrabold text-slate-900 uppercase">1. Giao nhiệm vụ &amp; Minh chứng Tổ</div>
                        <button
                          onClick={() => exportTC01Word(selectedOrgId)}
                          className="w-full py-2 px-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center justify-between gap-2"
                        >
                          <span>Mẫu TC-01 (Danh mục NV giao Tổ)</span>
                          <Download className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => exportTC04Word(selectedOrgId)}
                          className="w-full py-2 px-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 text-xs font-bold flex items-center justify-between gap-2"
                        >
                          <span>Mẫu TC-04 (Danh mục minh chứng Tổ)</span>
                          <Download className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                        <div className="text-xs font-extrabold text-slate-900 uppercase">2. Theo dõi &amp; Chấm chi tiết Tổ</div>
                        <button
                          onClick={() => exportTC03Word(selectedOrgId)}
                          className="w-full py-2 px-3 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold flex items-center justify-between gap-2"
                        >
                          <span>Mẫu TC-03 (Sổ theo dõi NV của Tổ)</span>
                          <Download className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => exportTC06Word(selectedOrgId)}
                          className="w-full py-2 px-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 text-xs font-bold flex items-center justify-between gap-2"
                        >
                          <span>Mẫu TC-06 (Bảng chấm 25 tiêu chí Tổ)</span>
                          <Download className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </>
                  )}

                  <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                    <div className="text-xs font-extrabold text-slate-900 uppercase">3. Đề xuất &amp; Công nhận xếp loại Tổ</div>
                    {canExportOrgForms(selectedOrgId) && (
                      <button
                        onClick={() => exportTC02Word(selectedOrgId)}
                        className="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-between gap-2"
                      >
                        <span className="text-left">Mẫu TC-02 <span className="font-normal text-[10px] text-emerald-100">(Bản tự đánh giá A4 dọc)</span></span>
                        <Download className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    )}
                    {canExportSchoolSummaryForms && (
                      <button
                        onClick={exportTC05Word}
                        className="w-full py-2 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center justify-between gap-2"
                      >
                        <span className="text-left">Mẫu TC-05 <span className="font-normal text-[10px] text-amber-100">(Tổng hợp 07 Tổ A4 ngang)</span></span>
                        <Download className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 text-xs text-slate-600">
                <b>Lưu ý phân quyền biểu mẫu:</b> Tài khoản cá nhân của bạn được cấp quyền xuất đầy đủ <b>04 biểu mẫu cá nhân (<code>BM 01</code>, <code>BM 02</code>, <code>BM 03</code>, <code>BM 07</code>)</b> ở Khối A phía trên. Các biểu mẫu tổng hợp cấp Tổ (<code>BM 04</code>, <code>BM 05</code>, <code>TC-01..06</code>) và toàn Trường (<code>BM 06</code>, <code>TC-05</code>) chỉ hiển thị cho Tổ trưởng, Ban Giám hiệu và Quản trị viên.
              </div>
            )}
          </div>
        )}

        {/* ================================================================== */}
        {/* PHÂN HỆ 6: DANH SÁCH HỒ SƠ & QUẢN TRỊ CLOUD / CẤP LẠI MẬT KHẨU    */}
        {/* ================================================================== */}
        {activeTab === 'admin' && (
          <div className="space-y-6">
            {/* Công cụ Quản trị kỹ thuật dành riêng cho Admin */}
            {currentUser.id === 'ADMIN' && (
              <div className="bg-white p-5 rounded-2xl shadow-sm border-2 border-amber-300 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-200 pb-3">
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900">
                      CÔNG CỤ QUẢN TRỊ HỆ THỐNG, CẤP LẠI MẬT KHẨU TỪNG TÀI KHOẢN &amp; CLOUD
                    </h2>
                    <p className="text-xs text-slate-500">
                      Hỗ trợ cấp lại / reset mật khẩu cho riêng tài khoản bị quên mà không làm ảnh hưởng mật khẩu của 83 CBGVNV khác
                    </p>
                  </div>
                  <label className="flex items-center gap-2 text-xs font-bold bg-amber-50 px-3 py-2 rounded-xl border border-amber-300">
                    <input
                      type="checkbox"
                      checked={Boolean(appData.schoolExcellent25)}
                      onChange={(e) => {
                        setAppData((prev) => ({ ...prev, schoolExcellent25: e.target.checked }));
                        appendLog(currentUser, `Đổi cấu hình trần HTXS sang ${e.target.checked ? '25%' : '20%'}`);
                      }}
                    />
                    Trường đạt HTXSNV (Áp dụng trần 25% = [N ÷ 5])
                  </label>
                </div>

                {/* KHUNG CẤP LẠI / RESET MẬT KHẨU CHO TỪNG TÀI KHOẢN BỊ QUÊN */}
                <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-300 space-y-3">
                  <div className="text-xs font-extrabold text-amber-950 uppercase flex items-center gap-1.5">
                    <KeyRound className="w-4 h-4 text-amber-700" />
                    Cấp lại / Reset mật khẩu cho 01 tài khoản bị quên mật khẩu
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">Lọc theo Tổ</label>
                      <select
                        value={resetTargetDept}
                        onChange={(e) => {
                          const dVal = e.target.value;
                          setResetTargetDept(dVal);
                          const list = dVal === 'ALL' ? allStaffArray : allStaffArray.filter((s) => s.dept === dVal);
                          if (list.length > 0) setResetTargetStaffId(list[0].id);
                        }}
                        className="w-full p-2 rounded-xl border border-slate-300 bg-white text-xs font-bold"
                      >
                        <option value="ALL">Tất cả 07 Tổ (84 người)</option>
                        {DEPARTMENTS.map((d) => (
                          <option key={d.id} value={d.id}>{d.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">Chọn CBGVNV bị quên mật khẩu</label>
                      <select
                        value={resetTargetStaffId}
                        onChange={(e) => setResetTargetStaffId(Number(e.target.value))}
                        className="w-full p-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-blue-900"
                      >
                        {(resetTargetDept === 'ALL'
                          ? allStaffArray
                          : allStaffArray.filter((s) => s.dept === resetTargetDept)
                        ).map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name} ({s.password ? 'Đã đổi MK riêng' : 'Đang dùng 123456'})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        Mật khẩu cấp mới (để trống = 123456)
                      </label>
                      <input
                        type="text"
                        value={resetCustomPw}
                        onChange={(e) => setResetCustomPw(e.target.value)}
                        placeholder="Mặc định: 123456"
                        className="w-full p-2 rounded-xl border border-slate-300 bg-white text-xs font-bold"
                      />
                    </div>
                    <div className="flex items-end">
                      <button
                        type="button"
                        onClick={() => {
                          const st = allStaffArray.find((x) => x.id === Number(resetTargetStaffId));
                          if (!st) return;
                          const trimmed = resetCustomPw.trim();
                          const nextPw = trimmed.length >= 4 ? trimmed : '';
                          setAppData((prev) => ({
                            ...prev,
                            staff: {
                              ...prev.staff,
                              [st.id]: { ...prev.staff[st.id], password: nextPw },
                            },
                          }));
                          setResetCustomPw('');
                          appendLog(
                            currentUser,
                            `Cấp lại mật khẩu cho ${st.name} (${nextPw ? 'mật khẩu tạm mới' : 'về mặc định 123456'})`
                          );
                          showToast(
                            `Đã cấp lại mật khẩu cho đ/c ${st.name} (${nextPw ? `MK mới: ${nextPw}` : 'về mặc định 123456'})!`
                          );
                        }}
                        className="w-full py-2 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow"
                      >
                        ✓ Cấp lại mật khẩu tài khoản này
                      </button>
                    </div>
                  </div>
                </div>

                {/* Cấu hình URL Google Apps Script & Nút bảo trì */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-end">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Đường dẫn Web App Google Apps Script (Đồng bộ Cloud)
                    </label>
                    <input
                      type="text"
                      value={appData.cloudUrl || ''}
                      onChange={(e) => setAppData((prev) => ({ ...prev, cloudUrl: e.target.value }))}
                      className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-mono"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setAppData((prev) => {
                          const nextStaff = { ...prev.staff };
                          Object.keys(nextStaff).forEach((k) => {
                            const s = nextStaff[k];
                            const gReset = {};
                            GENERAL_CRITERIA_30.forEach((g) => (gReset[g.id] = { self: 0, eval: 0 }));
                            nextStaff[k] = {
                              ...s,
                              generalScores: gReset,
                              quarters: {
                                Q1: { tasks: buildDefaultTasksForStaff(s), approvals: { step1: null, step2: null, step3: null, step4: null } },
                                Q2: { tasks: buildDefaultTasksForStaff(s), approvals: { step1: null, step2: null, step3: null, step4: null } },
                                Q3: { tasks: buildDefaultTasksForStaff(s), approvals: { step1: null, step2: null, step3: null, step4: null } },
                              },
                            };
                          });
                          return { ...prev, staff: nextStaff };
                        });
                        appendLog(currentUser, 'Đặt lại toàn bộ điểm về 0% (giữ nguyên mật khẩu)');
                        showToast('Đã đặt lại toàn bộ điểm về 0% (giữ nguyên mật khẩu cá nhân)!');
                      }}
                      className="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold"
                    >
                      Đặt lại toàn bộ điểm về 0%
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const fresh = createInitialData();
                        setAppData(fresh);
                        showToast('Đã khôi phục dữ liệu gốc 84 CBGVNV & Danh mục chuẩn!');
                      }}
                      className="px-3 py-2.5 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-bold"
                    >
                      Khôi phục dữ liệu gốc 84 CBGVNV
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* DANH SÁCH CBGVNV THEO PHẠM VI QUYỀN HẠN */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-sm font-extrabold text-slate-900 uppercase">
                  {isGlobalViewer
                    ? 'Danh sách 84 CBGVNV Trường THPT Nam Trực (Sắp xếp: Tổ trưởng → Tổ phó → ABC Tên)'
                    : `Danh sách thành viên ${
                        DEPARTMENTS.find((d) => d.id === currentUser.dept)?.name || 'Tổ'
                      }`}
                </h3>
                <div className="flex flex-wrap gap-2">
                  <select
                    value={staffFilterDept}
                    disabled={visibleDepartments.length <= 1}
                    onChange={(e) => setStaffFilterDept(e.target.value)}
                    className="p-2 rounded-xl border border-slate-300 text-xs font-bold disabled:opacity-90"
                  >
                    {isGlobalViewer && <option value="ALL">Tất cả 07 Tổ (84 người)</option>}
                    {visibleDepartments.map((d) => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                  </select>
                  <select
                    value={staffFilterGroup}
                    onChange={(e) => setStaffFilterGroup(e.target.value)}
                    className="p-2 rounded-xl border border-slate-300 text-xs font-bold"
                  >
                    <option value="ALL">Tất cả Nhóm</option>
                    <option value="1">Nhóm 1 (CBQL Tổ/PHT)</option>
                    <option value="2">Nhóm 2 (Giáo viên)</option>
                    <option value="3">Nhóm 3 (NV Hỗ trợ)</option>
                    <option value="4">HĐLĐ (Bảo vệ/Phục vụ)</option>
                  </select>
                  <select
                    value={staffFilterParty}
                    onChange={(e) => setStaffFilterParty(e.target.value)}
                    className="p-2 rounded-xl border border-slate-300 text-xs font-bold"
                  >
                    <option value="ALL">Đảng viên &amp; Quần chúng</option>
                    <option value="PARTY">Đảng viên</option>
                    <option value="NON_PARTY">Quần chúng</option>
                  </select>
                  {currentUser.id === 'ADMIN' && (
                    <select
                      value={staffFilterPw}
                      onChange={(e) => setStaffFilterPw(e.target.value)}
                      className="p-2 rounded-xl border border-slate-300 text-xs font-bold"
                    >
                      <option value="ALL">Tất cả trạng thái MK</option>
                      <option value="CUSTOM">Đã đổi MK riêng</option>
                      <option value="DEFAULT">Đang dùng MK 123456</option>
                    </select>
                  )}
                  <input
                    type="text"
                    value={staffSearch}
                    onChange={(e) => setStaffSearch(e.target.value)}
                    placeholder="Tìm tên, lớp CN, nhiệm vụ..."
                    className="p-2 rounded-xl border border-slate-300 text-xs w-48"
                  />
                </div>
              </div>

              <div className="overflow-x-auto max-h-[520px] border border-slate-200 rounded-xl">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 font-bold text-slate-700 sticky top-0 border-b border-slate-200">
                    <tr>
                      <th className="p-2.5 text-center w-10">TT</th>
                      <th className="p-2.5">Họ và tên</th>
                      <th className="p-2.5">Tổ công tác</th>
                      <th className="p-2.5">Chức vụ / Mã VTVL</th>
                      <th className="p-2.5 text-center">Lớp CN</th>
                      <th className="p-2.5 text-center">Đảng viên</th>
                      <th className="p-2.5">Phân công &amp; Kiêm nhiệm</th>
                      {currentUser.id === 'ADMIN' && (
                        <th className="p-2.5 text-center w-32">Mật khẩu</th>
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {(isGlobalViewer
                      ? allStaffArray
                      : currentUser.isVicePrincipal
                      ? allStaffArray.filter((x) =>
                          visibleDepartments.some((d) => d.id === x.dept)
                        )
                      : allStaffArray.filter((x) => x.dept === currentUser.dept)
                    )
                      .filter(
                        (s) =>
                          (staffFilterDept === 'ALL' || s.dept === staffFilterDept) &&
                          (staffFilterGroup === 'ALL' || String(s.group) === staffFilterGroup) &&
                          (staffFilterParty === 'ALL' ||
                            (staffFilterParty === 'PARTY' ? s.isParty : !s.isParty)) &&
                          (staffFilterPw === 'ALL' ||
                            (staffFilterPw === 'CUSTOM' ? Boolean(s.password) : !s.password)) &&
                          (!staffSearch ||
                            s.name.toLowerCase().includes(staffSearch.toLowerCase()) ||
                            (s.homeroom || '').toLowerCase().includes(staffSearch.toLowerCase()) ||
                            (s.specialTask || '').toLowerCase().includes(staffSearch.toLowerCase()))
                      )
                      .map((s, idx) => (
                        <tr key={s.id} className="hover:bg-slate-50">
                          <td className="p-2 text-center">{idx + 1}</td>
                          <td className="p-2 font-bold text-slate-900">{s.name}</td>
                          <td className="p-2 text-slate-600">
                            {DEPARTMENTS.find((d) => d.id === s.dept)?.name}
                          </td>
                          <td className="p-2">
                            <div className="font-semibold">{s.role}</div>
                            <div className="text-[10px] text-slate-500">{s.code}</div>
                          </td>
                          <td className="p-2 text-center font-bold text-blue-700">
                            {s.homeroom || '—'}
                          </td>
                          <td className="p-2 text-center">
                            {s.isParty ? (
                              <span className="px-2 py-0.5 rounded bg-red-50 text-red-700 font-bold text-[10px]">
                                Đảng viên
                              </span>
                            ) : (
                              <span className="text-slate-400 text-[10px]">Quần chúng</span>
                            )}
                          </td>
                          <td className="p-2 text-slate-600">{s.specialTask}</td>
                          {currentUser.id === 'ADMIN' && (
                            <td className="p-2 text-center">
                              <button
                                type="button"
                                onClick={() => {
                                  setAppData((prev) => ({
                                    ...prev,
                                    staff: {
                                      ...prev.staff,
                                      [s.id]: { ...prev.staff[s.id], password: '' },
                                    },
                                  }));
                                  appendLog(currentUser, `Reset mật khẩu về 123456 cho ${s.name}`);
                                  showToast(`Đã đặt lại mật khẩu của ${s.name} về mặc định 123456!`);
                                }}
                                className={`px-2 py-1 rounded-lg text-[10px] font-bold border ${
                                  s.password
                                    ? 'bg-amber-100 border-amber-300 text-amber-900 hover:bg-amber-200'
                                    : 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200'
                                }`}
                              >
                                {s.password ? 'Reset 123456' : 'Mặc định 123456'}
                              </button>
                            </td>
                          )}
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* PHÂN HỆ 7: NHẬT KÝ NGƯỜI DÙNG CHI TIẾT ĐẾN TỪNG GIÂY (ADMIN)       */}
        {/* ================================================================== */}
        {activeTab === 'logs' && (currentUser.id === 'ADMIN' || currentUser.id === 101) && (
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-amber-300 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  7. NHẬT KÝ HOẠT ĐỘNG NGƯỜI DÙNG (85 TÀI KHOẢN TOÀN TRƯỜNG)
                </h2>
                <p className="text-xs text-slate-500">
                  Ghi nhận tự động đến từng giây mọi thao tác đăng nhập, chấm điểm, nhập file Word, lưu dữ liệu và phê duyệt
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const rows = (appData.auditLogs || [])
                      .map(
                        (l, i) =>
                          `<tr><td class="center">${i + 1}</td><td class="center">${l.time}</td><td class="bold">${l.userName}</td><td>${l.action}</td></tr>`
                      )
                      .join('');
                    downloadWordHtml(
                      'Nhat_ky_nguoi_dung_KPI_THPT_Nam_Truc.doc',
                      'Nhật ký hệ thống',
                      `${getHeaderWordHtml()}<h2>NHẬT KÝ HOẠT ĐỘNG HỆ THỐNG ĐÁNH GIÁ VIÊN CHỨC</h2><table><thead><tr><th>TT</th><th>Thời gian</th><th>Người thực hiện</th><th>Nội dung thao tác</th></tr></thead><tbody>${rows}</tbody></table>`,
                      false
                    );
                  }}
                  className="px-3 py-2 rounded-xl bg-blue-700 text-white text-xs font-bold flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  Xuất Nhật ký (.doc)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAppData((prev) => ({
                      ...prev,
                      auditLogs: (prev.auditLogs || []).slice(0, 50),
                    }));
                    showToast('Đã dọn bớt nhật ký cũ (giữ lại 50 bản ghi mới nhất).');
                  }}
                  className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-xs font-bold"
                >
                  Dọn nhật ký cũ
                </button>
              </div>
            </div>

            {/* 05 Bộ lọc tra cứu Nhật ký */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              <select
                value={logDeptFilter}
                onChange={(e) => setLogDeptFilter(e.target.value)}
                className="p-2 rounded-xl border border-slate-300 text-xs font-bold bg-slate-50"
              >
                <option value="ALL">Tất cả 07 Tổ &amp; Admin</option>
                <option value="TOAN_TRUONG">Quản trị hệ thống (Admin)</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>

              <select
                value={logUserFilter}
                onChange={(e) => setLogUserFilter(e.target.value)}
                className="p-2 rounded-xl border border-slate-300 text-xs font-bold bg-white"
              >
                <option value="ALL">Tất cả 85 tài khoản</option>
                <option value="ADMIN">Quản trị hệ thống (Admin)</option>
                {allStaffArray.map((s) => (
                  <option key={s.id} value={String(s.id)}>
                    {s.name} ({DEPARTMENTS.find((d) => d.id === s.dept)?.name})
                  </option>
                ))}
              </select>

              <input
                type="date"
                value={logDateFrom}
                onChange={(e) => setLogDateFrom(e.target.value)}
                title="Từ ngày"
                className="p-2 rounded-xl border border-slate-300 text-xs font-semibold"
              />

              <input
                type="date"
                value={logDateTo}
                onChange={(e) => setLogDateTo(e.target.value)}
                title="Đến ngày"
                className="p-2 rounded-xl border border-slate-300 text-xs font-semibold"
              />

              <input
                type="text"
                value={logKeyword}
                onChange={(e) => setLogKeyword(e.target.value)}
                placeholder="Tìm từ khóa thao tác..."
                className="p-2 rounded-xl border border-slate-300 text-xs"
              />
            </div>

            {/* Bảng danh sách Nhật ký người dùng */}
            <div className="overflow-x-auto max-h-[520px] border border-slate-200 rounded-xl">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-100 font-bold text-slate-700 sticky top-0 border-b border-slate-200">
                  <tr>
                    <th className="p-2.5 text-center w-12">TT</th>
                    <th className="p-2.5 w-40">Thời gian (giây)</th>
                    <th className="p-2.5 w-52">Người thực hiện</th>
                    <th className="p-2.5 w-44">Đơn vị / Tổ</th>
                    <th className="p-2.5">Nội dung thao tác chi tiết</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {(appData.auditLogs || [])
                    .filter((log) => {
                      if (logDeptFilter !== 'ALL' && log.dept !== logDeptFilter) return false;
                      if (logUserFilter !== 'ALL' && String(log.userId) !== String(logUserFilter))
                        return false;
                      if (logDateFrom && log.isoDate && log.isoDate < logDateFrom) return false;
                      if (logDateTo && log.isoDate && log.isoDate > logDateTo) return false;
                      if (
                        logKeyword &&
                        !`${log.userName} ${log.action}`
                          .toLowerCase()
                          .includes(logKeyword.toLowerCase())
                      )
                        return false;
                      return true;
                    })
                    .map((log, idx) => (
                      <tr key={log.id} className="hover:bg-slate-50">
                        <td className="p-2 text-center text-slate-500">{idx + 1}</td>
                        <td className="p-2 font-mono text-[11px] text-slate-700">{log.time}</td>
                        <td className="p-2 font-bold text-slate-900">{log.userName}</td>
                        <td className="p-2 text-slate-600">
                          {log.dept === 'TOAN_TRUONG'
                            ? 'Toàn Trường (Admin)'
                            : DEPARTMENTS.find((d) => d.id === log.dept)?.name || log.dept}
                        </td>
                        <td className="p-2 text-slate-800">{log.action}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* ==================================================================== */}
      {/* MODAL 1: CẬP NHẬT MINH CHỨNG TRỰC TUYẾN CHO ĐẦU VIỆC KPI QUÝ         */}
      {/* ==================================================================== */}
      {evidenceModal && (() => {
        const taskObj = quarterObj.tasks.find((t) => t.id === evidenceModal.taskId);
        if (!taskObj) return null;

        const handleFileUpload = (e) => {
          const files = Array.from(e.target.files || []);
          if (files.length === 0) return;
          const addedMeta = files.map((f) => ({
            name: f.name,
            sizeKB: Math.max(1, Math.round(f.size / 1024)),
            uploadedAt: new Date().toLocaleString('vi-VN'),
          }));
          setIsDirty(true);
          setAppData((prev) => {
            const st = prev.staff[targetStaff.id];
            const q = st.quarters[selectedQuarter];
            return {
              ...prev,
              staff: {
                ...prev.staff,
                [targetStaff.id]: {
                  ...st,
                  quarters: {
                    ...st.quarters,
                    [selectedQuarter]: {
                      ...q,
                      tasks: q.tasks.map((t) =>
                        t.id === taskObj.id
                          ? { ...t, evidenceFiles: [...(t.evidenceFiles || []), ...addedMeta] }
                          : t
                      ),
                    },
                  },
                },
              },
            };
          });
          appendLog(
            currentUser,
            `Tải lên ${addedMeta.length} tệp minh chứng cho mã ${taskObj.code} (${targetStaff.name})`
          );
          showToast(`Đã đính kèm ${addedMeta.length} tệp minh chứng!`);
        };

        return (
          <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden">
              <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
                <div className="text-xs font-extrabold uppercase">
                  Hồ sơ Minh chứng trực tuyến — [{taskObj.code}]
                </div>
                <button
                  type="button"
                  onClick={() => setEvidenceModal(null)}
                  className="p-1 rounded-lg hover:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-5 space-y-4 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="font-bold text-slate-900">{taskObj.name}</div>
                  <div className="text-slate-500 mt-1">
                    <b>Minh chứng yêu cầu:</b> {taskObj.evidence}
                  </div>
                </div>

                {canEditSelf && (
                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">
                      1. Tải lên tệp minh chứng từ máy tính (PDF, Word, Excel, Ảnh...)
                    </label>
                    <input
                      type="file"
                      multiple
                      onChange={handleFileUpload}
                      className="w-full p-2 rounded-xl border border-dashed border-blue-400 bg-blue-50/40 text-xs"
                    />
                  </div>
                )}

                <div>
                  <div className="font-bold text-slate-700 mb-1">
                    Danh sách tệp đã nộp ({(taskObj.evidenceFiles || []).length} tệp):
                  </div>
                  {(taskObj.evidenceFiles || []).length === 0 ? (
                    <div className="text-slate-400 italic">Chưa có tệp đính kèm nào.</div>
                  ) : (
                    <ul className="space-y-1.5 max-h-32 overflow-y-auto">
                      {(taskObj.evidenceFiles || []).map((f, i) => (
                        <li
                          key={i}
                          className="flex items-center justify-between p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900"
                        >
                          <span className="truncate font-semibold">
                            • {f.name} ({f.sizeKB} KB)
                          </span>
                          {canEditSelf && (
                            <button
                              type="button"
                              onClick={() => {
                                setIsDirty(true);
                                setAppData((prev) => {
                                  const st = prev.staff[targetStaff.id];
                                  const q = st.quarters[selectedQuarter];
                                  return {
                                    ...prev,
                                    staff: {
                                      ...prev.staff,
                                      [targetStaff.id]: {
                                        ...st,
                                        quarters: {
                                          ...st.quarters,
                                          [selectedQuarter]: {
                                            ...q,
                                            tasks: q.tasks.map((t) =>
                                              t.id === taskObj.id
                                                ? {
                                                    ...t,
                                                    evidenceFiles: (t.evidenceFiles || []).filter(
                                                      (_, idx) => idx !== i
                                                    ),
                                                  }
                                                : t
                                            ),
                                          },
                                        },
                                      },
                                    },
                                  };
                                });
                              }}
                              className="text-red-600 hover:underline ml-2 shrink-0 font-bold"
                            >
                              Xóa
                            </button>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    2. Mô tả sản phẩm / Đường dẫn minh chứng điện tử (vnEdu, iOffice, Drive):
                  </label>
                  <textarea
                    rows={3}
                    disabled={!canEditSelf}
                    value={taskObj.evidenceNote || ''}
                    onChange={(e) => {
                      const noteVal = e.target.value;
                      setIsDirty(true);
                      setAppData((prev) => {
                        const st = prev.staff[targetStaff.id];
                        const q = st.quarters[selectedQuarter];
                        return {
                          ...prev,
                          staff: {
                            ...prev.staff,
                            [targetStaff.id]: {
                              ...st,
                              quarters: {
                                ...st.quarters,
                                [selectedQuarter]: {
                                  ...q,
                                  tasks: q.tasks.map((t) =>
                                    t.id === taskObj.id ? { ...t, evidenceNote: noteVal } : t
                                  ),
                                },
                              },
                            },
                          },
                        };
                      });
                    }}
                    placeholder="Nhập số hiệu văn bản, link Google Drive, hoặc mô tả kết quả thực hiện..."
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs disabled:bg-slate-100"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={() => {
                      setEvidenceModal(null);
                      showToast('Đã cập nhật minh chứng trực tuyến!');
                    }}
                    className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold"
                  >
                    Xong &amp; Đóng
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ==================================================================== */}
      {/* MODAL 2: NHẬP NGƯỢC ĐIỂM TỪ FILE WORD BIỂU MẪU 03                    */}
      {/* ==================================================================== */}
      {bm03ImportModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden">
            <div className="p-4 bg-emerald-900 text-white flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase">
                Nhập ngược điểm KPI Quý từ Biểu mẫu 03 (.docx / .doc / Copy-Paste từ Word)
              </div>
              <button
                type="button"
                onClick={() => {
                  setBm03ImportModal(false);
                  setBm03ImportError('');
                }}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Cách 1: Chọn tệp BM 03 (.docx, .doc, .html, .txt)
                  </label>
                  <input
                    type="file"
                    accept=".docx,.doc,.html,.htm,.txt"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      e.target.value = '';
                      if (!file) return;
                      setBm03ImportError('');
                      setBm03FileName(file.name);
                      try {
                        const { rows, previewText } = await extractTableRowsFromFile(file);
                        setBm03PasteText(previewText);
                        setBm03ParsedRows(rows);
                        parseBM03FromRows(rows, bm03ImportSource);
                      } catch (err) {
                        setBm03ParsedRows([]);
                        setBm03PreviewRows([]);
                        setBm03ImportError(err?.message || 'Không thể đọc tệp đã chọn.');
                      }
                    }}
                    className="w-full p-2 rounded-xl border border-slate-300 bg-slate-50"
                  />
                  {bm03FileName && (
                    <div className="text-[11px] text-emerald-700 font-semibold mt-1 truncate">
                      Tệp đã chọn: {bm03FileName}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Đọc điểm từ cột trong tệp Biểu mẫu 03
                  </label>
                  <select
                    value={bm03ImportSource}
                    onChange={(e) => {
                      const nextSrc = e.target.value;
                      setBm03ImportSource(nextSrc);
                      if (bm03ParsedRows.length > 0) {
                        parseBM03FromRows(bm03ParsedRows, nextSrc);
                      } else if (bm03PasteText) {
                        parseBM03Text(bm03PasteText, nextSrc);
                      }
                    }}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-white font-bold text-slate-800"
                  >
                    <option value="auto">
                      Tự động ({canEditEval ? 'Ưu tiên cột Người ĐG chấm' : 'Ưu tiên cột Tự chấm'})
                    </option>
                    <option value="self">Đọc từ cột Viên chức tự chấm (SL / CL / TĐ)</option>
                    <option value="eval">Đọc từ cột Người đánh giá chấm (SL / CL / TĐ)</option>
                  </select>
                </div>
              </div>

              {bm03ImportError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 font-bold">
                  ⚠ {bm03ImportError}
                </div>
              )}

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Cách 2: Hoặc bôi đen bảng trong Word (Ctrl+C) rồi dán trực tiếp (Ctrl+V) vào đây
                </label>
                <textarea
                  rows={4}
                  value={bm03PasteText}
                  onChange={(e) => {
                    setBm03ImportError('');
                    setBm03PasteText(e.target.value);
                    parseBM03Text(e.target.value, bm03ImportSource);
                  }}
                  placeholder="Dán nội dung bảng Biểu mẫu 03 có chứa Mã SP (VD: GV1.01, TT1.01-CM...) và các cột SL% CL% TĐ%..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-mono text-[11px]"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 max-h-44 overflow-y-auto">
                <div className="font-bold text-slate-800 mb-1.5 flex items-center justify-between">
                  <span>
                    Kết quả nhận diện tự động ({bm03PreviewRows.length}/{quarterObj.tasks.length} đầu việc):
                  </span>
                  {bm03PreviewRows.length > 0 && (
                    <span className="text-emerald-700">
                      Tổng điểm dự kiến:{' '}
                      {round2(bm03PreviewRows.reduce((s, r) => s + r.pts, 0)).toFixed(2)}đ
                    </span>
                  )}
                </div>
                {bm03PreviewRows.length === 0 ? (
                  <div className="text-slate-500">
                    Chưa nhận diện được dòng điểm nào. Hãy kiểm tra tệp BM 03 có đúng mã đầu việc của{' '}
                    <b>{targetStaff.name}</b> và đã điền số vào các cột SL% / CL% / TĐ% chưa.
                  </div>
                ) : (
                  <div className="space-y-1">
                    {bm03PreviewRows.map((r) => (
                      <div
                        key={r.taskId}
                        className="flex items-center justify-between text-[11px] bg-white px-2.5 py-1 rounded-lg border border-slate-200"
                      >
                        <span className="font-bold text-blue-900">
                          {r.code}{' '}
                          <span className="text-[10px] font-normal text-slate-500">
                            ({r.pickedFrom})
                          </span>
                        </span>
                        <span>
                          SL: <b>{r.sl}%</b> • CL: <b>{r.cl}%</b> • TĐ: <b>{r.td}%</b> →{' '}
                          <b className="text-emerald-700">{r.pts.toFixed(2)}đ</b>
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    setBm03ImportModal(false);
                    setBm03ImportError('');
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={applyBM03Import}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                >
                  Xác nhận nhập điểm ({bm03PreviewRows.length} đầu việc)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 3: NHẬP NGƯỢC ĐIỂM TỪ FILE WORD BIỂU MẪU 07 (30 ĐIỂM)          */}
      {/* ==================================================================== */}
      {bm07ImportModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden">
            <div className="p-4 bg-indigo-900 text-white flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase">
                Nhập ngược điểm Tiêu chí chung (30đ) từ Biểu mẫu 07 (.docx / .doc)
              </div>
              <button
                type="button"
                onClick={() => {
                  setBm07ImportModal(false);
                  setBm07ImportError('');
                }}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Chọn tệp Biểu mẫu 07 (.docx, .doc, .html, .txt) hoặc dán bảng từ Word
                </label>
                <input
                  type="file"
                  accept=".docx,.doc,.html,.htm,.txt"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    e.target.value = '';
                    if (!file) return;
                    setBm07ImportError('');
                    try {
                      const { rows, previewText } = await extractTableRowsFromFile(file);
                      setBm07PasteText(previewText);
                      parseBM07FromRows(rows);
                    } catch (err) {
                      setBm07PreviewRows([]);
                      setBm07ImportError(err?.message || 'Không thể đọc tệp Biểu mẫu 07.');
                    }
                  }}
                  className="w-full p-2 rounded-xl border border-slate-300 bg-slate-50 mb-2"
                />
                {bm07ImportError && (
                  <div className="p-2.5 mb-2 rounded-xl bg-red-50 border border-red-200 text-red-800 font-bold">
                    ⚠ {bm07ImportError}
                  </div>
                )}
                <textarea
                  rows={5}
                  value={bm07PasteText}
                  onChange={(e) => {
                    setBm07ImportError('');
                    setBm07PasteText(e.target.value);
                    parseBM07Text(e.target.value);
                  }}
                  placeholder="Dán nội dung bảng Biểu mẫu 07 (gồm các mã 1.a -> 3.c và điểm đạt)..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-mono text-[11px]"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 max-h-40 overflow-y-auto">
                <div className="font-bold text-slate-800 mb-1">
                  Nhận diện tự động ({bm07PreviewRows.length}/{GENERAL_CRITERIA_30.length} tiêu chí):
                </div>
                {bm07PreviewRows.map((r) => (
                  <div key={r.id} className="flex justify-between text-[11px]">
                    <span className="font-bold text-indigo-900">Tiêu chí {r.id}</span>
                    <span>
                      Điểm: <b>{r.val}</b> / {r.max}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    setBm07ImportModal(false);
                    setBm07ImportError('');
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={applyBM07Import}
                  className="px-4 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white font-bold"
                >
                  Xác nhận nhập điểm BM 07
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 4: NHẬP NGƯỢC ĐIỂM TỪ FILE WORD MẪU TC-06 (ĐÁNH GIÁ TỔ)        */}
      {/* ==================================================================== */}
      {tc06ImportModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden">
            <div className="p-4 bg-blue-900 text-white flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase">
                Nhập ngược mức chấm 0–4 của Tổ từ Mẫu TC-06 (.docx / .doc / Word)
              </div>
              <button
                type="button"
                onClick={() => {
                  setTc06ImportModal(false);
                  setTc06ImportError('');
                }}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Chọn tệp Mẫu TC-06 (.docx, .doc, .html, .txt) hoặc dán bảng từ Word
                </label>
                <input
                  type="file"
                  accept=".docx,.doc,.html,.htm,.txt"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    e.target.value = '';
                    if (!file) return;
                    setTc06ImportError('');
                    try {
                      const { rows, previewText } = await extractTableRowsFromFile(file);
                      setTc06PasteText(previewText);
                      parseTC06FromRows(rows);
                    } catch (err) {
                      setTc06PreviewRows([]);
                      setTc06ImportError(err?.message || 'Không thể đọc tệp Mẫu TC-06.');
                    }
                  }}
                  className="w-full p-2 rounded-xl border border-slate-300 bg-slate-50 mb-2"
                />
                {tc06ImportError && (
                  <div className="p-2.5 mb-2 rounded-xl bg-red-50 border border-red-200 text-red-800 font-bold">
                    ⚠ {tc06ImportError}
                  </div>
                )}
                <textarea
                  rows={5}
                  value={tc06PasteText}
                  onChange={(e) => {
                    setTc06ImportError('');
                    setTc06PasteText(e.target.value);
                    parseTC06Text(e.target.value);
                  }}
                  placeholder="Dán nội dung bảng Mẫu TC-06 (gồm các mã A1.1 -> B4.3 và mức chấm 0–4)..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-mono text-[11px]"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 max-h-40 overflow-y-auto">
                <div className="font-bold text-slate-800 mb-1">
                  Nhận diện tự động ({tc06PreviewRows.length}/{ORG_CRITERIA_25.length} tiêu chí Tổ):
                </div>
                {tc06PreviewRows.map((r) => (
                  <div key={r.id} className="flex justify-between text-[11px]">
                    <span className="font-bold text-blue-900">{r.id}</span>
                    <span>
                      Mức chấm: <b>Mức {r.level}</b>
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    setTc06ImportModal(false);
                    setTc06ImportError('');
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={applyTC06Import}
                  className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold"
                >
                  Xác nhận nhập điểm TC-06
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 5: ĐỔI MẬT KHẨU CÁ NHÂN                                        */}
      {/* ==================================================================== */}
      {changePwModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full overflow-hidden">
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase">
                Đổi mật khẩu đăng nhập — {currentUser.name}
              </div>
              <button
                type="button"
                onClick={() => setChangePwModal(false)}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const curExpected = currentUser.password || '123456';
                if (pwForm.oldPw !== curExpected) {
                  showToast('Mật khẩu hiện tại không đúng!', 'error');
                  return;
                }
                if (pwForm.newPw.trim().length < 4) {
                  showToast('Mật khẩu mới phải có ít nhất 4 ký tự!', 'error');
                  return;
                }
                if (pwForm.newPw !== pwForm.confirmPw) {
                  showToast('Xác nhận mật khẩu mới chưa khớp!', 'error');
                  return;
                }
                setAppData((prev) => ({
                  ...prev,
                  staff: {
                    ...prev.staff,
                    [currentUser.id]: {
                      ...prev.staff[currentUser.id],
                      password: pwForm.newPw.trim(),
                    },
                  },
                }));
                appendLog(currentUser, 'Đổi mật khẩu đăng nhập cá nhân');
                setChangePwModal(false);
                showToast('Đã đổi mật khẩu thành công! Hãy bấm Đẩy lên Cloud để đồng bộ.');
              }}
              className="p-5 space-y-3 text-xs"
            >
              <div>
                <label className="block font-bold text-slate-700 mb-1">Mật khẩu hiện tại</label>
                <input
                  type="password"
                  required
                  value={pwForm.oldPw}
                  onChange={(e) => setPwForm({ ...pwForm, oldPw: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Mật khẩu mới (tối thiểu 4 ký tự)
                </label>
                <input
                  type="password"
                  required
                  value={pwForm.newPw}
                  onChange={(e) => setPwForm({ ...pwForm, newPw: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Nhập lại mật khẩu mới</label>
                <input
                  type="password"
                  required
                  value={pwForm.confirmPw}
                  onChange={(e) => setPwForm({ ...pwForm, confirmPw: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setChangePwModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 font-bold"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold"
                >
                  Lưu mật khẩu mới
                </button>
              </div>
            </form>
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
