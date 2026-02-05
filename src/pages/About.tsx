 import { LanguageProvider, useLanguage } from '@/contexts/LanguageContext';
 import Header from '@/components/Header';
 import Footer from '@/components/Footer';
 import SEO from '@/components/SEO';
 import { ArrowLeft, Users, Target, Heart } from 'lucide-react';
 import { Link } from 'react-router-dom';
 
 const AboutContent = () => {
   const { language } = useLanguage();
   const isArabic = language === 'ar';
 
   const content = {
     title: isArabic ? 'من نحن' : 'À propos',
     subtitle: isArabic 
        ? 'منصة Livreur Autour de Moi تربط بين العملاء وعمال التوصيل المحليين في المغرب'
        : 'Livreur Autour de Moi connecte les clients aux livreurs locaux au Maroc',
     back: isArabic ? 'العودة للرئيسية' : 'Retour à l\'accueil',
     mission: {
       title: isArabic ? 'مهمتنا' : 'Notre Mission',
       description: isArabic 
         ? 'تسهيل التوصيل المحلي من خلال ربط العملاء بعمال التوصيل الموثوقين في مدنهم. نحن نؤمن بأن الخدمة المحلية هي الأسرع والأكثر موثوقية.'
         : 'Faciliter la livraison locale en connectant les clients avec des livreurs de confiance dans leurs villes. Nous croyons que le service local est le plus rapide et le plus fiable.'
     },
     vision: {
       title: isArabic ? 'رؤيتنا' : 'Notre Vision',
       description: isArabic 
         ? 'أن نصبح المنصة الرائدة للتوصيل المحلي في المغرب، مع تغطية جميع المدن وتوفير فرص عمل لآلاف عمال التوصيل.'
         : 'Devenir la plateforme de référence pour la livraison locale au Maroc, en couvrant toutes les villes et en offrant des opportunités à des milliers de livreurs.'
     },
     values: {
       title: isArabic ? 'قيمنا' : 'Nos Valeurs',
       description: isArabic 
         ? 'الثقة، السرعة، والقرب. نحن نعمل على بناء مجتمع من عمال التوصيل المحترفين الذين يقدمون خدمة ممتازة.'
         : 'Confiance, rapidité et proximité. Nous travaillons à construire une communauté de livreurs professionnels qui offrent un service excellent.'
     }
   };
 
   return (
     <div className="min-h-screen bg-background" dir={isArabic ? 'rtl' : 'ltr'}>
       <SEO 
        title={isArabic ? 'من نحن - Livreur Autour de Moi' : 'À propos - Livreur Autour de Moi'}
         description={content.subtitle}
         url="https://livereur.lovable.app/about"
       />
       <Header />
       <main className="pt-24 pb-16">
         <div className="container mx-auto px-4 max-w-4xl">
           <Link 
             to="/" 
             className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors"
           >
             <ArrowLeft className="w-4 h-4" />
             {content.back}
           </Link>
 
           <div className="text-center mb-12">
             <h1 className="text-4xl font-bold text-foreground mb-4">
               {content.title}
             </h1>
             <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
               {content.subtitle}
             </p>
           </div>
 
           <div className="grid md:grid-cols-3 gap-8 mt-12">
             <article className="bg-card rounded-xl p-6 shadow-sm border">
               <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                 <Target className="w-6 h-6 text-primary" />
               </div>
               <h2 className="text-xl font-semibold text-foreground mb-3">
                 {content.mission.title}
               </h2>
               <p className="text-muted-foreground leading-relaxed">
                 {content.mission.description}
               </p>
             </article>
 
             <article className="bg-card rounded-xl p-6 shadow-sm border">
               <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                 <Users className="w-6 h-6 text-primary" />
               </div>
               <h2 className="text-xl font-semibold text-foreground mb-3">
                 {content.vision.title}
               </h2>
               <p className="text-muted-foreground leading-relaxed">
                 {content.vision.description}
               </p>
             </article>
 
             <article className="bg-card rounded-xl p-6 shadow-sm border">
               <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                 <Heart className="w-6 h-6 text-primary" />
               </div>
               <h2 className="text-xl font-semibold text-foreground mb-3">
                 {content.values.title}
               </h2>
               <p className="text-muted-foreground leading-relaxed">
                 {content.values.description}
               </p>
             </article>
           </div>
         </div>
       </main>
       <Footer />
     </div>
   );
 };
 
 const About = () => {
   return (
     <LanguageProvider>
       <AboutContent />
     </LanguageProvider>
   );
 };
 
 export default About;