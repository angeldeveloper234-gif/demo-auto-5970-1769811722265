import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const areas = [
    { id: "01", title: "Criminal Defense", desc: "Protecting your rights in critical moments." },
    { id: "02", title: "Amparos & Appeals", desc: "Constitutional protection against authority abuse." },
    { id: "03", title: "Emergency Detentions", desc: "Immediate legal intervention 24/7." },
    { id: "04", title: "Corporate Compliance", desc: "Preventative legal frameworks for business." }
];

export function Features() {
    return (
        <section id="features" className="py-32 bg-[#030303] text-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-white/10 pb-8">
                    <h2 className="text-4xl md:text-6xl font-serif text-white">
                        PRACTICE <span className="text-[#C6A87C]">AREAS</span>
                    </h2>
                    <p className="text-zinc-500 uppercase tracking-widest text-sm mt-4 md:mt-0">
                        Comprehensive Legal Solutions
                    </p>
                </div>

                <div className="flex flex-col">
                    {areas.map((area, index) => (
                        <motion.div
                            key={area.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative border-b border-white/10 py-12 hover:bg-white/5 transition-colors duration-500 cursor-pointer"
                        >
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-4">
                                <div className="flex items-baseline gap-8">
                                    <span className="text-[#C6A87C] font-mono text-sm">{area.id}</span>
                                    <h3 className="text-2xl md:text-4xl font-serif text-zinc-300 group-hover:text-white transition-colors">
                                        {area.title}
                                    </h3>
                                </div>
                                
                                <div className="flex items-center gap-8">
                                    <p className="text-zinc-500 text-sm max-w-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block">
                                        {area.desc}
                                    </p>
                                    <ArrowUpRight className="w-6 h-6 text-[#C6A87C] opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}