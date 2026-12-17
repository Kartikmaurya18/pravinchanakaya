import React, { useEffect, useState } from 'react';
import { Calculator, FileText, Phone, Mail } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { track } from '../utils/analytics';
import { PHONE_MAIN, whatsappUrl } from '../config/contact';
import { formatRupees, priceLabel, products, PricedProduct, ProductKey } from '../config/prices';

const locations = ['Varanasi', 'Mirzapur', 'Allahabad', 'Gorakhpur', 'Lucknow', 'Other Location'];

export function QuoteCalculator() {
  const [formData, setFormData] = useState({
    productType: '',
    quantity: '',
    location: '',
    height: '',
    length: '',
    installationRequired: '',
    urgentDelivery: '',
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    additionalRequirements: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const product: PricedProduct | undefined = products[formData.productType as ProductKey];
  const isWall = product?.unit === 'sq ft';

  // Walls are measured by height x length, rooms by number of units
  const amount = isWall
    ? (parseFloat(formData.height) || 0) * (parseFloat(formData.length) || 0)
    : parseFloat(formData.quantity) || 0;
  const size = isWall
    ? `${formData.height} ft high x ${formData.length} ft long = ${amount.toLocaleString('en-IN')} sq ft`
    : `${amount} ${amount === 1 ? 'unit' : 'units'}`;
  const total = product && product.price !== null ? product.price * amount : null;
  const showSummary = product !== undefined && amount > 0;

  // Waits until typing stops, so one calculation is one event
  useEffect(() => {
    if (!showSummary) return;
    const timer = setTimeout(() => {
      track('price_calculated', {
        product: product.name,
        size,
        place: formData.location || 'not given',
        price_shown: total !== null
      });
    }, 1500);
    return () => clearTimeout(timer);
  }, [showSummary, product, size, formData.location, total]);

  // Lines the customer left blank are dropped from the message
  const quoteMessage = [
    ['Product', product?.name],
    ['Size', size],
    ['Place', formData.location],
    ['Installation needed', formData.installationRequired],
    ['Urgent delivery', formData.urgentDelivery],
    ['Estimate shown on website', total === null ? '' : formatRupees(total)],
    ['Name', formData.customerName],
    ['Phone', formData.customerPhone],
    ['Email', formData.customerEmail],
    ['Other requirements', formData.additionalRequirements]
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join('\n');

  return (
    <section data-track="calculator" className="py-20 bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-10 w-48 h-48 bg-gradient-to-r from-green-500/15 to-emerald-500/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-32 left-16 w-56 h-56 bg-gradient-to-r from-blue-500/15 to-cyan-500/15 rounded-full blur-3xl animate-bounce delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-green-600/20 rounded-full px-4 py-2 mb-6">
            <Calculator className="w-5 h-5 text-green-400" />
            <span className="text-green-300 font-medium">Quote Calculator</span>
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-white via-green-200 to-emerald-200 bg-clip-text text-transparent mb-6">
            Get a Quote
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Choose a product, enter the size, and send us the details on WhatsApp to get a price.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Calculator Form */}
          <Card className="bg-gradient-to-br from-slate-800/80 to-gray-800/80 backdrop-blur-sm border border-gray-700/50 hover:border-green-500/50 transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Calculator className="w-6 h-6 text-green-400" />
                Project Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Product Selection */}
              <div>
                <Label htmlFor="productType" className="text-gray-300">Product Type *</Label>
                <Select onValueChange={(value) => handleInputChange('productType', value)}>
                  <SelectTrigger id="productType" className="bg-gray-800/50 border-gray-600 text-white">
                    <SelectValue placeholder="Select product type" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(products).map(([key, item]) => (
                      <SelectItem key={key} value={key}>
                        {item.name} - {priceLabel(item)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Dimensions for area-based products */}
              {isWall && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="height" className="text-gray-300">Height (ft) *</Label>
                    <Input
                      id="height"
                      type="number"
                      min="0"
                      value={formData.height}
                      onChange={(e) => handleInputChange('height', e.target.value)}
                      placeholder="Height in feet"
                      className="bg-gray-800/50 border-gray-600 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="length" className="text-gray-300">Length (ft) *</Label>
                    <Input
                      id="length"
                      type="number"
                      min="0"
                      value={formData.length}
                      onChange={(e) => handleInputChange('length', e.target.value)}
                      placeholder="Length in feet"
                      className="bg-gray-800/50 border-gray-600 text-white"
                    />
                  </div>
                </div>
              )}

              {/* Quantity for unit-based products */}
              {product?.unit === 'unit' && (
                <div>
                  <Label htmlFor="quantity" className="text-gray-300">Quantity (units) *</Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="0"
                    value={formData.quantity}
                    onChange={(e) => handleInputChange('quantity', e.target.value)}
                    placeholder="Number of units"
                    className="bg-gray-800/50 border-gray-600 text-white"
                  />
                </div>
              )}

              {/* Location */}
              <div>
                <Label htmlFor="location" className="text-gray-300">Delivery Location</Label>
                <Select onValueChange={(value) => handleInputChange('location', value)}>
                  <SelectTrigger id="location" className="bg-gray-800/50 border-gray-600 text-white">
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    {locations.map((location) => (
                      <SelectItem key={location} value={location}>
                        {location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Installation & Urgent Delivery */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="installationRequired" className="text-gray-300">Installation Required</Label>
                  <Select onValueChange={(value) => handleInputChange('installationRequired', value)}>
                    <SelectTrigger id="installationRequired" className="bg-gray-800/50 border-gray-600 text-white">
                      <SelectValue placeholder="Select option" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="no">No</SelectItem>
                      <SelectItem value="yes">Yes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="urgentDelivery" className="text-gray-300">Urgent Delivery</Label>
                  <Select onValueChange={(value) => handleInputChange('urgentDelivery', value)}>
                    <SelectTrigger id="urgentDelivery" className="bg-gray-800/50 border-gray-600 text-white">
                      <SelectValue placeholder="Select option" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="no">No</SelectItem>
                      <SelectItem value="yes">Yes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Customer Details */}
              <div className="border-t border-gray-700 pt-6">
                <h4 className="text-white font-medium mb-4">Contact Information</h4>
                <div className="space-y-4">
                  <Input
                    placeholder="Your Name"
                    aria-label="Your name"
                    autoComplete="name"
                    value={formData.customerName}
                    onChange={(e) => handleInputChange('customerName', e.target.value)}
                    className="bg-gray-800/50 border-gray-600 text-white"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      placeholder="Phone Number"
                      aria-label="Phone number"
                      type="tel"
                      autoComplete="tel"
                      value={formData.customerPhone}
                      onChange={(e) => handleInputChange('customerPhone', e.target.value)}
                      className="bg-gray-800/50 border-gray-600 text-white"
                    />
                    <Input
                      placeholder="Email Address"
                      aria-label="Email address (optional)"
                      type="email"
                      autoComplete="email"
                      value={formData.customerEmail}
                      onChange={(e) => handleInputChange('customerEmail', e.target.value)}
                      className="bg-gray-800/50 border-gray-600 text-white"
                    />
                  </div>
                  <Textarea
                    placeholder="Additional requirements or specifications..."
                    aria-label="Additional requirements"
                    value={formData.additionalRequirements}
                    onChange={(e) => handleInputChange('additionalRequirements', e.target.value)}
                    className="bg-gray-800/50 border-gray-600 text-white"
                    rows={3}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Estimate Display */}
          <div className="space-y-8">
            {showSummary && (
              <Card className="bg-gradient-to-br from-green-800/30 to-emerald-800/30 backdrop-blur-sm border border-green-700/50 shadow-2xl">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <FileText className="w-6 h-6 text-green-400" />
                    Your Quote Request
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-300">{product.name}</p>
                  <p className="text-white font-medium">{size}</p>
                  <div className="border-t border-gray-700 pt-3">
                    <span className="text-2xl font-bold text-green-400">
                      {total === null ? priceLabel(product) : formatRupees(total)}
                    </span>
                  </div>
                  {total !== null && (
                    <p className="text-blue-300 text-sm">
                      Estimate for the product only. Delivery and installation are quoted separately.
                    </p>
                  )}
                  <Button
                    asChild
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/50"
                  >
                    <a data-product={product.name} href={whatsappUrl(`Quote request\n${quoteMessage}`)} target="_blank" rel="noopener noreferrer">
                      Get price on WhatsApp
                    </a>
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Contact Options */}
            <Card className="bg-gradient-to-br from-slate-800/80 to-gray-800/80 backdrop-blur-sm border border-gray-700/50">
              <CardContent className="p-6">
                <h3 className="text-white font-bold text-lg mb-4">Need Help with Your Quote?</h3>
                <p className="text-gray-300 mb-6">
                  Our experts are available to help you with technical specifications, custom requirements, and detailed project planning.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <Button 
                    asChild
                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white transform hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/50"
                  >
                    <a href={PHONE_MAIN.href}>
                      <Phone className="w-4 h-4 mr-2" />
                      Call Expert
                    </a>
                  </Button>
                  <Button 
                    onClick={() => window.open('mailto:pravinbalda79@gmail.com', '_blank')}
                    className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white transform hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/50"
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Email Us
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}