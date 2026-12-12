"use client";
import { useEffect, useState, type FormEvent } from "react";
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytesResumable,
} from "firebase/storage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { auth, db, firebaseReady, storage } from "@/lib/firebase";
import { categories, type CaseStudy, type Reel } from "@/lib/data";
import { detectSource, driveImage } from "@/lib/video";

// Set NEXT_PUBLIC_USE_STORAGE=true only if you are on the Blaze plan and turned on Storage.
const USE_STORAGE = process.env.NEXT_PUBLIC_USE_STORAGE === "true";

const ADMIN = process.env.NEXT_PUBLIC_ADMIN_EMAIL;
const field = "h-10 rounded-lg border bg-card px-3 text-sm";

type Inquiry = {
  id: string;
  name: string;
  email: string;
  budget: string;
  details: string;
  createdAt?: { toDate(): Date };
};

/** Uploads a file to Storage and reports progress; returns its public URL and path. */
function upload(file: File, folder: string, onProgress: (p: number) => void) {
  const path = `work/${folder}/${Date.now()}-${file.name.replace(/[^\w.-]/g, "_")}`;
  const task = uploadBytesResumable(ref(storage(), path), file, {
    contentType: file.type,
  });
  return new Promise<{ url: string; path: string }>((resolve, reject) => {
    task.on(
      "state_changed",
      (s) => onProgress(Math.round((s.bytesTransferred / s.totalBytes) * 100)),
      reject,
      async () =>
        resolve({ url: await getDownloadURL(task.snapshot.ref), path }),
    );
  });
}

function useCollection<T>(name: string, enabled: boolean) {
  const [items, setItems] = useState<T[]>([]);
  useEffect(() => {
    if (!enabled) return;
    return onSnapshot(
      query(collection(db(), name), orderBy("createdAt", "desc")),
      (s) => setItems(s.docs.map((d) => ({ id: d.id, ...d.data() }) as T)),
    );
  }, [name, enabled]);
  return items;
}

async function signIn() {
  try {
    await signInWithPopup(auth(), new GoogleAuthProvider());
  } catch (e) {
    const code = (e as { code?: string }).code;
    if (code === "auth/popup-blocked")
      alert(
        "Your browser blocked the sign-in window. Allow pop-ups for this site and try again.",
      );
    else if (code === "auth/unauthorized-domain")
      alert(
        "Add this domain in Firebase > Authentication > Settings > Authorized domains.",
      );
    else if (
      code !== "auth/popup-closed-by-user" &&
      code !== "auth/cancelled-popup-request"
    )
      console.error(e);
  }
}

export default function AdminPage() {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  useEffect(
    () => (firebaseReady ? onAuthStateChanged(auth(), setUser) : setUser(null)),
    [],
  );
  const isAdmin = !!user && user.email === ADMIN;
  const reels = useCollection<Reel>("reels", isAdmin);
  const cases = useCollection<CaseStudy>("caseStudies", isAdmin);
  const inquiries = useCollection<Inquiry>("inquiries", isAdmin);

  if (!firebaseReady)
    return (
      <Shell>
        <p>
          Add your Firebase keys to <code>.env.local</code>, then restart{" "}
          <code>npm run dev</code>.
        </p>
      </Shell>
    );
  if (user === undefined)
    return (
      <Shell>
        <p>Loading…</p>
      </Shell>
    );
  if (!isAdmin)
    return (
      <Shell>
        <p className="mb-4 text-muted-foreground">
          {user
            ? `${user.email} isn’t the admin account.`
            : "Sign in with your admin Google account."}
        </p>
        {user ? (
          <Button onClick={() => signOut(auth())}>Sign out</Button>
        ) : (
          <Button onClick={signIn}>Sign in with Google</Button>
        )}
      </Shell>
    );

  const remove = async (
    col: string,
    item: { id?: string; storagePath?: string; thumbPath?: string },
  ) => {
    if (!item.id || !window.confirm("Delete this item? This can’t be undone."))
      return;
    await Promise.all(
      [item.storagePath, item.thumbPath]
        .filter(Boolean)
        .map((p) => deleteObject(ref(storage(), p!)).catch(() => {})),
    );
    await deleteDoc(doc(db(), col, item.id));
  };

  return (
    <Shell>
      <div className="mb-10 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Signed in as {user.email}
        </p>
        <Button variant="outline" onClick={() => signOut(auth())}>
          Sign out
        </Button>
      </div>

      <h2 className="mb-4 text-2xl font-bold">Add a reel</h2>
      <ReelForm />
      <List
        items={reels}
        label={(r) =>
          `${r.title} · ${r.category} · ${r.source ?? "placeholder"}`
        }
        onDelete={(r) => remove("reels", r)}
      />

      <h2 className="mb-4 mt-14 text-2xl font-bold">Add a case study</h2>
      <CaseForm />
      <List
        items={cases}
        label={(c) => `${c.title} · ${c.meta}`}
        onDelete={(c) => remove("caseStudies", c)}
      />

      <h2 className="mb-4 mt-14 text-2xl font-bold">Inquiries</h2>
      {inquiries.length === 0 && (
        <p className="text-muted-foreground">
          No inquiries yet. They’ll appear here as soon as someone sends the
          form.
        </p>
      )}
      <div className="grid gap-3">
        {inquiries.map((q) => (
          <div key={q.id} className="rounded-xl border bg-card p-4">
            <div className="flex flex-wrap justify-between gap-2 font-semibold">
              <span>
                {q.name} ·{" "}
                <a className="text-accent" href={`mailto:${q.email}`}>
                  {q.email}
                </a>
              </span>
              <span className="text-sm text-muted-foreground">
                {q.budget} · {q.createdAt?.toDate().toLocaleString()}
              </span>
            </div>
            <p className="mt-2 whitespace-pre-wrap text-sm text-muted-foreground">
              {q.details}
            </p>
            <button
              className="mt-2 text-sm text-muted-foreground underline"
              onClick={() => remove("inquiries", q)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-[760px] px-6 py-16">
      <h1 className="mb-8 text-4xl font-extrabold tracking-tight">
        Portfolio admin
      </h1>
      {children}
    </main>
  );
}

function List<T extends { id?: string }>({
  items,
  label,
  onDelete,
}: {
  items: T[];
  label: (t: T) => string;
  onDelete: (t: T) => void;
}) {
  return (
    <ul className="mt-5 divide-y rounded-xl border">
      {items.length === 0 && (
        <li className="p-3 text-sm text-muted-foreground">
          Nothing here yet. The site shows placeholder work until you add some.
        </li>
      )}
      {items.map((it) => (
        <li
          key={it.id}
          className="flex items-center justify-between gap-3 p-3 text-sm"
        >
          <span>{label(it)}</span>
          <button
            className="text-muted-foreground underline"
            onClick={() => onDelete(it)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

function ReelForm() {
  const [mode, setMode] = useState<"link" | "upload">("link");
  const [status, setStatus] = useState("");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget,
      fd = new FormData(form);
    const title = String(fd.get("title")),
      category = String(fd.get("category")),
      color = String(fd.get("color"));
    try {
      const data: Record<string, unknown> = {
        title,
        category,
        color,
        createdAt: serverTimestamp(),
      };
      const orientation = String(fd.get("orientation"));
      if (orientation !== "auto") data.orientation = orientation;
      if (mode === "link") {
        const url = String(fd.get("url")),
          source = detectSource(url);
        if (!source)
          return setStatus(
            "Use a Google Drive, YouTube, Vimeo, Instagram or TikTok link.",
          );
        Object.assign(data, { url, source });
        if (source === "drive") data.thumbUrl = driveImage(url);
      } else {
        const video = fd.get("video") as File;
        if (!video?.size) return setStatus("Choose a video file to upload.");
        const v = await upload(video, "videos", (p) =>
          setStatus(`Uploading video… ${p}%`),
        );
        Object.assign(data, {
          url: v.url,
          storagePath: v.path,
          source: "upload",
        });
      }
      const thumbLink = String(fd.get("thumbLink") ?? "").trim();
      if (thumbLink) data.thumbUrl = driveImage(thumbLink) ?? thumbLink;
      const thumbFile = fd.get("thumb") as File;
      if (thumbFile?.size) {
        const t = await upload(thumbFile, "thumbs", (p) =>
          setStatus(`Uploading thumbnail… ${p}%`),
        );
        Object.assign(data, { thumbUrl: t.url, thumbPath: t.path });
      }
      await addDoc(collection(db(), "reels"), data);
      form.reset();
      setStatus("Reel added. It appears on the site within a minute.");
    } catch (err) {
      console.error(err);
      setStatus(
        "Reel wasn’t saved. Check that you’re signed in as the admin and the security rules are published.",
      );
    }
  }
  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <Input name="title" placeholder="Title" required />
      <div className="flex flex-wrap gap-3">
        <select name="category" className={field}>
          {categories
            .filter((c) => c !== "All")
            .map((c) => (
              <option key={c}>{c}</option>
            ))}
        </select>
        <select name="orientation" className={field} defaultValue="auto">
          <option value="auto">Format: auto-detect</option>
          <option value="portrait">Vertical (9:16)</option>
          <option value="landscape">Landscape (16:9)</option>
        </select>
        <label className="flex items-center gap-2 text-sm">
          Placeholder color{" "}
          <input type="color" name="color" defaultValue="#ff4d2e" />
        </label>
      </div>
      <div className="flex gap-2">
        {(USE_STORAGE
          ? (["link", "upload"] as const)
          : (["link"] as const)
        ).map((m) => (
          <Button
            key={m}
            type="button"
            variant={mode === m ? "default" : "outline"}
            onClick={() => setMode(m)}
          >
            {m === "link" ? "Paste a link" : "Upload a file"}
          </Button>
        ))}
      </div>
      {mode === "link" ? (
        <Input
          name="url"
          type="url"
          placeholder="Google Drive, YouTube, Vimeo, Instagram or TikTok link"
          required
        />
      ) : (
        <label className="text-sm">
          Video file (MP4, under 300 MB){" "}
          <input
            name="video"
            type="file"
            accept="video/mp4,video/webm,video/quicktime"
            className="mt-1 block"
          />
        </label>
      )}
      <Input
        name="thumbLink"
        type="url"
        placeholder="Thumbnail link (optional, 9:16). Drive videos get one automatically"
      />
      {USE_STORAGE && (
        <label className="text-sm">
          Or upload a thumbnail{" "}
          <input
            name="thumb"
            type="file"
            accept="image/*"
            className="mt-1 block"
          />
        </label>
      )}
      <Button type="submit" className="justify-self-start">
        Add reel
      </Button>
      {status && (
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {status}
        </p>
      )}
    </form>
  );
}

function CaseForm() {
  const [status, setStatus] = useState("");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget,
      fd = new FormData(form);
    try {
      const data: Record<string, unknown> = {
        title: String(fd.get("title")),
        meta: String(fd.get("meta")),
        color: String(fd.get("color")),
        tags: String(fd.get("tags"))
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        createdAt: serverTimestamp(),
        link: String(fd.get("link") ?? "").trim(),
      };
      const coverLink = String(fd.get("thumbLink") ?? "").trim();
      if (coverLink) data.thumbUrl = driveImage(coverLink) ?? coverLink;
      const img = fd.get("thumb") as File;
      if (img?.size) {
        const t = await upload(img, "cases", (p) =>
          setStatus(`Uploading image… ${p}%`),
        );
        Object.assign(data, { thumbUrl: t.url, thumbPath: t.path });
      }
      await addDoc(collection(db(), "caseStudies"), data);
      form.reset();
      setStatus("Case study added. It appears on the site within a minute.");
    } catch (err) {
      console.error(err);
      setStatus(
        "Case study wasn’t saved. Check that you’re signed in as the admin and the security rules are published.",
      );
    }
  }
  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <Input name="title" placeholder="Client or project name" required />
      <Input name="meta" placeholder="e.g. UGC ad campaign, 2026" required />
      <Input
        name="link"
        type="url"
        placeholder="Link when clicked (optional), e.g. https://instagram.com/... or a YouTube link"
      />
      <Input
        name="tags"
        placeholder="Tags, comma separated (UGC, Hooks, Captions)"
      />
      <label className="flex items-center gap-2 text-sm">
        Placeholder color{" "}
        <input type="color" name="color" defaultValue="#2f3e46" />
      </label>
      <Input
        name="thumbLink"
        type="url"
        placeholder="Cover image link (optional, 16:10), e.g. a Google Drive image"
      />
      {USE_STORAGE && (
        <label className="text-sm">
          Or upload a cover image{" "}
          <input
            name="thumb"
            type="file"
            accept="image/*"
            className="mt-1 block"
          />
        </label>
      )}
      <Button type="submit" className="justify-self-start">
        Add case study
      </Button>
      {status && (
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {status}
        </p>
      )}
    </form>
  );
}
