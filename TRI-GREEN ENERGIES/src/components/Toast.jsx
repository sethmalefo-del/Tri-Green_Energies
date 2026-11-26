// Toast notification — controlled by App via { toast } prop.
// toast = { title, text, isError } | null
const ICONS = {
  ok: <path d="M20 6L9 17l-5-5" />,
  err: <path d="M12 9v4M12 17h.01" />,
};

export default function Toast({ toast }) {
  return (
    <div
      className={`toast${toast ? ' show' : ''}${toast?.isError ? ' error' : ''}`}
      role="status"
      aria-live="polite"
    >
      <div className="toast-ico">
        {toast && (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            {toast.isError ? ICONS.err : ICONS.ok}
            {toast.isError && <circle cx="12" cy="12" r="10" />}
          </svg>
        )}
      </div>
      <div>
        <div className="toast-ttl">{toast?.title ?? 'Request sent'}</div>
        <div className="toast-txt">{toast?.text ?? "We'll be in touch within 24 hours."}</div>
      </div>
    </div>
  );
}
