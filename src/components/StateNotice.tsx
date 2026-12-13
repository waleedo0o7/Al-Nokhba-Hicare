import Link from "next/link";

interface StateNoticeProps {
  title?: string;
  message: string;
  role?: "status" | "alert";
  actionHref?: string;
  actionLabel?: string;
}

export function StateNotice({
  title,
  message,
  role = "status",
  actionHref,
  actionLabel,
}: StateNoticeProps) {
  return (
    <section
      role={role}
      aria-live={role === "alert" ? "assertive" : "polite"}
    >
      {title ? <h2>{title}</h2> : null}
      <p>{message}</p>
      {actionHref && actionLabel ? (
        <p>
          <Link href={actionHref}>{actionLabel}</Link>
        </p>
      ) : null}
    </section>
  );
}
