import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Crown, Globe, Dumbbell, Swords } from "lucide-react";

import art1 from "@/assets/art/drawing-1.png";
import art2 from "@/assets/art/drawing-2.png";
import art3 from "@/assets/art/drawing-3.png";
import art4 from "@/assets/art/drawing-4.png";
import art5 from "@/assets/art/drawing-5.png";
import art6 from "@/assets/art/drawing-6.png";
import art7 from "@/assets/art/drawing-7.png";
import art8 from "@/assets/art/drawing-8.png";
import art9 from "@/assets/art/drawing-9.png";
import art10 from "@/assets/art/drawing-10.png";
import art11 from "@/assets/art/drawing-11.png";
import art12 from "@/assets/art/drawing-12.png";

const artworks = [art1, art2, art3, art4, art5, art6, art7, art8, art9, art10, art11, art12];

const Interests = () => {
  return (
    <section className="relative z-10 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-primary">Beyond Work</p>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Interests</h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Drawing is my way of slowing down and observing details. I work primarily with graphite pencil, charcoal, and ballpoint pen.
          </p>
        </motion.div>

        {/* Art Gallery */}
        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 space-y-6 mb-20">
          {artworks.map((art, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="break-inside-avoid"
            >
              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-zoom-in overflow-hidden border border-border bg-card transition-all hover:scale-[1.02] hover:shadow-lg">
                    <img src={art} alt={`Artwork ${index + 1}`} className="w-full object-cover" loading="lazy" />
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl border-none bg-transparent p-0 shadow-none">
                  <div className="overflow-hidden">
                    <img src={art} alt={`Artwork ${index + 1}`} className="max-h-[85vh] w-full object-contain" />
                  </div>
                </DialogContent>
              </Dialog>
            </motion.div>
          ))}
        </div>

        {/* Chess & Strategy */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8 border border-border bg-card p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <Swords size={20} className="text-primary" />
            </div>
            <div>
              <h3 className="mb-2 text-lg font-bold text-foreground">Chess & Strategy</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                I play chess competitively with a <strong className="text-foreground">1600 rating on Chess.com</strong>. Chess sharpens my pattern recognition and strategic thinking — skills that translate directly to supply chain problem-solving. Every game is a lesson in planning ahead, managing trade-offs, and adapting to uncertainty.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Global Perspective */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8 border border-border bg-card p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <Globe size={20} className="text-primary" />
            </div>
            <div>
              <h3 className="mb-2 text-lg font-bold text-foreground">Global Perspective</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Having lived and worked across <strong className="text-foreground">Nigeria, South Africa, Canada, and Ireland</strong>, I bring a genuinely global outlook. From Monash University in Johannesburg to Fanshawe College in Ontario to UCD in Dublin, each environment shaped how I approach collaboration, communication, and problem-solving across cultures.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Football & Fitness */}
        <div className="grid gap-8 sm:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="border border-border bg-card p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Crown size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="mb-2 text-lg font-bold text-foreground">Football</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  An avid football fan and a proud <strong className="text-foreground">Arsenal supporter</strong>. The beautiful game is a constant reminder that strategy, teamwork, and resilience matter as much off the pitch as on it.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="border border-border bg-card p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Dumbbell size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="mb-2 text-lg font-bold text-foreground">Personal Fitness</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  I'm big on personal fitness. Consistent training builds discipline and mental clarity — both of which fuel my work and decision-making.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Interests;
