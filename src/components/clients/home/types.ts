// ==========================
// Types
// ==========================

import React from "react";

type IconType = React.ComponentType<React.SVGProps<SVGSVGElement>>;

type MenuSection = {
  title?: string;
  items?: { label: string; href?: string; icon?: IconType }[];
};

type FeatureCard = { title: string; excerpt: string; image: string };

type MenuColumns = {
  left?: MenuSection[];
  right?: string[][];
  full?: { title?: string; items: { label: string; icon?: IconType }[] }[];
  featureCards?: { heading: string; items: FeatureCard[] };
};

export type { IconType, MenuSection, MenuColumns, FeatureCard };
