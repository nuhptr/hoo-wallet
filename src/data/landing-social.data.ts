/**
 * @file Static social proof and conversion datasets for Testimonials, Clients, and CTA.
 * Provides concrete domain records consumed by {@link StaticLandingRepository}.
 */
import type {
    ClientBrand,
    CtaContent,
    TestimonialItem,
    TestimonialsContent,
} from "@models/landing.model"

/** Header copy dataset for the Testimonials section. */
export const TESTIMONIALS_HEADER_DATA: TestimonialsContent = {
    id: "clients",
    headingLineOne: "What people are",
    headingLineTwo: "saying about us",
    description:
        "Everything you need to accept card payments and grow your business anywhere on the planet.",
}

/** Customer testimonial quotes and author avatars dataset. */
export const TESTIMONIALS_DATA: readonly TestimonialItem[] = [
    {
        id: "feedback-1",
        content:
            "Money is only a tool. It will take you wherever you wish, but it will not replace you as the driver.",
        name: "Herman Jensen",
        title: "Founder & Leader",
        avatar: { src: "/avatars/people01.png", alt: "Herman Jensen", width: 48, height: 48 },
    },
    {
        id: "feedback-2",
        content: "Money makes your life easier. If you're lucky to have it, you're lucky.",
        name: "Steve Mark",
        title: "Founder & Leader",
        avatar: { src: "/avatars/people02.png", alt: "Steve Mark", width: 48, height: 48 },
    },
    {
        id: "feedback-3",
        content:
            "It is usually people in the money business, finance, and international trade that are really rich.",
        name: "Kenn Gallagher",
        title: "Founder & Leader",
        avatar: { src: "/avatars/people03.png", alt: "Kenn Gallagher", width: 48, height: 48 },
    },
]

/** Trusted partner brand logos dataset. */
export const CLIENTS_DATA: readonly ClientBrand[] = [
    {
        id: "client-1",
        name: "Airbnb",
        logo: { src: "/partners/airbnb.png", alt: "Airbnb", width: 386, height: 120 },
    },
    {
        id: "client-2",
        name: "Binance",
        logo: { src: "/partners/binance.png", alt: "Binance", width: 385, height: 78 },
    },
    {
        id: "client-3",
        name: "Coinbase",
        logo: { src: "/partners/coinbase.png", alt: "Coinbase", width: 379, height: 83 },
    },
    {
        id: "client-4",
        name: "Dropbox",
        logo: { src: "/partners/dropbox.png", alt: "Dropbox", width: 386, height: 76 },
    },
]

/** Bottom Call-To-Action conversion banner dataset. */
export const CTA_CONTENT_DATA: CtaContent = {
    heading: "Let’s try our service now!",
    description:
        "Everything you need to accept card payments and grow your business anywhere on the planet.",
    ctaLabel: "Get Started",
    ctaHref: "#home",
}
