import {
    Navbar,
    Hero,
    Features,
    Testimonials,
    Pricing,
    Contact,
    Footer
} from "@/components/sections";
import {
    WhatsAppFloat,
    DisclaimerModal,
    BookingModal,
    StickyCallBar,
    AccessibilityMenu,
    CustomCursor
} from "@/components/features";

function App() {
    return (
        <main className="bg-background text-foreground relative bg-noise">
            <Navbar />
            <Hero />
            <Features />
            <Testimonials />
            <Pricing />
            <Contact />
            <Footer />

            {/* Active Arsenal Widgets */}
            <WhatsAppFloat />
            <StickyCallBar />
            <DisclaimerModal />
            <AccessibilityMenu />
            <CustomCursor />
            
            {/* Hidden/Inactive: ThemeToggle, ExitIntentPopup, SocialProofToast, ConsultationBanner */}
        </main>
    );
}

export default App;