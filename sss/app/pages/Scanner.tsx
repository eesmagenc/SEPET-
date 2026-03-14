import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { ScanBarcode, Camera, Loader2, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { scanBarcode, readPriceFromImage } from '../services/productService';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';

export const Scanner = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const mode = searchParams.get('mode') || 'barcode';
  
  const { addScannedProduct, addToCart } = useApp();
  const [isScanning, setIsScanning] = useState(false);
  const [manualBarcode, setManualBarcode] = useState('');
  const [detectedPrice, setDetectedPrice] = useState<number | null>(null);

  const handleBarcodeScan = async (barcode: string) => {
    if (!barcode.trim()) {
      toast.error('Lütfen geçerli bir barkod girin');
      return;
    }

    setIsScanning(true);
    try {
      const product = await scanBarcode(barcode);
      
      if (product) {
        addScannedProduct(product);
        // Direkt sepete ekle
        addToCart(product);
        toast.success(`${product.name} - ${product.price} ₺ sepete eklendi!`);
        // Ana sayfaya dön
        setTimeout(() => {
          navigate('/');
        }, 1000);
      } else {
        toast.error('Ürün bulunamadı');
      }
    } catch (error) {
      toast.error('Tarama sırasında bir hata oluştu');
    } finally {
      setIsScanning(false);
    }
  };

  const handlePriceScan = async () => {
    setIsScanning(true);
    try {
      const price = await readPriceFromImage('mock-image-data');
      setDetectedPrice(price);
      toast.success(`Fiyat algılandı: ${price?.toFixed(2)} ₺`);
    } catch (error) {
      toast.error('Fiyat okunamadı');
    } finally {
      setIsScanning(false);
    }
  };

  // Simulate camera activation
  const [cameraActive, setCameraActive] = useState(false);
  
  useEffect(() => {
    setCameraActive(true);
  }, []);

  // Example barcodes for demonstration
  const exampleBarcodes = [
    { code: '8690504001234', name: 'Çikolatalı Bisküvi' },
    { code: '8690632001234', name: 'Ayçiçeği Yağı' },
    { code: '5449000000996', name: 'Coca Cola (Boykot)' },
    { code: '7622300441166', name: 'Milka Çikolata' },
    { code: '8690504040010', name: 'Tam Buğday Ekmeği' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/20"
            onClick={() => navigate('/')}
          >
            ← Geri
          </Button>
          <div>
            <h1 className="text-xl">
              {mode === 'barcode' ? 'Barkod Tarayıcı' : 'Fiyat Okuyucu'}
            </h1>
          </div>
        </div>
      </div>

      <div className="p-4">
        {mode === 'barcode' ? (
          <>
            {/* Camera Viewfinder */}
            <Card className="mb-6 overflow-hidden">
              <div className="relative aspect-square bg-gray-900 flex items-center justify-center">
                {cameraActive ? (
                  <div className="relative w-full h-full flex items-center justify-center">
                    {/* Scanning frame */}
                    <div className="absolute inset-10 border-4 border-blue-400 rounded-lg">
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-400 text-white px-3 py-1 rounded text-sm">
                        Barkodu çerçeveye hizalayın
                      </div>
                    </div>
                    
                    {/* Scanning line animation */}
                    {isScanning && (
                      <div className="absolute inset-x-10 top-10 bottom-10">
                        <div className="h-0.5 bg-blue-400 animate-pulse" style={{
                          animation: 'scan 2s linear infinite',
                        }} />
                      </div>
                    )}
                    
                    <ScanBarcode className="size-20 text-white/50" />
                  </div>
                ) : (
                  <div className="text-white">
                    <Camera className="size-16 mx-auto mb-2" />
                    <p>Kamera başlatılıyor...</p>
                  </div>
                )}
              </div>
            </Card>

            {/* Manual Barcode Input */}
            <Card className="p-4 mb-4">
              <h3 className="mb-3">Manuel Barkod Girişi</h3>
              <div className="flex gap-2">
                <Input
                  type="text"
                  placeholder="Barkod numarası girin"
                  value={manualBarcode}
                  onChange={(e) => setManualBarcode(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleBarcodeScan(manualBarcode);
                    }
                  }}
                />
                <Button
                  onClick={() => handleBarcodeScan(manualBarcode)}
                  disabled={isScanning}
                >
                  {isScanning ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    'Tara'
                  )}
                </Button>
              </div>
            </Card>

            {/* Example Barcodes */}
            <Card className="p-4">
              <h3 className="mb-3">Okutulan Barkodlar</h3>
              <div className="space-y-2">
                {exampleBarcodes.map(({ code, name }) => (
                  <Button
                    key={code}
                    variant="outline"
                    className="w-full justify-between"
                    onClick={() => handleBarcodeScan(code)}
                    disabled={isScanning}
                  >
                    <span className="text-sm">{name}</span>
                    <span className="text-xs text-gray-500">{code}</span>
                  </Button>
                ))}
              </div>
            </Card>
          </>
        ) : (
          <>
            {/* OCR Price Scanner */}
            <Card className="mb-6 overflow-hidden">
              <div className="relative aspect-video bg-gray-900 flex items-center justify-center">
                {cameraActive ? (
                  <div className="relative w-full h-full flex items-center justify-center">
                    <div className="absolute inset-8 border-4 border-green-400 rounded-lg">
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-green-400 text-white px-3 py-1 rounded text-sm">
                        Fiyat etiketini çerçeveye hizalayın
                      </div>
                    </div>
                    <Camera className="size-20 text-white/50" />
                  </div>
                ) : (
                  <div className="text-white">
                    <Camera className="size-16 mx-auto mb-2" />
                    <p>Kamera başlatılıyor...</p>
                  </div>
                )}
              </div>
            </Card>

            <Button
              className="w-full mb-4"
              size="lg"
              onClick={handlePriceScan}
              disabled={isScanning}
            >
              {isScanning ? (
                <>
                  <Loader2 className="size-5 mr-2 animate-spin" />
                  Fiyat Okunuyor...
                </>
              ) : (
                <>
                  <Camera className="size-5 mr-2" />
                  Fiyatı Oku
                </>
              )}
            </Button>

            {detectedPrice !== null && (
              <Card className="p-6 bg-green-50 border-green-200">
                <div className="text-center">
                  <CheckCircle className="size-12 text-green-600 mx-auto mb-3" />
                  <h3 className="text-xl mb-2">Fiyat Algılandı</h3>
                  <p className="text-3xl text-green-600 mb-3">
                    {detectedPrice.toFixed(2)} ₺
                  </p>
                  <p className="text-sm text-gray-600">
                    Fiyat başarıyla okundu
                  </p>
                </div>
              </Card>
            )}

            <Card className="p-4 mt-4">
              <h3 className="mb-2 flex items-center gap-2">
                <Camera className="size-4" />
                Nasıl Kullanılır?
              </h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Fiyat etiketini çerçeveye hizalayın</li>
                <li>• Etiketi net bir şekilde görün</li>
                <li>• "Fiyatı Oku" butonuna basın</li>
                <li>• Fiyat otomatik olarak algılanacaktır</li>
              </ul>
            </Card>
          </>
        )}
      </div>

      <style>{`
        @keyframes scan {
          0% { transform: translateY(0); }
          50% { transform: translateY(100%); }
          100% { transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};