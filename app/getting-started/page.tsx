import { CopyBlock } from "@/components/CopyBlock";
import { Breadcrumbs, Sources } from "@/components/PageHero";
import { RouteMap } from "@/components/visual/RouteMap";
import { StepFilm } from "@/components/visual/StepFilm";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Getting started",
  description:
    "Download PocketHunter, collect in boot mode or live mode, use a pen drive or boot stick, analyse a case, and build the Go tools from source.",
  path: "/getting-started/",
});

export default function StartPage() {
  return (
    <div className="wrap">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Getting started" }]} />
      <header className="page-hero">
        <h1>Six ways in.</h1>
        <p className="lede">Step through the pictures. The commands from the officer sheets are underneath.</p>
      </header>
      <StepFilm />
      <div className="mt-12">
        <RouteMap />
      </div>
      <details className="seo-foot border-t border-white/10 pt-4 text-sm text-zinc-400">
        <summary className="cursor-pointer text-zinc-500">Commands</summary>
        <div className="mt-4">
          <CopyBlock code="sha256sum -c SHA256SUMS.txt --ignore-missing" label="Check a download" />
          <CopyBlock code="sudo sh /media/<user>/PH-SYSTEM/collect-linux.sh" label="Linux live collection" />
          <CopyBlock
            code={`gunzip -c PocketHunter-BootStick-<version>.img.gz | sudo dd of=/dev/sdX bs=4M conv=fsync`}
            label="Write a boot stick"
          />
          <CopyBlock code={`Collect.exe\nsh collect-linux.sh`} label="Pen drive" />
          <CopyBlock code={`Collect-Android.cmd\nsh collect-android.sh`} label="Android" />
          <CopyBlock code="sudo apt install tesseract-ocr" label="OCR on Ubuntu" />
          <CopyBlock
            code={`git clone https://github.com/kritarth1107/pockethunter\ncd pockethunter\nVERSION=dev ./scripts/build.sh\ngo test ./...`}
            label="Build the Go tools"
          />
        </div>
      </details>
      <Sources
        files={[
          { path: "README.md", note: "Downloads, quick start, source build" },
          { path: "packaging/Device-README.txt", note: "Officer sheet for the device" },
          { path: "packaging/PenDrive-README.txt", note: "Pen drive and Android" },
          { path: "packaging/Analyzer-README.txt", note: "Analyzer flags and OCR" },
        ]}
      />
    </div>
  );
}
