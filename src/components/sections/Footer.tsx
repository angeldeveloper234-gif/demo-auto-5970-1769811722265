import { motion } from "framer-motion";

export function Footer() {
    return (
        <footer className="bg-black text-white py-24 border-t border-white/10">
            <div className="container mx-auto px-4 md:px-6 flex flex-col items-center text-center">
                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-[12vw] font-serif font-bold leading-none tracking-tighter text-zinc-900 select-none"
                >
                    JM&G
                </motion.h1>
                
                <div className="mt-12 flex flex-col md:flex-row gap-8 text-sm text-zinc-500 uppercase tracking-widest">
                    <a href="#" className="hover:text-[#C6A87C] transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-[#C6A87C] transition-colors">Terms of Service</a>
                    <span>© {new Date().getFullYear()} JM&G Asociados</span>
                </div>
            </div>
        </footer>
    );
}