import React from 'react';
import { Link } from 'react-router';
import { ScanBarcode, Camera, ShoppingCart, ListChecks, Settings, Receipt } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useApp } from '../context/AppContext';

export const Home = () => {
  const { cart, shoppingList } = useApp();

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const uncheckedItems = shoppingList.filter(item => !item.checked).length;

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-green-600 text-white p-6">
        <h1 className="text-3xl mb-1">SEPET+</h1>
        <p className="text-emerald-100">
          Barkod tara, fiyat oku, hesapla
        </p>
      </div>

      <div className="px-4 pt-4">
        {/* Total Amount Card */}
        <Card className="p-6 mb-4 bg-gradient-to-br from-green-500 to-emerald-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm mb-1">Toplam Tutar</p>
              <p className="text-4xl mb-2">{totalPrice.toFixed(2)} ₺</p>
              <p className="text-green-100 text-sm">{totalItems} ürün sepette</p>
            </div>
            <div className="size-16 bg-white/20 rounded-full flex items-center justify-center">
              <Receipt className="size-8" />
            </div>
          </div>
        </Card>

        {/* Main Actions */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <Link to="/scanner">
            <Card className="p-5 hover:shadow-lg transition-shadow bg-gradient-to-r from-blue-500 to-blue-600 text-white h-full">
              <div className="text-center">
                <div className="size-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <ScanBarcode className="size-7" />
                </div>
                <h3 className="text-lg mb-1">Barkod Tara</h3>
                <p className="text-sm text-blue-100">
                  Ürünü tara, fiyatı hesapla
                </p>
              </div>
            </Card>
          </Link>

          <Link to="/scanner?mode=ocr">
            <Card className="p-5 hover:shadow-lg transition-shadow bg-gradient-to-r from-purple-500 to-purple-600 text-white h-full">
              <div className="text-center">
                <div className="size-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Camera className="size-7" />
                </div>
                <h3 className="text-lg mb-1">Fiyat Oku</h3>
                <p className="text-sm text-purple-100">
                  Etiket fiyatını oku
                </p>
              </div>
            </Card>
          </Link>
        </div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <Link to="/shopping-list">
            <Card className="p-5 hover:shadow-md transition-shadow">
              <ListChecks className="size-8 mb-3 text-green-600" />
              <h3 className="mb-1">Alışveriş Listesi</h3>
              <p className="text-xs text-gray-600">
                {uncheckedItems} öğe hazırla
              </p>
            </Card>
          </Link>

          <Link to="/cart">
            <Card className="p-5 hover:shadow-md transition-shadow">
              <ShoppingCart className="size-8 mb-3 text-blue-600" />
              <h3 className="mb-1">Sepet Detayı</h3>
              <p className="text-xs text-gray-600">
                {totalItems} ürün görüntüle
              </p>
            </Card>
          </Link>
        </div>

        {/* Recent Items */}
        {cart.length > 0 && (
          <div className="mt-2">
            <h2 className="text-lg mb-3">Son Eklenen Ürünler</h2>
            <div className="space-y-2">
              {cart.slice(-3).reverse().map(item => (
                <Link key={item.id} to={`/product/${item.id}`}>
                  <Card className="p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3">
                      <div className="size-12 bg-gray-100 rounded-lg flex items-center justify-center">
                        <ScanBarcode className="size-6 text-gray-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="truncate">{item.name}</h4>
                        <p className="text-sm text-gray-600">{item.brand}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg">{item.price} ₺</p>
                        <p className="text-xs text-gray-500">x{item.quantity}</p>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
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
            <Settings className="size-5 mb-1" />
            <span className="text-xs">Ayarlar</span>
          </Button>
        </Link>
      </div>
    </div>
  );
};