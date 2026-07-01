import TextField from "./TextField";
import RadioGroup from "./RadioGroup";
import TextArea from "./TextArea";

function SurveyForm({ formData, errors, movies, onChange, onSubmit, onReset }) {
  return (
    <form onSubmit={onSubmit}>
      <TextField
        name="name"
        label="ชื่อ"
        value={formData.name}
        onChange={onChange}
        error={errors.name}
        placeholder="กรุณากรอกชื่อของคุณ"
      />

      <TextField
        name="email"
        label="อีเมล"
        value={formData.email}
        onChange={onChange}
        error={errors.email}
        placeholder="example@email.com"
      />

      <RadioGroup
        label="เลือกหนังที่คุณชอบ"
        name="favoriteMovie"
        options={movies}
        value={formData.favoriteMovie}
        onChange={onChange}
        error={errors.favoriteMovie}
      />

      <TextArea
        label="ความคิดเห็นเกี่ยวกับหนัง"
        name="comment"
        value={formData.comment}
        onChange={onChange}
        placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
      />

      <button type="button" onClick={onReset}>
        รีเซ็ต
      </button>

      <button type="submit">ส่งแบบสำรวจ</button>
    </form>
  );
}

export default SurveyForm;
