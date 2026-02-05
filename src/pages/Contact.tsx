 import { LanguageProvider, useLanguage } from '@/contexts/LanguageContext';
 import Header from '@/components/Header';
 import Footer from '@/components/Footer';
 import SEO from '@/components/SEO';
 import { ArrowLeft, Mail, Phone, MapPin } from 'lucide-react';
 import { Link } from 'react-router-dom';
 import { Button } from '@/components/ui/button';
 import { Input } from '@/components/ui/input';
 import { Textarea } from '@/components/ui/textarea';
 import { Label } from '@/components/ui/label';
 import { useState } from 'react';
 import { useToast } from '@/hooks/use-toast';
 import { z } from 'zod';
 
 const ContactContent = () => {
   const { language } = useLanguage();
   const isArabic = language === 'ar';
   const { toast } = useToast();
   const [isSubmitting, setIsSubmitting] = useState(false);
   const [errors, setErrors] = useState<Record<string, string>>({});
 
   const content = {
     title: isArabic ? 'اتصل بنا' : 'Contactez-nous',
     subtitle: isArabic 
       ? 'نحن هنا للإجابة على أسئلتكم ومساعدتكم'
       : 'Nous sommes là pour répondre à vos questions',
     back: isArabic ? 'العودة للرئيسية' : 'Retour à l\'accueil',
     form: {
       name: isArabic ? 'الاسم الكامل' : 'Nom complet',
       email: isArabic ? 'البريد الإلكتروني' : 'Email',
       subject: isArabic ? 'الموضوع' : 'Sujet',
       message: isArabic ? 'الرسالة' : 'Message',
       submit: isArabic ? 'إرسال' : 'Envoyer',
       sending: isArabic ? 'جاري الإرسال...' : 'Envoi en cours...',
     },
     contact: {
        email: 'contact@livreurautourdemoi.ma',
       phone: '+212 5XX-XXXXXX',
       address: isArabic ? 'المغرب' : 'Maroc',
     },
     validation: {
       nameRequired: isArabic ? 'الاسم مطلوب' : 'Le nom est requis',
       nameMax: isArabic ? 'الاسم طويل جداً' : 'Le nom est trop long',
       emailRequired: isArabic ? 'البريد الإلكتروني مطلوب' : 'L\'email est requis',
       emailInvalid: isArabic ? 'البريد الإلكتروني غير صالح' : 'Email invalide',
       subjectRequired: isArabic ? 'الموضوع مطلوب' : 'Le sujet est requis',
       messageRequired: isArabic ? 'الرسالة مطلوبة' : 'Le message est requis',
       messageMax: isArabic ? 'الرسالة طويلة جداً' : 'Le message est trop long',
     },
     success: isArabic ? 'تم إرسال رسالتك بنجاح!' : 'Votre message a été envoyé avec succès!',
   };
 
   const contactSchema = z.object({
     name: z.string().trim().min(1, content.validation.nameRequired).max(100, content.validation.nameMax),
     email: z.string().trim().min(1, content.validation.emailRequired).email(content.validation.emailInvalid),
     subject: z.string().trim().min(1, content.validation.subjectRequired).max(200),
     message: z.string().trim().min(1, content.validation.messageRequired).max(2000, content.validation.messageMax),
   });
 
   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
     e.preventDefault();
     setErrors({});
     
     const formData = new FormData(e.currentTarget);
     const data = {
       name: formData.get('name') as string,
       email: formData.get('email') as string,
       subject: formData.get('subject') as string,
       message: formData.get('message') as string,
     };
 
     const result = contactSchema.safeParse(data);
     if (!result.success) {
       const fieldErrors: Record<string, string> = {};
       result.error.errors.forEach((err) => {
         if (err.path[0]) {
           fieldErrors[err.path[0] as string] = err.message;
         }
       });
       setErrors(fieldErrors);
       return;
     }
 
     setIsSubmitting(true);
     
     // Simulate sending - in production, this would call an edge function
     await new Promise(resolve => setTimeout(resolve, 1000));
     
     toast({
       title: content.success,
     });
     
     (e.target as HTMLFormElement).reset();
     setIsSubmitting(false);
   };
 
   return (
     <div className="min-h-screen bg-background" dir={isArabic ? 'rtl' : 'ltr'}>
       <SEO 
        title={isArabic ? 'اتصل بنا - Livreur Autour de Moi' : 'Contact - Livreur Autour de Moi'}
         description={content.subtitle}
         url="https://livereur.lovable.app/contact"
       />
       <Header />
       <main className="pt-24 pb-16">
         <div className="container mx-auto px-4 max-w-6xl">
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
 
           <div className="grid lg:grid-cols-2 gap-12">
             {/* Contact Form */}
             <div className="bg-card rounded-xl p-8 shadow-sm border">
               <form onSubmit={handleSubmit} className="space-y-6">
                 <div className="space-y-2">
                   <Label htmlFor="name">{content.form.name}</Label>
                   <Input 
                     id="name" 
                     name="name" 
                     maxLength={100}
                     className={errors.name ? 'border-destructive' : ''}
                   />
                   {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                 </div>
 
                 <div className="space-y-2">
                   <Label htmlFor="email">{content.form.email}</Label>
                   <Input 
                     id="email" 
                     name="email" 
                     type="email"
                     maxLength={255}
                     className={errors.email ? 'border-destructive' : ''}
                   />
                   {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                 </div>
 
                 <div className="space-y-2">
                   <Label htmlFor="subject">{content.form.subject}</Label>
                   <Input 
                     id="subject" 
                     name="subject"
                     maxLength={200}
                     className={errors.subject ? 'border-destructive' : ''}
                   />
                   {errors.subject && <p className="text-sm text-destructive">{errors.subject}</p>}
                 </div>
 
                 <div className="space-y-2">
                   <Label htmlFor="message">{content.form.message}</Label>
                   <Textarea 
                     id="message" 
                     name="message" 
                     rows={5}
                     maxLength={2000}
                     className={errors.message ? 'border-destructive' : ''}
                   />
                   {errors.message && <p className="text-sm text-destructive">{errors.message}</p>}
                 </div>
 
                 <Button type="submit" className="w-full" disabled={isSubmitting}>
                   {isSubmitting ? content.form.sending : content.form.submit}
                 </Button>
               </form>
             </div>
 
             {/* Contact Info */}
             <div className="space-y-8">
               <div className="bg-card rounded-xl p-6 shadow-sm border">
                 <div className="flex items-start gap-4">
                   <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                     <Mail className="w-6 h-6 text-primary" />
                   </div>
                   <div>
                     <h3 className="font-semibold text-foreground mb-1">Email</h3>
                     <a href={`mailto:${content.contact.email}`} className="text-muted-foreground hover:text-primary transition-colors">
                       {content.contact.email}
                     </a>
                   </div>
                 </div>
               </div>
 
               <div className="bg-card rounded-xl p-6 shadow-sm border">
                 <div className="flex items-start gap-4">
                   <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                     <Phone className="w-6 h-6 text-primary" />
                   </div>
                   <div>
                     <h3 className="font-semibold text-foreground mb-1">{isArabic ? 'الهاتف' : 'Téléphone'}</h3>
                     <p className="text-muted-foreground">{content.contact.phone}</p>
                   </div>
                 </div>
               </div>
 
               <div className="bg-card rounded-xl p-6 shadow-sm border">
                 <div className="flex items-start gap-4">
                   <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                     <MapPin className="w-6 h-6 text-primary" />
                   </div>
                   <div>
                     <h3 className="font-semibold text-foreground mb-1">{isArabic ? 'العنوان' : 'Adresse'}</h3>
                     <p className="text-muted-foreground">{content.contact.address}</p>
                   </div>
                 </div>
               </div>
             </div>
           </div>
         </div>
       </main>
       <Footer />
     </div>
   );
 };
 
 const Contact = () => {
   return (
     <LanguageProvider>
       <ContactContent />
     </LanguageProvider>
   );
 };
 
 export default Contact;