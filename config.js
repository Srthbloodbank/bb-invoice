// 1) ลิงก์เว็บแอปของ Apps Script (ลงท้ายด้วย /exec) ใช้เป็น "เว็บสำรอง" และสำหรับสแกน/สร้างเอกสาร
window.API_URL = 'https://script.google.com/macros/s/AKfycbxm7HCdoZ8jMsfoYfwUFb7gPBef8IQKjjLJF5miOCLP5o8g9x-wrhAsuxNOGQDRF_MdAA/exec';

// 2) Supabase (ใช้คีย์ publishable เท่านั้น ห้ามใส่คีย์ secret / service_role ในไฟล์นี้)
window.SB_CFG = {
  url: 'https://vvczxzmnzqhdgxoqfyxa.supabase.co',
  key: 'sb_publishable_iZy4TacLRzF78IdcO_eZiA_s0OC4l9M'
};
