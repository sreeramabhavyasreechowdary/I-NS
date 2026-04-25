import { useMemo, useState } from "react";
import { legalData } from "./legaldata";

const PILLARS = [
  { key: "constitution", label: "Constitution" },
  { key: "reproductive", label: "Reproductive Rights" },
  { key: "bns", label: "BNS Laws" },
  { key: "sexualOffences", label: "Sexual Offences" },
  { key: "marriage", label: "Marriage Laws" },
  { key: "cyber", label: "Cyber Crimes" },
];

export default function Dashboard({ onOpenProfile, onGenerateFir }) {
  const [selectedKey, setSelectedKey] = useState(null);
  const selectedData = useMemo(
    () => (selectedKey ? legalData[selectedKey] : null),
    [selectedKey],
  );

  return (
    <div className="min-h-screen px-4 py-6 sm:px-6">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-orange-900 sm:text-3xl">
              INS - Indian Nyaya Sakhi
            </h1>
            <p className="text-sm text-orange-700">
              Explore legal rights and immediate actions by pillar.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={onOpenProfile}
              className="rounded-2xl border border-orange-300 bg-white/90 px-4 py-2 text-sm font-semibold text-orange-800 hover:bg-orange-50"
            >
              Profile
            </button>
            <button
              onClick={onGenerateFir}
              className="rounded-2xl bg-orange-600 px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-orange-700"
            >
              Generate FIR Draft
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((pillar) => (
            <button
              key={pillar.key}
              onClick={() => setSelectedKey(pillar.key)}
              className="rounded-2xl bg-gradient-to-br from-yellow-300 via-orange-400 to-red-500 p-5 text-left text-white shadow-lg transition hover:-translate-y-0.5"
            >
              <h2 className="text-lg font-semibold">{pillar.label}</h2>
              <p className="mt-1 text-sm text-orange-50">
                Tap to view rights, history and steps.
              </p>
            </button>
          ))}
        </div>

        {selectedData ? (
          <div className="mt-6 rounded-2xl bg-white/95 p-5 shadow-xl">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="text-xl font-bold text-orange-900">
                {selectedData.title}
              </h3>
              <button
                onClick={() => setSelectedKey(null)}
                className="rounded-xl border border-orange-300 px-3 py-1 text-sm text-orange-700 hover:bg-orange-50"
              >
                Close
              </button>
            </div>
            <p className="text-sm font-semibold text-orange-900">Rights</p>
            <p className="text-orange-800">{selectedData.rights}</p>
            <hr className="my-4 border-orange-200" />
            <p className="text-sm font-semibold text-orange-900">History</p>
            <p className="text-orange-800">{selectedData.history}</p>
            <hr className="my-4 border-orange-200" />
            <p className="text-sm font-semibold text-orange-900">Steps</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-orange-800">
              {selectedData.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
            <hr className="my-4 border-orange-200" />
            <a
              href={selectedData.link}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-orange-700 underline"
            >
              Government/Official Portal
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}