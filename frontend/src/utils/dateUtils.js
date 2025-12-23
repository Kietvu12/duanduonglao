/**
 * Utility functions for handling dates and times in Vietnam timezone (UTC+7)
 */

// Vietnam timezone offset: UTC+7
const VN_TIMEZONE_OFFSET = 7 * 60; // 7 hours in minutes

/**
 * Get current date/time in Vietnam timezone
 * @returns {Date} Date object representing current VN time
 */
export const getVNNow = () => {
  // Get current time in browser's local timezone
  const now = new Date();
  // Get VN time by adding 7 hours to UTC
  const utcTime = now.getTime() + (now.getTimezoneOffset() * 60000);
  const vnTime = utcTime + (VN_TIMEZONE_OFFSET * 60000);
  return new Date(vnTime);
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
 * Format date to Vietnamese locale string with Vietnam timezone
 * @param {string|Date} dateInput - Date string or Date object
 * @param {object} options - Intl.DateTimeFormat options
 * @returns {string} Formatted date string
 */
export const formatVNDate = (dateInput, options = {}) => {
  if (!dateInput) return '-';
  
  const date = toVNDate(dateInput);
  if (!date || isNaN(date.getTime())) return '-';
  
  const defaultOptions = {
    timeZone: 'Asia/Ho_Chi_Minh',
    ...options
  };
  
  return date.toLocaleString('vi-VN', defaultOptions);
};

/**
 * Format date to YYYY-MM-DD format (for date inputs)
 * @param {string|Date} dateInput - Date string or Date object
 * @returns {string} Date in YYYY-MM-DD format
 */
export const formatDateForInput = (dateInput) => {
  if (!dateInput) return '';
  
  const date = toVNDate(dateInput);
  if (!date || isNaN(date.getTime())) return '';
  
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Format datetime to YYYY-MM-DDTHH:mm format (for datetime-local inputs)
 * datetime-local inputs expect local time, so we need to extract VN time components correctly
 * @param {string|Date} dateInput - Date string or Date object
 * @returns {string} Date in YYYY-MM-DDTHH:mm format (VN time)
 */
export const formatDateTimeForInput = (dateInput) => {
  if (!dateInput) return '';
  
  let year, month, day, hours, minutes;
  
  if (typeof dateInput === 'string') {
    // If it's an ISO string with timezone (e.g., "2025-12-22T09:48:00+07:00" or "2025-12-22T02:48:00Z")
    if (dateInput.includes('+07:00')) {
      // Already in VN timezone, extract directly
      const match = dateInput.match(/(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
      if (match) {
        year = parseInt(match[1]);
        month = parseInt(match[2]);
        day = parseInt(match[3]);
        hours = parseInt(match[4]);
        minutes = parseInt(match[5]);
      } else {
        return '';
      }
    } else if (dateInput.includes('Z') || (dateInput.includes('+') && !dateInput.includes('+07:00'))) {
      // UTC or other timezone, need to convert to VN time
      const parsedDate = new Date(dateInput);
      if (isNaN(parsedDate.getTime())) return '';
      
      // Get UTC components
      const utcYear = parsedDate.getUTCFullYear();
      const utcMonth = parsedDate.getUTCMonth();
      const utcDay = parsedDate.getUTCDate();
      const utcHours = parsedDate.getUTCHours();
      const utcMinutes = parsedDate.getUTCMinutes();
      
      // Convert UTC to VN time (UTC+7)
      let vnHours = utcHours + 7;
      let vnDay = utcDay;
      let vnMonth = utcMonth;
      let vnYear = utcYear;
      
      // Handle hour overflow
      if (vnHours >= 24) {
        vnHours -= 24;
        vnDay++;
        const daysInMonth = new Date(vnYear, vnMonth + 1, 0).getDate();
        if (vnDay > daysInMonth) {
          vnDay = 1;
          vnMonth++;
          if (vnMonth >= 12) {
            vnMonth = 0;
            vnYear++;
          }
        }
      }
      
      year = vnYear;
      month = vnMonth + 1;
      day = vnDay;
      hours = vnHours;
      minutes = utcMinutes;
    } else if (dateInput.includes('T')) {
      // ISO string without timezone (treat as VN time already, e.g., from database YYYY-MM-DD HH:mm:ss)
      // Database stores datetime without timezone, so we treat it as VN time
      const [datePart, timePart] = dateInput.split('T');
      const dateParts = datePart.split('-');
      const timeParts = (timePart || '00:00').split(':');
      
      year = parseInt(dateParts[0]);
      month = parseInt(dateParts[1]);
      day = parseInt(dateParts[2]);
      hours = parseInt(timeParts[0] || 0);
      minutes = parseInt(timeParts[1] || 0);
    } else if (dateInput.includes(' ')) {
      // MySQL DATETIME format: "YYYY-MM-DD HH:mm:ss" (no timezone)
      // Treat as VN time
      const [datePart, timePart] = dateInput.split(' ');
      const dateParts = datePart.split('-');
      const timeParts = (timePart || '00:00:00').split(':');
      
      year = parseInt(dateParts[0]);
      month = parseInt(dateParts[1]);
      day = parseInt(dateParts[2]);
      hours = parseInt(timeParts[0] || 0);
      minutes = parseInt(timeParts[1] || 0);
    } else {
      // Just date string YYYY-MM-DD
      const parts = dateInput.split('-');
      year = parseInt(parts[0]);
      month = parseInt(parts[1]);
      day = parseInt(parts[2]);
      hours = 0;
      minutes = 0;
    }
  } else if (dateInput instanceof Date) {
    // For Date object from getVNNow(), extract components directly
    // getVNNow() already returns a Date object adjusted to VN time
    year = dateInput.getFullYear();
    month = dateInput.getMonth() + 1;
    day = dateInput.getDate();
    hours = dateInput.getHours();
    minutes = dateInput.getMinutes();
  } else {
    return '';
  }
  
  const yearStr = String(year);
  const monthStr = String(month).padStart(2, '0');
  const dayStr = String(day).padStart(2, '0');
  const hoursStr = String(hours).padStart(2, '0');
  const minutesStr = String(minutes).padStart(2, '0');
  
  return `${yearStr}-${monthStr}-${dayStr}T${hoursStr}:${minutesStr}`;
};

/**
 * Convert date to ISO string for API calls (ensures UTC+7 is preserved)
 * @param {string|Date} dateInput - Date string (YYYY-MM-DDTHH:mm format from datetime-local) or Date object
 * @returns {string} ISO string
 */
export const toISOStringVN = (dateInput) => {
  if (!dateInput) return null;
  
  let year, month, day, hours, minutes, seconds;
  
  // If it's a datetime-local input string (YYYY-MM-DDTHH:mm), treat as VN time directly
  if (typeof dateInput === 'string' && dateInput.includes('T') && !dateInput.includes('Z') && !dateInput.includes('+')) {
    // This is from datetime-local input, treat the time as VN time (no conversion needed)
    const [datePart, timePart] = dateInput.split('T');
    const dateParts = datePart.split('-');
    const timeParts = (timePart || '00:00').split(':');
    
    year = parseInt(dateParts[0]);
    month = parseInt(dateParts[1]);
    day = parseInt(dateParts[2]);
    hours = parseInt(timeParts[0] || 0);
    minutes = parseInt(timeParts[1] || 0);
    seconds = 0;
  } else {
    // For other formats, parse and convert to VN time
    let date;
    if (dateInput instanceof Date) {
      date = dateInput;
    } else {
      date = new Date(dateInput);
    }
    
    if (!date || isNaN(date.getTime())) return null;
    
    // Get UTC components
    const utcYear = date.getUTCFullYear();
    const utcMonth = date.getUTCMonth();
    const utcDay = date.getUTCDate();
    const utcHours = date.getUTCHours();
    const utcMinutes = date.getUTCMinutes();
    const utcSeconds = date.getUTCSeconds();
    
    // Convert UTC to VN time (UTC+7)
    let vnHours = utcHours + 7;
    let vnDay = utcDay;
    let vnMonth = utcMonth;
    let vnYear = utcYear;
    
    // Handle overflow
    if (vnHours >= 24) {
      vnHours -= 24;
      vnDay++;
      const daysInMonth = new Date(vnYear, vnMonth + 1, 0).getDate();
      if (vnDay > daysInMonth) {
        vnDay = 1;
        vnMonth++;
        if (vnMonth >= 12) {
          vnMonth = 0;
          vnYear++;
        }
      }
    }
    
    year = vnYear;
    month = vnMonth + 1;
    day = vnDay;
    hours = vnHours;
    minutes = utcMinutes;
    seconds = utcSeconds;
  }
  
  // Format as MySQL DATETIME format (YYYY-MM-DD HH:mm:ss) - không convert timezone
  const monthStr = String(month).padStart(2, '0');
  const dayStr = String(day).padStart(2, '0');
  const hoursStr = String(hours).padStart(2, '0');
  const minutesStr = String(minutes).padStart(2, '0');
  const secondsStr = String(seconds).padStart(2, '0');
  
  return `${year}-${monthStr}-${dayStr} ${hoursStr}:${minutesStr}:${secondsStr}`;
};

/**
 * Format date to Vietnamese date string (DD/MM/YYYY)
 * @param {string|Date} dateInput - Date string or Date object
 * @returns {string} Formatted date string
 */
export const formatDateVN = (dateInput) => {
  if (!dateInput) return '-';
  
  let year, month, day;
  
  if (typeof dateInput === 'string') {
    // If it's MySQL DATE or DATETIME format: "YYYY-MM-DD" or "YYYY-MM-DD HH:mm:ss"
    // Treat as VN time (no timezone conversion needed)
    const datePart = dateInput.split(' ')[0].split('T')[0];
    const parts = datePart.split('-');
    
    if (parts.length === 3) {
      year = parseInt(parts[0]);
      month = parseInt(parts[1]);
      day = parseInt(parts[2]);
    } else {
      return '-';
    }
  } else if (dateInput instanceof Date) {
    // For Date object, extract components directly
    year = dateInput.getFullYear();
    month = dateInput.getMonth() + 1;
    day = dateInput.getDate();
  } else {
    return '-';
  }
  
  // Format as DD/MM/YYYY
  const dayStr = String(day).padStart(2, '0');
  const monthStr = String(month).padStart(2, '0');
  
  return `${dayStr}/${monthStr}/${year}`;
};

/**
 * Format datetime to Vietnamese datetime string (DD/MM/YYYY HH:mm)
 * Chỉ parse và format lại, KHÔNG convert timezone
 * @param {string|Date} dateInput - Date string from API
 * @returns {string} Formatted datetime string
 */
export const formatDateTimeVN = (dateInput) => {
  if (!dateInput) return '-';
  
  let year, month, day, hours, minutes;
  
  if (typeof dateInput === 'string') {
    // MySQL DATETIME format: "YYYY-MM-DD HH:mm:ss" - parse trực tiếp
    if (dateInput.includes(' ')) {
      const [datePart, timePart] = dateInput.split(' ');
      const [y, m, d] = datePart.split('-');
      const [h, min] = (timePart || '00:00:00').split(':');
      
      year = parseInt(y);
      month = parseInt(m);
      day = parseInt(d);
      hours = parseInt(h);
      minutes = parseInt(min);
    }
    // ISO format: "YYYY-MM-DDTHH:mm:ss" hoặc "YYYY-MM-DDTHH:mm:ss.xxxZ" - parse trực tiếp, bỏ qua Z
    else if (dateInput.includes('T')) {
      const cleanInput = dateInput.replace('Z', '').replace(/\.\d{3}/, ''); // Bỏ Z và milliseconds
      const [datePart, timePart] = cleanInput.split('T');
      const [y, m, d] = datePart.split('-');
      const [h, min] = (timePart || '00:00:00').split(':');
      
      year = parseInt(y);
      month = parseInt(m);
      day = parseInt(d);
      hours = parseInt(h);
      minutes = parseInt(min);
    } else {
      return '-';
    }
  } else if (dateInput instanceof Date) {
    // Date object - extract components trực tiếp, không convert
    year = dateInput.getFullYear();
    month = dateInput.getMonth() + 1;
    day = dateInput.getDate();
    hours = dateInput.getHours();
    minutes = dateInput.getMinutes();
  } else {
    return '-';
  }
  
  // Format as DD/MM/YYYY HH:mm
  const dayStr = String(day).padStart(2, '0');
  const monthStr = String(month).padStart(2, '0');
  const hoursStr = String(hours).padStart(2, '0');
  const minutesStr = String(minutes).padStart(2, '0');
  
  return `${dayStr}/${monthStr}/${year} ${hoursStr}:${minutesStr}`;
};

/**
 * Get today's date in YYYY-MM-DD format (Vietnam timezone)
 * @returns {string} Today's date
 */
export const getTodayVN = () => {
  return formatDateForInput(getVNNow());
};

/**
 * Get current datetime in ISO format for API (Vietnam timezone)
 * @returns {string} Current datetime in ISO format
 */
export const getNowISO = () => {
  return toISOStringVN(getVNNow());
};

