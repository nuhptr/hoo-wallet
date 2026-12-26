/**
 * @file Core shared domain model interfaces for the hoo-wallet MVP Model layer.
 * Defines immutable image, site metadata, navigation, and statistic contracts.
 */

/** Represents a static image asset with explicit intrinsic dimensions to prevent CLS. */
export interface ImageAsset {
    readonly src: string
    readonly alt: string
    readonly width: number
    readonly height: number
}

/** Global document metadata and brand identity rendered in `<head>` and header landmarks. */
export interface SiteMeta {
    readonly title: string
    readonly description: string
    readonly keywords: string
    readonly author: string
    readonly brandName: string
    readonly logo: ImageAsset
}

/** Single primary navigation link displayed in the responsive navbar. */
export interface NavLink {
    readonly id: string
    readonly title: string
    readonly href: string
    readonly isCurrent?: boolean
}

/** Single key platform metric displayed in the Stats strip. */
export interface StatItem {
    readonly id: string
    readonly value: string
    readonly title: string
}
