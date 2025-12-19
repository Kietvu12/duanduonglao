import pool from '../config/database.js';
import { buildLimitOffsetClause, sanitizeLimit } from '../utils/queryHelpers.js';

export const getAllTrieuChungBenhNhan = async (req, res, next) => {
  try {
    const { page = 1, limit = 100, id_benh_nhan, id_trieu_chung, start_date, end_date } = req.query;
    const safePage = Math.max(1, Math.floor(Number(page) || 1));
    const limitValue = sanitizeLimit(limit, 100);
    const offset = (safePage - 1) * limitValue;

    let query = `
      SELECT tcbn.*, 
             dstc.ten_trieu_chung,
             bn.ho_ten as ten_benh_nhan
      FROM trieu_chung_benh_nhan tcbn
      JOIN danh_sach_trieu_chung dstc ON tcbn.id_trieu_chung = dstc.id
      JOIN benh_nhan bn ON tcbn.id_benh_nhan = bn.id
      WHERE bn.da_xoa = 0
    `;
    const params = [];

    if (id_benh_nhan) {
      query += ' AND tcbn.id_benh_nhan = ?';
      params.push(id_benh_nhan);
    }

    if (id_trieu_chung) {
      query += ' AND tcbn.id_trieu_chung = ?';
      params.push(id_trieu_chung);
    }

    if (start_date && end_date) {
      query += ' AND DATE(tcbn.ngay_gio_xay_ra) BETWEEN DATE(?) AND DATE(?)';
      params.push(start_date, end_date);
    } else if (start_date) {
      query += ' AND DATE(tcbn.ngay_gio_xay_ra) >= DATE(?)';
      params.push(start_date);
    } else if (end_date) {
      query += ' AND DATE(tcbn.ngay_gio_xay_ra) <= DATE(?)';
      params.push(end_date);
    }

    query += ' ORDER BY tcbn.ngay_gio_xay_ra DESC';
    query += buildLimitOffsetClause(limitValue, offset);

    const [trieuChungs] = await pool.execute(query, params);

    res.json({
      success: true,
      data: trieuChungs,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getTrieuChungBenhNhanById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const [trieuChungs] = await pool.execute(
      `SELECT tcbn.*, 
              dstc.ten_trieu_chung,
              bn.ho_ten as ten_benh_nhan
       FROM trieu_chung_benh_nhan tcbn
       JOIN danh_sach_trieu_chung dstc ON tcbn.id_trieu_chung = dstc.id
       JOIN benh_nhan bn ON tcbn.id_benh_nhan = bn.id
       WHERE tcbn.id = ?`,
      [id]
    );

    if (trieuChungs.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy triệu chứng bệnh nhân'
      });
    }

    res.json({
      success: true,
      data: trieuChungs[0]
    });
  } catch (error) {
    next(error);
  }
};

export const createTrieuChungBenhNhan = async (req, res, next) => {
  try {
    const { id_trieu_chung, id_benh_nhan, ngay_gio_xay_ra } = req.body;

    if (!id_trieu_chung || !id_benh_nhan) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng điền đầy đủ thông tin bắt buộc'
      });
    }

    const [result] = await pool.execute(
      `INSERT INTO trieu_chung_benh_nhan (id_trieu_chung, id_benh_nhan, ngay_gio_xay_ra)
       VALUES (?, ?, ?)`,
      [id_trieu_chung, id_benh_nhan, ngay_gio_xay_ra || new Date()]
    );

    res.status(201).json({
      success: true,
      message: 'Thêm triệu chứng bệnh nhân thành công',
      data: { id: result.insertId }
    });
  } catch (error) {
    next(error);
  }
};

export const updateTrieuChungBenhNhan = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { id_trieu_chung, id_benh_nhan, ngay_gio_xay_ra } = req.body;

    const updateFields = [];
    const updateValues = [];

    if (id_trieu_chung !== undefined) {
      updateFields.push('id_trieu_chung = ?');
      updateValues.push(id_trieu_chung);
    }

    if (id_benh_nhan !== undefined) {
      updateFields.push('id_benh_nhan = ?');
      updateValues.push(id_benh_nhan);
    }

    if (ngay_gio_xay_ra !== undefined) {
      updateFields.push('ngay_gio_xay_ra = ?');
      updateValues.push(ngay_gio_xay_ra);
    }

    if (updateFields.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Không có dữ liệu để cập nhật'
      });
    }

    updateValues.push(id);

    await pool.execute(
      `UPDATE trieu_chung_benh_nhan SET ${updateFields.join(', ')} WHERE id = ?`,
      updateValues
    );

    res.json({
      success: true,
      message: 'Cập nhật triệu chứng bệnh nhân thành công'
    });
  } catch (error) {
    next(error);
  }
};

export const deleteTrieuChungBenhNhan = async (req, res, next) => {
  try {
    const { id } = req.params;

    await pool.execute('DELETE FROM trieu_chung_benh_nhan WHERE id = ?', [id]);

    res.json({
      success: true,
      message: 'Xóa triệu chứng bệnh nhân thành công'
    });
  } catch (error) {
    next(error);
  }
};

