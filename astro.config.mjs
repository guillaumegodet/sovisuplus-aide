// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Public URL of the help centre, served by the Cloudflare Worker « sovisuplus-aide » (wrangler.jsonc).
// Used for the sitemap and the absolute links of /llms.txt. Override with HELP_SITE_URL for a custom domain.
const site = process.env.HELP_SITE_URL || 'https://sovisuplus-aide.guillaumegodet.workers.dev';

export default defineConfig({
	site,
	// Former addresses: help v1 (November 2026), then the structure decided by the CRISalid working group in December 2026
	// (« Démarrer » in one page, one section per application tab, « Tutoriels », « Pour aller plus loin »).
	redirects: {
		'/demarrer/glossaire': '/pour-aller-plus-loin/glossaire/',
		'/guides/mon-profil/lire-mon-profil': '/rubriques/mon-profil/lire-mon-profil/',
		'/guides/mon-profil/verifier-identifiants': '/rubriques/mon-profil/verifier-identifiants/',
		'/guides/mon-profil/signaler-une-erreur-de-profil': '/rubriques/mon-profil/signaler-une-erreur-de-profil/',
		'/guides/publications/rechercher-filtrer': '/rubriques/publications/tableau/rechercher-filtrer/',
		'/guides/publications/mettre-a-jour-les-publications': '/rubriques/publications/tableau/mettre-a-jour-les-publications/',
		'/guides/publications/lire-statuts-acces-ouvert-hal': '/rubriques/publications/tableau/lire-statuts-acces-ouvert-hal/',
		'/guides/publications/fusionner-des-doublons': '/rubriques/publications/tableau/fusionner-des-doublons/',
		'/guides/fiche-publication/modifier-les-informations': '/rubriques/publications/fiche/modifier-les-informations/',
		'/guides/fiche-publication/gerer-les-auteurs': '/rubriques/publications/fiche/gerer-les-auteurs/',
		'/guides/fiche-publication/aligner-un-auteur-hal': '/rubriques/publications/fiche/aligner-un-auteur-hal/',
		'/guides/fiche-publication/gerer-les-mots-cles': '/rubriques/publications/fiche/gerer-les-mots-cles/',
		'/guides/hal/deposer-dans-hal': '/rubriques/publications/fiche/deposer-dans-hal/',
		'/guides/visualiser/lire-le-tableau-de-bord': '/rubriques/tableau-de-bord/lire-le-tableau-de-bord/',
		'/guides/visualiser/exporter-un-graphique': '/rubriques/tableau-de-bord/exporter-un-graphique/',
		'/guides/structures/parcourir-les-structures': '/rubriques/structures/parcourir-les-structures/',
		'/guides/structures/voir-les-membres': '/rubriques/structures/voir-les-membres/',
		'/guides/visualiser/changer-de-perspective': '/rubriques/navigation/changer-de-perspective/',
		'/guides/assistant': '/rubriques/assistant/',
		'/guides/corriger/ou-corriger-quoi': '/tutoriels/corriger/ou-corriger-quoi/',
		'/guides/corriger/publication-manquante': '/tutoriels/corriger/publication-manquante/',
		'/guides/corriger/publication-attribuee-a-tort': '/tutoriels/corriger/publication-attribuee-a-tort/',
		'/guides/support': '/support/',
		'/cas-d-usage/fiabiliser-mes-publications': '/tutoriels/fiabiliser-mes-publications/',
		'/cas-d-usage/referent-labo-nettoyer-le-corpus': '/tutoriels/referent-labo-nettoyer-le-corpus/',
		'/donnees/fonctions-a-venir': '/pour-aller-plus-loin/fonctions-a-venir/',
		'/donnees/sources-et-moissonnage': '/pour-aller-plus-loin/sources-et-moissonnage/',
		'/donnees/roles-et-droits': '/pour-aller-plus-loin/roles-et-droits/',
		'/donnees/identifiants': '/pour-aller-plus-loin/identifiants/',
		'/donnees/acces-ouvert-et-hal': '/pour-aller-plus-loin/acces-ouvert-et-hal/',
		'/donnees/publications-sources-fusion': '/pour-aller-plus-loin/publications-sources-fusion/',
		'/donnees/instances-et-configuration': '/pour-aller-plus-loin/instances-et-configuration/',
		'/donnees/structures-et-perspectives': '/pour-aller-plus-loin/structures-et-perspectives/',
		'/donnees/contributions-et-roles-retenus': '/pour-aller-plus-loin/contributions-et-roles-retenus/',
		'/demarrer/premiers-pas': '/demarrer/sovisuplus-en-5-minutes/',
		'/nouveautes': '/pour-aller-plus-loin/nouveautes/',
		'/en/demarrer/glossaire': '/en/pour-aller-plus-loin/glossaire/',
		'/en/guides/mon-profil/lire-mon-profil': '/en/rubriques/mon-profil/lire-mon-profil/',
		'/en/guides/mon-profil/verifier-identifiants': '/en/rubriques/mon-profil/verifier-identifiants/',
		'/en/guides/mon-profil/signaler-une-erreur-de-profil': '/en/rubriques/mon-profil/signaler-une-erreur-de-profil/',
		'/en/guides/publications/rechercher-filtrer': '/en/rubriques/publications/tableau/rechercher-filtrer/',
		'/en/guides/publications/mettre-a-jour-les-publications': '/en/rubriques/publications/tableau/mettre-a-jour-les-publications/',
		'/en/guides/publications/lire-statuts-acces-ouvert-hal': '/en/rubriques/publications/tableau/lire-statuts-acces-ouvert-hal/',
		'/en/guides/publications/fusionner-des-doublons': '/en/rubriques/publications/tableau/fusionner-des-doublons/',
		'/en/guides/fiche-publication/modifier-les-informations': '/en/rubriques/publications/fiche/modifier-les-informations/',
		'/en/guides/fiche-publication/gerer-les-auteurs': '/en/rubriques/publications/fiche/gerer-les-auteurs/',
		'/en/guides/fiche-publication/aligner-un-auteur-hal': '/en/rubriques/publications/fiche/aligner-un-auteur-hal/',
		'/en/guides/fiche-publication/gerer-les-mots-cles': '/en/rubriques/publications/fiche/gerer-les-mots-cles/',
		'/en/guides/hal/deposer-dans-hal': '/en/rubriques/publications/fiche/deposer-dans-hal/',
		'/en/guides/visualiser/lire-le-tableau-de-bord': '/en/rubriques/tableau-de-bord/lire-le-tableau-de-bord/',
		'/en/guides/visualiser/exporter-un-graphique': '/en/rubriques/tableau-de-bord/exporter-un-graphique/',
		'/en/guides/structures/parcourir-les-structures': '/en/rubriques/structures/parcourir-les-structures/',
		'/en/guides/structures/voir-les-membres': '/en/rubriques/structures/voir-les-membres/',
		'/en/guides/visualiser/changer-de-perspective': '/en/rubriques/navigation/changer-de-perspective/',
		'/en/guides/assistant': '/en/rubriques/assistant/',
		'/en/guides/corriger/ou-corriger-quoi': '/en/tutoriels/corriger/ou-corriger-quoi/',
		'/en/guides/corriger/publication-manquante': '/en/tutoriels/corriger/publication-manquante/',
		'/en/guides/corriger/publication-attribuee-a-tort': '/en/tutoriels/corriger/publication-attribuee-a-tort/',
		'/en/guides/support': '/en/support/',
		'/en/cas-d-usage/fiabiliser-mes-publications': '/en/tutoriels/fiabiliser-mes-publications/',
		'/en/cas-d-usage/referent-labo-nettoyer-le-corpus': '/en/tutoriels/referent-labo-nettoyer-le-corpus/',
		'/en/donnees/fonctions-a-venir': '/en/pour-aller-plus-loin/fonctions-a-venir/',
		'/en/donnees/sources-et-moissonnage': '/en/pour-aller-plus-loin/sources-et-moissonnage/',
		'/en/donnees/roles-et-droits': '/en/pour-aller-plus-loin/roles-et-droits/',
		'/en/donnees/identifiants': '/en/pour-aller-plus-loin/identifiants/',
		'/en/donnees/acces-ouvert-et-hal': '/en/pour-aller-plus-loin/acces-ouvert-et-hal/',
		'/en/donnees/publications-sources-fusion': '/en/pour-aller-plus-loin/publications-sources-fusion/',
		'/en/donnees/instances-et-configuration': '/en/pour-aller-plus-loin/instances-et-configuration/',
		'/en/donnees/structures-et-perspectives': '/en/pour-aller-plus-loin/structures-et-perspectives/',
		'/en/donnees/contributions-et-roles-retenus': '/en/pour-aller-plus-loin/contributions-et-roles-retenus/',
		'/en/demarrer/premiers-pas': '/en/demarrer/sovisuplus-en-5-minutes/',
		'/en/nouveautes': '/en/pour-aller-plus-loin/nouveautes/',
	},
	integrations: [
		starlight({
			title: { fr: 'Aide SoVisu+', en: 'SoVisu+ Help' },
			description:
				"Centre d'aide de SoVisu+ : visualiser et qualifier ses publications, ses identifiants et ses collaborations.",
			logo: { src: './src/assets/logo-sovisuplus.svg', alt: 'SoVisu+', replacesTitle: true },
			favicon: '/favicon.svg',
			// French at the root, English under /en/: translated pages live under src/content/docs/en/ with the
			// same file paths (required by the language picker); untranslated ones fall back to French.
			defaultLocale: 'root',
			locales: {
				root: { label: 'Français', lang: 'fr' },
				en: { label: 'English', lang: 'en' },
			},
			lastUpdated: true,
			customCss: ['./src/styles/sovisuplus.css'],
			components: {
				// Adds the « Voir en Markdown » link under each page title.
				PageTitle: './src/components/PageTitle.astro',
				// Adds the documented SoVisu+ version to the top bar.
				SiteTitle: './src/components/SiteTitle.astro',
			},
			// Keep in sync with SIDEBAR_ORDER in src/lib/markdown.ts.
			sidebar: [
				{ label: 'Accueil', translations: { en: 'Home' }, slug: '' },
				{ label: 'Démarrer', translations: { en: 'Get started' }, items: [{ autogenerate: { directory: 'demarrer' } }] },
				{
					label: 'Rubriques de l’application',
					translations: { en: 'Application sections' },
					items: [
						{ label: 'Mon profil', translations: { en: 'My profile' }, items: [{ autogenerate: { directory: 'rubriques/mon-profil' } }] },
						{
							label: 'Publications',
							items: [
								{ label: 'Tableau des publications', translations: { en: 'Publications table' }, items: [{ autogenerate: { directory: 'rubriques/publications/tableau' } }] },
								{ label: 'Fiche d’une publication', translations: { en: 'Publication record' }, items: [{ autogenerate: { directory: 'rubriques/publications/fiche' } }] },
							],
						},
						{ label: 'Tableau de bord', translations: { en: 'Dashboard' }, items: [{ autogenerate: { directory: 'rubriques/tableau-de-bord' } }] },
						{ label: 'Structures', items: [{ autogenerate: { directory: 'rubriques/structures' } }] },
						{ label: 'Navigation', items: [{ autogenerate: { directory: 'rubriques/navigation' } }] },
						{ label: 'Assistant IA', translations: { en: 'AI assistant' }, slug: 'rubriques/assistant' },
					],
				},
				{
					label: 'Tutoriels',
					translations: { en: 'Tutorials' },
					items: [
						{ label: 'Corriger une donnée', translations: { en: 'Fix a data error' }, items: [{ autogenerate: { directory: 'tutoriels/corriger' } }] },
						'tutoriels/fiabiliser-mes-publications',
						'tutoriels/referent-labo-nettoyer-le-corpus',
					],
				},
				{ label: 'Pour aller plus loin', translations: { en: 'Going further' }, items: [{ autogenerate: { directory: 'pour-aller-plus-loin' } }] },
				{ label: 'Support', slug: 'support' },
			],
		}),
	],
});
