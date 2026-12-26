/**
 * @file Social proof, conversion, and footer domain model interfaces for hoo-wallet.
 * Isolates Testimonials, Clients, Call-To-Action, and Footer contracts (ISP).
 */
import type { ImageAsset } from "@models/common.model"

/** Customer quote and author metadata rendered in a TestimonialCard. */
export interface TestimonialItem {
    readonly id: string
    readonly content: string
    readonly name: string
    readonly title: string
    readonly avatar: ImageAsset
}

/** Header copy contract for the Testimonials section. */
export interface TestimonialsContent {
    readonly id: string
    readonly headingLineOne: string
    readonly headingLineTwo: string
    readonly description: string
}

/** Partner logo entry rendered in the Clients strip. */
export interface ClientBrand {
    readonly id: string
    readonly name: string
    readonly logo: ImageAsset
}

/** Content contract for the bottom Call-To-Action banner. */
export interface CtaContent {
    readonly heading: string
    readonly description: string
    readonly ctaLabel: string
    readonly ctaHref: string
}

/** Single hyperlink inside a footer navigation column. */
export interface FooterLink {
    readonly name: string
    readonly href: string
}

/** Titled group of links rendered as a column in the site footer. */
export interface FooterLinkGroup {
    readonly title: string
    readonly links: readonly FooterLink[]
}

/** External social media icon link rendered in the footer bar. */
export interface SocialLink {
    readonly id: string
    readonly label: string
    readonly icon: string
    readonly href: string
}

/** Brand identity and copyright metadata for the site footer. */
export interface FooterContent {
    readonly logo: ImageAsset
    readonly tagline: string
    readonly copyright: string
}
