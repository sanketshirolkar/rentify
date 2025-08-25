"use client";

export default function LanguageSwitcher() {
  async function setLocale(locale) {
    const url = `/api/locale?locale=${encodeURIComponent(locale)}`;
    // post and then reload
    await fetch(url, { method: "POST" });
    window.location.reload();
  }

  return (
    <div className="flex items-center gap-2 text-xs">
      <button onClick={() => setLocale("en")} className="underline">EN</button>
      <button onClick={() => setLocale("es")} className="underline">ES</button>
      <button onClick={() => setLocale("fr")} className="underline">FR</button>
    </div>
  );
}