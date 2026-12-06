<script lang="ts">
  import { pwaAssetsHead } from 'virtual:pwa-assets/head';
  import { pwaInfo } from 'virtual:pwa-info';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();
</script>

<!-- SvelteKit has no index.html for the PWA plugin to inject into, so the manifest, icons and the service worker
     registration go into the head here. -->
<svelte:head>
  <title>Great Helm sci-fi</title>
  {#if pwaAssetsHead.themeColor}
    <meta name="theme-color" content={pwaAssetsHead.themeColor.content} />
  {/if}
  {#each pwaAssetsHead.links as link (link.href)}
    <link {...link} />
  {/each}
  {#if pwaInfo}
    {@html pwaInfo.webManifest.linkTag}
    {#if pwaInfo.registerSW?.scriptTag}
      {@html pwaInfo.registerSW.scriptTag}
    {/if}
  {/if}
</svelte:head>

{@render children()}
