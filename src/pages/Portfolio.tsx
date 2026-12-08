import { useState } from 'react';
import {
  Briefcase,
  Plus,
  Pencil,
  Eye,
  Download,
  Trash2,
  ExternalLink,
  Github,
  Linkedin,
  Globe,
  Mail,
  MapPin,
  GraduationCap,
  Sparkles,
  User,
} from 'lucide-react';
import Card, { CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import { Field, TextInput, TextArea, TagInput } from '@/components/ui/Input';
import { EmptyState, DemoBanner } from '@/components/ui/EmptyState';
import { useToast } from '@/components/ui/Toast';
import { useAppData, Project, Profile } from '@/services/appData';

export default function Portfolio() {
  const { portfolioProfile, setPortfolioProfile, profileState, setProfileState } = useAppData();
  const [editing, setEditing] = useState(false);
  const [previewing, setPreviewing] = useState(false);
  const [projectModal, setProjectModal] = useState<{ open: boolean; project?: Project }>({ open: false });
  const { showToast } = useToast();

  const saveProfile = (patch: Partial<Profile>) => {
    setPortfolioProfile((p) => ({ ...p, ...patch }));
    showToast('success', 'Profile saved');
  };

  const saveProject = (project: Project) => {
    setProfileState((s) => {
      const exists = s.projects.some((p) => p.id === project.id);
      return {
        ...s,
        projects: exists ? s.projects.map((p) => (p.id === project.id ? project : p)) : [...s.projects, project],
      };
    });
    setProjectModal({ open: false });
    showToast('success', 'Project saved');
  };

  const deleteProject = (id: string) => {
    setProfileState((s) => ({ ...s, projects: s.projects.filter((p) => p.id !== id) }));
    showToast('info', 'Project removed');
  };

  const exportPortfolio = () => {
    const html = buildPortfolioHtml(portfolioProfile, profileState.projects);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio.html';
    a.click();
    URL.revokeObjectURL(url);
    showToast('success', 'Portfolio exported as an HTML file');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">AI Portfolio Generator</h1>
          <p className="text-slate-400 mt-1">Build a professional portfolio and preview it live.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" onClick={() => setEditing(true)}>
            <Pencil size={15} /> Edit Information
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setPreviewing(true)}>
            <Eye size={15} /> Preview
          </Button>
          <Button size="sm" onClick={exportPortfolio}>
            <Download size={15} /> Export Portfolio
          </Button>
        </div>
      </div>

      <DemoBanner>
        Demo mode: portfolio content is entered by you below and saved in your browser. AI-written
        summaries will arrive with the live AI backend.
      </DemoBanner>

      <div className="grid lg:grid-cols-2 gap-6 items-start">
        {/* Editor column */}
        <div className="space-y-6">
          {/* Personal info summary */}
          <Card>
            <CardHeader
              title="Personal Information"
              subtitle="Shown at the top of your portfolio"
              icon={<User size={18} />}
              action={
                <Button variant="ghost" size="sm" onClick={() => setEditing(true)}>
                  <Pencil size={14} /> Edit
                </Button>
              }
            />
            <div className="p-5 sm:p-6 space-y-2 text-sm">
              <p className="font-display text-lg font-semibold text-white">{portfolioProfile.name || 'Unnamed'}</p>
              <p className="text-electric-300">{portfolioProfile.headline}</p>
              <p className="text-slate-400 leading-relaxed pt-2">{portfolioProfile.about}</p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 pt-3 text-slate-400">
                <span className="flex items-center gap-1.5"><Mail size={14} /> {portfolioProfile.email}</span>
                <span className="flex items-center gap-1.5"><MapPin size={14} /> {portfolioProfile.location}</span>
              </div>
              <div className="flex flex-wrap gap-2 pt-3">
                {portfolioProfile.skills.map((s) => (
                  <Badge key={s} tone="violet">{s}</Badge>
                ))}
              </div>
            </div>
          </Card>

          {/* Education & experience */}
          <Card>
            <CardHeader title="Education & Experience" icon={<GraduationCap size={18} />} />
            <div className="p-5 sm:p-6 space-y-4 text-sm">
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">Education</p>
                <p className="text-slate-300">{portfolioProfile.education || 'Not added yet'}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">Experience</p>
                <p className="text-slate-300">{portfolioProfile.experience || 'Not added yet'}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">Links</p>
                <div className="flex flex-wrap gap-2">
                  {portfolioProfile.github && (
                    <a href={portfolioProfile.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-skyblue-300 hover:text-skyblue-200 text-sm transition-colors">
                      <Github size={15} /> GitHub
                    </a>
                  )}
                  {portfolioProfile.linkedin && (
                    <a href={portfolioProfile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-skyblue-300 hover:text-skyblue-200 text-sm transition-colors">
                      <Linkedin size={15} /> LinkedIn
                    </a>
                  )}
                  {portfolioProfile.website && (
                    <a href={portfolioProfile.website} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-skyblue-300 hover:text-skyblue-200 text-sm transition-colors">
                      <Globe size={15} /> Website
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Card>

          {/* Projects CRUD */}
          <Card>
            <CardHeader
              title="Projects"
              subtitle="Add, edit or remove portfolio projects"
              icon={<Briefcase size={18} />}
              action={
                <Button size="sm" onClick={() => setProjectModal({ open: true })}>
                  <Plus size={15} /> Add Project
                </Button>
              }
            />
            {profileState.projects.length === 0 ? (
              <EmptyState
                icon={<Briefcase size={24} />}
                title="No projects yet"
                description="Add your first project to make your portfolio stand out. Even small practice projects count."
                action={
                  <Button onClick={() => setProjectModal({ open: true })}>
                    <Plus size={16} /> Add Project
                  </Button>
                }
              />
            ) : (
              <div className="divide-y divide-white/[0.05]">
                {profileState.projects.map((p) => (
                  <div key={p.id} className="px-5 sm:px-6 py-4 group">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <p className="text-sm font-medium text-white">{p.title}</p>
                          <Badge tone={p.status === 'Completed' ? 'green' : 'amber'}>{p.status}</Badge>
                        </div>
                        <p className="text-xs text-slate-400 mt-1.5 leading-relaxed line-clamp-2">{p.description}</p>
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {p.skills.map((s) => (
                            <span key={s} className="text-[11px] text-slate-500 bg-white/[0.05] rounded-full px-2 py-0.5">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        {p.link && (
                          <a
                            href={p.link}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Open ${p.title}`}
                            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors"
                          >
                            <ExternalLink size={15} />
                          </a>
                        )}
                        <button
                          onClick={() => setProjectModal({ open: true, project: p })}
                          aria-label={`Edit ${p.title}`}
                          className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors"
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          onClick={() => deleteProject(p.id)}
                          aria-label={`Delete ${p.title}`}
                          className="p-2 rounded-lg text-slate-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Live preview column */}
        <div className="lg:sticky lg:top-8">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Eye size={15} className="text-electric-400" /> Live Preview
            </p>
            <Badge tone="green">Updates as you edit</Badge>
          </div>
          <PortfolioPreview profile={portfolioProfile} projects={profileState.projects} />
        </div>
      </div>

      {/* Edit profile modal */}
      <ProfileModal open={editing} onClose={() => setEditing(false)} profile={portfolioProfile} onSave={saveProfile} />

      {/* Add/edit project modal */}
      {projectModal.open && (
        <ProjectModal
          key={projectModal.project?.id ?? 'new'}
          open={projectModal.open}
          project={projectModal.project}
          onClose={() => setProjectModal({ open: false })}
          onSave={saveProject}
        />
      )}

      {/* Full preview modal */}
      <Modal open={previewing} onClose={() => setPreviewing(false)} title="Portfolio Preview" wide>
        <PortfolioPreview profile={portfolioProfile} projects={profileState.projects} />
        <div className="mt-5 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setPreviewing(false)}>
            Close
          </Button>
          <Button onClick={exportPortfolio}>
            <Download size={16} /> Export Portfolio
          </Button>
        </div>
      </Modal>
    </div>
  );
}

/* ---------- Live preview ---------- */

export function PortfolioPreview({ profile, projects }: { profile: Profile; projects: Project[] }) {
  return (
    <Card className="overflow-hidden">
      <div className="bg-gradient-primary-soft border-b border-white/[0.06] px-6 py-8">
        <p className="font-display text-xl font-bold text-white">{profile.name}</p>
        <p className="text-sm text-electric-300 mt-1">{profile.headline}</p>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-xs text-slate-400">
          <span className="flex items-center gap-1"><Mail size={12} /> {profile.email}</span>
          <span className="flex items-center gap-1"><MapPin size={12} /> {profile.location}</span>
        </div>
      </div>
      <div className="p-6 space-y-6">
        <section>
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">About</h4>
          <p className="text-sm text-slate-300 leading-relaxed">{profile.about}</p>
        </section>
        <section>
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2.5">Skills</h4>
          <div className="flex flex-wrap gap-2">
            {profile.skills.length ? (
              profile.skills.map((s) => <Badge key={s} tone="violet">{s}</Badge>)
            ) : (
              <p className="text-sm text-slate-500">No skills added yet.</p>
            )}
          </div>
        </section>
        <section>
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Projects</h4>
          {projects.length ? (
            <div className="space-y-3">
              {projects.map((p) => (
                <div key={p.id} className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium text-white">{p.title}</p>
                    <Badge tone={p.status === 'Completed' ? 'green' : 'amber'}>{p.status}</Badge>
                  </div>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{p.description}</p>
                  <p className="text-[11px] text-slate-500 mt-2">{p.skills.join(' • ')}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500">No projects yet — add one to complete your portfolio.</p>
          )}
        </section>
        <section>
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Education</h4>
          <p className="text-sm text-slate-300">{profile.education}</p>
        </section>
        <section>
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Experience</h4>
          <p className="text-sm text-slate-300">{profile.experience}</p>
        </section>
        <section className="flex flex-wrap gap-3 pt-2 border-t border-white/[0.06]">
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs text-skyblue-300 hover:text-skyblue-200 transition-colors">
              <Github size={14} /> GitHub
            </a>
          )}
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs text-skyblue-300 hover:text-skyblue-200 transition-colors">
              <Linkedin size={14} /> LinkedIn
            </a>
          )}
          {profile.website && (
            <a href={profile.website} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs text-skyblue-300 hover:text-skyblue-200 transition-colors">
              <Globe size={14} /> Website
            </a>
          )}
        </section>
      </div>
    </Card>
  );
}

/* ---------- Modals ---------- */

function ProfileModal({
  open,
  onClose,
  profile,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  profile: Profile;
  onSave: (patch: Partial<Profile>) => void;
}) {
  const [draft, setDraft] = useState(profile);

  const set = (patch: Partial<Profile>) => setDraft((d) => ({ ...d, ...patch }));

  return (
    <Modal open={open} onClose={onClose} title="Edit Portfolio Information" wide>
      <div className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Full name">
            <TextInput value={draft.name} onChange={(e) => set({ name: e.target.value })} />
          </Field>
          <Field label="Location">
            <TextInput value={draft.location} onChange={(e) => set({ location: e.target.value })} />
          </Field>
        </div>
        <Field label="Professional headline">
          <TextInput
            value={draft.headline}
            onChange={(e) => set({ headline: e.target.value })}
            placeholder="e.g. Aspiring Frontend Developer"
          />
        </Field>
        <Field label="About you">
          <TextArea value={draft.about} onChange={(e) => set({ about: e.target.value })} />
        </Field>
        <Field label="Skills" hint="Press Enter or comma to add">
          <TagInput tags={draft.skills} onChange={(skills) => set({ skills })} placeholder="Add a skill…" />
        </Field>
        <Field label="Email">
          <TextInput type="email" value={draft.email} onChange={(e) => set({ email: e.target.value })} />
        </Field>
        <Field label="Education">
          <TextInput value={draft.education} onChange={(e) => set({ education: e.target.value })} />
        </Field>
        <Field label="Experience">
          <TextArea value={draft.experience} onChange={(e) => set({ experience: e.target.value })} rows={2} />
        </Field>
        <div className="grid sm:grid-cols-3 gap-4">
          <Field label="GitHub">
            <TextInput value={draft.github} onChange={(e) => set({ github: e.target.value })} placeholder="https://github.com/…" />
          </Field>
          <Field label="LinkedIn">
            <TextInput value={draft.linkedin} onChange={(e) => set({ linkedin: e.target.value })} placeholder="https://linkedin.com/in/…" />
          </Field>
          <Field label="Website">
            <TextInput value={draft.website} onChange={(e) => set({ website: e.target.value })} placeholder="https://…" />
          </Field>
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              onSave(draft);
              onClose();
            }}
          >
            Save Changes
          </Button>
        </div>
      </div>
    </Modal>
  );
}

function ProjectModal({
  open,
  project,
  onClose,
  onSave,
}: {
  open: boolean;
  project?: Project;
  onClose: () => void;
  onSave: (p: Project) => void;
}) {
  const [draft, setDraft] = useState<Project>(
    project ?? { id: `p-${Date.now()}`, title: '', description: '', skills: [], link: '', status: 'In Progress' }
  );
  const [error, setError] = useState('');

  const save = () => {
    if (!draft.title.trim()) {
      setError('Please give your project a title.');
      return;
    }
    onSave({ ...draft, title: draft.title.trim() });
  };

  return (
    <Modal open={open} onClose={onClose} title={project ? 'Edit Project' : 'Add Project'}>
      <div className="space-y-4">
        <Field label="Project title">
          <TextInput
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            placeholder="e.g. Campus Events Dashboard"
          />
        </Field>
        <Field label="Description" hint="What does it do? What did you build or learn?">
          <TextArea
            value={draft.description}
            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
            placeholder="A short description of the project and your role in it…"
          />
        </Field>
        <Field label="Skills used" hint="Press Enter or comma to add">
          <TagInput tags={draft.skills} onChange={(skills) => setDraft({ ...draft, skills })} placeholder="e.g. React…" />
        </Field>
        <Field label="Project link" hint="GitHub repo or live demo (optional)">
          <TextInput
            value={draft.link}
            onChange={(e) => setDraft({ ...draft, link: e.target.value })}
            placeholder="https://github.com/…"
          />
        </Field>
        <Field label="Status">
          <select
            value={draft.status}
            onChange={(e) => setDraft({ ...draft, status: e.target.value as Project['status'] })}
            className="w-full bg-midnight-50 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-electric-500/60 focus:ring-2 focus:ring-electric-500/20"
          >
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </Field>

        {error && (
          <p className="text-sm text-red-300 bg-red-500/10 border border-red-500/25 rounded-xl px-4 py-3">{error}</p>
        )}

        <div className="flex justify-end gap-3 pt-1">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={save}>
            <Sparkles size={15} /> Save Project
          </Button>
        </div>
      </div>
    </Modal>
  );
}

/* ---------- Export ---------- */

function buildPortfolioHtml(profile: Profile, projects: Project[]): string {
  const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${esc(profile.name)} — Portfolio</title>
<style>
  body { font-family: system-ui, sans-serif; background: #f8fafc; color: #1e293b; margin: 0; line-height: 1.6; }
  main { max-width: 720px; margin: 0 auto; padding: 48px 24px; }
  header { border-bottom: 3px solid #7c3aed; padding-bottom: 24px; margin-bottom: 32px; }
  h1 { margin: 0; color: #0f172a; }
  h2 { font-size: 1rem; text-transform: uppercase; letter-spacing: 0.08em; color: #64748b; margin: 32px 0 12px; }
  .headline { color: #7c3aed; margin: 4px 0 0; }
  .meta { color: #64748b; font-size: 0.9rem; margin-top: 8px; }
  .tags span { display: inline-block; background: #ede9fe; color: #5b21b6; border-radius: 999px; padding: 2px 12px; font-size: 0.8rem; margin: 0 6px 6px 0; }
  .project { border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; margin-bottom: 12px; }
  .project h3 { margin: 0 0 6px; font-size: 1rem; }
  .muted { color: #64748b; font-size: 0.85rem; }
  a { color: #7c3aed; }
</style>
</head>
<body>
<main>
  <header>
    <h1>${esc(profile.name)}</h1>
    <p class="headline">${esc(profile.headline)}</p>
    <p class="meta">${esc(profile.email)} · ${esc(profile.location)}</p>
  </header>
  <h2>About</h2>
  <p>${esc(profile.about)}</p>
  <h2>Skills</h2>
  <p class="tags">${profile.skills.map((s) => `<span>${esc(s)}</span>`).join('')}</p>
  <h2>Projects</h2>
  ${
    projects.length
      ? projects
          .map(
            (p) => `<div class="project"><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>
            ${p.link ? `<a href="${esc(p.link)}">View project</a>` : ''}
            <p class="muted">${esc(p.skills.join(' • '))}</p></div>`
          )
          .join('')
      : '<p class="muted">No projects yet.</p>'
  }
  <h2>Education</h2>
  <p>${esc(profile.education)}</p>
  <h2>Experience</h2>
  <p>${esc(profile.experience)}</p>
  <h2>Links</h2>
  <p>
    ${profile.github ? `<a href="${esc(profile.github)}">GitHub</a> · ` : ''}
    ${profile.linkedin ? `<a href="${esc(profile.linkedin)}">LinkedIn</a> · ` : ''}
    ${profile.website ? `<a href="${esc(profile.website)}">Website</a>` : ''}
  </p>
  <p class="muted">Generated with SkillBridge AI (demo).</p>
</main>
</body>
</html>`;
}
