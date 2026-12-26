/**
 * @file Static landing repository implementation and composed dataset (Data layer).
 * Implements {@link ILandingRepository} so Presenters remain decoupled from static data (DIP).
 */
import {
    FOOTER_CONTENT_DATA,
    FOOTER_LINK_GROUPS_DATA,
    SOCIAL_LINKS_DATA,
} from "@data/landing-footer.data"
import {
    HERO_CONTENT_DATA,
    NAV_LINKS_DATA,
    SITE_META_DATA,
    STATS_DATA,
} from "@data/landing-hero.data"
import {
    BILLING_CONTENT_DATA,
    BUSINESS_CONTENT_DATA,
    CARD_DEAL_CONTENT_DATA,
    FEATURES_DATA,
} from "@data/landing-sections.data"
import {
    CLIENTS_DATA,
    CTA_CONTENT_DATA,
    TESTIMONIALS_DATA,
    TESTIMONIALS_HEADER_DATA,
} from "@data/landing-social.data"
import type { ILandingRepository, LandingDataSnapshot } from "@models/landing.model"

/** Composed immutable landing page dataset assembled from focused domain slices. */
export const LANDING_DATA: LandingDataSnapshot = {
    meta: SITE_META_DATA,
    navLinks: NAV_LINKS_DATA,
    hero: HERO_CONTENT_DATA,
    stats: STATS_DATA,
    business: BUSINESS_CONTENT_DATA,
    features: FEATURES_DATA,
    billing: BILLING_CONTENT_DATA,
    cardDeal: CARD_DEAL_CONTENT_DATA,
    testimonialsHeader: TESTIMONIALS_HEADER_DATA,
    testimonials: TESTIMONIALS_DATA,
    clients: CLIENTS_DATA,
    cta: CTA_CONTENT_DATA,
    footer: FOOTER_CONTENT_DATA,
    footerLinkGroups: FOOTER_LINK_GROUPS_DATA,
    socialLinks: SOCIAL_LINKS_DATA,
}

/**
 * Concrete static repository implementing {@link ILandingRepository}.
 * Supplies the immutable landing page snapshot for static Astro builds and tests (LSP / DIP).
 */
export class StaticLandingRepository implements ILandingRepository {
    /**
     * @param snapshot - Optional custom landing snapshot for testing or previews.
     */
    constructor(private readonly snapshot: LandingDataSnapshot = LANDING_DATA) {}

    /**
     * Returns the immutable landing page data snapshot.
     *
     * @returns Complete {@link LandingDataSnapshot} for Presenter formatting.
     */
    getLandingData(): LandingDataSnapshot {
        return this.snapshot
    }
}

/** Shared default static repository instance used by `createLandingPresenter()`. */
export const defaultLandingRepository: ILandingRepository = new StaticLandingRepository()
