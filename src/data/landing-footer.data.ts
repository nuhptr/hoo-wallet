/**
 * @file Static footer datasets for brand tagline, navigation columns, and social links.
 * Provides concrete domain records consumed by {@link StaticLandingRepository}.
 */
import type { FooterContent, FooterLinkGroup, SocialLink } from "@models/landing.model"

/** Footer brand identity, tagline, and copyright notice dataset. */
export const FOOTER_CONTENT_DATA: FooterContent = {
    logo: { src: "/brand/logo.svg", alt: "HooBank", width: 266, height: 72 },
    tagline: "A new way to make the payments easy, reliable and secure.",
    copyright: "Copyright © 2021 HooBank. All Rights Reserved.",
}

/** Grouped navigation link columns rendered in the site footer. */
export const FOOTER_LINK_GROUPS_DATA: readonly FooterLinkGroup[] = [
    {
        title: "Useful Links",
        links: [
            { name: "Content", href: "https://www.hoobank.com/content/" },
            { name: "How it Works", href: "https://www.hoobank.com/how-it-works/" },
            { name: "Create", href: "https://www.hoobank.com/create/" },
            { name: "Explore", href: "https://www.hoobank.com/explore/" },
            { name: "Terms & Services", href: "https://www.hoobank.com/terms-and-services/" },
        ],
    },
    {
        title: "Community",
        links: [
            { name: "Help Center", href: "https://www.hoobank.com/help-center/" },
            { name: "Partners", href: "https://www.hoobank.com/partners/" },
            { name: "Suggestions", href: "https://www.hoobank.com/suggestions/" },
            { name: "Blog", href: "https://www.hoobank.com/blog/" },
            { name: "Newsletters", href: "https://www.hoobank.com/newsletters/" },
        ],
    },
    {
        title: "Partner",
        links: [
            { name: "Our Partner", href: "https://www.hoobank.com/our-partner/" },
            { name: "Become a Partner", href: "https://www.hoobank.com/become-a-partner/" },
        ],
    },
]

/** External social media icon links rendered in the footer bar. */
export const SOCIAL_LINKS_DATA: readonly SocialLink[] = [
    {
        id: "social-media-1",
        label: "Instagram",
        icon: "/socials/instagram.svg",
        href: "https://www.instagram.com/",
    },
    {
        id: "social-media-2",
        label: "Facebook",
        icon: "/socials/facebook.svg",
        href: "https://www.facebook.com/",
    },
    {
        id: "social-media-3",
        label: "Twitter",
        icon: "/socials/twitter.svg",
        href: "https://www.twitter.com/",
    },
    {
        id: "social-media-4",
        label: "LinkedIn",
        icon: "/socials/linkedin.svg",
        href: "https://www.linkedin.com/",
    },
]
