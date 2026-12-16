// What a course, lesson or studio's content file must contain for the 09 Kelas template. Server only.
// Classes, a weekly schedule of slots, packages, teachers (no photos) and a sign-up that sends one WhatsApp
// message. A gym, a music school or a tutoring place uses the same shape: only the content changes.
import { z } from "zod";
import { contrastPairs, formFields, hexColor, httpsUrl, photo, price, slug, text, time, weeklyHours, whatsappNumber } from "../shared/schema";

export const SWATCHES = ["tomato", "cobalt", "sunflower"] as const;

const colors = z
  .strictObject({
    /** Sketchbook paper. */
    background: hexColor,
    /** Ink. */
    text: hexColor,
    textMuted: hexColor,
    panel: hexColor,
    /** Buttons. */
    accent: hexColor,
    onAccent: hexColor,
    /** Three paint swatches; each class wears one. */
    tomato: hexColor,
    onTomato: hexColor,
    cobalt: hexColor,
    onCobalt: hexColor,
    sunflower: hexColor,
    onSunflower: hexColor,
  })
  .superRefine(
    contrastPairs([
      ["text", "background"],
      ["textMuted", "background"],
      ["text", "panel"],
      ["textMuted", "panel"],
      ["onAccent", "accent"],
      ["onTomato", "tomato"],
      ["onCobalt", "cobalt"],
      ["onSunflower", "sunflower"],
    ]),
  );

const lesson = z.strictObject({
  id: slug,
  name: text,
  /** Who it is for, e.g. "Anak 6–12 tahun". */
  audience: text,
  /** Kids' classes ask for the child's age at sign-up. */
  forKids: z.boolean().default(false),
  level: text,
  description: text,
  minutes: z.int().min(15).max(300),
  swatch: z.enum(SWATCHES),
  photo: photo.optional(),
  /** A short handwritten note on the card, e.g. "belum pernah menggambar? pas!". */
  note: text.optional(),
});

const slot = z.strictObject({
  id: slug,
  /** Id of a class. */
  lesson: slug,
  /** 1 = Senin … 7 = Minggu. */
  day: z.int().min(1).max(7),
  start: time,
  /** Id of a teacher. */
  teacher: slug,
});

const pack = z.strictObject({
  id: slug,
  name: text,
  price,
  /** e.g. "per sesi", "per bulan". */
  unit: text,
  description: text,
});

const teacher = z.strictObject({ id: slug, name: text, role: text, bio: text, swatch: z.enum(SWATCHES) });

const section = { tag: text, title: text };

export const kelasContentSchema = z
  .strictObject({
    template: z.literal("kelas"),
    lang: z.enum(["id", "en"]),
    business: z.strictObject({
      name: text,
      kind: text,
      tagline: text,
      whatsapp: z.strictObject({ number: whatsappNumber, message: text }),
      address: z.strictObject({ lines: z.array(text).min(1), mapUrl: httpsUrl }),
      hours: weeklyHours,
    }),
    colors,
    seo: z.strictObject({ title: text, description: text.max(170, "keep under 170 characters for search results") }),
    labels: z.strictObject({
      skipLink: text,
      nav: z.strictObject({ schedule: text, classes: text, packages: text, signup: text }),
      seeSchedule: text,
      signUp: text,
      /** Day names, Senin first. */
      days: z.array(text).length(7),
      daysShort: z.array(text).length(7),
      pickSlot: text,
      noSlots: text,
      minutes: text,
      teacher: text,
      lesson: text,
      slot: text,
      pickLessonFirst: text,
      package: text,
      childAge: text,
      childAgePlaceholder: text,
      optional: text,
      send: text,
      missing: text,
      confirmNote: text,
      hours: text,
      openMap: text,
      whatsapp: text,
    }),
    message: z.strictObject({ intro: text, lesson: text, slot: text, teacher: text, package: text, childAge: text, outro: text }),
    hero: z.strictObject({ ...section, lead: text, note: text.optional(), photo }),
    schedule: z.strictObject({ ...section, intro: text.optional(), slots: z.array(slot).min(1) }),
    lessons: z.strictObject({ ...section, items: z.array(lesson).min(1) }),
    packages: z.strictObject({ ...section, intro: text.optional(), items: z.array(pack).min(1).max(4) }),
    teachers: z.strictObject({ ...section, items: z.array(teacher).min(1).max(6) }),
    bring: z.strictObject({ ...section, items: z.array(text).min(1), note: text.optional() }).optional(),
    faq: z.strictObject({ ...section, items: z.array(z.strictObject({ q: text, a: text })).min(1) }).optional(),
    signup: z.strictObject({ ...section, intro: text.optional(), fields: formFields }),
    location: z.strictObject({ ...section, notes: z.array(text).default([]), photo: photo.optional() }),
    footer: z.strictObject({ note: text.optional() }),
  })
  .superRefine((c, ctx) => {
    const lessonIds = new Set(c.lessons.items.map((l) => l.id));
    const teacherIds = new Set(c.teachers.items.map((t) => t.id));
    const slotIds = new Set<string>();
    c.schedule.slots.forEach((s, i) => {
      if (slotIds.has(s.id)) ctx.addIssue({ code: "custom", path: ["schedule", "slots", i, "id"], message: `slot id "${s.id}" is used twice` });
      slotIds.add(s.id);
      if (!lessonIds.has(s.lesson)) ctx.addIssue({ code: "custom", path: ["schedule", "slots", i, "lesson"], message: `"${s.lesson}" is not the id of a class in lessons.items` });
      if (!teacherIds.has(s.teacher)) ctx.addIssue({ code: "custom", path: ["schedule", "slots", i, "teacher"], message: `"${s.teacher}" is not the id of a teacher in teachers.items` });
    });
    c.lessons.items.forEach((l, i) => {
      if (!c.schedule.slots.some((s) => s.lesson === l.id)) ctx.addIssue({ code: "custom", path: ["lessons", "items", i], message: `class "${l.id}" has no slot in the schedule` });
    });
  });

export type KelasContent = z.output<typeof kelasContentSchema>;
export type KelasLesson = KelasContent["lessons"]["items"][number];
export type KelasSlot = KelasContent["schedule"]["slots"][number];
export type KelasPhoto = KelasContent["hero"]["photo"];
export type Swatch = (typeof SWATCHES)[number];
