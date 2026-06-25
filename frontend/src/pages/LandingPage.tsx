import { ExclamationTriangleIcon } from '@radix-ui/react-icons'
import { motion } from 'framer-motion'

type LandingPageProps = {
  onNavigate: (page: string) => void
}

const features = [
  { title: 'Dataset ingestion', description: 'Upload dataset for threat and anomaly analysis.' },
  { title: 'AI-driven modeling', description: 'Train XGBoost, Random Forest, and Isolation Forest models locally.' },
  { title: 'Explainability', description: 'SHAP-backed insights for transparent prediction reasoning.' },
  { title: 'Alert prioritization', description: 'Risk scoring and SOC-style alert triage dashboard.' }
]

const LandingPage = ({ onNavigate }: LandingPageProps) => {
  return (
    <section className="space-y-16">
      <header className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] items-center">
        <div className="space-y-6">
          <p className="text-cyber-neon font-semibold uppercase tracking-[0.35em]">SecureSight AI</p>
          <h1 className="text-5xl font-bold leading-tight glow-heading">AI-Powered Security Log Analyzer</h1>
          <p className="max-w-2xl text-slate-300">Detect threats, analyze logs, prioritize alerts, and explain outcomes with a local cybersecurity dashboard built for analysts and SOC teams.</p>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => onNavigate('upload')} className="rounded-full bg-cyber-neon px-6 py-3 font-semibold text-slate-900 hover:bg-cyan-400 transition">Upload Dataset</button>
            <button onClick={() => onNavigate('dashboard')} className="rounded-full border border-slate-500 px-6 py-3 text-slate-200 hover:border-cyber-neon transition">View Dashboard</button>
          </div>
        </div>
        <div className="card relative overflow-hidden">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyber-neon/10 blur-3xl"></div>
          <div className="relative space-y-4">
            <div className="rounded-3xl bg-slate-900/80 p-5 border border-white/10">
              <p className="text-slate-400 text-sm">Threat Feed</p>
              <div className="mt-4 grid grid-cols-2 gap-4">
                {['DoS', 'SQLi', 'Botnet', 'Brute Force'].map((item) => (
                  <div key={item} className="rounded-2xl bg-slate-950/80 p-4">
                    <p className="text-xs uppercase text-slate-500">{item}</p>
                    <p className="mt-2 text-xl font-semibold text-white">{Math.floor(Math.random() * 60) + 5}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {features.map((feature) => (
                <motion.div whileHover={{ y: -4 }} key={feature.title} className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
                  <h3 className="font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section className="grid gap-8 lg:grid-cols-2">
        <div className="card">
          <h2 className="text-2xl font-semibold">System Architecture</h2>
          <p className="mt-4 text-slate-300">SecureSight AI combines dataset ingest, model training, anomaly detection, and explainable insights in a single local application powered by FastAPI and React.</p>
          <div className="mt-8 space-y-4">
            <div className="rounded-3xl bg-slate-950/80 p-5 border border-white/10">
              <p className="text-sm uppercase text-slate-500">Backend</p>
              <p className="mt-2 text-slate-200">FastAPI APIs, ML model pipelines, SHAP explainability, and SQLite persistence.</p>
            </div>
            <div className="rounded-3xl bg-slate-950/80 p-5 border border-white/10">
              <p className="text-sm uppercase text-slate-500">Frontend</p>
              <p className="mt-2 text-slate-200">Responsive dashboard UI with charts, upload workflows, threat and alert visualizations.</p>
            </div>
          </div>
        </div>
        <div className="card">
          <h2 className="text-2xl font-semibold">Trained Dataset</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-3xl bg-slate-950/80 p-5 border border-white/10">
              <h3 className="font-semibold">CICIDS2017</h3>
              <p className="mt-2 text-slate-400">Network intrusion dataset upload, preview, cleanup, label encoding, and classifier training.</p>
            </div>
            <div className="rounded-3xl bg-slate-950/80 p-5 border border-white/10">
              <h3 className="font-semibold">HDFS Logs</h3>
              <p className="mt-2 text-slate-400">Log file parsing with Drain3, template extraction, event frequencies, and anomaly scoring.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="card">
        <h2 className="text-2xl font-semibold">Contact</h2>
        <p className="mt-4 text-slate-300">Madani Sai Vardhan : <a href="mailto:madanisaivardhan@gmail.com" className="text-cyber-neon hover:underline">madanisaivardhan@gmail.com</a></p>
        <p className="mt-4 text-slate-300">Lakkireddy Vishnupriya : <a href="mailto:lakkireddyvishnupriya@gmail.com" className="text-cyber-neon hover:underline">lakkireddyvishnupriya@gmail.com</a></p>
        <p className="mt-4 text-slate-300">Merugu Pavani : <a href="mailto:merugupavani@gmail.com" className="text-cyber-neon hover:underline">merugupavani@gmail.com</a></p>
      </section>
    </section>
  )
}

export default LandingPage
