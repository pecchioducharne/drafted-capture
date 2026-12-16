import Brand from '../shared/Brand';
import { SIDEKICK_CONSENT_VERSION } from '../shared/dataConsent';

export default function DataConsent({ onSaved }: { onSaved: (version: string) => void }) {
  return (
    <main className="p-5">
      <Brand size="text-[32px]" />
      <h1 className="mt-5 text-xl">Continue to the synthetic project</h1>
      <p className="mt-3 text-sm text-text-muted">
        This test uses local recordings and simulated submissions.
      </p>
      <button
        type="button"
        className="btn-primary mt-5 w-full"
        onClick={() => onSaved(SIDEKICK_CONSENT_VERSION)}
      >
        Continue
      </button>
    </main>
  );
}
