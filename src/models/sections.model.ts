/**
 * @file Section domain model interfaces for Hero, Business, Billing, and Card Deal views.
 * Keeps each section contract narrow and cohesive in accordance with ISP.
 */
import type { ImageAsset } from "@models/common.model"

/** Content contract for the above-the-fold Hero section. */
export interface HeroContent {
    readonly id: string
    readonly discountHighlight: string
    readonly discountMid: string
    readonly discountDuration: string
    readonly discountSuffix: string
    readonly discountIcon: ImageAsset
    readonly headingLineOne: string
    readonly headingAccent: string
    readonly headingLineTwo: string
    readonly description: string
    readonly heroImage: ImageAsset
}

/** Feature highlight card data rendered in the Business section. */
export interface FeatureItem {
    readonly id: string
    readonly icon: string
    readonly iconAlt: string
    readonly title: string
    readonly content: string
}

/** Copy and CTA contract for the Business value-proposition section. */
export interface BusinessContent {
    readonly id: string
    readonly headingLineOne: string
    readonly headingLineTwo: string
    readonly description: string
    readonly ctaLabel: string
    readonly ctaHref: string
}

/** Mobile app store badge link (App Store / Google Play) rendered in the Billing section. */
export interface StoreBadge {
    readonly id: string
    readonly image: ImageAsset
    readonly href: string
    readonly label: string
}

/** Content contract for the Billing & Invoicing section. */
export interface BillingContent {
    readonly id: string
    readonly headingLineOne: string
    readonly headingLineTwo: string
    readonly description: string
    readonly image: ImageAsset
    readonly storeBadges: readonly StoreBadge[]
}

/** Content contract for the Card Deal comparison section. */
export interface CardDealContent {
    readonly headingLineOne: string
    readonly headingLineTwo: string
    readonly description: string
    readonly ctaLabel: string
    readonly ctaHref: string
    readonly image: ImageAsset
}
