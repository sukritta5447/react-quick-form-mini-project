import { useState } from "react";
import { movies } from "./data/movies";
import { validateForm } from "./utils/validation";
import SurveySummary from "./components/SurveySummary";
import { initialFormData } from "./data/initialFormData";
import SurveyForm from "./components/SurveyForm";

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
    return <SurveySummary formData={formData} onStartOver={handleStartOver} />;
  }

  return (
    <SurveyForm
      formData={formData}
      errors={errors}
      movies={movies}
      onChange={handleChange}
      onSubmit={handleSubmit}
      onReset={handleStartOver}
    />
  );
}

export default App;
