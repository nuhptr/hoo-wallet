/**
 * @file Static hero, metadata, navigation, and platform statistics datasets.
 * Provides concrete domain records consumed by {@link StaticLandingRepository}.
 */
import type { HeroContent, NavLink, SiteMeta, StatItem } from "@models/landing.model"

/** Global document metadata and brand identity dataset. */
export const SITE_META_DATA: SiteMeta = {
    title: "Hoobank | Home",
    description: "Hoobank is a modern landing page to manage money effortlessly.",
    keywords: "astro, bank, fintech, payments, tailwindcss",
    author: "Adi Nugraha Putra",
    brandName: "HooBank",
    logo: { src: "/brand/logo.svg", alt: "HooBank", width: 124, height: 32 },
}

/** Primary header navigation links dataset. */
export const NAV_LINKS_DATA: readonly NavLink[] = [
    { id: "home", title: "Home", href: "#home", isCurrent: true },
    { id: "features", title: "Features", href: "#features" },
    { id: "product", title: "Product", href: "#product" },
    { id: "clients", title: "Clients", href: "#clients" },
]

/** Above-the-fold hero copy, discount badge, and LCP illustration dataset. */
export const HERO_CONTENT_DATA: HeroContent = {
    id: "home",
    discountHighlight: "20%",
    discountMid: "Discount For",
    discountDuration: "1 Month",
    discountSuffix: "Account",
    discountIcon: { src: "/icons/discount.svg", alt: "", width: 32, height: 32 },
    headingLineOne: "The Next",
    headingAccent: "Generation",
    headingLineTwo: "Payment Method.",
    description:
        "Our team of experts uses a methodology to identify the credit cards most likely to fit your needs. We examine annual percentage rates, annual fees.",
    heroImage: {
        src: "/illustrations/robot.png",
        alt: "Futuristic robotic hand holding floating payment cards",
        width: 1338,
        height: 1348,
    },
}

/** Key platform metrics displayed in the Stats strip. */
export const STATS_DATA: readonly StatItem[] = [
    { id: "stats-1", title: "User Active", value: "3800+" },
    { id: "stats-2", title: "Trusted by Company", value: "230+" },
    { id: "stats-3", title: "Transaction", value: "$230M+" },
]
