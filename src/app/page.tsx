import Image from "next/image";
import { SoundToggleButton } from "@/components/actions";
import { Categories } from "@/components/categories";
import { BagSheet, QuickView } from "@/components/dialogs";
import { Hero } from "@/components/hero";
import { Night } from "@/components/night";
import { RoomShell } from "@/components/room-shell";
import { AkaneTry } from "@/components/rooms/akane-try";
import { MomoStage } from "@/components/rooms/momo-stage";
import { SoraStage } from "@/components/rooms/sora-stage";
import { UmiStage } from "@/components/rooms/umi-stage";
import { YuzuRoom } from "@/components/rooms/yuzu-room";
import { Shop } from "@/components/shop";
import { StoreProvider } from "@/components/store";
import { TopBar } from "@/components/top-bar";
import { Aperture } from "@/components/ui";

export default function Home() {
  return (
    <StoreProvider>
      <a
        href="#main"
        className="fixed left-(--gl) top-[calc(10px+env(safe-area-inset-top,0px))] z-[100] -translate-y-[200%] rounded-full bg-ink px-4 py-2.5 text-bg focus:translate-y-0"
      >
        Skip to content
      </a>
      <TopBar />
      <main id="main" data-ambient-hide>
        <Hero />
        <Categories />

        <section id="tour" data-room="mist" aria-label="Sound for the tour" className="border-y border-line">
          <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-[26px]">
            <p className="max-w-[46em] text-[15px] text-ink-2">
              <b className="font-medium text-ink">The tour has sound.</b> Each room has something to listen to. Nothing plays until you
              turn it on.
            </p>
            <SoundToggleButton />
          </div>
        </section>

        <RoomShell
          id="sora"
          room="sky"
          num="01"
          roomLabel="Sky room"
          kindLabel="Wireless gaming headphones"
          name="Sora"
          lede="Sky-blue knit cushions, brushed aluminum sliders and a boom mic that comes off when the game is over."
          specs={[
            ["Connection", "Wireless, USB-C charging"],
            ["Microphone", "Detachable boom with windscreen"],
            ["Controls", "Mute switch and volume wheel"],
          ]}
          productId="sora"
          stage={<SoraStage />}
        />

        <RoomShell
          id="akane"
          room="coral"
          num="02"
          roomLabel="Coral room"
          kindLabel="75% wireless mechanical keyboard"
          name="Akane"
          lede="A pearl-white aluminum case, coral modifiers and a knurled knob for volume. Type below and listen to it."
          specs={[
            ["Layout", "75% with volume knob"],
            ["Keycaps", "Double-shot PBT, sculpted profile"],
            ["Case", "Bead-blasted aluminum"],
          ]}
          productId="akane"
          flip
          stage={
            <div className="relative isolate grid aspect-[4/3] place-items-center overflow-hidden rounded-panel bg-panel">
              <Aperture tone="coral" size="64%" />
              <Image
                data-product-img
                src="/assets/akane.webp"
                alt="Akane keyboard with a pearl-white aluminum case, off-white letter keys and coral modifier keys"
                width={2000}
                height={727}
                sizes="(min-width: 900px) 45vw, 90vw"
                className="product-shadow h-auto w-[88%]"
              />
            </div>
          }
          after={<AkaneTry />}
        />

        <RoomShell
          id="umi"
          room="lagoon"
          num="03"
          roomLabel="Lagoon room"
          kindLabel="Ultralight wireless gaming mouse"
          name="Umi"
          lede="Shaped like a stone from a river, with cyan grips that stay put when the game gets loud."
          specs={[
            ["Shape", "Symmetrical, for either grip"],
            ["Grips", "Textured cyan side panels"],
            ["Buttons", "Two side buttons"],
          ]}
          productId="umi"
          stage={<UmiStage />}
        />

        <RoomShell
          id="momo"
          room="bloom"
          num="04"
          roomLabel="Bloom room"
          kindLabel="Wireless game controller"
          name="Momo"
          lede="Rose-pink sticks and buttons on a soft white shell. Press the buttons to play a tune. Plug in a controller and this room will notice."
          specs={[
            ["Sticks", "Offset, textured rubber tops"],
            ["Buttons", "Translucent face buttons"],
            ["Charging", "USB-C"],
          ]}
          productId="momo"
          flip
          stage={<MomoStage />}
        />

        <YuzuRoom />
        <Shop />
        <Night />
      </main>
      <BagSheet />
      <QuickView />
    </StoreProvider>
  );
}
