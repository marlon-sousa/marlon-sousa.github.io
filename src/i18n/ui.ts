// Every string the site chrome says in its own voice, in each language.
//
// Prose that is long enough to be *writing* rather than a label does not belong
// here — articles are Markdown files and the About page is a component per
// language. What lives here is the furniture: navigation, headings, counts, and
// the sentences that introduce a listing.
//
// English is the source of truth. `pt` is typed against it, so adding an English
// key and forgetting the Portuguese one fails `astro check` rather than shipping
// a blank label or an English word on a Portuguese page.

import { defaultLocale, type Locale } from './config';

const en = {
	'nav.primary': 'Primary Navigation',
	'nav.home': 'Home',
	'nav.blog': 'Blog',
	'nav.series': 'Series',
	'nav.projects': 'Projects',
	'nav.news': 'News',
	'nav.search': 'Search',
	'nav.manifesto': 'Manifesto',
	'nav.skip': 'Skip to content',

	'lang.label': 'Language',
	'lang.switchTo': 'Read this page in {language}',
	// Marks a link to an article that has not been translated yet. It goes inside
	// the link, so it is part of the accessible name and a reader moving link by
	// link hears it before choosing. `hreflang` alone would not: that attribute is
	// for search engines, and no screen reader announces it.
	'lang.fallback': '(in {language})',

	'notFound.title': 'Page not found',
	'notFound.heading': 'That page is not here',
	'notFound.body':
		'The address may be mistyped, or the page may have moved since the link to it was made. ' +
		'Either way it is not something you did.',
	'notFound.tryThese': 'Somewhere to go from here:',

	'site.description':
		'Marlon Brandão de Sousa (Marlon Sousa) — software engineer working in payments and financial systems, ' +
		'blind developer, and digital accessibility advocate. Blog, open-source projects, and NVDA add-ons.',
	'site.homeTitle': 'Marlon Brandão de Sousa — payments, banking, AI engineering',
	/** Every page but the home page and an article suffixes the site name. */
	'site.pageTitle': '{page} - {site}',
	'site.ogEyebrow': 'Software engineering, accessibility, and Rust',

	// Shown on every page, above the copyright line. The link text is separate
	// so the sentence and the link can be phrased independently in each language.
	'footer.madeWithAgents': 'This work has been produced with the help of AI agents.',
	'footer.manifesto': 'See my manifesto on AI and software engineering',
	'footer.rights': '© {year} {author}. All rights reserved.',
	'footer.elsewhere': 'Elsewhere',
	'footer.email': 'Email',
	'footer.rss': 'RSS feed',
	'footer.newsRss': 'News feed',

	'blog.title': 'Blog',
	'blog.description': 'Articles on accessibility, screen readers, and software development',
	'blog.intro': 'Everything published here, newest first. You can also {tagLink}.',
	'blog.browseByTag': 'browse by tag',
	'blog.empty': 'No posts have been published yet.',
	'blog.draft': '(draft)',
	// Inside the link, like `lang.fallback`, so a reader hears why the entry is
	// out of date order before deciding whether to follow it.
	'blog.pinned': '(pinned)',
	'blog.seriesPart': 'part {part}',

	'post.draftNotice': 'Draft — this is unfinished and is not published on the live site.',
	// `{author}` becomes a link to the About page, so the name stays one element.
	'post.byline': 'By {author}',
	'post.lastUpdated': '(last updated on {date})',
	'post.tagged': 'Tagged:',
	'post.code': 'The code at the end of this part:',
	'post.comments': 'Comments',
	'post.pageTitle': '{title} — {series}, part {part}',

	'series.badge': 'Part {part} in {series}',
	'series.eyebrow': '{series} — part {part}',
	'series.title': 'Series',
	'series.description': 'Multi-part article series, each written to be read in order.',
	'series.intro':
		'Some subjects do not fit in one post. These are written to be read in order, though each part stands on its own.',
	'series.empty': 'No series has been published yet.',
	'series.published_one': '{count} part published',
	'series.published_other': '{count} parts published',
	'series.ofPlanned': 'of {total} planned',
	'series.lastUpdated': 'last updated',
	'series.progress': '{published} of {total} parts published.',
	// Used instead of `series.progress` when a series does not announce its
	// length. Counts what exists; promises nothing about what is coming.
	'series.progressOpen_one': '{count} part published so far.',
	'series.progressOpen_other': '{count} parts published so far.',
	'series.parts': 'Parts',
	'series.unpublished': 'Not published yet',

	'pager.heading': 'More in this series',
	'pager.label': '{series} series',
	'pager.previous': 'Previous',
	'pager.next': 'Next',
	'pager.entry': '{direction} — part {number}: {title}',
	'pager.unpublished': '{entry} — not published yet',
	'pager.all': 'All {total} parts of {series}',
	'pager.allOpen': 'All parts of {series}',

	'tags.title': 'Tags',
	'tags.description': 'Every topic written about on this site, with the posts under each.',
	'tags.intro': 'Every topic written about here, in alphabetical order.',
	'tags.empty': 'Nothing has been tagged yet.',
	'tags.count_one': '{count} post',
	'tags.count_other': '{count} posts',
	'tag.heading': 'Tagged: {tag}',
	'tag.description': 'Posts tagged {tag}.',
	'tag.seeAll': 'See all tags',
	'tag.partOf': 'part {part} of {series}',

	'projects.title': 'Projects',
	'projects.description':
		'NVDA add-ons, accessibility tools, Rust libraries and the Itinera workflow framework, developed by Marlon Sousa',
	'projects.intro':
		'Open-source tools I have built: an accessible terminal; screen-readers-mcp, which gives an AI agent a real screen reader; the Itinera workflow framework; Gherkin Glass, which turns Gherkin specifications into a website; two Rust libraries, snapfit and compile-outcomes; and NVDA add-ons that sharpen everyday screen reader workflows. Where there is a release, the card shows the latest one, read from GitHub when the site is built.',
	'projects.view': 'View {repo} on GitHub',
	'projects.site': 'Visit the {name} website',
	'projects.series': 'Read how {name} was built',
	'projects.download': 'Download {name} {version}',
	'moved.releases': 'The latest release of each project is now on {link}, beside the project itself.',
	'moved.releasesLink': 'the Projects page',
	'projects.released': 'released {date}',


	'news.title': 'News',
	'news.description':
		'Releases of the projects Marlon Sousa maintains, talks, and other things happening, newest first.',
	'news.intro':
		'Short notes on what happens to the projects I maintain, releases mostly, and on talks and other things I take part in, newest first. Follow them in {feedLink}.',
	'news.feed': 'the news feed',
	'news.empty': 'There is no news yet.',
	'news.latest': 'Latest News',
	'news.all': 'All the news',
	'news.feedTitle': 'News',

	'search.title': 'Search',
	'search.heading': 'Search Content',
	'search.description': 'Search all articles and pages on this site',
	'search.intro': 'Use the search box below to instantly search through all articles and pages.',
} as const;

export type UIKey = keyof typeof en;

const pt: Record<UIKey, string> = {
	'nav.primary': 'Navegação principal',
	'nav.home': 'Início',
	'nav.blog': 'Blog',
	'nav.series': 'Séries',
	'nav.projects': 'Projetos',
	'nav.news': 'Novidades',
	'nav.search': 'Busca',
	'nav.manifesto': 'Manifesto',
	'nav.skip': 'Pular para o conteúdo',

	'lang.label': 'Idioma',
	'lang.switchTo': 'Ler esta página em {language}',
	'lang.fallback': '(em {language})',

	'notFound.title': 'Página não encontrada',
	'notFound.heading': 'Essa página não está aqui',
	'notFound.body':
		'O endereço pode estar digitado errado, ou a página pode ter mudado de lugar depois que o ' +
		'link para ela foi criado. De qualquer forma, não foi nada que você fez.',
	'notFound.tryThese': 'Para onde ir a partir daqui:',

	'site.description':
		'Marlon Brandão de Sousa (Marlon Sousa) — engenheiro de software que trabalha com pagamentos e sistemas ' +
		'financeiros, desenvolvedor cego e defensor da acessibilidade digital. Blog, projetos de ' +
		'código aberto e complementos para o NVDA.',
	'site.homeTitle': 'Marlon Brandão de Sousa — pagamentos, bancos, engenharia com IA',
	'site.pageTitle': '{page} - {site}',
	'site.ogEyebrow': 'Engenharia de software, acessibilidade e Rust',

	'footer.madeWithAgents': 'Este trabalho foi produzido com a ajuda de agentes de IA.',
	'footer.manifesto': 'Veja meu manifesto sobre IA e engenharia de software',
	'footer.rights': '© {year} {author}. Todos os direitos reservados.',
	'footer.elsewhere': 'Em outros lugares',
	'footer.email': 'E-mail',
	'footer.rss': 'Feed RSS',
	'footer.newsRss': 'Feed de novidades',

	'blog.title': 'Blog',
	'blog.description': 'Artigos sobre acessibilidade, leitores de tela e desenvolvimento de software',
	'blog.intro': 'Tudo que foi publicado aqui, do mais recente para o mais antigo. Você também pode {tagLink}.',
	'blog.browseByTag': 'navegar por tema',
	'blog.empty': 'Nenhum artigo foi publicado ainda.',
	'blog.draft': '(rascunho)',
	'blog.pinned': '(fixado)',
	'blog.seriesPart': 'parte {part}',

	'post.draftNotice': 'Rascunho — isto está inacabado e não é publicado no site.',
	'post.byline': 'Por {author}',
	'post.lastUpdated': '(atualizado pela última vez em {date})',
	'post.tagged': 'Temas:',
	'post.code': 'O código ao fim desta parte:',
	'post.comments': 'Comentários',
	'post.pageTitle': '{title} — {series}, parte {part}',

	'series.badge': 'Parte {part} de {series}',
	'series.eyebrow': '{series} — parte {part}',
	'series.title': 'Séries',
	'series.description': 'Séries de artigos em várias partes, escritas para serem lidas em ordem.',
	'series.intro':
		'Alguns assuntos não cabem em um artigo só. Estes são escritos para serem lidos em ordem, embora cada parte se sustente sozinha.',
	'series.empty': 'Nenhuma série foi publicada ainda.',
	'series.published_one': '{count} parte publicada',
	'series.published_other': '{count} partes publicadas',
	'series.ofPlanned': 'de {total} planejadas',
	'series.lastUpdated': 'atualizada pela última vez em',
	'series.progress': '{published} de {total} partes publicadas.',
	'series.progressOpen_one': '{count} parte publicada até agora.',
	'series.progressOpen_other': '{count} partes publicadas até agora.',
	'series.parts': 'Partes',
	'series.unpublished': 'Ainda não publicada',

	'pager.heading': 'Mais desta série',
	'pager.label': 'série {series}',
	'pager.previous': 'Anterior',
	'pager.next': 'Próxima',
	'pager.entry': '{direction} — parte {number}: {title}',
	'pager.unpublished': '{entry} — ainda não publicada',
	'pager.all': 'Todas as {total} partes de {series}',
	'pager.allOpen': 'Todas as partes de {series}',

	'tags.title': 'Temas',
	'tags.description': 'Todos os temas sobre os quais escrevo neste site, com os artigos de cada um.',
	'tags.intro': 'Todos os temas sobre os quais escrevo aqui, em ordem alfabética.',
	'tags.empty': 'Nada foi marcado com um tema ainda.',
	'tags.count_one': '{count} artigo',
	'tags.count_other': '{count} artigos',
	'tag.heading': 'Tema: {tag}',
	'tag.description': 'Artigos sobre {tag}.',
	'tag.seeAll': 'Ver todos os temas',
	'tag.partOf': 'parte {part} de {series}',

	'projects.title': 'Projetos',
	'projects.description':
		'Complementos para o NVDA, ferramentas de acessibilidade, bibliotecas Rust e o framework de workflows Itinera, desenvolvidos por Marlon Sousa',
	'projects.intro':
		'Ferramentas de código aberto que construí: um terminal acessível; o screen-readers-mcp, que dá a um agente de IA um leitor de tela de verdade; o framework de workflows Itinera; o Gherkin Glass, que transforma especificações em Gherkin em um site; duas bibliotecas Rust, o snapfit e o compile-outcomes; e complementos que afiam o trabalho diário com leitores de tela. Onde há uma versão publicada, o cartão mostra a mais recente, lida do GitHub quando o site é construído.',
	'projects.view': 'Ver {repo} no GitHub',
	'projects.site': 'Visitar o site do {name}',
	// The series is written in English only, so the link says so before it is followed.
	'projects.series': 'Ler como o {name} foi construído (em inglês)',
	'projects.download': 'Baixar {name} {version}',
	'moved.releases': 'A versão mais recente de cada projeto agora fica na {link}, junto do próprio projeto.',
	'moved.releasesLink': 'página de Projetos',
	'projects.released': 'publicada em {date}',


	'news.title': 'Novidades',
	'news.description':
		'Versões dos projetos que Marlon Sousa mantém, palestras e outros acontecimentos, das mais recentes para as mais antigas.',
	'news.intro':
		'Notas curtas sobre o que acontece com os projetos que eu mantenho, versões na maior parte, e sobre palestras e outras coisas de que participo, das mais recentes para as mais antigas. Acompanhe pelo {feedLink}.',
	'news.feed': 'feed de novidades',
	'news.empty': 'Ainda não há novidades.',
	'news.latest': 'Últimas novidades',
	'news.all': 'Todas as novidades',
	'news.feedTitle': 'Novidades',

	'search.title': 'Busca',
	'search.heading': 'Buscar no conteúdo',
	'search.description': 'Busque em todos os artigos e páginas deste site',
	'search.intro': 'Use o campo abaixo para buscar instantaneamente em todos os artigos e páginas.',
};

const dictionaries: Record<Locale, Record<UIKey, string>> = { en, pt };

type Vars = Record<string, string | number>;

function interpolate(template: string, vars?: Vars): string {
	if (!vars) return template;
	return template.replace(/\{(\w+)\}/g, (whole, name: string) =>
		name in vars ? String(vars[name]) : whole,
	);
}

export interface Translator {
	/** One string, with `{placeholders}` filled in from `vars`. */
	(key: UIKey, vars?: Vars): string;
	/**
	 * A counted string, picking `<key>_one` or `<key>_other` by the locale's own
	 * plural rules rather than by `count === 1`. `{count}` is filled in for free.
	 */
	n(key: string, count: number, vars?: Vars): string;
	/** The locale this translator speaks, for callers that need to pass it on. */
	locale: Locale;
}

export function useTranslations(locale: Locale): Translator {
	const dictionary = dictionaries[locale] ?? dictionaries[defaultLocale];
	const plurals = new Intl.PluralRules(locale === 'pt' ? 'pt-BR' : 'en-US');

	const t = ((key: UIKey, vars?: Vars) => interpolate(dictionary[key], vars)) as Translator;

	t.n = (key: string, count: number, vars?: Vars) => {
		const category = plurals.select(count);
		// Only `one` and `other` are ever written out; any other category a locale
		// might select falls back to `other`, which is the form that reads
		// correctly for every count except one.
		const exact = `${key}_${category}` as UIKey;
		const chosen = exact in dictionary ? exact : (`${key}_other` as UIKey);
		return interpolate(dictionary[chosen], { count, ...vars });
	};

	t.locale = locale;
	return t;
}
