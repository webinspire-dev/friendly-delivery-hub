 interface ArticleJsonLdProps {
   title: string;
   description: string;
   image?: string;
   datePublished?: string;
   dateModified?: string;
   authorName?: string;
   url: string;
 }
 
 const ArticleJsonLd = ({
   title,
   description,
   image,
   datePublished,
   dateModified,
  authorName = 'Livreur Autour de Moi',
   url,
 }: ArticleJsonLdProps) => {
   const jsonLd = {
     '@context': 'https://schema.org',
     '@type': 'Article',
     headline: title,
     description: description,
     image: image || 'https://lovable.dev/opengraph-image-p98pqg.png',
     datePublished: datePublished,
     dateModified: dateModified || datePublished,
     author: {
       '@type': 'Organization',
       name: authorName,
       url: 'https://livereur.lovable.app',
     },
     publisher: {
       '@type': 'Organization',
      name: 'Livreur Autour de Moi',
       logo: {
         '@type': 'ImageObject',
         url: 'https://livereur.lovable.app/favicon.png',
       },
     },
     mainEntityOfPage: {
       '@type': 'WebPage',
       '@id': url,
     },
   };
 
   return (
     <script
       type="application/ld+json"
       dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
     />
   );
 };
 
 export default ArticleJsonLd;