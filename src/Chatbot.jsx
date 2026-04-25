import { useMemo, useState } from "react";
import { legalData } from "./legaldata";

const CATEGORY_OPTIONS = [
  { key: "constitution", label: "Constitution" },
  { key: "reproductive", label: "Reproductive Rights" },
  { key: "bns", label: "BNS Laws" },
  { key: "sexualOffences", label: "Sexual Offences" },
  { key: "marriage", label: "Marriage Laws" },
  { key: "cyber", label: "Cyber Crimes" },
];

export default function Chatbot({ onIncidentUpdate }) {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [location, setLocation] = useState("");

  const selectedData = useMemo(
    () => (selectedCategory ? legalData[selectedCategory] : null),
    [selectedCategory],
  );

  const logHistory = (entry) => {
    onIncidentUpdate((prev) => ({
      ...prev,
      chatHistory: [...prev.chatHistory, entry],
    }));
  };

  const handleCategoryPick = (categoryKey, label) => {
    setSelectedCategory(categoryKey);
    setStep(2);
    onIncidentUpdate((prev) => ({
      ...prev,
      incidentType: label,
    }));
    logHistory(`User selected incident category: ${label}`);
  };

  const handleLocationSubmit = (event) => {
    event.preventDefault();
    if (!location.trim()) return;
    onIncidentUpdate((prev) => ({
      ...prev,
      location: location.trim(),
    }));
    logHistory(`User entered location: ${location.trim()}`);
    logHistory(
      `Bot immediate steps for ${selectedData?.title ?? "incident"}: ${
        selectedData?.steps?.join(" ") ?? ""
      } Portal: ${selectedData?.link ?? ""}`,
    );
    setStep(3);
  };

  const resetFlow = () => {
    setStep(1);
    setSelectedCategory("");
    setLocation("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {isOpen ? (
        <div className="mb-3 w-80 rounded-2xl border border-orange-300 bg-white/95 p-4 shadow-2xl backdrop-blur">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="text-sm font-bold text-orange-900">Nyaya Sakhi Bot</h4>
            <button
              onClick={() => {
                resetFlow();
                setIsOpen(false);
              }}
              className="rounded-lg px-2 py-1 text-xs text-orange-700 hover:bg-orange-100"
            >
              Close
            </button>
          </div>

          {step === 1 ? (
            <>
              <p className="mb-4 rounded-2xl bg-orange-50 p-3 text-sm text-orange-800">
                Step 1: Choose incident category.
              </p>
              <div className="space-y-2">
                {CATEGORY_OPTIONS.map((option) => (
                  <button
                    key={option.key}
                    onClick={() => handleCategoryPick(option.key, option.label)}
                    className="w-full rounded-xl border border-orange-200 bg-white px-3 py-2 text-left text-sm text-orange-800 transition hover:bg-orange-50"
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </>
          ) : null}

          {step === 2 ? (
            <form onSubmit={handleLocationSubmit}>
              <p className="mb-3 rounded-2xl bg-orange-50 p-3 text-sm text-orange-800">
                Step 2: Please enter incident location.
              </p>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City / Area / Landmark"
                className="mb-3 w-full rounded-xl border border-orange-200 p-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600"
              >
                Continue
              </button>
            </form>
          ) : null}

          {step === 3 ? (
            <div>
              <p className="mb-3 rounded-2xl bg-orange-50 p-3 text-sm text-orange-800">
                Step 3: Immediate Steps for {selectedData?.title}
              </p>
              <ul className="mb-3 list-disc space-y-1 pl-5 text-sm text-orange-800">
                {selectedData?.steps.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a
                href={selectedData?.link}
                target="_blank"
                rel="noreferrer"
                className="mb-3 block text-sm font-semibold text-orange-700 underline"
              >
                Open Government Portal
              </a>
              <button
                onClick={resetFlow}
                className="w-full rounded-xl border border-orange-300 px-4 py-2 text-sm text-orange-700 hover:bg-orange-50"
              >
                Start New Query
              </button>
            </div>
          ) : null}
        </div>
      ) : null}

      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="rounded-full bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:opacity-90"
      >
        {isOpen ? "Hide Bot" : "Chat with Nyaya Sakhi"}
      </button>
    </div>
  );
}
