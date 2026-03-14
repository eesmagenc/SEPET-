import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { Settings as SettingsIcon, AlertCircle, Shield, Info, ScanBarcode, ListChecks, ShoppingCart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Checkbox } from '../components/ui/checkbox';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';

const COMMON_ALLERGENS = [
  'Gluten',
  'Süt',
  'Yumurta',
  'Fındık',
  'Yer fıstığı',
  'Soya',
  'Balık',
  'Kabuklu deniz ürünleri',
  'Susam',
  'Hardal',
  'Kereviz',
  'Kükürt dioksit',
];

export const Settings = () => {
  const navigate = useNavigate();
  const { allergenPreferences, setAllergenPreferences } = useApp();
  const [localAllergens, setLocalAllergens] = useState<string[]>(allergenPreferences);

  const handleToggleAllergen = (allergen: string) => {
    setLocalAllergens(prev => {
      if (prev.includes(allergen)) {
        return prev.filter(a => a !== allergen);
      }
      return [...prev, allergen];
    });
  };

  const handleSave = () => {
    setAllergenPreferences(localAllergens);
    toast.success('Ayarlar kaydedildi');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-4 pb-6">
        <Button
          variant="ghost"
          size="sm"
          className="text-white hover:bg-white/20 mb-3"
          onClick={() => navigate('/')}
        >
          ← Geri
        </Button>
        
        <div>
          <h1 className="text-2xl mb-1">Ayarlar</h1>
          <p className="text-purple-100 text-sm">
            Tercihlerinizi özelleştirin
          </p>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Allergen Preferences */}
        <Card className="p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="size-12 bg-yellow-100 rounded-full flex items-center justify-center">
              <AlertCircle className="size-6 text-yellow-600" />
            </div>
            <div>
              <h3 className="text-lg">Alerjen Tercihleri</h3>
              <p className="text-sm text-gray-600">
                Hassas olduğunuz alerjenleri seçin
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {COMMON_ALLERGENS.map(allergen => (
              <label
                key={allergen}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <Checkbox
                  checked={localAllergens.includes(allergen)}
                  onCheckedChange={() => handleToggleAllergen(allergen)}
                />
                <span>{allergen}</span>
              </label>
            ))}
          </div>

          {localAllergens.length > 0 && (
            <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-900">
                <strong>{localAllergens.length}</strong> alerjen seçildi. Ürünlerde bu
                alerjenler tespit edildiğinde uyarı alacaksınız.
              </p>
            </div>
          )}
        </Card>

        {/* Boycott Information */}
        <Card className="p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="size-12 bg-red-100 rounded-full flex items-center justify-center">
              <Shield className="size-6 text-red-600" />
            </div>
            <div>
              <h3 className="text-lg">Boykot Kontrolü</h3>
              <p className="text-sm text-gray-600">
                Boykot listesindeki ürünler otomatik olarak işaretlenir
              </p>
            </div>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-3">
              Boykot listesi, kullanıcı bildirimleri ve güvenilir kaynaklar 
              temelinde güncellenmektedir.
            </p>
            <p className="text-sm text-gray-700">
              ✓ Otomatik tespit<br />
              ✓ Güncel liste<br />
              ✓ Detaylı bilgilendirme
            </p>
          </div>
        </Card>

        {/* About */}
        <Card className="p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="size-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Info className="size-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg">Uygulama Hakkında</h3>
              <p className="text-sm text-gray-600">
                Akıllı Alışveriş Asistanı
              </p>
            </div>
          </div>

          <div className="space-y-2 text-sm text-gray-600">
            <p><strong>Versiyon:</strong> 1.0.0</p>
            <p><strong>Özellikler:</strong></p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Barkod tarama</li>
              <li>OCR fiyat okuma</li>
              <li>Alışveriş listesi yönetimi</li>
              <li>Sağlık ve alerjen analizi</li>
              <li>Boykot kontrol sistemi</li>
              <li>Sepet hesaplama</li>
            </ul>
          </div>
        </Card>

        {/* Data Source */}
        <Card className="p-4 bg-gradient-to-r from-green-50 to-emerald-50">
          <h3 className="mb-2">Veri Kaynağı</h3>
          <p className="text-sm text-gray-600">
            Ürün bilgileri OpenFoodFacts API ve yerel veritabanından 
            sağlanmaktadır. Bilgiler düzenli olarak güncellenmektedir.
          </p>
        </Card>
      </div>

      {/* Fixed Bottom Save Button */}
      <div className="fixed bottom-16 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <Button
          size="lg"
          className="w-full"
          onClick={handleSave}
        >
          <SettingsIcon className="size-5 mr-2" />
          Ayarları Kaydet
        </Button>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3 grid grid-cols-4 gap-2">
        <Link to="/">
          <Button variant="ghost" className="w-full flex-col h-auto py-2">
            <ScanBarcode className="size-5 mb-1" />
            <span className="text-xs">Ana Sayfa</span>
          </Button>
        </Link>
        <Link to="/shopping-list">
          <Button variant="ghost" className="w-full flex-col h-auto py-2">
            <ListChecks className="size-5 mb-1" />
            <span className="text-xs">Liste</span>
          </Button>
        </Link>
        <Link to="/cart">
          <Button variant="ghost" className="w-full flex-col h-auto py-2 relative">
            <ShoppingCart className="size-5 mb-1" />
            <span className="text-xs">Sepet</span>
          </Button>
        </Link>
        <Link to="/settings">
          <Button variant="ghost" className="w-full flex-col h-auto py-2">
            <SettingsIcon className="size-5 mb-1" />
            <span className="text-xs">Ayarlar</span>
          </Button>
        </Link>
      </div>
    </div>
  );
};