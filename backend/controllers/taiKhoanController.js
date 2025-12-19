import pool from '../config/database.js';
import { hashPassword } from '../utils/bcrypt.js';
import { buildLimitOffsetClause, sanitizeLimit } from '../utils/queryHelpers.js';

// Lấy danh sách tài khoản (chỉ admin)
export const getAllTaiKhoan = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search, vai_tro, trang_thai } = req.query;
    const safePage = Math.max(1, Math.floor(Number(page) || 1));
    const limitValue = sanitizeLimit(limit, 10);
    const offset = (safePage - 1) * limitValue;

    let query = `
      SELECT id, ho_ten, so_dien_thoai, email, avatar, vai_tro, trang_thai, 
             ngay_tao, ngay_cap_nhat
      FROM tai_khoan
      WHERE da_xoa = 0
    `;
    const params = [];

    if (search) {
      query += ' AND (ho_ten LIKE ? OR so_dien_thoai LIKE ? OR email LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }

    if (vai_tro) {
      query += ' AND vai_tro = ?';
      params.push(vai_tro);
    }

    if (trang_thai) {
      query += ' AND trang_thai = ?';
      params.push(trang_thai);
    }

    query += ' ORDER BY ngay_tao DESC';
    query += buildLimitOffsetClause(limitValue, offset);

    const [taiKhoans] = await pool.execute(query, params);

    // Get total count
    let countQuery = 'SELECT COUNT(*) as total FROM tai_khoan WHERE da_xoa = 0';
    const countParams = [];
    
    if (search) {
      countQuery += ' AND (ho_ten LIKE ? OR so_dien_thoai LIKE ? OR email LIKE ?)';
      const searchTerm = `%${search}%`;
      countParams.push(searchTerm, searchTerm, searchTerm);
    }
    if (vai_tro) {
      countQuery += ' AND vai_tro = ?';
      countParams.push(vai_tro);
    }
    if (trang_thai) {
      countQuery += ' AND trang_thai = ?';
      countParams.push(trang_thai);
    }

    const [countResult] = await pool.execute(countQuery, countParams);
    const total = countResult[0].total;

    res.json({
      success: true,
      data: taiKhoans,
      pagination: {
        page: safePage,
        limit: limitValue,
        total,
        totalPages: Math.ceil(total / limitValue)
      }
    });
  } catch (error) {
    next(error);
  }
};

// Lấy thông tin tài khoản theo ID
export const getTaiKhoanById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const [taiKhoans] = await pool.execute(
      `SELECT id, ho_ten, so_dien_thoai, email, avatar, vai_tro, trang_thai, 
              ngay_tao, ngay_cap_nhat
       FROM tai_khoan 
       WHERE id = ? AND da_xoa = 0`,
      [id]
    );

    if (taiKhoans.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy tài khoản'
      });
    }

    res.json({
      success: true,
      data: taiKhoans[0]
    });
  } catch (error) {
    next(error);
  }
};

// Tạo tài khoản mới (chỉ admin)
export const createTaiKhoan = async (req, res, next) => {
  try {
    const { ho_ten, so_dien_thoai, email, mat_khau, vai_tro, trang_thai } = req.body;

    if (!ho_ten || !so_dien_thoai || !email || !mat_khau || !vai_tro) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng điền đầy đủ thông tin bắt buộc'
      });
    }

    // Check if phone or email already exists
    const [existing] = await pool.execute(
      'SELECT id FROM tai_khoan WHERE (so_dien_thoai = ? OR email = ?) AND da_xoa = 0',
      [so_dien_thoai, email]
    );

    if (existing.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Số điện thoại hoặc email đã được sử dụng'
      });
    }

    // Hash password
    const hashedPassword = await hashPassword(mat_khau);

    // Insert user
    const [result] = await pool.execute(
      `INSERT INTO tai_khoan (ho_ten, so_dien_thoai, email, mat_khau, vai_tro, trang_thai) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [ho_ten, so_dien_thoai, email, hashedPassword, vai_tro, trang_thai || 'active']
    );

    res.status(201).json({
      success: true,
      message: 'Tạo tài khoản thành công',
      data: { id: result.insertId }
    });
  } catch (error) {
    next(error);
  }
};

// Cập nhật tài khoản
export const updateTaiKhoan = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const allowedFields = [
      'ho_ten', 'so_dien_thoai', 'email', 'avatar', 'vai_tro', 'trang_thai'
    ];

    const updateFields = [];
    const updateValues = [];

    // Check if updating phone or email, verify uniqueness
    if (updateData.so_dien_thoai || updateData.email) {
      const [existing] = await pool.execute(
        `SELECT id FROM tai_khoan 
         WHERE (so_dien_thoai = ? OR email = ?) 
         AND id != ? AND da_xoa = 0`,
        [
          updateData.so_dien_thoai || '',
          updateData.email || '',
          id
        ]
      );

      if (existing.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Số điện thoại hoặc email đã được sử dụng bởi tài khoản khác'
        });
      }
    }

    for (const field of allowedFields) {
      if (updateData[field] !== undefined) {
        updateFields.push(`${field} = ?`);
        const value = updateData[field] === undefined ? null : (updateData[field] || null);
        updateValues.push(value);
      }
    }

    if (updateFields.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Không có dữ liệu để cập nhật'
      });
    }

    updateValues.push(id);

    await pool.execute(
      `UPDATE tai_khoan SET ${updateFields.join(', ')} WHERE id = ?`,
      updateValues
    );

    res.json({
      success: true,
      message: 'Cập nhật tài khoản thành công'
    });
  } catch (error) {
    next(error);
  }
};

// Đổi mật khẩu tài khoản (admin có thể đổi mật khẩu cho user khác)
export const resetPassword = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { mat_khau_moi } = req.body;

    if (!mat_khau_moi) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập mật khẩu mới'
      });
    }

    // Check if user exists
    const [users] = await pool.execute(
      'SELECT id FROM tai_khoan WHERE id = ? AND da_xoa = 0',
      [id]
    );

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy tài khoản'
      });
    }

    const hashedPassword = await hashPassword(mat_khau_moi);

    await pool.execute(
      'UPDATE tai_khoan SET mat_khau = ? WHERE id = ?',
      [hashedPassword, id]
    );

    res.json({
      success: true,
      message: 'Đổi mật khẩu thành công'
    });
  } catch (error) {
    next(error);
  }
};

// Xóa tài khoản (soft delete)
export const deleteTaiKhoan = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Prevent deleting own account
    if (parseInt(id) === req.user.id) {
      return res.status(400).json({
        success: false,
        message: 'Không thể xóa tài khoản của chính mình'
      });
    }

    await pool.execute(
      'UPDATE tai_khoan SET da_xoa = 1, ngay_xoa = NOW() WHERE id = ?',
      [id]
    );

    res.json({
      success: true,
      message: 'Xóa tài khoản thành công'
    });
  } catch (error) {
    next(error);
  }
};

