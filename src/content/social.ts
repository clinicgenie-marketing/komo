/**
 * KOMO's social accounts (the owner's change list, 16 December 2026, item
 * 3): shown as icons in the footer and on the Contact page. Order as the
 * list gives it. An account with no `href` is not shown: WeChat has no
 * link or ID yet; add its link here to show it (its glyph is ready,
 * src/components/SocialMark.tsx).
 */
import { ORCHARD_WHATSAPP } from "@/content/contact";
import { localise } from "@/content/i18n";

export type SocialPlatform =
  | "instagram"
  | "facebook"
  | "tiktok"
  | "whatsapp"
  | "xiaohongshu"
  | "wechat";

export type SocialLink = {
  platform: SocialPlatform;
  /** The accessible name and tooltip. */
  label: string;
  href: string | null;
};

const ALL_SOCIAL: SocialLink[] = [
  {
    platform: "instagram",
    label: "KOMO on Instagram",
    href: "https://www.instagram.com/komowellnesssg/",
  },
  {
    platform: "facebook",
    label: "KOMO on Facebook",
    href: "https://www.facebook.com/komowellness.sg",
  },
  {
    platform: "tiktok",
    label: "KOMO on TikTok",
    href: "https://www.tiktok.com/@komowellness.sg",
  },
  {
    platform: "whatsapp",
    label: "Message KOMO on WhatsApp",
    href: ORCHARD_WHATSAPP ? `https://wa.me/${ORCHARD_WHATSAPP}` : null,
  },
  {
    platform: "xiaohongshu",
    label: "KOMO on RedNote (Xiaohongshu)",
    href: "https://www.xiaohongshu.com/user/profile/68a28b2d000000001901da92",
  },
  { platform: "wechat", label: "KOMO on WeChat", href: null },
];

export const socialLinks = ALL_SOCIAL.filter(
  (link): link is SocialLink & { href: string } => link.href !== null,
);

localise({ socialLinks });
