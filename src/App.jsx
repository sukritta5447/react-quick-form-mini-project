import { useState } from "react";
import { movies } from "./data/movies";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(data) {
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

const initialFormData = {
  name: "",
  email: "",
  favoriteMovie: "",
  comment: "",
};

function App() {
  const [formData, setFormData] = useState(initialFormData);

  const [errors, setErrors] = useState({});

  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateForm(formData);
    setErrors(validationErrors);
    const isValid = Object.keys(validationErrors).length === 0;

    if (isValid) {
      setIsSubmitted(true);
    }
  }

  function handleStartOver() {
    setFormData(initialFormData);
    setErrors({});
    setIsSubmitted(false);
  }

  if (isSubmitted) {
    return (
      <div>
        <h1>สรุปข้อมูล</h1>
        <p>ชื่อ: {formData.name}</p>
        <p>อีเมล: {formData.email}</p>
        <p>ภาพยนตร์ที่เลือก: {formData.favoriteMovie}</p>
        {formData.comment && <p>ความคิดเห็น: {formData.comment}</p>}
        <button type="button" onClick={handleStartOver}>
          เริ่มทำแบบสำรวจใหม่
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={formData.name} onChange={handleChange} />
      {errors.name && <p>{errors.name}</p>}

      <input
        name="email"
        type="text"
        value={formData.email}
        onChange={handleChange}
      />
      {errors.email && <p>{errors.email}</p>}

      {movies.map((movie) => (
        <label key={movie.title}>
          <input
            type="radio"
            name="favoriteMovie"
            value={movie.title}
            checked={formData.favoriteMovie === movie.title}
            onChange={handleChange}
          />
          {movie.title} ({movie.year}) Director: {movie.director}
        </label>
      ))}
      {errors.favoriteMovie && <p>{errors.favoriteMovie}</p>}

      <textarea
        name="comment"
        value={formData.comment}
        onChange={handleChange}
        placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
      />

      <button type="button" onClick={handleStartOver}>
        รีเซ็ต
      </button>

      <button type="submit">ส่งแบบสำรวจ</button>
    </form>
  );
}

export default App;
