"use client";

/**
 * Maps a tool slug to its interactive React component.
 * The dynamic route (app/tools/[slug]/page.tsx) looks the component up here so
 * we never hand-write 30 separate page files.
 */
import type { ComponentType } from "react";
import * as Cooking from "./cooking";
import * as Nutrition from "./nutrition";
import * as Kitchen from "./kitchen";

export const toolComponents: Record<string, ComponentType> = {
  // Cooking & Baking
  "recipe-nutrition-calculator": Cooking.RecipeNutritionCalculator,
  "cooking-measurement-converter": Cooking.CookingMeasurementConverter,
  "recipe-scaler": Cooking.RecipeScaler,
  "oven-temperature-converter": Cooking.OvenTemperatureConverter,
  "baking-pan-converter": Cooking.BakingPanConverter,
  "air-fryer-converter": Cooking.AirFryerConverter,
  "butter-converter": Cooking.ButterConverter,
  "ingredient-substitutions": Cooking.IngredientSubstitutions,
  "meat-cooking-time-calculator": Cooking.MeatCookingTimeCalculator,
  "coffee-ratio-calculator": Cooking.CoffeeRatioCalculator,
  "rice-water-calculator": Cooking.RiceWaterCalculator,
  "pizza-dough-calculator": Cooking.PizzaDoughCalculator,

  // Nutrition & Health
  "calorie-calculator": Nutrition.CalorieCalculator,
  "bmi-calculator": Nutrition.BmiCalculator,
  "macro-calculator": Nutrition.MacroCalculator,
  "water-intake-calculator": Nutrition.WaterIntakeCalculator,
  "body-fat-calculator": Nutrition.BodyFatCalculator,
  "ideal-weight-calculator": Nutrition.IdealWeightCalculator,
  "protein-intake-calculator": Nutrition.ProteinIntakeCalculator,
  "calories-burned-calculator": Nutrition.CaloriesBurnedCalculator,
  "meal-calorie-splitter": Nutrition.MealCalorieSplitter,
  "sugar-intake-calculator": Nutrition.SugarIntakeCalculator,
  "glycemic-load-calculator": Nutrition.GlycemicLoadCalculator,
  "carb-calculator": Nutrition.CarbCalculator,

  // Kitchen Utilities
  "bread-hydration-calculator": Kitchen.BreadHydrationCalculator,
  "yeast-converter": Kitchen.YeastConverter,
  "egg-size-converter": Kitchen.EggSizeConverter,
  "grocery-unit-price-calculator": Kitchen.GroceryUnitPriceCalculator,
  "cooking-time-converter": Kitchen.CookingTimeConverter,
  "food-storage-guide": Kitchen.FoodStorageGuide,
};

/**
 * Client-side renderer. The slug → component lookup MUST happen on the client:
 * importing this map into a Server Component yields client *references*, not the
 * real object, so indexing it on the server returns undefined. Passing just the
 * slug across the server/client boundary keeps the lookup where the data lives.
 */
export function ToolRenderer({ slug }: { slug: string }) {
  const Component = toolComponents[slug];
  if (!Component) {
    return <p className="text-ink-500">This tool is coming soon.</p>;
  }
  return <Component />;
}
