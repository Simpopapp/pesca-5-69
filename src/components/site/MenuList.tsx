import { MENU_NOTE, type MenuSection } from "@/content/menu";
import { Reveal } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

/** Lista de cardápio em formato editorial, com pontilhado entre item e nota. */
export function MenuList({
  sections,
  className,
}: {
  sections: MenuSection[];
  className?: string | undefined;
}) {
  return (
    <div className={cn("space-y-14", className)}>
      {sections.map((section, sectionIndex) => (
        <Reveal key={section.title} delay={sectionIndex * 80}>
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line pb-3">
              <h3 className="font-display text-2xl font-medium text-foreground">
                {section.title}
              </h3>
              <p className="font-sans text-sm text-muted-foreground">{section.blurb}</p>
            </div>

            <ul className="mt-6 space-y-4">
              {section.items.map((item) => (
                <li key={item.name}>
                  <div className="menu-row">
                    <span className="font-sans text-base font-medium text-foreground">
                      {item.name}
                    </span>
                    <span aria-hidden className="menu-row__leader" />
                    <span className="font-sans text-sm text-muted-foreground">
                      {item.note}
                    </span>
                    {item.price ? (
                      <span className="font-sans text-sm font-medium text-clay">
                        {item.price}
                      </span>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}

      <p className="border-l-2 border-clay pl-4 font-sans text-sm text-muted-foreground">
        {MENU_NOTE}
      </p>
    </div>
  );
}
