'use client';

import {
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  Filter,
  Layers3,
  Library,
  Search,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { atlasEntries, ComplexityLevel } from '@/data/atlasEntries';

type ComplexityFilter = Record<ComplexityLevel, boolean>;

const complexityPalette: Record<ComplexityLevel, string> = {
  Foundation: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  Tactical: 'bg-sky-100 text-sky-800 border-sky-200',
  Advanced: 'bg-purple-100 text-purple-800 border-purple-200',
};

const complexityDescriptions: Record<ComplexityLevel, string> = {
  Foundation: 'Plug-and-play templates that deliver quick wins.',
  Tactical: 'Operational systems that coordinate people and tools.',
  Advanced: 'Strategic orchestration for cross-functional impact.',
};

const heroHighlights = [
  {
    title: 'Atlas Ready',
    value: `${atlasEntries.length}`,
    description: 'Battle-tested prompt blueprints curated for modern teams.',
    icon: Library,
  },
  {
    title: 'Persona Coverage',
    value: '6',
    description: 'Cross-functional coverage spanning product to leadership.',
    icon: UserRound,
  },
  {
    title: 'Execution Speed',
    value: '5×',
    description: 'Launch prompts faster with embedded guardrails and metrics.',
    icon: Sparkles,
  },
];

const allTags = Array.from(
  new Set(
    atlasEntries
      .flatMap((entry) => entry.tags)
      .map((tag) => tag.toLowerCase())
      .sort(),
  ),
);

interface SearchState {
  term: string;
  tags: Set<string>;
  complexity: ComplexityFilter;
}

const defaultComplexity: ComplexityFilter = {
  Foundation: true,
  Tactical: true,
  Advanced: true,
};

const placeholderPattern = /{{(.*?)}}/g;

export function AtlasExplorer() {
  const [searchState, setSearchState] = useState<SearchState>(() => ({
    term: '',
    tags: new Set<string>(),
    complexity: { ...defaultComplexity },
  }));
  const [selectedId, setSelectedId] = useState<string>(atlasEntries[0]?.id ?? '');
  const [copyState, setCopyState] = useState<'idle' | 'copied'>('idle');
  const [composedCopyState, setComposedCopyState] = useState<'idle' | 'copied'>('idle');
  const [inputDrafts, setInputDrafts] = useState<Record<string, Record<string, string>>>({});

  const selectedEntry = useMemo(
    () => atlasEntries.find((entry) => entry.id === selectedId) ?? atlasEntries[0],
    [selectedId],
  );

  const placeholderKeys = useMemo(() => {
    if (!selectedEntry) return [];
    return [...selectedEntry.prompt.matchAll(placeholderPattern)]
      .map((match) => match[1]?.trim())
      .filter((value, index, array): value is string => Boolean(value) && array.indexOf(value) === index);
  }, [selectedEntry]);

  const placeholderValues = useMemo(() => {
    if (!selectedEntry) return {};
    const cached = inputDrafts[selectedEntry.id] ?? {};
    const map: Record<string, string> = {};
    placeholderKeys.forEach((key) => {
      map[key] = cached[key] ?? '';
    });
    return map;
  }, [inputDrafts, placeholderKeys, selectedEntry]);

  const filteredEntries = useMemo(() => {
    const { term, tags, complexity } = searchState;
    const activeTags = Array.from(tags);
    const loweredTerm = term.trim().toLowerCase();

    return atlasEntries.filter((entry) => {
      if (!complexity[entry.complexity]) return false;

      if (activeTags.length) {
        const entryTags = entry.tags.map((tag) => tag.toLowerCase());
        const matchesAll = activeTags.every((tag) => entryTags.includes(tag));
        if (!matchesAll) return false;
      }

      if (loweredTerm.length) {
        const haystack = [
          entry.title,
          entry.description,
          entry.category,
          entry.persona,
          entry.tags.join(' '),
          entry.objective,
          entry.deliverable,
        ]
          .join(' ')
          .toLowerCase();

        return haystack.includes(loweredTerm);
      }

      return true;
    });
  }, [searchState]);

  const composedPrompt = useMemo(() => {
    if (!selectedEntry) return '';
    return selectedEntry.prompt.replace(placeholderPattern, (_, key) => {
      const trimmedKey = key.trim();
      const value = placeholderValues[trimmedKey];
      return value && value.length ? value : `{{${trimmedKey}}}`;
    });
  }, [selectedEntry, placeholderValues]);

  const toggleTag = (tag: string) => {
    setSearchState((prev) => {
      const nextTags = new Set(prev.tags);
      if (nextTags.has(tag)) {
        nextTags.delete(tag);
      } else {
        nextTags.add(tag);
      }
      return { ...prev, tags: nextTags };
    });
  };

  const toggleComplexity = (level: ComplexityLevel) => {
    setSearchState((prev) => {
      const nextComplexity = { ...prev.complexity, [level]: !prev.complexity[level] };
      if (!Object.values(nextComplexity).some(Boolean)) {
        return { ...prev, complexity: { ...defaultComplexity } };
      }
      return { ...prev, complexity: nextComplexity };
    });
  };

  const handleCopy = async (value: string, variant: 'raw' | 'composed') => {
    try {
      await navigator.clipboard.writeText(value);
      if (variant === 'raw') {
        setCopyState('copied');
        setTimeout(() => setCopyState('idle'), 2000);
      } else {
        setComposedCopyState('copied');
        setTimeout(() => setComposedCopyState('idle'), 2000);
      }
    } catch {
      // Ignore copy errors silently.
    }
  };

  return (
    <div className="flex flex-col gap-10 pb-16">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 px-8 py-12 text-white shadow-xl">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.23),_rgba(9,9,11,0.85))]" />
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-sm font-medium uppercase tracking-wide text-violet-100">
              <Sparkles className="h-4 w-4" /> ChatPT Atlas
            </span>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Operational intelligence prompts that go beyond chat completion.
            </h1>
            <p className="text-lg text-zinc-200">
              Browse curated prompt blueprints with clear objectives, guardrails, and success metrics.
              Pair them with your data to launch reliable assistants faster.
            </p>
          </div>
          <div className="hidden shrink-0 lg:block">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
              <p className="text-sm text-white/70">Today&apos;s highlight</p>
              <p className="mt-2 text-xl font-medium">{selectedEntry?.title}</p>
              <p className="text-sm text-white/60">{selectedEntry?.category}</p>
            </div>
          </div>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {heroHighlights.map((highlight) => {
            const Icon = highlight.icon;
            return (
              <div
                key={highlight.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="text-sm uppercase tracking-wide text-white/70">
                    {highlight.title}
                  </p>
                </div>
                <p className="mt-3 text-3xl font-semibold">{highlight.value}</p>
                <p className="mt-1 text-sm text-white/70">{highlight.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(320px,380px)]">
        <div className="flex flex-col gap-8">
          <div className="rounded-3xl border border-zinc-200 bg-white/80 p-6 shadow-lg shadow-zinc-900/5 backdrop-blur">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="relative w-full md:max-w-md">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
                <input
                  aria-label="Search atlas entries"
                  type="text"
                  value={searchState.term}
                  onChange={(event) =>
                    setSearchState((prev) => ({ ...prev, term: event.target.value }))
                  }
                  placeholder="Search by goal, persona, or tag..."
                  className="w-full rounded-full border border-zinc-200 bg-white py-3 pl-12 pr-5 text-sm outline-none transition ring-offset-2 focus:border-violet-300 focus:ring-2 focus:ring-violet-200"
                />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {(Object.keys(searchState.complexity) as ComplexityLevel[]).map((level) => (
                  <button
                    key={level}
                    onClick={() => toggleComplexity(level)}
                    className={`flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold uppercase tracking-wide transition ${
                      searchState.complexity[level]
                        ? 'border-violet-200 bg-violet-100 text-violet-800 shadow-sm'
                        : 'border-zinc-200 bg-white text-zinc-500 hover:border-violet-200'
                    }`}
                  >
                    <Layers3 className="h-4 w-4" />
                    {level}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-zinc-500">
                <Filter className="h-4 w-4" /> Filter tags
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {allTags.map((tag) => {
                  const active = searchState.tags.has(tag);
                  return (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium capitalize transition ${
                        active
                          ? 'border-violet-300 bg-violet-100 text-violet-700'
                          : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-violet-200 hover:text-violet-700'
                      }`}
                    >
                      #{tag}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="mt-6 grid gap-4 rounded-2xl border border-dashed border-violet-200 bg-violet-50/60 p-4 text-sm text-violet-900">
              <div className="flex items-center gap-2 font-semibold">
                <BookOpen className="h-4 w-4" />
                Strategy Notes
              </div>
              <p>
                Layer prompts with your telemetry, support transcripts, or research notes. The Atlas
                will highlight guardrails and metrics so you can ship confidently.
              </p>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-violet-700">
                <ArrowRight className="h-4 w-4" /> {filteredEntries.length} blueprint
                {filteredEntries.length === 1 ? '' : 's'} match your filters.
              </p>
            </div>
          </div>

          <div className="grid gap-4">
            {filteredEntries.map((entry) => {
              const isActive = entry.id === selectedEntry?.id;
              return (
                <button
                  key={entry.id}
                  onClick={() => {
                    setSelectedId(entry.id);
                    setCopyState('idle');
                    setComposedCopyState('idle');
                  }}
                  className={`group rounded-3xl border p-6 text-left transition ${
                    isActive
                      ? 'border-violet-400 bg-white shadow-[0_20px_60px_-30px_rgba(76,29,149,0.6)]'
                      : 'border-zinc-200 bg-white/70 hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-[0_18px_40px_-30px_rgba(76,29,149,0.55)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide ${complexityPalette[entry.complexity]}`}
                    >
                      <Layers3 className="h-4 w-4" />
                      {entry.complexity}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                      {entry.category}
                    </span>
                  </div>
                  <h2 className="mt-4 text-xl font-semibold text-zinc-900">{entry.title}</h2>
                  <p className="mt-2 text-sm text-zinc-600">{entry.description}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                    <span className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1">
                      <UserRound className="h-3.5 w-3.5" /> {entry.persona}
                    </span>
                    {entry.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-medium capitalize"
                      >
                        #{tag}
                      </span>
                    ))}
                    {entry.tags.length > 4 && (
                      <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-medium">
                        +{entry.tags.length - 4}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}

            {filteredEntries.length === 0 && (
              <div className="rounded-3xl border border-dashed border-zinc-300 bg-white/80 p-10 text-center">
                <p className="text-sm font-semibold uppercase tracking-widest text-zinc-400">
                  No blueprint yet
                </p>
                <p className="mt-2 text-lg text-zinc-600">
                  Adjust your filters to discover the right ChatPT Atlas prompt.
                </p>
              </div>
            )}
          </div>
        </div>

        <aside className="flex flex-col gap-4 rounded-3xl border border-zinc-200 bg-white/90 p-6 shadow-lg shadow-zinc-900/10 backdrop-blur">
          {selectedEntry && (
            <>
              <header className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-zinc-400">
                  <Sparkles className="h-4 w-4 text-violet-500" />
                  Blueprint focus
                </div>
                <h3 className="text-2xl font-semibold text-zinc-900">{selectedEntry.title}</h3>
                <p className="text-sm text-zinc-500">{selectedEntry.description}</p>
                <div className="flex flex-wrap gap-2 text-xs text-zinc-500">
                  <span className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1">
                    <UserRound className="h-3.5 w-3.5" />
                    {selectedEntry.persona}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-medium">
                    {selectedEntry.deliverable}
                  </span>
                </div>
              </header>

              <section className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-4">
                <h4 className="text-sm font-semibold text-zinc-700">Objective</h4>
                <p className="text-sm text-zinc-600">{selectedEntry.objective}</p>
              </section>

              <section className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-zinc-700">Raw Prompt</h4>
                  <button
                    onClick={() => handleCopy(selectedEntry.prompt, 'raw')}
                    className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-600 transition hover:border-violet-200 hover:text-violet-700"
                  >
                    {copyState === 'copied' ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl bg-zinc-900/95 p-4 text-[13px] leading-relaxed text-violet-100 shadow-inner">
                  {selectedEntry.prompt}
                </pre>
              </section>

              {placeholderKeys.length > 0 && (
                <section className="space-y-4 rounded-2xl border border-violet-200 bg-violet-50/80 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-violet-900">Compose Inputs</h4>
                      <p className="text-xs text-violet-700">
                        Populate context to render a ready-to-run prompt.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        if (!selectedEntry) return;
                        setInputDrafts((prev) => ({
                          ...prev,
                          [selectedEntry.id]: {},
                        }));
                        setComposedCopyState('idle');
                      }}
                      className="text-xs font-semibold uppercase tracking-widest text-violet-700 underline-offset-4 hover:underline"
                    >
                      Reset
                    </button>
                  </div>
                  <div className="grid gap-3">
                    {placeholderKeys.map((key) => (
                      <label key={key} className="space-y-1">
                        <span className="text-xs font-semibold uppercase tracking-wide text-violet-800">
                          {key}
                        </span>
                        <textarea
                          value={placeholderValues[key]}
                          onChange={(event) => {
                            if (!selectedEntry) return;
                            const nextValue = event.target.value;
                            setInputDrafts((prev) => ({
                              ...prev,
                              [selectedEntry.id]: {
                                ...placeholderValues,
                                [key]: nextValue,
                              },
                            }));
                            setComposedCopyState('idle');
                          }}
                          placeholder={`Provide context for {{${key}}}`}
                          rows={3}
                          className="w-full rounded-2xl border border-violet-200 bg-white px-4 py-3 text-sm text-violet-900 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-200"
                        />
                      </label>
                    ))}
                  </div>
                  <div className="space-y-3 rounded-2xl border border-violet-200 bg-white p-3">
                    <div className="flex items-center justify-between">
                      <h5 className="text-sm font-semibold text-violet-900">Composed Prompt</h5>
                      <button
                        onClick={() => handleCopy(composedPrompt, 'composed')}
                        className="inline-flex items-center gap-1 rounded-full border border-violet-200 bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700 transition hover:border-violet-300 hover:text-violet-900"
                      >
                        {composedCopyState === 'copied' ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="max-h-64 overflow-x-auto whitespace-pre-wrap rounded-xl bg-violet-950/90 p-4 text-[13px] leading-relaxed text-violet-100 shadow-inner">
                      {composedPrompt}
                    </pre>
                  </div>
                </section>
              )}

              <section className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-4">
                <h4 className="text-sm font-semibold text-zinc-700">Guardrails</h4>
                <ul className="space-y-2 text-sm text-zinc-600">
                  {selectedEntry.guardrails.map((rule) => (
                    <li key={rule} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-violet-400" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-4">
                <h4 className="text-sm font-semibold text-zinc-700">Success Signals</h4>
                <div className="grid gap-2">
                  {selectedEntry.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="flex items-center justify-between rounded-2xl border border-zinc-100 bg-zinc-50 px-3 py-2 text-sm"
                    >
                      <span className="font-medium text-zinc-600">{metric.label}</span>
                      <span className="font-semibold text-zinc-900">{metric.value}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-4">
                <h4 className="text-sm font-semibold text-zinc-700">Variations</h4>
                <div className="space-y-3">
                  {selectedEntry.variations.map((variant) => (
                    <div key={variant.label} className="rounded-2xl border border-zinc-100 bg-zinc-50 p-3">
                      <p className="text-sm font-semibold text-zinc-700">{variant.label}</p>
                      <p className="mt-1 text-sm text-zinc-600">{variant.instructions}</p>
                    </div>
                  ))}
                </div>
              </section>

              <footer className="rounded-2xl border border-violet-200 bg-violet-50/70 p-4 text-xs text-violet-800">
                <p className="font-semibold uppercase tracking-widest text-violet-700">
                  Why it works
                </p>
                <p className="mt-1 leading-relaxed">
                  {complexityDescriptions[selectedEntry.complexity]}
                </p>
              </footer>
            </>
          )}
        </aside>
      </section>
    </div>
  );
}
