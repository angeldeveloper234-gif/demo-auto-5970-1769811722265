import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export function Testimonials() {
    return (
        <section id="testimonials" className="py-32 bg-[#050505] text-white overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    {/* Image Side - Vogue Style */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative aspect-[3/4] md:aspect-[4/5]"
                    >
                        <img 
                            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop" 
                            alt="Client Success" 
                            className="w-full h-full object-cover grayscale contrast-125"
                        />
                        <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[#C6A87C] flex items-center justify-center">
                            <Quote className="w-8 h-8 text-black fill-current" />
                        </div>
                    </motion.div>

                    {/* Text Side */}
                    <div className="flex flex-col justify-center">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                        >
                            <h2 className="text-3xl md:text-5xl font-serif leading-tight mb-8">
                                "They didn't just represent me; they restored my <span className="text-[#C6A87C] italic">reputation</span> and my future."
                            </h2>
                            <div className="h-px w-20 bg-[#C6A87C] mb-6" />
                            <p className="text-lg font-medium tracking-widest uppercase text-zinc-400">
                                Confidential Client
                            </p>
                            <p className="text-sm text-zinc-600 mt-2">
                                Criminal Defense Case, 2024
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}