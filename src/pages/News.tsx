 import { LanguageProvider, useLanguage } from '@/contexts/LanguageContext';
 import Header from '@/components/Header';
 import Footer from '@/components/Footer';
 import { useArticles } from '@/hooks/useArticles';
 import { Card, CardContent, CardHeader } from '@/components/ui/card';
 import { Skeleton } from '@/components/ui/skeleton';
 import { Calendar, ArrowLeft } from 'lucide-react';
 import { Link } from 'react-router-dom';
 import { format } from 'date-fns';
 import { fr, ar } from 'date-fns/locale';
 import SEO from '@/components/SEO';
 
 const NewsContent = () => {
   const { language, t } = useLanguage();
   const { data: articles, isLoading } = useArticles(true);
   const isArabic = language === 'ar';
 
   const formatDate = (date: string) => {
     return format(new Date(date), 'dd MMMM yyyy', { 
       locale: isArabic ? ar : fr 
     });
   };
 
   return (
     <div className="min-h-screen bg-background">
        <SEO 
         title={isArabic ? 'الأخبار والمستجدات - Livreur Autour de Moi' : 'Nouveautés - Livreur Autour de Moi'}
          description={isArabic 
           ? 'اكتشف آخر الأخبار والتحديثات من منصة Livreur Autour de Moi للتوصيل في المغرب'
           : 'Découvrez les dernières actualités et mises à jour de Livreur Autour de Moi, votre plateforme de livraison au Maroc'
          }
          url="https://livereur.lovable.app/news"
        />
       <Header />
       <main className="pt-24 pb-16">
         <div className="container mx-auto px-4">
           {/* Back link */}
           <Link 
             to="/" 
             className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors"
           >
             <ArrowLeft className="w-4 h-4" />
             {isArabic ? 'العودة للرئيسية' : 'Retour à l\'accueil'}
           </Link>
 
           {/* Title */}
           <div className="text-center mb-12">
             <h1 className="text-4xl font-bold text-foreground mb-4">
               {isArabic ? 'الأخبار والمستجدات' : 'Nouveautés'}
             </h1>
             <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
               {isArabic 
                 ? 'اكتشف آخر الأخبار والتحديثات من منصتنا'
                 : 'Découvrez les dernières actualités et mises à jour de notre plateforme'
               }
             </p>
           </div>
 
           {/* Articles Grid */}
           {isLoading ? (
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
               {[1, 2, 3].map((i) => (
                 <Card key={i} className="overflow-hidden">
                   <Skeleton className="h-48 w-full" />
                   <CardHeader>
                     <Skeleton className="h-6 w-3/4" />
                     <Skeleton className="h-4 w-1/2 mt-2" />
                   </CardHeader>
                   <CardContent>
                     <Skeleton className="h-4 w-full" />
                     <Skeleton className="h-4 w-4/5 mt-2" />
                   </CardContent>
                 </Card>
               ))}
             </div>
           ) : articles && articles.length > 0 ? (
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
               {articles.map((article) => (
                 <Link key={article.id} to={`/news/${article.id}`}>
                   <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
                     {article.image_url && (
                       <div className="aspect-video overflow-hidden">
                         <img 
                           src={article.image_url} 
                           alt={isArabic ? article.title_ar || article.title : article.title}
                           className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                         />
                       </div>
                     )}
                     <CardHeader>
                       <h2 className="text-xl font-semibold text-foreground line-clamp-2">
                         {isArabic ? article.title_ar || article.title : article.title}
                       </h2>
                       <div className="flex items-center gap-2 text-sm text-muted-foreground">
                         <Calendar className="w-4 h-4" />
                         {article.published_at && formatDate(article.published_at)}
                       </div>
                     </CardHeader>
                     <CardContent>
                       <p className="text-muted-foreground line-clamp-3">
                         {isArabic 
                           ? article.excerpt_ar || article.excerpt || article.content_ar || article.content
                           : article.excerpt || article.content
                         }
                       </p>
                     </CardContent>
                   </Card>
                 </Link>
               ))}
             </div>
           ) : (
             <div className="text-center py-16">
               <p className="text-muted-foreground text-lg">
                 {isArabic ? 'لا توجد مقالات حالياً' : 'Aucun article pour le moment'}
               </p>
             </div>
           )}
         </div>
       </main>
       <Footer />
     </div>
   );
 };
 
 const News = () => {
   return (
     <LanguageProvider>
       <NewsContent />
     </LanguageProvider>
   );
 };
 
 export default News;