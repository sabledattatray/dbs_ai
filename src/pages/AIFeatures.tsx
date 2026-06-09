import { motion } from 'motion/react';
import { Bot, Sparkles } from 'lucide-react';

export function AIFeatures() {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="inline-flex justify-center items-center mb-6 text-purple-500">
            <Bot className="w-16 h-16" />
          </div>
          <h1 className="font-display text-5xl font-bold mb-6">AI Platform</h1>
          <p className="text-xl text-[var(--text-muted)] max-w-2xl mx-auto mb-12">
            Next-generation generative AI tightly integrated into every aspect of the contact center.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 text-left">
            {[
              "AI Agent Copilot",
              "Generative Call Summarization",
              "Predictive QA Auditing",
              "Real-time Sentiment Analysis",
              "AI Workforce Planning",
              "Automated Ticket Routing"
            ].map((sol, i) => (
              <div key={i} className="glass-card p-8 flex flex-col items-start gap-4">
                <div className="p-3 bg-purple-500/10 text-purple-500 rounded-lg">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-display">{sol}</h3>
                <p className="text-[var(--text-muted)] text-sm">
                  Leveraging LLMs and predictive models to automate {sol.toLowerCase()} natively at scale without third-party integrations.
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
