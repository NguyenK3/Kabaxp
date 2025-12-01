// ===== Dynamic templates =====
import dynamic from "next/dynamic";

export const TemplateStandard = dynamic(() => import("../TemplateStandard"), {
  ssr: false,
});
export const TemplateStandardTwo = dynamic(() => import("../TemplateTwo"), {
  ssr: false,
});

export const REGISTRY: Record<string, React.ComponentType<any>> = {
  std: TemplateStandard,
  std2: TemplateStandardTwo,
};
