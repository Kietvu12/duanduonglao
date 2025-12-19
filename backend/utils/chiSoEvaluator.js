import pool from '../config/database.js';

/**
 * Đánh giá chỉ số dựa trên cấu hình cảnh báo
 * @param {string} tenChiSo - Tên chỉ số (ví dụ: 'SpO2', 'Nhịp tim', 'Huyết áp', 'Đường huyết', 'Nhiệt độ')
 * @param {number|object} giaTri - Giá trị chỉ số (hoặc object cho huyết áp {tam_thu, tam_truong})
 * @param {number|null} idCauHinh - ID cấu hình chỉ số (nếu null sẽ tìm theo tên)
 * @returns {Promise<{danh_gia_chi_tiet: string, muc_do: string, noi_dung_canh_bao: string, id_cau_hinh: number|null}>}
 */
export async function evaluateChiSo(tenChiSo, giaTri, idCauHinh = null) {
  try {
    // Tìm cấu hình chỉ số
    let cauHinh = null;
    
    if (idCauHinh) {
      const [configs] = await pool.execute(
        'SELECT * FROM cau_hinh_chi_so_canh_bao WHERE id = ?',
        [idCauHinh]
      );
      if (configs.length > 0) {
        cauHinh = configs[0];
      }
    } else {
      // Tìm theo tên chỉ số
      const [configs] = await pool.execute(
        'SELECT * FROM cau_hinh_chi_so_canh_bao WHERE ten_chi_so = ?',
        [tenChiSo]
      );
      if (configs.length > 0) {
        cauHinh = configs[0];
        idCauHinh = cauHinh.id;
      }
    }

    // Nếu không có cấu hình, trả về mặc định
    if (!cauHinh || !cauHinh.gioi_han_canh_bao) {
      return {
        danh_gia_chi_tiet: 'binh_thuong',
        muc_do: 'binh_thuong',
        noi_dung_canh_bao: null,
        id_cau_hinh: null
      };
    }

    // Parse JSON cấu hình
    let gioiHan;
    try {
      gioiHan = typeof cauHinh.gioi_han_canh_bao === 'string' 
        ? JSON.parse(cauHinh.gioi_han_canh_bao) 
        : cauHinh.gioi_han_canh_bao;
    } catch (e) {
      console.error('Error parsing gioi_han_canh_bao:', e);
      return {
        danh_gia_chi_tiet: 'binh_thuong',
        muc_do: 'binh_thuong',
        noi_dung_canh_bao: null,
        id_cau_hinh: idCauHinh
      };
    }

    // Đánh giá dựa trên loại chỉ số
    if (tenChiSo === 'Huyết áp' && typeof giaTri === 'object' && giaTri.tam_thu && giaTri.tam_truong) {
      return evaluateHuyetAp(giaTri.tam_thu, giaTri.tam_truong, gioiHan, idCauHinh);
    } else if (typeof giaTri === 'number') {
      return evaluateSingleValue(giaTri, gioiHan, idCauHinh);
    }

    // Mặc định
    return {
      danh_gia_chi_tiet: 'binh_thuong',
      muc_do: 'binh_thuong',
      noi_dung_canh_bao: null,
      id_cau_hinh: idCauHinh
    };
  } catch (error) {
    console.error('Error evaluating chi so:', error);
    return {
      danh_gia_chi_tiet: 'binh_thuong',
      muc_do: 'binh_thuong',
      noi_dung_canh_bao: null,
      id_cau_hinh: null
    };
  }
}

/**
 * Đánh giá giá trị đơn (SpO2, Nhịp tim, Đường huyết, Nhiệt độ)
 * Logic mới: Thấp, Bình thường, Cao (mỗi mốc là khoảng min-max)
 * Ngoài khoảng Thấp hoặc Cao thì nguy hiểm
 */
function evaluateSingleValue(giaTri, gioiHan, idCauHinh) {
  // Kiểm tra theo thứ tự: Thấp -> Bình thường -> Cao -> Nguy hiểm
  
  // Thấp: giá trị trong khoảng [min, max]
  if (gioiHan.thap && gioiHan.thap.min !== undefined && gioiHan.thap.max !== undefined) {
    if (giaTri >= gioiHan.thap.min && giaTri <= gioiHan.thap.max) {
      return {
        danh_gia_chi_tiet: 'thap',
        muc_do: 'canh_bao',
        noi_dung_canh_bao: gioiHan.thap.message || 'Giá trị thấp, cần theo dõi.',
        id_cau_hinh: idCauHinh
      };
    }
  }

  // Bình thường: giá trị trong khoảng [min, max]
  if (gioiHan.binh_thuong && gioiHan.binh_thuong.min !== undefined && gioiHan.binh_thuong.max !== undefined) {
    if (giaTri >= gioiHan.binh_thuong.min && giaTri <= gioiHan.binh_thuong.max) {
      return {
        danh_gia_chi_tiet: 'binh_thuong',
        muc_do: 'binh_thuong',
        noi_dung_canh_bao: gioiHan.binh_thuong.message || null,
        id_cau_hinh: idCauHinh
      };
    }
  }

  // Cao: giá trị trong khoảng [min, max]
  if (gioiHan.cao && gioiHan.cao.min !== undefined && gioiHan.cao.max !== undefined) {
    if (giaTri >= gioiHan.cao.min && giaTri <= gioiHan.cao.max) {
      return {
        danh_gia_chi_tiet: 'cao',
        muc_do: 'canh_bao',
        noi_dung_canh_bao: gioiHan.cao.message || 'Giá trị cao, cần theo dõi.',
        id_cau_hinh: idCauHinh
      };
    }
  }

  // Nguy hiểm: ngoài khoảng Thấp hoặc Cao
  // Nếu có thap: < thap.min hoặc > cao.max
  // Nếu không có thap: < binh_thuong.min hoặc > cao.max
  if (gioiHan.nguy_hiem) {
    const nguyHiem = gioiHan.nguy_hiem;
    let isNguyHiem = false;
    
    if (gioiHan.thap && gioiHan.thap.min !== undefined) {
      // Có mốc Thấp: < thap.min hoặc > cao.max
      if (giaTri < gioiHan.thap.min) {
        isNguyHiem = true;
      } else if (gioiHan.cao && gioiHan.cao.max !== undefined && giaTri > gioiHan.cao.max) {
        isNguyHiem = true;
      }
    } else if (gioiHan.binh_thuong && gioiHan.binh_thuong.min !== undefined) {
      // Không có Thấp: < binh_thuong.min hoặc > cao.max
      if (giaTri < gioiHan.binh_thuong.min) {
        isNguyHiem = true;
      } else if (gioiHan.cao && gioiHan.cao.max !== undefined && giaTri > gioiHan.cao.max) {
        isNguyHiem = true;
      }
    }
    
    if (isNguyHiem) {
      return {
        danh_gia_chi_tiet: 'nguy_hiem',
        muc_do: 'nguy_hiem',
        noi_dung_canh_bao: nguyHiem.message || 'Giá trị nguy hiểm! Cần can thiệp ngay.',
        id_cau_hinh: idCauHinh
      };
    }
  }

  // Mặc định: bình thường (nếu không match bất kỳ mốc nào)
  return {
    danh_gia_chi_tiet: 'binh_thuong',
    muc_do: 'binh_thuong',
    noi_dung_canh_bao: null,
    id_cau_hinh: idCauHinh
  };
}

/**
 * Đánh giá huyết áp (có 2 giá trị: tâm thu và tâm trương)
 * Logic mới: Thấp, Bình thường, Cao (mỗi mốc là khoảng min-max)
 * Ngoài khoảng Thấp hoặc Cao thì nguy hiểm
 */
function evaluateHuyetAp(tamThu, tamTruong, gioiHan, idCauHinh) {
  // Kiểm tra theo thứ tự: Thấp -> Bình thường -> Cao -> Nguy hiểm
  
  // Thấp: cả tâm thu và tâm trương trong khoảng [min, max]
  if (gioiHan.thap && 
      gioiHan.thap.tam_thu_min !== undefined && gioiHan.thap.tam_thu_max !== undefined &&
      gioiHan.thap.tam_truong_min !== undefined && gioiHan.thap.tam_truong_max !== undefined) {
    if (tamThu >= gioiHan.thap.tam_thu_min && tamThu <= gioiHan.thap.tam_thu_max &&
        tamTruong >= gioiHan.thap.tam_truong_min && tamTruong <= gioiHan.thap.tam_truong_max) {
      return {
        danh_gia_chi_tiet: 'thap',
        muc_do: 'canh_bao',
        noi_dung_canh_bao: gioiHan.thap.message || 'Huyết áp thấp, cần theo dõi.',
        id_cau_hinh: idCauHinh
      };
    }
  }

  // Bình thường: cả tâm thu và tâm trương trong khoảng [min, max]
  if (gioiHan.binh_thuong && 
      gioiHan.binh_thuong.tam_thu_min !== undefined && gioiHan.binh_thuong.tam_thu_max !== undefined &&
      gioiHan.binh_thuong.tam_truong_min !== undefined && gioiHan.binh_thuong.tam_truong_max !== undefined) {
    if (tamThu >= gioiHan.binh_thuong.tam_thu_min && tamThu <= gioiHan.binh_thuong.tam_thu_max &&
        tamTruong >= gioiHan.binh_thuong.tam_truong_min && tamTruong <= gioiHan.binh_thuong.tam_truong_max) {
      return {
        danh_gia_chi_tiet: 'binh_thuong',
        muc_do: 'binh_thuong',
        noi_dung_canh_bao: gioiHan.binh_thuong.message || null,
        id_cau_hinh: idCauHinh
      };
    }
  }

  // Cao: cả tâm thu và tâm trương trong khoảng [min, max]
  if (gioiHan.cao && 
      gioiHan.cao.tam_thu_min !== undefined && gioiHan.cao.tam_thu_max !== undefined &&
      gioiHan.cao.tam_truong_min !== undefined && gioiHan.cao.tam_truong_max !== undefined) {
    if (tamThu >= gioiHan.cao.tam_thu_min && tamThu <= gioiHan.cao.tam_thu_max &&
        tamTruong >= gioiHan.cao.tam_truong_min && tamTruong <= gioiHan.cao.tam_truong_max) {
      return {
        danh_gia_chi_tiet: 'cao',
        muc_do: 'canh_bao',
        noi_dung_canh_bao: gioiHan.cao.message || 'Huyết áp cao, cần theo dõi.',
        id_cau_hinh: idCauHinh
      };
    }
  }

  // Nguy hiểm: ngoài khoảng Thấp hoặc Cao
  // Nếu không thuộc bất kỳ mốc nào (Thấp, Bình thường, Cao) thì là Nguy hiểm
  if (gioiHan.nguy_hiem) {
    const nguyHiem = gioiHan.nguy_hiem;
    
    // Kiểm tra ngoài khoảng Thấp: < min hoặc > max của Thấp
    let ngoaiThap = false;
    if (gioiHan.thap && gioiHan.thap.tam_thu_min !== undefined) {
      ngoaiThap = (tamThu < gioiHan.thap.tam_thu_min || tamThu > gioiHan.thap.tam_thu_max ||
                   tamTruong < gioiHan.thap.tam_truong_min || tamTruong > gioiHan.thap.tam_truong_max);
    }
    
    // Kiểm tra ngoài khoảng Cao: > max của Cao
    let ngoaiCao = false;
    if (gioiHan.cao && gioiHan.cao.tam_thu_max !== undefined) {
      ngoaiCao = (tamThu > gioiHan.cao.tam_thu_max || tamTruong > gioiHan.cao.tam_truong_max);
    }
    
    // Nếu ngoài khoảng Thấp và không thuộc Bình thường/Cao, hoặc ngoài khoảng Cao → Nguy hiểm
    if (ngoaiThap || ngoaiCao) {
      // Kiểm tra xem có thuộc Bình thường hoặc Cao không (nếu ngoài Thấp)
      if (ngoaiThap && !ngoaiCao) {
        let thuocBinhThuong = false;
        let thuocCao = false;
        
        if (gioiHan.binh_thuong && 
            gioiHan.binh_thuong.tam_thu_min !== undefined && gioiHan.binh_thuong.tam_thu_max !== undefined &&
            gioiHan.binh_thuong.tam_truong_min !== undefined && gioiHan.binh_thuong.tam_truong_max !== undefined) {
          thuocBinhThuong = (tamThu >= gioiHan.binh_thuong.tam_thu_min && tamThu <= gioiHan.binh_thuong.tam_thu_max &&
                            tamTruong >= gioiHan.binh_thuong.tam_truong_min && tamTruong <= gioiHan.binh_thuong.tam_truong_max);
        }
        
        if (gioiHan.cao && 
            gioiHan.cao.tam_thu_min !== undefined && gioiHan.cao.tam_thu_max !== undefined &&
            gioiHan.cao.tam_truong_min !== undefined && gioiHan.cao.tam_truong_max !== undefined) {
          thuocCao = (tamThu >= gioiHan.cao.tam_thu_min && tamThu <= gioiHan.cao.tam_thu_max &&
                     tamTruong >= gioiHan.cao.tam_truong_min && tamTruong <= gioiHan.cao.tam_truong_max);
        }
        
        // Nếu không thuộc Bình thường và không thuộc Cao thì là Nguy hiểm
        if (!thuocBinhThuong && !thuocCao) {
          return {
            danh_gia_chi_tiet: 'nguy_hiem',
            muc_do: 'nguy_hiem',
            noi_dung_canh_bao: nguyHiem.message || 'Huyết áp nguy hiểm! Cần can thiệp ngay.',
            id_cau_hinh: idCauHinh
          };
        }
      } else {
        // Ngoài khoảng Cao → Nguy hiểm
        return {
          danh_gia_chi_tiet: 'nguy_hiem',
          muc_do: 'nguy_hiem',
          noi_dung_canh_bao: nguyHiem.message || 'Huyết áp nguy hiểm! Cần can thiệp ngay.',
          id_cau_hinh: idCauHinh
        };
      }
    }
  }

  // Mặc định: bình thường (nếu không match bất kỳ mốc nào)
  return {
    danh_gia_chi_tiet: 'binh_thuong',
    muc_do: 'binh_thuong',
    noi_dung_canh_bao: null,
    id_cau_hinh: idCauHinh
  };
}

