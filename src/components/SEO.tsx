 import { useEffect } from 'react';
 
 interface SEOProps {
   title: string;
   description: string;
   image?: string;
   url?: string;
   type?: 'website' | 'article';
   publishedTime?: string;
   modifiedTime?: string;
   author?: string;
   noIndex?: boolean;
 }
 
 const SEO = ({
   title,
   description,
   image = 'https://lovable.dev/opengraph-image-p98pqg.png',
   url,
   type = 'website',
   publishedTime,
   modifiedTime,
   author,
   noIndex = false,
 }: SEOProps) => {
   useEffect(() => {
     // Update document title
     document.title = title;
 
     // Helper to update or create meta tags
     const updateMetaTag = (selector: string, content: string, attr = 'content') => {
       let element = document.querySelector(selector) as HTMLMetaElement;
       if (element) {
         element.setAttribute(attr, content);
       } else {
         element = document.createElement('meta');
         const [attrName, attrValue] = selector.replace(/[\[\]"']/g, '').split('=');
         if (attrName.startsWith('property')) {
           element.setAttribute('property', attrValue);
         } else if (attrName.startsWith('name')) {
           element.setAttribute('name', attrValue);
         }
         element.setAttribute(attr, content);
         document.head.appendChild(element);
       }
     };
 
     // Basic meta tags
     updateMetaTag('meta[name="description"]', description);
     
     // Open Graph tags
     updateMetaTag('meta[property="og:title"]', title);
     updateMetaTag('meta[property="og:description"]', description);
     updateMetaTag('meta[property="og:type"]', type);
     updateMetaTag('meta[property="og:image"]', image);
     if (url) {
       updateMetaTag('meta[property="og:url"]', url);
     }
 
     // Twitter tags
     updateMetaTag('meta[name="twitter:title"]', title);
     updateMetaTag('meta[name="twitter:description"]', description);
     updateMetaTag('meta[name="twitter:image"]', image);
 
     // Article specific tags
     if (type === 'article') {
       if (publishedTime) {
         updateMetaTag('meta[property="article:published_time"]', publishedTime);
       }
       if (modifiedTime) {
         updateMetaTag('meta[property="article:modified_time"]', modifiedTime);
       }
       if (author) {
         updateMetaTag('meta[property="article:author"]', author);
       }
     }
 
     // Robots
     if (noIndex) {
       updateMetaTag('meta[name="robots"]', 'noindex, nofollow');
     }
 
     // Cleanup function to reset title on unmount
     return () => {
      document.title = 'Livreur Autour de Moi - Trouvez un livreur près de chez vous';
     };
   }, [title, description, image, url, type, publishedTime, modifiedTime, author, noIndex]);
 
   return null;
 };
 
 export default SEO;