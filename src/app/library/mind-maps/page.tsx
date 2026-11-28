import { redirect } from "next/navigation";

/**
 * Mind maps were removed from the Library; old links go to the Library.
 */
export default function MindMapsPage() {
  redirect("/library");
}
