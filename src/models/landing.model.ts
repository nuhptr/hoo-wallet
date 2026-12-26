/**
 * @file Aggregated landing page model contracts and repository port (MVP Model layer).
 * Re-exports segregated domain interfaces (ISP) and defines {@link ILandingRepository}
 * so Presenters depend only on abstractions (DIP).
 */
import type { NavLink, SiteMeta, StatItem } from "@models/common.model"
import type {
    BillingContent,
    BusinessContent,
    CardDealContent,
    FeatureItem,
    HeroContent,
} from "@models/sections.model"
import type {
    ClientBrand,
    CtaContent,
    FooterContent,
    FooterLinkGroup,
    SocialLink,
    TestimonialItem,
    TestimonialsContent,
} from "@models/social.model"

export type { ImageAsset, NavLink, SiteMeta, StatItem } from "@models/common.model"
export type {
    BillingContent,
    BusinessContent,
    CardDealContent,
    FeatureItem,
    HeroContent,
    StoreBadge,
} from "@models/sections.model"
export type {
    ClientBrand,
    CtaContent,
    FooterContent,
    FooterLink,
    FooterLinkGroup,
    SocialLink,
    TestimonialItem,
    TestimonialsContent,
} from "@models/social.model"

/**
 * Immutable snapshot of all domain entities required to render the landing page.
 */
export interface LandingDataSnapshot {
    readonly meta: SiteMeta
    readonly navLinks: readonly NavLink[]
    readonly hero: HeroContent
    readonly stats: readonly StatItem[]
    readonly business: BusinessContent
    readonly features: readonly FeatureItem[]
    readonly billing: BillingContent
    readonly cardDeal: CardDealContent
    readonly testimonialsHeader: TestimonialsContent
    readonly testimonials: readonly TestimonialItem[]
    readonly clients: readonly ClientBrand[]
    readonly cta: CtaContent
    readonly footer: FooterContent
    readonly footerLinkGroups: readonly FooterLinkGroup[]
    readonly socialLinks: readonly SocialLink[]
}

/**
 * Repository port contract for retrieving landing page domain data (DIP / LSP).
 * Static, CMS, or API-backed implementations can be swapped into `LandingPresenter`
 * without altering Presenter or View layers.
 */
export interface ILandingRepository {
    /**
     * Retrieves the complete immutable landing page domain snapshot.
     *
     * @returns Read-only {@link LandingDataSnapshot} consumed by `LandingPresenter`.
     */
    getLandingData(): LandingDataSnapshot
}
