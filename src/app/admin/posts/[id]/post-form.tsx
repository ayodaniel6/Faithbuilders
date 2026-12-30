"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { PostBody } from "@/components/post-body";
import type { Picture, Post } from "@/lib/content";
import { browserClient } from "@/lib/supabase-browser";
import { deletePost, savePost } from "../../actions";

/** Shrinks a photo in the browser, then stores it in Supabase. */
async function uploadImage(file: File): Promise<Picture> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d")!;
  // JPEG has no transparency, so see-through areas become white.
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((done) =>
    canvas.toBlob(done, "image/jpeg", 0.82),
  );
  if (!blob) throw new Error("the picture could not be read");

  const bucket = browserClient().storage.from("images");
  const path = `posts/${crypto.randomUUID()}.jpg`;
  const { error } = await bucket.upload(path, blob, {
    contentType: "image/jpeg",
    cacheControl: "31536000",
  });
  if (error) throw error;
  return {
    src: bucket.getPublicUrl(path).data.publicUrl,
    width: canvas.width,
    height: canvas.height,
  };
}

export function PostForm({
  id,
  post,
  categories,
  series,
}: {
  id: string | null;
  post: Post | null;
  categories: { slug: string; name: string }[];
  series: { slug: string; title: string }[];
}) {
  const [body, setBody] = useState(post?.body ?? "");
  const [preview, setPreview] = useState(false);
  const [image, setImage] = useState<Picture | null>(post?.image ?? null);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const unsaved = useRef(false);

  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => {
      if (unsaved.current) event.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);

  /** Runs a save or delete. A full page load afterwards clears the form. */
  async function run(label: string, action: () => Promise<{ error?: string }>) {
    setBusy(label);
    setError("");
    try {
      const result = await action();
      if (!result.error) {
        unsaved.current = false;
        // A full load clears the previous session and form.
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination
        window.location.assign("/admin");
        return;
      }
      setError(result.error);
    } catch {
      setError("Something went wrong. Check your connection and try again.");
    }
    setBusy("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const button = (event.nativeEvent as SubmitEvent).submitter;
    const form = new FormData(event.currentTarget, button);
    run("Saving…", () => savePost(id, form));
  }

  async function chooseImage(file: File | undefined) {
    if (!file) return;
    setBusy("Uploading picture…");
    setError("");
    try {
      setImage(await uploadImage(file));
      unsaved.current = true;
    } catch (reason) {
      const why = reason instanceof Error ? reason.message : "unknown error";
      setError(`Could not upload that picture: ${why}`);
    }
    setBusy("");
  }

  const published = post?.status === "published";

  return (
    <form
      className="editor"
      onSubmit={submit}
      onChange={() => {
        unsaved.current = true;
      }}
    >
      <div className="editor-main">
        <label>
          Title
          <input name="title" defaultValue={post?.title} required />
        </label>
        <label>
          Short summary
          <textarea name="excerpt" rows={2} defaultValue={post?.excerpt} />
        </label>
        <div>
          <div className="heading-row">
            <label htmlFor="body">Text</label>
            <button
              type="button"
              className="link-button"
              onClick={() => setPreview(!preview)}
            >
              {preview ? "Back to writing" : "Preview"}
            </button>
          </div>
          <textarea
            id="body"
            name="body"
            rows={20}
            value={body}
            hidden={preview}
            onChange={(e) => setBody(e.target.value)}
          />
          {preview && (
            <div className="prose preview">
              <PostBody text={body} />
            </div>
          )}
          <p className="hint">
            {"**bold**, *italic*, ## heading, > quote, - list item"}
          </p>
        </div>
      </div>

      <div className="editor-side">
        <fieldset>
          <legend>Picture</legend>
          {image && (
            // The original file is fine here; only the admin sees it.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image.src} alt="Current picture" />
          )}
          <input
            type="file"
            accept="image/*"
            aria-label="Choose a picture"
            disabled={Boolean(busy)}
            onChange={(e) => chooseImage(e.target.files?.[0])}
          />
          {image && (
            <button
              type="button"
              className="link-button"
              onClick={() => {
                setImage(null);
                unsaved.current = true;
              }}
            >
              Remove picture
            </button>
          )}
          <input
            type="hidden"
            name="image"
            value={image ? JSON.stringify(image) : ""}
          />
        </fieldset>
        <label>
          YouTube link
          <input name="youtubeUrl" defaultValue={post?.youtubeUrl} />
        </label>
        <fieldset>
          <legend>Topics</legend>
          {categories.map((c) => (
            <label key={c.slug} className="check">
              <input
                type="checkbox"
                name="categories"
                value={c.slug}
                defaultChecked={post?.categories.includes(c.slug)}
              />
              {c.name}
            </label>
          ))}
        </fieldset>
        <label>
          Series
          <select name="series" defaultValue={post?.series ?? ""}>
            <option value="">None</option>
            {series.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
          </select>
        </label>
        <label>
          Part number in the series
          <input
            name="seriesOrder"
            type="number"
            min={1}
            defaultValue={post?.seriesOrder ?? ""}
          />
        </label>
        <label className="check">
          <input
            type="checkbox"
            name="featured"
            defaultChecked={post?.featured}
          />
          Feature on the home page
        </label>
        <details>
          <summary>Web address and search</summary>
          <label>
            Web address
            <input
              name="slug"
              defaultValue={post?.slug}
              placeholder="Made from the title"
            />
          </label>
          {published && (
            <p className="hint">
              Changing this breaks links people have already shared.
            </p>
          )}
          <label>
            Search title
            <input name="seoTitle" defaultValue={post?.seoTitle} />
          </label>
          <label>
            Search description
            <textarea
              name="seoDescription"
              rows={3}
              defaultValue={post?.seoDescription}
            />
          </label>
        </details>
      </div>

      <div className="editor-actions">
        <button
          className="button"
          name="status"
          value="published"
          disabled={Boolean(busy)}
        >
          {published ? "Save changes" : "Publish"}
        </button>
        <button
          className="button quiet"
          name="status"
          value="draft"
          disabled={Boolean(busy)}
        >
          {published ? "Unpublish to draft" : "Save draft"}
        </button>
        {id && (
          <button
            type="button"
            className="link-button danger"
            disabled={Boolean(busy)}
            onClick={() => {
              if (window.confirm("Delete this post? This cannot be undone.")) {
                run("Deleting…", () => deletePost(id));
              }
            }}
          >
            Delete post
          </button>
        )}
        <p role="status">{busy}</p>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
