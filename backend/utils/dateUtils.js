/**
 * Utility functions for handling dates and times in Vietnam timezone (UTC+7)
 */

// Vietnam timezone offset: UTC+7
const VN_TIMEZONE_OFFSET = 7 * 60; // 7 hours in minutes

/**
 * Get current date/time in Vietnam timezone
 * @returns {Date} Date object adjusted to Vietnam timezone
 */
export const getVNNow = () => {
  const now = new Date();
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  return new Date(utc + (VN_TIMEZONE_OFFSET * 60000));
};

/**
 * Convert a date string or Date object to Vietnam timezone Date
 * @param {string|Date} dateInput - Date string (ISO format) or Date object
 * @returns {Date} Date object in Vietnam timezone
 */
export const toVNDate = (dateInput) => {
  if (!dateInput) return null;
  
  let date;
  if (typeof dateInput === 'string') {
    // If it's an ISO string with timezone, parse it
    if (dateInput.includes('T') || dateInput.includes('Z')) {
      date = new Date(dateInput);
    } else {
      // If it's just a date string (YYYY-MM-DD), treat it as local date in VN timezone
      const [year, month, day] = dateInput.split('T')[0].split('-');
      date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
    }
  } else if (dateInput instanceof Date) {
    date = new Date(dateInput);
  } else {
    return null;
  }
  
  // Adjust to Vietnam timezone
  const utc = date.getTime() + (date.getTimezoneOffset() * 60000);
  return new Date(utc + (VN_TIMEZONE_OFFSET * 60000));
};

/**
 * Format date to YYYY-MM-DD format
 * @param {string|Date} dateInput - Date string or Date object
 * @returns {string} Date in YYYY-MM-DD format
 */
export const formatDateForDB = (dateInput) => {
  if (!dateInput) return null;
  
  const date = toVNDate(dateInput);
  if (!date || isNaN(date.getTime())) return null;
  
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Format datetime to YYYY-MM-DD HH:mm:ss format for MySQL
 * @param {string|Date} dateInput - Date string or Date object
 * @returns {string} Date in YYYY-MM-DD HH:mm:ss format
 */
export const formatDateTimeForDB = (dateInput) => {
  if (!dateInput) return null;
  
  const date = toVNDate(dateInput);
  if (!date || isNaN(date.getTime())) return null;
  
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

/**
 * Get today's date in YYYY-MM-DD format (Vietnam timezone)
 * @returns {string} Today's date
 */
export const getTodayVN = () => {
  return formatDateForDB(getVNNow());
};

/**
 * Get current datetime for database (Vietnam timezone)
 * @returns {string} Current datetime in YYYY-MM-DD HH:mm:ss format
 */
export const getNowForDB = () => {
  return formatDateTimeForDB(getVNNow());
};

/**
 * Parse date string from database and return as Date object in VN timezone
 * @param {string} dbDateString - Date string from database (YYYY-MM-DD or YYYY-MM-DD HH:mm:ss)
 * @returns {Date} Date object in Vietnam timezone
 */
export const parseDateFromDB = (dbDateString) => {
  if (!dbDateString) return null;
  
  // Remove time part if exists
  const datePart = dbDateString.split(' ')[0].split('T')[0];
  const [year, month, day] = datePart.split('-');
  
  // Create date in VN timezone
  const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
  return toVNDate(date);
};

