"use client";

import { createContext } from "react";

import type { ExperienceContextValue } from "@/features/experience/types";

export const ExperienceContext = createContext<ExperienceContextValue | null>(null);
