import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export interface FaqItem {
  q: string;
  a: string;
}

export default function FaqList({
  items,
  openFirst = false,
}: {
  items: FaqItem[];
  openFirst?: boolean;
}) {
  if (!items.length) return null;

  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={openFirst ? "item-0" : undefined}
      className="border-t-4 border-[#161616] bg-white px-5"
    >
      {items.map((item, i) => (
        <AccordionItem key={item.q} value={`item-${i}`} className="border-stone-200">
          <AccordionTrigger className="py-5 text-[1.15rem] font-bold text-stone-900 hover:text-[#074b39] hover:no-underline">
            {item.q}
          </AccordionTrigger>
          <AccordionContent className="text-base leading-relaxed text-stone-600">
            <p>{item.a}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
