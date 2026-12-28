import type { PublicationOptions, PublicationServices } from "@/services/api";

const SWITCHES = [
  { key: "doiEnabled", service: "doi", label: "Register DOI with Crossref", hint: "Makes the paper permanently citable" },
  { key: "internetArchiveEnabled", service: "internetArchive", label: "Upload to Internet Archive", hint: "Long-term preservation" },
  { key: "emailNotificationEnabled", service: "notifications", label: "Notify subscribers by email", hint: "Sends an announcement to all subscribers" },
] as const;

export const NO_PUBLICATION_OPTIONS: PublicationOptions = {
  doiEnabled: false,
  internetArchiveEnabled: false,
  emailNotificationEnabled: false,
};

interface Props {
  value: PublicationOptions;
  onChange: (value: PublicationOptions) => void;
  /** Null until the server has said which are set up. All stay off until then. */
  services: PublicationServices | null;
}

export function PublicationSwitches({ value, onChange, services }: Props) {
  return (
    <div className="space-y-1">
      {SWITCHES.map(({ key, service, label, hint }) => {
        const off = !services?.[service];
        return (
          <label key={key} className={`flex min-h-11 items-start gap-3 py-1 ${off ? "cursor-not-allowed" : "cursor-pointer"}`}>
            <input
              type="checkbox"
              checked={value[key]}
              disabled={off}
              onChange={(e) => onChange({ ...value, [key]: e.target.checked })}
              className="mt-1"
            />
            <span className="flex-1">
              <span className={`block text-sm font-medium ${off ? "text-ph" : ""}`}>{label}</span>
              <span className="block text-xs text-soft">{off && services ? "Not set up yet" : hint}</span>
            </span>
          </label>
        );
      })}
      <p className="text-xs text-soft">Metadata for Google Scholar, BASE and CORE is always generated.</p>
    </div>
  );
}
