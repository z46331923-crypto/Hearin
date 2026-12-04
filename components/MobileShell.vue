<template>
  <view class="hearin-mobile mobile-shell">
    <view class="mobile-body"><slot /></view>
    <view class="mobile-dock"><slot name="mini" /><slot name="navigation" /></view>
  </view>
</template>
<style src="../styles/hearin.css"></style>
<style scoped>
.mobile-shell {
  box-sizing: border-box;
  width: 100%;
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  padding-top: env(safe-area-inset-top, 0px);
}

/* Let the document own vertical scrolling so Safari can move its toolbar. */
.mobile-body {
  flex: 1 0 auto;
  min-width: 0;
}

.mobile-dock {
  position: sticky;
  bottom: 0;
  z-index: 1;
  flex: none;
  background-color: var(--hearin-background);
  padding-bottom: env(safe-area-inset-bottom, 0px);
}
</style>
