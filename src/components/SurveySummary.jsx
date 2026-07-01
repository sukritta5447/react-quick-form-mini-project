function SurveySummary({ formData, onStartOver }) {
  return (
    <div>
      <h1>สรุปข้อมูล</h1>
      <p>ชื่อ: {formData.name}</p>
      <p>อีเมล: {formData.email}</p>
      <p>ภาพยนตร์ที่เลือก: {formData.favoriteMovie}</p>
      {formData.comment && <p>ความคิดเห็น: {formData.comment}</p>}
      <button type="button" onClick={onStartOver}>
        เริ่มทำแบบสำรวจใหม่
      </button>
    </div>
  );
}

export default SurveySummary;
