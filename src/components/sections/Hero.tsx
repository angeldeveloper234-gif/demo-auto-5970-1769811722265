import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingModal } from "@/components/features/BookingModal";

export function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20 bg-[#030303] text-white">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop" 
                    alt="Legal Office" 
                    className="w-full h-full object-cover opacity-40 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#030303] via-[#030303]/80 to-transparent" />
                <div className="absolute inset-0 bg-noise opacity-20 mix-blend-overlay" />
            </div>

            <div className="container px-4 md:px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        {/* Monolith V2 Statement Headline */}
                        <h1 className="font-serif leading-[0.9]">
                            <span className="block text-white/40 italic text-4xl md:text-6xl mb-4 font-light">Uncompromising</span> 
                            <span className="block text-white text-6xl md:text-9xl font-bold tracking-tighter">CRIMINAL</span> 
                            <span className="block text-[#C6A87C] ml-0 md:ml-20 text-6xl md:text-9xl font-bold tracking-tighter">DEFENSE</span>
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="max-w-xl text-lg text-zinc-400 mt-8 mb-12 leading-relaxed border-l-2 border-[#C6A87C] pl-6"
                    >
                        JM&G Asociados. Strategic legal protection in Oaxaca. When your freedom is on the line, we are your shield.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <BookingModal 
                            trigger={
                                <Button size="lg" className="bg-[#C6A87C] text-black hover:bg-[#b59669] border-none rounded-none px-8">
                                    Immediate Assistance
                                    <ArrowRight className="ml-2 w-4 h-4" />
                                </Button>
                            }
                        />
                    </motion.div>
                </div>

                {/* Floating Card Element */}
                <div className="hidden lg:block lg:col-span-4 relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/5 backdrop-blur-md border border-white/10 p-8 max-w-xs"
                    >
                        <div className="text-[#C6A87C] text-4xl font-serif mb-2">24/7</div>
                        <div className="text-white uppercase tracking-widest text-sm mb-6">Response Team</div>
                        <div className="h-px w-full bg-white/10 mb-6" />
                        <p className="text-zinc-400 text-sm font-sans">
                            Est. 2024 | Oaxaca, MX
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}