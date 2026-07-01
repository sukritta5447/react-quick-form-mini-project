const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateForm(data) {
  const newErrors = {};

  if (!data.name.trim()) {
    newErrors.name = "โปรดใส่ชื่อของคุณ";
  }

  if (!data.email.trim()) {
    newErrors.email = "โปรดใส่อีเมลของคุณ";
  } else if (!emailPattern.test(data.email)) {
    newErrors.email = "รูปแบบอีเมลไม่ถูกต้อง";
  }

  if (!data.favoriteMovie) {
    newErrors.favoriteMovie = "กรุณาเลือกหนังที่คุณชอบ";
  }

  return newErrors;
}
