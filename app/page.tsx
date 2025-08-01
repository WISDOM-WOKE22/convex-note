"use client";

import { useConvexAuth, useMutation, useQuery } from "convex/react";
import { useAuthActions } from "@convex-dev/auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";
import NoteCard from "@/components/card/noteCard";
import { CreateNewNoteButton } from "@/components/button/createNote";
import { api } from "@/convex/_generated/api";

export default function Home() {
  const notes = useQuery(api.note.getNotes);
  console.log(notes);
  return (
    <>
      <header className="sticky top-0 z-10 bg-background p-4 border-b-2 border-slate-200 dark:border-slate-800 flex flex-row justify-between items-center">
        <div className="flex flex-row justify-between items-center w-full max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold">Note Pal</h1>
          <SignOutButton />
        </div>
      </header>
      <div className="flex w-full flex-row justify-center items-center gap-4">
        <main className="p-4 flex flex-col max-w-[1200px]">
          <div className="flex flex-row justify-between items-center">
            <h1 className="text-2xl font-bold text-muted-foreground">
              Welcome
            </h1> 
            <div>
              <CreateNewNoteButton />
            </div>
          </div>
          <div className="flex flex-row flex-wrap mt-8 gap-4 px-0 max-lg:justify-center max-lg:items-center">
            {notes?.map((note) => (
              <NoteCard key={note._id} note={note} /> 
            ))}
          </div>
        </main>
      </div>
    </>
  );
}

function SignOutButton() {
  const { isAuthenticated } = useConvexAuth();
  const { signOut } = useAuthActions();
  const router = useRouter();
  return (
    <>
      {isAuthenticated && (
        <Button
          onClick={() =>
            void signOut().then(() => {
              router.push("/signin");
            })
          }
        >
          Sign out
        </Button>
      )}
    </>
  );
}