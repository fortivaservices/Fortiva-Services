interface FormTrustNoteProps {
  trustNote?: string;
  privacyMicrocopy?: string;
  privacyPolicyUrl?: string;
  privacyPolicyLabel?: string;
}

export function FormTrustNote({
  trustNote,
  privacyMicrocopy,
  privacyPolicyUrl,
  privacyPolicyLabel,
}: FormTrustNoteProps) {
  if (!trustNote && !privacyMicrocopy) return null;

  return (
    <div className="space-y-1.5 border-t border-surface-border pt-4">
      {trustNote && <p className="form-trust-note">{trustNote}</p>}
      {privacyMicrocopy && (
        <p className="form-trust-note text-content-muted/90">
          {privacyMicrocopy}
          {privacyPolicyUrl && privacyPolicyLabel && (
            <>
              {" "}
              <a
                href={privacyPolicyUrl}
                className="font-medium text-brand-blue underline-offset-2 hover:underline"
              >
                {privacyPolicyLabel}
              </a>
            </>
          )}
        </p>
      )}
    </div>
  );
}
