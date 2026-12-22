"use client";

import { useActionState } from "react";
import { send } from "../app/actions";

const input =
  "mt-1 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 dark:border-white/15 dark:bg-white/5";

export default function EnquiryForm({ resume = false }: { resume?: boolean }) {
  const [state, action, pending] = useActionState(send, null);
  if (state?.ok)
    return (
      <p role="status" className="glass rounded-2xl p-6">
        {state.message}
      </p>
    );

  return (
    <form
      action={action}
      className="glass grid gap-4 rounded-3xl p-7 sm:grid-cols-2"
    >
      <label>
        Name
        <input name="name" required className={input} />
      </label>
      <label>
        Email
        <input name="email" type="email" required className={input} />
      </label>
      <label>
        Mobile
        <input name="mobile" type="tel" className={input} />
      </label>
      {resume ? (
        <label>
          Position
          <input name="position" className={input} />
        </label>
      ) : (
        <label>
          City
          <input name="city" className={input} />
        </label>
      )}
      {resume && (
        <label className="sm:col-span-2">
          Résumé (PDF or Word, under 3 MB)
          <input
            name="resume"
            type="file"
            accept=".pdf,.doc,.docx"
            required
            className={input}
          />
        </label>
      )}
      <label className="sm:col-span-2">
        Message
        <textarea
          name="message"
          rows={5}
          required={!resume}
          className={input}
        />
      </label>
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
      />
      {state && (
        <p role="alert" className="text-red-600 sm:col-span-2">
          {state.message}
        </p>
      )}
      <button
        disabled={pending}
        className="btn justify-self-start disabled:opacity-60"
      >
        {pending ? "Sending…" : resume ? "Send résumé" : "Send enquiry"}
      </button>
    </form>
  );
}
