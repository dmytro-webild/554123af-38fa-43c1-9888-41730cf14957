"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import { LayoutGrid, Mail, Rocket, Target } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="medium"
        sizing="medium"
        background="noise"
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
              { name: "Services", id: "services" },
              { name: "Contact", id: "contact" },
            ]}
            brandName="ERA Global LLC"
          />
        </div>

        <div id="hero" data-section="hero">
          <HeroSplitTestimonial
            title="Scale Your Small Business with Professional Web Design"
            description="We create high-converting websites that help small businesses in the USA get more customers and grow faster."
            background={{ variant: "plain" }}
            imageSrc="https://img.b2bpic.net/free-photo/web-design-concept-with-drawings_23-2149071561.jpg"
            buttons={[{ text: "Get Started", href: "#contact" }]}
            mediaAnimation="slide-up"
            testimonials={[
              { 
                name: "Sarah Johnson", 
                handle: "@sarahtech", 
                testimonial: "ERA Global transformed our online presence. Our conversion rates doubled in just three months!", 
                rating: 5 
              },
              { 
                name: "Mark Davis", 
                handle: "@markcreative", 
                testimonial: "Professional, efficient, and highly creative. They understand exactly what small businesses need.", 
                rating: 5 
              }
            ]}
          />
        </div>

        <div id="services" data-section="services">
          <FeatureBorderGlow
            animationType="slide-up"
            textboxLayout="split"
            useInvertedBackground={true}
            title="Our Web Design Services"
            description="Comprehensive digital solutions tailored to help small businesses thrive online."
            features={[
              { icon: LayoutGrid, title: "Professional Website Design", description: "Modern, responsive, and aesthetically pleasing sites." },
              { icon: Rocket, title: "High-Converting Landing Pages", description: "Focused pages designed to turn visitors into leads." },
              { icon: Mail, title: "Custom Contact Forms", description: "Secure forms that capture client inquiries efficiently." },
              { icon: Target, title: "Lead Generation", description: "Data-driven strategies to reach your target audience." }
            ]}
          />
        </div>

        <div id="contact" data-section="contact">
          <ContactCTA
            tag="Contact Us"
            title="Let's Build Your Website"
            description="Ready to get more customers? Email us at keklikayvazeren@gmail.com to discuss your project."
            buttons={[{ text: "Email Us", href: "mailto:keklikayvazeren@gmail.com" }]}
            background={{ variant: "plain" }}
            useInvertedBackground={false}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterSimple
            columns={[
              { title: "Services", items: [{ label: "Web Design", href: "#services" }, { label: "Lead Generation", href: "#services" }] },
              { title: "Company", items: [{ label: "Contact", href: "#contact" }] }
            ]}
            bottomLeftText="© 2024 ERA Global LLC"
            bottomRightText="All rights reserved."
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}