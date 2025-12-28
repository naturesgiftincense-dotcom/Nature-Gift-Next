"use client";

import Image from "next/image";
import {
  Instagram,
  MessageCircle,
  MessageSquare,
  Phone,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Data                                                               */
/* ------------------------------------------------------------------ */

const photos = [
  {
    src: "/insta.jpeg",
    title: "Instagram",
    platform: "Instagram",
    icon: <Instagram className="h-5 w-5 text-pink-500" />,
  },
  {
    src: "/viber.jpeg",
    title: "Viber",
    platform: "Viber",
    icon: <MessageCircle className="h-5 w-5 text-purple-500" />,
  },
  {
    src: "/wechat.jpeg",
    title: "WeChat",
    platform: "WeChat",
    icon: <MessageSquare className="h-5 w-5 text-green-500" />,
  },
  {
    src: "/whatsapp.jpeg",
    title: "WhatsApp",
    platform: "WhatsApp",
    icon: <Phone className="h-5 w-5 text-emerald-500" />,
  },
];

/* ------------------------------------------------------------------ */
/* Page                                                               */
/* ------------------------------------------------------------------ */

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="mx-auto max-w-6xl px-6 py-24">

        {/* Header */}
        <header className="mb-28 text-center">
          <div className="mx-auto mb-10 h-1 w-24 rounded-full bg-gradient-to-r from-orange-500 to-yellow-500" />
          <h1 className="mb-6 text-5xl font-black tracking-tight sm:text-7xl">
            Nature&apos;s Gift Incense
          </h1>
          <p className="mx-auto max-w-xl text-lg leading-relaxed text-neutral-400">
            Premium quality incense. Connect with us instantly through our
            official channels below.
          </p>
        </header>

        {/* Image Grid */}
        <section className="mx-auto max-w-5xl">
          <div className="grid gap-14 sm:grid-cols-2">

            {photos.map((photo) => (
              <div
                key={photo.title}
                className="
                  rounded-3xl
                  border border-white/10
                  bg-gradient-to-br from-white/5 to-transparent
                  shadow-xl
                  transition-all duration-500
                  hover:-translate-y-2
                  hover:border-white/30
                  hover:shadow-[0_30px_80px_-20px_rgba(255,255,255,0.25)]
                "
              >
                {/* Title */}
                <div className="flex items-center gap-3 px-6 pt-6">
                  {photo.icon}
                  <h2 className="text-lg font-semibold tracking-wide">
                    {photo.platform}
                  </h2>
                </div>

                {/* Image */}
                <div className="px-6 pb-6 pt-4">
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    width={1600}
                    height={1000}
                    className="
                      w-full
                      h-[260px]
                      sm:h-[320px]
                      lg:h-auto
                      object-cover
                      lg:object-contain
                      rounded-2xl
                      transition-transform duration-700
                      hover:scale-[1.03]
                    "
                    priority
                  />
                </div>
              </div>
            ))}

          </div>
        </section>

        {/* Footer */}
        <footer className="mt-36 border-t border-white/10 pt-10 text-center text-sm text-neutral-500">
          © 2024 Nature&apos;s Gift Incense • All Rights Reserved
        </footer>
      </div>
    </main>
  );
}
