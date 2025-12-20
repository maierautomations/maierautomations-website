"use client"

import { motion } from "framer-motion"
import { Mail, Brain, UserPlus, MessageSquare } from "lucide-react"
import { cn } from "@/lib/utils"
import { SectionHeading } from "@/components/shared/SectionHeading"

interface WorkflowDemoProps {
  className?: string
}

const nodes = [
  {
    icon: Mail,
    label: "Neue E-Mail",
    delay: 0,
  },
  {
    icon: Brain,
    label: "KI analysiert",
    delay: 1,
  },
  {
    icon: UserPlus,
    label: "Lead erstellt",
    delay: 2,
  },
  {
    icon: MessageSquare,
    label: "Team informiert",
    delay: 3,
  },
]

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
}

export function WorkflowDemo({ className }: WorkflowDemoProps) {
  return (
    <section className={cn("py-20 md:py-28", className)}>
      <div className="container mx-auto px-4">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading
            badge="Live Demo"
            headline="So sieht Automatisierung aus"
            subline="Ein Beispiel: Neue E-Mail → KI analysiert → Lead erstellt → Team benachrichtigt. Automatisch."
          />
        </motion.div>

        {/* Demo Card */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto max-w-4xl"
        >
          <div className="rounded-2xl border border-border bg-card/50 p-8 md:p-12">
            {/* Workflow Nodes */}
            <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between md:gap-4">
              {nodes.map((node, index) => (
                <div key={node.label} className="flex items-center gap-4 md:gap-0">
                  {/* Node */}
                  <motion.div
                    className="relative flex flex-col items-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: node.delay * 0.2 }}
                  >
                    {/* Pulse Ring Animation */}
                    <motion.div
                      className="absolute inset-0 rounded-full bg-primary/20"
                      animate={{
                        scale: [1, 1.4, 1],
                        opacity: [0.5, 0, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: node.delay * 0.5,
                        ease: "easeInOut",
                      }}
                      style={{
                        width: "80px",
                        height: "80px",
                        left: "50%",
                        top: "50%",
                        transform: "translate(-50%, -50%)",
                      }}
                    />

                    {/* Icon Circle */}
                    <motion.div
                      className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary/30 bg-background"
                      animate={
                        index === 1
                          ? { rotate: [0, 360] }
                          : {}
                      }
                      transition={
                        index === 1
                          ? { duration: 4, repeat: Infinity, ease: "linear" }
                          : {}
                      }
                    >
                      <node.icon className="h-8 w-8 text-primary" />
                    </motion.div>

                    {/* Label */}
                    <p className="mt-3 text-sm font-medium text-foreground">
                      {node.label}
                    </p>
                  </motion.div>

                  {/* Connector Line (not on last item) */}
                  {index < nodes.length - 1 && (
                    <>
                      {/* Desktop Connector (horizontal) */}
                      <div className="relative hidden h-[2px] w-16 md:block lg:w-24">
                        <div className="absolute inset-0 border-t-2 border-dashed border-border" />
                        {/* Animated Dot */}
                        <motion.div
                          className="absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-primary"
                          animate={{
                            x: [0, 64, 0],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: node.delay * 0.5,
                            ease: "easeInOut",
                          }}
                        />
                      </div>

                      {/* Mobile Connector (vertical) */}
                      <div className="relative h-8 w-[2px] md:hidden">
                        <div className="absolute inset-0 border-l-2 border-dashed border-border" />
                        {/* Animated Dot */}
                        <motion.div
                          className="absolute left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-primary"
                          animate={{
                            y: [0, 32, 0],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: node.delay * 0.5,
                            ease: "easeInOut",
                          }}
                        />
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>

            {/* Bottom Text */}
            <motion.p
              className="mt-10 text-center text-muted-foreground"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 1 }}
            >
              Das passiert automatisch. 24/7. Ohne dein Zutun.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
