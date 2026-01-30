import { motion } from "framer-motion";
import { MapPin, Mail, Phone } from "lucide-react";

export function Contact() {
    return (
        <section id="contact" className="py-0 bg-[#030303] text-white border-t border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-2 min-h-[600px]">
                {/* Map Side */}
                <div className="relative w-full h-[400px] md:h-full bg-zinc-900 overflow-hidden">
                    <div className="absolute inset-0 grayscale invert contrast-125 brightness-75">
                        {/* Placeholder for Map - In production use Google Maps Embed */}
                        <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3822.0956789!2d-96.7!3d16.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDMwJzAwLjAiTiA5NsKwNDInMDAuMCJX!5e0!3m2!1sen!2smx!4v1600000000000!5m2!1sen!2smx" 
                            width="100%" 
                            height="100%" 
                            style={{ border: 0 }} 
                            allowFullScreen 
                            loading="lazy"
                        />
                    </div>
                    <div className="absolute inset-0 bg-[#030303]/20 pointer-events-none" />
                </div>

                {/* Info Side */}
                <div className="flex flex-col justify-center p-12 md:p-24 bg-[#080808]">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl font-serif mb-12">Contact Us</h2>
                        
                        <div className="space-y-8">
                            <div className="flex items-start gap-6">
                                <MapPin className="w-6 h-6 text-[#C6A87C] mt-1" />
                                <div>
                                    <h4 className="text-lg font-medium mb-1">Office</h4>
                                    <p className="text-zinc-400">Ejutla de Crespo, Oaxaca<br/>Mexico</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <Mail className="w-6 h-6 text-[#C6A87C] mt-1" />
                                <div>
                                    <h4 className="text-lg font-medium mb-1">Email</h4>
                                    <a href="mailto:contact@jmg-asociados.com" className="text-zinc-400 hover:text-white transition-colors">
                                        contact@jmg-asociados.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <Phone className="w-6 h-6 text-[#C6A87C] mt-1" />
                                <div>
                                    <h4 className="text-lg font-medium mb-1">Emergency</h4>
                                    <p className="text-zinc-400">Available 24/7 for urgent detentions.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}