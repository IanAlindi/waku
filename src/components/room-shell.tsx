import type { ReactNode } from "react";
import { AddButton, DetailsButton } from "./actions";
import { SectionHead, Specs, roomNameClass } from "./ui";

type Props = {
  id: string;
  room: string;
  num: string;
  roomLabel: string;
  kindLabel: string;
  name: string;
  lede: string;
  specs: [string, string][];
  productId: string;
  flip?: boolean;
  stage: ReactNode;
  after?: ReactNode;
};

/** Shared layout for every product room: numbered head, name, lede, spec table, actions, and the stage. */
export function RoomShell({ id, room, num, roomLabel, kindLabel, name, lede, specs, productId, flip, stage, after }: Props) {
  return (
    <section id={id} data-room={room} data-product-host aria-labelledby={`${id}-title`} className="room relative py-sec">
      <div className="shell">
        <SectionHead
          left={
            <span className="eyebrow">
              {num} — {roomLabel}
            </span>
          }
          right={<span className="eyebrow">{kindLabel}</span>}
        />
        <div className="grid grid-cols-12 items-center gap-x-[clamp(16px,2vw,32px)] gap-y-12">
          <div
            className={`room-copy rise col-span-12 flex min-w-0 flex-col gap-6 ${
              flip ? "md:order-2 md:col-span-5 md:col-start-8" : "md:col-span-5"
            }`}
          >
            <h2 id={`${id}-title`} className={roomNameClass}>
              {name}
            </h2>
            <p className="lede">{lede}</p>
            <Specs rows={specs} />
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <AddButton id={productId} />
              <DetailsButton id={productId} />
            </div>
          </div>
          <div
            className={`room-stage rise col-span-12 min-w-0 ${
              flip ? "md:order-1 md:col-span-6 md:col-start-1" : "md:col-span-6 md:col-start-7"
            }`}
          >
            {stage}
          </div>
        </div>
        {after}
      </div>
    </section>
  );
}
