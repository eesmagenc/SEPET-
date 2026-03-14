import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ShoppingCart, AlertTriangle, Heart, Leaf, Package, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { useApp } from '../context/AppContext';
import { scanBarcode, analyzeHealth } from '../services/productService';
import { toast } from 'sonner';
import { Product } from '../context/AppContext';

export const ProductDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { addToCart, allergenPreferences } = useApp();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      if (!id) return;
      
      setLoading(true);
      const productData = await scanBarcode(id);
      setProduct(productData);
      setLoading(false);
    };

    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="size-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-gray-600">Ürün bilgisi yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="p-6 text-center max-w-sm">
          <AlertTriangle className="size-12 text-yellow-500 mx-auto mb-3" />
          <h2 className="text-xl mb-2">Ürün Bulunamadı</h2>
          <p className="text-gray-600 mb-4">
            Bu ürün veritabanımızda mevcut değil.
          </p>
          <Button onClick={() => navigate('/')}>Ana Sayfaya Dön</Button>
        </Card>
      </div>
    );
  }

  const healthAnalysis = analyzeHealth(product, allergenPreferences);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success('Ürün sepete eklendi');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4">
        <Button
          variant="ghost"
          size="sm"
          className="text-white hover:bg-white/20 mb-2"
          onClick={() => navigate(-1)}
        >
          ← Geri
        </Button>
      </div>

      {/* Product Image */}
      <div className="bg-white p-6">
        <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center mb-4">
          <Package className="size-24 text-gray-300" />
        </div>
        
        <h1 className="text-2xl mb-2">{product.name}</h1>
        <p className="text-gray-600 mb-3">{product.brand}</p>
        
        <div className="flex items-center justify-between">
          <div className="text-3xl text-blue-600">{product.price} ₺</div>
          <div className="flex items-center gap-2">
            <Badge
              variant={product.healthScore > 60 ? 'default' : product.healthScore > 40 ? 'secondary' : 'destructive'}
            >
              Sağlık Skoru: {product.healthScore}
            </Badge>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Boycott Warning */}
        {product.isBoycotted && (
          <Card className="p-4 bg-red-50 border-red-200">
            <div className="flex items-start gap-3">
              <AlertTriangle className="size-6 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="text-red-900 mb-1">⚠️ Boykot Uyarısı</h3>
                <p className="text-sm text-red-700">
                  {product.boycottReason || 'Bu ürün boykot listesinde'}
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Allergen Warnings */}
        {healthAnalysis.hasAllergens && (
          <Card className="p-4 bg-yellow-50 border-yellow-200">
            <div className="flex items-start gap-3">
              <AlertTriangle className="size-6 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="text-yellow-900 mb-2">Alerjen Uyarısı</h3>
                <div className="flex flex-wrap gap-2">
                  {healthAnalysis.allergenMatches.map(allergen => (
                    <Badge key={allergen} variant="outline" className="bg-yellow-100">
                      {allergen}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Health Score */}
        <Card className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="flex items-center gap-2">
              <Heart className="size-5 text-red-500" />
              Sağlık Analizi
            </h3>
            <span className="text-2xl">{product.healthScore}/100</span>
          </div>
          <Progress value={product.healthScore} className="mb-3" />
          
          {healthAnalysis.healthWarnings.length > 0 && (
            <div className="mb-3">
              <p className="text-sm mb-2">Uyarılar:</p>
              <ul className="text-sm text-gray-600 space-y-1">
                {healthAnalysis.healthWarnings.map((warning, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <span className="text-yellow-500">⚠</span>
                    {warning}
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          {healthAnalysis.recommendations.length > 0 && (
            <div>
              <p className="text-sm mb-2">Öneriler:</p>
              <ul className="text-sm text-gray-600 space-y-1">
                {healthAnalysis.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Card>

        {/* Nutrition */}
        <Card className="p-4">
          <h3 className="mb-3 flex items-center gap-2">
            <Leaf className="size-5 text-green-600" />
            Beslenme Değerleri (100g)
          </h3>
          <div className="space-y-2">
            {Object.entries(product.nutrition).map(([key, value]) => (
              <div key={key} className="flex justify-between items-center py-2 border-b last:border-0">
                <span className="text-gray-600 capitalize">
                  {key === 'energy' ? 'Enerji' :
                   key === 'fat' ? 'Yağ' :
                   key === 'carbs' ? 'Karbonhidrat' :
                   key === 'protein' ? 'Protein' :
                   key === 'salt' ? 'Tuz' : key}
                </span>
                <span>{value}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Ingredients */}
        <Card className="p-4">
          <h3 className="mb-3">İçindekiler</h3>
          <div className="flex flex-wrap gap-2">
            {product.ingredients.map((ingredient, index) => (
              <Badge key={index} variant="secondary">
                {ingredient}
              </Badge>
            ))}
          </div>
        </Card>

        {/* Allergens */}
        {product.allergens.length > 0 && (
          <Card className="p-4">
            <h3 className="mb-3 flex items-center gap-2">
              <AlertTriangle className="size-5 text-yellow-600" />
              Alerjenler
            </h3>
            <div className="flex flex-wrap gap-2">
              {product.allergens.map((allergen, index) => (
                <Badge
                  key={index}
                  variant={healthAnalysis.allergenMatches.includes(allergen) ? 'destructive' : 'outline'}
                >
                  {allergen}
                </Badge>
              ))}
            </div>
          </Card>
        )}
      </div>

      {/* Fixed Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="flex gap-3">
          <Button
            size="lg"
            className="flex-1"
            onClick={handleAddToCart}
            disabled={product.isBoycotted}
          >
            <ShoppingCart className="size-5 mr-2" />
            Sepete Ekle
          </Button>
        </div>
        {product.isBoycotted && (
          <p className="text-xs text-center text-red-600 mt-2">
            Boykot listesindeki ürünler sepete eklenemez
          </p>
        )}
      </div>
    </div>
  );
};
