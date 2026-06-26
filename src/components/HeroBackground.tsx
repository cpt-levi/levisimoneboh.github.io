import { motion } from "framer-motion";

const dataNodes = [
  { label: "demand_forecast.py", x: "12%", y: "22%", delay: 1.2 },
  { label: "logistics_kpi", x: "75%", y: "8%", delay: 1.6 },
  { label: "inventory_opt", x: "88%", y: "55%", delay: 2.0 },
  { label: "supplier_risk", x: "5%", y: "70%", delay: 1.4 },
  { label: "route_analysis", x: "60%", y: "85%", delay: 1.8 },
];

const HeroBackground = () => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Floating data nodes with dots */}
      {dataNodes.map((node) => (
        <motion.div
          key={node.label}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: node.delay, duration: 0.5 }}
          className="absolute hidden md:flex flex-col gap-1"
          style={{ left: node.x, top: node.y }}
        >
          <div className="h-[5px] w-[5px] rounded-full bg-primary shadow-[0_0_8px_hsl(180_55%_44%_/_0.6)]" />
          <span className="font-mono text-[9px] tracking-[0.1em] text-primary/50">
            {node.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
};

export default HeroBackground;
