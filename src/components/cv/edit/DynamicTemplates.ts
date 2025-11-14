// ===== Dynamic templates =====
import dynamic from "next/dynamic";

export const TemplateStandard = dynamic(() => import("../TemplateStandard"), {
  ssr: false,
});
export const TemplateStandardTwo = dynamic(
  () => import("../TemplateStandardTwo"),
  {
    ssr: false,
  }
);
export const TemplateThree = dynamic(() => import("../TemplateThree"), {
  ssr: false,
});
export const TemplateFour = dynamic(() => import("../TemplateFour"), {
  ssr: false,
});
export const TemplateFive = dynamic(() => import("../TemplateFive"), {
  ssr: false,
});
export const TemplateSix = dynamic(() => import("../TemplateSix"), {
  ssr: false,
});

export const REGISTRY: Record<string, React.ComponentType<any>> = {
  std: TemplateStandard,
  std2: TemplateStandardTwo,
  modern1: TemplateThree,
  modern2: TemplateFour,
  modern3: TemplateFive,
  impress: TemplateSix,
};
