"use client";

import { Scrolly, type StoryStep } from "@/components/Scrolly";

const ID = "3F9A0C11D2E4B758";

const STEPS: StoryStep[] = [
  {
    id: "soc",
    kicker: "Controller",
    title: "ESP32-P4 on a FireBeetle 2.",
    body: "Part DFR1172. PocketHunter does not design a PCB in this repository.",
    part: "esp",
    spread: 0.2,
    screen: { kind: "boot", id: ID, status: "Ready" },
  },
  {
    id: "flash",
    kicker: "Program storage",
    title: "16 MB W25Q128JV.",
    body: "SPI flash for the firmware. The evidence does not live here.",
    part: "flash",
    spread: 0.35,
    screen: { kind: "boot", id: ID, status: "Ready" },
  },
  {
    id: "oled",
    kicker: "Status",
    title: "128×64 SSD1306.",
    body: "I2C on GPIO7 and GPIO8. The device still runs if the panel is missing.",
    part: "oled",
    spread: 0.9,
    screen: { kind: "connected" },
  },
  {
    id: "card",
    kicker: "Evidence",
    title: "One microSD, one USB disk.",
    body: "PH-SYSTEM is locked. PH-EVIDENCE is where Cases/ is written. 128 GB is an example size.",
    part: "sd",
    spread: 0.75,
    led: true,
    screen: { kind: "progress", pct: 40, text: "Copying wallets" },
  },
  {
    id: "usb",
    kicker: "Host port",
    title: "High-Speed Type-C, schematic U8.",
    body: "CDC-ACM plus one mass-storage LUN. The other Type-C is only for logs and flashing.",
    part: "otg",
    spread: 0.55,
    led: true,
    screen: { kind: "done", text: "Remove device" },
  },
];

export function HardwareScroll() {
  return <Scrolly steps={STEPS} label="Hardware" />;
}
