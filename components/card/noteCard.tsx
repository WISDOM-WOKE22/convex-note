import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import moment from "moment";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { DeleteNoteButton } from "../button/delete";

const typeColors: Record<string, string> = {
  vibes: "bg-green-100 border-green-300",
  important: "bg-red-100 border-red-300",
  chills: "bg-blue-100 border-blue-300",
};

export default function NoteCard({ note }: { note: any }) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);

  return (
    <>
      <Card
        className={cn(
          "max-w-[320px] min-h-[180px] w-full cursor-pointer hover:scale-[1.03] transition-transform duration-200 border-2 shadow-sm px-0",
          typeColors[note.type] || "bg-muted"
        )}
        onClick={handleOpen}
        tabIndex={0}
        role="button"
        aria-expanded={open}
      >
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold truncate">
            {note.title}
          </CardTitle>
          {note.type && (
            <span
              className={cn(
                "inline-block text-xs font-medium rounded px-2 py-0.5 mt-1",
                note.type === "vibes" && "bg-green-200 text-green-800",
                note.type === "important" && "bg-red-200 text-red-800",
                note.type === "chills" && "bg-blue-200 text-blue-800"
              )}
            >
              {note.type.charAt(0).toUpperCase() + note.type.slice(1)}
            </span>
          )}
        </CardHeader>
        <CardContent className="flex flex-col justify-between h-full pt-0 pb-2">
          <div className="flex-1 overflow-hidden">
            <p
              className={cn(
                "text-sm text-muted-foreground break-words transition-all duration-200 line-clamp-4"
              )}
            >
              {note.content}
            </p>
          </div>
          <div className="flex items-end justify-between mt-3">
            <span className="text-xs text-muted-foreground">
              Created {moment(note._creationTime).format("DD/MM/YYYY HH:mm")}
            </span>
            <span className="text-xs text-blue-500 ml-2 select-none">
              Show more
            </span>
          </div>
        </CardContent>
      </Card>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-[1000px] max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex flex-row justify-between items-center">
                <DialogTitle className="flex flex-row items-center gap-2">
                {note.title}
                {note.type && (
                    <span
                    className={cn(
                        "inline-block text-xs font-medium rounded px-2 py-0.5 ml-2",
                        note.type === "vibes" && "bg-green-200 text-green-800",
                        note.type === "important" && "bg-red-200 text-red-800",
                        note.type === "chills" && "bg-blue-200 text-blue-800"
                    )}
                    >
                    {note.type.charAt(0).toUpperCase() + note.type.slice(1)}
                    </span>
                )}
                </DialogTitle>
                <DeleteNoteButton id={note._id} />
            </div>
            <DialogDescription>
              Created {moment(note._creationTime).format("DD/MM/YYYY HH:mm")}
            </DialogDescription>
          </DialogHeader>
          <div className="py-2">
            <p className="text-base whitespace-pre-line break-words">{note.content}</p>
          </div>
          <div className="flex justify-end">
            <DialogClose asChild>
              <Button variant="outline">Close</Button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}