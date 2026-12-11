"use client";

import { ChevronDownIcon, Clock3, Send, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardPanel } from "@/components/ui/card";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@/components/ui/collapsible";

const INFO = [
  {
    id: "horarios",
    icon: Clock3,
    label: "Funcionamento",
    badge: "Seg a Sáb",
    defaultOpen: true,
    content: (
      <>
        <p className="font-semibold text-foreground text-sm mb-1">Segunda à Sexta</p>
        <p className="text-muted-foreground text-xs mb-3">06:00 às 22:00</p>
        <p className="font-semibold text-foreground text-sm mb-1">Sábado</p>
        <p className="text-muted-foreground text-xs">08:00 às 12:00</p>
      </>
    ),
  },
  {
    id: "contato",
    icon: Send,
    label: "Contato",
    badge: "Instagram",
    defaultOpen: false,
    content: (
      <a
        href="https://www.instagram.com/_academiajd/"
        target="_blank"
        rel="noreferrer"
        className="text-yellow-700 hover:text-yellow-800 text-sm font-medium hover:underline"
      >
        @_academiajd
      </a>
    ),
  },
  {
    id: "local",
    icon: MapPin,
    label: "Localização",
    badge: "Rio Piracicaba",
    defaultOpen: false,
    content: (
      <a
        href="https://maps.google.com/?q=Academia+JD+Rio+Piracicaba"
        target="_blank"
        rel="noreferrer"
        className="text-yellow-700 hover:text-yellow-800 text-sm font-medium hover:underline"
      >
        Ver no Google Maps
      </a>
    ),
  },
];

// export default function InfoList() {
//   return (
//     <div className="w-full space-y-3">
//       {INFO.map((item) => {
//         const Icon = item.icon;
//         return (
//           <Card className="overflow-hidden p-0" key={item.id}>
//             <Collapsible defaultOpen={item.defaultOpen}>
//               <CollapsibleTrigger className="group w-full">
//                 <CardPanel className="py-4">
//                   <div className="flex items-center justify-between gap-2">
//                     <div className="flex items-center gap-3">
//                       <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
//                         <Icon className="size-4 text-primary" />
//                       </div>
//                       <span className="font-bold text-base text-black dark:text-white">
//                         {item.label}
//                       </span>
//                       <Badge variant="secondary">{item.badge}</Badge>
//                     </div>
//                     <ChevronDownIcon className="size-4 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180" />
//                   </div>
//                 </CardPanel>
//               </CollapsibleTrigger>
//               <CollapsiblePanel>
//                 <div className="border-t bg-muted/30 px-4 py-4 ml-[3.25rem]">
//                   {item.content}
//                 </div>
//               </CollapsiblePanel>
//             </Collapsible>
//           </Card>
//         );
//       })}
//     </div>
//   );
// }

export default function InfoList() {
  return (
    <div className="w-full space-y-3">
      {INFO.map((item) => {
        const Icon = item.icon;
        return (
          <Card className="overflow-hidden p-0" key={item.id}>
            <Collapsible defaultOpen={item.defaultOpen}>
              <CollapsibleTrigger className="group w-full text-left">
                <CardPanel className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between gap-3">

                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                        <Icon className="size-4 text-yellow-700 dark:text-primary" />
                      </div>

                      {/* título e badge: empilhados no celular, lado a lado no sm+ */}
                      <div className="flex min-w-0 flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-3">
                        <span className="text-base font-bold text-black dark:text-white">
                          {item.label}
                        </span>
                        <Badge variant="secondary" className="shrink-0 whitespace-nowrap">
                          {item.badge}
                        </Badge>
                      </div>
                    </div>

                    <ChevronDownIcon className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180" />
                  </div>
                </CardPanel>
              </CollapsibleTrigger>

              <CollapsiblePanel>
                <div className="ml-[3.25rem] border-t bg-muted/30 px-4 py-4">
                  {item.content}
                </div>
              </CollapsiblePanel>
            </Collapsible>
          </Card>
        );
      })}
    </div>
  );
}