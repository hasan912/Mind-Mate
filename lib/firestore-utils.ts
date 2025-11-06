import { collection, addDoc, updateDoc, deleteDoc, doc, query, where, orderBy, getDocs } from "firebase/firestore"
import { db } from "@/lib/firebase"
import type { JournalEntry } from "@/lib/types"

export async function addEntry(userId: string, title: string, content: string, emotion: string): Promise<string> {
  const docRef = await addDoc(collection(db, "entries"), {
    userId,
    title,
    content,
    emotion,
    date: new Date().toISOString().split("T")[0],
    createdAt: Date.now(),
    updatedAt: Date.now(),
  })
  return docRef.id
}

export async function updateEntry(entryId: string, title: string, content: string, emotion: string): Promise<void> {
  await updateDoc(doc(db, "entries", entryId), {
    title,
    content,
    emotion,
    updatedAt: Date.now(),
  })
}

export async function deleteEntry(entryId: string): Promise<void> {
  await deleteDoc(doc(db, "entries", entryId))
}

export async function getEntries(userId: string): Promise<JournalEntry[]> {
  const q = query(collection(db, "entries"), where("userId", "==", userId))

  const snapshot = await getDocs(q)
  const entries = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as JournalEntry[]
  
  // Sort by createdAt in descending order (client-side)
  return entries.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
}
