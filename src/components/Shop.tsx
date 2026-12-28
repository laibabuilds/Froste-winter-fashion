import React from 'react';
import {
  MEN_WHEEL_OUTFITS,
  Product,
  WOMEN_WHEEL_OUTFITS,
} from '../data/products';
import { OutfitWheelStudio } from './OutfitWheel';
import { AllOutfitsSection } from './AllItems';

interface LookbookSectionProps {
  onSelectProduct: (product: Product) => void;
  onAddToBag: (product: Product, size: string) => void;
}

export const LookbookSection: React.FC<LookbookSectionProps> = ({
  onSelectProduct,
  onAddToBag,
}) => {
  return (
    <div className="w-full">
      <OutfitWheelStudio
        id="men"
        departmentLabel="Department 01 · Menswear"
        sectionTitle="Men’s Winter Studio"
        watermarkWord="Menswear"
        outfits={MEN_WHEEL_OUTFITS}
        onSelectProduct={onSelectProduct}
        onAddToBag={onAddToBag}
      />

      <OutfitWheelStudio
        id="women"
        departmentLabel="Department 02 · Womenswear"
        sectionTitle="Women’s Winter Studio"
        watermarkWord="Womenswear"
        outfits={WOMEN_WHEEL_OUTFITS}
        onSelectProduct={onSelectProduct}
        onAddToBag={onAddToBag}
      />

      <AllOutfitsSection
        onSelectProduct={onSelectProduct}
        onAddToBag={onAddToBag}
      />
    </div>
  );
};
