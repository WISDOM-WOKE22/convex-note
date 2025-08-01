import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { toast } from "sonner";

export const createNote = mutation({
    args: {
        title: v.string(),
        content: v.string(),
        type: v.optional(v.union(v.literal("important"), v.literal("vibes"), v.literal("chills"))),
    },
    handler: async (ctx, args) => {
        const note = await ctx.db.insert("notes", {
            title: args.title,
            content: args.content,
            type: args.type,
        });
        toast.success("Note created successfully");
        return {
            success: true,
            note: note,
        };
    }
});

export const getNotes = query({
    args: {},
    handler: async (ctx) => {
        const notes = await ctx.db.query("notes").order("desc").collect();
        if (!notes) {
            toast.error("No notes found");
            return [];
        }
        return notes;
    }
});

export const getNoteById = query({
    args: {
        id: v.id("notes"),
    },
    handler: async (ctx, args) => {
        const note = await ctx.db.get(args.id);
        if (!note) {
            toast.error("Note not found");
            return null;
        }
        return note;
    }
});

export const deleteNote = mutation({
    args: {
        id: v.id("notes"),
    },
    handler: async (ctx, args) => {
        await ctx.db.delete(args.id);
        toast.success("Note deleted successfully");
        return {
            success: true,
        };
    }
});