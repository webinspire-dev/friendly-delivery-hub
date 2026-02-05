 import { LanguageProvider, useLanguage } from '@/contexts/LanguageContext';
 import Header from '@/components/Header';
 import Footer from '@/components/Footer';
 import SEO from '@/components/SEO';
 import { ArrowLeft } from 'lucide-react';
 import { Link } from 'react-router-dom';
 
 const TermsContent = () => {
   const { language } = useLanguage();
   const isArabic = language === 'ar';
 
   const content = {
     title: isArabic ? 'الشروط والأحكام' : 'Conditions Générales d\'Utilisation',
     back: isArabic ? 'العودة للرئيسية' : 'Retour à l\'accueil',
     lastUpdate: isArabic ? 'آخر تحديث: فبراير 2025' : 'Dernière mise à jour : Février 2025',
     sections: [
       {
         title: isArabic ? '1. قبول الشروط' : '1. Acceptation des conditions',
         content: isArabic 
            ? 'باستخدام منصة Livreur Autour de Moi، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط، يرجى عدم استخدام خدماتنا.'
            : 'En utilisant la plateforme Livreur Autour de Moi, vous acceptez d\'être lié par ces conditions générales d\'utilisation. Si vous n\'acceptez pas une partie de ces conditions, veuillez ne pas utiliser nos services.'
       },
       {
         title: isArabic ? '2. وصف الخدمة' : '2. Description du service',
         content: isArabic 
            ? 'Livreur Autour de Moi هي منصة تربط بين العملاء وعمال التوصيل المستقلين. نحن لا نوظف عمال التوصيل مباشرة، بل نوفر منصة للتواصل بين الطرفين.'
            : 'Livreur Autour de Moi est une plateforme de mise en relation entre clients et livreurs indépendants. Nous n\'employons pas directement les livreurs, mais fournissons une plateforme de connexion entre les parties.'
       },
       {
         title: isArabic ? '3. التسجيل والحساب' : '3. Inscription et compte',
         content: isArabic 
           ? 'لاستخدام خدماتنا كعامل توصيل، يجب عليك إنشاء حساب وتقديم معلومات دقيقة وكاملة. أنت مسؤول عن الحفاظ على سرية بيانات حسابك.'
           : 'Pour utiliser nos services en tant que livreur, vous devez créer un compte et fournir des informations exactes et complètes. Vous êtes responsable de la confidentialité de vos identifiants de compte.'
       },
       {
         title: isArabic ? '4. المسؤولية' : '4. Responsabilité',
         content: isArabic 
            ? 'Livreur Autour de Moi ليست مسؤولة عن أي نزاعات بين العملاء وعمال التوصيل. نحن نوفر فقط منصة للتواصل ولا نضمن جودة الخدمات المقدمة.'
            : 'Livreur Autour de Moi n\'est pas responsable des litiges entre clients et livreurs. Nous fournissons uniquement une plateforme de mise en relation et ne garantissons pas la qualité des services fournis.'
       },
       {
         title: isArabic ? '5. حماية البيانات' : '5. Protection des données',
         content: isArabic 
           ? 'نحن نحترم خصوصيتك ونحمي بياناتك الشخصية وفقاً للقوانين المعمول بها. لمزيد من المعلومات، يرجى الاطلاع على سياسة الخصوصية الخاصة بنا.'
           : 'Nous respectons votre vie privée et protégeons vos données personnelles conformément aux lois en vigueur. Pour plus d\'informations, veuillez consulter notre politique de confidentialité.'
       },
       {
         title: isArabic ? '6. التعديلات' : '6. Modifications',
         content: isArabic 
           ? 'نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم إخطارك بأي تغييرات جوهرية عبر المنصة أو البريد الإلكتروني.'
           : 'Nous nous réservons le droit de modifier ces conditions à tout moment. Vous serez informé de tout changement significatif via la plateforme ou par email.'
       },
       {
         title: isArabic ? '7. القانون المعمول به' : '7. Loi applicable',
         content: isArabic 
           ? 'تخضع هذه الشروط للقانون المغربي. أي نزاع سيتم حله أمام المحاكم المختصة في المغرب.'
           : 'Ces conditions sont régies par la loi marocaine. Tout litige sera résolu devant les tribunaux compétents du Maroc.'
       }
     ]
   };
 
   return (
     <div className="min-h-screen bg-background" dir={isArabic ? 'rtl' : 'ltr'}>
       <SEO 
        title={isArabic ? 'الشروط والأحكام - Livreur Autour de Moi' : 'Conditions Générales - Livreur Autour de Moi'}
         description={isArabic 
          ? 'الشروط والأحكام لاستخدام منصة Livreur Autour de Moi للتوصيل في المغرب'
          : 'Conditions générales d\'utilisation de la plateforme Livreur Autour de Moi au Maroc'
         }
         url="https://livereur.lovable.app/terms"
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
 
           <div className="mb-12">
             <h1 className="text-4xl font-bold text-foreground mb-4">
               {content.title}
             </h1>
             <p className="text-muted-foreground">
               {content.lastUpdate}
             </p>
           </div>
 
           <div className="prose prose-lg max-w-none dark:prose-invert">
             {content.sections.map((section, index) => (
               <section key={index} className="mb-8">
                 <h2 className="text-xl font-semibold text-foreground mb-3">
                   {section.title}
                 </h2>
                 <p className="text-muted-foreground leading-relaxed">
                   {section.content}
                 </p>
               </section>
             ))}
           </div>
         </div>
       </main>
       <Footer />
     </div>
   );
 };
 
 const Terms = () => {
   return (
     <LanguageProvider>
       <TermsContent />
     </LanguageProvider>
   );
 };
 
 export default Terms;