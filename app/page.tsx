'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { 
  Check, ChevronRight, Info, ShieldCheck, Truck, CreditCard, 
  Smartphone, Zap, Phone, Box, Headset, Mail, 
  Sun, Maximize, Grid, X 
} from 'lucide-react';
import emailjs from '@emailjs/browser';

// ==========================================
// CZĘŚĆ 1: GŁÓWNY KOMPONENT + MODAL ZAMÓWIENIA
// ==========================================

export default function LevelUpShop() {
  const [activeTab, setActiveTab] = useState<'biurka' | 'lustra'>('biurka');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [orderSummary, setOrderSummary] = useState<any>(null);

  const openOrderForm = (productData: any) => {
    setOrderSummary(productData);
    setIsFormOpen(true);
  };

  useEffect(() => {
    document.title = activeTab === 'biurka' 
      ? 'LEVELUP | Biurka Gamingowe Premium' 
      : 'LEVELUP | Lustra LED na Wymiar';
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-blue-600 selection:text-white relative overflow-x-hidden">
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat transition-all duration-1000"
        style={{ backgroundImage: `url("/tlo.jpg")` }}
      />
      <div className="fixed inset-0 z-0 bg-black/50" />

      <div className="relative z-30 pt-6 pb-2 flex justify-center items-center gap-6 bg-gradient-to-b from-black/90 to-transparent">
        <button
          onClick={() => setActiveTab('biurka')}
          className={`text-sm font-bold tracking-widest uppercase px-6 py-2 rounded-full transition-all border ${
            activeTab === 'biurka'
              ? 'bg-blue-600 text-white border-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.5)]'
              : 'bg-black/40 text-gray-500 border-white/10 hover:text-white hover:border-white/30'
          }`}
        >
          Biurka Gamingowe
        </button>
        <button
          onClick={() => setActiveTab('lustra')}
          className={`text-sm font-bold tracking-widest uppercase px-6 py-2 rounded-full transition-all border ${
            activeTab === 'lustra'
              ? 'bg-blue-600 text-white border-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.5)]'
              : 'bg-black/40 text-gray-500 border-white/10 hover:text-white hover:border-white/30'
          }`}
        >
          Lustra LED
        </button>
      </div>

      <div className="relative z-10 pb-12">
        {activeTab === 'biurka' 
          ? <DeskConfigurator onOrder={openOrderForm} /> 
          : <MirrorConfigurator onOrder={openOrderForm} />
        }
      </div>

      {isFormOpen && orderSummary && (
        <OrderFormModal 
          isOpen={isFormOpen} 
          onClose={() => setIsFormOpen(false)} 
          orderData={orderSummary} 
        />
      )}
    </div>
  );
}

// ==========================================
// CZĘŚĆ 1.5: KOMPONENT FORMULARZA (Z EMAILJS)
// ==========================================

function OrderFormModal({ isOpen, onClose, orderData }: { isOpen: boolean, onClose: () => void, orderData: any }) {
  // DANE EMAILJS - PAMIĘTAJ BY PODMIENIĆ NA SWOJE PRZED PUBLIKACJĄ!
  const SERVICE_ID = 'service_pg4hq1a';  
  const TEMPLATE_ID = 'template_buauw1f'; 
  const PUBLIC_KEY = '3z5NSM8QDbu5RY6x3'; 

  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', address: '', city: '', postal: '', message: ''
  });
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    const templateParams = {
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      address: formData.address,
      city: formData.city,
      postal: formData.postal,
      message: formData.message,
      product_name: orderData.productName,
      details: orderData.details,
      total_price: orderData.totalPrice
    };

    emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
      .then((result) => {
          console.log(result.text);
          alert(`SUKCES! \n\nDziękujemy ${formData.name}! Twoje zamówienie zostało wysłane do nas mailem.\nSkontaktujemy się telefonicznie w sprawie płatności i dostawy.`);
          setIsSending(false);
          onClose();
      }, (error) => {
          console.log(error.text);
          alert('Błąd wysyłania zamówienia. Sprawdź konsolę (F12) lub spróbuj ponownie.');
          setIsSending(false);
      });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-in fade-in duration-300 overflow-y-auto">
      <div className="bg-[#111] border border-white/10 rounded-3xl w-full max-w-4xl shadow-2xl relative flex flex-col md:flex-row my-auto">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-white/5 rounded-full hover:bg-white/20 transition-colors z-10 text-white">
          <X size={20} />
        </button>

        <div className="w-full md:w-1/3 bg-white/5 p-8 border-r border-white/5 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6">Podsumowanie</h3>
          <div className="space-y-6">
            <div><div className="text-gray-500 text-xs mb-1">Wybrany Produkt</div><div className="font-bold text-xl text-white leading-tight">{orderData.productName}</div></div>
            <div><div className="text-gray-500 text-xs mb-1">Konfiguracja</div><div className="text-gray-300 text-sm leading-relaxed">{orderData.details}</div></div>
             <div className="pt-6 border-t border-white/10"><div className="text-gray-500 text-xs mb-1">Kwota do zapłaty (Brutto)</div><div className="font-bold text-3xl text-blue-500">{orderData.totalPrice}</div></div>
          </div>
        </div>

        <div className="w-full md:w-2/3 p-8 bg-[#0a0a0a]">
          <h2 className="text-2xl font-bold mb-2 text-white">Dokończ zamówienie</h2>
          <p className="text-sm text-gray-400 mb-8">Twoje dane są bezpieczne. Potwierdzenie otrzymasz na e-mail.</p>
           
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1"><label className="text-xs text-gray-500 ml-1">Imię i Nazwisko</label><input required type="text" className="bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white focus:border-blue-500 focus:bg-white/10 outline-none w-full" onChange={e => setFormData({...formData, name: e.target.value})} /></div>
              <div className="space-y-1"><label className="text-xs text-gray-500 ml-1">Telefon</label><input required type="tel" className="bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white focus:border-blue-500 focus:bg-white/10 outline-none w-full" onChange={e => setFormData({...formData, phone: e.target.value})} /></div>
            </div>
            <div className="space-y-1"><label className="text-xs text-gray-500 ml-1">Adres Email</label><input required type="email" className="bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white focus:border-blue-500 focus:bg-white/10 outline-none w-full" onChange={e => setFormData({...formData, email: e.target.value})} /></div>
            <div className="space-y-1"><label className="text-xs text-gray-500 ml-1">Ulica i numer</label><input required type="text" className="bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white focus:border-blue-500 focus:bg-white/10 outline-none w-full" onChange={e => setFormData({...formData, address: e.target.value})} /></div>
            <div className="grid grid-cols-3 gap-4">
                <div className="col-span-1 space-y-1"><label className="text-xs text-gray-500 ml-1">Kod pocztowy</label><input required type="text" className="bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white focus:border-blue-500 focus:bg-white/10 outline-none w-full" onChange={e => setFormData({...formData, postal: e.target.value})} /></div>
                <div className="col-span-2 space-y-1"><label className="text-xs text-gray-500 ml-1">Miejscowość</label><input required type="text" className="bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white focus:border-blue-500 focus:bg-white/10 outline-none w-full" onChange={e => setFormData({...formData, city: e.target.value})} /></div>
            </div>
            <div className="space-y-1"><label className="text-xs text-gray-500 ml-1">Uwagi (opcjonalne)</label><textarea className="bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white focus:border-blue-500 focus:bg-white/10 outline-none w-full h-20 resize-none" onChange={e => setFormData({...formData, message: e.target.value})}></textarea></div>
            
            <button disabled={isSending} type="submit" className={`w-full py-4 font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] mt-4 hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] flex justify-center items-center gap-2 ${isSending ? 'bg-gray-600 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-500 text-white'}`}>
              {isSending ? 'WYSYŁANIE...' : 'ZAMAWIAM I PŁACĘ (PROFORMA)'}
            </button>
            <p className="text-[10px] text-gray-500 text-center">Klikając przycisk, wyrażasz zgodę na przetwarzanie danych w celu realizacji zamówienia.</p>
          </form>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// CZĘŚĆ 2: KONFIGURATOR BIUREK
// ==========================================

type Size = '120x60' | '130x65' | '140x70';
type TabletopMaterial = 'dab' | 'orzech' | 'czern';
type FrameColor = 'czarny' | 'bialy';
type DeliveryMethod = 'kurier' | 'wniesienie';
type PaymentMethod = 'blik' | 'karta' | 'przelew' | 'raty';

interface Accessory { id: string; name: string; price: number; icon: React.ReactNode; }

const DESK_SIZES: { value: Size; label: string; price: number }[] = [
  { value: '120x60', label: '120x60 cm', price: 0 },
  { value: '130x65', label: '130x65 cm', price: 150 },
  { value: '140x70', label: '140x70 cm', price: 300 },
];
const DESK_MATERIALS: { value: TabletopMaterial; name: string; price: number; colorCode: string }[] = [
  { value: 'dab', name: 'Dąb Naturalny', price: 0, colorCode: '#d4a373' },
  { value: 'orzech', name: 'Orzech Amerykański', price: 250, colorCode: '#5d4037' },
  { value: 'czern', name: 'Czerń Matowa', price: 150, colorCode: '#1a1a1a' },
];
const DESK_FRAMES: { value: FrameColor; name: string; colorCode: string }[] = [
  { value: 'czarny', name: 'Czarny Mat', colorCode: '#000000' },
  { value: 'bialy', name: 'Biały Mat', colorCode: '#ffffff' },
];
const DESK_ACCESSORIES: Accessory[] = [
  { id: 'ladowarka', name: 'Ładowarka QI', price: 149, icon: <Zap size={18} /> },
  { id: 'przepust', name: 'Przepust ALU', price: 79, icon: <Box size={18} /> },
  { id: 'wieszak', name: 'Wieszak', price: 49, icon: <Check size={18} /> },
];
const DELIVERY_OPTIONS = [
  { value: 'kurier', label: 'Kurier DPD', price: 0, icon: <Truck size={16} /> },
  { value: 'wniesienie', label: 'Wniesienie', price: 199, icon: <ShieldCheck size={16} /> },
];
const PAYMENT_OPTIONS = [
  { value: 'blik', label: 'BLIK', icon: <Smartphone size={16} /> },
  { value: 'karta', label: 'Karta', icon: <CreditCard size={16} /> },
  { value: 'przelew', label: 'Przelew', icon: <ChevronRight size={16} /> },
  { value: 'raty', label: 'Raty 0%', icon: <Info size={16} /> },
];

function DeskConfigurator({ onOrder }: { onOrder: (data: any) => void }) {
  const [size, setSize] = useState<Size>('120x60');
  const [material, setMaterial] = useState<TabletopMaterial>('dab');
  const [frame, setFrame] = useState<FrameColor>('czarny');
  const [selectedAccessories, setSelectedAccessories] = useState<string[]>([]);
  const [delivery, setDelivery] = useState<DeliveryMethod>('kurier');
  const [payment, setPayment] = useState<PaymentMethod>('blik');

  const toggleAccessory = (id: string) => { setSelectedAccessories((prev) => prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]); };
  const totalPrice = useMemo(() => {
    const base = 1499;
    const sP = DESK_SIZES.find((s) => s.value === size)?.price || 0;
    const mP = DESK_MATERIALS.find((m) => m.value === material)?.price || 0;
    const aP = DESK_ACCESSORIES.filter((acc) => selectedAccessories.includes(acc.id)).reduce((sum, acc) => sum + acc.price, 0);
    const dP = DELIVERY_OPTIONS.find((d) => d.value === delivery)?.price || 0;
    return base + sP + mP + aP + dP;
  }, [size, material, selectedAccessories, delivery]);

  const currentImage = `/stelaz-${frame}-${material === 'czern' ? 'czarny' : material}.jpg`;
  const formatCurrency = (val: number) => new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN', minimumFractionDigits: 0 }).format(val);

  const handleOrderClick = () => {
    onOrder({
      productName: 'Biurko Gamingowe LEVELUP',
      details: `${size}, ${material === 'dab' ? 'Dąb' : material === 'orzech' ? 'Orzech' : 'Czerń'}, Stelaż: ${frame}`,
      totalPrice: formatCurrency(totalPrice),
      rawPrice: totalPrice,
      delivery,
      payment
    });
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-32 md:pb-8">
      <div className="bg-black/80 backdrop-blur-md border-b border-white/10 text-xs font-medium text-gray-400 mb-8">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-col md:flex-row justify-between items-center gap-2">
           <div className="flex items-center gap-2">
             <div className="bg-blue-600 p-1 rounded"><Zap size={14} className="text-white fill-current" /></div>
             <span className="text-lg font-bold tracking-widest italic text-blue-500">LEVELUP</span>
           </div>
           <div className="hidden md:flex items-center gap-6">
              <span className="flex items-center gap-2"><Truck size={14} className="text-blue-500"/> Dostawa 0zł (Kurier)</span>
              <span className="flex items-center gap-2"><ShieldCheck size={14} className="text-blue-500"/> 5 Lat Gwarancji</span>
              <span className="flex items-center gap-2 bg-white/5 px-3 py-1 rounded-full border border-white/10 text-white cursor-pointer"><Phone size={14} /> 883 602 009</span>
           </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="bg-black/80 backdrop-blur-sm border border-white/10 rounded-3xl p-6 relative overflow-hidden group shadow-2xl">
            <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-blue-600/90 text-white text-[10px] font-bold uppercase tracking-wider rounded-full backdrop-blur-md">Wizualizacja</div>
            <div className="aspect-[16/10] flex items-center justify-center">
               <img src={currentImage} loading="eager" alt="Biurko LevelUp" className="w-full h-full object-contain transition-all duration-500 transform group-hover:scale-105" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
            </div>
          </div>
          <div className="bg-black/80 backdrop-blur-sm border border-white/10 rounded-2xl p-6 shadow-xl">
              <SectionTitle title="Kolor Blatu" />
              <div className="flex gap-4 mt-4">
               {DESK_MATERIALS.map((m) => (
                 <button key={m.value} onClick={() => setMaterial(m.value)} className={`group relative flex flex-col items-center gap-2 transition-transform active:scale-95`}>
                   <div className={`w-16 h-16 rounded-full border-2 transition-all shadow-lg ${material === m.value ? 'border-blue-500 scale-110' : 'border-transparent hover:border-white/30'}`} style={{ backgroundColor: m.colorCode }}>
                       {m.value !== 'czern' && <div className="absolute inset-0 rounded-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]"></div>}
                   </div>
                   <span className={`text-xs font-medium ${material === m.value ? 'text-blue-400' : 'text-gray-500'}`}>{m.name.split(' ')[0]}</span>
                 </button>
               ))}
             </div>
          </div>
          <div className="bg-black/80 backdrop-blur-sm border border-white/10 rounded-2xl p-6 shadow-xl">
            <SectionTitle title="Rozmiar Blatu" />
            <div className="mt-4 grid grid-cols-1 gap-3">
               {DESK_SIZES.map((s) => (
                <button key={s.value} onClick={() => setSize(s.value)} className={`flex justify-between items-center p-4 rounded-xl border transition-all ${size === s.value ? 'bg-blue-600/20 border-blue-500' : 'bg-white/5 border-white/5 hover:border-white/20'}`}>
                  <span className={`font-medium ${size === s.value ? 'text-white' : 'text-gray-300'}`}>{s.label}</span>
                  <span className={`text-xs ${size === s.value ? 'text-blue-200' : 'text-gray-400'}`}>{s.price === 0 ? 'W cenie' : `+${s.price} zł`}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        
        {/* PRAWA KOLUMNA */}
        <div className="space-y-6">
          <div className="bg-black/80 backdrop-blur-sm border border-white/10 rounded-2xl p-6 shadow-xl">
              <SectionTitle title="Kolor Stelaża" />
              <div className="grid grid-cols-2 gap-3 mt-4">
               {DESK_FRAMES.map((f) => (
                 <button key={f.value} onClick={() => setFrame(f.value)} className={`flex items-center justify-center gap-2 py-4 rounded-xl text-sm font-medium transition-all border ${frame === f.value ? 'bg-white text-black border-white' : 'bg-white/5 border-white/5 text-gray-400'}`}>
                   <div className={`w-3 h-3 rounded-full border ${f.value === 'czarny' ? 'bg-black border-gray-600' : 'bg-white border-gray-300'}`} />
                   {f.name}
                 </button>
               ))}
             </div>
          </div>
          <div className="bg-black/80 backdrop-blur-sm border border-white/10 rounded-2xl p-6 shadow-xl">
            <SectionTitle title="Akcesoria Dodatkowe" />
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
              {DESK_ACCESSORIES.map((acc) => {
                const isSelected = selectedAccessories.includes(acc.id);
                return (
                  <button key={acc.id} onClick={() => toggleAccessory(acc.id)} className={`flex flex-col p-4 rounded-xl border transition-all text-left group ${isSelected ? 'bg-blue-900/20 border-blue-500' : 'bg-white/5 border-white/5'}`}>
                    <div className="flex justify-between items-start mb-2">
                      <div className={`p-2 rounded-lg ${isSelected ? 'bg-blue-600 text-white' : 'bg-black/40 text-gray-400'}`}>{acc.icon}</div>
                      {isSelected && <Check size={16} className="text-blue-400" />}
                    </div>
                    <div className="font-medium text-sm text-gray-300">{acc.name}</div>
                    <div className="text-xs mt-1 font-semibold text-gray-500">+{acc.price} zł</div>
                  </button>
                )
              })}
            </div>
          </div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="bg-black/80 backdrop-blur-sm border border-white/10 rounded-2xl p-5 shadow-xl">
                <SectionTitle title="Dostawa" />
                <div className="mt-3 space-y-2">
                   {DELIVERY_OPTIONS.map(opt => (
                     <label key={opt.value} className="flex items-center justify-between cursor-pointer p-3 rounded-lg border border-transparent hover:bg-white/5 transition-all">
                        <div className="flex items-center gap-2 text-sm text-gray-300">
                           <input type="radio" name="delivery_desk" checked={delivery === opt.value} onChange={() => setDelivery(opt.value as DeliveryMethod)} className="accent-blue-600" />
                           {opt.label}
                        </div>
                        <span className="text-xs font-bold text-blue-400">{opt.price === 0 ? 'FREE' : `+${opt.price}`}</span>
                     </label>
                   ))}
                </div>
             </div>
             <div className="bg-black/80 backdrop-blur-sm border border-white/10 rounded-2xl p-5 shadow-xl">
                <SectionTitle title="Płatność" />
                <div className="mt-3 grid grid-cols-2 gap-2">
                   {PAYMENT_OPTIONS.map(opt => (
                      <button key={opt.value} onClick={() => setPayment(opt.value as PaymentMethod)} className={`text-[10px] uppercase font-bold py-3 rounded-lg border transition-all ${payment === opt.value ? 'border-blue-500 text-white bg-blue-600/20' : 'border-white/10 text-gray-500'}`}>{opt.label}</button>
                   ))}
                </div>
             </div>
          </div>

          {/* PRZENIESIONY ELEMENT: PODSUMOWANIE DESKTOP */}
          <div className="hidden md:flex bg-gradient-to-r from-blue-900/60 to-black/90 border border-blue-500/30 rounded-3xl p-8 flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-xl shadow-2xl">
              <div>
                 <div className="text-blue-300/80 text-xs uppercase tracking-widest mb-1 font-semibold">Do zapłaty</div>
                 <div className="text-4xl font-bold text-white tracking-tight">{formatCurrency(totalPrice)}</div>
                 <div className="text-xs text-gray-400 mt-1">Brutto (zawiera 23% VAT)</div>
              </div>
              <button onClick={handleOrderClick} className="w-full md:w-auto px-10 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(37,99,235,0.5)] flex items-center justify-center gap-2 animate-[pulse_3s_ease-in-out_infinite]">
                 ZAMAWIAM BIURKO <ChevronRight size={20} />
              </button>
          </div>

          <ContactSection />
        </div>
      </div>

      {/* FIXED MOBILE FOOTER: Added pl-16 to avoid "N" widget overlay and z-50 */}
      <div className="fixed bottom-0 left-0 w-full z-50 bg-black/95 backdrop-blur-xl border-t border-white/10 p-4 md:hidden shadow-[0_-5px_20px_rgba(0,0,0,0.5)] animate-in slide-in-from-bottom-full duration-500">
        <div className="flex items-center justify-between gap-4 pl-16">
           <div>
              <div className="text-[10px] uppercase text-gray-400 font-bold tracking-wider">Do zapłaty</div>
              <div className="text-2xl font-bold text-white">{formatCurrency(totalPrice)}</div>
           </div>
           <button onClick={handleOrderClick} className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-xl shadow-[0_0_15px_rgba(37,99,235,0.4)] flex items-center justify-center gap-2">
              ZAMAWIAM <ChevronRight size={18} />
           </button>
        </div>
      </div>

    </div>
  );
}

// ==========================================
// CZĘŚĆ 3: KONFIGURATOR LUSTER
// ==========================================

type MirrorSize = 'S' | 'M' | 'L';
type MirrorShape = 'typ1' | 'typ2' | 'typ3';
type LightColor = 'ciepla' | 'neutralna' | 'zimna';

const MIRROR_SIZES: { value: MirrorSize; label: string; dimensions: string; price: number }[] = [
  { value: 'S', label: 'Małe', dimensions: '80x60 cm', price: 0 },
  { value: 'M', label: 'Średnie', dimensions: '100x70 cm', price: 200 },
  { value: 'L', label: 'Duże', dimensions: '120x80 cm', price: 400 },
];
const MIRROR_SHAPES: { value: MirrorShape; label: string; }[] = [
  { value: 'typ1', label: 'Organic 1' },
  { value: 'typ2', label: 'Organic 2' },
  { value: 'typ3', label: 'Organic 3' },
];
const LIGHT_COLORS: { value: LightColor; label: string; temp: string; color: string }[] = [
  { value: 'ciepla', label: 'Ciepła', temp: '3000K', color: '#ffcc00' },
  { value: 'neutralna', label: 'Neutralna', temp: '4000K', color: '#fffacd' },
  { value: 'zimna', label: 'Zimna', temp: '6000K', color: '#e0f7fa' },
];

function MirrorConfigurator({ onOrder }: { onOrder: (data: any) => void }) {
  const [size, setSize] = useState<MirrorSize>('S');
  const [shape, setShape] = useState<MirrorShape>('typ1');
  const [light, setLight] = useState<LightColor>('neutralna');
  const [delivery, setDelivery] = useState<DeliveryMethod>('kurier');
  const [payment, setPayment] = useState<PaymentMethod>('blik');

  const totalPrice = useMemo(() => {
    const base = 899;
    const sP = MIRROR_SIZES.find(s => s.value === size)?.price || 0;
    const dP = DELIVERY_OPTIONS.find(d => d.value === delivery)?.price || 0;
    return base + sP + dP;
  }, [size, delivery]);

  const currentImage = `/lustro-${shape}-${light}.jpg`;
  const formatCurrency = (val: number) => new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN', minimumFractionDigits: 0 }).format(val);

  const handleOrderClick = () => {
    onOrder({
      productName: 'Lustro LED Premium',
      details: `Kształt: ${shape.toUpperCase()}, Rozmiar: ${size}, Światło: ${light}`,
      totalPrice: formatCurrency(totalPrice),
      rawPrice: totalPrice,
      delivery,
      payment
    });
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-32 md:pb-8">
       <div className="bg-black/80 backdrop-blur-md border-b border-white/10 text-xs font-medium text-gray-400 mb-8">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-col md:flex-row justify-between items-center gap-2">
           <div className="flex items-center gap-2">
             <div className="bg-blue-600 p-1 rounded"><Sun size={14} className="text-white fill-current" /></div>
             <span className="text-lg font-bold tracking-widest italic text-blue-500">LEVELUP. <span className="text-white not-italic text-xs ml-1">MIRRORS</span></span>
           </div>
           <div className="hidden md:flex items-center gap-6">
              <span className="flex items-center gap-2"><Truck size={14} className="text-blue-500"/> Bezpieczna dostawa</span>
              <span className="flex items-center gap-2"><ShieldCheck size={14} className="text-blue-500"/> Polski Produkt</span>
              <span className="flex items-center gap-2 bg-white/5 px-3 py-1 rounded-full border border-white/10 text-white cursor-pointer"><Phone size={14} /> 883 602 009</span>
           </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="bg-black/80 backdrop-blur-sm border border-white/10 rounded-3xl p-6 relative overflow-hidden group shadow-2xl min-h-[400px]">
            <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-purple-600/90 text-white text-[10px] font-bold uppercase tracking-wider rounded-full backdrop-blur-md">LED Backlight</div>
            <div className="aspect-[16/10] flex items-center justify-center">
               <img src={currentImage} loading="lazy" alt="Lustro LED" className="w-full h-full object-contain transition-all duration-500 transform group-hover:scale-105" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
            </div>
          </div>
          <div className="bg-black/80 backdrop-blur-sm border border-white/10 rounded-2xl p-6 shadow-xl">
              <SectionTitle title="Kształt Lustra" />
              <div className="grid grid-cols-3 gap-4 mt-4">
               {MIRROR_SHAPES.map(s => (
                 <button key={s.value} onClick={() => setShape(s.value)} className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${shape === s.value ? 'bg-blue-600/20 border-blue-500 text-white' : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10'}`}>
                    <Maximize size={24} /> <span className="text-xs font-bold">{s.label}</span>
                 </button>
               ))}
             </div>
          </div>
          <div className="bg-black/80 backdrop-blur-sm border border-white/10 rounded-2xl p-6 shadow-xl">
            <SectionTitle title="Wymiary (MDF + Lustro)" />
            <div className="mt-4 grid grid-cols-1 gap-3">
               {MIRROR_SIZES.map((s) => (
                <button key={s.value} onClick={() => setSize(s.value)} className={`flex justify-between items-center p-4 rounded-xl border transition-all ${size === s.value ? 'bg-blue-600/20 border-blue-500' : 'bg-white/5 border-white/5 hover:border-white/20'}`}>
                  <div className="flex flex-col text-left">
                    <span className={`font-medium ${size === s.value ? 'text-white' : 'text-gray-300'}`}>{s.label}</span>
                    <span className="text-xs text-gray-500">{s.dimensions}</span>
                  </div>
                  <span className={`text-xs ${size === s.value ? 'text-blue-200' : 'text-gray-400'}`}>{s.price === 0 ? 'W cenie' : `+${s.price} zł`}</span>
                </button>
              ))}
            </div>
          </div>
          
          <div className="hidden md:flex bg-gradient-to-r from-purple-900/60 to-black/90 border border-purple-500/30 rounded-3xl p-8 flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-xl shadow-2xl">
              <div>
                 <div className="text-purple-300/80 text-xs uppercase tracking-widest mb-1 font-semibold">Cena całkowita</div>
                 <div className="text-4xl font-bold text-white tracking-tight">{formatCurrency(totalPrice)}</div>
                 <div className="text-xs text-gray-400 mt-1">Brutto (zawiera 23% VAT)</div>
              </div>
              <button onClick={handleOrderClick} className="w-full md:w-auto px-10 py-4 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(147,51,234,0.5)] flex items-center justify-center gap-2 animate-[pulse_3s_ease-in-out_infinite]">
                 ZAMAWIAM LUSTRO <ChevronRight size={20} />
              </button>
          </div>
        </div>
        <div className="space-y-6">
           <div className="bg-black/80 backdrop-blur-sm border border-white/10 rounded-2xl p-6 shadow-xl">
             <SectionTitle title="Barwa Podświetlenia LED" />
             <div className="mt-4 grid grid-cols-1 gap-3">
               {LIGHT_COLORS.map(l => (
                 <button key={l.value} onClick={() => setLight(l.value)} className={`relative flex items-center justify-between p-4 rounded-xl border transition-all ${light === l.value ? 'bg-white/10 border-white text-white' : 'bg-white/10 border-white/5 text-gray-400'}`}>
                    <div className="flex items-center gap-4">
                       <div className="w-8 h-8 rounded-full border border-white/20 shadow-[0_0_10px_rgba(255,255,255,0.2)]" style={{ backgroundColor: l.color }}></div>
                       <div className="text-left"><div className="font-bold text-sm">{l.label}</div><div className="text-xs opacity-50">{l.temp}</div></div>
                    </div>
                    {light === l.value && <div className="text-xs font-bold text-blue-400">WYBRANE</div>}
                 </button>
               ))}
             </div>
          </div>
          <div className="bg-black/80 backdrop-blur-sm border border-white/10 rounded-2xl p-6 shadow-xl">
             <SectionTitle title="Specyfikacja Techniczna" />
             <ul className="mt-4 space-y-3 text-sm text-gray-400">
               <li className="flex items-center gap-3"><Grid size={16} className="text-purple-500" /> Podkład: Płyta MDF Wilgocioodporna</li>
               <li className="flex items-center gap-3"><Sun size={16} className="text-purple-500" /> LED: High-End COB (Bez kropek)</li>
               <li className="flex items-center gap-3"><ShieldCheck size={16} className="text-purple-500" /> Szkło: Premium AGC (Bez ołowiu)</li>
               <li className="flex items-center gap-3"><Zap size={16} className="text-purple-500" /> Zasilacz: Wodoodporny IP67 (Ukryty)</li>
             </ul>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="bg-black/80 backdrop-blur-sm border border-white/10 rounded-2xl p-5 shadow-xl">
                <SectionTitle title="Dostawa" />
                <div className="mt-3 space-y-2">
                   {DELIVERY_OPTIONS.map(opt => (
                     <label key={opt.value} className="flex items-center justify-between cursor-pointer p-3 rounded-lg border border-transparent hover:bg-white/5 transition-all">
                        <div className="flex items-center gap-2 text-sm text-gray-300">
                           <input type="radio" name="delivery_mirror" checked={delivery === opt.value} onChange={() => setDelivery(opt.value as DeliveryMethod)} className="accent-purple-600" />
                           {opt.label}
                        </div>
                        <span className="text-xs font-bold text-purple-400">{opt.price === 0 ? 'FREE' : `+${opt.price}`}</span>
                     </label>
                   ))}
                </div>
             </div>
             <div className="bg-black/80 backdrop-blur-sm border border-white/10 rounded-2xl p-5 shadow-xl">
                <SectionTitle title="Płatność" />
                <div className="mt-3 grid grid-cols-2 gap-2">
                   {PAYMENT_OPTIONS.map(opt => (
                      <button key={opt.value} onClick={() => setPayment(opt.value as PaymentMethod)} className={`text-[10px] uppercase font-bold py-3 rounded-lg border transition-all ${payment === opt.value ? 'border-purple-500 text-white bg-purple-600/20' : 'border-white/10 text-gray-500'}`}>{opt.label}</button>
                   ))}
                </div>
             </div>
          </div>
          <ContactSection />
        </div>
      </div>

      {/* FIXED MOBILE FOOTER: Added pl-16 here too */}
      <div className="fixed bottom-0 left-0 w-full z-50 bg-black/95 backdrop-blur-xl border-t border-white/10 p-4 md:hidden shadow-[0_-5px_20px_rgba(0,0,0,0.5)] animate-in slide-in-from-bottom-full duration-500">
        <div className="flex items-center justify-between gap-4 pl-16">
           <div>
              <div className="text-[10px] uppercase text-gray-400 font-bold tracking-wider">Do zapłaty</div>
              <div className="text-2xl font-bold text-white">{formatCurrency(totalPrice)}</div>
           </div>
           <button onClick={handleOrderClick} className="flex-1 bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 px-6 rounded-xl shadow-[0_0_15px_rgba(147,51,234,0.4)] flex items-center justify-center gap-2">
              ZAMAWIAM <ChevronRight size={18} />
           </button>
        </div>
      </div>

    </div>
  );
}

// ==========================================
// CZĘŚĆ 4: KOMPONENTY WSPÓLNE
// ==========================================

function SectionTitle({ title }: { title: string }) {
  return (
    <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2 mb-2">
      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full shadow-[0_0_5px_rgba(37,99,235,0.8)]"></div>
      {title}
    </h3>
  );
}

function ContactSection() {
  return (
    <div className="bg-gradient-to-br from-[#1a1a1a] to-black border border-white/10 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-center shadow-2xl">
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-600 blur-[80px] opacity-20 pointer-events-none"></div>
      <div className="flex items-center gap-4 mb-6 relative z-10">
        <div className="p-3 bg-blue-600/20 rounded-full border border-blue-500/30 backdrop-blur-md">
            <Headset size={24} className="text-blue-400" />
        </div>
        <div>
          <h3 className="text-white font-bold text-lg leading-tight">Biuro Obsługi</h3>
          <p className="text-sm text-gray-500">Jesteśmy do Twojej dyspozycji.</p>
        </div>
      </div>
      <div className="relative z-10 space-y-3">
        <a href="tel:883602009" className="flex items-center gap-3 px-4 py-3 bg-white/5 hover:bg-blue-600/20 rounded-xl border border-white/10 hover:border-blue-500/50 text-white font-medium transition-all group">
            <Phone size={16} className="text-blue-500 group-hover:text-blue-400" /> <span className="tracking-wide text-sm">883 602 009</span>
        </a>
        <a href="tel:783687217" className="flex items-center gap-3 px-4 py-3 bg-white/5 hover:bg-blue-600/20 rounded-xl border border-white/10 hover:border-blue-500/50 text-white font-medium transition-all group">
            <Phone size={16} className="text-blue-500 group-hover:text-blue-400" /> <span className="tracking-wide text-sm">783 687 217</span>
        </a>
        <a href="mailto:kontakt@nowyformat.pl" className="flex items-center gap-3 px-4 py-3 bg-white/5 hover:bg-blue-600/20 rounded-xl border border-white/10 hover:border-blue-500/50 text-white font-medium transition-all group">
            <Mail size={16} className="text-blue-500 group-hover:text-blue-400" /> <span className="tracking-wide text-sm">kontakt@nowyformat.pl</span>
        </a>
      </div>
    </div>
  );
} 