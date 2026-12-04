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
} from 'lucide-react';

// ============================================================================
// 1. CẤU HÌNH HỆ THỐNG & HẰNG SỐ TRƯỜNG THPT NAM TRỰC (NĂM HỌC 2026 - 2027)
// ============================================================================
const STORAGE_KEY = 'thpt_nam_truc_kpi_2026_2027_v22';
const SESSION_USER_KEY = 'thpt_nam_truc_current_user_id_v22';
const DEFAULT_GAS_URL =
  'https://script.google.com/macros/s/AKfycbz_placeholder_nam_truc_kpi_2026/exec';

const round2 = (num) => Math.round((Number(num) + Number.EPSILON) * 100) / 100;

const DEPARTMENTS = [
  { id: 'TOAN_TIN', name: 'Tổ Toán - Tin', phtId: 102, headId: 3 },
  { id: 'NGU_VAN', name: 'Tổ Ngữ văn', phtId: 103, headId: 14 },
  { id: 'TIENG_ANH', name: 'Tổ Tiếng Anh', phtId: 103, headId: 26 },
  { id: 'VAT_LY_CN', name: 'Tổ Vật lý - Công nghệ', phtId: 101, headId: 34 },
  { id: 'HOA_SINH', name: 'Tổ Hóa - Sinh', phtId: 102, headId: 47 },
  { id: 'SU_DIA_TD', name: 'Tổ Sử - Địa - GDKT&PL - TD - QPAN', phtId: 102, headId: 60 },
  { id: 'VAN_PHONG', name: 'Tổ Văn phòng', phtId: 103, headId: 77 },
];

const AXES = [
  { id: 'T1', label: 'Trục T1: Nhiệm vụ chính theo VTVL', max: 25 },
  { id: 'T2', label: 'Trục T2: Kế hoạch, hồ sơ, kiểm tra, đánh giá', max: 10 },
  { id: 'T3', label: 'Trục T3: Tổ chức hoạt động, hỗ trợ, bảo đảm CL', max: 10 },
  { id: 'T4', label: 'Trục T4: Phát triển chuyên môn, nguồn lực', max: 10 },
  { id: 'T5', label: 'Trục T5: Nghiên cứu, đổi mới, chuyển đổi số', max: 8 },
  { id: 'T6', label: 'Trục T6: Kiểm tra, báo cáo, công tác chung', max: 7 },
];

// ============================================================================
// 2. BỘ DANH MỤC SẢN PHẨM, CÔNG VIỆC THEO VỊ TRÍ VIỆC LÀM (70,00 ĐIỂM / QUÝ)
// ============================================================================
const POSITION_CATALOGS = [
  {
    id: 'VT01',
    code: 'VCQL 01/GD-THPT',
    title: 'Vị trí 01. Hiệu trưởng Trường THPT — Đào Văn Duẩn (QL1.01-HT – QL6.03-HT)',
    groupLabel: 'Lãnh đạo quản lý nhà trường (Nhóm 1 — Đánh giá riêng theo phân cấp Sở GD&ĐT)',
    tasks: [
      { axis: 'T1', code: 'QL1.01-HT', name: 'Xây dựng chiến lược phát triển và Kế hoạch giáo dục nhà trường năm học 2026 - 2027 (KH 229/KH-THPTNT)', qtyReq: '01 Chiến lược + 01 KHGD', qualReq: 'Sát CT GDPT 2018, 33 lớp / 1.448 HS, Sở phê duyệt', deadline: 'Trước 15/9', evidenceHint: 'Quyết định ban hành KHGD 229; Văn bản phê duyệt Sở GD&ĐT', points: 8.5 },
      { axis: 'T1', code: 'QL1.02-HT', name: 'Ban hành hệ thống quy chế, quy định quản trị nội bộ (Quy chế đánh giá 243, Quy chế chi tiêu nội bộ, Quy chế dân chủ)', qtyReq: '04 Quy chế nội bộ', qualReq: 'Đúng pháp luật, dân chủ, công khai, ký số phát hành', deadline: 'Trước 30/11', evidenceHint: 'Bộ Quy chế nội bộ có quyết định ban hành và đóng dấu', points: 8.5 },
      { axis: 'T1', code: 'QL1.03-HT', name: 'Bố trí, sắp xếp đội ngũ 84 CBGVNV theo Đề án VTVL và trực tiếp giảng dạy HĐTN-HN 01 lớp Khối 11 (3 tiết/tuần)', qtyReq: '105 tiết HĐTN + Phân công 84 người', qualReq: 'Đúng năng lực, đầy đủ giáo án số & sổ đầu bài vnEdu', deadline: 'Hằng tuần / 35 tuần', evidenceHint: 'Phụ lục VII phân công; Sổ đầu bài điện tử vnEdu', points: 8.0 },
      { axis: 'T2', code: 'QL2.01-HT', name: 'Phê duyệt Kế hoạch giáo dục 06 tổ chuyên môn, 01 tổ văn phòng và kế hoạch dạy học 35 tuần', qtyReq: '07 Kế hoạch tổ được duyệt', qualReq: '100% tổ có kế hoạch chuẩn, kiểm soát tiến độ 35 tuần', deadline: 'Đầu mỗi học kỳ', evidenceHint: 'Kế hoạch 07 tổ đã ký duyệt trên iOffice', points: 3.5 },
      { axis: 'T2', code: 'QL2.02-HT', name: 'Chỉ đạo công tác tuyển sinh lớp 10 (11 lớp / 484 HS), quản lý hồ sơ học vụ và các kỳ thi chuẩn hóa', qtyReq: '484 HS lớp 10 + 1.448 học bạ số', qualReq: 'Nghiêm túc quy chế thi, dữ liệu chính xác 100%', deadline: 'Theo đợt thi / Kỳ', evidenceHint: 'Hồ sơ tuyển sinh 10; Sổ đăng bộ; Báo cáo gửi Sở', points: 3.5 },
      { axis: 'T2', code: 'QL2.03-HT', name: 'Chỉ đạo công tác tự đánh giá và Kiểm định chất lượng giáo dục, duy trì trường chuẩn Quốc gia', qtyReq: '01 Kế hoạch + 01 Báo cáo TĐG', qualReq: 'Đầy đủ minh chứng theo tiêu chuẩn KĐCLGD', deadline: 'Quý IV / Cuối năm', evidenceHint: 'Báo cáo tự đánh giá KĐCLGD; Hệ thống minh chứng', points: 3.0 },
      { axis: 'T3', code: 'QL3.01-HT', name: 'Điều hành hoạt động các Hội đồng tư vấn, Hội đồng thi đua - khen thưởng và kỷ luật học sinh', qtyReq: '100% phiên họp Hội đồng', qualReq: 'Dân chủ, công khai, khách quan, đúng thẩm quyền', deadline: 'Định kỳ học kỳ/năm', evidenceHint: 'Biên bản họp Hội đồng; Quyết định khen thưởng/kỷ luật', points: 3.5 },
      { axis: 'T3', code: 'QL3.02-HT', name: 'Đánh giá, xếp loại chất lượng viên chức và 07 đơn vị cấu thành hằng quý, năm học; đồng bộ CSDL quốc gia', qtyReq: '03 Quý + Xếp loại năm 84 CBGVNV', qualReq: 'Đúng tỷ lệ trần HTXS (≤20%/25%), cập nhật CSDL sau 5 ngày', deadline: 'Cuối Quý I, II, III & Năm', evidenceHint: 'Quyết định công nhận xếp loại; Dữ liệu CSDL quốc gia', points: 3.5 },
      { axis: 'T3', code: 'QL3.03-HT', name: 'Xây dựng khối đoàn kết nội bộ, chăm lo đời sống và thực hiện đầy đủ chế độ chính sách người lao động', qtyReq: '100% CBGVNV hưởng đủ chế độ', qualReq: 'Đoàn kết nội bộ, không đơn thư vượt cấp', deadline: 'Hằng tháng / Quý', evidenceHint: 'Hồ sơ lương, thu nhập tăng thêm; Báo cáo Thanh tra ND', points: 3.0 },
      { axis: 'T4', code: 'QL4.01-HT', name: 'Quản lý tài chính, ngân sách và các nguồn tài trợ hợp pháp theo đúng Thông tư 09/2024/TT-BGDĐT', qtyReq: 'Dự toán, quyết toán & công khai', qualReq: 'Thu chi đúng Luật Ngân sách, công khai 100%', deadline: 'Quý / Năm tài chính', evidenceHint: 'Báo cáo quyết toán tài chính; Bảng niêm yết công khai', points: 3.5 },
      { axis: 'T4', code: 'QL4.02-HT', name: 'Quản trị tài sản công, quy hoạch khuôn viên và đầu tư cơ sở vật chất cho 33 phòng học, 09 phòng bộ môn', qtyReq: '02 đợt kiểm kê tài sản/năm', qualReq: 'Không thất thoát tài sản, tối ưu phòng học bộ môn', deadline: 'Tháng 12 & Tháng 5', evidenceHint: 'Biên bản kiểm kê tài sản; Hồ sơ mua sắm sửa chữa', points: 3.5 },
      { axis: 'T4', code: 'QL4.03-HT', name: 'Bảo đảm an toàn tuyệt đối trường học, an ninh trật tự, PCCC & CNCH và mô hình Cổng trường ATGT', qtyReq: 'Phương án PCCC & Trường an toàn', qualReq: 'Không cháy nổ, ngộ độc, tai nạn thương tích nghiêm trọng', deadline: 'Cả năm học', evidenceHint: 'Hồ sơ PCCC; Biên bản kiểm tra an toàn của Công an', points: 3.0 },
      { axis: 'T5', code: 'QL5.01-HT', name: 'Ban hành và chỉ đạo triển khai Kế hoạch chuyển đổi số toàn diện (100% ký số iOffice, học bạ số, vnEdu)', qtyReq: '100% văn bản đi & học bạ ký số', qualReq: 'Khai thác triệt để phần mềm, giảm sổ sách giấy', deadline: 'Đầu năm & Hằng quý', evidenceHint: 'Kế hoạch CĐS; Thống kê tỷ lệ ký số trên iOffice/vnEdu', points: 4.0 },
      { axis: 'T5', code: 'QL5.02-HT', name: 'Nghiên cứu, chỉ đạo áp dụng giải pháp đổi mới công tác quản lý giáo dục (SKKN / Đề tài cấp ngành)', qtyReq: '01 SKKN / Đề tài quản trị', qualReq: 'Tính mới, tính khả thi cao, định lượng hiệu quả', deadline: 'Trước 20/5/2027', evidenceHint: 'Báo cáo SKKN; Quyết định công nhận của Hội đồng', points: 4.0 },
      { axis: 'T6', code: 'QL6.01-HT', name: 'Trực tiếp chỉ đạo và điều hành công tác Kiểm tra nội bộ (KTNB) nhà trường', qtyReq: 'Kế hoạch & Kết luận KTNB', qualReq: 'Khách quan, khắc phục 100% tồn tại sau kiểm tra', deadline: 'Hằng tháng', evidenceHint: 'Quyết định Ban KTNB; Biên bản kết luận kiểm tra', points: 2.5 },
      { axis: 'T6', code: 'QL6.02-HT', name: 'Phối hợp công tác với Đảng ủy, Hội đồng trường, Công đoàn, Đoàn Thanh niên và Ban đại diện CMHS', qtyReq: 'Quy chế & Giao ban liên tịch', qualReq: 'Đồng thuận cao, huy động tốt xã hội hóa giáo dục', deadline: 'Hằng tháng / Quý', evidenceHint: 'Nghị quyết liên tịch; Biên bản họp Hội đồng trường', points: 2.5 },
      { axis: 'T6', code: 'QL6.03-HT', name: 'Thực hiện chế độ thông tin, báo cáo định kỳ, đột xuất và thực hiện nhiệm vụ Sở GD&ĐT giao', qtyReq: '100% báo cáo gửi Sở đúng hạn', qualReq: 'Số liệu chính xác, đồng bộ tuyệt đối CSDL ngành', deadline: 'Theo lịch Sở GD&ĐT', evidenceHint: 'Hệ thống văn bản đi trên iOffice gửi Sở GD&ĐT', points: 2.0 },
    ],
  },
  {
    id: 'VT02_CM',
    code: 'VCQL 02/GD-THPT (CM)',
    title: 'Vị trí 02a. Phó Hiệu trưởng Chuyên môn — Nguyễn Văn Nam (PHT1.01-CM – PHT6.03-CM)',
    groupLabel: 'Nhóm 1 — Phó Hiệu trưởng phụ trách Chuyên môn, Khảo thí, HSG, Ôn thi 12, GDĐP, Hòa nhập, TDTT & GDQPAN',
    tasks: [
      { axis: 'T1', code: 'PHT1.01-CM', name: 'Chủ trì xây dựng Kế hoạch chuyên môn và các phụ lục thời gian, lịch kiểm tra, phân công nhiệm vụ (Phụ lục I, III, VII, VIII)', qtyReq: 'KH Chuyên môn + 04 Phụ lục', qualReq: 'Khớp khung 35 tuần Sở GD&ĐT, khoa học, không chồng chéo', deadline: 'Trước 30/8', evidenceHint: 'Kế hoạch chuyên môn trường; QĐ phân công chuyên môn', points: 8.5 },
      { axis: 'T1', code: 'PHT1.02-CM', name: 'Quản trị và điều hành Thời khóa biểu Buổi 1, Buổi 2; kiểm soát nền nếp dạy học, dạy bù, dạy thay 35 tuần', qtyReq: 'TKB 35 tuần + Sổ dạy thay', qualReq: 'Không cắt xén chương trình, 100% tiết trống có dạy thay', deadline: 'Hằng tuần', evidenceHint: 'Bảng TKB; Sổ theo dõi dạy thay/dạy bù; Sổ báo giảng', points: 8.5 },
      { axis: 'T1', code: 'PHT1.03-CM', name: 'Trực tiếp giảng dạy bộ môn Hóa học lớp 12A2 (03 tiết/tuần = 105 tiết/năm) bảo đảm định mức và chất lượng', qtyReq: '105 tiết thực dạy Hóa 12A2', qualReq: 'Đầy đủ giáo án số CV 5512, phổ điểm đạt chỉ tiêu', deadline: '35 tuần thực dạy', evidenceHint: 'Sổ đầu bài điện tử 12A2; Giáo án số vnEdu', points: 8.0 },
      { axis: 'T2', code: 'PHT2.01-CM', name: 'Thẩm định Kế hoạch dạy học 06 Tổ CM; chỉ đạo chương trình Giáo dục địa phương (35 tiết/khối); kiểm duyệt giáo án số', qtyReq: '06 KH Tổ + KH GDĐP K10-12', qualReq: '100% giáo án ký số đúng hạn, phân phối GDĐP khớp lịch', deadline: 'Tháng 9 & Hằng tháng', evidenceHint: 'Kế hoạch 06 tổ; Kế hoạch GDĐP; Dữ liệu ký duyệt vnEdu', points: 3.5 },
      { axis: 'T2', code: 'PHT2.02-CM', name: 'Chỉ đạo xây dựng ngân hàng ma trận, đặc tả đề kiểm tra định kỳ; chỉ đạo giáo dục hòa nhập HS khuyết tật lớp 11A9', qtyReq: '04 đợt KTĐK + KH hòa nhập 11A9', qualReq: 'Bảo mật đề thi tuyệt đối, khảo thí phù hợp dạng tật 11A9', deadline: 'Giữa kỳ & Cuối kỳ', evidenceHint: 'Hồ sơ đề thi; Kế hoạch giáo dục cá nhân HS 11A9', points: 3.5 },
      { axis: 'T2', code: 'PHT2.03-CM', name: 'Quản lý công tác Bồi dưỡng thường xuyên (BDTX) và đánh giá chuẩn nghề nghiệp 75 giáo viên trên TEMIS', qtyReq: '100% GV hoàn thành TEMIS', qualReq: '100% GV xếp loại Đạt trở lên theo Chuẩn nghề nghiệp', deadline: 'Cuối học kỳ / Năm', evidenceHint: 'Hệ thống TEMIS; Biên bản họp đánh giá 06 tổ', points: 3.0 },
      { axis: 'T3', code: 'PHT3.01-CM', name: 'Chỉ đạo 09 đội tuyển HSG văn hóa K12, thi KHKT/STEM, giải Thể thao học sinh, HKPĐ trường & Hội thao GDQPAN', qtyReq: '09 đội HSG + HKPĐ + GDQPAN', qualReq: 'Đạt chỉ tiêu giải HSG & thể thao tỉnh, tổ chức HKPĐ an toàn', deadline: 'Tháng 8 đến Tháng 4', evidenceHint: 'QĐ thành lập đội tuyển; Giấy chứng nhận giải cấp tỉnh', points: 4.0 },
      { axis: 'T3', code: 'PHT3.02-CM', name: 'Quản lý và chỉ đạo công tác ôn thi tốt nghiệp THPT năm 2027 cho 500 học sinh Khối 12 phân hóa 3 đối tượng', qtyReq: 'KH ôn Buổi 2 + 04 đợt thi thử', qualReq: 'Tỷ lệ đỗ tốt nghiệp 100%, giữ vững thứ hạng tỉnh', deadline: 'Tháng 10 đến Tháng 6', evidenceHint: 'Bảng điểm thi thử TN 4 đợt; Báo cáo phân hóa K12', points: 3.0 },
      { axis: 'T3', code: 'PHT3.03-CM', name: 'Chỉ đạo sinh hoạt tổ chuyên môn theo Nghiên cứu bài học (≥ 2 chuyên đề/tổ/kỳ) và hỗ trợ giáo viên trẻ', qtyReq: '≥ 24 chuyên đề NCBH toàn trường', qualReq: 'Sinh hoạt thực chất, hỗ trợ GV mới tiếp cận CT GDPT 2018', deadline: 'Hằng tháng / Học kỳ', evidenceHint: 'Biên bản SHCM 06 tổ; Giáo án minh họa chuyên đề', points: 3.0 },
      { axis: 'T4', code: 'PHT4.01-CM', name: 'Phụ trách Tiêu chuẩn 1 và Tiêu chuẩn 2 trong kiểm định chất lượng giáo dục và trường chuẩn Quốc gia', qtyReq: 'Báo cáo TĐG Tiêu chuẩn 1 & 2', qualReq: 'Đạt 100% tiêu chí Tiêu chuẩn 1 & 2, mã hóa minh chứng chuẩn', deadline: 'Quý I & Quý IV', evidenceHint: 'Hồ sơ TĐG Tiêu chuẩn 1, 2; Hộp minh chứng kiểm định', points: 3.5 },
      { axis: 'T4', code: 'PHT4.02-CM', name: 'Chỉ đạo khai thác thiết bị dạy học và quản lý hoạt động an toàn 09 phòng học bộ môn KHTN, Tin học, Ngoại ngữ', qtyReq: 'Lịch thực hành 09 phòng BM', qualReq: '100% tiết thực hành mượn thiết bị, an toàn hóa chất tuyệt đối', deadline: 'Hằng tuần', evidenceHint: 'Sổ sử dụng phòng học bộ môn; Sổ mượn trả thiết bị', points: 3.5 },
      { axis: 'T4', code: 'PHT4.03-CM', name: 'Tham mưu bồi dưỡng, quy hoạch và phát triển đội ngũ giáo viên cốt cán các bộ môn văn hóa', qtyReq: 'Danh sách & Kế hoạch GV cốt cán', qualReq: '100% GV tập huấn hoàn thành tốt và nhân rộng tại trường', deadline: 'Định kỳ kỳ / năm', evidenceHint: 'QĐ cử tập huấn; Báo cáo sau tập huấn chuyên môn', points: 3.0 },
      { axis: 'T5', code: 'PHT5.01-CM', name: 'Chỉ đạo ứng dụng công nghệ số, trí tuệ nhân tạo (AI) và phần mềm chấm thi, phân tích phổ điểm trực quan', qtyReq: 'Ngân hàng đề số & chấm tự động', qualReq: 'Rút ngắn xử lý điểm thi, biểu đồ phân tích năng lực trực quan', deadline: 'Hằng quý / Đợt thi', evidenceHint: 'Dữ liệu phần mềm khảo thí; Báo cáo ứng dụng AI', points: 4.0 },
      { axis: 'T5', code: 'PHT5.02-CM', name: 'Chủ trì hoặc tham gia nghiên cứu đề tài, sáng kiến cải tiến nâng cao chất lượng chuyên môn dạy học', qtyReq: '01 SKKN / Đề tài chuyên môn', qualReq: 'Được Hội đồng ngành xếp loại Đạt trở lên, ứng dụng thực tế', deadline: 'Tháng 4/2027', evidenceHint: 'Bản thuyết minh SKKN; QĐ công nhận SKKN cấp ngành', points: 4.0 },
      { axis: 'T6', code: 'PHT6.01-CM', name: 'Trực tiếp thực hiện kiểm tra chuyên môn, kiểm tra việc ghi sổ điểm, sổ đầu bài, giáo án của giáo viên', qtyReq: 'Biên bản kiểm tra chuyên đề/đột xuất', qualReq: 'Phát hiện và chấn chỉnh kịp thời sai lệch tiến độ, điểm số', deadline: 'Hằng tháng', evidenceHint: 'Hồ sơ kiểm tra chuyên môn; Kết luận kiểm tra nội bộ', points: 2.5 },
      { axis: 'T6', code: 'PHT6.02-CM', name: 'Tổng hợp số liệu, báo cáo định kỳ chuyên môn gửi Sở GD&ĐT; thẩm định 03 tổ phụ trách (Toán-Tin, Hóa-Sinh, Sử-Địa-TD)', qtyReq: 'Báo cáo gửi Sở + Thẩm định 03 tổ', qualReq: 'Số liệu chính xác tuyệt đối, đồng bộ CSDL ngành', deadline: 'Đúng lịch Sở & Cuối quý', evidenceHint: 'Văn bản báo cáo Sở GD&ĐT; Bảng thẩm định 03 tổ', points: 2.5 },
      { axis: 'T6', code: 'PHT6.03-CM', name: 'Thực hiện các nhiệm vụ đột xuất khác do Hiệu trưởng và Sở GD&ĐT giao', qtyReq: '100% nhiệm vụ đột xuất được giao', qualReq: 'Đáp ứng tiến độ, bảo đảm an toàn, thông suốt hoạt động', deadline: 'Đột xuất theo vụ việc', evidenceHint: 'Phiếu giao việc; Báo cáo kết quả công việc phát sinh', points: 2.0 },
    ],
  },
  {
    id: 'VT02_CS',
    code: 'VCQL 02/GD-THPT (CS)',
    title: 'Vị trí 02b. Phó Hiệu trưởng CSVC, HS, HĐGD & Văn thư — Nguyễn Thị Nhàn (PHT1.01-CS – PHT6.03-CS)',
    groupLabel: 'Nhóm 1 — Phó Hiệu trưởng phụ trách CSVC, Thư viện, Đạo đức HS, HĐTN-HN, Đoàn thể, TVTL & Văn thư - Lưu trữ',
    tasks: [
      { axis: 'T1', code: 'PHT1.01-CS', name: 'Xây dựng và điều hành Kế hoạch quản trị CSVC, Thư viện chuẩn mức độ 1 và kế hoạch công tác học sinh, HĐTN-HN', qtyReq: '01 KH CSVC + 01 KH Công tác HS', qualReq: 'Khai thác hiệu quả 33 phòng học, 09 phòng BM, Thư viện chuẩn', deadline: 'Trước 15/9', evidenceHint: 'Kế hoạch CSVC & Công tác HS được Hiệu trưởng phê duyệt', points: 8.5 },
      { axis: 'T1', code: 'PHT1.02-CS', name: 'Quản trị nền nếp kỷ cương học đường, trường học an toàn và duy trì mô hình Cổng trường ATGT cho 1.448 học sinh', qtyReq: '100% (1.448 HS) ký cam kết ATGT', qualReq: 'Không bạo lực học đường, không tai nạn giao thông nghiêm trọng', deadline: 'Hằng ngày / 35 tuần', evidenceHint: 'Bản cam kết 1.448 HS; Nhật ký phối hợp Công an xã', points: 8.5 },
      { axis: 'T1', code: 'PHT1.03-CS', name: 'Trực tiếp giảng dạy HĐTN-HN Khối 11 (01 lớp, 3 tiết/tuần) và phụ trách công tác Tư vấn tâm lý học sinh (2 tiết/tuần)', qtyReq: '105 tiết HĐTN + Hồ sơ TVTL', qualReq: 'Tiết học sinh động, bảo mật tuyệt đối thông tin tư vấn HS', deadline: '35 tuần / Thường xuyên', evidenceHint: 'Sổ đầu bài lớp 11; Giáo án số; Sổ nhật ký phòng TVTL', points: 8.0 },
      { axis: 'T2', code: 'PHT2.01-CS', name: 'Chỉ đạo thực hiện chương trình Hoạt động trải nghiệm, hướng nghiệp (105 tiết/năm/khối) và chuyên đề trải nghiệm toàn trường', qtyReq: 'KH HĐTN 33 lớp + Chuyên đề trường', qualReq: '100% lớp học đủ số tiết, đánh giá rèn luyện khách quan', deadline: 'Tháng 9 & Hằng tuần', evidenceHint: 'Kế hoạch HĐTN-HN; Bảng điểm đánh giá trên vnEdu', points: 3.5 },
      { axis: 'T2', code: 'PHT2.02-CS', name: 'Quản lý hồ sơ rèn luyện 33 lớp; trực tiếp chỉ đạo công tác Văn thư - Lưu trữ, quản lý con dấu, chứng thư số (NĐ 30/2020)', qtyReq: '100% văn bản đi/đến đúng NĐ 30', qualReq: 'Xử lý văn bản kịp thời, quản lý con dấu chặt chẽ, số hóa hồ sơ', deadline: 'Thường xuyên / Học kỳ', evidenceHint: 'Phần mềm iOffice; Sổ văn bản đi/đến; Biên bản kiểm tra VT', points: 3.5 },
      { axis: 'T2', code: 'PHT2.03-CS', name: 'Chỉ đạo công tác Y tế trường học, quản lý hồ sơ theo dõi sức khỏe và Bảo hiểm y tế (BHYT) đạt 100% (1.448 HS)', qtyReq: '100% (1.448 HS) tham gia BHYT', qualReq: 'Chăm sóc sức khỏe ban đầu & sơ cấp cứu kịp thời', deadline: 'Hằng tháng / Học kỳ', evidenceHint: 'Danh sách cấp thẻ BHYT; Sổ theo dõi sức khỏe phòng Y tế', points: 3.0 },
      { axis: 'T3', code: 'PHT3.01-CS', name: 'Điều hành hoạt động 09 Câu lạc bộ sở thích, hội thi văn nghệ (Giai điệu Tuổi hồng/20-11), diễn đàn học đường & Đoàn TN', qtyReq: '09 CLB + Hội diễn văn nghệ trường', qualReq: 'Thu hút >85% học sinh tham gia, rèn luyện kỹ năng mềm', deadline: 'Hằng tháng / Sự kiện', evidenceHint: 'QĐ thành lập 09 CLB; Kế hoạch hội thi; Tư liệu sự kiện', points: 4.0 },
      { axis: 'T3', code: 'PHT3.02-CS', name: 'Chỉ đạo phong trào thi đua xây dựng trường học Xanh - Sạch - Đẹp - An toàn - Hạnh phúc tại 33 lớp', qtyReq: 'Tiêu chí thi đua 33 lớp', qualReq: '100% phòng học, khu vệ sinh sạch sẽ, khuôn viên khang trang', deadline: 'Hằng tuần / Học kỳ', evidenceHint: 'Bảng xếp loại thi đua tuần; Biên bản kiểm tra vệ sinh', points: 3.0 },
      { axis: 'T3', code: 'PHT3.03-CS', name: 'Chỉ đạo công tác chủ nhiệm 33 lớp, giao ban GVCN hằng tháng và tổ chức Hội thi Giáo viên chủ nhiệm giỏi cấp trường', qtyReq: 'Giao ban GVCN + Hội thi GVCN giỏi', qualReq: 'Nâng cao kỹ năng quản trị lớp của 33 GVCN', deadline: 'Hằng tháng / HK II', evidenceHint: 'Biên bản giao ban GVCN; QĐ công nhận GVCN giỏi', points: 3.0 },
      { axis: 'T4', code: 'PHT4.01-CS', name: 'Quản lý bảo dưỡng định kỳ hệ thống điện, nước, máy tính, quạt, đèn chiếu sáng cho 33 phòng học', qtyReq: 'Nhật ký bảo dưỡng 33 phòng học', qualReq: 'Khắc phục hư hỏng trong 24h, an toàn điện tuyệt đối', deadline: 'Trước khai giảng & Giữa kỳ', evidenceHint: 'Phiếu đề xuất sửa chữa; Biên bản nghiệm thu CSVC', points: 4.0 },
      { axis: 'T4', code: 'PHT4.02-CS', name: 'Quản trị và phát triển hoạt động Thư viện trường học đạt chuẩn mức độ 1, phát triển văn hóa đọc cho học sinh', qtyReq: 'Kế hoạch Thư viện & Ngày hội đọc', qualReq: 'Giữ vững Thư viện chuẩn mức 1, bổ sung sách tham khảo', deadline: 'Hằng tuần / Năm', evidenceHint: 'Sổ bạn đọc; Sổ mượn trả sách; Biên bản kiểm kê thư viện', points: 3.0 },
      { axis: 'T4', code: 'PHT4.03-CS', name: 'Tham mưu bồi dưỡng nâng cao chất lượng phục vụ cho nhân viên văn phòng, thư viện, thiết bị, y tế, bảo vệ, tạp vụ', qtyReq: 'Kế hoạch & Phiếu đánh giá nhân viên', qualReq: '100% nhân viên chấp hành ngày giờ công, thái độ văn minh', deadline: 'Hằng quý / Năm học', evidenceHint: 'Phiếu đánh giá nhân viên; Biên bản họp Tổ Văn phòng', points: 3.0 },
      { axis: 'T5', code: 'PHT5.01-CS', name: 'Ứng dụng công nghệ số quản lý nền nếp học sinh, sổ liên lạc điện tử vnEdu, cổng TTĐT và fanpage chính thức của trường', qtyReq: 'Sổ liên lạc vnEdu & Fanpage trường', qualReq: '100% phụ huynh nhận thông tin chuyên cần trong ngày', deadline: 'Hằng ngày / Tuần', evidenceHint: 'Báo cáo tương tác vnEdu; Lịch sử tin bài Website/Fanpage', points: 4.0 },
      { axis: 'T5', code: 'PHT5.02-CS', name: 'Nghiên cứu giải pháp đổi mới công tác giáo dục kỹ năng sống, phòng ngừa bạo lực học đường (SKKN / Chuyên đề)', qtyReq: '01 Chuyên đề / SKKN kỹ năng sống', qualReq: 'Nghiệm thu đạt, tác động tích cực chuyển biến HS', deadline: 'Trước 20/5/2027', evidenceHint: 'Báo cáo chuyên đề KNS; Bản thuyết minh SKKN', points: 4.0 },
      { axis: 'T6', code: 'PHT6.01-CS', name: 'Trực tiếp kiểm tra vệ sinh môi trường, an toàn trường học, PCCC và nền nếp học sinh; trực lãnh đạo tuần BGH', qtyReq: 'Biên bản kiểm tra & Sổ trực tuần', qualReq: 'Phát hiện, xử lý kịp thời nguy cơ mất an toàn trường học', deadline: 'Hằng tuần / Tháng', evidenceHint: 'Sổ trực tuần BGH; Biên bản kiểm tra an toàn PCCC', points: 2.5 },
      { axis: 'T6', code: 'PHT6.02-CS', name: 'Tổng hợp báo cáo công tác học sinh, an ninh trật tự, y tế, văn thư gửi Sở GD&ĐT; thẩm định 03 tổ (Văn, Anh, Văn phòng)', qtyReq: 'Báo cáo gửi Sở + Thẩm định 03 tổ', qualReq: 'Báo cáo trung thực, đột xuất trong 2 giờ khi có vụ việc', deadline: 'Hằng tháng / Quý', evidenceHint: 'Văn bản báo cáo Sở & Công an xã; Bảng thẩm định 03 tổ', points: 2.5 },
      { axis: 'T6', code: 'PHT6.03-CS', name: 'Thực hiện các nhiệm vụ đột xuất khác do Hiệu trưởng và cấp có thẩm quyền giao', qtyReq: '100% nhiệm vụ đột xuất được giao', qualReq: 'Hoàn thành tốt, bảo đảm an toàn học sinh và uy tín trường', deadline: 'Đột xuất theo vụ việc', evidenceHint: 'Phiếu giao việc; Báo cáo kết quả thực hiện', points: 2.0 },
    ],
  },
  {
    id: 'VT03',
    code: 'VCQL 03/GD-THPT',
    title: 'Vị trí 03. Tổ trưởng Tổ Chuyên môn (TT1.01-CM – TT6.03-CM — Định mức 15 tiết/tuần theo TT 99)',
    groupLabel: 'Nhóm 1 — Tổ trưởng 06 Tổ Chuyên môn (Định mức 18t - giảm 3t TTCM = 15t/tuần = 525t/năm)',
    tasks: [
      { axis: 'T1', code: 'TT1.01-CM', name: 'Trực tiếp giảng dạy bộ môn theo định mức đã giảm trừ nhiệm vụ quản lý tổ (chuẩn 15 tiết/tuần = 525 tiết/năm 35 tuần)', qtyReq: '100% số tiết dạy phân công', qualReq: 'Giảng dạy đúng tiến độ PPCT, phổ điểm đạt chỉ tiêu', deadline: '35 tuần thực học', evidenceHint: 'Sổ đầu bài điện tử vnEdu; Lịch báo giảng', points: 10.0 },
      { axis: 'T1', code: 'TT1.02-CM', name: 'Xây dựng Kế hoạch bài dạy (giáo án) số hóa của cá nhân theo tiến trình 4 hoạt động', qtyReq: '100% bài dạy có giáo án số', qualReq: 'Đúng hướng dẫn Bộ GD&ĐT, ký số trước khi lên lớp 1 tuần', deadline: 'Trước 01 tuần lên lớp', evidenceHint: 'Kế hoạch bài dạy ký số trên vnEdu / OneDrive', points: 8.0 },
      { axis: 'T1', code: 'TT1.03-CM', name: 'Kiểm tra, đánh giá thường xuyên, định kỳ và quản lý học sinh các lớp giảng dạy', qtyReq: '100% đầu điểm cập nhật vnEdu', qualReq: 'Chấm khách quan, trả bài đúng lịch, khớp dữ liệu vnEdu', deadline: 'Hằng tuần / Đợt KTĐK', evidenceHint: 'Sổ đánh giá học sinh; Bài kiểm tra; Dữ liệu vnEdu', points: 7.0 },
      { axis: 'T2', code: 'TT2.01-CM', name: 'Xây dựng Kế hoạch giáo dục của tổ chuyên môn và kế hoạch dạy học môn học 35 tuần', qtyReq: '01 KH giáo dục tổ + KH môn học', qualReq: 'Bám sát CT GDPT 2018 & KH 229, được BGH phê duyệt', deadline: 'Trước 15/9', evidenceHint: 'Kế hoạch giáo dục tổ CM đã ký số phê duyệt', points: 2.5 },
      { axis: 'T2', code: 'TT2.02-CM', name: 'Tham mưu phương án phân công chuyên môn, giảng dạy, kiêm nhiệm và TKB của tổ', qtyReq: 'Bảng đề xuất phân công 100% GV tổ', qualReq: 'Công bằng, đúng định mức Thông tư 99 và sở trường GV', deadline: 'Tháng 8 & Đầu HK II', evidenceHint: 'Bảng phân công nhiệm vụ tổ; Ý kiến thẩm định PHT', points: 2.5 },
      { axis: 'T2', code: 'TT2.03-CM', name: 'Theo dõi, kiểm soát tiến độ thực hiện chương trình 35 tuần; điều hành dạy bù, dạy thay trong tổ', qtyReq: 'Sổ tiến độ & 100% tiết trống dạy thay', qualReq: 'Không cắt xén chương trình, dạy thay được phê duyệt', deadline: 'Hằng tuần / Tháng', evidenceHint: 'Sổ báo giảng điện tử; Sổ theo dõi dạy thay, dạy bù', points: 2.5 },
      { axis: 'T2', code: 'TT2.04-CM', name: 'Đề xuất danh mục xuất bản phẩm tham khảo, học liệu số và thiết bị dạy học bộ môn của tổ', qtyReq: 'Danh mục đề xuất SGK, TBDH tổ', qualReq: 'Đúng nhu cầu thực tế GV và HS, khai thác hiệu quả CSVC', deadline: 'Đầu năm / Học kỳ', evidenceHint: 'Tờ trình đề xuất thiết bị, học liệu có xác nhận BGH', points: 2.5 },
      { axis: 'T3', code: 'TT3.01-CM', name: 'Thẩm định, kiểm duyệt Kế hoạch bài dạy (giáo án) của giáo viên trong tổ định kỳ 2 tuần/lần', qtyReq: '100% giáo án GV tổ ký duyệt đúng hạn', qualReq: 'Nhận xét cụ thể ưu điểm/tồn tại, bảo đảm pháp lý trước dạy', deadline: '2 tuần / lần', evidenceHint: 'Lịch sử ký duyệt giáo án số trên hệ thống vnEdu', points: 2.5 },
      { axis: 'T3', code: 'TT3.02-CM', name: 'Chủ trì xây dựng ma trận, đặc tả và ngân hàng đề kiểm tra định kỳ chung của trường', qtyReq: 'Bộ ma trận, đặc tả & đề GK, CK', qualReq: 'Đúng ma trận đặc tả, phân hóa cao, bảo mật tuyệt đối', deadline: 'Giữa & Cuối mỗi HK', evidenceHint: 'Bộ đề thi gốc, bản đặc tả có chữ ký TT & PHT CM', points: 2.5 },
      { axis: 'T3', code: 'TT3.03-CM', name: 'Chủ trì chấm chéo tập trung, phân tích kết quả phổ điểm và đề xuất giải pháp cải thiện chất lượng', qtyReq: 'Báo cáo phân tích phổ điểm sau KTĐK', qualReq: 'Chỉ rõ nguyên nhân điểm thấp, lập danh sách HS phụ đạo', deadline: 'Sau mỗi đợt KTĐK', evidenceHint: 'Báo cáo phân tích phổ điểm tổ; Biên bản rút kinh nghiệm', points: 2.5 },
      { axis: 'T3', code: 'TT3.04-CM', name: 'Chỉ đạo kế hoạch phụ đạo học sinh chưa đạt và kế hoạch ôn thi tốt nghiệp THPT Khối 12 của tổ', qtyReq: 'KH phụ đạo & Chương trình ôn K12', qualReq: 'HS yếu tiến bộ, thi thử TN THPT đạt mục tiêu trường giao', deadline: 'Hằng tháng / Học kỳ', evidenceHint: 'Kế hoạch phụ đạo; Danh sách lớp ôn Buổi 2', points: 2.5 },
      { axis: 'T4', code: 'TT4.01-CM', name: 'Điều hành sinh hoạt tổ chuyên môn định kỳ (ít nhất 2 tuần/lần; tối thiểu 18 buổi/năm)', qtyReq: '≥ 18 buổi SHCM/năm có biên bản', qualReq: 'Sinh hoạt đúng lịch, trọng tâm học thuật, 100% tham dự', deadline: '2 tuần / lần', evidenceHint: 'Sổ nghị quyết tổ CM; Biên bản họp tổ định kỳ', points: 3.0 },
      { axis: 'T4', code: 'TT4.02-CM', name: 'Tổ chức dự giờ, hội giảng và hỗ trợ bồi dưỡng nâng cao năng lực sư phạm cho tổ viên', qtyReq: 'Mỗi GV được dự giờ ≥ 2 tiết/kỳ', qualReq: 'Đánh giá giờ dạy công tâm, giúp đỡ GV trẻ/mới tiến bộ', deadline: 'Thường xuyên trong kỳ', evidenceHint: 'Phiếu đánh giá giờ dạy; Biên bản nhận xét tiết dạy', points: 2.5 },
      { axis: 'T4', code: 'TT4.03-CM', name: 'Đôn đốc hoàn thành Bồi dưỡng thường xuyên (BDTX) và đánh giá chuẩn nghề nghiệp giáo viên trên TEMIS', qtyReq: '100% GV tổ hoàn thành BDTX TEMIS', qualReq: 'Đánh giá đúng thực chất, minh chứng đầy đủ trên TEMIS', deadline: 'Cuối mỗi HK / Năm', evidenceHint: 'Biên bản họp tổ đánh giá chuẩn NN; Dữ liệu TEMIS', points: 2.5 },
      { axis: 'T4', code: 'TT4.04-CM', name: 'Quản lý việc khai thác, sử dụng thiết bị dạy học và an toàn tại các phòng học bộ môn của tổ', qtyReq: '100% tiết thực hành mượn TBDH', qualReq: 'Thiết bị sử dụng an toàn, không thất thoát, hư hỏng', deadline: 'Hằng tuần / Tháng', evidenceHint: 'Sổ mượn thiết bị dạy học; Sổ phòng học bộ môn', points: 2.0 },
      { axis: 'T5', code: 'TT5.01-CM', name: 'Chủ trì tổ chức sinh hoạt chuyên môn theo Nghiên cứu bài học (NCBH) (≥ 02 chuyên đề/kỳ)', qtyReq: '04 chuyên đề NCBH/năm', qualReq: 'Đúng quy trình 4 bước Bộ GD&ĐT, giải quyết bài toán khó PPDH', deadline: 'Học kỳ I & Học kỳ II', evidenceHint: 'Hồ sơ chuyên đề NCBH; Giáo án minh họa', points: 3.0 },
      { axis: 'T5', code: 'TT5.02-CM', name: 'Xây dựng kho học liệu số dùng chung của tổ và chỉ đạo ứng dụng công nghệ/AI trong dạy học', qtyReq: 'Kho học liệu số tổ trên OneDrive', qualReq: 'Học liệu chuẩn xác theo chủ đề, 100% GV khai thác', deadline: 'Hằng quý / Năm học', evidenceHint: 'Kho học liệu số của tổ trên OneDrive; Link chia sẻ', points: 2.5 },
      { axis: 'T5', code: 'TT5.03-CM', name: 'Nghiên cứu, tổ chức đánh giá sáng kiến kinh nghiệm (SKKN) và hướng dẫn thi KHKT/STEM cấp tổ', qtyReq: '01 SKKN cá nhân + Thẩm định SKKN tổ', qualReq: 'SKKN thực tiễn cao, dự án STEM/KHKT đúng tiến độ', deadline: 'Tháng 4/2027', evidenceHint: 'Báo cáo SKKN; Hồ sơ thẩm định SKKN tổ; Dự án STEM', points: 2.5 },
      { axis: 'T6', code: 'TT6.01-CM', name: 'Trực tiếp thực hiện công tác kiểm tra chuyên môn nội bộ theo kế hoạch của nhà trường', qtyReq: 'Kiểm tra chuyên đề/toàn diện ≥ 2 đợt', qualReq: 'Đánh giá chính xác, đôn đốc GV khắc phục hạn chế', deadline: 'Theo kế hoạch KTNB', evidenceHint: 'Biên bản kiểm tra hồ sơ CM; Sổ theo dõi KTNB tổ', points: 2.0 },
      { axis: 'T6', code: 'TT6.02-CM', name: 'Thực hiện chế độ thông tin, báo cáo định kỳ của tổ gửi BGH và phục vụ công tác khảo thí', qtyReq: '100% báo cáo tháng, kỳ, năm đúng hạn', qualReq: 'Số liệu chính xác tuyệt đối, phân tích sâu hoạt động tổ', deadline: 'Tháng, Quý, Học kỳ', evidenceHint: 'Văn bản báo cáo tổ; Xác nhận nộp trên iOffice', points: 2.5 },
      { axis: 'T6', code: 'TT6.03-CM', name: 'Thực hiện theo dõi, chấm điểm KPI quý cho tổ viên (Biểu mẫu 03) và nhiệm vụ đột xuất BGH giao', qtyReq: 'Bảng điểm KPI Quý I, II, III của tổ', qualReq: 'Chấm công tâm, bám sát minh chứng, không khiếu nại', deadline: '25/12, 19/3, 08/6', evidenceHint: 'Bảng chấm điểm KPI quý tổ viên; Phiếu giao việc đột xuất', points: 2.5 },
    ],
  },
  {
    id: 'VT04',
    code: 'VCQL 03/GD-THPT (VP)',
    title: 'Vị trí 04. Tổ trưởng Tổ Văn phòng — Lê Thị Thịnh (TTVP1.01 – TTVP6.03 — Chế độ 40 giờ/tuần)',
    groupLabel: 'Nhóm 1 — Tổ trưởng Tổ Văn phòng điều hành 12 đầu việc hành chính (VP01 – VP12)',
    tasks: [
      { axis: 'T1', code: 'TTVP1.01', name: 'Trực tiếp thực thi nhiệm vụ chuyên môn nghiệp vụ được phân công phụ trách chính (Kế toán / Tài chính trường)', qtyReq: '100% chứng từ, sổ sách kế toán', qualReq: 'Tuân thủ nghiêm Luật Ngân sách, Luật Kế toán, khớp số liệu', deadline: 'Hằng ngày / Tháng', evidenceHint: 'Hệ thống sổ sách kế toán; Báo cáo tài chính; Chứng từ', points: 10.0 },
      { axis: 'T1', code: 'TTVP1.02', name: 'Quản trị, điều hành thông suốt các hoạt động hành chính, phục vụ và hỗ trợ giáo dục cho 33 lớp học', qtyReq: '100% điều kiện điện, nước, CSVC', qualReq: 'Không gián đoạn dạy học, xử lý sự cố trong vòng 24 giờ', deadline: 'Hằng ngày / Tuần', evidenceHint: 'Nhật ký vận hành công sở; Phiếu xử lý yêu cầu phục vụ', points: 8.0 },
      { axis: 'T1', code: 'TTVP1.03', name: 'Quản lý, kiểm soát tính pháp lý và độ chính xác của các hồ sơ, văn bản trình Hiệu trưởng ký ban hành', qtyReq: '100% văn bản, hợp đồng được rà soát', qualReq: 'Chuẩn thể thức Nghị định 30/2020/NĐ-CP, chặt chẽ pháp lý', deadline: 'Thường xuyên phát sinh', evidenceHint: 'Văn bản đi phát hành; Phiếu trình có chữ ký kiểm soát', points: 7.0 },
      { axis: 'T2', code: 'TTVP2.01', name: 'Xây dựng Kế hoạch hoạt động của Tổ Văn phòng năm học 2026 - 2027 và lịch công tác tuần/tháng (VP01–VP12)', qtyReq: '01 KH năm + 02 KH kỳ + Lịch tháng', qualReq: 'Rõ tiến độ 12 đầu việc VP01–VP12, phân công từng nhân viên', deadline: 'Trước 15/9', evidenceHint: 'Kế hoạch hoạt động Tổ Văn phòng được HT phê duyệt', points: 2.5 },
      { axis: 'T2', code: 'TTVP2.02', name: 'Tham mưu phương án phân công nhiệm vụ, ca trực, ngày công, giờ công cho nhân viên tổ (bao gồm Thư viện & Thiết bị)', qtyReq: 'Bảng phân công & Lịch trực 24/24h', qualReq: 'Bố trí hợp lý, bảo đảm trực bảo vệ, phục vụ an toàn 24/24h', deadline: 'Tháng 8 & Đầu các kỳ', evidenceHint: 'Bảng phân công Tổ Văn phòng; Lịch trực bảo vệ, phục vụ', points: 2.5 },
      { axis: 'T2', code: 'TTVP2.03', name: 'Đôn đốc, kiểm tra công tác quản lý hồ sơ học bạ, sổ đăng bộ, hồ sơ tuyển sinh 33 lớp (1.448 HS)', qtyReq: '100% sổ đăng bộ, học bạ số 1.448 HS', qualReq: 'Khớp đúng 100% hồ sơ gốc và CSDL ngành, không thất lạc', deadline: 'Hằng tháng / Học kỳ', evidenceHint: 'Sổ đăng bộ; Sổ cấp bằng TN; Hồ sơ lưu trữ Giáo vụ', points: 2.5 },
      { axis: 'T2', code: 'TTVP2.04', name: 'Chỉ đạo công tác kiểm kê tài sản, cơ sở vật chất, thiết bị dạy học định kỳ (02 lần/năm)', qtyReq: '02 Biên bản kiểm kê tài sản toàn trường', qualReq: 'Số liệu khớp thực tế và sổ kế toán, rõ trách nhiệm từng phòng', deadline: 'Tháng 12/2026 & Tháng 5/2027', evidenceHint: 'Biên bản kiểm kê tài sản toàn trường; Báo cáo CSVC', points: 2.5 },
      { axis: 'T3', code: 'TTVP3.01', name: 'Đôn đốc, kiểm tra công tác Văn thư - Lưu trữ, bảo quản an toàn con dấu và chứng thư số của trường', qtyReq: '100% văn bản đến chuyển trong ngày', qualReq: 'Đóng dấu đúng thẩm quyền, bảo mật tuyệt đối, quản lý ký số', deadline: 'Hằng ngày / Thường xuyên', evidenceHint: 'Sổ đăng ký văn bản đi/đến; Sổ theo dõi sử dụng con dấu', points: 2.5 },
      { axis: 'T3', code: 'TTVP3.02', name: 'Điều hành công tác phục vụ hậu cần cho các kỳ thi tuyển sinh lớp 10, tốt nghiệp THPT và hội nghị', qtyReq: '100% CSVC phòng thi & hội nghị', qualReq: 'Hoàn thành trước ngày thi tối thiểu 01 ngày, không thiếu sót', deadline: 'Theo các đợt thi / Hội nghị', evidenceHint: 'Biên bản bàn giao CSVC hội đồng thi; QĐ phân công', points: 2.5 },
      { axis: 'T3', code: 'TTVP3.03', name: 'Giám sát công tác vệ sinh môi trường, an toàn trường học, PCCC và trật tự cổng trường', qtyReq: '33 phòng học & khu vệ sinh sạch sẽ', qualReq: 'Không để xảy ra cháy nổ, ngộ độc thực phẩm hay mất cắp', deadline: 'Hằng ngày / Tuần', evidenceHint: 'Nhật ký kiểm tra vệ sinh; Biên bản kiểm tra PCCC', points: 2.5 },
      { axis: 'T3', code: 'TTVP3.04', name: 'Phối hợp giám sát công tác Y tế trường học, Thư viện, Thiết bị thí nghiệm và chăm sóc sức khỏe học sinh', qtyReq: '100% HS theo dõi sức khỏe & mượn sách', qualReq: 'Tủ thuốc đủ cơ số, thư viện & thiết bị phục vụ kịp thời', deadline: 'Thường xuyên trong kỳ', evidenceHint: 'Sổ khám sức khỏe HS; Nhật ký phòng Y tế, Thư viện, TB', points: 2.5 },
      { axis: 'T4', code: 'TTVP4.01', name: 'Tổ chức sinh hoạt Tổ Văn phòng định kỳ (ít nhất 01 lần/tháng theo Điều lệ trường phổ thông)', qtyReq: '≥ 10 buổi sinh hoạt Tổ Văn phòng/năm', qualReq: 'Kiểm điểm tiến độ từng vị trí, xây dựng khối đoàn kết tổ', deadline: 'Hằng tháng', evidenceHint: 'Sổ biên bản họp Tổ Văn phòng; Lịch công tác tháng', points: 3.5 },
      { axis: 'T4', code: 'TTVP4.02', name: 'Đôn đốc nhân viên tổ tự học, bồi dưỡng chuyên môn nghiệp vụ và thực hiện văn hóa công sở', qtyReq: '100% nhân viên tổ hoàn thành bồi dưỡng', qualReq: 'Thái độ phục vụ GV, HS, phụ huynh tận tình, văn minh', deadline: 'Thường xuyên trong năm', evidenceHint: 'Chứng nhận tập huấn; Phiếu phản hồi sự hài lòng', points: 3.5 },
      { axis: 'T4', code: 'TTVP4.03', name: 'Giám sát việc thực hiện ngày công, giờ công và kỷ luật lao động của viên chức, nhân viên hợp đồng trong tổ', qtyReq: '12 Bảng chấm công hằng tháng của tổ', qualReq: 'Chấm công chính xác, trung thực, bảo đảm thời gian định mức', deadline: 'Hằng tháng', evidenceHint: 'Bảng chấm công lao động hằng tháng của Tổ Văn phòng', points: 3.0 },
      { axis: 'T5', code: 'TTVP5.01', name: 'Chủ trì chuẩn hóa hệ thống biểu mẫu hành chính, đơn từ và quy trình nghiệp vụ nội bộ của trường', qtyReq: 'Bộ biểu mẫu hành chính điện tử chung', qualReq: 'Rút ngắn thời gian xử lý thủ tục cho GV, HS, giảm sai sót', deadline: 'Trước 30/11', evidenceHint: 'Bộ biểu mẫu chuẩn ban hành; Cổng TTĐT trường', points: 3.0 },
      { axis: 'T5', code: 'TTVP5.02', name: 'Đôn đốc số hóa hồ sơ lưu trữ và vận hành hiệu quả các phần mềm quản lý hành chính, kế toán, thư viện, CSDL ngành', qtyReq: '100% văn bản đi/đến được số hóa', qualReq: 'Tra cứu nhanh chóng, dữ liệu CSDL ngành, vnEdu đồng bộ', deadline: 'Hằng ngày', evidenceHint: 'Kho lưu trữ số hóa trên hệ thống; Dữ liệu CSDL ngành', points: 2.5 },
      { axis: 'T5', code: 'TTVP5.03', name: 'Nghiên cứu, đề xuất sáng kiến cải tiến công tác quản trị văn phòng hoặc quy trình công tác công sở', qtyReq: '01 SKKN / Giải pháp cải tiến hành chính', qualReq: 'Tiết kiệm thời gian, văn phòng phẩm hoặc chi phí vận hành', deadline: 'Tháng 4/2027', evidenceHint: 'Báo cáo sáng kiến kinh nghiệm; QĐ công nhận SKKN', points: 2.5 },
      { axis: 'T6', code: 'TTVP6.01', name: 'Chủ trì theo dõi, chấm điểm KPI quý cho toàn bộ viên chức và nhân viên hợp đồng thuộc Tổ Văn phòng (Biểu mẫu 03)', qtyReq: 'Bảng điểm KPI Quý I, II, III Tổ VP', qualReq: 'Đánh giá công tâm, bám sát sản phẩm đầu ra từng vị trí', deadline: '25/12, 19/3, 08/6', evidenceHint: 'Bảng tính điểm KPI quý của các nhân viên Tổ VP', points: 2.5 },
      { axis: 'T6', code: 'TTVP6.02', name: 'Tổng hợp, hoàn thiện hồ sơ tự đánh giá của Tổ Văn phòng (Mẫu TC-02, TC-03, TC-04, TC-06) và báo cáo định kỳ BGH', qtyReq: 'Hồ sơ TĐG Tổ VP & Báo cáo thống kê', qualReq: 'Đầy đủ minh chứng kiểm chứng, số liệu trung thực', deadline: 'Chậm nhất 05/6/2027', evidenceHint: 'Bộ hồ sơ tự đánh giá Tổ Văn phòng; Báo cáo tổng kết', points: 2.5 },
      { axis: 'T6', code: 'TTVP6.03', name: 'Giúp Hiệu trưởng tổng hợp hồ sơ xếp loại toàn trường (Mẫu TC-05, Biểu mẫu 06) và thực hiện nhiệm vụ đột xuất', qtyReq: 'Bảng tổng hợp xếp loại toàn trường', qualReq: 'Đối chiếu chuẩn tỷ lệ khống chế xuất sắc, hoàn thành việc giao', deadline: 'Tháng 6/2027 & Đột xuất', evidenceHint: 'Bảng tổng hợp kết quả xếp loại; Biên bản họp lãnh đạo', points: 2.0 },
    ],
  },
  {
    id: 'VT05',
    code: 'VCQL 04/GD-THPT',
    title: 'Vị trí 05. Phó Tổ trưởng Chuyên môn (TP1.01-CM – TP6.03-CM — Định mức 17 tiết/tuần theo TT 99)',
    groupLabel: 'Nhóm 1 — 05 Phó Tổ trưởng CM (Định mức 18t - giảm 1t TPCM = 17t/tuần; nếu kiêm GVCN = 13t/tuần)',
    tasks: [
      { axis: 'T1', code: 'TP1.01-CM', name: 'Trực tiếp giảng dạy bộ môn theo định mức đã giảm trừ nhiệm vụ quản lý tổ phó (chuẩn 17t/tuần; GVCN 13t/tuần)', qtyReq: '100% số tiết dạy theo PPCT', qualReq: 'Dạy đủ số tiết, đúng PPCT, học sinh đạt chuẩn cần đạt', deadline: '35 tuần thực học', evidenceHint: 'Sổ đầu bài điện tử vnEdu; Lịch báo giảng', points: 11.0 },
      { axis: 'T1', code: 'TP1.02-CM', name: 'Xây dựng Kế hoạch bài dạy (giáo án) số hóa cá nhân theo tiến trình 4 hoạt động', qtyReq: '100% giáo án soạn chi tiết, ký số', qualReq: 'Đúng định hướng đổi mới phương pháp, có phiếu học tập phân hóa', deadline: 'Trước 01 tuần lên lớp', evidenceHint: 'Kế hoạch bài dạy ký số duyệt trên vnEdu', points: 7.5 },
      { axis: 'T1', code: 'TP1.03-CM', name: 'Kiểm tra, đánh giá học sinh; vào điểm số vnEdu các lớp giảng dạy đúng quy chế', qtyReq: '100% đầu điểm cập nhật đúng hạn', qualReq: 'Chấm bài khách quan, trả bài đúng lịch, không sai lệch điểm', deadline: 'Hằng tuần / Đợt thi', evidenceHint: 'Sổ theo dõi đánh giá HS; Dữ liệu điểm vnEdu', points: 6.5 },
      { axis: 'T2', code: 'TP2.01-CM', name: 'Giúp Tổ trưởng xây dựng kế hoạch dạy học nhóm phân môn/chuyên đề được phân công phụ trách', qtyReq: 'Kế hoạch dạy học nhóm phân môn', qualReq: 'Khớp khung thời gian năm học, phối hợp chặt GV nhóm môn', deadline: 'Trước 15/9', evidenceHint: 'Bản Kế hoạch nhóm môn đã duyệt; Hồ sơ tổ CM', points: 3.5 },
      { axis: 'T2', code: 'TP2.02-CM', name: 'Theo dõi nền nếp chuyên môn, đôn đốc việc thực hiện tiến độ chương trình của nhóm môn phụ trách', qtyReq: 'Nhật ký theo dõi nền nếp dạy học', qualReq: 'Nắm chắc tình hình hằng tuần, bảo đảm 100% tiết dạy nghiêm túc', deadline: 'Hằng tuần / Tháng', evidenceHint: 'Sổ theo dõi nền nếp của tổ; Biên bản họp nhóm CM', points: 3.5 },
      { axis: 'T2', code: 'TP2.03-CM', name: 'Phối hợp rà soát, đề xuất trang thiết bị dạy học và bảo quản học liệu nhóm phân môn', qtyReq: 'Danh mục đề xuất thiết bị nhóm môn', qualReq: 'Thiết bị đề xuất sát nội dung bài học, hỗ trợ thực hành', deadline: 'Đầu năm / Học kỳ', evidenceHint: 'Phiếu đề xuất thiết bị nhóm môn (Lưu Tổ Thiết bị)', points: 3.0 },
      { axis: 'T3', code: 'TP3.01-CM', name: 'Giúp Tổ trưởng kiểm tra Kế hoạch bài dạy (giáo án) của giáo viên trong nhóm môn phụ trách', qtyReq: 'Danh sách kiểm tra giáo án 2 tuần/lần', qualReq: 'Nhận xét chi tiết, nhắc nhở kịp thời GV ký số đúng hạn', deadline: '2 tuần / lần', evidenceHint: 'Nhật ký kiểm tra giáo án của tổ phó; Xác nhận vnEdu', points: 2.5 },
      { axis: 'T3', code: 'TP3.02-CM', name: 'Tham gia rà soát ma trận, đặc tả và thẩm định đề kiểm tra định kỳ của nhóm môn', qtyReq: 'Bản góp ý ma trận, đặc tả & đề KTĐK', qualReq: 'Đề thi bám sát chuẩn kiến thức, không sai sót, bảo mật', deadline: 'Trước mỗi đợt kiểm tra', evidenceHint: 'Biên bản rà soát đề thi nhóm môn; Bản đặc tả đề', points: 2.5 },
      { axis: 'T3', code: 'TP3.03-CM', name: 'Trực tiếp tham gia phụ đạo học sinh yếu hoặc bồi dưỡng học sinh giỏi/ôn thi tốt nghiệp THPT', qtyReq: 'Lịch dạy phụ đạo / Bồi dưỡng HSG', qualReq: 'Giúp HS yếu nắm chắc kiến thức, nâng tỷ lệ khá giỏi', deadline: 'Hằng tuần / Học kỳ', evidenceHint: 'Sổ theo dõi học sinh phụ đạo/ôn thi; Bảng điểm thi thử', points: 2.5 },
      { axis: 'T3', code: 'TP3.04-CM', name: 'Kiểm tra việc khai thác thiết bị và an toàn phòng học bộ môn thuộc nhóm phân môn', qtyReq: 'Biên bản kiểm tra sử dụng TBDH', qualReq: '100% tiết thực hành mượn thiết bị, an toàn phòng thí nghiệm', deadline: 'Định kỳ hằng tháng', evidenceHint: 'Sổ mượn thiết bị nhóm môn; Sổ nhật ký phòng BM', points: 2.5 },
      { axis: 'T4', code: 'TP4.01-CM', name: 'Tham gia tổ chức và duy trì nền nếp các buổi sinh hoạt tổ chuyên môn định kỳ', qtyReq: 'Chuẩn bị nội dung SHCM nhóm môn', qualReq: 'Sinh hoạt đúng quy định, tháo gỡ vướng mắc giảng dạy', deadline: '2 tuần / lần', evidenceHint: 'Biên bản họp tổ chuyên môn; Sổ tay công tác tổ phó', points: 3.5 },
      { axis: 'T4', code: 'TP4.02-CM', name: 'Thực hiện dự giờ đồng nghiệp, hỗ trợ giáo viên mới và tham gia BDTX đầy đủ trên TEMIS', qtyReq: 'Dự đủ ≥ 10 tiết/năm + 100% BDTX', qualReq: 'Góp ý chân thành, xây dựng, cập nhật đủ minh chứng TEMIS', deadline: 'Hằng tháng / Học kỳ', evidenceHint: 'Sổ dự giờ cá nhân; Chứng nhận BDTX trên TEMIS', points: 3.5 },
      { axis: 'T4', code: 'TP4.03-CM', name: 'Theo dõi ngày công, giờ công và phối hợp điều hành lịch dạy thay trong nhóm môn', qtyReq: 'Bảng ghi nhận ngày công & dạy thay', qualReq: 'Kịp thời thông báo dạy thay, không để lớp trống tiết', deadline: 'Thường xuyên hằng tuần', evidenceHint: 'Bảng theo dõi nền nếp CM; Lịch dạy thay nhóm môn', points: 3.0 },
      { axis: 'T5', code: 'TP5.01-CM', name: 'Chủ trì hoặc trực tiếp dạy thể nghiệm ít nhất 01 chuyên đề Nghiên cứu bài học/năm', qtyReq: '01 Giáo án thể nghiệm NCBH', qualReq: 'Áp dụng thành công phương pháp mới, học sinh chủ động', deadline: 'Trong năm học', evidenceHint: 'Kế hoạch bài dạy thể nghiệm; Biên bản sinh hoạt NCBH', points: 3.0 },
      { axis: 'T5', code: 'TP5.02-CM', name: 'Tham gia xây dựng học liệu số, ngân hàng câu hỏi trắc nghiệm trực tuyến cho tổ', qtyReq: '≥ 50 câu hỏi trắc nghiệm / 02 bài số', qualReq: 'Câu hỏi có giải thích chi tiết, bám sát ma trận Bộ GD&ĐT', deadline: 'Hằng quý / Học kỳ', evidenceHint: 'Dữ liệu đóng góp trên kho học liệu số / OneDrive tổ', points: 2.5 },
      { axis: 'T5', code: 'TP5.03-CM', name: 'Nghiên cứu, áp dụng sáng kiến kinh nghiệm hoặc hướng dẫn học sinh nghiên cứu KHKT/STEM', qtyReq: '01 Báo cáo SKKN / Dự án KHKT', qualReq: 'Được Hội đồng trường thẩm định đánh giá đạt yêu cầu trở lên', deadline: 'Tháng 4/2027', evidenceHint: 'Báo cáo thuyết minh SKKN; QĐ hướng dẫn KHKT', points: 2.5 },
      { axis: 'T6', code: 'TP6.01-CM', name: 'Giúp Tổ trưởng kiểm tra minh chứng, rà soát kết quả thực hiện nhiệm vụ của thành viên nhóm môn', qtyReq: 'Bảng tổng hợp minh chứng nhóm môn', qualReq: 'Đối chiếu minh chứng trung thực, chính xác phục vụ KPI quý', deadline: 'Cuối mỗi Quý', evidenceHint: 'Bảng tổng hợp minh chứng nhóm môn; Phiếu rà soát', points: 2.0 },
      { axis: 'T6', code: 'TP6.02-CM', name: 'Tham gia công tác coi thi, chấm thi các kỳ thi tuyển sinh 10, tốt nghiệp THPT, khảo sát', qtyReq: '100% lượt điều động làm thi', qualReq: 'Chấp hành nghiêm quy chế thi, an toàn, bảo mật, công bằng', deadline: 'Theo các đợt thi', evidenceHint: 'Quyết định điều động coi/chấm thi; Biên bản bàn giao', points: 2.5 },
      { axis: 'T6', code: 'TP6.03-CM', name: 'Báo cáo tiến độ chuyên môn nhóm phụ trách và thực hiện nhiệm vụ phát sinh BGH giao', qtyReq: 'Báo cáo định kỳ nhóm môn', qualReq: 'Nộp báo cáo đúng hẹn, tinh thần trách nhiệm cao', deadline: 'Tháng / Đột xuất', evidenceHint: 'Báo cáo nhóm môn; Phiếu giao việc và xác nhận', points: 2.5 },
    ],
  },
  {
    id: 'VT06_GV',
    code: 'CMNV 01/GD-THPT',
    title: 'Vị trí 06. Giáo viên THPT (Thống nhất 1 khung chuẩn — Không phân biệt Bậc 3, Bậc 4 — Định mức 18 tiết/tuần)',
    groupLabel: 'Nhóm 2 — Giáo viên trực tiếp giảng dạy (Định mức 18t/tuần; GVCN giảm 4t còn 14t/tuần theo Thông tư 99)',
    tasks: [
      { axis: 'T1', code: 'GV1.01', name: 'Xây dựng Kế hoạch dạy học bộ môn bám sát chương trình GDPT 2018 và phân phối chương trình 35 tuần của tổ', qtyReq: '01 Kế hoạch giáo dục môn học 35 tuần', qualReq: 'Phù hợp đặc điểm học sinh, đúng khung thời gian, Tổ trưởng duyệt', deadline: 'Trước 15/9', evidenceHint: 'Kế hoạch dạy học môn học ký duyệt trên iOffice / vnEdu', points: 5.0 },
      { axis: 'T1', code: 'GV1.02', name: 'Biên soạn Kế hoạch bài dạy (giáo án) số hóa theo tiến trình 4 hoạt động và chuẩn bị thiết bị dạy học', qtyReq: '100% tiết dạy có giáo án số hóa', qualReq: 'Đúng yêu cầu cần đạt, tích hợp học liệu số, ký số trước 1 tuần', deadline: 'Trước 01 tuần lên lớp', evidenceHint: 'Hồ sơ giáo án điện tử ký duyệt trên vnEdu / OneDrive', points: 6.0 },
      { axis: 'T1', code: 'GV1.03', name: 'Trực tiếp giảng dạy chính khóa theo định mức chuẩn Thông tư 99 (18t/tuần; GVCN 14t/tuần) và quản lý nền nếp lớp', qtyReq: '100% số tiết dạy theo TKB (35 tuần)', qualReq: 'Dạy đúng TKB, không bỏ giờ, tỷ lệ HS đạt chuẩn môn học ≥ 95%', deadline: '35 tuần thực học', evidenceHint: 'Sổ đầu bài điện tử vnEdu; Lịch báo giảng tuần 1–35', points: 11.0 },
      { axis: 'T1', code: 'GV1.04', name: 'Thực hiện giảng dạy Hoạt động trải nghiệm, hướng nghiệp (HĐTN-HN), Giáo dục địa phương (GDĐP) hoặc chuyên đề lựa chọn', qtyReq: '100% tiết HĐTN-HN / GDĐP phân công', qualReq: 'Tổ chức sinh động, phát huy tính chủ động học sinh', deadline: 'Theo lịch phân công', evidenceHint: 'Sổ đầu bài điện tử các lớp; Giáo án HĐTN-HN / GDĐP', points: 3.0 },
      { axis: 'T2', code: 'GV2.01', name: 'Xây dựng công cụ kiểm tra, đánh giá (ma trận, bản đặc tả, câu hỏi/đề kiểm tra thường xuyên & định kỳ)', qtyReq: 'Bộ câu hỏi ĐGTX + Đề KTĐK được giao', qualReq: 'Đúng ma trận đặc tả Bộ GD&ĐT, phân hóa nhận thức, bảo mật', deadline: 'Trước mỗi đợt KTĐK', evidenceHint: 'Bản đặc tả, ma trận và đề kiểm tra gốc xác nhận Tổ trưởng', points: 2.0 },
      { axis: 'T2', code: 'GV2.02', name: 'Tổ chức kiểm tra thường xuyên và tham gia tổ chức kiểm tra định kỳ nghiêm túc theo quy chế khảo thí', qtyReq: 'Đủ cột điểm ĐGTX + 04 đợt KTĐK', qualReq: 'Nghiêm túc, công bằng, đa dạng hình thức đánh giá', deadline: 'Hằng tuần / Đợt thi', evidenceHint: 'Lịch kiểm tra; Bài kiểm tra học sinh; Biên bản coi thi', points: 2.0 },
      { axis: 'T2', code: 'GV2.03', name: 'Chấm bài kiểm tra, chữa bài chi tiết và cập nhật điểm số, nhận xét học bạ điện tử trên vnEdu đúng hạn', qtyReq: '100% bài chấm & nhập điểm đúng hạn', qualReq: 'Chấm khách quan, sửa lỗi chi tiết, khớp 100% học bạ số', deadline: 'Chậm nhất 07 ngày sau thi', evidenceHint: 'Bài kiểm tra lưu trữ; Sổ điểm điện tử & Học bạ số vnEdu', points: 2.0 },
      { axis: 'T2', code: 'GV2.04', name: 'Thống kê, phân tích phổ điểm các lớp dạy và đề xuất giải pháp điều chỉnh phương pháp dạy học', qtyReq: '04 Bảng phân tích phổ điểm sau KTĐK', qualReq: 'Chỉ rõ nguyên nhân điểm thấp, lập danh sách HS cần phụ đạo', deadline: 'Sau mỗi đợt KTĐK', evidenceHint: 'Báo cáo phân tích phổ điểm gửi Tổ trưởng chuyên môn', points: 2.0 },
      { axis: 'T2', code: 'GV2.05', name: 'Tham gia rà soát, phản biện độc lập đề kiểm tra dùng chung của tổ và ngân hàng đề của trường', qtyReq: 'Phiếu góp ý rà soát đề thi tổ', qualReq: 'Phát hiện sớm lỗi diễn đạt, sai sót khoa học trước khi in sao', deadline: 'Trước các đợt thi', evidenceHint: 'Phiếu góp ý phản biện đề thi; Biên bản họp nhóm CM', points: 2.0 },
      { axis: 'T3', code: 'GV3.01', name: 'Thực hiện công tác giáo viên chủ nhiệm lớp (nếu phân công), quản lý toàn diện học sinh và phối hợp CMHS', qtyReq: 'Sổ chủ nhiệm + 03 họp CMHS + Sĩ số 100%', qualReq: 'Nắm chắc hoàn cảnh từng HS, không bỏ học, rèn luyện Tốt ≥ 90%', deadline: 'Hằng ngày / Học kỳ', evidenceHint: 'Sổ chủ nhiệm vnEdu; Biên bản họp CMHS; Thi đua tuần', points: 3.0 },
      { axis: 'T3', code: 'GV3.02', name: 'Tổ chức phụ đạo học sinh chưa đạt yêu cầu cần đạt và tham gia ôn thi tốt nghiệp THPT Khối 12 phân hóa', qtyReq: 'Đủ buổi phụ đạo & ôn thi TN K12', qualReq: 'Học sinh yếu tiến bộ rõ rệt, điểm thi thử TN đạt chỉ tiêu', deadline: 'Thường xuyên / HK II', evidenceHint: 'Kế hoạch phụ đạo; Sổ theo dõi buổi dạy; Điểm thi thử', points: 3.0 },
      { axis: 'T3', code: 'GV3.03', name: 'Thực hiện tư vấn học tập, định hướng nghề nghiệp, hỗ trợ tâm lý và hỗ trợ học sinh học hòa nhập (11A9)', qtyReq: 'Nhật ký tư vấn & hỗ trợ HS hòa nhập', qualReq: 'Tận tâm, bảo mật thông tin, tạo điều kiện cho HS hòa nhập', deadline: 'Thường xuyên trong năm', evidenceHint: 'Sổ nhật ký tư vấn HS; Kế hoạch giáo dục cá nhân HS', points: 2.0 },
      { axis: 'T3', code: 'GV3.04', name: 'Tham gia bồi dưỡng học sinh giỏi tỉnh (IELTS/KHKT/STEM) hoặc tổ chức hoạt động CLB, phong trào học sinh', qtyReq: 'Hồ sơ bồi dưỡng HSG / CLB bộ môn', qualReq: 'Bồi dưỡng đúng kế hoạch, tạo sân chơi học thuật hào hứng', deadline: 'Theo đợt / Học kỳ', evidenceHint: 'Kế hoạch bồi dưỡng HSG / CLB; Biên bản sinh hoạt CLB', points: 2.0 },
      { axis: 'T4', code: 'GV4.01', name: 'Tham gia đầy đủ sinh hoạt tổ chuyên môn (≥ 2 tuần/lần) và thực hiện dự giờ đồng nghiệp theo định mức', qtyReq: '100% buổi họp tổ + Dự giờ ≥ 10 tiết', qualReq: 'Thảo luận học thuật trách nhiệm, phiếu dự giờ nhận xét sâu', deadline: '2 tuần/lần & Năm học', evidenceHint: 'Sổ nghị quyết họp tổ CM; Sổ dự giờ cá nhân', points: 3.5 },
      { axis: 'T4', code: 'GV4.02', name: 'Tự học, tự bồi dưỡng thường xuyên (BDTX) nâng cao năng lực nghề nghiệp theo chuẩn chức danh trên TEMIS', qtyReq: '100% mô-đun BDTX trên TEMIS', qualReq: 'Hoàn thành đúng hạn bài kiểm tra, tải đầy đủ minh chứng', deadline: 'Theo tiến độ Sở GD&ĐT', evidenceHint: 'Chứng nhận hoàn thành các mô-đun BDTX trên TEMIS', points: 3.5 },
      { axis: 'T4', code: 'GV4.03', name: 'Tích cực khai thác, sử dụng trang thiết bị dạy học hiện có và tham gia đóng góp học liệu chuyên môn', qtyReq: '100% tiết thực hành mượn TBDH', qualReq: 'Sử dụng thiết bị an toàn, đúng quy trình, bảo quản tốt tài sản', deadline: 'Hằng tuần / Tháng', evidenceHint: 'Sổ mượn thiết bị dạy học; Sổ phòng học bộ môn', points: 3.0 },
      { axis: 'T5', code: 'GV5.01', name: 'Áp dụng phương pháp dạy học tích cực, chuyên đề Nghiên cứu bài học (NCBH) và đổi mới kiểm tra đánh giá', qtyReq: 'Giáo án hoạt động nhóm/dự án + NCBH', qualReq: 'Giờ dạy sinh động, học sinh chủ động chiếm lĩnh kiến thức', deadline: 'Thường xuyên trong năm', evidenceHint: 'Kế hoạch bài dạy; Phiếu đánh giá tiết dạy / NCBH', points: 3.0 },
      { axis: 'T5', code: 'GV5.02', name: 'Viết sáng kiến kinh nghiệm (SKKN), làm đồ dùng dạy học tự làm hoặc hướng dẫn học sinh thi KHKT/STEM', qtyReq: '01 SKKN / Đồ dùng DH / Dự án STEM', qualReq: 'Xuất phát từ thực tiễn giảng dạy, nâng cao chất lượng môn học', deadline: 'Tháng 4/2027', evidenceHint: 'Bản thuyết minh SKKN; Biên bản nghiệm thu cấp trường', points: 2.5 },
      { axis: 'T5', code: 'GV5.03', name: 'Ứng dụng công nghệ thông tin, trí tuệ nhân tạo (AI) trong soạn giảng và đóng góp học liệu số vào kho tổ', qtyReq: 'Bài giảng số/AI + Đóng góp ngân hàng đề', qualReq: '100% tiết dạy ứng dụng CNTT trực quan, học liệu chuẩn xác', deadline: 'Hằng quý / Năm học', evidenceHint: 'Bài giảng điện tử; Kho học liệu số trên OneDrive tổ', points: 2.5 },
      { axis: 'T6', code: 'GV6.01', name: 'Tham gia nghiêm túc công tác coi thi, chấm thi các kỳ thi tuyển sinh 10, tốt nghiệp THPT, khảo sát', qtyReq: '100% lượt điều động coi/chấm thi', qualReq: 'Đúng giờ, thực hiện nghiêm quy chế thi, bảo mật bài thi', deadline: 'Theo các đợt thi', evidenceHint: 'Quyết định điều động làm thi; Biên bản bàn giao bài thi', points: 3.0 },
      { axis: 'T6', code: 'GV6.02', name: 'Thực hiện nghiêm túc quy chế chuyên môn, ngày công, giờ công, báo cáo định kỳ và nhiệm vụ đột xuất BGH giao', qtyReq: '100% họp hội đồng & báo cáo đúng hạn', qualReq: 'Kỷ luật lao động nghiêm, nộp minh chứng KPI đúng hạn', deadline: 'Tháng / Quý / Đột xuất', evidenceHint: 'Bảng chấm công; Bảng minh chứng KPI; Phiếu xác nhận', points: 4.0 },
    ],
  },
  {
    id: 'VT_BT',
    code: 'CMNV 01/GD-THPT (Bí thư Đoàn)',
    title: 'Vị trí KN 1. Giáo viên kiêm Bí thư Đoàn trường — Đoàn Văn Ngư (BT1.01 – BT6.04)',
    groupLabel: 'Giáo viên THPT kiêm nhiệm Bí thư Đoàn trường (Theo QĐ 173/QĐ-THPT NT & QĐ 5464/QĐ-SGDĐT)',
    tasks: [
      { axis: 'T1', code: 'BT1.01', name: 'Thực hiện nhiệm vụ giảng dạy bộ môn theo định mức tiết dạy (đã giảm trừ kiêm nhiệm); soạn giáo án, cập nhật học bạ điện tử', qtyReq: '100% số tiết dạy theo phân công', qualReq: 'Đúng CT GDPT 2018, cập nhật điểm & học bạ vnEdu chính xác 100%', deadline: 'Tuần / Học kỳ / Năm', evidenceHint: 'Thời khóa biểu, giáo án, sổ điểm/học bạ điện tử vnEdu', points: 8.5 },
      { axis: 'T1', code: 'BT1.02', name: 'Xây dựng chương trình, kế hoạch công tác Đoàn và phong trào thanh niên năm học trình Hiệu trưởng phê duyệt; chỉ đạo toàn diện Đoàn trường', qtyReq: '01 KH Đoàn năm học + Nghị quyết BCH', qualReq: 'Sát nhiệm vụ năm học, hoàn thành 100% chỉ tiêu phong trào', deadline: 'Năm học / Tháng', evidenceHint: 'Kế hoạch Đoàn năm học được HT duyệt, biên bản họp BCH', points: 8.5 },
      { axis: 'T1', code: 'BT1.03', name: 'Chủ trì xây dựng quy chế thi đua các lớp, tiêu chuẩn tập thể tiên tiến; phối hợp quản lý nề nếp 33 lớp, thẩm định kết quả thi đua định kỳ', qtyReq: 'Quy chế thi đua + Bảng thi đua 33 lớp', qualReq: 'Công bằng, minh bạch, tổng hợp chính xác, kịp thời', deadline: 'Tuần / Tháng / Học kỳ', evidenceHint: 'Quy chế thi đua, bảng tổng hợp thi đua tuần/tháng/kỳ', points: 8.0 },
      { axis: 'T2', code: 'BT2.01', name: 'Phát động, duy trì phong trào thi đua học sinh; chỉ đạo tổ chức ngày kỷ niệm, tháng hành động, hoạt động ngoại khóa & NGLL', qtyReq: 'Kế hoạch & Sự kiện ngày lễ lớn', qualReq: 'Trang trọng, sáng tạo, an toàn, đúng định hướng giáo dục', deadline: 'Đợt / Tháng', evidenceHint: 'Kế hoạch, kịch bản, báo cáo kết quả và hình ảnh hoạt động', points: 5.0 },
      { axis: 'T2', code: 'BT2.02', name: 'Quản lý, chỉ đạo định hướng hoạt động toàn bộ 09 CLB học sinh; tổ chức Đại hội Đoàn trường và bình xét học sinh tiêu biểu', qtyReq: '09 CLB hoạt động + Đại hội Đoàn', qualReq: 'CLB hoạt động đều đặn, an toàn, có sản phẩm thiết thực', deadline: 'Học kỳ / Năm', evidenceHint: 'Kế hoạch & báo cáo CLB, hồ sơ Đại hội Đoàn, QĐ khen thưởng', points: 5.0 },
      { axis: 'T3', code: 'BT3.01', name: 'Chỉ đạo công tác phát triển đoàn viên, bồi dưỡng cảm tình Đoàn, đánh giá phân loại đoàn viên, giới thiệu đoàn viên ưu tú cho Đảng', qtyReq: 'Hồ sơ kết nạp & Đoàn viên ưu tú', qualReq: 'Đúng Điều lệ Đoàn, nâng cao chất lượng đoàn viên phát triển Đảng', deadline: 'Đợt / Năm', evidenceHint: 'Sổ đoàn viên, nghị quyết kết nạp, hồ sơ đoàn viên ưu tú', points: 3.5 },
      { axis: 'T3', code: 'BT3.02', name: 'Điều hành, tập huấn nghiệp vụ BCH Đoàn trường, Bí thư 33 chi đoàn; phối hợp chặt chẽ GVCN và phụ huynh giáo dục đạo đức HS', qtyReq: 'Tập huấn cán bộ Đoàn + Phối hợp GVCN', qualReq: 'Cán bộ Đoàn năng động, phối hợp thông suốt với 33 GVCN', deadline: 'Quý / Học kỳ', evidenceHint: 'Kế hoạch/biên bản tập huấn cán bộ Đoàn, biên bản phối hợp', points: 3.5 },
      { axis: 'T3', code: 'BT3.03', name: 'Tham gia sinh hoạt tổ chuyên môn, bồi dưỡng nâng cao trình độ dạy học và tập huấn công tác Đoàn cấp trên', qtyReq: '100% chương trình bồi dưỡng CM & Đoàn', qualReq: 'Gương mẫu phẩm chất nhà giáo, tinh thần phục vụ và đoàn kết', deadline: 'Năm học / Đợt', evidenceHint: 'Sổ sinh hoạt chuyên môn, giấy chứng nhận bồi dưỡng', points: 3.0 },
      { axis: 'T4', code: 'BT4.01', name: 'Tham gia theo dõi, chứng kiến việc thực hiện quy định công khai và tham gia các Hội đồng (thi đua, khen thưởng, kỷ luật HS)', qtyReq: 'Biên bản công khai & Họp Hội đồng', qualReq: 'Khách quan, trung thực, bảo vệ quyền lợi chính đáng học sinh', deadline: 'Quý / Đợt / Năm', evidenceHint: 'Biên bản niêm yết công khai, biên bản họp Hội đồng', points: 3.5 },
      { axis: 'T4', code: 'BT4.02', name: 'Quản lý, lưu trữ hệ thống hồ sơ, sổ sách Đoàn trường, con dấu Đoàn, đoàn phí và tài sản/trang thiết bị phong trào', qtyReq: 'Hồ sơ Đoàn + Sổ quỹ đoàn phí', qualReq: 'Thu chi đoàn phí công khai minh bạch, không thất thoát tài sản', deadline: 'Học kỳ / Năm', evidenceHint: 'Tủ hồ sơ Đoàn, sổ quỹ đoàn phí, biên bản bàn giao thiết bị', points: 3.5 },
      { axis: 'T4', code: 'BT4.03', name: 'Tham mưu và tổ chức biện pháp bảo đảm an toàn, an ninh học đường, phòng chống bạo lực, tệ nạn, ATGT, PCCC trong hoạt động tập thể', qtyReq: 'Phương án an toàn 100% sự kiện', qualReq: '100% hoạt động tập thể diễn ra an toàn tuyệt đối, không sự cố', deadline: 'Đợt / Học kỳ', evidenceHint: 'Phương án tổ chức hoạt động, biên bản tuyên truyền ATGT', points: 3.0 },
      { axis: 'T5', code: 'BT5.01', name: 'Ứng dụng CNTT và chuyển đổi số trong quản lý đoàn viên (phần mềm Quản lý đoàn viên), chấm điểm thi đua số và giảng dạy', qtyReq: '100% đoàn viên cập nhật phần mềm', qualReq: 'Số hóa quy trình chấm điểm thi đua minh bạch, nhanh gọn', deadline: 'Tháng / Học kỳ', evidenceHint: 'Dữ liệu phần mềm Quản lý đoàn viên, bảng thi đua số', points: 4.0 },
      { axis: 'T5', code: 'BT5.02', name: 'Đổi mới phương thức truyền thông Đoàn trường trên nền tảng số; nghiên cứu SKKN/giải pháp đổi mới dạy học hoặc giáo dục HS', qtyReq: 'Kênh truyền thông số + 01 SKKN', qualReq: 'Lan tỏa hình ảnh nhà trường, SKKN xếp loại Đạt trở lên', deadline: 'Năm học', evidenceHint: 'Kênh truyền thông trường/Đoàn, hồ sơ sáng kiến', points: 4.0 },
      { axis: 'T6', code: 'BT6.01', name: 'Kiểm tra, giám sát hoạt động 33 chi đoàn, 09 CLB và hoàn thiện hồ sơ minh chứng phục vụ tự đánh giá, kiểm định chất lượng', qtyReq: 'Biên bản kiểm tra + Hồ sơ KĐCL', qualReq: 'Kiểm tra thực chất, khắc phục kịp thời tồn tại chi đoàn', deadline: 'Quý / Năm', evidenceHint: 'Biên bản kiểm tra chi đoàn, tập minh chứng kiểm định', points: 2.0 },
      { axis: 'T6', code: 'BT6.02', name: 'Phối hợp Đoàn cấp trên, chính quyền địa phương, Công an xã tổ chức giáo dục pháp luật, tình nguyện, an sinh xã hội', qtyReq: 'Kế hoạch & Kết quả phối hợp xã hội', qualReq: 'Hiệu quả giáo dục thiết thực, nâng cao uy tín nhà trường', deadline: 'Đợt / Quý', evidenceHint: 'Văn bản phối hợp Công an xã/Đoàn xã, báo cáo kết quả', points: 2.0 },
      { axis: 'T6', code: 'BT6.03', name: 'Thực hiện đầy đủ, đúng hạn chế độ báo cáo định kỳ, đột xuất về công tác Đoàn gửi Ban Giám hiệu và Đoàn cấp trên', qtyReq: '100% báo cáo tháng, kỳ, năm đúng hạn', qualReq: 'Số liệu chính xác, thống nhất, nộp đúng thời hạn quy định', deadline: 'Tháng / Học kỳ / Đột xuất', evidenceHint: 'Các bản báo cáo đã gửi Ban Giám hiệu và Đoàn cấp trên', points: 1.5 },
      { axis: 'T6', code: 'BT6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác do Hiệu trưởng và Phó Hiệu trưởng phụ trách phân công', qtyReq: '100% nhiệm vụ đột xuất được giao', qualReq: 'Hoàn thành đúng mục tiêu, tiến độ và chất lượng yêu cầu', deadline: 'Nhiệm vụ', evidenceHint: 'Văn bản/phiếu giao việc, xác nhận kết quả Lãnh đạo', points: 1.5 },
    ],
  },
  {
    id: 'VT_PBT',
    code: 'CMNV 01/GD-THPT (Phó Bí thư Đoàn)',
    title: 'Vị trí KN 2. Giáo viên kiêm Phó Bí thư Đoàn trường — Trần Thị Thanh Thúy (PBT1.01 – PBT6.04)',
    groupLabel: 'Giáo viên THPT kiêm nhiệm Phó Bí thư Đoàn trường (Theo QĐ 173/QĐ-THPT NT & QĐ 5464/QĐ-SGDĐT)',
    tasks: [
      { axis: 'T1', code: 'PBT1.01', name: 'Thực hiện nhiệm vụ giảng dạy bộ môn theo định mức tiết dạy (đã giảm trừ kiêm nhiệm); soạn giáo án, cập nhật học bạ điện tử', qtyReq: '100% số tiết dạy theo phân công', qualReq: 'Đúng CT GDPT 2018, cập nhật điểm & học bạ vnEdu chính xác 100%', deadline: 'Tuần / Học kỳ / Năm', evidenceHint: 'Thời khóa biểu, giáo án, sổ điểm/học bạ điện tử vnEdu', points: 8.5 },
      { axis: 'T1', code: 'PBT1.02', name: 'Trực tiếp tổ chức điều hành đội cờ đỏ/đội thanh niên xung kích kiểm tra nề nếp, nội quy 33 lớp hàng ngày; tổng hợp điểm thi đua tuần/tháng/kỳ', qtyReq: 'Sổ trực cờ đỏ + Bảng thi đua tuần', qualReq: 'Khách quan, công bằng, hoàn thành trước chào cờ thứ Hai', deadline: 'Hàng ngày / Tuần / Tháng', evidenceHint: 'Sổ theo dõi nề nếp, bảng điểm thi đua tuần/tháng/học kỳ', points: 8.5 },
      { axis: 'T1', code: 'PBT1.03', name: 'Tham mưu, giúp việc Bí thư Đoàn xây dựng và trực tiếp tổ chức triển khai các hoạt động phong trào, văn nghệ, TDTT, ngày kỷ niệm', qtyReq: 'Kịch bản & Kết quả các phong trào', qualReq: 'Chu đáo, sôi nổi, tiết kiệm, an toàn, thay mặt Bí thư khi ủy quyền', deadline: 'Đợt / Tháng', evidenceHint: 'Kế hoạch/kịch bản chương trình, báo cáo và hình ảnh', points: 8.0 },
      { axis: 'T2', code: 'PBT2.01', name: 'Trực tiếp theo dõi, đôn đốc lịch sinh hoạt, nội dung hoạt động và hiệu quả sản phẩm của 09 câu lạc bộ học sinh', qtyReq: 'Lịch sinh hoạt & Báo cáo 09 CLB', qualReq: 'Các CLB duy trì sinh hoạt đều đặn, đúng kế hoạch được duyệt', deadline: 'Tháng / Học kỳ', evidenceHint: 'Sổ theo dõi CLB, báo cáo định kỳ Chủ nhiệm CLB', points: 5.0 },
      { axis: 'T2', code: 'PBT2.02', name: 'Trực tiếp triển khai các hoạt động ngoại khóa, ngoài giờ lên lớp, trải nghiệm tập thể và các cuộc thi ngoài chuyên môn', qtyReq: 'Danh sách tham gia & Kết quả cuộc thi', qualReq: 'Triển khai kịp thời, đôn đốc tỷ lệ học sinh tham gia đạt yêu cầu', deadline: 'Đợt / Học kỳ', evidenceHint: 'Danh sách tham gia, biên bản chấm giải, kết quả cuộc thi', points: 5.0 },
      { axis: 'T3', code: 'PBT3.01', name: 'Trực tiếp phụ trách hồ sơ đoàn vụ: tổ chức lớp cảm tình Đoàn, hoàn thiện hồ sơ kết nạp, cấp phát/chuyển sinh hoạt sổ đoàn viên', qtyReq: 'Hồ sơ cảm tình Đoàn & Sổ đoàn viên', qualReq: 'Đúng quy trình, đủ chữ ký, không thất lạc sổ đoàn viên', deadline: 'Đợt / Học kỳ', evidenceHint: 'Danh sách kết nạp, sổ quản lý đoàn viên, biên bản giao sổ', points: 3.5 },
      { axis: 'T3', code: 'PBT3.02', name: 'Phối hợp chặt chẽ với 33 GVCN, y tế, bảo vệ và Ban cán sự các lớp nhắc nhở, uốn nắn học sinh vi phạm nội quy, vệ sinh và ATGT', qtyReq: 'Sổ theo dõi vi phạm & Thông báo GVCN', qualReq: 'Phản ánh kịp thời, trung thực, giảm rõ rệt tỷ lệ vi phạm', deadline: 'Tuần / Tháng', evidenceHint: 'Sổ theo dõi nề nếp, biên bản làm việc với HS/GVCN', points: 3.5 },
      { axis: 'T3', code: 'PBT3.03', name: 'Tham gia sinh hoạt tổ chuyên môn, bồi dưỡng nâng cao năng lực giảng dạy và tập huấn nghiệp vụ công tác Đoàn – phong trào', qtyReq: '100% chương trình bồi dưỡng CM & Đoàn', qualReq: 'Vận dụng hiệu quả kỹ năng tổ chức sự kiện & giáo dục tích cực', deadline: 'Năm học / Đợt', evidenceHint: 'Sổ sinh hoạt chuyên môn, chứng nhận tập huấn/bồi dưỡng', points: 3.0 },
      { axis: 'T4', code: 'PBT4.01', name: 'Tham gia theo dõi, chứng kiến công tác công khai trong nhà trường khi được phân công; đối chiếu số liệu thi đua, khen thưởng, kỷ luật HS', qtyReq: 'Biên bản công khai & Đối chiếu số liệu', qualReq: 'Khách quan, chính xác, bảo đảm công khai minh bạch', deadline: 'Quý / Đợt', evidenceHint: 'Biên bản chứng kiến công khai, bảng đối chiếu số liệu', points: 3.5 },
      { axis: 'T4', code: 'PBT4.02', name: 'Quản lý, ghi chép đầy đủ sổ biên bản họp BCH, sổ trực tuần, hồ sơ phong trào và bảo quản trang thiết bị âm thanh, khánh tiết Đoàn', qtyReq: 'Sổ biên bản BCH + Danh mục dụng cụ', qualReq: 'Lưu trữ khoa học, bàn giao thu hồi đầy đủ dụng cụ sau hoạt động', deadline: 'Tháng / Năm', evidenceHint: 'Sổ biên bản, tủ hồ sơ phong trào, sổ mượn trả dụng cụ', points: 3.5 },
      { axis: 'T4', code: 'PBT4.03', name: 'Giám sát an toàn cho học sinh trong tập luyện văn nghệ, TDTT, ngoại khóa và trực cổng kiểm tra ATGT đầu/cuối buổi học', qtyReq: 'Lịch trực cổng ATGT & Giám sát tập luyện', qualReq: 'Phân công trực rõ người rõ giờ, phòng ngừa tai nạn thương tích', deadline: 'Tuần / Đợt', evidenceHint: 'Lịch trực ATGT, báo cáo giám sát hoạt động ngoại khóa', points: 3.0 },
      { axis: 'T5', code: 'PBT5.01', name: 'Vận hành công cụ số hóa chấm điểm thi đua lớp, tổng hợp kết quả nề nếp trực tuyến, cập nhật dữ liệu đoàn viên số', qtyReq: 'Bảng chấm thi đua số + Dữ liệu đoàn viên', qualReq: 'Rút ngắn thời gian tổng hợp, công khai kết quả nhanh cho GVCN', deadline: 'Tuần / Tháng', evidenceHint: 'File/hệ thống chấm điểm thi đua số, ảnh trích xuất dữ liệu', points: 4.0 },
      { axis: 'T5', code: 'PBT5.02', name: 'Triển khai truyền thông trực quan (ảnh, tin bài, poster, video) cho hoạt động CLB, ngoại khóa; tham gia SKKN/giải pháp cải tiến', qtyReq: 'Tin bài/ấn phẩm + 01 SKKN/giải pháp', qualReq: 'Nội dung lành mạnh, hấp dẫn HS; SKKN xếp loại Đạt trở lên', deadline: 'Quý / Năm học', evidenceHint: 'Tin bài/ấn phẩm trên kênh nhà trường, hồ sơ sáng kiến', points: 4.0 },
      { axis: 'T6', code: 'PBT6.01', name: 'Phối hợp Bí thư Đoàn kiểm tra việc thực hiện nề nếp, sinh hoạt 33 chi đoàn và chuẩn bị hồ sơ minh chứng kiểm định chất lượng', qtyReq: 'Biên bản kiểm tra chi đoàn + Minh chứng', qualReq: 'Đôn đốc khắc phục kịp thời tồn tại của các chi đoàn', deadline: 'Quý / Năm', evidenceHint: 'Biên bản kiểm tra, tập minh chứng kiểm định', points: 2.0 },
      { axis: 'T6', code: 'PBT6.02', name: 'Phối hợp tổ chức các hoạt động tình nguyện, vệ sinh môi trường, đền ơn đáp nghĩa, giao lưu thanh niên cùng Đoàn địa phương', qtyReq: 'Kế hoạch & Danh sách tình nguyện viên', qualReq: 'Tổ chức nền nếp, an toàn, phát huy tinh thần xung kích HS', deadline: 'Đợt / Học kỳ', evidenceHint: 'Kế hoạch, danh sách tham gia, biên bản/ảnh hoạt động', points: 2.0 },
      { axis: 'T6', code: 'PBT6.03', name: 'Tổng hợp số liệu, hỗ trợ Bí thư Đoàn lập các báo cáo định kỳ, chuyên đề và đột xuất về nề nếp, phong trào, CLB', qtyReq: 'Bảng số liệu & Dự thảo báo cáo kỳ/năm', qualReq: 'Số liệu trung thực, khớp sổ sách, hoàn thành trước hạn', deadline: 'Tháng / Học kỳ / Đột xuất', evidenceHint: 'Bảng tổng hợp số liệu, dự thảo và bản báo cáo chính thức', points: 1.5 },
      { axis: 'T6', code: 'PBT6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo sự phân công của Ban Giám hiệu và Bí thư Đoàn trường', qtyReq: '100% nhiệm vụ đột xuất được giao', qualReq: 'Sẵn sàng tiếp nhận, hoàn thành đúng tiến độ và chất lượng', deadline: 'Nhiệm vụ', evidenceHint: 'Văn bản/phiếu giao việc, xác nhận Lãnh đạo/Bí thư Đoàn', points: 1.5 },
    ],
  },
  {
    id: 'VT_CNTT',
    code: 'CMNV 01/GD-THPT (CNTT & CĐS)',
    title: 'Vị trí KN 3. Giáo viên kiêm nhiệm Công nghệ thông tin & Chuyển đổi số — Duy nhất Đ/c Hoàng Quốc Việt (CNTT1.01 – CNTT6.04)',
    groupLabel: 'VTVL Ứng dụng CNTT & Chuyển đổi số toàn Trường (Duy nhất Đ/c Hoàng Quốc Việt — Phó TTCM Toán - Tin)',
    tasks: [
      { axis: 'T1', code: 'CNTT1.01', name: 'Thực hiện nhiệm vụ giảng dạy bộ môn Tin học theo định mức tiết dạy (đã giảm trừ kiêm nhiệm); soạn giáo án, cập nhật học bạ điện tử', qtyReq: '100% số tiết dạy theo phân công', qualReq: 'Đúng CT GDPT 2018, cập nhật điểm & học bạ vnEdu chính xác 100%', deadline: 'Tuần / Học kỳ / Năm', evidenceHint: 'Thời khóa biểu, giáo án, sổ điểm/học bạ điện tử vnEdu', points: 8.5 },
      { axis: 'T1', code: 'CNTT1.02', name: 'Quản lý, vận hành ổn định hạ tầng kỹ thuật CNTT, hệ thống mạng, Website trường, email chung và phần mềm dùng chung (vnEdu, CSDL ngành, học bạ số)', qtyReq: '100% hệ thống CNTT & phần mềm thông suốt', qualReq: 'Duy trì ổn định, xử lý kịp thời sự cố kỹ thuật, không gián đoạn', deadline: 'Hằng ngày / Tháng', evidenceHint: 'Nhật ký vận hành hệ thống, Website trường, dữ liệu vnEdu/CSDL', points: 8.5 },
      { axis: 'T1', code: 'CNTT1.03', name: 'Tham mưu xây dựng và thực hiện kế hoạch chuyển đổi số, ứng dụng CNTT năm học; rà soát đồng bộ hồ sơ 84 CBGVNV & 1.448 HS trên CSDL ngành', qtyReq: 'KH CĐS + Bộ dữ liệu chuẩn CSDL ngành', qualReq: 'Dữ liệu trường, CBGVNV, học sinh khớp 100% giữa các hệ thống', deadline: 'Học kỳ / Năm', evidenceHint: 'Kế hoạch được duyệt, báo cáo đối soát CSDL ngành và vnEdu', points: 8.0 },
      { axis: 'T2', code: 'CNTT2.01', name: 'Hỗ trợ kỹ thuật các kỳ thi, kiểm tra định kỳ, tuyển sinh lớp 10, thi tốt nghiệp THPT; xuất dữ liệu, in ấn học bạ, sổ điểm, sổ đăng bộ từ vnEdu', qtyReq: 'Dữ liệu thi + Học bạ, sổ đăng bộ in xuất', qualReq: 'Chính xác tuyệt đối, bảo mật, đúng biểu mẫu Hội đồng thi', deadline: 'Đợt / Học kỳ / Năm', evidenceHint: 'Hồ sơ dữ liệu thi, biên bản bàn giao học bạ/sổ đăng bộ', points: 5.0 },
      { axis: 'T2', code: 'CNTT2.02', name: 'Hỗ trợ giáo viên và học sinh ứng dụng CNTT, học liệu số, trí tuệ nhân tạo (AI) trong dạy học và tham gia các cuộc thi Tin học, STEM, KHKT', qtyReq: 'Tài liệu hướng dẫn AI/CNTT + Hỗ trợ dự thi', qualReq: 'Dễ áp dụng thực tế lớp học, góp phần nâng thành tích cuộc thi', deadline: 'Học kỳ / Đợt', evidenceHint: 'Tài liệu hướng dẫn, danh sách/sản phẩm dự thi được hỗ trợ', points: 5.0 },
      { axis: 'T3', code: 'CNTT3.01', name: 'Xây dựng quy chế, hướng dẫn kỹ thuật; tổ chức tập huấn kỹ năng số, chữ ký số, khai thác phần mềm quản lý & DVC trực tuyến cho CBGVNV, HS', qtyReq: 'Tài liệu hướng dẫn + Các buổi tập huấn số', qualReq: '84 CBGVNV nắm vững thao tác ký số, nhập điểm, học bạ số', deadline: 'Học kỳ / Năm', evidenceHint: 'Tài liệu hướng dẫn, biên bản/danh sách tham dự tập huấn CNTT', points: 3.5 },
      { axis: 'T3', code: 'CNTT3.02', name: 'Phối hợp chặt chẽ với PHT phụ trách CNTT (bà Nguyễn Thị Nhàn), 07 tổ, văn thư, kế toán, thư viện và thiết bị trong đồng bộ dữ liệu số', qtyReq: 'Hỗ trợ kỹ thuật liên bộ phận 07 tổ', qualReq: 'Hỗ trợ tận tình, xử lý nhanh yêu cầu kỹ thuật đồng nghiệp', deadline: 'Tuần / Tháng', evidenceHint: 'Nhật ký hỗ trợ kỹ thuật, xác nhận của PHT phụ trách', points: 3.5 },
      { axis: 'T3', code: 'CNTT3.03', name: 'Tham gia sinh hoạt tổ chuyên môn; tập huấn, tự bồi dưỡng nâng cao trình độ giảng dạy và cập nhật công nghệ, an toàn thông tin mới', qtyReq: '100% kế hoạch bồi dưỡng & tập huấn ATTT', qualReq: 'Làm chủ kịp thời các phần mềm, tính năng mới Bộ/Sở triển khai', deadline: 'Năm học / Đợt', evidenceHint: 'Sổ sinh hoạt chuyên môn, chứng nhận tập huấn CNTT/CĐS', points: 3.0 },
      { axis: 'T4', code: 'CNTT4.01', name: 'Kiểm tra tính tuân thủ quy định CNTT và an toàn thông tin; quản trị phân quyền tài khoản, sao lưu định kỳ dữ liệu chuyên ngành nhà trường', qtyReq: 'Lịch sử sao lưu dữ liệu + Bảng phân quyền', qualReq: 'Dữ liệu sao lưu an toàn, không để mất hoặc lộ lọt thông tin', deadline: 'Tháng / Quý', evidenceHint: 'Nhật ký sao lưu dữ liệu, bảng phân quyền, biên bản ATTT', points: 4.0 },
      { axis: 'T4', code: 'CNTT4.02', name: 'Theo dõi hiện trạng thiết bị CNTT (máy chủ, mạng, phòng máy tính, tivi thông minh/máy chiếu 33 lớp); tham mưu bảo trì, sửa chữa, nâng cấp', qtyReq: 'Báo cáo hiện trạng thiết bị CNTT', qualReq: 'Đề xuất sửa chữa kịp thời, tiết kiệm, không ảnh hưởng dạy học', deadline: 'Quý / Năm', evidenceHint: 'Sổ theo dõi thiết bị CNTT, phiếu đề xuất gửi bộ phận CSVC', points: 3.0 },
      { axis: 'T4', code: 'CNTT4.03', name: 'Quản lý, lưu trữ bảo mật hồ sơ kỹ thuật hệ thống, thông tin tên miền/tài khoản quản trị, chữ ký số tập trung và nhật ký xử lý sự cố', qtyReq: 'Hồ sơ quản trị kỹ thuật & Danh mục tài khoản', qualReq: 'Tuân thủ tuyệt đối quy định bảo mật tài khoản quản trị', deadline: 'Quý / Năm', evidenceHint: 'Hồ sơ kỹ thuật hệ thống, sổ bàn giao/quản lý tài khoản', points: 3.0 },
      { axis: 'T5', code: 'CNTT5.01', name: 'Nghiên cứu, đề xuất và triển khai ứng dụng giải pháp số, công cụ tự động hóa, bảng theo dõi số phục vụ điều hành và quản trị dữ liệu trường', qtyReq: 'Công cụ/ứng dụng số triển khai thực tế', qualReq: 'Giảm thao tác lặp lại cho lãnh đạo và GV, có kiểm chứng hiệu quả', deadline: 'Học kỳ / Năm', evidenceHint: 'Sản phẩm/công cụ số đưa vào sử dụng, báo cáo tổng kết', points: 4.0 },
      { axis: 'T5', code: 'CNTT5.02', name: 'Thực hiện sáng kiến kinh nghiệm hoặc đề tài/chuyên đề ứng dụng CNTT, chuyển đổi số trong dạy học và quản lý giáo dục', qtyReq: '01 SKKN / Chuyên đề ứng dụng CNTT & CĐS', qualReq: 'Có tính mới, khả năng nhân rộng, xếp loại Đạt trở lên', deadline: 'Năm học', evidenceHint: 'Hồ sơ sáng kiến/chuyên đề, biên bản nghiệm thu', points: 4.0 },
      { axis: 'T6', code: 'CNTT6.01', name: 'Phối hợp kiểm tra nội bộ mảng CNTT – chuyển đổi số và chuẩn bị đầy đủ hồ sơ minh chứng tiêu chuẩn CNTT phục vụ kiểm định chất lượng', qtyReq: 'Hồ sơ minh chứng CĐS kiểm định chất lượng', qualReq: 'Minh chứng rõ ràng, số liệu khớp hệ thống, khắc phục kịp tồn tại', deadline: 'Học kỳ / Năm', evidenceHint: 'Biên bản kiểm tra nội bộ, bộ minh chứng tự đánh giá', points: 2.0 },
      { axis: 'T6', code: 'CNTT6.02', name: 'Phối hợp bảo đảm an ninh mạng theo yêu cầu cơ quan thẩm quyền; bảo đảm kỹ thuật đường truyền cho các hội nghị, tập huấn trực tuyến', qtyReq: '100% hội nghị trực tuyến thông suốt', qualReq: 'Đường truyền, âm thanh, hình ảnh thông suốt 100% buổi họp', deadline: 'Đợt / Quý', evidenceHint: 'Văn bản phối hợp an ninh mạng, nhật ký trực kỹ thuật', points: 2.0 },
      { axis: 'T6', code: 'CNTT6.03', name: 'Thực hiện chế độ báo cáo định kỳ, đột xuất về ứng dụng CNTT, mức độ chuyển đổi số và thống kê dữ liệu trên hệ thống Sở GD&ĐT', qtyReq: 'Báo cáo mức độ CĐS & Thống kê gửi Sở', qualReq: 'Số liệu chính xác, đầy đủ minh chứng, nộp đúng hạn', deadline: 'Quý / Học kỳ / Đột xuất', evidenceHint: 'Văn bản báo cáo, xác nhận trên hệ thống báo cáo ngành', points: 1.5 },
      { axis: 'T6', code: 'CNTT6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng và Phó Hiệu trưởng phụ trách', qtyReq: '100% nhiệm vụ đột xuất được giao', qualReq: 'Hoàn thành đúng tiến độ, bảo đảm chất lượng kỹ thuật', deadline: 'Nhiệm vụ', evidenceHint: 'Văn bản/phiếu giao việc, xác nhận kết quả thực hiện', points: 1.5 },
    ],
  },
  {
    id: 'VT_TVHS',
    code: 'CMNV 01/GD-THPT (Tư vấn HS)',
    title: 'Vị trí KN 4. Giáo viên kiêm nhiệm Tư vấn học sinh — Vũ Thị Hiền, Nguyễn Như Quỳnh (TVHS1.01 – TVHS6.04)',
    groupLabel: 'Giáo viên THPT kiêm nhiệm Tư vấn tâm lý học sinh (Theo QĐ 173/QĐ-THPT NT & QĐ 5464/QĐ-SGDĐT)',
    tasks: [
      { axis: 'T1', code: 'TVHS1.01', name: 'Thực hiện nhiệm vụ giảng dạy bộ môn theo định mức tiết dạy (đã giảm trừ kiêm nhiệm); soạn giáo án, cập nhật học bạ điện tử', qtyReq: '100% số tiết dạy theo phân công', qualReq: 'Đúng CT GDPT 2018, cập nhật điểm & học bạ vnEdu chính xác 100%', deadline: 'Tuần / Học kỳ / Năm', evidenceHint: 'Thời khóa biểu, giáo án, sổ điểm/học bạ điện tử vnEdu', points: 8.5 },
      { axis: 'T1', code: 'TVHS1.02', name: 'Lập kế hoạch công tác tư vấn học sinh và công tác xã hội trường học hàng năm trình cấp thẩm quyền phê duyệt; tổ chức triển khai', qtyReq: '01 KH Tư vấn HS năm học + Lịch trực', qualReq: 'Sát thực tiễn tâm lý HS THPT, hoàn thành 100% nội dung đúng hạn', deadline: 'Năm học / Học kỳ', evidenceHint: 'Kế hoạch năm học được Hiệu trưởng phê duyệt, lịch trực tư vấn', points: 8.5 },
      { axis: 'T1', code: 'TVHS1.03', name: 'Tổ chức thực hiện hoạt động tư vấn học sinh toàn diện (tư vấn chủ động theo chuyên đề và tư vấn cá nhân/nhóm cho HS, phụ huynh)', qtyReq: '100% ca tư vấn được tiếp nhận & xử lý', qualReq: 'Phương pháp khoa học, tôn trọng, thấu cảm, chuyển biến tích cực', deadline: 'Hàng tuần / Đợt', evidenceHint: 'Sổ trực phòng tư vấn, phiếu/hồ sơ tư vấn, biên bản chuyên đề', points: 8.0 },
      { axis: 'T2', code: 'TVHS2.01', name: 'Phối hợp GV, Đoàn trường tổ chức tọa đàm, chuyên đề tâm lý lứa tuổi, kỹ năng sống, chọn tổ hợp môn, hướng nghiệp, phòng ngừa bạo lực & xâm hại', qtyReq: 'Chuyên đề/tọa đàm cho các khối 10–12', qualReq: 'Thiết thực, phù hợp từng khối lớp, xây dựng trường học hạnh phúc', deadline: 'Học kỳ / Đợt', evidenceHint: 'Kế hoạch, tài liệu chuyên đề, biên bản và hình ảnh hoạt động', points: 5.0 },
      { axis: 'T2', code: 'TVHS2.02', name: 'Thực hiện sàng lọc, phát hiện sớm và hỗ trợ kịp thời học sinh gặp khó khăn tâm lý, áp lực học tập, hoàn cảnh đặc biệt hoặc nguy cơ bỏ học', qtyReq: 'Danh sách sàng lọc & Hồ sơ đồng hành HS', qualReq: 'Phát hiện sớm, tiếp cận khéo léo, giảm thiểu khủng hoảng tâm lý', deadline: 'Học kỳ / Thường xuyên', evidenceHint: 'Phiếu khảo sát sàng lọc, hồ sơ theo dõi hỗ trợ (bảo mật)', points: 5.0 },
      { axis: 'T3', code: 'TVHS3.01', name: 'Phối hợp chặt chẽ với 33 GVCN, giáo viên bộ môn, cha mẹ học sinh và Ban Giám hiệu trong thống nhất biện pháp đồng hành hỗ trợ học sinh', qtyReq: 'Biên bản phối hợp GVCN & Phụ huynh', qualReq: 'Giao tiếp chuẩn mực, khách quan, đồng bộ nhà trường – gia đình', deadline: 'Tháng / Khi phát sinh', evidenceHint: 'Sổ phối hợp GVCN – phụ huynh, biên bản làm việc', points: 3.5 },
      { axis: 'T3', code: 'TVHS3.02', name: 'Xây dựng tài liệu, chương trình chia sẻ chuyên môn ngắn cho 33 GVCN về kỹ năng lắng nghe, nhận diện và hỗ trợ tâm lý học sinh', qtyReq: 'Tài liệu hướng dẫn kỹ năng tư vấn GVCN', qualReq: 'Ngắn gọn, dễ vận dụng thực tiễn công tác chủ nhiệm lớp', deadline: 'Học kỳ / Năm', evidenceHint: 'Tài liệu tập huấn/chia sẻ, biên bản sinh hoạt chuyên đề GVCN', points: 3.5 },
      { axis: 'T3', code: 'TVHS3.03', name: 'Tham gia sinh hoạt tổ chuyên môn; hoàn thành các chương trình bồi dưỡng, tự học nâng cao năng lực giảng dạy và nghiệp vụ tư vấn học sinh', qtyReq: '100% chương trình bồi dưỡng nghiệp vụ TV', qualReq: 'Cập nhật thường xuyên kiến thức tâm lý học đường & quy định ngành', deadline: 'Năm học / Đợt', evidenceHint: 'Giấy chứng nhận bồi dưỡng, sổ tự bồi dưỡng chuyên môn', points: 3.0 },
      { axis: 'T4', code: 'TVHS4.01', name: 'Quản lý, theo dõi đầy đủ hệ thống hồ sơ, sổ sách liên quan đến công tác tư vấn học sinh và công tác xã hội trường học theo quy định', qtyReq: 'Hệ thống hồ sơ, sổ sách tư vấn đầy đủ', qualReq: 'Đủ danh mục Bộ GD&ĐT, ghi chép trung thực, rõ diễn tiến', deadline: 'Tháng / Học kỳ', evidenceHint: 'Sổ trực tư vấn, sổ theo dõi ca, danh mục hồ sơ lưu trữ', points: 3.5 },
      { axis: 'T4', code: 'TVHS4.02', name: 'Tuân thủ tuyệt đối quy định bảo mật thông tin cá nhân, đời tư, hồ sơ tâm lý học sinh và phụ huynh; bảo quản phòng tư vấn thân thiện, riêng tư', qtyReq: '100% hồ sơ cá nhân bảo mật tuyệt đối', qualReq: 'Đúng đạo đức nghề tư vấn, không để lộ lọt thông tin nhạy cảm', deadline: 'Thường xuyên', evidenceHint: 'Tủ hồ sơ có khóa, nội quy phòng tư vấn, kết quả kiểm tra', points: 3.5 },
      { axis: 'T4', code: 'TVHS4.03', name: 'Tham mưu phương án ứng phó rủi ro khủng hoảng tâm lý, bạo lực học đường, an toàn mạng; kịp thời đề xuất chuyển gửi chuyên gia khi vượt thẩm quyền', qtyReq: 'Quy trình ứng phó + Danh bạ chuyển gửi', qualReq: 'Nhận diện đúng giới hạn chuyên môn, kết nối chuyên khoa kịp thời', deadline: 'Năm học / Khi phát sinh', evidenceHint: 'Quy trình ứng phó tình huống, biên bản tham mưu chuyển gửi', points: 3.0 },
      { axis: 'T5', code: 'TVHS5.01', name: 'Xây dựng và duy trì kênh tiếp nhận nhu cầu, đặt lịch và tư vấn trực tuyến an toàn, bảo mật (hòm thư số, biểu mẫu trực tuyến, góc tư vấn số)', qtyReq: 'Kênh tư vấn trực tuyến & Kho tài liệu số', qualReq: 'Thân thiện, bảo mật danh tính, phản hồi kịp thời yêu cầu HS/PH', deadline: 'Tháng / Học kỳ', evidenceHint: 'Link biểu mẫu/hòm thư số, thống kê lượt tiếp nhận & phản hồi', points: 4.0 },
      { axis: 'T5', code: 'TVHS5.02', name: 'Ứng dụng CNTT khảo sát nhu cầu tâm lý – hướng nghiệp học sinh, phân tích dữ liệu; thực hiện SKKN/giải pháp cải tiến giảng dạy hoặc tư vấn', qtyReq: 'Báo cáo khảo sát số + 01 SKKN/giải pháp', qualReq: 'Phân tích dữ liệu sát thực tế, SKKN xếp loại Đạt trở lên', deadline: 'Năm học', evidenceHint: 'Báo cáo khảo sát trực tuyến, hồ sơ sáng kiến kinh nghiệm', points: 4.0 },
      { axis: 'T6', code: 'TVHS6.01', name: 'Phối hợp kiểm tra nội bộ công tác tư vấn – công tác xã hội trường học và hoàn thiện hồ sơ minh chứng phục vụ kiểm định chất lượng', qtyReq: 'Hồ sơ minh chứng kiểm định công tác TV', qualReq: 'Hồ sơ đầy đủ, khoa học, khắc phục kịp thời tồn tại sau kiểm tra', deadline: 'Học kỳ / Năm', evidenceHint: 'Biên bản kiểm tra nội bộ, bộ minh chứng kiểm định', points: 2.0 },
      { axis: 'T6', code: 'TVHS6.02', name: 'Phối hợp các tổ chức, cơ quan địa phương (Công an xã, Trạm Y tế, Hội Phụ nữ, cơ sở tư vấn chuyên môn) trong bảo vệ trẻ em, phòng ngừa tệ nạn', qtyReq: 'Biên bản phối hợp & Kết quả hỗ trợ HS', qualReq: 'Phối hợp đúng quy định, huy động nguồn lực hỗ trợ HS khó khăn', deadline: 'Đợt / Năm', evidenceHint: 'Văn bản phối hợp địa phương, báo cáo kết quả hỗ trợ', points: 2.0 },
      { axis: 'T6', code: 'TVHS6.03', name: 'Thực hiện đầy đủ, đúng hạn chế độ báo cáo định kỳ, thường xuyên và đột xuất về công tác tư vấn học sinh gửi PHT phụ trách và Hiệu trưởng', qtyReq: 'Báo cáo học kỳ, năm & đột xuất đúng hạn', qualReq: 'Số liệu chính xác (bảo đảm nguyên tắc ẩn danh thông tin nhạy cảm)', deadline: 'Học kỳ / Năm / Đột xuất', evidenceHint: 'Các bản báo cáo định kỳ, đột xuất đã nộp', points: 1.5 },
      { axis: 'T6', code: 'TVHS6.04', name: 'Thực hiện các nhiệm vụ đột xuất khác theo phân công của Hiệu trưởng và Phó Hiệu trưởng phụ trách', qtyReq: '100% nhiệm vụ đột xuất được giao', qualReq: 'Hoàn thành 100% đúng tiến độ, bảo đảm chất lượng yêu cầu', deadline: 'Nhiệm vụ', evidenceHint: 'Văn bản/phiếu giao việc, xác nhận kết quả thực hiện', points: 1.5 },
    ],
  },
  {
    id: 'VT_GVU',
    code: 'CMNV 01/GD-THPT (Giáo vụ & HSCM)',
    title: 'Vị trí KN 5. Giáo viên kiêm Giáo vụ / Hồ sơ chuyên môn & Tuyển sinh — Đặng Quang Bốn, Cao Thị Thắm... (GVU1.01 – GVU6.02)',
    groupLabel: 'Giáo viên THPT kiêm nhiệm Giáo vụ toàn Trường / Rà soát Hồ sơ chuyên môn & Tuyển sinh',
    tasks: [
      { axis: 'T1', code: 'GVU1.01', name: 'Thực hiện nhiệm vụ giảng dạy bộ môn theo định mức tiết dạy đã giảm trừ kiêm nhiệm Giáo vụ / Hồ sơ chuyên môn', qtyReq: '100% số tiết dạy phân công (35 tuần)', qualReq: 'Dạy đúng tiến độ PPCT, quản lý lớp học nền nếp, đạt chuẩn', deadline: '35 tuần thực học', evidenceHint: 'Sổ đầu bài điện tử vnEdu; Lịch báo giảng', points: 14.0 },
      { axis: 'T1', code: 'GVU1.02', name: 'Thực hiện công tác Giáo vụ / Hồ sơ chuyên môn: quản lý hồ sơ học vụ, sổ đăng bộ, chuyển trường, bảo lưu kết quả cho 1.448 học sinh', qtyReq: '100% hồ sơ học vụ 33 lớp chính xác', qualReq: 'Giải quyết thủ tục chuyển trường, xác nhận kịp thời, không sai sót', deadline: 'Hằng ngày / Học kỳ', evidenceHint: 'Sổ đăng bộ; Hồ sơ chuyển đi/chuyển đến; Sổ theo dõi giáo vụ', points: 8.0 },
      { axis: 'T1', code: 'GVU1.03', name: 'Rà soát hồ sơ tuyển sinh lớp 10 (484 HS), xét tốt nghiệp THPT (500 HS K12) và đối chiếu dữ liệu định danh học sinh', qtyReq: '484 HS lớp 10 + 500 HS lớp 12', qualReq: '100% thông tin khai sinh, CCCD, kết quả học tập khớp tuyệt đối', deadline: 'Theo đợt tuyển sinh / Thi', evidenceHint: 'Hồ sơ tuyển sinh lớp 10; Danh sách xét tốt nghiệp THPT', points: 3.0 },
      { axis: 'T2', code: 'GVU2.01', name: 'Biên soạn Kế hoạch bài dạy (giáo án) số hóa cá nhân theo tiến trình 4 hoạt động và chuẩn bị bài dạy', qtyReq: '100% tiết dạy có giáo án số hóa', qualReq: 'Đúng yêu cầu cần đạt, ký số đúng hạn trước khi lên lớp 1 tuần', deadline: 'Trước 01 tuần lên lớp', evidenceHint: 'Giáo án điện tử ký duyệt trên vnEdu / OneDrive', points: 4.0 },
      { axis: 'T2', code: 'GVU2.02', name: 'Rà soát, đối chiếu tiến độ nhập điểm, khóa sổ điểm điện tử vnEdu và học bạ số của các lớp/tổ chuyên môn', qtyReq: '100% lớp/tổ hoàn thành sổ điểm & học bạ số', qualReq: 'Phát hiện sớm sai lệch điểm số, đôn đốc hoàn thành đúng hạn', deadline: 'Cuối mỗi học kỳ', evidenceHint: 'Báo cáo rà soát sổ điểm vnEdu & học bạ số', points: 4.0 },
      { axis: 'T2', code: 'GVU2.03', name: 'Tổ chức kiểm tra, chấm bài và cập nhật điểm số cá nhân các lớp trực tiếp giảng dạy trên vnEdu', qtyReq: '100% đầu điểm cá nhân cập nhật đúng hạn', qualReq: 'Chấm khách quan, trả bài đúng tiến độ, khớp số liệu vnEdu', deadline: 'Hằng tuần / Đợt thi', evidenceHint: 'Bài kiểm tra học sinh; Sổ điểm điện tử vnEdu', points: 2.0 },
      { axis: 'T3', code: 'GVU3.01', name: 'Phục vụ nghiệp vụ hồ sơ, danh sách phòng thi, niêm yết số báo danh cho các kỳ kiểm tra tập trung, khảo sát và thi tốt nghiệp', qtyReq: '100% kỳ thi tập trung & khảo sát K12', qualReq: 'Danh sách phòng thi chính xác, không nhầm lẫn SBD/môn thi', deadline: 'Theo các đợt thi', evidenceHint: 'Danh sách phòng thi; Hồ sơ phục vụ Hội đồng khảo thí', points: 6.0 },
      { axis: 'T3', code: 'GVU3.02', name: 'Phụ đạo học sinh chưa đạt yêu cầu cần đạt và hỗ trợ cấp giấy xác nhận kết quả học tập, bảng điểm cho học sinh', qtyReq: 'Buổi phụ đạo + 100% giấy xác nhận HS', qualReq: 'HS yếu tiến bộ; cấp giấy xác nhận học tập cho HS nhanh gọn', deadline: 'Thường xuyên trong năm', evidenceHint: 'Sổ phụ đạo; Sổ cấp giấy xác nhận kết quả học tập', points: 4.0 },
      { axis: 'T4', code: 'GVU4.01', name: 'Tham gia đầy đủ sinh hoạt tổ chuyên môn, ghi biên bản/theo dõi hồ sơ chuyên môn tổ và dự giờ đồng nghiệp', qtyReq: '100% buổi họp tổ + Dự giờ ≥ 10 tiết', qualReq: 'Hồ sơ chuyên môn tổ đầy đủ, khoa học, đúng quy định', deadline: '2 tuần/lần & Năm học', evidenceHint: 'Sổ biên bản họp tổ CM; Sổ dự giờ cá nhân', points: 6.0 },
      { axis: 'T4', code: 'GVU4.02', name: 'Hoàn thành Bồi dưỡng thường xuyên (BDTX) trên TEMIS và tham gia tập huấn nghiệp vụ dữ liệu giáo vụ, học bạ số', qtyReq: '100% BDTX TEMIS + Tập huấn học vụ', qualReq: 'Nắm vững quy định quản lý học bạ số, tuyển sinh, thi cử', deadline: 'Theo tiến độ Sở GD&ĐT', evidenceHint: 'Chứng nhận BDTX trên TEMIS; Tài liệu tập huấn', points: 4.0 },
      { axis: 'T5', code: 'GVU5.01', name: 'Số hóa kho hồ sơ học vụ, danh sách học sinh, ngân hàng đề kiểm tra và ứng dụng CNTT/AI trong giảng dạy', qtyReq: 'Kho hồ sơ học vụ số hóa + Bài giảng số', qualReq: 'Tra cứu thông tin học sinh nhanh chóng, chính xác', deadline: 'Hằng quý / Năm học', evidenceHint: 'Kho lưu trữ hồ sơ học vụ số; Bài giảng điện tử', points: 5.0 },
      { axis: 'T5', code: 'GVU5.02', name: 'Nghiên cứu sáng kiến kinh nghiệm hoặc giải pháp cải tiến quy trình quản lý hồ sơ chuyên môn, giáo vụ', qtyReq: '01 SKKN / Giải pháp cải tiến quy trình', qualReq: 'Giảm thủ tục hành chính cho GV và HS, xếp loại Đạt trở lên', deadline: 'Tháng 4/2027', evidenceHint: 'Báo cáo SKKN; Biên bản nghiệm thu cấp trường', points: 3.0 },
      { axis: 'T6', code: 'GVU6.01', name: 'Tổng hợp báo cáo thống kê số lượng học sinh, biến động sĩ số, chất lượng giáo dục định kỳ và đột xuất gửi BGH/Sở', qtyReq: '100% báo cáo thống kê sĩ số & chất lượng', qualReq: 'Số liệu chính xác tuyệt đối, khớp CSDL ngành và vnEdu', deadline: 'Đầu năm, Kỳ, Năm', evidenceHint: 'Bảng thống kê sĩ số 33 lớp; Báo cáo chất lượng định kỳ', points: 4.0 },
      { axis: 'T6', code: 'GVU6.02', name: 'Tham gia công tác coi thi, chấm thi, trực tuần và hoàn thành các nhiệm vụ đột xuất Ban Giám hiệu giao', qtyReq: '100% lượt điều động làm thi & trực tuần', qualReq: 'Chấp hành nghiêm quy chế thi và kỷ luật lao động', deadline: 'Theo đợt thi / Đột xuất', evidenceHint: 'Quyết định điều động làm thi; Bảng chấm công', points: 3.0 },
    ],
  },
  {
    id: 'VT11',
    code: 'VCHT07/GD-THPT',
    title: 'Vị trí 11. Nhân viên Thư viện — Vũ Thị Minh Nguyệt (Thuộc Tổ Văn phòng — Chế độ 40 giờ/tuần)',
    groupLabel: 'Nhóm 3 — Viên chức hỗ trợ sinh hoạt & đánh giá tại Tổ Văn phòng (Tổ trưởng Lê Thị Thịnh quản lý)',
    tasks: [
      { axis: 'T1', code: 'TV1.01', name: 'Mở cửa thư viện đúng lịch hành chính (40 giờ/tuần), tổ chức phục vụ giáo viên và 1.448 học sinh mượn, trả sách giáo khoa, sách tham khảo, báo chí', qtyReq: '100% lịch mở cửa & lượt mượn trả', qualReq: 'Phục vụ tận tình, văn minh, theo dõi chặt chẽ mượn – trả đúng hạn', deadline: 'Hằng ngày / Tuần', evidenceHint: 'Sổ theo dõi bạn đọc; Sổ mượn trả sách giáo viên và học sinh', points: 11.0 },
      { axis: 'T1', code: 'TV1.02', name: 'Phân loại, sắp xếp, bảo quản kho sách theo chuẩn nghiệp vụ thư viện (DDC); xử lý kỹ thuật sách mới, chống ẩm mốc, mối mọt', qtyReq: '100% kho sách sắp xếp chuẩn DDC', qualReq: 'Kho sách ngăn nắp, sạch sẽ, dễ tra cứu, không để hư hỏng mất mát', deadline: 'Thường xuyên / Học kỳ', evidenceHint: 'Sơ đồ kho sách; Biên bản kiểm tra bảo quản kho thư viện', points: 8.0 },
      { axis: 'T1', code: 'TV1.03', name: 'Tham mưu kế hoạch bổ sung sách giáo khoa CT GDPT 2018, sách tham khảo ôn thi tốt nghiệp THPT, tài liệu bồi dưỡng HSG và báo/tạp chí', qtyReq: '02 đợt đề xuất bổ sung sách/năm', qualReq: 'Đáp ứng đúng nhu cầu giảng dạy của 06 tổ CM và học tập của HS', deadline: 'Đầu năm & Đầu HK II', evidenceHint: 'Tờ trình đề xuất mua bổ sung sách, báo có xác nhận BGH', points: 6.0 },
      { axis: 'T2', code: 'TV2.01', name: 'Xây dựng Kế hoạch hoạt động Thư viện năm học 2026 - 2027 và cập nhật đầy đủ sổ đăng ký tổng quát, sổ đăng ký cá biệt', qtyReq: '01 KH Thư viện + Sổ ĐK cá biệt', qualReq: '100% xuất bản phẩm nhập kho được vào sổ đăng ký chính xác', deadline: 'Trước 15/9 & Khi nhập sách', evidenceHint: 'Kế hoạch Thư viện được duyệt; Sổ đăng ký tổng quát & cá biệt', points: 5.0 },
      { axis: 'T2', code: 'TV2.02', name: 'Thực hiện biên mục, dán nhãn, đóng dấu thư viện và cấp phát, quản lý thẻ bạn đọc cho cán bộ giáo viên và 1.448 học sinh', qtyReq: '100% sách mới dán nhãn + Thẻ bạn đọc', qualReq: 'Biên mục chuẩn xác, cấp thẻ bạn đọc đầy đủ cho học sinh đầu cấp', deadline: 'Tháng 9 & Thường xuyên', evidenceHint: 'Danh sách cấp thẻ bạn đọc; Hồ sơ biên mục xuất bản phẩm', points: 5.0 },
      { axis: 'T3', code: 'TV3.01', name: 'Tổ chức Ngày hội đọc sách và văn hóa đọc Việt Nam (21/4), giới thiệu sách mới định kỳ và duy trì tủ sách lớp học tại 33 lớp', qtyReq: '01 Ngày hội đọc sách + Giới thiệu sách kỳ', qualReq: 'Thu hút đông đảo học sinh tham gia, lan tỏa văn hóa đọc toàn trường', deadline: 'Học kỳ I & Tháng 4/2027', evidenceHint: 'Kế hoạch & Hình ảnh Ngày hội đọc sách; Bài giới thiệu sách', points: 6.0 },
      { axis: 'T3', code: 'TV3.02', name: 'Phối hợp các tổ chuyên môn cung cấp tài liệu chuyên sâu phục vụ 09 đội tuyển HSG, thi KHKT/STEM và ôn thi tốt nghiệp Khối 12', qtyReq: 'Danh mục tài liệu chuyên đề ôn thi/HSG', qualReq: 'Kịp thời phục vụ tài liệu tham khảo cho giáo viên và học sinh K12', deadline: 'Theo đợt bồi dưỡng / Ôn thi', evidenceHint: 'Sổ mượn tài liệu bồi dưỡng HSG & ôn thi tốt nghiệp THPT', points: 4.0 },
      { axis: 'T4', code: 'TV4.01', name: 'Tham gia đầy đủ sinh hoạt Tổ Văn phòng (≥ 1 lần/tháng) và phối hợp các tổ chuyên môn trong xây dựng học liệu dùng chung', qtyReq: '100% buổi sinh hoạt Tổ Văn phòng', qualReq: 'Chấp hành nghiêm kỷ luật tổ, phối hợp nhịp nhàng với GV & HS', deadline: 'Hằng tháng', evidenceHint: 'Sổ biên bản họp Tổ Văn phòng; Phiếu phối hợp học liệu', points: 6.0 },
      { axis: 'T4', code: 'TV4.02', name: 'Tự học, tham gia tập huấn bồi dưỡng nghiệp vụ thư viện trường học và duy trì tiêu chuẩn Thư viện đạt chuẩn mức độ 1', qtyReq: '100% tập huấn nghiệp vụ thư viện', qualReq: 'Đáp ứng đầy đủ 05 tiêu chuẩn Thư viện trường phổ thông theo Thông tư 16', deadline: 'Theo lịch Sở GD&ĐT', evidenceHint: 'Chứng nhận tập huấn; Hồ sơ tự đánh giá Thư viện chuẩn', points: 4.0 },
      { axis: 'T5', code: 'TV5.01', name: 'Vận hành phần mềm quản lý thư viện điện tử, cập nhật cơ sở dữ liệu sách số, học liệu điện tử phục vụ tra cứu trực tuyến', qtyReq: '100% đầu sách cập nhật phần mềm TV', qualReq: 'Tra cứu nhanh chóng, chính xác qua phần mềm thư viện số', deadline: 'Thường xuyên / Quý', evidenceHint: 'Dữ liệu phần mềm quản lý thư viện; Danh mục học liệu số', points: 5.0 },
      { axis: 'T5', code: 'TV5.02', name: 'Đề xuất cải tiến không gian đọc thân thiện, góc đọc mở và hình thức truyền thông giới thiệu sách trực quan trên cổng TTĐT', qtyReq: '01 Giải pháp cải tiến hoạt động thư viện', qualReq: 'Không gian đọc xanh – sạch – thân thiện, tăng lượt bạn đọc đến thư viện', deadline: 'Tháng 4/2027', evidenceHint: 'Báo cáo giải pháp cải tiến; Hình ảnh không gian đọc & tin bài', points: 3.0 },
      { axis: 'T6', code: 'TV6.01', name: 'Thực hiện kiểm kê kho sách, thiết bị thư viện định kỳ cuối học kỳ/năm học và nộp đầy đủ báo cáo thống kê hoạt động thư viện', qtyReq: 'Biên bản kiểm kê kho sách + Báo cáo kỳ/năm', qualReq: 'Số liệu kiểm kê khớp sổ đăng ký, thu hồi 100% sách mượn cuối năm', deadline: 'Cuối HK I & Cuối năm học', evidenceHint: 'Biên bản kiểm kê thư viện; Báo cáo tổng kết hoạt động thư viện', points: 4.0 },
      { axis: 'T6', code: 'TV6.02', name: 'Chấp hành nghiêm ngày công, giờ công, nội quy công sở và hoàn thành các nhiệm vụ phục vụ hội nghị, thi cử, đột xuất BGH giao', qtyReq: '100% ngày giờ công & Nhiệm vụ đột xuất', qualReq: 'Tác phong chuẩn mực, tích cực hỗ trợ công tác chung của trường', deadline: 'Hằng tháng / Đột xuất', evidenceHint: 'Bảng chấm công Tổ Văn phòng; Phiếu xác nhận nhiệm vụ', points: 3.0 },
    ],
  },
  {
    id: 'VT12',
    code: 'VCHT04/GD-THPT',
    title: 'Vị trí 12. Nhân viên Thiết bị, thí nghiệm — Bùi Thu Hà (Thuộc Tổ Văn phòng — Chế độ 40 giờ/tuần)',
    groupLabel: 'Nhóm 3 — Viên chức hỗ trợ sinh hoạt & đánh giá tại Tổ Văn phòng (Tổ trưởng Lê Thị Thịnh quản lý)',
    tasks: [
      { axis: 'T1', code: 'TBT1.01', name: 'Chuẩn bị đầy đủ, kịp thời thiết bị, dụng cụ, hóa chất thí nghiệm cho các tiết thực hành Vật lý, Hóa học, Sinh học, Công nghệ tại 09 phòng bộ môn', qtyReq: '100% tiết thực hành theo lịch báo giảng', qualReq: 'Chuẩn bị chính xác trước tiết dạy, bảo đảm an toàn thực hành', deadline: 'Hằng ngày / Tuần', evidenceHint: 'Sổ mượn trả thiết bị dạy học; Sổ sử dụng phòng học bộ môn', points: 11.0 },
      { axis: 'T1', code: 'TBT1.02', name: 'Quản lý, sắp xếp, vệ sinh, bảo dưỡng định kỳ trang thiết bị dạy học và quản lý an toàn tủ hóa chất thí nghiệm theo đúng quy chuẩn', qtyReq: '09 phòng bộ môn & kho thiết bị gọn gàng', qualReq: 'Hóa chất dán nhãn đúng quy định, bảo quản an toàn, không thất thoát', deadline: 'Thường xuyên / Học kỳ', evidenceHint: 'Sổ quản lý hóa chất; Biên bản kiểm tra an toàn phòng thí nghiệm', points: 8.0 },
      { axis: 'T1', code: 'TBT1.03', name: 'Rà soát nhu cầu thực tế của các tổ chuyên môn, tham mưu danh mục mua sắm bổ sung, sửa chữa thiết bị dạy học theo CT GDPT 2018', qtyReq: '02 đợt đề xuất mua sắm/sửa chữa TBDH', qualReq: 'Sát chương trình thực hành K10–12, tiết kiệm, hiệu quả', deadline: 'Đầu năm & Đầu HK II', evidenceHint: 'Tờ trình đề xuất thiết bị thí nghiệm có xác nhận BGH', points: 6.0 },
      { axis: 'T2', code: 'TBT2.01', name: 'Xây dựng Kế hoạch công tác thiết bị thí nghiệm năm học 2026 - 2027 và cập nhật đầy đủ sổ theo dõi tài sản, thiết bị dạy học', qtyReq: '01 KH Thiết bị + Sổ theo dõi tài sản TBDH', qualReq: '100% thiết bị nhập mới được vào sổ theo dõi, dán mã quản lý', deadline: 'Trước 15/9 & Khi nhập TB', evidenceHint: 'Kế hoạch công tác thiết bị được duyệt; Sổ tài sản thiết bị', points: 5.0 },
      { axis: 'T2', code: 'TBT2.02', name: 'Lập lịch sử dụng 09 phòng học bộ môn KHTN, Tin học, Ngoại ngữ hàng tuần phối hợp với PHT Chuyên môn và các Tổ trưởng', qtyReq: 'Lịch sử dụng phòng bộ môn 35 tuần', qualReq: 'Sắp xếp khoa học, không chồng chéo giữa các lớp thực hành', deadline: 'Hằng tuần', evidenceHint: 'Bảng lịch sử dụng 09 phòng bộ môn; Sổ nhật ký phòng BM', points: 5.0 },
      { axis: 'T3', code: 'TBT3.01', name: 'Hỗ trợ kỹ thuật trực tiếp trong các tiết thí nghiệm phức tạp, giờ hội giảng, chuyên đề Nghiên cứu bài học và dự án KHKT/STEM của học sinh', qtyReq: '100% giờ hội giảng & dự án STEM cần hỗ trợ', qualReq: 'Thao tác kỹ thuật chuẩn xác, hỗ trợ GV và HS an toàn, hiệu quả', deadline: 'Theo lịch chuyên đề / STEM', evidenceHint: 'Xác nhận của GV bộ môn / Nhóm hướng dẫn STEM', points: 6.0 },
      { axis: 'T3', code: 'TBT3.02', name: 'Hướng dẫn nội quy an toàn phòng thí nghiệm, phòng chống cháy nổ, xử lý sự cố hóa chất ban đầu cho học sinh trước khi thực hành', qtyReq: '100% phòng thực hành niêm yết nội quy', qualReq: 'Không để xảy ra tai nạn, bỏng hóa chất hay sự cố điện trong giờ thực hành', deadline: 'Thường xuyên trong năm', evidenceHint: 'Bảng nội quy phòng thí nghiệm; Nhật ký an toàn thực hành', points: 4.0 },
      { axis: 'T4', code: 'TBT4.01', name: 'Tham gia đầy đủ sinh hoạt Tổ Văn phòng (≥ 1 lần/tháng) và phối hợp chặt chẽ với các tổ KHTN, Công nghệ trong khai thác TBDH', qtyReq: '100% buổi sinh hoạt Tổ Văn phòng', qualReq: 'Chấp hành nghiêm kỷ luật tổ, phối hợp nhiệt tình với giáo viên', deadline: 'Hằng tháng', evidenceHint: 'Sổ biên bản họp Tổ Văn phòng; Sổ giao nhận thiết bị', points: 6.0 },
      { axis: 'T4', code: 'TBT4.02', name: 'Tự học, tham gia tập huấn bồi dưỡng nghiệp vụ công tác thiết bị thí nghiệm trường học và kỹ thuật bảo trì thiết bị hiện đại', qtyReq: '100% tập huấn nghiệp vụ thiết bị', qualReq: 'Nắm vững quy trình vận hành, bảo quản thiết bị dạy học tối thiểu', deadline: 'Theo lịch Sở GD&ĐT', evidenceHint: 'Chứng nhận tập huấn; Tài liệu hướng dẫn sử dụng TBDH', points: 4.0 },
      { axis: 'T5', code: 'TBT5.01', name: 'Số hóa danh mục thiết bị dạy học, hóa chất và sổ đăng ký mượn trả thiết bị trên hệ thống quản lý của nhà trường', qtyReq: '100% danh mục TBDH được số hóa', qualReq: 'Tra cứu nhanh tình trạng còn/hết của từng bộ thiết bị, hóa chất', deadline: 'Thường xuyên / Quý', evidenceHint: 'File/phần mềm quản lý danh mục thiết bị dạy học số', points: 5.0 },
      { axis: 'T5', code: 'TBT5.02', name: 'Tham gia sửa chữa nhỏ, phục chế dụng cụ thí nghiệm hư hỏng nhẹ hoặc đề xuất cải tiến cách bảo quản, sắp xếp thiết bị khoa học', qtyReq: '01 Giải pháp cải tiến / Sửa chữa TBDH', qualReq: 'Tiết kiệm kinh phí mua mới, kéo dài tuổi thọ thiết bị dạy học', deadline: 'Tháng 4/2027', evidenceHint: 'Báo cáo cải tiến/sửa chữa TBDH; Biên bản nghiệm thu', points: 3.0 },
      { axis: 'T6', code: 'TBT6.01', name: 'Thực hiện kiểm kê tài sản, thiết bị dạy học, hóa chất tồn kho định kỳ (tháng 12/2026 & tháng 5/2027) và lập biên bản đề xuất thanh lý thiết bị hỏng', qtyReq: '02 Biên bản kiểm kê TBDH/năm', qualReq: 'Số liệu kiểm kê khớp sổ kế toán tài sản, đúng quy định thanh lý', deadline: 'Tháng 12/2026 & Tháng 5/2027', evidenceHint: 'Biên bản kiểm kê thiết bị dạy học; Danh mục đề xuất thanh lý', points: 4.0 },
      { axis: 'T6', code: 'TBT6.02', name: 'Chấp hành nghiêm ngày công, giờ công, nội quy công sở và hoàn thành các nhiệm vụ phục vụ hội nghị, thi cử, đột xuất BGH giao', qtyReq: '100% ngày giờ công & Nhiệm vụ đột xuất', qualReq: 'Tác phong chuẩn mực, tích cực hỗ trợ công tác chung của trường', deadline: 'Hằng tháng / Đột xuất', evidenceHint: 'Bảng chấm công Tổ Văn phòng; Phiếu xác nhận nhiệm vụ', points: 3.0 },
    ],
  },
  {
    id: 'VT13',
    code: 'VCHT06/GD-THPT',
    title: 'Vị trí 13. Nhân viên Y tế trường học — Vũ Thị Phượng (Tổ Văn phòng — Chế độ 40 giờ/tuần)',
    groupLabel: 'Nhóm 3 — Viên chức hỗ trợ thuộc Tổ Văn phòng',
    tasks: [
      { axis: 'T1', code: 'YT1.01', name: 'Trực phòng Y tế trường học theo lịch hành chính, thực hiện sơ cấp cứu, chăm sóc sức khỏe ban đầu kịp thời cho CBGVNV và 1.448 học sinh', qtyReq: '100% ca trực & xử lý sơ cấp cứu', qualReq: 'Xử lý đúng phác đồ y tế học đường, chuyển tuyến kịp thời ca nặng', deadline: 'Hằng ngày', evidenceHint: 'Sổ trực phòng Y tế; Sổ theo dõi xử lý sơ cấp cứu', points: 11.0 },
      { axis: 'T1', code: 'YT1.02', name: 'Quản lý danh mục thuốc thiết yếu, vật tư y tế tiêu hao và trang thiết bị phòng Y tế bảo đảm an toàn, đúng hạn sử dụng', qtyReq: 'Tủ thuốc đủ cơ số, không thuốc hết hạn', qualReq: 'Kiểm soát hạn dùng hằng tháng, sử dụng đúng mục đích', deadline: 'Hằng tháng', evidenceHint: 'Sổ theo dõi nhập – xuất thuốc và vật tư y tế', points: 8.0 },
      { axis: 'T1', code: 'YT1.03', name: 'Tổ chức khám sức khỏe định kỳ đầu năm cho 1.448 học sinh và quản lý, cập nhật sổ theo dõi sức khỏe học sinh 33 lớp', qtyReq: '100% (1.448 HS) có hồ sơ sức khỏe', qualReq: 'Thông báo kịp thời cho GVCN và phụ huynh các trường hợp bệnh lý', deadline: 'Học kỳ I', evidenceHint: 'Hồ sơ khám sức khỏe định kỳ; Sổ theo dõi sức khỏe HS', points: 6.0 },
      { axis: 'T2', code: 'YT2.01', name: 'Xây dựng Kế hoạch công tác Y tế trường học, phòng chống dịch bệnh, tai nạn thương tích năm học 2026 - 2027', qtyReq: '01 Kế hoạch Y tế trường học được duyệt', qualReq: 'Bám sát hướng dẫn Bộ Y tế & Bộ GD&ĐT, khả thi', deadline: 'Trước 15/9', evidenceHint: 'Kế hoạch Y tế trường học được Hiệu trưởng phê duyệt', points: 5.0 },
      { axis: 'T2', code: 'YT2.02', name: 'Phối hợp triển khai công tác Bảo hiểm y tế (BHYT) học sinh đạt tỷ lệ 100% (1.448 HS) và thanh quyết toán kinh phí chăm sóc sức khỏe ban đầu', qtyReq: '100% HS tham gia BHYT + Hồ sơ CSSKBĐ', qualReq: 'Đối chiếu danh sách chính xác, chứng từ đúng quy định BHXH', deadline: 'Quý I & Định kỳ', evidenceHint: 'Danh sách cấp thẻ BHYT; Chứng từ kinh phí CSSKBĐ', points: 5.0 },
      { axis: 'T3', code: 'YT3.01', name: 'Tuyên truyền phòng chống dịch bệnh theo mùa, vệ sinh an toàn thực phẩm, phòng chống tác hại thuốc lá/thuốc lá điện tử và sức khỏe vị thành niên', qtyReq: '≥ 04 đợt truyền thông y tế/năm', qualReq: 'Nội dung thiết thực, nâng cao ý thức tự bảo vệ sức khỏe của HS', deadline: 'Theo quý / Đợt', evidenceHint: 'Tài liệu/bài tuyên truyền; Hình ảnh hoạt động truyền thông', points: 6.0 },
      { axis: 'T3', code: 'YT3.02', name: 'Thường trực y tế phục vụ các kỳ thi tuyển sinh lớp 10, tốt nghiệp THPT, Hội khỏe Phù Đổng và các hoạt động tập thể quy mô lớn', qtyReq: '100% kỳ thi & sự kiện thể thao', qualReq: 'Chuẩn bị đầy đủ túi thuốc lưu động, xử lý kịp thời sự cố sức khỏe', deadline: 'Theo lịch thi / Sự kiện', evidenceHint: 'Lịch trực y tế kỳ thi/HKPĐ; Nhật ký xử lý y tế sự kiện', points: 4.0 },
      { axis: 'T4', code: 'YT4.01', name: 'Kiểm tra vệ sinh môi trường học đường, nguồn nước uống, khu vệ sinh 33 lớp và tham mưu phun khử khuẩn phòng dịch khi cần thiết', qtyReq: 'Kiểm tra vệ sinh định kỳ hằng tuần', qualReq: 'Bảo đảm môi trường học đường sạch sẽ, không phát sinh ổ dịch', deadline: 'Hằng tuần / Tháng', evidenceHint: 'Sổ kiểm tra vệ sinh môi trường & an toàn thực phẩm', points: 6.0 },
      { axis: 'T4', code: 'YT4.02', name: 'Tham gia sinh hoạt Tổ Văn phòng và tập huấn bồi dưỡng chuyên môn nghiệp vụ y tế học đường theo triệu tập ngành Y tế/GD&ĐT', qtyReq: '100% họp Tổ VP & tập huấn y tế', qualReq: 'Cập nhật kịp thời phác đồ phòng chống dịch bệnh mới', deadline: 'Hằng tháng / Đợt', evidenceHint: 'Biên bản họp Tổ Văn phòng; Chứng nhận tập huấn y tế', points: 4.0 },
      { axis: 'T5', code: 'YT5.01', name: 'Cập nhật dữ liệu sức khỏe học sinh, tỷ lệ BHYT lên phần mềm CSDL ngành và xây dựng góc truyền thông y tế số', qtyReq: '100% dữ liệu BHYT/sức khỏe trên CSDL', qualReq: 'Số liệu chính xác, đồng bộ với hồ sơ giấy tại phòng Y tế', deadline: 'Học kỳ / Năm', evidenceHint: 'Dữ liệu y tế trên CSDL ngành; Tin bài truyền thông sức khỏe', points: 5.0 },
      { axis: 'T5', code: 'YT5.02', name: 'Đề xuất giải pháp cải tiến quy trình theo dõi sức khỏe học sinh có bệnh nền hoặc nâng cao hiệu quả sơ cấp cứu học đường', qtyReq: '01 Giải pháp cải tiến công tác Y tế TH', qualReq: 'Thiết thực, giúp GVCN và Y tế phối hợp xử lý nhanh tình huống', deadline: 'Tháng 4/2027', evidenceHint: 'Báo cáo giải pháp cải tiến công tác Y tế trường học', points: 3.0 },
      { axis: 'T6', code: 'YT6.01', name: 'Thực hiện đầy đủ, đúng hạn chế độ báo cáo định kỳ, đột xuất về tình hình dịch bệnh, tai nạn thương tích, BHYT gửi BGH, Trạm Y tế và Sở GD&ĐT', qtyReq: '100% báo cáo y tế định kỳ & đột xuất', qualReq: 'Báo cáo trung thực, kịp thời trong 2 giờ nếu có dịch bệnh/tai nạn', deadline: 'Tháng / Quý / Đột xuất', evidenceHint: 'Các bản báo cáo y tế đã nộp; Xác nhận Trạm Y tế xã', points: 4.0 },
      { axis: 'T6', code: 'YT6.02', name: 'Chấp hành nghiêm ngày công, giờ công, nội quy công sở và hoàn thành các nhiệm vụ đột xuất Ban Giám hiệu, Tổ Văn phòng giao', qtyReq: '100% ngày giờ công & Nhiệm vụ đột xuất', qualReq: 'Tác phong chuẩn mực, tận tâm chăm sóc sức khỏe học sinh', deadline: 'Hằng tháng / Đột xuất', evidenceHint: 'Bảng chấm công Tổ Văn phòng; Phiếu xác nhận nhiệm vụ', points: 3.0 },
    ],
  },
  {
    id: 'VT14',
    code: 'VCHT14/GD-THPT',
    title: 'Vị trí 14. Nhân viên Văn thư - Thủ quỹ — Nguyễn Thị Mai (Tổ Văn phòng — Chế độ 40 giờ/tuần)',
    groupLabel: 'Nhóm 3 — Viên chức hỗ trợ thuộc Tổ Văn phòng (Chịu sự chỉ đạo trực tiếp của PHT Nguyễn Thị Nhàn & TT Lê Thị Thịnh)',
    tasks: [
      { axis: 'T1', code: 'VT1.01', name: 'Tiếp nhận, đăng ký, trình chuyển văn bản đến trong ngày; kiểm tra thể thức, đăng ký số, phát hành văn bản đi và vận hành trục liên thông iOffice', qtyReq: '100% văn bản đi/đến xử lý trong ngày', qualReq: 'Đúng thể thức Nghị định 30/2020/NĐ-CP, không để thất lạc/chậm trễ', deadline: 'Hằng ngày', evidenceHint: 'Sổ đăng ký văn bản đi/đến; Nhật ký phần mềm iOffice', points: 11.0 },
      { axis: 'T1', code: 'VT1.02', name: 'Quản lý, bảo quản và sử dụng con dấu của nhà trường, con dấu các Hội đồng thi và thiết bị chứng thư số đúng quy định pháp luật', qtyReq: '100% lượt đóng dấu đúng thẩm quyền', qualReq: 'Tuyệt đối an toàn con dấu, chỉ đóng dấu khi có chữ ký người có thẩm quyền', deadline: 'Hằng ngày', evidenceHint: 'Sổ theo dõi sử dụng con dấu; Biên bản kiểm tra văn thư', points: 8.0 },
      { axis: 'T1', code: 'VT1.03', name: 'Thực hiện nhiệm vụ Thủ quỹ: quản lý tiền mặt, thu – chi các khoản theo phiếu thu/chi hợp lệ của Kế toán và đối chiếu tồn quỹ hằng ngày', qtyReq: '100% chứng từ thu chi khớp sổ quỹ', qualReq: 'Tuyệt đối chính xác, an toàn tiền mặt, khớp số liệu kế toán 100%', deadline: 'Hằng ngày / Tháng', evidenceHint: 'Sổ quỹ tiền mặt; Biên bản kiểm kê quỹ định kỳ', points: 6.0 },
      { axis: 'T2', code: 'VT2.01', name: 'Lập Danh mục hồ sơ cơ quan năm học 2026 - 2027; hướng dẫn, đôn đốc các bộ phận nộp lưu và sắp xếp hồ sơ lưu trữ khoa học', qtyReq: '01 Danh mục hồ sơ + Kho lưu trữ chuẩn', qualReq: 'Phân loại hồ sơ theo thời hạn bảo quản, dễ tra cứu, chống ẩm mốc', deadline: 'Đầu năm & Cuối năm', evidenceHint: 'Danh mục hồ sơ cơ quan được duyệt; Sổ mục lục hồ sơ lưu trữ', points: 5.0 },
      { axis: 'T2', code: 'VT2.02', name: 'Quản lý sổ cấp phát bằng tốt nghiệp THPT, giấy chứng nhận tốt nghiệp tạm thời, cấp bản sao văn bằng chứng chỉ từ sổ gốc đúng quy định', qtyReq: '100% hồ sơ cấp phát bằng/bản sao', qualReq: 'Kiểm tra đối chiếu chặt chẽ, ghi sổ ký nhận đầy đủ, chính xác 100%', deadline: 'Theo đợt & Khi có yêu cầu', evidenceHint: 'Sổ gốc cấp phát bằng tốt nghiệp THPT; Sổ cấp bản sao', points: 5.0 },
      { axis: 'T3', code: 'VT3.01', name: 'Thực hiện công tác hành chính lễ tân, chuẩn bị văn phòng phẩm, in sao tài liệu hội nghị, cuộc họp Hội đồng và đón tiếp khách đến liên hệ công tác', qtyReq: '100% cuộc họp & hội nghị được phục vụ', qualReq: 'Lịch sự, chu đáo, bảo mật tài liệu họp Hội đồng và đề kiểm tra', deadline: 'Thường xuyên', evidenceHint: 'Lịch công tác tuần; Sổ theo dõi cấp phát văn phòng phẩm', points: 6.0 },
      { axis: 'T3', code: 'VT3.02', name: 'Phục vụ văn thư, in sao, niêm phong hồ sơ tại các kỳ thi tuyển sinh lớp 10, thi tốt nghiệp THPT và các kỳ khảo sát chất lượng', qtyReq: '100% kỳ thi thực hiện đúng quy chế', qualReq: 'Bảo mật tuyệt đối tài liệu thi, bàn giao đầy đủ biên bản', deadline: 'Theo các đợt thi', evidenceHint: 'Quyết định phân công làm thi; Biên bản giao nhận hồ sơ thi', points: 4.0 },
      { axis: 'T4', code: 'VT4.01', name: 'Tham gia đầy đủ sinh hoạt Tổ Văn phòng (≥ 1 lần/tháng) và phối hợp chặt chẽ với Kế toán, Giáo vụ, 06 Tổ CM trong luân chuyển hồ sơ', qtyReq: '100% buổi sinh hoạt Tổ Văn phòng', qualReq: 'Chấp hành nghiêm kỷ luật tổ, phối hợp nhịp nhàng, trách nhiệm', deadline: 'Hằng tháng', evidenceHint: 'Sổ biên bản họp Tổ Văn phòng; Phiếu luân chuyển hồ sơ', points: 6.0 },
      { axis: 'T4', code: 'VT4.02', name: 'Tự học, tham gia tập huấn bồi dưỡng nghiệp vụ văn thư – lưu trữ, thủ quỹ và kỹ năng sử dụng hệ thống quản lý văn bản điện tử', qtyReq: '100% tập huấn nghiệp vụ văn thư', qualReq: 'Cập nhật kịp thời quy định mới về văn thư điện tử & lưu trữ số', deadline: 'Theo lịch Sở GD&ĐT', evidenceHint: 'Chứng nhận tập huấn; Tài liệu nghiệp vụ văn thư', points: 4.0 },
      { axis: 'T5', code: 'VT5.01', name: 'Số hóa 100% văn bản đi, văn bản đến, quyết định và hồ sơ lưu trữ lên hệ thống quản lý văn bản điện tử iOffice của nhà trường', qtyReq: '100% văn bản hành chính được số hóa', qualReq: 'File scan rõ nét, đặt tên đúng chuẩn, tra cứu trực tuyến nhanh', deadline: 'Hằng ngày', evidenceHint: 'Kho lưu trữ văn bản điện tử trên hệ thống iOffice', points: 5.0 },
      { axis: 'T5', code: 'VT5.02', name: 'Đề xuất cải tiến quy trình tiếp nhận, giải quyết thủ tục hành chính một cửa cho học sinh, phụ huynh và giáo viên', qtyReq: '01 Giải pháp cải tiến công tác văn thư', qualReq: 'Rút ngắn thời gian chờ đợi cấp giấy xác nhận, bản sao văn bằng', deadline: 'Tháng 4/2027', evidenceHint: 'Báo cáo giải pháp cải tiến quy trình hành chính', points: 3.0 },
      { axis: 'T6', code: 'VT6.01', name: 'Thống kê số lượng văn bản đi/đến, tình hình giải quyết văn bản và lập báo cáo công tác văn thư – lưu trữ định kỳ gửi BGH và Sở GD&ĐT', qtyReq: 'Báo cáo công tác văn thư kỳ/năm', qualReq: 'Số liệu chính xác, nộp đúng thời hạn quy định', deadline: 'Học kỳ / Năm học', evidenceHint: 'Báo cáo công tác văn thư lưu trữ đã nộp', points: 4.0 },
      { axis: 'T6', code: 'VT6.02', name: 'Chấp hành nghiêm ngày công, giờ công, nội quy công sở và hoàn thành các nhiệm vụ đột xuất Ban Giám hiệu, Tổ Văn phòng giao', qtyReq: '100% ngày giờ công & Nhiệm vụ đột xuất', qualReq: 'Tác phong chuẩn mực, giữ gìn bí mật công tác cơ quan', deadline: 'Hằng tháng / Đột xuất', evidenceHint: 'Bảng chấm công Tổ Văn phòng; Phiếu xác nhận nhiệm vụ', points: 3.0 },
    ],
  },
  {
    id: 'VT15',
    code: 'HĐLĐ NĐ 235 (Bảo vệ)',
    title: 'Vị trí 15. Nhân viên Bảo vệ — Trần Văn Năm, Lê Anh Vũ (Tổ Văn phòng — Tổng hợp riêng theo NĐ 235)',
    groupLabel: 'Người lao động hợp đồng (Đánh giá theo 6 trục 70đ + 30đ tiêu chí chung; tổng hợp riêng không tính vào trần HTXS viên chức)',
    tasks: [
      { axis: 'T1', code: 'BV1.01', name: 'Trực bảo vệ cổng trường và khuôn viên 24/24 giờ theo ca trực được phân công; kiểm soát chặt chẽ khách ra vào trường, không để người lạ tự ý vào khu lớp học', qtyReq: '100% ca trực 24/24h đúng vị trí', qualReq: 'Không bỏ vị trí trực, kiểm soát khách ra vào lịch sự, đúng nội quy', deadline: 'Hằng ngày 24/24h', evidenceHint: 'Sổ trực bảo vệ; Sổ đăng ký khách ra vào cơ quan', points: 11.0 },
      { axis: 'T1', code: 'BV1.02', name: 'Tuần tra bảo vệ an toàn tài sản công, phòng học, phòng chức năng, nhà xe giáo viên và học sinh cả ban ngày lẫn ban đêm', qtyReq: '100% ca tuần tra ngày và đêm', qualReq: 'Không để xảy ra mất cắp tài sản của trường, giáo viên và học sinh', deadline: 'Hằng ngày / Đêm', evidenceHint: 'Nhật ký tuần tra bảo vệ; Biên bản bàn giao ca trực', points: 8.0 },
      { axis: 'T1', code: 'BV1.03', name: 'Đóng, mở cổng trường, cửa các khu nhà học đúng giờ quy định; đánh trống/bấm chuông báo giờ ra vào lớp chính xác theo thời khóa biểu', qtyReq: '100% giờ trống/chuông & đóng mở cổng', qualReq: 'Đúng giờ từng tiết học Buổi 1, Buổi 2, không sai lệch', deadline: 'Hằng ngày', evidenceHint: 'Thời khóa biểu & Bảng giờ hành chính nhà trường', points: 6.0 },
      { axis: 'T2', code: 'BV2.01', name: 'Ghi chép đầy đủ sổ giao nhận ca trực, sổ theo dõi tình hình an ninh trật tự, khách đến làm việc và bàn giao rõ ràng giữa các ca trực', qtyReq: '100% ca trực ghi chép & ký bàn giao', qualReq: 'Ghi chép trung thực, đầy đủ diễn biến trong ca trực', deadline: 'Hằng ngày', evidenceHint: 'Sổ giao ca trực bảo vệ (có chữ ký bàn giao từng ca)', points: 5.0 },
      { axis: 'T2', code: 'BV2.02', name: 'Kiểm tra hệ thống khóa cửa, tắt điện, tắt quạt, khóa vòi nước tại các dãy phòng học và khu hiệu bộ sau mỗi buổi học/làm việc', qtyReq: '100% phòng học kiểm tra sau giờ học', qualReq: 'Tiết kiệm điện nước, chống chập cháy điện và hư hỏng tài sản', deadline: 'Hằng ngày', evidenceHint: 'Nhật ký kiểm tra điện, nước, khóa cửa cuối ngày', points: 5.0 },
      { axis: 'T3', code: 'BV3.01', name: 'Phối hợp Đội thanh niên xung kích, Đoàn trường phân luồng giao thông khu vực cổng trường giờ cao điểm đầu buổi và tan học (Cổng trường ATGT)', qtyReq: '100% buổi sáng/chiều giờ cao điểm', qualReq: 'Không để ùn tắc cổng trường, nhắc nhở học sinh chấp hành ATGT', deadline: 'Hằng ngày', evidenceHint: 'Nhật ký trực Cổng trường ATGT; Xác nhận Đoàn trường', points: 6.0 },
      { axis: 'T3', code: 'BV3.02', name: 'Phối hợp giữ gìn an ninh trật tự trong các kỳ thi tuyển sinh lớp 10, tốt nghiệp THPT, lễ khai giảng, bế giảng và các hội nghị lớn của trường', qtyReq: '100% kỳ thi & sự kiện lớn của trường', qualReq: 'Bảo đảm vòng ngoài an toàn tuyệt đối, đúng quy chế hội đồng thi', deadline: 'Theo lịch thi / Sự kiện', evidenceHint: 'Quyết định phân công bảo vệ kỳ thi; Xác nhận Hội đồng', points: 4.0 },
      { axis: 'T4', code: 'BV4.01', name: 'Tham gia đầy đủ sinh hoạt Tổ Văn phòng (≥ 1 lần/tháng), giữ gìn đoàn kết nội bộ và phối hợp nhịp nhàng với nhân viên phục vụ, tạp vụ', qtyReq: '100% buổi sinh hoạt Tổ Văn phòng', qualReq: 'Chấp hành nghiêm kỷ luật tổ, tinh thần hỗ trợ đồng nghiệp tốt', deadline: 'Hằng tháng', evidenceHint: 'Sổ biên bản họp Tổ Văn phòng; Bảng chấm công', points: 6.0 },
      { axis: 'T4', code: 'BV4.02', name: 'Kiểm tra, bảo quản phương tiện phòng cháy chữa cháy (bình chữa cháy, họng nước, tiêu lệnh PCCC) và tham gia tập huấn nghiệp vụ bảo vệ, PCCC', qtyReq: 'Kiểm tra thiết bị PCCC định kỳ tháng', qualReq: 'Thiết bị PCCC luôn sẵn sàng hoạt động, nắm vững thao tác chữa cháy', deadline: 'Hằng tháng / Đợt', evidenceHint: 'Sổ kiểm tra phương tiện PCCC; Chứng nhận tập huấn PCCC', points: 4.0 },
      { axis: 'T5', code: 'BV5.01', name: 'Theo dõi, vận hành hệ thống camera an ninh, hệ thống chiếu sáng ban đêm và chuông báo giờ tự động của nhà trường', qtyReq: '100% ca trực giám sát camera an ninh', qualReq: 'Phát hiện sớm bất thường qua camera, báo ngay khi camera mất tín hiệu', deadline: 'Hằng ngày', evidenceHint: 'Nhật ký theo dõi hệ thống camera an ninh & chiếu sáng', points: 5.0 },
      { axis: 'T5', code: 'BV5.02', name: 'Đề xuất cải tiến phương án sắp xếp khu vực để xe, phân luồng cổng trường hoặc gia cố các điểm xung yếu bảo vệ tài sản nhà trường', qtyReq: '01 Đề xuất cải tiến công tác bảo vệ', qualReq: 'Thiết thực, nâng cao hiệu quả bảo đảm an ninh trật tự trường học', deadline: 'Tháng 4/2027', evidenceHint: 'Phiếu đề xuất gửi Tổ trưởng Văn phòng / Ban CSVC', points: 3.0 },
      { axis: 'T6', code: 'BV6.01', name: 'Báo cáo ngay lập tức cho Ban Giám hiệu, Tổ trưởng Văn phòng và Công an xã Nam Trực khi phát hiện sự cố an ninh trật tự, cháy nổ hoặc kẻ gian đột nhập', qtyReq: '100% vụ việc được báo cáo & xử lý kịp thời', qualReq: 'Phản ứng nhanh, dũng cảm, bảo vệ an toàn tính mạng và tài sản', deadline: 'Ngay khi phát sinh', evidenceHint: 'Sổ trực an ninh trật tự; Biên bản xử lý sự cố (nếu có)', points: 4.0 },
      { axis: 'T6', code: 'BV6.02', name: 'Chấp hành nghiêm kỷ luật lao động, trang phục bảo vệ chỉnh tề, thái độ giao tiếp văn minh và hoàn thành nhiệm vụ đột xuất được giao', qtyReq: '100% ngày công & Nhiệm vụ đột xuất', qualReq: 'Trang phục đúng quy định, thái độ lịch sự, tận tụy với công việc', deadline: 'Hằng tháng / Đột xuất', evidenceHint: 'Bảng chấm công Tổ Văn phòng; Phiếu xác nhận nhiệm vụ', points: 3.0 },
    ],
  },
  {
    id: 'VT16',
    code: 'HĐLĐ NĐ 235 (Phục vụ)',
    title: 'Vị trí 16. Nhân viên Phục vụ, tạp vụ — Đặng Tất Thắng (Tổ Văn phòng — Tổng hợp riêng theo NĐ 235)',
    groupLabel: 'Người lao động hợp đồng (Đánh giá theo 6 trục 70đ + 30đ tiêu chí chung; tổng hợp riêng không tính vào trần HTXS viên chức)',
    tasks: [
      { axis: 'T1', code: 'PV1.01', name: 'Vệ sinh, quét dọn, lau chùi hằng ngày khu nhà hiệu bộ, phòng họp Hội đồng, phòng Ban Giám hiệu, hành lang, cầu thang và sân trường', qtyReq: '100% khu vực phân công sạch sẽ hằng ngày', qualReq: 'Bảo đảm không gian làm việc luôn sạch sẽ, gọn gàng, thoáng mát', deadline: 'Hằng ngày', evidenceHint: 'Nhật ký kiểm tra vệ sinh môi trường Tổ Văn phòng', points: 11.0 },
      { axis: 'T1', code: 'PV1.02', name: 'Vệ sinh, cọ rửa, khử mùi hằng ngày các khu nhà vệ sinh giáo viên và khu nhà vệ sinh học sinh bảo đảm sạch sẽ, đủ nước và xà phòng rửa tay', qtyReq: '100% khu vệ sinh cọ rửa 2 lần/ngày', qualReq: 'Sạch sẽ, không mùi hôi, không tắc nghẽn, bảo đảm vệ sinh học đường', deadline: 'Hằng ngày', evidenceHint: 'Bảng kiểm tra vệ sinh khu vệ sinh hằng ngày', points: 8.0 },
      { axis: 'T1', code: 'PV1.03', name: 'Chuẩn bị nước uống, ấm chén, khăn trải bàn phục vụ Ban Giám hiệu, phòng họp Hội đồng và các buổi tiếp khách, hội họp hằng ngày', qtyReq: '100% buổi làm việc & cuộc họp được phục vụ', qualReq: 'Chu đáo, sạch sẽ, kịp thời trước giờ làm việc và giờ họp', deadline: 'Hằng ngày', evidenceHint: 'Xác nhận của Tổ trưởng Văn phòng và Ban Giám hiệu', points: 6.0 },
      { axis: 'T2', code: 'PV2.01', name: 'Thực hiện đúng lịch phân công công việc hằng ngày, lịch tổng vệ sinh định kỳ cuối tuần và theo dõi sử dụng tiết kiệm vật tư vệ sinh', qtyReq: '100% lịch vệ sinh ngày & tổng vệ sinh tuần', qualReq: 'Không bỏ sót khu vực phân công, sử dụng hóa chất tẩy rửa tiết kiệm', deadline: 'Hằng ngày / Tuần', evidenceHint: 'Bảng phân công công việc Tổ Văn phòng; Sổ nhận vật tư', points: 5.0 },
      { axis: 'T2', code: 'PV2.02', name: 'Thu gom, phân loại rác thải sinh hoạt trong khuôn viên trường và tập kết đúng nơi quy định để xe môi trường vận chuyển hằng ngày', qtyReq: '100% rác thải thu gom trong ngày', qualReq: 'Không để rác tồn đọng qua đêm gây ô nhiễm mỹ quan trường học', deadline: 'Hằng ngày', evidenceHint: 'Nhật ký kiểm tra vệ sinh khuôn viên trường', points: 5.0 },
      { axis: 'T3', code: 'PV3.01', name: 'Phục vụ hậu cần, sắp xếp bàn ghế, phông rèm, nước uống cho các kỳ thi tuyển sinh lớp 10, tốt nghiệp THPT, lễ khai giảng, bế giảng và hội nghị', qtyReq: '100% kỳ thi & hội nghị được phục vụ', qualReq: 'Hoàn thành trước giờ khai mạc/thi tối thiểu 01 buổi, gọn gàng, trang trọng', deadline: 'Theo lịch thi / Sự kiện', evidenceHint: 'Phân công phục vụ hội đồng thi/hội nghị; Xác nhận Tổ VP', points: 6.0 },
      { axis: 'T3', code: 'PV3.02', name: 'Chăm sóc bồn hoa, cây cảnh khu vực hiệu bộ và phối hợp Đoàn trường giữ gìn cảnh quan trường học Xanh - Sạch - Đẹp', qtyReq: 'Bồn hoa, cây cảnh xanh tốt, sạch cỏ', qualReq: 'Tưới nước, cắt tỉa định kỳ, tạo cảnh quan sư phạm khang trang', deadline: 'Hằng tuần', evidenceHint: 'Hiện trạng khuôn viên, bồn hoa khu hiệu bộ', points: 4.0 },
      { axis: 'T4', code: 'PV4.01', name: 'Tham gia đầy đủ sinh hoạt Tổ Văn phòng (≥ 1 lần/tháng), giữ gìn đoàn kết nội bộ và phối hợp hỗ trợ nhân viên bảo vệ, văn thư', qtyReq: '100% buổi sinh hoạt Tổ Văn phòng', qualReq: 'Chấp hành nghiêm kỷ luật tổ, tinh thần hợp tác vui vẻ, trách nhiệm', deadline: 'Hằng tháng', evidenceHint: 'Sổ biên bản họp Tổ Văn phòng; Bảng chấm công', points: 6.0 },
      { axis: 'T4', code: 'PV4.02', name: 'Bảo quản tốt dụng cụ lao động, máy móc vệ sinh và thực hiện đúng quy tắc an toàn lao động khi sử dụng hóa chất tẩy rửa, làm việc trên cao', qtyReq: '100% dụng cụ bảo quản tốt, an toàn LĐ', qualReq: 'Không để xảy ra tai nạn lao động, không làm hư hỏng dụng cụ', deadline: 'Thường xuyên', evidenceHint: 'Danh mục dụng cụ vệ sinh được giao quản lý', points: 4.0 },
      { axis: 'T5', code: 'PV5.01', name: 'Phối hợp kiểm tra phát hiện sớm bóng đèn cháy, vòi nước rò rỉ, khóa cửa hỏng hoặc bàn ghế hư hại trong quá trình vệ sinh để báo sửa chữa', qtyReq: '100% hư hỏng phát hiện báo ngay trong ngày', qualReq: 'Giúp bộ phận CSVC khắc phục kịp thời, tiết kiệm điện nước', deadline: 'Hằng ngày', evidenceHint: 'Sổ báo hỏng cơ sở vật chất của Tổ Văn phòng', points: 5.0 },
      { axis: 'T5', code: 'PV5.02', name: 'Đề xuất cải tiến quy trình thu gom rác, phân bổ dụng cụ vệ sinh hoặc giải pháp giữ gìn nhà vệ sinh học sinh luôn sạch đẹp', qtyReq: '01 Đề xuất cải tiến công tác phục vụ', qualReq: 'Thiết thực, nâng cao chất lượng vệ sinh môi trường học đường', deadline: 'Tháng 4/2027', evidenceHint: 'Ý kiến đề xuất ghi trong biên bản họp Tổ Văn phòng', points: 3.0 },
      { axis: 'T6', code: 'PV6.01', name: 'Phối hợp tổng vệ sinh, khử khuẩn toàn trường trước khai giảng, sau mưa bão hoặc khi có yêu cầu phòng chống dịch bệnh', qtyReq: '100% đợt tổng vệ sinh đột xuất', qualReq: 'Khẩn trương, trách nhiệm cao, bảo đảm trường lớp sạch sẽ an toàn', deadline: 'Theo đợt / Đột xuất', evidenceHint: 'Xác nhận của Tổ trưởng Văn phòng và Ban Giám hiệu', points: 4.0 },
      { axis: 'T6', code: 'PV6.02', name: 'Chấp hành nghiêm ngày công, giờ công, nội quy công sở, thái độ giao tiếp lịch sự và hoàn thành các nhiệm vụ đột xuất được giao', qtyReq: '100% ngày giờ công & Nhiệm vụ đột xuất', qualReq: 'Tác phong nhanh nhẹn, tận tụy, trung thực trong công việc', deadline: 'Hằng tháng / Đột xuất', evidenceHint: 'Bảng chấm công Tổ Văn phòng; Phiếu xác nhận nhiệm vụ', points: 3.0 },
    ],
  },
];

// ============================================================================
// 3. DANH SÁCH 84 CBGVNV + 01 ADMIN (CHUẨN PHỤ LỤC VII & QĐ 158/QĐ-THPT NT)
// Sắp xếp từng tổ: Tổ trưởng -> Tổ phó -> Thứ tự ABC của Tên tiếng Việt
// Vũ Thị Minh Nguyệt (Thư viện) & Bùi Thu Hà (Thiết bị TN) thuộc Tổ Văn phòng
// Duy nhất Hoàng Quốc Việt kiêm nhiệm CNTT & Chuyển đổi số toàn Trường
// ============================================================================
const INITIAL_STAFF_LIST = [
  // BAN GIÁM HIỆU (Sinh hoạt chuyên môn tại các tổ theo phân công, trực thuộc Hiệu trưởng đánh giá)
  { id: 101, name: 'Đào Văn Duẩn', dept: 'VAT_LY_CN', role: 'Hiệu trưởng', code: 'VCQL 01/GD-THPT', group: 0, catalogId: 'VT01', isPrincipal: true, isParty: true, homeroom: '', teachingLoad: 'Giảng dạy HĐTN-HN 01 lớp Khối 11 (3 tiết/tuần) + Quản trị quy đổi 15t = 18t', specialTask: 'Lãnh đạo, quản lý toàn diện Trường THPT Nam Trực (33 lớp / 1.448 HS); trực tiếp đánh giá 02 PHT & 07 Tổ trưởng' },
  { id: 102, name: 'Nguyễn Văn Nam', dept: 'HOA_SINH', role: 'Phó Hiệu trưởng (Chuyên môn)', code: 'VCQL 02/GD-THPT', group: 1, catalogId: 'VT02_CM', isVicePrincipal: true, isParty: true, homeroom: '', teachingLoad: 'Giảng dạy Hóa học 12A2 (3 tiết/tuần) + Quản lý quy đổi 13t = 16t', specialTask: 'Phụ trách Chuyên môn, Khảo thí, HSG, Ôn thi TN 500 HS K12, GDĐP, Hòa nhập 11A9, TDTT & GDQPAN; phụ trách Tổ Toán-Tin, Hóa-Sinh, Sử-Địa-TD' },
  { id: 103, name: 'Nguyễn Thị Nhàn', dept: 'NGU_VAN', role: 'Phó Hiệu trưởng (CSVC, HS, HĐGD & VT)', code: 'VCQL 02/GD-THPT', group: 1, catalogId: 'VT02_CS', isVicePrincipal: true, isParty: true, homeroom: '', teachingLoad: 'Giảng dạy HĐTN-HN 01 lớp K11 (3t) + Tư vấn tâm lý (2t) + Quản lý 13t = 18t', specialTask: 'Phụ trách CSVC, Thư viện, Đạo đức HS, HĐTN-HN, Đoàn thể, TVTL & Văn thư-Lưu trữ; phụ trách Tổ Ngữ văn, Tiếng Anh, Văn phòng' },

  // 1. TỔ TOÁN - TIN (13 người: 01 TTCM + 02 TPCM + 10 GV xếp ABC tên)
  { id: 3, name: 'Đỗ Hải Thu', dept: 'TOAN_TIN', role: 'Tổ trưởng CM (Toán)', code: 'VCQL 03/GD-THPT', group: 1, catalogId: 'VT03', isHead: true, isParty: true, homeroom: '', teachingLoad: 'Toán 10A6, 10A10, 11A5, 11A8 (12t) + TTCM (3t) = 15t', specialTask: 'Tổ trưởng Tổ Toán - Tin (15t/tuần theo TT 99), giảng dạy Toán 10A6, 10A10, 11A5, 11A8' },
  { id: 8, name: 'Bùi Thị Thủy', dept: 'TOAN_TIN', role: 'Phó Tổ trưởng CM (Toán – GVCN 10A1)', code: 'VCQL 04/GD-THPT', group: 1, catalogId: 'VT05', isViceHead: true, isParty: true, homeroom: '10A1', teachingLoad: 'Toán 10A1, 10A4, 11A2 (12t) + GVCN 10A1 (4t) + TPCM (1t) = 17t', specialTask: 'Phó TTCM Toán - Tin (1t), GVCN lớp 10A1 (4t), giảng dạy Toán 10A1, 10A4, 11A2' },
  { id: 10, name: 'Hoàng Quốc Việt', dept: 'TOAN_TIN', role: 'Phó Tổ trưởng CM (Tin học & CNTT)', code: 'VCQL 04/GD-THPT', group: 1, catalogId: 'VT05', isViceHead: true, isParty: true, homeroom: '', teachingLoad: 'Tin 10A1, 11A1, 12A1, 12A2 (8t) + Bồi dưỡng HSG (2t) + TPCM & CNTT = 15t', specialTask: 'Phó TTCM Toán - Tin, Bồi dưỡng HSG Tin học cấp Tỉnh (2t), kiêm nhiệm duy nhất CNTT & Chuyển đổi số toàn Trường' },
  { id: 12, name: 'Đặng Quang Bốn', dept: 'TOAN_TIN', role: 'GV Tin học kiêm Giáo vụ', code: 'CMNV 01/GD-THPT (Giáo vụ)', group: 2, catalogId: 'VT_GVU', isParty: true, homeroom: '', teachingLoad: 'Tin 10A3, 10A4, 11A3, 12A3, 12A5 (10t) + Giáo vụ (4t) = 14t', specialTask: 'Kiêm nhiệm Giáo vụ toàn Trường (4t: tuyển sinh, chuyển trường, hồ sơ thi, dữ liệu vnEdu) & dạy Tin học (10t)' },
  { id: 1, name: 'Vũ Đức Đoàn', dept: 'TOAN_TIN', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Toán 10A8, 10A9, 11A4, 11A7 (16t)', specialTask: 'Giảng dạy Toán 10A8, 10A9, 11A4, 11A7 và phụ đạo học sinh chưa đạt' },
  { id: 4, name: 'Đoàn Thị Hậu', dept: 'TOAN_TIN', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Toán 11A3, 11A9, 12A4, 12A5 (16t)', specialTask: 'Giảng dạy Toán 11A3, 11A9, 12A4, 12A5 và ôn thi tốt nghiệp THPT K12' },
  { id: 5, name: 'Tô Thị Huệ', dept: 'TOAN_TIN', role: 'Giáo viên Toán (GVCN 12A2)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A2', teachingLoad: 'Toán 10A2, 12A2, 12A8 (12t) + GVCN 12A2 (4t) = 16t', specialTask: 'GVCN lớp 12A2 (4t), giảng dạy Toán 10A2, 12A2, 12A8 và ôn thi TN K12' },
  { id: 6, name: 'Trần Thị Minh Ngọc', dept: 'TOAN_TIN', role: 'Giáo viên Toán (Bồi dưỡng HSG)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Toán 11A10, 12A1, 12A3 (12t) + Bồi dưỡng HSG (2t) = 14t', specialTask: 'Bồi dưỡng Đội tuyển HSG Toán cấp Tỉnh (2t), giảng dạy Toán 11A10, 12A1, 12A3' },
  { id: 11, name: 'Nguyễn Thị Ngọc', dept: 'TOAN_TIN', role: 'Giáo viên Tin học (CLB & HSCM)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '', teachingLoad: 'Tin 10A5, 10A11, 11A11, 12A10 (8t) + CLB (1t) + HSCM (0.5t) + HĐTN 1 lớp (3t) + Con nhỏ (3t) = 15.5t', specialTask: 'Giảng dạy Tin học (8t), phụ trách CLB Tin học (1t), Hồ sơ chuyên môn (0.5t), dạy HĐTN 1 lớp (3t)' },
  { id: 7, name: 'Cao Thị Thắm', dept: 'TOAN_TIN', role: 'Giáo viên Toán (Hồ sơ CM)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT_GVU', isParty: false, homeroom: '', teachingLoad: 'Toán 11A1, 11A6, 12A6, 12A11 (15t) + Rà soát Hồ sơ CM (0.5t) = 15.5t', specialTask: 'Rà soát Hồ sơ chuyên môn tổ (0.5t), giảng dạy Toán 11A1, 11A6, 12A6, 12A11' },
  { id: 13, name: 'Nguyễn Thị Thanh', dept: 'TOAN_TIN', role: 'Giáo viên Tin học', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Tin 10A2, 10A6, 11A4, 12A7, 12A11 (10t) + HĐTN 2 lớp (6t) + GDĐP 6 lớp (1t) = 17t', specialTask: 'Giảng dạy Tin học (10t), HĐTN-HN 2 lớp (6t) và GDĐP 6 lớp (1t)' },
  { id: 2, name: 'Trần Thanh Tùng', dept: 'TOAN_TIN', role: 'Giáo viên Toán', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Toán 10A3, 10A5, 10A7, 12A9 (16t)', specialTask: 'Giảng dạy Toán 10A3, 10A5, 10A7, 12A9 và ôn thi tốt nghiệp THPT K12' },
  { id: 9, name: 'Đàm Thuý Vinh', dept: 'TOAN_TIN', role: 'Giáo viên Tin học (GVCN 10A10 & STEM)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A10', teachingLoad: 'Tin 10A10, 11A2, 12A4, 12A6 (8t) + GVCN 10A10 (4t) + HĐTN 01 lớp (3t) + GDĐP 02 lớp (1t) = 16t', specialTask: 'GVCN lớp 10A10 (4t); Hướng dẫn Dự án STEM cấp Tỉnh QĐ 238; dạy HĐTN 01 lớp (3t) & GDĐP 02 lớp (1t)' },

  // 2. TỔ NGỮ VĂN (12 người: 01 TTCM + 11 GV xếp ABC tên; Cô Vũ Thị Minh Nguyệt đã chuyển sang Tổ Văn phòng)
  { id: 14, name: 'Trần Thị Thìn', dept: 'NGU_VAN', role: 'Tổ trưởng CM (Ngữ văn – GVCN 12A6)', code: 'VCQL 03/GD-THPT', group: 1, catalogId: 'VT03', isHead: true, isParty: true, homeroom: '12A6', teachingLoad: 'Ngữ văn 11A5, 12A2, 12A6 (9t) + TTCM (3t) + GVCN 12A6 (4t) + KHKT (2t) + GDĐP (0.2t) = 18.2t', specialTask: 'Tổ trưởng Tổ Ngữ văn, GVCN 12A6 (4t), Hướng dẫn KHKT cấp Tỉnh (2t), GDĐP (0.2t)' },
  { id: 24, name: 'Mai Thu Đông', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '', teachingLoad: 'Ngữ văn 10A3, 10A5, 11A9 (9t) + HĐTN 10A4, 10A5 (6t) = 15t', specialTask: 'Giảng dạy Ngữ văn 10A3, 10A5, 11A9 (9t) và HĐTN-HN lớp 10A4, 10A5 (6t)' },
  { id: 22, name: 'Vũ Thị Hiền', dept: 'NGU_VAN', role: 'GV Ngữ văn (GVCN 10A11 & Tư vấn tâm lý)', code: 'CMNV 01/GD-THPT (Tư vấn HS)', group: 2, catalogId: 'VT_TVHS', isParty: true, homeroom: '10A11', teachingLoad: 'Ngữ văn 10A11, 12A3, 12A9 (10t) + GVCN 10A11 (4t) + Tư vấn tâm lý (2t) + GDĐP 02 lớp (0.5t) = 16.5t', specialTask: 'GVCN lớp 10A11 (4t), kiêm nhiệm Tư vấn tâm lý học sinh (2t) và GDĐP 02 lớp (0.5t)' },
  { id: 20, name: 'Nguyễn Thị Hoa', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn (GVCN 11A10)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A10', teachingLoad: 'Ngữ văn 11A2, 11A10, 12A4 (9t) + GVCN 11A10 (4t) + HĐTN 10A2 (3t) + Hồ sơ CM (0.5t) = 16.5t', specialTask: 'GVCN lớp 11A10 (4t), dạy HĐTN 10A2 (3t) và Hồ sơ chuyên môn (0.5t)' },
  { id: 17, name: 'Vũ Thị Hoài', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn (GVCN 10A9)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A9', teachingLoad: 'Ngữ văn 10A9, 12A8, 12A10 (10t) + GVCN 10A9 (4t) + GDĐP 06 lớp (1.5t) = 15.5t', specialTask: 'GVCN lớp 10A9 (4t), giảng dạy Ngữ văn (10t) và GDĐP 06 lớp (1.5t)' },
  { id: 21, name: 'Lê Kiêm Huyền', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn (GVCN 11A11)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A11', teachingLoad: 'Ngữ văn 11A4, 11A6, 11A11 (10t) + GVCN 11A11 (4t) + HSTS (1t) + GDĐP 03 lớp (0.8t) = 15.8t', specialTask: 'GVCN lớp 11A11 (4t), Hồ sơ tuyển sinh (1t) và GDĐP 03 lớp (0.8t)' },
  { id: 19, name: 'Trần Thị Khánh Linh', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn (GVCN 11A3)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '11A3', teachingLoad: 'Ngữ văn 10A2, 10A10, 11A3 (9t) + GVCN 11A3 (4t) + GDĐP 06 lớp (1.5t) = 14.5t', specialTask: 'GVCN lớp 11A3 (4t), giảng dạy Ngữ văn (9t) và GDĐP 06 lớp (1.5t)' },
  { id: 16, name: 'Trần Thị Xuân Nhiệm', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn (GVCN 12A7 & CLB)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A7', teachingLoad: 'Ngữ văn 10A1, 10A8, 12A7 (9t) + GVCN 12A7 (4t) + CLB (1t) + GDĐP 07 lớp (1.8t) = 15.8t', specialTask: 'GVCN lớp 12A7 (4t), phụ trách CLB Văn học/Truyền thông (1t) và GDĐP 07 lớp (1.8t)' },
  { id: 23, name: 'Lương Thị Phương', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Ngữ văn 11A1, 11A7, 11A8 (9t) + HĐTN 10A1, 10A3 (6t) + HSTS (1t) + Hồ sơ CM (0.5t) = 16.5t', specialTask: 'Giảng dạy Ngữ văn (9t), HĐTN 10A1, 10A3 (6t), Hồ sơ tuyển sinh (1t) & Hồ sơ CM (0.5t)' },
  { id: 15, name: 'Lê Thị Ánh Tuyết', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn (GVCN 10A7)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A7', teachingLoad: 'Ngữ văn 10A4, 10A7, 12A5 (9t) + GVCN 10A7 (4t) + GDĐP 08 lớp (2t) = 15t', specialTask: 'GVCN lớp 10A7 (4t), giảng dạy Ngữ văn (9t) và GDĐP 08 lớp (2t)' },
  { id: 18, name: 'Nguyễn Thị Vân', dept: 'NGU_VAN', role: 'Giáo viên Ngữ văn (GVCN 12A11 & HSG)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A11', teachingLoad: 'Ngữ văn 10A6, 12A1, 12A11 (10t) + GVCN 12A11 (4t) + Bồi dưỡng HSG (2t) = 16t', specialTask: 'GVCN lớp 12A11 (4t), Bồi dưỡng Đội tuyển HSG Ngữ văn cấp Tỉnh (2t)' },

  // 3. TỔ TIẾNG ANH (08 người: 01 TTCM + 07 GV xếp ABC tên)
  { id: 26, name: 'Trần Thị Hạnh', dept: 'TIENG_ANH', role: 'Tổ trưởng CM (Tiếng Anh)', code: 'VCQL 03/GD-THPT', group: 1, catalogId: 'VT03', isHead: true, isParty: true, homeroom: '', teachingLoad: 'Tiếng Anh 10A1, 10A6, 11A2, 12A1 (12t) + TTCM (3t) = 15t', specialTask: 'Tổ trưởng Tổ Tiếng Anh (15t/tuần theo TT 99), giảng dạy Tiếng Anh 10A1, 10A6, 11A2, 12A1' },
  { id: 32, name: 'Trần Thị Lan Anh', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh (CLB Tiếng Anh)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '', teachingLoad: 'Tiếng Anh 10A4, 10A11, 11A5, 11A10, 12A11 (15t) + CLB Tiếng Anh (1t) = 16t', specialTask: 'Phụ trách CLB Tiếng Anh (1t), giảng dạy Tiếng Anh 5 lớp' },
  { id: 28, name: 'Đoàn Thị Hằng', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh (Bồi dưỡng HSG)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Tiếng Anh 10A2, 11A3, 12A4, 12A10 (12t) + Bồi dưỡng HSG (2t) = 14t', specialTask: 'Bồi dưỡng Đội tuyển HSG Tiếng Anh cấp Tỉnh (2t), giảng dạy 4 lớp' },
  { id: 31, name: 'Trần Thị Hải Ly', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh (HSCM & Tuyển sinh)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT_GVU', isParty: true, homeroom: '', teachingLoad: 'Tiếng Anh 10A3, 10A9, 11A8, 12A5, 12A6 (15t) + HSCM & TS (1t) = 16t', specialTask: 'Phụ trách Hồ sơ chuyên môn & Tuyển sinh tổ (1t), giảng dạy Tiếng Anh 5 lớp' },
  { id: 29, name: 'Trần Thị Nhung', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh (GVCN 11A6)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A6', teachingLoad: 'Tiếng Anh 11A1, 11A6, 12A7, 12A9 (12t) + GVCN 11A6 (4t) = 16t', specialTask: 'GVCN lớp 11A6 (4t), giảng dạy Tiếng Anh 11A1, 11A6, 12A7, 12A9' },
  { id: 27, name: 'Nguyễn Thị Mai Thu', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh (Bồi dưỡng IELTS)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Tiếng Anh 10A8, 11A4, 11A9, 12A3 (12t) + Bồi dưỡng IELTS (2t) = 14t', specialTask: 'Bồi dưỡng Đội tuyển IELTS cấp Tỉnh (2t), giảng dạy Tiếng Anh 4 lớp' },
  { id: 30, name: 'Vũ Thị Thúy', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh (GVCN 12A8)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A8', teachingLoad: 'Tiếng Anh 10A5, 10A7, 12A2, 12A8 (12t) + GVCN 12A8 (4t) = 16t', specialTask: 'GVCN lớp 12A8 (4t), giảng dạy Tiếng Anh 10A5, 10A7, 12A2, 12A8' },
  { id: 33, name: 'Đặng Thị Vân', dept: 'TIENG_ANH', role: 'Giáo viên Tiếng Anh', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '', teachingLoad: 'Tiếng Anh 10A10, 11A7, 11A11 (9t) + HĐTN 2 lớp (6t) + Con nhỏ (3t) = 18t', specialTask: 'Giảng dạy Tiếng Anh 10A10, 11A7, 11A11 (9t) và HĐTN-HN 2 lớp (6t)' },

  // 4. TỔ VẬT LÝ - CÔNG NGHỆ (13 người: 01 TTCM + 12 GV xếp ABC tên; Cô Bùi Thu Hà đã chuyển sang Tổ Văn phòng)
  { id: 34, name: 'Đoàn Văn Doanh', dept: 'VAT_LY_CN', role: 'Tổ trưởng CM (Vật lý – GVCN 10A6)', code: 'VCQL 03/GD-THPT', group: 1, catalogId: 'VT03', isHead: true, isParty: true, homeroom: '10A6', teachingLoad: 'Vật lý 10A6, 11A6, 12A8 (9t) + TTCM (3t) + GVCN 10A6 (4t) = 16t', specialTask: 'Tổ trưởng Tổ Vật lý - Công nghệ, GVCN lớp 10A6 (4t), giảng dạy Vật lý 10A6, 11A6, 12A8' },
  { id: 38, name: 'Nguyễn Thị Bích', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý (GVCN 11A4 & CLB)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A4', teachingLoad: 'Vật lý 10A4, 10A9, 11A4 (9t) + GVCN 11A4 (4t) + Hồ sơ CM, TS (1.5t) + CLB (1t) = 15.5t', specialTask: 'GVCN lớp 11A4 (4t), Hồ sơ CM & Tuyển sinh (1.5t), phụ trách CLB Khoa học (1t)' },
  { id: 44, name: 'Nguyễn Thị Dung', dept: 'VAT_LY_CN', role: 'Giáo viên Công nghệ', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '', teachingLoad: 'Công nghệ 10A7–10A11, 11A7–11A11 (15t) + HĐTN 01 lớp (3t) = 18t', specialTask: 'Giảng dạy Công nghệ nông nghiệp/công nghiệp K10–11 và HĐTN 01 lớp (3t)' },
  { id: 37, name: 'Vũ Hữu Ích', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý (GVCN 12A5 & HSCM)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT_GVU', isParty: true, homeroom: '12A5', teachingLoad: 'Vật lý 11A2, 12A5, 12A7 (8t) + GVCN 12A5 (4t) + Hồ sơ CM & TS (1.5t) + HĐTN 01 lớp (3t) = 16.5t', specialTask: 'GVCN lớp 12A5 (4t), Hồ sơ chuyên môn & Tuyển sinh (1.5t), dạy HĐTN 01 lớp (3t)' },
  { id: 45, name: 'Trần Thị Nga', dept: 'VAT_LY_CN', role: 'Giáo viên Công nghệ (STEM)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Công nghệ 10A1–10A6, 11A1–11A6, 12A1–12A4 (16t)', specialTask: 'Giảng dạy Công nghệ các khối 10, 11, 12 và hướng dẫn dự án STEM cấp Tỉnh QĐ 238' },
  { id: 41, name: 'Trần Thị Ngân', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý (GVCN 11A9)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A9', teachingLoad: 'Vật lý 10A2, 11A7, 11A9 (9t) + GVCN 11A9 (4t) + HĐTN 01 lớp (3t) + GDĐP (0.2t) = 16.2t', specialTask: 'GVCN lớp 11A9 (4t, lớp có HS hòa nhập), dạy HĐTN 01 lớp (3t) và GDĐP (0.2t)' },
  { id: 35, name: 'Vũ Thị Minh Ngọc', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý (GVCN 10A5)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A5', teachingLoad: 'Vật lý 10A5, 11A5, 11A8 (9t) + GVCN 10A5 (4t) + HĐTN 11 (3t) + GDĐP (0.2t) = 16.2t', specialTask: 'GVCN lớp 10A5 (4t), giảng dạy Vật lý (9t), HĐTN 11 (3t) và GDĐP (0.2t)' },
  { id: 39, name: 'Nguyễn Thị Phượng', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý (GVCN 12A9)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A9', teachingLoad: 'Vật lý 11A3, 12A9, 12A10 (8t) + GVCN 12A9 (4t) + HĐTN 11 (3t) + GDĐP 11 (0.2t) = 15.2t', specialTask: 'GVCN lớp 12A9 (4t), giảng dạy Vật lý (8t), HĐTN 11 (3t) và GDĐP 11 (0.2t)' },
  { id: 43, name: 'Bùi Thị Thanh Tâm', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý (Bồi dưỡng HSG)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Vật lý 10A3, 10A7, 12A11 (9t) + Bồi dưỡng HSG (2t) + HĐTN (3t) = 14t', specialTask: 'Bồi dưỡng Đội tuyển HSG Vật lý cấp Tỉnh (2t), giảng dạy Vật lý (9t) và HĐTN (3t)' },
  { id: 40, name: 'Nguyễn Lệ Thủy', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý (GVCN 11A1)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A1', teachingLoad: 'Vật lý 11A1, 12A3, 12A6 (9t) + GVCN 11A1 (4t) + HĐTN 01 lớp (3t) + GDĐP (0.2t) = 16.2t', specialTask: 'GVCN lớp 11A1 (4t), giảng dạy Vật lý (9t), HĐTN 01 lớp (3t) và GDĐP (0.2t)' },
  { id: 36, name: 'Trần Văn Toan', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý (GVCN 12A1 & HSG)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A1', teachingLoad: 'Vật lý 10A8, 12A1 (6t) + GVCN 12A1 (4t) + Bồi dưỡng HSG (2t) + HĐTN (3t) = 15t', specialTask: 'GVCN lớp 12A1 (4t), Bồi dưỡng Đội tuyển HSG Vật lý cấp Tỉnh (2t) và HĐTN (3t)' },
  { id: 42, name: 'Trần Thị Xuyến', dept: 'VAT_LY_CN', role: 'Giáo viên Vật lý (GVCN 12A2)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A2', teachingLoad: 'Vật lý 10A1, 12A2, 12A4 (9t) + GVCN 12A2 (4t) + HĐTN 01 lớp (3t) + GDĐP (0.2t) = 16.2t', specialTask: 'GVCN lớp 12A2 (4t), giảng dạy Vật lý (9t), HĐTN 01 lớp (3t) và GDĐP (0.2t)' },

  // 5. TỔ HÓA - SINH (13 người: 01 TTCM + 01 TPCM + 11 GV xếp ABC tên)
  { id: 47, name: 'Trần Thị Dừa', dept: 'HOA_SINH', role: 'Tổ trưởng CM (Hóa học)', code: 'VCQL 03/GD-THPT', group: 1, catalogId: 'VT03', isHead: true, isParty: true, homeroom: '', teachingLoad: 'Hóa học 10A2, 11A2, 12A1, 12A4 (12t) + TTCM (3t) = 15t', specialTask: 'Tổ trưởng Tổ Hóa - Sinh (15t/tuần theo TT 99), giảng dạy Hóa học 10A2, 11A2, 12A1, 12A4' },
  { id: 54, name: 'Trần Văn Chiêm', dept: 'HOA_SINH', role: 'Phó Tổ trưởng CM (Sinh học & HSG)', code: 'VCQL 04/GD-THPT', group: 1, catalogId: 'VT05', isViceHead: true, isParty: true, homeroom: '', teachingLoad: 'Sinh học 10A1, 11A2, 12A1, 12A2 (8t) + Bồi dưỡng HSG (2t) + TPCM (1t) + HĐTN (3t) = 14t', specialTask: 'Phó TTCM Hóa - Sinh (1t), Bồi dưỡng Đội tuyển HSG Sinh học cấp Tỉnh (2t), dạy Sinh học & HĐTN' },
  { id: 53, name: 'Hoàng Văn Đoàn', dept: 'HOA_SINH', role: 'Giáo viên Hóa học (Bồi dưỡng HSG)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Hóa học 10A5, 11A4, 12A8, 12A10 (12t) + Bồi dưỡng HSG (2t) = 14t', specialTask: 'Bồi dưỡng Đội tuyển HSG Hóa học cấp Tỉnh (2t), giảng dạy Hóa học 4 lớp' },
  { id: 50, name: 'Trần Thị Dung', dept: 'HOA_SINH', role: 'Giáo viên Hóa học (GVCN 12A3)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '12A3', teachingLoad: 'Hóa học 10A1, 10A9, 12A3, 12A6 (12t) + GVCN 12A3 (4t) = 16t', specialTask: 'GVCN lớp 12A3 (4t), giảng dạy Hóa học 10A1, 10A9, 12A3, 12A6' },
  { id: 49, name: 'Triệu Thị Hảo', dept: 'HOA_SINH', role: 'Giáo viên Hóa học (GVCN 11A8)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A8', teachingLoad: 'Hóa học 10A3, 10A11, 11A8, 11A10 (11t) + GVCN 11A8 (4t) = 15t', specialTask: 'GVCN lớp 11A8 (4t), giảng dạy Hóa học 10A3, 10A11, 11A8, 11A10' },
  { id: 56, name: 'Đặng Thị Huệ', dept: 'HOA_SINH', role: 'Giáo viên Sinh học (GVCN 10A4 & HSCM)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A4', teachingLoad: 'Sinh học 10A4, 10A6, 12A3, 12A4, 12A6 (10t) + GVCN 10A4 (4t) + Hồ sơ CM (0.5t) = 14.5t', specialTask: 'GVCN lớp 10A4 (4t), giảng dạy Sinh học (10t) và Hồ sơ chuyên môn (0.5t)' },
  { id: 51, name: 'Trương Thị Nga', dept: 'HOA_SINH', role: 'Giáo viên Hóa học (GVCN 11A5 & Khởi nghiệp)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A5', teachingLoad: 'Hóa học 11A1, 11A5, 12A5, 12A9 (12t) + GVCN 11A5 (4t) + Khởi nghiệp (2t) = 18t', specialTask: 'GVCN lớp 11A5 (4t), Hướng dẫn Dự án Khởi nghiệp cấp Tỉnh QĐ 238 (2t), dạy Hóa học (12t)' },
  { id: 58, name: 'Vũ Thị Nhàn', dept: 'HOA_SINH', role: 'Giáo viên Sinh học', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Sinh học 10A7, 11A6, 12A8 (6t) + HĐTN 2 lớp (6t) + GDĐP 10 lớp (1.5t) + Hồ sơ CM (0.5t) = 14t', specialTask: 'Giảng dạy Sinh học (6t), HĐTN-HN 2 lớp (6t), GDĐP 10 lớp (1.5t) & Hồ sơ CM (0.5t)' },
  { id: 52, name: 'Nguyễn Thị Oanh', dept: 'HOA_SINH', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '', teachingLoad: 'Hóa học 10A4, 10A6, 11A3, 11A7, 12A7 (15t)', specialTask: 'Giảng dạy Hóa học 10A4, 10A6, 11A3, 11A7, 12A7 và phụ đạo học sinh chưa đạt' },
  { id: 57, name: 'Nguyễn Như Quỳnh', dept: 'HOA_SINH', role: 'GV Sinh học (GVCN 10A2 & Tư vấn tâm lý)', code: 'CMNV 01/GD-THPT (Tư vấn HS)', group: 2, catalogId: 'VT_TVHS', isParty: true, homeroom: '10A2', teachingLoad: 'Sinh học 10A2, 10A3, 11A1, 11A3 (8t) + GVCN 10A2 (4t) + TVTL (2t) + HSTS (1t) = 15t', specialTask: 'GVCN lớp 10A2 (4t), kiêm nhiệm Tư vấn tâm lý học sinh (2t) và Hồ sơ tuyển sinh (1t)' },
  { id: 59, name: 'Trần Thị Thu Trang', dept: 'HOA_SINH', role: 'Giáo viên Sinh học', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '', teachingLoad: 'Sinh học 10A8, 11A4, 11A7, 12A9 (8t) + HĐTN 2 lớp (6t) + GDĐP (1t) = 15t', specialTask: 'Giảng dạy Sinh học (8t), HĐTN-HN 2 lớp (6t) và GDĐP (1t)' },
  { id: 55, name: 'Trần Thị Tho', dept: 'HOA_SINH', role: 'Giáo viên Sinh học (GVCN 11A2 & KHKT)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A2', teachingLoad: 'Sinh học 10A5, 11A2, 12A5, 12A7 (8t) + GVCN 11A2 (4t) + KHKT (2t) + GDĐP (1t) = 15t', specialTask: 'GVCN lớp 11A2 (4t), Hướng dẫn Dự án KHKT cấp Tỉnh QĐ 238 (2t) và GDĐP (1t)' },
  { id: 48, name: 'Lê Thị Minh Thu', dept: 'HOA_SINH', role: 'Giáo viên Hóa học', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Hóa học 10A7, 10A8, 11A6, 11A9, 12A11 (15t)', specialTask: 'Giảng dạy Hóa học 10A7, 10A8, 11A6, 11A9, 12A11 và ôn thi tốt nghiệp THPT K12' },

  // 6. TỔ SỬ - ĐỊA - GDKT&PL - TD - QPAN (17 người: 01 TTCM + 02 TPCM + 14 GV xếp ABC tên)
  { id: 60, name: 'Nguyễn Thị Thu Hương', dept: 'SU_DIA_TD', role: 'Tổ trưởng CM (Lịch sử)', code: 'VCQL 03/GD-THPT', group: 1, catalogId: 'VT03', isHead: true, isParty: true, homeroom: '', teachingLoad: 'Lịch sử 10A1, 10A2, 11A2, 12A2, 12A4, 12A5 (12t) + TTCM (3t) = 15t', specialTask: 'Tổ trưởng Tổ Sử - Địa - GDKT&PL - TD - QPAN (15t/tuần theo TT 99)' },
  { id: 73, name: 'Trần Công Đắc', dept: 'SU_DIA_TD', role: 'Phó Tổ trưởng CM (GDTC)', code: 'VCQL 04/GD-THPT', group: 1, catalogId: 'VT05', isViceHead: true, isParty: true, homeroom: '', teachingLoad: 'GDTC 10A1–10A4, 11A1–11A4 (16t) + TPCM (1t) = 17t', specialTask: 'Phó TTCM phụ trách nhóm GDTC - GDQPAN (1t), huấn luyện đội tuyển Thể thao học sinh' },
  { id: 67, name: 'Trần Quang Phụng', dept: 'SU_DIA_TD', role: 'Phó Tổ trưởng CM (Địa lý – GVCN 12A10)', code: 'VCQL 04/GD-THPT', group: 1, catalogId: 'VT05', isViceHead: true, isParty: true, homeroom: '12A10', teachingLoad: 'Địa lý 10A3, 11A4, 12A7, 12A10 (8t) + GVCN 12A10 (4t) + TPCM (1t) + GDĐP (1t) = 14t', specialTask: 'Phó TTCM phụ trách nhóm Sử - Địa - GDKT&PL (1t), GVCN lớp 12A10 (4t)' },
  { id: 70, name: 'Vũ Thị Hồng Gấm', dept: 'SU_DIA_TD', role: 'Giáo viên GDKT&PL (Hồ sơ CM)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT_GVU', isParty: true, homeroom: '', teachingLoad: 'GDKT&PL 10A1–10A7, 11A1–11A5 (12t) + GDĐP 17 lớp (2t) + Hồ sơ CM (1t) = 15t', specialTask: 'Giảng dạy GDKT&PL (12t), GDĐP 17 lớp (2t) và Hồ sơ chuyên môn tổ (1t)' },
  { id: 71, name: 'Đoàn Văn Hiện', dept: 'SU_DIA_TD', role: 'Giáo viên GDTC', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'GDTC 10A5–10A8, 11A5–11A8 (16t)', specialTask: 'Giảng dạy GDTC các lớp Khối 10, 11 và huấn luyện Điền kinh cấp Tỉnh' },
  { id: 76, name: 'Đoàn Thị Hoa', dept: 'SU_DIA_TD', role: 'Giáo viên GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '', teachingLoad: 'GDTC & GDQPAN 10A9–10A11, 11A9–11A11, 12A1–12A3 (16t)', specialTask: 'Giảng dạy GDTC & GDQPAN và hỗ trợ tổ chức Hội khỏe Phù Đổng, Hội thao GDQPAN' },
  { id: 69, name: 'Phạm Thị Loan', dept: 'SU_DIA_TD', role: 'Giáo viên GDKT&PL (GVCN 10A8)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A8', teachingLoad: 'GDKT&PL 10A8, 11A9, 11A10, 12A8, 12A9 (10t) + GVCN 10A8 (4t) + GDĐP 16 lớp (2t) + Hồ sơ CM (0.5t) = 16.5t', specialTask: 'GVCN lớp 10A8 (4t), giảng dạy GDKT&PL (10t), GDĐP 16 lớp (2t) & Hồ sơ CM (0.5t)' },
  { id: 61, name: 'Lê Thị Mây', dept: 'SU_DIA_TD', role: 'Giáo viên Lịch sử (Bồi dưỡng HSG)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Lịch sử 10A5, 11A2, 11A8, 12A7, 12A10, 12A11 (12t) + Bồi dưỡng HSG (2t) + GDĐP (1t) = 15t', specialTask: 'Bồi dưỡng Đội tuyển HSG Lịch sử cấp Tỉnh (2t), giảng dạy Lịch sử (12t) & GDĐP (1t)' },
  { id: 66, name: 'Lưu Thị Nga', dept: 'SU_DIA_TD', role: 'Giáo viên Địa lý', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Địa lý 10A1, 10A2, 11A1, 11A5, 12A1, 12A3, 12A6 (14t) + GDĐP (1.5t) = 15.5t', specialTask: 'Giảng dạy Địa lý các khối 10, 11, 12 và GDĐP (1.5t)' },
  { id: 72, name: 'Đỗ Văn Ngợi', dept: 'SU_DIA_TD', role: 'Giáo viên GDTC - GDQPAN', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'GDQPAN 10A1–10A11, 11A1–11A5 (16t)', specialTask: 'Giảng dạy GDQPAN và huấn luyện Đội tuyển Hội thao GDQPAN cấp Tỉnh' },
  { id: 68, name: 'Đoàn Văn Ngư', dept: 'SU_DIA_TD', role: 'GV Địa lý kiêm Bí thư Đoàn trường', code: 'CMNV 01/GD-THPT (Bí thư Đoàn)', group: 2, catalogId: 'VT_BT', isParty: true, homeroom: '', teachingLoad: 'Địa lý 10A4, 11A3, 12A2, 12A8 (8t) + Kiêm Bí thư Đoàn trường (7t) = 15t', specialTask: 'Bí thư Đoàn TNCS Hồ Chí Minh Trường THPT Nam Trực (QĐ 173) & giảng dạy Địa lý (8t)' },
  { id: 74, name: 'Mai Thị Thanh', dept: 'SU_DIA_TD', role: 'Giáo viên GDTC', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'GDTC 12A4–12A11 (16t)', specialTask: 'Giảng dạy GDTC Khối 12 và huấn luyện đội tuyển Cầu lông/Bóng chuyền cấp Tỉnh' },
  { id: 64, name: 'Trần Thị Phương Thảo', dept: 'SU_DIA_TD', role: 'Giáo viên Lịch sử', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: false, homeroom: '', teachingLoad: 'Lịch sử 10A8, 10A10, 10A11, 11A4, 11A9, 11A10, 11A11 (12t) + GDĐP 07 lớp (2.1t) + Hồ sơ CM (0.5t) = 14.6t', specialTask: 'Giảng dạy Lịch sử (12t), GDĐP 07 lớp (2.1t) và Hồ sơ chuyên môn (0.5t)' },
  { id: 63, name: 'Lê Thị Xuân Thu', dept: 'SU_DIA_TD', role: 'Giáo viên Lịch sử (GVCN 10A3)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '10A3', teachingLoad: 'Lịch sử 10A3, 10A4, 10A6, 10A7, 10A9, 12A3, 12A9 (10.5t) + GVCN 10A3 (4t) + GDĐP Sử 03 lớp (0.7t) = 15.2t', specialTask: 'GVCN lớp 10A3 (4t), giảng dạy Lịch sử (10.5t) và GDĐP Sử 03 lớp (0.7t)' },
  { id: 75, name: 'Trần Thị Thanh Thúy', dept: 'SU_DIA_TD', role: 'GV GDTC kiêm Phó Bí thư Đoàn trường', code: 'CMNV 01/GD-THPT (Phó Bí thư Đoàn)', group: 2, catalogId: 'VT_PBT', isParty: true, homeroom: '', teachingLoad: 'GDTC 10A1–10A5 (10t) + Kiêm Phó Bí thư Đoàn trường (5t) = 15t', specialTask: 'Phó Bí thư Đoàn trường (điều hành cờ đỏ, thi đua 33 lớp, 09 CLB, đoàn vụ) & dạy GDTC (10t)' },
  { id: 65, name: 'Nguyễn Thị Trang', dept: 'SU_DIA_TD', role: 'Giáo viên Địa lý (Bồi dưỡng HSG)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '', teachingLoad: 'Địa lý 10A5, 11A2, 11A6, 12A4, 12A5, 12A9, 12A11 (14t) + Bồi dưỡng HSG (2t) = 16t', specialTask: 'Bồi dưỡng Đội tuyển HSG Địa lý cấp Tỉnh (2t), giảng dạy Địa lý 7 lớp' },
  { id: 62, name: 'Đỗ Thị Yến', dept: 'SU_DIA_TD', role: 'Giáo viên Lịch sử (GVCN 11A7)', code: 'CMNV 01/GD-THPT', group: 2, catalogId: 'VT06_GV', isParty: true, homeroom: '11A7', teachingLoad: 'Lịch sử 11A1, 11A3, 11A5, 11A6, 11A7, 12A1, 12A6 (10.5t) + GVCN 11A7 (4t) + GDĐP Sử 03 lớp (0.7t) = 15.2t', specialTask: 'GVCN lớp 11A7 (4t), giảng dạy Lịch sử (10.5t) và GDĐP Sử 03 lớp (0.7t)' },

  // 7. TỔ VĂN PHÒNG (08 người: 01 TT VP + 04 VC hỗ trợ [gồm Vũ Thị Minh Nguyệt - Thư viện & Bùi Thu Hà - Thiết bị TN] + 03 HĐLĐ)
  { id: 77, name: 'Lê Thị Thịnh', dept: 'VAN_PHONG', role: 'Tổ trưởng Tổ Văn phòng (Kế toán)', code: 'VCQL 03 / VCHT12', group: 1, catalogId: 'VT04', isHead: true, isParty: true, homeroom: '', teachingLoad: '40 giờ/tuần (Kế toán trưởng & Điều hành Tổ Văn phòng 12 đầu việc VP01–VP12)', specialTask: 'Tổ trưởng Tổ Văn phòng (quản lý & chấm điểm KPI 07 nhân viên tổ bao gồm Thư viện & Thiết bị TN), Kế toán trường' },
  { id: 46, name: 'Bùi Thu Hà', dept: 'VAN_PHONG', role: 'Nhân viên Thiết bị, thí nghiệm', code: 'VCHT04/GD-THPT', group: 3, catalogId: 'VT12', isParty: false, homeroom: '', teachingLoad: '40 giờ/tuần (Quản lý 09 phòng bộ môn, kho thiết bị & hóa chất thí nghiệm)', specialTask: 'Nhân viên Thiết bị, thí nghiệm (Tổ Văn phòng quản lý, đánh giá); phục vụ thực hành Lý - Hóa - Sinh - CN' },
  { id: 79, name: 'Nguyễn Thị Mai', dept: 'VAN_PHONG', role: 'Nhân viên Văn thư - Thủ quỹ', code: 'VCHT14/GD-THPT', group: 3, catalogId: 'VT14', isParty: true, homeroom: '', teachingLoad: '40 giờ/tuần (Văn thư, lưu trữ, quản lý con dấu, chứng thư số iOffice & Thủ quỹ)', specialTask: 'Nhân viên Văn thư - Thủ quỹ (trực tiếp dưới sự chỉ đạo PHT Nguyễn Thị Nhàn & TT Lê Thị Thịnh)' },
  { id: 25, name: 'Vũ Thị Minh Nguyệt', dept: 'VAN_PHONG', role: 'Nhân viên Thư viện', code: 'VCHT07/GD-THPT', group: 3, catalogId: 'VT11', isParty: true, homeroom: '', teachingLoad: '40 giờ/tuần (Quản lý Thư viện đạt chuẩn mức độ 1, phục vụ bạn đọc & thư viện số)', specialTask: 'Nhân viên Thư viện (Tổ Văn phòng quản lý, đánh giá); phục vụ sách, tài liệu ôn thi & Ngày hội đọc sách' },
  { id: 78, name: 'Vũ Thị Phượng', dept: 'VAN_PHONG', role: 'Nhân viên Y tế trường học', code: 'VCHT06/GD-THPT', group: 3, catalogId: 'VT13', isParty: false, homeroom: '', teachingLoad: '40 giờ/tuần (Trực Y tế học đường, sơ cấp cứu, BHYT 1.448 HS & vệ sinh môi trường)', specialTask: 'Nhân viên Y tế trường học; chăm sóc sức khỏe ban đầu 1.448 HS & BHYT 100%' },
  { id: 80, name: 'Trần Văn Năm', dept: 'VAN_PHONG', role: 'Nhân viên Bảo vệ (HĐLĐ NĐ 235)', code: 'HĐLĐ NĐ 235', group: 4, catalogId: 'VT15', isContract: true, isParty: false, homeroom: '', teachingLoad: 'Trực bảo vệ 24/24h theo ca, trống/chuông báo giờ & Cổng trường ATGT', specialTask: 'Nhân viên Bảo vệ (HĐLĐ NĐ 235 — Tổ Văn phòng quản lý, tổng hợp riêng theo Điều 26 Quy chế)' },
  { id: 82, name: 'Đặng Tất Thắng', dept: 'VAN_PHONG', role: 'Nhân viên Phục vụ (HĐLĐ NĐ 235)', code: 'HĐLĐ NĐ 235', group: 4, catalogId: 'VT16', isContract: true, isParty: false, homeroom: '', teachingLoad: '40 giờ/tuần (Vệ sinh hiệu bộ, khu vệ sinh 33 lớp, hậu cần hội nghị & kỳ thi)', specialTask: 'Nhân viên Phục vụ, tạp vụ (HĐLĐ NĐ 235 — Tổ Văn phòng quản lý, tổng hợp riêng)' },
  { id: 81, name: 'Lê Anh Vũ', dept: 'VAN_PHONG', role: 'Nhân viên Bảo vệ (HĐLĐ NĐ 235)', code: 'HĐLĐ NĐ 235', group: 4, catalogId: 'VT15', isContract: true, isParty: false, homeroom: '', teachingLoad: 'Trực bảo vệ 24/24h theo ca, tuần tra an ninh đêm & giám sát camera an ninh', specialTask: 'Nhân viên Bảo vệ (HĐLĐ NĐ 235 — Tổ Văn phòng quản lý, tổng hợp riêng theo Điều 26 Quy chế)' },
];

// ============================================================================
// 4. TIÊU CHÍ CHUNG CUỐI NĂM (30 ĐIỂM — BIỂU MẪU 07) & TIÊU CHÍ TỔ (TC-06)
// ============================================================================
const GENERAL_CRITERIA_30 = [
  { id: 'gc_1a', group: 'Nhóm 1: Phẩm chất chính trị, đạo đức và ý thức kỷ luật, kỷ cương (Tối đa 10đ)', name: '1.a. Chấp hành đường lối, chủ trương của Đảng, chính sách, pháp luật của Nhà nước và quy định của đơn vị', max: 1.0 },
  { id: 'gc_1b', group: 'Nhóm 1: Phẩm chất chính trị, đạo đức và ý thức kỷ luật, kỷ cương (Tối đa 10đ)', name: '1.b. Có lập trường chính trị vững vàng; giữ gìn phẩm chất đạo đức, lối sống lành mạnh', max: 1.0 },
  { id: 'gc_1c', group: 'Nhóm 1: Phẩm chất chính trị, đạo đức và ý thức kỷ luật, kỷ cương (Tối đa 10đ)', name: '1.c. Thực hiện đúng chuẩn mực đạo đức nhà giáo; trung thực, khách quan, công bằng trong đánh giá học sinh', max: 1.0 },
  { id: 'gc_1d', group: 'Nhóm 1: Phẩm chất chính trị, đạo đức và ý thức kỷ luật, kỷ cương (Tối đa 10đ)', name: '1.d. Không tham nhũng, tiêu cực, lãng phí; không lợi dụng vị trí công tác để vụ lợi (dạy thêm, thu chi trái quy định)', max: 1.0 },
  { id: 'gc_1e', group: 'Nhóm 1: Phẩm chất chính trị, đạo đức và ý thức kỷ luật, kỷ cương (Tối đa 10đ)', name: '1.đ. Có tinh thần đoàn kết, hợp tác trong công tác', max: 1.0 },
  { id: 'gc_1f', group: 'Nhóm 1: Phẩm chất chính trị, đạo đức và ý thức kỷ luật, kỷ cương (Tối đa 10đ)', name: '1.e. Có tinh thần tự phê bình và phê bình; chủ động nhận diện hạn chế và khắc phục', max: 1.0 },
  { id: 'gc_1g', group: 'Nhóm 1: Phẩm chất chính trị, đạo đức và ý thức kỷ luật, kỷ cương (Tối đa 10đ)', name: '1.g. Chấp hành sự phân công của tổ chức; thực hiện đầy đủ chức trách, nhiệm vụ', max: 1.0 },
  { id: 'gc_1h', group: 'Nhóm 1: Phẩm chất chính trị, đạo đức và ý thức kỷ luật, kỷ cương (Tối đa 10đ)', name: '1.h. Thực hiện các quy định, quy chế, nội quy của Trường (giờ giấc, hồ sơ, quy tắc ứng xử)', max: 1.0 },
  { id: 'gc_1i', group: 'Nhóm 1: Phẩm chất chính trị, đạo đức và ý thức kỷ luật, kỷ cương (Tối đa 10đ)', name: '1.i. Thực hiện kê khai và công khai tài sản, thu nhập theo quy định (không thuộc diện kê khai tính điểm tối đa)', max: 1.0 },
  { id: 'gc_1k', group: 'Nhóm 1: Phẩm chất chính trị, đạo đức và ý thức kỷ luật, kỷ cương (Tối đa 10đ)', name: '1.k. Báo cáo đầy đủ, trung thực, chính xác với cấp trên khi được yêu cầu', max: 1.0 },
  { id: 'gc_2a', group: 'Nhóm 2: Năng lực chuyên môn, nghiệp vụ; tinh thần trách nhiệm; thái độ phục vụ (Tối đa 10đ)', name: '2.a. Năng lực chuyên môn, nghiệp vụ theo yêu cầu của vị trí việc làm, chuẩn nghề nghiệp', max: 3.0 },
  { id: 'gc_2b', group: 'Nhóm 2: Năng lực chuyên môn, nghiệp vụ; tinh thần trách nhiệm; thái độ phục vụ (Tối đa 10đ)', name: '2.b. Khả năng đáp ứng nhiệm vụ thường xuyên và đột xuất', max: 2.0 },
  { id: 'gc_2c', group: 'Nhóm 2: Năng lực chuyên môn, nghiệp vụ; tinh thần trách nhiệm; thái độ phục vụ (Tối đa 10đ)', name: '2.c. Tinh thần trách nhiệm trong thực hiện nhiệm vụ', max: 3.0 },
  { id: 'gc_2d', group: 'Nhóm 2: Năng lực chuyên môn, nghiệp vụ; tinh thần trách nhiệm; thái độ phục vụ (Tối đa 10đ)', name: '2.d. Thái độ phục vụ học sinh, cha mẹ học sinh, người học và khả năng phối hợp với đồng nghiệp', max: 2.0 },
  { id: 'gc_3a', group: 'Nhóm 3: Năng lực đổi mới, sáng tạo; dám nghĩ, dám làm, dám chịu trách nhiệm (Tối đa 10đ)', name: '3.a. Có sản phẩm, giải pháp đột phá, sáng tạo mang lại hiệu quả thiết thực cho tổ, Trường (0 / 1 / 2 / 3 / 4đ)', max: 4.0 },
  { id: 'gc_3b', group: 'Nhóm 3: Năng lực đổi mới, sáng tạo; dám nghĩ, dám làm, dám chịu trách nhiệm (Tối đa 10đ)', name: '3.b. Chịu trách nhiệm trước kết quả công việc; chủ động nhận trách nhiệm khi có sai sót', max: 3.0 },
  { id: 'gc_3c', group: 'Nhóm 3: Năng lực đổi mới, sáng tạo; dám nghĩ, dám làm, dám chịu trách nhiệm (Tối đa 10đ)', name: '3.c. Chủ động đề xuất, quyết định trong phạm vi nhiệm vụ được giao; tiên phong thực hiện nhiệm vụ mới, khó', max: 3.0 },
];

const ORG_CRITERIA_TC06 = [
  { code: 'A1.1', group: 'A1. Chấp hành chủ trương, pháp luật, kế hoạch & thích ứng (10đ)', name: 'Chấp hành chủ trương, pháp luật, quy định chuyên ngành; nội quy, quy chế của Trường', max: 2 },
  { code: 'A1.2', group: 'A1. Chấp hành chủ trương, pháp luật, kế hoạch & thích ứng (10đ)', name: 'Thực hiện chỉ đạo, điều hành của Hiệu trưởng và Ban Giám hiệu phụ trách', max: 2 },
  { code: 'A1.3', group: 'A1. Chấp hành chủ trương, pháp luật, kế hoạch & thích ứng (10đ)', name: 'Tham gia xây dựng kế hoạch phát triển; lập kế hoạch của tổ đúng hạn', max: 2 },
  { code: 'A1.4', group: 'A1. Chấp hành chủ trương, pháp luật, kế hoạch & thích ứng (10đ)', name: 'Tổ chức thực hiện, kiểm tra, điều chỉnh kế hoạch của tổ sát thực tế', max: 2 },
  { code: 'A1.5', group: 'A1. Chấp hành chủ trương, pháp luật, kế hoạch & thích ứng (10đ)', name: 'Nhận diện yêu cầu mới, chủ động thích ứng (chương trình, thi, tuyển sinh, chuyển đổi số)', max: 2 },
  { code: 'A2.1', group: 'A2. Quản lý tổ chức, môi trường làm việc, đoàn kết & kỷ luật (10đ)', name: 'Tham mưu phân công nhiệm vụ hợp lý; tham gia đánh giá viên chức đúng quy trình', max: 2 },
  { code: 'A2.2', group: 'A2. Quản lý tổ chức, môi trường làm việc, đoàn kết & kỷ luật (10đ)', name: 'Xây dựng môi trường làm việc chuyên nghiệp, minh bạch, công khai trong tổ', max: 2 },
  { code: 'A2.3', group: 'A2. Quản lý tổ chức, môi trường làm việc, đoàn kết & kỷ luật (10đ)', name: 'Bồi dưỡng, hỗ trợ chuyên môn nghiệp vụ cho thành viên trong tổ', max: 2 },
  { code: 'A2.4', group: 'A2. Quản lý tổ chức, môi trường làm việc, đoàn kết & kỷ luật (10đ)', name: 'Phối hợp hiệu quả với các tổ, bộ phận; giữ vững đoàn kết nội bộ', max: 2 },
  { code: 'A2.5', group: 'A2. Quản lý tổ chức, môi trường làm việc, đoàn kết & kỷ luật (10đ)', name: 'Kỷ luật, kỷ cương; chế độ sinh hoạt tổ (Tổ CM ≥ 1 lần/2 tuần; Tổ VP ≥ 1 lần/tháng)', max: 2 },
  { code: 'A3.1', group: 'A3. Cải cách hành chính, CNTT, chuyển đổi số & khắc phục hạn chế (10đ)', name: 'Giải quyết công việc, phục vụ học sinh, cha mẹ học sinh đúng quy trình, thời hạn', max: 2 },
  { code: 'A3.2', group: 'A3. Cải cách hành chính, CNTT, chuyển đổi số & khắc phục hạn chế (10đ)', name: 'Ứng dụng công nghệ thông tin, quản lý dữ liệu (sổ điểm, học bạ, hồ sơ điện tử)', max: 2 },
  { code: 'A3.3', group: 'A3. Cải cách hành chính, CNTT, chuyển đổi số & khắc phục hạn chế (10đ)', name: 'Rà soát, kiến nghị cải tiến quy chế, quy trình nội bộ', max: 2 },
  { code: 'A3.4', group: 'A3. Cải cách hành chính, CNTT, chuyển đổi số & khắc phục hạn chế (10đ)', name: 'Xác định biện pháp khắc phục hạn chế đã được chỉ ra', max: 2 },
  { code: 'A3.5', group: 'A3. Cải cách hành chính, CNTT, chuyển đổi số & khắc phục hạn chế (10đ)', name: 'Thực hiện và kiểm tra kết quả khắc phục tồn tại', max: 2 },
  { code: 'B1.1', group: 'B1. Kết quả thực hiện nhiệm vụ được giao (30đ)', name: 'Hoàn thành danh mục nhiệm vụ theo kế hoạch năm học của tổ (CM01–CM12 / VP01–VP12)', max: 25 },
  { code: 'B1.2', group: 'B1. Kết quả thực hiện nhiệm vụ được giao (30đ)', name: 'Hoàn thành tốt các nhiệm vụ đột xuất do Hiệu trưởng giao (hoặc cộng vào B1.1)', max: 5 },
  { code: 'B2.1', group: 'B2. Chất lượng sản phẩm, kết quả công việc (20đ)', name: 'Đáp ứng yêu cầu chất lượng giảng dạy / công tác hành chính hỗ trợ', max: 12 },
  { code: 'B2.2', group: 'B2. Chất lượng sản phẩm, kết quả công việc (20đ)', name: 'Phản hồi tích cực về dạy học, hỗ trợ người học và phục vụ', max: 4 },
  { code: 'B2.3', group: 'B2. Chất lượng sản phẩm, kết quả công việc (20đ)', name: 'Cải thiện chất lượng giáo dục, mũi nhọn HSG, thi TN THPT / chất lượng phục vụ', max: 4 },
  { code: 'B3.1', group: 'B3. Sử dụng điều kiện làm việc & phối hợp nhiệm vụ (10đ)', name: 'Khai thác, bảo quản hiệu quả học liệu, thiết bị dạy học, phòng bộ môn, CSVC', max: 5 },
  { code: 'B3.2', group: 'B3. Sử dụng điều kiện làm việc & phối hợp nhiệm vụ (10đ)', name: 'Phối hợp, hỗ trợ đồng nghiệp và vận dụng hiệu quả kết quả bồi dưỡng', max: 5 },
  { code: 'B4.1', group: 'B4. Đổi mới hoạt động chuyên môn, nghiệp vụ (10đ)', name: 'Điều chỉnh, cải tiến cách thực hiện công việc nâng cao hiệu suất', max: 3 },
  { code: 'B4.2', group: 'B4. Đổi mới hoạt động chuyên môn, nghiệp vụ (10đ)', name: 'Ứng dụng công nghệ thông tin, trí tuệ nhân tạo (AI), dữ liệu số vào công việc', max: 3 },
  { code: 'B4.3', group: 'B4. Đổi mới hoạt động chuyên môn, nghiệp vụ (10đ)', name: 'Giải pháp, sáng kiến kinh nghiệm, chuyên đề NCBH áp dụng có hiệu quả', max: 4 },
];

// Danh mục nhiệm vụ theo kế hoạch của Tổ chuyên môn (CM01–CM12) và Tổ Văn phòng (VP01–VP12) theo Phụ lục 5
const ORG_TASKS_CM = [
  { code: 'CM01', name: 'Xây dựng kế hoạch giáo dục của tổ (môn học, chuyên đề học tập, bồi dưỡng học sinh giỏi, phụ đạo); tham gia kế hoạch của Trường; đề xuất phân công chuyên môn', product: 'Kế hoạch giáo dục của tổ theo khối lớp; phương án đề xuất phân công dạy, chủ nhiệm, bồi dưỡng', p25: 2, p30: 2 },
  { code: 'CM02', name: 'Dạy học môn học, chuyên đề học tập và hoạt động giáo dục theo phân công', product: 'Số tiết, nội dung đã thực hiện theo lớp; kết quả học tập; dạy bù, điều chỉnh được chấp thuận', p25: 6, p30: 8 },
  { code: 'CM03', name: 'Kiểm tra, đánh giá; cập nhật, phân tích kết quả môn học', product: 'Ma trận, đặc tả, đề, hướng dẫn chấm; bài đã chấm; sổ điểm điện tử', p25: 3, p30: 4 },
  { code: 'CM04', name: 'Hỗ trợ học sinh chưa đáp ứng yêu cầu cần đạt', product: 'Danh sách, nội dung củng cố; buổi hỗ trợ; kết quả cùng nhóm học sinh trước và sau hỗ trợ', p25: 2, p30: 3 },
  { code: 'CM05', name: 'Ôn tập lớp 12 theo kế hoạch được giao', product: 'Nội dung, học liệu; buổi ôn; kết quả khảo sát để điều chỉnh', p25: 2, p30: 3 },
  { code: 'CM06', name: 'Bồi dưỡng học sinh giỏi; hướng dẫn nghiên cứu khoa học, kỹ thuật (nếu được giao)', product: 'Chương trình, học liệu bồi dưỡng; buổi bồi dưỡng; kết quả khảo sát, kết quả thi', p25: 2, p30: 2 },
  { code: 'CM07', name: 'Sinh hoạt chuyên môn, nghiên cứu bài học (ít nhất 01 lần/02 tuần)', product: 'Nội dung trao đổi; bài học được nghiên cứu; kết luận và kết quả áp dụng', p25: 2, p30: 2 },
  { code: 'CM08', name: 'Bồi dưỡng, hỗ trợ đồng nghiệp; vận dụng kết quả bồi dưỡng', product: 'Kết quả bồi dưỡng; học liệu, cách tổ chức dạy học được áp dụng', p25: 1, p30: 1 },
  { code: 'CM09', name: 'Đề xuất, khai thác học liệu, thiết bị dạy học, học liệu số', product: 'Danh mục đề xuất; kế hoạch, sổ sử dụng thiết bị', p25: 1, p30: 1 },
  { code: 'CM10', name: 'Phối hợp giáo dục học sinh, hoạt động trải nghiệm, hướng nghiệp theo phân công', product: 'Nội dung, kết quả phần việc; thông tin chuyển giáo viên chủ nhiệm', p25: 1, p30: 1 },
  { code: 'CM11', name: 'Tham gia đánh giá giáo viên theo chuẩn nghề nghiệp; theo dõi, đánh giá viên chức của tổ; cung cấp thông tin chuyên môn', product: 'Ý kiến, dữ liệu kiểm chứng; điểm quý đã chấm; số liệu sơ kết, tổng kết', p25: 1, p30: 1 },
  { code: 'CM12', name: 'Thư viện, thiết bị, thí nghiệm, tư vấn học sinh theo phân công (chỉ áp dụng với tổ có nhân viên hỗ trợ sinh hoạt tại tổ hoặc được giao)', product: 'Thiết bị, phòng thí nghiệm chuẩn bị, bàn giao; tài liệu phục vụ; trường hợp tư vấn đã thực hiện', p25: 2, p30: 2 },
];

const ORG_TASKS_VP = [
  { code: 'VP01', name: 'Lập kế hoạch hoạt động và tổ chức sinh hoạt tổ (ít nhất 01 lần/tháng)', product: 'Kế hoạch tuần, tháng, học kỳ, năm học; lịch và kết luận sinh hoạt', p25: 2, p30: 2 },
  { code: 'VP02', name: 'Tiếp nhận, đăng ký, chuyển giao, phát hành văn bản; quản lý con dấu, thiết bị ký số theo phân công', product: 'Văn bản đến chuyển đúng nơi; văn bản đi phát hành, tra cứu được', p25: 4, p30: 5 },
  { code: 'VP03', name: 'Lập, thu nhận, giao nộp, bảo quản hồ sơ và lưu trữ', product: 'Danh mục hồ sơ; hồ sơ giao nộp, sắp xếp, tra cứu', p25: 3, p30: 4 },
  { code: 'VP04', name: 'Giáo vụ; phối hợp tổ chức kiểm tra, thi, tuyển sinh lớp 10', product: 'Hồ sơ tuyển sinh, chuyển trường, xác nhận học tập đã rà soát; danh sách, tài liệu phục vụ kiểm tra, thi', p25: 3, p30: 4 },
  { code: 'VP05', name: 'Nghiệp vụ kế toán; tham mưu hồ sơ tài chính theo phân công', product: 'Chứng từ, sổ sách, hồ sơ thanh toán, báo cáo; số liệu được đối chiếu', p25: 2, p30: 2 },
  { code: 'VP06', name: 'Nghiệp vụ thủ quỹ', product: 'Chứng từ thu, chi; sổ quỹ; biên bản kiểm kê, đối chiếu', p25: 1, p30: 1 },
  { code: 'VP07', name: 'Tổng hợp thống kê, rà soát dữ liệu; cập nhật cơ sở dữ liệu ngành', product: 'Báo cáo, biểu số liệu; sai lệch được xử lý trước khi trình', p25: 2, p30: 3 },
  { code: 'VP08', name: 'Y tế trường học; tư vấn học sinh, hỗ trợ giáo dục học sinh khuyết tật theo phân công', product: 'Hồ sơ chăm sóc sức khỏe, sơ cứu; trường hợp tư vấn, hỗ trợ đã thực hiện', p25: 2, p30: 2 },
  { code: 'VP09', name: 'Hỗ trợ công nghệ thông tin, chuyển đổi số, xử lý sự cố', product: 'Tài khoản, thiết bị, phần mềm được hỗ trợ; yêu cầu đã xử lý', p25: 1, p30: 1 },
  { code: 'VP10', name: 'Thư viện; thiết bị, thí nghiệm; phòng học bộ môn; theo dõi tài sản được giao', product: 'Tài liệu phục vụ tra cứu; thiết bị đã chuẩn bị, bàn giao; sổ hiện trạng', p25: 2, p30: 3 },
  { code: 'VP11', name: 'Bảo vệ, phục vụ, quản lý học sinh; bảo đảm nền nếp, an toàn', product: 'Ca trực, lượt phục vụ; ghi nhận sự việc, bàn giao', p25: 2, p30: 2 },
  { code: 'VP12', name: 'Bồi dưỡng nghiệp vụ; tham gia đánh giá nhân sự hỗ trợ giáo dục', product: 'Nội dung bồi dưỡng, sản phẩm vận dụng; ý kiến tham gia đánh giá', p25: 1, p30: 1 },
];

// ============================================================================
// 5. HÀM KHỞI TẠO & CHUẨN HÓA DỮ LIỆU AN TOÀN (KHÔNG LỖI TRẮNG TRANG)
// ============================================================================
const buildDefaultTasksForStaff = (staff) => {
  // Bảo đảm tuyệt đối:
  // - Vũ Thị Minh Nguyệt (id 25) luôn dùng VT11 (Nhân viên Thư viện)
  // - Bùi Thu Hà (id 46) luôn dùng VT12 (Nhân viên Thiết bị, thí nghiệm)
  let resolvedCatalogId = staff.catalogId;
  if (staff.id === 25) resolvedCatalogId = 'VT11';
  if (staff.id === 46) resolvedCatalogId = 'VT12';

  const cat =
    POSITION_CATALOGS.find((c) => c.id === resolvedCatalogId) ||
    POSITION_CATALOGS.find((c) => c.id === 'VT06_GV');

  const baseTasks = cat.tasks.map((t, idx) => ({
    id: `t_${staff.id}_${idx + 1}`,
    axis: t.axis,
    code: t.code,
    name: t.name,
    qtyReq: t.qtyReq,
    qualReq: t.qualReq,
    deadline: t.deadline,
    evidenceHint: t.evidenceHint,
    assignedPoints: Number(t.points),
    selfSL: 0,
    selfCL: 0,
    selfTD: 0,
    evalSL: 0,
    evalCL: 0,
    evalTD: 0,
    evidenceNote: '',
    evidenceFiles: [],
    evalNote: '',
  }));

  // 1. Điều chỉnh Trục T3 cho Giáo viên THPT (VT06_GV) theo đặc thù thực tế: GVCN / HSG / Phụ đạo
  if (resolvedCatalogId === 'VT06_GV') {
    const t301 = baseTasks.find((t) => t.code === 'GV3.01');
    const t302 = baseTasks.find((t) => t.code === 'GV3.02');
    const t303 = baseTasks.find((t) => t.code === 'GV3.03');
    const t304 = baseTasks.find((t) => t.code === 'GV3.04');
    const hasHSG = /HSG|IELTS|KHKT|STEM|Khởi nghiệp/i.test(staff.specialTask || '');
    if (staff.homeroom && t301 && t302 && t303 && t304) {
      t301.name = `Công tác Giáo viên chủ nhiệm lớp ${staff.homeroom}: Quản lý toàn diện sĩ số, nề nếp, rèn luyện và phối hợp CMHS lớp ${staff.homeroom}`;
      t301.assignedPoints = hasHSG ? 3.5 : 4.5;
      t302.assignedPoints = hasHSG ? 2.0 : 2.5;
      t303.assignedPoints = 1.5;
      t304.assignedPoints = hasHSG ? 3.0 : 1.5;
    } else if (!staff.homeroom && t301 && t302 && t303 && t304) {
      t301.name = 'Phối hợp GVCN quản lý nề nếp, chuyên cần học sinh các lớp giảng dạy và trao đổi thông tin với cha mẹ học sinh';
      t301.assignedPoints = 1.5;
      t302.assignedPoints = hasHSG ? 3.0 : 4.5;
      t303.assignedPoints = 2.0;
      t304.assignedPoints = hasHSG ? 3.5 : 2.0;
    }
  }

  // 2. Duy nhất Đ/c Hoàng Quốc Việt (id: 10) kiêm nhiệm CNTT & Chuyển đổi số toàn Trường (giữ chuẩn 70,00đ)
  if (staff.id === 10) {
    const cnttTasks = [
      {
        id: `t_${staff.id}_cntt_1`,
        axis: 'T1',
        code: 'CNTT1.02',
        name: 'Kiêm nhiệm duy nhất CNTT & Chuyển đổi số toàn Trường: Quản lý hạ tầng kỹ thuật CNTT, mạng, Website trường, vnEdu, CSDL ngành & học bạ số',
        qtyReq: '100% hệ thống CNTT & phần mềm thông suốt',
        qualReq: 'Duy trì ổn định, xử lý kịp thời sự cố kỹ thuật, dữ liệu đồng bộ 100%',
        deadline: 'Hằng ngày / Quý',
        evidenceHint: 'Nhật ký vận hành CNTT; Website trường; Báo cáo đối soát CSDL ngành & vnEdu',
        assignedPoints: 2.5,
        selfSL: 0,
        selfCL: 0,
        selfTD: 0,
        evalSL: 0,
        evalCL: 0,
        evalTD: 0,
        evidenceNote: '',
        evidenceFiles: [],
        evalNote: '',
      },
      {
        id: `t_${staff.id}_cntt_2`,
        axis: 'T3',
        code: 'CNTT3.01',
        name: 'Tổ chức tập huấn kỹ năng số, chữ ký số, khai thác phần mềm quản lý, AI & DVC trực tuyến cho 84 CBGVNV và học sinh toàn Trường',
        qtyReq: 'Tài liệu hướng dẫn + Các buổi tập huấn số',
        qualReq: '84 CBGVNV nắm vững thao tác ký số, nhập điểm, học bạ số',
        deadline: 'Học kỳ / Năm',
        evidenceHint: 'Tài liệu hướng dẫn kỹ thuật; Biên bản/danh sách tham dự tập huấn CNTT',
        assignedPoints: 1.5,
        selfSL: 0,
        selfCL: 0,
        selfTD: 0,
        evalSL: 0,
        evalCL: 0,
        evalTD: 0,
        evidenceNote: '',
        evidenceFiles: [],
        evalNote: '',
      },
    ];
    if (baseTasks.length > 0 && baseTasks[0].assignedPoints > 6) {
      baseTasks[0].assignedPoints = round2(baseTasks[0].assignedPoints - 2.5);
      baseTasks.splice(1, 0, cnttTasks[0]);
    }
    const tp303 = baseTasks.find((t) => t.code === 'TP3.03-CM');
    if (tp303 && tp303.assignedPoints >= 2.5) {
      tp303.assignedPoints = round2(tp303.assignedPoints - 1.5);
      baseTasks.push(cnttTasks[1]);
    }
  }

  return baseTasks;
};

const createDefaultOrgEval = (deptObj) => {
  const scores = {};
  ORG_CRITERIA_TC06.forEach((c) => {
    scores[c.code] = { selfLevel: 0, evalLevel: 0, evidenceCode: '' };
  });
  const baseTasks = deptObj?.id === 'VAN_PHONG' ? ORG_TASKS_VP : ORG_TASKS_CM;
  const taskTracking = {};
  baseTasks.forEach((t) => {
    taskTracking[t.code] = {
      resultText: '',
      percent: 0,
      onTime: true,
      exceeded: false,
      level: 0,
      evidenceCode: '',
    };
  });
  return {
    deptId: deptObj?.id || 'TOAN_TIN',
    deptName: deptObj?.name || 'Tổ Toán - Tin',
    scores,
    taskTracking,
    conditions: { onTime100: true, exceed30: false, fixedAllIssues: true },
    strengths: '',
    weaknesses: '',
    phtComment: '',
    summaryNote: '',
    approvals: { orgSelf: null, phtVerify: null, htApprove: null },
    approvedRank: '',
  };
};

const createInitialData = () => {
  const staffMap = {};
  INITIAL_STAFF_LIST.forEach((s) => {
    const fixedCatalogId = s.id === 25 ? 'VT11' : s.id === 46 ? 'VT12' : s.catalogId;
    const generalScores = {};
    GENERAL_CRITERIA_30.forEach((g) => {
      generalScores[g.id] = { self: 0, eval: 0 };
    });
    staffMap[s.id] = {
      ...s,
      catalogId: fixedCatalogId,
      password: '',
      quarters: {
        Q1: {
          tasks: buildDefaultTasksForStaff({ ...s, catalogId: fixedCatalogId }),
          approvals: { step1: null, step2: null, step3: null, step4: null },
        },
        Q2: {
          tasks: buildDefaultTasksForStaff({ ...s, catalogId: fixedCatalogId }),
          approvals: { step1: null, step2: null, step3: null, step4: null },
        },
        Q3: {
          tasks: buildDefaultTasksForStaff({ ...s, catalogId: fixedCatalogId }),
          approvals: { step1: null, step2: null, step3: null, step4: null },
        },
      },
      generalScores,
      annualReport: {
        strengths: '',
        weaknesses: '',
        direction: '',
        selfRank: 'HT tốt nhiệm vụ',
        evalComment: '',
        finalRank: '',
      },
    };
  });

  const orgEvaluations = {};
  DEPARTMENTS.forEach((d) => {
    orgEvaluations[d.id] = createDefaultOrgEval(d);
  });

  return {
    schoolName: 'TRƯỜNG THPT NAM TRỰC',
    schoolYear: '2026 - 2027',
    schoolExcellent25: false,
    gasUrl: DEFAULT_GAS_URL,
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
        action: 'Khởi tạo dữ liệu gốc 84 CBGVNV & Danh mục sản phẩm công việc chuẩn hóa năm học 2026 - 2027',
      },
    ],
  };
};

const normalizeAppData = (raw) => {
  const base = createInitialData();
  if (!raw || typeof raw !== 'object') return base;
  const mergedStaff = { ...base.staff };
  if (raw.staff && typeof raw.staff === 'object') {
    Object.keys(base.staff).forEach((idKey) => {
      const numId = Number(idKey);
      const saved = raw.staff[idKey];
      const fresh = base.staff[idKey];
      if (saved && typeof saved === 'object') {
        const fixQuarterTasks = (qKey) => {
          const savedTasks = saved.quarters?.[qKey]?.tasks;
          if (!Array.isArray(savedTasks) || savedTasks.length === 0) {
            return fresh.quarters[qKey].tasks;
          }
          // 1. Ép buộc Vũ Thị Minh Nguyệt (ID 25) phải dùng bộ đầu việc Thư viện (TV...), nếu dính GV/PT thì thay bằng chuẩn VT11
          if (numId === 25 && !savedTasks.some((t) => String(t.code || '').startsWith('TV'))) {
            return fresh.quarters[qKey].tasks;
          }
          // 2. Ép buộc Bùi Thu Hà (ID 46) phải dùng bộ đầu việc Thiết bị TN (TBT...)
          if (numId === 46 && !savedTasks.some((t) => String(t.code || '').startsWith('TBT'))) {
            return fresh.quarters[qKey].tasks;
          }
          // 3. Gỡ bỏ hoàn toàn đầu việc kiêm nhiệm CNTT nếu còn sót ở Đàm Thuý Vinh (9), Nguyễn Thị Ngọc (11), Nguyễn Thị Thanh (13)
          if ([9, 11, 13].includes(numId) && savedTasks.some((t) => String(t.code || '').startsWith('CNTT'))) {
            return fresh.quarters[qKey].tasks;
          }
          return savedTasks;
        };

        mergedStaff[idKey] = {
          ...fresh,
          dept: fresh.dept,
          role: fresh.role,
          code: fresh.code,
          group: fresh.group,
          catalogId: fresh.catalogId,
          teachingLoad: fresh.teachingLoad,
          specialTask: fresh.specialTask,
          password: typeof saved.password === 'string' ? saved.password : '',
          quarters: {
            Q1: {
              tasks: fixQuarterTasks('Q1'),
              approvals: { ...fresh.quarters.Q1.approvals, ...(saved.quarters?.Q1?.approvals || {}) },
            },
            Q2: {
              tasks: fixQuarterTasks('Q2'),
              approvals: { ...fresh.quarters.Q2.approvals, ...(saved.quarters?.Q2?.approvals || {}) },
            },
            Q3: {
              tasks: fixQuarterTasks('Q3'),
              approvals: { ...fresh.quarters.Q3.approvals, ...(saved.quarters?.Q3?.approvals || {}) },
            },
          },
          generalScores: { ...fresh.generalScores, ...(saved.generalScores || {}) },
          annualReport: { ...fresh.annualReport, ...(saved.annualReport || {}) },
        };
      }
    });
  }

  const mergedOrgs = {};
  DEPARTMENTS.forEach((d) => {
    const freshOrg = createDefaultOrgEval(d);
    const savedOrg = raw.orgEvaluations?.[d.id];
    if (savedOrg && typeof savedOrg === 'object') {
      mergedOrgs[d.id] = {
        ...freshOrg,
        ...savedOrg,
        deptId: d.id,
        deptName: d.name,
        scores: { ...freshOrg.scores, ...(savedOrg.scores || {}) },
        taskTracking: { ...freshOrg.taskTracking, ...(savedOrg.taskTracking || {}) },
        conditions: { ...freshOrg.conditions, ...(savedOrg.conditions || {}) },
        approvals: { ...freshOrg.approvals, ...(savedOrg.approvals || {}) },
      };
    } else {
      mergedOrgs[d.id] = freshOrg;
    }
  });

  return {
    ...base,
    schoolExcellent25: Boolean(raw.schoolExcellent25),
    gasUrl: typeof raw.gasUrl === 'string' && raw.gasUrl ? raw.gasUrl : DEFAULT_GAS_URL,
    staff: mergedStaff,
    orgEvaluations: mergedOrgs,
    auditLogs: Array.isArray(raw.auditLogs) && raw.auditLogs.length > 0 ? raw.auditLogs : base.auditLogs,
  };
};

// ============================================================================
// 6. CÁC HÀM TÍNH ĐIỂM KPI & PHÂN QUYỀN THEO QUY CHẾ NGÀY 26/11/2026
// ============================================================================
const calcTaskKPI = (task, mode = 'self') => {
  const sl = Number(mode === 'self' ? task.selfSL : task.evalSL) || 0;
  const cl = Number(mode === 'self' ? task.selfCL : task.evalCL) || 0;
  const td = Number(mode === 'self' ? task.selfTD : task.evalTD) || 0;
  const kpi = round2(sl * 0.2 + cl * 0.65 + td * 0.15);
  const pts = round2((Number(task.assignedPoints || 0) * kpi) / 100);
  return { kpi, pts };
};

const calcQuarterTotal = (tasks, mode = 'self') => {
  if (!Array.isArray(tasks)) return 0;
  return round2(tasks.reduce((sum, t) => sum + calcTaskKPI(t, mode).pts, 0));
};

const calcGeneralTotal = (generalScores, mode = 'self') => {
  if (!generalScores) return 0;
  return round2(
    GENERAL_CRITERIA_30.reduce((sum, g) => sum + (Number(generalScores[g.id]?.[mode]) || 0), 0)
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
  // Phó Hiệu trưởng (102, 103) trực tiếp chấm Tổ trưởng của các tổ được phân công phụ trách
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

// ============================================================================
// 7. XUẤT BIỂU MẪU WORD (.DOC) CHUẨN HÀNH CHÍNH & TÀI LIỆU HƯỚNG DẪN
// ============================================================================
const downloadWordHtml = (filename, title, htmlBody, landscape = false) => {
  const pageCss = landscape
    ? '@page Section1 { size: 29.7cm 21.0cm; margin: 1.5cm 1.5cm 1.5cm 1.5cm; mso-page-orientation: landscape; }'
    : '@page Section1 { size: 21.0cm 29.7cm; margin: 1.8cm 1.8cm 1.8cm 2.2cm; }';
  const fullHtml = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head><meta charset='utf-8'><title>${title}</title>
    <style>
      ${pageCss}
      div.Section1 { page: Section1; font-family: "Times New Roman", serif; font-size: 12pt; line-height: 1.35; }
      table { border-collapse: collapse; width: 100%; margin-top: 8px; margin-bottom: 10px; }
      th, td { border: 1px solid #000; padding: 5px 6px; vertical-align: middle; font-size: 11pt; }
      th { background-color: #f1f5f9; font-weight: bold; text-align: center; }
      table.no-border td, table.no-border th { border: none; }
      .center { text-align: center; }
      .right { text-align: right; }
      .bold { font-weight: bold; }
      .italic { font-style: italic; }
      h2, h3 { text-align: center; margin: 6px 0; }
    </style></head>
    <body><div class="Section1">${htmlBody}</div></body></html>`;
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

const getHeaderWordHtml = (formCode) => `
  <div class="right italic" style="font-size:11pt; margin-bottom:2px;"><b>${formCode}</b></div>
  <table class="no-border" style="margin-top:0; margin-bottom:6px;">
    <tr>
      <td style="width:45%; text-align:center; vertical-align:top;">
        <div style="font-size:11.5pt;">SỞ GIÁO DỤC VÀ ĐÀO TẠO TỈNH NINH BÌNH</div>
        <div class="bold" style="font-size:12pt;">TRƯỜNG THPT NAM TRỰC</div>
        <div>—————————</div>
      </td>
      <td style="width:55%; text-align:center; vertical-align:top;">
        <div class="bold" style="font-size:11.5pt;">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</div>
        <div class="bold" style="font-size:12pt;">Độc lập - Tự do - Hạnh phúc</div>
        <div>———————————————</div>
      </td>
    </tr>
  </table>`;

const fmtVN = (n) => (Number(n) || 0).toFixed(2).replace('.', ',');

const getQuarterRankShort = (score) => {
  const s = Number(score) || 0;
  if (s >= 63) return 'HTXS';
  if (s >= 49) return 'HTT';
  if (s >= 35) return 'HT';
  return 'KHT';
};

const getGeneralLevelLabel = (score, max) => {
  const s = Number(score) || 0;
  const m = Number(max) || 1;
  const ratio = s / m;
  if (ratio >= 0.99) return 'Tốt';
  if (ratio >= 0.74) return 'Khá';
  if (ratio >= 0.49) return 'Đạt';
  return 'Chưa đạt';
};

const exportUserManualWord = () => {
  const body = `
    ${getHeaderWordHtml('Kèm theo Quy chế số 243/QĐ-THPTNT')}
    <h2>TÀI LIỆU HƯỚNG DẪN SỬ DỤNG PHẦN MỀM</h2>
    <h3>HỆ THỐNG TIÊU CHÍ VÀ ĐÁNH GIÁ VIÊN CHỨC TRƯỜNG THPT NAM TRỰC (NĂM HỌC 2026 - 2027)</h3>
    <p><b>1. Địa chỉ truy cập:</b> https://kpi-thpt-nam-truc.vercel.app (Sử dụng trên máy tính hoặc điện thoại).</p>
    <p><b>2. Quy tắc đồng bộ Cloud Google Sheets (Bắt buộc):</b></p>
    <ul>
      <li><b>Đầu phiên làm việc:</b> Bấm nút <b>Tải từ Cloud</b> (góc trên bên phải) để lấy dữ liệu mới nhất.</li>
      <li><b>Cuối phiên làm việc:</b> Bấm nút <b>Đẩy lên Cloud</b> để lưu kết quả lên máy chủ Google Sheets của Trường.</li>
    </ul>
    <p><b>3. Hướng dẫn từng bước cho Giáo viên, Nhân viên hỗ trợ, HĐLĐ:</b></p>
    <ul>
      <li><b>Bước 1 (Đăng nhập):</b> Chọn Tổ chuyên môn / Tổ Văn phòng &rarr; Chọn Họ tên &rarr; Mật khẩu mặc định <b>123456</b> (nên bấm <b>Đổi MK</b> sau khi vào).</li>
      <li><b>Bước 2 (Nộp minh chứng trực tuyến):</b> Vào mục <b>2. KPI Quý</b> &rarr; Bấm nút <b>Nộp minh chứng trực tuyến</b> tại từng đầu việc để tải tệp hoặc dán đường dẫn vnEdu/Google Drive.</li>
      <li><b>Bước 3 (Tự chấm điểm Quý):</b> Nhập tỷ lệ <b>SL% / CL% / TĐ%</b> (90% = Đạt; 100% = Vượt yêu cầu) vào cột <i>Viên chức tự chấm</i> (hoặc xuất <b>BM 03</b> ra Word điền điểm rồi bấm <b>Nhập điểm từ file BM 03</b>).</li>
      <li><b>Bước 4 (Ký xác nhận duyệt):</b> Bấm <b>Xác nhận duyệt (Bước 1)</b> trên thanh phê duyệt và bấm <b>Đẩy lên Cloud</b>.</li>
      <li><b>Bước 5 (Cuối năm học):</b> Vào mục <b>3. Xếp loại Năm</b> chấm Tiêu chí chung (30đ — Biểu mẫu 07) và xuất <b>Biểu mẫu 01</b>.</li>
    </ul>
    <p><b>4. Hướng dẫn cho Tổ trưởng (07 Tổ):</b> Chấm điểm quý (cột <i>Người đánh giá chấm</i>) và Tiêu chí chung cuối năm cho toàn bộ Tổ phó, Giáo viên, Nhân viên, HĐLĐ thuộc tổ (riêng Tổ trưởng Ngữ văn & Hóa - Sinh không chấm 02 Phó Hiệu trưởng; Tổ trưởng Văn phòng quản lý & chấm điểm cả Nhân viên Thư viện Vũ Thị Minh Nguyệt và Thiết bị TN Bùi Thu Hà); tự chấm tổ tại mục <b>4. Đánh giá 07 Tổ (TC-06)</b>.</p>
    <p><b>5. Hướng dẫn cho Phó Hiệu trưởng & Hiệu trưởng:</b></p>
    <ul>
      <li><b>PHT Nguyễn Thị Nhàn:</b> Trực tiếp giao việc, chấm điểm 03 Tổ trưởng (Ngữ văn, Tiếng Anh, Văn phòng) và thẩm định Bước 3 + TC-06 của 03 tổ phụ trách.</li>
      <li><b>PHT Nguyễn Văn Nam:</b> Trực tiếp giao việc, chấm điểm 03 Tổ trưởng (Toán - Tin, Hóa - Sinh, Sử - Địa - TD) và thẩm định Bước 3 + TC-06 của 03 tổ phụ trách.</li>
      <li><b>Hiệu trưởng Đào Văn Duẩn:</b> Trực tiếp đánh giá 02 PHT và 07 Tổ trưởng; thẩm định Tổ Vật lý - CN; duyệt Bước 4 khóa sổ quý và ban hành <b>Biểu mẫu 06</b>, <b>Mẫu TC-05</b> toàn Trường.</li>
    </ul>`;
  downloadWordHtml('Tai_lieu_Huong_dan_Su_dung_KPI_THPT_Nam_Truc_2026_2027.doc', 'Hướng dẫn sử dụng KPI', body, false);
};

const exportAllCatalogsWord = () => {
  let sections = `
    ${getHeaderWordHtml('Ban hành kèm theo QĐ số 243/QĐ-THPTNT')}
    <h2>DANH MỤC SẢN PHẨM, CÔNG VIỆC THEO VỊ TRÍ VIỆC LÀM</h2>
    <h3>TRƯỜNG THPT NAM TRỰC — NĂM HỌC 2026 - 2027 (CHUẨN 06 TRỤC = 70,00 ĐIỂM)</h3>`;
  POSITION_CATALOGS.forEach((cat) => {
    const rows = cat.tasks
      .map(
        (t, i) => `
      <tr>
        <td class="center">${i + 1}</td>
        <td class="center bold">${t.code}</td>
        <td class="center">${t.axis}</td>
        <td>${t.name}</td>
        <td>${t.qtyReq}</td>
        <td class="center bold">${t.points.toFixed(2)}</td>
        <td>${t.deadline}</td>
        <td>${t.evidenceHint}</td>
      </tr>`
      )
      .join('');
    sections += `
      <h4 style="margin-top:14px; margin-bottom:4px;">${cat.title} (${cat.code})</h4>
      <table>
        <thead>
          <tr>
            <th style="width:4%">TT</th>
            <th style="width:10%">Mã SP</th>
            <th style="width:5%">Trục</th>
            <th style="width:33%">Nhiệm vụ cụ thể</th>
            <th style="width:14%">Sản phẩm đầu ra</th>
            <th style="width:7%">Điểm</th>
            <th style="width:11%">Thời hạn</th>
            <th style="width:16%">Minh chứng chủ yếu</th>
          </tr>
        </thead>
        <tbody>${rows}
          <tr><td colspan="5" class="right bold">TỔNG ĐIỂM SÁU TRỤC (T1: 25đ | T2: 10đ | T3: 10đ | T4: 10đ | T5: 8đ | T6: 7đ)</td><td class="center bold">70.00</td><td colspan="2"></td></tr>
        </tbody>
      </table>`;
  });
  downloadWordHtml('Danh_muc_Cong_viec_Vi_tri_viec_lam_THPT_Nam_Truc_2026_2027.doc', 'Danh mục vị trí việc làm', sections, true);
};

// ============================================================================
// 8. COMPONENT BẢO VỆ LỖI (ERROR BOUNDARY)
// ============================================================================
class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Lỗi hiển thị giao diện' };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-lg border border-red-200 max-w-md w-full p-6 text-center space-y-4">
            <AlertCircle className="w-12 h-12 text-red-600 mx-auto" />
            <h2 className="text-lg font-bold text-slate-800">Hệ thống đang khôi phục phiên làm việc</h2>
            <p className="text-sm text-slate-600">{this.state.message}</p>
            <button
              onClick={() => {
                localStorage.removeItem(SESSION_USER_KEY);
                window.location.reload();
              }}
              className="px-4 py-2.5 bg-blue-700 text-white rounded-xl font-semibold text-sm hover:bg-blue-800"
            >
              Quay lại màn hình Đăng nhập
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ============================================================================
// 9. ỨNG DỤNG CHÍNH: HỆ THỐNG TIÊU CHÍ VÀ ĐÁNH GIÁ VIÊN CHỨC THPT NAM TRỰC
// ============================================================================
function MainApp() {
  const [appData, setAppData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? normalizeAppData(JSON.parse(saved)) : createInitialData();
    } catch {
      return createInitialData();
    }
  });

  const [currentUserId, setCurrentUserId] = useState(() => {
    try {
      const savedId = localStorage.getItem(SESSION_USER_KEY);
      if (!savedId) return null;
      return savedId === 'ADMIN' ? 'ADMIN' : Number(savedId);
    } catch {
      return null;
    }
  });

  // Trạng thái màn hình đăng nhập
  const [loginDept, setLoginDept] = useState('ALL');
  const [loginUserId, setLoginUserId] = useState('3');
  const [loginPassword, setLoginPassword] = useState('123456');
  const [loginError, setLoginError] = useState('');

  // Điều hướng 7 Phân hệ
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedQuarter, setSelectedQuarter] = useState('Q1');
  const [selectedDeptFilter, setSelectedDeptFilter] = useState('ALL');
  const [selectedStaffId, setSelectedStaffId] = useState(3);
  const [selectedOrgId, setSelectedOrgId] = useState('TOAN_TIN');
  const [catalogPreviewId, setCatalogPreviewId] = useState('VT11');

  // Thông báo Toast & Modal
  const [toast, setToast] = useState(null);
  const [cloudLoading, setCloudLoading] = useState(false);
  const [evidenceModal, setEvidenceModal] = useState(null);
  const [bm03ImportModal, setBm03ImportModal] = useState(false);
  const [bm03PasteText, setBm03PasteText] = useState('');
  const [bm03ParsedPreview, setBm03ParsedPreview] = useState(null);
  const [bm07ImportModal, setBm07ImportModal] = useState(false);
  const [bm07PasteText, setBm07PasteText] = useState('');
  const [bm07ParsedPreview, setBm07ParsedPreview] = useState(null);
  const [tc06ImportModal, setTc06ImportModal] = useState(false);
  const [tc06PasteText, setTc06PasteText] = useState('');
  const [tc06ParsedPreview, setTc06ParsedPreview] = useState(null);
  const [orgSubTab, setOrgSubTab] = useState('tc06');
  const [passwordModal, setPasswordModal] = useState(false);
  const [pwForm, setPwForm] = useState({ oldPw: '', newPw: '', confirmPw: '' });

  // Bộ lọc Nhật ký Admin (Phân hệ 7)
  const [logDeptFilter, setLogDeptFilter] = useState('ALL');
  const [logUserFilter, setLogUserFilter] = useState('ALL');
  const [logFromDate, setLogFromDate] = useState('');
  const [logToDate, setLogToDate] = useState('');
  const [logSearch, setLogSearch] = useState('');

  // Bộ lọc Danh sách CBGVNV (Phân hệ 6)
  const [staffSearch, setStaffSearch] = useState('');
  const [staffFilterDept, setStaffFilterDept] = useState('ALL');
  const [staffFilterParty, setStaffFilterParty] = useState('ALL');
  const [staffFilterGroup, setStaffFilterGroup] = useState('ALL');

  const fileInputBm03Ref = useRef(null);
  const fileInputBm07Ref = useRef(null);
  const fileInputTc06Ref = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
    } catch (e) {
      console.error('Lỗi lưu localStorage:', e);
    }
  }, [appData]);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4000);
  };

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

  // Ghi nhật ký thao tác hệ thống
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

  // Tự động điền 123456 nếu tài khoản chưa đổi mật khẩu
  useEffect(() => {
    if (loginUserId === 'ADMIN') {
      setLoginPassword('123456');
      return;
    }
    const st = appData.staff[Number(loginUserId)];
    if (st && !st.password) {
      setLoginPassword('123456');
    } else {
      setLoginPassword('');
    }
  }, [loginUserId, appData.staff]);

  // Danh sách hiển thị ở Dropdown Đăng nhập
  const loginFilteredUsers = useMemo(() => {
    if (loginDept === 'ALL') return allStaffArray;
    return allStaffArray.filter((s) => s.dept === loginDept);
  }, [loginDept, allStaffArray]);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginError('');
    if (loginUserId === 'ADMIN') {
      if (loginPassword !== '123456' && loginPassword !== 'admin2026') {
        setLoginError('Mật khẩu Admin không chính xác (mặc định: 123456).');
        return;
      }
      setCurrentUserId('ADMIN');
      localStorage.setItem(SESSION_USER_KEY, 'ADMIN');
      appendLog({ id: 'ADMIN', name: 'Quản trị hệ thống (Admin)', dept: 'TOAN_TRUONG' }, 'Đăng nhập hệ thống');
      return;
    }
    const uid = Number(loginUserId);
    const st = appData.staff[uid];
    if (!st) {
      setLoginError('Vui lòng chọn đúng Họ và tên CBGVNV.');
      return;
    }
    const expectedPw = st.password ? st.password : '123456';
    if (loginPassword !== expectedPw) {
      setLoginError('Mật khẩu không chính xác. Nếu chưa đổi mật khẩu, vui lòng nhập: 123456');
      return;
    }
    setCurrentUserId(uid);
    localStorage.setItem(SESSION_USER_KEY, String(uid));
    setSelectedStaffId(uid);
    setSelectedDeptFilter(st.dept);
    if (st.dept) setSelectedOrgId(st.dept);
    appendLog(st, 'Đăng nhập hệ thống');
  };

  const handleLogout = () => {
    if (currentUser) {
      appendLog(currentUser, 'Đăng xuất khỏi hệ thống');
    }
    localStorage.removeItem(SESSION_USER_KEY);
    setCurrentUserId(null);
    setActiveTab('overview');
  };

  // ==========================================================================
  // XUẤT BIỂU MẪU WORD CHUẨN PHỤ LỤC 6 (BM 01–07) & PHỤ LỤC 5 (TC-01–TC-06)
  // ==========================================================================
  const calcStaffAnnualStats = (staffObj) => {
    const b1Self = calcQuarterTotal(staffObj.quarters.Q1.tasks, 'self');
    const b2Self = calcQuarterTotal(staffObj.quarters.Q2.tasks, 'self');
    const b3Self = calcQuarterTotal(staffObj.quarters.Q3.tasks, 'self');
    const b1 = calcQuarterTotal(staffObj.quarters.Q1.tasks, 'eval') || b1Self;
    const b2 = calcQuarterTotal(staffObj.quarters.Q2.tasks, 'eval') || b2Self;
    const b3 = calcQuarterTotal(staffObj.quarters.Q3.tasks, 'eval') || b3Self;
    const b6m = round2((b1 + b2) / 2);
    const bYearSelf = round2((b1Self + b2Self + b3Self) / 3);
    const bYear = round2((b1 + b2 + b3) / 3);

    const sumGroup = (prefix, mode) =>
      round2(
        GENERAL_CRITERIA_30.filter((g) => g.id.startsWith(prefix)).reduce(
          (acc, g) => acc + (Number(staffObj.generalScores?.[g.id]?.[mode]) || 0),
          0
        )
      );
    const a1Self = sumGroup('gc_1', 'self');
    const a2Self = sumGroup('gc_2', 'self');
    const a3Self = sumGroup('gc_3', 'self');
    const aSelf = round2(a1Self + a2Self + a3Self);
    const a1Eval = sumGroup('gc_1', 'eval') || a1Self;
    const a2Eval = sumGroup('gc_2', 'eval') || a2Self;
    const a3Eval = sumGroup('gc_3', 'eval') || a3Self;
    const aEval = round2(a1Eval + a2Eval + a3Eval);

    const totalSelf = round2(aSelf + bYearSelf);
    const totalEval = round2(aEval + bYear);
    const found = annualSummaryList.list.find((x) => x.id === staffObj.id);
    const finalRank = found?.finalRank || getRankLabel(totalEval, bYear, aEval, staffObj.quarters.Q1.tasks);
    return { b1Self, b2Self, b3Self, b1, b2, b3, b6m, bYearSelf, bYear, a1Self, a2Self, a3Self, aSelf, a1Eval, a2Eval, a3Eval, aEval, totalSelf, totalEval, finalRank };
  };

  // BIỂU MẪU 01 (A4 dọc): Phiếu xếp loại chất lượng viên chức (Phụ lục II NĐ 233/2026/NĐ-CP)
  const exportBM01Word = (staffObj) => {
    const deptName = DEPARTMENTS.find((d) => d.id === staffObj.dept)?.name || '';
    const st = calcStaffAnnualStats(staffObj);
    const condA = st.aEval >= 27;
    const t1Done = (staffObj.quarters.Q1.tasks || []).filter((t) => t.axis === 'T1').every((t) => calcTaskKPI(t, 'eval').kpi >= 90);
    const noKhtQ = st.b1 >= 35 && st.b2 >= 35 && st.b3 >= 35;
    const chk = (v) => (v ? '&#9745;' : '&#9744;');
    const rSelf = staffObj.annualReport?.selfRank || '';
    const html = `
      ${getHeaderWordHtml('Biểu mẫu 01')}
      <h2>PHIẾU XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC</h2>
      <div class="center italic" style="margin-bottom:8px;">Năm học 2026 - 2027 (năm đánh giá từ 01/9/2026 đến 31/5/2027)<br>(Theo mẫu tại Phụ lục II Nghị định số 233/2026/NĐ-CP)</div>
      <p style="margin:4px 0;"><b>Họ và tên:</b> ${staffObj.name}</p>
      <p style="margin:4px 0;"><b>Chức vụ, chức danh (vị trí việc làm, mã):</b> ${staffObj.role} (${staffObj.code})</p>
      <p style="margin:4px 0;"><b>Đơn vị công tác:</b> ${deptName} - Trường THPT Nam Trực</p>
      <p class="bold" style="margin-top:8px;">I. TỔNG HỢP KẾT QUẢ THEO DÕI, ĐÁNH GIÁ</p>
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
          <tr class="bold"><td class="center">1</td><td>Kết quả theo tiêu chí chung (Biểu mẫu 07)</td><td class="center">30</td><td class="center">${fmtVN(st.aSelf)}</td><td class="center">${fmtVN(st.aEval)}</td><td class="center">${fmtVN(st.aEval)}</td></tr>
          <tr><td></td><td>Nhóm 1. Phẩm chất chính trị, đạo đức; ý thức kỷ luật, kỷ cương</td><td class="center">10</td><td class="center">${fmtVN(st.a1Self)}</td><td class="center">${fmtVN(st.a1Eval)}</td><td class="center">${fmtVN(st.a1Eval)}</td></tr>
          <tr><td></td><td>Nhóm 2. Năng lực chuyên môn, nghiệp vụ; trách nhiệm; thái độ phục vụ; phối hợp</td><td class="center">10</td><td class="center">${fmtVN(st.a2Self)}</td><td class="center">${fmtVN(st.a2Eval)}</td><td class="center">${fmtVN(st.a2Eval)}</td></tr>
          <tr><td></td><td>Nhóm 3. Đổi mới, sáng tạo; dám nghĩ, dám làm, dám chịu trách nhiệm</td><td class="center">10</td><td class="center">${fmtVN(st.a3Self)}</td><td class="center">${fmtVN(st.a3Eval)}</td><td class="center">${fmtVN(st.a3Eval)}</td></tr>
          <tr class="bold"><td class="center">2</td><td>Kết quả theo tiêu chí kết quả thực hiện nhiệm vụ (B năm)</td><td class="center">70</td><td class="center">${fmtVN(st.bYearSelf)}</td><td class="center">${fmtVN(st.bYear)}</td><td class="center">${fmtVN(st.bYear)}</td></tr>
          <tr><td></td><td>Điểm B Quý I</td><td class="center">70</td><td class="center">${fmtVN(st.b1Self)}</td><td class="center">${fmtVN(st.b1)}</td><td class="center">${fmtVN(st.b1)}</td></tr>
          <tr><td></td><td>Điểm B Quý II</td><td class="center">70</td><td class="center">${fmtVN(st.b2Self)}</td><td class="center">${fmtVN(st.b2)}</td><td class="center">${fmtVN(st.b2)}</td></tr>
          <tr><td></td><td>Điểm B Quý III</td><td class="center">70</td><td class="center">${fmtVN(st.b3Self)}</td><td class="center">${fmtVN(st.b3)}</td><td class="center">${fmtVN(st.b3)}</td></tr>
          <tr class="bold"><td class="center">3</td><td>Tổng điểm theo dõi, đánh giá của năm (1 + 2)</td><td class="center">100</td><td class="center">${fmtVN(st.totalSelf)}</td><td class="center">${fmtVN(st.totalEval)}</td><td class="center">${fmtVN(st.totalEval)}</td></tr>
        </tbody>
      </table>
      <p style="margin:6px 0;"><b>4. Ưu điểm:</b> ${staffObj.annualReport?.strengths || '................................................................................................................................................'}</p>
      <p style="margin:6px 0;"><b>5. Hạn chế:</b> ${staffObj.annualReport?.weaknesses || '................................................................................................................................................'}</p>
      <p style="margin:6px 0;"><b>6. Điều kiện xếp loại hoàn thành xuất sắc nhiệm vụ</b> (khoản 1 Điều 25 Quy chế; khoản 2 Điều 11 Quy định số 227-QĐ/TW):<br>
      ${chk(condA)} A từ 27,00 và không có nội dung mức Đạt, Chưa đạt &nbsp;&nbsp; ${chk(t1Done)} 100% sản phẩm, công việc trục T1 hoàn thành<br>
      &#9744; Từ 30% sản phẩm, công việc vượt yêu cầu &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${chk(noKhtQ)} Không có quý không hoàn thành nhiệm vụ</p>
      <p class="bold" style="margin-top:8px;">II. VIÊN CHỨC TỰ ĐÁNH GIÁ, XẾP LOẠI CHẤT LƯỢNG</p>
      <p>${chk(rSelf.includes('xuất sắc'))} Hoàn thành xuất sắc nhiệm vụ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${chk(rSelf.includes('tốt'))} Hoàn thành tốt nhiệm vụ<br>
      ${chk(rSelf === 'Hoàn thành nhiệm vụ')} Hoàn thành nhiệm vụ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${chk(rSelf.includes('Không'))} Không hoàn thành nhiệm vụ</p>
      <p class="bold" style="margin-top:8px;">III. KẾT QUẢ XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC CỦA CẤP CÓ THẨM QUYỀN</p>
      <p>${chk(st.finalRank.includes('xuất sắc'))} Hoàn thành xuất sắc nhiệm vụ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${chk(st.finalRank.includes('tốt'))} Hoàn thành tốt nhiệm vụ<br>
      ${chk(st.finalRank === 'Hoàn thành nhiệm vụ')} Hoàn thành nhiệm vụ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${chk(st.finalRank.includes('Không'))} Không hoàn thành nhiệm vụ</p>
      <p class="bold" style="margin-top:8px;">IV. Ý KIẾN NHẬN XÉT CỦA CẤP CÓ THẨM QUYỀN VÀ ĐỀ XUẤT PHƯƠNG ÁN XỬ LÝ<sup>1</sup></p>
      <p>${staffObj.annualReport?.evalComment || '........................................................................................................................................................................'}</p>
      <table class="no-border" style="margin-top:14px;">
        <tr>
          <td class="center" style="width:45%;"><b>VIÊN CHỨC TỰ XẾP LOẠI</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br><br><b>${staffObj.name}</b></td>
          <td class="center" style="width:55%;"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br><b>CẤP CÓ THẨM QUYỀN XẾP LOẠI</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br><b>Đào Văn Duẩn</b></td>
        </tr>
      </table>
      <div class="italic" style="font-size:9.5pt; margin-top:8px;"><sup>1</sup> Việc đề xuất phương án xử lý căn cứ quy định tại Điều 16 Nghị định số 233/2026/NĐ-CP. Cột "Người đánh giá" do tổ trưởng (đối với tổ phó, viên chức) hoặc Hiệu trưởng (đối với Phó Hiệu trưởng, tổ trưởng) ghi; cấp có thẩm quyền xếp loại tại Trường là Hiệu trưởng.</div>`;
    downloadWordHtml(`BM01_Phieu_xep_loai_vien_chuc_${staffObj.name.replace(/\s+/g, '_')}.doc`, 'Biểu mẫu 01', html, false);
  };

  // BIỂU MẪU 02 (A4 ngang): Phiếu giao nhiệm vụ quý cho viên chức
  const exportBM02Word = (staffObj, qKey) => {
    const q = staffObj.quarters[qKey];
    const deptName = DEPARTMENTS.find((d) => d.id === staffObj.dept)?.name || '';
    const qNum = qKey.replace('Q', '');
    const qDates =
      qKey === 'Q1'
        ? 'từ ngày 01/9/2026 đến ngày 30/11/2026'
        : qKey === 'Q2'
        ? 'từ ngày 01/12/2026 đến ngày 28/02/2027'
        : 'từ ngày 01/3/2027 đến ngày 31/5/2027';
    const rows = q.tasks
      .map(
        (t, idx) => `
      <tr>
        <td class="center">${idx + 1}</td>
        <td class="center bold">${t.axis}</td>
        <td class="center bold">${t.code}</td>
        <td>${t.name}</td>
        <td>${t.qtyReq}</td>
        <td>${t.qualReq}</td>
        <td class="center">${t.deadline}</td>
        <td>${t.evidenceHint}</td>
        <td class="center bold">${fmtVN(t.assignedPoints)}</td>
      </tr>`
      )
      .join('');
    const html = `
      ${getHeaderWordHtml('Biểu mẫu 02')}
      <h2>PHIẾU GIAO NHIỆM VỤ QUÝ CHO VIÊN CHỨC</h2>
      <div class="center italic" style="margin-bottom:6px;">(Danh mục sản phẩm, công việc giao cho viên chức) - Quý ${qNum} Năm học 2026 - 2027, ${qDates}</div>
      <p style="margin:4px 0;"><b>Họ và tên:</b> ${staffObj.name} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Vị trí việc làm (mã):</b> ${staffObj.role} (${staffObj.code}) &nbsp;&nbsp;|&nbsp;&nbsp; <b>Tổ:</b> ${deptName}</p>
      <table>
        <thead>
          <tr>
            <th style="width:4%">TT</th>
            <th style="width:5%">Trục</th>
            <th style="width:9%">Mã SP-CV</th>
            <th style="width:28%">Tên sản phẩm, công việc</th>
            <th style="width:12%">Yêu cầu số lượng</th>
            <th style="width:14%">Yêu cầu chất lượng</th>
            <th style="width:9%">Thời hạn, mốc</th>
            <th style="width:12%">Minh chứng</th>
            <th style="width:7%">Điểm giao</th>
          </tr>
        </thead>
        <tbody>${rows}
          <tr class="bold"><td colspan="8" class="right">Tổng điểm giao của quý</td><td class="center">70,00</td></tr>
        </tbody>
      </table>
      <div class="italic" style="font-size:10.5pt;">Ghi chú: Thêm dòng cho đủ sản phẩm, công việc của từng trục; trục không phát sinh công việc thì ghi điểm chuyển sang trục nào; tổng điểm giao bằng 70 (Điều 16, 22 Quy chế).</div>
      <table class="no-border" style="margin-top:14px;">
        <tr>
          <td class="center" style="width:33%"><b>VIÊN CHỨC (nhận nhiệm vụ)</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br><b>${staffObj.name}</b></td>
          <td class="center" style="width:33%"><b>NGƯỜI GIAO NHIỆM VỤ</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br></td>
          <td class="center" style="width:34%"><i>Nam Trực, ngày ..... tháng ..... năm 2026</i><br><b>HIỆU TRƯỞNG (phê duyệt)</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br><b>Đào Văn Duẩn</b></td>
        </tr>
      </table>`;
    downloadWordHtml(`BM02_Phieu_giao_nhiem_vu_${qKey}_${staffObj.name.replace(/\s+/g, '_')}.doc`, 'Biểu mẫu 02', html, true);
  };

  // BIỂU MẪU 03 (A4 ngang): Bảng theo dõi và tính điểm quý của viên chức
  const exportBM03Word = (staffObj, qKey) => {
    const q = staffObj.quarters[qKey];
    const deptName = DEPARTMENTS.find((d) => d.id === staffObj.dept)?.name || '';
    const qNum = qKey.replace('Q', '');
    const rows = q.tasks
      .map((t, idx) => {
        const selfRes = calcTaskKPI(t, 'self');
        const evalRes = calcTaskKPI(t, 'eval');
        const evText = [t.evidenceNote, ...(t.evidenceFiles || []).map((f) => f.name)].filter(Boolean).join('; ');
        return `
        <tr>
          <td class="center">${idx + 1}</td>
          <td class="center">${t.axis}</td>
          <td class="center bold">${t.code}</td>
          <td>${t.name}</td>
          <td class="center bold">${fmtVN(t.assignedPoints)}</td>
          <td>${evText || '<i>Chưa cập nhật</i>'}</td>
          <td class="center">${t.selfSL || 0}</td>
          <td class="center">${t.selfCL || 0}</td>
          <td class="center">${t.selfTD || 0}</td>
          <td class="center bold">${fmtVN(selfRes.pts)}</td>
          <td class="center">${t.evalSL || 0}</td>
          <td class="center">${t.evalCL || 0}</td>
          <td class="center">${t.evalTD || 0}</td>
          <td class="center">${fmtVN(evalRes.kpi)}</td>
          <td class="center bold">${fmtVN(evalRes.pts)}</td>
        </tr>`;
      })
      .join('');
    const totalSelf = calcQuarterTotal(q.tasks, 'self');
    const totalEval = calcQuarterTotal(q.tasks, 'eval');
    const refScore = totalEval || totalSelf;
    const chk = (v) => (v ? '&#9745;' : '&#9744;');
    const html = `
      ${getHeaderWordHtml('Biểu mẫu 03')}
      <h2>BẢNG THEO DÕI VÀ TÍNH ĐIỂM QUÝ CỦA VIÊN CHỨC</h2>
      <div class="center italic" style="margin-bottom:6px;">Quý ${qNum} Năm học 2026 - 2027</div>
      <p style="margin:4px 0;"><b>Họ và tên:</b> ${staffObj.name} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Vị trí việc làm (mã):</b> ${staffObj.role} (${staffObj.code}) &nbsp;&nbsp;|&nbsp;&nbsp; <b>Tổ:</b> ${deptName}</p>
      <table>
        <thead>
          <tr>
            <th rowspan="2" style="width:3%">TT</th>
            <th rowspan="2" style="width:4%">Trục</th>
            <th rowspan="2" style="width:8%">Mã</th>
            <th rowspan="2" style="width:24%">Sản phẩm, công việc</th>
            <th rowspan="2" style="width:6%">Điểm giao</th>
            <th rowspan="2" style="width:15%">Kết quả thực hiện, minh chứng (cập nhật hằng tháng)</th>
            <th colspan="4">Viên chức tự chấm</th>
            <th colspan="5">Người đánh giá chấm</th>
          </tr>
          <tr>
            <th style="width:4%">SL (%)</th>
            <th style="width:4%">CL (%)</th>
            <th style="width:4%">TĐ (%)</th>
            <th style="width:6%">Điểm đạt</th>
            <th style="width:4%">SL (%)</th>
            <th style="width:4%">CL (%)</th>
            <th style="width:4%">TĐ (%)</th>
            <th style="width:5%">KPI (%)</th>
            <th style="width:6%">Điểm đạt</th>
          </tr>
        </thead>
        <tbody>${rows}
          <tr class="bold">
            <td colspan="4" class="right">Cộng (điểm B của quý)</td>
            <td class="center">70,00</td>
            <td></td>
            <td colspan="3" class="center">Tổng tự chấm:</td>
            <td class="center">${fmtVN(totalSelf)}</td>
            <td colspan="4" class="center">Tổng ĐG:</td>
            <td class="center">${fmtVN(totalEval)}</td>
          </tr>
        </tbody>
      </table>
      <div class="italic" style="font-size:10pt;">Cách tính (Điều 18 Quy chế): vượt yêu cầu 100%, đạt 90%, chưa đạt 90% × tỷ lệ đáp ứng; sửa nội dung chính: CL ≤ 70%; không có sản phẩm, minh chứng: KPI = 0. KPI = SL × 20% + CL × 65% + TĐ × 15%; Điểm đạt = Điểm giao × KPI ÷ 100.</div>
      <p style="margin:6px 0;"><b>Mức quý (Điều 24):</b> ${chk(refScore >= 63)} HTXS (từ 63) &nbsp;&nbsp; ${chk(refScore >= 49 && refScore < 63)} HTT (49 - dưới 63) &nbsp;&nbsp; ${chk(refScore >= 35 && refScore < 49)} HT (35 - dưới 49) &nbsp;&nbsp; ${chk(refScore < 35)} KHT (dưới 35). <b>Nhận xét:</b> ................................................................</p>
      <table class="no-border" style="margin-top:12px;">
        <tr>
          <td class="center" style="width:33%"><b>VIÊN CHỨC</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br><b>${staffObj.name}</b></td>
          <td class="center" style="width:33%"><b>NGƯỜI ĐÁNH GIÁ</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br></td>
          <td class="center" style="width:34%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br><b>HIỆU TRƯỞNG (phê duyệt)</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br><b>Đào Văn Duẩn</b></td>
        </tr>
      </table>`;
    downloadWordHtml(`BM03_Bang_theo_doi_tinh_diem_${qKey}_${staffObj.name.replace(/\s+/g, '_')}.doc`, 'Biểu mẫu 03', html, true);
  };

  // BIỂU MẪU 04 (A4 ngang): Bảng theo dõi điểm các kỳ và tổng hợp điểm năm (Theo từng Tổ)
  const exportBM04Word = (deptId) => {
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const members = allStaffArray.filter((s) => s.dept === deptObj.id && !s.isPrincipal);
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const rows = members
      .map((m, i) => {
        const st = calcStaffAnnualStats(m);
        const grp = m.group === 4 ? 'HĐ' : m.group;
        const qRanks = `${getQuarterRankShort(st.b1)} / ${getQuarterRankShort(st.b2)} / ${getQuarterRankShort(st.b3)}`;
        return `
        <tr>
          <td class="center">${i + 1}</td>
          <td class="bold">${m.name}</td>
          <td>${m.role} (${m.code})</td>
          <td class="center">${grp}</td>
          <td class="center">${fmtVN(st.b1)}</td>
          <td class="center">${fmtVN(st.b2)}</td>
          <td class="center">${fmtVN(st.b6m)}</td>
          <td class="center">${fmtVN(st.b3)}</td>
          <td class="center bold">${fmtVN(st.bYear)}</td>
          <td class="center">${fmtVN(st.aEval)}</td>
          <td class="center bold">${fmtVN(st.totalEval)}</td>
          <td class="center">${qRanks}</td>
        </tr>`;
      })
      .join('');
    const html = `
      ${getHeaderWordHtml('Biểu mẫu 04')}
      <h2>BẢNG THEO DÕI ĐIỂM CÁC KỲ VÀ TỔNG HỢP ĐIỂM NĂM</h2>
      <div class="center italic" style="margin-bottom:8px;">${deptObj.name} - Năm học 2026 - 2027</div>
      <table>
        <thead>
          <tr>
            <th style="width:4%">TT</th>
            <th style="width:17%">Họ và tên</th>
            <th style="width:22%">Vị trí việc làm (mã)</th>
            <th style="width:6%">Nhóm</th>
            <th style="width:6.5%">B Quý I</th>
            <th style="width:6.5%">B Quý II</th>
            <th style="width:7%">B 06 tháng</th>
            <th style="width:6.5%">B Quý III</th>
            <th style="width:6.5%">B năm</th>
            <th style="width:5.5%">A / 30</th>
            <th style="width:6.5%">Điểm năm</th>
            <th style="width:10%">Mức các quý (I/II/III)</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="italic" style="font-size:10.5pt;">Ghi chú: Danh sách theo QĐ số 158/QĐ-THPT NT (không gồm Hiệu trưởng); người được bổ nhiệm tổ trưởng, tổ phó: ghi Nhóm 1; HĐ: người lao động hợp đồng.</div>
      <table class="no-border" style="margin-top:14px;">
        <tr>
          <td style="width:60%"></td>
          <td class="center" style="width:40%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br><b>TỔ TRƯỞNG</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br><b>${headName}</b></td>
        </tr>
      </table>`;
    downloadWordHtml(`BM04_Theo_doi_diem_cac_ky_${deptObj.id}.doc`, 'Biểu mẫu 04', html, true);
  };

  // BIỂU MẪU 05 (A4 dọc): Biên bản họp nhận xét, đánh giá viên chức
  const exportBM05Word = (deptId) => {
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const members = allStaffArray.filter((s) => s.dept === deptObj.id && !s.isPrincipal);
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const rows = members
      .map((m, i) => {
        const st = calcStaffAnnualStats(m);
        return `
        <tr>
          <td class="center">${i + 1}</td>
          <td class="bold">${m.name}</td>
          <td class="center">${fmtVN(st.totalEval)}</td>
          <td class="center">${m.annualReport?.selfRank || 'HT tốt nhiệm vụ'}</td>
          <td>${m.annualReport?.evalComment || ''}</td>
          <td class="center">${st.finalRank}</td>
          <td class="center">.... / ${members.length}</td>
        </tr>`;
      })
      .join('');
    const html = `
      ${getHeaderWordHtml('Biểu mẫu 05')}
      <h2>BIÊN BẢN</h2>
      <div class="center bold" style="margin-bottom:8px;">Họp nhận xét, đánh giá viên chức năm học 2026 - 2027</div>
      <p style="margin:4px 0;">Thời gian: ...... giờ ...... ngày ...... tháng ...... năm 2027 ; địa điểm: Trường THPT Nam Trực</p>
      <p style="margin:4px 0;">Đơn vị họp: <b>${deptObj.name} - Trường THPT Nam Trực</b></p>
      <p style="margin:4px 0;">Chủ trì: <b>${headName}</b> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Chức vụ: Tổ trưởng</p>
      <p style="margin:4px 0;">Thư ký: .............................................. &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Chức vụ: ......................................</p>
      <p style="margin:4px 0;">Thành phần: tổng số ${members.length} người; có mặt ...... người; vắng ...... người (lý do: ..............................)</p>
      <p style="margin:4px 0;">Mời dự (nếu có): ........................................................................................................................</p>
      <h3 style="margin-top:10px;">NỘI DUNG</h3>
      <p style="margin:4px 0;">1. Chủ trì quán triệt mục đích, yêu cầu; thông báo kết quả điểm các quý của từng viên chức (Biểu mẫu 04).</p>
      <p style="margin:4px 0;">2. Từng viên chức trình bày báo cáo tự đánh giá, tự xếp loại (Biểu mẫu 01); các thành viên nhận xét, góp ý.</p>
      <p style="margin:4px 0;">3. Kết quả nhận xét, đề xuất:</p>
      <table>
        <thead>
          <tr>
            <th style="width:5%">TT</th>
            <th style="width:19%">Họ và tên</th>
            <th style="width:10%">Điểm năm</th>
            <th style="width:14%">Mức tự xếp loại</th>
            <th style="width:24%">Ý kiến nhận xét chủ yếu</th>
            <th style="width:15%">Mức đề xuất</th>
            <th style="width:13%">Biểu quyết (đồng ý / dự họp)</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <p style="margin:6px 0;">4. Ý kiến khác (nếu có): ...............................................................................................................</p>
      <p style="margin:6px 0;">Cuộc họp kết thúc lúc ...... giờ ...... cùng ngày. Biên bản được thông qua trước cuộc họp, các thành viên dự họp nhất trí ...... / ...... .</p>
      <table class="no-border" style="margin-top:14px;">
        <tr>
          <td class="center" style="width:50%"><b>THƯ KÝ</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br></td>
          <td class="center" style="width:50%"><b>CHỦ TRÌ</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br><b>${headName}</b></td>
        </tr>
      </table>`;
    downloadWordHtml(`BM05_Bien_ban_hop_danh_gia_${deptObj.id}.doc`, 'Biểu mẫu 05', html, false);
  };

  // BIỂU MẪU 06 (A4 ngang): Bảng tổng hợp kết quả xếp loại chất lượng viên chức toàn Trường
  const exportBM06Word = () => {
    const groupsConfig = [
      { id: 1, title: 'Nhóm 1: Phó Hiệu trưởng, tổ trưởng, tổ phó' },
      { id: 2, title: 'Nhóm 2: Giáo viên không giữ chức vụ quản lý' },
      { id: 3, title: 'Nhóm 3: Viên chức hỗ trợ không giữ chức vụ quản lý' },
      { id: 4, title: 'Người lao động hợp đồng (tổng hợp riêng, không tính tỷ lệ)' },
    ];
    let bodyRows = '';
    const quotaStats = {};
    groupsConfig.forEach((g) => {
      const listG = annualSummaryList.list.filter((x) => x.group === g.id);
      const n70 = listG.filter((x) => x.totalYear >= 70).length;
      const n90 = listG.filter((x) => x.totalYear >= 90).length;
      const nXS = listG.filter((x) => x.finalRank === 'Hoàn thành xuất sắc NV').length;
      quotaStats[g.id] = { n70, q20: Math.floor(n70 / 6), q25: Math.floor(n70 / 5), n90, nXS };
      bodyRows += `<tr><td colspan="10" class="bold" style="background-color:#e2e8f0;">${g.title} (${listG.length} người)</td></tr>`;
      listG.forEach((st, i) => {
        const dName = DEPARTMENTS.find((d) => d.id === st.dept)?.name || '';
        bodyRows += `
          <tr>
            <td class="center">${i + 1}</td>
            <td class="bold">${st.name}</td>
            <td>${st.role} (${st.code})</td>
            <td>${dName}</td>
            <td class="center bold">${fmtVN(st.totalYear)}</td>
            <td class="center">${st.annualReport?.selfRank || 'HT tốt nhiệm vụ'}</td>
            <td class="center">${st.finalRank}</td>
            <td class="center">${st.finalRank}</td>
            <td class="center bold">${st.finalRank}</td>
            <td class="center">${st.eligibleHTXS ? 'Đủ ĐK' : ''}</td>
          </tr>`;
      });
    });
    const noHT = annualSummaryList.list.filter((x) => x.group !== 0);
    const cXS = noHT.filter((x) => x.finalRank === 'Hoàn thành xuất sắc NV').length;
    const cT = noHT.filter((x) => x.finalRank === 'Hoàn thành tốt nhiệm vụ').length;
    const cHT = noHT.filter((x) => x.finalRank === 'Hoàn thành nhiệm vụ').length;
    const cKHT = noHT.filter((x) => x.finalRank === 'Không hoàn thành NV').length;
    const pct = (c) => (noHT.length ? ((c * 100) / noHT.length).toFixed(1).replace('.', ',') : '0,0');

    const html = `
      ${getHeaderWordHtml('Biểu mẫu 06')}
      <h2>BẢNG TỔNG HỢP KẾT QUẢ XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC</h2>
      <div class="center italic" style="margin-bottom:8px;">Năm học 2026 - 2027 (danh sách theo Quyết định số 158/QĐ-THPT NT, không gồm Hiệu trưởng)</div>
      <table>
        <thead>
          <tr>
            <th style="width:4%">TT</th>
            <th style="width:14%">Họ và tên</th>
            <th style="width:18%">Chức vụ / vị trí việc làm</th>
            <th style="width:12%">Tổ</th>
            <th style="width:7%">Điểm năm</th>
            <th style="width:9%">Mức tự xếp loại</th>
            <th style="width:9%">Người ĐG đề xuất</th>
            <th style="width:9%">Tập thể LĐ đề xuất</th>
            <th style="width:10%">Hiệu trưởng quyết định</th>
            <th style="width:8%">Đủ ĐK HTXS (QĐ 227)</th>
          </tr>
        </thead>
        <tbody>${bodyRows}</tbody>
      </table>
      <p class="bold" style="margin-top:10px;">Đối chiếu tỷ lệ hoàn thành xuất sắc nhiệm vụ theo nhóm (Điều 26 Quy chế)</p>
      <table>
        <thead>
          <tr>
            <th>Nhóm</th>
            <th>N (số người từ 70 điểm, không KHT)</th>
            <th>Số tối đa tỷ lệ 20% = [N ÷ 6]</th>
            <th>Số tối đa tỷ lệ 25% = [N ÷ 5] (khi Trường XS)</th>
            <th>Số người đạt từ 90 điểm</th>
            <th>Số được xếp xuất sắc</th>
          </tr>
        </thead>
        <tbody>
          ${[1, 2, 3]
            .map(
              (g) => `<tr>
            <td class="center bold">Nhóm ${g}</td>
            <td class="center">${quotaStats[g].n70}</td>
            <td class="center">${quotaStats[g].q20}</td>
            <td class="center">${quotaStats[g].q25}</td>
            <td class="center">${quotaStats[g].n90}</td>
            <td class="center bold">${quotaStats[g].nXS}</td>
          </tr>`
            )
            .join('')}
        </tbody>
      </table>
      <p style="margin:6px 0;"><b>Tổng hợp chung:</b> Hoàn thành xuất sắc: <b>${cXS}</b> người (${pct(cXS)}%); Hoàn thành tốt: <b>${cT}</b> người (${pct(cT)}%); Hoàn thành: <b>${cHT}</b> người (${pct(cHT)}%); Không hoàn thành: <b>${cKHT}</b> người (${pct(cKHT)}%); Không xếp loại: 0 người.</p>
      <table class="no-border" style="margin-top:14px;">
        <tr>
          <td class="center" style="width:50%"><b>NGƯỜI LẬP BẢNG</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br><b>Lê Thị Thịnh</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br><b>HIỆU TRƯỞNG</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br><b>Đào Văn Duẩn</b></td>
        </tr>
      </table>`;
    downloadWordHtml('BM06_Tong_hop_xep_loai_vien_chuc_toan_truong_THPT_Nam_Truc.doc', 'Biểu mẫu 06', html, true);
  };

  // BIỂU MẪU 07 (A4 dọc): Bảng chấm chi tiết tiêu chí chung của viên chức (30 điểm)
  const exportBM07Word = (staffObj) => {
    const deptName = DEPARTMENTS.find((d) => d.id === staffObj.dept)?.name || '';
    const st = calcStaffAnnualStats(staffObj);
    const groups = [
      { prefix: 'gc_1', title: 'Nhóm 1. Phẩm chất chính trị, phẩm chất đạo đức và ý thức kỷ luật, kỷ cương', max: 10, s: st.a1Self, e: st.a1Eval },
      { prefix: 'gc_2', title: 'Nhóm 2. Năng lực chuyên môn, nghiệp vụ; trách nhiệm; thái độ phục vụ; phối hợp', max: 10, s: st.a2Self, e: st.a2Eval },
      { prefix: 'gc_3', title: 'Nhóm 3. Đổi mới, sáng tạo; dám nghĩ, dám làm, dám chịu trách nhiệm', max: 10, s: st.a3Self, e: st.a3Eval },
    ];
    let rows = '';
    groups.forEach((grp) => {
      rows += `<tr class="bold" style="background-color:#f1f5f9;"><td colspan="2">${grp.title}</td><td class="center">${grp.max}</td><td></td><td class="center">${fmtVN(grp.s)}</td><td></td><td class="center">${fmtVN(grp.e)}</td></tr>`;
      GENERAL_CRITERIA_30.filter((g) => g.id.startsWith(grp.prefix)).forEach((g) => {
        const itemCode = g.name.match(/^(\d+\.[a-zđ]+)/i)?.[1] || g.name.split('.')[1]?.trim() || '';
        const cleanName = g.name.replace(/^\d+\.[a-zđ]+\.\s*/i, '');
        const sc = staffObj.generalScores?.[g.id] || { self: 0, eval: 0 };
        const hasEval = Number(sc.eval) > 0;
        rows += `
          <tr>
            <td class="center bold">${itemCode}</td>
            <td>${cleanName}</td>
            <td class="center">${g.max}</td>
            <td class="center">${Number(sc.self) > 0 ? getGeneralLevelLabel(sc.self, g.max) : ''}</td>
            <td class="center">${fmtVN(sc.self)}</td>
            <td class="center">${hasEval ? getGeneralLevelLabel(sc.eval, g.max) : ''}</td>
            <td class="center">${fmtVN(sc.eval)}</td>
          </tr>`;
      });
    });
    const html = `
      ${getHeaderWordHtml('Biểu mẫu 07')}
      <h2>BẢNG CHẤM CHI TIẾT TIÊU CHÍ CHUNG CỦA VIÊN CHỨC</h2>
      <div class="center italic" style="margin-bottom:8px;">Năm học 2026 - 2027</div>
      <p style="margin:4px 0;"><b>Họ và tên:</b> ${staffObj.name}</p>
      <p style="margin:4px 0;"><b>Vị trí việc làm:</b> ${staffObj.role} (${staffObj.code}) &nbsp;&nbsp;|&nbsp;&nbsp; <b>Tổ:</b> ${deptName}</p>
      <table>
        <thead>
          <tr>
            <th rowspan="2" style="width:7%">TT</th>
            <th rowspan="2" style="width:47%">Nội dung</th>
            <th rowspan="2" style="width:10%">Điểm tối đa</th>
            <th colspan="2">Viên chức tự chấm</th>
            <th colspan="2">Người đánh giá</th>
          </tr>
          <tr>
            <th style="width:9%">Mức</th>
            <th style="width:9%">Điểm</th>
            <th style="width:9%">Mức</th>
            <th style="width:9%">Điểm</th>
          </tr>
        </thead>
        <tbody>${rows}
          <tr class="bold"><td colspan="2" class="right">Cộng tiêu chí chung (A)</td><td class="center">30</td><td></td><td class="center">${fmtVN(st.aSelf)}</td><td></td><td class="center">${fmtVN(st.aEval)}</td></tr>
        </tbody>
      </table>
      <div class="italic" style="font-size:10pt;">Mức chấm theo Bảng 2.2 Phụ lục 2 (Tốt: 100%; Khá: 75%; Đạt: 50%; Chưa đạt: 0%); nội dung 3.a Nhóm 3 chấm theo Bảng 2.3 Phụ lục 2 (0 / 1 / 2 / 3 / 4 điểm). Ghi rõ minh chứng đối với các nội dung chấm dưới mức Tốt và nội dung 3.a Nhóm 3.</div>
      <table class="no-border" style="margin-top:14px;">
        <tr>
          <td class="center" style="width:50%"><b>VIÊN CHỨC</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br><b>${staffObj.name}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br><b>NGƯỜI ĐÁNH GIÁ</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br></td>
        </tr>
      </table>`;
    downloadWordHtml(`BM07_Bang_cham_tieu_chi_chung_${staffObj.name.replace(/\s+/g, '_')}.doc`, 'Biểu mẫu 07', html, false);
  };

  // HÀM TÍNH ĐIỂM TỔ CHUYÊN MÔN / VĂN PHÒNG (PHỤ LỤC 5)
  const calcOrgStats = (deptId) => {
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const orgEval = appData?.orgEvaluations?.[deptObj.id] || createDefaultOrgEval(deptObj);
    const sumByPrefix = (prefix, field) =>
      round2(
        ORG_CRITERIA_TC06.filter((c) => c.code.startsWith(prefix)).reduce(
          (acc, c) => acc + (c.max * (orgEval?.scores?.[c.code]?.[field] || 0)) / 4,
          0
        )
      );
    const a1S = sumByPrefix('A1', 'selfLevel');
    const a2S = sumByPrefix('A2', 'selfLevel');
    const a3S = sumByPrefix('A3', 'selfLevel');
    const aS = round2(a1S + a2S + a3S);
    const b1S = sumByPrefix('B1', 'selfLevel');
    const b2S = sumByPrefix('B2', 'selfLevel');
    const b3S = sumByPrefix('B3', 'selfLevel');
    const b4S = sumByPrefix('B4', 'selfLevel');
    const bS = round2(b1S + b2S + b3S + b4S);
    const totalS = round2(aS + bS);

    const a1E = sumByPrefix('A1', 'evalLevel') || a1S;
    const a2E = sumByPrefix('A2', 'evalLevel') || a2S;
    const a3E = sumByPrefix('A3', 'evalLevel') || a3S;
    const aE = round2(a1E + a2E + a3E);
    const b1E = sumByPrefix('B1', 'evalLevel') || b1S;
    const b2E = sumByPrefix('B2', 'evalLevel') || b2S;
    const b3E = sumByPrefix('B3', 'evalLevel') || b3S;
    const b4E = sumByPrefix('B4', 'evalLevel') || b4S;
    const bE = round2(b1E + b2E + b3E + b4E);
    const totalE = round2(aE + bE);
    const rank =
      totalE >= 90 && orgEval?.conditions?.onTime100 && orgEval?.conditions?.exceed30 && orgEval?.conditions?.fixedAllIssues
        ? 'Hoàn thành xuất sắc NV'
        : totalE >= 70
        ? 'Hoàn thành tốt nhiệm vụ'
        : totalE >= 50
        ? 'Hoàn thành nhiệm vụ'
        : 'Không hoàn thành NV';
    return { a1S, a2S, a3S, aS, b1S, b2S, b3S, b4S, bS, totalS, a1E, a2E, a3E, aE, b1E, b2E, b3E, b4E, bE, totalE, rank };
  };

  // MẪU TC-01 (A4 ngang): Danh mục nhiệm vụ, sản phẩm giao cho tổ (Tổ CM / Tổ Văn phòng)
  const exportTC01Word = (deptId) => {
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const isVP = deptObj.id === 'VAN_PHONG';
    const tasks = isVP ? ORG_TASKS_VP : ORG_TASKS_CM;
    const rows = tasks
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
        <td class="center">${t.p25}</td>
        <td class="center">${t.p30}</td>
      </tr>`
      )
      .join('');
    const html = `
      ${getHeaderWordHtml(`Mẫu TC-01 (${isVP ? 'Tổ Văn phòng' : 'tổ chuyên môn'})`)}
      <h2>DANH MỤC NHIỆM VỤ, SẢN PHẨM GIAO CHO TỔ</h2>
      <div class="center italic" style="margin-bottom:6px;">Năm học 2026 - 2027 (năm đánh giá: từ 01/9/2026 đến 31/5/2027)</div>
      <p style="margin:4px 0;"><b>${isVP ? 'Tổ' : 'Tổ chuyên môn'}:</b> ${deptObj.name} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <b>Tổ trưởng:</b> ${headName}</p>
      <p style="margin:4px 0;">Cột điểm áp dụng cho B1.1: &nbsp;&nbsp; &#9744; Cột 30 điểm (không có nhiệm vụ đột xuất) &nbsp;&nbsp;&nbsp;&nbsp; &#9745; Cột 25 điểm (có nhiệm vụ đột xuất, B1.2 = 05 điểm)</p>
      <table>
        <thead>
          <tr>
            <th style="width:4%">TT</th>
            <th style="width:7%">Mã</th>
            <th style="width:23%">Nhiệm vụ</th>
            <th style="width:20%">Sản phẩm, kết quả</th>
            <th style="width:11%">Chỉ tiêu cụ thể của tổ</th>
            <th style="width:8%">Thời hạn</th>
            <th style="width:9%">Minh chứng</th>
            <th style="width:8%">Người phụ trách</th>
            <th style="width:5%">Cột 25</th>
            <th style="width:5%">Cột 30</th>
          </tr>
        </thead>
        <tbody>${rows}
          <tr><td class="center">13</td><td class="center bold">B1.2</td><td>Nhiệm vụ đột xuất được giao bằng văn bản (nếu có; chỉ áp dụng khi dùng cột 25)</td><td>Theo văn bản giao</td><td></td><td></td><td></td><td></td><td class="center">5</td><td class="center">-</td></tr>
          <tr class="bold"><td colspan="8" class="right">Cộng điểm B1</td><td class="center">30</td><td class="center">30</td></tr>
        </tbody>
      </table>
      <div class="italic" style="font-size:10pt;">Ghi chú: Hiệu trưởng cụ thể hóa chỉ tiêu, thời hạn, minh chứng của từng nhiệm vụ; nhiệm vụ không thuộc phạm vi của tổ thì gạch bỏ và phân bổ điểm cho nhiệm vụ phù hợp. Tiêu chí A, B2, B3, B4 chấm theo Phụ lục 1 Quy chế.</div>
      <table class="no-border" style="margin-top:12px;">
        <tr>
          <td class="center" style="width:50%"><b>TỔ TRƯỞNG</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br><b>${headName}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2026</i><br><b>HIỆU TRƯỞNG</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br><b>Đào Văn Duẩn</b></td>
        </tr>
      </table>`;
    downloadWordHtml(`TC01_Danh_muc_nhiem_vu_giao_${deptObj.id}.doc`, 'Mẫu TC-01', html, true);
  };

  // MẪU TC-02 (A4 dọc): Bản tự đánh giá, đề xuất mức xếp loại chất lượng của tổ
  const exportTC02Word = (deptId) => {
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const orgEval = appData?.orgEvaluations?.[deptObj.id] || createDefaultOrgEval(deptObj);
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const phtName = allStaffArray.find((s) => s.id === deptObj.phtId)?.name || '';
    const st = calcOrgStats(deptObj.id);
    const chk = (v) => (v ? '&#9745;' : '&#9744;');
    const html = `
      ${getHeaderWordHtml('Mẫu TC-02')}
      <h2>BẢN TỰ ĐÁNH GIÁ, ĐỀ XUẤT MỨC XẾP LOẠI CHẤT LƯỢNG CỦA TỔ</h2>
      <div class="center italic" style="margin-bottom:8px;">Năm học 2026 - 2027</div>
      <p style="margin:4px 0;"><b>Tổ:</b> ${deptObj.name} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <b>Tổ trưởng:</b> ${headName}</p>
      <p class="bold" style="margin-top:8px;">I. KẾT QUẢ TỰ CHẤM ĐIỂM (chi tiết tại Mẫu TC-06)</p>
      <table>
        <thead>
          <tr><th style="width:8%">Mã</th><th style="width:46%">Nội dung</th><th style="width:12%">Điểm tối đa</th><th style="width:12%">Tổ tự chấm</th><th style="width:12%">Thẩm định</th><th style="width:10%">Ghi chú</th></tr>
        </thead>
        <tbody>
          <tr><td class="center bold">A1</td><td>Chấp hành chủ trương, pháp luật, chỉ đạo; kế hoạch, thích ứng</td><td class="center">10</td><td class="center">${fmtVN(st.a1S)}</td><td class="center">${fmtVN(st.a1E)}</td><td></td></tr>
          <tr><td class="center bold">A2</td><td>Quản lý tổ chức, nhân lực; môi trường; phối hợp, kỷ cương</td><td class="center">10</td><td class="center">${fmtVN(st.a2S)}</td><td class="center">${fmtVN(st.a2E)}</td><td></td></tr>
          <tr><td class="center bold">A3</td><td>Cải cách hành chính, CNTT, chuyển đổi số; khắc phục hạn chế</td><td class="center">10</td><td class="center">${fmtVN(st.a3S)}</td><td class="center">${fmtVN(st.a3E)}</td><td></td></tr>
          <tr class="bold"><td class="center">A</td><td>Cộng tiêu chí chung</td><td class="center">30</td><td class="center">${fmtVN(st.aS)}</td><td class="center">${fmtVN(st.aE)}</td><td></td></tr>
          <tr><td class="center bold">B1</td><td>Kết quả thực hiện nhiệm vụ được giao (B1.1 + B1.2)</td><td class="center">30</td><td class="center">${fmtVN(st.b1S)}</td><td class="center">${fmtVN(st.b1E)}</td><td></td></tr>
          <tr><td class="center bold">B2</td><td>Chất lượng sản phẩm, kết quả công việc</td><td class="center">20</td><td class="center">${fmtVN(st.b2S)}</td><td class="center">${fmtVN(st.b2E)}</td><td></td></tr>
          <tr><td class="center bold">B3</td><td>Sử dụng điều kiện làm việc; phối hợp</td><td class="center">10</td><td class="center">${fmtVN(st.b3S)}</td><td class="center">${fmtVN(st.b3E)}</td><td></td></tr>
          <tr><td class="center bold">B4</td><td>Đổi mới hoạt động chuyên môn, nghiệp vụ</td><td class="center">10</td><td class="center">${fmtVN(st.b4S)}</td><td class="center">${fmtVN(st.b4E)}</td><td></td></tr>
          <tr class="bold"><td class="center">B</td><td>Cộng tiêu chí kết quả thực hiện nhiệm vụ</td><td class="center">70</td><td class="center">${fmtVN(st.bS)}</td><td class="center">${fmtVN(st.bE)}</td><td></td></tr>
          <tr class="bold" style="background-color:#f1f5f9;"><td></td><td>TỔNG ĐIỂM (A + B)</td><td class="center">100</td><td class="center">${fmtVN(st.totalS)}</td><td class="center">${fmtVN(st.totalE)}</td><td></td></tr>
        </tbody>
      </table>
      <p class="bold" style="margin-top:8px;">II. ĐIỀU KIỆN XẾP LOẠI</p>
      <p style="margin:3px 0;">1. Tổng số nhiệm vụ được giao: 12 ; đúng hạn: ${orgEval.conditions?.onTime100 ? '12 (100%)' : '...... (......%)'} ; chậm tiến độ: ${orgEval.conditions?.onTime100 ? '0 (0%)' : '...... (......%)'}</p>
      <p style="margin:3px 0;">2. Số nhiệm vụ hoàn thành vượt mức: ${orgEval.conditions?.exceed30 ? '≥ 4 (≥ 30%)' : '...... (......%'} ; điều kiện mức xuất sắc: từ 30%)</p>
      <p style="margin:3px 0;">3. Hạn chế được chỉ ra trong năm: ...... ; đã khắc phục: ${orgEval.conditions?.fixedAllIssues ? '100%' : '......'} ; chưa khắc phục: ${orgEval.conditions?.fixedAllIssues ? '0' : '......'}</p>
      <p style="margin:6px 0;"><b>III. ƯU ĐIỂM:</b> ${orgEval.strengths || '................................................................................................................................................'}</p>
      <p style="margin:6px 0;"><b>Hạn chế, nguyên nhân và biện pháp khắc phục:</b> ${orgEval.weaknesses || '..........................................................................................'}</p>
      <p class="bold" style="margin-top:8px;">IV. TỔ ĐỀ XUẤT MỨC XẾP LOẠI (họp ngày ....../....../2027; tổ có ...... thành viên, dự họp ......, đồng ý ......)</p>
      <p>${chk(st.rank.includes('xuất sắc'))} Hoàn thành xuất sắc nhiệm vụ &nbsp;&nbsp; ${chk(st.rank.includes('tốt'))} Hoàn thành tốt nhiệm vụ &nbsp;&nbsp; ${chk(st.rank === 'Hoàn thành nhiệm vụ')} Hoàn thành nhiệm vụ &nbsp;&nbsp; ${chk(st.rank.includes('Không'))} Không hoàn thành</p>
      <p class="bold" style="margin-top:8px;">V. Ý KIẾN THẨM ĐỊNH CỦA PHÓ HIỆU TRƯỞNG PHỤ TRÁCH:</p>
      <p>${orgEval.phtComment || '........................................................................................................................................................................'}</p>
      <table class="no-border" style="margin-top:14px;">
        <tr>
          <td class="center" style="width:50%"><b>TỔ TRƯỞNG</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br><b>${headName}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br><b>PHÓ HIỆU TRƯỞNG PHỤ TRÁCH</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br><b>${phtName}</b></td>
        </tr>
      </table>`;
    downloadWordHtml(`TC02_Ban_tu_danh_gia_${deptObj.id}.doc`, 'Mẫu TC-02', html, false);
  };

  // MẪU TC-03 (A4 ngang): Sổ theo dõi kết quả thực hiện nhiệm vụ của tổ
  const exportTC03Word = (deptId) => {
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const phtName = allStaffArray.find((s) => s.id === deptObj.phtId)?.name || '';
    const tasks = deptObj.id === 'VAN_PHONG' ? ORG_TASKS_VP : ORG_TASKS_CM;
    const rows = tasks
      .map(
        (t, i) => `
      <tr>
        <td class="center">${i + 1}</td>
        <td class="center bold">${t.code}</td>
        <td>${t.name}</td>
        <td>${t.product}</td>
        <td></td>
        <td class="center"></td>
        <td class="center"></td>
        <td class="center"></td>
        <td class="center"></td>
        <td class="center"></td>
        <td></td>
      </tr>`
      )
      .join('');
    const html = `
      ${getHeaderWordHtml('Mẫu TC-03')}
      <h2>SỔ THEO DÕI KẾT QUẢ THỰC HIỆN NHIỆM VỤ CỦA TỔ</h2>
      <div class="center italic" style="margin-bottom:6px;">Năm học 2026 - 2027</div>
      <p style="margin:4px 0;"><b>Tổ:</b> ${deptObj.name} ; cập nhật đến hết tháng ...... năm 20......</p>
      <table>
        <thead>
          <tr>
            <th style="width:3%">TT</th>
            <th style="width:6%">Mã</th>
            <th style="width:22%">Nhiệm vụ</th>
            <th style="width:18%">Chỉ tiêu, thời hạn được giao</th>
            <th style="width:13%">Kết quả lũy kế</th>
            <th style="width:6%">Tỷ lệ HT (%)</th>
            <th style="width:7%">Đúng hạn / Chậm</th>
            <th style="width:5%">Vượt mức (✓)</th>
            <th style="width:6%">Mức chấm (0-4)</th>
            <th style="width:7%">Mã MC (TC-04)</th>
            <th style="width:7%">Ghi chú</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="italic" style="font-size:10pt;">Ghi chú: Tổ trưởng cập nhật chậm nhất ngày làm việc cuối cùng của mỗi tháng; báo cáo Phó Hiệu trưởng phụ trách nhiệm vụ chậm tiến độ hoặc có nguy cơ không đạt chỉ tiêu.</div>
      <table class="no-border" style="margin-top:12px;">
        <tr>
          <td class="center" style="width:50%"><b>TỔ TRƯỞNG</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br><b>${headName}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br><b>PHÓ HIỆU TRƯỞNG PHỤ TRÁCH (kiểm tra)</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br><b>${phtName}</b></td>
        </tr>
      </table>`;
    downloadWordHtml(`TC03_So_theo_doi_nhiem_vu_${deptObj.id}.doc`, 'Mẫu TC-03', html, true);
  };

  // MẪU TC-04 (A4 ngang): Danh mục minh chứng đánh giá, xếp loại tổ
  const exportTC04Word = (deptId) => {
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const blankRows = Array.from({ length: 12 })
      .map(
        (_, i) => `
      <tr>
        <td class="center">${i + 1}</td>
        <td></td><td></td><td></td><td></td><td></td><td></td>
      </tr>`
      )
      .join('');
    const html = `
      ${getHeaderWordHtml('Mẫu TC-04')}
      <h2>DANH MỤC MINH CHỨNG ĐÁNH GIÁ, XẾP LOẠI TỔ</h2>
      <div class="center italic" style="margin-bottom:6px;">Năm học 2026 - 2027</div>
      <p style="margin:4px 0;"><b>Tổ:</b> ${deptObj.name}</p>
      <table>
        <thead>
          <tr>
            <th style="width:5%">TT</th>
            <th style="width:14%">Mã minh chứng</th>
            <th style="width:27%">Tên minh chứng (văn bản, sản phẩm, dữ liệu)</th>
            <th style="width:13%">Số, ngày / thời điểm</th>
            <th style="width:17%">Nơi lưu (đường dẫn, hồ sơ)</th>
            <th style="width:14%">Dùng cho tiêu chí, nhiệm vụ</th>
            <th style="width:10%">Ghi chú</th>
          </tr>
        </thead>
        <tbody>${blankRows}</tbody>
      </table>
      <div class="italic" style="font-size:10pt;">Quy ước mã minh chứng: [ký hiệu tổ]-[mã tiêu chí hoặc nhiệm vụ]-[số thứ tự]; ví dụ: VP-VP02-03, CM-A2.5-01. Một minh chứng gốc có thể dùng cho nhiều tiêu chí, ghi rõ nội dung đối chiếu.</div>
      <table class="no-border" style="margin-top:12px;">
        <tr>
          <td style="width:60%"></td>
          <td class="center" style="width:40%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br><b>TỔ TRƯỞNG</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br><b>${headName}</b></td>
        </tr>
      </table>`;
    downloadWordHtml(`TC04_Danh_muc_minh_chung_${deptObj.id}.doc`, 'Mẫu TC-04', html, true);
  };

  // MẪU TC-05 (A4 ngang): Bảng tổng hợp kết quả đánh giá, công nhận xếp loại 07 tổ
  const exportTC05Word = () => {
    const statsList = DEPARTMENTS.map((d) => ({ dept: d, st: calcOrgStats(d.id) }));
    const rows = statsList
      .map(
        ({ dept, st }, i) => `
      <tr>
        <td class="center">${i + 1}</td>
        <td class="bold">${dept.name}</td>
        <td class="center">${fmtVN(st.aE)}</td>
        <td class="center">${fmtVN(st.bE)}</td>
        <td class="center bold">${fmtVN(st.totalE)}</td>
        <td class="center">100%</td>
        <td class="center">${appData.orgEvaluations[dept.id]?.conditions?.exceed30 ? '≥ 30%' : ''}</td>
        <td class="center">${st.totalE >= 90 ? 'Có' : 'Không'}</td>
        <td class="center">${st.rank}</td>
        <td class="center">${st.rank}</td>
        <td class="center bold">${st.rank}</td>
      </tr>`
      )
      .join('');
    const nGood = statsList.filter((x) => x.st.totalE >= 70).length;
    const html = `
      ${getHeaderWordHtml('Mẫu TC-05')}
      <h2>BẢNG TỔNG HỢP KẾT QUẢ ĐÁNH GIÁ, CÔNG NHẬN XẾP LOẠI CÁC TỔ</h2>
      <div class="center italic" style="margin-bottom:8px;">Năm học 2026 - 2027</div>
      <table>
        <thead>
          <tr>
            <th style="width:4%">TT</th>
            <th style="width:20%">Tổ</th>
            <th style="width:7%">A / 30</th>
            <th style="width:7%">B / 70</th>
            <th style="width:8%">Tổng / 100</th>
            <th style="width:8%">Tỷ lệ NV đúng hạn (%)</th>
            <th style="width:8%">Tỷ lệ NV vượt mức (%)</th>
            <th style="width:8%">Đủ ĐK mức XS (Có/Không)</th>
            <th style="width:10%">Tổ đề xuất</th>
            <th style="width:10%">Tập thể LĐ đề xuất</th>
            <th style="width:10%">Hiệu trưởng công nhận</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <p style="margin:6px 0;"><b>Đối chiếu tỷ lệ (Điều 11 Quy chế):</b> Trường có 07 tổ; số tổ đạt mức hoàn thành tốt nhiệm vụ trở lên N = <b>${nGood}</b> ; số tổ hoàn thành xuất sắc nhiệm vụ tối đa: <b>01 tổ</b> (cả khi áp dụng tỷ lệ 20% hoặc 25%).</p>
      <p style="margin:6px 0;"><b>Tổng hợp:</b> Hoàn thành xuất sắc: ...... tổ; Hoàn thành tốt: ...... tổ; Hoàn thành: ...... tổ; Không hoàn thành: ...... tổ.</p>
      <table class="no-border" style="margin-top:14px;">
        <tr>
          <td class="center" style="width:50%"><b>NGƯỜI TỔNG HỢP</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br><b>Lê Thị Thịnh</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br><b>HIỆU TRƯỞNG</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br><b>Đào Văn Duẩn</b></td>
        </tr>
      </table>`;
    downloadWordHtml('TC05_Tong_hop_xep_loai_07_To_THPT_Nam_Truc.doc', 'Mẫu TC-05', html, true);
  };

  // MẪU TC-06 (A4 dọc): Bảng chấm chi tiết các tiêu chí của tổ
  const exportTC06Word = (deptId) => {
    const deptObj = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
    const orgEval = appData?.orgEvaluations?.[deptObj.id] || createDefaultOrgEval(deptObj);
    const headName = allStaffArray.find((s) => s.id === deptObj.headId)?.name || '';
    const phtName = allStaffArray.find((s) => s.id === deptObj.phtId)?.name || '';
    const st = calcOrgStats(deptObj.id);
    const renderRows = (codes) =>
      ORG_CRITERIA_TC06.filter((c) => codes.some((p) => c.code.startsWith(p)))
        .map((c) => {
          const sc = orgEval?.scores?.[c.code] || { selfLevel: 0, evalLevel: 0, evidenceCode: '' };
          const sPts = (c.max * sc.selfLevel) / 4;
          const eLv = sc.evalLevel || sc.selfLevel;
          const ePts = (c.max * eLv) / 4;
          return `
          <tr>
            <td class="center bold">${c.code}</td>
            <td>${c.name}</td>
            <td class="center">${c.max}</td>
            <td class="center">${sc.selfLevel}</td>
            <td class="center">${fmtVN(sPts)}</td>
            <td class="center">${eLv}</td>
            <td class="center">${fmtVN(ePts)}</td>
            <td class="center">${sc.evidenceCode || ''}</td>
          </tr>`;
        })
        .join('');

    const html = `
      ${getHeaderWordHtml('Mẫu TC-06')}
      <h2>BẢNG CHẤM CHI TIẾT CÁC TIÊU CHÍ CỦA TỔ</h2>
      <div class="center italic" style="margin-bottom:6px;">Năm học 2026 - 2027</div>
      <p style="margin:4px 0;"><b>Tổ:</b> ${deptObj.name}</p>
      <table>
        <thead>
          <tr>
            <th rowspan="2" style="width:7%">Mã</th>
            <th rowspan="2" style="width:45%">Tiêu chí</th>
            <th rowspan="2" style="width:8%">Điểm tối đa</th>
            <th colspan="2">Tổ tự chấm</th>
            <th colspan="2">Thẩm định</th>
            <th rowspan="2" style="width:12%">Mã minh chứng</th>
          </tr>
          <tr>
            <th style="width:7%">Mức (0-4)</th>
            <th style="width:7%">Điểm</th>
            <th style="width:7%">Mức (0-4)</th>
            <th style="width:7%">Điểm</th>
          </tr>
        </thead>
        <tbody>
          <tr class="bold" style="background-color:#f1f5f9;"><td class="center">A1</td><td>Chấp hành chủ trương, pháp luật, chỉ đạo; kế hoạch phát triển và khả năng thích ứng</td><td class="center">10</td><td></td><td class="center">${fmtVN(st.a1S)}</td><td></td><td class="center">${fmtVN(st.a1E)}</td><td></td></tr>
          ${renderRows(['A1.'])}
          <tr class="bold" style="background-color:#f1f5f9;"><td class="center">A2</td><td>Quản lý tổ chức, nhân lực; môi trường làm việc; phối hợp, đoàn kết, kỷ luật, kỷ cương</td><td class="center">10</td><td></td><td class="center">${fmtVN(st.a2S)}</td><td></td><td class="center">${fmtVN(st.a2E)}</td><td></td></tr>
          ${renderRows(['A2.'])}
          <tr class="bold" style="background-color:#f1f5f9;"><td class="center">A3</td><td>Cải cách hành chính, CNTT, chuyển đổi số; quy trình và khắc phục hạn chế</td><td class="center">10</td><td></td><td class="center">${fmtVN(st.a3S)}</td><td></td><td class="center">${fmtVN(st.a3E)}</td><td></td></tr>
          ${renderRows(['A3.'])}
          <tr class="bold"><td colspan="2" class="right">Cộng A</td><td class="center">30</td><td></td><td class="center">${fmtVN(st.aS)}</td><td></td><td class="center">${fmtVN(st.aE)}</td><td></td></tr>
          ${renderRows(['B1.', 'B2.', 'B3.', 'B4.'])}
          <tr class="bold"><td colspan="2" class="right">Cộng B</td><td class="center">70</td><td></td><td class="center">${fmtVN(st.bS)}</td><td></td><td class="center">${fmtVN(st.bE)}</td><td></td></tr>
          <tr class="bold" style="background-color:#e2e8f0;"><td colspan="2" class="right">TỔNG ĐIỂM</td><td class="center">100</td><td></td><td class="center">${fmtVN(st.totalS)}</td><td></td><td class="center">${fmtVN(st.totalE)}</td><td></td></tr>
        </tbody>
      </table>
      <div class="italic" style="font-size:10pt;">Điểm = điểm tối đa × mức ÷ 4 (mức 4: 100%; mức 3: 75%; mức 2: 50%; mức 1: 25%; mức 0: 0%). Riêng B1.1 bằng tổng điểm các nhiệm vụ; B2.2 tra theo Bảng 1.5 Phụ lục 1.</div>
      <table class="no-border" style="margin-top:12px;">
        <tr>
          <td class="center" style="width:50%"><b>TỔ TRƯỞNG</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br><b>${headName}</b></td>
          <td class="center" style="width:50%"><i>Nam Trực, ngày ..... tháng ..... năm 2027</i><br><b>PHÓ HIỆU TRƯỞNG PHỤ TRÁCH</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br><b>${phtName}</b></td>
        </tr>
      </table>`;
    downloadWordHtml(`TC06_Bang_cham_chi_tiet_${deptObj.id}.doc`, 'Mẫu TC-06', html, false);
  };

  // ==========================================================================
  // NHẬP NGƯỢC ĐIỂM TỪ FILE WORD BM 03 (.DOC / .DOCX / DÁN TRỰC TIẾP)
  // ==========================================================================
  const parseBM03HtmlTable = (htmlStr) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlStr, 'text/html');
    const rows = Array.from(doc.querySelectorAll('tr'));
    const parsedMap = {};
    const validCodes = new Set(quarterObj.tasks.map((t) => t.code.trim().toUpperCase()));

    rows.forEach((tr) => {
      const cells = Array.from(tr.querySelectorAll('td, th')).map((c) =>
        c.textContent.replace(/\s+/g, ' ').trim()
      );
      if (cells.length < 8) return;
      const codeIdx = cells.findIndex((txt) => validCodes.has(txt.toUpperCase()));
      if (codeIdx === -1) return;
      const code = cells[codeIdx].toUpperCase();
      // Sau cột Mã SP: [Tên CV (+0), Điểm giao (+1), Minh chứng (+2), SelfSL (+3), SelfCL (+4), SelfTD (+5), SelfPts (+6), EvalSL (+7), EvalCL (+8), EvalTD (+9)]
      const tail = cells.slice(codeIdx + 1);
      if (tail.length >= 6) {
        const sSL = parseFloat(tail[3]) || 0;
        const sCL = parseFloat(tail[4]) || 0;
        const sTD = parseFloat(tail[5]) || 0;
        const eSL = tail.length >= 10 ? parseFloat(tail[7]) || 0 : 0;
        const eCL = tail.length >= 10 ? parseFloat(tail[8]) || 0 : 0;
        const eTD = tail.length >= 10 ? parseFloat(tail[9]) || 0 : 0;
        parsedMap[code] = { sSL, sCL, sTD, eSL, eCL, eTD };
      }
    });
    return parsedMap;
  };

  const handleBm03FileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const map = parseBM03HtmlTable(text);
      if (Object.keys(map).length === 0) {
        showToast('Không nhận diện được bảng mã công việc BM 03 trong tệp. Bạn có thể copy bảng trong Word rồi dán vào ô bên dưới.', 'error');
        return;
      }
      setBm03ParsedPreview(map);
      showToast(`Đã đọc thành công ${Object.keys(map).length} đầu việc từ tệp ${file.name}`);
    } catch {
      showToast('Lỗi đọc tệp Word. Hãy mở tệp trên Word, bôi đen bảng và dán vào ô bên dưới.', 'error');
    }
  };

  const handleConfirmImportBM03 = () => {
    if (!bm03ParsedPreview) return;
    setAppData((prev) => {
      const st = prev.staff[targetStaff.id];
      const q = st.quarters[selectedQuarter];
      const updatedTasks = q.tasks.map((t) => {
        const imp = bm03ParsedPreview[t.code.toUpperCase()];
        if (!imp) return t;
        return {
          ...t,
          ...(canEditSelf ? { selfSL: imp.sSL, selfCL: imp.sCL, selfTD: imp.sTD } : {}),
          ...(canEditEval && imp.eSL + imp.eCL + imp.eTD > 0
            ? { evalSL: imp.eSL, evalCL: imp.eCL, evalTD: imp.eTD }
            : {}),
        };
      });
      return {
        ...prev,
        staff: {
          ...prev.staff,
          [targetStaff.id]: {
            ...st,
            quarters: {
              ...st.quarters,
              [selectedQuarter]: { ...q, tasks: updatedTasks },
            },
          },
        },
      };
    });
    appendLog(currentUser, `Nhập ngược điểm KPI từ Biểu mẫu 03 (${selectedQuarter}) cho ${targetStaff.name}`);
    showToast('Đã cập nhật điểm KPI từ BM 03! Lưu ý: Minh chứng vẫn bắt buộc nộp trực tuyến.');
    setBm03ImportModal(false);
    setBm03ParsedPreview(null);
    setBm03PasteText('');
  };

  // ==========================================================================
  // NHẬP NGƯỢC ĐIỂM TIÊU CHÍ CHUNG TỪ FILE WORD BM 07 (.DOC / COPY-PASTE)
  // ==========================================================================
  const parseBM07HtmlTable = (htmlStr) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlStr, 'text/html');
    const rows = Array.from(doc.querySelectorAll('tr'));
    const parsedMap = {};
    let currentGroupNum = 0;

    // Bản đồ tra cứu mã tiêu chí (ví dụ "1.a" -> gc_1a)
    const codeToCriterion = {};
    GENERAL_CRITERIA_30.forEach((g) => {
      const m = g.name.match(/^(\d+\.[a-zđ]+)/i);
      if (m) codeToCriterion[m[1].toLowerCase()] = g;
    });

    const parseCellScore = (scoreTxt, levelTxt, maxPts) => {
      const cleanNumStr = (scoreTxt || '').replace(',', '.').replace(/[^0-9.]/g, '');
      const hasExplicitNum = cleanNumStr !== '' && !Number.isNaN(parseFloat(cleanNumStr));
      const numVal = hasExplicitNum ? parseFloat(cleanNumStr) : 0;
      const lv = (levelTxt || '').toLowerCase().trim();

      // Nếu ô điểm bằng 0 hoặc trống nhưng cột Mức có ghi chữ (Tốt / Khá / Đạt), tự quy đổi theo Phụ lục 2
      if (numVal === 0 && lv) {
        if (lv.includes('tốt')) return round2(maxPts);
        if (lv.includes('khá')) return round2(maxPts * 0.75);
        if (lv.includes('đạt') && !lv.includes('chưa')) return round2(maxPts * 0.5);
      }
      if (!hasExplicitNum) return null;
      return round2(Math.max(0, Math.min(maxPts, numVal)));
    };

    rows.forEach((tr) => {
      const cells = Array.from(tr.querySelectorAll('td, th')).map((c) =>
        c.textContent.replace(/\s+/g, ' ').trim()
      );
      if (cells.length === 0) return;

      // Nhận diện dòng tiêu đề Nhóm 1, Nhóm 2, Nhóm 3 để hỗ trợ cả mẫu chỉ ghi chữ cái a, b, c...
      const rowJoined = cells.join(' ');
      if (/Nhóm\s*1/i.test(rowJoined)) {
        currentGroupNum = 1;
        return;
      }
      if (/Nhóm\s*2/i.test(rowJoined)) {
        currentGroupNum = 2;
        return;
      }
      if (/Nhóm\s*3/i.test(rowJoined)) {
        currentGroupNum = 3;
        return;
      }

      if (cells.length < 5) return;
      const firstCell = cells[0].toLowerCase().replace(/\.$/, '');
      let criterion = codeToCriterion[firstCell];
      if (!criterion && currentGroupNum > 0 && /^[a-zđ]$/i.test(firstCell)) {
        criterion = codeToCriterion[`${currentGroupNum}.${firstCell}`];
      }
      if (!criterion) return;

      // Cấu trúc cột BM 07: [0: TT, 1: Nội dung, 2: Điểm tối đa, 3: Tự chấm Mức, 4: Tự chấm Điểm, 5: Người ĐG Mức, 6: Người ĐG Điểm]
      const selfScore = parseCellScore(cells[4], cells[3], criterion.max);
      const evalScore = cells.length >= 7 ? parseCellScore(cells[6], cells[5], criterion.max) : null;

      parsedMap[criterion.id] = {
        code: criterion.name.match(/^(\d+\.[a-zđ]+)/i)?.[1] || firstCell,
        max: criterion.max,
        self: selfScore,
        eval: evalScore,
      };
    });

    return parsedMap;
  };

  const handleBm07FileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const map = parseBM07HtmlTable(text);
      if (Object.keys(map).length === 0) {
        showToast(
          'Không nhận diện được bảng Tiêu chí chung BM 07 trong tệp. Bạn có thể copy bảng trong Word rồi dán vào ô bên dưới.',
          'error'
        );
        return;
      }
      setBm07ParsedPreview(map);
      showToast(`Đã đọc thành công ${Object.keys(map).length}/17 tiêu chí từ tệp ${file.name}`);
    } catch {
      showToast('Lỗi đọc tệp Word. Hãy mở tệp trên Word, bôi đen bảng và dán vào ô bên dưới.', 'error');
    }
  };

  const handleConfirmImportBM07 = () => {
    if (!bm07ParsedPreview) return;
    const allowSelfA = currentUser.id === 'ADMIN' || currentUser.id === targetStaff.id;
    const allowEvalA = currentUser.id === 'ADMIN' || canDirectEvaluate(currentUser, targetStaff);

    setAppData((prev) => {
      const st = prev.staff[targetStaff.id];
      const nextGeneral = { ...st.generalScores };
      GENERAL_CRITERIA_30.forEach((g) => {
        const imp = bm07ParsedPreview[g.id];
        if (!imp) return;
        const cur = nextGeneral[g.id] || { self: 0, eval: 0 };
        nextGeneral[g.id] = {
          self: allowSelfA && imp.self !== null ? imp.self : cur.self,
          eval: allowEvalA && imp.eval !== null ? imp.eval : cur.eval,
        };
      });
      return {
        ...prev,
        staff: {
          ...prev.staff,
          [targetStaff.id]: {
            ...st,
            generalScores: nextGeneral,
          },
        },
      };
    });

    appendLog(currentUser, `Nhập ngược điểm Tiêu chí chung từ Biểu mẫu 07 cho ${targetStaff.name}`);
    showToast('Đã cập nhật điểm Tiêu chí chung (30đ) từ Biểu mẫu 07 thành công!');
    setBm07ImportModal(false);
    setBm07ParsedPreview(null);
    setBm07PasteText('');
  };

  // ==========================================================================
  // NHẬP NGƯỢC ĐIỂM ĐÁNH GIÁ TỔ TỪ FILE WORD MẪU TC-06 (.DOC / COPY-PASTE)
  // ==========================================================================
  const parseTC06HtmlTable = (htmlStr) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlStr, 'text/html');
    const rows = Array.from(doc.querySelectorAll('tr'));
    const parsedMap = {};
    const validMap = {};
    ORG_CRITERIA_TC06.forEach((c) => {
      validMap[c.code.toUpperCase()] = c;
    });

    const parseLevelOrPoints = (lvStr, ptsStr, maxPts) => {
      const cleanLv = (lvStr || '').replace(/[^0-4]/g, '');
      if (cleanLv !== '') {
        return Math.max(0, Math.min(4, parseInt(cleanLv, 10)));
      }
      const cleanPts = (ptsStr || '').replace(',', '.').replace(/[^0-9.]/g, '');
      if (cleanPts !== '' && !Number.isNaN(parseFloat(cleanPts)) && maxPts > 0) {
        const num = parseFloat(cleanPts);
        if (num > 0) {
          return Math.max(0, Math.min(4, Math.round((num * 4) / maxPts)));
        }
      }
      return null;
    };

    rows.forEach((tr) => {
      const cells = Array.from(tr.querySelectorAll('td, th')).map((c) =>
        c.textContent.replace(/\s+/g, ' ').trim()
      );
      if (cells.length < 5) return;
      const code = cells[0].toUpperCase();
      const crit = validMap[code];
      if (!crit) return;

      // Cấu trúc cột Mẫu TC-06: [0: Mã, 1: Tiêu chí, 2: Điểm tối đa, 3: Tổ tự chấm Mức (0-4), 4: Điểm, 5: Thẩm định Mức (0-4), 6: Điểm, 7: Mã minh chứng]
      const selfLv = parseLevelOrPoints(cells[3], cells[4], crit.max);
      const evalLv = cells.length >= 7 ? parseLevelOrPoints(cells[5], cells[6], crit.max) : null;
      const evCode = cells.length >= 8 ? cells[7] : '';

      parsedMap[crit.code] = {
        code: crit.code,
        max: crit.max,
        selfLevel: selfLv,
        evalLevel: evalLv,
        evidenceCode: evCode,
      };
    });

    return parsedMap;
  };

  const handleTc06FileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const map = parseTC06HtmlTable(text);
      if (Object.keys(map).length === 0) {
        showToast(
          'Không nhận diện được bảng mã tiêu chí Mẫu TC-06 (A1.1 – B4.3) trong tệp. Bạn có thể copy bảng trong Word rồi dán vào ô bên dưới.',
          'error'
        );
        return;
      }
      setTc06ParsedPreview(map);
      showToast(`Đã đọc thành công ${Object.keys(map).length}/25 tiêu chí từ tệp ${file.name}`);
    } catch {
      showToast('Lỗi đọc tệp Word. Hãy mở tệp trên Word, bôi đen bảng và dán vào ô bên dưới.', 'error');
    }
  };

  const handleConfirmImportTC06 = () => {
    if (!tc06ParsedPreview) return;
    const deptInfo = DEPARTMENTS.find((d) => d.id === selectedOrgId) || DEPARTMENTS[0];
    const allowOrgSelf = currentUser.id === 'ADMIN' || currentUser.id === deptInfo.headId;
    const allowOrgEval =
      currentUser.id === 'ADMIN' || currentUser.id === 101 || currentUser.id === deptInfo.phtId;

    setAppData((prev) => {
      const curOrg = prev?.orgEvaluations?.[selectedOrgId] || createDefaultOrgEval(deptInfo);
      const nextScores = { ...curOrg.scores };
      ORG_CRITERIA_TC06.forEach((c) => {
        const imp = tc06ParsedPreview[c.code];
        if (!imp) return;
        const oldSc = nextScores[c.code] || { selfLevel: 0, evalLevel: 0, evidenceCode: '' };
        nextScores[c.code] = {
          selfLevel: allowOrgSelf && imp.selfLevel !== null ? imp.selfLevel : oldSc.selfLevel,
          evalLevel: allowOrgEval && imp.evalLevel !== null ? imp.evalLevel : oldSc.evalLevel,
          evidenceCode: imp.evidenceCode ? imp.evidenceCode : oldSc.evidenceCode,
        };
      });
      return {
        ...prev,
        orgEvaluations: {
          ...(prev.orgEvaluations || {}),
          [selectedOrgId]: {
            ...curOrg,
            scores: nextScores,
          },
        },
      };
    });

    appendLog(currentUser, `Nhập ngược điểm đánh giá Tổ từ Mẫu TC-06 cho ${deptInfo.name}`);
    showToast(`Đã cập nhật điểm đánh giá Tổ (${deptInfo.name}) từ Mẫu TC-06 thành công!`);
    setTc06ImportModal(false);
    setTc06ParsedPreview(null);
    setTc06PasteText('');
  };

  // ==========================================================================
  // TÍNH TOÁN XẾP LOẠI CUỐI NĂM & TRẦN HOÀN THÀNH XUẤT SẮC (20% / 25%)
  // ==========================================================================
  const annualSummaryList = useMemo(() => {
    const divisor = appData.schoolExcellent25 ? 5 : 6;
    const rawList = allStaffArray.map((st) => {
      const b1 = calcQuarterTotal(st.quarters.Q1.tasks, 'eval') || calcQuarterTotal(st.quarters.Q1.tasks, 'self');
      const b2 = calcQuarterTotal(st.quarters.Q2.tasks, 'eval') || calcQuarterTotal(st.quarters.Q2.tasks, 'self');
      const b3 = calcQuarterTotal(st.quarters.Q3.tasks, 'eval') || calcQuarterTotal(st.quarters.Q3.tasks, 'self');
      const bYear = round2((b1 + b2 + b3) / 3);
      const aScore = calcGeneralTotal(st.generalScores, 'eval') || calcGeneralTotal(st.generalScores, 'self');
      const totalYear = round2(aScore + bYear);
      const eligibleHTXS = getRankLabel(totalYear, bYear, aScore, st.quarters.Q1.tasks) === 'Hoàn thành xuất sắc NV';
      return { ...st, b1, b2, b3, bYear, aScore, totalYear, eligibleHTXS };
    });

    // Tính số suất trần HTXS cho từng nhóm (Nhóm 1: 14 CBQL; Nhóm 2: 62 GV; Nhóm 3: 04 VC hỗ trợ; HĐLĐ tổng hợp riêng)
    const quotas = {};
    [1, 2, 3].forEach((g) => {
      const nCount = rawList.filter((item) => item.group === g && item.totalYear >= 70).length;
      quotas[g] = Math.floor(nCount / divisor);
    });

    const finalRanked = rawList.map((item) => ({ ...item, finalRank: '' }));
    [1, 2, 3].forEach((g) => {
      const candidates = finalRanked
        .filter((item) => item.group === g && item.eligibleHTXS)
        .sort((a, b) => b.totalYear - a.totalYear || b.bYear - a.bYear);
      const allowed = quotas[g] || 0;
      candidates.forEach((cand, idx) => {
        cand.finalRank = idx < allowed ? 'Hoàn thành xuất sắc NV' : 'Hoàn thành tốt nhiệm vụ';
      });
    });

    finalRanked.forEach((item) => {
      if (item.finalRank) return;
      if (item.group === 0 || item.group === 4) {
        item.finalRank = item.eligibleHTXS
          ? 'Hoàn thành xuất sắc NV'
          : item.totalYear >= 70
          ? 'Hoàn thành tốt nhiệm vụ'
          : item.totalYear >= 50
          ? 'Hoàn thành nhiệm vụ'
          : 'Không hoàn thành NV';
      } else {
        item.finalRank =
          item.totalYear >= 70
            ? 'Hoàn thành tốt nhiệm vụ'
            : item.totalYear >= 50
            ? 'Hoàn thành nhiệm vụ'
            : 'Không hoàn thành NV';
      }
    });

    return { list: finalRanked, quotas };
  }, [allStaffArray, appData.schoolExcellent25]);

  // ==========================================================================
  // XÁC ĐỊNH HỒ SƠ ĐANG XEM, QUYỀN CHỈNH SỬA & CÁC HÀM CẬP NHẬT ĐIỂM / CLOUD
  // ==========================================================================
  const targetStaff = useMemo(() => {
    return appData.staff[selectedStaffId] || allStaffArray[0];
  }, [appData.staff, selectedStaffId, allStaffArray]);

  const quarterObj = useMemo(() => {
    return (
      targetStaff?.quarters?.[selectedQuarter] || {
        tasks: [],
        approvals: { step1: null, step2: null, step3: null, step4: null },
      }
    );
  }, [targetStaff, selectedQuarter]);

  const isLockedQuarter = Boolean(quarterObj?.approvals?.step4);

  const canEditSelf = useMemo(() => {
    if (!currentUser || !targetStaff || isLockedQuarter) return false;
    if (currentUser.id === 'ADMIN') return true;
    return currentUser.id === targetStaff.id && !quarterObj?.approvals?.step1;
  }, [currentUser, targetStaff, isLockedQuarter, quarterObj]);

  const canEditEval = useMemo(() => {
    if (!currentUser || !targetStaff || isLockedQuarter) return false;
    if (currentUser.id === 'ADMIN') return true;
    return canDirectEvaluate(currentUser, targetStaff);
  }, [currentUser, targetStaff, isLockedQuarter]);

  const handleUpdateTaskScore = (taskId, field, rawVal) => {
    const val = Math.max(0, Math.min(100, Number(rawVal) || 0));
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

  const handleAddCustomTask = () => {
    const newTask = {
      id: `t_custom_${Date.now()}`,
      axis: 'T6',
      code: `PS${quarterObj.tasks.length + 1}`,
      name: 'Nhiệm vụ đột xuất / phát sinh được Hiệu trưởng giao bổ sung trong quý',
      qtyReq: '100% nội dung giao',
      qualReq: 'Đạt yêu cầu chất lượng & tiến độ',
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
                tasks: [...q.tasks, newTask],
              },
            },
          },
        },
      };
    });
    appendLog(currentUser, `Thêm đầu việc phát sinh (${selectedQuarter}) cho ${targetStaff.name}`);
    showToast('Đã thêm đầu việc phát sinh. Hãy điều chỉnh điểm giao các trục cho đủ 70,00đ.');
  };

  const handleSaveEvidence = (taskId, note, files) => {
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
                  t.id === taskId ? { ...t, evidenceNote: note, evidenceFiles: files } : t
                ),
              },
            },
          },
        },
      };
    });
    appendLog(currentUser, `Cập nhật minh chứng trực tuyến (${selectedQuarter}) cho ${targetStaff.name}`);
    showToast('Đã lưu minh chứng trực tuyến thành công!');
    setEvidenceModal(null);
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

    const currentVal = quarterObj.approvals?.[stepKey];
    const nextVal = currentVal
      ? null
      : { by: currentUser.name, at: new Date().toLocaleString('vi-VN') };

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
                approvals: {
                  ...q.approvals,
                  [stepKey]: nextVal,
                },
              },
            },
          },
        },
      };
    });
    appendLog(
      currentUser,
      `${nextVal ? 'Xác nhận duyệt' : 'Hủy xác nhận'} (${stepKey} - ${selectedQuarter}) hồ sơ ${targetStaff.name}`
    );
    showToast(nextVal ? 'Đã ký xác nhận phê duyệt thành công!' : 'Đã mở lại trạng thái phê duyệt.');
  };

  const handlePullFromCloud = async () => {
    if (!appData.gasUrl || appData.gasUrl.includes('placeholder')) {
      showToast('Chưa cấu hình URL Google Apps Script thực tế. Đang dùng dữ liệu cục bộ.', 'error');
      return;
    }
    setCloudLoading(true);
    try {
      const res = await fetch(`${appData.gasUrl}?action=getData`);
      const json = await res.json();
      if (json && json.staff) {
        setAppData((prev) => normalizeAppData({ ...json, gasUrl: prev.gasUrl }));
        appendLog(currentUser, 'Tải dữ liệu đồng bộ từ Google Sheets Cloud');
        showToast('Đã tải dữ liệu mới nhất từ Google Sheets thành công!');
      } else {
        showToast('Dữ liệu Cloud trống hoặc chưa đúng định dạng.', 'error');
      }
    } catch {
      showToast('Không kết nối được Google Sheets Cloud. Kiểm tra mạng hoặc URL Script.', 'error');
    } finally {
      setCloudLoading(false);
    }
  };

  const handlePushToCloud = async () => {
    if (!appData.gasUrl || appData.gasUrl.includes('placeholder')) {
      showToast('Đã lưu cục bộ trên trình duyệt (Chưa gắn link Google Apps Script thực tế).');
      return;
    }
    setCloudLoading(true);
    try {
      await fetch(appData.gasUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'saveData', payload: appData }),
      });
      appendLog(currentUser, 'Đẩy dữ liệu 84 CBGVNV lên Google Sheets Cloud');
      showToast('Đã đẩy dữ liệu 84 CBGVNV lên Google Sheets thành công!');
    } catch {
      showToast('Lỗi khi đẩy dữ liệu lên Cloud.', 'error');
    } finally {
      setCloudLoading(false);
    }
  };

  // ==========================================================================
  // MÀN HÌNH ĐĂNG NHẬP HỆ THỐNG
  // ==========================================================================
  if (!currentUser) {
    const selectedPreviewStaff =
      loginUserId === 'ADMIN'
        ? { name: 'Quản trị hệ thống (Admin)', specialTask: 'Quản trị kỹ thuật 85 tài khoản, đồng bộ Google Sheets Cloud và Nhật ký người dùng' }
        : appData.staff[Number(loginUserId)];

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-4">
        <div className="max-w-xl w-full bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-950 px-6 py-7 text-white text-center space-y-2.5 border-b-4 border-emerald-400">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" /> Sở GD&ĐT Ninh Bình • Năm học 2026 – 2027
            </div>
            <p className="text-sm sm:text-base font-bold text-blue-100 tracking-wide whitespace-nowrap">
              HỆ THỐNG TIÊU CHÍ &amp; ĐÁNH GIÁ VIÊN CHỨC
            </p>
            <h1 className="text-2xl sm:text-4xl font-black tracking-wide text-emerald-400 drop-shadow-sm">
              TRƯỜNG THPT NAM TRỰC
            </h1>
            <div className="w-24 h-1 bg-emerald-400/80 mx-auto rounded-full" />
          </div>

          <form onSubmit={handleLoginSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                1. Chọn Tổ chuyên môn / Bộ phận công tác
              </label>
              <select
                value={loginDept}
                onChange={(e) => {
                  const val = e.target.value;
                  setLoginDept(val);
                  const list = val === 'ALL' ? allStaffArray : allStaffArray.filter((s) => s.dept === val);
                  if (list.length > 0) setLoginUserId(String(list[0].id));
                }}
                className="w-full p-3 rounded-xl border border-slate-300 bg-slate-50 text-slate-800 font-medium text-sm focus:ring-2 focus:ring-blue-600 outline-none"
              >
                <option value="ALL">Tất cả 07 Tổ & Quản trị viên (85 tài khoản)</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                2. Chọn Họ và tên CBGVNV / Quản trị viên
              </label>
              <select
                value={loginUserId}
                onChange={(e) => setLoginUserId(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 bg-white text-slate-900 font-semibold text-sm focus:ring-2 focus:ring-blue-600 outline-none"
              >
                {loginFilteredUsers.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} — {s.role}
                  </option>
                ))}
                <option value="ADMIN">★ Quản trị hệ thống (Admin — Toàn Trường)</option>
              </select>

              {selectedPreviewStaff && (
                <div className="mt-2 p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900">
                  <span className="font-bold">Phân công: </span>
                  {selectedPreviewStaff.specialTask}
                </div>
              )}
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-bold uppercase text-slate-600">
                  3. Mật khẩu đăng nhập
                </label>
                <span className="text-[11px] text-emerald-700 font-semibold">
                  Mặc định: 123456
                </span>
              </div>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Nhập mật khẩu..."
                className="w-full p-3 rounded-xl border border-slate-300 bg-white text-slate-900 font-semibold text-sm focus:ring-2 focus:ring-blue-600 outline-none"
              />
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 text-white font-bold text-sm shadow-lg transition flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5" />
              ĐĂNG NHẬP VÀO HỆ THỐNG
            </button>

            <div className="pt-2 border-t border-slate-200 flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                onClick={exportUserManualWord}
                className="flex-1 py-2.5 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 font-semibold text-xs flex items-center justify-center gap-1.5 transition"
              >
                <Download className="w-4 h-4 text-amber-700" />
                Tải Tài liệu Hướng dẫn Sử dụng (.doc)
              </button>
              <button
                type="button"
                onClick={exportAllCatalogsWord}
                className="flex-1 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 font-semibold text-xs flex items-center justify-center gap-1.5 transition"
              >
                <FileText className="w-4 h-4 text-blue-700" />
                Tải Danh mục 11 Vị trí (.doc)
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // GIAO DIỆN CHÍNH SAU KHI ĐĂNG NHẬP
  // ==========================================================================
  const filteredStaffForSelect =
    selectedDeptFilter === 'ALL'
      ? allStaffArray
      : allStaffArray.filter((s) => s.dept === selectedDeptFilter);

  const qTotalAssigned = round2(
    quarterObj.tasks.reduce((sum, t) => sum + (Number(t.assignedPoints) || 0), 0)
  );
  const qTotalSelf = calcQuarterTotal(quarterObj.tasks, 'self');
  const qTotalEval = calcQuarterTotal(quarterObj.tasks, 'eval');

  const navItems = [
    { id: 'overview', label: '1. Tổng quan & Danh mục', icon: BookOpen },
    { id: 'kpi', label: '2. KPI Quý (BM 02, 03)', icon: ClipboardCheck },
    { id: 'annual', label: '3. Xếp loại Năm', icon: Award },
    { id: 'orgs', label: '4. Đánh giá 07 Tổ', icon: Building2 },
    { id: 'exports', label: '5. Xuất Word (.doc)', icon: FileText },
    { id: 'admin', label: '6. Hồ sơ & Cloud', icon: Cloud },
    ...(currentUser.id === 'ADMIN' || currentUser.id === 101
      ? [{ id: 'logs', label: '7. Nhật ký Admin', icon: History, isAdminTab: true }]
      : []),
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col">
      {/* TOAST THÔNG BÁO */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-2xl shadow-xl border text-sm font-semibold flex items-center gap-2.5 ${
            toast.type === 'error'
              ? 'bg-red-600 text-white border-red-700'
              : 'bg-emerald-700 text-white border-emerald-800'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertCircle className="w-5 h-5 shrink-0" />
          ) : (
            <CheckCircle2 className="w-5 h-5 shrink-0" />
          )}
          <span>{toast.msg}</span>
        </div>
      )}

      {/* HEADER TRÊN CÙNG */}
      <header className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white shadow-lg sticky top-0 z-30 border-b-2 border-emerald-400/70">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center text-emerald-300 font-black text-base shadow-inner">
              NT
            </div>
            <div>
              <div className="text-[11px] sm:text-xs font-bold text-blue-200 uppercase tracking-wider">
                Hệ thống Tiêu chí &amp; Đánh giá Viên chức
              </div>
              <h1 className="text-lg sm:text-2xl font-black tracking-wide text-emerald-400 leading-tight">
                TRƯỜNG THPT NAM TRỰC
              </h1>
              <p className="text-xs text-slate-300">
                Đang đăng nhập: <span className="font-bold text-amber-300">{currentUser.name}</span> ({currentUser.role})
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handlePullFromCloud}
              disabled={cloudLoading}
              className="px-3 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center gap-1.5 shadow transition"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${cloudLoading ? 'animate-spin' : ''}`} />
              Tải từ Cloud
            </button>
            <button
              onClick={handlePushToCloud}
              disabled={cloudLoading}
              className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow transition"
            >
              <Upload className="w-3.5 h-3.5" />
              Đẩy lên Cloud
            </button>
            <button
              onClick={exportUserManualWord}
              className="px-3 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 text-xs font-bold flex items-center gap-1.5 transition"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Hướng dẫn (.doc)
            </button>
            {currentUser.id !== 'ADMIN' && (
              <button
                onClick={() => setPasswordModal(true)}
                className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-amber-300 text-xs font-bold flex items-center gap-1.5 transition"
              >
                <KeyRound className="w-3.5 h-3.5" />
                Đổi MK
              </button>
            )}
            <button
              onClick={handleLogout}
              className="px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1.5 transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              Thoát
            </button>
          </div>
        </div>

        {/* THANH MENU ĐIỀU HƯỚNG 7 PHÂN HỆ */}
        <nav className="bg-slate-900/90 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center gap-1 py-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition ${
                    active
                      ? item.isAdminTab
                        ? 'bg-amber-500 text-slate-950 shadow'
                        : 'bg-blue-600 text-white shadow'
                      : item.isAdminTab
                      ? 'bg-amber-500/15 text-amber-300 border border-amber-400/40 hover:bg-amber-500/25'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* NỘI DUNG TỪNG PHÂN HỆ */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 space-y-6">
        {/* ================================================================== */}
        {/* PHÂN HỆ 1: TỔNG QUAN QUY CHẾ & TRA CỨU DANH MỤC VỊ TRÍ VIỆC LÀM    */}
        {/* ================================================================== */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
                <div className="text-xs font-bold text-slate-500 uppercase">Tổng nhân sự toàn Trường</div>
                <div className="text-2xl font-extrabold text-blue-800 mt-1">84 CBGVNV</div>
                <div className="text-xs text-slate-600 mt-1">
                  Nhóm 1: 14 CBQL • Nhóm 2: 62 GV • Nhóm 3: 04 NV • HĐLĐ: 03 • HT: 01
                </div>
              </div>
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
                <div className="text-xs font-bold text-slate-500 uppercase">Quy mô lớp & Học sinh</div>
                <div className="text-2xl font-extrabold text-indigo-800 mt-1">33 Lớp • 1.448 HS</div>
                <div className="text-xs text-slate-600 mt-1">
                  K10: 484 HS (11 lớp) • K11: 464 HS (11 lớp) • K12: 500 HS (11 lớp)
                </div>
              </div>
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
                <div className="text-xs font-bold text-slate-500 uppercase">Cấu trúc điểm đánh giá</div>
                <div className="text-2xl font-extrabold text-emerald-700 mt-1">100,00 Điểm</div>
                <div className="text-xs text-slate-600 mt-1">
                  Tiêu chí chung A (30đ cuối năm) + Nhiệm vụ B 6 Trục (70đ/quý)
                </div>
              </div>
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
                <div className="text-xs font-bold text-slate-500 uppercase">Trần Hoàn thành xuất sắc</div>
                <div className="text-2xl font-extrabold text-amber-700 mt-1">
                  {appData.schoolExcellent25 ? '25% (Trường HTXS)' : '20% (Mặc định)'}
                </div>
                <div className="text-xs text-slate-600 mt-1">
                  Nhóm 1: {annualSummaryList.quotas[1]} suất • Nhóm 2: {annualSummaryList.quotas[2]} suất • Nhóm 3: {annualSummaryList.quotas[3]} suất
                </div>
              </div>
            </div>

            {/* BẢNG TRA CỨU TRỌN BỘ DANH MỤC SẢN PHẨM, CÔNG VIỆC THEO VỊ TRÍ */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    DANH MỤC SẢN PHẨM, CÔNG VIỆC THEO VỊ TRÍ VIỆC LÀM (CHUẨN 06 TRỤC = 70,00 ĐIỂM)
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Thống nhất 01 khung Giáo viên THPT (không chia bậc), tách riêng 04 vị trí kiêm nhiệm (Bí thư Đoàn, Phó Bí thư Đoàn, CNTT Hoàng Quốc Việt, Tư vấn HS), Giáo vụ, Thư viện Vũ Thị Minh Nguyệt & Thiết bị Bùi Thu Hà
                  </p>
                </div>
                <button
                  onClick={exportAllCatalogsWord}
                  className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                >
                  <Download className="w-4 h-4" />
                  Tải trọn bộ Danh mục Vị trí (.doc)
                </button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <label className="text-xs font-bold uppercase text-slate-600 shrink-0">
                  Chọn Vị trí việc làm cần xem:
                </label>
                <select
                  value={catalogPreviewId}
                  onChange={(e) => setCatalogPreviewId(e.target.value)}
                  className="flex-1 p-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-bold text-slate-900"
                >
                  {POSITION_CATALOGS.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.title}
                    </option>
                  ))}
                </select>
              </div>

              {(() => {
                const activeCat =
                  POSITION_CATALOGS.find((c) => c.id === catalogPreviewId) || POSITION_CATALOGS[0];
                return (
                  <div className="space-y-3">
                    <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-xs text-indigo-950 font-medium">
                      <span className="font-bold">Đối tượng áp dụng: </span>
                      {activeCat.groupLabel} — <span className="font-bold">Mã VTVL:</span> {activeCat.code}
                    </div>
                    <div className="overflow-x-auto border border-slate-200 rounded-xl">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                          <tr>
                            <th className="p-2.5 text-center w-10">TT</th>
                            <th className="p-2.5 text-center w-24">Mã SP</th>
                            <th className="p-2.5 text-center w-14">Trục</th>
                            <th className="p-2.5">Nhiệm vụ cụ thể</th>
                            <th className="p-2.5 w-44">Sản phẩm đầu ra</th>
                            <th className="p-2.5 text-center w-20">Điểm</th>
                            <th className="p-2.5 w-48">Minh chứng chủ yếu</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {activeCat.tasks.map((t, i) => (
                            <tr key={t.code} className="hover:bg-slate-50">
                              <td className="p-2.5 text-center font-medium">{i + 1}</td>
                              <td className="p-2.5 text-center font-bold text-blue-700">{t.code}</td>
                              <td className="p-2.5 text-center">
                                <span className="px-2 py-0.5 rounded bg-slate-200 font-bold text-[11px]">
                                  {t.axis}
                                </span>
                              </td>
                              <td className="p-2.5 text-slate-800">{t.name}</td>
                              <td className="p-2.5 text-slate-600">{t.qtyReq}</td>
                              <td className="p-2.5 text-center font-extrabold text-emerald-700">
                                {t.points.toFixed(2)}
                              </td>
                              <td className="p-2.5 text-slate-600">{t.evidenceHint}</td>
                            </tr>
                          ))}
                        </tbody>
                        <tfoot className="bg-slate-100 font-extrabold border-t border-slate-300">
                          <tr>
                            <td colSpan={5} className="p-2.5 text-right">
                              TỔNG ĐIỂM SÁU TRỤC (T1: 25đ | T2: 10đ | T3: 10đ | T4: 10đ | T5: 8đ | T6: 7đ):
                            </td>
                            <td className="p-2.5 text-center text-blue-800">70.00</td>
                            <td className="p-2.5"></td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  </div>
                );
              })()}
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
                    1. Lọc theo Tổ chuyên môn / Văn phòng
                  </label>
                  <select
                    value={selectedDeptFilter}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSelectedDeptFilter(val);
                      const list = val === 'ALL' ? allStaffArray : allStaffArray.filter((s) => s.dept === val);
                      if (list.length > 0) setSelectedStaffId(list[0].id);
                    }}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-semibold"
                  >
                    <option value="ALL">Toàn Trường (84 CBGVNV)</option>
                    {DEPARTMENTS.map((d) => (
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
                    onChange={(e) => setSelectedStaffId(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-sm font-bold text-blue-900"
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

              {/* Thông tin phân công & Vị trí việc làm */}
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
                  <button
                    onClick={() => exportBM02Word(targetStaff, selectedQuarter)}
                    className="px-3 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-300 text-indigo-900 font-bold text-xs flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Xuất BM 02 (Giao việc .doc)
                  </button>
                  <button
                    onClick={() => exportBM03Word(targetStaff, selectedQuarter)}
                    className="px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-300 text-blue-900 font-bold text-xs flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Xuất BM 03 (Chấm quý .doc)
                  </button>
                  {(canEditSelf || canEditEval) && (
                    <button
                      onClick={() => setBm03ImportModal(true)}
                      className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Nhập điểm từ file BM 03
                    </button>
                  )}
                </div>
              </div>

              {/* Thanh Quy trình Phê duyệt 4 giai đoạn */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-2">
                {[
                  { key: 'step1', title: '1. Viên chức tự chấm', desc: 'Tự chấm & nộp minh chứng' },
                  { key: 'step2', title: '2. Cấp trên trực tiếp chấm', desc: 'Tổ trưởng / PHT / HT chấm' },
                  { key: 'step3', title: '3. Lãnh đạo phụ trách thẩm định', desc: 'PHT / HT phụ trách tổ' },
                  { key: 'step4', title: '4. Hiệu trưởng duyệt & khóa sổ', desc: 'Chốt điểm chính thức quý' },
                ].map((st) => {
                  const info = quarterObj.approvals?.[st.key];
                  return (
                    <div
                      key={st.key}
                      className={`p-3 rounded-xl border text-xs flex flex-col justify-between gap-2 ${
                        info ? 'bg-emerald-50 border-emerald-300' : 'bg-white border-slate-200'
                      }`}
                    >
                      <div>
                        <div className="font-bold text-slate-800">{st.title}</div>
                        <div className="text-[11px] text-slate-500">{st.desc}</div>
                        {info && (
                          <div className="mt-1 text-[11px] text-emerald-800 font-semibold">
                            ✓ {info.by} ({info.at})
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => handleToggleApproval(st.key)}
                        className={`py-1.5 px-2.5 rounded-lg font-bold text-[11px] flex items-center justify-center gap-1 transition ${
                          info
                            ? 'bg-white border border-emerald-400 text-emerald-800 hover:bg-emerald-100'
                            : 'bg-slate-800 text-white hover:bg-slate-900'
                        }`}
                      >
                        {info ? <Unlock className="w-3 h-3" /> : <Check className="w-3 h-3" />}
                        {info ? 'Hủy xác nhận / Mở lại' : 'Xác nhận duyệt'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* BẢNG CHẤM ĐIỂM KPI CHI TIẾT TỪNG ĐẦU VIỆC (BIỂU MẪU 03) */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-4 text-xs">
                  <span>
                    Tổng điểm giao:{' '}
                    <b className={qTotalAssigned === 70 ? 'text-emerald-700' : 'text-red-600'}>
                      {qTotalAssigned.toFixed(2)} / 70,00đ
                    </b>
                  </span>
                  <span>
                    Tổng Viên chức tự chấm: <b className="text-blue-700 text-sm">{qTotalSelf.toFixed(2)}đ</b>
                  </span>
                  <span>
                    Tổng Người đánh giá chấm: <b className="text-emerald-700 text-sm">{qTotalEval.toFixed(2)}đ</b>
                  </span>
                </div>
                {!isLockedQuarter && (canEditSelf || canEditEval) && (
                  <button
                    onClick={handleAddCustomTask}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Thêm đầu việc phát sinh
                  </button>
                )}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                    <tr>
                      <th rowSpan={2} className="p-2.5 text-center w-10">TT</th>
                      <th rowSpan={2} className="p-2.5 text-center w-24">Trục / Mã</th>
                      <th rowSpan={2} className="p-2.5 min-w-[260px]">Sản phẩm, công việc giao</th>
                      <th rowSpan={2} className="p-2.5 text-center w-20">Điểm giao</th>
                      <th rowSpan={2} className="p-2.5 w-44">Minh chứng trực tuyến</th>
                      <th colSpan={3} className="p-2 text-center bg-blue-50 text-blue-900 border-l border-slate-200">
                        Viên chức tự chấm (%)
                      </th>
                      <th colSpan={3} className="p-2 text-center bg-emerald-50 text-emerald-900 border-l border-slate-200">
                        Người đánh giá chấm (%)
                      </th>
                      <th rowSpan={2} className="p-2.5 text-center w-28 border-l border-slate-200">
                        Điểm đạt
                      </th>
                    </tr>
                    <tr>
                      <th className="p-1.5 text-center w-14 bg-blue-50/70 border-l border-slate-200">SL</th>
                      <th className="p-1.5 text-center w-14 bg-blue-50/70">CL</th>
                      <th className="p-1.5 text-center w-14 bg-blue-50/70">TĐ</th>
                      <th className="p-1.5 text-center w-14 bg-emerald-50/70 border-l border-slate-200">SL</th>
                      <th className="p-1.5 text-center w-14 bg-emerald-50/70">CL</th>
                      <th className="p-1.5 text-center w-14 bg-emerald-50/70">TĐ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {quarterObj.tasks.map((t, idx) => {
                      const selfRes = calcTaskKPI(t, 'self');
                      const evalRes = calcTaskKPI(t, 'eval');
                      const hasEv = Boolean(t.evidenceNote || (t.evidenceFiles && t.evidenceFiles.length > 0));
                      return (
                        <tr key={t.id} className="hover:bg-slate-50/80">
                          <td className="p-2.5 text-center font-medium">{idx + 1}</td>
                          <td className="p-2.5 text-center">
                            <div className="font-bold text-blue-700">{t.code}</div>
                            <span className="inline-block mt-0.5 px-1.5 py-0.2 rounded bg-slate-200 text-[10px] font-bold">
                              {t.axis}
                            </span>
                          </td>
                          <td className="p-2.5">
                            <div className="font-medium text-slate-900">{t.name}</div>
                            <div className="text-[11px] text-slate-500 mt-0.5">
                              Chỉ tiêu: {t.qtyReq} • Hạn: {t.deadline}
                            </div>
                          </td>
                          <td className="p-2.5 text-center">
                            <input
                              type="number"
                              step="0.5"
                              disabled={isLockedQuarter || (!canEditSelf && !canEditEval)}
                              value={t.assignedPoints}
                              onChange={(e) => handleUpdateAssignedPoints(t.id, e.target.value)}
                              className="w-16 p-1 text-center font-extrabold text-slate-900 border border-slate-300 rounded-lg bg-white disabled:bg-slate-100"
                            />
                          </td>
                          <td className="p-2.5">
                            <button
                              onClick={() => setEvidenceModal(t)}
                              className={`w-full py-1.5 px-2.5 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 border transition ${
                                hasEv
                                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                                  : 'bg-amber-50 border-amber-300 text-amber-800 hover:bg-amber-100'
                              }`}
                            >
                              <Upload className="w-3.5 h-3.5 shrink-0" />
                              {hasEv
                                ? `Đã nộp (${(t.evidenceFiles || []).length} tệp)`
                                : 'Nộp minh chứng'}
                            </button>
                            <div className="text-[10px] text-slate-400 mt-1 line-clamp-1" title={t.evidenceHint}>
                              Gợi ý: {t.evidenceHint}
                            </div>
                          </td>

                          {/* Viên chức tự chấm */}
                          {['selfSL', 'selfCL', 'selfTD'].map((field, fIdx) => (
                            <td
                              key={field}
                              className={`p-1.5 text-center bg-blue-50/30 ${fIdx === 0 ? 'border-l border-slate-200' : ''}`}
                            >
                              <input
                                type="number"
                                min="0"
                                max="100"
                                disabled={!canEditSelf}
                                value={t[field]}
                                onChange={(e) => handleUpdateTaskScore(t.id, field, e.target.value)}
                                className="w-12 p-1 text-center font-bold text-blue-900 border border-blue-200 rounded-lg bg-white disabled:bg-slate-100 disabled:text-slate-500"
                              />
                            </td>
                          ))}

                          {/* Người đánh giá chấm */}
                          {['evalSL', 'evalCL', 'evalTD'].map((field, fIdx) => (
                            <td
                              key={field}
                              className={`p-1.5 text-center bg-emerald-50/30 ${fIdx === 0 ? 'border-l border-slate-200' : ''}`}
                            >
                              <input
                                type="number"
                                min="0"
                                max="100"
                                disabled={!canEditEval}
                                value={t[field]}
                                onChange={(e) => handleUpdateTaskScore(t.id, field, e.target.value)}
                                className="w-12 p-1 text-center font-bold text-emerald-900 border border-emerald-200 rounded-lg bg-white disabled:bg-slate-100 disabled:text-slate-500"
                              />
                            </td>
                          ))}

                          <td className="p-2.5 text-center border-l border-slate-200">
                            <div className="text-[11px] font-bold text-blue-700">
                              TC: {selfRes.pts.toFixed(2)}đ
                            </div>
                            <div className="text-[11px] font-extrabold text-emerald-700">
                              ĐG: {evalRes.pts.toFixed(2)}đ
                            </div>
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
        {/* PHÂN HỆ 3: XẾP LOẠI CUỐI NĂM (BIỂU MẪU 01, 04, 06, 07)             */}
        {/* ================================================================== */}
        {activeTab === 'annual' && (() => {
          const allowSelfA = currentUser.id === 'ADMIN' || currentUser.id === targetStaff.id;
          const allowEvalA = currentUser.id === 'ADMIN' || canDirectEvaluate(currentUser, targetStaff);
          return (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    CHẤM TIÊU CHÍ CHUNG CUỐI NĂM (30 ĐIỂM — BIỂU MẪU 07) & TỔNG HỢP XẾP LOẠI
                  </h2>
                  <p className="text-xs text-slate-500">
                    Đang xem hồ sơ: <b>{targetStaff.name}</b> ({targetStaff.role})
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <select
                    value={selectedStaffId}
                    onChange={(e) => setSelectedStaffId(Number(e.target.value))}
                    className="p-2 rounded-xl border border-slate-300 text-xs font-bold"
                  >
                    {allStaffArray.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} — {s.role}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => exportBM07Word(targetStaff)}
                    className="px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-300 text-blue-900 font-bold text-xs flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Xuất BM 07 (.doc)
                  </button>
                  {(allowSelfA || allowEvalA) && (
                    <button
                      onClick={() => setBm07ImportModal(true)}
                      className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Nhập điểm từ file BM 07
                    </button>
                  )}
                  <button
                    onClick={() => exportBM01Word(targetStaff)}
                    className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 shadow"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Xuất BM 01 (Phiếu xếp loại .doc)
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 font-bold text-slate-700 border-b border-slate-200">
                    <tr>
                      <th className="p-2.5">Nội dung Tiêu chí chung (Phụ lục 2 Quy chế 243)</th>
                      <th className="p-2.5 text-center w-24">Điểm tối đa</th>
                      <th className="p-2.5 text-center w-28">Viên chức tự chấm</th>
                      <th className="p-2.5 text-center w-28">Người ĐG chấm</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {GENERAL_CRITERIA_30.map((g) => {
                      const valObj = targetStaff.generalScores?.[g.id] || { self: 0, eval: 0 };
                      return (
                        <tr key={g.id} className="hover:bg-slate-50">
                          <td className="p-2.5">
                            <div className="text-[10px] font-bold text-indigo-600">{g.group}</div>
                            <div className="font-medium text-slate-800">{g.name}</div>
                          </td>
                          <td className="p-2.5 text-center font-bold">{g.max.toFixed(1)}</td>
                          <td className="p-2.5 text-center">
                            <input
                              type="number"
                              step="0.25"
                              min="0"
                              max={g.max}
                              disabled={!allowSelfA}
                              value={valObj.self}
                              onChange={(e) => {
                                const v = Math.max(0, Math.min(g.max, Number(e.target.value) || 0));
                                setAppData((prev) => ({
                                  ...prev,
                                  staff: {
                                    ...prev.staff,
                                    [targetStaff.id]: {
                                      ...prev.staff[targetStaff.id],
                                      generalScores: {
                                        ...prev.staff[targetStaff.id].generalScores,
                                        [g.id]: { ...valObj, self: v },
                                      },
                                    },
                                  },
                                }));
                              }}
                              className="w-20 p-1.5 text-center font-bold border border-blue-300 rounded-lg bg-white disabled:bg-slate-100"
                            />
                          </td>
                          <td className="p-2.5 text-center">
                            <input
                              type="number"
                              step="0.25"
                              min="0"
                              max={g.max}
                              disabled={!allowEvalA}
                              value={valObj.eval}
                              onChange={(e) => {
                                const v = Math.max(0, Math.min(g.max, Number(e.target.value) || 0));
                                setAppData((prev) => ({
                                  ...prev,
                                  staff: {
                                    ...prev.staff,
                                    [targetStaff.id]: {
                                      ...prev.staff[targetStaff.id],
                                      generalScores: {
                                        ...prev.staff[targetStaff.id].generalScores,
                                        [g.id]: { ...valObj, eval: v },
                                      },
                                    },
                                  },
                                }));
                              }}
                              className="w-20 p-1.5 text-center font-bold border border-emerald-300 rounded-lg bg-white disabled:bg-slate-100"
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot className="bg-slate-100 font-extrabold border-t border-slate-300">
                    <tr>
                      <td className="p-2.5 text-right">TỔNG ĐIỂM TIÊU CHÍ CHUNG (MỤC A):</td>
                      <td className="p-2.5 text-center">30.00</td>
                      <td className="p-2.5 text-center text-blue-700">
                        {calcGeneralTotal(targetStaff.generalScores, 'self').toFixed(2)}
                      </td>
                      <td className="p-2.5 text-center text-emerald-700">
                        {calcGeneralTotal(targetStaff.generalScores, 'eval').toFixed(2)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* BẢNG TỔNG HỢP XẾP LOẠI TOÀN TRƯỜNG (BIỂU MẪU 06) */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-extrabold text-slate-900 uppercase">
                  Bảng tổng hợp điểm năm & Xét tỷ lệ Hoàn thành xuất sắc (Biểu mẫu 06 — 84 CBGVNV)
                </h3>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="text-xs font-bold text-indigo-800 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-200">
                    Trần HTXS ({appData.schoolExcellent25 ? '25%' : '20%'}): Nhóm 1 = {annualSummaryList.quotas[1]} • Nhóm 2 = {annualSummaryList.quotas[2]} • Nhóm 3 = {annualSummaryList.quotas[3]}
                  </div>
                  <button
                    onClick={() => exportBM04Word(targetStaff.dept)}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 font-bold text-xs flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5" />
                    BM 04 Tổ (.doc)
                  </button>
                  <button
                    onClick={() => exportBM05Word(targetStaff.dept)}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 font-bold text-xs flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5" />
                    BM 05 Biên bản (.doc)
                  </button>
                  <button
                    onClick={exportBM06Word}
                    className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center gap-1 shadow"
                  >
                    <Download className="w-3.5 h-3.5" />
                    BM 06 Toàn Trường (.doc)
                  </button>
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
                    {annualSummaryList.list.map((st, idx) => (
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

          const allowOrgSelf =
            currentUser.id === 'ADMIN' || currentUser.id === deptInfo.headId;
          const allowOrgEval =
            currentUser.id === 'ADMIN' ||
            currentUser.id === 101 ||
            currentUser.id === deptInfo.phtId;

          const updateOrgField = (patch) => {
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
              {/* Khung tiêu đề, chọn Tổ, Phê duyệt & Xuất/Nhập Word */}
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900">
                      4. ĐÁNH GIÁ, XẾP LOẠI CHẤT LƯỢNG 07 TỔ CHUYÊN MÔN &amp; TỔ VĂN PHÒNG (PHỤ LỤC 5)
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Tổ trưởng: <b>{headObj?.name}</b> • Lãnh đạo phụ trách thẩm định: <b>{phtObj?.name}</b> • Mức chấm 0–4: Mức 4 (100%), Mức 3 (75%), Mức 2 (50%), Mức 1 (25%), Mức 0 (0%)
                    </p>
                  </div>
                  <select
                    value={selectedOrgId}
                    onChange={(e) => setSelectedOrgId(e.target.value)}
                    className="p-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-bold text-blue-900"
                  >
                    {DEPARTMENTS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Thanh tổng hợp điểm nhanh của Tổ */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 rounded-xl bg-blue-50 border border-blue-200">
                    <div className="text-[11px] font-bold text-blue-800 uppercase">Tổ tự chấm (A + B)</div>
                    <div className="text-xl font-extrabold text-blue-900 mt-0.5">{orgStats.totalS.toFixed(2)} / 100đ</div>
                    <div className="text-[11px] text-blue-700">A: {orgStats.aS.toFixed(2)}đ • B: {orgStats.bS.toFixed(2)}đ</div>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                    <div className="text-[11px] font-bold text-emerald-800 uppercase">Điểm Thẩm định</div>
                    <div className="text-xl font-extrabold text-emerald-900 mt-0.5">{orgStats.totalE.toFixed(2)} / 100đ</div>
                    <div className="text-[11px] text-emerald-700">A: {orgStats.aE.toFixed(2)}đ • B: {orgStats.bE.toFixed(2)}đ</div>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                    <div className="text-[11px] font-bold text-amber-800 uppercase">Mức xếp loại dự kiến</div>
                    <div className="text-sm font-extrabold text-amber-950 mt-1">{orgStats.rank}</div>
                    <div className="text-[10px] text-amber-800 mt-0.5">Trần toàn Trường: tối đa 01 Tổ HTXS</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                    <div className="text-[11px] font-bold text-slate-700 uppercase">Xác nhận hoàn thành</div>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      <button
                        disabled={!allowOrgSelf}
                        onClick={() => {
                          const next = orgEval.approvals?.orgSelf
                            ? null
                            : { by: currentUser.name, at: new Date().toLocaleString('vi-VN') };
                          updateOrgField({ approvals: { ...(orgEval.approvals || {}), orgSelf: next } });
                          appendLog(currentUser, `${next ? 'Xác nhận' : 'Hủy xác nhận'} Tổ tự đánh giá (${deptInfo.name})`);
                          showToast(next ? 'Đã ký xác nhận Tổ tự đánh giá!' : 'Đã mở lại Tổ tự đánh giá.');
                        }}
                        className={`px-2 py-1 rounded-lg text-[11px] font-bold border ${
                          orgEval.approvals?.orgSelf
                            ? 'bg-blue-600 text-white border-blue-700'
                            : 'bg-white text-slate-700 border-slate-300 disabled:opacity-50'
                        }`}
                      >
                        {orgEval.approvals?.orgSelf ? '✓ Tổ đã duyệt' : 'Tổ duyệt'}
                      </button>
                      <button
                        disabled={!allowOrgEval}
                        onClick={() => {
                          const next = orgEval.approvals?.phtVerify
                            ? null
                            : { by: currentUser.name, at: new Date().toLocaleString('vi-VN') };
                          updateOrgField({ approvals: { ...(orgEval.approvals || {}), phtVerify: next } });
                          appendLog(currentUser, `${next ? 'Xác nhận' : 'Hủy xác nhận'} Thẩm định Tổ (${deptInfo.name})`);
                          showToast(next ? 'Đã ký xác nhận thẩm định Tổ!' : 'Đã mở lại thẩm định Tổ.');
                        }}
                        className={`px-2 py-1 rounded-lg text-[11px] font-bold border ${
                          orgEval.approvals?.phtVerify
                            ? 'bg-emerald-600 text-white border-emerald-700'
                            : 'bg-white text-slate-700 border-slate-300 disabled:opacity-50'
                        }`}
                      >
                        {orgEval.approvals?.phtVerify ? '✓ Đã thẩm định' : 'Thẩm định'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Cụm nút Xuất Word & Nhập ngược từ file Word TC-06 */}
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-extrabold text-slate-700 mr-1">Biểu mẫu Word Tổ:</span>
                    <button onClick={() => exportTC01Word(selectedOrgId)} className="px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-300 text-blue-900 text-xs font-bold flex items-center gap-1"><Download className="w-3.5 h-3.5" />TC-01</button>
                    <button onClick={() => exportTC03Word(selectedOrgId)} className="px-2.5 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 border border-sky-300 text-sky-900 text-xs font-bold flex items-center gap-1"><Download className="w-3.5 h-3.5" />TC-03</button>
                    <button onClick={() => exportTC04Word(selectedOrgId)} className="px-2.5 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 border border-teal-300 text-teal-900 text-xs font-bold flex items-center gap-1"><Download className="w-3.5 h-3.5" />TC-04</button>
                    <button onClick={() => exportTC06Word(selectedOrgId)} className="px-2.5 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-300 text-indigo-900 text-xs font-bold flex items-center gap-1"><Download className="w-3.5 h-3.5" />Xuất TC-06 (.doc)</button>
                    <button onClick={() => exportTC02Word(selectedOrgId)} className="px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center gap-1"><Download className="w-3.5 h-3.5" />TC-02</button>
                    <button onClick={exportTC05Word} className="px-2.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-1"><Download className="w-3.5 h-3.5" />TC-05 (07 Tổ)</button>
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

                {/* Chuyển đổi giữa 2 bảng trực tuyến của Tổ: TC-06 (25 Tiêu chí) và TC-03 (12 Nhiệm vụ kế hoạch) */}
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    onClick={() => setOrgSubTab('tc06')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition ${
                      orgSubTab === 'tc06'
                        ? 'bg-blue-700 text-white border-blue-700 shadow'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    Bảng 1: Chấm chi tiết 25 Tiêu chí Tổ (Mẫu TC-06 — 100 điểm)
                  </button>
                  <button
                    onClick={() => setOrgSubTab('tc03')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition ${
                      orgSubTab === 'tc03'
                        ? 'bg-teal-700 text-white border-teal-700 shadow'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    Bảng 2: Sổ theo dõi 12 Nhiệm vụ kế hoạch Tổ (Mẫu TC-03 — {deptInfo.id === 'VAN_PHONG' ? 'VP01–VP12' : 'CM01–CM12'})
                  </button>
                </div>
              </div>

              {/* BẢNG 1: CHẤM CHI TIẾT 25 TIÊU CHÍ TỔ (MẪU TC-06) */}
              {orgSubTab === 'tc06' && (
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-100 font-bold text-slate-700 border-b border-slate-200">
                        <tr>
                          <th className="p-2.5 text-center w-16">Mã</th>
                          <th className="p-2.5">Tiêu chí đánh giá tổ (Phụ lục 1 Quy chế 243)</th>
                          <th className="p-2.5 text-center w-16">Tối đa</th>
                          <th className="p-2.5 text-center w-36">Tổ tự chấm (0–4)</th>
                          <th className="p-2.5 text-center w-36">HT/PHT Thẩm định</th>
                          <th className="p-2.5 w-44">Mã minh chứng (TC-04)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {ORG_CRITERIA_TC06.map((c) => {
                          const sc = orgEval.scores?.[c.code] || { selfLevel: 0, evalLevel: 0, evidenceCode: '' };
                          const sPts = round2((c.max * sc.selfLevel) / 4);
                          const ePts = round2((c.max * sc.evalLevel) / 4);
                          return (
                            <tr key={c.code} className="hover:bg-slate-50">
                              <td className="p-2.5 text-center font-bold text-blue-700">{c.code}</td>
                              <td className="p-2.5">
                                <div className="text-[10px] font-bold text-slate-500">{c.group}</div>
                                <div className="font-medium text-slate-900">{c.name}</div>
                              </td>
                              <td className="p-2.5 text-center font-bold">{c.max}</td>
                              <td className="p-2.5 text-center">
                                <select
                                  disabled={!allowOrgSelf}
                                  value={sc.selfLevel}
                                  onChange={(e) => {
                                    const lv = Number(e.target.value);
                                    updateOrgField({
                                      scores: {
                                        ...(orgEval.scores || {}),
                                        [c.code]: { ...sc, selfLevel: lv },
                                      },
                                    });
                                  }}
                                  className="p-1.5 rounded-lg border border-blue-300 font-bold bg-white disabled:bg-slate-100"
                                >
                                  {[0, 1, 2, 3, 4].map((lv) => (
                                    <option key={lv} value={lv}>
                                      Mức {lv} ({lv * 25}%)
                                    </option>
                                  ))}
                                </select>
                                <div className="text-[10px] font-bold text-blue-700 mt-0.5">{sPts.toFixed(2)}đ</div>
                              </td>
                              <td className="p-2.5 text-center">
                                <select
                                  disabled={!allowOrgEval}
                                  value={sc.evalLevel}
                                  onChange={(e) => {
                                    const lv = Number(e.target.value);
                                    updateOrgField({
                                      scores: {
                                        ...(orgEval.scores || {}),
                                        [c.code]: { ...sc, evalLevel: lv },
                                      },
                                    });
                                  }}
                                  className="p-1.5 rounded-lg border border-emerald-300 font-bold bg-white disabled:bg-slate-100"
                                >
                                  {[0, 1, 2, 3, 4].map((lv) => (
                                    <option key={lv} value={lv}>
                                      Mức {lv} ({lv * 25}%)
                                    </option>
                                  ))}
                                </select>
                                <div className="text-[10px] font-bold text-emerald-700 mt-0.5">{ePts.toFixed(2)}đ</div>
                              </td>
                              <td className="p-2.5">
                                <input
                                  type="text"
                                  disabled={!allowOrgSelf && !allowOrgEval}
                                  value={sc.evidenceCode || ''}
                                  onChange={(e) => {
                                    updateOrgField({
                                      scores: {
                                        ...(orgEval.scores || {}),
                                        [c.code]: { ...sc, evidenceCode: e.target.value },
                                      },
                                    });
                                  }}
                                  placeholder="VD: CM-A1.1-01..."
                                  className="w-full p-1.5 rounded-lg border border-slate-300 text-xs bg-white disabled:bg-slate-100"
                                />
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                      <tfoot className="bg-slate-100 font-extrabold border-t border-slate-300">
                        <tr>
                          <td colSpan={2} className="p-2.5 text-right">
                            TỔNG ĐIỂM ĐÁNH GIÁ TỔ ({deptInfo.name}):
                          </td>
                          <td className="p-2.5 text-center">100.00</td>
                          <td className="p-2.5 text-center text-blue-700">{orgStats.totalS.toFixed(2)}đ</td>
                          <td className="p-2.5 text-center text-emerald-700">{orgStats.totalE.toFixed(2)}đ</td>
                          <td className="p-2.5 text-center text-amber-800">{orgStats.rank}</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>

                  {/* Điều kiện xếp loại HTXS & Nhận xét tự đánh giá / thẩm định (Mẫu TC-02) */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2">
                    <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2.5">
                      <div className="text-xs font-extrabold text-amber-950 uppercase">
                        Điều kiện xếp loại Hoàn thành xuất sắc nhiệm vụ của Tổ (Điều 10 Quy chế):
                      </div>
                      <label className="flex items-center gap-2 text-xs text-slate-800 cursor-pointer">
                        <input
                          type="checkbox"
                          disabled={!allowOrgSelf && !allowOrgEval}
                          checked={Boolean(orgEval.conditions?.onTime100)}
                          onChange={(e) =>
                            updateOrgField({
                              conditions: { ...(orgEval.conditions || {}), onTime100: e.target.checked },
                            })
                          }
                          className="w-4 h-4 accent-emerald-600"
                        />
                        <span>100% nhiệm vụ được giao hoàn thành đúng hạn</span>
                      </label>
                      <label className="flex items-center gap-2 text-xs text-slate-800 cursor-pointer">
                        <input
                          type="checkbox"
                          disabled={!allowOrgSelf && !allowOrgEval}
                          checked={Boolean(orgEval.conditions?.exceed30)}
                          onChange={(e) =>
                            updateOrgField({
                              conditions: { ...(orgEval.conditions || {}), exceed30: e.target.checked },
                            })
                          }
                          className="w-4 h-4 accent-emerald-600"
                        />
                        <span>Có từ 30% số nhiệm vụ trở lên hoàn thành vượt mức</span>
                      </label>
                      <label className="flex items-center gap-2 text-xs text-slate-800 cursor-pointer">
                        <input
                          type="checkbox"
                          disabled={!allowOrgSelf && !allowOrgEval}
                          checked={Boolean(orgEval.conditions?.fixedAllIssues)}
                          onChange={(e) =>
                            updateOrgField({
                              conditions: { ...(orgEval.conditions || {}), fixedAllIssues: e.target.checked },
                            })
                          }
                          className="w-4 h-4 accent-emerald-600"
                        />
                        <span>Đã khắc phục hết hạn chế, tồn tại được chỉ ra trong năm đánh giá</span>
                      </label>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                      <div className="text-xs font-extrabold text-slate-800 uppercase">
                        Nhận xét tự đánh giá của Tổ &amp; Ý kiến thẩm định của PHT (In vào Mẫu TC-02):
                      </div>
                      <textarea
                        rows={2}
                        disabled={!allowOrgSelf}
                        value={orgEval.strengths || ''}
                        onChange={(e) => updateOrgField({ strengths: e.target.value })}
                        placeholder="Ưu điểm nổi bật của Tổ trong năm học 2026 - 2027..."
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
                </div>
              )}

              {/* BẢNG 2: SỔ THEO DÕI 12 NHIỆM VỤ KẾ HOẠCH TỔ (MẪU TC-03) */}
              {orgSubTab === 'tc03' && (
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
                  <div className="text-xs text-slate-600">
                    Tổ trưởng cập nhật kết quả lũy kế, tỷ lệ hoàn thành và mã minh chứng hằng tháng cho từng đầu việc được Hiệu trưởng giao theo <b>Mẫu TC-01</b>.
                  </div>
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-100 font-bold text-slate-700 border-b border-slate-200">
                        <tr>
                          <th className="p-2.5 text-center w-16">Mã</th>
                          <th className="p-2.5 min-w-[220px]">Nhiệm vụ giao cho Tổ</th>
                          <th className="p-2.5 text-center w-20">Điểm (25/30)</th>
                          <th className="p-2.5 min-w-[200px]">Kết quả lũy kế trực tuyến</th>
                          <th className="p-2.5 text-center w-20">Tỷ lệ (%)</th>
                          <th className="p-2.5 text-center w-24">Vượt mức</th>
                          <th className="p-2.5 w-40">Mã minh chứng</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {orgTasksList.map((t) => {
                          const trk = orgEval.taskTracking?.[t.code] || {
                            resultText: '',
                            percent: 0,
                            onTime: true,
                            exceeded: false,
                            evidenceCode: '',
                          };
                          return (
                            <tr key={t.code} className="hover:bg-slate-50">
                              <td className="p-2.5 text-center font-bold text-teal-700">{t.code}</td>
                              <td className="p-2.5">
                                <div className="font-medium text-slate-900">{t.name}</div>
                                <div className="text-[11px] text-slate-500 mt-0.5">Sản phẩm: {t.product}</div>
                              </td>
                              <td className="p-2.5 text-center font-bold">
                                {t.p25} / {t.p30}
                              </td>
                              <td className="p-2.5">
                                <input
                                  type="text"
                                  disabled={!allowOrgSelf && !allowOrgEval}
                                  value={trk.resultText || ''}
                                  onChange={(e) =>
                                    updateOrgField({
                                      taskTracking: {
                                        ...(orgEval.taskTracking || {}),
                                        [t.code]: { ...trk, resultText: e.target.value },
                                      },
                                    })
                                  }
                                  placeholder="Nhập kết quả thực hiện..."
                                  className="w-full p-1.5 rounded-lg border border-slate-300 text-xs bg-white disabled:bg-slate-100"
                                />
                              </td>
                              <td className="p-2.5 text-center">
                                <input
                                  type="number"
                                  min="0"
                                  max="120"
                                  disabled={!allowOrgSelf && !allowOrgEval}
                                  value={trk.percent || 0}
                                  onChange={(e) =>
                                    updateOrgField({
                                      taskTracking: {
                                        ...(orgEval.taskTracking || {}),
                                        [t.code]: { ...trk, percent: Number(e.target.value) || 0 },
                                      },
                                    })
                                  }
                                  className="w-16 p-1 text-center font-bold border border-slate-300 rounded-lg bg-white disabled:bg-slate-100"
                                />
                              </td>
                              <td className="p-2.5 text-center">
                                <input
                                  type="checkbox"
                                  disabled={!allowOrgSelf && !allowOrgEval}
                                  checked={Boolean(trk.exceeded)}
                                  onChange={(e) =>
                                    updateOrgField({
                                      taskTracking: {
                                        ...(orgEval.taskTracking || {}),
                                        [t.code]: { ...trk, exceeded: e.target.checked },
                                      },
                                    })
                                  }
                                  className="w-4 h-4 accent-teal-600"
                                />
                              </td>
                              <td className="p-2.5">
                                <input
                                  type="text"
                                  disabled={!allowOrgSelf && !allowOrgEval}
                                  value={trk.evidenceCode || ''}
                                  onChange={(e) =>
                                    updateOrgField({
                                      taskTracking: {
                                        ...(orgEval.taskTracking || {}),
                                        [t.code]: { ...trk, evidenceCode: e.target.value },
                                      },
                                    })
                                  }
                                  placeholder="VD: VP-VP01-01"
                                  className="w-full p-1.5 rounded-lg border border-slate-300 text-xs bg-white disabled:bg-slate-100"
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
            </div>
          );
        })()}

        {/* ================================================================== */}
        {/* PHÂN HỆ 5: TRUNG TÂM XUẤT BIỂU MẪU WORD CHUẨN PHỤ LỤC 5 & PHỤ LỤC 6 */}
        {/* ================================================================== */}
        {activeTab === 'exports' && (
          <div className="space-y-6">
            {/* Thanh chọn đối tượng xuất chung */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    TRUNG TÂM XUẤT TRỌN BỘ 13 BIỂU MẪU MICROSOFT WORD (.DOC) CHUẨN QUY CHẾ
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Chuẩn hóa 100% thể thức hành chính, khổ giấy A4 dọc/ngang theo Phụ lục 5 (TC-01 đến TC-06) &amp; Phụ lục 6 (Biểu mẫu 01 đến 07)
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    1. Chọn Tổ chuyên môn / Văn phòng (cho BM 04, 05 &amp; TC-01..06)
                  </label>
                  <select
                    value={selectedOrgId}
                    onChange={(e) => {
                      const dId = e.target.value;
                      setSelectedOrgId(dId);
                      const firstInDept = allStaffArray.find((s) => s.dept === dId);
                      if (firstInDept) setSelectedStaffId(firstInDept.id);
                    }}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs font-bold text-slate-900"
                  >
                    {DEPARTMENTS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    2. Chọn Viên chức cá nhân (cho BM 01, 02, 03, 07)
                  </label>
                  <select
                    value={selectedStaffId}
                    onChange={(e) => setSelectedStaffId(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-xs font-bold text-blue-900"
                  >
                    {allStaffArray.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} — {s.role}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    3. Chọn Kỳ đánh giá Quý (cho BM 02, BM 03)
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

            {/* KHỐI A: BIỂU MẪU CÁ NHÂN VIÊN CHỨC (PHỤ LỤC 6 — BM 01 ĐẾN BM 07) */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-blue-200 space-y-4">
              <div className="flex items-center justify-between border-b border-blue-100 pb-3">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[11px] font-extrabold uppercase">
                    Phụ lục 6 — Cá nhân Viên chức &amp; Người lao động
                  </span>
                  <h3 className="text-sm font-extrabold text-slate-900 mt-1">
                    BỘ 07 BIỂU MẪU THEO DÕI, ĐÁNH GIÁ, XẾP LOẠI VIÊN CHỨC (SẮP XẾP THEO 04 GIAI ĐOẠN)
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Giai đoạn 1 */}
                <div className="p-4 rounded-2xl border border-blue-200 bg-blue-50/40 flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-xs font-extrabold text-blue-900 uppercase">Giai đoạn 1: Giao nhiệm vụ</div>
                    <p className="text-[11px] text-slate-600 mt-1">Đầu năm học / Đầu mỗi Quý (trước 07 ngày làm việc)</p>
                  </div>
                  <button
                    onClick={() => exportBM02Word(targetStaff, selectedQuarter)}
                    className="w-full py-2.5 px-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center justify-between gap-2"
                  >
                    <span className="text-left">Biểu mẫu 02<br /><span className="font-normal text-[10px] text-blue-100">Phiếu giao NV Quý {selectedQuarter.replace('Q', '')} (A4 ngang)</span></span>
                    <Download className="w-4 h-4 shrink-0" />
                  </button>
                </div>

                {/* Giai đoạn 2 */}
                <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/40 flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-xs font-extrabold text-emerald-900 uppercase">Giai đoạn 2: Chấm KPI Quý</div>
                    <p className="text-[11px] text-slate-600 mt-1">Cuối Quý I (25/12), Quý II (19/3), Quý III (08/6)</p>
                  </div>
                  <button
                    onClick={() => exportBM03Word(targetStaff, selectedQuarter)}
                    className="w-full py-2.5 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center justify-between gap-2"
                  >
                    <span className="text-left">Biểu mẫu 03<br /><span className="font-normal text-[10px] text-emerald-100">Bảng tính điểm Quý {selectedQuarter.replace('Q', '')} (A4 ngang)</span></span>
                    <Download className="w-4 h-4 shrink-0" />
                  </button>
                </div>

                {/* Giai đoạn 3 */}
                <div className="p-4 rounded-2xl border border-indigo-200 bg-indigo-50/40 flex flex-col justify-between gap-2.5">
                  <div>
                    <div className="text-xs font-extrabold text-indigo-900 uppercase">Giai đoạn 3: Tự đánh giá &amp; Họp tổ</div>
                    <p className="text-[11px] text-slate-600 mt-1">Cuối năm học (Chậm nhất 12/6 – 16/6/2027)</p>
                  </div>
                  <div className="space-y-2">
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
                    <button
                      onClick={() => exportBM04Word(selectedOrgId)}
                      className="w-full py-2 px-3 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-indigo-900 text-xs font-bold flex items-center justify-between gap-2"
                    >
                      <span className="text-left">Biểu mẫu 04 <span className="font-normal text-[10px] text-slate-500">(Tổng hợp Tổ A4 ngang)</span></span>
                      <Download className="w-3.5 h-3.5 shrink-0" />
                    </button>
                    <button
                      onClick={() => exportBM05Word(selectedOrgId)}
                      className="w-full py-2 px-3 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-300 text-indigo-900 text-xs font-bold flex items-center justify-between gap-2"
                    >
                      <span className="text-left">Biểu mẫu 05 <span className="font-normal text-[10px] text-slate-500">(Biên bản họp A4 dọc)</span></span>
                      <Download className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </div>
                </div>

                {/* Giai đoạn 4 */}
                <div className="p-4 rounded-2xl border border-amber-200 bg-amber-50/40 flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-xs font-extrabold text-amber-900 uppercase">Giai đoạn 4: Xếp loại toàn Trường</div>
                    <p className="text-[11px] text-slate-600 mt-1">Đối chiếu tỷ lệ 20%/25% &amp; Quyết định của Hiệu trưởng (25/6/2027)</p>
                  </div>
                  <button
                    onClick={exportBM06Word}
                    className="w-full py-2.5 px-3 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold flex items-center justify-between gap-2"
                  >
                    <span className="text-left">Biểu mẫu 06<br /><span className="font-normal text-[10px] text-amber-100">Tổng hợp 84 CBGVNV theo nhóm (A4 ngang)</span></span>
                    <Download className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>
            </div>

            {/* KHỐI B: BIỂU MẪU TẬP THỂ 07 TỔ (PHỤ LỤC 5 — TC-01 ĐẾN TC-06) */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-teal-200 space-y-4">
              <div className="flex items-center justify-between border-b border-teal-100 pb-3">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 text-[11px] font-extrabold uppercase">
                    Phụ lục 5 — Tập thể 07 Tổ chuyên môn &amp; Tổ Văn phòng
                  </span>
                  <h3 className="text-sm font-extrabold text-slate-900 mt-1">
                    BỘ 06 BIỂU MẪU ĐÁNH GIÁ, XẾP LOẠI CHẤT LƯỢNG TỔ (SẮP XẾP THEO 03 GIAI ĐOẠN)
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Giai đoạn 1 Tổ */}
                <div className="p-4 rounded-2xl border border-teal-200 bg-teal-50/40 flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-xs font-extrabold text-teal-900 uppercase">Giai đoạn 1: Giao nhiệm vụ đầu năm</div>
                    <p className="text-[11px] text-slate-600 mt-1">Hiệu trưởng giao cho 06 Tổ CM (CM01–CM12) &amp; Tổ VP (VP01–VP12)</p>
                  </div>
                  <button
                    onClick={() => exportTC01Word(selectedOrgId)}
                    className="w-full py-2.5 px-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold flex items-center justify-between gap-2"
                  >
                    <span className="text-left">Mẫu TC-01<br /><span className="font-normal text-[10px] text-teal-100">Danh mục NV giao cho Tổ (A4 ngang)</span></span>
                    <Download className="w-4 h-4 shrink-0" />
                  </button>
                </div>

                {/* Giai đoạn 2 Tổ */}
                <div className="p-4 rounded-2xl border border-sky-200 bg-sky-50/40 flex flex-col justify-between gap-2.5">
                  <div>
                    <div className="text-xs font-extrabold text-sky-900 uppercase">Giai đoạn 2: Theo dõi hằng tháng &amp; Minh chứng</div>
                    <p className="text-[11px] text-slate-600 mt-1">Tổ trưởng cập nhật cuối mỗi tháng &amp; lưu trữ minh chứng</p>
                  </div>
                  <div className="space-y-2">
                    <button
                      onClick={() => exportTC03Word(selectedOrgId)}
                      className="w-full py-2 px-3 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-xs font-bold flex items-center justify-between gap-2"
                    >
                      <span className="text-left">Mẫu TC-03 <span className="font-normal text-[10px] text-sky-100">(Sổ theo dõi NV A4 ngang)</span></span>
                      <Download className="w-3.5 h-3.5 shrink-0" />
                    </button>
                    <button
                      onClick={() => exportTC04Word(selectedOrgId)}
                      className="w-full py-2 px-3 rounded-xl bg-white hover:bg-sky-100 border border-sky-300 text-sky-900 text-xs font-bold flex items-center justify-between gap-2"
                    >
                      <span className="text-left">Mẫu TC-04 <span className="font-normal text-[10px] text-slate-500">(Danh mục minh chứng A4 ngang)</span></span>
                      <Download className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </div>
                </div>

                {/* Giai đoạn 3 Tổ */}
                <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/40 flex flex-col justify-between gap-2.5">
                  <div>
                    <div className="text-xs font-extrabold text-emerald-900 uppercase">Giai đoạn 3: Tự đánh giá &amp; Công nhận</div>
                    <p className="text-[11px] text-slate-600 mt-1">Tổ tự chấm (05/6) &rarr; PHT thẩm định &rarr; HT công nhận (10/6)</p>
                  </div>
                  <div className="space-y-2">
                    <button
                      onClick={() => exportTC06Word(selectedOrgId)}
                      className="w-full py-2 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center justify-between gap-2"
                    >
                      <span className="text-left">Mẫu TC-06 <span className="font-normal text-[10px] text-emerald-100">(Chấm chi tiết 25 TC A4 dọc)</span></span>
                      <Download className="w-3.5 h-3.5 shrink-0" />
                    </button>
                    <button
                      onClick={() => exportTC02Word(selectedOrgId)}
                      className="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-between gap-2"
                    >
                      <span className="text-left">Mẫu TC-02 <span className="font-normal text-[10px] text-emerald-100">(Bản tự đánh giá A4 dọc)</span></span>
                      <Download className="w-3.5 h-3.5 shrink-0" />
                    </button>
                    <button
                      onClick={exportTC05Word}
                      className="w-full py-2 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center justify-between gap-2"
                    >
                      <span className="text-left">Mẫu TC-05 <span className="font-normal text-[10px] text-amber-100">(Tổng hợp 07 Tổ A4 ngang)</span></span>
                      <Download className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* KHỐI C: TÀI LIỆU HƯỚNG DẪN & DANH MỤC VỊ TRÍ VIỆC LÀM */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-bold text-slate-700">
                Tài liệu tham chiếu &amp; Hướng dẫn vận hành hệ thống Trường THPT Nam Trực:
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={exportAllCatalogsWord}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  Tải Danh mục 11 Vị trí việc làm (.doc)
                </button>
                <button
                  onClick={exportUserManualWord}
                  className="px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-950 text-xs font-bold flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  Tải Tài liệu Hướng dẫn Sử dụng (.doc)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* PHÂN HỆ 6: DANH SÁCH 84 CBGVNV & QUẢN TRỊ GOOGLE SHEETS CLOUD      */}
        {/* ================================================================== */}
        {activeTab === 'admin' && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <h2 className="text-base font-extrabold text-slate-900">
                CẤU HÌNH ĐỒNG BỘ GOOGLE SHEETS CLOUD & QUY TẮC XÉT TRẦN HTXS
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Đường dẫn Google Apps Script Web App (CSDL Trường THPT Nam Trực)
                  </label>
                  <input
                    type="text"
                    value={appData.gasUrl}
                    onChange={(e) => setAppData((prev) => ({ ...prev, gasUrl: e.target.value }))}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-mono"
                  />
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-amber-50 border border-amber-200">
                  <input
                    type="checkbox"
                    id="chkExcellent25"
                    checked={appData.schoolExcellent25}
                    disabled={currentUser.id !== 'ADMIN' && currentUser.id !== 101}
                    onChange={(e) =>
                      setAppData((prev) => ({ ...prev, schoolExcellent25: e.target.checked }))
                    }
                    className="w-4 h-4 accent-amber-600"
                  />
                  <label htmlFor="chkExcellent25" className="text-xs font-bold text-amber-950">
                    Trường được Sở GD&ĐT công nhận Hoàn thành xuất sắc nhiệm vụ (Áp dụng trần 25% = [N ÷ 5] thay vì 20% = [N ÷ 6])
                  </label>
                </div>
              </div>

              {currentUser.id === 'ADMIN' && (
                <div className="pt-3 border-t border-slate-200 space-y-2">
                  <div className="text-xs font-extrabold uppercase text-slate-700">
                    Công cụ quản trị kỹ thuật hệ thống (Chỉ dành cho Admin):
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      onClick={() => {
                        setAppData((prev) => {
                          const updatedStaff = { ...prev.staff };
                          Object.keys(updatedStaff).forEach((k) => {
                            const st = updatedStaff[k];
                            const resetQuarters = {};
                            ['Q1', 'Q2', 'Q3'].forEach((qKey) => {
                              resetQuarters[qKey] = {
                                tasks: st.quarters[qKey].tasks.map((t) => ({
                                  ...t,
                                  selfSL: 0,
                                  selfCL: 0,
                                  selfTD: 0,
                                  evalSL: 0,
                                  evalCL: 0,
                                  evalTD: 0,
                                  evidenceNote: '',
                                  evidenceFiles: [],
                                  evalNote: '',
                                })),
                                approvals: { step1: null, step2: null, step3: null, step4: null },
                              };
                            });
                            const resetGen = {};
                            GENERAL_CRITERIA_30.forEach((g) => {
                              resetGen[g.id] = { self: 0, eval: 0 };
                            });
                            updatedStaff[k] = {
                              ...st,
                              quarters: resetQuarters,
                              generalScores: resetGen,
                            };
                          });
                          return { ...prev, staff: updatedStaff };
                        });
                        appendLog(currentUser, 'Đặt lại toàn bộ điểm KPI Quý & Tiêu chí chung của 84 CBGVNV về 0%');
                        showToast('Đã đặt lại toàn bộ điểm về 0% (giữ nguyên danh sách & mật khẩu)!');
                      }}
                      className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-1.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Đặt lại toàn bộ điểm về 0%
                    </button>
                    <button
                      onClick={() => {
                        setAppData((prev) => {
                          const updated = { ...prev.staff };
                          Object.keys(updated).forEach((k) => {
                            updated[k] = { ...updated[k], password: '' };
                          });
                          return { ...prev, staff: updated };
                        });
                        appendLog(currentUser, 'Đặt lại toàn bộ mật khẩu 84 CBGVNV về mặc định 123456');
                        showToast('Đã đặt lại mật khẩu toàn bộ 84 tài khoản về 123456.');
                      }}
                      className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5"
                    >
                      <KeyRound className="w-3.5 h-3.5" />
                      Đặt lại mật khẩu gốc (123456)
                    </button>
                    <button
                      onClick={() => {
                        const fresh = createInitialData();
                        setAppData((prev) => ({ ...fresh, gasUrl: prev.gasUrl }));
                        appendLog(currentUser, 'Khôi phục dữ liệu gốc 84 CBGVNV & Danh mục vị trí chuẩn');
                        showToast('Đã khôi phục dữ liệu gốc chuẩn hóa 84 CBGVNV!');
                      }}
                      className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-1.5"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Khôi phục dữ liệu gốc 84 CBGVNV & Danh mục chuẩn
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* DANH SÁCH 84 CBGVNV THEO TỔ (TỔ TRƯỞNG -> TỔ PHÓ -> ABC TÊN) */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-sm font-extrabold text-slate-900 uppercase">
                  Danh sách 84 CBGVNV Trường THPT Nam Trực (Sắp xếp: Tổ trưởng → Tổ phó → ABC Tên)
                </h3>
                <div className="flex flex-wrap gap-2">
                  <select
                    value={staffFilterDept}
                    onChange={(e) => setStaffFilterDept(e.target.value)}
                    className="p-2 rounded-xl border border-slate-300 text-xs font-bold"
                  >
                    <option value="ALL">Tất cả 07 Tổ (84 người)</option>
                    {DEPARTMENTS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                  <select
                    value={staffFilterGroup}
                    onChange={(e) => setStaffFilterGroup(e.target.value)}
                    className="p-2 rounded-xl border border-slate-300 text-xs font-bold"
                  >
                    <option value="ALL">Tất cả Nhóm đánh giá</option>
                    <option value="1">Nhóm 1 (CBQL: 14)</option>
                    <option value="2">Nhóm 2 (Giáo viên: 62)</option>
                    <option value="3">Nhóm 3 (VC hỗ trợ: 04)</option>
                    <option value="4">HĐLĐ (03 người)</option>
                  </select>
                  <select
                    value={staffFilterParty}
                    onChange={(e) => setStaffFilterParty(e.target.value)}
                    className="p-2 rounded-xl border border-slate-300 text-xs font-bold"
                  >
                    <option value="ALL">Đảng viên & Quần chúng</option>
                    <option value="PARTY">Đảng viên</option>
                    <option value="NON_PARTY">Quần chúng</option>
                  </select>
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={staffSearch}
                      onChange={(e) => setStaffSearch(e.target.value)}
                      placeholder="Tìm họ tên, lớp CN..."
                      className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto max-h-[500px] border border-slate-200 rounded-xl">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 font-bold text-slate-700 sticky top-0 border-b border-slate-200">
                    <tr>
                      <th className="p-2.5 text-center w-10">TT</th>
                      <th className="p-2.5">Họ và tên</th>
                      <th className="p-2.5">Tổ công tác</th>
                      <th className="p-2.5">Chức vụ / Vị trí</th>
                      <th className="p-2.5 text-center">Nhóm</th>
                      <th className="p-2.5 text-center">Đảng viên</th>
                      <th className="p-2.5">Phân công giảng dạy & Kiêm nhiệm</th>
                      {currentUser.id === 'ADMIN' && (
                        <th className="p-2.5 text-center w-36">Quản trị tài khoản</th>
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {allStaffArray
                      .filter(
                        (s) =>
                          (staffFilterDept === 'ALL' || s.dept === staffFilterDept) &&
                          (staffFilterGroup === 'ALL' || String(s.group) === staffFilterGroup) &&
                          (staffFilterParty === 'ALL' ||
                            (staffFilterParty === 'PARTY' ? s.isParty : !s.isParty)) &&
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
                          <td className="p-2 font-semibold text-blue-800">{s.role}</td>
                          <td className="p-2 text-center font-bold">
                            {s.group === 0 ? 'HT' : s.group === 4 ? 'HĐLĐ' : `Nhóm ${s.group}`}
                          </td>
                          <td className="p-2 text-center">
                            {s.isParty ? (
                              <span className="px-2 py-0.5 rounded bg-red-50 text-red-700 font-bold text-[11px]">
                                Đảng viên
                              </span>
                            ) : (
                              <span className="text-slate-500 text-[11px]">Quần chúng</span>
                            )}
                          </td>
                          <td className="p-2 text-slate-600">{s.teachingLoad}</td>
                          {currentUser.id === 'ADMIN' && (
                            <td className="p-2 text-center">
                              <div className="flex flex-col items-center gap-1">
                                <span
                                  className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                                    s.password
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : 'bg-slate-100 text-slate-600'
                                  }`}
                                >
                                  {s.password ? 'Đã đổi MK riêng' : 'MK mặc định'}
                                </span>
                                {s.password && (
                                  <button
                                    onClick={() => {
                                      setAppData((prev) => ({
                                        ...prev,
                                        staff: {
                                          ...prev.staff,
                                          [s.id]: { ...prev.staff[s.id], password: '' },
                                        },
                                      }));
                                      appendLog(currentUser, `Reset mật khẩu của ${s.name} về 123456`);
                                      showToast(`Đã đặt lại mật khẩu của ${s.name} về 123456.`);
                                    }}
                                    className="px-2 py-0.5 rounded bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-[10px]"
                                  >
                                    Reset 123456
                                  </button>
                                )}
                              </div>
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
        {/* PHÂN HỆ 7: NHẬT KÝ NGƯỜI DÙNG CHI TIẾT ĐẾN TỪNG GIÂY (ADMIN)        */}
        {/* ================================================================== */}
        {activeTab === 'logs' && (currentUser.id === 'ADMIN' || currentUser.id === 101) && (() => {
          const filteredLogs = (appData.auditLogs || []).filter((l) => {
            if (logDeptFilter !== 'ALL' && l.dept !== logDeptFilter) return false;
            if (logUserFilter !== 'ALL' && l.userId !== logUserFilter) return false;
            let entryIso = l.isoDate || '';
            if (!entryIso && l.time) {
              const m = l.time.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
              if (m) {
                entryIso = `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
              }
            }
            if (logFromDate && entryIso && entryIso < logFromDate) return false;
            if (logToDate && entryIso && entryIso > logToDate) return false;
            if (
              logSearch &&
              !l.action.toLowerCase().includes(logSearch.toLowerCase()) &&
              !l.userName.toLowerCase().includes(logSearch.toLowerCase())
            ) {
              return false;
            }
            return true;
          });

          const exportLogsWord = () => {
            const rows = filteredLogs
              .map(
                (l, idx) => `
              <tr>
                <td class="center">${idx + 1}</td>
                <td class="center">${l.time}</td>
                <td class="bold">${l.userName}</td>
                <td>${
                  l.dept === 'TOAN_TRUONG'
                    ? 'Toàn Trường'
                    : DEPARTMENTS.find((d) => d.id === l.dept)?.name || l.dept
                }</td>
                <td>${l.action}</td>
              </tr>`
              )
              .join('');
            const html = `
              ${getHeaderWordHtml('Báo cáo Quản trị Hệ thống')}
              <h2>NHẬT KÝ HOẠT ĐỘNG NGƯỜI DÙNG TRÊN HỆ THỐNG ĐÁNH GIÁ VIÊN CHỨC</h2>
              <div class="center italic" style="margin-bottom:8px;">Năm học 2026 - 2027 • Tổng số bản ghi trích xuất: ${filteredLogs.length}</div>
              <table>
                <thead>
                  <tr>
                    <th style="width:5%">TT</th>
                    <th style="width:18%">Thời gian (Giây)</th>
                    <th style="width:22%">Người thực hiện</th>
                    <th style="width:18%">Tổ công tác</th>
                    <th style="width:37%">Nội dung thao tác chi tiết</th>
                  </tr>
                </thead>
                <tbody>${rows}</tbody>
              </table>`;
            downloadWordHtml('Nhat_ky_nguoi_dung_KPI_THPT_Nam_Truc.doc', 'Nhật ký người dùng', html, true);
          };

          return (
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    7. NHẬT KÝ HOẠT ĐỘNG NGƯỜI DÙNG HỆ THỐNG (85 TÀI KHOẢN)
                  </h2>
                  <p className="text-xs text-slate-500">
                    Lưu vết tự động đến từng giây mọi thao tác đăng nhập, sửa điểm, nhập file BM 03, nộp minh chứng và ký phê duyệt
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={exportLogsWord}
                    className="px-3 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Xuất Nhật ký (.doc)
                  </button>
                  {currentUser.id === 'ADMIN' && (
                    <button
                      onClick={() => {
                        setAppData((prev) => ({
                          ...prev,
                          auditLogs: (prev.auditLogs || []).slice(0, 50),
                        }));
                        showToast('Đã dọn nhật ký cũ, giữ lại 50 thao tác gần nhất.');
                      }}
                      className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 text-xs font-bold flex items-center gap-1.5"
                    >
                      <Trash2 className="w-3.5 h-3.5 text-red-600" />
                      Dọn nhật ký cũ (giữ 50 dòng)
                    </button>
                  )}
                </div>
              </div>

              {/* 05 BỘ LỌC TRA CỨU NHẬT KÝ ADMIN */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                    1. Lọc theo Tổ công tác
                  </label>
                  <select
                    value={logDeptFilter}
                    onChange={(e) => setLogDeptFilter(e.target.value)}
                    className="w-full p-2 rounded-xl border border-slate-300 bg-white text-xs font-bold"
                  >
                    <option value="ALL">Tất cả 07 Tổ & Admin</option>
                    <option value="TOAN_TRUONG">Toàn Trường (Admin)</option>
                    {DEPARTMENTS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                    2. Người thực hiện (85 TK)
                  </label>
                  <select
                    value={logUserFilter}
                    onChange={(e) => setLogUserFilter(e.target.value)}
                    className="w-full p-2 rounded-xl border border-slate-300 bg-white text-xs font-bold"
                  >
                    <option value="ALL">Tất cả 85 tài khoản</option>
                    <option value="ADMIN">Quản trị hệ thống (Admin)</option>
                    {allStaffArray.map((s) => (
                      <option key={s.id} value={String(s.id)}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                    3. Từ ngày
                  </label>
                  <input
                    type="date"
                    value={logFromDate}
                    onChange={(e) => setLogFromDate(e.target.value)}
                    className="w-full p-1.5 rounded-xl border border-slate-300 bg-white text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                    4. Đến ngày
                  </label>
                  <input
                    type="date"
                    value={logToDate}
                    onChange={(e) => setLogToDate(e.target.value)}
                    className="w-full p-1.5 rounded-xl border border-slate-300 bg-white text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                    5. Tìm nội dung / đối tượng
                  </label>
                  <div className="flex gap-1">
                    <input
                      type="text"
                      value={logSearch}
                      onChange={(e) => setLogSearch(e.target.value)}
                      placeholder="Nhập từ khóa..."
                      className="w-full p-2 rounded-xl border border-slate-300 bg-white text-xs"
                    />
                    {(logDeptFilter !== 'ALL' ||
                      logUserFilter !== 'ALL' ||
                      logFromDate ||
                      logToDate ||
                      logSearch) && (
                      <button
                        onClick={() => {
                          setLogDeptFilter('ALL');
                          setLogUserFilter('ALL');
                          setLogFromDate('');
                          setLogToDate('');
                          setLogSearch('');
                        }}
                        title="Xóa bộ lọc"
                        className="px-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="text-xs text-slate-600 font-semibold">
                Hiển thị <b>{filteredLogs.length}</b> bản ghi nhật ký hệ thống
              </div>

              <div className="overflow-x-auto max-h-[500px] border border-slate-200 rounded-xl">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 font-bold text-slate-700 sticky top-0 border-b border-slate-200">
                    <tr>
                      <th className="p-2.5 text-center w-12">TT</th>
                      <th className="p-2.5 w-44">Thời gian (đến giây)</th>
                      <th className="p-2.5 w-52">Người thực hiện</th>
                      <th className="p-2.5 w-44">Tổ công tác</th>
                      <th className="p-2.5">Nội dung thao tác chi tiết</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredLogs.map((l, idx) => (
                      <tr key={l.id} className="hover:bg-slate-50">
                        <td className="p-2.5 text-center text-slate-500">{idx + 1}</td>
                        <td className="p-2.5 font-mono text-[11px] text-slate-600">{l.time}</td>
                        <td className="p-2.5 font-bold text-slate-900">{l.userName}</td>
                        <td className="p-2.5 text-slate-600">
                          {l.dept === 'TOAN_TRUONG'
                            ? 'Toàn Trường'
                            : DEPARTMENTS.find((d) => d.id === l.dept)?.name || l.dept}
                        </td>
                        <td className="p-2.5 text-slate-800">{l.action}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })()}
      </main>

      {/* ==================================================================== */}
      {/* MODAL 1: NỘP MINH CHỨNG TRỰC TUYẾN CHO TỪNG ĐẦU VIỆC                 */}
      {/* ==================================================================== */}
      {evidenceModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-sm font-extrabold text-slate-900">
                MINH CHỨNG TRỰC TUYẾN — [{evidenceModal.code}]
              </h3>
              <button onClick={() => setEvidenceModal(null)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-600">{evidenceModal.name}</p>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Đính kèm tệp minh chứng từ máy tính (PDF, Word, Excel, Ảnh):
              </label>
              <input
                type="file"
                multiple
                disabled={!canEditSelf}
                onChange={(e) => {
                  const files = Array.from(e.target.files || []).map((f) => ({
                    name: f.name,
                    size: `${Math.round(f.size / 1024)} KB`,
                  }));
                  setEvidenceModal((prev) => ({
                    ...prev,
                    evidenceFiles: [...(prev.evidenceFiles || []), ...files],
                  }));
                }}
                className="w-full text-xs border border-slate-300 rounded-xl p-2"
              />
              {(evidenceModal.evidenceFiles || []).length > 0 && (
                <ul className="mt-2 space-y-1 text-xs text-emerald-800 bg-emerald-50 p-2.5 rounded-xl">
                  {evidenceModal.evidenceFiles.map((f, i) => (
                    <li key={i} className="flex justify-between items-center">
                      <span>• {f.name} ({f.size})</span>
                      {canEditSelf && (
                        <button
                          onClick={() =>
                            setEvidenceModal((prev) => ({
                              ...prev,
                              evidenceFiles: prev.evidenceFiles.filter((_, idx) => idx !== i),
                            }))
                          }
                          className="text-red-600 font-bold"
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
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Mô tả sản phẩm / Đường dẫn minh chứng điện tử (vnEdu, iOffice, Drive):
              </label>
              <textarea
                rows={3}
                disabled={!canEditSelf}
                value={evidenceModal.evidenceNote || ''}
                onChange={(e) =>
                  setEvidenceModal((prev) => ({ ...prev, evidenceNote: e.target.value }))
                }
                placeholder="Nhập số hiệu văn bản, đường dẫn Drive hoặc mô tả sản phẩm hoàn thành..."
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setEvidenceModal(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold"
              >
                Đóng
              </button>
              {canEditSelf && (
                <button
                  onClick={() =>
                    handleSaveEvidence(
                      evidenceModal.id,
                      evidenceModal.evidenceNote || '',
                      evidenceModal.evidenceFiles || []
                    )
                  }
                  className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold"
                >
                  Lưu minh chứng trực tuyến
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 2: NHẬP NGƯỢC ĐIỂM TỪ FILE WORD BM 03                          */}
      {/* ==================================================================== */}
      {bm03ImportModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-sm font-extrabold text-slate-900">
                NHẬP NGƯỢC ĐIỂM KPI TỪ BIỂU MẪU 03 (.DOC / COPY-PASTE TỪ WORD)
              </h3>
              <button
                onClick={() => {
                  setBm03ImportModal(false);
                  setBm03ParsedPreview(null);
                }}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
              <b>Lưu ý quy định:</b> Hệ thống chỉ nhận dữ liệu điểm tỷ lệ (SL%, CL%, TĐ%) từ tệp Word BM 03. Minh chứng bắt buộc phải nộp trực tuyến tại cột <i>Minh chứng trực tuyến</i>.
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Cách 1: Chọn tệp Biểu mẫu 03 (.doc) đã điền điểm từ máy tính
                </label>
                <input
                  ref={fileInputBm03Ref}
                  type="file"
                  accept=".doc,.html,.htm"
                  onChange={handleBm03FileUpload}
                  className="w-full text-xs border border-slate-300 rounded-xl p-2"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Cách 2: Hoặc bôi đen bảng trong Microsoft Word bấm Ctrl+C rồi dán Ctrl+V vào khung dưới đây
                </label>
                <div
                  contentEditable
                  onPaste={(e) => {
                    e.preventDefault();
                    const html = e.clipboardData.getData('text/html') || e.clipboardData.getData('text/plain');
                    setBm03PasteText('Đã dán dữ liệu bảng từ Word...');
                    const map = parseBM03HtmlTable(html);
                    if (Object.keys(map).length > 0) {
                      setBm03ParsedPreview(map);
                      showToast(`Đã nhận diện ${Object.keys(map).length} đầu việc từ bảng Word!`);
                    } else {
                      showToast('Chưa nhận diện được mã công việc trong vùng dán. Hãy bôi đen cả cột Mã SP.', 'error');
                    }
                  }}
                  className="w-full min-h-[70px] p-3 rounded-xl border-2 border-dashed border-blue-300 bg-blue-50/40 text-xs text-slate-600 outline-none"
                >
                  {bm03PasteText || 'Nhấp chuột vào đây và bấm Ctrl + V để dán bảng Biểu mẫu 03 từ Word...'}
                </div>
              </div>

              {bm03ParsedPreview && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-xs space-y-1">
                  <div className="font-bold text-emerald-900">
                    ✓ Đã phân tích thành công {Object.keys(bm03ParsedPreview).length} đầu việc:
                  </div>
                  <div className="max-h-32 overflow-y-auto text-[11px] text-emerald-800 space-y-0.5">
                    {Object.entries(bm03ParsedPreview).map(([code, val]) => (
                      <div key={code}>
                        • <b>{code}</b>: Tự chấm ({val.sSL}% / {val.sCL}% / {val.sTD}%) — ĐG ({val.eSL}% / {val.eCL}% / {val.eTD}%)
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => {
                  setBm03ImportModal(false);
                  setBm03ParsedPreview(null);
                }}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold"
              >
                Hủy
              </button>
              <button
                disabled={!bm03ParsedPreview}
                onClick={handleConfirmImportBM03}
                className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-400 text-white text-xs font-bold"
              >
                Xác nhận nhập điểm từ BM 03
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 3: ĐỔI MẬT KHẨU CÁ NHÂN                                        */}
      {/* ==================================================================== */}
      {passwordModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900">ĐỔI MẬT KHẨU CÁ NHÂN</h3>
            <input
              type="password"
              placeholder="Mật khẩu hiện tại (mặc định: 123456)"
              value={pwForm.oldPw}
              onChange={(e) => setPwForm((p) => ({ ...p, oldPw: e.target.value }))}
              className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
            />
            <input
              type="password"
              placeholder="Mật khẩu mới (tối thiểu 4 ký tự)"
              value={pwForm.newPw}
              onChange={(e) => setPwForm((p) => ({ ...p, newPw: e.target.value }))}
              className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
            />
            <input
              type="password"
              placeholder="Nhập lại mật khẩu mới"
              value={pwForm.confirmPw}
              onChange={(e) => setPwForm((p) => ({ ...p, confirmPw: e.target.value }))}
              className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setPasswordModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold"
              >
                Hủy
              </button>
              <button
                onClick={() => {
                  const expected = currentUser.password || '123456';
                  if (pwForm.oldPw !== expected) {
                    showToast('Mật khẩu hiện tại không đúng.', 'error');
                    return;
                  }
                  if (pwForm.newPw.length < 4 || pwForm.newPw !== pwForm.confirmPw) {
                    showToast('Mật khẩu mới phải từ 4 ký tự và khớp nhau.', 'error');
                    return;
                  }
                  setAppData((prev) => ({
                    ...prev,
                    staff: {
                      ...prev.staff,
                      [currentUser.id]: { ...prev.staff[currentUser.id], password: pwForm.newPw },
                    },
                  }));
                  appendLog(currentUser, 'Đổi mật khẩu đăng nhập cá nhân');
                  showToast('Đã đổi mật khẩu thành công! Nhớ bấm Đẩy lên Cloud.');
                  setPasswordModal(false);
                  setPwForm({ oldPw: '', newPw: '', confirmPw: '' });
                }}
                className="px-4 py-2 rounded-xl bg-blue-700 text-white text-xs font-bold"
              >
                Lưu mật khẩu mới
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 4: NHẬP NGƯỢC ĐIỂM TIÊU CHÍ CHUNG TỪ FILE WORD BM 07           */}
      {/* ==================================================================== */}
      {bm07ImportModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-sm font-extrabold text-slate-900">
                NHẬP NGƯỢC ĐIỂM TIÊU CHÍ CHUNG (30Đ) TỪ BIỂU MẪU 07 (.DOC / WORD)
              </h3>
              <button
                onClick={() => {
                  setBm07ImportModal(false);
                  setBm07ParsedPreview(null);
                  setBm07PasteText('');
                }}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 space-y-1">
              <div>
                <b>Hồ sơ đang cập nhật:</b> {targetStaff.name} ({targetStaff.role})
              </div>
              <div>
                Hệ thống tự động đọc điểm số (hỗ trợ cả dấu phẩy <code>0,75</code> và dấu chấm <code>0.75</code>) hoặc chữ mức chấm (<code>Tốt</code>, <code>Khá</code>, <code>Đạt</code>) ở cột <i>Viên chức tự chấm</i> và cột <i>Người đánh giá</i> theo đúng phân quyền của bạn.
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Cách 1: Chọn tệp Biểu mẫu 07 (.doc) đã điền điểm từ máy tính
                </label>
                <input
                  ref={fileInputBm07Ref}
                  type="file"
                  accept=".doc,.html,.htm"
                  onChange={handleBm07FileUpload}
                  className="w-full text-xs border border-slate-300 rounded-xl p-2"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Cách 2: Hoặc mở tệp trên Microsoft Word, bôi đen bảng bấm Ctrl+C rồi dán Ctrl+V vào khung dưới đây
                </label>
                <div
                  contentEditable
                  onPaste={(e) => {
                    e.preventDefault();
                    const html = e.clipboardData.getData('text/html') || e.clipboardData.getData('text/plain');
                    setBm07PasteText('Đã dán dữ liệu bảng Biểu mẫu 07 từ Word...');
                    const map = parseBM07HtmlTable(html);
                    if (Object.keys(map).length > 0) {
                      setBm07ParsedPreview(map);
                      showToast(`Đã nhận diện ${Object.keys(map).length}/17 tiêu chí từ bảng Word!`);
                    } else {
                      showToast('Chưa nhận diện được mã tiêu chí (1.a – 3.c) trong vùng dán. Hãy bôi đen toàn bộ bảng BM 07.', 'error');
                    }
                  }}
                  className="w-full min-h-[70px] p-3 rounded-xl border-2 border-dashed border-emerald-300 bg-emerald-50/40 text-xs text-slate-600 outline-none"
                >
                  {bm07PasteText || 'Nhấp chuột vào đây và bấm Ctrl + V để dán bảng Biểu mẫu 07 từ Word...'}
                </div>
              </div>

              {bm07ParsedPreview && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-xs space-y-1">
                  <div className="font-bold text-emerald-900">
                    ✓ Đã phân tích thành công {Object.keys(bm07ParsedPreview).length}/17 tiêu chí (Tổng Tự chấm:{' '}
                    {round2(
                      Object.values(bm07ParsedPreview).reduce((s, v) => s + (v.self || 0), 0)
                    ).toFixed(2)}
                    đ — Tổng Người ĐG:{' '}
                    {round2(
                      Object.values(bm07ParsedPreview).reduce((s, v) => s + (v.eval || 0), 0)
                    ).toFixed(2)}
                    đ):
                  </div>
                  <div className="max-h-36 overflow-y-auto text-[11px] text-emerald-800 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-0.5">
                    {Object.entries(bm07ParsedPreview).map(([id, val]) => (
                      <div key={id}>
                        • <b>{val.code}</b> (tối đa {val.max}đ): Tự chấm{' '}
                        <b>{val.self !== null ? val.self.toFixed(2) : '-'}</b> | ĐG{' '}
                        <b>{val.eval !== null ? val.eval.toFixed(2) : '-'}</b>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => {
                  setBm07ImportModal(false);
                  setBm07ParsedPreview(null);
                  setBm07PasteText('');
                }}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold"
              >
                Hủy
              </button>
              <button
                disabled={!bm07ParsedPreview}
                onClick={handleConfirmImportBM07}
                className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-400 text-white text-xs font-bold"
              >
                Xác nhận nhập điểm từ BM 07
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 5: NHẬP NGƯỢC ĐIỂM ĐÁNH GIÁ TỔ TỪ FILE WORD MẪU TC-06         */}
      {/* ==================================================================== */}
      {tc06ImportModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-sm font-extrabold text-slate-900">
                NHẬP NGƯỢC ĐIỂM ĐÁNH GIÁ TỔ TỪ MẪU TC-06 (.DOC / WORD)
              </h3>
              <button
                onClick={() => {
                  setTc06ImportModal(false);
                  setTc06ParsedPreview(null);
                  setTc06PasteText('');
                }}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 space-y-1">
              <div>
                <b>Tổ đang cập nhật:</b> {DEPARTMENTS.find((d) => d.id === selectedOrgId)?.name}
              </div>
              <div>
                Hệ thống tự động đọc mức chấm <code>0 – 4</code> (hoặc tự quy đổi từ cột Điểm) và cột <i>Mã minh chứng</i> từ bảng <b>Mẫu TC-06</b> theo đúng quyền của Tổ trưởng hoặc PHT/HT thẩm định.
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Cách 1: Chọn tệp Mẫu TC-06 (.doc) đã điền mức chấm từ máy tính
                </label>
                <input
                  ref={fileInputTc06Ref}
                  type="file"
                  accept=".doc,.html,.htm"
                  onChange={handleTc06FileUpload}
                  className="w-full text-xs border border-slate-300 rounded-xl p-2"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Cách 2: Hoặc mở tệp trên Microsoft Word, bôi đen bảng bấm Ctrl+C rồi dán Ctrl+V vào khung dưới đây
                </label>
                <div
                  contentEditable
                  onPaste={(e) => {
                    e.preventDefault();
                    const html = e.clipboardData.getData('text/html') || e.clipboardData.getData('text/plain');
                    setTc06PasteText('Đã dán dữ liệu bảng Mẫu TC-06 từ Word...');
                    const map = parseTC06HtmlTable(html);
                    if (Object.keys(map).length > 0) {
                      setTc06ParsedPreview(map);
                      showToast(`Đã nhận diện ${Object.keys(map).length}/25 tiêu chí từ bảng Mẫu TC-06!`);
                    } else {
                      showToast('Chưa nhận diện được mã tiêu chí (A1.1 – B4.3) trong vùng dán. Hãy bôi đen toàn bộ bảng TC-06.', 'error');
                    }
                  }}
                  className="w-full min-h-[70px] p-3 rounded-xl border-2 border-dashed border-emerald-300 bg-emerald-50/40 text-xs text-slate-600 outline-none"
                >
                  {tc06PasteText || 'Nhấp chuột vào đây và bấm Ctrl + V để dán bảng Mẫu TC-06 từ Word...'}
                </div>
              </div>

              {tc06ParsedPreview && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-xs space-y-1">
                  <div className="font-bold text-emerald-900">
                    ✓ Đã phân tích thành công {Object.keys(tc06ParsedPreview).length}/25 tiêu chí:
                  </div>
                  <div className="max-h-36 overflow-y-auto text-[11px] text-emerald-800 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-0.5">
                    {Object.entries(tc06ParsedPreview).map(([code, val]) => (
                      <div key={code}>
                        • <b>{code}</b> (tối đa {val.max}đ): Tổ chấm{' '}
                        <b>{val.selfLevel !== null ? `Mức ${val.selfLevel}` : '-'}</b> | Thẩm định{' '}
                        <b>{val.evalLevel !== null ? `Mức ${val.evalLevel}` : '-'}</b>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => {
                  setTc06ImportModal(false);
                  setTc06ParsedPreview(null);
                  setTc06PasteText('');
                }}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold"
              >
                Hủy
              </button>
              <button
                disabled={!tc06ParsedPreview}
                onClick={handleConfirmImportTC06}
                className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-400 text-white text-xs font-bold"
              >
                Xác nhận nhập điểm từ Mẫu TC-06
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
