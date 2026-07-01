import { Film, RotateCcw, Send } from "lucide-react";
import TextField from "./TextField";
import RadioGroup from "./RadioGroup";
import TextArea from "./TextArea";

function SurveyForm({ formData, errors, movies, onChange, onSubmit, onReset }) {
  return (
    <main className="min-h-screen bg-slate-200 px-4 py-10 text-slate-950">
      <form
        onSubmit={onSubmit}
        className="mx-auto max-w-[460px] overflow-hidden bg-white shadow-xl"
      >
        <header className="bg-linear-to-r from-purple-700 to-indigo-600 px-7 py-8 text-white">
          <h1 className="flex items-center gap-3 text-3xl font-bold">
            <Film className="size-7" aria-hidden="true" />
            Movie Survey
          </h1>
        </header>

        <div className="space-y-7 px-7 py-8">
          <TextField
            name="name"
            label="ชื่อ"
            value={formData.name}
            onChange={onChange}
            error={errors.name}
            placeholder="กรุณากรอกชื่อของคุณ"
            required
          />

          <TextField
            name="email"
            label="อีเมล"
            value={formData.email}
            onChange={onChange}
            error={errors.email}
            placeholder="example@email.com"
            required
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
        </div>

        <footer className="flex items-center justify-between bg-slate-50 px-7 py-5">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-base font-medium transition hover:bg-slate-100"
          >
            <RotateCcw className="size-5" aria-hidden="true" />
            รีเซ็ต
          </button>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-md bg-linear-to-r from-purple-700 to-indigo-600 px-6 py-3 text-base font-semibold text-white transition hover:from-purple-800 hover:to-indigo-700"
          >
            <Send className="size-5" aria-hidden="true" />
            ส่งแบบสำรวจ
          </button>
        </footer>
      </form>
    </main>
  );
}

export default SurveyForm;
