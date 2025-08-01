import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

// The schema is normally optional, but Convex Auth
// requires indexes defined on `authTables`.
// The schema provides more precise TypeScript types.
export default defineSchema({
  ...authTables,
  notes: defineTable({
    title: v.string(),
    content: v.string(),
    type: v.optional(v.union(v.literal("important"), v.literal("vibes"), v.literal("chills"))),
    createdAt: v.optional(v.number()),
    updatedAt: v.optional(v.number()),
  }),

});
