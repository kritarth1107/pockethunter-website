"use client";

import { useState } from "react";

const SLICES = [
  {
    id: "boot",
    label: "Bootloader room",
    size: "64 KiB",
    flex: "0.08",
    text: "The partition table starts at 0x10000 so a secure-boot and flash-encryption bootloader can sit in front of it. The documented build’s bootloader is 0x5b80 bytes, which fits in that gap. sdkconfig.defaults sets CONFIG_PARTITION_TABLE_OFFSET=0x10000.",
  },
  {
    id: "nvs",
    label: "nvs",
    size: "24 KiB",
    flex: "0.05",
    text: "data/nvs, 0x6000 bytes. Holds the collection counter and, on a development board with no eFuse key, the software signing key.",
  },
  {
    id: "ota",
    label: "otadata",
    size: "8 KiB",
    flex: "0.04",
    text: "data/ota, 0x2000 bytes. Selects which of the two app slots runs.",
  },
  {
    id: "keys",
    label: "nvs_keys",
    size: "4 KiB",
    flex: "0.04",
    text: "data/nvs_keys, 0x1000 bytes, flagged encrypted. Holds the keys used to encrypt NVS when a release build turns NVS encryption on.",
  },
  {
    id: "app0",
    label: "ota_0",
    size: "3 MB",
    flex: "0.34",
    text: "App slot, 0x300000 bytes. The documented ESP-IDF v5.5.6 build produced pockethunter.bin of 474,176 bytes, which the firmware README describes as 85% of this 3 MB slot still free.",
  },
  {
    id: "app1",
    label: "ota_1",
    size: "3 MB",
    flex: "0.34",
    text: "Second app slot, same size. partitions.csv reserves it because the table cannot be changed once flash encryption is on. PROVISIONING.md says the two slots are for a future signed-update command. PH1 has no update command yet.",
  },
  {
    id: "rest",
    label: "Unnamed",
    size: "rest of 16 MB",
    flex: "0.22",
    text: "The W25Q128JV is 16 MB. partitions.csv names the rows above and does not assign the remainder. This bar gives the small rows enough width to click; the labels are the real sizes.",
  },
];

export function FlashMap() {
  const [id, setId] = useState("app0");
  const slice = SLICES.find((s) => s.id === id) ?? SLICES[0];
  return (
    <div>
      <div className="disk" role="group" aria-label="16 MB flash, schematic widths">
        {SLICES.map((s) => (
          <button
            key={s.id}
            type="button"
            style={{ flex: s.flex }}
            aria-pressed={s.id === id}
            onClick={() => setId(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>
      <article className="plate" style={{ marginTop: "0.8rem" }} aria-live="polite">
        <h3>
          {slice.label} · {slice.size}
        </h3>
        <p>{slice.text}</p>
      </article>
    </div>
  );
}
