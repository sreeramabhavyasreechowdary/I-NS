import { useState } from "react";

export default function Profile({ initialProfile, onSaveProfile, onLogout }) {
  const [name, setName] = useState(initialProfile?.name ?? "");
  const [age, setAge] = useState(initialProfile?.age ?? "");
  const [profession, setProfession] = useState(initialProfile?.profession ?? "");

  const handleSubmit = (event) => {
    event.preventDefault();
    onSaveProfile({
      name: name.trim(),
      age: age.toString().trim(),
      profession: profession.trim(),
    });
  };

  return (
    <div className="min-h-screen px-4 py-6 sm:px-6">
      <div className="mx-auto w-full max-w-xl rounded-2xl bg-white/90 p-6 shadow-xl">
        <h2 className="mb-2 text-2xl font-bold text-orange-900">Complete Profile</h2>
        <p className="mb-6 text-sm text-orange-700">
          Add your details to personalize legal guidance and FIR drafts.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-orange-900">
              Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Enter full name"
              className="w-full rounded-2xl border border-orange-200 p-3 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-orange-900">
              Age
            </label>
            <input
              type="number"
              min="1"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              required
              placeholder="Enter age"
              className="w-full rounded-2xl border border-orange-200 p-3 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-orange-900">
              Profession
            </label>
            <input
              value={profession}
              onChange={(e) => setProfession(e.target.value)}
              required
              placeholder="Enter profession"
              className="w-full rounded-2xl border border-orange-200 p-3 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
            />
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="submit"
              className="rounded-2xl bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600"
            >
              Save & Continue
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="rounded-2xl border border-orange-300 bg-white px-4 py-2 text-sm font-semibold text-orange-800 hover:bg-orange-50"
            >
              Logout
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
