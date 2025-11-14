export function withIncludes(path: string, includes: string[]) {
  const qs = new URLSearchParams();
  includes.forEach((v) => qs.append("include", v));
  const glue = path.includes("?") ? "&" : "?";
  return `${path}${glue}${qs.toString()}`;
}
