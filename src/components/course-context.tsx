"use client";

import { createContext, useContext, type ReactNode } from "react";
import { COURSES, type Course } from "@/lib/course";
import type { TargetLang } from "@/lib/types";

const CourseContext = createContext<TargetLang>("bs");

/** Marks everything inside as belonging to one course. Without it, components assume Bosnian. */
export function CourseProvider({ id, children }: { id: TargetLang; children: ReactNode }) {
  return <CourseContext.Provider value={id}>{children}</CourseContext.Provider>;
}

export function useCourse(): Course {
  return COURSES[useContext(CourseContext)];
}
