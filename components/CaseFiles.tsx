const FILES = [
  ["Cases/", "One folder per collection"],
  ["system.json", "PC identity"],
  ["live/", "Only if the OS was running"],
  ["artifacts/", "Copied files"],
  ["manifest.csv", "SHA-256 of each file"],
  ["SEAL.sha256", "Manifest + case.json"],
  ["DEVICE-SEAL.json", "ECDSA P-256, when a device signed"],
  ["case.json", "Times, counts, device ID"],
];

export function CaseFiles() {
  return (
    <div className="bento cols-4" role="list" aria-label="Files in a collection folder">
      {FILES.map(([name, role]) => (
        <div key={name} role="listitem">
          <p className="font-mono text-sm text-white">{name}</p>
          <p className="mt-1 text-xs text-zinc-500">{role}</p>
        </div>
      ))}
    </div>
  );
}
