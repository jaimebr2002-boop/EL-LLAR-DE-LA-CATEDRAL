import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { useState, useEffect, useRef } from "react";
import { Utensils, Star, Award, MapPin, Phone, Facebook, Instagram, ChevronDown, Quote, Star as StarIcon, ChevronLeft, ChevronRight, Menu, X } from "lucide-react";

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" id="inicio">
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
        <img 
          className="w-full h-full object-cover object-center scale-110" 
          src="https://res.cloudinary.com/dfbsqy5ul/image/upload/v1773677417/elllardelacatedralov1_oj6ce7.jpg" 
          alt="Fachada del restaurante El Llar de la Catedral con vistas a la Catedral de Oviedo"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/45"></div>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ opacity }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center"
      >
        <motion.img 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          src="https://res.cloudinary.com/dfbsqy5ul/image/upload/v1773677416/31524871_206283430151674_3444984162790932480_n._xe67a7.jpg" 
          alt="Logo El Llar de la Catedral" 
          className="w-32 h-32 rounded-full object-cover border-2 border-gold mb-8 shadow-2xl"
          referrerPolicy="no-referrer"
        />
        <h1 className="font-serif italic text-5xl md:text-7xl text-gold mb-6 drop-shadow-lg">El Llar de la Catedral</h1>
        <p className="text-lg md:text-xl text-cream font-light tracking-widest uppercase mb-8">Cocina asturiana de calidad con vistas a la Catedral de Oviedo</p>
        
        <div className="flex justify-center gap-8 mb-8">
          <a href="https://www.facebook.com/elllardelacatedral/?locale=es_ES" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-background-dark/90 border border-gold/50 flex items-center justify-center text-gold hover:bg-gold hover:text-burgundy transition-all">
            <Facebook className="w-6 h-6" />
          </a>
          <a href="https://www.instagram.com/elllardelacatedral/?hl=es" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-background-dark/90 border border-gold/50 flex items-center justify-center text-gold hover:bg-gold hover:text-burgundy transition-all">
            <Instagram className="w-6 h-6" />
          </a>
        </div>

        <p className="hidden md:block text-cream/90 text-lg md:text-xl italic mb-10 max-w-2xl mx-auto leading-relaxed">
          “Una de las mejores opciones de Oviedo para disfrutar de la cocina asturiana de calidad, tanto en el menú del día como en platos de temporada.”
        </p>

        <motion.a 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="inline-flex items-center gap-2 border-b-2 border-gold pb-1 text-gold font-bold hover:text-cream hover:border-cream transition-all tracking-widest uppercase" 
          href="#la-carta"
        >
          Descubre nuestra carta
          <ChevronDown className="w-5 h-5" />
        </motion.a>
      </motion.div>
    </section>
  );
};

const About = () => (
  <section className="py-24 bg-background-dark text-slate-100" id="sobre-nosotros">
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="relative group"
      >
        <div className="absolute -top-4 -left-4 w-full h-full border border-gold/20 z-0"></div>
        <div className="relative z-10 overflow-hidden rounded-lg">
          <img 
            className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105" 
            src="https://res.cloudinary.com/dfbsqy5ul/image/upload/v1773677417/410097373_919324539644950_2731054808547324661_n_qhhylx.jpg" 
            alt="Interior del restaurante El Llar de la Catedral"
            referrerPolicy="no-referrer"
          />
        </div>
        {/* Guía Repsol Seal - Moved outside overflow-hidden for visibility */}
        <a 
          href="https://www.guiarepsol.com" 
          target="_blank" 
          rel="noopener noreferrer" 
          title="Ver en Guía Repsol"
          className="absolute top-6 right-6 z-30 flex items-center justify-center border border-gold/20 rounded-full shadow-2xl cursor-pointer"
        >
          <svg width="80" height="80" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
            <circle cx="40" cy="40" r="40" fill="#E30613" />
            <path d="M40 28 L44 38 L55 38 L46 45 L49 56 L40 49 L31 56 L34 45 L25 38 L36 38 Z" fill="white" />
            <text x="40" y="22" fill="white" fontSize="12" textAnchor="middle" fontFamily="sans-serif" fontWeight="bold">Solete</text>
            <text x="40" y="70" fill="white" fontSize="10" textAnchor="middle" fontFamily="sans-serif">Guia Repsol</text>
          </svg>
        </a>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="space-y-8"
      >
        <div className="inline-block border-l-4 border-primary pl-4">
          <h2 className="font-serif italic text-4xl text-gold">Sobre Nosotros</h2>
        </div>
        <p className="text-xl leading-relaxed text-slate-300 font-light italic">
          “Una de las mejores opciones de Oviedo para disfrutar de la cocina asturiana de calidad, tanto en el menú del día como en platos de temporada. Reconocido con Solete Guía Repsol, con unas vistas inmejorables a la Catedral de Oviedo y un ambiente acogedor.”
        </p>
        <div className="grid grid-cols-1 gap-6">
          <div className="flex items-start gap-4 p-6 bg-burgundy/30 rounded-lg border border-gold/10">
            <Award className="text-gold w-10 h-10 flex-shrink-0" />
            <div>
              <h3 className="text-gold font-bold text-lg uppercase tracking-wider">Mejores Callos al estilo Oviedo</h3>
              <p className="text-sm text-slate-400">Nuestra receta tradicional, premiada por su sabor y autenticidad.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-6 bg-burgundy/30 rounded-lg border border-gold/10">
            <Star className="text-gold w-10 h-10 flex-shrink-0" />
            <div>
              <h3 className="text-gold font-bold text-lg uppercase tracking-wider">Mejores Verdinas de España 2025</h3>
              <p className="text-sm text-slate-400">Reconocidas como la excelencia leguminosa de este año a nivel nacional.</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const menuData = {
  entrantes: [
    { name: "Croquetas de jamón", description: "Croquetas cremosas de jamón ibérico, crujientes por fuera y melosas por dentro", price: "9€" },
    { name: "Pulpo", description: "Pulpo a la brasa con cachelos, pimentón de la Vera y aceite de oliva virgen", price: "14€" },
    { name: "Tostas", description: "Selección de tostas de la casa con productos asturianos de temporada", price: "8€" },
    { name: "Menestra de verduras", description: "Verduras de temporada salteadas con jamón y huevo escalfado", price: "11€" },
    { name: "Ensalada de bonito", description: "Ensalada fresca con bonito del norte, tomate, cebolla y vinagreta de sidra", price: "12€" },
    { name: "Albóndigas de bonito", description: "Albóndigas de bonito del norte en salsa verde con almejas", price: "13€" },
  ],
  principales: [
    { name: "Fabada con bogavante", description: "Nuestra fabada tradicional asturiana con bogavante fresco del Cantábrico", price: "26€" },
    { name: "Fabas con bugre", description: "Fabas asturianas guisadas con bugre (cangrejo de río) al estilo tradicional", price: "22€" },
    { name: "Pote asturiano", description: "Pote de berzas con patata, fabes y compango asturiano", price: "16€" },
    { name: "Callos", description: "Callos a la asturiana con chorizo, morcilla y pimentón, cocinados a fuego lento", price: "15€" },
    { name: "Cachopo de pescado", description: "Cachopo relleno de merluza y gambas con salsa de mariscos", price: "19€" },
    { name: "Arroz con ternera", description: "Arroz meloso con ternera asturiana, setas de temporada y trufa", price: "18€" },
    { name: "Chuleta de ternera asturiana", description: "Chuleta de ternera asturiana madurada a la brasa, servida con pimientos asados", price: "28€" },
  ],
  postres: [
    { name: "Frixuelos", description: "Frixuelos asturianos rellenos de crema pastelera con azúcar y canela", price: "6€" },
    { name: "Leche frita", description: "Leche frita casera con canela y azúcar, crujiente por fuera y cremosa por dentro", price: "6€" },
    { name: "Torrijas", description: "Torrijas de brioche con miel de abeja asturiana y helado de vainilla", price: "7€" },
    { name: "Tarta de queso", description: "Tarta de queso asturiano horneada con mermelada de arándanos", price: "7€" },
    { name: "Arroz con leche", description: "Arroz con leche asturiano, receta tradicional de la casa, gratinado y cremoso", price: "6€" },
    { name: "Cremoso de limón", description: "Cremoso de limón con bizcocho de almendra y coulis de frutos rojos", price: "7€" },
  ]
};

const galleryImages = [
  "https://res.cloudinary.com/dfbsqy5ul/image/upload/v1773677417/348620042_816585056585566_4056689199882981749_n_htrh0c.jpg",
  "https://res.cloudinary.com/dfbsqy5ul/image/upload/v1773677417/315369364_659349398975800_1913941376723467343_n_yr6vkj.jpg",
  "https://res.cloudinary.com/dfbsqy5ul/image/upload/v1773677417/402556443_906518080925596_5643162183633826151_n_emhdao.jpg",
];

const Specialties = () => (
  <section className="py-24 bg-burgundy relative" id="la-carta">
    <div className="max-w-4xl mx-auto px-6">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-serif italic text-5xl text-gold mb-12 text-center"
      >
        La Carta
      </motion.h2>
      
      {Object.entries(menuData).map(([category, items], catIdx) => (
        <motion.div 
          key={category} 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: catIdx * 0.1 }}
          className="mb-12"
        >
          <h3 className="font-serif italic text-3xl text-gold mb-6 capitalize border-b border-gold/30 pb-2">{category}</h3>
          <div className="space-y-6">
            {items.map((item, index) => (
              <div key={index} className="flex justify-between items-start group">
                <div>
                  <h4 className="text-gold font-bold text-lg group-hover:translate-x-2 transition-transform duration-300">{item.name}</h4>
                  <p className="text-cream/70 text-sm">{item.description}</p>
                </div>
                <span className="text-gold font-bold text-lg ml-4">{item.price}</span>
              </div>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

const Gallery = () => (
  <section className="py-24 bg-background-dark" id="galeria">
    <div className="max-w-7xl mx-auto px-6">
      <motion.h2 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="font-serif italic text-5xl text-gold mb-12 text-center"
      >
        Nuestra Cocina
      </motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {galleryImages.map((image, index) => (
          <motion.div 
            key={index} 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="overflow-hidden rounded-lg"
          >
            <motion.img 
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.5 }}
              className="w-full h-80 object-cover" 
              src={image} 
              alt={`Plato ${index + 1}`}
              referrerPolicy="no-referrer"
            />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);


const reviews = [
  { name: "Juan Carlos R.", text: "Espectacular ubicación frente a la catedral. Los callos son de otro planeta, la atención exquisita. Volveremos sin duda." },
  { name: "María Fernández", text: "Las mejores verdinas que he probado en mi vida. Un sitio con alma y una cocina que respeta el producto asturiano." },
  { name: "Roberto T.", text: "Un imprescindible en Oviedo. Calidad gastronómica y vistas inmejorables. El Solete Repsol es más que merecido." },
  { name: "Elena G.", text: "Comida casera de verdad. El menú del día es excelente y las vistas son un regalo." },
  { name: "Carlos M.", text: "Trato inmejorable y comida exquisita. Los callos son obligatorios." },
  { name: "Ana P.", text: "Un lugar mágico en el centro de Oviedo. Las verdinas son espectaculares." },
  { name: "David S.", text: "Vistas increíbles y comida de 10. Muy recomendable para probar la auténtica cocina asturiana." },
  { name: "Lucía B.", text: "El mejor sitio para comer frente a la catedral. Todo riquísimo." },
  { name: "Javier L.", text: "Calidad y precio insuperables en pleno centro. Los postres también son caseros." },
  { name: "Sonia V.", text: "Ambiente acogedor y personal muy atento. Volveremos seguro." },
  { name: "Miguel A.", text: "Las vistas a la catedral mientras comes no tienen precio. Comida excelente." },
  { name: "Patricia F.", text: "Un descubrimiento fantástico. Los callos son los mejores que he probado." },
  { name: "Jorge R.", text: "Sitio auténtico con comida de calidad. Las verdinas son una delicia." },
  { name: "Marta H.", text: "Excelente atención y platos muy bien elaborados. Muy recomendable." },
  { name: "Luis D.", text: "Un clásico que nunca falla. Calidad asturiana en cada plato." }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % reviews.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-background-dark overflow-hidden" id="resenas">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif italic text-4xl text-gold">Lo que dicen nuestros comensales</h2>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative max-w-3xl mx-auto mb-16"
        >
          <div className="flex items-center justify-between absolute top-1/2 -translate-y-1/2 -left-4 -right-4 md:-left-12 md:-right-12 z-10">
            <button onClick={prev} className="p-2 rounded-full bg-gold/10 text-gold hover:bg-gold hover:text-burgundy transition-all">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button onClick={next} className="p-2 rounded-full bg-gold/10 text-gold hover:bg-gold hover:text-burgundy transition-all">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="min-h-[250px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div 
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="bg-burgundy/20 p-10 rounded-xl border border-gold/10 text-center w-full"
              >
                <div className="text-gold flex justify-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => <StarIcon key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="italic text-slate-200 text-xl mb-8 leading-relaxed">"{reviews[currentIndex].text}"</p>
                <p className="font-bold text-gold uppercase text-sm tracking-widest">— {reviews[currentIndex].name}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          
          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, idx) => (
              <button 
                key={idx} 
                onClick={() => setCurrentIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all ${idx === currentIndex ? 'bg-gold w-4' : 'bg-gold/30'}`}
              />
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-center gap-6"
        >
          <a 
            className="flex items-center justify-center gap-3 bg-white/5 border border-gold/30 px-8 py-4 rounded-lg hover:bg-gold hover:text-burgundy transition-all font-bold text-sm uppercase tracking-wider text-gold" 
            href="https://www.google.es/maps/place/El+Llar+de+la+Catedral/@43.3620984,-5.846815,17z/data=!4m17!1m8!3m7!1s0xd368cefb945e8eb:0x1fd16b42706a2071!8m2!3d43.3620945!4d-5.8442401!10e9!16s%2Fg%2F11c1w_bwhk!3m7!1s0xd368cefb945e8eb:0x1fd16b42706a2071!8m2!3d43.3620945!4d-5.8442401!9m1!1b1!16s%2Fg%2F11c1w_bwhk?hl=es&entry=ttu&g_ep=EgoyMDI2MDMxMS4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
          >
            <StarIcon className="w-5 h-5 fill-current" />
            Deja tu reseña en Google
          </a>
          <a 
            className="flex items-center justify-center gap-3 bg-white/5 border border-gold/30 px-8 py-4 rounded-lg hover:bg-gold hover:text-burgundy transition-all font-bold text-sm uppercase tracking-wider text-gold" 
            href="https://www.tripadvisor.es/UserReviewEdit-g187452-d11737944-El_Llar_de_la_Catedral-Oviedo_Asturias.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Award className="w-5 h-5" />
            Deja tu reseña en Tripadvisor
          </a>
        </motion.div>
      </div>
    </section>
  );
};

const VisitUs = () => (
  <section className="py-24 bg-burgundy/40 relative" id="visitanos">
    <div className="max-w-7xl mx-auto px-6">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="grid lg:grid-cols-2 gap-12 bg-background-dark/80 rounded-3xl overflow-hidden border border-gold/20 shadow-2xl"
      >
        <div className="p-12 flex flex-col justify-center space-y-8">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-serif italic text-4xl text-gold"
          >
            Visítanos
          </motion.h2>
          <p className="text-slate-300 text-lg">
            Reserva tu mesa y disfruta de nuestra cocina asturiana con vistas únicas a la Catedral de Oviedo.
          </p>
          <div className="space-y-6">
            <div className="flex items-start gap-4 text-gold">
              <MapPin className="w-6 h-6 mt-1 flex-shrink-0" />
              <div>
                <p className="text-gold font-bold uppercase text-xs tracking-widest mb-1">Dirección</p>
                <p className="text-slate-300">Plaza Alfonso II el Casto, 8, 33003 Oviedo, Asturias</p>
              </div>
            </div>
            <div className="flex items-start gap-4 text-gold">
              <Phone className="w-6 h-6 mt-1 flex-shrink-0" />
              <div>
                <p className="text-gold font-bold uppercase text-xs tracking-widest mb-1">Teléfono de Reservas</p>
                <a className="text-slate-300 hover:text-gold transition-colors text-xl font-bold" href="tel:984104270">984 10 42 70</a>
              </div>
            </div>
            <div className="flex items-start gap-4 text-gold">
              <Utensils className="w-6 h-6 mt-1 flex-shrink-0" />
              <div>
                <p className="text-gold font-bold uppercase text-xs tracking-widest mb-1">Horario de Apertura</p>
                <p className="text-slate-300">Lunes - Domingo: 10:00 - 00:00</p>
              </div>
            </div>
          </div>
          <motion.a 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href="tel:984104270"
            className="w-full bg-primary text-white text-center py-5 rounded-xl font-black text-xl uppercase tracking-[0.2em] shadow-2xl hover:bg-primary/80 transition-all flex items-center justify-center gap-4"
          >
            <Phone className="w-6 h-6" />
            RESERVAR MESA
          </motion.a>
        </div>
        <div className="h-[500px] lg:h-auto min-h-[400px] relative">
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d940!2d-5.8442401!3d43.3620945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd368cefb945e8eb%3A0x1fd16b42706a2071!2sEl+Llar+de+la+Catedral!5e0!3m2!1ses!2ses!4v1710000000002" width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
        </div>
      </motion.div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-background-dark py-16 border-t border-gold/10">
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
      <div className="col-span-1 md:col-span-2 space-y-6">
        <div className="flex items-center gap-2">
          <Utensils className="text-gold w-8 h-8" />
          <span className="font-serif italic text-2xl text-gold">El Llar de la Catedral</span>
        </div>
        <p className="text-slate-400 max-w-sm">
          Tradición asturiana en el corazón de Oviedo, justo frente a la grandiosidad de nuestra Catedral. 
          Cocina con alma y productos de la tierra.
        </p>
        <div className="flex gap-6">
          <a href="https://www.facebook.com/elllardelacatedral/?locale=es_ES" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gold/10 flex items-center justify-center rounded-lg text-gold hover:bg-gold hover:text-burgundy transition-colors">
            <Facebook className="w-5 h-5" />
          </a>
          <a href="https://www.instagram.com/elllardelacatedral/?hl=es" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gold/10 flex items-center justify-center rounded-lg text-gold hover:bg-gold hover:text-burgundy transition-colors">
            <Instagram className="w-5 h-5" />
          </a>
        </div>
      </div>
      <div className="space-y-4">
        <h4 className="font-serif italic text-xl text-gold mb-6">Contacto</h4>
        <p className="text-sm text-slate-400 leading-6">
          Plaza Alfonso II el Casto, 8<br />
          33003 Oviedo, Asturias
        </p>
        <p className="text-sm text-slate-400">
          <a className="hover:text-gold transition-colors" href="tel:984104270">984 10 42 70</a>
        </p>
        <a 
          href="https://www.google.es/maps/place/El+Llar+de+la+Catedral/@43.3620945,-5.8442401,17z" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-xs text-gold hover:underline uppercase tracking-widest"
        >
          Ver en Google Maps
        </a>
      </div>
      <div className="space-y-4">
        <h4 className="font-serif italic text-xl text-gold mb-6">Horario</h4>
        <ul className="text-sm text-slate-400 space-y-2">
          <li className="flex justify-between"><span>Lun - Dom:</span> <span>10:00 - 00:00</span></li>
          <li className="pt-4 italic text-gold/80">* Consultar festivos en nuestras redes sociales</li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-gold/5 text-center text-xs text-slate-500 uppercase tracking-widest">
      © 2026 El Llar de la Catedral. Sabor Asturiano con Vistas.
    </div>
  </footer>
);

export default function App() {
  const scrollToSection = (id: string) => {
    setTimeout(() => {
      document.querySelector(`#${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
  };

  const Navbar = ({ scrollToSection }: { scrollToSection: (id: string) => void }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
      { name: "Inicio", id: "inicio" },
      { name: "Sobre Nosotros", id: "sobre-nosotros" },
      { name: "La Carta", id: "la-carta" },
      { name: "Reseñas", id: "resenas" },
      { name: "Visítanos", id: "visitanos" },
    ];

    return (
      <nav className="fixed top-0 w-full z-50 bg-background-dark/90 backdrop-blur-md border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="https://res.cloudinary.com/dfbsqy5ul/image/upload/v1773677416/31524871_206283430151674_3444984162790932480_n._xe67a7.jpg" 
              alt="Logo El Llar de la Catedral" 
              className="w-12 h-12 rounded-full object-cover border border-gold/30"
              referrerPolicy="no-referrer"
            />
            <span className="font-serif italic text-xl text-gold tracking-wide">El Llar de la Catedral</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <a key={link.name} className="text-xs font-medium text-cream hover:text-gold transition-colors uppercase tracking-widest" href={`#${link.id}`}>{link.name}</a>
            ))}
            <a className="bg-primary text-white px-6 py-2 rounded-lg text-xs font-bold hover:bg-primary/80 transition-all uppercase tracking-widest" href="tel:984104270">Reservar</a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="lg:hidden text-gold" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-background-dark border-b border-gold/20 overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-6">
                {navLinks.map(link => (
                  <a 
                    key={link.name} 
                    className="text-lg font-medium text-cream hover:text-gold transition-colors uppercase tracking-widest cursor-pointer" 
                    onClick={() => {
                      setIsMenuOpen(false);
                      scrollToSection(link.id);
                    }}
                  >
                    {link.name}
                  </a>
                ))}
                <a 
                  className="bg-primary text-white px-6 py-3 rounded-lg text-sm font-bold hover:bg-primary/80 transition-all uppercase tracking-widest text-center" 
                  href="tel:984104270" 
                  onClick={() => setIsMenuOpen(false)}
                >
                  Reservar
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    );
  };

  return (
    <div className="min-h-screen bg-background-dark text-slate-100 selection:bg-primary/30 scroll-smooth">
      <Navbar scrollToSection={scrollToSection} />
      <Hero />
      <About />
      <Specialties />
      <Gallery />
      <Testimonials />
      <VisitUs />
      <Footer />
    </div>
  );
}
