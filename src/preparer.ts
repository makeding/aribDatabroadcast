import { createRuntimeBootstrap, prepareBroadcastHtml, prepareBroadcastStylesheet } from 'libaribhtml5';

declare global {
  var prepareBroadcastResource: (source: string, path: string, mime: string) => string;
}

globalThis.prepareBroadcastResource = (source: string, path: string, mime: string): string => {
  const mount = path.split('/').filter(Boolean)[0];
  const basePath = mount ? `/data-broadcast/${mount}/` : '/data-broadcast/';
  const options = { basePath, scopePath: '/data-broadcast/', bootstrap: createRuntimeBootstrap('/data-broadcast/') };
  return mime.startsWith('text/html')
    ? prepareBroadcastHtml(source, options)
    : prepareBroadcastStylesheet(source, options);
};
