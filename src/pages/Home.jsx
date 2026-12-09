import { useMemo } from 'react';
import { useCatalogue } from '../hooks/useCatalogue';
import Seo from '../components/Seo';
import Navbar from '../components/Navbar';
import Recherche from '../components/Recherche';
import AllProduit from '../components/AllProduit';
import VendeurInscrip from '../components/VendeurInscrip';
import Footer from '../components/Footer';

const SITE_URL = 'https://takechaptest1.vercel.app';

export default function Home() {
  const {
    produits,
    loading,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    feedback,
    setFeedback,
    fetchProduits,
    handleSelectProduit,
    resetFiltres,
  } = useCatalogue();

  const homeJsonLd = useMemo(() => {
    const graph = [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'Takechap',
        url: SITE_URL,
        logo: `${SITE_URL}/favicon.svg`,
        email: 'dibyjeanyves02@gmail.com',
        telephone: '+2250575074820',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Abidjan',
          addressCountry: 'CI',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'Takechap',
        inLanguage: 'fr',
        publisher: { '@id': `${SITE_URL}/#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_URL}/?search={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
    ];

    if (produits.length > 0) {
      graph.push({
        '@type': 'ItemList',
        name: 'Catalogue des produits Takechap',
        itemListElement: produits.slice(0, 24).map((produit, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${SITE_URL}/produit/${produit.id}`,
          name: produit.nom,
        })),
      });
    }

    return {
      '@context': 'https://schema.org',
      '@graph': graph,
    };
  }, [produits]);

  return (
    <>
      <Seo
        title="Marketplace en Côte d'Ivoire — Achetez et vendez en toute simplicité"
        description="Découvrez Takechap, votre marketplace en Côte d'Ivoire : vêtements, appareils électroniques, aliments, meubles, services, maisons et transport en un seul endroit."
        path="/"
        jsonLd={homeJsonLd}
      />
      <Navbar />
      <main>
        <Recherche
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearchSubmit={fetchProduits}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {feedback && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm rounded-2xl px-4 py-3 flex items-center justify-between">
              <span>{feedback}</span>
              <button
                type="button"
                onClick={() => setFeedback('')}
                className="text-xs font-bold underline cursor-pointer"
              >
                Fermer
              </button>
            </div>
          </div>
        )}

        <AllProduit
          produits={produits}
          loading={loading}
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          onSelectProduit={handleSelectProduit}
          onResetFiltres={resetFiltres}
        />

        <VendeurInscrip />
      </main>
      <Footer />
    </>
  );
}