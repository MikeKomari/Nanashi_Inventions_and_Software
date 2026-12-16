"use client";
// Which class and slot the visitor picked, shared by the schedule (tap a slot) and the sign-up form.
import { createContext, useCallback, useContext, useState } from "react";

type Value = { lesson: string; slot: string; flash: number; setLesson: (id: string) => void; setSlot: (id: string) => void; pick: (lesson: string, slot: string) => void };

const Ctx = createContext<Value | null>(null);

export function SignupProvider({ children }: { children: React.ReactNode }) {
  const [lesson, setLessonRaw] = useState("");
  const [slot, setSlot] = useState("");
  const [flash, setFlash] = useState(0);
  const setLesson = useCallback((id: string) => {
    setLessonRaw(id);
    setSlot(""); // slots belong to one class
  }, []);
  // From the schedule: fill the form and take the visitor to it.
  const pick = useCallback((l: string, s: string) => {
    setLessonRaw(l);
    setSlot(s);
    setFlash((n) => n + 1);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("daftar")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, []);
  return <Ctx value={{ lesson, slot, flash, setLesson, setSlot, pick }}>{children}</Ctx>;
}

export function useSignup(): Value {
  const v = useContext(Ctx);
  if (!v) throw new Error("useSignup must be used inside <SignupProvider>");
  return v;
}
