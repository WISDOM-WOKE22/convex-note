import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "../ui/alert-dialog";
import { Button } from "../ui/button";
import { PlusIcon } from "lucide-react";
import { Textarea } from "../ui/textarea";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { useState } from "react";
import { api } from "@/convex/_generated/api";
import { useMutation } from "convex/react";
import { toast } from "sonner";

export function CreateNewNoteButton() {
    const [type, setType] = useState<"important" | "vibes" | "chills" | "">("vibes");
    const [title, setTitle] = useState<string>("");
    const [content, setContent] = useState<string>("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [open, setOpen] = useState(false);

    const createNote = useMutation(api.note.createNote);

    // Validation logic
    const validate = () => {
        if (!title.trim()) {
            toast.error("Title is required");
            return false;
        }
        if (!content.trim()) {
            toast.error("Content is required");
            return false;
        }
        if (!type || !["important", "vibes", "chills"].includes(type)) {
            toast.error("Please select a note type");
            return false;
        }
        return true;
    };

    const handleCreateNote = async () => {
        if (!validate()) return;
        setIsSubmitting(true);
        try {
            const note = await createNote({
                title: title.trim(),
                content: content.trim(),
                type: type as "important" | "vibes" | "chills" | undefined,
            });
            if (note.success) {
                toast.success("Note created successfully");
                setTitle("");
                setContent("");
                setType("vibes");
                setOpen(false);
            } else {
                toast.error("Failed to create note");
            }
        } catch (err) {
            toast.error("An error occurred while creating the note");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger>
                <Button variant="outline">
                    <PlusIcon className="w-4 h-4" />
                    New Note
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>
                        Create New Note
                    </AlertDialogTitle>
                </AlertDialogHeader>
                <div className="flex flex-col gap-2">
                    <div className="flex flex-col gap-2">
                        <Label>Title</Label>
                        <Input
                            placeholder="Title"
                            className="rounded-sm"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>
                    <div className="flex flex-row gap-2">
                        <Button
                            type="button"
                            className={`bg-red-500/10 text-red-500 hover:bg-red-500/20 ${type === "important" ? "bg-red-500/20 text-red-500 border border-red-600" : ""}`}
                            onClick={() => setType("important")}
                        >
                            Important
                        </Button>
                        <Button
                            type="button"
                            className={`bg-green-500/10 text-green-500 hover:bg-green-500/20 ${type === "vibes" ? "bg-green-500/20 text-green-500 border border-green-600" : ""}`}
                            onClick={() => setType("vibes")}
                        >
                            Vibes
                        </Button>
                        <Button
                            type="button"
                            className={`bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 ${type === "chills" ? "bg-blue-500/20 text-blue-500 border border-blue-600" : ""}`}
                            onClick={() => setType("chills")}
                        >
                            Chills
                        </Button>
                    </div>
                    <div className="flex flex-col gap-2 rounded-2xl">
                        <Label>Content</Label>
                        <Textarea
                            placeholder="Content"
                            className="rounded-sm h-40"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />
                    </div>
                </div>
                <AlertDialogFooter className="flex flex-row justify-between items-center w-full">
                    <AlertDialogCancel>
                        Cancel
                    </AlertDialogCancel>
                    <Button
                        variant="default"
                        onClick={handleCreateNote}
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Creating..." : "Create"}
                    </Button>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}