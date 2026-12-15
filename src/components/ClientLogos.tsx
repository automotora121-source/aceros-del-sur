import { site } from "@/config";

// Cada grupo repite los logos para ser más ancho que la pantalla;
// el track tiene 2 grupos idénticos y se mueve -50% => loop sin saltos.
const REPEAT = 4;

type Client = (typeof site.clients.items)[number];

function Group({ clients, hidden }: { clients: Client[]; hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {Array.from({ length: REPEAT }).flatMap((_, r) =>
        clients.map((c) => (
          <li
            key={`${r}-${c.name}`}
            className={`flex shrink-0 items-center px-10 md:px-20${r > 0 ? " clients-dup" : ""}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={c.logo!.src}
              alt={`Logo de ${c.name}`}
              width={c.logo!.width}
              height={c.logo!.height}
              loading="lazy"
              draggable={false}
              className="max-w-none opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
              style={{
                width: `calc(${c.logo!.width}px * var(--logo-scale))`,
                height: `calc(${c.logo!.height}px * var(--logo-scale))`,
              }}
            />
          </li>
        )),
      )}
    </ul>
  );
}

export function ClientLogos() {
  const { title, items, durationSeconds = 90 } = site.clients;
  const clients = items.filter((c) => c.visible && c.logo);
  if (!clients.length) return null;
  return (
    <section
      aria-labelledby="clientes-title"
      className="clients-strip bg-bg py-10 [--logo-scale:0.7] md:py-14 md:[--logo-scale:1]"
    >
      <h2
        id="clientes-title"
        className="container-site text-center text-xs font-semibold uppercase tracking-[0.18em] text-muted md:text-sm"
      >
        {title}
      </h2>
      <div className="mt-6 overflow-hidden md:mt-8">
        <div
          className="clients-track flex items-center"
          style={{ "--marquee-duration": `${durationSeconds}s` } as React.CSSProperties}
        >
          <Group clients={clients} />
          <Group clients={clients} hidden />
        </div>
      </div>
    </section>
  );
}
