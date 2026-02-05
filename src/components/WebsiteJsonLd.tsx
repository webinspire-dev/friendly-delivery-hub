 const WebsiteJsonLd = () => {
   const jsonLd = {
     '@context': 'https://schema.org',
     '@type': 'WebSite',
    name: 'Livreur Autour de Moi',
     alternateName: 'Livreur Autour de Moi',
     url: 'https://livereur.lovable.app',
     description: 'La plateforme de mise en relation entre clients et livreurs locaux au Maroc. Rapide, local et fiable.',
     potentialAction: {
       '@type': 'SearchAction',
       target: {
         '@type': 'EntryPoint',
         urlTemplate: 'https://livereur.lovable.app/search?city={search_term_string}',
       },
       'query-input': 'required name=search_term_string',
     },
     publisher: {
       '@type': 'Organization',
      name: 'Livreur Autour de Moi',
       logo: {
         '@type': 'ImageObject',
         url: 'https://livereur.lovable.app/favicon.png',
       },
     },
   };
 
   return (
     <script
       type="application/ld+json"
       dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
     />
   );
 };
 
 export default WebsiteJsonLd;