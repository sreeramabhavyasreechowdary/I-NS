export const generateFIRText = ({
  keyIncidentDetails = "",
  userProfile = {},
  incidentData = {},
}) => {
  const {
    name = "N/A",
    age = "N/A",
    profession = "N/A",
  } = userProfile;
  const {
    incidentType = "Not specified",
    location = "Not specified",
    chatHistory = [],
  } = incidentData;

  const chatNotes =
    chatHistory.length > 0
      ? chatHistory.map((line, index) => `${index + 1}. ${line}`).join("\n")
      : "No chatbot interaction recorded.";

  return `PROFESSIONAL FIR DRAFT
==================================================
Date of Filing: ${new Date().toLocaleDateString("en-IN")}
Police Station: ______________________

Complainant Details
Name: ${name}
Age: ${age}
Profession: ${profession}

Incident Snapshot
Incident Category: ${incidentType}
Location: ${location}
Key Incident Details: ${keyIncidentDetails || "Not provided"}

Chronological Notes (from INS chatbot flow)
${chatNotes}

Requested Action
I respectfully request registration of this FIR, preservation of evidence,
and immediate lawful action under applicable provisions.

Declaration
I affirm that the above statement is true to the best of my knowledge.

Signature of Complainant: ______________________
`;
};

export const downloadFIRDraft = (firData) => {
  const content = generateFIRText(firData);
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "INS_FIR_Draft.txt";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);

  URL.revokeObjectURL(url);
};