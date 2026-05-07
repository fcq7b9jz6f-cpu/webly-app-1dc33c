import React from 'react';
import { Link } from 'react-router-dom';
import { ui } from '../lib/theme';
import { ArrowLeft, ChevronsDown, Music, Film, Mic, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const ArabicTypographyHeader = ({ title, subtitle }) => (
  <div className="text-center mb-16">
    <h2 className={`${ui.h2} text-[var(--accent-1)]`}>{title}</h2>
    <p className={`text-xl sm:text-2xl ${ui.arabicText} text-[var(--text-muted)] mt-4 max-w-3xl mx-auto`}>{subtitle}</p>
  </div>
);

const FossilEffectCard = ({ icon, title, children, delay = 0 }) => (
    <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay }}
        viewport={{ once: true }}
        className={`${ui.card} ${ui.cardHover} text-center`}
    >
        <div className="flex justify-center mb-4">
            <div className="p-4 bg-[var(--surface-2)] rounded-full border border-[var(--border)]">
                {icon}
            </div>
        </div>
        <h3 className={`${ui.h3} mb-3`}>{title}</h3>
        <p className={`${ui.arabicText} text-sm`}>{children}</p>
    </motion.div>
);

const Home = () => {

  const heroImage = "https://images.pexels.com/photos/29895393/pexels-photo-29895393.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center text-white text-center"
        style={{
            backgroundImage: `url('${heroImage}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
        <div className="relative z-10 px-4">
            <motion.h1 
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="text-5xl sm:text-7xl lg:text-8xl font-black font-cairo tracking-tight uppercase">
                <span className="text-[var(--accent-3)]">كوكب</span> <span className="text-[var(--accent-1)]">الشرق</span>
            </motion.h1>
            <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="mt-6 text-xl sm:text-2xl max-w-3xl mx-auto text-[var(--text-muted)] font-cairo"
            >
                صوت مصر الخالد وسيدة الغناء العربي التي وحدت الوجدان من المحيط إلى الخليج.
            </motion.p>
            <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
                <Link to="/discography" className={`${ui.btnPrimary}`}>
                    استمع للأرشيف 
                    <Music className="inline-block"/>
                </Link>
                <Link to="/legacy" className={`${ui.btnGhost}`}>
                    اكتشف المسيرة 
                     <ArrowLeft className="inline-block"/>
                </Link>
            </motion.div>
        </div>
         <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
            <ChevronsDown className="w-8 h-8 text-[var(--accent-1)] animate-bounce" />
        </motion.div>
      </section>

      {/* Intro Section */}
      <section className={`${ui.section} bg-[var(--surface)]`}>
        <div className={`${ui.container}`}>
            <ArabicTypographyHeader 
                title="سيرة أمة في صوت"
                subtitle="لم تكن أم كلثوم مجرد مطربة، بل كانت رمزًا ثقافيًا وحضاريًا، سفيرة للفن العربي الأصيل، وجزءًا لا يتجزء من تاريخ مصر الحديث ونضالها الوطني. صوتها الذي صدح لأكثر من نصف قرن، شكل وعي أجيال بأكملها."
            />
            <div className="grid md:grid-cols-2 gap-8 items-center mt-16">
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className={`${ui.ornateBorder}`}
                >
                    <img src="https://raw.githubusercontent.com/msmtr/kawkab-site/main/assets/om-kalthoum-2.jpg" alt="أم كلثوم" className="rounded-md w-full h-auto" />
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <div className={`${ui.arabicText} mb-6`}>
                        وُلدت فاطمة إبراهيم السيد البلتاجي، المعروفة بأم كلثوم، في قرية طماي الزهايرة بمحافظة الدقهلية. منذ طفولتها المبكرة، أظهرت موهبة فذة في الغناء، حيث كانت تتلو القرآن الكريم والتواشيح الدينية. انتقلت إلى القاهرة في عشرينيات القرن الماضي، وهناك بدأت رحلتها الأسطورية التي غيرت وجه الموسيقى العربية إلى الأبد.
                    </div>
                    <div className={`${ui.arabicText}`}>
                        تعاونت مع ألمع الشعراء والملحنين، من أحمد رامي وبيرم التونسي إلى رياض السنباطي ومحمد عبد الوهاب وبليغ حمدي، مقدمةً أعمالاً خالدة مثل "الأطلال"، "إنت عمري"، و"سيرة الحب". كانت حفلاتها الشهرية مساء كل أول خميس من الشهر، حدثًا ينتظره العالم العربي بأسره.
                    </div>
                    <Link to="/legacy" className={`mt-8 ${ui.btnGhost}`}>
                        اقرأ المزيد عن مسيرتها <ArrowLeft className="inline-block"/>
                    </Link>
                </motion.div>
            </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className={`${ui.section}`}>
        <div className={`${ui.container}`}>
            <ArabicTypographyHeader 
                title="إرث فني لا يضاهى"
                subtitle="استكشف جوانب مختلفة من مسيرة كوكب الشرق، من أغانيها الخالدة وأفلامها السينمائية إلى الجوائز التي نالتها اعترافًا بموهبتها الاستثنائية."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <FossilEffectCard icon={<Mic size={32} className="text-[var(--accent-1)]" />} title="أغاني خالدة" delay={0}>
                    مكتبة تضم مئات الأغاني والقصائد التي شكلت ذروة الطرب العربي، من الطقاطيق القصيرة إلى القصائد الملحمية التي تتجاوز الساعة.
                </FossilEffectCard>
                <FossilEffectCard icon={<Film size={32} className="text-[var(--accent-1)]" />} title="السينما الكلثومية" delay={0.2}>
                    شاركت في 6 أفلام سينمائية بين عامي 1936 و 1947، قدمت فيها أشهر أغانيها وتركت بصمة مميزة في تاريخ السينما الغنائية العربية.
                </FossilEffectCard>
                <FossilEffectCard icon={<Award size={32} className="text-[var(--accent-1)]" />} title="أوسمة وتكريمات" delay={0.4}>
                    نالت أعلى الأوسمة من ملوك ورؤساء الدول العربية، بما في ذلك قلادة النيل العظمى، ووسام الاستحقاق من الدرجة الأولى.
                </FossilEffectCard>
                 <FossilEffectCard icon={<Music size={32} className="text-[var(--accent-1)]" />} title="حفلات أسطورية" delay={0.6}>
                    كانت حفلاتها الشهرية حدثًا ثقافيًا واجتماعيًا بارزًا. وأحيت حفلات تاريخية في باريس ومدن عربية لدعم المجهود الحربي.
                </FossilEffectCard>
            </div>
        </div>
      </section>

      {/* CTA Section */}
       <section className={`${ui.section} bg-[var(--surface-2)]`}>
        <div className={`${ui.container} text-center ${ui.ornateBorder} border-[var(--accent-2)]`}>
             <ArabicTypographyHeader 
                title="اكتشف الأرشيف الكامل"
                subtitle="اغمر حواسك في عالم أم كلثوم. تصفح الأرشيف الغنائي الكامل، شاهد لقطات نادرة من أفلامها، واستكشف مسيرتها الفنية بالتفصيل."
            />
            <div className="mt-8">
                <Link to="/discography" className={`${ui.btnPrimary} text-lg`}>
                   اذهب إلى الأرشيف الغنائي <Music className="inline-block"/>
                </Link>
            </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
