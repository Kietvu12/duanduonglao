import pool from '../config/database.js';

export const getAllDanhSachTrieuChung = async (req, res, next) => {
  try {
    const { search } = req.query;

    let query = 'SELECT * FROM danh_sach_trieu_chung WHERE 1=1';
    const params = [];

    if (search) {
      query += ' AND ten_trieu_chung LIKE ?';
      params.push(`%${search}%`);
    }

    query += ' ORDER BY ten_trieu_chung ASC';

    const [trieuChungs] = await pool.execute(query, params);

    res.json({
      success: true,
      data: trieuChungs
    });
  } catch (error) {
    next(error);
  }
};

export const getDanhSachTrieuChungById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const [trieuChungs] = await pool.execute(
      'SELECT * FROM danh_sach_trieu_chung WHERE id = ?',
      [id]
    );

    if (trieuChungs.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy triệu chứng'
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

export const createDanhSachTrieuChung = async (req, res, next) => {
  try {
    const { ten_trieu_chung } = req.body;

    if (!ten_trieu_chung) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng điền tên triệu chứng'
      });
    }

    const [result] = await pool.execute(
      'INSERT INTO danh_sach_trieu_chung (ten_trieu_chung) VALUES (?)',
      [ten_trieu_chung]
    );

    res.status(201).json({
      success: true,
      message: 'Thêm triệu chứng thành công',
      data: { id: result.insertId }
    });
  } catch (error) {
    next(error);
  }
};

export const updateDanhSachTrieuChung = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { ten_trieu_chung } = req.body;

    if (!ten_trieu_chung) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng điền tên triệu chứng'
      });
    }

    await pool.execute(
      'UPDATE danh_sach_trieu_chung SET ten_trieu_chung = ? WHERE id = ?',
      [ten_trieu_chung, id]
    );

    res.json({
      success: true,
      message: 'Cập nhật triệu chứng thành công'
    });
  } catch (error) {
    next(error);
  }
};

export const deleteDanhSachTrieuChung = async (req, res, next) => {
  try {
    const { id } = req.params;

    await pool.execute('DELETE FROM danh_sach_trieu_chung WHERE id = ?', [id]);

    res.json({
      success: true,
      message: 'Xóa triệu chứng thành công'
    });
  } catch (error) {
    next(error);
  }
};

