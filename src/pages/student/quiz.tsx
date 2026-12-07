import { useEffect, useState } from "react";
import { ArrowLeft, CheckCircle2, XCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface QuizQ { id: string; question: string; options: string[]; question_position: number }

export function QuizPage({
  navigate,
  assessmentId,
}: {
  navigate: (to: string) => void;
  assessmentId: string;
}) {
  const [questions, setQuestions] = useState<QuizQ[] | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ score: number; passed: boolean } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [title, setTitle] = useState("");

  useEffect(() => {
    document.title = "Quiz - SkillBridge";
    (async () => {
      const { data, error: err } = await supabase.rpc("get_quiz", { p_assessment_id: assessmentId });
      if (err) { setError("This quiz is only available to enrolled students."); setQuestions([]); return; }
      setQuestions((data ?? []) as QuizQ[]);
    })();
    (async () => {
      const { data } = await supabase.from("assessments").select("title").eq("id", assessmentId).maybeSingle();
      if (data) setTitle(data.title);
    })();
  }, [assessmentId]);

  async function submit() {
    if (!questions) return;
    if (Object.keys(answers).length < questions.length) {
      setError("Please answer every question before submitting.");
      return;
    }
    setError(null);
    setSubmitting(true);
    const { data, error: err } = await supabase.rpc("submit_quiz", {
      p_assessment_id: assessmentId,
      p_answers: answers,
    });
    setSubmitting(false);
    if (err) { setError("We could not submit your quiz. Please try again."); return; }
    const row = Array.isArray(data) ? data[0] : data;
    setResult({ score: Number(row?.score ?? 0), passed: Boolean(row?.passed) });
  }

  const answered = Object.keys(answers).length;

  return (
    <div className="mx-auto max-w-3xl p-6 sm:p-8">
      <button onClick={() => navigate("/dashboard/assessments")} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to assessments
      </button>

      {result ? (
        <div className="mt-10 rounded-2xl border border-border bg-card p-10 text-center shadow-sm">
          <span className={"mx-auto grid h-16 w-16 place-items-center rounded-full " + (result.passed ? "bg-teal-50 text-teal-600" : "bg-destructive/10 text-destructive")}>
            {result.passed ? <CheckCircle2 className="h-8 w-8" /> : <XCircle className="h-8 w-8" />}
          </span>
          <h1 className="mt-5 text-3xl font-extrabold">{result.score}%</h1>
          <p className="mt-2 font-medium">{result.passed ? "Congratulations, you passed." : "Not quite there yet."}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            {result.passed
              ? "Your certificate will be issued automatically if every requirement for this course is met."
              : "Review the material and retake the quiz when you are ready. There is no penalty for trying again."}
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Button variant="outline" onClick={() => navigate("/dashboard/results")}>View results</Button>
            <Button onClick={() => navigate("/dashboard")}>Back to dashboard</Button>
          </div>
        </div>
      ) : (
        <>
          <h1 className="mt-4 text-2xl font-bold">{title || "Quiz"}</h1>
          <p className="mt-1 text-sm text-muted-foreground">Answer all questions, then submit. Your score is calculated immediately.</p>

          {questions === null && <p className="mt-8 text-sm text-muted-foreground">Loading quiz...</p>}
          {questions !== null && questions.length === 0 && !error && (
            <p className="mt-8 text-sm text-muted-foreground">This quiz has no questions yet.</p>
          )}
          {error && <p className="mt-6 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</p>}

          <div className="mt-8 space-y-6">
            {questions?.map((q, qi) => (
              <div key={q.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                <p className="font-medium">{qi + 1}. {q.question}</p>
                <div className="mt-4 space-y-2">
                  {(q.options ?? []).map((opt, oi) => (
                    <button
                      key={oi}
                      onClick={() => setAnswers((a) => ({ ...a, [q.id]: oi }))}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl border px-4 py-2.5 text-left text-sm transition-colors",
                        answers[q.id] === oi
                          ? "border-teal-600 bg-teal-50 font-medium text-teal-900"
                          : "border-border hover:bg-muted"
                      )}
                    >
                      <span className={cn(
                        "grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[10px] font-bold",
                        answers[q.id] === oi ? "border-teal-600 bg-teal-600 text-white" : "border-muted-foreground/40 text-muted-foreground"
                      )}>
                        {String.fromCharCode(65 + oi)}
                      </span>
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {questions !== null && questions.length > 0 && (
            <div className="mt-8 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">{answered} of {questions.length} answered</p>
              <Button size="lg" onClick={submit} disabled={submitting || answered < questions.length}>
                {submitting ? "Submitting..." : "Submit quiz"}
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
