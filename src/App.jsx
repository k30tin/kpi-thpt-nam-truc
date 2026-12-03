import React, { useState, useMemo, useEffect, useRef } from 'react';
// ... existing code ...
// ============================================================================
// 9B. BỘ PHÂN TÍCH NHẬP DỮ LIỆU NGƯỢC TỪ BIỂU MẪU 03 (WORD .DOC / .DOCX / BẢNG)
// ============================================================================
const normalizeViMatchText = (str) =>
  String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const parsePercentCell = (raw) => {
  if (raw === null || raw === undefined) return null;
  const cleaned = String(raw).replace(/%/g, '').replace(/,/g, '.').trim();
  if (!cleaned || cleaned === '-' || cleaned === '—' || cleaned === '_') return null;
  const match = cleaned.match(/-?\d+(\.\d+)?/);
  if (!match) return null;
  const num = Number(match[0]);
  if (Number.isNaN(num)) return null;
  return Math.max(0, Math.min(100, round2(num)));
};

// Giải nén word/document.xml từ tệp .docx bằng DecompressionStream chuẩn của trình duyệt
const extractRowsFromDocxBuffer = async (arrayBuffer) => {
  const bytes = new Uint8Array(arrayBuffer);
  const view = new DataView(arrayBuffer);

  // Tìm End of Central Directory (0x06054b50)
  let eocdOffset = -1;
  for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65558); i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) {
    throw new Error('Không đọc được cấu trúc nén của tệp .docx');
  }

  const cdOffset = view.getUint32(eocdOffset + 16, true);
  const cdEntries = view.getUint16(eocdOffset + 10, true);
  const decoder = new TextDecoder('utf-8');
  let ptr = cdOffset;

  for (let idx = 0; idx < cdEntries && ptr + 46 <= bytes.length; idx++) {
    if (view.getUint32(ptr, true) !== 0x02014b50) break;
    const method = view.getUint16(ptr + 10, true);
    const compSize = view.getUint32(ptr + 20, true);
    const fnLen = view.getUint16(ptr + 28, true);
    const exLen = view.getUint16(ptr + 30, true);
    const commentLen = view.getUint16(ptr + 32, true);
    const localHeaderOffset = view.getUint32(ptr + 42, true);
    const fileName = decoder.decode(bytes.subarray(ptr + 46, ptr + 46 + fnLen));

    if (fileName === 'word/document.xml') {
      const localFnLen = view.getUint16(localHeaderOffset + 26, true);
      const localExLen = view.getUint16(localHeaderOffset + 28, true);
      const dataStart = localHeaderOffset + 30 + localFnLen + localExLen;
      const compData = bytes.subarray(dataStart, dataStart + compSize);

      let xmlText = '';
      if (method === 0) {
        xmlText = decoder.decode(compData);
      } else if (method === 8 && typeof DecompressionStream !== 'undefined') {
        const ds = new DecompressionStream('deflate-raw');
        const stream = new Blob([compData]).stream().pipeThrough(ds);
        xmlText = await new Response(stream).text();
      } else {
        throw new Error('Trình duyệt không hỗ trợ giải nén tệp .docx này. Hãy copy bảng trong Word và dán trực tiếp vào ô bên phải.');
      }

      const xmlDoc = new DOMParser().parseFromString(xmlText, 'application/xml');
      const trList = Array.from(xmlDoc.getElementsByTagNameNS('*', 'tr'));
      return trList.map((tr) => {
        const tcList = Array.from(tr.getElementsByTagNameNS('*', 'tc'));
        return tcList.map((tc) => {
          const pList = Array.from(tc.getElementsByTagNameNS('*', 'p'));
          if (pList.length > 0) {
            return pList
              .map((p) =>
                Array.from(p.getElementsByTagNameNS('*', 't'))
                  .map((t) => t.textContent || '')
                  .join('')
              )
              .join(' ')
              .replace(/\s+/g, ' ')
              .trim();
          }
          const texts = Array.from(tc.getElementsByTagNameNS('*', 't')).map((t) => t.textContent || '');
          return texts.join('').replace(/\s+/g, ' ').trim();
        });
      });
    }
    ptr += 46 + fnLen + exLen + commentLen;
  }
  throw new Error('Không tìm thấy nội dung bảng trong tệp .docx');
};

// Trích xuất các hàng bảng từ tệp .doc (HTML Word) hoặc dữ liệu HTML/Tab dán từ Word/Excel
const extractRowsFromHtmlOrText = (rawText) => {
  const trimmed = String(rawText || '').trim();
  if (!trimmed) return [];

  if (/<table|<tr|<td|<th/i.test(trimmed)) {
    const doc = new DOMParser().parseFromString(trimmed, 'text/html');
    const allTables = Array.from(doc.querySelectorAll('table'));
    // Ưu tiên bảng chứa nhiều dòng nhiệm vụ nhất
    let targetRows = [];
    allTables.forEach((tbl) => {
      const rows = Array.from(tbl.querySelectorAll('tr')).map((tr) =>
        Array.from(tr.querySelectorAll('th, td')).map((cell) =>
          (cell.textContent || '').replace(/\s+/g, ' ').trim()
        )
      );
      if (rows.length > targetRows.length) {
        targetRows = rows;
      }
    });
    if (targetRows.length > 0) return targetRows;
  }

  // Fallback: văn bản phân tách bằng ký tự Tab (copy từ Word/Excel)
  return trimmed
    .split(/\r?\n/)
    .map((line) => line.split('\t').map((c) => c.trim()))
    .filter((cells) => cells.length >= 4);
};

// Đối chiếu bảng BM 03 với danh sách nhiệm vụ quý hiện tại của viên chức (TUYỆT ĐỐI KHÔNG NHẬP MINH CHỨNG TỪ FILE)
const parseBM03TablesToScoreUpdates = (rows, currentTasks) => {
  if (!Array.isArray(rows) || rows.length === 0 || !Array.isArray(currentTasks)) return [];

  // Chỉ dùng vị trí cột từ dòng tiêu đề nếu dòng tiêu đề không bị lệch do rowspan (tức là có >= 12 ô và SL% nằm từ cột 3 trở đi)
  let explicitSelfCols = null;
  let explicitEvalCols = null;

  rows.slice(0, 10).forEach((r) => {
    if (r.length < 12) return;
    const slIdx = [];
    const clIdx = [];
    const tdIdx = [];
    r.forEach((cell, idx) => {
      if (idx < 3) return;
      const norm = normalizeViMatchText(cell);
      if ((norm === 'sl' || norm.startsWith('sl ') || norm === 'so luong') && !slIdx.includes(idx)) {
        slIdx.push(idx);
      }
      if ((norm === 'cl' || norm.startsWith('cl ') || norm === 'chat luong') && !clIdx.includes(idx)) {
        clIdx.push(idx);
      }
      if ((norm === 'td' || norm.startsWith('td ') || norm === 'tien do') && !tdIdx.includes(idx)) {
        tdIdx.push(idx);
      }
    });
    if (slIdx.length >= 1 && clIdx.length >= 1 && tdIdx.length >= 1) {
      explicitSelfCols = [slIdx[0], clIdx[0], tdIdx[0]];
    }
    if (slIdx.length >= 2 && clIdx.length >= 2 && tdIdx.length >= 2) {
      explicitEvalCols = [slIdx[1], clIdx[1], tdIdx[1]];
    }
  });

  const matchedByTaskId = new Map();

  rows.forEach((r) => {
    if (!r || r.length < 6) return;
    const col0 = String(r[0] || '').trim();
    const col1 = String(r[1] || '').trim();
    const col2 = String(r[2] || '').trim();
    const rowHeaderCheck = normalizeViMatchText(`${col0} ${col1} ${col2}`);
    if (
      !rowHeaderCheck ||
      rowHeaderCheck.includes('tong cong') ||
      rowHeaderCheck.includes('san pham cong viec') ||
      rowHeaderCheck.includes('noi dung cong viec') ||
      rowHeaderCheck.startsWith('truc ')
    ) {
      return;
    }

    // Xác định cột chứa tên công việc (thường là cột 2: [TT, Trục/Mã, Tên công việc, Điểm giao...]; nếu bảng rút gọn 3 cột đầu thì là cột 1)
    let nameColIdx = 2;
    if (col2.length < 5 && col1.length >= 8 && parsePercentCell(r[2]) !== null) {
      nameColIdx = 1;
    }
    const taskNameCandidate = String(r[nameColIdx] || '').trim();

    // 1. Khớp theo Mã công việc (VD: GV-01, CN-01, QL-02...)
    const firstColsUpper = `${col0} ${col1} ${col2}`.toUpperCase();
    let matchedTask = currentTasks.find(
      (t) => t.code && firstColsUpper.includes(String(t.code).toUpperCase())
    );

    // 2. Khớp theo Tên công việc chuẩn hóa
    if (!matchedTask && taskNameCandidate.length >= 5) {
      const normCandidate = normalizeViMatchText(taskNameCandidate);
      matchedTask = currentTasks.find((t) => {
        const normTask = normalizeViMatchText(t.name);
        return (
          normTask === normCandidate ||
          (normCandidate.length >= 10 && normTask.includes(normCandidate)) ||
          (normTask.length >= 10 && normCandidate.includes(normTask))
        );
      });
    }

    // 3. Khớp theo số thứ tự TT (1..N) nếu cột đầu là số nguyên hợp lệ
    if (!matchedTask && /^\d+$/.test(col0)) {
      const idx = Number(col0) - 1;
      if (idx >= 0 && idx < currentTasks.length) {
        matchedTask = currentTasks[idx];
      }
    }

    if (!matchedTask) return;

    // Cấu trúc chuẩn BM 03: [..., Tên công việc (nameColIdx), Điểm giao (+1), Tự SL (+2), Tự CL (+3), Tự TĐ (+4), KPI (+5), Điểm (+6), ĐG SL (+7), ĐG CL (+8), ĐG TĐ (+9), ...]
    const selfCols = explicitSelfCols || [nameColIdx + 2, nameColIdx + 3, nameColIdx + 4];
    const evalCols = explicitEvalCols || [nameColIdx + 7, nameColIdx + 8, nameColIdx + 9];

    const sSL = parsePercentCell(r[selfCols[0]]);
    const sCL = parsePercentCell(r[selfCols[1]]);
    const sTD = parsePercentCell(r[selfCols[2]]);
    const eSL = parsePercentCell(r[evalCols[0]]);
    const eCL = parsePercentCell(r[evalCols[1]]);
    const eTD = parsePercentCell(r[evalCols[2]]);

    // Chỉ nhận dòng có ít nhất 1 chỉ số phần trăm hợp lệ
    if ([sSL, sCL, sTD, eSL, eCL, eTD].every((v) => v === null)) return;

    matchedByTaskId.set(matchedTask.id, {
      taskId: matchedTask.id,
      code: matchedTask.code,
      name: matchedTask.name,
      axis: matchedTask.axis,
      assignedPoints: matchedTask.assignedPoints,
      oldSelf: { sl: matchedTask.selfSL, cl: matchedTask.selfCL, td: matchedTask.selfTD },
      newSelf: {
        sl: sSL !== null ? sSL : matchedTask.selfSL,
        cl: sCL !== null ? sCL : matchedTask.selfCL,
        td: sTD !== null ? sTD : matchedTask.selfTD,
      },
      oldEval: { sl: matchedTask.evalSL, cl: matchedTask.evalCL, td: matchedTask.evalTD },
      newEval: {
        sl: eSL !== null ? eSL : matchedTask.evalSL,
        cl: eCL !== null ? eCL : matchedTask.evalCL,
        td: eTD !== null ? eTD : matchedTask.evalTD,
      },
      hasOnlineEvidence:
        (Array.isArray(matchedTask.evidenceFiles) && matchedTask.evidenceFiles.length > 0) ||
        Boolean(matchedTask.evidenceNote && matchedTask.evidenceNote.trim()),
      onlineEvidenceCount: Array.isArray(matchedTask.evidenceFiles) ? matchedTask.evidenceFiles.length : 0,
    });
  });

  return currentTasks
    .filter((t) => matchedByTaskId.has(t.id))
    .map((t) => matchedByTaskId.get(t.id));
};

// ============================================================================
// 10. COMPONENT CHÍNH CỦA ỨNG DỤNG
// ============================================================================
function MainApp() {
// ... existing code ...
  // Bộ lọc riêng cho Nhật ký người dùng (chỉ Admin — hiển thị đầy đủ 85 tài khoản toàn Trường)
  const [logDeptFilter, setLogDeptFilter] = useState('ALL');
  const [logUserFilter, setLogUserFilter] = useState('ALL');
  const [logDateFrom, setLogDateFrom] = useState('');
  const [logDateTo, setLogDateTo] = useState('');
  const [logSearchText, setLogSearchText] = useState('');

  // Trạng thái Modal nhập dữ liệu ngược từ tệp BM 03 (chỉ nhập điểm SL/CL/TĐ, minh chứng nhập trực tuyến)
  const [showImportBM03Modal, setShowImportBM03Modal] = useState(false);
  const [bm03ImportFileName, setBm03ImportFileName] = useState('');
  const [bm03ImportPreview, setBm03ImportPreview] = useState([]);
  const [bm03PasteRaw, setBm03PasteRaw] = useState('');
  const bm03FileInputRef = useRef(null);
// ... existing code ...
  const auditLogs = Array.isArray(data.auditLogs) ? data.auditLogs : [];

  const filteredAuditLogs = useMemo(() => {
    return auditLogs.filter((log) => {
      if (logDeptFilter !== 'ALL') {
        const actorAcc = LOGIN_ACCOUNTS.find((u) => String(u.id) === String(log.actorId));
        if (logDeptFilter === 'ADMIN') {
          if (!actorAcc?.isAdmin && String(log.actorId) !== '0') return false;
        } else if (actorAcc?.dept !== logDeptFilter) {
          return false;
        }
      }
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
  }, [auditLogs, logDeptFilter, logUserFilter, logDateFrom, logDateTo, logSearchText]);

  // ============================================================================
  // HÀM GHI NHẬT KÝ NGƯỜI DÙNG CHI TIẾT ĐẾN TỪNG GIÂY (AUDIT LOG)
  // ============================================================================
// ... existing code ...
    setOldPin('');
    setNewPin('');
    setConfirmPin('');
    setShowPinModal(false);
    showToast('Đã cập nhật mật khẩu cá nhân mới! Lần đăng nhập sau hệ thống sẽ yêu cầu mật khẩu mới này.');
  };

  // ============================================================================
  // NHẬP DỮ LIỆU NGƯỢC TỪ FILE BM 03 (.DOC / .DOCX / BẢNG WORD) — MINH CHỨNG NHẬP TRỰC TUYẾN
  // ============================================================================
  const handleOpenBM03ImportModal = () => {
    const st = STAFF_DATA.find((s) => s.id === selectedStaffId) || STAFF_DATA[0];
    if (!canSelfScore(st, selectedQuarter) && !canEvaluateStaff(st, selectedQuarter)) {
      showToast('Bạn không có quyền nhập điểm BM 03 cho hồ sơ hoặc quý đã khóa này!', 'error');
      return;
    }
    setBm03ImportFileName('');
    setBm03ImportPreview([]);
    setBm03PasteRaw('');
    setShowImportBM03Modal(true);
  };

  const handleBM03FileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const st = STAFF_DATA.find((s) => s.id === selectedStaffId) || STAFF_DATA[0];
    const currentTasks = data.staffRecords[st.id]?.quarters?.[selectedQuarter] || [];
    setBm03ImportFileName(file.name);

    try {
      let rows = [];
      const buf = await file.arrayBuffer();
      const headerBytes = new Uint8Array(buf.slice(0, 8));

      // Kiểm tra chữ ký ZIP/DOCX (PK\x03\x04)
      const isZipDocx =
        headerBytes[0] === 0x50 &&
        headerBytes[1] === 0x4b &&
        headerBytes[2] === 0x03 &&
        headerBytes[3] === 0x04;

      // Kiểm tra chữ ký file .doc nhị phân cũ (OLE2: D0 CF 11 E0)
      const isBinaryDoc =
        headerBytes[0] === 0xd0 &&
        headerBytes[1] === 0xcf &&
        headerBytes[2] === 0x11 &&
        headerBytes[3] === 0xe0;

      if (isZipDocx || file.name.toLowerCase().endsWith('.docx')) {
        rows = await extractRowsFromDocxBuffer(buf);
      } else if (isBinaryDoc) {
        throw new Error(
          'Tệp này đang ở định dạng Word nhị phân cũ (.doc). Bạn hãy mở tệp trên Word rồi bôi đen bảng -> bấm Ctrl+C và dán (Ctrl+V) vào ô Cách 2 bên phải, hoặc lưu lại dưới dạng .docx!'
        );
      } else {
        const text = new TextDecoder('utf-8').decode(buf);
        rows = extractRowsFromHtmlOrText(text);
      }

      const preview = parseBM03TablesToScoreUpdates(rows, currentTasks);
      setBm03ImportPreview(preview);
      if (preview.length === 0) {
        showToast('Không nhận diện được dòng điểm hợp lệ trong tệp BM 03. Bạn có thể mở Word, copy bảng và dán vào ô Cách 2!', 'error');
      } else {
        showToast(`Đã đọc thành công ${preview.length} đầu việc từ tệp "${file.name}".`);
      }
    } catch (err) {
      console.error('Lỗi đọc tệp BM 03:', err);
      showToast(err?.message || 'Không đọc được tệp BM 03. Hãy thử copy bảng từ Word và dán trực tiếp!', 'error');
    } finally {
      e.target.value = '';
    }
  };

  const handleBM03PasteAnalyze = (rawVal, htmlClipboard = '') => {
    setBm03PasteRaw(rawVal);
    const st = STAFF_DATA.find((s) => s.id === selectedStaffId) || STAFF_DATA[0];
    const currentTasks = data.staffRecords[st.id]?.quarters?.[selectedQuarter] || [];
    // Ưu tiên dữ liệu HTML từ clipboard của Word vì giữ nguyên chính xác các ô trống
    const sourceToParse = htmlClipboard && /<table|<tr|<td/i.test(htmlClipboard) ? htmlClipboard : rawVal;
    const rows = extractRowsFromHtmlOrText(sourceToParse);
    const preview = parseBM03TablesToScoreUpdates(rows, currentTasks);
    setBm03ImportPreview(preview);
    if (htmlClipboard && preview.length > 0) {
      showToast(`Đã nhận diện tự động ${preview.length} đầu việc từ bảng Word vừa dán!`);
    }
  };

  const handleConfirmBM03Import = () => {
    const st = STAFF_DATA.find((s) => s.id === selectedStaffId) || STAFF_DATA[0];
    const allowSelf = canSelfScore(st, selectedQuarter);
    const allowEval = canEvaluateStaff(st, selectedQuarter);

    if (!allowSelf && !allowEval) {
      showToast('Bạn không có quyền ghi điểm vào quý này!', 'error');
      return;
    }
    if (bm03ImportPreview.length === 0) {
      showToast('Chưa có dữ liệu điểm hợp lệ từ BM 03 để nhập!', 'error');
      return;
    }

    const previewMap = new Map(bm03ImportPreview.map((item) => [item.taskId, item]));
    let missingEvidenceCount = 0;

    setData((prev) => {
      const rec = prev.staffRecords[st.id];
      const oldTasks = rec?.quarters?.[selectedQuarter] || [];
      const updatedTasks = oldTasks.map((t) => {
        const matched = previewMap.get(t.id);
        if (!matched) return t;
        const nextTask = { ...t };
        if (allowSelf) {
          nextTask.selfSL = matched.newSelf.sl;
          nextTask.selfCL = matched.newSelf.cl;
          nextTask.selfTD = matched.newSelf.td;
        }
        if (allowEval) {
          nextTask.evalSL = matched.newEval.sl;
          nextTask.evalCL = matched.newEval.cl;
          nextTask.evalTD = matched.newEval.td;
        }
        // Tuyệt đối giữ nguyên minh chứng trực tuyến, không nhập minh chứng từ file Word
        const hasOnlineEv =
          (Array.isArray(nextTask.evidenceFiles) && nextTask.evidenceFiles.length > 0) ||
          Boolean(nextTask.evidenceNote && nextTask.evidenceNote.trim());
        const hasScore =
          nextTask.selfSL > 0 || nextTask.selfCL > 0 || nextTask.selfTD > 0 ||
          nextTask.evalSL > 0 || nextTask.evalCL > 0 || nextTask.evalTD > 0;
        if (hasScore && !hasOnlineEv) {
          missingEvidenceCount += 1;
        }
        return nextTask;
      });

      return {
        ...prev,
        staffRecords: {
          ...prev.staffRecords,
          [st.id]: {
            ...rec,
            quarters: {
              ...rec.quarters,
              [selectedQuarter]: updatedTasks,
            },
          },
        },
      };
    });

    const scopeLabel =
      allowSelf && allowEval
        ? 'Tự chấm & Người đánh giá'
        : allowSelf
        ? 'Viên chức tự chấm (SL/CL/TĐ)'
        : 'Người đánh giá chấm (SL/CL/TĐ)';

    appendAuditLog(
      'KPI Quý (BM 03)',
      'Nhập điểm ngược từ tệp BM 03',
      `${st.name} (Quý ${selectedQuarter})`,
      `Nhập ${bm03ImportPreview.length} đầu việc (${scopeLabel}) từ ${bm03ImportFileName || 'bảng Word dán trực tiếp'} — Minh chứng giữ nguyên chế độ nhập trực tuyến`
    );

    setShowImportBM03Modal(false);
    if (missingEvidenceCount > 0) {
      showToast(
        `Đã nhập điểm ${bm03ImportPreview.length} đầu việc từ BM 03! Lưu ý: Còn ${missingEvidenceCount} đầu việc chưa có minh chứng, vui lòng tải minh chứng trực tuyến trên hệ thống.`
      );
    } else {
      showToast(`Đã nhập thành công điểm ${bm03ImportPreview.length} đầu việc từ tệp BM 03!`);
    }
  };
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

              {/* Thanh công cụ Nhập dữ liệu ngược từ file BM 03 (.doc/.docx) — Minh chứng bắt buộc nhập trực tuyến */}
              <div className="bg-blue-50/80 border border-blue-200 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="text-xs font-extrabold text-blue-950 flex items-center gap-1.5">
                    <FileSpreadsheet className="w-4 h-4 text-blue-700" />
                    Đồng bộ 2 chiều Biểu mẫu 03 (BM 03 — Quý {selectedQuarter})
                  </div>
                  <p className="text-[11px] text-slate-600">
                    Sau khi xuất BM 03 ra Word để nhập điểm SL% / CL% / TĐ%, bạn có thể <strong>nhập dữ liệu điểm ngược lại</strong> từ file Word. <span className="text-rose-700 font-bold">Riêng minh chứng bắt buộc phải tải lên / nhập trực tuyến trên phần mềm.</span>
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {(canSelfScore(activeStaff, selectedQuarter) || canEvaluateStaff(activeStaff, selectedQuarter)) && (
                    <button
                      type="button"
                      onClick={handleOpenBM03ImportModal}
                      className="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-sm flex items-center gap-1.5 transition"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Nhập điểm từ file BM 03 (.doc/.docx)
                    </button>
                  )}
                </div>
              </div>

              {/* Thanh quy trình Phê duyệt 4 giai đoạn có lưu vết xác nhận điện tử */}
// ... existing code ...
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

        {/* ==================================================================== */}
        {/* PHÂN HỆ 7: NHẬT KÝ NGƯỜI DÙNG CHI TIẾT ĐẾN TỪNG GIÂY (CHỈ ADMIN)      */}
        {/* ==================================================================== */}
        {activeTab === 'logs' && isAdmin && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div>
                  <h2 className="text-base font-extrabold text-blue-950 uppercase flex items-center gap-2">
                    <History className="w-5 h-5 text-blue-800" />
                    Nhật ký hoạt động & lịch sử thay đổi dữ liệu toàn Trường (85 tài khoản)
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Ghi nhận tự động đến từng giây mọi thao tác đăng nhập, sửa điểm, nhập BM 03, nộp minh chứng và phê duyệt của toàn bộ 84 CBGVNV & Admin
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-950 text-xs font-extrabold">
                    Hiển thị: {filteredAuditLogs.length} / {auditLogs.length} bản ghi
                  </span>
                  {(logDeptFilter !== 'ALL' || logUserFilter !== 'ALL' || logDateFrom || logDateTo || logSearchText) && (
                    <button
                      type="button"
                      onClick={() => {
                        setLogDeptFilter('ALL');
                        setLogUserFilter('ALL');
                        setLogDateFrom('');
                        setLogDateTo('');
                        setLogSearchText('');
                      }}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                    >
                      Xóa bộ lọc
                    </button>
                  )}
                </div>
              </div>

              {/* Bộ lọc đa điều kiện: Tổ công tác (đủ 07 Tổ + Admin) -> Người thực hiện (đủ 85 tài khoản) -> Từ ngày -> Đến ngày -> Từ khóa */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">1. Lọc theo Tổ công tác</label>
                  <select
                    value={logDeptFilter}
                    onChange={(e) => {
                      setLogDeptFilter(e.target.value);
                      setLogUserFilter('ALL');
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-blue-300 bg-blue-50/60 text-blue-950 text-xs font-bold"
                  >
                    <option value="ALL">Tất cả 07 Tổ & Admin ({LOGIN_ACCOUNTS.length} tài khoản)</option>
                    <option value="ADMIN">Quản trị kỹ thuật (Admin)</option>
                    {DEPARTMENTS.map((d) => {
                      const cnt = LOGIN_ACCOUNTS.filter((u) => !u.isAdmin && u.dept === d.id).length;
                      return (
                        <option key={d.id} value={d.id}>
                          {d.name} ({cnt})
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">2. Người thực hiện (85 tài khoản)</label>
                  <select
                    value={logUserFilter}
                    onChange={(e) => setLogUserFilter(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold"
                  >
                    <option value="ALL">
                      Tất cả người dùng ({LOGIN_ACCOUNTS.filter((u) => {
                        if (logDeptFilter === 'ALL') return true;
                        if (logDeptFilter === 'ADMIN') return u.isAdmin;
                        return !u.isAdmin && u.dept === logDeptFilter;
                      }).length})
                    </option>
                    {LOGIN_ACCOUNTS.filter((u) => {
                      if (logDeptFilter === 'ALL') return true;
                      if (logDeptFilter === 'ADMIN') return u.isAdmin;
                      return !u.isAdmin && u.dept === logDeptFilter;
                    }).map((u) => {
                      const deptShort = u.isAdmin
                        ? 'Admin'
                        : DEPARTMENTS.find((d) => d.id === u.dept)?.shortName || u.dept;
                      return (
                        <option key={u.id} value={u.id}>
                          {u.name} — {deptShort}
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">3. Từ ngày</label>
                  <input
                    type="date"
                    value={logDateFrom}
                    onChange={(e) => setLogDateFrom(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">4. Đến ngày</label>
                  <input
                    type="date"
                    value={logDateTo}
                    onChange={(e) => setLogDateTo(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">5. Tìm theo nội dung / đối tượng</label>
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={logSearchText}
                      onChange={(e) => setLogSearchText(e.target.value)}
                      placeholder="Nhập tên, thao tác, chi tiết..."
                      className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
                    />
                  </div>
                </div>
              </div>

              {/* Bảng hiển thị chi tiết Nhật ký đến từng giây */}
              <div className="overflow-x-auto max-h-[560px] border border-slate-200 rounded-xl">
                <table className="w-full text-xs border-collapse">
                  <thead className="sticky top-0 z-10 bg-slate-900 text-white">
                    <tr>
                      <th className="p-2.5 text-center w-12">TT</th>
                      <th className="p-2.5 text-left w-40">Thời gian (Giây)</th>
                      <th className="p-2.5 text-left">Người thực hiện</th>
                      <th className="p-2.5 text-left">Phân hệ</th>
                      <th className="p-2.5 text-left">Thao tác</th>
                      <th className="p-2.5 text-left">Đối tượng tác động</th>
                      <th className="p-2.5 text-left">Chi tiết thay đổi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAuditLogs.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-slate-500 font-semibold">
                          Chưa có bản ghi nhật ký nào khớp với điều kiện lọc hiện tại.
                        </td>
                      </tr>
                    ) : (
                      filteredAuditLogs.map((log, idx) => {
                        const actorAcc = LOGIN_ACCOUNTS.find((u) => String(u.id) === String(log.actorId));
                        const deptShort = actorAcc?.isAdmin
                          ? 'Hệ thống'
                          : DEPARTMENTS.find((d) => d.id === actorAcc?.dept)?.shortName || '';
                        return (
                          <tr key={log.id || idx} className="border-b border-slate-200 hover:bg-blue-50/40">
                            <td className="p-2 text-center font-bold text-slate-500">{idx + 1}</td>
                            <td className="p-2 font-mono font-bold text-blue-950 whitespace-nowrap">{log.timestamp}</td>
                            <td className="p-2">
                              <div className="font-bold text-slate-900">{log.actorName}</div>
                              {deptShort && <div className="text-[10px] text-slate-500">{deptShort}</div>}
                            </td>
                            <td className="p-2">
                              <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-bold text-[11px]">
                                {log.module}
                              </span>
                            </td>
                            <td className="p-2 font-bold text-emerald-800">{log.action}</td>
                            <td className="p-2 font-semibold text-slate-800">{log.targetName}</td>
                            <td className="p-2 text-slate-600">{log.detail}</td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ==================================================================== */}
      {/* MODAL NHẬP DỮ LIỆU NGƯỢC TỪ BIỂU MẪU 03 (.DOC / .DOCX / BẢNG WORD)   */}
      {/* ==================================================================== */}
      {showImportBM03Modal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-blue-950 text-white px-5 py-4 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-extrabold uppercase flex items-center gap-2">
                  <Upload className="w-4 h-4 text-emerald-300" />
                  Nhập dữ liệu điểm ngược từ Biểu mẫu 03 (BM 03 — Quý {selectedQuarter})
                </h3>
                <p className="text-[11px] text-blue-200 mt-0.5">
                  Hồ sơ: <strong>{activeStaff.name}</strong> ({DEPARTMENTS.find((d) => d.id === activeStaff.dept)?.shortName})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowImportBM03Modal(false)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4 text-xs">
              <div className="bg-amber-50 border border-amber-300 rounded-xl p-3 text-amber-950 space-y-1">
                <div className="font-extrabold flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  Quy định bắt buộc về Minh chứng trực tuyến:
                </div>
                <p className="text-[11px] leading-relaxed">
                  1. Hệ thống chỉ nhập các chỉ số chấm điểm <strong>SL% (Số lượng), CL% (Chất lượng), TĐ% (Tiến độ)</strong> theo đúng thẩm quyền của tài khoản đang đăng nhập (
                  <strong>
                    {canSelfScore(activeStaff, selectedQuarter) && canEvaluateStaff(activeStaff, selectedQuarter)
                      ? 'Tự chấm & Người đánh giá'
                      : canSelfScore(activeStaff, selectedQuarter)
                      ? 'Viên chức tự chấm'
                      : 'Người đánh giá chấm'}
                  </strong>
                  ).
                  <br />
                  2. <strong>Riêng minh chứng bắt buộc phải tải lên / nhập trực tuyến</strong> trực tiếp tại cột Minh chứng trên phần mềm (tuyệt đối không lấy minh chứng từ file Word).
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="border-2 border-dashed border-blue-300 rounded-xl p-4 bg-blue-50/40 flex flex-col justify-between gap-2">
                  <div>
                    <div className="font-extrabold text-blue-950">Cách 1: Tải lên tệp Word BM 03 (.doc, .docx, .html)</div>
                    <p className="text-[11px] text-slate-600 mt-1">
                      Chọn tệp Biểu mẫu 03 đã xuất từ hệ thống và điền điểm trên Microsoft Word.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      ref={bm03FileInputRef}
                      type="file"
                      accept=".doc,.docx,.html,.htm"
                      onChange={handleBM03FileUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => bm03FileInputRef.current?.click()}
                      className="px-3.5 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs flex items-center gap-1.5"
                    >
                      <FolderOpen className="w-3.5 h-3.5" />
                      Chọn tệp BM 03 từ máy tính
                    </button>
                    {bm03ImportFileName && (
                      <span className="text-[11px] font-bold text-emerald-700 truncate max-w-[180px]">
                        {bm03ImportFileName}
                      </span>
                    )}
                  </div>
                </div>

                <div className="border border-slate-300 rounded-xl p-3 bg-slate-50 flex flex-col gap-1.5">
                  <div className="font-extrabold text-slate-800">Cách 2: Copy bảng trong Word & dán trực tiếp</div>
                  <textarea
                    rows={3}
                    value={bm03PasteRaw}
                    onPaste={(e) => {
                      const htmlClip = e.clipboardData?.getData('text/html') || '';
                      const textClip = e.clipboardData?.getData('text/plain') || '';
                      if (htmlClip) {
                        e.preventDefault();
                        handleBM03PasteAnalyze(textClip || '[Đã dán bảng từ Microsoft Word]', htmlClip);
                      }
                    }}
                    onChange={(e) => handleBM03PasteAnalyze(e.target.value)}
                    placeholder="Mở file BM 03 trên Word -> Bôi đen bảng nhiệm vụ -> Bấm Ctrl+C -> Dán (Ctrl+V) vào đây..."
                    className="w-full p-2 rounded-lg border border-slate-300 bg-white text-[11px] font-mono focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              {/* Bảng xem trước đối chiếu dữ liệu trước khi ghi */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-slate-900 uppercase text-xs">
                    Bảng đối chiếu điểm trước khi cập nhật ({bm03ImportPreview.length} đầu việc khớp)
                  </h4>
                </div>
                <div className="overflow-x-auto max-h-64 border border-slate-200 rounded-xl">
                  <table className="w-full text-[11px] border-collapse">
                    <thead className="sticky top-0 bg-slate-900 text-white">
                      <tr>
                        <th className="p-2 text-left">Mã</th>
                        <th className="p-2 text-left">Sản phẩm, công việc</th>
                        <th className="p-2 text-center">Tự chấm (Cũ → Mới)</th>
                        <th className="p-2 text-center">Người ĐG (Cũ → Mới)</th>
                        <th className="p-2 text-left">Trạng thái Minh chứng trực tuyến</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bm03ImportPreview.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="p-6 text-center text-slate-500 font-semibold">
                            Chưa có dữ liệu đối chiếu. Hãy chọn tệp BM 03 (.doc/.docx) hoặc dán bảng từ Word ở phía trên.
                          </td>
                        </tr>
                      ) : (
                        bm03ImportPreview.map((item) => (
                          <tr key={item.taskId} className="border-b border-slate-200">
                            <td className="p-2 font-bold text-blue-900 whitespace-nowrap">{item.code}</td>
                            <td className="p-2 font-semibold text-slate-800">{item.name}</td>
                            <td className="p-2 text-center whitespace-nowrap">
                              <span className="text-slate-400">
                                {item.oldSelf.sl}/{item.oldSelf.cl}/{item.oldSelf.td}
                              </span>
                              {' → '}
                              <span className={`font-extrabold ${canSelfScore(activeStaff, selectedQuarter) ? 'text-blue-700' : 'text-slate-400 line-through'}`}>
                                {item.newSelf.sl}/{item.newSelf.cl}/{item.newSelf.td}
                              </span>
                            </td>
                            <td className="p-2 text-center whitespace-nowrap">
                              <span className="text-slate-400">
                                {item.oldEval.sl}/{item.oldEval.cl}/{item.oldEval.td}
                              </span>
                              {' → '}
                              <span className={`font-extrabold ${canEvaluateStaff(activeStaff, selectedQuarter) ? 'text-emerald-700' : 'text-slate-400 line-through'}`}>
                                {item.newEval.sl}/{item.newEval.cl}/{item.newEval.td}
                              </span>
                            </td>
                            <td className="p-2">
                              {item.hasOnlineEvidence ? (
                                <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                                  Đã có minh chứng trực tuyến ({item.onlineEvidenceCount > 0 ? `${item.onlineEvidenceCount} tệp` : 'Ghi chú'})
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-bold">
                                  Bắt buộc tải minh chứng trực tuyến
                                </span>
                              )}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowImportBM03Modal(false)}
                className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold"
              >
                Đóng
              </button>
              <button
                type="button"
                disabled={bm03ImportPreview.length === 0}
                onClick={handleConfirmBM03Import}
                className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 text-white text-xs font-extrabold flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                Xác nhận nhập điểm từ BM 03
              </button>
            </div>
          </div>
        </div>
      )}

      {showPinModal && (
// ... existing code ...
