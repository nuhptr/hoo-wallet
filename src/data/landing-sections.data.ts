/**
 * @file Static product section datasets for Business, Features, Billing, and Card Deal.
 * Provides concrete domain records consumed by {@link StaticLandingRepository}.
 */
import type {
    BillingContent,
    BusinessContent,
    CardDealContent,
    FeatureItem,
} from "@models/landing.model"

/** Business value-proposition section copy and CTA dataset. */
export const BUSINESS_CONTENT_DATA: BusinessContent = {
    id: "features",
    headingLineOne: "You do the business,",
    headingLineTwo: "we'll handle the money.",
    description:
        "With the right credit card, you can improve your financial life by building credit, earning rewards and saving money. But with hundreds of credit cards on the market.",
    ctaLabel: "Get Started",
    ctaHref: "#product",
}

/** Feature highlight cards dataset for the Business section. */
export const FEATURES_DATA: readonly FeatureItem[] = [
    {
        id: "feature-1",
        icon: "/icons/star.svg",
        iconAlt: "Rewards star icon",
        title: "Rewards",
        content:
            "The best credit cards offer some tantalizing combinations of promotions and prizes",
    },
    {
        id: "feature-2",
        icon: "/icons/shield.svg",
        iconAlt: "Security shield icon",
        title: "100% Secured",
        content: "We take proactive steps make sure your information and transactions are secure.",
    },
    {
        id: "feature-3",
        icon: "/icons/send.svg",
        iconAlt: "Balance transfer icon",
        title: "Balance Transfer",
        content: "A balance transfer credit card can save you a lot of money in interest charges.",
    },
]

/** Billing and invoicing showcase copy, preview image, and mobile store badges dataset. */
export const BILLING_CONTENT_DATA: BillingContent = {
    id: "product",
    headingLineOne: "Easily control your",
    headingLineTwo: "billing & invoicing.",
    description:
        "We can easily control your billing and invoice without you thinking about it, so don't worry about forget it. We can help you.",
    image: {
        src: "/illustrations/bill.png",
        alt: "Billing and invoicing dashboard preview",
        width: 1120,
        height: 1038,
    },
    storeBadges: [
        {
            id: "apple-store",
            label: "Download on the App Store",
            href: "https://www.apple.com/app-store/",
            image: { src: "/badges/apple.svg", alt: "App Store", width: 128, height: 42 },
        },
        {
            id: "google-play",
            label: "Get it on Google Play",
            href: "https://play.google.com/",
            image: { src: "/badges/google.svg", alt: "Google Play", width: 128, height: 42 },
        },
    ],
}

/** Card deal comparison section copy, CTA, and illustration dataset. */
export const CARD_DEAL_CONTENT_DATA: CardDealContent = {
    headingLineOne: "Find a better card deal",
    headingLineTwo: "in few easy steps.",
    description:
        "HooBank makes it easy to find the best card deal for your payments, so you don't have to worry about hidden charges again.",
    ctaLabel: "Get Started",
    ctaHref: "#clients",
    image: {
        src: "/illustrations/card.png",
        alt: "Card deal analysis preview",
        width: 1026,
        height: 899,
    },
}
