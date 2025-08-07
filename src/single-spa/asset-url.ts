export function assetUrl(url: string): string {
  // @ts-ignore
  const publicPath = __webpack_public_path__;
  const suffix = publicPath.endsWith('/') ? '' : '/';
  const prefix = url.startsWith('/') ? '' : '/';
  return `${publicPath}${suffix}assets${prefix}${url}`;
}
