import { CircleCheck, Film, RotateCcw } from "lucide-react";

function SurveySummary({ formData, onStartOver }) {
  return (
    <main className="min-h-screen bg-slate-200 px-4 py-24 text-slate-950">
      <section className="mx-auto max-w-[660px] overflow-hidden rounded-md bg-white shadow-xl">
        <header className="bg-linear-to-r from-purple-700 to-indigo-600 px-10 py-10 text-white">
          <h1 className="flex items-center gap-3 text-4xl font-bold">
            <Film className="size-8" aria-hidden="true" />
            Movie Survey
          </h1>
        </header>

        <div className="space-y-8 px-9 py-9">
          <div className="rounded-lg border border-green-200 bg-green-50 px-7 py-7">
            <h2 className="mb-6 flex items-center gap-3 text-3xl font-semibold text-green-700">
              <CircleCheck className="size-8" aria-hidden="true" />
              ส่งแบบสำรวจสำเร็จ!
            </h2>

            <dl className="grid gap-4 text-lg sm:grid-cols-[150px_1fr]">
              <dt className="text-slate-600">ชื่อ:</dt>
              <dd className="font-medium">{formData.name}</dd>
              <dt className="text-slate-600">อีเมล:</dt>
              <dd className="font-medium">{formData.email}</dd>
              <dt className="text-slate-600">หนังที่เลือก:</dt>
              <dd className="font-medium text-purple-700">{formData.favoriteMovie}</dd>
            </dl>

            {formData.comment && (
              <div className="mt-6 border-t border-green-200 pt-6">
                <p className="mb-3 text-lg text-slate-600">ความคิดเห็น:</p>
                <p className="rounded-md bg-white px-4 py-4 text-lg">{formData.comment}</p>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onStartOver}
            className="inline-flex w-full items-center justify-center gap-3 rounded-md bg-neutral-900 px-6 py-4 text-xl font-semibold text-white transition hover:bg-neutral-800"
          >
            <RotateCcw className="size-6" aria-hidden="true" />
            ทำแบบสำรวจใหม่
          </button>
        </div>
      </section>
    </main>
  );
}

export default SurveySummary;
