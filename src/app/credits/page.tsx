import Link from "next/link";
import { SUBJECT_IMAGES } from "@/lib/subject-images";

export const metadata = { title: "Photo credits | Setu" };

/** Credits for the subject photos (Wikimedia Commons files under free licences). */
export default function CreditsPage() {
  const rows = Object.entries(SUBJECT_IMAGES);
  return (
    <div className="max-w-[760px]">
      <h1 className="t-h1">Photo credits</h1>
      <p className="t-body mt-2">
        Subject photos are files from Wikimedia Commons, used under the licence shown. Lesson pictures carry their own credit next to the picture.
      </p>
      <ul className="row-list mt-6 border-y border-[var(--hairline)]">
        {rows.map(([id, img]) => (
          <li key={id} className="py-3 text-sm">
            <div className="font-medium text-white">{img.credit.title}</div>
            <div className="t-meta mt-0.5">
              {img.credit.author}, {img.credit.licence}.{" "}
              <a href={img.credit.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                Source
              </a>
            </div>
          </li>
        ))}
      </ul>
      <p className="t-meta mt-6">
        <Link href="/subjects" className="underline underline-offset-2">
          Back to subjects
        </Link>
      </p>
    </div>
  );
}
