import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { Plus, Trash2, Check, ListChecks, ScanBarcode, ShoppingCart, Settings } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Checkbox } from '../components/ui/checkbox';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';

export const ShoppingList = () => {
  const navigate = useNavigate();
  const { shoppingList, addToShoppingList, removeFromShoppingList, toggleShoppingListItem } = useApp();
  
  const [newItemName, setNewItemName] = useState('');
  const [newItemQuantity, setNewItemQuantity] = useState('1');

  const handleAddItem = () => {
    if (!newItemName.trim()) {
      toast.error('Lütfen ürün adı girin');
      return;
    }

    addToShoppingList({
      name: newItemName.trim(),
      quantity: parseInt(newItemQuantity) || 1,
      checked: false,
    });

    setNewItemName('');
    setNewItemQuantity('1');
    toast.success('Listeye eklendi');
  };

  const handleRemoveItem = (id: string) => {
    removeFromShoppingList(id);
    toast.success('Listeden silindi');
  };

  const checkedItems = shoppingList.filter(item => item.checked);
  const uncheckedItems = shoppingList.filter(item => !item.checked);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-4 pb-6">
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
            <h1 className="text-2xl mb-1">Alışveriş Listesi</h1>
            <p className="text-green-100 text-sm">
              Alışverişe çıkmadan önce listenizi hazırlayın
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl">{shoppingList.length}</div>
            <div className="text-sm text-green-100">Öğe</div>
          </div>
        </div>
      </div>

      <div className="p-4">
        {/* Add Item Form */}
        <Card className="p-4 mb-4">
          <h3 className="mb-3 flex items-center gap-2">
            <Plus className="size-5 text-green-600" />
            Yeni Öğe Ekle
          </h3>
          <div className="flex gap-2 mb-2">
            <Input
              placeholder="Ürün adı"
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleAddItem();
                }
              }}
              className="flex-1"
            />
            <Input
              type="number"
              placeholder="Adet"
              value={newItemQuantity}
              onChange={(e) => setNewItemQuantity(e.target.value)}
              className="w-20"
              min="1"
            />
          </div>
          <Button onClick={handleAddItem} className="w-full">
            <Plus className="size-4 mr-2" />
            Ekle
          </Button>
        </Card>

        {/* Shopping List */}
        {shoppingList.length === 0 ? (
          <Card className="p-8 text-center">
            <ListChecks className="size-16 text-gray-300 mx-auto mb-3" />
            <h3 className="text-xl mb-2">Liste Boş</h3>
            <p className="text-gray-600 mb-4">
              Alışveriş listenize ürün ekleyerek başlayın
            </p>
          </Card>
        ) : (
          <>
            {/* Unchecked Items */}
            {uncheckedItems.length > 0 && (
              <div className="mb-4">
                <h3 className="text-sm text-gray-600 mb-2 px-1">
                  ALINANLAR ({uncheckedItems.length})
                </h3>
                <div className="space-y-2">
                  {uncheckedItems.map(item => (
                    <Card key={item.id} className="p-4">
                      <div className="flex items-center gap-3">
                        <Checkbox
                          checked={item.checked}
                          onCheckedChange={() => toggleShoppingListItem(item.id)}
                        />
                        <div className="flex-1">
                          <h4>{item.name}</h4>
                          <p className="text-sm text-gray-600">
                            Miktar: {item.quantity}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveItem(item.id)}
                        >
                          <Trash2 className="size-4 text-red-600" />
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Checked Items */}
            {checkedItems.length > 0 && (
              <div>
                <h3 className="text-sm text-gray-600 mb-2 px-1">
                  TAMAMLANANLAR ({checkedItems.length})
                </h3>
                <div className="space-y-2">
                  {checkedItems.map(item => (
                    <Card key={item.id} className="p-4 bg-gray-50">
                      <div className="flex items-center gap-3">
                        <Checkbox
                          checked={item.checked}
                          onCheckedChange={() => toggleShoppingListItem(item.id)}
                        />
                        <div className="flex-1 opacity-60">
                          <h4 className="line-through">{item.name}</h4>
                          <p className="text-sm text-gray-600">
                            Miktar: {item.quantity}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveItem(item.id)}
                        >
                          <Trash2 className="size-4 text-red-600" />
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* Statistics */}
        {shoppingList.length > 0 && (
          <Card className="p-4 mt-4 bg-gradient-to-r from-green-50 to-emerald-50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">İlerleme</p>
                <p className="text-2xl">
                  {checkedItems.length} / {shoppingList.length}
                </p>
              </div>
              <div className="text-right">
                <div className="size-16 rounded-full border-4 border-green-600 flex items-center justify-center">
                  <span className="text-lg">
                    {Math.round((checkedItems.length / shoppingList.length) * 100)}%
                  </span>
                </div>
              </div>
            </div>
          </Card>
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