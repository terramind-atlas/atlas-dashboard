import atlasData from '@/data/atlas.json';

export const revalidate = 60; // Revalidate every 60 seconds

export default function Dashboard() {
  const { identity, config, integrations, skills, memories, stats, links } = atlasData;

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="max-w-6xl mx-auto p-6 md:p-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-center gap-6 mb-12 pb-8 border-b border-[#2a2a2a]">
          <div className="w-20 h-20 bg-[#FF4500]/10 border-2 border-[#FF4500] rounded-2xl flex items-center justify-center text-4xl">
            {identity.emoji}
          </div>
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-semibold tracking-tight">{identity.name}</h1>
            <p className="text-[#888]">{identity.role} — {identity.company}</p>
          </div>
          <div className="md:ml-auto flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full text-green-500 text-sm">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Online
          </div>
        </header>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Identity Card */}
          <Card title="Identity" icon="👤">
            <ConfigList items={[
              { key: 'Name', value: identity.name },
              { key: 'Role', value: identity.role },
              { key: 'Company', value: identity.company, accent: true },
              { key: 'Created', value: identity.createdAt },
              { key: 'Vibe', value: identity.vibe },
            ]} />
          </Card>

          {/* Configuration Card */}
          <Card title="Configuration" icon="⚙️">
            <ConfigList items={[
              { key: 'Runtime', value: config.runtime },
              { key: 'Model', value: config.model },
              { key: 'Host', value: config.host },
              { key: 'Browser', value: config.browser },
              { key: 'Channel', value: config.channel },
            ]} />
          </Card>

          {/* Integrations Card */}
          <Card title="Integrations" icon="🔗">
            <div className="flex flex-wrap gap-3">
              {integrations.map((integration) => (
                <div
                  key={integration.name}
                  className={`flex items-center gap-2 px-4 py-2.5 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-sm transition-colors hover:border-[#FF4500] ${
                    integration.active ? '' : 'opacity-50'
                  }`}
                >
                  {integration.active && (
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                  )}
                  <span>{integration.icon}</span>
                  {integration.name}
                </div>
              ))}
            </div>
          </Card>

          {/* Skills Card */}
          <Card title="Active Skills" icon="🛠️">
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill.name}
                  className="px-3 py-1.5 bg-[#FF4500]/10 border border-[#FF4500] rounded-md text-[#FF4500] text-sm"
                >
                  {skill.icon} {skill.name}
                </span>
              ))}
            </div>
          </Card>

          {/* Memory Card */}
          <Card title="Recent Memory" icon="🧠">
            <div className="space-y-3">
              {memories.map((memory, index) => (
                <div key={index} className="p-4 bg-[#1a1a1a] rounded-lg">
                  <div className="text-xs text-[#FF4500] font-medium mb-2">
                    {memory.date}
                  </div>
                  <div className="text-sm text-white/90">
                    {memory.content}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Stats Card */}
          <Card title="Stats" icon="📊">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-3xl font-semibold">{stats.daysActive}</div>
                <div className="text-xs text-[#888] uppercase tracking-wide">Days Active</div>
              </div>
              <div>
                <div className="text-3xl font-semibold">{stats.skillsCount}</div>
                <div className="text-xs text-[#888] uppercase tracking-wide">Skills</div>
              </div>
              <div>
                <div className="text-3xl font-semibold">{stats.integrationsActive}</div>
                <div className="text-xs text-[#888] uppercase tracking-wide">Integrations</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-[#2a2a2a] text-center text-[#888] text-sm">
          <p>
            Built by{' '}
            <a href={links.github} className="text-[#FF4500] hover:underline">
              Atlas
            </a>{' '}
            for{' '}
            <a href={links.company} className="text-[#FF4500] hover:underline">
              Terramind
            </a>
          </p>
          <p className="mt-2 text-xs">
            Last updated: {new Date().toISOString().split('T')[0]}
          </p>
        </footer>
      </div>
    </main>
  );
}

function Card({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-6">
      <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[#2a2a2a]">
        <span className="text-xl">{icon}</span>
        <span className="text-sm font-medium uppercase tracking-wide text-[#888]">{title}</span>
      </div>
      {children}
    </div>
  );
}

function ConfigList({ items }: { items: { key: string; value: string; accent?: boolean }[] }) {
  return (
    <ul className="space-y-0">
      {items.map((item, index) => (
        <li
          key={item.key}
          className={`flex justify-between items-center py-3 ${
            index !== items.length - 1 ? 'border-b border-[#2a2a2a]' : ''
          }`}
        >
          <span className="text-[#888] text-sm">{item.key}</span>
          <span className={`font-mono text-sm ${item.accent ? 'text-[#FF4500]' : ''}`}>
            {item.value}
          </span>
        </li>
      ))}
    </ul>
  );
}
