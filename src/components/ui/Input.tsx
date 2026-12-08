import { ReactNode, InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { X } from 'lucide-react';

const baseField =
  'w-full bg-midnight-50 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-electric-500/60 focus:ring-2 focus:ring-electric-500/20 transition-colors';

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-slate-200 mb-1.5">{label}</span>
      {children}
      {hint && <span className="block text-xs text-slate-500 mt-1.5">{hint}</span>}
    </label>
  );
}

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${baseField} ${props.className ?? ''}`} />;
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={`${baseField} appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2394a3b8%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22/%3E%3C/svg%3E')] bg-[position:right_0.9rem_center] bg-no-repeat pr-10 ${props.className ?? ''}`}
    />
  );
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`${baseField} min-h-[100px] resize-y ${props.className ?? ''}`} />;
}

export function TagInput({
  tags,
  onChange,
  placeholder,
}: {
  tags: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
}) {
  const remove = (tag: string) => onChange(tags.filter((t) => t !== tag));

  return (
    <div className="flex flex-wrap items-center gap-2 bg-midnight-50 border border-white/10 rounded-xl px-3 py-2 focus-within:border-electric-500/60 focus-within:ring-2 focus-within:ring-electric-500/20 transition-colors">
      {tags.map((tag) => (
        <span
          key={tag}
          className="inline-flex items-center gap-1 bg-electric-500/15 text-electric-300 border border-electric-500/30 rounded-full pl-2.5 pr-1.5 py-0.5 text-xs font-medium"
        >
          {tag}
          <button
            type="button"
            onClick={() => remove(tag)}
            aria-label={`Remove ${tag}`}
            className="rounded-full p-0.5 hover:bg-electric-500/30 transition-colors"
          >
            <X size={11} />
          </button>
        </span>
      ))}
      <input
        type="text"
        placeholder={placeholder}
        className="flex-1 min-w-[120px] bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none py-1"
        onKeyDown={(e) => {
          const value = e.currentTarget.value.trim();
          if ((e.key === 'Enter' || e.key === ',') && value) {
            e.preventDefault();
            if (!tags.includes(value)) onChange([...tags, value]);
            e.currentTarget.value = '';
          }
        }}
        onBlur={(e) => {
          const value = e.currentTarget.value.trim();
          if (value && !tags.includes(value)) {
            onChange([...tags, value]);
            e.currentTarget.value = '';
          }
        }}
      />
    </div>
  );
}
