import { useState } from "react";
import { Link } from "react-router-dom";
import type { ForfaitInfo, Prerequisite } from "@/data/services";
import { cn } from "@/utils/cn";

interface ForfaitsTerminalProps {
  /** Référence de la prestation, utilisée pour le badge et le bouton « Demander l'offre ». */
  reference: string;
  /** Titre de la prestation, affiché dans le bandeau d'en-tête de la fenêtre. */
  title: string;
  /** Liste des forfaits à afficher (un seul ou plusieurs niveaux). */
  forfaits: ForfaitInfo[];
  /** Prérequis à réunir avant l'intervention, affichés dans la même fenêtre. */
  prerequisites?: Prerequisite[];
  className?: string;
}

const COLOR_CLASS: Record<string, string> = {
  sable: "text-sable-ambre",
  ambre: "text-ambre",
  orange: "text-orange2",
};

const BAR_COLOR: Record<string, string> = {
  sable: "#c9ad85",
  ambre: "#ffab48",
  orange: "#ff7900",
};

/**
 * Fenêtre de terminal façon macOS regroupant les forfaits commerciaux et les
 * prérequis d'une prestation (piste B1) :
 * - barre de titre macOS inchangée (pastilles + bouton « Demander l'offre ») ;
 * - bandeau d'en-tête : badge de référence, mention « Forfaits & prérequis »,
 *   titre de la prestation ;
 * - corps scindé : les forfaits en lignes de console à gauche, les prérequis
 *   dans un accordéon à droite. Sous 560 px de large, les prérequis passent
 *   sous les forfaits.
 *
 * Un seul forfait peut être ouvert à la fois (accordéon) et tous sont repliés
 * à l'arrivée sur la page ; l'accordéon des prérequis est également replié.
 */
export default function ForfaitsTerminal({
  reference,
  title,
  forfaits,
  prerequisites,
  className,
}: ForfaitsTerminalProps) {
  // Index du forfait ouvert, ou null si tous sont repliés.
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const hasPrereqs = Boolean(prerequisites?.length);
  const eyebrow = hasPrereqs ? "Forfaits & prérequis" : "Forfaits";

  return (
    <div
      className={cn(
        "@container relative overflow-hidden rounded-[10px] border border-[#2b2931] bg-[#08070a] font-mono",
        className
      )}
      style={{
        boxShadow:
          "0 1px 0 rgba(255, 255, 255, 0.05) inset, 0 34px 70px -34px rgba(0, 0, 0, 0.95), 0 0 46px -26px rgba(255, 122, 0, 0.35)",
      }}
    >
      {/* Barre de titre macOS */}
      <div className="grid h-10 grid-cols-[1fr_auto_1fr] items-center border-b border-[#26242b] bg-linear-to-b from-[#1b1a20] to-[#131217] px-3.5">
        <div className="flex items-center justify-self-start gap-2">
          <div className="flex gap-2" aria-hidden="true">
            {[
              "radial-gradient(circle at 34% 30%, #ff8a80, #ff5f57 46%, #e0443e)",
              "radial-gradient(circle at 34% 30%, #ffe08a, #febc2e 46%, #dea123)",
              "radial-gradient(circle at 34% 30%, #a8f0a0, #28c840 46%, #1aab29)",
            ].map((background) => (
              <span
                key={background}
                className="h-[11px] w-[11px] rounded-full"
                style={{
                  background,
                  boxShadow:
                    "0 1px 1px rgba(0, 0, 0, 0.5) inset, 0 0 0 0.5px rgba(0, 0, 0, 0.28)",
                }}
              />
            ))}
          </div>
        </div>
        <span aria-hidden="true" />
        <Link
          to={`/contact?ref=${encodeURIComponent(reference)}`}
          className="justify-self-end inline-flex items-center whitespace-nowrap rounded-sm border border-orange/60 bg-orange/10 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.12em] text-orange2 uppercase transition-colors hover:bg-orange/20 hover:text-ambre"
        >
          Demander l'offre
        </Link>
      </div>

      {/* En-tête : badge de référence, mention, titre de la prestation */}
      <div
        className="relative z-10 flex items-center gap-3 border-b border-[#26242b] px-5 py-3"
        style={{
          background:
            "linear-gradient(90deg, rgba(255, 121, 0, 0.055), rgba(255, 121, 0, 0) 58%)",
        }}
      >
        <span className="inline-flex flex-none items-center rounded-[3px] border border-ambre/40 bg-ambre/10 px-2.5 py-[3px] font-mono text-[10px] leading-none font-semibold tracking-[0.12em] text-ambre uppercase">
          {reference}
        </span>
        <div className="flex min-w-0 flex-col gap-px">
          <span className="font-mono text-[9px] leading-[1.4] font-medium tracking-[0.22em] text-texte2 uppercase">
            {eyebrow}
          </span>
          <span className="font-display text-sm leading-[1.3] font-semibold tracking-[0.01em] text-blanc">
            {title}
          </span>
        </div>
      </div>

      {/* Corps scindé : forfaits à gauche, prérequis à droite */}
      <div
        className={cn(
          "relative z-10 grid min-w-0",
          hasPrereqs &&
            "grid-cols-[minmax(0,1.36fr)_minmax(0,1fr)] @max-[560px]:grid-cols-1"
        )}
      >
        {/* — Forfaits : lignes de console — */}
        <div className="min-w-0 py-1 pb-1.5">
          {forfaits.map((forfait, index) => {
            const isOpen = openIndex === index;
            const colorClass = COLOR_CLASS[forfait.color] ?? "text-blanc";
            const barColor = BAR_COLOR[forfait.color] ?? "#ff7900";
            const buttonId = `forfait-${reference}-${index}-bouton`;
            const panelId = `forfait-${reference}-${index}-panneau`;

            return (
              <div key={forfait.name} className="border-b border-[#26242b] last:border-b-0">
                <button
                  type="button"
                  id={buttonId}
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className={cn(
                    "flex w-full cursor-pointer items-center gap-2.5 py-[11px] pr-3.5 pl-[18px] text-left transition-colors hover:bg-orange/5",
                    isOpen && "bg-orange/5"
                  )}
                >
                  <span
                    className="w-[3px] self-stretch rounded-sm"
                    style={{ background: barColor }}
                    aria-hidden="true"
                  />
                  <span className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2.5 gap-y-0.5 text-[14px] leading-[1.55]">
                    <span
                      className={cn(
                        "inline-flex items-baseline whitespace-nowrap font-semibold",
                        colorClass
                      )}
                    >
                      {forfait.name}
                    </span>
                    <span className="ml-auto inline-flex items-baseline gap-2 whitespace-nowrap tabular-nums">
                      <span>
                        <span className="text-blanc">/</span>
                        <span className="ml-1 text-blanc">{forfait.price}</span>
                      </span>
                      <span className="text-[12px] text-texte2">
                        · {forfait.duration}
                      </span>
                    </span>
                  </span>
                  <span
                    className={cn(
                      "flex-none text-[13px] leading-none text-orange2 transition-transform duration-200 motion-reduce:transition-none",
                      isOpen && "rotate-90"
                    )}
                    aria-hidden="true"
                  >
                    ❯
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="py-0.5 pr-4 pb-[13px] pl-[31px] text-[12.5px] leading-[1.6] text-texte2 @max-[400px]:pr-3.5 @max-[400px]:pl-[27px]">
                      <p className="m-0 font-medium text-blanc">Inclus :</p>
                      <ul className="m-0 mt-1 grid list-none gap-0.5 p-0">
                        {forfait.included.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-ambre" aria-hidden="true">
                              *
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      {forfait.exclusions?.length ? (
                        <>
                          <p className="m-0 mt-2.5 font-medium text-blanc">
                            Non inclus :
                          </p>
                          <ul className="m-0 mt-1 grid list-none gap-0.5 p-0">
                            {forfait.exclusions.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span className="text-orange2" aria-hidden="true">
                                  ×
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* — Prérequis : accordéon dans la colonne de droite — */}
        {hasPrereqs ? (
          <aside
            className="min-w-0 border-l border-[#26242b] @max-[560px]:border-t @max-[560px]:border-l-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(255, 171, 72, 0.06), rgba(255, 121, 0, 0.015) 65%, rgba(255, 121, 0, 0))",
            }}
          >
            <details className="group">
              <summary className="flex cursor-pointer list-none items-start gap-2.5 px-4 pt-3.5 pb-3 transition-colors hover:bg-orange/[0.04] [&::-webkit-details-marker]:hidden">
                <span
                  className="mt-px grid size-6 flex-none place-items-center rounded-[5px] border border-ambre2/40 bg-ambre/10 text-ambre"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 16 16" fill="none" className="size-[13px]">
                    <path
                      d="M3 2.5h10v11H3z"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M5.5 5.8h5M5.5 8.2h5M5.5 10.6h3.2"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <span className="min-w-0 flex-1 font-mono text-[11.5px] leading-[1.5] font-medium tracking-[0.01em] text-blanc">
                  Prérequis à réunir avant{" "}
                  <span className="whitespace-nowrap">
                    l'intervention{" "}
                    <span className="inline-grid h-[17px] min-w-[18px] place-items-center rounded-full border border-ambre2/30 bg-ambre/10 px-1.5 align-[1px] font-mono text-[10px] leading-none font-semibold text-ambre">
                      {prerequisites!.length}
                    </span>
                  </span>
                </span>
                <span
                  className="mt-0.5 flex-none text-xs leading-[1.45] text-orange2 transition-transform duration-200 group-open:rotate-90 motion-reduce:transition-none"
                  aria-hidden="true"
                >
                  ▸
                </span>
              </summary>
              <div className="pb-[17px] pl-[18px] pr-4 @max-[400px]:pr-3.5 @max-[400px]:pl-[15px]">
                <ul className="m-0 grid list-none gap-3 p-0">
                  {prerequisites!.map((item) => (
                    <li
                      key={item.label}
                      className="grid grid-cols-[10px_minmax(0,1fr)] items-start gap-x-[7px]"
                    >
                      <span
                        className="text-[10px] leading-[1.75] text-ambre"
                        aria-hidden="true"
                      >
                        ▸
                      </span>
                      <span className="min-w-0">
                        <span className="mb-px block font-mono text-[11.5px] leading-[1.45] font-semibold text-blanc">
                          {item.label}
                        </span>
                        <span className="block font-mono text-[11.5px] leading-[1.6] text-[#94909a]">
                          {item.detail}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          </aside>
        ) : null}
      </div>

      {/* Balayage discret de l'écran */}
      <div
        className="pointer-events-none absolute inset-x-0 top-10 bottom-0 z-20 opacity-50"
        aria-hidden="true"
        style={{
          backgroundImage:
            "repeating-linear-gradient(180deg, rgba(255, 255, 255, 0.014) 0 1px, transparent 1px 3px)",
        }}
      />
    </div>
  );
}
