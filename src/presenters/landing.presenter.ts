/**
 * @file Landing page Presenter mediating between {@link ILandingRepository} and passive Astro Views.
 * Applies MVP + SOLID (SRP, ISP, DIP, LSP) by exposing narrow, view-ready presentation slices.
 */
import { defaultLandingRepository } from "@data/landing.data"
import type { ILandingRepository, LandingDataSnapshot } from "@models/landing.model"

/**
 * Formats domain data from an injected {@link ILandingRepository} into narrow presentation slices.
 */
export class LandingPresenter {
    private readonly landingData: LandingDataSnapshot

    /**
     * @param repository - Abstract repository port supplying the landing domain snapshot (DIP).
     */
    constructor(private readonly repository: ILandingRepository) {
        this.landingData = this.repository.getLandingData()
    }

    /** Document `<head>` metadata and brand logo. */
    get meta() {
        return this.landingData.meta
    }

    /** Presentation slice for the primary `Navbar` section. */
    get navbar() {
        return { logo: this.landingData.meta.logo, links: this.landingData.navLinks }
    }

    /** Presentation slice for the above-the-fold `Hero` section. */
    get hero() {
        return this.landingData.hero
    }

    /** Platform metric items for the `Stats` strip. */
    get stats() {
        return this.landingData.stats
    }

    /** Presentation slice for the `Business` section and its feature cards. */
    get business() {
        return { content: this.landingData.business, features: this.landingData.features }
    }

    /** Presentation slice for the `Billing` section. */
    get billing() {
        return this.landingData.billing
    }

    /** Presentation slice for the `CardDeal` section. */
    get cardDeal() {
        return this.landingData.cardDeal
    }

    /** Presentation slice for the `Testimonials` header and feedback cards. */
    get testimonials() {
        return {
            content: this.landingData.testimonialsHeader,
            items: this.landingData.testimonials,
        }
    }

    /** Partner brand logos for the `Clients` strip. */
    get clients() {
        return this.landingData.clients
    }

    /** Presentation slice for the `CallToAction` banner. */
    get callToAction() {
        return this.landingData.cta
    }

    /** Presentation slice for the `Footer` landmark, navigation columns, and social links. */
    get footer() {
        return {
            content: this.landingData.footer,
            linkGroups: this.landingData.footerLinkGroups,
            socials: this.landingData.socialLinks,
        }
    }
}

/**
 * Factory instantiating {@link LandingPresenter} with the default static repository
 * or a custom {@link ILandingRepository} override.
 *
 * @param repository - Optional repository override (defaults to {@link defaultLandingRepository}).
 * @returns Configured {@link LandingPresenter} ready to bind to passive Astro Views.
 */
export function createLandingPresenter(
    repository: ILandingRepository = defaultLandingRepository,
): LandingPresenter {
    return new LandingPresenter(repository)
}
