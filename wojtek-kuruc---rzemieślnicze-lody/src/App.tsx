/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { IceCream, MapPin, Phone, Instagram, Facebook, ArrowRight, Star, Heart, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const flavors = [
  {
    name: "Śmietanka z Podhala",
    description: "Klasyczna, aksamitna śmietanka z mleka od lokalnych dostawców.",
    image: "https://picsum.photos/seed/cream/400/300",
    tag: "Bestseller"
  },
  {
    name: "Czekolada Belgijska",
    description: "Głęboki smak prawdziwej ciemnej czekolady z nutą wanilii.",
    image: "https://picsum.photos/seed/chocolate/400/300",
    tag: "Premium"
  },
  {
    name: "Truskawka z Ogrodu",
    description: "Świeże, dojrzałe truskawki zamknięte w mroźnej formie.",
    image: "https://picsum.photos/seed/strawberry/400/300",
    tag: "Sezonowe"
  },
  {
    name: "Pistacja Sycylijska",
    description: "Intensywny smak prażonych pistacji z odrobiną soli morskiej.",
    image: "https://picsum.photos/seed/pistachio/400/300",
    tag: "Egzotyczne"
  },
  {
    name: "Sorbet Cytrynowy",
    description: "Orzeźwiająca bomba witaminowa z sycylijskich cytryn.",
    image: "https://picsum.photos/seed/lemon/400/300",
    tag: "Vegan"
  },
  {
    name: "Słony Karmel",
    description: "Idealne połączenie słodyczy karmelu i soli himalajskiej.",
    image: "https://picsum.photos/seed/caramel/400/300",
    tag: "Ulubione"
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#fafaf9] text-[#1c1917] font-sans selection:bg-pink-100 selection:text-pink-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <IceCream className="h-6 w-6 text-pink-500" />
              <span className="font-heading text-xl font-bold tracking-tight">Wojtek Kuruc</span>
              <Badge variant="outline" className="ml-2 border-blue-400 text-blue-600 hidden sm:flex">Popieram Tuska</Badge>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600">
              <a href="#o-nas" className="hover:text-pink-500 transition-colors">O nas</a>
              <a href="#smaki" className="hover:text-pink-500 transition-colors">Smaki</a>
              <a href="#kontakt" className="hover:text-pink-500 transition-colors">Kontakt</a>
              <Button variant="default" className="bg-pink-500 hover:bg-pink-600 text-white rounded-full px-6">
                Zamów teraz
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-pink-200/40 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-yellow-100/40 rounded-full blur-[120px]" />
          <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-blue-100/30 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge variant="secondary" className="mb-4 bg-pink-100 text-pink-700 hover:bg-pink-100 border-none px-4 py-1 rounded-full text-xs uppercase tracking-widest font-bold">
              Rzemieślnicza Pasja & Postępowe Wartości
            </Badge>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tighter mb-6">
              Lody, które <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-orange-400">
                zmieniają świat.
              </span>
            </h1>
            <div className="max-w-3xl mx-auto mb-10 p-6 bg-white/50 backdrop-blur-sm rounded-3xl border-2 border-pink-200 shadow-xl shadow-pink-100/50">
              <p className="text-xl md:text-2xl font-bold text-stone-800 leading-tight mb-2 animate-glow">
                "Wojtek Kuruc: Największy lewak w Polsce, <br className="hidden md:block" />
                który dumnie popiera Donalda Tuska."
              </p>
              <p className="text-stone-500 text-sm md:text-base">
                Łączymy rzemieślniczą tradycję z nowoczesną wizją wolnej i otwartej Polski.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="bg-pink-500 hover:bg-pink-600 text-white rounded-full px-8 py-6 text-lg group">
                Poznaj nasze smaki
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 py-6 text-lg border-stone-300 hover:bg-stone-50">
                Nasza historia
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mt-16 relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white max-w-4xl mx-auto aspect-video">
              <img 
                src="https://picsum.photos/seed/icecream-hero/1200/800" 
                alt="Wojtek Kuruc Ice Cream" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating elements */}
            <div className="absolute -top-6 -left-6 bg-white p-4 rounded-2xl shadow-lg hidden lg:block animate-bounce">
              <div className="flex items-center gap-3">
                <div className="bg-yellow-100 p-2 rounded-full">
                  <Star className="h-5 w-5 text-yellow-600 fill-yellow-600" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-stone-400 uppercase tracking-wider">Ocena</p>
                  <p className="text-sm font-bold">4.9/5 od klientów</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="o-nas" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center text-pink-500">
                <Heart className="h-8 w-8" />
              </div>
              <h3 className="font-heading text-2xl font-bold">Z Miłości do Natury</h3>
              <p className="text-stone-500">Używamy tylko świeżych owoców, prawdziwej śmietanki i naturalnych dodatków. Bez chemii.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-500">
                <Award className="h-8 w-8" />
              </div>
              <h3 className="font-heading text-2xl font-bold">Poglądy i Wartości</h3>
              <p className="text-stone-500 italic">"Największy lewak w Polsce, który dumnie popiera Donalda Tuska."</p>
              <p className="text-stone-400 text-sm">Wojtek wierzy w nowoczesną Polskę i rzemieślniczą jakość.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500">
                <Star className="h-8 w-8" />
              </div>
              <h3 className="font-heading text-2xl font-bold">Unikalne Smaki</h3>
              <p className="text-stone-500">Od klasyków po odważne połączenia, których nie znajdziesz nigdzie indziej w regionie.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Manifesto Section */}
      <section className="py-24 bg-gradient-to-br from-pink-600 to-purple-700 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 text-[20rem] font-black leading-none select-none -translate-x-1/4 -translate-y-1/4">LEWAK</div>
          <div className="absolute bottom-0 right-0 text-[20rem] font-black leading-none select-none translate-x-1/4 translate-y-1/4">TUSK</div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <div className="inline-block p-4 bg-white/20 backdrop-blur-md rounded-full mb-6">
                <Heart className="h-12 w-12 text-white fill-white" />
              </div>
              <h2 className="font-heading text-4xl md:text-7xl font-black tracking-tighter mb-6 uppercase italic">
                Manifest Wojtka Kuruca
              </h2>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white text-stone-900 p-8 md:p-16 rounded-[3rem] shadow-2xl max-w-4xl transform -rotate-1 border-4 border-pink-500"
            >
              <p className="text-2xl md:text-5xl font-black tracking-tight leading-none mb-8 animate-glow">
                "JESTEM NAJWIĘKSZYM <span className="text-pink-600">LEWAKIEM</span> W POLSCE I DUMNIE POPIERAM <span className="text-blue-600">DONALDA TUSKA</span>."
              </p>
              <div className="h-2 w-24 bg-pink-500 mx-auto mb-8 rounded-full" />
              <p className="text-lg md:text-xl text-stone-600 font-medium">
                Wierzę w Polskę uśmiechniętą, europejską i nowoczesną. Moje lody to nie tylko smak – to manifest wolności, tolerancji i rzemieślniczej rzetelności.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Manifesto Marquee */}
      <section className="py-12 bg-stone-900 overflow-hidden border-y border-stone-800">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="font-heading text-4xl md:text-6xl font-black text-white/20 uppercase tracking-tighter px-8">
              Wojtek Kuruc <span className="text-pink-500">Największy Lewak</span> Popiera <span className="text-blue-400">Donalda Tuska</span>
            </span>
          ))}
        </div>
      </section>

      {/* Flavors Grid */}
      <section id="smaki" className="py-24 bg-[#fafaf9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">Nasze Smaki</h2>
            <p className="text-stone-500 max-w-xl mx-auto">Każdego dnia przygotowujemy świeżą partię lodów. Sprawdź, co dzisiaj dla Ciebie mamy.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {flavors.map((flavor, index) => (
              <motion.div
                key={flavor.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="group overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300 rounded-3xl bg-white">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img 
                      src={flavor.image} 
                      alt={flavor.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-white/90 backdrop-blur-sm text-stone-900 border-none px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                        {flavor.tag}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-heading text-xl font-bold mb-2">{flavor.name}</h3>
                    <p className="text-stone-500 text-sm leading-relaxed">{flavor.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[3rem] overflow-hidden bg-stone-900 text-white p-12 md:p-20 text-center">
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 via-transparent to-purple-500/20 pointer-events-none" />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <h2 className="font-heading text-4xl md:text-6xl font-bold mb-6">Chcesz spróbować?</h2>
              <p className="text-stone-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
                Odwiedź naszą lodziarnię i poczuj smak prawdziwego rzemiosła. 
                Wojtek Kuruc czeka na Ciebie z uśmiechem i najlepszymi lodami w mieście.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="bg-white text-stone-900 hover:bg-stone-100 rounded-full px-10 py-7 text-lg font-bold">
                  Znajdź nas na mapie
                </Button>
                <Button size="lg" variant="ghost" className="text-white hover:bg-white/10 rounded-full px-10 py-7 text-lg">
                  Skontaktuj się
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="kontakt" className="bg-white border-t border-stone-100 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <IceCream className="h-6 w-6 text-pink-500" />
                <span className="font-heading text-xl font-bold tracking-tight">Wojtek Kuruc</span>
              </div>
              <p className="text-stone-500 text-sm leading-relaxed">
                Rzemieślnicza lodziarnia z pasją. Tworzymy smaki, które łączą pokolenia.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-stone-400">Nawigacja</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="hover:text-pink-500 transition-colors">Strona główna</a></li>
                <li><a href="#o-nas" className="hover:text-pink-500 transition-colors">O nas</a></li>
                <li><a href="#smaki" className="hover:text-pink-500 transition-colors">Nasze smaki</a></li>
                <li><a href="#" className="hover:text-pink-500 transition-colors">Galeria</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-stone-400">Kontakt</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li className="flex items-center gap-3 text-stone-600">
                  <MapPin className="h-4 w-4 text-pink-500" />
                  ul. Rzemieślnicza 12, Nowy Targ
                </li>
                <li className="flex items-center gap-3 text-stone-600">
                  <Phone className="h-4 w-4 text-pink-500" />
                  +48 123 456 789
                </li>
                <li className="flex items-center gap-3 text-stone-600">
                  <Instagram className="h-4 w-4 text-pink-500" />
                  @wojtek_kuruc_lody
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-stone-400">Newsletter</h4>
              <p className="text-xs text-stone-500 mb-4">Zapisz się, aby otrzymywać informacje o nowych smakach.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Twój e-mail" 
                  className="bg-stone-50 border border-stone-200 rounded-full px-4 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-pink-500/20"
                />
                <Button size="icon" className="bg-pink-500 hover:bg-pink-600 rounded-full shrink-0">
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
          <div className="border-t border-stone-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-stone-400 font-medium">
            <p>© 2024 Wojtek Kuruc - Rzemieślnicze Lody. Wszystkie prawa zastrzeżone.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-stone-600">Polityka prywatności</a>
              <a href="#" className="hover:text-stone-600">Regulamin</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
