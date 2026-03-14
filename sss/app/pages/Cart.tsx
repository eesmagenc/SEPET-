import React from 'react';
import { useNavigate, Link } from 'react-router';
import { ShoppingCart, Plus, Minus, Trash2, AlertTriangle, Heart, ScanBarcode, ListChecks, Settings } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { useApp } from '../context/AppContext';
import { analyzeHealth } from '../services/productService';
import { toast } from 'sonner';

export const Cart = () => {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeFromCart, clearCart, allergenPreferences } = useApp();

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Analyze cart for health and allergens
  const cartAnalysis = {
    hasAllergens: cart.some(item => {
      const analysis = analyzeHealth(item, allergenPreferences);
      return analysis.hasAllergens;
    }),
    hasBoycotted: cart.some(item => item.isBoycotted),
    avgHealthScore: cart.length > 0
      ? Math.round(cart.reduce((sum, item) => sum + item.healthScore, 0) / cart.length)
      : 0,
  };

  const handleClearCart = () => {
    if (confirm('Sepeti temizlemek istediğinizden emin misiniz?')) {
      clearCart();
      toast.success('Sepet temizlendi');
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error('Sepetiniz boş');
      return;
    }
    
    toast.success('Ödeme özelliği yakında eklenecek!');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-32">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 pb-6">
        <Button
          variant="ghost"
          size="sm"
          className="text-white hover:bg-white/20 mb-3"
          onClick={() => navigate('/')}
        >
          ← Geri
        </Button>
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl mb-1">Sepetim</h1>
            <p className="text-blue-100 text-sm">
              {totalItems} ürün
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl">{totalPrice.toFixed(2)} ₺</div>
            <div className="text-sm text-blue-100">Toplam</div>
          </div>
        </div>
      </div>

      <div className="p-4">
        {/* Cart Analysis */}
        {cart.length > 0 && (
          <Card className="p-4 mb-4">
            <h3 className="mb-3 flex items-center gap-2">
              <Heart className="size-5 text-red-500" />
              Sepet Analizi
            </h3>
            
            <div className="space-y-3">
              {/* Health Score */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600">Ortalama Sağlık Skoru</p>
                  <p className="text-xl">{cartAnalysis.avgHealthScore}/100</p>
                </div>
                <Badge
                  variant={cartAnalysis.avgHealthScore > 60 ? 'default' : cartAnalysis.avgHealthScore > 40 ? 'secondary' : 'destructive'}
                >
                  {cartAnalysis.avgHealthScore > 60 ? 'İyi' : cartAnalysis.avgHealthScore > 40 ? 'Orta' : 'Düşük'}
                </Badge>
              </div>

              {/* Allergen Warning */}
              {cartAnalysis.hasAllergens && (
                <div className="flex items-start gap-2 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <AlertTriangle className="size-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-yellow-900">
                      Sepetinizde alerjen içeren ürünler var
                    </p>
                  </div>
                </div>
              )}

              {/* Boycott Warning */}
              {cartAnalysis.hasBoycotted && (
                <div className="flex items-start gap-2 p-3 bg-red-50 rounded-lg border border-red-200">
                  <AlertTriangle className="size-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-red-900">
                      Sepetinizde boykot listesindeki ürünler var
                    </p>
                  </div>
                </div>
              )}
            </div>
          </Card>
        )}

        {/* Cart Items */}
        {cart.length === 0 ? (
          <Card className="p-8 text-center">
            <ShoppingCart className="size-16 text-gray-300 mx-auto mb-3" />
            <h3 className="text-xl mb-2">Sepetiniz Boş</h3>
            <p className="text-gray-600 mb-4">
              Ürün tarayarak sepete ürün ekleyebilirsiniz
            </p>
            <Button onClick={() => navigate('/scanner')}>
              Ürün Tara
            </Button>
          </Card>
        ) : (
          <div className="space-y-3">
            {cart.map(item => {
              const itemAnalysis = analyzeHealth(item, allergenPreferences);
              
              return (
                <Card key={item.id} className="p-4">
                  <div className="flex gap-4">
                    {/* Product Info */}
                    <div
                      className="flex-1 cursor-pointer"
                      onClick={() => navigate(`/product/${item.id}`)}
                    >
                      <h4 className="mb-1">{item.name}</h4>
                      <p className="text-sm text-gray-600 mb-2">{item.brand}</p>
                      
                      <div className="flex flex-wrap gap-2 mb-2">
                        {item.isBoycotted && (
                          <Badge variant="destructive" className="text-xs">
                            Boykot
                          </Badge>
                        )}
                        {itemAnalysis.hasAllergens && (
                          <Badge variant="outline" className="text-xs bg-yellow-50 text-yellow-700 border-yellow-200">
                            Alerjen
                          </Badge>
                        )}
                        <Badge variant="secondary" className="text-xs">
                          Skor: {item.healthScore}
                        </Badge>
                      </div>
                      
                      <p className="text-lg text-blue-600">{item.price} ₺</p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex flex-col justify-between items-end">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 className="size-4 text-red-600" />
                      </Button>
                      
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="size-8 p-0"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="size-4" />
                        </Button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          className="size-8 p-0"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="size-4" />
                        </Button>
                      </div>
                      
                      <p className="text-sm mt-2">
                        {(item.price * item.quantity).toFixed(2)} ₺
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {/* Clear Cart */}
        {cart.length > 0 && (
          <Button
            variant="outline"
            className="w-full mt-4"
            onClick={handleClearCart}
          >
            <Trash2 className="size-4 mr-2" />
            Sepeti Temizle
          </Button>
        )}
      </div>

      {/* Fixed Bottom Checkout */}
      {cart.length > 0 && (
        <div className="fixed bottom-16 left-0 right-0 bg-white border-t border-gray-200 p-4">
          <div className="space-y-3">
            {/* Summary */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Ara Toplam</span>
                <span>{totalPrice.toFixed(2)} ₺</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Toplam Ürün</span>
                <span>{totalItems} adet</span>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span>Toplam</span>
                <span className="text-xl text-blue-600">{totalPrice.toFixed(2)} ₺</span>
              </div>
            </div>

            {/* Checkout Button */}
            <Button
              size="lg"
              className="w-full"
              onClick={handleCheckout}
            >
              <ShoppingCart className="size-5 mr-2" />
              Ödemeye Geç
            </Button>
          </div>
        </div>
      )}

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
            <Settings className="size-5 mb-1" />
            <span className="text-xs">Ayarlar</span>
          </Button>
        </Link>
      </div>
    </div>
  );
};