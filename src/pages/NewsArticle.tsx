 import { LanguageProvider, useLanguage } from '@/contexts/LanguageContext';
 import Header from '@/components/Header';
 import Footer from '@/components/Footer';
 import { useArticle } from '@/hooks/useArticles';
 import { useParams, Link } from 'react-router-dom';
 import { Skeleton } from '@/components/ui/skeleton';
 import { Calendar, ArrowLeft } from 'lucide-react';
 import { format } from 'date-fns';
 import { fr, ar } from 'date-fns/locale';
 import SEO from '@/components/SEO';
 import ArticleJsonLd from '@/components/ArticleJsonLd';
 
 const NewsArticleContent = () => {
   const { id } = useParams<{ id: string }>();
   const { language } = useLanguage();
   const { data: article, isLoading } = useArticle(id || '');
   const isArabic = language === 'ar';
 
   const formatDate = (date: string) => {
     return format(new Date(date), 'dd MMMM yyyy', { 
       locale: isArabic ? ar : fr 
     });
   };
 
   if (isLoading) {
     return (
       <div className="min-h-screen bg-background">
         <Header />
         <main className="pt-24 pb-16">
           <div className="container mx-auto px-4 max-w-4xl">
             <Skeleton className="h-8 w-32 mb-8" />
             <Skeleton className="h-12 w-3/4 mb-4" />
             <Skeleton className="h-6 w-48 mb-8" />
             <Skeleton className="h-64 w-full mb-8" />
             <Skeleton className="h-4 w-full mb-2" />
             <Skeleton className="h-4 w-full mb-2" />
             <Skeleton className="h-4 w-3/4" />
           </div>
         </main>
         <Footer />
       </div>
     );
   }
 
   if (!article) {
     return (
       <div className="min-h-screen bg-background">
        <SEO 
          title={isArabic ? 'المقال غير موجود - Livreur Autour de Moi' : 'Article non trouvé - Livreur Autour de Moi'}
          description={isArabic ? 'المقال الذي تبحث عنه غير موجود' : 'L\'article que vous recherchez n\'existe pas'}
          noIndex={true}
        />
         <Header />
         <main className="pt-24 pb-16">
           <div className="container mx-auto px-4 text-center">
             <h1 className="text-2xl font-bold text-foreground mb-4">
               {isArabic ? 'المقال غير موجود' : 'Article non trouvé'}
             </h1>
             <Link to="/news" className="text-primary hover:underline">
               {isArabic ? 'العودة للأخبار' : 'Retour aux actualités'}
             </Link>
           </div>
         </main>
         <Footer />
       </div>
     );
   }
 
   const title = isArabic ? article.title_ar || article.title : article.title;
   const content = isArabic ? article.content_ar || article.content : article.content;
   const excerpt = content.substring(0, 160).replace(/\s+/g, ' ').trim() + '...';
   const articleUrl = `https://livereur.lovable.app/news/${article.id}`;
 
   return (
     <div className="min-h-screen bg-background">
      <SEO 
       title={`${title} - Livreur Autour de Moi`}
        description={excerpt}
        image={article.image_url || undefined}
        url={articleUrl}
        type="article"
        publishedTime={article.published_at || article.created_at}
        modifiedTime={article.updated_at}
      />
      <ArticleJsonLd
        title={title}
        description={excerpt}
        image={article.image_url || undefined}
        datePublished={article.published_at || article.created_at}
        dateModified={article.updated_at}
        url={articleUrl}
      />
       <Header />
       <main className="pt-24 pb-16">
         <div className="container mx-auto px-4 max-w-4xl">
           {/* Back link */}
           <Link 
             to="/news" 
             className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors"
           >
             <ArrowLeft className="w-4 h-4" />
             {isArabic ? 'العودة للأخبار' : 'Retour aux actualités'}
           </Link>
 
           {/* Title */}
           <h1 className="text-4xl font-bold text-foreground mb-4">
             {title}
           </h1>
 
           {/* Date */}
           <div className="flex items-center gap-2 text-muted-foreground mb-8">
             <Calendar className="w-5 h-5" />
             {article.published_at && formatDate(article.published_at)}
           </div>
 
           {/* Image */}
           {article.image_url && (
             <div className="aspect-video overflow-hidden rounded-xl mb-8">
               <img 
                 src={article.image_url} 
                 alt={title}
                 className="w-full h-full object-cover"
               />
             </div>
           )}
 
           {/* Content */}
           <div className="prose prose-lg max-w-none dark:prose-invert">
             <p className="text-foreground whitespace-pre-wrap leading-relaxed">
               {content}
             </p>
           </div>
         </div>
       </main>
       <Footer />
     </div>
   );
 };
 
 const NewsArticle = () => {
   return (
     <LanguageProvider>
       <NewsArticleContent />
     </LanguageProvider>
   );
 };
 
 export default NewsArticle;