"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import MediaAbout from '@/components/sections/about/MediaAbout';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { LayoutGrid, Mail, Rocket, Target, Star, CheckCircle } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="medium"
        sizing="medium"
        background="none"
        cardStyle="outline"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarLayoutFloatingOverlay
            navItems={[
              { name: "Home", id: "hero" },
              { name: "About", id: "about" },
              { name: "Services", id: "services" },
              { name: "Pricing", id: "pricing" },
              { name: "Contact", id: "contact" },
            ]}
            brandName="ERA Global LLC"
          />
        </div>

        <div id="hero" data-section="hero">
          <HeroSplitTestimonial
            title="Luxury Digital Solutions for Modern Enterprises"
            description="Elevate your brand with ERA Global LLC. We specialize in sophisticated design and high-growth digital strategies."
            background={{ variant: "plain" }}
            buttons={[{ text: "Get Started", href: "#contact" }]}
            mediaAnimation="slide-up"
            testimonials={[]}
          />
        </div>

        <div id="about" data-section="about">
          <MediaAbout
            title="Why ERA Global LLC?"
            description="We believe in a minimalist, luxury approach to digital transformation. Our team combines high-end aesthetic design with data-driven performance to ensure your brand stands out in a crowded market."
            useInvertedBackground={false}
          />
        </div>

        <div id="services" data-section="services">
          <FeatureBorderGlow
            animationType="slide-up"
            textboxLayout="split"
            useInvertedBackground={true}
            title="Our Premium Services"
            description="Expertly crafted digital solutions for global growth."
            features={[
              { icon: LayoutGrid, title: "Luxury Web Design", description: "High-end, bespoke website development." },
              { icon: Rocket, title: "Growth Marketing", description: "Scalable acquisition strategies." },
              { icon: Mail, title: "Enterprise Communication", description: "Secure, efficient digital workflows." },
              { icon: Target, title: "Brand Strategy", description: "Long-term brand positioning and authority." }
            ]}
          />
        </div>

        <div id="pricing" data-section="pricing">
          <PricingCardFive
            animationType="slide-up"
            textboxLayout="split"
            useInvertedBackground={false}
            title="Premium Pricing Packages"
            description="Choose the growth strategy that aligns with your ambitions."
            plans={[
              {
                id: "starter",                tag: "Starter",                price: "$700",                period: "one-time",                description: "Essential web presence for emerging brands.",                button: { text: "Select Plan", href: "#contact" },
                featuresTitle: "Includes:",                features: ["Responsive Web Design", "Basic SEO Optimization", "Contact Integration"]
              },
              {
                id: "business",                tag: "Business Growth",                price: "$1,500",                period: "one-time",                description: "Comprehensive growth tools for scaling.",                button: { text: "Select Plan", href: "#contact" },
                featuresTitle: "Includes:",                features: ["Everything in Starter", "Conversion Rate Optimization", "Performance Analytics", "Custom Integrations"]
              },
              {
                id: "enterprise",                tag: "Premium Enterprise",                price: "$5,000",                period: "monthly",                description: "Full-scale digital managed agency services.",                button: { text: "Select Plan", href: "#contact" },
                featuresTitle: "Includes:",                features: ["Everything in Business", "Priority 24/7 Support", "Advanced Lead Generation", "Dedicated Account Manager"]
              }
            ]}
          />
        </div>

        <div id="contact" data-section="contact">
          <ContactCTA
            tag="Contact"
            title="Connect with ERA Global"
            description="We are ready to build your vision. Contact us via email or reach out on WhatsApp for a consultation."
            buttons={[
              { text: "Email Us", href: "mailto:eragloballlc@gmail.com" },
              { text: "WhatsApp", href: "https://wa.me/905317488007" }
            ]}
            background={{ variant: "plain" }}
            useInvertedBackground={true}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterSimple
            columns={[
              { title: "Services", items: [{ label: "Design", href: "#services" }, { label: "Marketing", href: "#services" }] },
              { title: "Contact", items: [{ label: "Email", href: "mailto:eragloballlc@gmail.com" }, { label: "WhatsApp", href: "https://wa.me/905317488007" }] }
            ]}
            bottomLeftText="© 2024 ERA Global LLC"
            bottomRightText="Luxury Digital Agency"
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
